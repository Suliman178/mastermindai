import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { COURSES } from "@/lib/courses";
import { getCourseModules, getCourseStats, getTotalLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "All Courses — The Full Curriculum",
  description: `${getTotalLessons()} lessons across ${COURSES.length} complete courses. Browse the full curriculum, module by module.`,
};

export default function CoursesPage() {
  const total = getTotalLessons();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-glow" aria-hidden />
        <Container className="relative pb-20 pt-32 lg:pt-40">
          <FadeIn>
            <SectionLabel>The Curriculum</SectionLabel>
            <h1 className="mt-5 max-w-4xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              The Full Curriculum — {total} Lessons Across {COURSES.length} Courses
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/55">
              {COURSES.length} complete courses. One way of thinking. Every
              lesson is a real task, a real prompt, and a real result.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* COURSE SECTIONS */}
      {COURSES.map((course, idx) => {
        const stats = getCourseStats(course.slug);
        const modules = getCourseModules(course.slug);
        const light = idx % 2 === 0;
        return (
          <section
            key={course.slug}
            className={light ? "bg-cloud" : "bg-white"}
          >
            <Container className="py-20">
              <FadeIn>
                <div className="flex flex-col gap-6 border-l-4 pl-6" style={{ borderColor: course.color }}>
                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-night sm:text-4xl">
                      {course.name}
                    </h2>
                    <p
                      className="mt-2 text-sm font-semibold uppercase tracking-wide"
                      style={{ color: course.color }}
                    >
                      {stats.lessonCount} lessons · {stats.moduleCount} modules
                    </p>
                  </div>
                  <p className="max-w-2xl text-lg leading-relaxed text-night/70">
                    {course.description}
                  </p>
                </div>
              </FadeIn>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {modules.map((m, i) => (
                  <FadeIn key={m.number} delay={(i % 3) * 0.06}>
                    <div className="h-full rounded-xl border border-night/5 bg-white p-5 shadow-[0_1px_2px_rgba(26,21,48,0.04)]">
                      <div
                        className="text-xs font-semibold uppercase tracking-label"
                        style={{ color: course.color }}
                      >
                        {m.structureLabel} {m.number}
                      </div>
                      <h3 className="mt-1.5 font-serif text-lg font-semibold text-night">
                        {m.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {m.lessons.length} lessons
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <div className="mt-8">
                <Button href={`/courses/${course.slug}`} variant="outline-dark">
                  View all lessons →
                </Button>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
