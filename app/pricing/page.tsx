import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import BuyButton from "@/components/BuyButton";
import { getTotalLessons } from "@/lib/lessons";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Single course €49 or All Access €149 — one-time payments, lifetime access. Learn AI the right way.",
};

export default function PricingPage() {
  const total = getTotalLessons();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-glow" aria-hidden />
        <Container className="relative pb-20 pt-32 text-center lg:pt-40">
          <FadeIn>
            <SectionLabel className="mx-auto">Pricing</SectionLabel>
            <h1 className="mx-auto mt-5 max-w-2xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Pick a starting point.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/55">
              One-time payment. Lifetime access. No subscriptions, no surprises.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gold/90">
              The first lesson of every course is free — no account needed.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* PLANS */}
      <section className="bg-cloud">
        <Container className="py-24">
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {/* Single Course */}
            <FadeIn className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-night/5 bg-white p-8 shadow-card">
                <h2 className="font-serif text-xl font-semibold text-night">
                  Single Course
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-night">
                    €49
                  </span>
                  <span className="text-sm text-muted">(one-time)</span>
                </div>
                <ul className="mt-7 flex-1 space-y-3">
                  {[
                    "Full access to 1 course",
                    "All lessons, audio + visual guides",
                    "Exercises & quizzes",
                    "Certificate of completion",
                    "Lifetime updates to that course",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem] text-night/75">
                      <span className="mt-1 text-gold" aria-hidden>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/courses" variant="outline-dark" className="w-full">
                    Choose a course
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* All Access (featured) */}
            <FadeIn delay={0.08} className="h-full">
              <div className="relative flex h-full flex-col rounded-2xl border-2 border-gold bg-white p-8 shadow-card-hover">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold uppercase tracking-wide text-obsidian">
                  Most Popular
                </span>
                <h2 className="font-serif text-xl font-semibold text-night">
                  All Access
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-night">
                    €149
                  </span>
                  <span className="text-sm text-muted">(one-time)</span>
                </div>
                <ul className="mt-7 flex-1 space-y-3">
                  {[
                    `Every course — ${total} lessons`,
                    `All ${COURSES.length} courses, ChatGPT to Cursor`,
                    "New courses as added",
                    "Certificates for every course",
                    "Best value for serious learners",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem] text-night/75">
                      <span className="mt-1 text-gold" aria-hidden>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <BuyButton
                    courseSlug="all-access"
                    label="Get All Access — €149"
                    className="btn-gold w-full"
                  />
                </div>
              </div>
            </FadeIn>

            {/* Team */}
            <FadeIn delay={0.16} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-night/5 bg-white p-8 shadow-card">
                <h2 className="font-serif text-xl font-semibold text-night">
                  Team / Business
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-night">
                    Custom
                  </span>
                </div>
                <ul className="mt-7 flex-1 space-y-3">
                  {[
                    "Everything in All Access",
                    "Per-seat licensing",
                    "Priority support",
                    "Onboarding for your team",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem] text-night/75">
                      <span className="mt-1 text-gold" aria-hidden>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/about#contact" variant="outline-dark" className="w-full">
                    Contact us
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.1}>
            <p className="mt-12 text-center text-muted">
              More courses are in development. All Access gives you every course
              we ever release.
            </p>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
