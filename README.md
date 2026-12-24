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

## Light and dark

The page follows the device setting until the visitor uses the header button, which saves their choice in `localStorage`. A small script in the page head sets `data-theme` before first paint. Every colour is a variable at the top of the second block in `dist/styles.css`. Without JavaScript the page is light.

Pushing to `master` deploys `dist/` to GitHub Pages.

## Scroll animation

`scene(selector, draw)` calls `draw(progress, element)` with eased progress from 0 to 1. Pinned scenes measure progress through a tall section with a sticky stage. When the visitor prefers reduced motion, pinned scenes step between fixed stops and other scenes show their final state. `aim()`, `between()` and `wipe()` are shared by the showcases after Qada Tracker.

## Content

Experience, education and skills follow the résumé of December 2026. Qada Tracker screens were captured from the version 1.43.0 web build in its default Mint grid theme, light and dark, with sample records and sample prayer times. The large ring straightens into the column of Done buttons on the Today screen, so recapturing at another size means updating their position in `dist/app.js` and the check marks in `dist/index.html`. Budget Tracker screens were captured the same way from the version 0.13.0 web app in its default Blue and yellow look, at 390 by 844, with sample records restored from a backup file. The two large bubbles are outlines of the app's own Onest type, with the emoji as a small picture, in the screen's own units, so they land on the bubbles in the Chat screen. Recapturing with other records means redrawing them.

Release automation screens are renders of the real app with invented module, branch, change and file names. Its source is private. The large step list lines up with the one on the merge request screen.

Qada Tracker test counts come from its published 1.35.0 validation baseline. The project line drawings are illustrations.

Host Grotesk is self-hosted under the SIL Open Font License; see `dist/assets/HostGrotesk-OFL.txt`. Onest, used as outlines in the Budget Tracker bubbles, has the same license; see `dist/assets/Onest-OFL.txt`. The emoji in those bubbles and screens is from Google's Noto Emoji, also under the SIL Open Font License; see `dist/assets/NotoEmoji-OFL.txt`.

## Licence

Copyright 2026 Hisyam Sofi. All rights reserved. The code is public to read, not to reuse; see `LICENSE`. The fonts and emoji keep their own licences.
