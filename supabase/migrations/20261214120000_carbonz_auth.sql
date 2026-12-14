-- CarbonZ: desktop sign-in hand-off, plan in app_metadata, early-access list.

-- One-time codes for the desktop hand-off. Only the service role (edge functions) touches this table.
create table public.desktop_auth_codes (
  code_hash      text primary key,              -- sha256 hex of the code; the code itself is never stored
  user_id        uuid not null references auth.users(id) on delete cascade,
  code_challenge text not null,                 -- base64url(sha256(code_verifier))
  state          text not null,
  created_at     timestamptz not null default now(),
  expires_at     timestamptz not null default now() + interval '5 minutes',
  used_at        timestamptz
);
create index desktop_auth_codes_expires_idx on public.desktop_auth_codes (expires_at);
create index desktop_auth_codes_user_idx on public.desktop_auth_codes (user_id);
alter table public.desktop_auth_codes enable row level security;
-- No policies: anon and authenticated users cannot read or write it.
revoke all on public.desktop_auth_codes from anon, authenticated;

-- Atomically consume a code: succeeds once, only while unexpired. Called by desktop-exchange with the service role.
create or replace function public.consume_desktop_code(p_code_hash text)
returns table (user_id uuid, code_challenge text)
language sql
security definer
set search_path = ''
as $$
  update public.desktop_auth_codes
     set used_at = now()
   where code_hash = p_code_hash
     and used_at is null
     and expires_at > now()
  returning user_id, code_challenge;
$$;
revoke all on function public.consume_desktop_code(text) from public, anon, authenticated;

-- Housekeeping: drop codes older than a day.
create or replace function public.purge_desktop_codes()
returns void language sql security definer set search_path = '' as $$
  delete from public.desktop_auth_codes where created_at < now() - interval '1 day';
$$;
revoke all on function public.purge_desktop_codes() from public, anon, authenticated;

-- Every new user starts on the Free plan with no organisation. app_metadata can't be edited by users.
create or replace function public.set_default_plan()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.raw_app_meta_data := coalesce(new.raw_app_meta_data, '{}'::jsonb)
    || jsonb_build_object('plan', coalesce(new.raw_app_meta_data->>'plan', 'free'))
    || jsonb_build_object('org_id', new.raw_app_meta_data->'org_id');
  return new;
end;
$$;
revoke all on function public.set_default_plan() from public, anon, authenticated;
create trigger set_default_plan
  before insert on auth.users
  for each row execute function public.set_default_plan();

-- Early-access list for the download page. Anyone can add an email; nobody can read the list through the API.
create table public.early_access (
  id         bigint generated always as identity primary key,
  email      text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$' and length(email) <= 254),
  source     text not null default 'download' check (source in ('download', 'signin', 'pricing')),
  created_at timestamptz not null default now()
);
create unique index early_access_email_idx on public.early_access (lower(email));
alter table public.early_access enable row level security;
create policy "anyone can join early access" on public.early_access
  for insert to anon, authenticated with check (true);
revoke all on public.early_access from anon, authenticated;
grant insert on public.early_access to anon, authenticated;
