#!/usr/bin/env bash
# PostgREST 직접 호출 — SDK 없이 REST로 접근
# 필요: SUPABASE_URL, SUPABASE_ANON_KEY (또는 사용자 JWT)
set -euo pipefail
: "${SUPABASE_URL:?}" "${SUPABASE_ANON_KEY:?}"

BASE="$SUPABASE_URL/rest/v1"
AUTH="apikey: $SUPABASE_ANON_KEY"

# 테이블 조회 (RLS 적용됨)
curl -s "$BASE/orders?select=id,status&limit=5" \
  -H "$AUTH" -H "Authorization: Bearer $SUPABASE_ANON_KEY"

# RPC 호출
curl -s -X POST "$BASE/rpc/daily_sales_summary" \
  -H "$AUTH" -H "Authorization: Bearer $SUPABASE_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_date":"2026-12-10"}'

# OpenAPI 스펙 — 노출된 테이블/함수 전체 목록
curl -s "$BASE/" -H "$AUTH" | python3 -m json.tool | head -50
