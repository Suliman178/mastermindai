import { NextResponse } from "next/server";
import { VOICES } from "@/lib/voices";

export const runtime = "nodejs";

// Only our narrator voices may be requested — keeps the API key from being used
// as an open text-to-speech proxy.
const ALLOWED_VOICE_IDS = new Set(Object.values(VOICES).map((v) => v.id));

// Keep each request small: protects the (tiny) free-tier character quota and
// avoids long synthesis. Cards are already split to ~350 words upstream.
const MAX_CHARS = 2500;

const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || "eleven_turbo_v2_5";

// Public base URL for pre-generated lesson audio (Supabase Storage bucket
// `lesson-audio`). When a card's audio already exists here we serve it for free.
const STORAGE_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/lesson-audio`
  : null;

/** Strip markdown / emoji / dividers so the narrator reads clean prose. */
function cleanForSpeech(text: string): string {
  return (
    text
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`([^`]+)`/g, "$1")
      // images, then links → keep the visible label
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      // headings + bold/italic markers
      .replace(/^\s*#{1,6}\s+/gm, "")
      .replace(/\*{1,3}([^*]+?)\*{1,3}/g, "$1")
      // HTML tags
      .replace(/<[^>]+>/g, "")
      // astral-plane emoji (surrogate pairs) — ES5-safe, no /u flag needed
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "")
      // BMP bullet, arrows, technical, dingbats (✅❌➡), misc symbols, VS-16
      .replace(/[•←-➿⬀-⯿️]/g, "")
      // lines that are only a divider rule (dashes, *, _, box-drawing)
      .replace(/^\s*[-*_─-╿]{3,}\s*$/gm, "")
      // whitespace tidy-up
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

/** Trim to the limit at a sentence boundary so we never cut a word in half. */
function limitText(text: string): string {
  if (text.length <= MAX_CHARS) return text;
  console.warn(`[tts] card text ${text.length} chars > ${MAX_CHARS}, truncating`);
  const slice = text.slice(0, MAX_CHARS);
  const lastStop = Math.max(
    slice.lastIndexOf(". "),
    slice.lastIndexOf("! "),
    slice.lastIndexOf("? "),
  );
  return lastStop > MAX_CHARS * 0.7 ? slice.slice(0, lastStop + 1) : slice;
}

/** Map an ElevenLabs error response to a short, student-friendly message. */
function describeUpstreamError(status: number, body: string): string {
  let code = "";
  let message = "";
  try {
    const detail = JSON.parse(body)?.detail;
    code = detail?.code || detail?.status || "";
    message = detail?.message || "";
  } catch {
    /* non-JSON body */
  }
  if (code === "quota_exceeded" || /quota/i.test(message))
    return "Monthly voice quota reached.";
  if (code === "paid_plan_required" || status === 402)
    return "This voice needs a paid ElevenLabs plan.";
  if (code === "detected_unusual_activity")
    return "ElevenLabs blocked this request (free-tier abuse check).";
  if (status === 401) return "Voice service rejected the API key.";
  return "Voice generation failed.";
}

export async function POST(request: Request) {
  let text = "";
  let voiceId = "";
  let course: string | undefined;
  let lessonSlug: string | undefined;
  let deck: string | undefined;
  let voiceSlug: string | undefined;
  let cardIndex: unknown;
  try {
    ({ text, voiceId, course, lessonSlug, deck, cardIndex, voiceSlug } =
      await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!text || !voiceId) {
    return NextResponse.json({ error: "Missing text or voiceId" }, { status: 400 });
  }
  if (!ALLOWED_VOICE_IDS.has(voiceId)) {
    return NextResponse.json({ error: "Unknown voice." }, { status: 400 });
  }

  // 1) Cache first — serve pre-generated audio from public storage if present.
  // This works even with no ElevenLabs key / exhausted quota, which is the point.
  // Keyed by deck ("listen" = Audio Script narration) so indices never collide.
  if (
    STORAGE_BASE &&
    course &&
    lessonSlug &&
    deck === "listen" &&
    voiceSlug &&
    Number.isInteger(cardIndex)
  ) {
    const prefix = `${STORAGE_BASE}/${encodeURIComponent(course)}/${encodeURIComponent(
      lessonSlug,
    )}/${deck}/${cardIndex}-${voiceSlug}`;
    try {
      const timing = await fetch(`${prefix}-timing.json`, { cache: "no-store" });
      if (timing.ok) {
        const alignment = await timing.json();
        return NextResponse.json({
          cached: true,
          audioUrl: `${prefix}.mp3`,
          alignment,
        });
      }
    } catch {
      /* fall through to live generation */
    }
  }

  // 2) Live generation — requires the API key.
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.warn("[tts] ELEVENLABS_API_KEY is not set in the environment");
    return NextResponse.json(
      { error: "Narration isn’t configured yet (no ELEVENLABS_API_KEY)." },
      { status: 503 },
    );
  }

  const cleanText = limitText(cleanForSpeech(text));
  if (!cleanText) {
    return NextResponse.json({ error: "Nothing to speak." }, { status: 400 });
  }

  let response: Response;
  try {
    response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          text: cleanText,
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
    console.error("[tts] network error", e);
    return NextResponse.json(
      { error: "Could not reach the voice service." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    console.error("[tts] ElevenLabs error", response.status, body);
    return NextResponse.json(
      { error: describeUpstreamError(response.status, body) },
      { status: response.status },
    );
  }

  const data = await response.json();
  // data.audio_base64 — mp3 audio
  // data.alignment.{characters, character_start_times_seconds, character_end_times_seconds}
  return NextResponse.json({
    audioBase64: data.audio_base64,
    alignment: data.alignment,
  });
}
