-- Commune Bridge — education-level-aware Study Planner tasks
-- Additive migration for the existing private study_tasks table.
-- Existing tasks remain valid with NULL metadata (shown as General tasks).
-- RLS and owner-only policies remain enabled and unchanged.

begin;

alter table public.study_tasks
  add column education_level text,
  add column subject text;

alter table public.study_tasks
  add constraint study_tasks_education_level_check
  check (
    education_level is null
    or education_level in (
      'pre_school',
      'primary',
      'junior_certificate',
      'egcse',
      'tertiary',
      'tvet',
      'adult_professional'
    )
  );

alter table public.study_tasks
  add constraint study_tasks_subject_length
  check (
    subject is null
    or char_length(btrim(subject)) between 1 and 80
  );

comment on column public.study_tasks.education_level is
  'Optional education-level code from the shared Commune Bridge starter taxonomy.';

comment on column public.study_tasks.subject is
  'Optional subject code from the shared Commune Bridge starter taxonomy.';

commit;
