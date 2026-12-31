BEGIN;

-- =====================================================
-- Admin approval with notification event ID
-- =====================================================

CREATE OR REPLACE FUNCTION public.record_marketing_approval_with_event(
  p_content_id uuid,
  p_decision text,
  p_comment text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $function$
DECLARE
  v_approval_id uuid;
  v_event_id uuid;
BEGIN
  IF NOT (SELECT public.is_admin()) THEN
    RAISE EXCEPTION 'Access denied';
  END IF;

  IF p_decision IS NULL
     OR p_decision NOT IN ('approved', 'changes_requested') THEN
    RAISE EXCEPTION 'Invalid approval decision';
  END IF;

  IF p_comment IS NOT NULL
     AND char_length(p_comment) > 5000 THEN
    RAISE EXCEPTION 'Comment is too long';
  END IF;

  UPDATE public.marketing_content
  SET status = p_decision
  WHERE id = p_content_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Marketing content not found';
  END IF;

  INSERT INTO public.marketing_approvals (
    content_id,
    user_id,
    actor_type,
    decision,
    comment
  )
  VALUES (
    p_content_id,
    (SELECT auth.uid()),
    'admin',
    p_decision,
    nullif(trim(p_comment), '')
  )
  RETURNING id INTO v_approval_id;

  SELECT e.id
  INTO v_event_id
  FROM public.marketing_notification_events AS e
  WHERE e.approval_id = v_approval_id;

  IF v_event_id IS NULL THEN
    RAISE EXCEPTION 'Notification event was not created';
  END IF;

  RETURN v_event_id;
END;
$function$;


-- =====================================================
-- Client approval with notification event ID
-- =====================================================

CREATE OR REPLACE FUNCTION public.submit_client_approval_with_event(
  p_content_id uuid,
  p_decision text,
  p_comment text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_user_id uuid;
  v_client_id uuid;
  v_current_status text;
  v_approval_id uuid;
  v_event_id uuid;
BEGIN
  v_user_id := (SELECT auth.uid());

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_decision IS NULL
     OR p_decision NOT IN ('approved', 'changes_requested') THEN
    RAISE EXCEPTION 'Invalid approval decision';
  END IF;

  IF p_comment IS NOT NULL
     AND char_length(p_comment) > 5000 THEN
    RAISE EXCEPTION 'Comment is too long';
  END IF;

  SELECT mc.client_id, mc.status
  INTO v_client_id, v_current_status
  FROM public.marketing_content AS mc
  WHERE mc.id = p_content_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Marketing content not found';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.marketing_client_users AS mcu
    WHERE mcu.client_id = v_client_id
      AND mcu.user_id = v_user_id
  ) THEN
    RAISE EXCEPTION 'Access denied';
  END IF;

  IF v_current_status IN (
    'pending_approval',
    'changes_requested'
  ) THEN
    NULL;
  ELSIF v_current_status = 'approved'
     AND p_decision = 'changes_requested' THEN
    NULL;
  ELSE
    RAISE EXCEPTION 'Content is not available for client approval or changes';
  END IF;

  UPDATE public.marketing_content
  SET status = p_decision
  WHERE id = p_content_id;

  INSERT INTO public.marketing_approvals (
    content_id,
    user_id,
    actor_type,
    decision,
    comment
  )
  VALUES (
    p_content_id,
    v_user_id,
    'client',
    p_decision,
    nullif(trim(p_comment), '')
  )
  RETURNING id INTO v_approval_id;

  SELECT e.id
  INTO v_event_id
  FROM public.marketing_notification_events AS e
  WHERE e.approval_id = v_approval_id;

  IF v_event_id IS NULL THEN
    RAISE EXCEPTION 'Notification event was not created';
  END IF;

  RETURN v_event_id;
END;
$function$;


-- =====================================================
-- Explicit function permissions
-- =====================================================

REVOKE ALL ON FUNCTION
  public.record_marketing_approval_with_event(uuid, text, text)
  FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
  public.record_marketing_approval_with_event(uuid, text, text)
  TO authenticated;

REVOKE ALL ON FUNCTION
  public.submit_client_approval_with_event(uuid, text, text)
  FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
  public.submit_client_approval_with_event(uuid, text, text)
  TO authenticated;

COMMIT;