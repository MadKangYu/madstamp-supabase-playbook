#!/usr/bin/env bash
# 직접 Postgres 접속 — pooler 권장
# 필요: SUPABASE_DB_PASSWORD, project ref
set -euo pipefail
: "${SUPABASE_DB_PASSWORD:?}"
REF="${SUPABASE_PROJECT_REF:-tgjhecbarvwqmjkuatqu}"

# Transaction pooler (서버리스/edge 권장, prepared statement 미지원)
# psql "postgresql://postgres.${REF}:${SUPABASE_DB_PASSWORD}@aws-0-ap-south-1.pooler.supabase.com:6543/postgres"

# Session pooler (prepared statement 가능)
# psql "postgresql://postgres.${REF}:${SUPABASE_DB_PASSWORD}@aws-0-ap-south-1.pooler.supabase.com:5432/postgres"

# Direct (관리 작업용, IPv6일 수 있음)
# psql "postgresql://postgres:${SUPABASE_DB_PASSWORD}@db.${REF}.supabase.co:5432/postgres"

psql "postgresql://postgres.${REF}:${SUPABASE_DB_PASSWORD}@aws-0-ap-northeast-2.pooler.supabase.com:6543/postgres" -c '\dt public.*'
