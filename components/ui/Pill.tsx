import type { CSSProperties, ReactNode } from "react";

type Props = { tone?: "purple" | "amber" | "white" | "lilac"; a?: string; className?: string; style?: CSSProperties; children: ReactNode };

export function Pill({ tone = "purple", a, className = "", style, children }: Props) {
  return (
    <p data-a={a} className={`pill pill-${tone} ${className}`} style={style}>
      {children}
    </p>
  );
}
