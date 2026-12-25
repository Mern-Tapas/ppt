"use client";

import { useRef, type ReactNode } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { content, type Text } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.ai;

/** A stroke that GSAP draws: from strokeDashoffset 1.03 to 0. */
const draw = { pathLength: 1, strokeDasharray: "1 2", strokeDashoffset: 0, fill: "none" } as const;
const undrawn = { strokeDashoffset: 1.03, stagger: 0 };

const LINES = [
  [224, 38, 82],
  [224, 66, 60],
  [94, 126, 212],
  [94, 154, 212],
  [94, 182, 150],
];

function Drawing({ label, children }: { label: Text; children: ReactNode }) {
  return (
    <svg role="img" aria-label={useLang().tr(label)} width="400" height="250" viewBox="0 0 400 250" className="flex-none self-center">
      {children}
    </svg>
  );
}

function Report() {
  return (
    <Drawing label={ui.aiDocument}>
      <rect data-a="doc" x="70" y="10" width="260" height="240" rx="18" fill="#F1EAFD" />
      <g data-a="doc">
        <image href="/assets/photos/report-a.jpg" x="88" y="28" width="120" height="82" preserveAspectRatio="xMidYMid slice" style={{ clipPath: "inset(0 round 10px)" }} />
        <rect x="88" y="28" width="120" height="82" rx="10" fill="none" stroke="#5E31BE" strokeWidth="4" />
      </g>
      {LINES.map(([x, y, width]) => (
        <rect key={y} data-a="doc-line" x={x} y={y} width={width} height="14" rx="7" fill="#CDB9F5" />
      ))}
      <g data-a="badge">
        <circle cx="322" cy="208" r="36" fill="#5E31BE" />
        <path d="M322 190 V222 M308 208 L322 224 L336 208" stroke="#FFF" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Drawing>
  );
}

function Gauge() {
  return (
    <Drawing label={ui.aiGauge}>
      <path data-a="arc" {...draw} d="M70.0 190.0 A130 130 0 0 1 131.1 79.8" stroke="#8F6AE0" strokeWidth="34" />
      <path data-a="arc" {...draw} d="M139.0 75.2 A130 130 0 0 1 261.0 75.2" stroke="#FFC94D" strokeWidth="34" />
      <path data-a="arc" {...draw} d="M268.9 79.8 A130 130 0 0 1 330.0 190.0" stroke="#FF6B5E" strokeWidth="34" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} data-a="scale" d="M98 190H106" transform={`rotate(${i * 15} 200 190)`} stroke="#C6A9FF" strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />
      ))}
      <path data-a="needle" d="M200 190 L281 121" stroke="#FFF" strokeWidth="10" strokeLinecap="round" />
      <circle cx="200" cy="190" r="17" fill="#FFF" />
    </Drawing>
  );
}

function Officer() {
  return (
    <Drawing label={ui.aiOfficer}>
      <g transform="translate(92 0) scale(1.8)">
        <path d="M14 112 Q18 84 60 82 Q102 84 106 112 V136 H14Z" fill="#C9A66B" />
        <circle cx="60" cy="62" r="22" fill="#F0D2AE" />
        <path d="M22 44 Q60 14 98 44 L94 58 Q60 46 26 58 Z" fill="#C9A66B" />
        <path d="M26 58 Q60 46 94 58 L90 66 Q60 55 30 66 Z" fill="#7A1F1F" />
        <circle cx="60" cy="43" r="6" fill="#7A1F1F" />
        <path d="M52 84 L60 96 L68 84" fill="#A5834C" />
      </g>
      {/* Pressed on like a rubber stamp */}
      <g data-a="ok">
        <circle cx="300" cy="190" r="56" fill="#fff" stroke="#1F9D55" strokeWidth="5" />
        <circle cx="300" cy="190" r="46" fill="#1F9D55" stroke="#fff" strokeWidth="3" strokeDasharray="3 6" />
      </g>
      <path data-a="tick" {...draw} d="M280 191 L295 206 L322 176" stroke="#FFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </Drawing>
  );
}

function Arrow({ a, left }: { a: string; left: number }) {
  return (
    <svg aria-hidden className="absolute" style={{ left, top: 508 }} width="76" height="32">
      <path data-a={a} {...draw} d="M0 16H58" stroke="#5E31BE" strokeWidth="7" />
      <circle data-a={`${a}-dot`} cx="4" cy="16" r="8" fill="#FFC94D" stroke="#2B1263" strokeWidth="2" opacity="0" />
      <path data-a={`${a}-head`} d="M52 2 L76 16 L52 30Z" fill="#5E31BE" />
    </svg>
  );
}

const LOOKS = [
  { left: 112, tone: "lilac", drawing: <Report /> },
  { left: 710, tone: "amber", drawing: <Gauge /> },
  { left: 1308, tone: "lilac", drawing: <Officer /> },
] as const;

export default function Ai({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    tl.from(a("title"), enter({ duration: 0.5 }), 0)
      .from(a("rosette"), { opacity: 0, rotation: -30, duration: 1.6, ease: "power2.out" }, 0)
      .from(a("scale"), { opacity: 0, duration: 0.15, stagger: 0.03 }, 0.65)
      .from(a("card-1"), enter({ duration: 0.45 }), 0.05)
      .from(a("doc"), { opacity: 0, duration: 0.25, stagger: 0.08 }, 0.12)
      .from(a("doc-line"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.3, ease: "power2.out", stagger: 0.04 }, 0.2)
      .from(a("badge"), { opacity: 0, y: -40, duration: 0.3, ease: "power2.out" }, 0.4)
      .from(a("arrow-1"), { ...undrawn, duration: 0.15, ease: "none" }, 0.45)
      .from(a("arrow-1-head"), { opacity: 0, x: -10, duration: 0.15 }, 0.57)
      .from(a("card-2"), enter({ duration: 0.45 }), 0.45)
      .from(a("arc"), { ...undrawn, duration: 0.12, ease: "none", stagger: 0.12 }, 0.6)
      .from(a("needle"), { rotation: -120, svgOrigin: "200 190", duration: 0.6, ease: "power2.inOut" }, 0.6)
      .from(a("pill-2"), { opacity: 0, scale: 0.9, duration: 0.25, ease: "power2.out" }, 1)
      .from(a("arrow-2"), { ...undrawn, duration: 0.15, ease: "none" }, 1)
      .from(a("arrow-2-head"), { opacity: 0, x: -10, duration: 0.15 }, 1.1)
      .from(a("card-3"), enter({ duration: 0.45 }), 1)
      .from(a("ok"), { scale: 1.8, opacity: 0, transformOrigin: "50% 50%", duration: 0.28, ease: "power3.in" }, 1.35)
      .from(a("tick"), { ...undrawn, duration: 0.3, ease: "power1.inOut" }, 1.55)
      .from(a("statement"), enter({ y: 60 }), 1.7)
      .fromTo(a("statement-text"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" }, 1.9);
    // One report after another moves through the two arrows; the needle trembles like a live reading.
    [1, 2].forEach((n) => {
      loops.to(a(`arrow-${n}-dot`), { keyframes: [{ opacity: 1, duration: 0.2 }, { x: 52, duration: 0.9, ease: "power1.inOut" }, { opacity: 0, duration: 0.2 }], repeat: -1, repeatDelay: 1.7 }, n * 0.9);
    });
    loops.to(a("needle"), { rotation: 5, svgOrigin: "200 190", duration: 1.6, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
  });
  return (
    <SlideFrame ref={root} id="ai" phase={phase} backdrop={<Guilloche a="rosette" x={960} y={500} size={1500} color="#5E31BE" opacity={0.1} />}>
      <div className="box" style={{ left: 112, top: 52, width: 1500 }}>
        <h2 data-a="title"><T t={slide.title} /></h2>
        <p data-a="title" className="body"><T t={slide.subtitle} /></p>
      </div>
      {slide.steps.map((step, i) => {
        const look = LOOKS[i];
        if (!look) return null;
        const { left, tone, drawing } = look;
        const violet = i === 1;
        return (
          <Card
            key={left}
            a={`card-${i + 1}`}
            surface={violet ? "plain" : "card"}
            surfaceStyle={violet ? { background: "linear-gradient(160deg,#6B3AD3 0%,#2B1263 100%)" } : undefined}
            box={violet ? { left: left - 12, top: 230, width: 524, height: 580 } : { left, top: 254, width: 500, height: 540 }}
            className={violet ? "on-dark" : ""}
            style={{ padding: violet ? "60px 30px" : "40px 30px" }}
          >
            {drawing}
            <Pill a={`pill-${i + 1}`} tone={tone} className="self-center" style={{ marginTop: 14 }}><T t={step.pill} /></Pill>
            <div className="words text-center" style={{ marginTop: 20 }}>
              <h3><T t={step.title} /></h3>
              <p className="body"><T t={step.text} /></p>
            </div>
          </Card>
        );
      })}
      <Arrow a="arrow-1" left={623} />
      <Arrow a="arrow-2" left={1221} />
      <div data-a="statement" className="box justify-center bg-ink" style={{ left: 112, top: 836, width: 1696, height: 94, borderRadius: 24 }}>
        <p data-a="statement-text" className="hd text-center text-white" style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.3, paddingTop: 6 }}><T t={slide.statement} /></p>
      </div>
    </SlideFrame>
  );
}
