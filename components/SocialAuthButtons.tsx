"use client";

import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase-browser";
import { supabaseConfigured } from "@/lib/config";

// Google + Apple OAuth, shared by the login and signup pages.
export default function SocialAuthButtons() {
  const [error, setError] = useState("");

  async function oauth(provider: "google" | "apple") {
    setError("");
    if (!supabaseConfigured) {
      setError("Setup in progress. Please check back soon.");
      return;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      const dest = params.get("redirect") || params.get("next") || "/profile";
      const supabase = getBrowserClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback?redirect=${encodeURIComponent(
            dest,
          )}`,
        },
      });
      if (error) {
        setError(
          provider === "apple"
            ? "Apple sign-in isn’t available yet — try Google or email."
            : "Couldn’t start sign-in. Please try again.",
        );
      }
      // On success the browser is redirected to the provider automatically.
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => oauth("google")}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3.5 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </button>

        <button
          type="button"
          onClick={() => oauth("apple")}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-black px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-gray-900"
        >
          <svg width="16" height="18" viewBox="0 0 814 1000" fill="white" aria-hidden>
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 376.8 .5 272.4 .5 172.4c0-154.4 100.8-236.2 199.1-236.2 74.2 0 136.5 48.5 181.9 48.5 43.4 0 113.4-51.5 197.1-51.5zm-178 54.4c-2.7-.6-110.7-38.7-110.7-190.5 0-127.6 87.5-172.4 133.2-178.7 19.5 17.6 73.7 65.6 73.7 190.5 0 116.3-81.9 167.9-96.2 178.7z" />
          </svg>
          Continue with Apple
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs uppercase tracking-widest text-white/40">or</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>
    </div>
  );
}
