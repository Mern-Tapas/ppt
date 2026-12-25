"use client";

import { AnimatePresence, motion } from "motion/react";

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } };

/** Chip at the top right, on every slide but the cover. */
export function PageNumber({ index, theme }: { index: number; theme: string }) {
  const white = theme.startsWith("violet");
  return (
    <AnimatePresence initial={false}>
      {index > 0 && (
        <motion.div key={white ? "white" : "purple"} className="page-number" data-white={white || undefined} {...fade}>
          <AnimatePresence initial={false}>
            <motion.span
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {index + 1}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
