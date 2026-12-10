# Edge Functions (복구본)

`madstamp` 프로젝트(`tgjhecbarvwqmjkuatqu`)에 배포돼 있던 Edge Function 소스를
`supabase functions download --use-api`로 복구한 것. 로컬 레포 어디에도 소스가
없어 배포 주체가 불명이었으므로 여기 보관한다.

| 함수 | 상태 | 내용 |
| --- | --- | --- |
| `commerce-catalog` | ACTIVE v2, verify_jwt | 커머스 카탈로그/readiness 엔드포인트. CORS allowlist(`COMMERCE_ALLOWED_ORIGINS`), publishable/service key 분리, 350줄 |
| `commerce-channel-probe` | ACTIVE v2, verify_jwt | 의도적 폐기 stub — 410 `endpoint_retired` 반환. NextEngine이 채널 owner라 직접 probing 비활성화됨 |

## 재배포 방법

```bash
supabase link --project-ref tgjhecbarvwqmjkuatqu
supabase functions deploy commerce-catalog --use-api
supabase functions deploy commerce-channel-probe --use-api
```

필요 env: `COMMERCE_ALLOWED_ORIGINS`, `SUPABASE_PUBLISHABLE_KEY`(또는
`SUPABASE_PUBLISHABLE_KEYS` 맵 → `SUPABASE_ANON_KEY` 폴백),
`SUPABASE_SERVICE_ROLE_KEY`.

## 정본 위치 미정

canonical 소스 홈은 `madstamp/ops/console/supabase/functions/`가 자연스럽다
(console이 이미 `supabase/migrations` 177개를 보유). madstamp 레포의 다른
레인 작업과 섞이지 않게 별도 커밋으로 옮기는 것이 좋다.
