import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { getTotalLessons } from "@/lib/lessons";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "About",
  description: `MastermindAI is built by a team of AI researchers, educators, and content creators — ${getTotalLessons()} lessons, ${COURSES.length} courses, one standard.`,
};

export default function AboutPage() {
  const total = getTotalLessons();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-glow" aria-hidden />
        <Container className="relative pb-20 pt-32 lg:pt-40">
          <FadeIn>
            <SectionLabel>Who Built This</SectionLabel>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built by a team obsessed with AI.
            </h1>
          </FadeIn>
        </Container>
      </section>

      {/* STORY */}
      <section className="bg-cloud">
        <Container className="py-24">
          <FadeIn>
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-night/75">
              <p>
                MastermindAI is the result of years of work by a team of AI
                researchers, educators, and content creators. We’ve tested every
                tool, studied every update, and built a curriculum that teaches
                not just how to use AI — but how to think with it.
              </p>
              <p>
                It started out of frustration. Every course promised the world
                and delivered theory — vague tips, recycled tricks, nothing you
                could sit down and use. So we set one standard and refused to
                break it: every lesson must teach something real. A real task, a
                real prompt, a real result.
              </p>
              <p>
                The deeper idea is that getting great results from AI isn’t a
                talent some people are born with. It’s a skill — the skill of
                clarity. Once you learn to ask precisely, the same system works
                everywhere: ChatGPT, Claude, Midjourney, Gemini, and whatever
                comes next.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-16 grid grid-cols-1 gap-8 border-t border-night/10 pt-12 sm:grid-cols-3">
              {[
                [String(total), "lessons"],
                [String(COURSES.length), "complete courses"],
                ["1", "standard: teach something real"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-serif text-4xl font-bold text-night sm:text-5xl">
                    {num}
                  </div>
                  <div className="mt-2 text-sm text-muted">{label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 bg-white">
        <Container className="py-24">
          <FadeIn>
            <div className="max-w-2xl">
              <SectionLabel color="#8B7BFF">Contact</SectionLabel>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-night sm:text-4xl">
                Questions, teams, or just saying hello.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-night/70">
                For team licensing, partnerships, or support, reach out any time
                at{" "}
                <a
                  href="mailto:hello@mastermindai.com"
                  className="font-semibold text-violet hover:opacity-80"
                >
                  hello@mastermindai.com
                </a>
                .
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-obsidian">
        <Container className="py-24 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready to learn AI the right way?
            </h2>
            <p className="mt-4 text-lg text-white/55">
              {total} lessons across {COURSES.length} courses. One way of thinking.
            </p>
            <div className="mt-8">
              <Button href="/courses" variant="gold">
                View the courses →
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
