"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const COURSE = {
  chatgpt: "#3FAE82",
  claude: "#D9A441",
  midjourney: "#8B7BD8",
  gemini: "#5B9BD5",
};

const SEGMENTS = [
  { text: "You’re a social media manager for a coffee brand. ", color: COURSE.chatgpt },
  { text: "Audience is young professionals, 25–35. ", color: COURSE.claude },
  { text: "Write 3 Instagram captions for a morning latte. ", color: COURSE.midjourney },
  { text: "Under 3 sentences each, relaxed tone, with hashtags.", color: COURSE.gemini },
];

const DOTS = Object.values(COURSE);

export default function AnimatedPromptDemo() {
  const [after, setAfter] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setAfter((v) => !v), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full">
      <div className="rounded-2xl border border-white/10 bg-[#1f1838]/80 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-6">
        {/* Card header */}
        <div className="mb-5 flex items-center justify-between">
          <AnimatePresence mode="wait">
            <motion.span
              key={after ? "after-label" : "before-label"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-semibold uppercase tracking-label"
              style={{ color: after ? "#D4AF6A" : "rgba(255,255,255,0.45)" }}
            >
              {after ? "After Lesson 1" : "Before"}
            </motion.span>
          </AnimatePresence>

          <div className="flex items-center gap-2">
            {DOTS.map((c, i) => (
              <motion.span
                key={c}
                className="h-2.5 w-2.5 rounded-full"
                animate={{
                  backgroundColor: after ? c : "rgba(255,255,255,0.15)",
                  scale: after ? [1, 1.35, 1] : 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: after ? i * 0.1 : 0,
                }}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={after ? "after" : "before"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Prompt */}
            <p className="mb-1.5 text-[0.7rem] font-medium uppercase tracking-wider text-white/35">
              Your prompt
            </p>
            <div className="rounded-xl bg-black/25 p-4 text-[0.95rem] leading-relaxed text-white/90">
              {after ? (
                <span>
                  {SEGMENTS.map((s) => (
                    <span
                      key={s.text}
                      style={{
                        textDecorationLine: "underline",
                        textDecorationColor: s.color,
                        textDecorationThickness: "2px",
                        textUnderlineOffset: "4px",
                      }}
                    >
                      {s.text}
                    </span>
                  ))}
                </span>
              ) : (
                <span>“Write me a caption for Instagram”</span>
              )}
            </div>

            {/* Output */}
            <p className="mb-1.5 mt-4 text-[0.7rem] font-medium uppercase tracking-wider text-white/35">
              ChatGPT
            </p>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-[0.95rem] leading-relaxed text-white/80">
              {after
                ? "Monday’s a marathon, not a sprint — fuel up and pace yourself. ☕✨ #MorningRitual #SlowMornings #WorkdayFuel"
                : "Coffee is great. Have a good morning! ☕ #coffee #morning #goodvibes"}
            </div>

            {/* Caption */}
            <p
              className="mt-4 text-sm italic"
              style={{ color: after ? "#D4AF6A" : "rgba(255,255,255,0.45)" }}
            >
              {after
                ? "Built for exactly one audience: yours."
                : "Generic. Could belong to anyone."}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
