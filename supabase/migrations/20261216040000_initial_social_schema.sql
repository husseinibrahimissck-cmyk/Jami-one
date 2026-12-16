create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (char_length(display_name) between 1 and 80),
  bio text not null default '' check (char_length(bio) <= 500),
  is_private boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.follows (
  follower_id uuid not null references public.profiles (id) on delete cascade,
  followed_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (follower_id, followed_id),
  check (follower_id <> followed_id)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  audience text not null default 'private' check (audience in ('public', 'followers', 'private')),
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index posts_author_created_idx on public.posts (author_id, created_at desc);
create index comments_post_created_idx on public.comments (post_id, created_at);
create index follows_followed_status_idx on public.follows (followed_id, status);

alter table public.profiles enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.post_likes enable row level security;

revoke all on public.profiles, public.follows, public.posts, public.comments, public.post_likes from anon;
grant select, insert, update, delete on public.profiles, public.follows, public.posts, public.comments, public.post_likes to authenticated;

create policy "Profiles are visible to their owner or authenticated users"
  on public.profiles for select to authenticated
  using (
    id = (select auth.uid())
    or not is_private
    or exists (
      select 1 from public.follows f
      where f.follower_id = (select auth.uid())
        and f.followed_id = profiles.id
        and f.status = 'accepted'
    )
  );
create policy "Users update only their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "Users see follows they participate in"
  on public.follows for select to authenticated
  using (follower_id = (select auth.uid()) or followed_id = (select auth.uid()));
create policy "Users request follows as themselves"
  on public.follows for insert to authenticated
  with check (
    follower_id = (select auth.uid())
    and status = 'pending'
  );
create policy "Profile owners accept follow requests"
  on public.follows for update to authenticated
  using (followed_id = (select auth.uid()) and status = 'pending')
  with check (followed_id = (select auth.uid()) and status = 'accepted');

create function public.prevent_follow_identity_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.follower_id <> old.follower_id or new.followed_id <> old.followed_id then
    raise exception 'Follow participants cannot be changed';
  end if;
  return new;
end;
$$;

create trigger follows_identity_immutable
  before update on public.follows
  for each row execute function public.prevent_follow_identity_change();

create policy "Either participant can remove a follow"
  on public.follows for delete to authenticated
  using (follower_id = (select auth.uid()) or followed_id = (select auth.uid()));

create policy "Authors and eligible followers can read posts"
  on public.posts for select to authenticated
  using (
    author_id = (select auth.uid())
    or (
      audience = 'public'
      and exists (select 1 from public.profiles p where p.id = author_id and not p.is_private)
    )
    or (
      audience = 'followers'
      and exists (
        select 1 from public.follows f
        where f.follower_id = (select auth.uid())
          and f.followed_id = posts.author_id
          and f.status = 'accepted'
      )
    )
  );
create policy "Users publish posts only as themselves"
  on public.posts for insert to authenticated
  with check (author_id = (select auth.uid()));
create policy "Authors update or delete their own posts"
  on public.posts for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));
create policy "Authors delete their own posts"
  on public.posts for delete to authenticated
  using (author_id = (select auth.uid()));

create policy "Comments are visible only with their parent post"
  on public.comments for select to authenticated
  using (exists (select 1 from public.posts p where p.id = post_id));
create policy "Users comment as themselves on visible posts"
  on public.comments for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and exists (select 1 from public.posts p where p.id = post_id)
  );
create policy "Authors can delete their own comments"
  on public.comments for delete to authenticated
  using (author_id = (select auth.uid()));

create policy "Likes are visible only with their parent post"
  on public.post_likes for select to authenticated
  using (exists (select 1 from public.posts p where p.id = post_id));
create policy "Users like visible posts as themselves"
  on public.post_likes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.posts p where p.id = post_id)
  );
create policy "Users remove only their own likes"
  on public.post_likes for delete to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  supplied_dob date;
  supplied_name text;
  supplied_username text;
begin
  supplied_dob := (new.raw_user_meta_data ->> 'date_of_birth')::date;
  if supplied_dob is null or supplied_dob > current_date - interval '18 years' then
    raise exception 'Sign-up is currently available to adults aged 18 and over';
  end if;

  supplied_name := btrim(new.raw_user_meta_data ->> 'display_name');
  supplied_username := lower(btrim(new.raw_user_meta_data ->> 'username'));
  if supplied_name is null or char_length(supplied_name) not between 1 and 80 then
    raise exception 'A valid display name is required';
  end if;
  if supplied_username is null or supplied_username !~ '^[a-z0-9_]{3,24}$' then
    raise exception 'Username must be 3 to 24 letters, numbers, or underscores';
  end if;

  insert into public.profiles (id, username, display_name)
  values (new.id, supplied_username, supplied_name);
  return new;
end;
$$;

create trigger on_auth_user_created_create_profile
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();

revoke all on function public.create_profile_for_new_user()
  from public, anon, authenticated;
revoke all on function public.prevent_follow_identity_change()
  from public, anon, authenticated;
