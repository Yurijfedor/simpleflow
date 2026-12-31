
BEGIN;

-- Each delivery gets its own processing lease and fencing token.
ALTER TABLE public.marketing_notification_deliveries
  ADD COLUMN locked_at timestamptz,
  ADD COLUMN claim_token uuid;

CREATE INDEX marketing_notification_deliveries_processing_idx
  ON public.marketing_notification_deliveries (locked_at)
  WHERE status = 'sending';

-- Atomically claim one delivery belonging to the currently
-- claimed notification event.
CREATE OR REPLACE FUNCTION public.claim_marketing_notification_delivery(
  p_delivery_id uuid,
  p_event_claim_token uuid
)
RETURNS TABLE (
  delivery_id uuid,
  delivery_claim_token uuid,
  attempts integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_event_id uuid;
  v_event_status text;
  v_event_claim_token uuid;
  v_status text;
  v_locked_at timestamptz;
  v_attempts integer;
  v_delivery_claim_token uuid;
BEGIN
  -- Lock the delivery row to serialize concurrent claims.
  SELECT
    d.event_id,
    d.status,
    d.locked_at,
    d.attempts
  INTO
    v_event_id,
    v_status,
    v_locked_at,
    v_attempts
  FROM public.marketing_notification_deliveries AS d
  WHERE d.id = p_delivery_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN;
  END IF;

  -- Verify that the caller still owns the parent event lease.
  SELECT e.status, e.claim_token
  INTO v_event_status, v_event_claim_token
  FROM public.marketing_notification_events AS e
  WHERE e.id = v_event_id;

  IF NOT FOUND
    OR v_event_status <> 'processing'
    OR v_event_claim_token IS DISTINCT FROM p_event_claim_token
  THEN
    RETURN;
  END IF;

  -- Already delivered: never send again.
  IF v_status = 'sent' THEN
    RETURN;
  END IF;

  -- Maximum 8 attempts per recipient.
  IF v_attempts >= 8 THEN
    RETURN;
  END IF;

  -- Pending/failed deliveries can be claimed.
  -- A stale sending delivery can be reclaimed after 10 minutes.
  IF NOT (
    v_status IN ('pending', 'failed')
    OR (
      v_status = 'sending'
      AND v_locked_at < now() - interval '10 minutes'
    )
  ) THEN
    RETURN;
  END IF;

  v_delivery_claim_token := gen_random_uuid();

  UPDATE public.marketing_notification_deliveries AS d
  SET
    status = 'sending',
    attempts = d.attempts + 1,
    locked_at = now(),
    claim_token = v_delivery_claim_token,
    last_error = NULL,
    updated_at = now()
  WHERE d.id = p_delivery_id;

  RETURN QUERY
  SELECT
    p_delivery_id,
    v_delivery_claim_token,
    v_attempts + 1;
END;
$function$;

REVOKE ALL ON FUNCTION
  public.claim_marketing_notification_delivery(uuid, uuid)
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
  public.claim_marketing_notification_delivery(uuid, uuid)
  TO service_role;

COMMIT;
