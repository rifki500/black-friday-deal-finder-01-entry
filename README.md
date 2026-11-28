# Verdict — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rifki500/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/c/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rifki500/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/c/black-friday-deal-finder-01/leaderboard)

A static Black Friday and Cyber Monday deal finder with 17 real deals from
Amazon, Best Buy, Walmart and Target. Every deal lists its product, store,
link to the product at that store, sale price, usual price, discount and the
time its price was checked — plus an honest verdict (STEAL / STRONG / SOLID /
MILD) on whether the cut is really a deal.

## How the deals were verified

All prices were checked on Black Friday, 28 Nov 2026, 07:02 WIB. Three deals
were read directly on the store's own product page (bestbuy.com), four on
target.com, and the rest were confirmed by two or more independent deal
sources that name the store (The Shortcut, 9to5Toys, Benzinga,
TechResearchOnline). Deals that could not be verified were left out. See
`app/deals.js` — each deal records its source and the evidence behind its
verdict.

## Use it

Search by product, store or category, filter by category, store and minimum
discount, and sort by biggest discount, most dollars saved, or price. The
AirPods Pro 3 appear at both Amazon and Target, and the site shows which
store is cheaper.

Serve `app/` with any static server and open `index.html` in desktop Chrome
or on a phone. It works offline: every script and stylesheet is a file
under `app/`, and nothing is fetched from the network at runtime.

```sh
node serve.ts   # then open http://localhost:8080
```

## Build

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored make.fun
library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
