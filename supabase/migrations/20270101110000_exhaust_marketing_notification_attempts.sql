BEGIN;

-- =====================================================
-- 1. Exhaust notification events after 8 attempts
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
  v_next_attempt_at timestamptz;
  v_attempts integer;
  v_claim_token uuid;
BEGIN
  v_user_id := (SELECT auth.uid());

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT
    e.approval_id,
    e.status,
    e.locked_at,
    e.next_attempt_at,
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
    v_next_attempt_at,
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

  IF v_approval_user_id <> v_user_id THEN
    RAISE EXCEPTION 'Access denied';
  END IF;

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

  -- Exhaust only when the previous lease is no longer active.
  IF v_attempts >= 8 THEN
    IF (
      v_status IN ('pending', 'failed')
      AND v_next_attempt_at <= now()
    ) OR (
      v_status = 'processing'
      AND v_locked_at < now() - interval '10 minutes'
    ) THEN
      UPDATE public.marketing_notification_events AS e
      SET
        status = 'exhausted',
        locked_at = NULL,
        claim_token = NULL,
        updated_at = now()
      WHERE e.id = p_event_id;
    END IF;

    RETURN;
  END IF;

  IF NOT (
    (
      v_status IN ('pending', 'failed')
      AND v_next_attempt_at <= now()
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


-- =====================================================
-- 2. Exhaust individual deliveries after 8 attempts
-- =====================================================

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

  IF v_status = 'sent' THEN
    RETURN;
  END IF;

  -- Exhaust only when no active delivery lease remains.
  IF v_attempts >= 8 THEN
    IF (
      v_status IN ('pending', 'failed')
    ) OR (
      v_status = 'sending'
      AND v_locked_at < now() - interval '10 minutes'
    ) THEN
      UPDATE public.marketing_notification_deliveries AS d
      SET
        status = 'exhausted',
        locked_at = NULL,
        claim_token = NULL,
        updated_at = now()
      WHERE d.id = p_delivery_id;
    END IF;

    RETURN;
  END IF;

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

COMMIT;