-- =============================================================
-- Profiles: allow nationality "Other" — run in Supabase SQL Editor
-- =============================================================
-- Fixes: new row for relation "profiles" violates check constraint
-- "profiles_nationality_check"
--
-- The app sends: Hungarian | Romanian | Bulgarian | Other

alter table public.profiles
  drop constraint if exists profiles_nationality_check;

alter table public.profiles
  add constraint profiles_nationality_check
  check (
    nationality is null
    or nationality in (
      'Hungarian',
      'Romanian',
      'Bulgarian',
      'Other'
    )
  );

-- If drop/add fails, list constraints on profiles:
-- select conname, pg_get_constraintdef(oid)
-- from pg_constraint
-- where conrelid = 'public.profiles'::regclass;
