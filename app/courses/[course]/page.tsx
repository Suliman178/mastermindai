import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import LessonCard from "@/components/LessonCard";
import CourseProgress from "@/components/CourseProgress";
import BuyButton from "@/components/BuyButton";
import { getCourse } from "@/lib/courses";
import { getCourseModules, getCourseStats, getLessons } from "@/lib/lessons";
import { getServerClient } from "@/lib/supabase-server";
import { isAdmin } from "@/lib/admin";
import {
  getUser,
  getPurchasedSlugs,
  hasAccess,
  getCompletedLessons,
} from "@/lib/access";

export function generateMetadata({
  params,
}: {
  params: { course: string };
}): Metadata {
  const course = getCourse(params.course);
  if (!course) return {};
  const stats = getCourseStats(course.slug);
  return {
    title: course.name,
    description: `${course.name} — ${stats.lessonCount} lessons across ${stats.moduleCount} modules. ${course.blurb}`,
  };
}

export default async function CoursePage({
  params,
}: {
  params: { course: string };
}) {
  const course = getCourse(params.course);
  if (!course) notFound();

  const stats = getCourseStats(course.slug);
  const modules = getCourseModules(course.slug);
  const lessons = getLessons(course.slug);

  const supabase = getServerClient();
  const user = await getUser(supabase);
  const purchased = await getPurchasedSlugs(supabase, user?.id);
  // Admin (founder) override — full access, no purchase required.
  const access = isAdmin(user?.email) || hasAccess(purchased, course.slug);
  const completed =
    access && user
      ? await getCompletedLessons(supabase, user.id, course.slug)
      : [];
  const completedSet = new Set(completed);

  const continueSlug =
    lessons.find((l) => !completedSet.has(l.slug))?.slug ?? lessons[0]?.slug;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-obsidian">
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            backgroundImage: `radial-gradient(60% 60% at 85% 12%, ${course.color}33 0%, transparent 70%)`,
          }}
        />
        <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: course.color }} aria-hidden />
        <Container className="relative pb-20 pt-32 lg:pt-40">
          <FadeIn>
            <SectionLabel color={course.color}>Course</SectionLabel>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {course.name}
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-white/60">
              {stats.lessonCount} lessons · {stats.moduleCount} modules
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">
              {course.description}
            </p>

            {access ? (
              <>
                <div className="mt-9 max-w-md">
                  <CourseProgress
                    completed={completed.length}
                    total={stats.lessonCount}
                    color={course.color}
                    theme="dark"
                  />
                </div>
                {continueSlug && (
                  <div className="mt-8">
                    <Button
                      href={`/courses/${course.slug}/${continueSlug}`}
                      variant="gold"
                    >
                      {completed.length > 0
                        ? "Continue learning"
                        : "Start Lesson 1"}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-9">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <BuyButton
                    courseSlug={course.slug}
                    label="Unlock This Course — €49"
                    className="btn-gold"
                  />
                  {lessons[0] && (
                    <Link
                      href={`/courses/${course.slug}/${lessons[0].slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
                    >
                      Try Lesson 1 free <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
                <p className="mt-4 text-sm text-white/55">
                  {user ? (
                    "One-time payment · lifetime access · all lessons, exercises & certificate."
                  ) : (
                    <>
                      Already enrolled?{" "}
                      <Link
                        href="/auth/login"
                        className="font-semibold text-gold hover:opacity-80"
                      >
                        Sign in
                      </Link>
                    </>
                  )}
                </p>
              </div>
            )}
          </FadeIn>
        </Container>
      </section>

      {/* LESSONS */}
      <section className="bg-cloud">
        <Container className="py-20">
          {!access && (
            <FadeIn>
              <div className="mb-12 flex flex-col gap-4 rounded-2xl border border-gold/30 bg-gold/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-serif text-lg font-semibold text-night">
                    Lesson 1 is free — the rest are locked.
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {user
                      ? "Unlock the full course for a one-time €49 — lifetime access."
                      : "Try the first lesson free, no account needed — or unlock the full course for a one-time €49."}
                  </p>
                </div>
                <BuyButton
                  courseSlug={course.slug}
                  label="Unlock — €49"
                  className="btn-gold whitespace-nowrap"
                />
              </div>
            </FadeIn>
          )}

          <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="section-label text-muted">Modules</p>
                <ul className="mt-4 space-y-1">
                  {modules.map((m) => (
                    <li key={m.number}>
                      <a
                        href={`#module-${m.number}`}
                        className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white hover:text-night"
                      >
                        <span className="font-semibold" style={{ color: course.color }}>
                          {m.number}.
                        </span>{" "}
                        {m.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="space-y-14">
              {modules.map((m) => (
                <div key={m.number} id={`module-${m.number}`} className="scroll-mt-24">
                  <FadeIn>
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold uppercase tracking-label" style={{ color: course.color }}>
                        {m.structureLabel} {m.number}
                      </span>
                      <span className="text-xs text-muted">
                        {m.lessons.length} lessons
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-2xl font-semibold text-night">
                      {m.name}
                    </h2>
                  </FadeIn>
                  <div className="mt-5 space-y-3">
                    {m.lessons.map((l) => {
                      // Lesson 1 of every course is free — clickable for
                      // everyone, badged for visitors who haven't unlocked.
                      const freeLesson = l.slug === lessons[0]?.slug;
                      return (
                        <LessonCard
                          key={l.slug}
                          course={course.slug}
                          slug={l.slug}
                          lessonNumber={l.lessonNumber}
                          title={l.title}
                          description={l.description}
                          tag={!access && freeLesson ? "Free" : l.lessonTag}
                          color={course.color}
                          locked={!access && !freeLesson}
                          completed={completedSet.has(l.slug)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
