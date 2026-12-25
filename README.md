# Suraag presentation

A 10-slide presentation website in Hindi and English, drawn on a fixed 1920×1080 stage. Built with Next.js, GSAP and Motion. The finished site is static and needs no internet.

## Install, run, build

You need Node.js 20.9 or newer. Installing and building need internet, because the build downloads the two Google fonts. Showing the finished site does not.

```bash
npm install
npm run dev        # work on it at http://localhost:3000
npm run typecheck
npm run lint
npm run build      # writes the finished site to out/
```

## Show it with no internet

Build once, then serve the `out` folder from the laptop:

```bash
python -m http.server 3000 -d out  # if Python is installed
serve out                          # or this; install it while online: npm install -g serve
```

Open the address it prints and press `F`. Opening `out/index.html` with a double click does not work; the site needs a small server.

## Deploy

Upload everything inside `out/` to any static web host. It must sit at the root of a domain or subdomain (`https://slides.example.com/`), not in a subfolder.

## Keys

| Key | Action |
|---|---|
| `→` `Space` `PageDown`, click the right edge, swipe left | Next slide |
| `←` `PageUp`, click the left edge, swipe right | Previous slide |
| `Home` / `End` | First / last slide |
| `F` | Full screen |
| `O` | All slides |
| `N` | Speaker notes |
| `L` | Hindi / English |
| `Esc` | Close all slides or notes |

- Move the mouse to see the control bar. It hides after 2.5 seconds, and stays hidden while you use the keyboard or a clicker.
- Notes open on the same screen, so the audience sees them too.
- `#/3` in the address opens slide 3. `?lang=en` or `?lang=hi` sets the language, for example `/?lang=en#/3`. Without it, the last choice is used; the first time, Hindi.

## Change the animation speed

Change `SPEED` in `lib/motion.ts`, then build again: 1 is faster, 0.6 is slower.

## Change text

Edit `content.json`, then run `npm run build`. Every text needs both `hi` and `en`; the build stops if one is missing. After a change, look at that slide in both languages, because longer text may need more room.

Button labels and picture descriptions that are not in `content.json` are in `lib/ui-text.ts`.

## Replace a picture

Put the new file in `public/assets/` with the **same name and type**, then build again. Pictures are cropped to fill their place, so keep the same shape:

| File in `public/assets/` | Size in px |
|---|---|
| `photos/cover-street.jpg`, `photos/cover-officers.webp` (transparent), `photos/thanks-background.jpg` | 1920 × 976 |
| `photos/officer-screen.jpg` | 1160 × 976 |
| `photos/citizen-phone-capture.jpg` | 1100 × 592 |
| `photos/report-a.jpg` (also on slides 3 and 5), `photos/report-b.jpg` | 600 × 400 |
| `screens/website-home.jpg` | 1452 × 823 |
| `screens/website-report-mobile.jpg` | 489 × 980 |
| `screens/report-form-station.jpg`, `screens/report-form-place.jpg` | 580 × 240 |
| `screens/tracking-3-points.png` | 640 × 242 |
| `screens/website-header.png` | 370 × 65 |

The cover is two layers cut from `assets/originals/cover-photo-full.png`: the street and, in front of the name, the officers. Replace both together.

Some pictures have marks placed on them. If the new picture is different, move the marks too:

- Cover: the lamps of the police car (`BEACON` in `components/slides/01-cover.tsx`).
- Slide 3: the red ring and the highlight.
- Slide 6: the rings around the bell on the screen.
- Slide 9: the Packet and Vehicle boxes, and the points that join reports A and B.

The drawings are part of the slide code, so replacing a file in `public/assets/svg/` changes nothing on screen.
