
-- =========================================================
-- SimpleFlow CRM foundation
-- =========================================================

-- 1. Admin users
create table private.admin_users (
  user_id uuid primary key references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

alter table private.admin_users enable row level security;

revoke all on table private.admin_users from public, anon, authenticated;

-- 2. Admin check helper
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from private.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 3. Lead notes
create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  admin_id uuid not null default auth.uid()
    references auth.users(id) on delete restrict,
  body text not null,
  created_at timestamptz not null default now(),

  constraint lead_notes_body_length
    check (char_length(trim(body)) between 1 and 5000)
);

create index lead_notes_lead_created_idx
  on public.lead_notes (lead_id, created_at desc);

alter table public.lead_notes enable row level security;

revoke all on table public.lead_notes from public, anon;
grant select on table public.lead_notes to authenticated;
grant insert (lead_id, body) on table public.lead_notes to authenticated;

create policy "Admins can read lead notes"
  on public.lead_notes
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can add lead notes"
  on public.lead_notes
  for insert
  to authenticated
  with check (
    (select public.is_admin())
    and admin_id = (select auth.uid())
  );

-- 4. Lead activities
create table public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  admin_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  old_status text,
  new_status text,
  description text,
  created_at timestamptz not null default now(),

  constraint lead_activities_event_type_check
    check (event_type in ('status_changed', 'note_added'))
);

create index lead_activities_lead_created_idx
  on public.lead_activities (lead_id, created_at desc);

alter table public.lead_activities enable row level security;

revoke all on table public.lead_activities from public, anon;
grant select on table public.lead_activities to authenticated;

create policy "Admins can read lead activities"
  on public.lead_activities
  for select
  to authenticated
  using ((select public.is_admin()));

-- 5. Automatically record status changes
create or replace function private.log_lead_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.status is distinct from new.status then
    insert into public.lead_activities (
      lead_id,
      admin_id,
      event_type,
      old_status,
      new_status
    )
    values (
      new.id,
      auth.uid(),
      'status_changed',
      old.status,
      new.status
    );
  end if;

  return new;
end;
$$;

revoke all on function private.log_lead_status_change()
from public, anon, authenticated;

create trigger on_lead_status_changed
  after update of status on public.leads
  for each row
  execute function private.log_lead_status_change();

-- 6. Automatically record new notes
create or replace function private.log_lead_note_added()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.lead_activities (
    lead_id,
    admin_id,
    event_type,
    description
  )
  values (
    new.lead_id,
    new.admin_id,
    'note_added',
    'Internal note added'
  );

  return new;
end;
$$;

revoke all on function private.log_lead_note_added()
from public, anon, authenticated;

create trigger on_lead_note_added
  after insert on public.lead_notes
  for each row
  execute function private.log_lead_note_added();

-- 7. Allow admins to view and update lead status
grant select on public.leads to authenticated;
grant update (status) on public.leads to authenticated;

create policy "Admins can read leads"
  on public.leads
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can update lead status"
  on public.leads
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
