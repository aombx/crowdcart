-- =============================================================
-- Crowdcart default (first) hero slide — optional background image
-- Run once in Supabase SQL Editor. Text stays in js/i18n.js (data-i18n).
-- =============================================================

create table public.hero_static_settings (
  id                     smallint primary key default 1 check (id = 1),
  background_image_url   text,
  updated_at             timestamptz not null default now()
);

insert into public.hero_static_settings (id, background_image_url)
values (1, null)
on conflict (id) do nothing;

alter table public.hero_static_settings enable row level security;

create policy "Public can read hero static settings"
  on public.hero_static_settings for select
  using (true);

create policy "Authenticated users can manage hero static settings"
  on public.hero_static_settings for all
  to authenticated
  using (true)
  with check (true);

-- =============================================================
-- Set image: Table Editor → hero_static_settings → row id = 1
-- → background_image_url = public HTTPS URL (e.g. Storage)
-- Reload homepage — first carousel slide shows image behind i18n copy
-- =============================================================
