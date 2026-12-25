"use client";

import { useRef } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { NumberSwitch } from "@/components/art/pictograms";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Img } from "@/components/ui/Img";
import { NumberBadge } from "@/components/ui/NumberBadge";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.changes;

// By card number: 1 and 2 above, 3 to 5 below, so the eye reads them in order.
const boxes: Record<number, { left: number; top: number; width: number; height: number }> = {
  1: { left: 112, top: 172, width: 600, height: 338 },
  2: { left: 736, top: 172, width: 1072, height: 338 },
  3: { left: 112, top: 534, width: 640, height: 414 },
  4: { left: 776, top: 534, width: 560, height: 414 },
  5: { left: 1360, top: 534, width: 448, height: 414 },
};

/** Card 5: the data tags come off the uploaded photo. */
function Exif() {
  return (
    <div className="relative" style={{ width: 384, height: 128 }}>
      <Img src="photos/report-a.jpg" alt={ui.reportAPhoto} width={192} height={128} style={{ borderRadius: 14 }} />
      {[96, 132, 74].map((width, i) => (
        <div key={i} data-a="tag" className="absolute flex items-center" style={{ left: 212, top: 6 + i * 44, width: 172, height: 30, gap: 10, opacity: 0.55 }}>
          <span className="flex-none rounded-full bg-[#8F86A3]" style={{ width: 14, height: 14 }} />
          <span className="rounded-full bg-[#CFC6DE]" style={{ width, height: 12 }} />
          <span data-a="tag-strike" className="absolute bg-red" style={{ left: 0, top: 13, width: width + 24, height: 4, borderRadius: 2 }} />
        </div>
      ))}
    </div>
  );
}

export default function Changes({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const en = useLang().lang === "en";
  useSlideMotion(root, phase, (tl, _loops, q) => {
    const a = (name: string) => q(`[data-a="${name}"]`);
    const move = { duration: 0.3, ease: "power2.inOut" };
    tl.from(a("title"), enter(), 0)
      .from(a("rosette"), { opacity: 0, rotation: 30, duration: 1.6, ease: "power2.out" }, 0)
      .from(a("card"), enter({ y: 44, stagger: 0.11 }), 0.1)
      .from(a("header"), { clipPath: "inset(0% 100% 0% 0%)", duration: 0.6, ease: "power2.inOut" }, 0.35)
      // Both marks end invisible, which is also their state in JSX.
      .fromTo(a("ring"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, 0.95)
      .to(a("ring"), { opacity: 0, scale: 1.5, duration: 0.6, ease: "power1.out" }, 1.4)
      .fromTo(a("mark"), { opacity: 0, y: 0 }, { opacity: 1, duration: 0.2 }, 1.05)
      .to(a("mark"), { y: 67, ...move }, 1.35)
      .to(a("mark"), { y: 160, ...move }, 1.75)
      .to(a("mark"), { opacity: 0, duration: 0.2 }, 2.2)
      .from(a("knob"), { x: 56, duration: 0.45, ease: "power2.inOut" }, 1.2)
      .from(a("cut"), { opacity: 0, duration: 0.3 }, 1.5)
      .from(a("tag"), { opacity: 1, x: -10, duration: 0.35, stagger: 0.12 }, 1.35)
      .from(a("tag-strike"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.3, ease: "power2.inOut", stagger: 0.12 }, 1.35);
  });
  return (
    <SlideFrame ref={root} id="changes" phase={phase} backdrop={<Guilloche a="rosette" x={1600} y={60} size={1100} color="#5E31BE" opacity={0.13} />}>
      <div data-a="title" className="box" style={{ left: 112, top: 36, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
      </div>
      {slide.items.map(({ number, title, text, image, alt }) => {
        const wide = number === 2;
        const heading = (
          <div className={wide ? "words" : "line"} style={{ gap: wide ? 16 : 22 }}>
            <NumberBadge n={number} />
            <h3 style={{ fontSize: en ? 36 : 40, lineHeight: 1.25 }}><T t={title} /></h3>
          </div>
        );
        const words = text && <p className="body" style={{ fontSize: en && number === 4 ? 27 : 29 }}><T t={text} /></p>;
        return (
          <Card
            key={number}
            a="card"
            box={boxes[number]!}
            className={wide ? "!flex-row items-center justify-between" : "justify-between"}
            style={{ padding: number === 1 ? "44px 32px" : wide ? 36 : "30px 32px" }}
          >
            {wide ? <div className="words" style={{ width: 380, gap: 6 }}>{heading}{words}</div> : heading}
            {number === 1 && image && (
              <div data-a="header" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
                <Img src={image} alt={alt ?? ""} width={536} height={94} style={{ borderRadius: 14 }} />
              </div>
            )}
            {number === 3 && words}
            {number === 4 && <NumberSwitch />}
            {number === 5 && <Exif />}
            {number > 3 && words}
            {(number === 2 || number === 3) && image && (
              <div className="relative">
                <Img src={image} alt={alt ?? ""} width={wide ? 600 : 576} height={wide ? 227 : 218} style={{ borderRadius: 18, border: "2px solid #5A45A0" }} />
                {/* Placed on the star and on the three rows of the screenshots. */}
                {wide && <span data-a="ring" className="absolute rounded-full opacity-0" style={{ left: 316, top: 19, width: 22, height: 22, border: "3px solid var(--red)" }} />}
                {!wide && <span data-a="mark" className="absolute opacity-0" style={{ left: 9, top: 11, width: 192, height: 36, borderRadius: 12, background: "rgba(198,169,255,0.2)", border: "2px solid #C6A9FF" }} />}
              </div>
            )}
          </Card>
        );
      })}
    </SlideFrame>
  );
}
