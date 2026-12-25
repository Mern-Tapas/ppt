"use client";

import { Building2, Star } from "lucide-react";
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
/**
 * An abstract beat map: one zone around each station, not a real map of Indore. Zone borders run between
 * the spokes; a fixed wobble keeps them from looking like a pie chart.
 */
const at = (r: number, deg: number) => [500 + r * Math.cos((deg * Math.PI) / 180), 440 + r * Math.sin((deg * Math.PI) / 180)].map(Math.round).join(" ");
const BORDERS = [-122, -58, 0, 58, 122, 180];
const border = (i: number) => {
  const k = i % 6;
  const deg = BORDERS[k]!;
  return [at(400 + ((k * 37) % 50), deg), at(330, deg + (k % 2 ? 6 : -5)), at(255, deg + (k % 2 ? -5 : 7)), at(150, deg)];
};
const ZONES = BORDERS.map((deg, i) => {
  const rim = [14, 27, 41, 52].map((step, n) => at(392 + (((i * 5 + n) * 29) % 58), deg + step));
  return `M${[...border(i)].reverse().join("L")}L${rim.join("L")}L${border(i + 1).join("L")}Z`;
});
const STREETS = BORDERS.map((deg, i) =>
  [18, 33, 47].map((step, n) => `M${at(165, deg + step)}L${at(270, deg + step + (n - 1) * 6)}L${at(385, deg + step + (i % 2 ? 4 : -4))}`).join("") +
  [225, 305].map((r) => `M${at(r, deg + 8)}L${at(r + 16, deg + 30)}L${at(r - 6, deg + 54)}`).join(""),
).join("");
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
      .from(a("zone"), { opacity: 0, scale: 0.8, svgOrigin: "500 440", duration: 0.6, ease: "power3.out", stagger: 0.07 }, 0.15)
      .from(a("streets"), { opacity: 0, duration: 0.8 }, 0.7)
      .from(a("ring"), { scale: 0.5, opacity: 0, svgOrigin: "500 440", duration: 0.6, ease: "power2.out", stagger: 0.12 }, 0.2)
      .from(a("spoke"), { strokeDashoffset: 1.03, duration: 0.45, ease: "power2.out" }, 0.45)
      .from(a("node"), enter({ y: 0, scale: 0.9, duration: 0.4, stagger: 0.07 }), 0.6);
    STATIONS.forEach(({ x, y }, i) => {
      loops.to(a(`report-${i}`), { x, y, duration: 3.6, ease: "sine.inOut", repeat: -1, repeatDelay: 1.2 }, i * 0.8)
        // The zone lights up as its report arrives.
        .to(a(`lit-${i}`), { keyframes: [{ opacity: 0.55, duration: 0.5 }, { opacity: 0, duration: 1.1 }], repeat: -1, repeatDelay: 3.2 }, i * 0.8 + 3);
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
        {ZONES.map((d, i) => (
          <g key={d} data-a="zone" strokeLinejoin="round">
            <path d={d} fill={i % 2 ? "#2C1A5E" : "#251650"} stroke="#6A4FC0" strokeWidth="3" />
            <path d={d} fill="#7C4BE4" style={{ opacity: hovered === i ? 0.75 : 0, transition: FADE }} />
            <path data-a={`lit-${i}`} d={d} fill="#8A5AF0" opacity="0" />
          </g>
        ))}
        <path data-a="streets" d={STREETS} stroke="#8A6BE0" strokeWidth="2" opacity="0.35" />
        <circle data-a="ring" cx="500" cy="440" r="182" fill="#3A2180" stroke="#8A6BE0" strokeWidth="3" />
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
          box={{ left: HUB.x + x - 122, top: HUB.y + y - 44, width: 244, height: 88 }}
          surfaceStyle={{ borderRadius: 20, background: "#FFFFFF", opacity: dimmed(i) ? 0.45 : 1, transition: FADE }}
          className="!flex-row items-center justify-center"
          style={{ gap: 14 }}
          onHover={(on) => setHovered(on ? i : null)}
        >
          {i === 3 ? <Star size={34} color="#5E31BE" aria-hidden /> : <Building2 size={34} color="#5E31BE" aria-hidden />}
          <p className="hd whitespace-nowrap" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3, color: "#3B1C82", paddingTop: 6 }}><T t={name} /></p>
        </Card>
      ))}
    </SlideFrame>
  );
}
