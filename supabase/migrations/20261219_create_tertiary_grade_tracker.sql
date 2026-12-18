-- Commune Bridge — nationwide unofficial tertiary grade tracker
-- Each signed-in learner owns their modules and assessment marks.
-- No institution results portal is accessed and no official result is created.

begin;

create table public.tertiary_modules (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  institution_id text not null,
  programme_name text not null,
  study_year smallint not null,
  module_code text,
  module_title text not null,
  credits numeric(6,2) not null,
  created_at timestamptz not null default now(),
  constraint tertiary_modules_institution_id_length
    check (char_length(btrim(institution_id)) between 1 and 80),
  constraint tertiary_modules_programme_length
    check (char_length(btrim(programme_name)) between 1 and 160),
  constraint tertiary_modules_year_range
    check (study_year between 1 and 12),
  constraint tertiary_modules_code_length
    check (module_code is null or char_length(btrim(module_code)) between 1 and 30),
  constraint tertiary_modules_title_length
    check (char_length(btrim(module_title)) between 1 and 160),
  constraint tertiary_modules_credits_range
    check (credits > 0 and credits <= 500)
);

comment on table public.tertiary_modules is
  'Private learner-entered tertiary modules for unofficial grade planning.';

create index tertiary_modules_owner_year_idx
  on public.tertiary_modules (owner_id, study_year, created_at);

create table public.tertiary_assessments (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.tertiary_modules (id) on delete cascade,
  owner_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null default 'Other',
  score numeric(7,2) not null,
  max_score numeric(7,2) not null,
  weight_percent numeric(6,2) not null,
  created_at timestamptz not null default now(),
  constraint tertiary_assessments_name_length
    check (char_length(btrim(name)) between 1 and 100),
  constraint tertiary_assessments_category_check
    check (category in ('Assignment', 'Quiz', 'Test', 'Exam', 'Project', 'Practical', 'Presentation', 'Other')),
  constraint tertiary_assessments_score_range
    check (score >= 0 and max_score > 0 and score <= max_score and max_score <= 100000),
  constraint tertiary_assessments_weight_range
    check (weight_percent > 0 and weight_percent <= 100)
);

comment on table public.tertiary_assessments is
  'Private learner-entered marks and weights. Never an official transcript.';

create index tertiary_assessments_owner_module_idx
  on public.tertiary_assessments (owner_id, module_id, created_at);

alter table public.tertiary_modules enable row level security;
alter table public.tertiary_assessments enable row level security;

revoke all on table public.tertiary_modules from public, anon, authenticated;
revoke all on table public.tertiary_assessments from public, anon, authenticated;

grant select, insert, update, delete on table public.tertiary_modules to authenticated;
grant select, insert, update, delete on table public.tertiary_assessments to authenticated;

create policy "Tertiary modules: select own"
on public.tertiary_modules for select to authenticated
using ((select auth.uid()) = owner_id);

create policy "Tertiary modules: insert own"
on public.tertiary_modules for insert to authenticated
with check ((select auth.uid()) = owner_id);

create policy "Tertiary modules: update own"
on public.tertiary_modules for update to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Tertiary modules: delete own"
on public.tertiary_modules for delete to authenticated
using ((select auth.uid()) = owner_id);

create policy "Tertiary assessments: select own modules"
on public.tertiary_assessments for select to authenticated
using (
  (select auth.uid()) = owner_id
  and exists (
    select 1 from public.tertiary_modules m
    where m.id = module_id and m.owner_id = (select auth.uid())
  )
);

create policy "Tertiary assessments: insert own modules"
on public.tertiary_assessments for insert to authenticated
with check (
  (select auth.uid()) = owner_id
  and exists (
    select 1 from public.tertiary_modules m
    where m.id = module_id and m.owner_id = (select auth.uid())
  )
);

create policy "Tertiary assessments: update own modules"
on public.tertiary_assessments for update to authenticated
using (
  (select auth.uid()) = owner_id
  and exists (
    select 1 from public.tertiary_modules m
    where m.id = module_id and m.owner_id = (select auth.uid())
  )
)
with check (
  (select auth.uid()) = owner_id
  and exists (
    select 1 from public.tertiary_modules m
    where m.id = module_id and m.owner_id = (select auth.uid())
  )
);

create policy "Tertiary assessments: delete own modules"
on public.tertiary_assessments for delete to authenticated
using (
  (select auth.uid()) = owner_id
  and exists (
    select 1 from public.tertiary_modules m
    where m.id = module_id and m.owner_id = (select auth.uid())
  )
);

commit;
