# 07 — Agent Tool Authority Map (2026-12-11, final: 40 categories)

도구 카테고리별 최고 권위자·실전 한계·챔피언 프롬프트·공식 용어 정리.
공식 용어는 각 벤더 공식 문서 기준(2026-12). 구식/내부 용어는 분리 표기.
원문 프롬프트는 `~/.agents/skills/<도구>-prompts/SKILL.md`에 설치됨.

## 1. 권위자 맵 — 누가 어디까지 하는가

| 카테고리 | 최고 권위자 | 어디까지 하는가 | 챔피언 프롬프트/지침 |
|---|---|---|---|
| **Supabase** | Supabase 팀(창업자 Copplestone·Wilson) | 공식 Agent Skills로 제품 전체 표준화 | `supabase/agent-skills` + `supabase-postgres-best-practices` |
| **Postgres** | Supabase 팀 | 규칙 40개 베스트 프랙티스 | 상동 |
| **Aside** | Garry Tan(YC CEO) + Seulki Kang·Seo·@yun_ja_dong | 로그인 세션 전체 = 백그라운드 직원 | 결과 1개 + 맥락 선탑재 + 중단선 + `attachBrowserTab` |
| **Devin** | Cognition(659 PRs/주) + EBANX(92% PR) + Ryan Carson(20-25 병렬) | Bot에 "결과 소유" → managed Devins fan-out | AGENTS.md + Skills (**Playbooks 폐기**) |
| **Codex** | OpenAI Codex 팀(자체 코드 90%+) + Gergely Orosz | Harness engineering — 수작업 0줄 제품 출시 | **Goal/Context/Constraints/Done when** |
| **Claude Code** | Anthropic 공식 + power user 팁 | CLAUDE.md 누적 학습, 검증 루프, subagent | 공식 Prompt Library 40+ verbatim |
| **Grok** (어시스턴트) | SpaceXSI 팀 | DeepSearch·Think·Expert·Fast, Skills·Automations | skills + automations |
| **Grok Bot** | Lauren Tan(@poteto) — pstack 60+스킬·월 1-2천 PR | 상시 클라우드 컴퓨터 에이전트 | "trust via verification skills, not better prompts" |
| **Grok Build** (구 Cursor) | Lauren Tan + Andrew Milich | Agents Window 병렬 에이전트, Cloud Agents, Bugbot | `.cursor/rules/*.mdc` globs + Plan mode |
| **GLM / Z.ai** | z.ai 공식 문서팀 | GLM Coding Plan → Claude Code/Codex drop-in | Goal+Context+Constraints + 검증 조항 |
| **GitHub** | Peli de Halleux(GitHub Next) — Agent Factory 100+ | gh-aw: markdown→Actions 컴파일 | awesome-copilot 175+ agents / gh-aw |
| **GitLab** | Michael 'dnsmichi' Friedrich | Duo Agent Platform custom agents+flows, `duo run` | AGENTS.md + chat-rules.md + SKILL.md |
| **Notion** | Ivan Zhao + Cyril Allard(2,000 agents/day) + Thomas Frank | Custom Agents 트리거·핸드오프, Notion MCP | "outcome not steps" + @구체 페이지 + 분기 |
| **Replit** | Amjad Masad + Michele Catasta + Jason Lemkin | Agent 3 Max Autonomy 200분+, 병렬 task 64 | Goal/Scope/Constraints/Trade-offs/Verification |
| **Slack** | Slack 공식 + Adam Bertram | AI answer step 트리아지 자동화 | 출력 계약 6항목 + "Do not invent facts" |
| **Linear** | Linear 공식(Karri Saarinen) | Linear Agent + Delegation + Automations(구 Loops) | 이슈 6섹션 템플릿(Outcome→Hand back) |
| **Vercel/v0** | Esteban Suárez(v0) + Jude Gao + Lee Robinson | v0 prompt-to-app, Vercel Agent, agent-skills | 공식 v0 템플릿 + "AGENTS.md > skills" eval |
| **Figma** | Figma 공식(Danton·Boyer) | Figma Make, Figma MCP, Code Connect | Task→Context→Design→Behaviors→Constraints |
| **Hermes** | Nous Research 공식 | SOUL.md+AGENTS 체인+메모리 스냅샷 | "memory=what, skills=how" |
| **Obsidian** | Steph Ango(CEO) + Nick Milo(LYT) | Copilot V4=에이전트 셸, obsidian-skills 58k★ | IDI 프레임워크 + 커맨드 변수 |
| **Google/Gemini** | Google Workspace 공식 + Josh Woodward | Gems, Gemini Notebook(구 NotebookLM), Gemini CLI | **Persona+Task+Context+Format** + "Make this a power prompt" |
| **ChatGPT** | OpenAI 공식 + Ethan Mollick | ChatGPT Work+cloud browser, Canvas, Projects | Goal/Context/Output/Boundaries + "intern" 패턴 |
| **Perplexity** | Perplexity 공식 + Aravind Srinivas | Computer 에이전트, Comet, Deep Research, Projects | 6요소 브리프(goal·context·inputs·constraints·deliverable·approval) |
| **Warp** | Zach Lloyd(창업자) | 일 ~200만 에이전트, 주 ~1억 라인, diff 수용률 97%+; Factories(foreman+gates) | `{{argument}}` 저장 프롬프트 + Warp Drive 참조 |
| **Devin Desktop** (구 Windsurf) | Jeff Wang + Scott Wu(Cognition) | Agent Command Center Kanban, Devin Local, Spaces, ACP | "queue agents, unblock stuck ones" + pin the anchors |
| **Augment Code** | Guy Gur-Ari(공동창업) + 문서팀 | SWE-bench Pro 51.8% 1위(Context Engine), Remote Agents, Cosmos Experts | `auggie "..."` + Tasklist + `--enhance-prompt` |
| **Aider** | Paul Gauthier(개발자 본인 개발) | 신규 코드 60~92%를 aider가 작성(blame 공개), 폴리글랫 리더보드 | CONVENTIONS.md + `/ask`→"go ahead" + `AI!` 코멘트 + architect/editor |
| **OpenCode** | Dax Raad(리드)+Anomaly 팀, 커뮤니티 oh-my-opencode | ~8M MAU, build/plan+subagent, OpenCode Zen | AGENTS.md 계층 + Markdown 에이전트+permissions |
| **Zed** | Zed 팀(Richard Feldman) | Parallel Agents, ACP 공동개발, Agent Panel | Agent Profiles JSON + Tool Permissions + 지침 first-match |
| **Lovable** | Anton Osika·Fabian Hedin + Ambassadors | Daymaker(월 $110k), Nursa(앱 10+), McD Nordics 300매장 | 결과+CTA+미학 지정 + "Ask me any questions…" 마무리 |
| **Bolt.new** | Eric Simons·Albert Pai(StackBlitz) | NetDoctor·Scratch Golf($3K SaaS 대체)·E.L.I(4주) | 기능 나열 + "don't touch X" + Enhance prompt |
| **Raycast** | Thomas Mann·Petr Nikolaev | Browser Use, Screen Awareness, Dictate to AI, Skills/Projects | `{selection}`/`{clipboard}`/`{browser-tab}` 플레이스홀더 |
| **Canva AI** | Perkins·Obrecht·Adams 창업 3인 | Cora 에이전트(캠페인·덱·사이트 통째 생성), 250M 유저 | Brand Kit+Voice 지정 + 200단어 제한 |
| **Apple Intelligence** | Craig Federighi + Federico Viticci | Writing Tools, Use Model 4백엔드, Describe a Shortcut | "Describe a change" + 제약 조항("not stated") |
| **Factory Droid** | Matan Grinberg·Eno Reyes + Oliver Zhang | Missions(orchestrator+validation contract+validators), Wipro 2-3개월 리프레시 | `droid exec --auto` + `--mission` + spec mode |
| **Cline** | Saoud Rizwan + Nick Baumann | 72k★·11M 개발자, Plan/Act+Checkpoints+워크플로 | Memory Bank + rules(상시)/workflows(온디맨드) 분리 |
| **Kiro** | Deepak Singh·Nikhil Swaminathan(AWS) | spec→requirements(EARS)→design→tasks, powers, hooks | EARS 표기법 + steering 3파일 + TDD hook |
| **Trae** | ByteDance 팀(비공개 리더) | 6M 유저, SWE-bench #1 주장, SOLO Agent/Trae Work | rules 베스트프랙티스 + spec/plan 산출물 |
| **Amp** | Quinn Slack·Beyang Liu(Amp Inc.) | "push to main, no PR", orbs as evals, 프로덕션 로그 읽는 에이전트 | `"do X"` + `/handoff` + "irrefutable proof" |
| **Junie** | JetBrains 팀(Zakonov·Savenkov·Arhipov) | SWE-Rebench #1 주장, ≥100태스크 TeamCity 병렬 평가 | Guidelines(AGENTS.md) + Brave 모드 + Eco Mode |
| **Goose** | Bradley Axen + Angie Jones·Rizèl Scarlett | AAIF/Linux Foundation 산하, MCP 레퍼런스 구현 | .goosehints + recipes YAML + sub_recipes |

## 2. 공식 용어 주요 변경 (2026-12)

| 도구 | 최신 공식 명칭 | 구식 (사용 금지) |
|---|---|---|
| Cursor | **Grok Build** (2026-11-30 개명, SpaceXSI) | Cursor, cursor-agent, `.cursorrules` |
| NotebookLM | **Gemini Notebook** (2026-07 개명) | NotebookLM |
| Perplexity Spaces | **Projects** (2026-07 개명) | Spaces |
| Perplexity Labs | **"Create files and apps"** (2026-02 개명) | Labs |
| Linear Loops | **Automations** (2026년 말 개명) | Loops |
| ChatGPT agent mode | **ChatGPT Work** + cloud browser | agent mode |
| Custom GPTs | 생성 종료(2026-10-26) — 기존만 사용 가능 | 신규 GPT 제작 |
| Devin Playbooks | **Skills** (2026-10-24 폐기) | Playbooks |
| GitHub coding agent | **Copilot cloud agent** | coding agent |
| Perplexity Sonar API | **Agent API** (2026-09-27 폐기) | sonar/sonar-pro |
| Supabase API keys | `sb_publishable`/`sb_secret` | anon/service_role JWT |
| Slack AI step | **AI answer step** / Generate AI response | — |
| Windsurf IDE | **Devin Desktop** (2026-06-02, Cognition) | Windsurf(IDE), Cascade(로컬 에이전트) |
| warp-cli | **`oz` (Oz CLI)** — legacy | warp-cli |
| Augment personas | **custom agents** (Auggie 1.x) | personas, `/persona` |
| OpenCode V1 | **V2**: `agents`/`system`/`subagent`/`permissions[]` | `mode`, `subtask`, `prompt`, `maxSteps` |
| Zed Assistant Panel | **Agent Panel**; Rules→**Skills+Instructions** | Assistant Panel, Reusable Rules |
| Zed claude-code-acp | **Claude Agent** (ACP Registry) | claude-code-acp npm |
| Lovable Agent mode | **Build mode**; Knowledge→**Instructions** | Agent mode, Knowledge |
| Canva AI | **Cora** (에이전트형, 2026 하반기) | Canva AI(구 채팅) |
| Apple Siri | **Siri AI (Beta)** (iOS 27+) | 구형 Siri 엔진 단독 |
| Bolt agent picker | **Standard/Max agent** + Bolt Forge(Lite) | — |
| Factory docs | **docs.factory.com** | docs.factory.ai |
| Factory autonomy | **`autonomyLevel`** (off/low/medium/high) | `autonomyMode` |
| Factory commands | **`permissionRules`** | allowed-commands 목록 |
| Factory mode | **Spec Mode** | Specification Mode |
| Roo Code | **서비스 종료**(2026-05-15, roomote.dev 전환) — 대안 Cline/ZooCode/Kilo | Roo Code 사용 |
| Goose | **aaif-goose**(Linux Foundation AAIF) + **goose-docs.ai** | block/goose, block.github.io/goose |
| Goose lead/worker | **subagents**(sub_recipes/summon) | lead/worker 모드(미문서화 폐기 추정) |
| Amp | **Amp Inc.**(Sourcegraph 분사 2026-05) + **Handoff**(`/compact` 대체) | Sourcegraph Amp, `/compact`, 내장 Oracle(→플러그인) |
| Trae | **TRAE Work**(구 SOLO), 단일 플랫폼 Agent+IDE window | SOLO Code/Builder/Coder 명칭 |
| Junie | **Guidelines**(구 instructions), `.junie/AGENTS.md` 단독 모드 주의 | `.junie/guidelines.md`는 레거시 |
| Kiro | **specs+steering+powers** 체계 유지 | — |

## 3. 공통 수렴 표준 (40개 카테고리 교차 분석)

- **AGENTS.md = 국제 표준 지침 파일** — Codex·Claude Code·Copilot·GitLab Duo·Grok Build·Devin·Obsidian Copilot·Linear agent guidance 전부 소비. Cap: Devin 16KiB/파일, Codex 32KiB 병합.
- **SKILL.md = 재사용 워크플로 표준** — 전 도구 공통 포맷.
- **Plan 모드 → 실행 모드** — Grok Build·Codex·Claude Code·Figma Make(`/plan`)·Replit(`/plan`) 공통.
- **"Give an outcome, not a task"** — Devin Bot·Aside Routine·Codex scheduled·Notion Custom Agent·Linear Delegation 공통 철학.
- **검증 스킬 > 프롬프트 품질** — Lauren Tan의 핵심 결론, OpenAI harness engineering과 동일.
- **브리핑 공식의 수렴**: Persona/Goal + Task + Context + Constraints + Format + Boundaries(중단선) — Google·ChatGPT·Perplexity·Figma·Linear 전부 동일 구조로 수렴.

## 4. 챔피언 프롬프트 공식 (도구별 요약)

| 도구 | 공식 | 원문 위치 |
|---|---|---|
| Codex | Goal/Context/Constraints/Done when | `codex-max-starter-prompt` 스킬 |
| Claude Code | 공식 Prompt Library 40+ verbatim | `claude-code-prompt-library` 스킬 |
| Devin | Outcome→Procedure→Specs→Advice→Forbidden→Required | `tool-playbooks` 스킬 |
| Aside | 목표+사이트+출력형식+중단 경계 | `aside-prompt-standard` 스킬 |
| Notion | outcome + @구체 페이지 + 분기 규칙 | `tool-playbooks` 스킬 |
| Replit | Goal/Scope/Constraints/Trade-offs/Verification | `tool-playbooks` 스킬 |
| Grok Build | rules globs 범위 한정, alwaysApply 최소 | `tool-playbooks` 스킬 |
| GLM | Goal+Context+Constraints+검증 조항 | `tool-playbooks` 스킬 |
| GitHub Copilot | copilot-instructions.md + AGENTS.md | awesome-copilot 스킬 |
| GitLab Duo | AGENTS.md + chat-rules.md + SKILL.md | `tool-playbooks` 스킬 |
| Slack | 출력 계약 + "Do not invent facts" | `slack-ai-prompts` 스킬 |
| Linear | 이슈 6섹션(Outcome→Hand back) | `linear-agent-prompts` 스킬 |
| Vercel/v0 | Build[표면].Used by[누가],in[언제],to[결과].Constraints | `vercel-v0-prompts` 스킬 |
| Figma | Task→Context→Design→Behaviors→Constraints | `figma-make-prompts` 스킬 |
| Hermes | memory=what, skills=how + SOUL/AGENTS 라우팅 | `hermes-prompts` 스킬 |
| Obsidian | IDI + 커맨드 변수 `{activeNote}` `{[[Note]]}` | `obsidian-prompts` 스킬 |
| Google/Gemini | Persona+Task+Context+Format | `google-gemini-prompts` 스킬 |
| ChatGPT | Goal/Context/Output/Boundaries | `chatgpt-prompts` 스킬 |
| Perplexity | 6요소 브리프(goal·context·inputs·constraints·deliverable·approval) | `perplexity-prompts` 스킬 |
| Warp | `{{argument}}` 플레이스홀더 + 저장 프롬프트 재사용 | `warp-prompts` 스킬 |
| Devin Desktop | outcome 부여 + pin the anchors(파일명시) | `windsurf-devin-desktop-prompts` 스킬 |
| Augment | `auggie` 자연어 + `--enhance-prompt` + Tasklist | `windsurf-devin-desktop-prompts` 참조(미설치) |
| Aider | CONVENTIONS.md + `/ask`→"go ahead" + `AI!` 코멘트 | `aider-prompts` 스킬 |
| OpenCode | AGENTS.md 계층 + agents/*.md+permissions | `opencode-prompts` 스킬 |
| Zed | Agent Profiles JSON + Tool Permissions | `zed-prompts` 스킬 |
| Lovable | 결과+CTA+미학 + "Ask me any questions…" | `lovable-prompts` 스킬 |
| Bolt.new | 기능 나열 + "don't touch X" + Enhance prompt | `bolt-prompts` 스킬 |
| Raycast | `{selection}`/`{clipboard}`/`{browser-tab}` 플레이스홀더 | `raycast-prompts` 스킬 |
| Canva | Brand Kit+Voice + 200단어 제한 | `canva-prompts` 스킬 |
| Apple Intelligence | "Describe a change" + "not stated" 제약 | `apple-intelligence-prompts` 스킬 |
| Factory Droid | `droid exec --auto` + `--mission` validation contract | `droid-prompts` 스킬 |
| Cline | Memory Bank + rules/workflows 분리 | `cline-prompts` 스킬 |
| Kiro | EARS + steering 3파일 + spec 파이프라인 | `kiro-prompts` 스킬 |
| Trae | rules 베스트프랙티스 + spec/plan 산출물 | `trae-prompts` 스킬 |
| Amp | `"do X"` + `/handoff` + "irrefutable proof" | `amp-prompts` 스킬 |
| Junie | AGENTS.md Guidelines + Brave 모드 | `junie-prompts` 스킬 |
| Goose | .goosehints + recipes YAML | `goose-prompts` 스킬 |

## 5. 용어 개선 규칙 (내부 표기 분리)

1. 공식 명칭 우선 — 위 금지어 참조. 특히 **Cursor→Grok Build**, **NotebookLM→Gemini Notebook**, **Spaces→Projects**, **Loops→Automations**, **Devin Playbooks→Skills**.
2. 내부 약어는 첫 등장 시 풀네임 (ACU, gh-aw, pstack, ADI, IDI, LYT 등).
3. 버전 게이트 명시 — GitLab 18.8+/19.2+, Notion MCP SSE 종료 2027-02-23, ChatGPT Work 클라우드 브라우저 Plus/Pro 전용 등.
4. 인수·개명 전 명칭 링크 금지 — `cursor.com/docs` 같은 stale 링크 대신 docs.grok.com 정본.
5. 우리 내부 용어(레인, 게이트, 4-gate 등)는 외부 문서에 노출 금지 — 국제 문서에는 공식 용어만.
6. 2026년은 에이전트 용어 대이동의 해 — 분기 단위 재검증 필요. 문서 인용 시 "retrieved 2026-12-11" 표기 유지.
