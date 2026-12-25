import Image from "next/image";
import type { CSSProperties } from "react";
import type { Text } from "@/lib/content";
import { useLang } from "@/lib/i18n";

type Props = {
  /** Path inside public/assets, as in content.json: "photos/report-a.jpg" */
  src: string;
  /** "" for decoration */
  alt: Text | "";
  width: number;
  height: number;
  fit?: "cover" | "contain";
  className?: string;
  style?: CSSProperties;
};

/** Eager on purpose: every slide is mounted, so all pictures load before they are needed. */
export function Img({ src, alt, width, height, fit = "cover", className, style }: Props) {
  const { tr } = useLang();
  return (
    <Image
      src={`/assets/${src}`}
      alt={alt && tr(alt)}
      width={width}
      height={height}
      unoptimized
      loading="eager"
      draggable={false}
      className={className}
      style={{ width, height, maxWidth: "none", objectFit: fit, ...style }}
    />
  );
}
