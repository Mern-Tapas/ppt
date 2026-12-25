"use client";

import { useRef } from "react";
import { pictograms } from "@/components/art/pictograms";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Img } from "@/components/ui/Img";
import { content, meta } from "@/lib/content";
import { T } from "@/lib/i18n";
import { enter, pointerParallax, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.what;

export default function What({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    tl.from(q("[data-a=circle]"), { scale: 0.85, opacity: 0, svgOrigin: "640 440", duration: 1.1, ease: "power2.out", stagger: 0.1 }, 0)
      .from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=browser]"), { opacity: 0, x: 200, rotationY: -28, transformPerspective: 2200, duration: 0.9, ease: "power3.out" }, 0.05)
      .from(q("[data-a=phone]"), { opacity: 0, y: 160, rotation: 7, duration: 0.8, ease: "power3.out" }, 0.4)
      .from(q("[data-a=picto]"), enter({ scale: 0.8, y: 0, duration: 0.5, stagger: 0.12 }), 0.3)
      .from(q("[data-a=row-words]"), enter({ x: -24, y: 0, duration: 0.5, stagger: 0.12 }), 0.4)
      .from(q("[data-a=route]"), { clipPath: "inset(0% 0% 0% 100%)", duration: 0.6, ease: "power1.inOut" }, 1.1)
      .from(q("[data-a=police]"), { opacity: 0, scale: 0.7, duration: 0.5, ease: "power3.out" }, 1.55)
      .from(q("[data-a=caption]"), enter({ y: 12 }), 1);
    loops
      .to(q("[data-a=float]"), { y: -6, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0)
      // The tip travels from the phone to Indore Police.
      .fromTo(q("[data-a=tip]"), { attr: { "stroke-dashoffset": 0.02 } }, { attr: { "stroke-dashoffset": -1 }, duration: 1.8, ease: "power1.inOut", repeat: -1, repeatDelay: 1.4, immediateRender: false }, 0);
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
      <div data-a="title" className="box" style={{ left: 112, top: 84, width: 640 }}>
        <h2><T t={slide.title} /></h2>
        <p className="body" style={{ maxWidth: 620 }}><T t={slide.subtitle} /></p>
      </div>
      <div className="box" style={{ left: 112, top: 392, width: 670, gap: 52 }}>
        {slide.items.map((item) => {
          const Pictogram = pictograms[item.icon]!;
          return (
            <div key={item.icon} className="line">
              <Pictogram />
              <div data-a="row-words" className="words">
                <h3 style={{ lineHeight: 1.25 }}><T t={item.title} /></h3>
                <p className="body"><T t={item.text} /></p>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="absolute"
        style={{ left: 800, top: 150, width: 1008, height: 703 }}
        {...pointerParallax}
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
      <svg data-a="route" className="absolute" style={{ left: 1200, top: 790, clipPath: "inset(0% 0% 0% 0%)" }} width="332" height="130" fill="none" strokeLinecap="round" aria-hidden>
        <path d="M328 20C250 20 220 88 60 84" stroke="#5E31BE" strokeWidth="6" strokeDasharray="1 16" />
        <path data-a="tip" d="M328 20C250 20 220 88 60 84" pathLength="1" strokeDasharray="0.001 3" strokeDashoffset="0.02" stroke="#FFC94D" strokeWidth="24" />
      </svg>
      <div data-a="police" className="absolute flex items-center justify-center rounded-full bg-white" style={{ left: 1108, top: 800, width: 148, height: 148, boxShadow: "0 14px 36px rgba(62,28,130,0.24)" }}>
        <Img src="logos/indore-police-logo.png" alt={ui.policeLogo} width={128} height={128} fit="contain" />
      </div>
      <p data-a="caption" className="cap absolute" style={{ left: 800, top: 768, width: 700 }}><T t={slide.caption} /></p>
    </SlideFrame>
  );
}
