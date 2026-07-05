// Loads the lesson parser (lib/cards.ts) from a plain Node script.
//
// lib/cards.ts is TypeScript and imports "./courseColors" without a file
// extension (required for the Next bundler). Node's loader needs the extension,
// so we copy the two files to a temp dir, add the ".ts" extension to the import,
// and dynamic-import the copy. Node 22+/24 strips the types on the fly — no
// ts-node, no build step, no new dependencies.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

let cached = null;

export async function loadCards() {
  if (cached) return cached;
  const root = process.cwd();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mm-cards-"));

  fs.copyFileSync(
    path.join(root, "lib", "courseColors.ts"),
    path.join(tmp, "courseColors.ts"),
  );
  const cardsSrc = fs
    .readFileSync(path.join(root, "lib", "cards.ts"), "utf-8")
    .replace(/from\s+["']\.\/courseColors["']/, 'from "./courseColors.ts"');
  fs.writeFileSync(path.join(tmp, "cards.ts"), cardsSrc);

  const mod = await import(pathToFileURL(path.join(tmp, "cards.ts")).href);
  cached = mod;
  return mod;
}

// Mirrors lib/lessons.ts getLesson(): the runtime parses cards from the body
// AFTER the "### title" line, with leading blank lines / the first rule dropped.
// The generation script MUST use the same input so cardIndex values line up.
export function lessonBody(raw) {
  const lines = raw.split(/\r?\n/);
  const titleIdx = lines.findIndex((l) => l.startsWith("### "));
  const body = lines.slice(titleIdx >= 0 ? titleIdx + 1 : 0);
  while (body.length && (body[0].trim() === "" || body[0].trim() === "---")) {
    body.shift();
  }
  return body.join("\n");
}

// Mirrors lib/lessons.ts slugFromFile(): drop the tool prefix (e.g. "Claude-")
// but keep "Lesson-", then lowercase — yielding "lesson-01-...".
export function slugFromFile(file) {
  return file
    .replace(/\.md$/i, "")
    .replace(/^[A-Za-z]+-(?=Lesson-)/i, "")
    .toLowerCase();
}
