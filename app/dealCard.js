// One deal card. Every card shows the same five facts a shopper needs to
// judge a deal at a glance: what it is, where it sells, the sale price
// against the usual price, the discount, and when the price was checked.
// The category mark is a small vector glyph drawn in code, never an emoji.

import { usd, percentOff, dollarSaving, checkedLabel, escape } from './format.js';
import { verdict } from './dealScore.js';

const ICONS = {
  Audio:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="3" y="13" width="4" height="7" rx="1.6" fill="currentColor"/><rect x="17" y="13" width="4" height="7" rx="1.6" fill="currentColor"/></svg>',
  TVs:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="12" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 20.5h6M12 16.5v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  Tech:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M1.5 19.5h21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  Gaming:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 4.6 7l-.9 2.4a2.4 2.4 0 0 1-3.9 1L15.5 17h-7l-1.3 1.4a2.4 2.4 0 0 1-3.9-1L2.4 15A5 5 0 0 1 7 8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 11v3M6.5 12.5h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="15.5" cy="11.6" r="1" fill="currentColor"/><circle cx="17.8" cy="13.6" r="1" fill="currentColor"/></svg>',
  Home:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11 12 3.5 20.5 11v9.5h-17V11Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 20.5v-6h5v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  Kitchen:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14v3a7 7 0 0 1-14 0V9Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 9V5.5M12 9V5.5M16 9V5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19 10h1.5a2 2 0 0 1 0 4H19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  Fashion:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4.5h7L20 14a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L4.5 10.5v-6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.5" cy="9.5" r="1.4" fill="currentColor"/></svg>',
};

export function categoryIcon(category) {
  return ICONS[category] ?? ICONS.Fashion;
}

export function dealCard(d) {
  const pct = percentOff(d);
  const save = dollarSaving(d);
  return `<article class="card">
  <div class="card-top">
    <span class="card-icon">${categoryIcon(d.category)}</span>
    <span class="chip">${escape(d.category)}</span>
    <span class="pct-badge">${pct}% off</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="card-store">${escape(d.store)} &middot; ${escape(verdict(d))}</p>
  <p class="card-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s></p>
  <p class="card-save">You save ${usd(save)}</p>
  <p class="card-checked">Checked ${checkedLabel(d.checked)}</p>
  <p class="card-actions">
    <a class="btn" href="#/deal/${encodeURIComponent(d.id)}">View deal</a>
    <a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">At ${escape(d.store)} &nearr;</a>
  </p>
</article>`;
}
