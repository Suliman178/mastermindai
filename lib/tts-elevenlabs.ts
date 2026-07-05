// Client-side ElevenLabs narration engine for the lesson card player.
// Calls our /api/tts route, turns the returned audio into a playable URL, and
// converts ElevenLabs' character-level timestamps into word-level timings the
// player uses to highlight the word currently being spoken.

export interface WordTiming {
  word: string;
  startTime: number; // seconds
  endTime: number; // seconds
}

export interface TTSResult {
  audioUrl: string;
  wordTimings: WordTiming[];
}

interface Alignment {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

// Walk the character-level alignment and group it into spoken words. Working
// from the alignment (rather than the text we sent) keeps timings correct even
// though the server strips markdown before synthesis.
function alignmentToWordTimings(a: Alignment): WordTiming[] {
  const chars = a.characters ?? [];
  const starts = a.character_start_times_seconds ?? [];
  const ends = a.character_end_times_seconds ?? [];
  const timings: WordTiming[] = [];
  const isSpace = (c: string) => /\s/.test(c);

  let i = 0;
  const n = chars.length;
  while (i < n) {
    while (i < n && isSpace(chars[i])) i++;
    if (i >= n) break;
    const startChar = i;
    let word = "";
    while (i < n && !isSpace(chars[i])) {
      word += chars[i];
      i++;
    }
    const endChar = i - 1;
    const startTime = starts[startChar] ?? timings.at(-1)?.endTime ?? 0;
    const endTime = ends[endChar] ?? startTime + 0.25;
    timings.push({ word, startTime, endTime });
  }
  return timings;
}

function base64ToBlobUrl(base64: string, type = "audio/mpeg"): string {
  const bytes = atob(base64);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
  return URL.createObjectURL(new Blob([arr], { type }));
}

// Identifies a card so the route can look up its pre-generated audio in storage.
export interface SpeechContext {
  course: string;
  lessonSlug: string;
  /** Which deck the index refers to — narration uses the Audio Script deck. */
  deck: "listen";
  cardIndex: number;
  voiceSlug: string;
}

// Re-visiting a card (Previous / Next) should not re-spend characters or wait
// again, so cache per (voice + text) for the life of the page.
const cache = new Map<string, TTSResult>();

export async function generateSpeech(
  text: string,
  voiceId: string,
  context?: SpeechContext,
): Promise<TTSResult> {
  const key = `${voiceId}::${text}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const response = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voiceId, ...context }),
  });

  if (!response.ok) {
    let message = "TTS generation failed";
    try {
      const body = await response.json();
      if (body?.error) message = body.error;
    } catch {
      /* keep default */
    }
    throw new Error(message);
  }

  const data = await response.json();
  const result: TTSResult = {
    // Cached responses point at a public storage URL; live ones return base64.
    audioUrl: data.cached ? data.audioUrl : base64ToBlobUrl(data.audioBase64),
    wordTimings: alignmentToWordTimings(data.alignment),
  };
  cache.set(key, result);
  return result;
}

/** Index of the word being spoken at time `t`, or -1 before the first word. */
export function wordIndexAtTime(timings: WordTiming[], t: number): number {
  if (!timings.length) return -1;
  let idx = -1;
  // timings are sorted by startTime; small arrays, linear scan is fine.
  for (let i = 0; i < timings.length; i++) {
    if (t >= timings[i].startTime) idx = i;
    else break;
  }
  return idx;
}
