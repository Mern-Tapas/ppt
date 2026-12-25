"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type RefObject } from "react";

gsap.registerPlugin(useGSAP);

export { gsap };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** idle: hidden, at the start · active: plays · leaving: entrance at its end, loops stopped · still: overview, no motion */
export type Phase = "idle" | "active" | "leaving" | "still";
export type SlideProps = { phase: Phase };

/** Default entrance for `tl.from`. A function, because GSAP writes into the object it is given. */
export const enter = (vars: gsap.TweenVars = {}): gsap.TweenVars => ({
  opacity: 0,
  y: 28,
  duration: 0.6,
  ease: "power3.out",
  stagger: 0.08,
  ...vars,
});

/**
 * Slow zoom of a full-screen photo. It runs beside the entrance, not in it: leaving a slide jumps the
 * entrance to its end, and the photo would visibly snap.
 */
export function zoomPhoto(tl: gsap.core.Timeline, photo: gsap.TweenTarget) {
  const zoom = gsap.fromTo(photo, { scale: 1.08 }, { scale: 1, duration: 6, ease: "power1.out", paused: true });
  tl.call(() => void zoom.play(0), [], 0.01);
}

type Build = (tl: gsap.core.Timeline, loops: gsap.core.Timeline, q: gsap.utils.SelectorFunc) => void;

/**
 * One entrance timeline and one ambient timeline per slide. JSX holds the final state, so give GSAP
 * only start states: `from` / `fromTo` in `tl`, `to` / `fromTo` in `loops`.
 */
export function useSlideMotion(root: RefObject<HTMLElement | null>, phase: Phase, build: Build) {
  const apply = useRef<((phase: Phase) => void) | null>(null);
  const current = useRef(phase);
  const still = phase === "still";

  useGSAP(
    () => {
      if (still) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        const loops = gsap.timeline({ paused: true });
        const tl = gsap.timeline({
          paused: true,
          onComplete: () => {
            if (current.current === "active") loops.play(0);
          },
        });
        build(tl, loops, gsap.utils.selector(root));
        apply.current = (p) => {
          if (p === "leaving") {
            loops.pause();
            tl.progress(1).pause();
          } else {
            loops.pause(0);
            if (p === "active") tl.play(0);
            else tl.pause(0);
          }
        };
        apply.current(current.current);
        return () => {
          apply.current = null;
        };
      });
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      if (current.current === phase) return;
      current.current = phase;
      apply.current?.(phase);
    },
    { dependencies: [phase] },
  );
}
