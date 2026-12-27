-- Clients can view their own marketing projects
create policy "Clients can view their own marketing projects"
  on public.marketing_clients
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.marketing_client_users mcu
      where mcu.client_id = marketing_clients.id
        and mcu.user_id = (select auth.uid())
    )
  );

-- Clients can view content belonging to their projects
create policy "Clients can view their own marketing content"
  on public.marketing_content
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.marketing_client_users mcu
      where mcu.client_id = marketing_content.client_id
        and mcu.user_id = (select auth.uid())
    )
  );

-- Clients can view approval history of their own content
create policy "Clients can view their own marketing approvals"
  on public.marketing_approvals
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.marketing_content mc
      join public.marketing_client_users mcu
        on mcu.client_id = mc.client_id
      where mc.id = marketing_approvals.content_id
        and mcu.user_id = (select auth.uid())
    )
  );