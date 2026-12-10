// service_role — 서버/스크립트 전용. 절대 클라이언트 번들 금지.
// 필요한 env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
import { createClient } from '@supabase/supabase-js'

export const admin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
)

// RLS를 우회하는 관리자 작업 예시: 전체 집계
export async function countAllOrders() {
  const { count, error } = await admin
    .from('orders')
    .select('*', { count: 'exact', head: true })
  if (error) throw error
  return count
}
