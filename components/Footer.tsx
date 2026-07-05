import Link from "next/link";
import Container from "./ui/Container";
import { COURSES } from "@/lib/courses";
import { getTotalLessons } from "@/lib/lessons";

const FOOTER_LINKS = [
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/about#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian text-white">
      <Container className="py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-serif text-2xl font-bold tracking-tight"
            >
              Mastermind<span className="text-gold">AI</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              MastermindAI — {getTotalLessons()} lessons. One way of thinking.
            </p>
            {/* Course color dots — decorative */}
            <div className="mt-5 flex items-center gap-2.5">
              {COURSES.map((c) => (
                <span
                  key={c.slug}
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: c.color }}
                  aria-hidden
                />
              ))}
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            {FOOTER_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} MastermindAI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
