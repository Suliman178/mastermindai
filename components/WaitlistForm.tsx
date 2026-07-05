"use client";

import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setError("Something went wrong — please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-full border border-gold/40 bg-gold/10 px-6 py-3.5 text-center font-medium text-gold">
        You’re on the list — we’ll notify you first.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          className="w-full flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-base text-white outline-none transition-colors placeholder:text-white/40 focus:border-gold/60"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-gold whitespace-nowrap"
        >
          {status === "loading" ? "Adding…" : "Notify Me"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-sm text-red-400">{error}</p>
      )}
    </form>
  );
}
