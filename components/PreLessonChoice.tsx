"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import type { CourseColorSet } from "@/lib/courseColors";
import { VOICES, type VoiceKey } from "@/lib/voices";

export default function PreLessonChoice({
  eyebrow,
  title,
  cardCount,
  minutes,
  colors,
  backHref,
  onChoose,
}: {
  eyebrow: string;
  title: string;
  cardCount: number;
  minutes: number;
  colors: CourseColorSet;
  backHref: string;
  onChoose: (tts: boolean, voice?: VoiceKey) => void;
}) {
  const [view, setView] = useState<"choice" | "voice">("choice");

  const dots = Array.from({ length: Math.min(cardCount, 16) });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#1A1530]"
    >
      <div className="h-1 w-full shrink-0" style={{ backgroundColor: colors.primary }} />

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <AnimatePresence mode="wait">
          {view === "choice" ? (
            <motion.div
              key="choice"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-[480px] text-center"
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: colors.primary }}
              >
                {eyebrow}
              </p>

              <h1 className="mt-12 font-serif text-[32px] font-bold leading-[1.2] text-white">
                {title}
              </h1>

              <p className="mt-4 text-[14px] text-white/50">
                {cardCount} cards · ~{minutes} minute{minutes === 1 ? "" : "s"}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-1.5">
                {dots.map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        i === dots.length - 1 ? "rgba(255,255,255,0.2)" : colors.primary,
                    }}
                  />
                ))}
              </div>

              <div className="mt-12 flex items-center gap-4">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-[13px] uppercase tracking-[0.2em] text-white/40">
                  How would you like to learn?
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onChoose(false)}
                  className="group rounded-2xl border-[1.5px] border-white/20 px-6 py-7 text-center transition-all hover:border-white/60 hover:bg-white/5"
                >
                  <span className="block text-[32px]" aria-hidden>
                    📖
                  </span>
                  <span className="mt-3 block text-[17px] font-semibold text-white">
                    Read it myself
                  </span>
                  <span className="mt-2 block text-[13px] text-white/50">
                    I&rsquo;ll read at my own pace
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setView("voice")}
                  className="group rounded-2xl border-[1.5px] px-6 py-7 text-center transition-all"
                  style={{
                    borderColor: `${colors.primary}99`,
                    backgroundColor: `${colors.primary}1a`,
                  }}
                >
                  <span className="block text-[32px]" aria-hidden>
                    🔊
                  </span>
                  <span
                    className="mt-3 block text-[17px] font-semibold"
                    style={{ color: colors.primary }}
                  >
                    Read it to me
                  </span>
                  <span className="mt-2 block text-[13px] text-white/50">
                    A real voice reads each card aloud as you follow
                  </span>
                </button>
              </div>

              <Link
                href={backHref}
                className="mt-8 inline-block text-[13px] text-white/35 transition-colors hover:text-white/60"
              >
                ← Back to course
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="voice"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-[480px] text-center"
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: colors.primary }}
              >
                Choose your voice
              </p>

              <h2 className="mt-4 font-serif text-[28px] font-semibold leading-[1.2] text-white">
                Who do you want to teach you?
              </h2>
              <p className="mx-auto mt-3 max-w-[360px] text-[14px] text-white/45">
                An AI voice will read each card aloud as you follow along.
              </p>

              <div className="mt-10 flex justify-center gap-4">
                {(Object.keys(VOICES) as VoiceKey[]).map((key) => {
                  const v = VOICES[key];
                  const accent = key === "female";
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onChoose(true, key)}
                      className="w-[170px] rounded-2xl px-6 py-7 text-center transition-all hover:scale-[1.02] sm:w-[180px]"
                      style={{
                        border: accent
                          ? `1.5px solid ${colors.primary}99`
                          : "1.5px solid rgba(255,255,255,0.2)",
                        backgroundColor: accent ? `${colors.primary}14` : "transparent",
                      }}
                    >
                      <span className="block text-[36px]" aria-hidden>
                        {v.emoji}
                      </span>
                      <span className="mt-3 block text-[16px] font-semibold text-white">
                        {v.name}
                      </span>
                      <span className="mt-1.5 block text-[13px] text-white/45">
                        {v.description}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setView("choice")}
                className="mt-8 inline-block text-[13px] text-white/35 transition-colors hover:text-white/60"
              >
                ← Back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
