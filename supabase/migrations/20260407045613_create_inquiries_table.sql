-- Create inquiries table
create table if not exists public.inquiries (
  id serial primary key,
  first_name text not null,
  last_name text not null,
  email text not null,
  organisation text,
  interest text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.inquiries enable row level security;

-- Policy: allow anyone to insert (public contact form)
create policy "Anyone can submit an inquiry"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

-- Policy: only authenticated users can read inquiries (admin)
create policy "Authenticated users can read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

-- Policy: allow service role full access (backend API with service key)
create policy "Service role has full access"
  on public.inquiries
  for all
  to service_role
  using (true)
  with check (true);
