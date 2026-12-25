"use client";

import { useRef, type ReactNode } from "react";
import { Guilloche } from "@/components/art/Guilloche";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { codes, content, type Text } from "@/lib/content";
import { T, useLang } from "@/lib/i18n";
import { enter, useSlideMotion, type SlideProps } from "@/lib/motion";
import { ui } from "@/lib/ui-text";

const slide = content.anonymity;

const GLYPHS = "ABCDEFHJKLNPRSTUXYZ2345679";

/**
 * A GSAP target whose `p` (0 to 1) writes the text. A setter also runs on a silent reset or a jump to the
 * end, where onUpdate would not, so the code can never stay scrambled.
 */
function scrambled(el: HTMLElement, code: string) {
  let now = 1;
  return {
    p(value?: number) {
      if (value === undefined) return now;
      now = value;
      const settled = Math.floor(value * code.length);
      const step = Math.floor(value * 14); // new letters about every 60ms, so the eye can follow
      el.textContent = [...code].map((c, i) => (c === "-" || i < settled ? c : GLYPHS[(i * 7 + step * 11) % GLYPHS.length])).join("");
    },
  };
}

function Code({ code, color }: { code: string; color?: string }) {
  return (
    <p className="code relative" lang="en">
      {/* The real code, unseen, holds the width and serves screen readers. */}
      <span style={{ color: "transparent" }}>{code}</span>
      <span data-a="code" data-code={code} className="absolute left-0 top-0" style={{ color }} aria-hidden>{code}</span>
    </p>
  );
}

/** Who on top, code below the tear line: a slip for the citizen, a record for the officer. */
function Person({ icon, who, code, color, tear }: { icon: ReactNode; who: { label: Text; text: Text }; code: string; color?: string; tear: string }) {
  return (
    <>
      <div className="line" style={{ height: 198, padding: "0 48px" }}>
        {icon}
        <p className="body" style={{ fontSize: 33, fontWeight: 500 }}><T t={who.label} /></p>
      </div>
      <div style={{ margin: "0 34px", borderTop: `4px dashed ${tear}` }} />
      <div className="words" style={{ padding: "18px 48px 0" }}>
        <Code code={code} color={color} />
        <p className="body" style={{ marginTop: 6 }}><T t={who.text} /></p>
      </div>
    </>
  );
}

/** Half-round notches on both sides at the tear line. */
const NOTCH = "radial-gradient(circle 20px at 0 200px, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 20px at 100% 200px, #0000 98%, #000) right / 51% 100% no-repeat";

const dash = { stroke: "#C6A9FF", strokeWidth: 6, strokeDasharray: "12 10" };

export default function Anonymity({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  const { tr } = useLang();
  useSlideMotion(root, phase, (tl, loops, q) => {
    const draw = { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power1.inOut" };
    tl.from(q("[data-a=title]"), enter(), 0)
      .from(q("[data-a=reporter]"), enter({ x: -90, y: 0 }), 0.05)
      .from(q("[data-a=receiver]"), enter({ x: 90, y: 0 }), 0.05)
      .fromTo(q("[data-a=dash-left]"), { clipPath: "inset(0% 100% 0% 0%)" }, { ...draw }, 0.4)
      .fromTo(q("[data-a=dash-right]"), { clipPath: "inset(0% 0% 0% 100%)" }, { ...draw }, 0.4)
      .from(q("[data-a=shield]"), { opacity: 0, scale: 0.7, duration: 0.5, ease: "power3.out" }, 0.6)
      .from(q("[data-a=shackle]"), { y: -14, duration: 0.25, ease: "power2.in" }, 1)
      .from(q("[data-a=ping]"), { opacity: 0.9, scale: 0.55, transformOrigin: "50% 50%", duration: 0.9, ease: "power2.out", stagger: 0.12 }, 1.2)
      .from(q("[data-a=rosette]"), { opacity: 0, scale: 0.7, duration: 1.2, ease: "power2.out" }, 0.1)
      .from(q("[data-a=chip]"), enter({ stagger: 0.1 }), 1.1)
      // "No login, no name, no IP": each icon is struck out.
      .from(q("[data-a=strike]"), { strokeDashoffset: 1.02, duration: 0.3, ease: "power2.inOut", stagger: 0.12 }, 1.75);
    for (const el of q("[data-a=code]") as HTMLElement[]) {
      tl.fromTo(scrambled(el, el.dataset.code ?? ""), { p: 0 }, { p: 1, duration: 0.8, ease: "none" }, 0.4);
    }
    loops
      .to(q("[data-a=glow]"), { opacity: 0.45, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0)
      .to(q("[data-a=rosette]"), { rotation: 360, duration: 240, ease: "none", repeat: -1 }, 0);
  });
  return (
    <SlideFrame ref={root} id="anonymity" phase={phase} backdrop={<Guilloche a="rosette" x={960} y={476} size={1240} color="#C6A9FF" opacity={0.2} />}>
      <div data-a="title" className="box" style={{ left: 112, top: 52, width: 1500 }}>
        <h2><T t={slide.title} /></h2>
        {/* Lighter than --text-soft-on-dark, which reaches only 4.3:1 on this end of the gradient. */}
        <p className="body" style={{ color: "#E6DBFF" }}><T t={slide.subtitle} /></p>
      </div>

      <Card a="reporter" surface="plain" surfaceStyle={{ background: "#fff", mask: NOTCH }} box={{ left: 112, top: 276, width: 740, height: 400 }} className="on-light">
        <Person
          who={slide.reporter}
          tear="#CDB9F5"
          code={codes.reporter}
          icon={
            <svg role="img" aria-label={tr(ui.citizenIcon)} width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="60" fill="#ECE3FC" />
              <path d="M20 106 Q24 78 60 76 Q96 78 100 106 A60 60 0 0 1 20 106Z" fill="#5E31BE" />
              <circle cx="60" cy="50" r="23" fill="#5E31BE" />
              <rect x="36" y="42" width="48" height="15" rx="7" fill="#17131F" />
              <circle cx="50" cy="49.5" r="4" fill="#FFF" />
              <circle cx="70" cy="49.5" r="4" fill="#FFF" />
            </svg>
          }
        />
      </Card>
      <Card a="receiver" surface="plain" surfaceStyle={{ background: "var(--dark-bg)", mask: NOTCH }} box={{ left: 1068, top: 276, width: 740, height: 400 }}>
        <Person
          who={slide.receiver}
          tear="#5A45A0"
          code={codes.receiver}
          color="var(--amber)"
          icon={
            <svg role="img" aria-label={tr(ui.officerIcon)} width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="60" fill="#3A2A66" />
              <path d="M20 106 Q24 82 60 80 Q96 82 100 106 A60 60 0 0 1 20 106Z" fill="#C9A66B" />
              <circle cx="60" cy="60" r="20" fill="#F0D2AE" />
              <path d="M22 44 Q60 14 98 44 L94 58 Q60 46 26 58 Z" fill="#C9A66B" />
              <path d="M26 58 Q60 46 94 58 L90 66 Q60 55 30 66 Z" fill="#7A1F1F" />
              <circle cx="60" cy="43" r="6" fill="#7A1F1F" />
            </svg>
          }
        />
      </Card>

      <svg data-a="dash-left" className="absolute" style={{ left: 852, top: 473 }} width="40" height="6" aria-hidden><path d="M0 3H40" {...dash} /></svg>
      <svg data-a="dash-right" className="absolute" style={{ left: 1028, top: 473 }} width="40" height="6" aria-hidden><path d="M0 3H40" {...dash} /></svg>
      <div
        data-a="glow"
        className="pointer-events-none absolute opacity-0"
        style={{ left: 820, top: 336, width: 280, height: 280, background: "radial-gradient(circle, rgba(255,201,77,0.6) 30%, rgba(255,201,77,0) 70%)" }}
      />
      <svg className="absolute" style={{ left: 760, top: 276 }} width="400" height="400" fill="none" stroke="#FFC94D" strokeWidth="3" aria-hidden>
        <circle data-a="ping" cx="200" cy="200" r="120" opacity="0" />
        <circle data-a="ping" cx="200" cy="200" r="160" opacity="0" />
      </svg>
      <svg data-a="shield" role="img" aria-label={tr(ui.shield)} className="absolute" style={{ left: 852, top: 366 }} width="216" height="220" viewBox="0 0 216 220">
        <path d="M108 18 L176 44 V104 Q176 168 108 202 Q40 168 40 104 V44 Z" fill="#FFC94D" />
        <path data-a="shackle" d="M90 98 V82 a18 18 0 0 1 36 0 V98" fill="none" stroke="#2B1263" strokeWidth="9" />
        <rect x="78" y="98" width="60" height="48" rx="8" fill="#2B1263" />
        <circle cx="108" cy="120" r="7" fill="#FFC94D" />
      </svg>

      {slide.items.map((item, i) => (
        <Card
          key={item.icon}
          a="chip"
          surface="plain"
          box={{ left: 112 + i * 430, top: 730, width: 406, height: 150 }}
          surfaceStyle={{ background: "#4A25A0", border: "2px solid #7F57DB", borderRadius: 24 }}
          className="!flex-row items-center"
          style={{ gap: 22, padding: "0 26px" }}
        >
          <span className="relative">
            <IconTile icon={item.icon} style={{ background: "#fff", color: "var(--purple)" }} />
            {i < 3 && (
              <svg className="absolute inset-0" width="84" height="84" fill="none" strokeLinecap="round" aria-hidden>
                <path data-a="strike" d="M18 18L66 66" pathLength="1" strokeDasharray="1 2" stroke="#fff" strokeWidth="14" />
                <path data-a="strike" d="M18 18L66 66" pathLength="1" strokeDasharray="1 2" stroke="#E5484D" strokeWidth="6" />
              </svg>
            )}
          </span>
          <h3 style={{ fontSize: 34 }}><T t={item.title} /></h3>
        </Card>
      ))}
    </SlideFrame>
  );
}
