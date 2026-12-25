import type { CSSProperties } from "react";
import { Icon } from "./Icon";

type Props = { icon: string; iconSize?: number; a?: string; className?: string; style?: CSSProperties };

/** 84px purple tile. `a` becomes data-a. */
export function IconTile({ icon, iconSize, a, className = "", style }: Props) {
  return (
    <div data-a={a} className={`tile ${className}`} style={style}>
      <Icon name={icon} size={iconSize} />
    </div>
  );
}
