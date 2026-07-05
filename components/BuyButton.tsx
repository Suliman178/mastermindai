"use client";

import { useState } from "react";

export default function BuyButton({
  courseSlug,
  label = "Buy Course — €49",
  className = "btn-gold",
}: {
  courseSlug: string;
  label?: string;
  className?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function buy() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug }),
      });
      if (res.status === 401) {
        const here =
          typeof window !== "undefined" ? window.location.pathname : "/";
        window.location.href = `/auth/login?redirect=${encodeURIComponent(here)}`;
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setError(data.error || "Something went wrong — please try again.");
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Something went wrong — please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={buy}
        disabled={loading}
        className={className}
      >
        {loading ? "Starting…" : label}
      </button>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </>
  );
}
