#!/usr/bin/env bash
# Management API — 프로젝트/조직 관리 (개인 액세스 토큰 sbp_...)
# 토큰은 macOS 키체인 Supabase CLI 엔트리에서 가져온다. 출력/커밋 금지.
set -euo pipefail

TOKEN="$(security find-generic-password -s 'Supabase CLI' -w | sed 's/^go-keyring-base64://' | base64 -d)"
API="https://api.supabase.com/v1"

# 조직 목록
curl -s "$API/organizations" -H "Authorization: Bearer $TOKEN" | python3 -m json.tool

# 프로젝트 목록
curl -s "$API/projects" -H "Authorization: Bearer $TOKEN" \
  | python3 -c "import json,sys; [print(p['name'], p['ref'], p['status']) for p in json.load(sys.stdin)]"

# 특정 프로젝트 API 키 조회 (service_role 포함 — 서버에서만 사용)
# curl -s "$API/projects/<ref>/api-keys" -H "Authorization: Bearer $TOKEN"
