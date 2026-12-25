"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { slides } from "@/components/slides";
import { content, controls } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { ui } from "@/lib/ui-text";
import { Footer } from "./Footer";
import { PageNumber } from "./PageNumber";

/** A native modal dialog: it traps focus, blocks the deck behind it and gives focus back on close. */
export function Overview({ index, onPick, onClose }: { index: number; onPick: (i: number) => void; onClose: () => void }) {
  const { tr } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const picks = () => [...(dialog.current?.querySelectorAll<HTMLElement>("[data-pick]") ?? [])];

  useLayoutEffect(() => {
    const el = dialog.current;
    el?.showModal();
    el?.querySelector<HTMLElement>("[data-pick][aria-current]")?.focus();
    return () => el?.close();
  }, []);

  // Arrows move between thumbnails. All other keys go on to the deck.
  const onKeyDown = (e: KeyboardEvent) => {
    const list = picks();
    const at = list.indexOf(document.activeElement as HTMLElement);
    const columns = list.filter((el) => el.getBoundingClientRect().top === list[0]?.getBoundingClientRect().top).length;
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[e.key];
    if (!move) return;
    e.preventDefault();
    e.stopPropagation();
    list[at < 0 ? index : at + move]?.focus();
  };

  return (
    <motion.dialog
      ref={dialog}
      aria-label={tr(controls.overview)}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-footer-dark p-4 text-on-dark sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onKeyDown={onKeyDown}
      // The browser would close the dialog at once and skip the exit fade.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-head text-2xl font-bold"><T t={controls.overview} /></h2>
        <button type="button" onClick={onClose} aria-label={tr(ui.close)} title={tr(ui.close)} className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/15">
          <X size={24} aria-hidden />
        </button>
      </div>
      <ul className="mx-auto grid max-w-[calc((100dvh-140px)*2.3)] grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {slides.map(({ id, Slide }, i) => (
          <li key={id}>
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="relative">
              <div className={`thumb rounded-lg ring-2 ${i === index ? "ring-amber" : "ring-white/15"}`} inert>
                <div className="thumb-scale">
                  <Slide phase="still" />
                  <Footer theme={content[id].theme} />
                  <PageNumber index={i} theme={content[id].theme} />
                </div>
              </div>
              <button
                type="button"
                data-pick
                aria-current={i === index || undefined}
                aria-label={`${tr(ui.slide)} ${i + 1}: ${tr(content[id].title)}`}
                onClick={() => onPick(i)}
                className="absolute inset-0 cursor-pointer rounded-lg"
              />
            </motion.div>
          </li>
        ))}
      </ul>
    </motion.dialog>
  );
}
