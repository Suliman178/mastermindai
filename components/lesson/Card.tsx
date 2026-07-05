"use client";

import { useContext, useMemo, type ReactNode } from "react";
import { type LessonCard as Card, toSpeakText } from "@/lib/cards";
import type { CourseColorSet } from "@/lib/courseColors";
import {
  HighlightContext,
  HighlightedText,
  type HighlightState,
} from "@/components/HighlightedText";
import { alignSpeakTextToText, injectMarker } from "@/lib/word-alignment";
import QuizCard, { type QuizAnswer } from "./QuizCard";

/* ───────────────────────── highlight helpers ───────────────────────── */

// Number of spoken words a field contributes to speakText — used as the base
// offset so each field maps its slice of the global word index back to itself.
function wordCount(text?: string): number {
  return text ? toSpeakText(text).split(/\s+/).filter(Boolean).length : 0;
}

function wholeBold(line: string): string | null {
  const m = line.trim().match(/^\*\*(.+?)\*\*$/);
  return m ? m[1].trim() : null;
}

// A single-line field (title, conceptName, preview, …). Injects the highlight
// marker at the character position of the current word (currentWordIndex - base)
// found INSIDE this field's text, then renders the formatted result.
function HiField({
  text,
  base = 0,
  tone = "light",
}: {
  text: string;
  base?: number;
  tone?: "light" | "dark";
}) {
  const hl = useContext(HighlightContext);
  const alignment = useMemo(
    () => alignSpeakTextToText(text, toSpeakText(text)),
    [text],
  );
  const marked = hl?.active
    ? injectMarker(text, alignment, hl.currentWordIndex - base)
    : text;
  return <HighlightedText text={marked} tone={tone} />;
}

// A multi-paragraph plain field (e.g. the goal text). Marker is injected into
// the whole field first, then split into paragraphs, so it lands in the right
// paragraph without any cross-paragraph counting.
function HiBlock({
  text,
  base = 0,
  className,
  tone = "light",
}: {
  text: string;
  base?: number;
  className: string;
  tone?: "light" | "dark";
}) {
  const hl = useContext(HighlightContext);
  const alignment = useMemo(
    () => alignSpeakTextToText(text, toSpeakText(text)),
    [text],
  );
  const marked = hl?.active
    ? injectMarker(text, alignment, hl.currentWordIndex - base)
    : text;
  const paras = marked
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "---");
  return (
    <>
      {paras.map((p, i) => (
        <p key={i} className={className}>
          <HighlightedText text={p} tone={tone} />
        </p>
      ))}
    </>
  );
}

/* ───────────────────────── mini markdown ───────────────────────── */

function ExampleBox({
  paras,
  isCheck,
  hasLabel,
  colors,
}: {
  paras: string[];
  isCheck: boolean;
  hasLabel: boolean;
  colors: CourseColorSet;
}) {
  const first = paras[0].replace(/^[❌✅]\s*/, "");
  let label: string | null = null;
  let firstBody = first;
  if (hasLabel) {
    const m = first.match(/^\*\*([^*]+?)\*\*:?\s*([\s\S]*)$/);
    if (m) {
      label = m[1].trim();
      firstBody = m[2].trim();
    }
  }
  const bodyParas = [firstBody, ...paras.slice(1)].filter(Boolean);
  const s = isCheck
    ? {
        background: colors.light,
        border: colors.primary,
        text: colors.dark,
        labelColor: colors.primary,
      }
    : { background: "#FFF5F5", border: "#E85555", text: "#8B1A1A", labelColor: "#E85555" };

  return (
    <div
      className="my-4 rounded-r-xl px-5 py-4"
      style={{ background: s.background, borderLeft: `4px solid ${s.border}` }}
    >
      {label && (
        <p
          className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em]"
          style={{ color: s.labelColor }}
        >
          <HighlightedText text={label} />
        </p>
      )}
      {bodyParas.map((bp, idx) => (
        <p
          key={idx}
          className="text-[15px] italic leading-[1.6] [&:not(:first-child)]:mt-2"
          style={{ color: s.text }}
        >
          <HighlightedText text={bp} />
        </p>
      ))}
    </div>
  );
}

// `content` is injected with the highlight marker once (using `base`), then the
// marked string is split into blocks. Inner text renders through HighlightedText
// (render-only) — the marker is already in the right place.
function MiniMarkdown({
  content,
  base = 0,
  tone = "light",
  colors,
}: {
  content: string;
  base?: number;
  tone?: "light" | "dark";
  colors: CourseColorSet;
}) {
  const hl = useContext(HighlightContext);
  const alignment = useMemo(
    () => alignSpeakTextToText(content, toSpeakText(content)),
    [content],
  );
  const src = hl?.active
    ? injectMarker(content, alignment, hl.currentWordIndex - base)
    : content;

  const paras = src
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "---");
  const blocks: ReactNode[] = [];
  const bodyCls = tone === "dark" ? "text-white/75" : "text-[#2D2A3E]";
  let i = 0;
  let key = 0;

  while (i < paras.length) {
    const p = paras[i];

    if (p.startsWith("❌") || p.startsWith("✅")) {
      const isCheck = p.startsWith("✅");
      const hasLabel = /\*\*/.test(p);
      const boxParas = [p];
      let j = i + 1;
      if (hasLabel) {
        while (j < paras.length) {
          const np = paras[j];
          if (np.startsWith("❌") || np.startsWith("✅")) break;
          const wb = wholeBold(np);
          if (wb && wb.endsWith(":")) break;
          boxParas.push(np);
          j++;
        }
      }
      blocks.push(
        <ExampleBox
          key={key++}
          paras={boxParas}
          isCheck={isCheck}
          hasLabel={hasLabel}
          colors={colors}
        />,
      );
      i = hasLabel ? j : i + 1;
      continue;
    }

    const lines = p.split(/\n/).map((l) => l.trim()).filter(Boolean);

    if (lines.length && lines.every((l) => /^\d+\.\s+/.test(l))) {
      blocks.push(
        <ol key={key++} className="my-3 space-y-2.5">
          {lines.map((l, idx) => (
            <li key={idx} className="flex gap-3">
              <span
                className="font-serif text-[18px] font-bold leading-snug"
                style={{ color: colors.primary }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className={`text-[16px] leading-[1.6] ${bodyCls}`}>
                <HighlightedText text={l.replace(/^\d+\.\s+/, "")} tone={tone} />
              </span>
            </li>
          ))}
        </ol>,
      );
      i++;
      continue;
    }

    if (lines.length && lines.every((l) => /^[-*]\s+/.test(l))) {
      blocks.push(
        <ul key={key++} className="my-3 space-y-2.5">
          {lines.map((l, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="font-bold" style={{ color: colors.primary }}>
                —
              </span>
              <span className={`text-[16px] leading-[1.6] ${bodyCls}`}>
                <HighlightedText text={l.replace(/^[-*]\s+/, "")} tone={tone} />
              </span>
            </li>
          ))}
        </ul>,
      );
      i++;
      continue;
    }

    const lr = !p.includes("\n") && p.match(/^\*\*([^*]+)\*\*\s*[—-]\s*([\s\S]+)$/);
    if (lr) {
      blocks.push(
        <div key={key++} className="my-2.5 flex flex-col gap-0.5 sm:flex-row sm:gap-3">
          <span
            className="text-[13px] font-bold uppercase tracking-wide"
            style={{ color: colors.primary, minWidth: "88px" }}
          >
            <HighlightedText text={lr[1].trim()} tone={tone} />
          </span>
          <span className={`text-[15px] leading-[1.6] ${bodyCls}`}>
            <HighlightedText text={lr[2].trim()} tone={tone} />
          </span>
        </div>,
      );
      i++;
      continue;
    }

    const wb = !p.includes("\n") ? wholeBold(p) : null;
    if (wb) {
      blocks.push(
        <p
          key={key++}
          className={`mb-2 mt-5 font-serif text-[18px] font-semibold ${
            tone === "dark" ? "text-white" : "text-[#1A1530]"
          }`}
        >
          <HighlightedText text={wb} tone={tone} />
        </p>,
      );
      i++;
      continue;
    }

    blocks.push(
      <p key={key++} className={`mb-4 text-[17px] leading-[1.75] last:mb-0 ${bodyCls}`}>
        <HighlightedText text={p} tone={tone} />
      </p>,
    );
    i++;
  }

  return <>{blocks}</>;
}

/* ───────────────────────── card shell ───────────────────────── */

const BASE =
  "relative mx-auto flex w-full max-w-[680px] flex-col justify-center overflow-hidden rounded-[20px] p-7 shadow-[0_8px_40px_rgba(26,21,48,0.08)] sm:p-12";

function TopBar({ color }: { color: string }) {
  return <span className="absolute inset-x-0 top-0 h-1" style={{ background: color }} aria-hidden />;
}

function Eyebrow({ text, color }: { text: string; color: string }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color }}>
      {text}
    </p>
  );
}

/* ───────────────────────── card renderer ───────────────────────── */

function CardBody({
  card,
  colors,
  quizSaved,
  onQuizAnswer,
}: {
  card: Card;
  colors: CourseColorSet;
  quizSaved?: QuizAnswer;
  onQuizAnswer?: (answer: QuizAnswer) => void;
}) {
  switch (card.type) {
    case "goal":
      return (
        <div
          className={BASE}
          style={{ background: colors.light, border: `1px solid ${colors.border}` }}
        >
          <TopBar color={colors.primary} />
          <Eyebrow text="🎯 Goal" color={colors.primary} />
          <div className="mt-5">
            <HiBlock
              text={card.content}
              className="font-serif text-[22px] italic leading-[1.7] text-[#2D2A3E] [&:not(:first-child)]:mt-4"
            />
          </div>
        </div>
      );

    case "callout":
      return (
        <div className={BASE} style={{ background: "#1A1530" }}>
          <Eyebrow text={card.label ?? "Key concept"} color={colors.primary} />
          {card.conceptName && (
            <h2 className="mt-4 font-serif text-[30px] font-bold leading-[1.15] text-white">
              <HiField text={card.conceptName} base={0} tone="dark" />
            </h2>
          )}
          {card.content && (
            <div className="mt-6">
              <MiniMarkdown
                content={card.content}
                base={wordCount(card.conceptName)}
                tone="dark"
                colors={colors}
              />
            </div>
          )}
          {card.formula && (
            <div
              className="mt-8 rounded-xl px-6 py-5 text-center font-serif text-[24px] font-bold"
              style={{ background: "rgba(255,255,255,0.05)", color: colors.primary }}
            >
              {card.formula}
            </div>
          )}
        </div>
      );

    case "list-item":
      return (
        <div className={BASE} style={{ background: "#fff" }}>
          {card.number && (
            <span
              className="pointer-events-none absolute right-5 top-3 font-serif text-[72px] font-bold leading-none"
              style={{ color: colors.primary, opacity: 0.15 }}
              aria-hidden
            >
              {card.number}
            </span>
          )}
          <Eyebrow text={card.label ?? ""} color={colors.primary} />
          {card.title && (
            <h2 className="mb-4 mt-2 font-serif text-[26px] font-bold text-[#1A1530]">
              <HiField text={card.title} base={0} />
            </h2>
          )}
          {card.content && (
            <MiniMarkdown
              content={card.content}
              base={wordCount(card.title)}
              colors={colors}
            />
          )}
        </div>
      );

    case "example":
      return (
        <div className={BASE} style={{ background: "#fff" }}>
          <Eyebrow text={card.label ?? "See the difference"} color="#9B96A8" />
          {card.title && (
            <h2 className="mb-5 mt-2 font-serif text-[22px] font-bold text-[#1A1530]">
              <HighlightedText text={card.title} />
            </h2>
          )}
          <MiniMarkdown content={card.content} base={0} colors={colors} />
        </div>
      );

    case "exercise":
      return (
        <div className={BASE} style={{ background: "#FFFDF5", border: "1.5px solid #D4AF6A" }}>
          <TopBar color="#D4AF6A" />
          <Eyebrow text="💪 Exercise — do this right now" color="#D4AF6A" />
          <div className="mt-6 space-y-6">
            {(card.parts ?? []).map((part, idx) => (
              <div key={idx}>
                {part.label && (
                  <p className="mb-2 text-[13px] font-bold uppercase tracking-wide text-[#1A1530]">
                    <HighlightedText text={part.label} />
                  </p>
                )}
                <p className="text-[16px] leading-[1.7] text-[#3D3A4A]">
                  <HighlightedText text={part.body} />
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "quiz":
      return (
        <QuizCard
          card={card}
          colors={colors}
          saved={quizSaved}
          onAnswer={onQuizAnswer ?? (() => {})}
        />
      );

    case "takeaways":
      return (
        <div className={BASE} style={{ background: "#1A1530" }}>
          <Eyebrow text="🔑 Key takeaways" color="#D4AF6A" />
          <div className="relative mt-6">
            <span
              className="pointer-events-none absolute -left-1 -top-10 select-none font-serif text-[80px] leading-none"
              style={{ color: colors.primary, opacity: 0.3 }}
              aria-hidden
            >
              &ldquo;
            </span>
            <p className="relative font-serif text-[22px] italic leading-[1.6] text-white">
              <HiField text={card.content} base={0} tone="dark" />
            </p>
          </div>
        </div>
      );

    case "next-lesson":
      return (
        <div className={BASE} style={{ background: "#fff", border: `1px solid ${colors.border}` }}>
          <TopBar color={colors.primary} />
          <Eyebrow text="➡️ Up next" color={colors.primary} />
          {card.title && (
            <h2 className="mb-4 mt-3 font-serif text-[24px] font-bold leading-snug text-[#1A1530]">
              <HiField text={card.title} base={0} />
            </h2>
          )}
          {card.preview && (
            <p className="text-[15px] italic leading-[1.6] text-[#6B6880]">
              <HiField text={card.preview} base={wordCount(card.title)} />
            </p>
          )}
        </div>
      );

    case "concept":
    default:
      return (
        <div className={BASE} style={{ background: "#fff" }}>
          <Eyebrow text={card.label ?? "The lesson"} color="#9B96A8" />
          {card.title && (
            <h2 className="mb-5 mt-3 font-serif text-[26px] font-bold leading-snug text-[#1A1530]">
              <HiField text={card.title} base={0} />
            </h2>
          )}
          {card.content && (
            <MiniMarkdown
              content={card.content}
              base={wordCount(card.title)}
              colors={colors}
            />
          )}
        </div>
      );
  }
}

export default function LessonCardView({
  card,
  colors,
  currentWordIndex = -1,
  active = false,
  quizSaved,
  onQuizAnswer,
}: {
  card: Card;
  colors: CourseColorSet;
  /** Index of the word currently being spoken (-1 = none). */
  currentWordIndex?: number;
  /** True while narration is playing for this card. */
  active?: boolean;
  /** A previously recorded answer for this quiz card, if any. */
  quizSaved?: QuizAnswer;
  /** Called when the student confirms a quiz answer. */
  onQuizAnswer?: (answer: QuizAnswer) => void;
}) {
  // Read-only highlight state. Each field maps the global word index to a
  // character position in its own text (see HiField / MiniMarkdown) — there is
  // no live DOM word-counting, so it can't silently drift.
  const hl: HighlightState = {
    currentWordIndex,
    courseColor: colors.primary,
    active: active && card.type !== "quiz",
  };
  return (
    <HighlightContext.Provider value={hl}>
      <CardBody
        card={card}
        colors={colors}
        quizSaved={quizSaved}
        onQuizAnswer={onQuizAnswer}
      />
    </HighlightContext.Provider>
  );
}
