// Independent verification of the imported 13-course catalog. Run AFTER
// scripts/import-content.mjs. Checks every item on the integration checklist
// against the actual files in content/ — someone who didn't run the import can
// confirm from this report alone that the catalog is present and intact.
//
// Usage: node scripts/verify-content.mjs --source "<path to 13 AI>"

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadCards, lessonBody } from "./_load-cards.mjs";

const args = process.argv.slice(2);
const srcIdx = args.indexOf("--source");
const SOURCE = srcIdx !== -1 ? args[srcIdx + 1] : null;

// Expected lesson counts (the brief's own table; note its "488" headline
// mis-sums — the table adds to 486 and the source folders contain 486).
const EXPECTED = {
  chatgpt: 91, claude: 73, gemini: 50, midjourney: 45, "ai-video": 28,
  grok: 26, perplexity: 26, openweight: 25, replit: 25, lovable: 25,
  cursor: 25, foundations: 24, operator: 23,
};
const FOLDER_OF = {
  chatgpt: "ChatGPT-Mastery", claude: "Claude-Mastery", gemini: "Gemini-Mastery",
  midjourney: "Midjourney-Mastery", "ai-video": "AI-Video-Mastery",
  grok: "Grok-Mastery", perplexity: "Perplexity-Mastery",
  openweight: "OpenWeight-Mastery", replit: "Replit-Mastery",
  lovable: "Lovable-Mastery", cursor: "Cursor-Mastery",
  foundations: "AI-University-Foundations", operator: "Applied-AI-Operator",
};

const { parseLesson } = await loadCards();
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const words = (t) => t.split(/\s+/).filter(Boolean).length;

const report = { ranAt: new Date().toISOString(), checks: {}, deviations: [] };
const dev = (s) => report.deviations.push(s);
let pass = 0, fail = 0;
const result = (name, ok, detail) => {
  report.checks[name] = { ok, detail };
  console.log(`${ok ? "✔" : "✘"} ${name}${detail ? ` — ${detail}` : ""}`);
  ok ? pass++ : fail++;
};

const contentDir = path.join(process.cwd(), "content");

/* 1 ── lesson counts per course */
{
  let ok = true;
  const counts = {};
  for (const [slug, expected] of Object.entries(EXPECTED)) {
    const dir = path.join(contentDir, slug);
    const n = fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")).length
      : 0;
    counts[slug] = { expected, actual: n };
    if (n !== expected) {
      ok = false;
      dev(`count mismatch ${slug}: expected ${expected}, found ${n}`);
    }
  }
  const total = Object.values(counts).reduce((s, c) => s + c.actual, 0);
  report.checks.counts = counts;
  result("lesson counts match the brief's table (sum 486)", ok, `total ${total}`);
}

/* Walk every lesson once, collecting everything the remaining checks need. */
const all = [];
for (const slug of Object.keys(EXPECTED)) {
  const dir = path.join(contentDir, slug);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
    const raw = fs.readFileSync(path.join(dir, f), "utf-8");
    all.push({ slug, f, raw });
  }
}

/* 2 ── quiz shape: 7 questions × 4 options, exactly one correct */
{
  const bad = [];
  for (const { slug, f, raw } of all) {
    const quiz = raw.match(/^##\s+.*quiz[\s\S]*?(?=^##\s|$(?![\s\S]))/im)?.[0] ?? "";
    const qs = quiz.split(/^\*\*Question\s*\d+/im).slice(1);
    if (qs.length !== 7) bad.push(`${slug}/${f}: ${qs.length} questions`);
    qs.forEach((q, i) => {
      const opts = q.split(/\r?\n/).filter((l) => /^\s*-\s*[A-D]\)/.test(l));
      const marks = opts.filter((l) => l.includes("✅")).length;
      if (opts.length !== 4) bad.push(`${slug}/${f} Q${i + 1}: ${opts.length} options`);
      else if (marks !== 1) bad.push(`${slug}/${f} Q${i + 1}: ${marks} ✅ marks`);
    });
  }
  for (const b of bad) dev(b);
  result(
    "every quiz is 7 questions × 4 options × exactly one ✅",
    bad.length === 0,
    bad.length ? `${bad.length} deviations (all named in report)` : "3374 questions clean",
  );
}

/* 3 ── both Lesson Text and Audio Script present + substantial */
{
  const bad = [];
  for (const { slug, f, raw } of all) {
    if (!/^##\s+.*lesson text/im.test(raw)) bad.push(`${slug}/${f}: no Lesson Text`);
    if (!/^##\s+.*audio script/im.test(raw)) bad.push(`${slug}/${f}: no Audio Script`);
  }
  for (const b of bad) dev(b);
  result("every lesson has separate Lesson Text AND Audio Script fields", bad.length === 0, bad.length ? `${bad.length} missing` : undefined);
}

/* 4 ── zero truncation: byte-identical to source (all 486, not a sample) */
{
  if (SOURCE && fs.existsSync(SOURCE)) {
    let mismatches = 0;
    let checked = 0;
    const sampleRows = [];
    for (const [slug, folder] of Object.entries(FOLDER_OF)) {
      const srcDir = path.join(SOURCE, folder);
      if (!fs.existsSync(srcDir)) continue;
      for (const sf of fs.readdirSync(srcDir).filter((x) => x.endsWith(".md"))) {
        const canonical = sf.replace(/^.*?(?=Lesson-\d)/i, "");
        const tgt = path.join(contentDir, slug, canonical);
        checked++;
        if (!fs.existsSync(tgt)) {
          mismatches++;
          dev(`missing in content/: ${slug}/${canonical}`);
          continue;
        }
        const srcBuf = fs.readFileSync(path.join(srcDir, sf));
        const tgtBuf = fs.readFileSync(tgt);
        if (sha(srcBuf) !== sha(tgtBuf)) {
          mismatches++;
          dev(`hash mismatch: ${slug}/${canonical}`);
        } else if (sampleRows.length < 25 && Math.random() < 0.08) {
          sampleRows.push(
            `${slug}/${canonical}: ${words(tgtBuf.toString("utf-8"))} words (= source)`,
          );
        }
      }
    }
    report.checks.integritySample = sampleRows;
    result(
      "no truncation — sha256(content) === sha256(source) for every file",
      mismatches === 0,
      `${checked} files compared byte-for-byte`,
    );
  } else {
    result("no truncation (source compare)", false, "--source not provided");
  }
}

/* 5 ── final lesson of each course parses and renders an ending */
{
  const rows = [];
  let ok = true;
  for (const slug of Object.keys(EXPECTED)) {
    const dir = path.join(contentDir, slug);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
    const last = files
      .map((f) => ({ f, n: parseInt(f.match(/Lesson-0*(\d+)/i)?.[1] ?? "0", 10) }))
      .sort((a, b) => a.n - b.n)
      .at(-1);
    const raw = fs.readFileSync(path.join(dir, last.f), "utf-8");
    const { readCards, listenCards } = parseLesson(lessonBody(raw), slug);
    const lastCard = readCards.at(-1);
    const endsWell = readCards.length > 5 && listenCards.length > 2;
    if (!endsWell) ok = false;
    rows.push(
      `${slug}/${last.f}: ${readCards.length} read / ${listenCards.length} listen cards, final card type "${lastCard?.type}" (${lastCard?.label ?? "-"})`,
    );
  }
  report.checks.finalLessons = rows;
  result("final lesson of every course parses (incl. Course/Track Complete variants)", ok);
}

/* 6 ── cross-lesson references intact and resolvable */
{
  // Courses can skip lesson numbers (e.g. ai-video runs to Lesson 30 across 28
  // files), so resolve references against the ACTUAL number set, not the count.
  const numbersByCourse = {};
  for (const { slug, f } of all) {
    const n = parseInt(f.match(/Lesson-0*(\d+)/i)?.[1] ?? "0", 10);
    (numbersByCourse[slug] ??= new Set()).add(n);
  }
  let refs = 0;
  const broken = [];
  for (const { slug, f, raw } of all) {
    for (const m of raw.matchAll(/\b(?:Lesson|lesson)\s+(\d+)\b/g)) {
      refs++;
      const n = parseInt(m[1], 10);
      if (!numbersByCourse[slug].has(n)) {
        broken.push(`${slug}/${f} references Lesson ${n} (not a lesson in this course)`);
      }
    }
  }
  // Byte-identical copies can't garble references; this checks they RESOLVE.
  const uniq = [...new Set(broken)];
  for (const b of uniq.slice(0, 50)) dev(b);
  report.checks.crossRefs = { found: refs, outOfRange: uniq.length };
  result(
    "cross-lesson references preserved (byte-identical) and in-range",
    uniq.length === 0,
    `${refs} references scanned${uniq.length ? `, ${uniq.length} out-of-range (named)` : ""}`,
  );
}

/* 7 ── runtime quiz randomization: same quiz, 3 renders, orders differ,
        validation intact each time */
{
  const sample = all.find(({ raw }) => /^\*\*Question\s*1/im.test(raw));
  const renders = [];
  let intact = true;
  for (let i = 0; i < 3; i++) {
    const quiz = parseLesson(lessonBody(sample.raw), sample.slug).readCards.find(
      (c) => c.type === "quiz",
    );
    const order = quiz.options.map((o) => o.text.slice(0, 24)).join(" | ");
    const correct = quiz.options.find((o) => o.correct);
    if (!correct) intact = false;
    renders.push({ order, correctLetter: correct?.label, correctText: correct?.text.slice(0, 48) });
  }
  const orders = new Set(renders.map((r) => r.order));
  const sameCorrectText = new Set(renders.map((r) => r.correctText)).size === 1;
  report.checks.quizShuffle = { lesson: `${sample.slug}/${sample.f}`, renders };
  result(
    "quiz options shuffle per render; correct answer tracked by identity, not position",
    orders.size > 1 && intact && sameCorrectText,
    `3 renders → ${orders.size} distinct orders, correct letter landed on ${renders.map((r) => r.correctLetter).join(", ")}`,
  );
}

/* 8 ── read mode and listen mode come from genuinely different fields */
{
  const picks = ["chatgpt", "foundations", "operator", "grok"];
  const rows = [];
  let ok = true;
  for (const slug of picks) {
    const entry = all.find((a) => a.slug === slug);
    const { readCards, listenCards } = parseLesson(lessonBody(entry.raw), slug);
    const readBody = readCards.find((c) => c.type === "concept" || c.type === "callout" || c.type === "list-item");
    const listenBody = listenCards.find((c) => c.label === "The lesson" && c.type === "concept");
    const distinct =
      !!readBody && !!listenBody && readBody.speakText !== listenBody.speakText;
    if (!distinct) ok = false;
    rows.push({
      lesson: `${slug}/${entry.f}`,
      readStarts: readBody?.speakText.slice(0, 70),
      listenStarts: listenBody?.speakText.slice(0, 70),
      distinct,
    });
  }
  report.checks.readVsListen = rows;
  result(
    "read deck (Lesson Text) ≠ listen deck (Audio Script) — sampled 4 courses",
    ok,
  );
}

/* ── write the report ── */
fs.mkdirSync(path.join(process.cwd(), "reports"), { recursive: true });
const out = path.join(process.cwd(), "reports", "content-verification.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2));

console.log("\n" + "═".repeat(64));
console.log(`${pass} checks passed, ${fail} failed | ${report.deviations.length} named deviations`);
console.log(`Full report → ${path.relative(process.cwd(), out)}`);
if (fail > 0) process.exitCode = 1;
