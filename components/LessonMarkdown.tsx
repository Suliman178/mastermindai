import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { CourseColorSet } from "@/lib/courseColors";
import Quiz, { type QuizQuestion } from "./lesson/Quiz";

/* ───────────────────────── section splitting ───────────────────────── */

type SectionType =
  | "goal"
  | "lessontext"
  | "audio"
  | "visual"
  | "exercise"
  | "quiz"
  | "takeaways"
  | "next"
  | "generic";

interface Section {
  emoji: string;
  title: string;
  type: SectionType;
  content: string;
}

function classify(title: string): SectionType {
  const t = title.toLowerCase();
  if (t.includes("goal")) return "goal";
  if (t.includes("lesson text")) return "lessontext";
  if (t.includes("audio")) return "audio";
  if (t.includes("visual")) return "visual";
  if (t.includes("exercise")) return "exercise";
  if (t.includes("quiz")) return "quiz";
  if (t.includes("takeaway")) return "takeaways";
  if (t.includes("next lesson")) return "next";
  return "generic";
}

function stripRules(text: string): string {
  return text
    .replace(/^(?:\s*---\s*\n?)+/, "")
    .replace(/(?:\n?\s*---\s*)+$/, "")
    .trim();
}

function splitSections(body: string): Section[] {
  const lines = body.split(/\r?\n/);
  const sections: Section[] = [];
  let emoji = "";
  let title = "";
  let buf: string[] = [];
  let open = false;

  const flush = () => {
    if (!open) return;
    sections.push({
      emoji,
      title,
      type: classify(title),
      content: stripRules(buf.join("\n")),
    });
  };

  for (const line of lines) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (m && !line.startsWith("###")) {
      flush();
      const heading = m[1].trim();
      const sp = heading.indexOf(" ");
      emoji = sp > 0 ? heading.slice(0, sp) : "";
      title = sp > 0 ? heading.slice(sp + 1).trim() : heading;
      buf = [];
      open = true;
    } else if (open) {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

/* ───────────────────────── inline markdown ───────────────────────── */

function renderInline(text: string, tone: "light" | "dark" = "light"): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  const strongCls =
    tone === "dark" ? "font-semibold text-white" : "font-bold text-[#1A1530]";
  const emCls =
    tone === "dark" ? "italic text-white/80" : "italic text-[#4A4760]";
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[2] !== undefined)
      nodes.push(
        <strong key={i++} className={strongCls}>
          {m[2]}
        </strong>,
      );
    else if (m[3] !== undefined)
      nodes.push(
        <em key={i++} className={emCls}>
          {m[3]}
        </em>,
      );
    else if (m[4] !== undefined)
      nodes.push(
        <code
          key={i++}
          className="rounded bg-[#8b7bff1a] px-1.5 py-0.5 font-mono text-[0.9em] text-[#1A1530]"
        >
          {m[4]}
        </code>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function paragraphs(content: string): string[] {
  return content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "---");
}

/* ───────────────────────── shared bits ───────────────────────── */

function Label({
  emoji,
  text,
  color,
}: {
  emoji?: string;
  text: string;
  color: string;
}) {
  return (
    <p
      className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]"
      style={{ color }}
    >
      {emoji && (
        <span className="text-sm not-italic" aria-hidden>
          {emoji}
        </span>
      )}
      {text}
    </p>
  );
}

const Rule = () => <div className="mt-3 mb-7 h-px w-full bg-[#E8E4F0]" />;

/* ───────────────────────── lesson-text prose ───────────────────────── */

type Hast = {
  type: string;
  value?: string;
  tagName?: string;
  children?: Hast[];
};

function nodeText(n: Hast | undefined): string {
  if (!n) return "";
  if (n.type === "text") return n.value ?? "";
  return (n.children ?? []).map(nodeText).join("");
}

function meaningfulChildren(n: Hast | undefined): Hast[] {
  return (n?.children ?? []).filter(
    (c) => !(c.type === "text" && (c.value ?? "").trim() === ""),
  );
}

function proseComponents(colors: CourseColorSet): Components {
  return {
    p({ node, children }) {
      const hn = node as unknown as Hast;
      const kids = meaningfulChildren(hn);
      const first = (hn?.children ?? [])[0];
      const lead =
        first && first.type === "text" ? (first.value ?? "").trimStart() : "";

      // ❌ / ✅ example callouts (Part 5)
      if (lead.startsWith("❌") || lead.startsWith("✅")) {
        const cross = lead.startsWith("❌");
        return (
          <p
            className="my-4 rounded-r-lg border-l-[3px] px-4 py-3 text-[16px] italic leading-[1.6]"
            style={
              cross
                ? { background: "#FFF5F5", borderColor: "#E85555", color: "#8B1A1A" }
                : {
                    background: colors.light,
                    borderColor: colors.primary,
                    color: "#1A4A2E",
                  }
            }
          >
            {children}
          </p>
        );
      }

      // entire-paragraph bold → subsection heading / numbered "reason" card (Parts 3 & 5)
      if (kids.length === 1 && kids[0].tagName === "strong") {
        const txt = nodeText(kids[0]);
        const numMatch = txt.match(/^(.+?)\s+(\d+)\s*[—-]\s*(.+)$/);
        if (numMatch) {
          const nn = numMatch[2].padStart(2, "0");
          return (
            <div className="mb-3 mt-9 flex items-baseline gap-4 border-b border-[#F0ECF8] pb-3">
              <span
                className="font-serif text-[32px] font-bold leading-none"
                style={{ color: colors.primary }}
              >
                {nn}
              </span>
              <h3 className="font-serif text-[19px] font-semibold leading-snug tracking-[-0.01em] text-[#1A1530]">
                {numMatch[1]} {numMatch[2]} — {numMatch[3]}
              </h3>
            </div>
          );
        }
        return (
          <h3 className="mb-3 mt-9 font-serif text-[20px] font-semibold tracking-[-0.01em] text-[#1A1530]">
            {children}
          </h3>
        );
      }

      // "ROLE — description" labelled rows (Part 4 system rows)
      if (
        kids.length >= 1 &&
        kids[0].tagName === "strong" &&
        kids[1] &&
        kids[1].type === "text" &&
        /^\s*[—-]/.test(kids[1].value ?? "")
      ) {
        return <p className="labeled-row">{children}</p>;
      }

      return <p>{children}</p>;
    },

    blockquote({ node, children }) {
      const hn = node as unknown as Hast;
      const hasHeading = (hn?.children ?? []).some(
        (c) => c.type === "element" && /^h[1-6]$/.test(c.tagName ?? ""),
      );
      if (hasHeading) {
        // The lesson's central formula (Part 4 — Type B)
        return (
          <div
            className="formula-band my-10 rounded-2xl px-6 py-8 text-center"
            style={{
              background: colors.light,
              border: `1.5px solid ${colors.border}`,
            }}
          >
            <p
              className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: colors.primary }}
            >
              The System
            </p>
            <div className="font-serif font-bold tracking-tight text-[#1A1530]">
              {children}
            </div>
          </div>
        );
      }
      return <blockquote>{children}</blockquote>;
    },
  };
}

function Prose({
  content,
  colors,
}: {
  content: string;
  colors: CourseColorSet;
}) {
  return (
    <div className="lesson-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={proseComponents(colors)}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

/* ───────────────────────── section renderers ───────────────────────── */

function GoalSection({ s, colors }: { s: Section; colors: CourseColorSet }) {
  return (
    <section
      className="mb-2 px-7 py-6"
      style={{
        background: colors.light,
        borderLeft: `3px solid ${colors.primary}`,
        borderRadius: "0 12px 12px 0",
      }}
    >
      <Label emoji={s.emoji || "🎯"} text="Goal" color={colors.primary} />
      {paragraphs(s.content).map((p, i) => (
        <p
          key={i}
          className="mt-3 font-serif text-[18px] italic leading-[1.7] text-[#3D3A4A]"
        >
          {renderInline(p)}
        </p>
      ))}
    </section>
  );
}

function LessonTextSection({
  s,
  colors,
}: {
  s: Section;
  colors: CourseColorSet;
}) {
  return (
    <section>
      <Label emoji={s.emoji || "📖"} text={s.title} color="#6B6880" />
      <Rule />
      <Prose content={s.content} colors={colors} />
    </section>
  );
}

function AudioSection({ s }: { s: Section }) {
  return (
    <section>
      <Label emoji={s.emoji || "🎙️"} text="Audio Script" color="#9B96A8" />
      <div
        className="mt-4 px-7 py-6"
        style={{
          background: "#F7F5FB",
          borderLeft: "4px solid #C4BDEE",
          borderRadius: "0 12px 12px 0",
        }}
      >
        {paragraphs(s.content).map((p, i) => (
          <p
            key={i}
            className="font-serif text-[16px] italic leading-[1.8] text-[#4A4760] [&:not(:first-child)]:mt-4"
          >
            {renderInline(p)}
          </p>
        ))}
      </div>
    </section>
  );
}

function VisualSection({ s, colors }: { s: Section; colors: CourseColorSet }) {
  const screens = paragraphs(s.content).map((b) => {
    const m = b.match(/^\*\*\s*([^*]+?)\s*:?\s*\*\*\s*([\s\S]*)$/);
    return m
      ? { label: m[1].trim(), body: m[2].trim() }
      : { label: "", body: b };
  });
  return (
    <section>
      <Label emoji={s.emoji || "🖥️"} text="Visual Guide" color="#9B96A8" />
      <Rule />
      <div className="grid gap-4 sm:grid-cols-2">
        {screens.map((sc, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#E8E4F0] bg-white p-5"
          >
            {sc.label && (
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: colors.primary }}
              >
                {sc.label}
              </p>
            )}
            <p className="mt-2 text-[15px] leading-[1.65] text-[#3D3A4A]">
              {renderInline(sc.body)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExerciseSection({ s }: { s: Section }) {
  const parts = paragraphs(s.content).map((b) => {
    const m = b.match(/^\*\*\s*([^*]+?)\s*:?\s*\*\*\s*([\s\S]*)$/);
    return m ? { label: m[1].trim(), body: m[2].trim() } : { label: "", body: b };
  });
  return (
    <section
      className="rounded-2xl px-7 py-7"
      style={{ background: "#FEFCF5", borderTop: "2px solid #D4AF6A" }}
    >
      <Label
        emoji={s.emoji || "💪"}
        text="Exercise — Do This Right Now"
        color="#D4AF6A"
      />
      <div className="mt-5 space-y-5">
        {parts.map((p, i) =>
          p.label ? (
            <div key={i}>
              <p className="text-[14px] font-bold text-[#1A1530]">{p.label}</p>
              <p className="mt-1.5 text-[16px] leading-[1.7] text-[#3D3A4A]">
                {renderInline(p.body)}
              </p>
            </div>
          ) : (
            <p key={i} className="text-[16px] leading-[1.7] text-[#3D3A4A]">
              {renderInline(p.body)}
            </p>
          ),
        )}
      </div>
    </section>
  );
}

function parseQuiz(content: string): QuizQuestion[] {
  const lines = content.split(/\r?\n/);
  const questions: QuizQuestion[] = [];
  let cur: QuizQuestion | null = null;
  for (const line of lines) {
    const qm = line.match(/^\*\*\s*Question\s*(\d+)\s*:?\s*\*\*\s*(.*)$/i);
    if (qm) {
      if (cur) questions.push(cur);
      cur = { n: qm[1], text: qm[2].trim(), options: [] };
      continue;
    }
    const om = line.match(/^\s*-\s*([A-Za-z])\)\s*(.*)$/);
    if (om && cur) {
      let text = om[2];
      const correct = /✅/.test(text);
      text = text.replace(/✅/g, "").trim();
      cur.options.push({ label: om[1].toUpperCase(), text, correct });
    } else if (cur && line.trim() && !/^\s*-/.test(line) && !cur.options.length) {
      cur.text = (cur.text + " " + line.trim()).trim();
    }
  }
  if (cur) questions.push(cur);
  return questions;
}

function QuizSection({ s, colors }: { s: Section; colors: CourseColorSet }) {
  const questions = parseQuiz(s.content);
  return (
    <section
      className="rounded-2xl px-7 py-8 sm:px-8"
      style={{ background: colors.light }}
    >
      <Label emoji={s.emoji || "✅"} text="Quiz" color={colors.primary} />
      <Quiz questions={questions} primary={colors.primary} />
    </section>
  );
}

function TakeawaysSection({ s }: { s: Section }) {
  const items = s.content
    .split(/\r?\n/)
    .filter((l) => /^\s*-\s+/.test(l))
    .map((l) => l.replace(/^\s*-\s+/, "").trim());
  return (
    <section
      className="rounded-2xl px-8 py-9 sm:px-9"
      style={{ background: "#13101F" }}
    >
      <Label emoji={s.emoji || "🔑"} text="Key Takeaways" color="#D4AF6A" />
      <ul className="mt-5">
        {items.map((it, i) => (
          <li
            key={i}
            className={`flex gap-3.5 py-3 ${
              i < items.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: "#D4AF6A" }}
            />
            <span className="text-[16px] leading-[1.65] text-white/85">
              {renderInline(it, "dark")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NextLessonSection({
  s,
  colors,
  nextHref,
}: {
  s: Section;
  colors: CourseColorSet;
  nextHref?: string | null;
}) {
  let title = "";
  let preview = "";
  for (const b of paragraphs(s.content)) {
    const tm = b.match(/^\*\*(.+?)\*\*$/);
    if (tm && !title) {
      title = tm[1].trim();
      continue;
    }
    if (!preview) preview = b.replace(/^\*+/, "").replace(/\*+$/, "").trim();
  }
  return (
    <section
      className="rounded-xl px-8 py-7"
      style={{ background: colors.light, border: `1px solid ${colors.border}` }}
    >
      <Label emoji={s.emoji || "➡️"} text="Next Lesson" color={colors.primary} />
      {title && (
        <p className="mt-3 font-serif text-[22px] font-semibold leading-snug text-[#1A1530]">
          {renderInline(title)}
        </p>
      )}
      {preview && (
        <p className="mt-3 text-[15px] italic leading-[1.7] text-[#6B6880]">
          {renderInline(preview)}
        </p>
      )}
      {nextHref && (
        <Link
          href={nextHref}
          className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold hover:underline"
          style={{ color: colors.primary }}
        >
          Go to next lesson <span aria-hidden>→</span>
        </Link>
      )}
    </section>
  );
}

function GenericSection({ s, colors }: { s: Section; colors: CourseColorSet }) {
  return (
    <section>
      <Label emoji={s.emoji} text={s.title} color="#6B6880" />
      <Rule />
      <Prose content={s.content} colors={colors} />
    </section>
  );
}

/* ───────────────────────── dispatcher ───────────────────────── */

export default function LessonMarkdown({
  content,
  colors,
  nextHref,
}: {
  content: string;
  colors: CourseColorSet;
  nextHref?: string | null;
}) {
  const sections = splitSections(content);

  return (
    <div
      style={
        {
          ["--course-primary"]: colors.primary,
          ["--course-light"]: colors.light,
          ["--course-border"]: colors.border,
        } as CSSProperties
      }
    >
      {sections.map((s, i) => (
        <div key={i}>
          {i > 0 && <div className="my-14 h-px w-full bg-[#F0ECF8]" />}
          {s.type === "goal" && <GoalSection s={s} colors={colors} />}
          {s.type === "lessontext" && (
            <LessonTextSection s={s} colors={colors} />
          )}
          {s.type === "audio" && <AudioSection s={s} />}
          {s.type === "visual" && <VisualSection s={s} colors={colors} />}
          {s.type === "exercise" && <ExerciseSection s={s} />}
          {s.type === "quiz" && <QuizSection s={s} colors={colors} />}
          {s.type === "takeaways" && <TakeawaysSection s={s} />}
          {s.type === "next" && (
            <NextLessonSection s={s} colors={colors} nextHref={nextHref} />
          )}
          {s.type === "generic" && <GenericSection s={s} colors={colors} />}
        </div>
      ))}
    </div>
  );
}
