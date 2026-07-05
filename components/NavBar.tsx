"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getBrowserClient } from "@/lib/supabase-browser";
import { supabaseConfigured } from "@/lib/config";

const LINKS = [
  { label: "Courses", href: "/courses" },
  { label: "Method", href: "/#method" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [initial, setInitial] = useState<string | null>(null);
  const [authed, setAuthed] = useState(false);

  const segments = pathname.split("/").filter(Boolean);
  const forceSolid =
    (segments[0] === "courses" && segments.length >= 3) ||
    segments[0] === "profile" ||
    segments[0] === "auth";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = getBrowserClient();
    const apply = (user: User | null) => {
      if (!user) {
        setAuthed(false);
        setInitial(null);
        return;
      }
      setAuthed(true);
      const name =
        (user.user_metadata?.full_name as string) || user.email || "?";
      setInitial(name.trim().charAt(0).toUpperCase());
    };
    supabase.auth.getUser().then((res) => apply(res.data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      apply(session?.user ?? null),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  const solid = scrolled || forceSolid || open;

  const Avatar = (
    <Link
      href="/profile"
      aria-label="Your profile"
      className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-semibold text-obsidian"
    >
      {initial ?? "•"}
    </Link>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-night/5 bg-white/90 shadow-[0_4px_24px_-12px_rgba(26,21,48,0.25)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className={`font-serif text-xl font-bold tracking-tight transition-colors ${
            solid ? "text-night" : "text-white"
          }`}
        >
          Mastermind<span className="text-gold">AI</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                solid
                  ? "text-night/70 hover:text-night"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {authed ? (
            Avatar
          ) : (
            <>
              <Link
                href="/auth/login"
                className={`text-sm font-medium transition-colors ${
                  solid
                    ? "text-night/70 hover:text-night"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Sign In
              </Link>
              <Link href="/courses" className="btn-gold !px-5 !py-2.5 text-sm">
                View Courses
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg md:hidden ${
            solid ? "text-night" : "text-white"
          }`}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-6 bg-current transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-night/5 bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-night/80 hover:bg-cloud"
              >
                {l.label}
              </Link>
            ))}
            {authed ? (
              <Link
                href="/profile"
                className="rounded-lg px-3 py-3 text-base font-medium text-night/80 hover:bg-cloud"
              >
                My Profile
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="rounded-lg px-3 py-3 text-base font-medium text-night/80 hover:bg-cloud"
                >
                  Sign In
                </Link>
                <Link href="/courses" className="btn-gold mt-2 w-full">
                  View Courses
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
