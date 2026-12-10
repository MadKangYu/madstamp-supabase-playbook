# 02. Supabase 연동 방식 전체 지도

Supabase에 접근하는 경로는 크게 6개 축으로 나뉜다. 목적에 따라 조합한다.

## 축 1. 클라이언트 라이브러리 (앱에서 직접)

### 1-A. `@supabase/supabase-js` + anon key (표준, 프론트엔드/SSR)

- 용도: 테이블 CRUD, RPC 호출, Auth, Realtime, Storage를 한 SDK로.
- 인증 재료: `SUPABASE_URL` + `anon`(publishable) key.
- 보안: anon key는 공개 가능하지만 **RLS가 유일한 방어선**. 정책 없으면 전부 노출.
- 예제: `examples/client.ts`

```ts
import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!)
```

### 1-B. PostgREST 자동 REST API (SDK 없이)

- 용도: 어떤 언어든 HTTP로 `GET /rest/v1/<table>` 형태로 접근. OpenAPI 문서가 `/rest/v1/`에 자동 생성.
- 인증: `apikey` 헤더(anon/service_role) + `Authorization: Bearer <user_jwt>`.
- 예제: `examples/rest-curl.sh`

### 1-C. RPC (Stored Procedure)

- 용도: 복잡한 조회/집계/권한 로직을 DB 함수로. `supabase.rpc('fn_name', {...})` 또는 `POST /rest/v1/rpc/fn_name`.
- 보안: `SECURITY DEFINER` 함수는 권한 상승 위험 — `search_path` 고정, 내부 권한 검사 필수.
- 예제: `supabase/migrations/` 의 함수 정의 참조.

## 축 2. 서버 전용 접근

### 2-A. service_role key

- 용도: RLS 우회 전체 권한. 백엔드, 스크립트, 관리자 작업 전용.
- 절대 규칙: 클라이언트 번들/브라우저/공개 리포에 넣지 않는다. 노출 시 즉시 키 재발급.
- 예제: `examples/service-role-node.mjs`

### 2-B. 직접 Postgres 접속

- 용도: 마이그레이션, 대량 배치, `psql`, ORM(Drizzle/Prisma) 직접 연결.
- 접속 문자열 2종:
  - **Session pooler** (port 5432): prepared statement 불가하지만 호환성 높음.
  - **Transaction pooler** (port 6543): 서버리스/edge에서 권장, prepared statement 미지원.
  - **Direct** (db.<ref>.supabase.co:5432): IPv6 전용일 수 있어 로컬에서 pooler가 안전.
- 인증: DB 비밀번호 (대시보드에서 설정/재설정).
- 예제: `examples/db-connect.sh`

### 2-C. Supabase Management API

- 용도: 프로젝트 생성/조회/일시정지, 조직 관리, API 키 조회 등 계정 수준 작업.
- 인증: Personal Access Token (`sbp_...`). CLI가 키체인에 보관 중인 것과 동일.
- 예제: `examples/management-api.sh`

## 축 3. Edge Functions (Deno)

- 용도: Supabase 인프라 위에서 돌는 서버리스 함수. Webhook 처리, 외부 API 프록시, 스케줄 작업.
- 배포: `supabase functions deploy <name>` / `supabase functions serve` 로컬 실행.
- 인증: 기본 JWT 검증(`verify_jwt = true`, config.toml의 `[functions.<name>]`). 외부 webhook은 verify_jwt 끄고 자체 서명 검증.
- 예제: `examples/edge-function/hello/index.ts`

## 축 4. Auth (GoTrue)

- 용도: Supabase가 발급하는 `access_token`(JWT)이 위 모든 경로의 사용자 신원.
- 방식: 이메일+비밀번호, 매직링크, Google/GitHub OAuth, 전화번호.
- 흐름: 클라이언트 로그인 → JWT 획득 → REST/RPC 호출 시 `Authorization: Bearer <jwt>` → RLS가 `auth.uid()`로 행 필터.
- 서버에서 사용자 컨텍스트 재현: JWT를 service client에 `auth.getUser(jwt)`로 검증 후 `setAuth`.
- 예제: `examples/auth-flow.md` (설명 중심)

## 축 5. Realtime / Storage

### Realtime
- `postgres_changes` 구독: `supabase.channel('x').on('postgres_changes', {event:'*',schema:'public',table:'t'}, cb).subscribe()`
- 용도: 주문/상태 변경 실시간 대시보드. RLS가 구독 필터에도 적용됨.

### Storage
- 버킷 + 객체. 공개 버킷 vs private + signed URL(만료 링크).
- 고객 이미지/문서: private 버킷 + 짧은 만료 signed URL 권장.

## 축 6. AI 에이전트 연동 (MCP)

- Supabase 공식 MCP 서버: `https://mcp.supabase.com/mcp` — 프로젝트 스키마 조회, 마이그레이션 실행, 어드바이저(보안/성능 린트) 제공.
- 용도: Claude Code/Codex 같은 에이전트가 DB 구조를 읽고 마이그레이션을 작성·적용.
- 주의: 쓰기 권한이 있는 MCP는 신중히. 읽기 전용 모드(`?read_only=true`)부터 시작 권장.
- 설정 예시: `examples/mcp-config.json`

## 방식 선택 매트릭스

| 상황 | 권장 방식 |
| --- | --- |
| 웹앱에서 CRUD | supabase-js + anon + RLS |
| Next.js SSR/서버액션 | supabase-js + SSR 쿠키 세션 |
| 관리자 배치/스크립트 | service role (서버만) 또는 직접 Postgres |
| 다른 언어/레거시 연동 | PostgREST REST + JWT |
| 복잡한 집계/권한 로직 | RPC 함수 |
| 외부 웹hook 수신 | Edge Function (verify_jwt=false + 서명검증) |
| 실시간 알림 | Realtime postgres_changes |
| 파일 업로드/다운로드 | Storage + signed URL |
| DB 스키마 변경 | CLI migration → db push (SSOT) |
| 프로젝트/조직 관리 자동화 | Management API + PAT |
| AI 에이전트의 DB 작업 | Supabase MCP |
