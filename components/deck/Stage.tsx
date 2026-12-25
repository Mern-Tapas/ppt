"use client";

import { useRef, type MouseEvent, type PointerEvent, type ReactNode, type Ref } from "react";

/** The scaled 1920x1080 stage, with click zones on the outer 20% and touch swipe. */
export function Stage({ ref, ready, onStep, children }: { ref: Ref<HTMLDivElement>; ready: boolean; onStep: (by: 1 | -1) => void; children: ReactNode }) {
  const start = useRef<{ x: number; y: number } | null>(null);

  const onClick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as Element).closest("a, button")) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const at = (e.clientX - left) / width;
    if (at > 0.8) onStep(1);
    else if (at < 0.2) onStep(-1);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1);
  };

  return (
    <main
      ref={ref}
      className="stage transition-opacity duration-300"
      style={{ opacity: ready ? 1 : 0 }}
      onClick={onClick}
      onPointerDown={(e) => {
        start.current = e.pointerType === "touch" && e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
      }}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        start.current = null;
      }}
    >
      {children}
    </main>
  );
}
