import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import BuyButton from "@/components/BuyButton";
import LessonCardPlayer from "@/components/LessonCardPlayer";
import { getCourse } from "@/lib/courses";
import { getCourseColors } from "@/lib/courseColors";
import { parseLesson, estimateMinutes } from "@/lib/cards";
import {
  getAdjacent,
  getLesson,
  getLessons,
  getModuleForLesson,
  isFirstLesson,
} from "@/lib/lessons";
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
  params: { course: string; lesson: string };
}): Metadata {
  const course = getCourse(params.course);
  if (!course) return {};
  const data = getLesson(course.slug, params.lesson);
  if (!data) return {};
  return {
    title: `${data.meta.title} — ${course.name}`,
    description: data.meta.description,
  };
}

export default async function LessonPage({
  params,
}: {
  params: { course: string; lesson: string };
}) {
  const course = getCourse(params.course);
  if (!course) notFound();

  const data = getLesson(course.slug, params.lesson);
  if (!data) notFound();

  const colors = getCourseColors(course.slug);

  // The first lesson of every course is free — no account, no purchase.
  // (Locked business-model decision: the try-before-you-buy funnel.)
  const free = isFirstLesson(course.slug, params.lesson);

  // Gate 1 — must be signed in (except the free first lesson).
  const supabase = getServerClient();
  const user = await getUser(supabase);
  if (!user && !free) {
    redirect(
      `/auth/login?redirect=${encodeURIComponent(
        `/courses/${course.slug}/${params.lesson}`,
      )}`,
    );
  }

  // Gate 2 — must own the course (admin/founder bypasses; lesson 1 is free).
  const purchased = await getPurchasedSlugs(supabase, user?.id);
  const access =
    free || isAdmin(user?.email) || hasAccess(purchased, course.slug);

  const { meta } = data;

  if (!access) {
    return (
      <div className="bg-white">
        <div
          className="course-bar-in h-1 w-full"
          style={{ backgroundColor: colors.primary }}
          aria-hidden
        />
        <Container className="flex min-h-[70vh] items-center justify-center py-28">
          <div className="max-w-md text-center">
            <span
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
              style={{ backgroundColor: colors.light }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7"
                style={{ color: colors.primary }}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-label text-muted">
              This lesson is part of
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-night">
              {course.name}
            </h1>
            <p className="mt-4 text-muted">
              Unlock the full course for a one-time €49 — every lesson, exercise,
              and your certificate of completion.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <BuyButton
                courseSlug={course.slug}
                label="Unlock the full course — €49"
                className="btn-gold"
              />
              <Link
                href={`/courses/${course.slug}/${getLessons(course.slug)[0]?.slug}`}
                className="text-sm font-semibold hover:opacity-80"
                style={{ color: colors.primary }}
              >
                Try Lesson 1 free →
              </Link>
              <Link
                href={`/courses/${course.slug}`}
                className="text-sm font-semibold text-muted hover:text-night"
              >
                ← Back to course
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  // Access granted — build both decks and hand off to the player.
  // Read mode renders 📖 Lesson Text; listen mode narrates 🎙️ Audio Script —
  // two separately written pieces of content, never derived from each other.
  const { readCards, listenCards } = parseLesson(data.body, course.slug);
  const mod = getModuleForLesson(course.slug, params.lesson);
  const { next } = getAdjacent(course.slug, params.lesson);
  // Anonymous visitors (free first lesson) have no progress to load; the
  // player's progress POST fails quietly for them, which is fine.
  const completed = user
    ? await getCompletedLessons(supabase, user.id, course.slug)
    : [];
  const completedSet = new Set(completed);

  const moduleSlugs = mod ? mod.lessons.map((l) => l.slug) : [];
  const moduleCompletedCount = moduleSlugs.filter((s) =>
    completedSet.has(s),
  ).length;

  return (
    <LessonCardPlayer
      cards={readCards}
      listenCards={listenCards}
      colors={colors}
      courseName={course.name}
      courseSlug={course.slug}
      moduleNumber={mod?.number ?? 1}
      moduleName={mod?.name ?? ""}
      structureLabel={mod?.structureLabel ?? "Module"}
      moduleTotal={moduleSlugs.length}
      moduleCompletedCount={moduleCompletedCount}
      alreadyComplete={completedSet.has(meta.slug)}
      lessonNumber={meta.lessonNumber}
      lessonTitle={meta.title}
      lessonSlug={meta.slug}
      nextHref={next ? `/courses/${course.slug}/${next.slug}` : null}
      backHref={`/courses/${course.slug}`}
      eyebrow={`${course.name}${
        mod
          ? ` · ${mod.structureLabel} ${mod.number} · Lesson ${meta.lessonNumber}`
          : ""
      }`}
      estimatedMinutes={estimateMinutes(listenCards)}
    />
  );
}
