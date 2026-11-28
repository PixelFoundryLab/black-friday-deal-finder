// The list page: a hero strip of the three biggest dollar savings, a stats
// bar for the whole board, the search and filter controls, and the grid of
// deal cards. The controls always show the filter that is applied, and the
// count line says how many of the board's deals are showing.

import { usd, escape } from './format.js';
import { topBySaving, boardTotals } from './dealScore.js';
import { CATEGORIES, STORES } from './deals.js';
import { SORTS } from './filters.js';
import { dealCard } from './dealCard.js';

function heroStrip(list) {
  const top = topBySaving(list, 3);
  const cards = top
    .map(
      (d, i) => `<a class="hero-deal" href="#/deal/${encodeURIComponent(d.id)}">
  <span class="hero-rank">#${i + 1} saving</span>
  <span class="hero-title">${escape(d.title)}</span>
  <span class="hero-price">${usd(d.price)} <s>${usd(d.was)}</s></span>
  <span class="hero-save">Save ${usd(d.was - d.price)} at ${escape(d.store)}</span>
</a>`,
    )
    .join('');
  return `<section class="hero" aria-label="Biggest savings">
  <h2>Biggest savings this weekend</h2>
  <div class="hero-grid">${cards}</div>
</section>`;
}

function statsBar(list) {
  const t = boardTotals(list);
  return `<section class="stats" aria-label="Board totals">
  <div><strong>${t.count}</strong><span>verified deals</span></div>
  <div><strong>${usd(t.totalSaving)}</strong><span>total savings</span></div>
  <div><strong>${t.avgPct}%</strong><span>average discount</span></div>
  <div><strong>${t.stores}</strong><span>stores checked</span></div>
</section>`;
}

function filterBar(state) {
  const catChips = ['All', ...CATEGORIES]
    .map(
      (c) =>
        `<button type="button" class="chip-btn${state.cat === c ? ' active' : ''}" data-cat="${escape(c)}">${escape(c)}</button>`,
    )
    .join('');
  const storeOptions = ['All', ...STORES]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`)
    .join('');
  const minOptions = [0, 30, 40, 50, 60]
    .map((m) => `<option value="${m}"${state.min === m ? ' selected' : ''}>${m === 0 ? 'Any discount' : `${m}% off or more`}</option>`)
    .join('');
  const sortOptions = SORTS.map(
    (s) => `<option value="${s.key}"${state.sort === s.key ? ' selected' : ''}>${escape(s.label)}</option>`,
  ).join('');
  return `<section class="filters" aria-label="Search and filters">
  <label class="search-box">Search deals <input id="q" type="search" placeholder="Try &ldquo;dyson&rdquo; or &ldquo;tv&rdquo;" value="${escape(state.q)}"></label>
  <div class="chips" role="group" aria-label="Category">${catChips}</div>
  <div class="selects">
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="min">${minOptions}</select></label>
    <label>Sort by <select id="sort">${sortOptions}</select></label>
  </div>
</section>`;
}

export function listPage(allDeals, shownDeals, state) {
  const countLine =
    shownDeals.length === allDeals.length
      ? `<p class="count">Showing all ${allDeals.length} deals, sorted by ${SORTS.find((s) => s.key === state.sort).label.toLowerCase()}.</p>`
      : `<p class="count">Showing ${shownDeals.length} of ${allDeals.length} deals.</p>`;
  const grid =
    shownDeals.length === 0
      ? '<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see the whole board.</p>'
      : `<div class="grid">${shownDeals.map(dealCard).join('')}</div>`;
  return `${heroStrip(allDeals)}${statsBar(allDeals)}${filterBar(state)}${countLine}${grid}`;
}
