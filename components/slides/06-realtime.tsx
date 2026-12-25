"use client";

import { Bell } from "lucide-react";
import { Fragment, useRef } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { IconRow } from "@/components/ui/IconRow";
import { Img } from "@/components/ui/Img";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.realtime;
const PULSE = "M0 50 H150 L172 20 L200 80 L226 8 L252 62 L268 50 H560";

/** Breaks between words only: a browser would also break after the hyphen in "रियल-टाइम". */
function Title() {
  const words = useLang().tr(slide.title).split(" ");
  return (
    <span className="t">
      {words.map((word, i) => (
        <Fragment key={i}>{i > 0 && " "}<span className="whitespace-nowrap">{word}</span></Fragment>
      ))}
    </span>
  );
}

export default function Realtime({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    tl.from(a("title"), enter(), 0)
      .from(a("photo"), { opacity: 0, x: 60, duration: 0.8, ease: "power2.out" }, 0)
      .from(a("zoom"), { scale: 1.05, transformOrigin: "100% 50%", duration: 2.4, ease: "power1.out" }, 0)
      .from(a("pulse"), { strokeDashoffset: 1.03, duration: 0.75, ease: "power1.inOut" }, 0.2)
      .from(a("dot"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.25 }, 0.85)
      .from(a("row-tile"), enter({ stagger: 0.12, duration: 0.5 }), 0.4)
      .from(a("row-words"), enter({ stagger: 0.12, duration: 0.5 }), 0.48)
      .from(a("toast"), { opacity: 0, x: 260, duration: 0.6, ease: "power3.out" }, 1.55)
      .from(a("older"), { y: 0, scale: 0.95, opacity: 0, duration: 0.4, ease: "power2.out", stagger: 0.08 }, 1.9)
      .from(a("bell"), { keyframes: { rotation: [-18, 14, -9, 5, 0] }, transformOrigin: "50% 10%", duration: 0.6 }, 1.9);
    loops
      // One signal: the dot and the bell on the officer's screen send out rings together.
      .fromTo(a("signal"), { scale: 0.4, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 1, opacity: 0, duration: 2, ease: "power1.out", repeat: -1, repeatDelay: 0.6, immediateRender: false }, 0)
      .fromTo(a("signal-late"), { scale: 0.4, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 1, opacity: 0, duration: 2, ease: "power1.out", repeat: -1, repeatDelay: 0.6, immediateRender: false }, 0.5)
      .to(a("light"), { strokeDashoffset: -1.02, duration: 3, ease: "none", repeat: -1, repeatDelay: 1 }, 0);
  });
  return (
    <SlideFrame
      ref={root}
      id="realtime"
      phase={phase}
      backdrop={
        <div data-a="photo" className="absolute" style={{ left: 760, top: 0 }}>
          <div data-a="zoom">
            <Img src="photos/officer-screen.jpg" alt={slide.photoAlt} width={1160} height={976} />
            {/* Centred on the bell in the picture */}
            <svg className="absolute" style={{ left: 925, top: 184 }} width="240" height="240" fill="none" stroke="#E5484D" strokeWidth="5" aria-hidden>
              <circle data-a="signal" cx="120" cy="120" r="110" opacity="0" />
              <circle data-a="signal-late" cx="120" cy="120" r="110" opacity="0" />
            </svg>
          </div>
        </div>
      }
    >
      <div className="box" style={{ left: 112, top: 70, width: 640 }}>
        <h2 data-a="title"><Title /></h2>
        <p data-a="title" className="body"><T t={slide.subtitle} /></p>
      </div>
      <svg aria-hidden className="absolute" style={{ left: 112, top: 344 }} width="560" height="90" viewBox="0 0 560 90" overflow="visible" fill="none" strokeLinejoin="round">
        <path data-a="pulse" d={PULSE} pathLength="1" strokeDasharray="1 2" strokeDashoffset="0" stroke="#5E31BE" strokeWidth="7" strokeLinecap="round" />
        {/* At rest the short dash sits before the start of the line, out of sight. */}
        <path data-a="light" d={PULSE} pathLength="1" strokeDasharray="0.08 2" strokeDashoffset="0.09" stroke="#C6A9FF" strokeWidth="5" opacity="0.8" />
        <circle data-a="signal" cx="548" cy="50" r="36" stroke="#E5484D" strokeWidth="4" opacity="0" />
        <circle data-a="dot" cx="548" cy="50" r="12" fill="#E5484D" />
      </svg>
      <div className="box" style={{ left: 112, top: 470, width: 640, gap: 44 }}>
        {slide.items.map((item) => <IconRow key={item.icon} item={item} />)}
      </div>
      {/* Earlier alerts, stacked behind the new one */}
      <div data-a="older" className="absolute" style={{ left: 1342, top: 768, width: 416, height: 60, borderRadius: "22px 22px 0 0", background: "#A394C4", clipPath: "inset(0 0 44px 0)" }} />
      <div data-a="older" className="absolute" style={{ left: 1316, top: 784, width: 468, height: 60, borderRadius: "24px 24px 0 0", background: "#D5C9EE", clipPath: "inset(0 0 30px 0)" }} />
      <Card a="toast" box={{ left: 1290, top: 800, width: 520, height: 136 }} style={{ padding: "26px 30px" }}>
        <div className="line">
          <span className="tile relative"><Bell data-a="bell" size={46} aria-hidden /><span className="absolute rounded-full bg-red" style={{ right: -8, top: -8, width: 26, height: 26, border: "4px solid #fff" }} /></span>
          <div className="words">
            <h3 style={{ fontSize: 36 }}><T t={slide.toast.title} /></h3>
            <p className="cap"><T t={slide.toast.text} /></p>
          </div>
        </div>
      </Card>
    </SlideFrame>
  );
}
