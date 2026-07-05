// Lesson Reader color system — the foundation of the lesson experience.
// Scoped to the reader so the homepage / course pages keep their own palette.

export interface CourseColorSet {
  primary: string;
  light: string;
  border: string;
  /** Darker shade for course-colored text on light backgrounds. */
  dark: string;
}

export const COURSE_COLORS: Record<string, CourseColorSet> = {
  chatgpt: { primary: "#2E9E6B", light: "#F0FAF5", border: "#A8DFCA", dark: "#1A4A2E" },
  claude: { primary: "#C9861A", light: "#FEF8EE", border: "#F0C87A", dark: "#6E4A12" },
  midjourney: { primary: "#7B6FD4", light: "#F5F3FF", border: "#C4BDEE", dark: "#3A3270" },
  gemini: { primary: "#3B7DD8", light: "#EEF4FF", border: "#9DC0F0", dark: "#1E456F" },
  "ai-video": { primary: "#D45B5B", light: "#FDF1F1", border: "#F0B5B5", dark: "#6E2323" },
  grok: { primary: "#5A5A6E", light: "#F3F3F7", border: "#C6C6D4", dark: "#2A2A38" },
  perplexity: { primary: "#1CA3B5", light: "#ECF8FA", border: "#9BD8E0", dark: "#0D505A" },
  openweight: { primary: "#D97742", light: "#FDF3EC", border: "#F0C4A8", dark: "#6E3A1C" },
  replit: { primary: "#E8632B", light: "#FDEFE8", border: "#F5BC9E", dark: "#7A3012" },
  lovable: { primary: "#D4529E", light: "#FBEFF6", border: "#EFB3D6", dark: "#6E2450" },
  cursor: { primary: "#4B6FE8", light: "#EFF3FE", border: "#B3C4F5", dark: "#22357A" },
  foundations: { primary: "#B34A5E", light: "#FAEFF1", border: "#E5ADB8", dark: "#5E2430" },
  operator: { primary: "#566073", light: "#F2F4F7", border: "#C2C9D6", dark: "#2A303C" },
};

export function getCourseColors(slug: string): CourseColorSet {
  return COURSE_COLORS[slug] ?? COURSE_COLORS.chatgpt;
}
