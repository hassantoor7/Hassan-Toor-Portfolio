# Hassan Toor — Portfolio

Dark, systems-themed redesign: animated lead-flow map in the hero, toolkit marquee, service cards, a searchable/filterable index of 40 live projects, and an orange contact block.

## Upload to GitHub Pages
1. Extract the ZIP.
2. Upload index.html, styles.css, script.js and the assets folder to the repository root, replacing the old files.
3. Settings > Pages: Deploy from a branch, main, / (root).

No build step. Smooth scrolling uses Lenis from jsDelivr (the site still works if it fails to load). Fonts load from Google Fonts (Bricolage Grotesque, Instrument Serif, JetBrains Mono) with system fallbacks.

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

## Booking calendar
Calls run 9 AM–5 PM Eastern (America/New_York), Monday–Friday, 30 minutes each. Visitors see every time converted to their own time zone in 12-hour AM/PM, with the Eastern time underneath and a date tag when the call lands on a different day for them.
Each day shows 4 slots with 1–2 open; about 1 in 5 weekdays is fully booked. The pattern is generated per date so it stays the same on every visit (it is display only, not synced to a real calendar).
"Confirm on Google Calendar" opens Hassan's live Google Calendar appointment schedule (Free 30-Min Project Call) in a popup, so real bookings land in his calendar with a Meet link. The link is set on the #gm-iframe element in index.html. "See every live time" opens the same popup without picking a slot first. "Or send on WhatsApp" sends the same details by WhatsApp.
Settings (hours, slots per day, call length) are at the top of booking() in script.js.

## Logo
assets/logo.svg (also used as favicon.svg). The header uses an inline copy so it can animate on hover.

## About
"About me" section (bio, timeline, platforms) sits between Work and Process; edit it directly in index.html.
