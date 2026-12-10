# Auth 흐름 요약

## 이메일/비밀번호 (기본)

```ts
// 로그인
const { data, error } = await supabase.auth.signInWithPassword({
  email, password,
})
// data.session.access_token → 이후 REST/RPC/Realtime 호출의 Bearer

// 세션 복원 (SSR/새로고침)
const { data: { session } } = await supabase.auth.getSession()
```

## Google OAuth

```ts
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: 'https://app.example.com/auth/callback' },
})
// 대시보드 → Authentication → Providers에서 Google client id/secret 등록 필요
```

## 서버에서 사용자 신원 검증 (service client)

```ts
const token = req.headers.get('authorization')?.replace('Bearer ', '')
const { data: { user }, error } = await admin.auth.getUser(token)
// error 없고 user 있으면 그 user.id로만 작업 — 클라이언트가 보낸 user_id를 믿지 않는다
```

## RLS와의 연결

- JWT의 `sub` 클레임이 `auth.uid()`가 된다.
- 정책 예: `CREATE POLICY "own rows" ON orders FOR SELECT USING (auth.uid() = user_id);`
- anon key만으로는 `auth.uid()`가 null → 정책에 걸려 0행 반환 (정상 동작).
