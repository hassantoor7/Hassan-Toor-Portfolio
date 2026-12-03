# Hassan Toor — Portfolio

Dark, systems-themed redesign: animated lead-flow map in the hero, toolkit marquee, service cards, a searchable/filterable index of 40 live projects, and an orange contact block.

## Upload to GitHub Pages
1. Extract the ZIP.
2. Upload index.html, styles.css, script.js and the assets folder to the repository root, replacing the old files.
3. Settings > Pages: Deploy from a branch, main, / (root).

No build step. Fonts load from Google Fonts (Bricolage Grotesque, Instrument Serif, JetBrains Mono) with system fallbacks.

## Edit content
- Text, email and WhatsApp: index.html
- Projects (name, category, URL): PROJECTS array at the top of script.js
- Colours: CSS variables at the top of styles.css (--accent is the orange)
- Portrait: assets/hassan-toor.webp

## Motion
Intro loader (shows once per browser session), interactive particle network behind the hero (move the mouse, click to burst), letter-by-letter headline, scrambled labels, count-up stats, custom cursor, magnetic buttons, spotlight/tilt cards, floating project preview on hover, scroll-speed marquee and an expanding contact block.
All of it switches off automatically for touch devices (cursor/preview) and for visitors with "reduce motion" turned on.

## Project screenshots
The gallery shows live screenshots of each project, loaded from image.thum.io (falls back to WordPress mShots, then to a designed title card).
For the most reliable result long-term, save your own screenshots into assets/ and swap the shotA() URL in script.js.
Visitors can switch between Gallery and List view.
