"use client";

import { ChevronLeft, ChevronRight, LayoutGrid, Maximize, NotebookText, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { controls, type Text } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";

function BarButton({ icon: Glyph, label, onClick }: { icon: LucideIcon; label: Text; onClick: () => void }) {
  const text = useLang().tr(label);
  return (
    <motion.button type="button" aria-label={text} title={text} onClick={onClick} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }} className="flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15">
      <Glyph size={22} aria-hidden />
    </motion.button>
  );
}

type Props = { awake: boolean; onStep: (by: 1 | -1) => void; onOverview: () => void; onNotes: () => void; onFullscreen: () => void };

/** Shows while the mouse moves, or while Tab focus is inside. It stays in the page when hidden, so Tab can reach it. */
export function Controls({ awake, onStep, onOverview, onNotes, onFullscreen }: Props) {
  const [focused, setFocused] = useState(false);
  const shown = awake || focused;
  return (
    <motion.div
      data-controls
      data-shown={shown}
      className="fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-20 mx-auto flex w-fit items-center gap-1 rounded-full bg-ink p-1.5 text-on-dark shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/15"
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 16 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ pointerEvents: shown ? "auto" : "none" }}
      // A mouse press must not leave focus on a button: the next Space from a clicker would press it again.
      onMouseDown={(e) => e.preventDefault()}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <BarButton icon={ChevronLeft} label={controls.previous} onClick={() => onStep(-1)} />
      <BarButton icon={ChevronRight} label={controls.next} onClick={() => onStep(1)} />
      <BarButton icon={LayoutGrid} label={controls.overview} onClick={onOverview} />
      <BarButton icon={NotebookText} label={controls.notes} onClick={onNotes} />
      <LanguageToggle />
      <BarButton icon={Maximize} label={controls.fullscreen} onClick={onFullscreen} />
    </motion.div>
  );
}
