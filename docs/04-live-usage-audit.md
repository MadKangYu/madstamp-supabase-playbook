# 04. 실사용 감사 (2026-12-10)

Supabase CLI·PostgREST·Management API·로컬 레포 정적 분석으로 확인한 실제 사용 현황.

## 프로젝트별 실사용 판정

| 프로젝트 | ref | 리전 | 생성일 | 실사용 증거 | 판정 |
| --- | --- | --- | --- | --- | --- |
| `madstamp` | `tgjhecbarvwqmjkuatqu` | Mumbai | 2026-01-26 | 아래 "실사용자" 참조 | ✅ 유일한 실사용 프로젝트 |
| `madstamp-review-resolution` | `wjjcanygoteeiybmmscf` | 서울 | 2026-08-11 | 코드 참조 0, Edge Function 0, PostgREST 노출 0, **DB 유저 테이블 0개** | 🗑️ **삭제 완료 (2026-12-10, 사용자 승인)** — Management API DELETE 200 확인 |
| `admin-account-state` | `trdyzgdafjrtdrxedxvo` | 서울 | 2026-10-09 | 코드 참조 0, Edge Function 0. **단, 실데이터 존재**: `admin_account_state` 13행, `admin_org_setting` 3행, `admin_summary` 뷰 | ✅ **madstamp로 이전 완료 (2026-12-10)** — `admin_state` 비노출 스키마, 행 수·뷰 요약값 일치 확인. 원본 프로젝트는 삭제 승인 대기 |

`madstamp-review-resolution` 이름은 `ops/slack-bot/src/review-resolution.js`의
`workspace_id` 문자열과 우연히 같지만, 해당 코드는 Supabase가 아니라 Slack 액션
식별자이며 이 프로젝트의 URL/키를 참조하지 않는다.

## `madstamp` 프로젝트의 실사용자 (madstamp repo 기준)

| 소비자 | 사용 형태 | 규모 |
| --- | --- | --- |
| `ops/console` | 전용 Supabase 스키마 + 마이그레이션 SSOT | **마이그레이션 177개** (`supabase/migrations/0001`~`0178`), RBAC·bizops·ads·payables·talktalk 테이블 |
| `ops/slack-bot` | `src/lib/ops/supabase-ledger.ts` 경유 PostgREST + service_role | TalkTalk 케이스/팀 인박스 원장 |
| `madstamp-talktalk-ops` | CLI 마이그레이션 + read-only metadata 점검 | `supabase/config.toml` + migrations |
| `madstamp-stamp-survey` | supabase-js 클라이언트 (`api/submit.js`) | 설문 제출 |
| `threads-madstamp` | PostgREST 직접 fetch (service_role) | `threads_*` 테이블 4종 |

## `madstamp` 프로젝트에 배포된 Edge Functions

| slug | 상태 | verify_jwt |
| --- | --- | --- |
| `commerce-channel-probe` | ACTIVE v2 | true |
| `commerce-catalog` | ACTIVE v2 | true |

소스는 로컬 레포에 없어 `supabase functions download --use-api`로 복구 —
[`edge-functions/`](../edge-functions/)에 보관 (2026-12-10).

## API 키 상태

- 레거시 `anon` / `service_role` JWT 발급됨 — 현재 코드가 이 키들을 사용
- 신규 `sb_publishable_*` / `sb_secret_*` 키도 발급돼 있으나 미사용
- → 레거시 → 신규 키 마이그레이션은 비용 절감과 별개의 보안 개선 항목

## 기능 활용 현황 (코드 기준)

| 기능 | 사용 | 비고 |
| --- | --- | --- |
| Postgres + 마이그레이션 | ✅ 핵심 | console 177개 마이그레이션이 사실상 DB SSOT |
| PostgREST | ✅ | service_role 직접 호출 패턴이 표준 |
| RLS | ✅ | hardening 마이그레이션 + ledger 증거 |
| Edge Functions | ✅ 2개 | 소스 위치 불명 |
| Storage | ❓ | read-only metadata 확인만, 쓰기 사용 증거 없음 |
| Auth | ❌ | 앱 코드에 signIn/getSession 0건 — service_role만 사용 |
| Realtime | ❌ | `.channel(` 사용 0건 |
| pgvector / pg_cron / pgmq | ❌ | 사용 증거 없음 |

## 비용 영향 (Pro 조직)

- Pro $25/월 + Micro 컴퓨트 크레딧 $10 = `madstamp` 1개 커버
- 프로젝트당 ~$10/월 → 현재 추정 **~$45/월**
- **Pro 조직은 유료 프로젝트 pause 불가** — Management API 실측 400:
  "Projects on a paid plan cannot be paused. Downgrade the organization to
  the Free Plan first." Free 플랜으로 내리면 유휴 프로젝트는 1주 비활성 후 자동 pause되지만,
  `admin-account-state`는 실데이터가 있어 downgrade 자체가 위험
- 따라서 절감 방법은 프로젝트 **Delete뿐** (복구 불가)

## 권고 조치 (진행 상태)

1. ~~`madstamp-review-resolution`~~ → **삭제 완료 2026-12-10** — 월 ~$10 절감, 잔여 프로젝트 2개
2. ~~`admin-account-state` 데이터 이전~~ → **완료 2026-12-10**: `madstamp.admin_state` 스키마(비노출, 권한 회수)에 테이블 2개+뷰 이전, 13+3행 및 `admin_summary` 값 소스와 일치 확인. DDL은 `migrations/2026-12-10-admin-state-to-madstamp.sql`. **원본 프로젝트 삭제는 사용자 승인 대기** — 삭제 시 추가 ~$10/월 절감
3. 신규 Supabase 작업은 `madstamp` 프로젝트 안의 스키마로 통합 — 프로젝트 수를 늘리지 않는다
