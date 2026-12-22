create table public.videos (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  creator text not null,
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '',
  category text not null,
  visibility text not null check (visibility in ('public','private')),
  path text not null unique,
  created_at timestamptz not null default now()
);
alter table public.videos enable row level security;
grant select on public.videos to anon, authenticated;
grant insert on public.videos to authenticated;
create policy "read public or own" on public.videos for select
  using (visibility = 'public' or user_id = auth.uid());
create policy "add own" on public.videos for insert to authenticated
  with check (user_id = auth.uid() and split_part(path, '/', 1) = auth.uid()::text);

insert into storage.buckets (id, name, public) values ('videos', 'videos', false);
create policy "upload to own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "remove own files" on storage.objects for delete to authenticated
  using (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "watch public or own" on storage.objects for select
  using (bucket_id = 'videos' and ((storage.foldername(name))[1] = auth.uid()::text
    or exists (select 1 from public.videos v where v.path = objects.name and v.visibility = 'public')));
