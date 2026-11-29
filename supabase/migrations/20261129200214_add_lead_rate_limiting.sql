
-- =====================================================
-- Lead rate limiting
-- Maximum: 5 requests per IP hash per 10-minute window
-- =====================================================

-- 1. Create a private schema for internal data
CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC;
REVOKE ALL ON SCHEMA private FROM anon;
REVOKE ALL ON SCHEMA private FROM authenticated;

GRANT USAGE ON SCHEMA private TO service_role;

-- 2. Store hashed IP addresses and request counters
CREATE TABLE private.lead_rate_limits (
    ip_hash TEXT NOT NULL,
    window_start TIMESTAMPTZ NOT NULL,
    request_count INTEGER NOT NULL DEFAULT 1,

    PRIMARY KEY (ip_hash, window_start),

    CONSTRAINT lead_rate_limits_hash_length
        CHECK (char_length(ip_hash) BETWEEN 1 AND 128),

    CONSTRAINT lead_rate_limits_count_positive
        CHECK (request_count > 0)
);

-- Keep the table inaccessible through the public API
ALTER TABLE private.lead_rate_limits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE private.lead_rate_limits FROM PUBLIC;
REVOKE ALL ON TABLE private.lead_rate_limits FROM anon;
REVOKE ALL ON TABLE private.lead_rate_limits FROM authenticated;

GRANT ALL ON TABLE private.lead_rate_limits TO service_role;

-- 3. Atomically consume one request from the rate limit
CREATE OR REPLACE FUNCTION public.consume_lead_rate_limit(
    p_ip_hash TEXT,
    p_limit INTEGER DEFAULT 5,
    p_window_seconds INTEGER DEFAULT 600
)
RETURNS TABLE (
    allowed BOOLEAN,
    retry_after_seconds INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, private
AS $$
DECLARE
    v_window_start TIMESTAMPTZ;
    v_request_count INTEGER;
    v_retry_after INTEGER;
BEGIN
    -- Validate function arguments
    IF p_ip_hash IS NULL
       OR char_length(p_ip_hash) NOT BETWEEN 1 AND 128
       OR p_limit NOT BETWEEN 1 AND 100
       OR p_window_seconds NOT BETWEEN 1 AND 86400
    THEN
        RAISE EXCEPTION 'Invalid rate limit parameters';
    END IF;

    -- Calculate the start of the current fixed time window
    v_window_start := to_timestamp(
        floor(
            extract(epoch FROM clock_timestamp()) / p_window_seconds
        ) * p_window_seconds
    );

    -- Insert or atomically increment the counter
    INSERT INTO private.lead_rate_limits AS current_window (
        ip_hash,
        window_start,
        request_count
    )
    VALUES (
        p_ip_hash,
        v_window_start,
        1
    )
    ON CONFLICT (ip_hash, window_start)
    DO UPDATE SET
        request_count = current_window.request_count + 1
    RETURNING request_count
    INTO v_request_count;

    -- Calculate how long until the current window expires
    v_retry_after := GREATEST(
        1,
        CEIL(
            extract(
                epoch FROM (
                    v_window_start
                    + make_interval(secs => p_window_seconds)
                    - clock_timestamp()
                )
            )
        )::INTEGER
    );

    RETURN QUERY
    SELECT
        v_request_count <= p_limit,
        CASE
            WHEN v_request_count > p_limit THEN v_retry_after
            ELSE 0
        END;
END;
$$;

-- 4. Only the server-side service role may call this function
REVOKE ALL ON FUNCTION public.consume_lead_rate_limit(
    TEXT, INTEGER, INTEGER
) FROM PUBLIC;

REVOKE ALL ON FUNCTION public.consume_lead_rate_limit(
    TEXT, INTEGER, INTEGER
) FROM anon;

REVOKE ALL ON FUNCTION public.consume_lead_rate_limit(
    TEXT, INTEGER, INTEGER
) FROM authenticated;

GRANT EXECUTE ON FUNCTION public.consume_lead_rate_limit(
    TEXT, INTEGER, INTEGER
) TO service_role;
