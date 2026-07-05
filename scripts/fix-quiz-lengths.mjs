// Rewrites the WRONG quiz options across all lesson files so every option is a
// similar length/detail to the correct one — removing the "longest answer is
// the right one" tell.
//
// Zero dependencies: plain Node (built-in fetch), no SDK, no ts-node. It reads
// ANTHROPIC_API_KEY from the environment or .env.local and calls the Anthropic
// Messages API directly.
//
// Usage (from the project root):
//   node scripts/fix-quiz-lengths.mjs            # DRY RUN (default) — writes nothing
//   node scripts/fix-quiz-lengths.mjs --apply    # writes the changes to the .md files
//
// After a dry run, review scripts/quiz-fixes-proposed.json, then re-run with
// --apply. Always `git diff` afterwards.

import fs from "node:fs";
import path from "node:path";

const APPLY = process.argv.includes("--apply");
const MODEL = process.env.QUIZ_FIX_MODEL || "claude-sonnet-4-6";
const COURSES = ["chatgpt", "claude", "midjourney", "gemini"];
const IMBALANCE_RATIO = 0.65; // flag a question when avg wrong < 65% of correct

/* ── env ───────────────────────────────────────────────────────────────── */

function loadEnvLocal() {
  const file = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(file)) return;
  for (const raw of fs.readFileSync(file, "utf-8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (key && !(key in process.env)) process.env[key] = val;
  }
}

loadEnvLocal();
const API_KEY = process.env.ANTHROPIC_API_KEY;

/* ── parsing ───────────────────────────────────────────────────────────── */

const QUESTION_RE = /^\s*\*\*\s*Question\s*(\d+)\s*:?\s*\*\*\s*(.*)$/i;
const OPTION_RE = /^\s*-\s*([A-Da-d])\)\s*(.*)$/;

const wordCount = (t) => t.split(/\s+/).filter(Boolean).length;

/** Find quiz questions in a file, returning option line indices for rewriting. */
function findQuestions(lines) {
  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    const qm = lines[i].match(QUESTION_RE);
    if (!qm) continue;

    const options = [];
    for (let j = i + 1; j < lines.length; j++) {
      if (QUESTION_RE.test(lines[j])) break;
      if (/^\s*##\s/.test(lines[j])) break; // next section heading
      const om = lines[j].match(OPTION_RE);
      if (om) {
        const rawText = om[2];
        options.push({
          lineIndex: j,
          letter: om[1].toUpperCase(),
          text: rawText.replace(/✅/g, "").trim(),
          correct: /✅/.test(rawText),
        });
      }
      if (options.length >= 4 && !OPTION_RE.test(lines[j + 1] || "")) break;
    }

    if (options.length === 4 && options.filter((o) => o.correct).length === 1) {
      questions.push({ questionText: qm[2].trim(), options });
    }
  }
  return questions;
}

/* ── rewrite via Anthropic API ─────────────────────────────────────────── */

async function rewriteWrongAnswers(questionText, correct, wrongs) {
  const target = wordCount(correct.text);
  const prompt = `Rewrite these 3 wrong quiz answer options so each is ${Math.max(
    6,
    target - 5,
  )}-${target + 5} words long, matching the detail level and style of the correct answer. Keep each one clearly INCORRECT for the question but plausible-sounding. Do not use giveaway words like "wrongly", "incorrectly", or "falsely".

Question: ${questionText}

Correct answer (reference only — do NOT reuse its meaning):
${correct.text}

Wrong answers to rewrite:
1. ${wrongs[0].text}
2. ${wrongs[1].text}
3. ${wrongs[2].text}

Return ONLY the 3 rewritten answers, one per line, numbered "1.", "2.", "3.". No preamble, no extra text.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Anthropic API ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  const text = (data.content || []).map((b) => b.text || "").join("\n");
  const rewritten = text
    .split(/\r?\n/)
    .map((l) => l.match(/^\s*\d+[.)]\s*(.+)$/))
    .filter(Boolean)
    .map((m) => m[1].replace(/✅/g, "").trim());
  return rewritten.length === 3 ? rewritten : null;
}

/* ── main ──────────────────────────────────────────────────────────────── */

async function main() {
  console.log(
    APPLY
      ? "✏️  APPLY MODE — files WILL be modified\n"
      : "🔍 DRY RUN — no files will be changed (use --apply to write)\n",
  );

  if (!API_KEY) {
    console.error(
      "✗ ANTHROPIC_API_KEY is not set.\n" +
        "  Add it to .env.local (ANTHROPIC_API_KEY=sk-ant-...) or export it,\n" +
        "  then re-run. Get a key at https://console.anthropic.com.\n",
    );
    process.exit(1);
  }

  const proposed = [];
  let scanned = 0;

  for (const course of COURSES) {
    const dir = path.join(process.cwd(), "content", course);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const filePath = path.join(dir, file);
      const lines = fs.readFileSync(filePath, "utf-8").split(/\r?\n/);
      let fileChanged = false;

      for (const q of findQuestions(lines)) {
        scanned++;
        const correct = q.options.find((o) => o.correct);
        const wrongs = q.options.filter((o) => !o.correct);
        const avgWrong =
          wrongs.reduce((s, o) => s + wordCount(o.text), 0) / wrongs.length;
        if (avgWrong >= wordCount(correct.text) * IMBALANCE_RATIO) continue;

        let rewrites;
        try {
          rewrites = await rewriteWrongAnswers(q.questionText, correct, wrongs);
        } catch (e) {
          console.error(`  ! ${file}: ${e.message}`);
          continue;
        }
        if (!rewrites) {
          console.error(`  ! ${file}: model did not return 3 lines, skipping`);
          continue;
        }

        proposed.push({
          file: `${course}/${file}`,
          question: q.questionText,
          correct: correct.text,
          changes: wrongs.map((w, k) => ({
            letter: w.letter,
            before: w.text,
            after: rewrites[k],
          })),
        });

        console.log(`📄 ${course}/${file}`);
        console.log(`   Q: ${q.questionText.slice(0, 72)}`);
        console.log(`   ✅ ${correct.letter}) ${correct.text.slice(0, 64)}…`);
        wrongs.forEach((w, k) => {
          console.log(`   ❌ ${w.letter}) before: ${w.text}`);
          console.log(`   ✨ ${w.letter}) after:  ${rewrites[k]}`);
          lines[w.lineIndex] = `- ${w.letter}) ${rewrites[k]}`;
        });
        console.log("");
        fileChanged = true;
      }

      if (fileChanged && APPLY) {
        fs.writeFileSync(filePath, lines.join("\n"), "utf-8");
      }
    }
  }

  // Record proposals for review (safe in dry run — not a content file).
  const outPath = path.join(process.cwd(), "scripts", "quiz-fixes-proposed.json");
  fs.writeFileSync(outPath, JSON.stringify(proposed, null, 2), "utf-8");

  console.log("=".repeat(60));
  console.log(
    `Scanned ${scanned} questions · ${proposed.length} need rebalancing.`,
  );
  console.log(`Full proposal written to scripts/quiz-fixes-proposed.json`);
  if (!APPLY) {
    console.log(
      "\nThis was a DRY RUN — nothing changed. If the rewrites look good:\n" +
        "  node scripts/fix-quiz-lengths.mjs --apply\n" +
        "then review with `git diff content/`.",
    );
  } else {
    console.log(`\n✅ Applied ${proposed.length} rebalanced questions.`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
