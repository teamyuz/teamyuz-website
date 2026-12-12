begin;
create trigger yuz_check before insert on public.guestbook for each row execute function yuz_internal.require_proof();
create trigger yuz_check before insert on public.inquiries for each row execute function yuz_internal.require_proof();
create trigger yuz_check before insert on public.goods_orders for each row execute function yuz_internal.require_proof();
commit;
