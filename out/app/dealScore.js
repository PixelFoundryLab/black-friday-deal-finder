// Deal scoring: every label on the board comes from the deal's own numbers,
// never from a guess. A deal earns its verdict from its discount and its
// dollar saving, so two deals with the same numbers always read the same.

import { percentOff, dollarSaving } from './format.js';

export function discountPct(d) {
  return percentOff(d);
}

export function saving(d) {
  return dollarSaving(d);
}

// Verdicts, in order of strength. The thresholds are the board's own:
// 65%+ off is rare, $500+ saved is the biggest money, then 50%+, 40%+.
export function verdict(d) {
  const pct = percentOff(d);
  const save = dollarSaving(d);
  if (pct >= 65) return 'Huge cut';
  if (save >= 500) return 'Biggest saving';
  if (pct >= 50) return 'Deep cut';
  if (pct >= 40) return 'Strong deal';
  return 'Solid cut';
}

export function topBySaving(list, n) {
  return [...list].sort((a, b) => dollarSaving(b) - dollarSaving(a)).slice(0, n);
}

export function topByDiscount(list, n) {
  return [...list].sort((a, b) => percentOff(b) - percentOff(a)).slice(0, n);
}

export function boardTotals(list) {
  const totalSaving = list.reduce((sum, d) => sum + dollarSaving(d), 0);
  const avgPct = list.length === 0 ? 0 : Math.round(list.reduce((sum, d) => sum + percentOff(d), 0) / list.length);
  const stores = new Set(list.map((d) => d.store)).size;
  return { count: list.length, totalSaving: Math.round(totalSaving), avgPct, stores };
}
