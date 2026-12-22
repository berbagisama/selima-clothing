create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  subcategory text not null,
  subcategory_label text not null,
  price numeric(12, 2) not null check (price >= 0),
  description text not null default '',
  image_seed integer not null default 1,
  image_url text,
  alt text not null default '',
  badge text not null default '',
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

drop policy if exists "Public can read active Selima products" on public.products;
create policy "Public can read active Selima products"
  on public.products for select
  using (is_active = true or (auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

drop policy if exists "Sellers can insert Selima products" on public.products;
create policy "Sellers can insert Selima products"
  on public.products for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

drop policy if exists "Sellers can update Selima products" on public.products;
create policy "Sellers can update Selima products"
  on public.products for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

drop policy if exists "Sellers can delete Selima products" on public.products;
create policy "Sellers can delete Selima products"
  on public.products for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'seller');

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
  whatsapp_number text not null default '',
  phone_number text not null default '',
  instagram_handle text not null default '',
  tiktok_handle text not null default '',
  contact_email text not null default '',
  custom_categories jsonb not null default '[]'::jsonb,
  custom_payment_methods jsonb not null default '[]'::jsonb,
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

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read Selima product images" on storage.objects;
create policy "Public can read Selima product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Sellers can upload Selima product images" on storage.objects;
create policy "Sellers can upload Selima product images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'product-images'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'seller'
  );

drop policy if exists "Sellers can update Selima product images" on storage.objects;
create policy "Sellers can update Selima product images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'product-images'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'seller'
  )
  with check (
    bucket_id = 'product-images'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'seller'
  );

drop policy if exists "Sellers can delete Selima product images" on storage.objects;
create policy "Sellers can delete Selima product images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'product-images'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'seller'
  );
