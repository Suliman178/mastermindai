"use client";

import { useState } from "react";

export interface QuizOption {
  label: string;
  text: string;
  correct: boolean;
}
export interface QuizQuestion {
  n: string;
  text: string;
  options: QuizOption[];
}

export default function Quiz({
  questions,
  primary,
}: {
  questions: QuizQuestion[];
  primary: string;
}) {
  return (
    <div className="mt-5 space-y-8">
      {questions.map((q, i) => (
        <div key={q.n}>
          {i > 0 && <div className="mb-8 h-px w-full bg-[#F0ECF8]" />}
          <Question question={q} primary={primary} />
        </div>
      ))}
    </div>
  );
}

function Question({
  question,
  primary,
}: {
  question: QuizQuestion;
  primary: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  return (
    <div>
      <p className="mb-4 text-[17px] font-bold leading-snug text-[#1A1530]">
        Question {question.n} — {question.text}
      </p>
      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          const isPicked = picked === idx;
          const reveal = answered && (opt.correct || isPicked);

          let style: React.CSSProperties = {
            border: "1px solid #E8E4F0",
            background: "#fff",
            color: "#6B6880",
          };
          let weight = "font-normal";
          if (answered) {
            if (opt.correct) {
              style = {
                border: `2px solid ${primary}`,
                background: `${primary}12`,
                color: "#1A4A2E",
              };
              weight = "font-semibold";
            } else if (isPicked) {
              style = {
                border: "2px solid #E85555",
                background: "#FFF5F5",
                color: "#8B1A1A",
              };
              weight = "font-semibold";
            }
          }

          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => !answered && setPicked(idx)}
              disabled={answered}
              aria-pressed={isPicked}
              className={`quiz-option relative flex w-full items-start gap-3 rounded-lg px-4 py-3 text-left text-[15px] ${weight} transition-all`}
              style={
                {
                  ...style,
                  ["--c" as string]: primary,
                } as React.CSSProperties
              }
            >
              <span
                className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold"
                style={
                  reveal && opt.correct
                    ? { borderColor: primary, color: primary }
                    : reveal && isPicked
                      ? { borderColor: "#E85555", color: "#E85555" }
                      : { borderColor: "currentColor", opacity: 0.5 }
                }
              >
                {opt.label}
              </span>
              <span className="min-w-0 flex-1">{opt.text}</span>
              {reveal && opt.correct && (
                <span
                  className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: primary }}
                  aria-label="Correct answer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className="mt-3 text-[13px] font-medium" style={{ color: primary }}>
          {question.options[picked!]?.correct
            ? "Correct."
            : "Not quite — the highlighted answer is correct."}
        </p>
      )}
    </div>
  );
}
