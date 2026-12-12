-- 2026-12-13 운영 DB 적용 완료. 신규 설치 시 goods_orders, guestbook 생성 후 1회 실행.
-- 상품/가격/배송비/최대 수량 변경 시 goods-order.js와 함께 정책을 갱신할 것.
begin;
create policy validate_order_202612 on public.goods_orders as restrictive for insert to anon with check (
  qty between 1 and 5 and length(name)<=100 and length(address)<=500 and length(address_detail)<=500
  and length(product_name)<=200 and length(coalesce(options,''))<=1000 and length(order_code)<=32
  and abs(extract(epoch from (created_at-now())))<120 and agree_custom and agree_privacy and
  case product
    when 'hoodie' then qty<=3 and amount=48000*qty+3500
    when 'sweat' then qty<=3 and amount=39000*qty+3500
    when 'weekly' then qty<=3 and amount=24000*qty+3500
    when 'monthly' then qty<=3 and amount=22000*qty+3500
    when 'bag' then amount=19000*qty+3500
    when 'hoodieSet' then qty=1 and amount=70500
    when 'sweatSet' then qty=1 and amount=87500
    when 'diarySet' then qty=1 and amount=49500
    else false end
);
create policy validate_guestbook_202612 on public.guestbook as restrictive for insert to public with check (
  length(trim(name))>0 and length(name)<=40 and length(trim(message))>0 and length(message)<=400
  and abs(extract(epoch from (created_at-now())))<120
);
commit;
