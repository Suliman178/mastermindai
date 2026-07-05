import Link from "next/link";

// Presentational. `locked` lessons are not navigable; `completed` shows a check.
export default function LessonCard({
  course,
  slug,
  lessonNumber,
  title,
  description,
  tag,
  color,
  locked = false,
  completed = false,
}: {
  course: string;
  slug: string;
  lessonNumber: number;
  title: string;
  description: string;
  tag?: string | null;
  color: string;
  locked?: boolean;
  completed?: boolean;
}) {
  const Inner = (
    <>
      <span
        className="mt-0.5 w-9 shrink-0 font-serif text-lg font-semibold tabular-nums"
        style={{ color: locked ? "rgba(26,21,48,0.35)" : color }}
      >
        {String(lessonNumber).padStart(2, "0")}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h4
            className={`font-medium leading-snug ${
              locked ? "text-night/60" : "text-night"
            }`}
          >
            {title}
          </h4>
          {tag && (
            <span
              className="rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide"
              style={{ backgroundColor: `${color}1f`, color }}
            >
              {tag}
            </span>
          )}
        </div>
        {description && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>

      {/* status indicator */}
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
        {locked ? (
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-night/30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        ) : completed ? (
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full"
            style={{ backgroundColor: color }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
        ) : (
          <span className="h-6 w-6 rounded-full border border-night/15" />
        )}
      </span>
    </>
  );

  const base =
    "group relative flex items-start gap-4 rounded-xl border bg-white p-4 shadow-[0_1px_2px_rgba(26,21,48,0.04)] sm:p-5";

  if (locked) {
    return (
      <div className={`${base} border-night/5`} aria-disabled>
        {Inner}
      </div>
    );
  }

  return (
    <Link
      href={`/courses/${course}/${slug}`}
      className={`${base} border-night/5 transition-all duration-200 hover:border-night/10 hover:shadow-card`}
    >
      {Inner}
    </Link>
  );
}
