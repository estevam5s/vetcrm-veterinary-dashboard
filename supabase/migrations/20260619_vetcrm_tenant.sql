-- ====================================================================
-- VetCRM — dados clínicos multi-tenant (conta = clínica). RLS por clinic_id = auth.uid().
-- Cotas por plano aplicadas via trigger (pets/tutores/agendamentos).
-- ====================================================================

create table if not exists public.vet_owners (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  first_name text, last_name text, email text, phone text, address text,
  created_at timestamptz default now()
);
create table if not exists public.vet_pets (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, species text default 'dog', breed text, date_of_birth text,
  weight numeric, owner_id uuid references public.vet_owners(id) on delete set null,
  notes text, image_url text, created_at timestamptz default now()
);
create table if not exists public.vet_appointments (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  pet_id uuid references public.vet_pets(id) on delete cascade,
  owner_id uuid references public.vet_owners(id) on delete set null,
  date text, "time" text, type text default 'checkup', status text default 'scheduled',
  notes text, veterinarian text, created_at timestamptz default now()
);
create table if not exists public.vet_medical_records (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  pet_id uuid references public.vet_pets(id) on delete cascade,
  appointment_id uuid, date text, type text default 'note', title text, description text,
  veterinarian text, attachments text[] default '{}', created_at timestamptz default now()
);
create table if not exists public.vet_agent_settings (
  clinic_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  model text, temperature numeric, system_prompt text, updated_at timestamptz default now()
);

create index if not exists idx_vp_clinic on public.vet_pets(clinic_id);
create index if not exists idx_vo_clinic on public.vet_owners(clinic_id);
create index if not exists idx_va_clinic on public.vet_appointments(clinic_id);
create index if not exists idx_vmr_clinic on public.vet_medical_records(clinic_id);

-- RLS: cada clínica só vê os próprios dados (admin vê tudo)
do $$
declare t text;
begin
  foreach t in array array['vet_owners','vet_pets','vet_appointments','vet_medical_records','vet_agent_settings']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I_all on public.%I', t, t);
    execute format($p$create policy %I_all on public.%I for all using (clinic_id = auth.uid() or public.is_admin()) with check (clinic_id = auth.uid())$p$, t, t);
  end loop;
end $$;

-- Cota por plano: lê limits do plano da assinatura do usuário
create or replace function public.vet_plan_limit(p_user uuid, p_key text)
returns int language plpgsql stable security definer set search_path=public as $$
declare v_slug text; v_limit int;
begin
  select coalesce(s.plan_slug,'inicial') into v_slug from public.subscriptions s where s.user_id = p_user;
  select (limits->>p_key)::int into v_limit from public.plans where slug = coalesce(v_slug,'inicial');
  return coalesce(v_limit, -1);
end; $$;

create or replace function public.enforce_vet_quota()
returns trigger language plpgsql security definer set search_path=public as $$
declare v_limit int; v_count int; v_key text; v_label text;
begin
  if tg_table_name = 'vet_pets' then v_key:='pets'; v_label:='pets';
  elsif tg_table_name = 'vet_owners' then v_key:='tutores'; v_label:='tutores';
  elsif tg_table_name = 'vet_appointments' then v_key:='agendamentos_mes'; v_label:='agendamentos este mês';
  else return new; end if;

  v_limit := public.vet_plan_limit(new.clinic_id, v_key);
  if v_limit < 0 then return new; end if;  -- ilimitado

  if tg_table_name = 'vet_appointments' then
    select count(*) into v_count from public.vet_appointments where clinic_id = new.clinic_id and created_at >= date_trunc('month', now());
  elsif tg_table_name = 'vet_pets' then
    select count(*) into v_count from public.vet_pets where clinic_id = new.clinic_id;
  else
    select count(*) into v_count from public.vet_owners where clinic_id = new.clinic_id;
  end if;

  if v_count >= v_limit then
    raise exception 'Limite do plano atingido: % (máx % no seu plano). Faça upgrade para continuar.', v_label, v_limit using errcode='P0001';
  end if;
  return new;
end; $$;

drop trigger if exists trg_quota_pets on public.vet_pets;
create trigger trg_quota_pets before insert on public.vet_pets for each row execute function public.enforce_vet_quota();
drop trigger if exists trg_quota_owners on public.vet_owners;
create trigger trg_quota_owners before insert on public.vet_owners for each row execute function public.enforce_vet_quota();
drop trigger if exists trg_quota_appt on public.vet_appointments;
create trigger trg_quota_appt before insert on public.vet_appointments for each row execute function public.enforce_vet_quota();

grant select, insert, update, delete on public.vet_owners, public.vet_pets, public.vet_appointments, public.vet_medical_records, public.vet_agent_settings to authenticated;
