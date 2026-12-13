# Nerd Maxxing

**Know a little more. Say a little better.**

An independent editorial curiosity index. Explore evidence-led explainers across psychology, forgotten history, philosophy, power, scientific mysteries and uncomfortable chapters in research.

## Editorial pillars

1. The Human Condition
2. Forgotten History
3. Philosophy & Existentialism
4. Power & Manipulation
5. The Unexplained
6. Forbidden Knowledge

## Features

- Random topic discovery and six-pillar browsing
- Search across topic titles, hooks, categories and tags
- Standalone, shareable topic pages at `topic.html?id=<topic-id>`
- Evidence labels: Established, Debated, Unresolved and Historical Account
- Conversation starters, further reading and related-topic links
- Local bookmarks using browser localStorage
- Copy topic summaries
- Responsive editorial layout
- XML sitemap containing the homepage, information pages and topic URLs
- Editorial information pages: About, Editorial Standards and Sources
- Reserved advertising spaces: desktop side rails and responsive bottom slot

## Tech

Static HTML, CSS and vanilla JavaScript. No build step, package manager, backend, paid API or external runtime dependency. Google Fonts are progressive enhancement; system font fallbacks are included.

## Project structure

- `index.html` — homepage, discovery and category search
- `topic.html` — standalone topic renderer and shareable topic URLs
- `about.html` — project overview
- `editorial-standards.html` — research and evidence policy
- `sources.html` — research starting points
- `styles.css` — responsive editorial layout and ad reservations
- `topics.js` — original topic data
- `batch-01.js` … `batch-10.js` — curated editorial batches
- `app.js` — category normalization, search, shuffle, bookmarks and interactions
- `robots.txt` — crawler guidance
- `sitemap.xml` — homepage, information pages and topic URLs
- `EDITORIAL_PLAN.md` — founding 100-topic roadmap

## Deploy

### Cloudflare Pages

1. Connect this repository and the `main` branch in Cloudflare Pages.
2. Framework preset: **None**.
3. Build command: leave empty.
4. Build output directory: `/`.
5. Deploy. Commits to `main` deploy automatically when the Git integration is active.

### GitHub Pages

1. Open repository **Settings → Pages**.
2. Under Build and deployment, select **Deploy from a branch**.
3. Select `main` and `/ (root)`, then Save.

## Advertising

The page includes empty, non-intrusive ad containers:
- `.ad-rail-left` and `.ad-rail-right` for desktop side placements
- `.ad-bottom` for a responsive horizontal placement

These are layout reservations only. No ad scripts, tracking or ad network requests are included. Add an approved ad network only after eligibility and applicable privacy/consent requirements are handled.

## Content standards

- Main explanations target 150–220 words.
- Prefer primary documents, original research, academic books and papers, archives and institutional sources.
- Distinguish documented fact, interpretation and speculation.
- Use evidence labels consistently and explain meaningful uncertainty.
- Do not present famous but contested studies or historical anecdotes as settled fact.
- Link to a credible source for further reading on every topic.
