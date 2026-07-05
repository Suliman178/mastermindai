// Estimates how many ElevenLabs characters pre-generating every card's audio
// (in both voices) would cost. Spends NOTHING — it only counts characters in
// the real lesson content.
//
// Usage: node scripts/estimate-audio-cost.mjs

import fs from "node:fs";
import path from "node:path";
import { loadCards, lessonBody } from "./_load-cards.mjs";

// Every course folder under content/ — no hardcoded list to fall out of date.
const COURSES = fs
  .readdirSync(path.join(process.cwd(), "content"))
  .filter((d) => fs.statSync(path.join(process.cwd(), "content", d)).isDirectory());
const VOICES = 2; // Adam + Sarah

const { parseLesson } = await loadCards();

let totalCards = 0;
let totalChars = 0;
const perCourse = {};

for (const course of COURSES) {
  const dir = path.join(process.cwd(), "content", course);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

  let cards = 0;
  let chars = 0;
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    // Narration targets the LISTEN deck (Audio Script). Quiz cards shuffle per
    // load and aren't cached, so exclude them — they won't be pre-generated.
    for (const card of parseLesson(lessonBody(raw), course).listenCards) {
      if (card.type === "quiz") continue;
      cards++;
      chars += card.speakText.length;
    }
  }
  perCourse[course] = { files: files.length, cards, chars };
  totalCards += cards;
  totalChars += chars;
}

const fmt = (n) => n.toLocaleString("en-US");
const line = "─".repeat(64);

console.log("═".repeat(64));
console.log("AUDIO GENERATION COST ESTIMATE  (0 spent — counting only)");
console.log("═".repeat(64));
console.log(
  `${"course".padEnd(12)}${"lessons".padStart(9)}${"cards".padStart(8)}${"chars/voice".padStart(16)}`,
);
console.log(line);
for (const [course, s] of Object.entries(perCourse)) {
  console.log(
    `${course.padEnd(12)}${String(s.files).padStart(9)}${String(s.cards).padStart(8)}${fmt(s.chars).padStart(16)}`,
  );
}
console.log(line);
console.log(`TOTAL cards (1 voice):          ${fmt(totalCards)}`);
console.log(`TOTAL characters (1 voice):     ${fmt(totalChars)}`);
console.log(`TOTAL characters (× 2 voices):  ${fmt(totalChars * VOICES)}`);
console.log(`TOTAL audio files to generate:  ${fmt(totalCards * VOICES)}  (mp3 + timing.json each)`);
console.log("═".repeat(64));
console.log(
  "\nCompare the × 2 character total against https://elevenlabs.io/pricing\n" +
    "to choose a plan BEFORE running scripts/generate-all-audio.mjs.\n" +
    "No API calls were made — $0 spent.",
);
