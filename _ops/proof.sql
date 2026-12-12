-- Install before switching clients. Enable enforcement only after cached clients have aged out.
begin;
create table yuz_internal.proofs (
  proof uuid primary key default gen_random_uuid(),
  action text not null check(action in ('inquiries','guestbook','goods_orders')),
  expires_at timestamptz not null default (now()+interval '90 seconds')
);
alter table yuz_internal.proofs enable row level security;
revoke all on yuz_internal.proofs from anon,authenticated,public;
create function public.yuz_issue_proof(p_action text) returns uuid
language plpgsql security definer set search_path='' as $$
declare ticket uuid;
begin
 delete from yuz_internal.proofs where expires_at < now();
 insert into yuz_internal.proofs(action) values(p_action) returning proof into ticket;
 return ticket;
end $$;
revoke all on function public.yuz_issue_proof(text) from public,anon,authenticated;
grant execute on function public.yuz_issue_proof(text) to service_role;

create function yuz_internal.require_proof() returns trigger
language plpgsql security definer set search_path='' as $$
declare ticket text;
begin
 if current_setting('role',true) in ('anon','authenticated') then
   ticket:=current_setting('request.headers',true)::jsonb->>'x-yuz-proof';
   delete from yuz_internal.proofs where proof::text=ticket and action=tg_table_name and expires_at>now();
   if not found then raise sqlstate 'PT403' using message='verification_required'; end if;
 end if;
 return new;
end $$;
revoke all on function yuz_internal.require_proof() from public,anon,authenticated;
commit;
