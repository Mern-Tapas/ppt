import type { Item } from "@/lib/content";
import { T } from "@/lib/i18n";
import { IconTile } from "./IconTile";

/** Icon tile with a title and a line of text. GSAP targets: data-a="row-tile" and data-a="row-words". */
export function IconRow({ item }: { item: Item }) {
  return (
    <div className="line">
      <IconTile icon={item.icon} a="row-tile" />
      <div data-a="row-words" className="words">
        <h3><T t={item.title} /></h3>
        <p className="body"><T t={item.text} /></p>
      </div>
    </div>
  );
}
