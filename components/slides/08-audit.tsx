"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { content } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.audit;
const STEP = 346; // px between two points on the line
const LINE = STEP * (slide.timeline.length - 1);
const DRAW = 0.9;

export default function Audit({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useSlideMotion(root, phase, (tl, _loops, q) => {
    const fills = q("[data-a=fill]");
    const cards = q("[data-a=card]");
    tl.from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=ring]"), { opacity: 0, duration: 0.3 }, 0)
      .from(q("[data-a=line]"), { strokeDashoffset: LINE, duration: DRAW, ease: "none" }, 0.2);
    // The line moves at constant speed, so it reaches point i after i equal parts.
    slide.timeline.forEach((_, i) => {
      const at = 0.2 + (DRAW * i) / (slide.timeline.length - 1);
      tl.from(fills[i]!, { clipPath: "circle(0% at 50% 50%)", duration: 0.35, ease: "power2.out" }, at)
        .from(cards[i]!, enter({ duration: 0.5 }), at);
    });
    tl.from(q("[data-a=caption]"), enter({ y: 0, duration: 0.4 }), 1.4).from(q("[data-a=facts]"), enter(), 1.5);
  });

  return (
    <SlideFrame ref={root} id="audit" phase={phase}>
      <div data-a="title" className="box" style={{ left: 112, top: 52, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
        <p className="body"><T t={slide.subtitle} /></p>
      </div>

      <svg className="absolute" width="1696" height="100" viewBox="0 0 1696 100" style={{ left: 112, top: 286 }} aria-hidden>
        <path data-a="line" d={`M156 50 h${LINE}`} stroke="#BFA4F4" strokeWidth="8" strokeDasharray={LINE} />
      </svg>

      {slide.timeline.map((step, i) => (
        <div key={step.time}>
          <div className="absolute" style={{ left: 218 + i * STEP, top: 286, width: 100, height: 100 }}>
            <div data-a="ring" className="absolute inset-0 rounded-full border-4 border-[#BFA4F4] bg-light-bg" />
            <motion.div
              className="absolute inset-0"
              animate={hovered === i ? "on" : "off"}
              initial={false}
              variants={{ on: { scale: 1.03 }, off: { scale: 1 } }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <motion.div
                className="absolute -inset-[12px] rounded-full border-[6px] border-purple-light"
                variants={{ on: { opacity: 1 }, off: { opacity: 0 } }}
                transition={{ duration: 0.2 }}
              />
              <div data-a="fill" style={{ clipPath: "circle(75% at 50% 50%)" }}>
                <IconTile icon={step.icon} iconSize={52} style={{ width: 100, height: 100, borderRadius: 50 }} />
              </div>
            </motion.div>
          </div>
          <Card
            a="card"
            box={{ left: 112 + i * STEP, top: 410, width: 312, height: 246 }}
            className="items-center justify-center text-center"
            onHover={(on) => setHovered(on ? i : null)}
          >
            <p className="hd" style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.3, color: "var(--purple)" }}>{step.time}</p>
            <h3 style={{ fontSize: 38 }}><T t={step.title} /></h3>
            <p className="body" style={{ marginTop: 6 }}><T t={step.who} /></p>
          </Card>
        </div>
      ))}

      <p data-a="caption" className="cap absolute" style={{ left: 112, top: 676, width: 900 }}><T t={slide.caption} /></p>

      <div
        data-a="facts"
        className="on-dark absolute flex items-center justify-between"
        style={{ left: 112, top: 744, width: 1696, height: 186, padding: "0 56px", borderRadius: 28, background: "linear-gradient(100deg, #2B1263 0%, #5E31BE 100%)" }}
      >
        {slide.facts.map((fact) => (
          <div key={fact.icon} className="line">
            <Icon name={fact.icon} size={60} style={{ color: "var(--amber)" }} />
            <div className="words">
              <h3><T t={fact.title} /></h3>
              <p className="cap"><T t={fact.text} /></p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
