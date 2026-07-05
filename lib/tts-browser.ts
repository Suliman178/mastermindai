// Browser SpeechSynthesis fallback for lesson narration. Used when ElevenLabs
// is unavailable (quota spent, paid-only voice, no key, or offline) so "Read it
// to me" still works for free.
//
// Word highlighting is driven by `onboundary` where the browser supports it.
// Some Windows (SAPI) voices never fire word boundaries, so we also run a
// time-based estimator that advances the word index until/unless real boundary
// events arrive — then it stands down.

import type { VoiceKey } from "./voices";

export function browserTtsSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export interface BrowserSpeech {
  pause(): void;
  resume(): void;
  stop(): void;
}

interface Handlers {
  onStart?: () => void;
  /** Index of the word currently being spoken (0-based). */
  onWord?: (index: number) => void;
  /** Fires only on natural completion, never on an explicit stop(). */
  onEnd?: () => void;
}

// Rough pace (ms per word) for the estimator. ~3.6 words/sec — calibrated to
// real device-voice speech so the highlight keeps up with the audio.
const ESTIMATE_MS_PER_WORD = 280;
// Estimator tick — fine-grained so the highlight advances smoothly and fills the
// gaps between (often sparse) boundary events.
const ESTIMATE_TICK_MS = 50;

function pickVoice(
  voices: SpeechSynthesisVoice[],
  gender: VoiceKey,
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  const en = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  const pool = en.length ? en : voices;
  const female = [
    "female",
    "samantha",
    "victoria",
    "karen",
    "moira",
    "tessa",
    "fiona",
    "serena",
    "susan",
    "zira",
    "alice",
    "sarah",
    "google uk english female",
  ];
  const male = [
    "male",
    "daniel",
    "alex",
    "fred",
    "david",
    "mark",
    "george",
    "oliver",
    "thomas",
    "google uk english male",
  ];
  const hints = gender === "female" ? female : male;
  return (
    pool.find((v) => hints.some((h) => v.name.toLowerCase().includes(h))) ?? pool[0]
  );
}

/** Start char offset of each whitespace-delimited word — matches how the card
 *  highlighter splits text, so an `onboundary` charIndex maps to a word index. */
export function wordCharOffsets(text: string): number[] {
  const offsets: number[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) offsets.push(m.index);
  return offsets;
}

/** Index of the word whose text contains `charIndex`. */
export function wordIndexForChar(offsets: number[], charIndex: number): number {
  let idx = -1;
  for (let i = 0; i < offsets.length; i++) {
    if (offsets[i] <= charIndex) idx = i;
    else break;
  }
  return idx;
}

/**
 * Speak `text` with the browser's voice. Returns a handle for pause/resume/stop,
 * or null if the browser can't synthesize speech.
 */
export function speakWithBrowser(
  text: string,
  gender: VoiceKey,
  handlers: Handlers,
): BrowserSpeech | null {
  if (!browserTtsSupported() || !text.trim()) return null;

  const synth = window.speechSynthesis;
  synth.cancel(); // clear anything still queued

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;
  utterance.lang = "en-US";

  const voice = pickVoice(synth.getVoices(), gender);
  if (voice) utterance.voice = voice;

  const offsets = wordCharOffsets(text);
  const wordCount = offsets.length;

  let stopped = false;
  let boundarySeen = false;
  let startTime = 0;
  let lastBoundaryIndex = 0;
  let lastBoundaryElapsed = 0; // active ms elapsed when the last boundary fired
  // Explicit pause tracking — `synth.paused` is unreliable on Windows, so we
  // never read it; we measure paused time ourselves.
  let isPaused = false;
  let pauseStart = 0;
  let pausedTotal = 0;
  let keepAlive: ReturnType<typeof setInterval> | null = null;
  let estimate: ReturnType<typeof setInterval> | null = null;

  // Active (non-paused) milliseconds since speech started.
  const activeElapsed = () => {
    const paused = pausedTotal + (isPaused ? Date.now() - pauseStart : 0);
    return Date.now() - startTime - paused;
  };

  const clearTimers = () => {
    if (keepAlive) {
      clearInterval(keepAlive);
      keepAlive = null;
    }
    if (estimate) {
      clearInterval(estimate);
      estimate = null;
    }
  };

  utterance.onstart = () => {
    startTime = Date.now();
    handlers.onStart?.();

    // Highlight driver. It projects the word index from elapsed active time at a
    // rate that SELF-CALIBRATES to the real voice: once boundary events arrive,
    // the measured ms/word replaces the 280ms default, so fast or slow voices
    // both stay in sync. Where boundaries never fire (some Windows voices) it
    // runs on the default rate. Boundary events also snap the index directly.
    estimate = setInterval(() => {
      if (wordCount === 0 || isPaused) return;
      const elapsed = activeElapsed();
      const msPerWord =
        boundarySeen && lastBoundaryIndex > 0
          ? Math.min(600, Math.max(120, lastBoundaryElapsed / lastBoundaryIndex))
          : ESTIMATE_MS_PER_WORD;
      const idx = Math.round(elapsed / msPerWord);
      handlers.onWord?.(Math.min(Math.max(idx, 0), wordCount - 1));
    }, ESTIMATE_TICK_MS);
  };

  utterance.onboundary = (e: SpeechSynthesisEvent) => {
    if (e.name === "sentence") return; // word boundaries only
    boundarySeen = true;
    lastBoundaryIndex = wordIndexForChar(offsets, e.charIndex);
    lastBoundaryElapsed = activeElapsed();
    handlers.onWord?.(lastBoundaryIndex);
  };

  utterance.onend = () => {
    clearTimers();
    if (!stopped) handlers.onEnd?.();
  };
  utterance.onerror = () => {
    clearTimers();
    if (!stopped) handlers.onEnd?.();
  };

  synth.speak(utterance);

  // Chrome silently stops long utterances after ~15s — nudge it. Skips while the
  // user has paused so we never resume on their behalf.
  keepAlive = setInterval(() => {
    if (!isPaused && synth.speaking) {
      synth.pause();
      synth.resume();
    }
  }, 10000);

  return {
    pause: () => {
      if (!isPaused) {
        isPaused = true;
        pauseStart = Date.now();
      }
      synth.pause();
    },
    resume: () => {
      if (isPaused) {
        pausedTotal += Date.now() - pauseStart;
        isPaused = false;
      }
      synth.resume();
    },
    stop: () => {
      stopped = true; // suppress onEnd so an explicit stop never auto-advances
      clearTimers();
      synth.cancel();
    },
  };
}
