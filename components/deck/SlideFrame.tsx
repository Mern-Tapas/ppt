import type { ReactNode, Ref } from "react";
import { content, type SlideId } from "@/lib/content";
import type { Phase } from "@/lib/motion";

type Props = {
  ref: Ref<HTMLElement>;
  id: SlideId;
  phase: Phase;
  /** Full-bleed layer that cross-fades but does not move: photos, gradients, big shapes */
  backdrop?: ReactNode;
  children: ReactNode;
};

/** The deck's transition owns [data-bg] and [data-content]. Slides animate only what is inside them. */
export function SlideFrame({ ref, id, phase, backdrop, children }: Props) {
  return (
    <section ref={ref} data-slide={id} data-phase={phase} inert={phase !== "active"} className={`slide theme-${content[id].theme}`}>
      <div data-bg className="slide-bg">{backdrop}</div>
      <div data-content className="slide-content">{children}</div>
    </section>
  );
}
