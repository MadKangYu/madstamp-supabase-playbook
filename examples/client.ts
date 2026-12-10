// supabase-js + anon key — 프론트엔드/SSR 표준 패턴
// 필요한 env: SUPABASE_URL, SUPABASE_ANON_KEY (publishable key)
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
  {
    auth: { persistSession: true, autoRefreshToken: true },
  },
)

// 읽기 — RLS가 행을 필터링한다
export async function listOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('id, status, created_at')
    .order('created_at', { ascending: false })
    .limit(50)
  if (error) throw error
  return data
}

// RPC 호출
export async function runReport() {
  const { data, error } = await supabase.rpc('daily_sales_summary', {
    target_date: '2026-12-10',
  })
  if (error) throw error
  return data
}

// Realtime 구독
export function subscribeOrders(onChange: (row: unknown) => void) {
  return supabase
    .channel('orders-changes')
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'orders' },
      (payload) => onChange(payload.new))
    .subscribe()
}
