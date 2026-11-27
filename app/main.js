// NusaStat router and global controls. No network requests; all data is local.

import { PROVINCES, slug } from './data.js';
import { bindTips } from './charts.js';
import {
  renderDashboard, renderPopulation, renderEconomy, renderPrices,
  renderLabour, renderRegions, renderProvince, renderAbout,
} from './views.js';

const state = {
  year: 2025,
  currency: 'USD',
  sortKey: 'pop',
  sortDir: -1,
  regionSearch: '',
};

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.main-nav a')];

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let html = '';
  let page = parts[0] || '';
  if (page === '') {
    html = renderDashboard(state);
  } else if (page === 'population') {
    html = renderPopulation(state);
  } else if (page === 'economy') {
    html = renderEconomy(state);
  } else if (page === 'prices') {
    html = renderPrices(state);
  } else if (page === 'labour') {
    html = renderLabour(state);
  } else if (page === 'regions') {
    html = renderRegions(state);
  } else if (page === 'province' && parts[1]) {
    html = renderProvince(state, parts[1]);
  } else if (page === 'about') {
    html = renderAbout(state);
  } else {
    html = `<div class="page-head"><div><h1>Page not found</h1><p class="lede">That page does not exist. <a href="#/">Back to the dashboard →</a></p></div></div>`;
  }
  view.innerHTML = html;
  bindTips(view);
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    const current = page === '' ? '' : page;
    a.classList.toggle('active', target === current || (page === 'province' && target === 'regions'));
    a.setAttribute('aria-current', a.classList.contains('active') ? 'page' : 'false');
  });
  window.scrollTo(0, 0);
  wirePage();
}

function wirePage() {
  const ys = document.getElementById('year-select');
  if (ys) ys.addEventListener('change', () => { state.year = Number(ys.value); route(); });

  view.querySelectorAll('[data-currency]').forEach((b) => {
    b.addEventListener('click', () => { state.currency = b.getAttribute('data-currency'); route(); });
  });

  view.querySelectorAll('[data-sort]').forEach((th) => {
    const go = () => {
      const k = th.getAttribute('data-sort');
      if (state.sortKey === k) state.sortDir = -state.sortDir;
      else { state.sortKey = k; state.sortDir = k === 'name' ? 1 : -1; }
      route();
    };
    th.addEventListener('click', go);
    th.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  const rs = document.getElementById('region-search');
  if (rs) {
    rs.addEventListener('input', () => {
      state.regionSearch = rs.value;
      const pos = rs.selectionStart;
      route();
      const again = document.getElementById('region-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
}

// ---- global header search: provinces, jump straight to the detail page ----
const gInput = document.getElementById('global-search');
const gResults = document.getElementById('search-results');

function closeResults() {
  gResults.innerHTML = '';
  gResults.style.display = 'none';
}

gInput.addEventListener('input', () => {
  const q = gInput.value.trim().toLowerCase();
  if (q.length < 2) { closeResults(); return; }
  const hits = PROVINCES.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 8);
  if (!hits.length) {
    gResults.innerHTML = '<div class="search-none">No province matches.</div>';
  } else {
    gResults.innerHTML = hits.map((p) => `<a href="#/province/${slug(p.name)}" class="search-hit">${p.name}<span>${p.pop.toFixed(1)}m people</span></a>`).join('');
  }
  gResults.style.display = 'block';
});
gInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = gResults.querySelector('.search-hit');
    if (first) { location.hash = first.getAttribute('href'); closeResults(); }
  }
  if (e.key === 'Escape') closeResults();
});
gResults.addEventListener('click', (e) => {
  if (e.target.closest('.search-hit')) closeResults();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.site-search')) closeResults();
});

// ---- mobile nav toggle ----
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mainNav.addEventListener('click', (e) => {
  if (e.target.closest('a')) mainNav.classList.remove('open');
});

window.addEventListener('hashchange', route);
route();
