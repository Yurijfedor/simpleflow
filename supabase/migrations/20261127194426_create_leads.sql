
-- Create table for incoming contact form submissions
CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT NOT NULL,
    message TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'new',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Validate user input
    CONSTRAINT leads_name_length
        CHECK (char_length(btrim(name)) BETWEEN 2 AND 120),

    CONSTRAINT leads_email_length
        CHECK (char_length(btrim(email)) BETWEEN 3 AND 254),

    CONSTRAINT leads_service_valid
        CHECK (service IN (
            'website',
            'automation',
            'ai',
            'booking',
            'other'
        )),

    CONSTRAINT leads_message_length
        CHECK (char_length(btrim(message)) BETWEEN 10 AND 5000),

    -- Allowed lead statuses
    CONSTRAINT leads_status_valid
        CHECK (status IN (
            'new',
            'contacted',
            'qualified',
            'converted',
            'rejected'
        ))
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Prevent direct access through the public API
REVOKE ALL ON TABLE public.leads FROM PUBLIC;
REVOKE ALL ON TABLE public.leads FROM anon;
REVOKE ALL ON TABLE public.leads FROM authenticated;

-- Allow server-side operations using the service role
GRANT ALL ON TABLE public.leads TO service_role;

-- Indexes for future CRM queries
CREATE INDEX leads_created_at_idx
    ON public.leads (created_at DESC);

CREATE INDEX leads_status_idx
    ON public.leads (status);
