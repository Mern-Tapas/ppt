"use client";

import { useRef } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Img } from "@/components/ui/Img";
import { content, meta } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, useSlideMotion, zoomPhoto, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.thanks;
const CORNERS = ["M8 90 V8 H90", "M496 8 H578 V90", "M8 662 V744 H90", "M578 662 V744 H496"];

export default function Thanks({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);

  useSlideMotion(root, phase, (tl, loops, q) => {
    zoomPhoto(tl, q("[data-a=photo]"));
    tl.from(q("[data-a=logo]"), enter(), 0)
      .from(q("[data-a=word]"), { yPercent: 110, duration: 0.7, ease: "power3.out" }, 0.15)
      .from(q("[data-a=line]"), enter({ stagger: 0.12 }), 0.45)
      .from(q("[data-a=corner]"), { strokeDashoffset: 171, duration: 0.55, ease: "power2.out" }, 0.3)
      .from(q("[data-a=qr]"), { opacity: 0, duration: 0.45, ease: "power1.out" }, 0.7) // opacity only: people scan this
      .from(q("[data-a=rosette]"), { opacity: 0, scale: 0.7, duration: 1.2, ease: "power2.out" }, 0.2);
    loops.to(q("[data-a=rosette]"), { rotation: 360, duration: 240, ease: "none", repeat: -1 });
  });

  return (
    <SlideFrame
      ref={root}
      id="thanks"
      phase={phase}
      backdrop={
        <>
          <div data-a="photo" className="absolute left-0 top-0">
            <Img src="photos/thanks-background.jpg" alt="" width={1920} height={976} />
          </div>
          <Guilloche a="rosette" x={1515} y={488} size={1300} color="#C6A9FF" opacity={0.28} />
        </>
      }
    >
      <div data-a="logo" className="absolute" style={{ left: 112, top: 92 }}>
        <Img src="logos/suraag-logo.png" alt={ui.suraagLogo} width={220} height={228} fit="contain" />
      </div>

      <div className="box" style={{ left: 112, top: 346, width: 1090 }}>
        {/* The mask is larger than the line box, so matras are never cut. */}
        <div style={{ clipPath: "inset(-24px -40px 0 -40px)" }}>
          <h2 data-a="word" style={{ fontSize: 210, lineHeight: 1.3, whiteSpace: "nowrap" }}><T t={slide.title} /></h2>
        </div>
        <p data-a="line" className="fullname" style={{ fontSize: 62 }}><T t={slide.statement} /></p>
        <p data-a="line" className="tagline" style={{ marginTop: 14 }}><T t={slide.tagline} /></p>
      </div>

      <svg className="absolute" width="586" height="752" viewBox="0 0 586 752" style={{ left: 1222, top: 112 }} aria-hidden>
        {CORNERS.map((d) => (
          <path key={d} data-a="corner" d={d} stroke="#FFC94D" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="164 400" />
        ))}
      </svg>

      <div data-a="qr" className="absolute" style={{ left: 1258, top: 148, width: 514, height: 680 }}>
        <div className="card flex flex-col items-center justify-center">
          <Img src="logos/qr-suraag-online.png" alt={slide.qrAlt} width={434} height={434} />
          <p className="fullname" lang="en" style={{ color: "var(--purple)", marginTop: 14 }}>{meta.siteLabel}</p>
          <p className="body" style={{ marginTop: 4 }}><T t={slide.qrText} /></p>
        </div>
      </div>
    </SlideFrame>
  );
}
