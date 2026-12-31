
-- SimpleFlow Marketing Notifications
-- Transactional outbox for approval events.
-- Does not modify existing approval RPCs or their RLS policies.

-- 1. Create notification event queue.

CREATE TABLE public.marketing_notification_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  approval_id uuid NOT NULL
    REFERENCES public.marketing_approvals(id)
    ON DELETE CASCADE,

  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'processing', 'processed', 'failed')),

  attempts integer NOT NULL DEFAULT 0
    CHECK (attempts >= 0),

  next_attempt_at timestamptz NOT NULL DEFAULT now(),

  last_error text,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz,

  CONSTRAINT marketing_notification_events_approval_unique
    UNIQUE (approval_id)
);

COMMENT ON TABLE public.marketing_notification_events IS
  'Transactional outbox for SimpleFlow Marketing approval notifications.';

-- 2. Index for pending events and retry processing.

CREATE INDEX marketing_notification_events_pending_idx
  ON public.marketing_notification_events (next_attempt_at, created_at)
  WHERE status IN ('pending', 'failed');

-- 3. Enable RLS and restrict access.

ALTER TABLE public.marketing_notification_events
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.marketing_notification_events
  FROM PUBLIC, anon, authenticated;

GRANT ALL ON TABLE public.marketing_notification_events
  TO service_role;

-- 4. Trigger function.
-- Runs in the same transaction as the approval INSERT.

CREATE OR REPLACE FUNCTION public.enqueue_marketing_notification()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.marketing_notification_events (approval_id)
  VALUES (NEW.id)
  ON CONFLICT (approval_id) DO NOTHING;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.enqueue_marketing_notification()
  FROM PUBLIC, anon, authenticated;

-- 5. Register the trigger.

CREATE TRIGGER trg_enqueue_marketing_notification
AFTER INSERT ON public.marketing_approvals
FOR EACH ROW
EXECUTE FUNCTION public.enqueue_marketing_notification();
