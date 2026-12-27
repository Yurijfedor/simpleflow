create table public.marketing_client_users (
  id uuid primary key default gen_random_uuid(),

  client_id uuid not null
    references public.marketing_clients(id)
    on delete cascade,

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  role text not null default 'client',

  created_at timestamptz not null default now(),

  constraint marketing_client_users_role_check
    check (role in ('owner', 'manager', 'client')),

  constraint marketing_client_users_unique
    unique (client_id, user_id)
);

create index marketing_client_users_user_idx
  on public.marketing_client_users(user_id);

alter table public.marketing_client_users
  enable row level security;

revoke all on table public.marketing_client_users
  from public, anon;

grant select, insert, update, delete
on table public.marketing_client_users
to authenticated;

create policy "Admins can manage client memberships"
  on public.marketing_client_users
  for all
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Clients can view their own memberships"
  on public.marketing_client_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));