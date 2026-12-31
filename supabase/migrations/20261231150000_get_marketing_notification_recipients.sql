CREATE OR REPLACE FUNCTION public.get_marketing_notification_recipients(
  p_event_id uuid
)
RETURNS TABLE (
  recipient_user_id uuid,
  recipient_email text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_actor_type text;
  v_client_id uuid;
BEGIN
  SELECT
    a.actor_type,
    c.client_id
  INTO
    v_actor_type,
    v_client_id
  FROM public.marketing_notification_events e
  JOIN public.marketing_approvals a
    ON a.id = e.approval_id
  JOIN public.marketing_content c
    ON c.id = a.content_id
  WHERE e.id = p_event_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Notification event not found';
  END IF;

  IF v_actor_type = 'client' THEN
    RETURN QUERY
    SELECT
      au.id,
      au.email::text
    FROM private.admin_users ad
    JOIN auth.users au
      ON au.id = ad.user_id
    WHERE au.email IS NOT NULL;

  ELSIF v_actor_type = 'admin' THEN
    RETURN QUERY
    SELECT DISTINCT
      au.id,
      au.email::text
    FROM public.marketing_client_users mcu
    JOIN auth.users au
      ON au.id = mcu.user_id
    WHERE mcu.client_id = v_client_id
      AND mcu.role IN ('owner', 'manager')
      AND au.email IS NOT NULL;

  ELSE
    RAISE EXCEPTION 'Unsupported approval actor type';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION
  public.get_marketing_notification_recipients(uuid)
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
  public.get_marketing_notification_recipients(uuid)
  TO service_role;