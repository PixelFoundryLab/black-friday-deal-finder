// The deal finder: hash routes, live search and filters, one render at a
// time. Routes:
//
//   #/            the board, with ?q=&cat=&store=&min=&sort=
//   #/deal/<id>   one deal
//
// The board's state lives in the hash, so a filtered view is a link. Every
// control writes the hash and the hash re-renders, which keeps the controls,
// the count line and the grid in agreement. window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals } from './deals.js';
import { parseHash, stateToHash, applyFilters, sortDeals } from './filters.js';
import { listPage } from './listPage.js';
import { dealPage, missingPage } from './dealPage.js';

const app = document.getElementById('app');
const countdown = document.getElementById('countdown');

function renderCountdown() {
  if (!countdown) return;
  const cyberMonday = new Date('2026-11-30T05:00:00Z');
  const ms = cyberMonday - Date.now();
  if (ms <= 0) {
    countdown.textContent = 'Cyber Monday is here';
    return;
  }
  const hours = Math.floor(ms / 3_600_000);
  const days = Math.floor(hours / 24);
  countdown.textContent = `Cyber Monday ends in ${days}d ${hours % 24}h`;
}

function wireListControls(state) {
  const search = document.getElementById('q');
  const store = document.getElementById('store');
  const min = document.getElementById('min');
  const sort = document.getElementById('sort');
  const go = (next) => {
    location.hash = stateToHash(next);
  };
  if (search) {
    search.addEventListener('input', () => {
      const next = { ...state, q: search.value };
      history.replaceState(null, '', stateToHash(next));
      render();
    });
  }
  if (store) store.addEventListener('change', () => go({ ...state, store: store.value }));
  if (min) min.addEventListener('change', () => go({ ...state, min: Number(min.value) }));
  if (sort) sort.addEventListener('change', () => go({ ...state, sort: sort.value }));
  for (const chip of app.querySelectorAll('[data-cat]')) {
    chip.addEventListener('click', () => go({ ...state, cat: chip.dataset.cat }));
  }
}

function render() {
  window.__shotReady = false;
  renderCountdown();
  const state = parseHash(location.hash);
  if (state.view === 'deal') {
    const found = deals.find((d) => d.id === state.id);
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    const shown = sortDeals(applyFilters(deals, state), state.sort);
    document.title = 'Black Friday Deal Finder 2026';
    app.innerHTML = listPage(deals, shown, state);
    wireListControls(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
