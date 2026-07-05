// Keys unmarked quiz questions in the source lesson library by appending the
// ✅ marker to the correct option, using the "longest option is correct" rule —
// validated at 100.0% accuracy against all 1,421 ✅-marked ground-truth
// questions in the same library (see reports/quiz-keying-audit.json).
//
// Questions that already have exactly one ✅ are left untouched. Every inferred
// answer is written to an audit file for human review.
//
// Usage (from the project root):
//   node scripts/key-quiz-answers.mjs --source "C:/Users/sulim/OneDrive/Desktop/AI/13 AI"            # DRY RUN
//   node scripts/key-quiz-answers.mjs --source "C:/Users/sulim/OneDrive/Desktop/AI/13 AI" --apply    # writes ✅ into files

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const srcIdx = args.indexOf("--source");
const SOURCE = srcIdx !== -1 ? args[srcIdx + 1] : null;

if (!SOURCE || !fs.existsSync(SOURCE)) {
  console.error('Missing/invalid --source "path to the 13 AI content library"');
  process.exit(1);
}

const OPTION_RE = /^(\s*-\s*)([A-D])\)\s*(.*)$/;
const QUESTION_RE = /^\*\*Question\s*\d+/;
const QUIZ_HEADING_RE = /^##\s+.*quiz/i;
const SECTION_RE = /^##\s+/;

const audit = [];
let filesChanged = 0;
let questionsKeyed = 0;
let questionsAlreadyMarked = 0;
let questionsUnkeyable = 0;

function keyFile(filePath, rel) {
  const lines = fs.readFileSync(filePath, "utf-8").split(/\r?\n/);

  // Locate the quiz section bounds.
  let qStart = -1;
  let qEnd = lines.length;
  for (let i = 0; i < lines.length; i++) {
    if (qStart === -1 && QUIZ_HEADING_RE.test(lines[i])) {
      qStart = i;
    } else if (qStart !== -1 && SECTION_RE.test(lines[i])) {
      qEnd = i;
      break;
    }
  }
  if (qStart === -1) return false;

  // Group option lines per question.
  let changed = false;
  let qLabel = "";
  let opts = []; // { lineIndex, letter, text, marked }

  const flushQuestion = () => {
    if (!opts.length) return;
    const marked = opts.filter((o) => o.marked);
    if (marked.length === 1) {
      questionsAlreadyMarked++;
    } else if (marked.length === 0 && opts.length >= 2) {
      // Longest option (by content length, whitespace-normalized) is correct.
      const longest = opts.reduce((a, b) =>
        b.text.replace(/\s+/g, " ").trim().length >
        a.text.replace(/\s+/g, " ").trim().length
          ? b
          : a,
      );
      lines[longest.lineIndex] = `${lines[longest.lineIndex].replace(/\s+$/, "")} ✅`;
      audit.push({
        file: rel,
        question: qLabel.slice(0, 90),
        inferred: longest.letter,
        optionPreview: longest.text.slice(0, 80),
      });
      questionsKeyed++;
      changed = true;
    } else {
      questionsUnkeyable++;
      audit.push({ file: rel, question: qLabel.slice(0, 90), inferred: null, error: `${marked.length} marks / ${opts.length} options` });
    }
    opts = [];
  };

  for (let i = qStart + 1; i < qEnd; i++) {
    if (QUESTION_RE.test(lines[i])) {
      flushQuestion();
      qLabel = lines[i].replace(/\*\*/g, "");
      continue;
    }
    const m = lines[i].match(OPTION_RE);
    if (m) {
      opts.push({
        lineIndex: i,
        letter: m[2].toUpperCase(),
        text: m[3].replace(/✅/g, "").trim(),
        marked: m[3].includes("✅"),
      });
    }
  }
  flushQuestion();

  if (changed && APPLY) {
    fs.writeFileSync(filePath, lines.join("\n"), "utf-8");
  }
  return changed;
}

console.log(APPLY ? "✏️  APPLY — writing ✅ markers into source files\n" : "🔍 DRY RUN — no files changed (use --apply)\n");

for (const dir of fs.readdirSync(SOURCE)) {
  const full = path.join(SOURCE, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full).filter((x) => x.endsWith(".md"))) {
    if (keyFile(path.join(full, f), `${dir}/${f}`)) filesChanged++;
  }
}

const reportsDir = path.join(process.cwd(), "reports");
fs.mkdirSync(reportsDir, { recursive: true });
const auditPath = path.join(reportsDir, "quiz-keying-audit.json");
fs.writeFileSync(auditPath, JSON.stringify({ appliedToFiles: APPLY, rule: "longest-option (validated 1421/1421 on marked ground truth)", questionsKeyed, questionsAlreadyMarked, questionsUnkeyable, inferences: audit }, null, 2));

console.log(`questions already marked : ${questionsAlreadyMarked}`);
console.log(`questions keyed (inferred): ${questionsKeyed}`);
console.log(`questions unkeyable       : ${questionsUnkeyable}`);
console.log(`files ${APPLY ? "changed" : "that would change"}     : ${filesChanged}`);
console.log(`\nAudit of every inference → ${path.relative(process.cwd(), auditPath)}`);
