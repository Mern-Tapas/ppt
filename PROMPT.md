# Build prompt: Suraag presentation website (Next.js + GSAP + Framer Motion, Hindi / English)

You are the lead engineer. Build a presentation website that recreates an approved 10-slide deck, adds high-quality motion, and works in Hindi and English. It will be projected full screen to senior police officers of the Indore Police Commissionerate.

Everything you need is in the folder that holds this file:

| Path | Use |
|---|---|
| `reference/slides/01-cover.png` … `10-thanks.png` | The approved design at exactly 1920×1080. **This is the visual source of truth.** |
| `reference/slides.html`, `reference/slides.css` | Exact positions, sizes, colours, gradients and radii of every element. Read values from here instead of guessing. |
| `content.json` | All text in Hindi (`hi`) and English (`en`), icon names, codes and speaker notes. **The only source of text.** |
| `assets/logos`, `assets/photos`, `assets/screens`, `assets/svg` | Files to use in the build. |
| `assets/originals` | Untouched originals, for re-cropping only. Do not ship them. |

The reference images show Hindi headings with English supporting lines. In the website, one language shows at a time: Hindi mode uses only `hi` text and English mode uses only `en` text. Keep the layout, sizes and positions the same.

---

## 1. How to work

1. Open all 10 reference images, `slides.html`, `slides.css` and `content.json` before writing code.
2. Load any installed UI, design or animation skills before the UI work starts.
3. Write a short `PLAN.md`, then carry on. **Do not stop for approval after each slide.** Finish the whole site, then report once.
4. Give each task below to a **separate agent**. Agent 1 must finish before agents 2 to 4 start. Agents 2, 3 and 4 can run in parallel, because each edits only its own files. Agent 5 starts after all of them.

| Agent | Task | Files it owns |
|---|---|---|
| 1. Foundation | Project setup, tokens, fonts, stage scaling, navigation, i18n, shared components, motion helpers | `app/`, `components/deck/`, `components/ui/`, `lib/`, `styles/` |
| 2. Slides 1–4 | cover, what, changes, anonymity | `components/slides/01…04` |
| 3. Slides 5–7 | ai, realtime, control | `components/slides/05…07` |
| 4. Slides 8–10 | audit, progress, thanks | `components/slides/08…10` |
| 5. QA | Compare with references, test both languages, navigation, performance, accessibility; fix what fails | any file, after agents 1–4 are done |

If a slide agent needs a change in a shared component, it asks the lead. It does not edit the shared file itself.

If something is unclear, follow the reference image, pick the simplest option that matches it, and list the choice in the final report.

---

## 2. Stack

- Next.js (latest stable, App Router) with TypeScript in strict mode
- Tailwind CSS plus CSS variables for tokens
- `gsap` and `@gsap/react` (`useGSAP`). GSAP plugins, SplitText and DrawSVG included, ship free in the public `gsap` package. Register only the ones you use.
- `motion` (the current package name of Framer Motion; import from `motion/react`)
- `lucide-react` for icons, using the names in `content.json`
- Fonts through `next/font/google`: **Anek Devanagari** for headings, **Hind** for body text, each with the `devanagari` and `latin` subsets
- `output: "export"`, so the site is static and also runs with no internet in a meeting hall
- No database, login, analytics, cookies or external requests at run time

Check the current docs of Next.js, GSAP and Motion before using an API you are not sure of.

Suggested structure:

```
app/layout.tsx  app/page.tsx
components/deck/   Stage, SlideFrame, Footer, PageNumber, Controls, Overview, NotesPanel, LanguageToggle
components/slides/ 01-cover.tsx … 10-thanks.tsx
components/ui/     Card, IconTile, Pill, NumberBadge, IconRow
lib/               content.ts (typed loader), i18n.tsx, motion.ts, useDeck.ts
styles/tokens.css
public/assets/     logos, photos, screens, svg
```

Copy `assets/` (without `originals/`) to `public/assets/`.

---

## 3. Stage and navigation

- Draw every slide on a fixed **1920×1080 stage**. Scale the whole stage with one `transform: scale()` to fit the window, centred, with a `#0C0815` surround. The projected slide must keep its proportions on every screen. Positions inside the stage stay in px, as in `slides.html`.
- On phones in portrait, keep the scaled stage and show a small "rotate your phone" hint in the chosen language. Do not build a second mobile layout.
- Show one slide at a time. Keep the slide number in the URL hash (`#/3`), so a refresh or a shared link opens the same slide.

| Input | Action |
|---|---|
| `→`, `Space`, `PageDown`, click on the right 20% of the stage, swipe left | Next |
| `←`, `PageUp`, click on the left 20%, swipe right | Previous |
| `Home` / `End` | First / last slide |
| `F` | Full screen |
| `O` | Overview grid of all slides |
| `N` | Speaker notes panel |
| `L` | Switch language |
| `Esc` | Close overview or notes |

- `PageUp` and `PageDown` must work, because wireless clickers send them.
- If the user presses Next during an entrance animation, jump that animation to its end and move on at once. Never queue key presses and never block input.
- Controls (previous, next, overview, notes, language, full screen) sit in one floating bar at the bottom centre. The bar appears on mouse movement and hides after 2.5 seconds without movement. It must never be visible while the presenter only uses the keyboard or a clicker.

---

## 4. Design rules

The client has approved this design. Recreate it; do not redesign it.

**Colours**

| Token | Value |
|---|---|
| `--purple` | `#5E31BE` |
| `--purple-light` | `#8A5AF0` |
| `--purple-deep` | `#2B1263` |
| `--ink` | `#17131F` |
| `--dark-bg` | `#120E1C` |
| `--footer-dark` | `#0C0815` |
| `--light-bg` | `#F7F4FD` |
| `--lilac` | `#E9E0FB` |
| `--text-soft` | `#554E63` |
| `--text-soft-on-dark` | `#CFC3EC` |
| `--amber` | `#FFC94D` |
| `--green` | `#1F9D55` |
| `--red` | `#E5484D` |

**Type:** headings in Anek Devanagari 700–800, body in Hind 400–600. Slide titles are 84px, card titles about 40px, body about 29px, and nothing is smaller than 24px on the stage. Give Devanagari headings a line height of at least 1.25 so that matras are never cut.

**Footer, the same on every slide:** a 104px bar at the bottom with a 4px purple line on top. On the left: the Indore Police logo and "Indore Police Commissionerate". On the right: "Developed by" above "Tech Fox Solution", then the fox logo, with the right edge at x = 1808. Nothing goes in the centre. Do not add "Madhya Pradesh Police".

**Slide number:** a small rounded chip at the top right on slides 2 to 10. The cover has no number, because the `suraag.online` pill sits there.

**Suraag logo:** only on the cover and the thank-you slide. The small logo inside `website-header.png` on slide 3 is part of that screenshot.

**Theme by slide:** cover photo · 2 light · 3 light · 4 violet gradient · 5 light tint · 6 light with photo · 7 dark · 8 light · 9 dark · 10 violet photo.

**Never:**
- change, shorten or add text beyond `content.json`
- add statistics, claims, badges or features that are not in `content.json`
- use navy and gold as the deck's palette, or a city skyline; an older deck used those and the client rejected that look
- remove the words that mark something as an example, such as "उदाहरण" and "Example"
- change the two codes `SO-JAUZ-97FN-K9LW` and `SO-PG34YN`
- redraw, recolour or distort any logo

---

## 5. Motion system

Two libraries, with a strict split:

| GSAP owns | Framer Motion owns |
|---|---|
| Slide entrance timelines | Hover, tap and focus feedback |
| SVG line drawing, gauge, scan line, hub dots | Control bar show and hide |
| Text reveals and number changes | Language toggle pill, using `layoutId` |
| Slow photo zoom, ambient loops | Overview grid and notes panel, using `AnimatePresence` |
| Transition between slides | Page-number change |

**Never let both libraries animate the same property of the same element.** If an element needs both, wrap it: GSAP animates the outer element and Motion the inner one.

**Feel:** calm, precise and official. No bounce, no spinning cards, no confetti, no typing sounds.

- Default entrance: opacity 0 → 1 and y 28 → 0, 0.6s, `power3.out`, stagger 0.08s.
- A slide's main content is readable within **1.2 seconds**. Its full entrance ends within **2.5 seconds**.
- Slide transition: 0.6s in total. The old slide fades and moves 60px away; the new slide comes in from the travel direction. Previous plays the reverse direction.
- At most **two** ambient loops on a slide, slow and low in contrast. Stop them when the slide is not active.
- Micro-interactions: 0.15–0.25s, scale between 0.97 and 1.03. Cards lift by 6px on hover with a slightly deeper shadow.
- Animate only `transform`, `opacity`, `clip-path` and SVG stroke values.

**Devanagari text:** never split Hindi into single characters, in SplitText or any other tool. It breaks conjuncts and matras, such as `ध्य` in "धन्यवाद". Split Hindi by **word or line** only, and use the same rule for English so both languages feel alike. Leave extra room in reveal masks so that matras above and below are not clipped.

**Technique:**
- Create one GSAP timeline per slide in `useGSAP`, scoped to the slide's ref, and rely on its cleanup. Play it when the slide becomes active, and reset it when the slide is left.
- Set start states before first paint, so nothing flashes.
- Use `gsap.matchMedia()` and Motion's `useReducedMotion()`. With `prefers-reduced-motion: reduce`, show every slide in its final state at once, with a plain 0.15s fade between slides and no loops.
- Several SVG files hold SMIL tags (`<animate…>`). Inline these SVGs as React components, remove the SMIL and drive the motion with GSAP.
- A language change must not replay the entrance. Cross-fade the text in 0.2s and keep everything else still.

---

## 6. Slide by slide

Take layout and positions from the reference image and `slides.html`. Take text from `content.json`. The text below describes motion only.

**1. Cover** (`photos/cover-arrest.jpg`, `logos/suraag-logo.png`)
The photo zooms slowly from scale 1.08 to 1 over 6s while the dark purple gradient rises from the bottom. The logo fades in with scale 0.9 → 1. The word सुराग reveals from behind a mask. The full form reveals line by line, then the tagline, then the `suraag.online` pill.
Micro: the pill is a link to the website, with hover and focus states.

**2. What is Suraag** (`svg/backdrop-circles.svg`, `screens/website-home.jpg`, `screens/website-report-mobile.jpg`)
The two backdrop circles scale up softly. The browser window slides in from the right, then the phone rises in front of it. The three rows follow with a stagger, each icon tile first. Ambient: the phone floats by 6px.
Micro: pointer movement over the devices gives a parallax of 8px at most.

**3. Five changes** (`screens/website-header.png`, `screens/report-form-mandatory.png`, `screens/tracking-3-points.png`)
The five cards enter **in number order, 1 to 5**, although they are not in one row. On card 2, a soft red ring pulses once around the star in the screenshot. On card 3, a highlight moves once through the three points: Received, In progress, Closed. Keep the screenshots pixel-true and readable.
Micro: the cards lift on hover.

**4. Complete anonymity** (`svg/icon-anonymous-citizen.svg`, `svg/icon-police-officer.svg`, `svg/shield-lock.svg`)
This is the most important slide. The reporter's card enters from the left and the officer's card from the right. The dashed line draws from both sides towards the centre and stops at the shield. The shield scales in and the lock's shackle closes. Each code then settles from scrambled characters to its final value within 0.8s; the codes are Latin text, so a per-character effect is safe here. Reserve the final width so nothing shifts. The four chips follow. Ambient: a slow, faint glow on the shield.

**5. AI suggests, the officer decides** (`svg/ai-report-document.svg`, `svg/ai-urgency-gauge.svg`, `svg/ai-officer-decision.svg`)
Tell the story from left to right. The document draws in and its download badge drops. The first arrow draws. The gauge arcs draw and the needle sweeps from low to high. The urgency pill appears. The second arrow draws. The officer card enters and the green tick draws last. Then the black statement bar slides up.

**6. Everything in real time** (`photos/officer-screen.jpg`, `svg/pulse-line.svg`)
The photo fades in from the right with a slow zoom. The pulse line draws from left to right and its red dot starts to blink slowly. The three rows stagger in. At the end, the "new tip received" card slides in from the right like a real notification. Ambient: the red dot, and a faint light that travels along the pulse line.

**7. Central control** (`svg/control-hub-lines.svg`)
The hub circle scales in. The rings expand from it. The six lines draw outwards. The six station nodes appear clockwise from the top. Ambient: amber dots travel from the hub to the stations, slowly and at different times, showing reports being assigned. The text rows on the left enter at the same time as the hub.
Micro: hovering a station highlights its line and dims the other five.

**8. Complete audit** (`svg/audit-timeline-line.svg`)
The horizontal line draws from left to right. As it reaches each of the five points, that icon fills and its card rises. The times appear with their cards and do not count up. The caption and the purple bar with four facts enter last.
Micro: hovering a card highlights its icon on the line.

**9. In the final stage** (`photos/citizen-phone-capture.jpg`, `photos/report-a.jpg`, `photos/report-b.jpg`, `svg/ai-scan-overlay.svg`, `svg/duplicate-equals-badge.svg`)
Left card: the corner brackets draw, the scan line passes over the photo, and the "Packet" and "Vehicle" boxes appear as the line crosses them. Do not draw a box on any person or face. Right card: reports A and B slide in from opposite sides, tilt into place, and the equals badge appears between them. Ambient: the scan line repeats slowly; the "in progress" pills pulse softly.

**10. Thank you** (`photos/thanks-background.jpg`, `logos/suraag-logo.png`, `logos/qr-suraag-online.png`, `svg/qr-corner-brackets.svg`)
The background zooms slowly. The logo, the large thank-you word, the statement and the tagline enter in order. The amber corner brackets draw around the QR card, then the card fades in. Never animate, tilt or cover the QR code itself, because people will scan it from the screen.

---

## 7. Language (Hindi / English)

- Hindi is the default. The choice stays in `localStorage`, read and written inside `try/catch`, and `?lang=en` or `?lang=hi` overrides it.
- Build a small typed i18n helper from `content.json`. Do not add a large i18n library. TypeScript must fail the build if a text lacks either language.
- Update `<html lang>`, the page title and all `alt` and `aria-label` text with the language.
- English and Hindi run to different lengths. No text may overflow, be cut off or push another element. If a line does not fit, adjust the line break or the spacing first. Reduce a font size only as a last step, by 10% at most, and never below 24px.
- The full form "Secure Unnamed Reporting And Alert Gateway", "Tech Fox Solution", `suraag.online` and the two codes are the same in both languages.
- Text inside the website screenshots stays in English.

---

## 8. Quality

- Use `next/image` with `unoptimized` (needed for static export) and explicit sizes. Preload the cover image and the images of the next slide, so no slide appears with a missing picture.
- Aim for a steady 60fps on an ordinary office laptop at 1920×1080. Use `will-change` only while something is animating.
- Every control is a real `<button>` with a label and a visible focus ring. Each slide is a `<section>` with one `<h1>` or `<h2>`. Announce slide changes politely to screen readers.
- Body text reaches a contrast ratio of 4.5:1.
- No console errors, hydration warnings, `any` types or unused packages.

**Agent 5 checks all of these and fixes what fails:**
1. Take a screenshot of each slide at 1920×1080 after its entrance has ended, in both languages (20 images). Compare the layout, spacing and colours with the reference images.
2. Test at 1366×768, 1920×1080 and 2560×1440.
3. Press Next 20 times quickly, then go back. No animation may be stuck, half visible or doubled.
4. Test full screen, overview, notes, the hash URL on refresh, `PageUp` / `PageDown`, and the language switch in the middle of an entrance.
5. Test with reduced motion turned on.
6. Scan or decode the QR code from a screenshot. It must open `https://suraag.online/`.
7. Turn the network off and open the built site from a local static server. Fonts and pictures must still load.
8. Run type check, lint and `next build` with no errors.

---

## 9. Finish

Deliver a working project with a `README.md` that covers how to install, run, build, deploy, use the keyboard shortcuts, edit text in `content.json` and replace a picture.

Do not deploy, push or create any online account unless the user asks.

End with one short report: what was built, the result of each check in section 8, the choices you made yourself, and anything that is not finished.
