"use client";

import Link from "next/link";
import type { CourseColorSet } from "@/lib/courseColors";
import { useLessonProgress } from "./lesson/LessonProgress";

interface Item {
  slug: string;
  title: string;
  lessonNumber: number;
}

const COMPLETE_GREEN = "#2E9E6B";

export default function ProgressSidebar({
  course,
  courseName,
  moduleNumber,
  moduleTitle,
  structureLabel = "Module",
  lessons,
  activeSlug,
  colors,
}: {
  course: string;
  courseName: string;
  moduleNumber: number;
  moduleTitle: string;
  /** "Module" | "Phase" | "Level" — the course's real unit name */
  structureLabel?: string;
  lessons: Item[];
  activeSlug: string;
  colors: CourseColorSet;
}) {
  const { completed } = useLessonProgress();

  return (
    <nav aria-label="Module lessons" className="text-sm">
      <Link
        href={`/courses/${course}`}
        className="text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:opacity-80"
        style={{ color: colors.primary }}
      >
        ← {courseName}
      </Link>

      <div className="my-4 h-px w-full bg-[#E8E4F0]" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B96A8]">
        {structureLabel} {moduleNumber}
      </p>
      <p className="mt-1 font-serif text-[15px] font-semibold text-[#1A1530]">
        {moduleTitle}
      </p>

      <div className="my-4 h-px w-full bg-[#E8E4F0]" />

      <ul className="space-y-0.5">
        {lessons.map((l) => {
          const active = l.slug === activeSlug;
          const isDone = completed.has(l.slug);

          return (
            <li key={l.slug}>
              <Link
                href={`/courses/${course}/${l.slug}`}
                aria-current={active ? "page" : undefined}
                className="flex items-center gap-3 py-2.5 pl-4 pr-3 leading-[1.4] transition-colors"
                style={
                  active
                    ? {
                        background: colors.light,
                        borderLeft: `3px solid ${colors.primary}`,
                        borderRadius: "0 8px 8px 0",
                      }
                    : { borderLeft: "3px solid transparent" }
                }
              >
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-[400ms]"
                  style={
                    isDone
                      ? { backgroundColor: COMPLETE_GREEN, borderColor: COMPLETE_GREEN }
                      : active
                        ? { backgroundColor: colors.primary, borderColor: colors.primary }
                        : { borderColor: "#D4D0E0", backgroundColor: "transparent" }
                  }
                >
                  {isDone && (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-2.5 w-2.5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <span
                  className="min-w-0 text-[13px]"
                  style={
                    active
                      ? { color: "#1A1530", fontWeight: 600 }
                      : isDone
                        ? { color: "#9B96A8", fontWeight: 500 }
                        : { color: "#6B6880", fontWeight: 400 }
                  }
                >
                  <span className="tabular-nums opacity-60">
                    {String(l.lessonNumber).padStart(2, "0")}
                  </span>{" "}
                  {l.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
