# 03. 보안 규칙 (MadStamp 기준)

madstamp-talktalk-ops의 AGENTS.md 규칙을 Supabase 전반에 확장한 것.

## 절대 금지

1. **service_role key를 클라이언트에 노출 금지** — 번들, 모바일 앱, 공개 리포, 채팅/문서에 기록 금지. 필요하면 즉시 Supabase 대시보드에서 롤.
2. **고객 원문 데이터 금지** — 전화번호, 주소, 이메일, 주문번호, 상담 원문을 마이그레이션/예제/문서에 넣지 않는다. 스키마, 집계, 검증 결과만.
3. **`SECURITY DEFINER` 함수를 무방비로 만들지 않는다** — `SET search_path` 고정 + 함수 내부에서 `auth.uid()`/role 검사.
4. **RLS 없는 `public` 테이블을 만들지 않는다** — 마이그레이션과 같은 PR에서 `ENABLE ROW LEVEL SECURITY` + 정책 작성.

## 권장 패턴

- **읽기 전용 기본**: anon key + RLS `SELECT` 정책부터. 쓰기는 명시적 정책.
- **서버 작업은 service client + 사용자 JWT 검증**: `supabase.auth.getUser(jwt)`로 신원 확인 후 작업. JWT를 믿고 바로 쓰지 않는다.
- **시크릿은 `supabase secrets`**: Edge Function 환경변수는 CLI secrets로 관리. `.env`를 리포에 커밋하지 않는다.
- **pooler 사용**: 외부 접속은 transaction/session pooler로. direct 연결은 관리 작업에만.
- **키 분리**: publishable(anon) key와 secret(service_role) key를 코드에서 명확히 구분해 이름 붙인다.

## 점검 명령

```bash
# 프로젝트 보안 어드바이저 (MCP 또는 대시보드)
# 대시보드 → Advisors → Security/Performance lints

# RLS가 꺼진 public 테이블 찾기 (service role로 실행)
# select tablename from pg_tables t join pg_class c on c.relname=t.tablename
# where schemaname='public' and not c.relrowsecurity;
```
