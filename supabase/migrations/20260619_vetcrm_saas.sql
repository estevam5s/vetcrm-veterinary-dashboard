-- ====================================================================
-- VetCRM — SaaS schema (perfis + suporte + segurança + admin multi-SaaS)
-- Idempotente. Roda sobre o schema de billing da skill (plans/subscriptions/payment_events/cancellation_feedback).
-- ====================================================================

create extension if not exists "pgcrypto";

-- ---------- PROFILES (role + plano + origem/referral) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  clinic_name text,
  avatar_url text,
  role text not null default 'user',           -- user | admin
  plan_slug text default 'inicial',
  referral_source text,                          -- onde encontrou a plataforma
  onboarded boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists plan_slug text default 'inicial';
alter table public.profiles add column if not exists referral_source text;
alter table public.profiles add column if not exists clinic_name text;
alter table public.profiles add column if not exists onboarded boolean default false;
alter table public.profiles enable row level security;
drop policy if exists prof_self_read on public.profiles;
create policy prof_self_read on public.profiles for select using (auth.uid() = id or public.is_admin());
drop policy if exists prof_self_upd on public.profiles;
create policy prof_self_upd on public.profiles for update using (auth.uid() = id or public.is_admin());
drop policy if exists prof_self_ins on public.profiles;
create policy prof_self_ins on public.profiles for insert with check (auth.uid() = id);
drop policy if exists prof_admin_all on public.profiles;
create policy prof_admin_all on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles (id, email, full_name, referral_source)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'referral_source')
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
drop trigger if exists trg_touch_profiles on public.profiles;
create trigger trg_touch_profiles before update on public.profiles for each row execute function public.touch_updated_at();

-- ---------- SUPORTE (Pro prioritário; admin vê tudo) ----------
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  email text, subject text not null, message text not null,
  priority boolean default false, status text not null default 'open',
  admin_reply text,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.support_messages enable row level security;
drop policy if exists sm_self on public.support_messages;
create policy sm_self on public.support_messages for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists sm_ins on public.support_messages;
create policy sm_ins on public.support_messages for insert with check (user_id = auth.uid());
drop policy if exists sm_admin on public.support_messages;
create policy sm_admin on public.support_messages for all using (public.is_admin()) with check (public.is_admin());
drop trigger if exists trg_touch_sm on public.support_messages;
create trigger trg_touch_sm before update on public.support_messages for each row execute function public.touch_updated_at();

-- ---------- SEGURANÇA: signup por IP + tentativas de login (brute force) ----------
create table if not exists public.signup_log (
  id uuid primary key default gen_random_uuid(),
  ip text not null, email text, user_id uuid, created_at timestamptz default now()
);
create index if not exists idx_signup_ip on public.signup_log(ip, created_at desc);
alter table public.signup_log enable row level security;
drop policy if exists signup_admin on public.signup_log;
create policy signup_admin on public.signup_log for select using (public.is_admin());

create table if not exists public.login_attempts (
  id bigint generated always as identity primary key,
  ip text, email text, success boolean default false,
  user_agent text, created_at timestamptz default now()
);
create index if not exists idx_login_ip on public.login_attempts(ip, created_at desc);
create index if not exists idx_login_email on public.login_attempts(email, created_at desc);
alter table public.login_attempts enable row level security;
drop policy if exists la_admin on public.login_attempts;
create policy la_admin on public.login_attempts for select using (public.is_admin());

-- ---------- PAGAMENTOS (histórico; alimentado pelo webhook invoice.paid) ----------
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  stripe_invoice_id text unique, stripe_customer_id text,
  amount numeric(12,2) default 0, currency text default 'brl',
  status text, plan_slug text, period_start timestamptz, period_end timestamptz,
  invoice_url text, created_at timestamptz default now()
);
create index if not exists idx_payments_user on public.payments(user_id, created_at desc);
alter table public.payments enable row level security;
drop policy if exists pay_self on public.payments;
create policy pay_self on public.payments for select using (user_id = auth.uid() or public.is_admin());

-- ---------- VISITANTES (módulo admin + globo) ----------
create table if not exists public.visitor_events (
  id bigint generated always as identity primary key,
  product text default 'vetcrm', path text, ip text,
  country text, country_code text, city text, lat numeric, lng numeric,
  device text, browser text, os text, referer text, source text,
  created_at timestamptz default now()
);
create index if not exists idx_visitor_created on public.visitor_events(created_at desc);
alter table public.visitor_events enable row level security;
drop policy if exists vis_admin on public.visitor_events;
create policy vis_admin on public.visitor_events for select using (public.is_admin());

-- ---------- ADMIN: produtos SaaS (multi-produto) ----------
create table if not exists public.saas_products (
  id uuid primary key default gen_random_uuid(),
  slug text unique, name text not null, description text, category text,
  status text default 'ativo', domain text, vercel_url text, repo_url text,
  supabase_ref text, supabase_url text,
  monthly_price numeric(10,2) default 0, yearly_price numeric(10,2) default 0, lifetime_price numeric(10,2) default 0,
  clients int default 0, mrr numeric(12,2) default 0, costs numeric(12,2) default 0,
  sort_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.saas_products enable row level security;
drop policy if exists sp_admin on public.saas_products;
create policy sp_admin on public.saas_products for all using (public.is_admin()) with check (public.is_admin());
drop trigger if exists trg_touch_sp on public.saas_products;
create trigger trg_touch_sp before update on public.saas_products for each row execute function public.touch_updated_at();

-- ---------- ADMIN: financeiro ----------
create table if not exists public.saas_finance (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.saas_products(id) on delete cascade,
  kind text not null, category text, description text,
  amount numeric(12,2) not null default 0, occurred_at date default current_date, created_at timestamptz default now()
);
alter table public.saas_finance enable row level security;
drop policy if exists sf_admin on public.saas_finance;
create policy sf_admin on public.saas_finance for all using (public.is_admin()) with check (public.is_admin());

-- ---------- ADMIN: promoções / cupons ----------
create table if not exists public.saas_offers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.saas_products(id) on delete set null,
  name text, code text, kind text default 'percent', value numeric(10,2) default 0,
  stripe_coupon_id text, active boolean default true,
  starts_at timestamptz, ends_at timestamptz, created_at timestamptz default now()
);
alter table public.saas_offers enable row level security;
drop policy if exists so_admin on public.saas_offers;
create policy so_admin on public.saas_offers for all using (public.is_admin()) with check (public.is_admin());

-- ---------- ADMIN: SEO ----------
create table if not exists public.seo_settings (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.saas_products(id) on delete cascade,
  meta_title text, meta_description text, og_image text, twitter_card text default 'summary_large_image',
  canonical text, robots text default 'index, follow', sitemap_url text,
  ga_id text, gtm_id text, gsc_token text, updated_at timestamptz default now()
);
alter table public.seo_settings enable row level security;
drop policy if exists seo_admin on public.seo_settings;
create policy seo_admin on public.seo_settings for all using (public.is_admin()) with check (public.is_admin());

-- ---------- ADMIN: monitoramento ----------
create table if not exists public.monitoring_checks (
  id uuid primary key default gen_random_uuid(),
  service text not null, status text default 'unknown', latency_ms int, checked_at timestamptz default now()
);
alter table public.monitoring_checks enable row level security;
drop policy if exists mon_admin on public.monitoring_checks;
create policy mon_admin on public.monitoring_checks for all using (public.is_admin()) with check (public.is_admin());

-- ---------- ADMIN: logs / auditoria ----------
create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor uuid, actor_email text, level text default 'info',  -- info | warn | error | security
  action text not null, target text, meta jsonb default '{}'::jsonb, created_at timestamptz default now()
);
create index if not exists idx_audit_created on public.audit_logs(created_at desc);
alter table public.audit_logs enable row level security;
drop policy if exists audit_admin on public.audit_logs;
create policy audit_admin on public.audit_logs for select using (public.is_admin());

-- ---------- ADMIN: API keys (API administrativa) ----------
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  name text, key_hash text not null, prefix text, scopes text[] default '{}',
  active boolean default true, last_used_at timestamptz, created_at timestamptz default now()
);
alter table public.api_keys enable row level security;
drop policy if exists ak_admin on public.api_keys;
create policy ak_admin on public.api_keys for all using (public.is_admin()) with check (public.is_admin());

-- ---------- GRANTS ----------
grant select, insert, update, delete on public.support_messages to authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.payments to authenticated;
grant all on public.profiles, public.support_messages, public.signup_log, public.login_attempts,
  public.payments, public.visitor_events, public.saas_products, public.saas_finance, public.saas_offers,
  public.seo_settings, public.monitoring_checks, public.audit_logs, public.api_keys to service_role;
