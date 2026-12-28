-- Apply in an authorized Supabase project. The browser uses only the publishable key.
create table if not exists public.p4g_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  version bigint not null default 1,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.p4g_saves enable row level security;
revoke all on public.p4g_saves from anon, authenticated;
grant select on public.p4g_saves to authenticated;
drop policy if exists "read own p4g save" on public.p4g_saves;
create policy "read own p4g save" on public.p4g_saves for select to authenticated using ((select auth.uid()) = user_id);

-- Compare-and-swap prevents simultaneous devices from silently overwriting each other.
create or replace function public.save_p4g_progress(expected_version bigint, new_payload jsonb)
returns setof public.p4g_saves language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if new_payload is null or jsonb_typeof(new_payload) <> 'object' or octet_length(new_payload::text) > 1000000 then
    raise exception 'Invalid or oversized save';
  end if;
  if expected_version is null then
    return query insert into public.p4g_saves(user_id, version, payload)
      values(uid, 1, new_payload) on conflict(user_id) do nothing returning *;
  else
    return query update public.p4g_saves set payload = new_payload, version = version + 1, updated_at = now()
      where user_id = uid and version = expected_version returning *;
  end if;
end $$;
revoke all on function public.save_p4g_progress(bigint,jsonb) from public, anon;
grant execute on function public.save_p4g_progress(bigint,jsonb) to authenticated;
