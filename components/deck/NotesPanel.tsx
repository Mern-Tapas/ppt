"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { controls, type Text } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { ui } from "@/lib/ui-text";

export function NotesPanel({ index, title, notes, onClose }: { index: number; title: Text; notes: Text; onClose: () => void }) {
  const { tr } = useLang();
  return (
    <motion.aside
      aria-label={tr(controls.notes)}
      className="fixed inset-x-3 bottom-20 z-10 mx-auto max-h-[50dvh] max-w-3xl overflow-y-auto rounded-2xl bg-ink p-5 text-on-dark shadow-[0_12px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/15 sm:p-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-head text-xl leading-snug font-bold">{index + 1}. <T t={title} /></h2>
        <button type="button" onClick={onClose} aria-label={tr(ui.close)} title={tr(ui.close)} className="-mt-2 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/15">
          <X size={22} aria-hidden />
        </button>
      </div>
      <p className="mt-2 text-lg leading-relaxed"><T t={notes} /></p>
    </motion.aside>
  );
}
