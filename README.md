# Hisyam Sofi — Portfolio

A responsive, single-page engineering portfolio with a liquid glass navigation bar, generated glass artwork, scroll reveals, active section tracking, and project case-study dialogs.

## Run locally

Requires Node.js 20 or newer. There are no runtime dependencies or build steps.

```powershell
Set-Location 'D:\Documents\Resume\Hisyam-Portfolio'
npm start
```

Open http://127.0.0.1:4173. Stop the server with Ctrl+C. Reload the browser after editing files.

## Source

- `dist/index.html`: page content, career, skills, education, contact links.
- `dist/styles.css`: visual system, responsive layouts, reduced-motion styles.
- `dist/app.js`: case-study content, navigation, reveal motion, dialogs, email copying, and Malaysia clock.
- `dist/assets/`: self-hosted generated WebP artwork, Inter font, and favicon.
- `.openai/hosting.json`: private Sites deployment identity and static output directory.
- `server.mjs`: dependency-free local preview server, bound to loopback.

## Behavior

The sticky navigation scrolls to each section and highlights the section in view. Mobile uses a collapsible navigation menu. Project buttons open native, keyboard-accessible dialogs with Escape support and focus restoration. The timeline and full toolkit use native disclosure elements.

Motion follows the system preference on first visit and can be changed with the footer control. The explicit preference is stored locally. Content remains visible without JavaScript. Links, email, and disclosures still work. Case-study dialogs and enhanced motion require JavaScript.

Email links open the visitor's email client. There is no contact-form backend, analytics, authentication implementation, or API key in the source. The published Site is initially owner-private; its hosting access gate is managed by Sites.

## Content provenance

Experience, education, contact links, and the main technical skills were taken from the current local software-engineer résumé on 12 November 2026. Additional project descriptions use the user's established engineering work and the release assistant's local README. The JBoss work is explicitly an isolated proof of concept, not a production rollout. Generated project images are labeled conceptual illustrations.

The Inter font is self-hosted under the SIL Open Font License; see `dist/assets/Inter-OFL.txt`. Generated artwork was created for this portfolio.
