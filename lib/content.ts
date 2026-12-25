import json from "@/content.json";

/** One text in both languages. A text in content.json that lacks either one fails the build here. */
export type Text = { hi: string; en: string };

export type Item = { icon: string; title: Text; text: Text };
type Base = { id: string; theme: string; title: Text; notes: Text };

export type SlideContent = {
  cover: Base & { fullForm: string; tagline: Text };
  what: Base & { subtitle: Text; items: Item[]; caption: Text };
  changes: Base & { items: { number: number; title: Text; text?: Text; image?: string; alt?: Text }[] };
  anonymity: Base & {
    subtitle: Text;
    reporter: { label: Text; text: Text };
    receiver: { label: Text; text: Text };
    items: { icon: string; title: Text }[];
  };
  ai: Base & { subtitle: Text; steps: { svg: string; pill: Text; title: Text; text: Text }[]; statement: Text };
  realtime: Base & { subtitle: Text; items: Item[]; toast: { title: Text; text: Text }; photoAlt: Text };
  control: Base & { subtitle: Text; items: Item[]; hub: Text; nodes: Text[] };
  audit: Base & {
    subtitle: Text;
    timeline: { icon: string; time: string; title: Text; who: Text }[];
    caption: Text;
    facts: Item[];
  };
  progress: Base & {
    subtitle: Text;
    status: Text;
    photoAnalysis: { title: Text; text: Text; labels: Text[]; alt: Text };
    duplicates: { title: Text; text: Text; reportA: Text; reportB: Text };
  };
  features: Base & { subtitle: Text; items: { title: Text; text: Text; status?: Text }[] };
  sides: Base & { reporter: { label: Text; items: Item[] }; officer: { label: Text; items: Item[] } };
  thanks: Base & { statement: Text; tagline: Text; qrText: Text; qrAlt: Text };
};

export type SlideId = keyof SlideContent;

type JsonSlide = (typeof json.slides)[number];
type Checked<S> = [Extract<JsonSlide, S>] extends [never] ? "content.json: this slide lacks a field or a language" : S;

function slide<K extends SlideId>(id: K): Checked<SlideContent[K]> {
  const found = json.slides.find((s) => s.id === id);
  if (!found) throw new Error(`content.json has no slide "${id}"`);
  return found as unknown as Checked<SlideContent[K]>;
}

type Shared = {
  meta: { title: Text; description: Text; siteUrl: string; siteLabel: string };
  footer: { left: Text; rightSmall: Text; rightBold: Text };
  controls: Record<"previous" | "next" | "overview" | "language" | "fullscreen" | "notes", Text>;
  codes: { reporter: string; receiver: string };
};

export const { meta, footer, controls, codes }: Shared = json;

// Written out one by one: the type of each line is what checks that slide in content.json.
const cover: SlideContent["cover"] = slide("cover");
const what: SlideContent["what"] = slide("what");
const changes: SlideContent["changes"] = slide("changes");
const anonymity: SlideContent["anonymity"] = slide("anonymity");
const ai: SlideContent["ai"] = slide("ai");
const realtime: SlideContent["realtime"] = slide("realtime");
const control: SlideContent["control"] = slide("control");
const audit: SlideContent["audit"] = slide("audit");
const progress: SlideContent["progress"] = slide("progress");
const features: SlideContent["features"] = slide("features");
const sides: SlideContent["sides"] = slide("sides");
const thanks: SlideContent["thanks"] = slide("thanks");

export const content: SlideContent = { cover, what, changes, anonymity, ai, realtime, control, audit, progress, features, sides, thanks };
