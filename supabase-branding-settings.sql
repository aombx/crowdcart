-- =============================================================
-- Crowdcart site logo URL (e.g. public Storage object)
-- Run once in Supabase SQL Editor.
-- =============================================================

create table public.branding_settings (
  id         smallint primary key default 1 check (id = 1),
  logo_url   text,
  updated_at timestamptz not null default now()
);

insert into public.branding_settings (id, logo_url)
values (1, null)
on conflict (id) do nothing;

alter table public.branding_settings enable row level security;

create policy "Public can read branding settings"
  on public.branding_settings for select
  using (true);

create policy "Authenticated users can manage branding settings"
  on public.branding_settings for all
  to authenticated
  using (true)
  with check (true);

-- =============================================================
-- 1. Storage: create a public bucket (e.g. "branding") if needed.
-- 2. Upload logo file (SVG/PNG/WebP).
-- 3. Copy public URL → Table Editor → branding_settings → id 1 → logo_url
--    Example: https://YOUR_PROJECT.supabase.co/storage/v1/object/public/branding/logo.svg
-- 4. Until logo_url is set, pages show the text fallback mark.
-- =============================================================
