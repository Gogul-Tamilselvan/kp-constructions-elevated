-- Create the storage bucket for project images
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

-- Set up security policies for the bucket
-- Allow public access to view images
create policy "Public Access"
on storage.objects for select
to public
using ( bucket_id = 'project-images' );

-- Allow authenticated admin users to insert images
create policy "Admin Upload Access"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'project-images' );

-- Allow authenticated admin users to delete images
create policy "Admin Delete Access"
on storage.objects for delete
to authenticated
using ( bucket_id = 'project-images' );

-- Allow authenticated admin users to update images
create policy "Admin Update Access"
on storage.objects for update
to authenticated
using ( bucket_id = 'project-images' );
