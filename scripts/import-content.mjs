// Content ingestion pipeline: the 13-course lesson library → content/{slug}/.
//
// Properties (deliberate, per the integration brief):
//   • VERBATIM copy — file bytes are never transformed, so nothing can be
//     truncated or garbled. Only the filename is canonicalized.
//   • VALIDATED — every file is checked against the locked 8-part structure
//     with the real parser; every deviation is a named line in the report,
//     never a silently skipped record.
//   • IDEMPOTENT — unchanged files (sha256) are skipped; re-running is free.
//   • SINGLE-LESSON updates — `--course chatgpt --lesson 82` refreshes one
//     file without touching anything else.
//   • --prune lists and (with --apply) removes target files that are no longer
//     in the source, so replaced catalogs don't leave stale lessons behind.
//
// Usage (from the project root):
//   node scripts/import-content.mjs --source "<path to 13 AI>"                 # DRY RUN
//   node scripts/import-content.mjs --source "<path>" --apply --prune          # full import
//   node scripts/import-content.mjs --source "<path>" --course chatgpt --lesson 82 --apply

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadCards, lessonBody } from "./_load-cards.mjs";

/* ── args ──────────────────────────────────────────────────────────────── */

const args = process.argv.slice(2);
const flag = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const APPLY = args.includes("--apply");
const PRUNE = args.includes("--prune");
const SOURCE = flag("--source");
const COURSE_FILTER = flag("--course");
const LESSON_FILTER = flag("--lesson") ? parseInt(flag("--lesson"), 10) : null;

if (!SOURCE || !fs.existsSync(SOURCE)) {
  console.error('Missing/invalid --source "path to the 13 AI content library"');
  process.exit(1);
}

/* ── the catalog ───────────────────────────────────────────────────────── */

// Source folder → platform course slug. The first four keep their original
// slugs so existing purchases and progress rows stay valid.
const FOLDER_MAP = {
  "ChatGPT-Mastery": "chatgpt",
  "Claude-Mastery": "claude",
  "Gemini-Mastery": "gemini",
  "Midjourney-Mastery": "midjourney",
  "AI-Video-Mastery": "ai-video",
  "Grok-Mastery": "grok",
  "Perplexity-Mastery": "perplexity",
  "OpenWeight-Mastery": "openweight",
  "Replit-Mastery": "replit",
  "Lovable-Mastery": "lovable",
  "Cursor-Mastery": "cursor",
  "AI-University-Foundations": "foundations",
  "Applied-AI-Operator": "operator",
};

const { parseLesson } = await loadCards();

/* ── validation ────────────────────────────────────────────────────────── */

const REQUIRED_SECTIONS = [
  ["goal", /^##\s+.*goal/im],
  ["lesson text", /^##\s+.*lesson text/im],
  ["audio script", /^##\s+.*audio script/im],
  ["visual guide", /^##\s+.*visual guide/im],
  ["exercise", /^##\s+.*exercise/im],
  ["quiz", /^##\s+.*quiz/im],
  ["key takeaways", /^##\s+.*takeaway/im],
];
const ENDING_RE =
  /^##\s+.*(next lesson|next module|preview|looking ahead|complete)/im;

function sectionText(raw, re) {
  const lines = raw.split(/\r?\n/);
  const start = lines.findIndex((l) => re.test(l));
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return lines.slice(start + 1, end).join("\n").trim();
}

/** Validate one source file. Returns { errors: [], warnings: [] }. */
function validate(raw, slug) {
  const errors = [];
  const warnings = [];

  for (const [name, re] of REQUIRED_SECTIONS) {
    if (!re.test(raw)) errors.push(`missing section: ${name}`);
  }
  if (!ENDING_RE.test(raw)) warnings.push("no ending section (next/complete)");

  const lessonText = sectionText(raw, /^##\s+.*lesson text/im);
  const audioScript = sectionText(raw, /^##\s+.*audio script/im);
  if (lessonText !== null && lessonText.length < 200)
    errors.push(`lesson text suspiciously short (${lessonText.length} chars)`);
  if (audioScript !== null && audioScript.length < 200)
    errors.push(`audio script suspiciously short (${audioScript.length} chars)`);

  // Quiz shape: 7 questions × 4 options × exactly one ✅.
  const quiz = sectionText(raw, /^##\s+.*quiz/im) ?? "";
  const questions = quiz.split(/^\*\*Question\s*\d+/im).slice(1);
  if (questions.length !== 7)
    warnings.push(`quiz has ${questions.length} questions (expected 7)`);
  questions.forEach((q, qi) => {
    const opts = q.split(/\r?\n/).filter((l) => /^\s*-\s*[A-D]\)/.test(l));
    if (opts.length !== 4)
      errors.push(`Q${qi + 1}: ${opts.length} options (expected 4)`);
    const marked = opts.filter((l) => l.includes("✅")).length;
    if (marked !== 1)
      errors.push(`Q${qi + 1}: ${marked} correct markers (expected exactly 1)`);
  });

  // The real parser must produce both decks.
  try {
    const { readCards, listenCards } = parseLesson(lessonBody(raw), slug);
    if (readCards.length < 5)
      errors.push(`read deck only ${readCards.length} cards`);
    if (listenCards.length < 3)
      errors.push(`listen deck only ${listenCards.length} cards`);
  } catch (e) {
    errors.push(`parser threw: ${e.message}`);
  }

  return { errors, warnings };
}

/* ── import ────────────────────────────────────────────────────────────── */

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const canonicalName = (file) => file.replace(/^.*?(?=Lesson-\d)/i, "");
const lessonNum = (file) => {
  const m = file.match(/Lesson-0*(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
};

const report = {
  ranAt: new Date().toISOString(),
  mode: APPLY ? "apply" : "dry-run",
  source: SOURCE,
  courses: {},
  totals: { added: 0, updated: 0, unchanged: 0, pruned: 0, errors: 0, warnings: 0 },
};

console.log(APPLY ? "✏️  APPLY — importing into content/\n" : "🔍 DRY RUN — nothing written (use --apply)\n");

for (const [folder, slug] of Object.entries(FOLDER_MAP)) {
  if (COURSE_FILTER && slug !== COURSE_FILTER) continue;
  const srcDir = path.join(SOURCE, folder);
  if (!fs.existsSync(srcDir)) {
    console.error(`✗ source folder missing: ${folder}`);
    report.courses[slug] = { error: "source folder missing" };
    report.totals.errors++;
    continue;
  }

  const tgtDir = path.join(process.cwd(), "content", slug);
  if (APPLY) fs.mkdirSync(tgtDir, { recursive: true });

  const entry = {
    folder,
    files: 0,
    added: [],
    updated: [],
    unchanged: 0,
    pruned: [],
    errors: [],
    warnings: [],
  };
  const produced = new Set();

  const srcFiles = fs.readdirSync(srcDir).filter((f) => f.endsWith(".md"));
  // Canonical-name collision check (two files mapping to the same target).
  const seen = new Map();

  for (const file of srcFiles) {
    const num = lessonNum(file);
    if (LESSON_FILTER !== null && num !== LESSON_FILTER) continue;
    entry.files++;

    const target = canonicalName(file);
    if (seen.has(target)) {
      entry.errors.push(`${file}: canonical name collides with ${seen.get(target)}`);
      continue;
    }
    seen.set(target, file);
    produced.add(target);

    const raw = fs.readFileSync(path.join(srcDir, file));
    const { errors, warnings } = validate(raw.toString("utf-8"), slug);
    for (const e of errors) entry.errors.push(`${target}: ${e}`);
    for (const w of warnings) entry.warnings.push(`${target}: ${w}`);

    const tgtPath = path.join(tgtDir, target);
    if (fs.existsSync(tgtPath) && sha(fs.readFileSync(tgtPath)) === sha(raw)) {
      entry.unchanged++;
    } else if (fs.existsSync(tgtPath)) {
      entry.updated.push(target);
      if (APPLY) fs.writeFileSync(tgtPath, raw);
    } else {
      entry.added.push(target);
      if (APPLY) fs.writeFileSync(tgtPath, raw);
    }
  }

  // Prune stale target files (only meaningful on full-course runs).
  if (PRUNE && LESSON_FILTER === null && fs.existsSync(tgtDir)) {
    for (const f of fs.readdirSync(tgtDir).filter((x) => x.endsWith(".md"))) {
      if (!produced.has(f)) {
        entry.pruned.push(f);
        if (APPLY) fs.unlinkSync(path.join(tgtDir, f));
      }
    }
  }

  report.courses[slug] = entry;
  report.totals.added += entry.added.length;
  report.totals.updated += entry.updated.length;
  report.totals.unchanged += entry.unchanged;
  report.totals.pruned += entry.pruned.length;
  report.totals.errors += entry.errors.length;
  report.totals.warnings += entry.warnings.length;

  console.log(
    `${slug.padEnd(12)} ${String(entry.files).padStart(3)} files | +${entry.added.length} added, ~${entry.updated.length} updated, =${entry.unchanged} unchanged, -${entry.pruned.length} pruned | ${entry.errors.length} errors, ${entry.warnings.length} warnings`,
  );
  for (const e of entry.errors) console.log(`   ✗ ${e}`);
  for (const w of entry.warnings) console.log(`   ⚠ ${w}`);
}

fs.mkdirSync(path.join(process.cwd(), "reports"), { recursive: true });
const out = path.join(process.cwd(), "reports", "import-report.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2));

const t = report.totals;
console.log("\n" + "═".repeat(64));
console.log(
  `${report.mode.toUpperCase()} — +${t.added} added, ~${t.updated} updated, =${t.unchanged} unchanged, -${t.pruned} pruned`,
);
console.log(`Errors: ${t.errors} | Warnings: ${t.warnings}`);
console.log(`Full report → ${path.relative(process.cwd(), out)}`);
console.log("Next: node scripts/verify-content.mjs --source \"" + SOURCE + "\"");
if (t.errors > 0) process.exitCode = 1;
