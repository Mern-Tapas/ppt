"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Img } from "@/components/ui/Img";
import { Pill } from "@/components/ui/Pill";
import { content, meta } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, useSlideMotion, zoomPhoto, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.cover;
const fullFormLines = slide.fullForm.split(/ (?=And )/);
// The clip reaches past the line box, so matras are never cut.
const mask = { clipPath: "inset(-0.1em)" };

export default function Cover({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, _loops, q) => {
    const rise = { yPercent: 125, duration: 0.7, ease: "power3.out" };
    zoomPhoto(tl, q("[data-a=photo]"));
    tl.from(q("[data-a=shade]"), { yPercent: 45, opacity: 0, duration: 0.9, ease: "power2.out" }, 0)
      .from(q("[data-a=logo]"), { opacity: 0, scale: 0.9, duration: 0.6, ease: "power3.out" }, 0.1)
      .from(q("[data-a=title]"), { ...rise }, 0.25)
      .from(q("[data-a=line]"), { ...rise, stagger: 0.12 }, 0.45)
      .from(q("[data-a=tagline]"), enter(), 0.85)
      .from(q("[data-a=pill]"), enter({ y: -20 }), 1.1);
  });
  return (
    <SlideFrame
      ref={root}
      id="cover"
      phase={phase}
      backdrop={
        <>
          <div data-a="photo" className="absolute left-0 top-0">
            <Img src="photos/cover-arrest.jpg" alt={ui.coverPhoto} width={1920} height={976} />
          </div>
          <div
            data-a="shade"
            className="absolute"
            style={{ left: 0, top: 330, width: 1920, height: 646, background: "linear-gradient(180deg,rgba(27,11,61,0) 0%,rgba(27,11,61,0.92) 55%,rgba(18,14,28,1) 100%)" }}
          />
        </>
      }
    >
      <div data-a="logo" className="absolute" style={{ left: 112, top: 652 }}>
        <Img src="logos/suraag-logo.png" alt={ui.suraagLogo} width={262} height={271} fit="contain" />
      </div>
      {/* In flow: the English name is wider and moves the lines beside it. */}
      <div className="absolute flex" style={{ left: 442, top: 682, gap: 56 }}>
        <h1 className="whitespace-nowrap" style={{ ...mask, fontSize: 210, fontWeight: 800, lineHeight: 1.25, color: "#fff" }}>
          <span data-a="title" className="block"><T t={slide.title} /></span>
        </h1>
        <div style={{ paddingTop: 22 }}>
          <p className="fullname t whitespace-nowrap" lang="en">
            {fullFormLines.map((line) => (
              <span key={line} className="block" style={mask}>
                <span data-a="line" className="block">{line} </span>
              </span>
            ))}
          </p>
          <p data-a="tagline" className="tagline whitespace-nowrap" style={{ margin: "63px 0 0 23px" }}><T t={slide.tagline} /></p>
        </div>
      </div>
      <div data-a="pill" className="absolute" style={{ right: 42, top: 39 }}>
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
