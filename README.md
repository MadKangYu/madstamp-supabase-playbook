# MadStamp Supabase Playbook

Supabase 연동 방식을 한 곳에 구조화한 레퍼런스 프로젝트.
계정: `team@madstamp.co.kr` (Supabase CLI 로그인됨, macOS 키체인 보관)
조직: `Team-DJMJ-Brand-Madstamp` (`minjprnonbwngifrefor`)

## 문서 지도

| 문서 | 내용 |
| --- | --- |
| [docs/01-account-and-projects.md](docs/01-account-and-projects.md) | 계정, 조직, 기존 프로젝트 인벤토리, CLI 사용법 |
| [docs/02-integration-methods.md](docs/02-integration-methods.md) | 연동 방식 전체 지도 (MECE) + 각 방식별 코드/보안 규칙 |
| [docs/03-security-rules.md](docs/03-security-rules.md) | service role, RLS, 고객 데이터 취급 규칙 |
| [examples/](examples/) | 방식별 최소 동작 예제 |

## 연동 방식 한눈에 보기

```
누가 Supabase에 접근하는가?
│
├─ 브라우저/프론트엔드 (Next.js, 웹앱)
│   └─ @supabase/supabase-js + anon key + RLS  → ex. client.ts
│
├─ 백엔드/스크립트/에이전트 (Node, Python, curl)
│   ├─ PostgREST/auto API + 사용자 JWT           → REST, RPC
│   ├─ service role key (서버 전용)              → 관리자 작업
│   ├─ 직접 Postgres 접속 (pooler/session)       → 마이그레이션, 배치
│   └─ Supabase Management API                   → 프로젝트/조직 관리
│
├─ Supabase Edge Function (Deno)
│   └─ JWT 검증 or service role                   → ex. hello/index.ts
│
├─ Auth (GoTrue)
│   └─ 이메일/Google OAuth → access_token → 위 모든 경로의 인증 재료
│
├─ Realtime / Storage
│   └─ postgres_changes 구독 / signed URL         → 실시간, 파일
│
└─ 로컬 개발/배포
    └─ Supabase CLI (init → link → db push)       → 마이그레이션 SSOT
```

## 기존 MadStamp 프로젝트에서의 사용 현황

| 프로젝트 | Supabase 사용 형태 |
| --- | --- |
| `madstamp-talktalk-ops` | CLI 마이그레이션 중심 (`supabase/migrations`, config.toml) |
| `madstamp-stamp-survey` | `supabase/migrations` 디렉터리 |
| `supabase-grok-bridge` | CLI 프로젝트 (`config.toml` + migrations + rollback) |
| `threads-madstamp` | Next.js 앱 (연동 방식은 코드 확인 필요) |

## 빠른 결정 규칙

- **새 테이블/스키마 변경** → `supabase migration new` → `db push`. SQL을 콘솔에 직접 치지 않는다.
- **프론트에서 데이터 읽기/쓰기** → supabase-js + RLS 정책 필수.
- **서버에서 전체 권한 필요** → service role key. 절대 클라이언트 번들에 넣지 않는다.
- **고객 PII(전화번호, 주소, 주문번호)** → talktalk-ops 규칙상 문서/예제에 원문 금지. 스키마와 집계만 다룬다.
