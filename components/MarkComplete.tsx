"use client";

import { useState } from "react";
import { useLessonProgress } from "./lesson/LessonProgress";

export default function MarkComplete({
  slug,
  color,
}: {
  slug: string;
  color: string;
}) {
  const { completed, toggle } = useLessonProgress();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const done = completed.has(slug);

  async function onClick() {
    setSaving(true);
    setError("");
    try {
      await toggle(slug);
    } catch {
      setError("Couldn’t save just now — please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={saving}
        aria-pressed={done}
        className={`mark-complete-btn flex w-full items-center justify-center gap-2.5 rounded-xl py-4 text-[15px] transition-all duration-300 disabled:opacity-70 ${
          done ? "is-done" : ""
        }`}
        style={
          done
            ? {
                backgroundColor: color,
                border: `2px solid ${color}`,
                color: "#fff",
                fontWeight: 600,
                ["--c" as string]: color,
              }
            : {
                backgroundColor: "#fff",
                border: "2px solid #E8E4F0",
                color: "#6B6880",
                fontWeight: 500,
                ["--c" as string]: color,
              }
        }
      >
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-[400ms]"
          style={
            done
              ? { borderColor: "rgba(255,255,255,0.8)" }
              : { borderColor: "currentColor" }
          }
        >
          {done && (
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </span>
        {done ? "Lesson Complete" : "Mark this lesson as complete"}
      </button>
      {error && <p className="mt-2 text-center text-sm text-red-500">{error}</p>}
    </div>
  );
}
