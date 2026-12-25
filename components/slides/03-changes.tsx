"use client";

import { useRef } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { Img } from "@/components/ui/Img";
import { NumberBadge } from "@/components/ui/NumberBadge";
import { content } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";

const slide = content.changes;

// By card number. 1, 4 and 5 stand in the left column, 2 and 3 on the right.
const boxes: Record<number, { left: number; top: number; width: number; height: number }> = {
  1: { left: 112, top: 180, width: 600, height: 240 },
  2: { left: 736, top: 180, width: 1072, height: 372 },
  3: { left: 736, top: 576, width: 1072, height: 372 },
  4: { left: 112, top: 444, width: 600, height: 240 },
  5: { left: 112, top: 708, width: 600, height: 240 },
};
// English titles and card 4 run longer: same column, but card 4 takes height from its neighbours.
const boxesEn: typeof boxes = {
  ...boxes,
  1: { left: 112, top: 180, width: 600, height: 216 },
  4: { left: 112, top: 420, width: 600, height: 288 },
  5: { left: 112, top: 732, width: 600, height: 216 },
};

export default function Changes({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const en = useLang().lang === "en";
  useSlideMotion(root, phase, (tl, _loops, q) => {
    const ring = q("[data-a=ring]");
    const mark = q("[data-a=mark]");
    const move = { duration: 0.3, ease: "power2.inOut" };
    tl.from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=card]"), enter({ stagger: 0.11 }), 0.1)
      // Both marks end invisible, which is also their state in JSX.
      .fromTo(ring, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, 0.95)
      .to(ring, { opacity: 0, scale: 1.5, duration: 0.6, ease: "power1.out" }, 1.4)
      .fromTo(mark, { opacity: 0, y: 0 }, { opacity: 1, duration: 0.2 }, 1.05)
      .to(mark, { y: 76, ...move }, 1.4)
      .to(mark, { y: 181, ...move }, 1.85)
      .to(mark, { opacity: 0, duration: 0.2 }, 2.3);
  });
  return (
    <SlideFrame ref={root} id="changes" phase={phase}>
      <div data-a="title" className="box" style={{ left: 112, top: 40, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
      </div>
      {slide.items.map(({ number, title, text, image, alt }) =>
        image && text ? (
          <Card key={number} a="card" box={boxes[number]!} className="!flex-row items-center justify-between" style={{ padding: 36 }}>
            <div className="words" style={{ width: 320, gap: 18 }}>
              <NumberBadge n={number} />
              <div className="words">
                <h3><T t={title} /></h3>
                <p className="body"><T t={text} /></p>
              </div>
            </div>
            <div className="relative">
              <Img src={image} alt={alt ?? ""} width={660} height={250} style={{ borderRadius: 18, border: "2px solid #5A45A0" }} />
              {/* Placed on the star and on the three rows of the screenshots. */}
              {number === 2 && <span data-a="ring" className="absolute rounded-full opacity-0" style={{ left: 347, top: 20, width: 26, height: 26, border: "3px solid var(--red)" }} />}
              {number === 3 && <span data-a="mark" className="absolute opacity-0" style={{ left: 10, top: 16, width: 220, height: 38, borderRadius: 12, background: "rgba(198,169,255,0.2)", border: "2px solid #C6A9FF" }} />}
            </div>
          </Card>
        ) : (
          <Card key={number} a="card" box={(en ? boxesEn : boxes)[number]!} className="justify-center" style={{ padding: "0 32px", gap: 18 }}>
            <div className="line">
              <NumberBadge n={number} />
              <h3 style={{ fontSize: en ? 36 : 40 }}><T t={title} /></h3>
            </div>
            {image && <Img src={image} alt={alt ?? ""} width={500} height={88} style={{ borderRadius: 14 }} />}
            {text && <p className="body"><T t={text} /></p>}
          </Card>
        ),
      )}
    </SlideFrame>
  );
}
