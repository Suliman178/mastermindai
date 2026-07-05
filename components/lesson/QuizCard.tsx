"use client";

import { useState } from "react";
import type { LessonCard } from "@/lib/cards";
import type { CourseColorSet } from "@/lib/courseColors";

const CORRECT = "#2E9E6B";
const WRONG = "#E85555";

// Max characters shown per option BEFORE answering, so option lengths look even.
const MAX_OPTION_CHARS = 110;

export interface QuizAnswer {
  selectedIndex: number;
  correct: boolean;
}

/**
 * Interactive quiz card. The student must pick an option and confirm before any
 * correct/incorrect feedback appears — no answer is ever revealed up front.
 * `saved` lets a previously answered question restore its state on revisit, and
 * `onAnswer` tells the player it may unlock the "Next card" button.
 */
export default function QuizCard({
  card,
  colors,
  saved,
  onAnswer,
}: {
  card: LessonCard;
  colors: CourseColorSet;
  saved?: QuizAnswer;
  onAnswer: (answer: QuizAnswer) => void;
}) {
  const options = card.options ?? [];
  const [selected, setSelected] = useState<number | null>(
    saved ? saved.selectedIndex : null,
  );
  const [confirmed, setConfirmed] = useState<boolean>(!!saved);

  const select = (i: number) => {
    if (!confirmed) setSelected(i);
  };

  const confirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
    onAnswer({ selectedIndex: selected, correct: !!options[selected].correct });
  };

  const selectedCorrect =
    confirmed && selected !== null && !!options[selected].correct;

  function optionStyle(i: number): React.CSSProperties {
    const opt = options[i];
    if (!confirmed) {
      return selected === i
        ? { background: `${colors.primary}12`, border: `2px solid ${colors.primary}` }
        : { background: "#fff", border: "1px solid #E8E4F0" };
    }
    if (opt.correct) return { background: "#F0FAF5", border: `2px solid ${CORRECT}` };
    if (selected === i) return { background: "#FFF5F5", border: `2px solid ${WRONG}` };
    return { background: "#fff", border: "1px solid #E8E4F0", opacity: 0.5 };
  }

  function letterColor(i: number): string {
    const opt = options[i];
    if (confirmed) {
      if (opt.correct) return CORRECT;
      if (selected === i) return WRONG;
      return "#9B96A8";
    }
    return selected === i ? colors.primary : "#9B96A8";
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[680px] flex-col rounded-[20px] p-7 shadow-[0_8px_40px_rgba(26,21,48,0.08)] sm:p-12"
      style={{ background: "#F8F9FF", border: "1.5px solid #E8E4F0" }}
    >
      <p
        className="text-[10px] font-semibold uppercase tracking-[0.3em]"
        style={{ color: "#6B6880" }}
      >
        {card.label ?? "Quiz"}
      </p>

      <h2 className="mb-7 mt-4 text-[20px] font-bold leading-[1.4] text-[#1A1530]">
        {card.question}
      </h2>

      <div className="space-y-2.5">
        {options.map((opt, i) => {
          const showCorrect = confirmed && opt.correct;
          const showWrong = confirmed && selected === i && !opt.correct;
          // Before answering, clip all options to the same length so a longer
          // (correct) answer isn't a visual giveaway. Full text returns once
          // answered, so the complete correct answer stays readable for learning.
          const display =
            confirmed || opt.text.length <= MAX_OPTION_CHARS
              ? opt.text
              : opt.text.slice(0, MAX_OPTION_CHARS).trimEnd() + "…";
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => select(i)}
              disabled={confirmed}
              aria-pressed={selected === i}
              className="flex w-full items-start gap-3 rounded-xl px-5 py-4 text-left text-[15px] leading-[1.5] text-[#2D2A3E] transition-all"
              style={{
                minHeight: 64,
                cursor: confirmed ? "default" : "pointer",
                ...optionStyle(i),
              }}
            >
              <span
                className="min-w-[22px] font-bold"
                style={{ color: letterColor(i) }}
              >
                {opt.label})
              </span>
              <span className="flex-1">{display}</span>
              {showCorrect && (
                <span
                  className="ml-auto whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                  style={{ background: CORRECT }}
                >
                  ✓ Correct
                </span>
              )}
              {showWrong && (
                <span
                  className="ml-auto whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                  style={{ background: WRONG }}
                >
                  ✗ Wrong
                </span>
              )}
            </button>
          );
        })}
      </div>

      {confirmed ? (
        <div
          className="mt-6 rounded-xl px-4 py-3.5 text-[14px] font-medium"
          style={
            selectedCorrect
              ? { background: "#F0FAF5", color: "#1A4A2E", border: "1px solid #A8DFCA" }
              : { background: "#FFF5F5", color: "#8B1A1A", border: "1px solid #F5B8B8" }
          }
        >
          {selectedCorrect
            ? "Correct! Well done — on to the next question."
            : "Not quite — the correct answer is highlighted above. Keep going."}
        </div>
      ) : (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={confirm}
            disabled={selected === null}
            className="rounded-full px-7 py-2.5 text-[15px] font-bold text-white transition-all disabled:cursor-not-allowed disabled:opacity-40"
            style={{ background: colors.primary }}
          >
            Check my answer →
          </button>
          {selected === null && (
            <span className="text-[13px] text-[#9B96A8]">Choose an answer to continue</span>
          )}
        </div>
      )}
    </div>
  );
}
