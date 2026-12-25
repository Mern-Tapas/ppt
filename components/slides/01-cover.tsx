"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Img } from "@/components/ui/Img";
import { Pill } from "@/components/ui/Pill";
import { content, meta } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, pointerParallax, useSlideMotion, zoomPhoto, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.cover;
const fullFormLines = slide.fullForm.split(/ (?=And )/).map((line) => line.split(" "));

/** Lamps of the police car in the street picture */
const BEACON = [
  { left: 846, color: "80,130,255" },
  { left: 918, color: "255,70,80" },
];

/**
 * A poster in depth: street, then the name, then the officers in front of it.
 * A torch beam finds the name; the letters S-U-R-A-A-G open into the full form.
 */
export default function Cover({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const hindi = useLang().lang === "hi";

  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    zoomPhoto(tl, a("street"), 1.12);
    zoomPhoto(tl, a("officers-zoom"), 1.05);

    const torch = { duration: 0.85, ease: "power2.inOut" };
    tl.from(a("officers"), { opacity: 0, x: 110, duration: 0.9, ease: "power3.out" }, 0.05)
      .from(a("logo"), { opacity: 0, scale: 0.9, duration: 0.6, ease: "power3.out" }, 0.1)
      .fromTo(a("title"), { clipPath: "inset(-10% 100% -10% -5%)" }, { clipPath: "inset(-10% -5% -10% -5%)", ...torch }, 0.2)
      .fromTo(a("beam"), { x: -420, opacity: 1 }, { x: 900, ...torch }, 0.2)
      .to(a("beam"), { opacity: 0, duration: 0.3 }, 0.85);

    // The initials start side by side as SURAAG, then move to their words.
    const initials = a("initial") as HTMLElement[];
    const first = initials[0]!;
    let packed = first.offsetLeft;
    const offsets = initials.map((el) => {
      const from = { x: packed - el.offsetLeft, y: first.offsetTop - el.offsetTop };
      packed += el.offsetWidth + 3;
      return from;
    });
    tl.from(initials, { opacity: 0, duration: 0.25, stagger: 0.05 }, 0.7)
      .from(initials, { x: (i: number) => offsets[i]!.x, y: (i: number) => offsets[i]!.y, duration: 0.65, ease: "power3.inOut" }, 1.15)
      .from(a("rest"), { opacity: 0, x: -14, duration: 0.4, ease: "power2.out", stagger: 0.05 }, 1.5)
      .from(a("tagline"), enter({ y: 16, duration: 0.5 }), 1.7)
      .from(a("pill"), enter({ y: -20 }), 1.2);

    // The two lamps take turns, slowly and faintly.
    a("lamp").forEach((lamp: Element, i: number) => {
      loops.to(lamp, { keyframes: [{ opacity: 0.75, duration: 0.5 }, { opacity: 0, duration: 0.7 }], repeat: -1, repeatDelay: 1.2 }, i * 1.2);
    });
  });

  return (
    <SlideFrame
      ref={root}
      id="cover"
      phase={phase}
      backdrop={
        <div data-a="street" className="absolute left-0 top-0">
          <Img src="photos/cover-street.jpg" alt="" width={1920} height={976} />
          {BEACON.map(({ left, color }) => (
            <div
              key={left}
              data-a="lamp"
              className="absolute opacity-0"
              style={{ left: left - 170, top: 135, width: 340, height: 340, background: `radial-gradient(circle, rgba(${color},0.95) 0%, rgba(${color},0.35) 18%, rgba(${color},0) 68%)`, mixBlendMode: "screen" }}
            />
          ))}
        </div>
      }
    >
      <div className="absolute inset-0" {...pointerParallax}>
        <div data-depth="4" className="absolute" style={{ left: 112, top: 232 }}>
          <h1 data-a="title" className="whitespace-nowrap" style={{ fontSize: hindi ? 400 : 256, fontWeight: 800, lineHeight: hindi ? 1.25 : 1.953, color: "#fff" }}>
            <T t={slide.title} />
          </h1>
          <div
            data-a="beam"
            aria-hidden
            className="pointer-events-none absolute opacity-0"
            style={{ left: 0, top: -60, width: 420, height: 620, background: "radial-gradient(closest-side, rgba(255,244,214,0.75), rgba(255,226,160,0.22) 55%, rgba(255,226,160,0))" }}
          />
        </div>

        <div data-a="officers" className="pointer-events-none absolute left-0 top-0">
          <div data-a="officers-zoom" style={{ transformOrigin: "73% 100%" }}>
            <div data-depth="10">
              <Img src="photos/cover-officers.webp" alt={ui.coverPhoto} width={1920} height={976} />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute" style={{ left: 0, top: 690, width: 1920, height: 286, background: "linear-gradient(180deg, rgba(18,12,36,0) 0%, rgba(18,12,36,0.88) 100%)" }} />

        <div data-a="logo" className="absolute" style={{ left: 112, top: 52 }}>
          <Img src="logos/suraag-logo.png" alt={ui.suraagLogo} width={190} height={197} fit="contain" />
        </div>

        <p className="fullname absolute whitespace-nowrap" lang="en" style={{ left: 116, top: 716, fontSize: 54 }}>
          <span className="sr-only">{slide.fullForm}</span>
          {fullFormLines.map((words) => (
            <span key={words[0]} aria-hidden className="block">
              {words.map((word) => (
                <span key={word} style={{ marginRight: 15 }}>
                  <span data-a="initial" className="inline-block text-amber">{word[0]}</span>
                  <span data-a="rest" className="inline-block">{word.slice(1)}</span>
                </span>
              ))}
            </span>
          ))}
        </p>
        <p data-a="tagline" className="tagline absolute whitespace-nowrap" style={{ left: 116, top: 868, fontSize: 38 }}><T t={slide.tagline} /></p>
      </div>

      <div data-a="pill" className="absolute" style={{ right: 112, top: 52 }}>
        <motion.a
          href={meta.siteUrl}
          target="_blank"
          rel="noreferrer"
          lang="en"
          className="block"
          style={{ borderRadius: 30 }}
          whileHover={{ scale: 1.03 }}
          whileFocus={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
        >
          <Pill tone="white">{meta.siteLabel}</Pill>
        </motion.a>
      </div>
    </SlideFrame>
  );
}
