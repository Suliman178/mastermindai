import { cookies } from "next/headers";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseConfigured } from "./config";

// Cookie-backed Supabase client for server components and route handlers.
// Returns null when Supabase isn't configured so callers treat the visitor as
// logged-out instead of crashing.
function serverClient(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — cookie writes happen in
            // middleware / route handlers instead. Safe to ignore.
          }
        },
      },
    },
  );
}

export function getServerClient(): SupabaseClient | null {
  return serverClient();
}

export function getRouteClient(): SupabaseClient | null {
  return serverClient();
}

// Service-role client — bypasses RLS. Server-only, trusted contexts only
// (Stripe webhook, certificate generation). Never expose to the browser.
export function getAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
