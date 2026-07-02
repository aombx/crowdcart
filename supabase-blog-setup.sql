-- =============================================================
-- Crowdcart Blog System — run once in Supabase SQL Editor
-- =============================================================

create table public.blog_posts (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  subtitle         text,
  slug             text unique not null,
  body             text,
  header_image_url text,
  published        boolean not null default false,
  published_at     timestamptz,
  read_time        int,       -- estimated reading time in minutes (optional)
  created_at       timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.blog_posts enable row level security;

-- Public: read published posts only (anon role)
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (published = true);

-- Authenticated (admin via Supabase dashboard): full CRUD access
create policy "Authenticated users have full access"
  on public.blog_posts for all
  to authenticated
  using (true)
  with check (true);

-- =============================================================
-- Admin workflow (no code deploys needed):
--
-- 1. Open Supabase → Table Editor → blog_posts
-- 2. Click "Insert row"
-- 3. Fill in: title, subtitle, slug (e.g. "my-first-post"),
--    body (markdown or HTML — *italics*, **bold**, blank lines, <em>, <p>, etc.)
-- 4. Set published = true, published_at = now()
-- 5. Post appears immediately on /blog.html
-- =============================================================
