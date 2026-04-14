-- Create storage bucket for hero images
insert into storage.buckets (id, name, public)
values ('hero-images', 'hero-images', true)
on conflict (id) do nothing;

-- Allow authenticated users to upload images
create policy "Authenticated users can upload hero images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'hero-images');

-- Allow authenticated users to update/replace images
create policy "Authenticated users can update hero images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'hero-images');

-- Allow authenticated users to delete images
create policy "Authenticated users can delete hero images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'hero-images');

-- Allow public read access (images are displayed on the website)
create policy "Anyone can view hero images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'hero-images');
