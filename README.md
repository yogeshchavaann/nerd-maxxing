# Nerd Maxxing

**Know a little more. Say a little better.**

A lightweight editorial-style knowledge discovery website. Browse compact explainers, shuffle into unexpected ideas, and follow related topics down rabbit holes.

## Features

- Random topic shuffle and category-based discovery
- Compact explainers, conversation starters and source links
- Related-topic rabbit holes
- Local bookmarks using browser localStorage
- Copy topic summaries
- Responsive editorial layout
- Reserved advertising spaces: desktop left/right rails and responsive bottom slot

## Tech

Static HTML, CSS and vanilla JavaScript. No build step, package manager, backend, paid API or external runtime dependency. Google Fonts are progressive enhancement; system font fallbacks are included.

## Deploy

### Cloudflare Pages
1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select this repository and the `main` branch.
3. Framework preset: **None**.
4. Build command: leave empty.
5. Build output directory: `/`.
6. Deploy.

### GitHub Pages
1. Open repository **Settings → Pages**.
2. Under Build and deployment, select **Deploy from a branch**.
3. Select `main` and `/ (root)`, then Save.

## Advertising roadmap

The page includes empty, non-intrusive ad containers:
- `.ad-rail-left` and `.ad-rail-right` for desktop side placements
- `.ad-bottom` for a responsive horizontal placement

These are layout reservations only. No ad scripts, tracking or ad network requests are included. Add an approved AdSense account and publisher-provided ad unit code only after the site is eligible and the relevant privacy/consent requirements are handled.

## Content standards

- Keep the explainer compact (roughly 5–6 short sentences).
- Link to a credible primary, academic or institutional source where practical.
- Distinguish established findings from hypotheses, anecdotes and disputed interpretations.
- Avoid presenting famous but contested studies or historical anecdotes as settled fact.

## Project structure

- `index.html` — page structure and metadata
- `styles.css` — responsive editorial layout and ad reservations
- `topics.js` — topic data
- `app.js` — shuffle, category, save and interaction logic
