-- =============================================================
-- Scheduled group buy opening — run in Supabase SQL Editor
-- =============================================================
-- When opens_at is set to a future time, the group buy still
-- appears as active but ordering is blocked until opens_at <= now().
-- Leave opens_at NULL for immediate ordering (default behavior).

alter table public.group_buys
  add column if not exists opens_at timestamptz;

comment on column public.group_buys.opens_at is
  'If set, customers cannot place orders until this timestamp. NULL = open immediately.';

-- Example: open for orders 24 hours from now (UTC)
-- update public.group_buys
--   set opens_at = now() + interval '24 hours'
--   where id = 'your-group-buy-uuid';

-- Block orders before opens_at (defense in depth; UI also locks)
create or replace function public.prevent_order_before_group_buy_open()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  open_time timestamptz;
begin
  select gb.opens_at into open_time
  from public.group_buys gb
  where gb.id = new.group_buy_id;

  if open_time is not null and open_time > now() then
    raise exception 'Group buy has not opened yet'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

drop trigger if exists orders_check_group_buy_open on public.orders;

create trigger orders_check_group_buy_open
  before insert on public.orders
  for each row
  execute procedure public.prevent_order_before_group_buy_open();
