-- ============================================================
-- Sarkari Jankari — Admin Control Center migration
-- Supabase Dashboard > SQL Editor me poori file EK BAAR chalao.
-- Iske baad admin panel ki poori powers chalu hongi:
-- draft / archive / trash / recover, pin, schedule, expiry,
-- job/scheme/SEO extra fields (meta), audit log, site settings.
-- File dobara chalane par bhi koi nuksan nahi (idempotent hai).
-- ============================================================

-- Posts me naye column
alter table public.posts add column if not exists status text not null default 'published';
alter table public.posts add column if not exists is_pinned boolean not null default false;
alter table public.posts add column if not exists schedule_at date;
alter table public.posts add column if not exists expires_at date;
alter table public.posts add column if not exists meta jsonb not null default '{}'::jsonb;
alter table public.posts add column if not exists updated_by text not null default '';

-- Purani post ka status is_published se milao
update public.posts set status = case when is_published then 'published' else 'draft' end
where status is null or status = '';

-- Visitor sirf live post padhe: published + schedule aa gaya + expiry nahi hui
drop policy if exists posts_public_read on public.posts;
create policy posts_public_read on public.posts
  for select to anon, authenticated
  using (
    public.is_admin()
    or (
      is_published = true
      and status = 'published'
      and (schedule_at is null or schedule_at <= current_date)
      and (expires_at is null or expires_at >= current_date)
    )
  );

-- Audit log: kis admin ne kab kya badla
create table if not exists public.admin_audit (
  id bigint generated always as identity primary key,
  admin_email text not null default '',
  action text not null default '',
  post_id text,
  detail text not null default '',
  created_at timestamptz not null default now()
);
alter table public.admin_audit enable row level security;
drop policy if exists admin_audit_admin_all on public.admin_audit;
create policy admin_audit_admin_all on public.admin_audit
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
grant select, insert on public.admin_audit to authenticated;

-- Site settings: website naam, tagline, nayi category (sab visitor ko dikhe)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
  for select to anon, authenticated
  using (true);
drop policy if exists site_settings_admin_write on public.site_settings;
create policy site_settings_admin_write on public.site_settings
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
