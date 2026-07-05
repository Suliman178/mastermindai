"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Page transition between lessons (Part 18).
export default function LessonFade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
