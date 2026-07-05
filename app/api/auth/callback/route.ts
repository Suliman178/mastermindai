import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { getRouteClient } from "@/lib/supabase-server";

// Handles Supabase auth redirects: PKCE `code` exchange (OAuth / magic link)
// and the `token_hash` + `type` flow used by email confirmation links.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const dest =
    url.searchParams.get("redirect") ||
    url.searchParams.get("next") ||
    "/profile";

  const supabase = getRouteClient();
  if (supabase) {
    try {
      if (code) {
        await supabase.auth.exchangeCodeForSession(code);
      } else if (tokenHash && type) {
        await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
      }
    } catch (e) {
      console.error("[auth/callback]", e);
    }
  }

  return NextResponse.redirect(new URL(dest, url.origin));
}
