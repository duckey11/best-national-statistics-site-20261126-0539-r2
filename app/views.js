// Page views for NusaStat. Each function returns an HTML string for #view.
// State (year, currency, region sort/search) lives in main.js and is passed in.

import { YEARS, YEARLY, SECTORS, CPI_GROUPS, LABOUR, TRADE, PYRAMID, PROVINCES, RELEASES, slug, density, provinceTotalPop } from './data.js';
import { fmt, esc, lineChart, barChart, hbarChart, stackedBar, pyramid, compareBars } from './charts.js';

function yearSelect(current) {
  const opts = YEARS.map((y) => `<option value="${y}"${y === current ? ' selected' : ''}>${y}</option>`).join('');
  return `<label class="year-picker">Year <select id="year-select" aria-label="Select year">${opts}</select></label>`;
}

function kpiCard(label, value, unit, change, changeNote) {
  const up = change >= 0;
  const arrow = up ? '▲' : '▼';
  const cls = label === 'Inflation (CPI)' || label === 'Unemployment' || label === 'Poverty rate'
    ? (up ? 'bad' : 'good') : (up ? 'good' : 'bad');
  return `<div class="kpi">
    <div class="kpi-label">${esc(label)}</div>
    <div class="kpi-value">${value} <span class="kpi-unit">${esc(unit)}</span></div>
    <div class="kpi-change ${cls}">${arrow} ${Math.abs(change).toFixed(1)} ${esc(changeNote)}</div>
  </div>`;
}

function pctChange(a, b) { return b === 0 ? 0 : ((a - b) / b) * 100; }

function growthPoints() {
  return YEARS.map((y) => ({ x: String(y), y: YEARLY[y].growth }));
}

function card(title, body, extra = '') {
  return `<section class="card ${extra}"><h2>${esc(title)}</h2>${body}</section>`;
}

// ---------------------------------------------------------------- dashboard
export function renderDashboard(state) {
  const y = state.year;
  const d = YEARLY[y];
  const prev = YEARLY[y - 1] || d;
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  const rows = top5.map((p) => `<tr><td><a href="#/province/${slug(p.name)}">${esc(p.name)}</a></td><td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(density(p), 0)}</td></tr>`).join('');
  const releases = RELEASES.map((r) => `<li class="release"><span class="release-tag">${esc(r.tag)}</span><a href="#/about">${esc(r.title)}</a><span class="release-date">${esc(r.date)}</span><p>${esc(r.note)}</p></li>`).join('');
  return `
  <div class="page-head">
    <div><h1>Indonesia in Numbers</h1>
    <p class="lede">Key national statistics for ${y}, from population to prices. All figures are illustrative estimates compiled from public national accounts and surveys.</p></div>
    ${yearSelect(y)}
  </div>
  <div class="kpi-grid">
    ${kpiCard('Population', fmt(d.pop, 1), 'million', pctChange(d.pop, prev.pop), '% vs ' + (y - 1))}
    ${kpiCard('GDP', '$' + fmt(d.gdpUsd, 2), 'trillion', pctChange(d.gdpUsd, prev.gdpUsd), '% vs ' + (y - 1))}
    ${kpiCard('GDP per capita', '$' + fmt(d.gdpPcUsd, 0), '', pctChange(d.gdpPcUsd, prev.gdpPcUsd), '% vs ' + (y - 1))}
    ${kpiCard('Inflation (CPI)', fmt(d.cpi, 1), '%', d.cpi - prev.cpi, 'pp vs ' + (y - 1))}
    ${kpiCard('Unemployment', fmt(d.unemp, 1), '%', d.unemp - prev.unemp, 'pp vs ' + (y - 1))}
    ${kpiCard('Poverty rate', fmt(d.poverty, 1), '%', d.poverty - prev.poverty, 'pp vs ' + (y - 1))}
  </div>
  <div class="grid-2">
    ${card('GDP growth, 2015–2025', lineChart(growthPoints(), { label: 'GDP growth', format: (v) => fmt(v, 1) + '%', unit: '%', color: '#0f766e', highlightX: String(y) }) + `<p class="chart-note">Real GDP growth, percent per year. The 2020 dip reflects the pandemic recession; growth returned to around 5% from 2022. Hover a point for the exact value.</p>`)}
    ${card('Most populous provinces, 2025', `<table class="tbl"><thead><tr><th>Province</th><th class="num">Population (m)</th><th class="num">Density /km²</th></tr></thead><tbody>${rows}</tbody></table><p class="chart-note"><a href="#/regions">See all 38 provinces →</a></p>`)}
  </div>
  <div class="grid-2">
    ${card('At a glance, ' + y, `<dl class="facts">
      <dt>Life expectancy</dt><dd>${fmt(d.lifeExp, 1)} years</dd>
      <dt>Urban population</dt><dd>${fmt(d.urban, 1)}% of total</dd>
      <dt>Labour force participation</dt><dd>${fmt(LABOUR.lfpr, 1)}%</dd>
      <dt>Youth unemployment (15–24)</dt><dd>${fmt(LABOUR.youthUnemp, 1)}%</dd>
      <dt>Exports</dt><dd>US$${fmt(TRADE.exports, 1)} billion</dd>
      <dt>Trade balance</dt><dd>US$${fmt(TRADE.surplus, 1)} billion surplus</dd>
    </dl>`)}
    ${card('Latest releases', `<ul class="releases">${releases}</ul>`)}
  </div>`;
}

// ---------------------------------------------------------------- population
export function renderPopulation(state) {
  const y = state.year;
  const d = YEARLY[y];
  const popPoints = YEARS.map((yy) => ({ x: String(yy), y: YEARLY[yy].pop }));
  const baseTotal = PYRAMID.reduce((s, r) => s + r.male + r.female, 0);
  const scale = YEARLY[2025].pop / baseTotal;
  const pyr = PYRAMID.map((r) => ({ group: r.group, male: r.male * scale, female: r.female * scale }));
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const rows = top10.map((p, i) => `<tr><td>${i + 1}</td><td><a href="#/province/${slug(p.name)}">${esc(p.name)}</a></td><td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt((p.pop / provinceTotalPop()) * 100, 1)}%</td></tr>`).join('');
  return `
  <div class="page-head"><div><h1>Population</h1>
  <p class="lede">Indonesia had an estimated ${fmt(d.pop, 1)} million people in ${y}. The population is still young: the median age is about 30, and the pyramid below narrows steadily toward the top.</p></div>
  ${yearSelect(y)}</div>
  <div class="kpi-grid kpi-3">
    ${kpiCard('Life expectancy', fmt(d.lifeExp, 1), 'years', d.lifeExp - (YEARLY[y - 1] || d).lifeExp, 'years vs ' + (y - 1))}
    ${kpiCard('Median age', '30', 'years', 0.2, 'years vs ' + (y - 1))}
    ${kpiCard('Urban population', fmt(d.urban, 1), '%', d.urban - (YEARLY[y - 1] || d).urban, 'pp vs ' + (y - 1))}
  </div>
  <div class="grid-2">
    ${card('Population pyramid, 2025', pyramid(pyr) + `<p class="chart-note">Millions of people by five-year age group. Hover a bar for the exact figure. The pyramid is scaled to the 2025 national total of ${fmt(YEARLY[2025].pop, 1)} million.</p>`)}
    ${card('Population, 2015–2025', lineChart(popPoints, { label: 'Population', format: (v) => fmt(v, 1) + 'm', unit: 'million', color: '#12324f', highlightX: String(y) }) + `<p class="chart-note">Total population in millions. Growth has slowed from about 1.1% a year in 2015 to about 0.7% in 2025.</p>`)}
  </div>
  ${card('Largest provinces by population, 2025', `<table class="tbl"><thead><tr><th>#</th><th>Province</th><th class="num">Population (m)</th><th class="num">Share of national</th></tr></thead><tbody>${rows}</tbody></table><p class="chart-note">Java is home to about 56% of the population. <a href="#/regions">Full table of all 38 provinces →</a></p>`)}
  `;
}

// ---------------------------------------------------------------- economy
export function renderEconomy(state) {
  const y = state.year;
  const d = YEARLY[y];
  const usd = state.currency === 'USD';
  const sym = usd ? '$' : 'Rp';
  const gdpVal = usd ? d.gdpUsd : d.gdpIdr;
  const gdpUnit = usd ? 'trillion USD' : 'trillion IDR';
  const pcVal = usd ? d.gdpPcUsd : Math.round(d.gdpPcUsd * (d.gdpIdr / d.gdpUsd) / 1000) * 1000;
  const gdpPoints = YEARS.map((yy) => ({ x: String(yy), y: usd ? YEARLY[yy].gdpUsd : YEARLY[yy].gdpIdr }));
  const pcPoints = YEARS.map((yy) => ({ x: String(yy), y: usd ? YEARLY[yy].gdpPcUsd : Math.round(YEARLY[yy].gdpPcUsd * (YEARLY[yy].gdpIdr / YEARLY[yy].gdpUsd)) }));
  const toggle = `<div class="toggle" role="group" aria-label="Currency">
    <button data-currency="USD" class="${usd ? 'active' : ''}">USD</button>
    <button data-currency="IDR" class="${!usd ? 'active' : ''}">IDR</button>
  </div>`;
  const legend = SECTORS.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.name)} <strong>${fmt(s.share, 1)}%</strong></li>`).join('');
  const sectorBars = hbarChart(SECTORS.map((s) => ({ label: s.name, value: s.share, color: s.color })), { label: 'GDP by sector', format: (v) => fmt(v, 1) + '%', unit: '%' });
  return `
  <div class="page-head"><div><h1>Economy</h1>
  <p class="lede">GDP reached ${sym}${usd ? fmt(gdpVal, 2) : fmt(gdpVal, 0)} ${gdpUnit} in ${y}, growing ${fmt(d.growth, 1)}% in real terms. Manufacturing is the largest single sector at 19.2% of GDP.</p></div>
  <div class="head-controls">${toggle}${yearSelect(y)}</div></div>
  <div class="kpi-grid kpi-4">
    ${kpiCard('GDP', (usd ? '$' : 'Rp') + fmt(gdpVal, usd ? 2 : 0), gdpUnit, pctChange(gdpVal, usd ? (YEARLY[y - 1] || d).gdpUsd : (YEARLY[y - 1] || d).gdpIdr), '% vs ' + (y - 1))}
    ${kpiCard('GDP per capita', (usd ? '$' : 'Rp') + fmt(pcVal, 0), usd ? 'USD' : 'IDR', pctChange(pcVal, usd ? (YEARLY[y - 1] || d).gdpPcUsd : Math.round((YEARLY[y - 1] || d).gdpPcUsd * ((YEARLY[y - 1] || d).gdpIdr / (YEARLY[y - 1] || d).gdpUsd))), '% vs ' + (y - 1))}
    ${kpiCard('GDP growth', fmt(d.growth, 1), '%', d.growth - (YEARLY[y - 1] || d).growth, 'pp vs ' + (y - 1))}
    ${kpiCard('Trade surplus', '$' + fmt(TRADE.surplus, 1), 'billion', 4.1, '% vs 2024')}
  </div>
  <div class="grid-2">
    ${card('GDP, 2015–2025 (' + (usd ? 'trillion USD' : 'trillion IDR') + ')', lineChart(gdpPoints, { label: 'GDP', format: (v) => (usd ? '$' : 'Rp') + fmt(v, usd ? 2 : 0), unit: gdpUnit, color: '#12324f', highlightX: String(y) }) + `<p class="chart-note">Nominal GDP. The 2020 dip is the pandemic recession; nominal GDP recovered from 2021 as prices and output rose.</p>`)}
    ${card('GDP per capita, 2015–2025', lineChart(pcPoints, { label: 'GDP per capita', format: (v) => (usd ? '$' : 'Rp') + fmt(v, 0), unit: usd ? 'USD' : 'IDR', color: '#0f766e', highlightX: String(y) }) + `<p class="chart-note">GDP per person. In 2025 it reached ${usd ? '$5,100' : 'about Rp82.8 million'}.</p>`)}
  </div>
  ${card('GDP by sector, 2025', stackedBar(SECTORS, { label: 'GDP composition' }) + `<ul class="legend">${legend}</ul>` + sectorBars + `<p class="chart-note">Shares sum to 100%. Services together (trade, transport, information, finance, accommodation and other services) account for about 59% of GDP.</p>`)}
  <div class="grid-2">
    ${card('Trade, 2025', `<dl class="facts">
      <dt>Exports</dt><dd>US$${fmt(TRADE.exports, 1)} billion</dd>
      <dt>Imports</dt><dd>US$${fmt(TRADE.imports, 1)} billion</dd>
      <dt>Trade balance</dt><dd>US$${fmt(TRADE.surplus, 1)} billion surplus</dd>
      <dt>Largest export</dt><dd>Coal and palm oil products</dd>
      <dt>Largest import</dt><dd>Machinery and fuels</dd>
    </dl>`)}
    ${card('GDP growth, 2015–2025', lineChart(growthPoints(), { label: 'GDP growth', format: (v) => fmt(v, 1) + '%', unit: '%', color: '#d97706', highlightX: String(y) }) + `<p class="chart-note">Real GDP growth, percent per year. Growth has held near 5% since the post-pandemic recovery.</p>`)}
  </div>`;
}

// ---------------------------------------------------------------- prices
export function renderPrices(state) {
  const y = state.year;
  const d = YEARLY[y];
  const cpiPoints = YEARS.map((yy) => ({ x: String(yy), y: YEARLY[yy].cpi }));
  const groups = CPI_GROUPS.map((g) => ({ label: g.name, value: g.values[y], color: g.values[y] >= 3 ? '#b45309' : '#0f766e' }));
  return `
  <div class="page-head"><div><h1>Prices &amp; Inflation</h1>
  <p class="lede">Consumer price inflation was ${fmt(d.cpi, 1)}% in ${y}. The 2022 spike to 5.5% followed a fuel-price adjustment; inflation has since returned inside the 2–4% target range.</p></div>
  ${yearSelect(y)}</div>
  <div class="kpi-grid kpi-3">
    ${kpiCard('Headline CPI inflation', fmt(d.cpi, 1), '%', d.cpi - (YEARLY[y - 1] || d).cpi, 'pp vs ' + (y - 1))}
    ${kpiCard('Food inflation', fmt(CPI_GROUPS[0].values[y], 1), '%', CPI_GROUPS[0].values[y] - CPI_GROUPS[0].values[y - 1], 'pp vs ' + (y - 1))}
    ${kpiCard('Transport inflation', fmt(CPI_GROUPS[2].values[y], 1), '%', CPI_GROUPS[2].values[y] - CPI_GROUPS[2].values[y - 1], 'pp vs ' + (y - 1))}
  </div>
  <div class="grid-2">
    ${card('CPI inflation, 2015–2025', lineChart(cpiPoints, { label: 'CPI inflation', format: (v) => fmt(v, 1) + '%', unit: '%', color: '#b45309', highlightX: String(y) }) + `<p class="chart-note">Annual change in the consumer price index, percent. Hover a point for the exact value.</p>`)}
    ${card('Inflation by group, ' + y, barChart(groups, { label: 'Inflation by group', format: (v) => fmt(v, 1) + '%', unit: '%' }) + `<p class="chart-note">Annual change by expenditure group, percent. Food carries the largest weight in the CPI basket, so food prices move the headline most.</p>`)}
  </div>
  ${card('How to read the CPI', `<p>The consumer price index (CPI) tracks the price of a fixed basket of goods and services bought by a typical household. Inflation of ${fmt(d.cpi, 1)}% in ${y} means the basket cost ${fmt(d.cpi, 1)}% more than a year earlier. The index is built from prices collected in markets across all 38 provinces, weighted by how much households actually spend: food has the biggest weight, followed by housing and transport. Core inflation strips out volatile food and administered prices such as fuel and electricity.</p>`)}
  `;
}

// ---------------------------------------------------------------- labour
export function renderLabour(state) {
  const y = state.year;
  const d = YEARLY[y];
  const unempPoints = YEARS.map((yy) => ({ x: String(yy), y: YEARLY[yy].unemp }));
  const sectorBars = hbarChart(LABOUR.employedBySector.map((s) => ({ label: s.name, value: s.share, color: s.color })), { label: 'Employment by sector', format: (v) => fmt(v, 1) + '%', unit: '%' });
  const statusRows = LABOUR.status.map((s) => `<tr><td>${esc(s.name)}</td><td class="num">${fmt(s.share, 1)}%</td></tr>`).join('');
  return `
  <div class="page-head"><div><h1>Labour</h1>
  <p class="lede">Open unemployment was ${fmt(d.unemp, 1)}% in ${y}, the lowest in the 2015–2025 series. About ${fmt(LABOUR.lfpr, 1)}% of people aged 15 and over are in the labour force.</p></div>
  ${yearSelect(y)}</div>
  <div class="kpi-grid kpi-3">
    ${kpiCard('Unemployment', fmt(d.unemp, 1), '%', d.unemp - (YEARLY[y - 1] || d).unemp, 'pp vs ' + (y - 1))}
    ${kpiCard('Labour force participation', fmt(LABOUR.lfpr, 1), '%', 0.4, 'pp vs 2024')}
    ${kpiCard('Youth unemployment (15–24)', fmt(LABOUR.youthUnemp, 1), '%', -0.9, 'pp vs 2024')}
  </div>
  <div class="grid-2">
    ${card('Unemployment rate, 2015–2025', lineChart(unempPoints, { label: 'Unemployment', format: (v) => fmt(v, 1) + '%', unit: '%', color: '#12324f', highlightX: String(y) }) + `<p class="chart-note">Open unemployment rate, percent of the labour force. The 2020 peak of 7.1% followed pandemic job losses.</p>`)}
    ${card('Employment by sector, 2025', sectorBars + `<p class="chart-note">Share of employed persons. Services employ nearly half of all workers; agriculture still employs more than one in four.</p>`)}
  </div>
  <div class="grid-2">
    ${card('Employment status, 2025', `<table class="tbl"><thead><tr><th>Status</th><th class="num">Share of employed</th></tr></thead><tbody>${statusRows}</tbody></table><p class="chart-note">Informal work remains large: about 58% of workers are self-employed or casual workers.</p>`)}
    ${card('How the survey works', `<p>The figures come from the National Labour Force Survey (Sakernas), run twice a year in February and August across all provinces. The open unemployment rate counts people without work who are actively looking for a job, as a share of the labour force. Youth unemployment covers ages 15–24. The participation rate is the labour force as a share of the working-age population (15+). Figures are illustrative estimates.</p>`)}
  </div>`;
}

// ---------------------------------------------------------------- regions
export function renderRegions(state) {
  const q = (state.regionSearch || '').toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = state.sortKey || 'pop';
  const dir = state.sortDir || -1;
  const val = (p) => (key === 'density' ? density(p) : p[key]);
  rows = [...rows].sort((a, b) => {
    const va = val(a), vb = val(b);
    return (typeof va === 'string' ? va.localeCompare(vb) : va - vb) * dir;
  });
  const arrow = (k) => (state.sortKey === k ? (dir === 1 ? ' ▲' : ' ▼') : '');
  const th = (k, label, cls = '') => `<th data-sort="${k}" class="${cls}" role="button" tabindex="0"> ${label}${arrow(k)}</th>`;
  const body = rows.map((p) => `<tr>
    <td><a href="#/province/${slug(p.name)}">${esc(p.name)}</a></td>
    <td class="num">${fmt(p.pop, 1)}</td>
    <td class="num">${fmt(p.area, 0)}</td>
    <td class="num">${fmt(density(p), 0)}</td>
    <td class="num">$${fmt(p.grdp, 0)}</td>
    <td class="num">${fmt(p.unemp, 1)}%</td>
  </tr>`).join('');
  return `
  <div class="page-head"><div><h1>Regions &amp; Provinces</h1>
  <p class="lede">All 38 provinces, 2025. Click a column heading to sort; type in the box to filter. Click a province name for its detail page. Provincial populations sum to ${fmt(provinceTotalPop(), 1)} million, close to the national estimate of ${fmt(YEARLY[2025].pop, 1)} million (rounded figures).</p></div></div>
  <div class="table-tools">
    <label>Search province <input id="region-search" type="search" placeholder="Type a province name…" value="${esc(state.regionSearch || '')}" aria-label="Search provinces"></label>
    <span class="count">${rows.length} of 38 provinces</span>
  </div>
  <section class="card"><div class="table-scroll"><table class="tbl sortable">
    <thead><tr>${th('name', 'Province')}${th('pop', 'Population (m)', 'num')}${th('area', 'Area (km²)', 'num')}${th('density', 'Density /km²', 'num')}${th('grdp', 'GRDP per capita (USD)', 'num')}${th('unemp', 'Unemployment', 'num')}</tr></thead>
    <tbody>${body || '<tr><td colspan="6">No province matches your search.</td></tr>'}</tbody>
  </table></div>
  <p class="chart-note">Population in millions; density in people per km²; GRDP per capita in US dollars; unemployment in percent of the labour force.</p></section>`;
}

// ---------------------------------------------------------------- province detail
export function renderProvince(state, nameSlug) {
  const p = PROVINCES.find((x) => slug(x.name) === nameSlug);
  if (!p) return `<div class="page-head"><div><h1>Province not found</h1><p class="lede">No province matches that address. <a href="#/regions">Back to all provinces →</a></p></div></div>`;
  const nat = { grdp: YEARLY[2025].gdpPcUsd, unemp: YEARLY[2025].unemp, density: (YEARLY[2025].pop * 1e6) / 1916900 };
  const share = (p.pop / provinceTotalPop()) * 100;
  const compare = compareBars([
    { label: 'GRDP per capita', value: p.grdp, national: nat.grdp, format: (v) => '$' + fmt(v, 0) },
    { label: 'Unemployment', value: p.unemp, national: nat.unemp, format: (v) => fmt(v, 1) + '%' },
    { label: 'Density', value: density(p), national: nat.density, format: (v) => fmt(v, 0) + '/km²' },
  ]);
  return `
  <div class="page-head"><div><p class="crumb"><a href="#/regions">← All provinces</a></p><h1>${esc(p.name)}</h1>
  <p class="lede">Province profile, 2025. ${esc(p.name)} is home to ${fmt(p.pop, 1)} million people, ${fmt(share, 1)}% of Indonesia's population.</p></div></div>
  <div class="kpi-grid kpi-4">
    ${kpiCard('Population', fmt(p.pop, 1), 'million', 0.7, '% vs 2024')}
    ${kpiCard('Area', fmt(p.area, 0), 'km²', 0, 'unchanged')}
    ${kpiCard('GRDP per capita', '$' + fmt(p.grdp, 0), '', pctChange(p.grdp, nat.grdp), '% vs national')}
    ${kpiCard('Unemployment', fmt(p.unemp, 1), '%', p.unemp - nat.unemp, 'pp vs national')}
  </div>
  <div class="grid-2">
    ${card('Key facts', `<dl class="facts">
      <dt>Population</dt><dd>${fmt(p.pop, 1)} million</dd>
      <dt>Area</dt><dd>${fmt(p.area, 0)} km²</dd>
      <dt>Density</dt><dd>${fmt(density(p), 0)} people per km²</dd>
      <dt>GRDP per capita</dt><dd>$${fmt(p.grdp, 0)}</dd>
      <dt>Unemployment</dt><dd>${fmt(p.unemp, 1)}%</dd>
      <dt>Share of national population</dt><dd>${fmt(share, 1)}%</dd>
    </dl>`)}
    ${card('Compared with the national average', compare + `<p class="chart-note">Teal bars show ${esc(p.name)}; the amber line marks the national average. National density uses total land area of about 1,916,900 km².</p>`)}
  </div>`;
}

// ---------------------------------------------------------------- about
export function renderAbout() {
  const defs = [
    ['GDP', 'The market value of all final goods and services produced in the country. Real growth strips out price changes.'],
    ['GDP per capita', 'GDP divided by the population; a rough gauge of average income, not of how income is shared.'],
    ['CPI inflation', 'The annual change in the consumer price index, the cost of a fixed basket of household goods and services.'],
    ['Unemployment rate', 'People without work who are actively seeking a job, as a share of the labour force.'],
    ['Poverty rate', 'The share of people whose monthly spending falls below the poverty line.'],
    ['Labour force participation', 'The labour force (employed plus unemployed) as a share of the working-age population, age 15 and over.'],
    ['GRDP per capita', 'Gross regional domestic product per person in a province; the regional counterpart of GDP per capita.'],
    ['Life expectancy', 'The average number of years a newborn would live if current mortality rates stayed the same.'],
  ].map(([t, d]) => `<tr><td><strong>${esc(t)}</strong></td><td>${esc(d)}</td></tr>`).join('');
  return `
  <div class="page-head"><div><h1>About &amp; Methods</h1>
  <p class="lede">NusaStat is a demonstration national statistics portal. Figures are illustrative estimates, compiled from public national accounts and surveys, 2015–2025.</p></div></div>
  <div class="grid-2">
    ${card('How the figures are made', `<p>National accounts follow the System of National Accounts: GDP is built from production, expenditure and income data collected from businesses, government and households. Prices come from monthly market surveys in all 38 provinces. Labour figures come from the National Labour Force Survey, run twice a year. Population figures combine the census, intercensal surveys and administrative records.</p><p>Provincial figures are rounded, so they sum to ${fmt(provinceTotalPop(), 1)} million against a national estimate of ${fmt(YEARLY[2025].pop, 1)} million. Small differences are rounding, not error.</p>`)}
    ${card('Sources &amp; updates', `<dl class="facts">
      <dt>Coverage</dt><dd>2015–2025</dd>
      <dt>Last update</dt><dd>27 November 2025</dd>
      <dt>Next release</dt><dd>GDP Q4 2025, 5 February 2026</dd>
      <dt>Currency</dt><dd>US$1 = Rp${fmt(16200, 0)} (2025 average, illustrative)</dd>
    </dl><p class="chart-note">Figures compiled from public national accounts and surveys, 2015–2025; illustrative estimates.</p>`)}
  </div>
  ${card('Indicator definitions', `<table class="tbl"><thead><tr><th>Indicator</th><th>Definition</th></tr></thead><tbody>${defs}</tbody></table>`)}
  ${card('Contact', `<p>National Statistics Office (fictional demonstration portal). For the real figures behind these estimates, consult your national statistics office. This site stores no personal data and loads no third-party resources.</p>`)}
  `;
}
