create table if not exists public.working_boy_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.working_boy_projects enable row level security;

create policy "Public can read working boy project records"
  on public.working_boy_projects
  for select
  to anon, authenticated
  using (true);

insert into public.working_boy_projects (name, slug, notes)
values (
  'Working Boy',
  'working-boy',
  'Temporary project record for the Working Boy state tax credits page.'
)
on conflict (slug) do update set
  name = excluded.name,
  notes = excluded.notes,
  updated_at = now();
