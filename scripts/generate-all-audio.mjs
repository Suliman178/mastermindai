// Pre-generates ElevenLabs audio + word-timing for every (non-quiz) lesson card,
// in both voices, and uploads them to the Supabase Storage bucket `lesson-audio`.
// Runs ONCE; afterwards the app serves these files for free.
//
// SAFE TO RE-RUN: it skips any card+voice already in storage, so an interrupted
// run just resumes where it left off — no double spending.
//
// Usage (from the project root):
//   node scripts/generate-all-audio.mjs                     # everything missing
//   node scripts/generate-all-audio.mjs --course chatgpt    # one course
//   node scripts/generate-all-audio.mjs --voice adam        # one voice
//   node scripts/generate-all-audio.mjs --course chatgpt --voice adam --limit 5
//
// Quiz cards are intentionally skipped: their options shuffle per page load, so
// pre-generated audio would read them in the wrong order. They narrate live.

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { loadCards, lessonBody, slugFromFile } from "./_load-cards.mjs";

/* ── env ───────────────────────────────────────────────────────────────── */

const env = {};
for (const raw of fs.readFileSync(".env.local", "utf-8").split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const eq = line.indexOf("=");
  if (eq === -1) continue;
  env[line.slice(0, eq).trim()] = line
    .slice(eq + 1)
    .trim()
    .replace(/^["']|["']$/g, "");
}

const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
const ELEVENLABS_KEY = env.ELEVENLABS_API_KEY;

if (!SUPABASE_URL || !SERVICE_KEY || !ELEVENLABS_KEY) {
  console.error(
    "Missing env in .env.local: need NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ELEVENLABS_API_KEY",
  );
  process.exit(1);
}

const BUCKET = "lesson-audio";
const MODEL_ID = env.ELEVENLABS_MODEL_ID || "eleven_turbo_v2_5";
const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// Must match lib/voices.ts (id + slug) so runtime lookups find these files.
const VOICES = {
  adam: "pNInz6obpgDQGcFmaJgB",
  sarah: "EXAVITQu4vr4xnSDxMaL",
};

/* ── args ──────────────────────────────────────────────────────────────── */

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const courseFilter = flag("--course");
const voiceFilter = flag("--voice");
const limit = flag("--limit") ? parseInt(flag("--limit"), 10) : Infinity;

const courses = courseFilter
  ? [courseFilter]
  : fs
      .readdirSync(path.join(process.cwd(), "content"))
      .filter((d) =>
        fs.statSync(path.join(process.cwd(), "content", d)).isDirectory(),
      );
const voices = voiceFilter
  ? { [voiceFilter]: VOICES[voiceFilter] }
  : VOICES;

if (voiceFilter && !VOICES[voiceFilter]) {
  console.error(`Unknown --voice "${voiceFilter}" (use: adam | sarah)`);
  process.exit(1);
}

/* ── storage helpers ───────────────────────────────────────────────────── */

async function exists(filePath) {
  const dir = path.posix.dirname(filePath);
  const base = path.posix.basename(filePath);
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .list(dir, { search: base, limit: 1 });
  if (error) return false;
  return (data ?? []).some((f) => f.name === base);
}

let generated = 0;
let skipped = 0;
let failed = 0;
let charsUsed = 0;
let done = 0;

async function generateOne(text, voiceName, voiceId, prefix) {
  const audioPath = `${prefix}-${voiceName}.mp3`;
  const timingPath = `${prefix}-${voiceName}-timing.json`;

  if (await exists(audioPath)) {
    skipped++;
    return;
  }

  let res;
  try {
    res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`,
      {
        method: "POST",
        headers: { "xi-api-key": ELEVENLABS_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.3,
            use_speaker_boost: true,
          },
        }),
      },
    );
  } catch (e) {
    console.error(`  ✗ ${audioPath} — network error: ${e.message}`);
    failed++;
    return;
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`  ✗ ${audioPath} — ${res.status}: ${body.slice(0, 120)}`);
    failed++;
    if (res.status === 401 || res.status === 402 || res.status === 429) {
      console.error(
        "\nStopping: quota/auth/limit error. Fix the plan or key, then re-run — finished files are skipped.",
      );
      process.exit(1);
    }
    return;
  }

  const data = await res.json();
  const audio = Buffer.from(data.audio_base64, "base64");

  const up1 = await supabase.storage
    .from(BUCKET)
    .upload(audioPath, audio, { contentType: "audio/mpeg", upsert: true });
  const up2 = await supabase.storage
    .from(BUCKET)
    .upload(timingPath, JSON.stringify(data.alignment), {
      contentType: "application/json",
      upsert: true,
    });
  if (up1.error || up2.error) {
    console.error(`  ✗ upload failed for ${audioPath}: ${(up1.error || up2.error).message}`);
    failed++;
    return;
  }

  charsUsed += text.length;
  generated++;
  console.log(`  ✓ ${audioPath} — ${text.length} chars`);
  await new Promise((r) => setTimeout(r, 400)); // be gentle with the API
}

/* ── main ──────────────────────────────────────────────────────────────── */

const { parseLesson } = await loadCards();

console.log(`Generating into bucket "${BUCKET}"`);
console.log(`Courses: ${courses.join(", ")} | Voices: ${Object.keys(voices).join(", ")}`);
if (limit !== Infinity) console.log(`Limit: ${limit} files`);
console.log("");

outer: for (const course of courses) {
  const dir = path.join(process.cwd(), "content", course);
  if (!fs.existsSync(dir)) continue;

  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const slug = slugFromFile(file);
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    // Narration targets the LISTEN deck (Audio Script) — the storage key
    // includes "listen/" to match the runtime lookup exactly.
    const cards = parseLesson(lessonBody(raw), course).listenCards;
    console.log(`📄 ${course}/${slug} (${cards.length} listen cards)`);

    for (let i = 0; i < cards.length; i++) {
      if (cards[i].type === "quiz") continue; // never cached
      const prefix = `${course}/${slug}/listen/${i}`;
      for (const [voiceName, voiceId] of Object.entries(voices)) {
        await generateOne(cards[i].speakText, voiceName, voiceId, prefix);
        if (++done >= limit) break outer;
      }
    }
  }
}

console.log("\n" + "═".repeat(60));
console.log(
  `DONE — generated ${generated} | skipped ${skipped} | failed ${failed}`,
);
console.log(`Characters used this run: ${charsUsed.toLocaleString()}`);
console.log("═".repeat(60));
if (failed > 0) console.log("\n⚠️  Some files failed — re-run to retry just those.");
