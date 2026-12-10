# 06. 카테고리별 최고 권위자 & 프롬프트 맵

"90분 키트"를 만들기 위해 각 기술 카테고리의 최고 권위자(공식 팀/핵심 maintainer)가
공개한 프롬프트·스킬을 찾아 설치하고, 그들의 규칙을 우리 표준으로 채택했다.

## 권위자 맵

| 카테고리 | 최고 권위자 | 그들의 프롬프트 | 우리 적용 |
| --- | --- | --- | --- |
| Supabase 전체 | Supabase 팀 (Paul Copplestone·Ant Wilson) | `supabase/agent-skills` → `supabase` 스킬 | ✅ 설치 |
| Postgres 성능·보안 | Supabase 팀 | `supabase-postgres-best-practices` (규칙 40개) | ✅ 설치 |
| React/Next.js 성능 | Vercel Engineering | `vercel-labs/agent-skills` → `vercel-react-best-practices` (규칙 40+, 8개 카테고리) | ✅ 설치 |
| React 컴포넌트 설계 | Vercel Engineering | `vercel-composition-patterns` (boolean prop 확산 방지, React 19) | ✅ 설치 |
| UI 컴포넌트 | shadcn (shadcn/ui maintainer) | `shadcn/ui` repo `skills/shadcn` — `shadcn info --json`으로 프로젝트 컨텍스트 자동 주입, FieldGroup/semantic color 강제 | ✅ 설치 |
| 배포 | Vercel | `deploy-to-vercel`, `vercel-cli-with-tokens`, `vercel-optimize` | ✅ 설치 |
| 문서/산문 품질 | Vercel | `writing-guidelines`, `web-design-guidelines` | ✅ 설치 |
| Next.js 프레임워크 지식 | Vercel (Next.js 코어팀) | 스킬 아님 — `next dev`가 `AGENTS.md` 자동 생성 + `node_modules/next/dist/docs/` 번들 문서 (Next.js 16.3+) | 프로젝트 생성 시 자동 적용 |

## 설치 현황

```bash
npx skills add supabase/agent-skills --all        # supabase + postgres-best-practices
npx skills add vercel-labs/agent-skills --all     # vercel 계열 9개
npx skills add shadcn/ui --skill shadcn --all     # shadcn 프로젝트 인식 스킬
```

총 **11개 스킬**, `skills-lock.json`에 커밋 해시로 버전 고정.
경로: `.agents/skills/`(공용) + `.claude/skills/`(심링크) + `agent/skills/`(미러).

## 각 권위자의 "최고 프롬프트" 핵심 규칙 (발췌)

### Supabase (`supabase` 스킬)
- Docs-first: 구현 전 changelog breaking-change + docs `.md` fetch. 학습 데이터 의존 금지
- 검증 필수: 수정 후 테스트 쿼리 없으면 미완료
- 2~3회 실패 시 재시도 중단 → 문서/로그로 전환
- 스키마 변경: declarative(`supabase/schemas/`) vs imperative(`migration new`) 구분, `apply_migration` 남용 금지
- 보안 함정: `user_metadata` 인가 사용 금지, 뷰 `security_invoker=true`, UPDATE는 USING+WITH CHECK, `auth.role()` deprecated

### Vercel React (`vercel-react-best-practices`)
- 40+ 규칙 8개 카테고리, impact 순 우선순위 — 번들 사이즈· waterfalls·rerender 최적화
- `vercel-composition-patterns`: boolean props 대신 compound components — 컴포넌트 API 확장성

### shadcn (`skills/shadcn`)
- `className`은 레이아웃용, 컴포넌트 색/타이포 override 금지
- `space-x/y` 금지 → `flex gap-*`; `size-*` 사용; semantic color만 (`bg-primary` 등)
- 폼은 `FieldGroup`+`Field`; `InputGroup` 전용 컴포넌트 사용
- Overlay 컴포넌트 수동 z-index 금지

### Next.js (자동 생성 AGENTS.md)
- `next dev` 실행 시 버전 매칭된 `AGENTS.md`/`CLAUDE.md` 자동 생성 (16.3+)
- 번들 문서 `node_modules/next/dist/docs/`가 프레임워크 지식의 정본 — "This is NOT the Next.js you know" 경고 포함

## 90분 키트 설계에 반영된 것

| 키트 요소 | 채택된 권위 규칙 |
| --- | --- |
| 스캐폴드 | Next.js 16.3+ (자동 AGENTS.md 생성) + Supabase 마이그레이션 imperative 경로 |
| UI | shadcn/ui + semantic tokens — 커스텀 색상 하드코딩 금지 |
| 데이터 | supabase-js + RLS, `security_invoker` 뷰, `(select auth.uid())` 패턴 |
| 성능 | vercel-react-best-practices 규칙을 리뷰 체크리스트로 |
| 배포 | GitHub Pages 우선 (SSO 없는 공개 URL), Vercel은 보호 설정 해제 후 |
| 검증 | 모든 스킬 공통: "수정 후 테스트 쿼리/스모크 없이 완료 주장 금지" |

## 남은 권위자 (미설치, 필요 시 추가)

- **TypeScript**: `microsoft/typescript` 공식은 스킬 없음 — tsconfig strict + `tsc --noEmit`이 표준
- **Tailwind CSS v4**: `tailwindcss` 공식 스킬 미확인 — shadcn 스킬이 테마 규칙 커버
- **Postgres 일반**: `postgres` 커뮤니티 스킬 다수 — Supabase 것과 중복, Supabase 것 우선
