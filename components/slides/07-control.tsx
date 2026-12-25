"use client";

import { useRef, useState } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { IconRow } from "@/components/ui/IconRow";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.control;

/** Hub to station, clockwise from the top, in the order of `nodes` in content.json. */
const SPOKES: [number, number][] = [[0, -340], [329, -170], [329, 170], [0, 340], [-329, 170], [-329, -170]];
const STATIONS = SPOKES.flatMap(([x, y], i) => {
  const name = slide.nodes[i];
  return name ? [{ x, y, name }] : [];
});
const HUB = { x: 1360, y: 484 };
const FADE = "opacity 0.2s ease-out";

export default function Control({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const { tr } = useLang();
  const [hovered, setHovered] = useState<number | null>(null);
  const dimmed = (i: number) => hovered !== null && hovered !== i;

  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    tl.from(a("title"), enter(), 0)
      .from(a("hub"), { scale: 0.6, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.05)
      .from(a("row-tile"), enter({ stagger: 0.1 }), 0.05)
      .from(a("row-words"), enter({ stagger: 0.1 }), 0.12)
      .from(a("ring"), { scale: 0.5, opacity: 0, svgOrigin: "500 440", duration: 0.6, ease: "power2.out", stagger: 0.12 }, 0.2)
      .from(a("spoke"), { strokeDashoffset: 1.03, duration: 0.45, ease: "power2.out" }, 0.45)
      .from(a("node"), enter({ y: 0, scale: 0.9, duration: 0.4, stagger: 0.07 }), 0.6);
    STATIONS.forEach(({ x, y }, i) => {
      loops.to(a(`report-${i}`), { x, y, duration: 3.6, ease: "sine.inOut", repeat: -1, repeatDelay: 1.2 }, i * 0.8);
    });
  });

  return (
    <SlideFrame ref={root} id="control" phase={phase}>
      <div className="box" style={{ left: 112, top: 96, width: 720 }}>
        <h2 data-a="title"><T t={slide.title} /></h2>
        <p data-a="title" className="body"><T t={slide.subtitle} /></p>
      </div>
      <div className="box" style={{ left: 112, top: 380, width: 700, gap: 50 }}>
        {slide.items.map((item) => <IconRow key={item.icon} item={item} />)}
      </div>
      <svg role="img" aria-label={tr(ui.hub)} className="absolute" style={{ left: 860, top: 44 }} width="1000" height="890" viewBox="0 0 1000 890" fill="none">
        <circle data-a="ring" cx="500" cy="440" r="190" fill="#3A2180" />
        <circle data-a="ring" cx="500" cy="440" r="270" stroke="#5A45A0" strokeWidth="2" />
        <circle data-a="ring" cx="500" cy="440" r="395" stroke="#44337A" strokeWidth="2" strokeDasharray="6 12" />
        {STATIONS.map(({ x, y }, i) => {
          const d = `M500 440 l${x} ${y}`;
          return (
            // CSS fades the group on hover; GSAP draws the line and moves the dot inside it.
            <g key={d} style={{ opacity: dimmed(i) ? 0.2 : 1, transition: FADE }}>
              <path data-a="spoke" d={d} pathLength="1" strokeDasharray="1 2" strokeDashoffset="0" stroke="#A47CF5" strokeWidth="5" />
              <path d={d} stroke="#FFFFFF" strokeWidth="7" style={{ opacity: hovered === i ? 1 : 0, transition: FADE }} />
              <circle data-a={`report-${i}`} cx="500" cy="440" r="10" fill="#FFC94D" />
            </g>
          );
        })}
      </svg>
      <div
        data-a="hub"
        className="box items-center justify-center"
        style={{ left: HUB.x - 140, top: HUB.y - 140, width: 280, height: 280, borderRadius: 140, background: "linear-gradient(135deg,#8A5AF0 0%,#5E31BE 100%)", color: "#FFFFFF" }}
      >
        <Icon name="users" size={76} />
        <p className="hd text-center" style={{ width: 200, fontSize: 42, fontWeight: 800, lineHeight: 1.25, paddingTop: 10 }}><T t={slide.hub} /></p>
      </div>
      {STATIONS.map(({ x, y, name }, i) => (
        <Card
          key={i}
          a="node"
          surface="plain"
          box={{ left: HUB.x + x - 110, top: HUB.y + y - 44, width: 220, height: 88 }}
          surfaceStyle={{ borderRadius: 20, background: "#FFFFFF", opacity: dimmed(i) ? 0.45 : 1, transition: FADE }}
          className="items-center justify-center"
          onHover={(on) => setHovered(on ? i : null)}
        >
          <p className="hd whitespace-nowrap" style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.3, color: "#3B1C82", paddingTop: 6 }}><T t={name} /></p>
        </Card>
      ))}
    </SlideFrame>
  );
}
