-- =============================================================
-- Contact form submissions (used when EmailJS is not configured,
-- or as a backup — see js/contact.js).
-- Run once in Supabase SQL Editor.
-- =============================================================

create table public.contact_submissions (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  from_name     text not null,
  from_email    text not null,
  reason        text not null,
  reason_label  text,
  subject_line  text,
  message       text not null,
  constraint contact_reason_check check (reason in ('general', 'product_request')),
  constraint contact_from_name_len check (char_length(from_name) between 1 and 200),
  constraint contact_from_email_len check (char_length(from_email) between 3 and 320),
  constraint contact_message_len check (char_length(message) between 1 and 8000)
);

create index contact_submissions_created_at_idx on public.contact_submissions (created_at desc);

alter table public.contact_submissions enable row level security;

-- Visitors may insert only; no public read (view rows in Table Editor or SQL as service role).
create policy "Anyone may submit contact form"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

-- Optional: allow authenticated staff to read (adjust role / use Dashboard only).
-- create policy "Staff read contact submissions"
--   on public.contact_submissions for select to authenticated using (auth.role() = 'authenticated');

comment on table public.contact_submissions is
  'Messages from contact.html. For email to info@crowdcart.nl, configure EmailJS in js/contact.js or add an Edge Function + mail provider.';
