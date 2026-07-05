"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LessonCard } from "@/lib/cards";
import type { CourseColorSet } from "@/lib/courseColors";
import { VOICES, type VoiceKey } from "@/lib/voices";
import {
  generateSpeech,
  wordIndexAtTime,
  type TTSResult,
  type SpeechContext,
} from "@/lib/tts-elevenlabs";
import {
  browserTtsSupported,
  speakWithBrowser,
  type BrowserSpeech,
} from "@/lib/tts-browser";
import PreLessonChoice from "./PreLessonChoice";
import LessonCardView from "./lesson/Card";

interface Props {
  /** "Read it myself" deck — built from 📖 Lesson Text. */
  cards: LessonCard[];
  /** "Read it to me" deck — narration from the separately written 🎙️ Audio Script. */
  listenCards: LessonCard[];
  colors: CourseColorSet;
  courseName: string;
  courseSlug: string;
  moduleNumber: number;
  moduleName: string;
  /** "Module" | "Phase" | "Level" — the course's real unit name. */
  structureLabel?: string;
  moduleTotal: number;
  moduleCompletedCount: number;
  alreadyComplete: boolean;
  lessonNumber: number;
  lessonTitle: string;
  lessonSlug: string;
  nextHref: string | null;
  backHref: string;
  eyebrow: string;
  estimatedMinutes: number;
}

export default function LessonCardPlayer(props: Props) {
  const {
    cards: readCards,
    listenCards,
    colors,
    courseName,
    courseSlug,
    moduleNumber,
    structureLabel = "Module",
    moduleTotal,
    moduleCompletedCount,
    alreadyComplete,
    lessonTitle,
    lessonSlug,
    nextHref,
    backHref,
    eyebrow,
    estimatedMinutes,
  } = props;

  const [lessonStarted, setLessonStarted] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<VoiceKey | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showComplete, setShowComplete] = useState(false);
  const [saving, setSaving] = useState(false);

  // narration state
  const [isLoading, setIsLoading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [narrationReady, setNarrationReady] = useState(false);
  const [speaking, setSpeaking] = useState(false); // audio actively producing sound
  const [narrationError, setNarrationError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false); // device voice
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [autoAdvancing, setAutoAdvancing] = useState(false); // listen-mode wait

  // Quiz answers, keyed by card id, so "Next" stays locked until answered and
  // a revisited question shows its result instead of resetting.
  const [quizAnswers, setQuizAnswers] = useState<
    Record<number, { selectedIndex: number; correct: boolean }>
  >({});

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const resultRef = useRef<TTSResult | null>(null);
  const browserRef = useRef<BrowserSpeech | null>(null); // device-voice fallback
  const elevenDownRef = useRef(false); // ElevenLabs failed once → skip it after
  const genRef = useRef(0); // guards against out-of-order async TTS responses
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextRef = useRef<() => void>(() => {}); // latest next(), for timer callbacks
  const cardScrollRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  // The active deck: listen mode narrates the Audio Script deck, read mode
  // shows the Lesson Text deck. Fixed for the session at the choice screen.
  const cards = ttsEnabled ? listenCards : readCards;

  const isLast = index === cards.length - 1;
  const current = cards[index];
  const selectedVoiceId = selectedVoice ? VOICES[selectedVoice].id : null;
  const highlightActive = ttsEnabled && narrationReady;

  // Quiz cards must be answered before the student can move on.
  const currentAnswer = current ? quizAnswers[current.id] : undefined;
  const canAdvance = current?.type !== "quiz" || !!currentAnswer;

  // lock background scroll while the immersive player is mounted
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  /* ───────────────── narration playback (ElevenLabs) ───────────────── */

  const cancelRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const stopAudio = useCallback(() => {
    cancelRaf();
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.pause();
      audioRef.current = null;
    }
    if (browserRef.current) {
      browserRef.current.stop();
      browserRef.current = null;
    }
  }, [cancelRaf]);

  // Drive the spoken-word highlight off the audio clock so it stays in sync
  // through pause / resume / seek with no drifting timers.
  const startRaf = useCallback(() => {
    cancelRaf();
    const tick = () => {
      const audio = audioRef.current;
      const result = resultRef.current;
      if (!audio || !result) {
        rafRef.current = null;
        return;
      }
      const idx = wordIndexAtTime(result.wordTimings, audio.currentTime);
      setCurrentWordIndex((prev) => (prev === idx ? prev : idx));
      if (!audio.paused && !audio.ended) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [cancelRaf]);

  // Speak `text`, driving the word highlight. `onDone` fires only on natural
  // completion (never on an explicit stop), which powers listen-mode auto-advance.
  const playNarration = useCallback(
    (text: string, onDone?: () => void, context?: SpeechContext) => {
      const gen = ++genRef.current;
      stopAudio();
      resultRef.current = null;
      setNarrationReady(false);
      setSpeaking(false);
      setNarrationError(null);
      setUsingFallback(false);
      setIsPaused(false);
      setCurrentWordIndex(-1);
      setIsLoading(true);

      const voiceKey = selectedVoice ?? "female";

      const finish = () => {
        if (gen !== genRef.current) return;
        setSpeaking(false);
        setCurrentWordIndex(-1);
        onDone?.();
      };

      // Browser device-voice fallback (with onWord highlighting + estimator).
      const startBrowserFallback = (): boolean => {
        if (!browserTtsSupported()) return false;
        const handle = speakWithBrowser(text, voiceKey, {
          onStart: () => {
            if (gen !== genRef.current) return;
            setIsLoading(false);
            setNarrationReady(true);
            setUsingFallback(true);
            setSpeaking(true);
          },
          onWord: (idx) => {
            if (gen !== genRef.current) return;
            setCurrentWordIndex((prev) => (prev === idx ? prev : idx));
          },
          onEnd: finish,
        });
        if (!handle) return false;
        browserRef.current = handle;
        setIsLoading(false);
        setNarrationReady(true);
        setUsingFallback(true);
        setSpeaking(true);
        return true;
      };

      if (elevenDownRef.current || !selectedVoiceId) {
        // ElevenLabs already failed (or no voice id) — go straight to the device voice.
        if (!startBrowserFallback()) {
          setIsLoading(false);
          setNarrationError("Audio isn’t available on this device.");
        }
        return;
      }

      generateSpeech(text, selectedVoiceId, context)
        .then((result) => {
          if (gen !== genRef.current) return; // a newer narration already started
          resultRef.current = result;
          setIsLoading(false);
          setNarrationReady(true);

          const audio = new Audio(result.audioUrl);
          audioRef.current = audio;
          audio.onended = finish;
          audio.onplay = () => {
            if (gen === genRef.current) setSpeaking(true);
          };
          audio.play().catch(() => setIsPaused(true)); // autoplay blocked
          startRaf();
        })
        .catch((err: unknown) => {
          if (gen !== genRef.current) return;
          console.error("[tts]", err);
          elevenDownRef.current = true; // don't retry ElevenLabs every card
          if (startBrowserFallback()) return; // device voice saves the day
          setIsLoading(false);
          setNarrationError(
            err instanceof Error && err.message ? err.message : "Audio unavailable.",
          );
        });
    },
    [selectedVoice, selectedVoiceId, startRaf, stopAudio],
  );

  /* ───────────────── listen-mode auto-advance ───────────────── */

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancing(false);
  }, []);

  const startAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setAutoAdvancing(true);
    autoAdvanceTimerRef.current = setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      setAutoAdvancing(false);
      nextRef.current(); // latest next()
    }, 1500);
  }, []);

  // Generate + play narration whenever the card (or chosen voice) changes.
  useEffect(() => {
    if (!lessonStarted || showComplete) return;
    if (!ttsEnabled || !current) return;

    const card = current;
    const lastCard = index === cards.length - 1;
    // Non-quiz cards have deterministic speakText, so they can be served from the
    // pre-generated cache. Quiz options shuffle per load, so they're never cached.
    // `deck: "listen"` — narration always runs against the Audio Script deck, and
    // the storage key must never collide with read-deck indices.
    const context: SpeechContext | undefined =
      card.type !== "quiz" && selectedVoice
        ? {
            course: courseSlug,
            lessonSlug,
            deck: "listen",
            cardIndex: index,
            voiceSlug: VOICES[selectedVoice].slug,
          }
        : undefined;
    playNarration(
      card.speakText,
      () => {
        // Card narration finished — auto-advance, except quiz (wait for the
        // answer) and the final card (show "Lesson Complete" instead).
        if (card.type === "quiz" || lastCard) return;
        startAutoAdvance();
      },
      context,
    );

    return () => {
      stopAudio();
      cancelAutoAdvance();
    };
  }, [
    index,
    current,
    lessonStarted,
    showComplete,
    ttsEnabled,
    cards.length,
    courseSlug,
    lessonSlug,
    selectedVoice,
    playNarration,
    startAutoAdvance,
    cancelAutoAdvance,
    stopAudio,
  ]);

  // belt-and-suspenders cleanup on unmount
  useEffect(
    () => () => {
      stopAudio();
      cancelAutoAdvance();
    },
    [stopAudio, cancelAutoAdvance],
  );

  // always show a new card from its top — the heading must never be scrolled off
  useEffect(() => {
    cardScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [index]);

  const pauseResume = useCallback(() => {
    // Device-voice fallback path: SpeechSynthesis pause/resume; boundary events
    // resume on their own, so no rAF to manage.
    if (browserRef.current) {
      if (isPaused) {
        browserRef.current.resume();
        setIsPaused(false);
        setSpeaking(true);
      } else {
        browserRef.current.pause();
        setIsPaused(true);
        setSpeaking(false);
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      setIsPaused(false);
      setSpeaking(true);
      startRaf();
    } else {
      audio.pause();
      setIsPaused(true);
      setSpeaking(false);
      cancelRaf();
    }
  }, [isPaused, startRaf, cancelRaf]);

  /* ───────────────── navigation ───────────────── */

  const goComplete = useCallback(async () => {
    cancelAutoAdvance();
    stopAudio();
    setSaving(true);
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, lessonSlug, completed: true }),
      });
    } catch {
      /* non-blocking — still show the completion screen */
    } finally {
      setSaving(false);
      setShowComplete(true);
    }
  }, [courseSlug, lessonSlug, stopAudio, cancelAutoAdvance]);

  const next = useCallback(() => {
    cancelAutoAdvance(); // a manual move pre-empts any pending auto-advance
    if (!canAdvance) return; // quiz not yet answered
    if (isLast) {
      void goComplete();
      return;
    }
    setDirection(1);
    setIndex((i) => Math.min(i + 1, cards.length - 1));
  }, [cancelAutoAdvance, canAdvance, isLast, goComplete, cards.length]);

  const prev = useCallback(() => {
    cancelAutoAdvance();
    setDirection(-1);
    setIndex((i) => Math.max(i - 1, 0));
  }, [cancelAutoAdvance]);

  // keep nextRef pointing at the latest next() so timer callbacks aren't stale
  useEffect(() => {
    nextRef.current = next;
  }, [next]);

  // Record a quiz answer; in listen mode, read the feedback aloud then advance.
  const handleQuizAnswer = useCallback(
    (answer: { selectedIndex: number; correct: boolean }) => {
      const card = current;
      if (!card) return;
      setQuizAnswers((prev) => ({ ...prev, [card.id]: answer }));
      if (!ttsEnabled) return;
      const correctOpt = card.options?.find((o) => o.correct);
      const feedback = answer.correct
        ? "Correct! Well done."
        : `Not quite. The correct answer is: ${correctOpt?.text ?? ""}.`;
      const lastCard = index === cards.length - 1;
      playNarration(feedback, () => {
        if (!lastCard) startAutoAdvance();
      });
    },
    [current, ttsEnabled, index, cards.length, playNarration, startAutoAdvance],
  );

  // keyboard navigation
  useEffect(() => {
    if (!lessonStarted || showComplete) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "p" || e.key === "P") {
        if (ttsEnabled) pauseResume();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lessonStarted, showComplete, next, prev, pauseResume, ttsEnabled]);

  function onTouchStart(e: React.TouchEvent) {
    touchX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (dx < -50) next();
    else if (dx > 50) prev();
  }

  const displayedDone = Math.min(
    moduleTotal,
    alreadyComplete ? moduleCompletedCount : moduleCompletedCount + 1,
  );

  const voiceName = selectedVoice ? VOICES[selectedVoice].name : "";

  return (
    <AnimatePresence mode="wait">
      {!lessonStarted ? (
        <PreLessonChoice
          key="choice"
          eyebrow={eyebrow}
          title={lessonTitle}
          cardCount={cards.length}
          minutes={estimatedMinutes}
          colors={colors}
          backHref={backHref}
          onChoose={(tts, voice) => {
            setTtsEnabled(tts);
            setSelectedVoice(voice ?? null);
            setIndex(0);
            setLessonStarted(true);
          }}
        />
      ) : showComplete ? (
        <motion.div
          key="complete"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto bg-[#1A1530] px-6 py-12 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.05 }}
            className="flex h-20 w-20 items-center justify-center rounded-full"
            style={{ background: colors.primary }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-9 w-9 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>

          <h2 className="mt-6 font-serif text-[32px] font-bold text-white">
            Lesson Complete
          </h2>
          <p className="mt-2 max-w-sm text-[15px] text-white/50">{lessonTitle}</p>

          <p className="mt-4 text-[13px] text-white/40">
            {structureLabel} {moduleNumber} · {displayedDone} of {moduleTotal} lessons complete
          </p>
          <div className="mt-3 h-1.5 w-[220px] overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${moduleTotal ? (displayedDone / moduleTotal) * 100 : 0}%`,
                background: colors.primary,
              }}
            />
          </div>

          <div className="mt-9 flex flex-col items-center gap-4">
            {nextHref && (
              <Link
                href={nextHref}
                className="rounded-full px-8 py-3.5 text-[15px] font-bold text-white transition-transform hover:scale-[1.02]"
                style={{ background: colors.primary }}
              >
                Next Lesson →
              </Link>
            )}
            <Link
              href={backHref}
              className="text-[14px] text-white/50 transition-colors hover:text-white/80"
            >
              Back to Course
            </Link>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="player"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#F7F6FB]"
        >
          {/* HEADER */}
          <header className="shrink-0 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-[#F0ECF8] px-4 py-3 sm:px-6">
              <Link
                href={backHref}
                className="min-w-0 truncate text-[13px] font-medium transition-opacity hover:opacity-80"
                style={{ color: colors.primary }}
              >
                ← {courseName}
              </Link>
              <span className="hidden text-[13px] font-medium text-[#6B6880] sm:block">
                Card {index + 1} of {cards.length}
              </span>
              <div className="flex min-w-[96px] items-center justify-end gap-2">
                {ttsEnabled ? (
                  narrationError ? (
                    <span
                      className="max-w-[230px] truncate text-[12px] text-[#B4546A]"
                      title={narrationError}
                    >
                      🔇 {narrationError}
                    </span>
                  ) : isLoading ? (
                    <span
                      className="flex items-center gap-1.5 text-[13px] font-medium"
                      style={{ color: colors.primary }}
                    >
                      <span className="animate-pulse" aria-hidden>
                        ⏳
                      </span>
                      <span className="hidden sm:inline">Preparing {voiceName}…</span>
                    </span>
                  ) : (
                    <div
                      className="flex items-center gap-2 rounded-full border px-2.5 py-1"
                      style={{
                        background: `${colors.primary}18`,
                        borderColor: `${colors.primary}40`,
                      }}
                      title={
                        usingFallback
                          ? "ElevenLabs unavailable — using your device's voice"
                          : `${voiceName} is reading`
                      }
                    >
                      <span
                        className={speaking ? "animate-pulse" : ""}
                        style={{ fontSize: 15 }}
                        aria-hidden
                      >
                        🔊
                      </span>
                      <span
                        className="hidden text-[12px] font-semibold sm:inline"
                        style={{ color: colors.primary }}
                      >
                        {isPaused ? "Paused" : speaking ? "Reading…" : "Audio on"}
                        {usingFallback && <span className="opacity-60"> (device)</span>}
                      </span>
                      <button
                        type="button"
                        onClick={pauseResume}
                        aria-label={isPaused ? "Resume" : "Pause"}
                        className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-opacity hover:opacity-80"
                        style={{ color: colors.primary, borderColor: `${colors.primary}60` }}
                      >
                        {isPaused ? "▶ Resume" : "⏸ Pause"}
                      </button>
                    </div>
                  )
                ) : (
                  <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#9B96A8]">
                    <span aria-hidden>📖</span>
                    <span className="hidden sm:inline">Reading</span>
                  </span>
                )}
              </div>
            </div>
            <div className="h-[3px] w-full bg-[#F0ECF8]">
              <div
                className="h-full transition-all duration-[400ms] ease-out"
                style={{
                  width: `${((index + 1) / cards.length) * 100}%`,
                  background: colors.primary,
                }}
              />
            </div>
          </header>

          {/* CARD AREA — scrolls internally, always anchored to the top */}
          <div
            ref={cardScrollRef}
            className="flex-1 overflow-y-auto"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: `${colors.primary}40 transparent`,
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex min-h-full items-center justify-center px-4 py-8 sm:px-6">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    x: direction >= 0 ? -40 : 40,
                    transition: { duration: 0.2 },
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="w-full"
                >
                  <LessonCardView
                    card={current}
                    colors={colors}
                    currentWordIndex={currentWordIndex}
                    active={highlightActive}
                    quizSaved={currentAnswer}
                    onQuizAnswer={handleQuizAnswer}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* FOOTER */}
          <footer className="relative shrink-0 border-t border-[#F0ECF8] bg-white">
            {/* listen-mode auto-advance countdown */}
            {autoAdvancing && (
              <div
                key={index}
                className="pointer-events-none absolute left-0 top-0 h-[3px]"
                style={{
                  background: colors.primary,
                  animation: "ttsCountdown 1.5s linear forwards",
                }}
                aria-hidden
              />
            )}
            <div className="mx-auto flex max-w-[760px] items-center justify-between gap-3 px-4 py-4 sm:px-6">
              <div className="w-[84px] shrink-0">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={prev}
                    className="text-[14px] font-medium text-[#9B96A8] transition-colors hover:text-[#1A1530]"
                  >
                    ← Previous
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={next}
                disabled={saving || !canAdvance}
                title={!canAdvance ? "Answer the question to continue" : undefined}
                className="flex-1 rounded-full px-10 py-3.5 text-[16px] font-bold text-white transition-transform enabled:hover:scale-[1.02] enabled:active:scale-[0.98] sm:min-w-[200px] sm:flex-none"
                style={
                  canAdvance
                    ? {
                        background: isLast ? "#2E9E6B" : colors.primary,
                        boxShadow: `0 4px 20px ${isLast ? "#2E9E6B" : colors.primary}4d`,
                        opacity: saving ? 0.7 : 1,
                        cursor: saving ? "not-allowed" : "pointer",
                      }
                    : {
                        background: "#D4D0E0",
                        color: "#fff",
                        cursor: "not-allowed",
                      }
                }
              >
                {!canAdvance
                  ? "Answer to continue"
                  : isLast
                    ? "Complete & Continue →"
                    : "Next card →"}
              </button>

              <div className="w-[84px] shrink-0 text-right text-[13px] text-[#9B96A8]">
                {index + 1} / {cards.length}
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
