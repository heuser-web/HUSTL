-- HUSTL foundation: campuses, landmarks, waitlist, and the .edu domain gate.
-- A campus is a row, not a constant. Everything user-facing hangs off campus_id.

create schema if not exists app;
comment on schema app is 'Internal helpers. Not exposed through the API.';

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create or replace function app.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Lowercased, trimmed domain part of an email; null unless exactly one "@".
create or replace function app.email_domain(p_email text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case
    when trim(p_email) ~ '^[^@[:space:]]+@[^@[:space:]]+$'
      then lower(split_part(trim(p_email), '@', 2))
    else null
  end;
$$;

-- True when domain is exactly campus_domain or a subdomain of it.
-- "student.unr.edu" matches "unr.edu"; "evilunr.edu" does not.
create or replace function app.domain_matches(p_domain text, p_campus_domain text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_domain is not null
    and p_campus_domain is not null
    and (
      p_domain = p_campus_domain
      or (
        length(p_domain) > length(p_campus_domain) + 1
        and right(p_domain, length(p_campus_domain) + 1) = '.' || p_campus_domain
      )
    );
$$;

create or replace function app.normalize_domains(p_domains text[])
returns text[]
language sql
immutable
set search_path = ''
as $$
  select coalesce(array_agg(lower(trim(d)) order by ord), '{}')
  from unnest(p_domains) with ordinality as t(d, ord);
$$;

-- ---------------------------------------------------------------------------
-- Campuses
-- ---------------------------------------------------------------------------

create table public.campuses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,39}$'),
  name text not null check (char_length(name) between 2 and 120),
  short_name text not null check (char_length(short_name) between 2 and 24),
  email_domains text[] not null
    check (cardinality(email_domains) between 1 and 10)
    check (email_domains = app.normalize_domains(email_domains)),
  timezone text not null default 'America/Los_Angeles',
  -- Service fee charged to buyers/posters, in basis points (800 = 8%).
  fee_bps integer not null default 800 check (fee_bps between 0 and 5000),
  -- Optional floor on the fee, in cents. 0 = no floor.
  min_fee_cents integer not null default 0 check (min_fee_cents between 0 and 10000),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.campuses is 'One row per school. Users are scoped to exactly one campus.';

create trigger campuses_set_updated_at
  before update on public.campuses
  for each row execute function app.set_updated_at();

-- A domain may belong to only one campus.
create or replace function app.assert_unique_campus_domains()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  clash text;
begin
  select d into clash
  from unnest(new.email_domains) d
  where exists (
    select 1 from public.campuses c
    where c.id <> new.id and d = any (c.email_domains)
  )
  limit 1;
  if clash is not null then
    raise exception 'email domain % already belongs to another campus', clash
      using errcode = 'unique_violation';
  end if;
  return new;
end;
$$;

create trigger campuses_unique_domains
  before insert or update of email_domains on public.campuses
  for each row execute function app.assert_unique_campus_domains();

alter table public.campuses enable row level security;

-- Campus names and domains are public (the sign-up screen needs them).
-- Writes happen only through admin tooling with the service role.
create policy "active campuses are public"
  on public.campuses for select
  to anon, authenticated
  using (is_active);

-- ---------------------------------------------------------------------------
-- Landmarks: the only "locations" HUSTL ever shows publicly.
-- ---------------------------------------------------------------------------

create table public.campus_landmarks (
  id uuid primary key default gen_random_uuid(),
  campus_id uuid not null references public.campuses (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  kind text not null check (kind in ('dorm', 'academic', 'dining', 'athletic', 'transit', 'outdoor', 'other')),
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  is_meetup_spot boolean not null default false,
  sort integer not null default 0,
  created_at timestamptz not null default now(),
  unique (campus_id, name)
);

create index campus_landmarks_campus_sort_idx on public.campus_landmarks (campus_id, sort);

-- Read policies are added with profiles in the auth migration (they need the
-- caller's campus). Until then RLS denies all API access.
alter table public.campus_landmarks enable row level security;

-- ---------------------------------------------------------------------------
-- Domain gate
-- ---------------------------------------------------------------------------

-- Which active campus (if any) an email belongs to. The most specific domain
-- wins. Used by the sign-in screen before an OTP is ever sent.
create or replace function public.campus_for_email(p_email text)
returns table (id uuid, slug text, name text, short_name text)
language sql
stable
security definer
set search_path = ''
as $$
  select c.id, c.slug, c.name, c.short_name
  from public.campuses c
  cross join lateral unnest(c.email_domains) as d
  where c.is_active
    and app.domain_matches(app.email_domain(p_email), d)
  order by length(d) desc
  limit 1;
$$;

revoke all on function public.campus_for_email(text) from public;
grant execute on function public.campus_for_email(text) to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Waitlist: "HUSTL isn't at your school yet"
-- ---------------------------------------------------------------------------

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique
    check (char_length(email) <= 254)
    check (email = lower(email))
    check (app.email_domain(email) is not null),
  school_name text not null check (char_length(school_name) between 2 and 120),
  source text not null default 'app' check (source in ('landing', 'gate', 'app')),
  created_at timestamptz not null default now()
);

-- No API access at all: rows go in only through join_waitlist(), and only
-- admins (service role) read them back.
alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;

-- Always succeeds the same way, so the response never reveals whether an
-- email was already on the list.
create or replace function public.join_waitlist(p_email text, p_school_name text, p_source text default 'app')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(trim(p_email));
  v_school text := trim(p_school_name);
begin
  if v_email is null or char_length(v_email) > 254 or app.email_domain(v_email) is null then
    raise exception 'invalid email' using errcode = 'check_violation';
  end if;
  if v_school is null or char_length(v_school) not between 2 and 120 then
    raise exception 'invalid school name' using errcode = 'check_violation';
  end if;
  if p_source not in ('landing', 'gate', 'app') then
    raise exception 'invalid source' using errcode = 'check_violation';
  end if;

  insert into public.waitlist (email, school_name, source)
  values (v_email, v_school, p_source)
  on conflict (email) do nothing;
end;
$$;

revoke all on function public.join_waitlist(text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text) to anon, authenticated, service_role;
