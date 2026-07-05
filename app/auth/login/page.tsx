"use client";

import Link from "next/link";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase-browser";
import { supabaseConfigured } from "@/lib/config";
import SocialAuthButtons from "@/components/SocialAuthButtons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!supabaseConfigured) {
      setError("Setup in progress. Please check back soon.");
      return;
    }
    setLoading(true);
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        const msg = error.message?.toLowerCase() ?? "";
        const code = (error as { code?: string }).code ?? "";
        if (code === "email_not_confirmed" || msg.includes("not confirmed")) {
          setError("Please check your email to confirm your account first.");
        } else if (msg.includes("invalid login")) {
          setError("Incorrect email or password. Please try again.");
        } else {
          setError("Something went wrong. Please try again.");
        }
        setLoading(false);
        return;
      }
      // Return the user to where they were headed.
      const params = new URLSearchParams(window.location.search);
      window.location.href =
        params.get("redirect") || params.get("next") || "/profile";
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-6 py-32">
      <div className="absolute inset-0 hero-glow" aria-hidden />
      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="block text-center font-serif text-2xl font-bold text-white"
        >
          Mastermind<span className="text-gold">AI</span>
        </Link>
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-8">
          <h1 className="font-serif text-2xl font-semibold text-white">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-white/55">
            Sign in to continue your courses.
          </p>

          <div className="mt-6">
            <SocialAuthButtons />
          </div>

          <form onSubmit={submit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="text-sm text-white/70">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold/60"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm text-white/70">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold/60"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full"
            >
              {loading ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-90"
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z"
                    />
                  </svg>
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-white/55">
            Don’t have an account?{" "}
            <Link href="/auth/signup" className="font-semibold text-gold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
