# 방명록 샘플 (Next.js + Supabase)

## Vercel 배포
1. Vercel → Add New → Project → `lirtha/test` Import → Deploy
2. 프로젝트 → Storage → Supabase 추가 → 이 프로젝트에 Connect
3. Deployments → 최신 배포 → Redeploy

테이블(`guestbook`)은 첫 접속 때 자동으로 만들어집니다.

## 로컬 실행
```
npm install
POSTGRES_URL=postgres://... npm run dev
```
