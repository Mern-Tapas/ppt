"use client";

import { useRef, type PointerEvent } from "react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { IconRow } from "@/components/ui/IconRow";
import { Img } from "@/components/ui/Img";
import { content, meta } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, gsap, MOTION_OK, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.what;

/** Moves each [data-depth] layer by that many px at most. x and y run from -1 to 1. */
function parallax(area: HTMLElement, x: number, y: number) {
  if (!matchMedia(MOTION_OK).matches) return;
  for (const layer of area.querySelectorAll<HTMLElement>("[data-depth]")) {
    const depth = Number(layer.dataset.depth);
    gsap.to(layer, { x: x * depth, y: y * depth, duration: 0.6, ease: "power2.out", overwrite: true });
  }
}

function onPointerMove(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  parallax(e.currentTarget, ((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
}

export default function What({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    tl.from(q("[data-a=circle]"), { scale: 0.85, opacity: 0, svgOrigin: "640 440", duration: 1.1, ease: "power2.out", stagger: 0.1 }, 0)
      .from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=browser]"), enter({ x: 120, y: 0, duration: 0.7 }), 0.1)
      .from(q("[data-a=phone]"), enter({ y: 90, duration: 0.7 }), 0.45)
      .from(q("[data-a=row-tile]"), enter({ scale: 0.85, y: 0, duration: 0.45, stagger: 0.12 }), 0.4)
      .from(q("[data-a=row-words]"), enter({ y: 20, duration: 0.5, stagger: 0.12 }), 0.5)
      .from(q("[data-a=caption]"), enter({ y: 12 }), 1);
    loops.to(q("[data-a=float]"), { y: -6, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });
  return (
    <SlideFrame
      ref={root}
      id="what"
      phase={phase}
      backdrop={
        <svg className="absolute" width="1020" height="976" viewBox="0 0 1020 976" style={{ left: 900, top: 0 }} aria-hidden>
          <circle data-a="circle" cx="640" cy="440" r="560" fill="#ECE3FC" />
          <circle data-a="circle" cx="640" cy="440" r="410" fill="#DDCDF9" />
        </svg>
      }
    >
      <div data-a="title" className="box" style={{ left: 112, top: 96, width: 640 }}>
        <h2><T t={slide.title} /></h2>
        <p className="body" style={{ maxWidth: 620 }}><T t={slide.subtitle} /></p>
      </div>
      <div className="box" style={{ left: 112, top: 400, width: 660, gap: 44 }}>
        {slide.items.map((item) => <IconRow key={item.icon} item={item} />)}
      </div>

      <div
        className="absolute"
        style={{ left: 800, top: 150, width: 1008, height: 703 }}
        onPointerMove={onPointerMove}
        onPointerLeave={(e) => parallax(e.currentTarget, 0, 0)}
      >
        <div data-a="browser" className="absolute left-0 top-0">
          <div data-depth="4" className="card overflow-hidden" style={{ width: 960, height: 600 }}>
            <div className="line" style={{ height: 56, gap: 12, padding: "0 24px" }}>
              {["#C9B6F2", "#C9B6F2", "var(--purple)"].map((color, i) => (
                <span key={i} className="size-4 rounded-full" style={{ background: color }} />
              ))}
              <p className="cap" lang="en" style={{ marginLeft: 20 }}>{meta.siteLabel}</p>
            </div>
            <Img src="screens/website-home.jpg" alt={ui.websiteHome} width={960} height={544} />
          </div>
        </div>
        <div data-a="phone" className="absolute" style={{ left: 732, top: 150 }}>
          <div data-a="float">
            <div data-depth="8">
              <Img src="screens/website-report-mobile.jpg" alt={ui.websitePhone} width={276} height={553} style={{ borderRadius: 34, border: "9px solid var(--ink)" }} />
            </div>
          </div>
        </div>
      </div>
      <p data-a="caption" className="cap absolute" style={{ left: 800, top: 776, width: 700 }}><T t={slide.caption} /></p>
    </SlideFrame>
  );
}
