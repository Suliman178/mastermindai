import fs from "fs";
import path from "path";
import {
  COURSES,
  CourseSlug,
  getCourse,
  type CourseMeta,
} from "./courses";

/** How a course's units are named — a real difference between courses, not an
 *  inconsistency: most use Modules, Applied AI Operator uses Phases, and AI
 *  University Foundations uses Levels (the Capability Ladder). */
export type StructureKind = "module" | "phase" | "level";

export interface LessonMeta {
  course: CourseSlug;
  slug: string;
  file: string;
  /** Global lesson number within the course */
  lessonNumber: number;
  /** Numeric unit number (e.g. "3B" -> 3); null when the file has no number */
  moduleNumber: number | null;
  /** Module / Phase / Level — from the lesson's own header line */
  structure: StructureKind | null;
  /** Unit name embedded in the header ("Phase 2: Solo AI Systems" → "Solo AI Systems") */
  moduleName: string | null;
  /** Optional lesson qualifier such as "Bonus" or "Essential" */
  lessonTag: string | null;
  title: string;
  description: string;
}

export interface CourseModule {
  number: number;
  name: string;
  /** Display word for this unit: "Module", "Phase", or "Level" */
  structureLabel: string;
  lessons: LessonMeta[];
}

const CONTENT_DIR = path.join(process.cwd(), "content");

const stripQuotes = (s: string) =>
  s.replace(/^["“”'\s]+|["“”'\s]+$/g, "").trim();

function slugFromFile(file: string): string {
  // Drop only the tool prefix (e.g. "Claude-") while keeping "Lesson-", so every
  // course produces a consistent, descriptive slug: "lesson-01-...".
  return file
    .replace(/\.md$/i, "")
    .replace(/^[A-Za-z]+-(?=Lesson-)/i, "")
    .toLowerCase();
}

function extractDescription(lines: string[]): string {
  // Match both "## 🎯 Goal" and the emoji-less "## Goal" legacy form.
  const goalIdx = lines.findIndex((l) => /^##\s+.*goal/i.test(l));
  const search = goalIdx >= 0 ? lines.slice(goalIdx + 1) : lines;
  const para = search.find(
    (l) => l.trim() && !/^[-#>*]/.test(l.trim()) && l.trim() !== "---",
  );
  let text = (para ?? "").trim().replace(/\*\*/g, "");
  if (text.length > 185) {
    text = text.slice(0, 185).replace(/\s+\S*$/, "") + "…";
  }
  return text;
}

function parseLessonFile(course: CourseSlug, file: string): LessonMeta {
  const raw = fs.readFileSync(
    path.join(CONTENT_DIR, course, file),
    "utf8",
  );
  const lines = raw.split(/\r?\n/);

  const moduleLine =
    lines.find((l) => l.startsWith("## ") && !l.startsWith("###")) ?? "";
  const titleLine = lines.find((l) => l.startsWith("### ")) ?? "";

  // Header forms across the catalog (split on em dash):
  //   "## Module 3B — Lesson 33"                → module 3
  //   "## Phase 2: Solo AI Systems — Lesson 14" → phase 2, name "Solo AI Systems"
  //   "## Level 4: System Builder — Lesson 10"  → level 4, name "System Builder"
  //   "## Course Finale — Lesson 24"            → no number (folds into last unit)
  const afterHashes = moduleLine.replace(/^##\s*/, "");
  const [modulePart = "", lessonPart = ""] = afterHashes.split("—");
  // Name may follow a colon ("Phase 2: Solo AI Systems") or plain text
  // ("Phase 2 Expansion") — both are real forms in the catalog.
  const structMatch = modulePart.match(
    /^\s*(module|phase|level)\s*(\d+)[A-Za-z]?\s*(?::?\s+(.+?))?\s*$/i,
  );
  const structure = structMatch
    ? (structMatch[1].toLowerCase() as StructureKind)
    : null;
  const modNumMatch = modulePart.match(/\d+/);
  const moduleNumber = modNumMatch ? parseInt(modNumMatch[0], 10) : null;
  const moduleName = structMatch?.[3]?.trim() || null;

  let lessonTag: string | null = null;
  if (/bonus/i.test(lessonPart)) lessonTag = "Bonus";
  else if (/essential/i.test(lessonPart)) lessonTag = "Essential";

  const title = stripQuotes(titleLine.replace(/^###\s*/, ""));

  const numMatch = file.match(/Lesson-0*(\d+)/i);
  const lessonNumber = numMatch ? parseInt(numMatch[1], 10) : 0;

  return {
    course,
    slug: slugFromFile(file),
    file,
    lessonNumber,
    moduleNumber,
    structure,
    moduleName,
    lessonTag,
    title,
    description: extractDescription(lines),
  };
}

// Cache parsed metadata per course for the duration of a build/request.
const cache = new Map<CourseSlug, LessonMeta[]>();

export function getLessons(course: CourseSlug): LessonMeta[] {
  if (cache.has(course)) return cache.get(course)!;
  const dir = path.join(CONTENT_DIR, course);
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(".md"));
  const lessons = files
    .map((f) => parseLessonFile(course, f))
    .sort((a, b) => a.lessonNumber - b.lessonNumber);
  cache.set(course, lessons);
  return lessons;
}

export function getLesson(
  course: CourseSlug,
  slug: string,
): { meta: LessonMeta; body: string } | null {
  const meta = getLessons(course).find((l) => l.slug === slug);
  if (!meta) return null;

  const raw = fs.readFileSync(
    path.join(CONTENT_DIR, course, meta.file),
    "utf8",
  );
  const lines = raw.split(/\r?\n/);
  const titleIdx = lines.findIndex((l) => l.startsWith("### "));
  const body = lines.slice(titleIdx >= 0 ? titleIdx + 1 : 0);
  // drop leading blank lines and the first horizontal rule
  while (body.length && (body[0].trim() === "" || body[0].trim() === "---")) {
    body.shift();
  }
  return { meta, body: body.join("\n") };
}

const STRUCTURE_LABEL: Record<StructureKind, string> = {
  module: "Module",
  phase: "Phase",
  level: "Level",
};

/** Group a course's lessons into named units (Module/Phase/Level), resolving
 *  "3B"/closing lessons and non-contiguous phases (e.g. Phase 2 → 3 → 2 again). */
export function getCourseModules(course: CourseSlug): CourseModule[] {
  const meta = getCourse(course);
  const lessons = getLessons(course);
  const modules: CourseModule[] = [];
  let lastNumber = 1;

  for (const lesson of lessons) {
    const num = lesson.moduleNumber ?? lastNumber; // closing lessons fold into the last unit
    lastNumber = num;
    const label = STRUCTURE_LABEL[lesson.structure ?? "module"];
    let mod = modules.find((m) => m.number === num);
    if (!mod) {
      mod = {
        number: num,
        // Registry name wins; else the name embedded in the lesson heading
        // ("Phase 2: Solo AI Systems"); else the bare unit label.
        name:
          meta?.moduleNames[num] ??
          lesson.moduleName ??
          `${label} ${num}`,
        structureLabel: label,
        lessons: [],
      };
      modules.push(mod);
    } else if (
      mod.name === `${mod.structureLabel} ${mod.number}` &&
      lesson.moduleName
    ) {
      // Upgrade a bare default name if a later lesson carries the real one.
      mod.name = lesson.moduleName;
    }
    mod.lessons.push(lesson);
  }
  return modules.sort((a, b) => a.number - b.number);
}

export interface CourseStats {
  meta: CourseMeta;
  lessonCount: number;
  moduleCount: number;
}

export function getCourseStats(course: CourseSlug): CourseStats {
  const meta = getCourse(course)!;
  return {
    meta,
    lessonCount: getLessons(course).length,
    moduleCount: getCourseModules(course).length,
  };
}

export function getAllCourseStats(): CourseStats[] {
  return COURSES.map((c) => getCourseStats(c.slug));
}

export function getTotalLessons(): number {
  return COURSES.reduce((sum, c) => sum + getLessons(c.slug).length, 0);
}

/** The first lesson of every course is free — the try-before-you-buy funnel. */
export function isFirstLesson(course: CourseSlug, slug: string): boolean {
  return getLessons(course)[0]?.slug === slug;
}

export function getAdjacent(course: CourseSlug, slug: string) {
  const lessons = getLessons(course);
  const idx = lessons.findIndex((l) => l.slug === slug);
  return {
    prev: idx > 0 ? lessons[idx - 1] : null,
    next: idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null,
  };
}

/** The module (with sibling lessons) that contains the given lesson. */
export function getModuleForLesson(
  course: CourseSlug,
  slug: string,
): CourseModule | null {
  return (
    getCourseModules(course).find((m) =>
      m.lessons.some((l) => l.slug === slug),
    ) ?? null
  );
}

export function getAllLessonParams(): { course: string; lesson: string }[] {
  return COURSES.flatMap((c) =>
    getLessons(c.slug).map((l) => ({ course: c.slug, lesson: l.slug })),
  );
}
