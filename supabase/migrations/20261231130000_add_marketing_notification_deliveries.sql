BEGIN;

-- =====================================================
-- 1. Add processing lease to the notification outbox
-- =====================================================

ALTER TABLE public.marketing_notification_events
  ADD COLUMN locked_at timestamptz,
  ADD COLUMN claim_token uuid;

CREATE INDEX marketing_notification_events_processing_idx
  ON public.marketing_notification_events (locked_at)
  WHERE status = 'processing';


-- =====================================================
-- 2. Per-recipient delivery ledger
-- =====================================================

CREATE TABLE public.marketing_notification_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  event_id uuid NOT NULL
    REFERENCES public.marketing_notification_events(id)
    ON DELETE CASCADE,

  recipient_user_id uuid NOT NULL
    REFERENCES auth.users(id)
    ON DELETE RESTRICT,

  recipient_email text NOT NULL,

  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'sending', 'sent', 'failed')),

  attempts integer NOT NULL DEFAULT 0
    CHECK (attempts >= 0),

  last_error text,

  sent_at timestamptz,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT marketing_notification_deliveries_recipient_unique
    UNIQUE (event_id, recipient_user_id),

  CONSTRAINT marketing_notification_deliveries_email_length
    CHECK (char_length(trim(recipient_email)) BETWEEN 3 AND 320)
);

CREATE INDEX marketing_notification_deliveries_pending_idx
  ON public.marketing_notification_deliveries (event_id, status);

ALTER TABLE public.marketing_notification_deliveries
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.marketing_notification_deliveries
  FROM PUBLIC, anon, authenticated;

GRANT ALL ON TABLE public.marketing_notification_deliveries
  TO service_role;


-- =====================================================
-- 3. Atomically claim one notification event
-- =====================================================

CREATE OR REPLACE FUNCTION public.claim_marketing_notification_event(
  p_event_id uuid
)
RETURNS TABLE (
  event_id uuid,
  approval_id uuid,
  claim_token uuid,
  actor_type text,
  user_id uuid,
  content_id uuid,
  decision text,
  comment text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_user_id uuid;
  v_approval_id uuid;
  v_actor_type text;
  v_approval_user_id uuid;
  v_content_id uuid;
  v_client_id uuid;
  v_decision text;
  v_comment text;
  v_status text;
  v_locked_at timestamptz;
  v_attempts integer;
  v_claim_token uuid;
BEGIN
  v_user_id := (SELECT auth.uid());

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  -- Lock only the requested event.
  SELECT
    e.approval_id,
    e.status,
    e.locked_at,
    e.attempts,
    a.actor_type,
    a.user_id,
    a.content_id,
    a.decision,
    a.comment,
    mc.client_id
  INTO
    v_approval_id,
    v_status,
    v_locked_at,
    v_attempts,
    v_actor_type,
    v_approval_user_id,
    v_content_id,
    v_decision,
    v_comment,
    v_client_id
  FROM public.marketing_notification_events AS e
  JOIN public.marketing_approvals AS a
    ON a.id = e.approval_id
  JOIN public.marketing_content AS mc
    ON mc.id = a.content_id
  WHERE e.id = p_event_id
  FOR UPDATE OF e;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Notification event not found';
  END IF;

  -- The caller must be the user who created this approval.
  IF v_approval_user_id <> v_user_id THEN
    RAISE EXCEPTION 'Access denied';
  END IF;

  -- Verify that the actor still has the relevant access.
  IF v_actor_type = 'admin' THEN
    IF NOT (SELECT public.is_admin()) THEN
      RAISE EXCEPTION 'Access denied';
    END IF;

  ELSIF v_actor_type = 'client' THEN
    IF NOT EXISTS (
      SELECT 1
      FROM public.marketing_client_users AS mcu
      WHERE mcu.client_id = v_client_id
        AND mcu.user_id = v_user_id
    ) THEN
      RAISE EXCEPTION 'Access denied';
    END IF;

  ELSE
    RAISE EXCEPTION 'Invalid approval actor';
  END IF;

  -- Maximum 8 processing attempts.
  IF v_attempts >= 8 THEN
    RETURN;
  END IF;

  -- Pending/failed events can be claimed when due.
  -- Processing events can be reclaimed after a 10-minute lease.
  IF NOT (
    (
      v_status IN ('pending', 'failed')
      AND EXISTS (
        SELECT 1
        FROM public.marketing_notification_events AS e
        WHERE e.id = p_event_id
          AND e.next_attempt_at <= now()
      )
    )
    OR
    (
      v_status = 'processing'
      AND v_locked_at < now() - interval '10 minutes'
    )
  ) THEN
    RETURN;
  END IF;

  v_claim_token := gen_random_uuid();

  UPDATE public.marketing_notification_events AS e
  SET
    status = 'processing',
    attempts = e.attempts + 1,
    locked_at = now(),
    claim_token = v_claim_token,
    updated_at = now()
  WHERE e.id = p_event_id;

  RETURN QUERY
  SELECT
    p_event_id,
    v_approval_id,
    v_claim_token,
    v_actor_type,
    v_approval_user_id,
    v_content_id,
    v_decision,
    v_comment;
END;
$function$;

REVOKE ALL ON FUNCTION
  public.claim_marketing_notification_event(uuid)
  FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
  public.claim_marketing_notification_event(uuid)
  TO authenticated;

COMMIT;