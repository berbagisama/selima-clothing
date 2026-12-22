create table if not exists public.store_settings (
  id text primary key default 'main' check (id = 'main'),
  ovo_number text not null default '',
  ovo_account_name text not null default '',
  dana_number text not null default '',
  dana_account_name text not null default '',
  bank_name text not null default '',
  bank_account_number text not null default '',
  bank_account_name text not null default '',
  qris_image_url text not null default '',
  qris_merchant_name text not null default '',
  payment_note text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.store_settings enable row level security;
grant select on public.store_settings to anon, authenticated;
grant insert, update on public.store_settings to authenticated;

drop policy if exists "Public can read Selima payment settings" on public.store_settings;
create policy "Public can read Selima payment settings"
  on public.store_settings for select
  using (true);

drop policy if exists "Sellers can insert Selima payment settings" on public.store_settings;
create policy "Sellers can insert Selima payment settings"
  on public.store_settings for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

drop policy if exists "Sellers can update Selima payment settings" on public.store_settings;
create policy "Sellers can update Selima payment settings"
  on public.store_settings for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

notify pgrst, 'reload schema';
