// One deal's page: the full price breakdown, the verdict, when and where
// the price was checked, the store link, and similar deals from the same
// category so a shopper can compare before they click out.

import { usd, percentOff, dollarSaving, checkedLabel, escape } from './format.js';
import { verdict } from './dealScore.js';
import { categoryIcon, dealCard } from './dealCard.js';

export function dealPage(d, allDeals) {
  const pct = percentOff(d);
  const save = dollarSaving(d);
  const similar = allDeals.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  const similarHtml =
    similar.length === 0
      ? ''
      : `<section class="similar"><h2>More ${escape(d.category)} deals</h2><div class="grid">${similar.map(dealCard).join('')}</div></section>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-head">
    <span class="card-icon big">${categoryIcon(d.category)}</span>
    <div>
      <p class="detail-cat">${escape(d.category)} &middot; ${escape(d.store)}</p>
      <h1>${escape(d.title)}</h1>
      <p class="detail-verdict">${escape(verdict(d))} &middot; ${pct}% off</p>
    </div>
  </div>
  <dl class="price-table">
    <div><dt>Sale price</dt><dd><strong>${usd(d.price)}</strong></dd></div>
    <div><dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd></div>
    <div><dt>You save</dt><dd>${usd(save)} (${pct}% off)</dd></div>
    <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
    <div><dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd></div>
    <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  ${d.note ? `<p class="detail-note">${escape(d.note)}</p>` : ''}
  <p class="detail-actions">
    <a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} &nearr;</a>
    <a class="ghost-btn" href="#/">Back to all deals</a>
  </p>
  <p class="detail-fineprint">Prices move fast on Black Friday weekend. This price was verified at the store or in the named roundup at the check time above; confirm it on the store page before you buy.</p>
</article>
${similarHtml}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
