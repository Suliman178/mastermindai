"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface ProgressCtx {
  completed: Set<string>;
  /** Optimistically toggle completion; resolves on save, rejects on failure. */
  toggle: (slug: string) => Promise<void>;
}

const Ctx = createContext<ProgressCtx | null>(null);

export function useLessonProgress(): ProgressCtx {
  const v = useContext(Ctx);
  if (!v)
    throw new Error("useLessonProgress must be used within LessonProgressProvider");
  return v;
}

export function LessonProgressProvider({
  course,
  initialCompleted,
  children,
}: {
  course: string;
  initialCompleted: string[];
  children: ReactNode;
}) {
  const [completed, setCompleted] = useState<Set<string>>(
    () => new Set(initialCompleted),
  );

  const toggle = useCallback(
    async (slug: string) => {
      let next = false;
      setCompleted((prev) => {
        next = !prev.has(slug);
        const n = new Set(prev);
        if (next) n.add(slug);
        else n.delete(slug);
        return n;
      });
      try {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseSlug: course,
            lessonSlug: slug,
            completed: next,
          }),
        });
        if (!res.ok) throw new Error("save failed");
      } catch (err) {
        // revert
        setCompleted((prev) => {
          const n = new Set(prev);
          if (next) n.delete(slug);
          else n.add(slug);
          return n;
        });
        throw err;
      }
    },
    [course],
  );

  return <Ctx.Provider value={{ completed, toggle }}>{children}</Ctx.Provider>;
}

/** Sticky bottom bar on mobile — module progress + a compact complete toggle. */
export function MobileProgressBar({
  slug,
  moduleSlugs,
  color,
}: {
  slug: string;
  moduleSlugs: string[];
  color: string;
}) {
  const { completed, toggle } = useLessonProgress();
  const [saving, setSaving] = useState(false);
  const done = completed.has(slug);
  const doneCount = moduleSlugs.filter((s) => completed.has(s)).length;
  const pct =
    moduleSlugs.length > 0
      ? Math.round((doneCount / moduleSlugs.length) * 100)
      : 0;

  async function onClick() {
    setSaving(true);
    try {
      await toggle(slug);
    } catch {
      /* error surfaced on the main button */
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-[#E8E4F0] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9B96A8]">
          <span>This module</span>
          <span style={{ color }}>
            {doneCount} / {moduleSlugs.length}
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECF8]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={onClick}
        disabled={saving}
        className="shrink-0 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all disabled:opacity-60"
        style={
          done
            ? { backgroundColor: color, color: "#fff" }
            : { border: "2px solid #E8E4F0", color: "#6B6880" }
        }
      >
        {done ? "✓ Complete" : "Mark complete"}
      </button>
    </div>
  );
}
