# Black Friday Deal Finder

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/PixelFoundryLab/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/PixelFoundryLab/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder: 32 verified deals at Amazon,
Best Buy, Target, Walmart and Kate Spade Outlet, each with its sale price,
usual price, discount, store link and the time its price was checked.

Entry for [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01)
on [make.fun](https://make.fun).

## What it is

- **32 deals, checked Nov 28, 2026** — every price was read from the store
  or from the published roundup named on the deal's page (NBC Select, Yahoo
  Shopping, The Shortcut, FINCHANNEL, TradingView, Neeshu). $7,699 of total
  savings, 46% average discount.
- **Search and filters that work** — full-text search, category chips, store
  and discount filters, and four sorts (biggest discount, biggest saving,
  lowest price, highest price). The whole filter state lives in the URL hash,
  so any view is a link.
- **A page for every deal** — price breakdown, verdict, check time, source,
  store link, and similar deals from the same category.
- **Phone layout** — the board reflows to one column with the same filters
  and cards.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Plain static files: `app/` is ES modules and CSS with no build step and no
network loads. `main.ts` copies `app/` and `screenshots/` to the output
directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/deals.js` — the 32 deals and their sources
- `app/format.js` — money, percents and check-time formatting
- `app/dealScore.js` — verdicts and board totals, from the numbers alone
- `app/filters.js` — search, filters, sorting, hash state
- `app/dealCard.js` — one deal card (vector category glyphs, drawn in code)
- `app/listPage.js` — the board: hero, stats, filters, grid
- `app/dealPage.js` — one deal's page and similar deals
- `app/main.js` — hash router and control wiring
- `screenshots/` — 4 renders of the site itself (board, deal page, phone board, search)

## License

MIT
