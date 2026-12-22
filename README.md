# Hisyam Sofi, portfolio

A single-page personal portfolio. Plain HTML, CSS and JavaScript, with no build step and no runtime dependencies.

Live at https://zulhisyamsofi.github.io/portfolio/

## Run locally

Requires Node.js 20 or newer.

```
npm start
```

Open http://127.0.0.1:4173 and reload after editing.

## Source

- `dist/index.html`: all page content.
- `dist/styles.css`: layout and type. Desktop above 820px, one column below.
- `dist/app.js`: the scroll engine and one scene per animated section.
- `dist/qada-tracker.html`: forwards the address used on the résumé to the Qada Tracker section.
- `dist/assets/`: Host Grotesk, the app screens, favicon and social preview.

Pushing to `master` deploys `dist/` to GitHub Pages.

## Scroll animation

`scene(selector, draw)` calls `draw(progress, element)` with eased progress from 0 to 1. Pinned scenes measure progress through a tall section with a sticky stage. When the visitor prefers reduced motion, pinned scenes step between fixed stops and other scenes show their final state.

## Content

Experience, education and skills follow the résumé of December 2026. Qada Tracker screens were captured from version 1.37.0 with sample records and sample prayer times. Test counts come from its published 1.35.0 validation baseline. The project line drawings are illustrations.

Host Grotesk is self-hosted under the SIL Open Font License; see `dist/assets/HostGrotesk-OFL.txt`.
