import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import AnimatedPromptDemo from "@/components/AnimatedPromptDemo";
import CourseCard from "@/components/CourseCard";
import WaitlistForm from "@/components/WaitlistForm";
import { getAllCourseStats, getTotalLessons } from "@/lib/lessons";
import { COURSES } from "@/lib/courses";
import { getServerClient } from "@/lib/supabase-server";
import { isAdmin } from "@/lib/admin";
import {
  getUser,
  getPurchasedSlugs,
  hasAccess,
  getCompletedLessons,
} from "@/lib/access";

const METHOD = [
  { label: "Role", color: "#3FAE82", desc: "Who the AI should be — the expert lens it thinks through." },
  { label: "Context", color: "#D9A441", desc: "Your real situation — audience, constraints, goal, stakes." },
  { label: "Task", color: "#8B7BD8", desc: "Exactly what you want — specific enough that no one could misread it." },
  { label: "Format & Push", color: "#5B9BD5", desc: "How you want it delivered — and never settling for the first answer." },
];

const PROBLEMS = [
  { n: "01", title: "They type one line and wonder why it’s generic.", body: "A single vague sentence gives the AI nothing to work with — so it returns the most average possible answer." },
  { n: "02", title: "They don’t give context, so the AI guesses.", body: "Without your situation, audience, and goal, the model fills the gaps with assumptions calibrated to no one." },
  { n: "03", title: "They accept the first answer instead of pushing.", body: "The first response is the safest, not the best. Professionals push until it’s genuinely excellent." },
];

const COMING_SOON = [
  "Next-Gen AI",
  "AI Video Tool",
  "AI Voice Tool",
  "AI Search Tool",
];

export default async function Home() {
  const stats = getAllCourseStats();
  const total = getTotalLessons();

  // Personalize course cards (buy vs continue) for signed-in owners.
  const supabase = getServerClient();
  const user = await getUser(supabase);
  const admin = isAdmin(user?.email);
  const purchased = await getPurchasedSlugs(supabase, user?.id);
  const completedByCourse: Record<string, number> = {};
  await Promise.all(
    stats.map(async (s) => {
      if (user && (admin || hasAccess(purchased, s.meta.slug))) {
        const done = await getCompletedLessons(supabase, user.id, s.meta.slug);
        completedByCourse[s.meta.slug] = done.length;
      }
    }),
  );

  return (
    <>
      {/* 1 — HERO */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-glow" aria-hidden />
        <Container className="relative grid items-center gap-14 pb-20 pt-32 lg:grid-cols-2 lg:pb-28 lg:pt-40">
          <div>
            <SectionLabel>An AI University</SectionLabel>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              You’re not bad at AI.
              <br />
              <span className="text-gold">You were never taught</span>
              <br />
              how to ask.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/55">
              A hands-on AI university — {COURSES.length} complete courses
              across ChatGPT, Claude, Gemini, Midjourney, and beyond. Every
              lesson is a real task, a real prompt, and a real result. No
              theory. No filler.
            </p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="/courses" variant="gold">
                View the Courses
              </Button>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                Browse all {total} lessons
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <FadeIn delay={0.15} className="lg:pl-6">
            <AnimatedPromptDemo />
          </FadeIn>
        </Container>
      </section>

      {/* 2 — STATS STRIP */}
      <section className="border-t border-white/10 bg-obsidian">
        <Container className="grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
          {[
            [String(total), "lessons total"],
            [String(COURSES.length), "complete courses"],
            ["1", "system that works for all of them"],
            ["0", "filler lessons"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="font-serif text-4xl font-bold text-white sm:text-5xl">
                {num}
              </div>
              <div className="mt-2 text-sm text-white/45">{label}</div>
            </div>
          ))}
        </Container>
      </section>

      {/* 3 — THE PROBLEM */}
      <section className="bg-cloud">
        <Container className="py-24">
          <FadeIn>
            <SectionLabel color="#8B7BFF">Why Most People Fail</SectionLabel>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight text-night sm:text-4xl">
              Everyone is using AI. Almost nobody is using it right.
            </h2>
          </FadeIn>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <FadeIn key={p.n} delay={i * 0.1}>
                <div className="font-serif text-3xl font-bold text-violet">
                  {p.n}
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold text-night">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {p.body}
                </p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.1}>
            <p className="mt-12 max-w-2xl text-lg leading-relaxed text-night/70">
              MastermindAI teaches one system that fixes all three — across every
              AI tool you use.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* 4 — THE METHOD */}
      <section id="method" className="scroll-mt-20 bg-white">
        <Container className="py-24">
          <FadeIn>
            <SectionLabel color="#8B7BFF">The Method</SectionLabel>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight text-night sm:text-4xl">
              Every lesson teaches one piece of the same system.
            </h2>
          </FadeIn>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => (
              <FadeIn key={m.label} delay={i * 0.08}>
                <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card">
                  <div className="h-1.5 w-full" style={{ backgroundColor: m.color }} />
                  <div className="p-6">
                    <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: m.color }} />
                    <h3 className="mt-3 font-serif text-xl font-semibold text-night">
                      {m.label}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 — THE COURSES */}
      <section className="bg-cloud">
        <Container className="py-24">
          <FadeIn>
            <SectionLabel color="#8B7BFF">The Curriculum</SectionLabel>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight text-night sm:text-4xl">
              {COURSES.length} courses. One way of thinking.
            </h2>
          </FadeIn>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <FadeIn key={s.meta.slug} delay={i * 0.08} className="h-full">
                <CourseCard
                  slug={s.meta.slug}
                  name={s.meta.name}
                  lessonCount={s.lessonCount}
                  moduleCount={s.moduleCount}
                  blurb={s.meta.blurb}
                  color={s.meta.color}
                  isPurchased={admin || hasAccess(purchased, s.meta.slug)}
                  completed={completedByCourse[s.meta.slug] ?? 0}
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 — COMING SOON */}
      <section className="bg-obsidian">
        <Container className="py-24">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <SectionLabel>What’s Coming Next</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                We’re always adding more.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/55">
                Our team is constantly building new courses for the latest AI
                tools. When a new tool matters, we master it — and teach it the
                same way.
              </p>
            </div>
          </FadeIn>

          <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
            {COMING_SOON.map((name, i) => (
              <FadeIn key={name} delay={(i % 2) * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-label text-gold">
                      Coming Soon
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-white/30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    Course in development — join the waitlist to be notified
                    first.
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1}>
            <div className="mx-auto mt-12 max-w-lg">
              <WaitlistForm />
              <p className="mt-3 text-center text-xs text-white/40">
                We’ll only email you about new course launches.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* 7 — BUILT BY OUR TEAM */}
      <section className="bg-cloud">
        <Container className="py-24">
          <FadeIn>
            <div className="max-w-3xl">
              <SectionLabel color="#8B7BFF">Who Built This</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-night sm:text-4xl">
                Built by a team obsessed with AI.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-night/70">
                MastermindAI is built by a team of AI specialists, educators, and
                content creators who have spent years studying how to get the
                best results from every major AI tool. Not theory — real tasks,
                real prompts, real results. Every lesson was built to teach one
                thing, and teach it completely.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet transition-colors hover:opacity-80"
                >
                  Read more about us
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* 8 — FINAL CTA */}
      <section className="bg-obsidian">
        <Container className="py-24 text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Learn to use AI like a professional.
            </h2>
            <p className="mt-4 text-lg text-white/55">
              {total} lessons across {COURSES.length} courses. One way of thinking.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/courses" variant="gold">
                View the Courses
              </Button>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                See pricing
                <span aria-hidden>→</span>
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
