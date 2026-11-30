import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// 결제 심사용 테스트 로그인(/start)·개발자 로그인(/dev/login) — 계정 정보는 서버 환경변수에만 둔다(클라이언트 번들에 안 나가게)
// body: { id, pw } = 테스트 로그인 / { pw } = 개발자 로그인
export async function POST(req: Request) {
  const { id, pw } = (await req.json().catch(() => ({}))) as { id?: string; pw?: string };
  const env = process.env;
  if (!env.DEV_ACCOUNT_EMAIL || !env.DEV_ACCOUNT_PASSWORD) {
    return NextResponse.json({ error: "테스트 로그인이 설정되지 않았습니다." }, { status: 503 });
  }

  const ok =
    id !== undefined
      ? !!env.TEST_LOGIN_ID && !!env.TEST_LOGIN_PASSWORD && id.trim() === env.TEST_LOGIN_ID && pw === env.TEST_LOGIN_PASSWORD
      : pw === env.DEV_ACCOUNT_PASSWORD;
  if (!ok) {
    return NextResponse.json({ error: "ID 또는 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL!, env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });
  const { data, error } = await supabase.auth.signInWithPassword({
    email: env.DEV_ACCOUNT_EMAIL,
    password: env.DEV_ACCOUNT_PASSWORD,
  });
  if (error || !data.session) {
    return NextResponse.json({ error: "개발자 계정 로그인에 실패했습니다." }, { status: 500 });
  }
  return NextResponse.json({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
  });
}
