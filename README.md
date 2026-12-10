# MadStamp Supabase Playbook

Supabase 연동 방식을 한 곳에 구조화한 레퍼런스 프로젝트.
계정: `team@madstamp.co.kr` (Supabase CLI 로그인됨, macOS 키체인 보관)
조직: `Team-DJMJ-Brand-Madstamp` (`minjprnonbwngifrefor`)

## 공식 Agent Skills (최우선 적용)

이 프로젝트에는 각 기술 카테고리 최고 권위자의 공식 스킬을 설치했다
(`.agents/skills/`, `npx skills add`, lock: `skills-lock.json`).
카테고리별 권위자 맵은 [docs/06-authority-map.md](docs/06-authority-map.md) 참조.
스킬이 없는 환경에서는 같은 규칙을 수동 적용한다.

| 카테고리 | 스킬 | 적용 시점 |
| --- | --- | --- |
| Supabase 전체 | `supabase` | Supabase 관련 모든 작업 (DB/Auth/Edge/Realtime/Storage/CLI/MCP, 마이그레이션, 보안 감사, 디버깅) |
| Postgres | `supabase-postgres-best-practices` | Postgres에 저장되는 모든 것 — 테이블/RLS/인덱스/함수, 느린 쿼리·락·커넥션 진단 |
| React/Next.js 성능 | `vercel-react-best-practices` | React/Next.js 코드 작성·리뷰·리팩토링 (규칙 40+) |
| 컴포넌트 설계 | `vercel-composition-patterns` | boolean prop 확산, compound component, React 19 패턴 |
| UI 컴포넌트 | `shadcn` | components.json 있는 프로젝트의 shadcn/ui 작업 (프로젝트 컨텍스트 자동 주입) |
| 배포 | `deploy-to-vercel`, `vercel-cli-with-tokens`, `vercel-optimize` | Vercel 배포·토큰·비용/성능 최적화 |
| 문서 품질 | `writing-guidelines`, `web-design-guidelines` | 문서/산문·UI 가이드라인 리뷰 |

기타: `vercel-react-native-skills`, `vercel-react-view-transitions`, `migrate-radix-to-base` (shadcn 번들).

핵심 규칙 (스킬에서 발췌, 전체는 `SKILL.md` 참조):

1. **Docs-first**: 구현 전 `supabase.com/changelog.md`의 breaking-change와 해당 docs(`.md` 접미사로 fetch)를 확인한다. 학습 데이터에 의존하지 않는다.
2. **검증 필수**: 구현 후 테스트 쿼리/스모크로 확인한다. 확인 없는 수정은 미완료.
3. **2~3회 실패 시 재시도 중단**: 다른 방법·문서·로그를 먼저 본다.
4. **스키마 변경 2경로 구분**: `supabase/schemas/`가 있으면 declarative(직접 SQL 편집 → 마이그레이션 생성). 없으면 imperative(`supabase migration new`로 파일 생성, `execute_sql`/`db query`로 반복 개발, 확정 시 `db pull`로 마이그레이션 생성). `apply_migration`을 로컬 스키마 반복 개발에 쓰지 않는다.
5. **커밋 전 순서**: `supabase db advisors` → 보안 체크리스트 → `db pull <name> --local` → `migration list --local` 확인.
6. **CLI는 항상 `--help`로 확인**, 버전을 추측하지 않는다 (`db query` ≥2.79.0, `db advisors` ≥2.81.3).
7. **디버깅 시** Monitoring and Debugging 문서를 먼저 fetch하고 진단한다.
8. **보안 함정**: `user_metadata`를 인가에 쓰지 않는다(`app_metadata` 사용), 뷰는 `security_invoker=true`, UPDATE엔 SELECT+USING+WITH CHECK 정책 필요, `auth.role()` deprecated → `TO authenticated` 절 사용, `SECURITY DEFINER` 남용 금지, service_role/secret key는 절대 공개 클라이언트에 두지 않는다, 스코프드 PAT 사용.
9. **RLS**: 노출 스키마의 모든 테이블에 RLS. 정책은 실제 접근 모델에 맞게, 필터 컬럼에 인덱스, 함수는 `(select auth.uid())` 형태로 호출.

## 문서 지도

| 문서 | 내용 |
| --- | --- |
| [docs/01-account-and-projects.md](docs/01-account-and-projects.md) | 계정, 조직, 기존 프로젝트 인벤토리, CLI 사용법 |
| [docs/02-integration-methods.md](docs/02-integration-methods.md) | 연동 방식 전체 지도 (MECE) + 각 방식별 코드/보안 규칙 |
| [docs/03-security-rules.md](docs/03-security-rules.md) | service role, RLS, 고객 데이터 취급 규칙 |
| [docs/04-live-usage-audit.md](docs/04-live-usage-audit.md) | 실사용 감사: madstamp 프로젝트가 유일 실사용, 유휴 2개 비용 절감 권고 |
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
