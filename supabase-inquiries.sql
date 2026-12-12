-- 공연 문의 저장 테이블
-- 실행 방법: https://supabase.com/dashboard → 프로젝트(iwaeswhrysvcuopqeyia) → SQL Editor → 아래 전체 붙여넣기 → Run
-- 접수된 문의 확인: 대시보드 → Table Editor → inquiries

begin;
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  org varchar(100) not null check(length(trim(org))>0),
  phone varchar(30) not null check(length(trim(phone))>0),
  email varchar(254),
  event_type varchar(100) not null,
  event_date varchar(20),
  venue varchar(200),
  budget varchar(100),
  message varchar(3000) not null check(length(trim(message))>0)
);
alter table public.inquiries enable row level security;
revoke all on public.inquiries from public, anon, authenticated;
grant insert(org,phone,email,event_type,event_date,venue,budget,message) on public.inquiries to anon;
create policy submit_inquiry on public.inquiries for insert to anon with check (length(trim(event_type))>0);
commit;
