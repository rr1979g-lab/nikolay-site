-- Rodnya (family tree at /rodnya/): run once in its own Supabase project.
-- A tree is a set of person rows. Only members of a tree can read it; owners and editors can change it.
create table public.trees (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users on delete cascade,
  title text not null default '' check (char_length(title) <= 120),
  created_at timestamptz not null default now()
);
create table public.members (
  tree_id uuid not null references public.trees on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('owner','editor','viewer')),
  me text check (char_length(me) <= 64),          -- which person in the tree this member is
  joined_at timestamptz not null default now(),
  primary key (tree_id, user_id)
);
create index on public.members (user_id);
create table public.people (
  tree_id uuid not null references public.trees on delete cascade,
  id text not null check (char_length(id) between 1 and 64),
  data jsonb not null default '{}' check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 2500000),
  deleted boolean not null default false,
  updated_at timestamptz not null default clock_timestamp(),
  updated_by uuid default auth.uid(),
  primary key (tree_id, id)
);
create index on public.people (tree_id, updated_at);
create table public.invites (
  token text primary key default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  tree_id uuid not null references public.trees on delete cascade,
  role text not null check (role in ('editor','viewer')),
  expires_at timestamptz not null default now() + interval '14 days'
);
create index on public.invites (tree_id);

create function public.my_role(t uuid) returns text language sql stable security definer set search_path = '' as
$$ select role from public.members where tree_id = t and user_id = (select auth.uid()) $$;

create function public.touch_person() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp(); new.updated_by := auth.uid();
  if new.deleted then new.data := '{}'; end if;
  return new;
end $$;
create trigger touch before insert or update on public.people for each row execute function public.touch_person();

create function public.limit_people() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from (select distinct tree_id from fresh) f
             where (select count(*) from public.people p where p.tree_id = f.tree_id) > 10000) then
    raise exception 'too many people in one tree';
  end if;
  return null;
end $$;
create trigger limit_people after insert on public.people referencing new table as fresh
  for each statement execute function public.limit_people();

alter table public.trees enable row level security;
alter table public.members enable row level security;
alter table public.people enable row level security;
alter table public.invites enable row level security;
revoke all on public.trees, public.members, public.people, public.invites from anon, authenticated;
grant select, delete on public.trees to authenticated;
grant select, delete on public.members to authenticated;
grant update (me) on public.members to authenticated;
grant select, insert, update on public.people to authenticated;

create policy read on public.trees for select to authenticated using (public.my_role(id) is not null);
create policy del on public.trees for delete to authenticated using (owner = (select auth.uid()));
create policy read on public.members for select to authenticated using (public.my_role(tree_id) is not null);
create policy me on public.members for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
-- leave a tree yourself, or remove someone if you own it; the owner's own row stays
create policy del on public.members for delete to authenticated
  using (role <> 'owner' and (user_id = (select auth.uid()) or public.my_role(tree_id) = 'owner'));
create policy read on public.people for select to authenticated using (public.my_role(tree_id) is not null);
create policy ins on public.people for insert to authenticated with check (public.my_role(tree_id) in ('owner','editor'));
create policy upd on public.people for update to authenticated
  using (public.my_role(tree_id) in ('owner','editor')) with check (public.my_role(tree_id) in ('owner','editor'));

create function public.create_tree(p_title text, p_me text) returns uuid language plpgsql security definer set search_path = '' as $$
declare t uuid;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if (select count(*) from public.trees where owner = auth.uid()) >= 20 then raise exception 'too many trees'; end if;
  insert into public.trees (owner, title) values (auth.uid(), left(coalesce(p_title, ''), 120)) returning id into t;
  insert into public.members (tree_id, user_id, role, me) values (t, auth.uid(), 'owner', p_me);
  return t;
end $$;

create function public.my_trees() returns table (id uuid, title text, role text, me text, root text, people bigint)
language sql stable security definer set search_path = '' as $$
  select t.id, t.title, m.role, m.me, o.me,
         (select count(*) from public.people p where p.tree_id = t.id and not p.deleted)
  from public.members m join public.trees t on t.id = m.tree_id
  left join public.members o on o.tree_id = t.id and o.role = 'owner'
  where m.user_id = auth.uid() order by t.created_at $$;

-- e-mails are shown to the owner only
create function public.tree_members(t uuid) returns table (user_id uuid, email text, role text)
language sql stable security definer set search_path = '' as $$
  select m.user_id, u.email::text, m.role from public.members m join auth.users u on u.id = m.user_id
  where m.tree_id = t and public.my_role(t) = 'owner' order by m.joined_at $$;

create function public.create_invite(t uuid, p_role text) returns text language plpgsql security definer set search_path = '' as $$
declare k text;
begin
  if public.my_role(t) is distinct from 'owner' then raise exception 'only the owner can invite'; end if;
  delete from public.invites where tree_id = t and expires_at < now();
  if (select count(*) from public.invites where tree_id = t) >= 50 then raise exception 'too many invites'; end if;
  insert into public.invites (tree_id, role) values (t, p_role) returning token into k;
  return k;
end $$;

create function public.revoke_invites(t uuid) returns void language sql security definer set search_path = '' as
$$ delete from public.invites where tree_id = t and public.my_role(t) = 'owner' $$;

create function public.join_tree(k text) returns uuid language plpgsql security definer set search_path = '' as $$
declare i public.invites;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  select * into i from public.invites where token = k and expires_at > now();
  if i.tree_id is null then return null; end if;
  insert into public.members (tree_id, user_id, role) values (i.tree_id, auth.uid(), i.role) on conflict do nothing;
  return i.tree_id;
end $$;

create function public.delete_me() returns void language sql security definer set search_path = '' as
$$ delete from auth.users where id = auth.uid() $$;

revoke execute on all functions in schema public from public, anon;
grant execute on function public.my_role(uuid), public.create_tree(text, text), public.my_trees(), public.tree_members(uuid),
  public.create_invite(uuid, text), public.revoke_invites(uuid), public.join_tree(text), public.delete_me() to authenticated;

-- Deleting a tree or an account takes a fresh sign-in through an e-mail sent after the request.
create table public.deletions (
  user_id uuid primary key references auth.users on delete cascade,
  tree_id uuid references public.trees on delete cascade,   -- null: the whole account
  asked_at timestamptz not null default clock_timestamp()
);
create index on public.deletions (tree_id);
alter table public.deletions enable row level security;
revoke all on public.deletions from anon, authenticated;

create function public.ask_delete(t uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if t is not null and public.my_role(t) is distinct from 'owner' then raise exception 'only the owner can delete'; end if;
  insert into public.deletions (user_id, tree_id) values (auth.uid(), t)
  on conflict (user_id) do update set tree_id = excluded.tree_id, asked_at = clock_timestamp();
end $$;

-- proven: this session began with an e-mail link or code, later than the request
create function public.pending_delete() returns table (tree_id uuid, title text, people bigint, proven boolean)
language sql stable security definer set search_path = '' as $$
  select d.tree_id, t.title,
         (select count(*) from public.people p join public.trees o on o.id = p.tree_id
          where not p.deleted and o.owner = d.user_id and (d.tree_id is null or p.tree_id = d.tree_id)),
         exists (select 1 from jsonb_array_elements(case when jsonb_typeof(c.j->'amr') = 'array' then c.j->'amr' else '[]' end) a
                 where jsonb_typeof(a) = 'object' and a->>'method' in ('otp', 'magiclink')
                   and (a->>'timestamp')::bigint > extract(epoch from d.asked_at))
  from public.deletions d left join public.trees t on t.id = d.tree_id
  cross join (select nullif(current_setting('request.jwt.claims', true), '')::jsonb as j) c
  where d.user_id = auth.uid() and d.asked_at > now() - interval '1 hour' $$;

create function public.cancel_delete() returns void language sql security definer set search_path = '' as
$$ delete from public.deletions where user_id = auth.uid() $$;

create function public.confirm_delete() returns void language plpgsql security definer set search_path = '' as $$
declare d record;
begin
  select * into d from public.pending_delete();
  if d.proven is not true then raise exception 'confirm by e-mail first'; end if;
  if d.tree_id is null then delete from auth.users where id = auth.uid();
  else
    delete from public.trees where id = d.tree_id and owner = auth.uid();
    delete from public.deletions where user_id = auth.uid();
  end if;
end $$;

drop function public.delete_me();
-- directly only an empty tree can go (a new one that was not needed after all)
drop policy del on public.trees;
create policy del on public.trees for delete to authenticated
  using (owner = (select auth.uid()) and not exists (select 1 from public.people p where p.tree_id = trees.id));

revoke execute on function public.ask_delete(uuid), public.pending_delete(), public.cancel_delete(), public.confirm_delete() from public, anon;
grant execute on function public.ask_delete(uuid), public.pending_delete(), public.cancel_delete(), public.confirm_delete() to authenticated;
