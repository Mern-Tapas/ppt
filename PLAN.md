# Plan: Suraag presentation website

The project lives in this folder, next to `content.json`. `reference/` and `assets/` stay untouched; `assets/` (without `originals/`) is copied to `public/assets/`.

## Order of work

1. Foundation: setup, tokens, stage, navigation, i18n, shared components, motion hook
2. Slides 1–4, 5–7 and 8–10 in parallel, one agent each, own files only
3. QA: all checks in section 8 of `PROMPT.md`, fixes, `README.md`

## Architecture decisions

- All 12 slides stay mounted; inactive ones are `visibility: hidden`. This gives preloaded pictures, instant navigation and one timeline per slide.
- JSX always renders the **final** state. GSAP only supplies start states (`from` / `fromTo`). So reduced motion, the overview and no-JS all show a correct slide without extra code.
- A slide has a `phase`: `idle` (hidden, timeline at 0), `active` (plays), `leaving` (entrance jumps to its end, loops stop, then the transition runs), `still` (overview thumbnail, no motion at all).
- Transition: `[data-bg]` cross-fades and `[data-content]` moves 60px and fades. Backgrounds do not move, so no edge shows. Footer and number chip sit on the deck, not in the slide, so they never jump.
- The page stays hidden on the dark surround until hydration, fonts, hash and language are known. Nothing flashes.
- Language: text sits in `<T>`. A switch sets one attribute on the root: text fades out in 0.1s, changes, fades in in 0.1s. No element that GSAP animates is replaced, so timelines never rebuild or replay.
- No SplitText: headings reveal as whole lines through masks. That is the safe rule for Devanagari.

## Contract for slide agents

```tsx
// components/slides/02-what.tsx
export default function What({ phase }: SlideProps) {
  const root = useRef<HTMLElement>(null);
  useSlideMotion(root, phase, (tl, loops, q) => {
    // tl: entrance, paused at 0; ends by 2.5s, main content readable by 1.2s, before SPEED in lib/motion.ts slows it
    // loops: ambient timeline, starts after tl, stops when the slide is left
    // q: selector limited to this slide
    tl.from(q("[data-a=title]"), enter, 0);
  });
  return (
    <SlideFrame ref={root} id="what" phase={phase} backdrop={<…/>}>…</SlideFrame>
  );
}
```

- Mark animated elements with `data-a="name"`. Never animate `[data-bg]` or `[data-content]`.
- GSAP animates the outer element; Motion the inner one. `Card` already does this split.
- Positions come from `reference/slides.html`, in px on the 1920×1080 stage.
- All text through `<T>` from `content.json`. No text typed in a slide.
- Do not edit shared files. Report the need to the lead.

## Known differences from the reference

- The owner asked for a richer deck after the first build, so the layouts no longer follow `reference/`. The cover is a layered poster (street, name, officers), slide 4 uses tear-off tickets, slide 7 a beat map, slide 8 a duty register, and a fine-line security rosette runs behind several slides. The text still comes only from `content.json`.
- The footer says "Developed by" in both languages, as the owner asked.
- Cover footer: the reference has the fox logo pushed to the right by mistake. `PROMPT.md` says the footer is the same on every slide with its edge at x = 1808, so that rule wins.
- One language at a time, as `PROMPT.md` asks.
