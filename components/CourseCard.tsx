import Link from "next/link";
import BuyButton from "./BuyButton";

export default function CourseCard({
  slug,
  name,
  lessonCount,
  moduleCount,
  blurb,
  color,
  isPurchased = false,
  completed = 0,
}: {
  slug: string;
  name: string;
  lessonCount: number;
  moduleCount: number;
  blurb: string;
  color: string;
  isPurchased?: boolean;
  completed?: number;
}) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      {/* whole-card link to the curriculum */}
      <Link
        href={`/courses/${slug}`}
        className="absolute inset-0 z-0"
        aria-label={name}
      />

      <div className="h-1.5 w-full" style={{ backgroundColor: color }} />

      <div className="pointer-events-none relative z-0 flex flex-1 flex-col p-7">
        <h3 className="font-serif text-xl font-semibold text-night">{name}</h3>
        <p className="mt-1 text-sm font-medium text-muted">
          {lessonCount} lessons · {moduleCount} modules
        </p>
        <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted">
          {blurb}
        </p>
      </div>

      <div className="relative z-10 px-7 pb-7">
        {isPurchased ? (
          <div>
            <p className="mb-3 text-xs font-medium text-muted">
              {completed} / {lessonCount} lessons complete
            </p>
            <Link
              href={`/courses/${slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-200 group-hover:gap-2.5"
              style={{ color }}
            >
              Continue Learning
              <span aria-hidden>→</span>
            </Link>
          </div>
        ) : (
          <BuyButton
            courseSlug={slug}
            label="Buy Course — €49"
            className="btn-gold w-full"
          />
        )}
      </div>
    </div>
  );
}
