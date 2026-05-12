-- =============================================================
-- Crowdcart homepage hero carousel — run once in Supabase SQL Editor
-- =============================================================

create table public.hero_carousel_slides (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  subtitle         text,
  image_url        text,
  button_label     text not null,
  button_url       text not null,
  active           boolean not null default false,
  sort_order       int not null default 0,
  created_at       timestamptz not null default now()
);

alter table public.hero_carousel_slides enable row level security;

-- Site visitors (anon key): only active slides
create policy "Public can read active hero carousel slides"
  on public.hero_carousel_slides for select
  using (active = true);

-- Logged-in Supabase users (e.g. dashboard / future admin): manage rows
create policy "Authenticated users have full access to hero carousel"
  on public.hero_carousel_slides for all
  to authenticated
  using (true)
  with check (true);

-- =============================================================
-- Admin workflow:
-- 1. Table Editor → hero_carousel_slides → Insert row
-- 2. Set active = true, sort_order (lower = earlier after default slide)
-- 3. Fill title, subtitle (optional), image_url (https URL), button_label, button_url
-- 4. Reload index.html — slide appears after the fixed i18n hero
-- =============================================================
