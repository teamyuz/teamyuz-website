-- 굿즈 주문서 저장 테이블 (홈페이지 주문서 → 페이앱 결제 전에 먼저 저장)
-- 실행 방법: https://supabase.com/dashboard → 프로젝트(iwaeswhrysvcuopqeyia) → SQL Editor → 아래 전체 붙여넣기 → Run
-- 접수된 주문 확인: 대시보드 → Table Editor → goods_orders
-- 페이앱 결제내역과는 '주문번호'(결제 메모) 또는 휴대폰 번호로 맞춰 보면 됩니다.

create table public.goods_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  order_code text not null,
  product text not null,
  product_name text not null,
  options text,
  qty int not null check (qty between 1 and 10),
  amount int not null,
  name text not null check (char_length(trim(name)) >= 2),
  phone text not null check (phone ~ '^01[016789]-?[0-9]{3,4}-?[0-9]{4}$'),
  zipcode text not null check (char_length(zipcode) = 5),
  address text not null check (char_length(address) >= 5),
  address_detail text not null check (char_length(trim(address_detail)) >= 1),
  agree_custom boolean not null default false,
  agree_privacy boolean not null default false
);

alter table public.goods_orders enable row level security;

-- 익명 방문자는 쓰기만 가능, 조회 불가 (주소·연락처 개인정보 보호)
create policy "anon can insert goods orders" on public.goods_orders
  for insert to anon with check (agree_custom and agree_privacy);
