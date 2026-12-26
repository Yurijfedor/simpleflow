-- Marketing clients
create table public.marketing_clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint marketing_clients_name_length
    check (char_length(trim(name)) between 1 and 200)
);

alter table public.marketing_clients enable row level security;

revoke all on table public.marketing_clients from public, anon;
grant select, insert, update, delete
  on public.marketing_clients to authenticated;

create policy "Admins can manage marketing clients"
  on public.marketing_clients
  for all
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

  -- Marketing content
create table public.marketing_content (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null
    references public.marketing_clients(id) on delete cascade,

  title text not null,
  content_text text not null,
  image_url text,
  scheduled_at timestamptz,
  status text not null default 'pending_approval',
  platforms text[] not null default '{}',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint marketing_content_status_check
    check (
      status in (
        'draft',
        'pending_approval',
        'approved',
        'changes_requested',
        'scheduled',
        'published',
        'failed'
      )
    ),

  constraint marketing_content_title_length
    check (char_length(trim(title)) between 1 and 300),

  constraint marketing_content_text_length
    check (char_length(trim(content_text)) between 1 and 10000),

  constraint marketing_content_platforms_check
    check (
      platforms <@ array['facebook', 'instagram', 'tiktok', 'google_business']::text[]
    )
);

create index marketing_content_client_scheduled_idx
  on public.marketing_content (client_id, scheduled_at);

create index marketing_content_status_idx
  on public.marketing_content (status);

alter table public.marketing_content enable row level security;

revoke all on table public.marketing_content from public, anon;
grant select, insert, update, delete
  on public.marketing_content to authenticated;

create policy "Admins can manage marketing content"
  on public.marketing_content
  for all
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

  -- Marketing approval history
create table public.marketing_approvals (
  id uuid primary key default gen_random_uuid(),

  content_id uuid not null
    references public.marketing_content(id) on delete cascade,

  admin_id uuid not null default auth.uid()
    references auth.users(id) on delete restrict,

  decision text not null,
  comment text,

  created_at timestamptz not null default now(),

  constraint marketing_approvals_decision_check
    check (
      decision in ('approved', 'changes_requested')
    ),

  constraint marketing_approvals_comment_length
    check (
      comment is null
      or char_length(comment) <= 5000
    )
);

create index marketing_approvals_content_created_idx
  on public.marketing_approvals (content_id, created_at desc);

alter table public.marketing_approvals enable row level security;

revoke all on table public.marketing_approvals from public, anon;

grant select on public.marketing_approvals to authenticated;
grant insert (content_id, decision, comment)
  on public.marketing_approvals to authenticated;

create policy "Admins can read marketing approvals"
  on public.marketing_approvals
  for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can add marketing approvals"
  on public.marketing_approvals
  for insert
  to authenticated
  with check (
    (select public.is_admin())
    and admin_id = (select auth.uid())
  );

  -- Automatically update updated_at
create or replace function public.set_marketing_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_marketing_updated_at()
from public, anon, authenticated;

create trigger marketing_clients_updated_at
before update on public.marketing_clients
for each row
execute function public.set_marketing_updated_at();

create trigger marketing_content_updated_at
before update on public.marketing_content
for each row
execute function public.set_marketing_updated_at();