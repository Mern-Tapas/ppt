import type { CSSProperties } from "react";

/** Points of a closed wavy ring. Rings that share waves but not radius weave the net of a security print. */
function ring(radius: number, amplitude: number, waves: number, turn: number) {
  const points = Array.from({ length: 241 }, (_, i) => {
    const a = (i / 240) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(waves * a + turn);
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}
const RINGS = Array.from({ length: 18 }, (_, i) => ring(120 + i * 21, 26 + i * 1.6, 12, (i % 2) * Math.PI + i * 0.16)).join("");

/** The fine line rosette of official certificates, as a quiet backdrop. `size` in px, centred on x, y. With `a` it is animated, so it gets its own layer and is not redrawn per frame. */
export function Guilloche({ x, y, size, color, opacity, a, style }: { x: number; y: number; size: number; color: string; opacity: number; a?: string; style?: CSSProperties }) {
  return (
    <svg data-a={a} aria-hidden className="absolute" width={size} height={size} viewBox="-540 -540 1080 1080" style={{ left: x - size / 2, top: y - size / 2, opacity, willChange: a && "transform", ...style }}>
      <path d={RINGS} fill="none" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}
