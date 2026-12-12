-- Run once after the submission guard and private inquiry queue. Never grant these routines to visitors.
begin;
create table yuz_internal.receipts (
  transaction_id text primary key,
  order_id uuid references public.goods_orders(id) on delete set null,
  amount integer not null,
  status text not null check (status in ('paid','review','cancelled')),
  updated_at timestamptz not null default now()
);
alter table yuz_internal.receipts enable row level security;
revoke all on yuz_internal.receipts from public,anon,authenticated;
create unique index one_paid_per_order on yuz_internal.receipts(order_id) where status='paid';

create function public.yuz_receipt(tx text, code text, total int, mobile text, event text)
returns void language plpgsql security definer set search_path='' as $$
declare candidate uuid; prior yuz_internal.receipts; outcome text:='review';
begin
 if event not in ('paid','cancelled','review') or tx !~ '^[0-9]{1,32}$' or total<0 then
   raise exception 'invalid receipt';
 end if;
 perform pg_advisory_xact_lock(hashtextextended('receipt:'||tx,0));
 select * into prior from yuz_internal.receipts where transaction_id=tx for update;
 if prior.status='cancelled' then return; end if;
 if event='cancelled' then
   outcome:='cancelled';
 elsif event='paid' and code ~ '^YUZ[0-9]{4}-[A-Z0-9]{4,7}$' then
   perform pg_advisory_xact_lock(hashtextextended('receipt-order:'||code,0));
   select (array_agg(id))[1] into candidate from public.goods_orders
     where order_code=code and amount=total and regexp_replace(phone,'[^0-9]','','g')=mobile
     having count(*)=1;
   if candidate is not null and (prior.order_id is null or prior.order_id=candidate)
     and not exists(select 1 from yuz_internal.receipts where order_id=candidate and status='paid' and transaction_id<>tx)
     then outcome:='paid'; end if;
 end if;
 insert into yuz_internal.receipts(transaction_id,order_id,amount,status)
 values(tx,coalesce(prior.order_id,candidate),total,outcome)
 on conflict(transaction_id) do update set status=excluded.status,order_id=excluded.order_id,updated_at=now();
end $$;

create function public.yuz_pending_mail() returns table(ref uuid) language sql security definer set search_path='' as $$
 select inquiry_id from yuz_internal.inquiry_notifications where sent_at is null order by queued_at limit 10;
$$;
create function public.yuz_mail_sent(ref uuid) returns void language sql security definer set search_path='' as $$
 update yuz_internal.inquiry_notifications set sent_at=now() where inquiry_id=ref and sent_at is null;
$$;
revoke all on function public.yuz_receipt(text,text,int,text,text), public.yuz_pending_mail(), public.yuz_mail_sent(uuid) from public,anon,authenticated;
grant execute on function public.yuz_receipt(text,text,int,text,text), public.yuz_pending_mail(), public.yuz_mail_sent(uuid) to service_role;
commit;
