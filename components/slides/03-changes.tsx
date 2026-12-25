"use client";

import { Check } from "lucide-react";
import { useRef } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { EmptyField, NumberSwitch } from "@/components/art/pictograms";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Img } from "@/components/ui/Img";
import { NumberBadge } from "@/components/ui/NumberBadge";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.changes;

// By card number: 1 to 4 are what the visitor sees, 5 to 7 what happens to private data.
const boxes: Record<number, { left: number; top: number; width: number; height: number }> = {
  1: { left: 112, top: 164, width: 344, height: 392 },
  2: { left: 480, top: 164, width: 392, height: 392 },
  3: { left: 896, top: 164, width: 496, height: 392 },
  4: { left: 1416, top: 164, width: 392, height: 392 },
  5: { left: 112, top: 580, width: 528, height: 368 },
  6: { left: 664, top: 580, width: 640, height: 368 },
  7: { left: 1328, top: 580, width: 480, height: 368 },
};
const shots: Record<number, { width: number; height: number }> = { 2: { width: 328, height: 136 }, 3: { width: 432, height: 219 }, 4: { width: 328, height: 136 } };

/** Card 7: the data tags come off the uploaded photo. */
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
      .from(a("seal"), { opacity: 0, scale: 1.8, duration: 0.35, ease: "power2.in" }, 0.85)
      .from(a("digit"), { opacity: 1, duration: 0.2, stagger: { each: 0.05, from: "end" } }, 1.05)
      .from(a("accepted"), { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(1.8)" }, 1.65)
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
        const shot = shots[number];
        const heading = (
          <div className="line" style={{ gap: 20 }}>
            <NumberBadge n={number} />
            <h3 style={{ fontSize: en ? 34 : 38, lineHeight: 1.25 }}><T t={title} /></h3>
          </div>
        );
        const words = text && <p className="body" style={{ fontSize: en ? 27 : 28 }}><T t={text} /></p>;
        return (
          <Card
            key={number}
            a="card"
            box={boxes[number]!}
            className="justify-between"
            style={{ padding: "28px 32px" }}
          >
            {heading}
            {number === 1 && image && (
              <div className="relative flex items-center justify-center" style={{ height: 252, borderRadius: 18, background: "#E9E0FB" }}>
                <div data-a="header" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
                  <Img src={image} alt={alt ?? ""} width={256} height={45} style={{ borderRadius: 10 }} />
                </div>
                <span data-a="seal" className="absolute flex items-center justify-center rounded-full" style={{ right: 20, bottom: 20, width: 64, height: 64, background: "#1FA055", color: "#fff" }}>
                  <Check size={36} strokeWidth={3.5} aria-hidden />
                </span>
              </div>
            )}
            {number < 5 && words}
            {number === 5 && <EmptyField />}
            {number === 6 && <NumberSwitch />}
            {number === 7 && <Exif />}
            {number > 4 && words}
            {shot && image && (
              <div className="relative">
                <Img src={image} alt={alt ?? ""} {...shot} style={{ objectPosition: "left", borderRadius: 18, border: "2px solid #5A45A0" }} />
                {/* Placed on the star and on the three rows of the screenshots. */}
                {number === 4 && <span data-a="ring" className="absolute rounded-full opacity-0" style={{ left: 266, top: 18, width: 38, height: 38, border: "3px solid var(--red)" }} />}
                {number === 3 && <span data-a="mark" className="absolute opacity-0" style={{ left: 9, top: 11, width: 192, height: 36, borderRadius: 12, background: "rgba(198,169,255,0.2)", border: "2px solid #C6A9FF" }} />}
              </div>
            )}
          </Card>
        );
      })}
    </SlideFrame>
  );
}
