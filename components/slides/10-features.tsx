"use client";

import { useRef } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.features;
const COLUMN = 578;
const ROW = 184;

/** The yellow numbered tent that police put beside each piece of evidence. Outlined while a feature is unfinished. */
function Marker({ n, open }: { n: number; open: boolean }) {
  return (
    <svg className="absolute left-0 top-0" width="96" height="100" viewBox="0 0 96 100" aria-hidden>
      <ellipse data-a="shadow" cx="48" cy="90" rx="46" ry="7" fill="#150A33" opacity="0.45" />
      <g data-a="marker">
        <path d="M66 10L92 84L80 88Z" fill="#B97F12" />
        <path d="M22 10H66Q70 10 71 14L82 82Q83 88 77 88H11Q5 88 6 82L17 14Q18 10 22 10Z" fill={open ? "#2B1263" : "#FFC94D"} stroke="#FFC94D" strokeWidth="4" strokeDasharray={open ? "9 6" : undefined} />
        <text className="hd" x="44" y="68" textAnchor="middle" fontSize="46" fontWeight="800" fill={open ? "#FFC94D" : "#2A1A00"}>{n}</text>
      </g>
    </svg>
  );
}

export default function Features({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const en = useLang().lang === "en";
  useSlideMotion(root, phase, (tl, loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    // Set down one after another, 1 to 12.
    const each = 0.09;
    tl.from(a("title"), enter(), 0)
      .from(a("rosette"), { opacity: 0, scale: 0.7, duration: 1.2, ease: "power2.out" }, 0.1)
      .from(a("rule"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7, ease: "power2.inOut", stagger: 0.1 }, 0.2)
      .from(a("marker"), { opacity: 0, y: -46, duration: 0.35, ease: "power2.in", stagger: each }, 0.3)
      .from(a("shadow"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.35, ease: "power2.in", stagger: each }, 0.3)
      .from(a("words"), enter({ x: -18, y: 0, duration: 0.45, stagger: each }), 0.5);
    loops.to(a("rosette"), { rotation: 360, duration: 240, ease: "none", repeat: -1 }, 0);
  });
  return (
    <SlideFrame ref={root} id="features" phase={phase} backdrop={<Guilloche a="rosette" x={1660} y={140} size={1200} color="#C6A9FF" opacity={0.16} />}>
      <div data-a="title" className="box" style={{ left: 112, top: 36, width: 1560 }}>
        <h2 style={{ fontSize: 76 }}><T t={slide.title} /></h2>
        <p className="body" style={{ color: "#E6DBFF" }}><T t={slide.subtitle} /></p>
      </div>
      {[0, 1, 2, 3].map((row) => (
        <div key={row} data-a="rule" className="absolute" style={{ left: 112, top: 204 + row * ROW, width: 1696, height: 2, background: "rgba(198,169,255,0.38)" }} />
      ))}
      <ol>
        {slide.items.map(({ title, text, status }, i) => (
          <li key={i} className="absolute" style={{ left: 112 + (i % 3) * COLUMN, top: 230 + Math.floor(i / 3) * ROW, width: 540 }}>
            <Marker n={i + 1} open={!!status} />
            <div data-a="words" className="words" style={{ marginLeft: 116 }}>
              <h3 className="whitespace-nowrap" style={{ fontSize: en ? 29 : 33, lineHeight: 1.3 }}><T t={title} /></h3>
              <p className="cap" style={{ fontSize: 25, lineHeight: 1.36, marginTop: 4, color: "#E6DBFF", textWrap: "pretty" }}>
                <T t={text} />
                {status && <span style={{ color: "var(--amber)", fontWeight: 600 }}> <T t={status} /></span>}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SlideFrame>
  );
}
