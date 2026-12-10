# 07 — Agent Tool Authority Map (2026-12-11, 12 categories)

도구 카테고리별 최고 권위자·실전 한계·챔피언 프롬프트·공식 용어 정리.
공식 용어는 각 벤더 공식 문서 기준(2026-12). 구식/내부 용어는 분리 표기.

## 1. 권위자 맵 — 누가 어디까지 하는가

| 카테고리 | 최고 권위자 | 어디까지 하는가 | 챔피언 프롬프트/지침 |
|---|---|---|---|
| **Supabase** | Supabase 팀(창업자 Copplestone·Wilson) | 공식 Agent Skills로 제품 전체 표준화 | `supabase/agent-skills` + `supabase-postgres-best-practices` |
| **Aside** | Garry Tan(YC CEO) 추천 + Seulki Kang·Seo·@yun_ja_dong | 로그인 세션 전체 = 백그라운드 직원(이관·분석·Routine) | 결과 1개 명령 + 맥락 선탑재 + 중단선 + `attachBrowserTab` |
| **Devin** | Cognition(659 PRs/주 dogfooding) + EBANX(92% PR) + Ryan Carson(20-25 병렬) | Bot에 "결과 소유" 부여 → managed Devins fan-out, Automations | AGENTS.md + Skills (**Playbooks 폐기**) |
| **Codex** | OpenAI Codex 팀(자체 코드 90%+) + Gergely Orosz | Harness engineering — 수작업 0줄 제품 출시, 4-8 병렬 에이전트 | **Goal/Context/Constraints/Done when** |
| **Grok** (어시스턴트) | SpaceXSI 팀(Elon Musk·연구 리드들) | DeepSearch·Think·Expert·Fast 모드, Skills·Connectors·Automations | skills + automations (개인 권위자층 희박) |
| **Grok Bot** | Lauren Tan(@poteto, SpaceXSI Principal) — pstack 60스킬·월 1,000-2,000 PR | 상시 클라우드 컴퓨터 에이전트, `/goal` `/loop` `/swarm` | "trust via verification skills, not better prompts" |
| **Cursor → Grok Build** | Lauren Tan + Andrew Milich(리브랜딩 리드) | Agents Window 병렬 에이전트, Cloud Agents, Bugbot(150만+ PR 리뷰) | `.cursor/rules/*.mdc` globs + Plan mode + @mentions |
| **GLM / Z.ai** | z.ai 공식 문서팀(개인 권위자 없음) | GLM Coding Plan → Claude Code/Codex drop-in, grunt work 위임 | Goal+Context+Constraints + 검증 조항 + staged prompting |
| **GitHub** | Peli de Halleux(GitHub Next) — Agent Factory 100+ workflows | gh-aw: markdown→Actions 컴파일, Copilot cloud agent | awesome-copilot 175+ agents / gh-aw |
| **GitLab** | Michael 'dnsmichi' Friedrich(Principal Dev Advocate) | Duo Agent Platform custom agents+flows, headless `duo run` | AGENTS.md + chat-rules.md + SKILL.md |
| **Notion** | Ivan Zhao(CEO) + Cyril Allard(Pennylane 2,000 agents/day) + Thomas Frank | Custom Agents 트리거·핸드오프, Notion MCP, Agent APIs | "outcome not steps" + @mention 구체 페이지 + 분기 규칙 |
| **Replit** | Amjad Masad(CEO) + Michele Catasta + Jason Lemkin(SaaStr, 75만 사용) | Agent 3 Max Autonomy 200분+ 무감독, 병렬 task 64개 | Plan 필드: Goal/Scope/Constraints/Trade-offs/Verification |

## 2. 공식 용어 (2026-12, 벤더 문서 정본)

| 도구 | 공식 명칭 | 구식/내부 용어 (사용 금지) |
|---|---|---|
| Supabase | Project, Organization, Edge Function, Migration, RLS, `sb_publishable`/`sb_secret` | anon/service_role JWT (레거시) |
| Aside | Task, Routine, Sub-profile, Ultrabrowse, Vault, Ask Aside, REPL, `attachBrowserTab` | openTab(작업 후 닫힘) |
| Devin | Session, Devin Bot, Managed Devins, Automations, Scheduled Sessions, DeepWiki, Devin Review, ACU, Skills | **Playbooks(2026-10-24 폐기)**, Core/Team 요금제(폐기) |
| Codex | Codex CLI, Codex Cloud, AGENTS.md, Skills, Plugins, exec sessions, worktrees, ambient intelligence, harness engineering | Codex Cloud (Legacy), GPT-5.x 명칭 |
| Grok | Grok 4.7, Think/DeepSearch/Expert/Fast modes, Skills, Connectors, Automations, "The X Subscription" | Big Brain mode(미출시), SuperGrok(레거시) |
| Grok Bot | Grok Bot(상시 클라우드 에이전트), Bots, primary Bot, routines | — |
| Grok Build | **Grok Build**(구 Cursor 에디터), Agents Window, `grok` CLI(TUI), Plan/Ask/Agent 모드, Cloud Agents, Automations, Bugbot, Composer 2.5 | **Cursor**(2026-11-30 개명), cursor-agent, `.cursorrules`(레거시), @Cursor→@Build(12-07~) |
| GLM | GLM Coding Plan, GLM-5.4/5.3, ZCode(ADE), credits, Claude Code·Codex 연동 | GLM-4.x, V1/V2 쿼터(폐기) |
| GitHub | Copilot cloud agent, Copilot CLI, Copilot automations, Agentic Workflows(`gh aw`), GitHub AI Credits | coding agent(구명칭) |
| GitLab | Duo Agent Platform, Agentic Chat, foundational/custom/external agents, flows, `duo` CLI, GitLab Credits | Duo Chat(구명칭) |
| Notion | Notion Agent, Custom Agents, Notion Notetaker, Enterprise Search(Beta), Workers(Beta), Notion MCP(`mcp.notion.com/mcp`), Notion credits(Standard/Select) | notion_ai(내부 alias) |
| Replit | Replit Agent/Agent 3, Max Autonomy, App Testing, Tasks, Free/Auto/Power/Max 모드, Connectors, Core/Pro/Enterprise | Starter 플랜(2026-11 신규 마감), Plan Mode 토글(deprecated→`/plan`) |

## 3. 공통 수렴 표준

- **AGENTS.md = 국제 표준 지침 파일** — Codex·Claude Code·Copilot·GitLab Duo·Grok Build·Devin 전부 소비. Cap: Devin 16KiB/파일, Codex 32KiB 병합.
- **SKILL.md = 재사용 워크플로 표준** — 전 도구 공통 포맷(Grok Build·Codex·Claude·Devin 동일).
- **Plan 모드 → 실행 모드** — Grok Build(Shift+Tab)·Codex·Claude Code 공통.
- **"Give an outcome, not a task"** — Devin Bot·Aside Routine·Codex scheduled task·Notion Custom Agent 공통 철학.
- **검증 스킬 > 프롬프트 품질** — Lauren Tan의 핵심: 좋은 프롬프트보다 검증 가능한 산출물이 병렬 에이전트의 신뢰를 만든다.

## 4. 챔피언 프롬프트 공식 (도구별)

| 도구 | 공식 | 출처 |
|---|---|---|
| Codex | **Goal / Context(@-mention) / Constraints / "Done when"** | OpenAI 공식 Best Practices |
| Devin | What / How / Result 재진술 + Skills 절차형 | docs.devin.ai + 우리 AGENTS.md |
| Aside | 목표 + 사이트/파일 + 출력 형식 + 중단 경계(Ask first) | docs.aside.com/help/tasks |
| Notion Agent | outcome 우선 + @구체 페이지 + 분기 규칙 + 경계 | notion.com/help/custom-agents |
| Replit | Goal/Scope/Constraints/Trade-offs/Verification (Plan 필드) | docs.replit.com/learn |
| Grok Build | rules는 globs로 범위 한정, alwaysApply 최소, 구체>추상 | cursor.com/blog/agent-best-practices |
| GLM | Goal+Context+Constraints + "기존 테스트 실행·변경 보고" 검증 조항 | docs.z.ai best-practice |
| GitHub Copilot | `.github/copilot-instructions.md` + AGENTS.md(최인접 우선) | customization cheat sheet |
| GitLab Duo | AGENTS.md + chat-rules.md + SKILL.md | docs.gitlab.com/duo_cli |

## 5. 용어 개선 규칙 (내부 표기 분리)

1. 공식 명칭 우선 — 위 표 우측 금지어 참조. 특히 **Cursor→Grok Build**, **Devin Playbooks→Skills**, **coding agent→Copilot cloud agent**.
2. 내부 약어는 첫 등장 시 풀네임 (ACU, gh-aw, pstack, ADI 등).
3. 버전 게이트 명시 — GitLab Agent Platform 18.8+, Duo CLI 19.2+, Notion MCP SSE 종료 2027-02-23 등 조건부 기능은 조건과 함께 표기.
4. 인수·개명 전 명칭 링크 금지 — `cursor.com/docs/grok-bot` 같은 stale 링크 대신 docs.grok.com 정본.
5. 우리 내부 용어(레인, 게이트, 4-gate 등)는 외부 문서에 노출하지 않고 내부 문서에서만 사용 — 국제 문서에는 공식 용어만.
