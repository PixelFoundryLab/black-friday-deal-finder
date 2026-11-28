// Search, filters and sorting. The list page keeps its whole state in the
// hash (#/?q=…&cat=…&store=…&min=…&sort=…), so any filtered view is a link
// you can open, share and screenshot, and the controls always show the
// filter that is actually applied.

import { percentOff, dollarSaving } from './format.js';

export const SORTS = [
  { key: 'discount', label: 'Biggest discount' },
  { key: 'saving', label: 'Biggest saving' },
  { key: 'price-low', label: 'Lowest price' },
  { key: 'price-high', label: 'Highest price' },
];

export function parseHash(hash) {
  const state = { view: 'list', id: null, q: '', cat: 'All', store: 'All', min: 0, sort: 'discount' };
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    state.view = 'deal';
    state.id = decodeURIComponent(dealMatch[1]);
    return state;
  }
  const queryMatch = hash.match(/^#\/\?(.*)$/);
  if (queryMatch) {
    const params = new URLSearchParams(queryMatch[1]);
    state.q = params.get('q') ?? '';
    state.cat = params.get('cat') ?? 'All';
    state.store = params.get('store') ?? 'All';
    state.min = Number(params.get('min') ?? 0) || 0;
    const sort = params.get('sort') ?? 'discount';
    state.sort = SORTS.some((s) => s.key === sort) ? sort : 'discount';
  }
  return state;
}

export function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat !== 'All') params.set('cat', state.cat);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.min) params.set('min', String(state.min));
  if (state.sort !== 'discount') params.set('sort', state.sort);
  const query = params.toString();
  return query ? `#/?${query}` : '#/';
}

export function applyFilters(list, state) {
  const q = state.q.trim().toLowerCase();
  return list.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat !== 'All' && d.category !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.min && percentOff(d) < state.min) return false;
    return true;
  });
}

export function sortDeals(list, sortKey) {
  const sorted = [...list];
  if (sortKey === 'discount') sorted.sort((a, b) => percentOff(b) - percentOff(a));
  else if (sortKey === 'saving') sorted.sort((a, b) => dollarSaving(b) - dollarSaving(a));
  else if (sortKey === 'price-low') sorted.sort((a, b) => a.price - b.price);
  else if (sortKey === 'price-high') sorted.sort((a, b) => b.price - a.price);
  return sorted;
}
