"use client";

import {
  createContext,
  Fragment,
  useContext,
  type CSSProperties,
  type ReactNode,
} from "react";
import { MARK_START, MARK_END } from "@/lib/word-alignment";

// Read-only highlight state. The player owns `currentWordIndex` (from the audio
// clock / boundary events). Each card field computes WHERE that word sits via
// character-position alignment (lib/word-alignment) and injects the MARK_*
// sentinels into its own text — there is no live DOM word-counting here.
export interface HighlightState {
  currentWordIndex: number;
  courseColor: string;
  active: boolean;
}

export const HighlightContext = createContext<HighlightState | null>(null);

export function useHighlight(): HighlightState | null {
  return useContext(HighlightContext);
}

function markStyle(color: string): CSSProperties {
  return {
    color: "#FFFFFF",
    fontWeight: 800,
    backgroundColor: color,
    borderRadius: "4px",
    padding: "1px 4px",
    boxDecorationBreak: "clone",
    WebkitBoxDecorationBreak: "clone",
  };
}

// Render a run's text, turning a sentinel-wrapped word into a highlight span.
function renderText(value: string, color: string): ReactNode {
  const s = value.indexOf(MARK_START);
  if (s === -1) return value;
  const e = value.indexOf(MARK_END, s + 1);
  if (e === -1) return value.split(MARK_START).join("");
  return (
    <>
      {value.slice(0, s)}
      <span style={markStyle(color)}>
        {value.slice(s + MARK_START.length, e)}
      </span>
      {value.slice(e + MARK_END.length)}
    </>
  );
}

type RunKind = "text" | "strong" | "em" | "code";
interface Run {
  kind: RunKind;
  value: string;
}

function inlineRuns(text: string): Run[] {
  const runs: Run[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) runs.push({ kind: "text", value: text.slice(last, m.index) });
    if (m[2] !== undefined) runs.push({ kind: "strong", value: m[2] });
    else if (m[3] !== undefined) runs.push({ kind: "em", value: m[3] });
    else if (m[4] !== undefined) runs.push({ kind: "code", value: m[4] });
    last = m.index + m[0].length;
  }
  if (last < text.length) runs.push({ kind: "text", value: text.slice(last) });
  return runs;
}

/**
 * Render-only inline markdown (**bold**, *italic*, `code`). If the text already
 * contains the highlight sentinels (injected upstream by the per-field position
 * mapping), the wrapped word is shown as a course-color highlight in place.
 */
export function HighlightedText({
  text,
  tone = "light",
}: {
  text: string;
  tone?: "light" | "dark";
}) {
  const hl = useContext(HighlightContext);
  const color = hl?.courseColor ?? "#7B6FD4";

  const strongCls =
    tone === "dark" ? "font-semibold text-white" : "font-bold text-[#1A1530]";
  const emCls = tone === "dark" ? "italic text-white/80" : "italic text-[#4A4760]";
  const codeCls = "rounded bg-black/5 px-1.5 py-0.5 font-mono text-[0.9em]";

  const out: ReactNode[] = [];
  inlineRuns(text).forEach((run, i) => {
    const inner = <Fragment key={i}>{renderText(run.value, color)}</Fragment>;
    if (run.kind === "strong") out.push(<strong key={i} className={strongCls}>{inner}</strong>);
    else if (run.kind === "em") out.push(<em key={i} className={emCls}>{inner}</em>);
    else if (run.kind === "code") out.push(<code key={i} className={codeCls}>{inner}</code>);
    else out.push(<Fragment key={i}>{inner}</Fragment>);
  });

  return <>{out}</>;
}
