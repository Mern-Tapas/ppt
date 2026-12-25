"use client";

import { useRef } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Icon } from "@/components/ui/Icon";
import { content } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.audit;
const ROW = 120;
const LINE = ROW * (slide.timeline.length - 1);
const DRAW = 1.1;

/** The audit as a duty register: when, what, who. One ruled line per action. */
export default function Audit({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);

  useSlideMotion(root, phase, (tl, _loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    tl.from(a("title"), enter(), 0)
      .from(a("rosette"), { opacity: 0, rotation: -30, duration: 1.6, ease: "power2.out" }, 0)
      .from(a("under"), { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "power3.out" }, 0.25)
      .from(a("register"), enter({ x: -70, y: 0, duration: 0.6 }), 0.05)
      .from(a("line"), { strokeDashoffset: LINE, duration: DRAW, ease: "none" }, 0.4);
    // The line moves at constant speed, so it reaches entry i after i equal parts.
    slide.timeline.forEach((_, i) => {
      const at = 0.4 + (DRAW * i) / (slide.timeline.length - 1);
      tl.from(a("point")[i]!, { scale: 0.5, opacity: 0, duration: 0.35, ease: "power3.out" }, at)
        .from(a("time")[i]!, { opacity: 0, x: -16, duration: 0.3, ease: "power2.out" }, at)
        // Written from left to right, like an entry by hand.
        .fromTo(a("entry")[i]!, { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.5, ease: "power1.inOut" }, at + 0.05);
    });
    tl.from(a("facts"), enter({ x: 60, y: 0 }), 0.7)
      .from(a("fact"), enter({ x: 24, y: 0, duration: 0.45, stagger: 0.12 }), 1.1);
  });

  return (
    <SlideFrame ref={root} id="audit" phase={phase} backdrop={<Guilloche a="rosette" x={1560} y={120} size={1100} color="#5E31BE" opacity={0.13} />}>
      <div data-a="title" className="box" style={{ left: 112, top: 44, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
        <p className="body"><T t={slide.subtitle} /></p>
      </div>

      {/* Two more pages of the same register below the open one */}
      <div data-a="under" className="card absolute" style={{ left: 126, top: 238, width: 1080, height: 704, position: "absolute", transform: "translate(8px, 2px) rotate(1.4deg)", background: "#EDE6FB" }} />
      <div data-a="register" className="absolute" style={{ left: 112, top: 228, width: 1088, height: 704 }}>
        <div className="card overflow-hidden" style={{ borderRadius: 20 }}>
          {/* Spine with its stitching */}
          <div className="absolute inset-y-0 left-0 bg-purple-deep" style={{ width: 56 }} />
          <div className="absolute inset-y-0" style={{ left: 40, width: 0, borderLeft: "4px dashed #8A5AF0" }} />
          {/* Margin line and the "who" column */}
          <div className="absolute inset-y-0" style={{ left: 262, width: 2, background: "#F3B6B8" }} />
          <div className="absolute" style={{ left: 760, top: 84, bottom: 0, width: 2, background: "#E1D6F8" }} />
          <p className="cap absolute" style={{ left: 392, top: 28 }}><T t={slide.caption} /></p>

          <svg className="absolute" width="8" height={LINE} style={{ left: 319, top: 84 + ROW / 2 }} aria-hidden>
            <path data-a="line" d={`M4 0v${LINE}`} stroke="#BFA4F4" strokeWidth="8" strokeDasharray={LINE} />
          </svg>

          {slide.timeline.map((step, i) => {
            const closed = i === slide.timeline.length - 1;
            return (
              <div key={step.time} className="group absolute left-14 right-0" style={{ top: 84 + i * ROW, height: ROW, borderTop: "2px solid #E1D6F8" }}>
                <div className="absolute inset-0 bg-lilac opacity-0 transition-opacity duration-200 group-hover:opacity-50" />
                <p data-a="time" className="hd absolute tabular-nums" style={{ left: 40, top: 28, fontSize: 54, fontWeight: 800, lineHeight: 1.25, color: "var(--purple)" }}>{step.time}</p>
                <div
                  data-a="point"
                  className="tile absolute"
                  style={{ left: 229, top: 21, width: 76, height: 76, borderRadius: 38, boxShadow: "0 0 0 8px #fff", ...(closed && { background: "var(--green)" }) }}
                >
                  <Icon name={step.icon} size={40} />
                </div>
                <div data-a="entry" className="absolute inset-y-0 right-0 flex items-center" style={{ left: 336 }}>
                  <h3 className="whitespace-nowrap" style={{ width: 392 }}><T t={step.title} /></h3>
                  <p className="body whitespace-nowrap"><T t={step.who} /></p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        data-a="facts"
        className="on-dark absolute flex flex-col justify-between"
        style={{ left: 1256, top: 228, width: 552, height: 704, padding: "44px 48px", borderRadius: 28, background: "linear-gradient(160deg, #5E31BE 0%, #2B1263 100%)" }}
      >
        {slide.facts.map((fact) => (
          <div key={fact.icon} data-a="fact" className="line" style={{ gap: 30 }}>
            <span className="flex flex-none items-center justify-center rounded-full" style={{ width: 104, height: 104, border: "3px solid #8A5AF0", color: "var(--amber)" }}>
              <Icon name={fact.icon} size={52} />
            </span>
            <div className="words">
              <h3><T t={fact.title} /></h3>
              <p className="body"><T t={fact.text} /></p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
