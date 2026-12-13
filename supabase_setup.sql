-- ============================================================================
-- 한평책빵 (book1.kr) Supabase 초기 설정 SQL
-- Supabase 대시보드 > SQL Editor에 전체 내용을 붙여넣고 Run 하세요.
-- ============================================================================

-- 1. updated_at 자동 갱신 함수
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 2. programs 테이블 (프로그램 · 행사 · 북토크)
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default '프로그램',
  status text not null default '진행중' check (status in ('진행중', '예정', '종료')),
  date_text text not null default '일정 확인 중',
  place text not null default '추후 공지',
  summary text not null default '',
  description text not null default '',
  link_url text not null default '',
  image_url text not null default '',
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_programs_updated_at on public.programs;
create trigger trg_programs_updated_at
  before update on public.programs
  for each row
  execute function public.set_updated_at();

-- 3. site_settings 테이블 (공지 배너 · 히어로 · 소개 문구)
create table if not exists public.site_settings (
  id text primary key default 'default',
  notice_enabled boolean not null default false,
  notice_banner text not null default '',
  hero_headline text not null default '',
  hero_subline text not null default '',
  hero_image_url text not null default '',
  about_title text not null default '',
  about_body text not null default '',
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row
  execute function public.set_updated_at();

-- 기본 site_settings 행 생성 (이미 있으면 건너뜀)
insert into public.site_settings (
  id,
  notice_enabled,
  notice_banner,
  hero_headline,
  hero_subline,
  hero_image_url,
  about_title,
  about_body
)
values (
  'default',
  false,
  '',
  E'책을 매개로 사람과 이야기를 잇는\n작은 기획 공간, 한평책빵',
  '2014년 서울광장 한평시민책시장에서 출발해 강연, 북토크, 낭독회, 출판·문화 기획을 이어가고 있습니다.',
  '',
  '한평책빵을 소개합니다',
  E'한평책빵은 2014년 서울광장 한평시민책시장에서 출발했습니다. 시민과 책이 한 평의 자리 위에서 만나 대화를 나누던 작은 경험을 바탕으로, 2018년 오프라인 책방 ‘한평책빵’을 열었습니다.\n\n지금은 출판기획과 작가 에이전시, 도서 홍보·마케팅, 독서·글쓰기 교육과 인문 콘서트까지 책과 작가가 독자와 만나는 다양한 자리를 정성껏 기획하고 있습니다.'
)
on conflict (id) do nothing;

-- 4. RLS (Row Level Security) 설정
alter table public.programs enable row level security;
alter table public.site_settings enable row level security;

-- programs 정책 (조회는 누구나 가능, /admin 관리용 등록/수정/삭제 허용)
drop policy if exists "programs_public_select" on public.programs;
create policy "programs_public_select"
  on public.programs for select
  to anon, authenticated
  using (true);

drop policy if exists "programs_admin_insert" on public.programs;
create policy "programs_admin_insert"
  on public.programs for insert
  to anon, authenticated
  with check (true);

drop policy if exists "programs_admin_update" on public.programs;
create policy "programs_admin_update"
  on public.programs for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "programs_admin_delete" on public.programs;
create policy "programs_admin_delete"
  on public.programs for delete
  to anon, authenticated
  using (true);

-- site_settings 정책 (조회는 누구나 가능, /admin 관리용 수정 허용)
drop policy if exists "site_settings_public_select" on public.site_settings;
create policy "site_settings_public_select"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "site_settings_admin_insert" on public.site_settings;
create policy "site_settings_admin_insert"
  on public.site_settings for insert
  to anon, authenticated
  with check (true);

drop policy if exists "site_settings_admin_update" on public.site_settings;
create policy "site_settings_admin_update"
  on public.site_settings for update
  to anon, authenticated
  using (true)
  with check (true);

-- 5. program-images Public Storage 버킷 생성 및 읽기/업로드 정책
insert into storage.buckets (id, name, public)
values ('program-images', 'program-images', true)
on conflict (id) do update set public = true;

drop policy if exists "program_images_public_read" on storage.objects;
create policy "program_images_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'program-images');

drop policy if exists "program_images_upload" on storage.objects;
create policy "program_images_upload"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'program-images');

drop policy if exists "program_images_update" on storage.objects;
create policy "program_images_update"
  on storage.objects for update
  to anon, authenticated
  using (bucket_id = 'program-images')
  with check (bucket_id = 'program-images');

drop policy if exists "program_images_delete" on storage.objects;
create policy "program_images_delete"
  on storage.objects for delete
  to anon, authenticated
  using (bucket_id = 'program-images');

