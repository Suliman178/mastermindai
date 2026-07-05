"use client";

import { getBrowserClient } from "@/lib/supabase-browser";
import { supabaseConfigured } from "@/lib/config";

export default function SignOutButton() {
  async function signOut() {
    if (supabaseConfigured) {
      try {
        await getBrowserClient().auth.signOut();
      } catch {
        /* ignore */
      }
    }
    window.location.href = "/";
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="text-sm font-medium text-white/60 transition-colors hover:text-white"
    >
      Sign out
    </button>
  );
}
