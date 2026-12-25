"use client";

import { useRef } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Img } from "@/components/ui/Img";
import { Pill } from "@/components/ui/Pill";
import { content, type Text } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.progress;
const { photoAnalysis, duplicates } = slide;
const [packet, vehicle, generated] = photoAnalysis.labels as [Text, Text, Text];

/** The same thing in both photos: grey shirt, packet, maroon shirt. Coordinates on the card. */
const MATCHES = [
  [116, 160, 741, 180],
  [186, 197, 654, 217],
  [241, 160, 581, 142],
] as const;

const CORNERS = ["M16 66 V16 H66", "M770 16 H820 V66", "M16 384 V434 H66", "M820 384 V434 H770"];

// The scan line rests at y = 222 and travels 190px to each side.
const TRAVEL = 190;
const SCAN = { start: 0.6, duration: 1.2 };
const crossing = (y: number) => SCAN.start + ((y - (222 - TRAVEL)) / (2 * TRAVEL)) * SCAN.duration;

export default function Progress({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const { tr } = useLang();

  useSlideMotion(root, phase, (tl, loops, q) => {
    const scan = q("[data-a=scan]");
    tl.from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=card]"), enter({ stagger: 0.12 }), 0.1)
      .from(q("[data-a=corner]"), { strokeDashoffset: 100, duration: 0.5, ease: "power2.out" }, 0.4)
      .fromTo(scan, { y: -TRAVEL }, { y: TRAVEL, duration: SCAN.duration, ease: "none" }, SCAN.start)
      .from(scan, { opacity: 0, duration: 0.15 }, SCAN.start);

    // Each box is uncovered from top to bottom by the passing line.
    for (const [name, top, height] of [["packet", 193, 66], ["vehicle", 229, 191]] as const) {
      const at = crossing(top);
      tl.from(q(`[data-a=${name}-box]`), { clipPath: "inset(0% 0% 100% 0%)", duration: crossing(top + height) - at, ease: "none" }, at)
        .from(q(`[data-a=${name}-label]`), enter({ y: 0, duration: 0.3 }), at);
    }

    // The question about the whole photo comes once the line has passed over it.
    tl.from(q("[data-a=generated-label]"), enter({ y: 0, x: -16, duration: 0.35 }), SCAN.start + SCAN.duration);

    tl.from(q("[data-a=report-a]"), { opacity: 0, x: -200, rotation: 0, duration: 0.7, ease: "power3.out" }, 0.45)
      .from(q("[data-a=report-b]"), { opacity: 0, x: 200, rotation: 0, duration: 0.7, ease: "power3.out" }, 0.45)
      .from(q("[data-a=match-dot]"), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.25, stagger: 0.04 }, 1.1)
      .from(q("[data-a=match]"), { strokeDashoffset: 1.02, duration: 0.5, ease: "power1.inOut", stagger: 0.08 }, 1.25)
      .from(q("[data-a=equals]"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.4, ease: "power2.out" }, 1.6);

    // immediateRender off: the entrance decides where the line starts.
    loops
      .fromTo(scan, { y: TRAVEL }, { y: -TRAVEL, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true, immediateRender: false }, 0)
      .to(q("[data-a=status]"), { opacity: 0.75, duration: 1.8, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
  });

  return (
    <SlideFrame ref={root} id="progress" phase={phase}>
      <div data-a="title" className="box" style={{ left: 112, top: 40, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
        <p className="body"><T t={slide.subtitle} /></p>
      </div>

      <Card a="card" surface="glass" box={{ left: 112, top: 206, width: 836, height: 728 }} className="relative overflow-hidden">
        <Img src="photos/citizen-phone-capture.jpg" alt={photoAnalysis.alt} width={836} height={450} className="absolute left-0 top-0" />
        <svg className="absolute left-0 top-0" width="836" height="450" viewBox="0 0 836 450" role="img" aria-label={tr(ui.scan)}>
          <rect width="836" height="450" fill="#2B1263" fillOpacity="0.18" />
          {CORNERS.map((d) => (
            <path key={d} data-a="corner" d={d} stroke="#FFF" strokeWidth="7" fill="none" strokeDasharray="100" />
          ))}
        </svg>
        <div data-a="packet-box" className="absolute rounded-[10px] border-[5px] border-amber" style={{ left: 474, top: 193, width: 118, height: 66, clipPath: "inset(0% 0% 0% 0%)" }} />
        <div data-a="vehicle-box" className="absolute rounded-[10px] border-[5px] border-[#C6A9FF]" style={{ left: 707.5, top: 229.5, width: 105, height: 191, clipPath: "inset(0% 0% 0% 0%)" }} />
        <div data-a="scan" className="absolute bg-[#C6A9FF]" style={{ left: 24, top: 222, width: 788, height: 5 }} />
        <Pill a="packet-label" tone="amber" className="absolute" style={{ left: 474, top: 138 }}><T t={packet} /></Pill>
        {/* Right-aligned with its box, so the longer English word grows inwards. */}
        <Pill a="vehicle-label" tone="white" className="absolute" style={{ right: 24, top: 174 }}><T t={vehicle} /></Pill>
        <Pill a="generated-label" tone="white" className="absolute" style={{ left: 40, top: 40 }}><T t={generated} /></Pill>
        <Feature title={photoAnalysis.title} text={photoAnalysis.text} />
      </Card>

      <Card a="card" surface="glass" box={{ left: 972, top: 206, width: 836, height: 728 }} className="relative overflow-hidden">
        <div className="absolute left-0 top-0" style={{ width: 836, height: 450, background: "linear-gradient(135deg, #7C4BE4 0%, #3A1C86 100%)" }} />
        <Report a="report-a" left={64} tilt={-5} src="photos/report-a.jpg" alt={ui.reportAPhoto} label={duplicates.reportA} />
        <Report a="report-b" left={482} tilt={5} src="photos/report-b.jpg" alt={ui.reportBPhoto} label={duplicates.reportB} />
        <svg className="absolute left-0 top-0" width="836" height="450" viewBox="0 0 836 450" fill="none" aria-hidden>
          {MATCHES.map(([x1, y1, x2, y2]) => (
            <g key={x1}>
              <path data-a="match" d={`M${x1} ${y1}L${x2} ${y2}`} pathLength="1" strokeDasharray="1 2" stroke="#FFC94D" strokeWidth="4" />
              <circle data-a="match-dot" cx={x1} cy={y1} r="9" fill="#FFC94D" stroke="#2A1A00" strokeWidth="3" />
              <circle data-a="match-dot" cx={x2} cy={y2} r="9" fill="#FFC94D" stroke="#2A1A00" strokeWidth="3" />
            </g>
          ))}
        </svg>
        <svg data-a="equals" className="absolute" width="140" height="140" viewBox="0 0 140 140" style={{ left: 348, top: 155 }} role="img" aria-label={tr(ui.equals)}>
          <circle cx="70" cy="70" r="62" fill="#FFC94D" />
          <path d="M42 56 H98 M42 84 H98" stroke="#2A1A00" strokeWidth="12" strokeLinecap="round" />
        </svg>
        <Feature title={duplicates.title} text={duplicates.text} />
      </Card>
    </SlideFrame>
  );
}

function Feature({ title, text }: { title: Text; text: Text }) {
  return (
    <div className="absolute" style={{ left: 40, top: 478, width: 756 }}>
      <div className="line justify-between">
        <h3 style={{ fontSize: 48 }}><T t={title} /></h3>
        <Pill a="status" tone="amber"><T t={slide.status} /></Pill>
      </div>
      <p className="body" style={{ fontSize: 33, marginTop: 12, textWrap: "balance" }}><T t={text} /></p>
    </div>
  );
}

function Report({ a, left, tilt, src, alt, label }: { a: string; left: number; tilt: number; src: string; alt: Text; label: Text }) {
  return (
    <div
      data-a={a}
      className="absolute flex flex-col gap-3 bg-white"
      style={{ left, top: 62, width: 290, height: 320, padding: 16, borderRadius: 22, transform: `rotate(${tilt}deg)` }}
    >
      <Img src={src} alt={alt} width={258} height={180} style={{ borderRadius: 12 }} />
      <p className="hd text-ink" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3 }}><T t={label} /></p>
      <div style={{ width: 200, height: 12, borderRadius: 6, background: "#D9CBF7" }} />
    </div>
  );
}
