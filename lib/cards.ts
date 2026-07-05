import { getCourseColors } from "./courseColors";

export type CardType =
  | "goal"
  | "concept"
  | "example"
  | "callout"
  | "list-item"
  | "exercise"
  | "quiz"
  | "takeaways"
  | "next-lesson"
  | "audio"
  | "visual";

export interface QuizOption {
  label: string;
  text: string;
  correct: boolean;
}

export interface ExercisePart {
  label: string;
  body: string;
}

export interface LessonCard {
  id: number;
  type: CardType;
  title?: string;
  label?: string;
  content: string;
  speakText: string;
  courseColor: string;
  // structured extras (per type)
  conceptName?: string;
  formula?: string;
  number?: string;
  question?: string;
  options?: QuizOption[];
  parts?: ExercisePart[];
  preview?: string;
}

/* ───────────────────────── text helpers ───────────────────────── */

function stripRules(t: string): string {
  return t
    .replace(/^(?:\s*---\s*\n?)+/, "")
    .replace(/(?:\n?\s*---\s*)+$/, "")
    .trim();
}

function paragraphs(t: string): string[] {
  return t
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter((s) => s && s !== "---");
}

function wholeBold(line: string): string | null {
  const m = line.trim().match(/^\*\*(.+?)\*\*$/);
  return m ? m[1].trim() : null;
}

/** Fisher-Yates shuffle, returning a new array (does not mutate the input). */
function shuffle<T>(input: readonly T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function toSpeakText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\[(ROLE|CONTEXT|TASK|FORMAT|PUSH)\]/g, "")
    .replace(/[❌✅🎯💪🔑🎙️🖥️➡️📖🔊🎧📚]/g, "")
    .replace(/\s*—\s*/g, " — ")
    .replace(/\n{2,}/g, ". ")
    .replace(/\n/g, " ")
    .replace(/\.\s*\.\s*/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

/* ───────────────────────── section split ───────────────────────── */

type SectionKind =
  | "header"
  | "goal"
  | "lessontext"
  | "audio"
  | "visual"
  | "exercise"
  | "quiz"
  | "takeaways"
  | "next"
  | "complete"
  | "generic";

interface RawSection {
  emoji: string;
  title: string;
  kind: SectionKind;
  content: string;
}

function sectionKind(heading: string): SectionKind {
  const t = heading.toLowerCase();
  // Metadata title blocks for all three course structures — "Module 9 — Lesson
  // 82", "Phase 2: Solo AI Systems — Lesson 1", "Level 3: Debugger — Lesson 7",
  // "Course Finale — Lesson 24", bonus/advanced forms — all end with "Lesson N"
  // and carry no student card content.
  if (/\blesson\s*\d+\s*$/.test(t)) return "header";
  if (t.includes("goal")) return "goal";
  if (t.includes("lesson text")) return "lessontext";
  if (t.includes("audio")) return "audio";
  if (t.includes("visual")) return "visual";
  if (t.includes("exercise")) return "exercise";
  if (t.includes("quiz")) return "quiz";
  if (t.includes("takeaway")) return "takeaways";
  // Ending variants: "Next Lesson", "Next Module", "Module N Preview",
  // "Looking Ahead", "Module N Complete — Module N+1 Preview" — all forward.
  if (
    t.includes("next lesson") ||
    t.includes("next module") ||
    t.includes("preview") ||
    t.includes("looking ahead")
  )
    return "next";
  // "🎓 Course/Module/Track Complete" — final-lesson celebration.
  if (t.includes("complete")) return "complete";
  return "generic";
}

function splitSections(body: string): RawSection[] {
  const lines = body.split(/\r?\n/);
  const sections: RawSection[] = [];
  let emoji = "";
  let title = "";
  let fullHeading = "";
  let buf: string[] = [];
  let open = false;

  const flush = () => {
    if (!open) return;
    sections.push({
      emoji,
      title,
      // Classify from the FULL heading text. Splitting first and classifying the
      // remainder breaks emoji-less headings like "Audio Script" — slicing at the
      // first space leaves "Script", which classifies as "generic" and leaks the
      // production note to students.
      kind: sectionKind(fullHeading),
      content: stripRules(buf.join("\n")),
    });
  };

  for (const line of lines) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (m && !line.startsWith("###")) {
      flush();
      const heading = m[1].trim();
      fullHeading = heading;
      const sp = heading.indexOf(" ");
      // Only strip a leading token as an "emoji" when it is actually a glyph,
      // i.e. it does NOT start with an alphanumeric. Otherwise the whole heading
      // is the title ("Audio Script" stays whole, not emoji "Audio" + "Script").
      const hasEmoji = sp > 0 && !/^[A-Za-z0-9]/.test(heading);
      emoji = hasEmoji ? heading.slice(0, sp) : "";
      title = hasEmoji ? heading.slice(sp + 1).trim() : heading;
      buf = [];
      open = true;
    } else if (open) {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

/* ───────────────────────── lesson-text → cards ───────────────────────── */

// "Reason 1 — They are too vague": a number, then a SPACE-padded dash.
// The padding matters — it avoids matching in-word hyphens like "60-Second".
const REASON_RE = /^(.+?)\s+(\d+)\s+[—–-]\s+(.+)$/;

// Cards must stay short so the heading never scrolls off the top. Anything
// past this many words is split at the nearest paragraph break.
const MAX_CARD_WORDS = 350;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function splitLongConcept(
  title: string | undefined,
  paras: string[],
  color: string,
): Omit<LessonCard, "id">[] {
  const total = wordCount(paras.join(" "));
  // One paragraph can't be split at a paragraph break — keep it whole and let
  // the player scroll. Otherwise only split when we actually exceed the cap.
  if (total <= MAX_CARD_WORDS || paras.length <= 1) {
    return [
      {
        type: "concept",
        title,
        content: paras.join("\n\n"),
        // Filter the empty title so an untitled card doesn't get a ". " prefix.
        speakText: toSpeakText([title, ...paras].filter(Boolean).join(". ")),
        courseColor: color,
      },
    ];
  }

  // Greedily group whole paragraphs into chunks of <= MAX_CARD_WORDS words.
  const chunks: string[][] = [];
  let current: string[] = [];
  let currentWords = 0;
  for (const p of paras) {
    const w = wordCount(p);
    if (current.length && currentWords + w > MAX_CARD_WORDS) {
      chunks.push(current);
      current = [];
      currentWords = 0;
    }
    current.push(p);
    currentWords += w;
  }
  if (current.length) chunks.push(current);

  // Title only on the first chunk; continuations get a "(continued)" label.
  return chunks.map((chunk, i) => ({
    type: "concept",
    title: i === 0 ? title : undefined,
    label: i === 0 ? undefined : title ? `${title} (continued)` : "Continued",
    content: chunk.join("\n\n"),
    speakText: toSpeakText(
      (i === 0 && title ? [title, ...chunk] : chunk).join(". "),
    ),
    courseColor: color,
  }));
}

function lessonTextCards(content: string, color: string): Omit<LessonCard, "id">[] {
  const out: Omit<LessonCard, "id">[] = [];
  const blocks = content
    .split(/\n\s*---\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const reasonTotal = blocks.filter((b) => {
    const fb = wholeBold(paragraphs(b)[0] ?? "");
    return fb && REASON_RE.test(fb);
  }).length;

  for (const block of blocks) {
    const paras = paragraphs(block);
    if (!paras.length) continue;
    const fb = wholeBold(paras[0]);

    // 1 — numbered list item ("Reason 1 — …")
    const rm = fb ? fb.match(REASON_RE) : null;
    if (fb && rm) {
      const rest = paras.slice(1);
      out.push({
        type: "list-item",
        label: `${rm[1].toUpperCase()} ${rm[2]} OF ${reasonTotal}`,
        number: rm[2].padStart(2, "0"),
        title: rm[3].trim(),
        content: rest.join("\n\n"),
        // Spoken order = displayed order (title then body). The "Reason N OF M"
        // eyebrow is decorative, so it's left out to keep the highlight aligned.
        speakText: toSpeakText(`${rm[3]}. ${rest.join(". ")}`),
        courseColor: color,
      });
      continue;
    }

    // 2 — system / formula callout (blockquote heading)
    const fm = block.match(/^\s*>\s*#{1,3}\s+(.+)$/m);
    if (fm) {
      const formula = fm[1].trim();
      const heading = fb ? fb.replace(/:$/, "") : "The System";
      const bodyParas = paras.filter(
        (p) => p !== paras[0] && !/^\s*>/.test(p),
      );
      out.push({
        type: "callout",
        label: "The Complete System",
        conceptName: heading,
        formula,
        content: bodyParas.join("\n\n"),
        // Match display order: heading, body, then the formula box at the end.
        speakText: toSpeakText(
          `${heading}. ${bodyParas.join(". ")}. ${formula}`,
        ),
        courseColor: color,
      });
      continue;
    }

    // 3 — see-the-difference example (has ❌ and ✅)
    if (block.includes("❌") && block.includes("✅")) {
      out.push({
        type: "example",
        label: "See the difference",
        title: fb ? fb.replace(/:$/, "") : undefined,
        content: block,
        speakText: toSpeakText(block),
        courseColor: color,
      });
      continue;
    }

    // 4 — named concept callout (a standalone bold statement sentence)
    const principle = paras.find((p) => {
      if (p.includes("\n")) return false;
      const w = wholeBold(p);
      return !!w && /[.!?]$/.test(w) && w.length <= 160;
    });
    if (principle) {
      const concept = wholeBold(principle)!;
      const bodyParas = paras.filter((p) => {
        if (p === principle) return false;
        const w = wholeBold(p);
        if (w && w.endsWith(":")) return false; // drop heading line
        return true;
      });
      out.push({
        type: "callout",
        label: "Key concept",
        conceptName: concept,
        content: bodyParas.join("\n\n"),
        speakText: toSpeakText(`${concept}. ${bodyParas.join(". ")}`),
        courseColor: color,
      });
      continue;
    }

    // 5 — default concept (optional bold heading as title)
    const isHeading = fb && (fb.endsWith(":") || !/[.!?]$/.test(fb));
    const title = isHeading ? fb!.replace(/:$/, "") : undefined;
    const bodyParas = isHeading ? paras.slice(1) : paras;
    for (const c of splitLongConcept(title, bodyParas, color)) out.push(c);
  }

  return out;
}

/* ───────────────────────── other sections ───────────────────────── */

function partCards(content: string, color: string): Omit<LessonCard, "id">[] {
  const parts: ExercisePart[] = paragraphs(content).map((p) => {
    const m = p.match(/^\*\*\s*([^*]+?)\s*:?\s*\*\*\s*([\s\S]*)$/);
    return m
      ? { label: m[1].trim(), body: m[2].trim() }
      : { label: "", body: p };
  });
  const cards: Omit<LessonCard, "id">[] = [];
  for (let i = 0; i < parts.length; i += 2) {
    const group = parts.slice(i, i + 2);
    cards.push({
      type: "exercise",
      label: "Exercise — do this right now",
      parts: group,
      content: group.map((g) => `${g.label}: ${g.body}`).join("\n\n"),
      speakText: toSpeakText(
        group.map((g) => `${g.label}. ${g.body}`).join(". "),
      ),
      courseColor: color,
    });
  }
  return cards;
}

function quizCards(content: string, color: string): Omit<LessonCard, "id">[] {
  const lines = content.split(/\r?\n/);
  const questions: { n: string; text: string; options: QuizOption[] }[] = [];
  let cur: { n: string; text: string; options: QuizOption[] } | null = null;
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
      cur.text = `${cur.text} ${line.trim()}`.trim();
    }
  }
  if (cur) questions.push(cur);

  const total = questions.length;
  return questions.map((q, i) => {
    // Shuffle so the correct answer isn't always in the same source position
    // (it's listed second in the markdown), then relabel A/B/C/D by new order.
    // Done here (once, server-side) so the order is stable for the whole session.
    const options = shuffle(q.options).map((o, idx) => ({
      ...o,
      label: String.fromCharCode(65 + idx), // 65 = 'A'
    }));
    return {
      type: "quiz" as const,
      label: `Quiz — question ${i + 1} of ${total}`,
      question: q.text,
      options,
      content: q.text,
      // Read the question and options aloud, but NEVER the answer — the student
      // has to choose it themselves before any feedback is shown.
      speakText: toSpeakText(
        `Question ${i + 1}. ${q.text}. ` +
          options.map((o) => `${o.label}. ${o.text}.`).join(" "),
      ),
      courseColor: color,
    };
  });
}

function takeawayCards(content: string, color: string): Omit<LessonCard, "id">[] {
  const items = content
    .split(/\r?\n/)
    .filter((l) => /^\s*-\s+/.test(l))
    .map((l) => l.replace(/^\s*-\s+/, "").trim());
  return items.map((it) => ({
    type: "takeaways" as const,
    label: "Key takeaway",
    content: it,
    speakText: toSpeakText(it),
    courseColor: color,
  }));
}

function nextCard(
  content: string,
  color: string,
  label = "Up next",
): Omit<LessonCard, "id"> {
  let title = "";
  let preview = "";
  for (const b of paragraphs(content)) {
    const tm = b.match(/^\*\*(.+?)\*\*$/);
    if (tm && !title) {
      title = tm[1].trim();
      continue;
    }
    if (!preview) preview = b.replace(/^\*+/, "").replace(/\*+$/, "").trim();
  }
  return {
    type: "next-lesson",
    label,
    title,
    preview,
    content: `${title}\n\n${preview}`,
    // The label lives in the eyebrow (decorative); speak title + preview only.
    speakText: toSpeakText(`${title}. ${preview}`),
    courseColor: color,
  };
}

/* ───────────────────────── audio script → listen deck ───────────────────────── */

// Audio Script paragraphs arrive wrapped for narration: *"Sentence one...*
// Strip the italic/quote shell but keep the inner prose untouched.
function cleanNarration(p: string): string {
  return p
    .replace(/^\*+\s*/, "")
    .replace(/\s*\*+$/, "")
    .replace(/^[""]/, "")
    .replace(/[""]$/, "")
    .trim();
}

// Narration chunks stay shorter than read cards — a card of spoken text should
// change every ~1.5 minutes, not scroll forever while one track plays.
const MAX_NARRATION_WORDS = 200;

function audioScriptCards(content: string, color: string): Omit<LessonCard, "id">[] {
  const paras = paragraphs(content).map(cleanNarration).filter(Boolean);
  if (!paras.length) return [];

  const chunks: string[][] = [];
  let current: string[] = [];
  let words = 0;
  for (const p of paras) {
    const w = wordCount(p);
    if (current.length && words + w > MAX_NARRATION_WORDS) {
      chunks.push(current);
      current = [];
      words = 0;
    }
    current.push(p);
    words += w;
  }
  if (current.length) chunks.push(current);

  return chunks.map((chunk) => ({
    type: "concept" as const,
    label: "The lesson",
    content: chunk.join("\n\n"),
    speakText: toSpeakText(chunk.join(". ")),
    courseColor: color,
  }));
}

/* ───────────────────────── public API ───────────────────────── */

export interface ParsedLesson {
  /** "Read it myself" deck — built from 📖 Lesson Text. */
  readCards: LessonCard[];
  /** "Read it to me" deck — narration built from 🎙️ Audio Script. The two are
   *  separately written content, never derived from one another. */
  listenCards: LessonCard[];
}

export function parseLesson(markdown: string, courseSlug: string): ParsedLesson {
  const color = getCourseColors(courseSlug).primary;
  const sections = splitSections(markdown);

  const read: Omit<LessonCard, "id">[] = [];
  const listen: Omit<LessonCard, "id">[] = [];
  const both = (c: Omit<LessonCard, "id">) => {
    read.push(c);
    listen.push(c);
  };
  let hasNarration = false;

  for (const s of sections) {
    switch (s.kind) {
      case "header":
        // "Module/Phase/Level N — Lesson N" title block: metadata, no card.
        break;
      case "goal":
        both({
          type: "goal",
          label: "Goal",
          content: paragraphs(s.content).join("\n\n"),
          speakText: toSpeakText(s.content),
          courseColor: color,
        });
        break;
      case "lessontext":
      case "generic":
        // Written lesson body (and any supplementary template/SOP blocks) —
        // read deck only; the listen deck narrates the Audio Script instead.
        for (const c of lessonTextCards(s.content, color)) read.push(c);
        break;
      case "audio": {
        const cards = audioScriptCards(s.content, color);
        if (cards.length) hasNarration = true;
        for (const c of cards) listen.push(c);
        break;
      }
      case "visual":
        // 🖥️ Visual guides are production notes for the video team — never
        // shown to students in either mode.
        break;
      case "exercise":
        for (const c of partCards(s.content, color)) both(c);
        break;
      case "quiz":
        for (const c of quizCards(s.content, color)) both(c);
        break;
      case "takeaways":
        for (const c of takeawayCards(s.content, color)) both(c);
        break;
      case "next":
        both(nextCard(s.content, color));
        break;
      case "complete":
        both(nextCard(s.content, color, s.title.toLowerCase().includes("course")
          ? "Course complete"
          : "Module complete"));
        break;
    }
  }

  // Defensive guard: never let production-only card types reach a student,
  // then renumber each deck so there are no gaps in "Card X of Y".
  const STUDENT_HIDDEN_TYPES: CardType[] = ["audio", "visual"];
  const finish = (deck: Omit<LessonCard, "id">[]) =>
    deck
      .filter((c) => !STUDENT_HIDDEN_TYPES.includes(c.type))
      .map((c, i) => ({ ...c, id: i + 1 }));

  const readCards = finish(read);
  // A lesson without an Audio Script still needs a working listen mode — fall
  // back to narrating the read deck rather than serving an empty player.
  const listenCards = hasNarration ? finish(listen) : readCards;

  return { readCards, listenCards };
}

/** Back-compat wrapper: the "read it myself" deck. */
export function parseMarkdownToCards(
  markdown: string,
  courseSlug: string,
): LessonCard[] {
  return parseLesson(markdown, courseSlug).readCards;
}

/** Rough listen time across the deck, in whole minutes. */
export function estimateMinutes(cards: LessonCard[]): number {
  const words = cards
    .map((c) => c.speakText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 140));
}
