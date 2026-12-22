/* Diagrams for the lessons, drawn from a few lines of data. Used as { fig: { type, title, ... } } in a lesson file.
     line      { x: 'Maturity (years)', y: 'Rate (%)', series: [{ name, pts: [[x, y], ...], dash: true }], marks: [{ x, y, label }] }
     bars      { unit: '%', items: [['label', value, 'note']] }            lengths compare values, from zero
     timeline  { from: 0, to: 5, unit: 'Year', flows: [[1, '+4', 'coupon'], ...] }   up arrows are money in, a leading − points down
     tree      { levels: [['3.00%'], ['3.60%', '4.86%'], ...], times: ['Today', 'Year 1', ...] }   each date listed from lowest to highest
     flow      { steps: [['Heading', 'one line'], ...] }                    boxes joined by arrows
     sides     { left: ['Heading', [lines]], right: ['Heading', [lines]] }  two things set side by side
   title says what the picture shows; note (optional) goes under it. Every value must also be in the text or come from it. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = s => esc(s).replace(/`([^`]+)`/g, (_, m) => root.MathText ? root.MathText.html(m.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), 'inline') : m);
  const COL = ['var(--fig-1)', 'var(--fig-2)', 'var(--fig-3)'];
  const r1 = v => Math.round(v * 10) / 10;
  function nice(lo, hi, n) {
    if (hi === lo) { hi += 1; lo -= 1; }
    const raw = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12);
    const a = Math.floor(lo / s + 1e-9) * s, out = [];
    for (let v = a; v < hi + s * 0.999; v += s) out.push(+v.toFixed(10));
    return out;
  }
  const dp = ticks => { const s = Math.abs(ticks[1] - ticks[0]); return s >= 1 && s % 1 === 0 ? 0 : s >= 0.1 && Math.abs(s * 10 % 1) < 1e-9 ? 1 : 2; };
  const textW = (s, px) => String(s).length * px * 0.62;

  function line(f, W) {
    const pts = f.series.flatMap(s => s.pts), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]).concat((f.marks || []).map(m => m.y));
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const yt = nice(f.yMin != null ? f.yMin : Math.min(...ys), Math.max(...ys), 4), ylo = yt[0], yhi = yt[yt.length - 1];
    const xt = f.xTicks || (Array.from(new Set(xs)).length <= 8 ? Array.from(new Set(xs)).sort((a, b) => a - b) : nice(x0, x1, W < 480 ? 4 : 6).filter(v => v >= x0 && v <= x1));
    const direct = f.series.length > 1 && W >= 520;
    const H = Math.round(Math.min(360, Math.max(230, W * 0.5))), L = 46, B = 44, Tp = 14;
    const Rr = direct ? Math.min(W * 0.36, Math.max(...f.series.map(s => textW(s.name, 13))) + 18) : 16;
    const X = v => L + (v - x0) / (x1 - x0 || 1) * (W - L - Rr), Y = v => H - B - (v - ylo) / (yhi - ylo) * (H - B - Tp);
    const d = dp(yt), dx = xt.every(v => Number.isInteger(v)) ? 0 : 2;
    let s = yt.map(v => '<line class="fg-grid" x1="' + L + '" x2="' + r1(W - Rr) + '" y1="' + r1(Y(v)) + '" y2="' + r1(Y(v)) + '"/><text class="fg-t" x="' + (L - 8) + '" y="' + r1(Y(v) + 4) + '" text-anchor="end">' + v.toFixed(d).replace('-', '−') + '</text>').join('');
    s += xt.map(v => '<text class="fg-t" x="' + r1(X(v)) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + String(dx ? +v.toFixed(2) : v).replace('-', '−') + '</text>').join('');
    s += '<text class="fg-ax" x="' + r1((L + W - Rr) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(f.x) + '</text>';
    f.series.forEach((q, i) => {
      s += '<path class="fg-line" style="stroke:' + COL[i % 3] + '"' + (q.dash ? ' stroke-dasharray="6 5"' : '') + ' d="' + q.pts.map((p, k) => (k ? 'L' : 'M') + r1(X(p[0])) + ' ' + r1(Y(p[1]))).join('') + '"/>';
      if (q.pts.length <= 12) s += q.pts.map(p => '<circle class="fg-dot" style="fill:' + COL[i % 3] + '" cx="' + r1(X(p[0])) + '" cy="' + r1(Y(p[1])) + '" r="4"><title>' + esc(q.name + ', ' + p[0] + ': ' + p[1]) + '</title></circle>').join('');
    });
    if (direct) {
      const ends = f.series.map((q, i) => ({ i, name: q.name, y: Y(q.pts[q.pts.length - 1][1]), x: X(q.pts[q.pts.length - 1][0]) })).sort((a, b) => a.y - b.y);
      for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 17) ends[k].y = ends[k - 1].y + 17;
      s += ends.map(e => '<text class="fg-l" x="' + r1(W - Rr + 10) + '" y="' + r1(e.y + 4) + '">' + esc(e.name) + '</text>').join('');
    }
    (f.marks || []).forEach(m => {
      const px = X(m.x), py = Y(m.y), right = px < W * 0.6;
      s += '<circle class="fg-mark" cx="' + r1(px) + '" cy="' + r1(py) + '" r="6"/><text class="fg-l" x="' + r1(px + (right ? 11 : -11)) + '" y="' + r1(py + (m.below ? 20 : -9)) + '" text-anchor="' + (right ? 'start' : 'end') + '">' + esc(m.label) + '</text>';
    });
    return key(f.series, direct) + '<p class="fg-y">' + esc(f.y) + '</p>' + svg(W, H, s, f);
  }
  const key = (series, direct) => series.length < 2 ? '' : '<p class="fg-key' + (direct ? ' sr' : '') + '">' + series.map((q, i) => '<span><i style="' + (q.dash ? 'border-top:3px dashed ' + COL[i % 3] : 'background:' + COL[i % 3]) + '"></i>' + esc(q.name) + '</span>').join('') + '</p>';
  const svg = (W, H, s, f) => '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(f.alt || f.title) + '">' + s + '</svg>';

  function bars(f) {
    const vals = f.items.map(i => i[1]), hi = Math.max(0, ...vals), lo = Math.min(0, ...vals), span = hi - lo || 1, u = f.unit || '';
    const show = v => (u === '$' ? '$' : '') + String(f.dp != null ? v.toFixed(f.dp) : v).replace('-', '−') + (u && u !== '$' ? (u === '%' ? '%' : ' ' + u) : '');
    return '<div class="fg-bars" role="img" aria-label="' + esc(f.alt || f.title + ': ' + f.items.map(i => i[0] + ' ' + show(i[1])).join(', ')) + '">' + f.items.map(i =>
      '<div class="fg-row"><span class="fg-n">' + T(i[0]) + '</span><span class="fg-track"><i class="' + (i[1] < 0 ? 'neg' : '') + '" style="left:' + r1((Math.min(0, i[1]) - lo) / span * 100) + '%;width:' + Math.max(0.6, r1(Math.abs(i[1]) / span * 100)) + '%"></i></span><b class="tnum">' + esc(show(i[1])) + '</b>' + (i[2] ? '<span class="fg-rn">' + T(i[2]) + '</span>' : '') + '</div>').join('') + '</div>';
  }

  function timeline(f, W) {
    const n = f.to - f.from, L = 50, R = 50, X = t => L + (t - f.from) / (n || 1) * (W - L - R);
    const up = f.flows.some(x => !/^[−-]/.test(x[1])), dn = f.flows.some(x => /^[−-]/.test(x[1]));
    const mid = up ? 92 : 26, H = mid + (dn ? 96 : 34);
    let s = '<line class="fg-base" x1="' + (L - 14) + '" x2="' + (W - R + 14) + '" y1="' + mid + '" y2="' + mid + '"/>';
    for (let t = f.from; t <= f.to; t++) s += '<line class="fg-base" x1="' + r1(X(t)) + '" x2="' + r1(X(t)) + '" y1="' + (mid - 5) + '" y2="' + (mid + 5) + '"/><text class="fg-t" x="' + r1(X(t)) + '" y="' + (mid + (f.flows.some(x => x[0] === t && /^[−-]/.test(x[1])) ? -12 : 22)) + '" text-anchor="middle">' + (t === 0 && f.unit !== '' ? 'Today' : esc((W / (n + 1) > 74 ? (f.unit || 'Year') + ' ' : '') + t)) + '</text>';
    const size = x => String(x[1]).length * 8.4, gap = (W - L - R) / (n || 1);
    f.flows.forEach(x => {
      /* amounts that would touch their neighbours take turns at two heights */
      const near = f.flows.some(z => z !== x && Math.abs(z[0] - x[0]) === 1 && (size(z) + size(x)) / 2 + 4 > gap), step = near && !x[2] && x[0] % 2 ? 20 : 0;
      const neg = /^[−-]/.test(x[1]), px = r1(X(x[0])), c = neg ? COL[1] : COL[0], a = neg ? mid + 9 : mid - 9, b = neg ? mid + 46 + step : mid - 46 - step;
      s += '<line x1="' + px + '" x2="' + px + '" y1="' + a + '" y2="' + b + '" style="stroke:' + c + ';stroke-width:3"/><path d="M' + (px - 6) + ' ' + (neg ? b - 3 : b + 3) + 'L' + px + ' ' + (neg ? b + 7 : b - 7) + 'L' + (px + 6) + ' ' + (neg ? b - 3 : b + 3) + 'Z" style="fill:' + c + '"/>' +
        '<text class="fg-v" x="' + px + '" y="' + (neg ? b + 23 : b - 14) + '" text-anchor="middle">' + esc(x[1]) + '</text>' + (x[2] && W / (n + 1) > 66 ? '<text class="fg-t" x="' + px + '" y="' + (neg ? b + 39 : b - 30) + '" text-anchor="middle">' + esc(x[2]) + '</text>' : '');
    });
    return svg(W, H + 4, s, f);
  }

  function tree(f, W) {
    const n = f.levels.length, rows = Math.max(...f.levels.map(l => l.length)), narrow = W < 560;
    const bw = Math.min(narrow ? (W - 18 * (n - 1)) / n : 150, 170), multi = f.levels.flat().some(c => Array.isArray(c));
    const bh = multi ? 52 : 38, gapY = 16, step = (bh + gapY) / 2, top = f.times ? 30 : 6;
    const H = top + (rows * 2 - 1) * step + bh / 2 + 10, mid = top + (rows - 1) * step + bh / 2;
    const X = i => n === 1 ? 0 : i * (W - bw) / (n - 1), Y = (i, j) => mid + ((f.levels[i].length - 1) / 2 - j) * 2 * step;
    let s = '';
    if (f.times) s += f.times.map((t, i) => '<text class="fg-t" x="' + r1(X(i) + bw / 2) + '" y="14" text-anchor="middle">' + esc(t) + '</text>').join('');
    for (let i = 0; i < n - 1; i++) f.levels[i].forEach((_, j) => [0, 1].forEach(k => { if (f.levels[i + 1][j + k] != null) s += '<line class="fg-link" x1="' + r1(X(i) + bw) + '" y1="' + r1(Y(i, j)) + '" x2="' + r1(X(i + 1)) + '" y2="' + r1(Y(i + 1, j + k)) + '"/>'; }));
    f.levels.forEach((l, i) => l.forEach((c, j) => {
      const a = Array.isArray(c) ? c : [c], x = X(i), y = Y(i, j);
      s += '<rect class="fg-node' + (a[2] ? ' hot' : '') + '" x="' + r1(x) + '" y="' + r1(y - bh / 2) + '" width="' + r1(bw) + '" height="' + bh + '" rx="8"/><text class="fg-v" x="' + r1(x + bw / 2) + '" y="' + r1(y + (a[1] ? -3 : 5)) + '" text-anchor="middle">' + esc(a[0]) + '</text>' + (a[1] ? '<text class="fg-t" x="' + r1(x + bw / 2) + '" y="' + r1(y + 16) + '" text-anchor="middle">' + esc(a[1]) + '</text>' : '');
    }));
    return svg(W, Math.round(H), s, f);
  }
  const flow = f => '<ol class="fg-flow">' + f.steps.map(x => '<li><b>' + T(x[0]) + '</b>' + (x[1] ? '<span>' + T(x[1]) + '</span>' : '') + '</li>').join('') + '</ol>';
  const sides = f => '<div class="fg-sides">' + [f.left, f.right].map(x => '<div><b>' + T(x[0]) + '</b><ul>' + x[1].map(l => '<li>' + T(l) + '</li>').join('') + '</ul></div>').join('') + '</div>';

  const KINDS = { line, bars, timeline, tree, flow, sides };
  function body(f, W) { return KINDS[f.type](f, W); }
  function html(f, i) {
    return '<figure class="fg fg-is-' + f.type + '"><figcaption>' + T(f.title) + '</figcaption><div class="fg-body" data-fig="' + i + '">' + body(f, 560) + '</div>' + (f.note ? '<p class="fg-note">' + T(f.note) + '</p>' : '') + '</figure>';
  }
  /* redraw at the real width so text keeps its size on every screen */
  function mount(rootEl, figs) {
    rootEl.querySelectorAll('[data-fig]').forEach(el => {
      const f = figs[+el.dataset.fig]; if (!f || !['line', 'timeline', 'tree'].includes(f.type)) return;
      let last = 0;
      const draw = () => { const w = Math.floor(el.clientWidth); if (w > 60 && Math.abs(w - last) > 2) { last = w; el.innerHTML = body(f, w); } };
      draw();
      if (root.ResizeObserver) new root.ResizeObserver(draw).observe(el);
    });
  }
  const api = { html, body, mount, KINDS: Object.keys(KINDS) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Figs = api;
})(typeof window !== 'undefined' ? window : this);
