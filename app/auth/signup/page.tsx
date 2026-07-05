"use client";

import Link from "next/link";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase-browser";
import { supabaseConfigured, APP_URL } from "@/lib/config";
import SocialAuthButtons from "@/components/SocialAuthButtons";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!supabaseConfigured) {
      setError("Setup in progress. Please check back soon.");
      return;
    }
    if (password.length < 8) {
      setError("Please use a password with at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: `${APP_URL}/api/auth/callback`,
        },
      });
      if (error) {
        setError(error.message || "Could not create your account.");
        setLoading(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Something went wrong — please try again.");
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
        <div
          className="mt-8 rounded-2xl border border-gold/15 bg-white/[0.04] p-8"
          style={{ boxShadow: "0 0 40px rgba(212,175,106,0.08)" }}
        >
          {done ? (
            <div className="text-center">
              <h1 className="font-serif text-2xl font-semibold text-gold">
                ✉ Check your inbox
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-gold/90">
                We sent a confirmation link to{" "}
                <span className="font-semibold text-white">{email}</span>. Click
                it to activate your account, then come back to sign in.
              </p>
              <Link href="/auth/login" className="btn-gold mt-6 inline-flex">
                Go to sign in
              </Link>
            </div>
          ) : (
            <>
              <h1 className="font-serif text-2xl font-semibold text-white">
                Create your account
              </h1>
              <p className="mt-1 text-sm text-white/55">
                Join thousands of students mastering AI.
              </p>

              <div className="mt-6">
                <SocialAuthButtons />
              </div>

              <form onSubmit={submit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="name" className="text-sm text-white/70">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold/60"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-white/70">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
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
                    autoComplete="new-password"
                    placeholder="Create a password"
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
                  {loading ? "Creating…" : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-white/55">
                Already have an account?{" "}
                <Link href="/auth/login" className="font-semibold text-gold">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
