// Maps each word in `speakText` to the exact character span it occupies in the
// original text, by searching for the words in order. Built ONCE per card and
// memoized — never recomputed live during playback. Deterministic + testable,
// unlike counting words as React renders.

export interface AlignedWord {
  speakIndex: number; // index in speakText.split(/\s+/)
  charStart: number; // character position in `original`
  charEnd: number;
}

const isWordChar = (c: string | undefined) => !!c && /[A-Za-z0-9'’]/.test(c);

// Find `word` in `text` at or after `from`, requiring word boundaries on both
// sides so "is" never matches inside "this"/"island". Markdown syntax (*, #, …)
// counts as a boundary, so **bold** words still match.
function findWord(text: string, word: string, from: number): number {
  let at = text.indexOf(word, from);
  while (at !== -1) {
    const before = text[at - 1];
    const after = text[at + word.length];
    if (!isWordChar(before) && !isWordChar(after)) return at;
    at = text.indexOf(word, at + 1);
  }
  return -1;
}

export function alignSpeakTextToText(original: string, speakText: string): AlignedWord[] {
  const speakWords = speakText.split(/\s+/).filter(Boolean);
  const alignment: AlignedWord[] = [];
  let searchFrom = 0;

  for (let i = 0; i < speakWords.length; i++) {
    // Match on the alphanumeric core; punctuation differs between the two texts.
    const core = speakWords[i].replace(/^[^A-Za-z0-9'’]+|[^A-Za-z0-9'’]+$/g, "");
    if (!core) continue;
    const at = findWord(original, core, searchFrom);
    if (at === -1) continue; // graceful miss — this word just won't highlight
    alignment.push({ speakIndex: i, charStart: at, charEnd: at + core.length });
    searchFrom = at + core.length;
  }
  return alignment;
}

// Private-use sentinels that wrap the currently-spoken word inside the original
// markdown. The renderer turns them into a highlight span; they never appear in
// real content, so they survive markdown processing untouched.
export const MARK_START = "\uE000";
export const MARK_END = "\uE001";

/**
 * Wrap the word at `localIndex` (an index into `cleanText`'s words) inside
 * `original` with the highlight sentinels. Returns `original` unchanged if the
 * word can't be located — so a miss never highlights the wrong word.
 */
export function injectMarker(
  original: string,
  alignment: AlignedWord[],
  localIndex: number,
): string {
  if (localIndex < 0) return original;
  const m = alignment.find((a) => a.speakIndex === localIndex);
  if (!m) return original;
  return (
    original.slice(0, m.charStart) +
    MARK_START +
    original.slice(m.charStart, m.charEnd) +
    MARK_END +
    original.slice(m.charEnd)
  );
}
