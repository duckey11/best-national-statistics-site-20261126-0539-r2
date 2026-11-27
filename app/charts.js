// Hand-drawn SVG charts for NusaStat. No external libraries.
// Every chart returns an SVG string; hover tooltips are wired by charts.bind().

const NS = 'http://www.w3.org/2000/svg';

export function fmt(n, digits = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---- tooltip plumbing -------------------------------------------------------
let tipEl = null;
function tip() {
  if (!tipEl) {
    tipEl = document.createElement('div');
    tipEl.className = 'chart-tip';
    tipEl.style.display = 'none';
    document.body.appendChild(tipEl);
  }
  return tipEl;
}
export function showTip(html, x, y) {
  const t = tip();
  t.innerHTML = html;
  t.style.display = 'block';
  const w = t.offsetWidth;
  const h = t.offsetHeight;
  let left = x + 14;
  let top = y - h - 10;
  if (left + w > window.innerWidth - 8) left = x - w - 14;
  if (top < 8) top = y + 16;
  t.style.left = left + 'px';
  t.style.top = top + 'px';
}
export function hideTip() {
  if (tipEl) tipEl.style.display = 'none';
}

// Attach hover handlers to elements carrying data-tip (HTML) inside a container.
export function bindTips(container) {
  container.querySelectorAll('[data-tip]').forEach((el) => {
    el.addEventListener('mousemove', (e) => showTip(el.getAttribute('data-tip'), e.clientX, e.clientY));
    el.addEventListener('mouseleave', hideTip);
  });
}

// ---- line chart ------------------------------------------------------------
// points: [{x: label, y: number}], opts: {w,h,pad,ymin,ymax,format,color,fill,unit,highlightX}
export function lineChart(points, opts = {}) {
  const w = opts.w || 760;
  const h = opts.h || 300;
  const pad = { l: 56, r: 16, t: 16, b: 34 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const ys = points.map((p) => p.y);
  let ymin = opts.ymin !== undefined ? opts.ymin : Math.min(...ys);
  let ymax = opts.ymax !== undefined ? opts.ymax : Math.max(...ys);
  if (ymin === ymax) { ymin -= 1; ymax += 1; }
  const span = ymax - ymin || 1;
  const X = (i) => pad.l + (i / (points.length - 1)) * iw;
  const Y = (v) => pad.t + ih - ((v - ymin) / span) * ih;
  const f = opts.format || ((v) => fmt(v, 1));
  const color = opts.color || '#0f766e';
  const ticks = 4;
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="${esc(opts.label || 'Line chart')}">`;
  for (let t = 0; t <= ticks; t++) {
    const v = ymin + (span * t) / ticks;
    const y = Y(v);
    s += `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="axis">${esc(f(v))}</text>`;
  }
  points.forEach((p, i) => {
    const x = X(i);
    s += `<text x="${x}" y="${h - 10}" text-anchor="middle" class="axis">${esc(p.x)}</text>`;
  });
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const area = `${line} L${X(points.length - 1).toFixed(1)},${Y(ymin).toFixed(1)} L${X(0).toFixed(1)},${Y(ymin).toFixed(1)} Z`;
  s += `<path d="${area}" fill="${color}" fill-opacity="0.08"/>`;
  s += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (opts.highlightX !== undefined) {
    const i = points.findIndex((p) => String(p.x) === String(opts.highlightX));
    if (i >= 0) s += `<line x1="${X(i)}" y1="${pad.t}" x2="${X(i)}" y2="${pad.t + ih}" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  }
  points.forEach((p, i) => {
    const tipHtml = `<strong>${esc(p.x)}</strong><br>${esc(f(p.y))}${opts.unit ? ' ' + esc(opts.unit) : ''}`;
    s += `<circle cx="${X(i)}" cy="${Y(p.y)}" r="10" fill="transparent" data-tip="${esc(tipHtml)}"><title>${esc(p.x)}: ${esc(f(p.y))}</title></circle>`;
    s += `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5" pointer-events="none"/>`;
  });
  s += '</svg>';
  return s;
}

// ---- vertical bar chart ----------------------------------------------------
export function barChart(items, opts = {}) {
  const w = opts.w || 760;
  const h = opts.h || 300;
  const pad = { l: 56, r: 16, t: 16, b: 34 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const max = Math.max(...items.map((d) => d.value), 0.1);
  const min = Math.min(0, ...items.map((d) => d.value));
  const span = max - min || 1;
  const bw = iw / items.length;
  const Y = (v) => pad.t + ih - ((v - min) / span) * ih;
  const f = opts.format || ((v) => fmt(v, 1));
  const color = opts.color || '#12324f';
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="${esc(opts.label || 'Bar chart')}">`;
  for (let t = 0; t <= 4; t++) {
    const v = min + (span * t) / 4;
    const y = Y(v);
    s += `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#e2e8f0"/>`;
    s += `<text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" class="axis">${esc(f(v))}</text>`;
  }
  items.forEach((d, i) => {
    const x = pad.l + i * bw + bw * 0.18;
    const bw2 = bw * 0.64;
    const y = Y(Math.max(d.value, 0));
    const base = Y(0);
    const height = Math.max(2, Math.abs(base - Y(d.value)));
    const top = d.value >= 0 ? y : base;
    const c = d.color || color;
    const tipHtml = `<strong>${esc(d.label)}</strong><br>${esc(f(d.value))}${opts.unit ? ' ' + esc(opts.unit) : ''}`;
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw2.toFixed(1)}" height="${height.toFixed(1)}" rx="3" fill="${c}" data-tip="${esc(tipHtml)}"><title>${esc(d.label)}: ${esc(f(d.value))}</title></rect>`;
    s += `<text x="${(x + bw2 / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" class="axis">${esc(d.short || d.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// ---- horizontal bar chart --------------------------------------------------
export function hbarChart(items, opts = {}) {
  const rowH = opts.rowH || 34;
  const w = opts.w || 760;
  const h = (opts.h || 0) + items.length * rowH + 30;
  const pad = { l: 170, r: 64, t: 8, b: 8 };
  const iw = w - pad.l - pad.r;
  const max = Math.max(...items.map((d) => d.value), 0.1);
  const f = opts.format || ((v) => fmt(v, 1));
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="${esc(opts.label || 'Horizontal bar chart')}">`;
  items.forEach((d, i) => {
    const y = pad.t + i * rowH;
    const bw = (d.value / max) * iw;
    const c = d.color || opts.color || '#0f766e';
    const tipHtml = `<strong>${esc(d.label)}</strong><br>${esc(f(d.value))}${opts.unit ? ' ' + esc(opts.unit) : ''}`;
    s += `<text x="${pad.l - 10}" y="${y + 17}" text-anchor="end" class="axis-label">${esc(d.label)}</text>`;
    s += `<rect x="${pad.l}" y="${y + 4}" width="${Math.max(2, bw).toFixed(1)}" height="18" rx="3" fill="${c}" data-tip="${esc(tipHtml)}"><title>${esc(d.label)}: ${esc(f(d.value))}</title></rect>`;
    s += `<text x="${pad.l + Math.max(2, bw) + 8}" y="${y + 17}" class="axis-value">${esc(f(d.value))}${opts.unit ? esc(opts.unit) : ''}</text>`;
  });
  s += '</svg>';
  return s;
}

// ---- stacked single bar (sector composition) --------------------------------
export function stackedBar(items, opts = {}) {
  const w = opts.w || 760;
  const h = opts.h || 64;
  const total = items.reduce((s, d) => s + d.share, 0);
  let x = 0;
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="${esc(opts.label || 'Composition bar')}">`;
  items.forEach((d) => {
    const bw = (d.share / total) * w;
    const tipHtml = `<strong>${esc(d.name)}</strong><br>${fmt(d.share, 1)}% of GDP`;
    s += `<rect x="${x.toFixed(1)}" y="6" width="${Math.max(1, bw - 1).toFixed(1)}" height="34" fill="${d.color}" data-tip="${esc(tipHtml)}"><title>${esc(d.name)}: ${fmt(d.share, 1)}%</title></rect>`;
    if (bw > 56) {
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="27" text-anchor="middle" class="stack-label">${fmt(d.share, 1)}%</text>`;
    }
    x += bw;
  });
  s += '</svg>';
  return s;
}

// ---- population pyramid -----------------------------------------------------
// rows: [{group, male, female}] already scaled to millions.
export function pyramid(rows, opts = {}) {
  const w = opts.w || 760;
  const rowH = opts.rowH || 26;
  const h = rows.length * rowH + 44;
  const mid = w / 2;
  const max = Math.max(...rows.map((r) => Math.max(r.male, r.female)), 0.1);
  const half = (w - 150) / 2;
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Population pyramid 2025">`;
  s += `<text x="${mid - half / 2}" y="20" text-anchor="middle" class="pyr-head">Male</text>`;
  s += `<text x="${mid + half / 2}" y="20" text-anchor="middle" class="pyr-head">Female</text>`;
  rows.forEach((r, i) => {
    const y = 28 + i * rowH;
    const mw = (r.male / max) * half;
    const fw = (r.female / max) * half;
    const tipM = `<strong>${esc(r.group)} — Male</strong><br>${fmt(r.male, 1)} million`;
    const tipF = `<strong>${esc(r.group)} — Female</strong><br>${fmt(r.female, 1)} million`;
    s += `<rect x="${(mid - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="18" fill="#12324f" data-tip="${esc(tipM)}"><title>${esc(r.group)} male: ${fmt(r.male, 1)}m</title></rect>`;
    s += `<rect x="${mid}" y="${y}" width="${fw.toFixed(1)}" height="18" fill="#0f766e" data-tip="${esc(tipF)}"><title>${esc(r.group)} female: ${fmt(r.female, 1)}m</title></rect>`;
    s += `<text x="${mid}" y="${y + 13}" text-anchor="middle" class="pyr-age">${esc(r.group)}</text>`;
  });
  s += '</svg>';
  return s;
}

// ---- mini comparison bars (province detail vs national) ----------------------
export function compareBars(rows, opts = {}) {
  // rows: [{label, value, national, format}]
  const w = opts.w || 720;
  const rowH = 52;
  const h = rows.length * rowH + 10;
  const pad = { l: 180, r: 70, t: 6, b: 4 };
  const iw = w - pad.l - pad.r;
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Comparison with national average">`;
  rows.forEach((r, i) => {
    const y = pad.t + i * rowH;
    const max = Math.max(r.value, r.national) * 1.15;
    const bw = (r.value / max) * iw;
    const nw = (r.national / max) * iw;
    const f = r.format || ((v) => fmt(v, 1));
    s += `<text x="${pad.l - 10}" y="${y + 12}" text-anchor="end" class="axis-label">${esc(r.label)}</text>`;
    s += `<rect x="${pad.l}" y="${y}" width="${Math.max(2, bw).toFixed(1)}" height="16" rx="3" fill="#0f766e" data-tip="${esc('<strong>' + r.label + ' — province</strong><br>' + f(r.value))}"><title>${esc(r.label)}: ${esc(f(r.value))}</title></rect>`;
    s += `<line x1="${(pad.l + nw).toFixed(1)}" y1="${y - 3}" x2="${(pad.l + nw).toFixed(1)}" y2="${y + 19}" stroke="#d97706" stroke-width="2.5"/>`;
    s += `<text x="${pad.l + Math.max(2, bw) + 8}" y="${y + 13}" class="axis-value">${esc(f(r.value))}</text>`;
    s += `<text x="${pad.l}" y="${y + 34}" class="axis-note">National average: ${esc(f(r.national))}</text>`;
  });
  s += '</svg>';
  return s;
}

export { NS };
