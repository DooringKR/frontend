import { supabase } from "@/lib/supabase";

/** /api/auth/test-login 으로 개발자 계정 세션을 받아 브라우저 supabase 에 심는다. 실패하면 서버가 준 글로 throw */
export async function signInDevAccount(body: { id?: string; pw: string }) {
  const res = await fetch("/api/auth/test-login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "로그인에 실패했습니다.");
  const { data, error } = await supabase.auth.setSession(json);
  if (error || !data.session) throw new Error("로그인에 실패했습니다.");
  return data.session;
}
