"use client";

import { useRef } from "react";
import { CitizenAvatar, OfficerAvatar } from "@/components/art/avatars";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Icon } from "@/components/ui/Icon";
import { content, type Item } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.sides;
const ROW = 154;

/** What one side gets: four ruled rows. */
function Rows({ a, items, left, width, dark = false }: { a: string; items: Item[]; left: number; width: number; dark?: boolean }) {
  return items.map((item, i) => (
    <div key={item.icon} data-a={a} className="line absolute" style={{ left, top: 326 + i * ROW, width, height: ROW, gap: 28, borderTop: `2px solid ${dark ? "#4A3585" : "#DCCFF6"}` }}>
      {dark ? (
        <span className="flex flex-none items-center justify-center rounded-full" style={{ width: 88, height: 88, border: "3px solid #8A5AF0", color: "var(--amber)" }}>
          <Icon name={item.icon} size={44} />
        </span>
      ) : (
        <span className="tile"><Icon name={item.icon} size={44} /></span>
      )}
      <div className="words">
        <h3 style={{ fontSize: 38, lineHeight: 1.25 }}><T t={item.title} /></h3>
        <p className="body" style={{ fontSize: 27, lineHeight: 1.32, textWrap: "balance" }}><T t={item.text} /></p>
      </div>
    </div>
  ));
}

/** The citizen's world in the light, the officer's desk in the dark, and the tip that crosses over. */
export default function Sides({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    tl.from(a("half"), { x: 1040, duration: 0.7, ease: "power3.out" }, 0)
      .from(a("title"), enter(), 0)
      .from(a("reporter"), enter({ x: -50, y: 0 }), 0.1)
      .from(a("officer"), enter({ x: 50, y: 0 }), 0.35)
      .from(a("route"), { clipPath: "inset(0% 100% 0% 0%)", duration: 0.6, ease: "power1.inOut" }, 0.75)
      .from(a("left-row"), enter({ x: -40, y: 0, duration: 0.5, stagger: 0.12 }), 0.25)
      .from(a("right-row"), enter({ x: 40, y: 0, duration: 0.5, stagger: 0.12 }), 0.5);
    loops.fromTo(a("tip"), { attr: { "stroke-dashoffset": 0.02 } }, { attr: { "stroke-dashoffset": -1 }, duration: 1.8, ease: "power1.inOut", repeat: -1, repeatDelay: 1.4, immediateRender: false }, 0);
  });
  return (
    <SlideFrame
      ref={root}
      id="sides"
      phase={phase}
      backdrop={
        <svg data-a="half" className="absolute left-0 top-0" width="1920" height="976" aria-hidden>
          <defs>
            <linearGradient id="sides-dark" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#331A6B" />
              <stop offset="1" stopColor="#17131F" />
            </linearGradient>
          </defs>
          <path d="M1050 0H1920V976H930Z" fill="url(#sides-dark)" />
          <path d="M1050 0L930 976" stroke="#FFC94D" strokeWidth="6" />
        </svg>
      }
    >
      <div data-a="title" className="box" style={{ left: 112, top: 44, width: 880 }}>
        <h2 className="whitespace-nowrap" style={{ fontSize: 64 }}><T t={slide.title} /></h2>
      </div>

      <div data-a="reporter" className="line absolute" style={{ left: 112, top: 172, height: 120, gap: 28 }}>
        <CitizenAvatar />
        <p className="hd whitespace-nowrap" style={{ fontSize: 36, fontWeight: 700, color: "var(--purple)" }}><T t={slide.reporter.label} /></p>
      </div>
      <div data-a="officer" className="line absolute" style={{ left: 1100, top: 172, height: 120, gap: 28 }}>
        <OfficerAvatar />
        <p className="hd whitespace-nowrap" style={{ fontSize: 36, fontWeight: 700, color: "var(--amber)" }}><T t={slide.officer.label} /></p>
      </div>
      <svg data-a="route" className="absolute" style={{ left: 724, top: 212, clipPath: "inset(0% 0% 0% 0%)" }} width="364" height="40" fill="none" strokeLinecap="round" aria-hidden>
        <path d="M14 20H346" stroke="#8A5AF0" strokeWidth="6" strokeDasharray="1 16" />
        <path data-a="tip" d="M14 20H346" pathLength="1" strokeDasharray="0.001 3" strokeDashoffset="0.02" stroke="#FFC94D" strokeWidth="24" />
      </svg>

      <Rows a="left-row" items={slide.reporter.items} left={112} width={776} />
      <div className="on-dark"><Rows a="right-row" items={slide.officer.items} left={1100} width={708} dark /></div>
    </SlideFrame>
  );
}
