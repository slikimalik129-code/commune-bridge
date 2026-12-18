# Commune Bridge Changelog

## 2026-12-19 — Unofficial grade tracker and verified programme maps

- Added private nationwide Grade Tracker: learners at any ESHEC-listed institution can record programme, year, modules, credits, assessment marks and weightings.
- Added credit-weighted recorded standing, per-module recorded weighting and coverage, year filtering, deletion, loading/error/empty states and clear unofficial-use warnings. No institutional pass mark or classification is assumed.
- Added two RLS-protected learner-owned tables with owner-only policies and assessment-to-own-module checks.
- Added Verified Module Maps pilot with five Botho University Eswatini programmes, 40 published semesters and 202 official module rows, source links and choice-group warnings.
- UNESWA engineering booklet module tables were located but contain material internal inconsistencies in codes and totals; they are withheld from the public catalogue pending registrar/department confirmation.

## 2026-12-18 — Nationwide Tertiary Navigator launched

- Added searchable Eswatini tertiary directory linked from the Education sidebar.
- Covers all 47 institution and centre entries transcribed from ESHEC's registered institutions and accredited learning programmes register, updated 25 March 2026.
- Includes 312 listed programme entries across public, government-funded, private higher education and public/private TVET categories.
- Shows each institution's ESHEC category and registration status, including suspended-programme warnings.
- Clearly identifies the register, last-updated date, source link and limitations; no private student records or institution results portals are accessed.
- Detailed year/module maps and the unofficial gradebook are the next implementation stage and are not claimed as part of this directory release.

## 2026-12-18 — Education-level-aware Study Planner

- Added shared starter taxonomy covering Pre-school, Primary, Junior Certificate, EGCSE, Tertiary, TVET and Adult/Professional learning.
- Added subject mappings per level and clearly labelled them as a planning starting point, not an official curriculum.
- New tasks now record an education level and optional matching subject, with server-side validation constraints.
- Task cards display level/subject badges and can be filtered by education level.
- Existing unlabelled tasks remain valid as General tasks; RLS remains enabled and owner-scoped.

## 2026-12-18 — Prototype truth and quality cleanup

- Clearly distinguished the live secure Study Planner from prototype, planned, sample and demonstration content.
- Removed false emergency-dispatch, active-driver, live-translation and invented usage claims from public screens and notifications.
- Disabled or removed nonfunctional order, booking, registration, SOS and chat controls.
- Labelled sample progress, sample businesses and planned accessibility features honestly.
- Cleared all project ESLint errors and warnings; TypeScript and production build pass.

## 2026-12-18 — Production release verified

- Released the secure Study Planner to the existing Vercel Production project.
- Production configuration includes `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (values remain private).
- Confirmed sign-in and private Study Planner work on the live site.

## 2026-12-18 — Secure Study Planner milestone

- Added Supabase email/password account creation, confirmation guidance, sign-in, session persistence, and sign-out for the Study Planner.
- Replaced seeded checklist tasks with private `study_tasks` records owned by the signed-in user.
- Added validated task creation, completion toggling, deletion, loading/empty/error/success states, and request timeout handling.
- Added database migration enabling RLS with own-row policies and no anonymous access.
- Verified create, reload persistence, update, delete, sign-out/sign-in, and isolation between two confirmed test accounts.

The earlier experimental `study_plans` table remains locked down and is not used by this release.
