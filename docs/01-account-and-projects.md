# 01. 계정과 프로젝트 인벤토리

확인일: 2026-12-10
확인 방법: `supabase projects list`, macOS 키체인 `Supabase CLI` 엔트리, Management API `GET /v1/organizations`

## 계정

| 항목 | 값 | 근거 |
| --- | --- | --- |
| 로그인 계정 | `team@madstamp.co.kr` | 사용자가 지정 + 조직 소유 확인 |
| 조직 | `Team-DJMJ-Brand-Madstamp` | Management API `/v1/organizations` → id `minjprnonbwngifrefor` |
| 인증 방식 | Supabase CLI access token (개인 액세스 토큰, `sbp_` 접두사) | macOS 키체인 `Supabase CLI` |
| 토큰 위치 | `security find-generic-password -s "Supabase CLI" -w` | `go-keyring-base64:` + base64 |

주의: 토큰은 개인 계정에 귀속된다. 토큰을 발급한 계정의 이메일은 Management API로 직접 조회되지 않아, `team@madstamp.co.kr`은 조직 소유와 사용자 지정에 근거한 추정이다. 확정하려면 대시보드(supabase.com/dashboard)에서 계정 이메일을 확인한다.

## 프로젝트 목록 (2026-12-10 스냅샷)

| 이름 | ref | 리전 | 상태 | Postgres |
| --- | --- | --- | --- | --- |
| madstamp-review-resolution | `wjjcanygoteeiybmmscf` | ap-northeast-2 (서울) | ACTIVE_HEALTHY | 17.6 |
| madstamp | `tgjhecbarvwqmjkuatqu` | ap-south-1 (뭄바이) | ACTIVE_HEALTHY | 17.6 |
| admin-account-state | `trdyzgdafjrtdrxedxvo` | ap-northeast-2 (서울) | ACTIVE_HEALTHY | 17.11 |

모두 `linked: false` — 이 플레이북 디렉터리는 어느 원격 프로젝트에도 link되지 않은 상태다.

## CLI 기본 사용법

```bash
# 로그인 상태/프로젝트 목록
supabase projects list

# 새 로컬 프로젝트 골격
supabase init            # supabase/config.toml + migrations/ 생성

# 기존 원격 프로젝트에 연결 (대화형으로 ref 선택)
supabase link --project-ref <ref>

# 마이그레이션 작성 → 적용
supabase migration new <name>
supabase db push                  # 로컬 변경을 원격에 반영
supabase migration list           # 로컬↔원격 동기화 상태

# 시크릿/환경변수 (엣지 함수용)
supabase secrets set NAME=value
supabase secrets list
```

## 대시보드/콘솔 경로

- 프로젝트 대시보드: `https://supabase.com/dashboard/project/<ref>`
- API 키(anon, service_role): 대시보드 → Project Settings → API Keys
- DB 접속 문자열: Project Settings → Database → Connection string (pooler 권장)
