
BEGIN;

-- =====================================================
-- 1. Extend approval history to support client decisions
-- =====================================================

ALTER TABLE public.marketing_approvals
    RENAME COLUMN admin_id TO user_id;

ALTER TABLE public.marketing_approvals
    RENAME CONSTRAINT marketing_approvals_admin_id_fkey
    TO marketing_approvals_user_id_fkey;

ALTER TABLE public.marketing_approvals
    ADD COLUMN actor_type text NOT NULL DEFAULT 'admin';

ALTER TABLE public.marketing_approvals
    ADD CONSTRAINT marketing_approvals_actor_type_check
    CHECK (actor_type IN ('admin', 'client'));

ALTER TABLE public.marketing_approvals
    ALTER COLUMN user_id SET DEFAULT auth.uid();


-- =====================================================
-- 2. Update the existing admin approval RPC
-- =====================================================

CREATE OR REPLACE FUNCTION public.record_marketing_approval(
    p_content_id uuid,
    p_decision text,
    p_comment text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $function$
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
    );
END;
$function$;


-- =====================================================
-- 3. Create the client approval RPC
-- =====================================================

CREATE OR REPLACE FUNCTION public.submit_client_approval(
    p_content_id uuid,
    p_decision text,
    p_comment text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_user_id uuid;
    v_client_id uuid;
    v_current_status text;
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

    IF v_current_status NOT IN (
        'pending_approval',
        'changes_requested'
    ) THEN
        RAISE EXCEPTION 'Content is not awaiting client approval';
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
    );
END;
$function$;


-- =====================================================
-- 4. Restrict access to the new RPC
-- =====================================================

REVOKE ALL ON FUNCTION
    public.submit_client_approval(uuid, text, text)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
    public.submit_client_approval(uuid, text, text)
TO authenticated;

COMMIT;
