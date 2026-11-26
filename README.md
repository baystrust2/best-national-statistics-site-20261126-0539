# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/baystrust2/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/baystrust2/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — Indonesia in Numbers: a static national statistics site. Population, economy, health, education and all 38 provinces, with hand-drawn charts, a searchable and sortable regions table, and every figure carrying its source and year. No build step, no network requests, no tracking — the figures live in the site's own files.

## Run it

```sh
# Build the hand-in (copies app/ and screenshots/ to out/ and writes out/dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

# Or serve the site locally and open it in a browser
node serve.ts
# → http://localhost:8080
```

## What's inside

- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
- `app/` — the site itself: `index.html`, `style.css`, `data.js` (all figures, with sources), `charts.js` (hand-rolled canvas charts), `views.js` (one render function per page), `main.js` (hash router, search and sorting).
- `screenshots/` — four real renders of the site in a browser: overview, economy, regions, and the overview at a phone's size.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `serve.ts` — a tiny static server for local development.

## Data

Figures are rounded official estimates for Indonesia, compiled from BPS — Statistics Indonesia, the World Bank (World Development Indicators), the United Nations (World Population Prospects 2024), the Ministry of Health and the Ministry of Trade. Each figure on the site names its source and reference year; the Sources page lists them all with method notes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zjeq8z4z&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
