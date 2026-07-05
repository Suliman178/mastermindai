// Creates the public Supabase Storage bucket `lesson-audio` used for cached
// lesson narration. Idempotent — safe to run more than once.
//
// You can also just do this in the Supabase Dashboard → Storage → New bucket
// (name: lesson-audio, Public: on). This script is the scripted equivalent.
//
// Usage: node scripts/setup-audio-bucket.mjs

import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const raw of fs.readFileSync(".env.local", "utf-8").split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const eq = line.indexOf("=");
  if (eq !== -1) env[line.slice(0, eq).trim()] = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
}

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, serviceKey);
const BUCKET = "lesson-audio";

const { data: buckets } = await supabase.storage.listBuckets();
if (buckets?.some((b) => b.name === BUCKET)) {
  console.log(`Bucket "${BUCKET}" already exists. Nothing to do.`);
  process.exit(0);
}

const { error } = await supabase.storage.createBucket(BUCKET, {
  public: true,
  // mp3s are small; cap object size generously.
  fileSizeLimit: "10MB",
  allowedMimeTypes: ["audio/mpeg", "application/json"],
});

if (error) {
  console.error(`Failed to create bucket: ${error.message}`);
  process.exit(1);
}
console.log(`✓ Created public bucket "${BUCKET}".`);
