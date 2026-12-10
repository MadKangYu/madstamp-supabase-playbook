# 07 — Agent Tool Authority Map (2026-12-11)

8개 도구 카테고리별 최고 권위자·실전 한계·프롬프트 패턴·공식 용어 정리.
공식 용어는 각 벤더 공식 문서 기준. 내부/구식 용어는 분리 표기.

## 카테고리별 권위자 맵

| 카테고리 | 최고 권위자 | 어디까지 하는가 | 그들의 프롬프트/지침 |
|---|---|---|---|
| **Supabase** | Supabase 팀(창업자 Copplestone·Wilson) | 공식 Agent Skills로 제품 전체 표준화 | `supabase/agent-skills` (공식 스킬) |
| **Postgres** | Supabase 팀 | 규칙 40개 베스트 프랙티스 | `supabase-postgres-best-practices` |
| **Aside** | Garry Tan(YC CEO) 추천 + Seulki Kang·Seo·@yun_ja_dong | 로그인 세션 전체를 백그라운드 직원화 — 이관·분석·작성·업로드·스케줄 | 결과 1개 명령 + 맥락 선탑재 + 중단선 |
| **Devin** | Cognition 팀(659 PRs/주 dogfooding) + EBANX(92% PR) + Ryan Carson(20-25 병렬) | Bot에 "결과 소유" 부여 → 하위 세션 fan-out, Automations, Managed Devins | AGENTS.md + Skills(Playbooks 폐기) |
| **Codex** | OpenAI Codex 팀(앱 코드 90%+ 자체 생성) + Gergely Orosz | Harness engineering — 0줄 수작업 코드 제품 출시, 4-8 병렬 에이전트 | Goal/Context/Constraints/Done when |
| **Grok Bot / Grok Build** | Lauren Tan(@poteto, SpaceXSI Principal) — pstack 60스킬·월 ~1,000PR | 클라우드 컴퓨터 상시 에이전트 + Grok Build 에디터/TUI 연동 | SKILL.md + playbook 매칭 + `/goal` `/skillify` |
| **GLM / Z.ai** | z.ai 공식 문서팀(개인 권위자 없음) | GLM Coding Plan을 Claude Code/Codex 백엔드로 drop-in, grunt work 위임 | Goal+Context+Constraints + 검증 조항 |
| **GitHub** | Peli de Halleux(GitHub Next) — Agent Factory 100+ workflows | gh-aw: markdown→Actions 컴파일, Copilot cloud agent, automations | awesome-copilot 175+ agents / gh-aw |
| **GitLab** | Michael 'dnsmichi' Friedrich(Principal Dev Advocate) | Duo Agent Platform custom agents+flows, headless `duo run` | AGENTS.md + chat-rules.md + SKILL.md |

## 공식 용어 (2026-12 기준, 벤더 문서 정본)

| 도구 | 공식 명칭 | 구식/내부 용어 (사용 금지) |
|---|---|---|
| Supabase | Project, Organization, Edge Function, Migration, RLS, `sb_publishable`/`sb_secret` | anon/service_role JWT (레거시) |
| Aside | Task, Routine, Sub-profile, Ultrabrowse, Vault, Ask Aside, REPL, `attachBrowserTab` | openTab(닫힘), 기본 브라우저 |
| Devin | Session, Devin Bot, Managed Devins, Automations, Scheduled Sessions, DeepWiki, Devin Review, ACU, Skills | **Playbooks(2026-10-24 폐기)**, Core/Team 요금제(폐기) |
| Codex | Codex CLI, Codex Cloud, AGENTS.md, Skills, Plugins, exec sessions, worktrees, ambient intelligence, harness engineering | Codex Cloud (Legacy), GPT-5.x 명칭 |
| Grok | **Grok Bot**(클라우드 에이전트), **Grok Build**(에디터), `grok` CLI(TUI), docs.grok.com | **Cursor**(2026-08 SpaceX 인수·개명), cursor.com/docs/grok-bot |
| GLM | GLM Coding Plan, GLM-5.4, ZCode(ADE), credits, Claude Code/Codex 연동 | GLM-4.x(구세대), V1/V2 쿼터(폐기) |
| GitHub | Copilot cloud agent, Copilot CLI, Copilot automations, Agentic Workflows(gh-aw), GitHub AI Credits | coding agent(구명칭), Copilot Chat 구분 혼용 |
| GitLab | GitLab Duo Agent Platform, Agentic Chat, foundational/custom/external agents, flows, `duo` CLI, GitLab Credits | Duo Chat(구명칭), 구버전 tier 표기 |

## 공통 수렴 표준

- **AGENTS.md = 국제 표준 지침 파일** — Codex·Claude Code·Copilot·GitLab Duo·Cursor/Grok Build 전부 소비. Cap: Devin 16KiB/파일, Codex 32KiB 병합.
- **SKILL.md = 재사용 워크플로 표준** — 전 도구 공통 포맷.
- **Plan 모드 → 실행 모드** 분리는 Grok Build(Shift+Tab)·Codex·Claude Code 공통 패턴.
- **"Give an outcome, not a task"** — Devin Bot·Aside Routine·Codex scheduled task 공통 철학.

## 용어 개선 규칙 (내부 표기 분리)

1. 공식 명칭 우선: 문서·코드·대화에서 벤더 공식 명칭 사용 (위 표 우측 금지어 참조).
2. 내부 약어는 정의 후 사용: ACU, gh-aw, pstack 등은 첫 등장 시 풀네임.
3. 버전 게이트 명시: GitLab Agent Platform 18.8+, Duo CLI 19.2+, Codex `AGENTS.override.md` 체인 등 — 조건부 기능은 버전 조건과 함께 표기.
4. 미검증 표기 금지: "Cursor의 Grok Bot"처럼 인수·개명 전 명칭으로 링크하지 않음 — docs.grok.com 정본 사용.
