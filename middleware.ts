import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { supabaseConfigured } from "./lib/config";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // Nothing to protect until Supabase is wired up.
  if (!supabaseConfigured) return res;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            req.cookies.set(name, value),
          );
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = req.nextUrl;

  // Lesson routes are NOT auth-gated here: the first lesson of every course is
  // free (no account), and the lesson page enforces sign-in + purchase for the
  // rest itself (it needs DB + content lookups the edge runtime can't do).
  const isProtectedPage = pathname.startsWith("/profile");
  const isProtectedApi =
    pathname.startsWith("/api/progress") ||
    pathname.startsWith("/api/certificate");

  if (!user) {
    if (isProtectedApi) {
      return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    }
    if (isProtectedPage) {
      const url = req.nextUrl.clone();
      url.pathname = "/auth/login";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
  }

  return res;
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/courses/:path*",
    "/api/progress/:path*",
    "/api/certificate/:path*",
  ],
};
