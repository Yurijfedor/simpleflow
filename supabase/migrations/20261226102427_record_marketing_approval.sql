create or replace function public.record_marketing_approval(
  p_content_id uuid,
  p_decision text,
  p_comment text default null
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if not (select public.is_admin()) then
    raise exception 'Access denied';
  end if;

  if p_decision not in ('approved', 'changes_requested') then
    raise exception 'Invalid approval decision';
  end if;

  if p_comment is not null and char_length(p_comment) > 5000 then
    raise exception 'Comment is too long';
  end if;

  update public.marketing_content
  set status = p_decision
  where id = p_content_id;

  if not found then
    raise exception 'Marketing content not found';
  end if;

  insert into public.marketing_approvals (
    content_id,
    decision,
    comment
  )
  values (
    p_content_id,
    p_decision,
    nullif(trim(p_comment), '')
  );
end;
$$;

revoke all on function public.record_marketing_approval(uuid, text, text)
from public, anon;

grant execute on function public.record_marketing_approval(uuid, text, text)
to authenticated;