"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** data-a on the outer element, which GSAP may move. Motion lifts the inner one. */
  a?: string;
  surface?: "card" | "glass" | "plain";
  /** Position and size on the stage: left, top, width, height */
  box: CSSProperties;
  /** Background and border of the surface. "plain" has none of its own. */
  surfaceStyle?: CSSProperties;
  /** Padding, gap and alignment of the content (a flex column) */
  className?: string;
  style?: CSSProperties;
  onHover?: (hovering: boolean) => void;
  children: ReactNode;
};

export function Card({ a, surface = "card", box, surfaceStyle, className = "", style, onHover, children }: Props) {
  return (
    <div data-a={a} className="absolute" style={box}>
      <motion.div
        className={`lift ${surface}`}
        style={surfaceStyle}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onHoverStart={() => onHover?.(true)}
        onHoverEnd={() => onHover?.(false)}
      >
        <div className={`card-in ${className}`} style={style}>{children}</div>
      </motion.div>
    </div>
  );
}
