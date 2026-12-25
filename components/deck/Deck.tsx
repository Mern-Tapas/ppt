"use client";

import { useGSAP } from "@gsap/react";
import { RotateCw } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { slides } from "@/components/slides";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { gsap, MOTION_OK, SPEED, type Phase } from "@/lib/motion";
import { ui } from "@/lib/ui-text";
import { useDeck } from "@/lib/useDeck";
import { Controls } from "./Controls";
import { Footer } from "./Footer";
import { NotesPanel } from "./NotesPanel";
import { Overview } from "./Overview";
import { PageNumber } from "./PageNumber";
import { Stage } from "./Stage";
import { useAwake } from "./useAwake";

const decode = (slide: Element | undefined) =>
  Promise.allSettled([...(slide?.querySelectorAll("img") ?? [])].map((img) => img.decode()));

function toggleFullscreen() {
  const change = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  change?.catch(() => {}); // the browser may refuse; the deck works without it
}

export function Deck() {
  const { index, leaving, dir, goTo, step, settled } = useDeck(slides.length);
  const { lang, tr, toggle } = useLang();
  const { awake, sleep } = useAwake();
  const [panel, setPanel] = useState<"overview" | "notes" | null>(null);
  const [ready, setReady] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const { theme, title, notes } = content[slides[index]!.id];

  const togglePanel = (p: "overview" | "notes") => setPanel((now) => (now === p ? null : p));
  const slideAt = (i: number) => stage.current?.querySelectorAll("[data-slide]")[i];

  // Show nothing before the fonts and the first slide's pictures are there. After 3s, show what we have.
  useEffect(() => {
    let on = true;
    void document.body.offsetHeight; // layout starts the font downloads that fonts.ready waits for
    Promise.race([Promise.all([document.fonts.ready, decode(slideAt(index))]), new Promise((r) => setTimeout(r, 3000))]).then(() => {
      if (on) setReady(true);
    });
    return () => {
      on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, for the slide the deck opens on
  }, []);

  useEffect(() => {
    void decode(slideAt(index + 1));
  }, [index]);

  useGSAP(
    () => {
      if (leaving === null) return;
      const part = (i: number, name: string) => slideAt(i)?.querySelector(`[data-${name}]`) ?? null;
      const [inBg, inContent, outContent] = [part(index, "bg"), part(index, "content"), part(leaving, "content")];
      const tl = gsap.timeline({ onComplete: settled });
      if (matchMedia(MOTION_OK).matches) {
        // The old background stays opaque below, so the cross-fade never dips to black.
        tl.fromTo(inBg, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" }, 0)
          .to(outContent, { x: -60 * dir, opacity: 0, duration: 0.35, ease: "power2.out" }, 0)
          .fromTo(inContent, { x: 60 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.1)
          .timeScale(SPEED);
      } else {
        tl.fromTo([inBg, inContent], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, 0)
          .to(outContent, { opacity: 0, duration: 0.15, ease: "none" }, 0);
      }
    },
    { dependencies: [index, leaving], revertOnUpdate: true },
  );

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    // Space presses a button that has Tab focus.
    if (e.key === " " && (e.target as Element).closest?.("button")) return;
    const leave = (move: () => void) => () => {
      if (panel === "overview") setPanel(null);
      move();
    };
    const next = leave(() => step(1));
    const previous = leave(() => step(-1));
    const byKey: Record<string, () => void> = {
      ArrowRight: next, " ": next, PageDown: next,
      ArrowLeft: previous, PageUp: previous,
      Home: leave(() => goTo(0)), End: leave(() => goTo(slides.length - 1)),
      Escape: () => setPanel(null),
    };
    // By position, so the letters also work with a Hindi keyboard layout.
    const byCode: Record<string, () => void> = {
      KeyF: toggleFullscreen, KeyO: () => togglePanel("overview"), KeyN: () => togglePanel("notes"), KeyL: toggle,
    };
    const run = byKey[e.key] ?? byCode[e.code];
    if (!run) return;
    e.preventDefault();
    sleep();
    const focused = document.activeElement;
    if (focused?.closest("[data-controls]")) (focused as HTMLElement).blur();
    run();
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    addEventListener("keydown", listener);
    return () => removeEventListener("keydown", listener);
  }, []);

  const phaseOf = (i: number): Phase => {
    if (!ready) return "idle";
    if (i === index) return "active";
    return i === leaving ? "leaving" : "idle";
  };

  return (
    <>
      {/* First in the page: after the overview closes, Tab goes on from here to the controls. */}
      <AnimatePresence>
        {panel === "notes" && <NotesPanel key="notes" index={index} title={title} notes={notes} onClose={() => setPanel(null)} />}
        {panel === "overview" && (
          <Overview
            key="overview"
            index={index}
            onClose={() => setPanel(null)}
            onPick={(i) => {
              setPanel(null);
              goTo(i);
            }}
          />
        )}
      </AnimatePresence>

      <Stage ref={stage} ready={ready} onStep={step}>
        {slides.map(({ id, Slide }, i) => (
          <Slide key={id} phase={phaseOf(i)} />
        ))}
        <PageNumber index={index} theme={theme} />
        <Footer theme={theme} />
      </Stage>

      <p className="rotate-hint fixed inset-x-0 top-[14dvh] items-center justify-center gap-3 px-6 text-lg text-on-dark">
        <RotateCw size={24} className="shrink-0" aria-hidden />
        <T t={ui.rotate} />
      </p>

      <Controls awake={awake} onStep={step} onOverview={() => togglePanel("overview")} onNotes={() => togglePanel("notes")} onFullscreen={toggleFullscreen} />

      <p className="sr-only" aria-live="polite" lang={lang}>{`${tr(ui.slide)} ${index + 1}: ${tr(title)}`}</p>
    </>
  );
}
