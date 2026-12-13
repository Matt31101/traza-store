-- TRAZA — esquema inicial
-- Ejecutar en el SQL Editor de Supabase o con `supabase db push`.
-- Las políticas asumen el rol `service_role` para las rutas server-side y
-- `anon` / `authenticated` para el cliente.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tipos
-- ---------------------------------------------------------------------------
do $$ begin
  create type product_fit as enum ('oversize', 'boxy', 'regular', 'relajado', 'baggy', 'entallado');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum ('pendiente', 'pagado', 'preparando', 'enviado', 'entregado');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_method as enum ('transferencia', 'mercadopago', 'gocuotas');
exception when duplicate_object then null; end $$;

do $$ begin
  create type shipping_method as enum ('domicilio', 'retiro');
exception when duplicate_object then null; end $$;

do $$ begin
  create type contact_topic as enum ('pedido', 'talle', 'cambio', 'mayorista', 'otro');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Utilidades
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') in ('admin', 'staff'),
    false
  );
$$;

-- ---------------------------------------------------------------------------
-- Catálogo
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  image_path text,
  sizes_label text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  image_path text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category_id uuid not null references public.categories (id) on delete restrict,
  price integer not null check (price >= 0),
  compare_at_price integer check (compare_at_price is null or compare_at_price >= price),
  description text not null default '',
  details text[] not null default '{}',
  composition text not null default '',
  care text[] not null default '{}',
  fit product_fit not null default 'regular',
  model_notes text not null default '',
  rating numeric(2, 1) not null default 0 check (rating >= 0 and rating <= 5),
  review_count integer not null default 0 check (review_count >= 0),
  is_new boolean not null default false,
  best_seller boolean not null default false,
  teen boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_published_idx on public.products (published, created_at desc);
create index if not exists products_teen_idx on public.products (teen) where teen;

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  src text not null,
  alt text not null default '',
  position integer not null default 0
);

create index if not exists product_images_product_idx on public.product_images (product_id, position);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  color_name text not null,
  color_slug text not null,
  color_hex text not null check (color_hex ~ '^#[0-9A-Fa-f]{6}$'),
  size text not null,
  stock integer not null default 0 check (stock >= 0),
  sku text unique,
  created_at timestamptz not null default now(),
  unique (product_id, color_slug, size)
);

create index if not exists product_variants_product_idx on public.product_variants (product_id);
create index if not exists product_variants_stock_idx on public.product_variants (stock) where stock <= 5;

create table if not exists public.product_collections (
  product_id uuid not null references public.products (id) on delete cascade,
  collection_id uuid not null references public.collections (id) on delete cascade,
  position integer not null default 0,
  primary key (product_id, collection_id)
);

create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  line text not null default '',
  address text not null,
  city text not null default 'Mar del Plata',
  hours text not null default '',
  phone text not null default '',
  maps_url text not null default '',
  pickup boolean not null default true,
  image_path text,
  position integer not null default 0
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products (id) on delete cascade,
  author text not null,
  city text not null default '',
  rating integer not null check (rating between 1 and 5),
  body text not null,
  verified boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists reviews_product_idx on public.reviews (product_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Pedidos
-- ---------------------------------------------------------------------------
create table if not exists public.orders (
  id text primary key,
  user_id uuid references auth.users (id) on delete set null,
  status order_status not null default 'pendiente',
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  dni text not null,
  subtotal integer not null check (subtotal >= 0),
  discount integer not null default 0 check (discount >= 0),
  shipping_cost integer not null default 0 check (shipping_cost >= 0),
  total integer not null check (total >= 0),
  shipping_method shipping_method not null default 'domicilio',
  store_id uuid references public.stores (id) on delete set null,
  address text,
  city text,
  province text,
  postal_code text,
  payment payment_method not null,
  coupon_code text,
  notes text,
  payment_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_email_idx on public.orders (lower(email));
create index if not exists orders_status_idx on public.orders (status, created_at desc);
create index if not exists orders_user_idx on public.orders (user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  variant_id uuid references public.product_variants (id) on delete set null,
  name_snapshot text not null,
  image_snapshot text,
  unit_price integer not null check (unit_price >= 0),
  qty integer not null check (qty > 0),
  size text not null,
  color_name text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists order_items_order_idx on public.order_items (order_id);

-- ---------------------------------------------------------------------------
-- Marketing / contacto
-- ---------------------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'web',
  confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  topic contact_topic not null default 'otro',
  message text not null,
  status text not null default 'nuevo',
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  dni text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
for each row execute function public.set_updated_at();

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at before update on public.orders
for each row execute function public.set_updated_at();

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

-- Crea el perfil automáticamente al registrarse.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_collections enable row level security;
alter table public.stores enable row level security;
alter table public.reviews enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;
alter table public.profiles enable row level security;

-- Lectura pública del catálogo
drop policy if exists "categories public read" on public.categories;
create policy "categories public read" on public.categories for select using (true);

drop policy if exists "collections public read" on public.collections;
create policy "collections public read" on public.collections for select using (true);

drop policy if exists "stores public read" on public.stores;
create policy "stores public read" on public.stores for select using (true);

drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products for select using (published or public.is_staff());

drop policy if exists "products staff write" on public.products;
create policy "products staff write" on public.products for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "product images public read" on public.product_images;
create policy "product images public read" on public.product_images for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.published or public.is_staff()))
);

drop policy if exists "product images staff write" on public.product_images;
create policy "product images staff write" on public.product_images for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "variants public read" on public.product_variants;
create policy "variants public read" on public.product_variants for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.published or public.is_staff()))
);

drop policy if exists "variants staff write" on public.product_variants;
create policy "variants staff write" on public.product_variants for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "product collections public read" on public.product_collections;
create policy "product collections public read" on public.product_collections for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.published or public.is_staff()))
);

drop policy if exists "product collections staff write" on public.product_collections;
create policy "product collections staff write" on public.product_collections for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "reviews public read" on public.reviews;
create policy "reviews public read" on public.reviews for select using (published or public.is_staff());

drop policy if exists "reviews staff write" on public.reviews;
create policy "reviews staff write" on public.reviews for all using (public.is_staff()) with check (public.is_staff());

-- Pedidos: el cliente crea el pedido y solo ve los propios.
drop policy if exists "orders public insert" on public.orders;
create policy "orders public insert" on public.orders for insert with check (true);

drop policy if exists "orders owner read" on public.orders;
create policy "orders owner read" on public.orders for select using (
  public.is_staff() or (auth.uid() is not null and user_id = auth.uid())
);

drop policy if exists "orders staff update" on public.orders;
create policy "orders staff update" on public.orders for update using (public.is_staff()) with check (public.is_staff());

drop policy if exists "order items public insert" on public.order_items;
create policy "order items public insert" on public.order_items for insert with check (true);

drop policy if exists "order items owner read" on public.order_items;
create policy "order items owner read" on public.order_items for select using (
  public.is_staff() or exists (
    select 1 from public.orders o
    where o.id = order_id and auth.uid() is not null and o.user_id = auth.uid()
  )
);

-- Invitados: recuperar un pedido con id + email mediante RPC.
create or replace function public.get_guest_order(p_order_id text, p_email text)
returns setof public.orders
language sql
stable
security definer set search_path = public
as $$
  select * from public.orders
  where id = p_order_id and lower(email) = lower(p_email)
  limit 1;
$$;

revoke all on function public.get_guest_order(text, text) from public;
grant execute on function public.get_guest_order(text, text) to anon, authenticated;

-- Newsletter y contacto: solo inserción pública.
drop policy if exists "newsletter public insert" on public.newsletter_subscribers;
create policy "newsletter public insert" on public.newsletter_subscribers for insert with check (true);

drop policy if exists "newsletter staff read" on public.newsletter_subscribers;
create policy "newsletter staff read" on public.newsletter_subscribers for select using (public.is_staff());

drop policy if exists "contact public insert" on public.contact_messages;
create policy "contact public insert" on public.contact_messages for insert with check (true);

drop policy if exists "contact staff read" on public.contact_messages;
create policy "contact staff read" on public.contact_messages for select using (public.is_staff());

-- Perfiles
drop policy if exists "profiles owner read" on public.profiles;
create policy "profiles owner read" on public.profiles for select using (auth.uid() = id or public.is_staff());

drop policy if exists "profiles owner update" on public.profiles;
create policy "profiles owner update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles owner insert" on public.profiles;
create policy "profiles owner insert" on public.profiles for insert with check (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Storage: imágenes de productos
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

drop policy if exists "product images public read" on storage.objects;
create policy "product images public read" on storage.objects for select
using (bucket_id = 'product-images');

drop policy if exists "product images staff write" on storage.objects;
create policy "product images staff write" on storage.objects for all
using (bucket_id = 'product-images' and public.is_staff())
with check (bucket_id = 'product-images' and public.is_staff());
