# 한평책빵 (book1.kr) 공식 웹사이트

책을 매개로 사람과 이야기를 잇는 작은 기획 공간 **한평책빵**의 공식 웹사이트입니다.

## Supabase 및 `/admin` 관리자 페이지 설정

1. **Supabase SQL 실행**
   - Supabase 프로젝트 대시보드 → **SQL Editor**에서 루트 폴더의 [supabase_setup.sql](supabase_setup.sql) 전체 내용을 복사해 실행합니다.
   - `programs`, `site_settings` 테이블과 `program-images` Public Storage 버킷, 읽기/쓰기 RLS 정책이 한 번에 생성됩니다.
2. **환경변수 설정 (`.env` / Vercel)**
   - 로컬 개발 시 `.env.example`을 참고해 `.env` 파일을 만들고 아래 값을 입력합니다.
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_ADMIN_PASSWORD=관리자_비밀번호
   ```
   - Vercel 배포 시 프로젝트 **Settings → Environment Variables**에도 동일한 3개 키를 등록합니다.
3. **관리자 페이지 접속 (`/admin`)**
   - 브라우저에서 `/admin`으로 접속해 설정한 비밀번호로 로그인합니다.
   - 최초 1회 **기본 프로그램 초기 등록** 버튼을 누르면 기존 프로그램 데이터가 DB에 저장됩니다.

## 개발 및 빌드

```bash
npm run dev
npm run build
```
