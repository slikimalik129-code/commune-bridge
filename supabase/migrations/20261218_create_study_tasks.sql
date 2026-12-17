-- Commune Bridge — secure Study Planner tasks
-- Applied to the Commune Bridge Supabase project on 18 December 2026.
-- This migration does not alter, drop, or copy public.study_plans.

begin;

create table public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  is_done boolean not null default false,
  created_at timestamptz not null default now(),
  constraint study_tasks_title_length
    check (char_length(btrim(title)) between 1 and 200)
);

comment on table public.study_tasks is
  'Private daily study tasks owned by a signed-in Commune Bridge user.';

create index study_tasks_owner_created_idx
  on public.study_tasks (owner_id, created_at desc);

alter table public.study_tasks enable row level security;

revoke all on table public.study_tasks from public, anon, authenticated;
grant select, insert, update, delete on table public.study_tasks to authenticated;

create policy "Study tasks: select own"
on public.study_tasks
for select
to authenticated
using ((select auth.uid()) = owner_id);

create policy "Study tasks: insert own"
on public.study_tasks
for insert
to authenticated
with check ((select auth.uid()) = owner_id);

create policy "Study tasks: update own"
on public.study_tasks
for update
to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Study tasks: delete own"
on public.study_tasks
for delete
to authenticated
using ((select auth.uid()) = owner_id);

commit;
