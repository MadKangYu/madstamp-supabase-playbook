// Supabase Edge Function 예제 — Deno
// 배포: supabase functions deploy hello
// serve:  supabase functions serve hello
import { createClient } from 'jsr:@supabase/supabase-js@2'

Deno.serve(async (req) => {
  // 기본 verify_jwt=true: Authorization Bearer JWT가 유효해야 호출됨.
  // 외부 webhook 등 JWT 없는 호출은 config.toml에서 verify_jwt=false + 자체 검증.
  const auth = req.headers.get('Authorization') ?? ''
  if (!auth.startsWith('Bearer ')) {
    return new Response('unauthorized', { status: 401 })
  }

  // 사용자 JWT를 service client로 검증
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )
  const jwt = auth.slice(7)
  const { data: { user }, error } = await admin.auth.getUser(jwt)
  if (error || !user) return new Response('invalid token', { status: 401 })

  return Response.json({ ok: true, user_id: user.id })
})
