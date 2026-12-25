"use client";

import { motion } from "motion/react";
import { controls } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { ui } from "@/lib/ui-text";

const options = [["hi", ui.hindi.hi], ["en", ui.english.en]] as const;

export function LanguageToggle() {
  const { lang, toggle, tr } = useLang();
  const current = lang === "hi" ? ui.hindi : ui.english;
  return (
    <motion.button type="button" onClick={toggle} whileTap={{ scale: 0.97 }} aria-label={`${tr(controls.language)}: ${tr(current)}`} title={tr(controls.language)} className="flex h-11 cursor-pointer items-center rounded-full bg-white/10 p-1">
      {options.map(([code, label]) => (
        <span key={code} lang={code} className={`relative flex h-9 items-center rounded-full px-3 text-[15px] font-medium ${code === lang ? "text-ink" : "text-on-dark"}`}>
          {code === lang && <motion.span layoutId="language" transition={{ duration: 0.2, ease: "easeOut" }} className="absolute inset-0 rounded-full bg-white" />}
          <span className="relative">{label}</span>
        </span>
      ))}
    </motion.button>
  );
}
