/* Diagrams for the lessons, drawn from a few lines of data. Used as { fig: { type, title, ... } } in a lesson file.
     line      { x: 'Maturity (years)', y: 'Rate (%)', series: [{ name, pts: [[x, y], ...], dash: true }], marks: [{ x, y, label }] }
     bars      { unit: '%', items: [['label', value, 'note']] }            lengths compare values, from zero
     timeline  { from: 0, to: 5, unit: 'Year', flows: [[1, '+4', 'coupon'], ...] }   up arrows are money in, a leading − points down
     tree      { levels: [['3.00%'], ['3.60%', '4.86%'], ...], times: ['Today', 'Year 1', ...] }   each date listed from lowest to highest
     flow      { steps: [['Heading', 'one line', tone], ...], joins: ['what the arrow does', ...], loop: 'back to the start' }
     split     { start, branches: [{ via: 'if ...', to: ['Heading', 'line'] }, ...], end }      one thing leads to several
     chain     { start: ['1', 'today'], hops: [{ by: 'grow at 3%', to: ['1.03', 'year 1'], tone }] }   numbers joined by what happens
     sides     { left: ['Heading', [lines]], right: ['Heading', [lines]] }  two things set side by side
     sketch    { w, h, draw: [marks] }                                      a drawing made for one idea (marks are listed above it)
   title says what the picture shows; note (optional) goes under it. Every value must also be in the text or come from it. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = s => esc(s).replace(/`([^`]+)`/g, (_, m) => root.MathText ? root.MathText.html(m.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), 'inline') : m);
  const COL = ['var(--d-1)', 'var(--d-2)', 'var(--d-3)'];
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
  const svg = (W, H, s, f) => '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(f.alt || f.title).replace(/`|\*\*/g, '') + '">' + s + '</svg>';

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
  /* ---------- flow charts: HTML, so words wrap and a phone stacks them ---------- */
  const tone = t => t ? ' t' + t : '';
  /* a node is ['Heading', 'one line'] or { t, d, big, tone, pic } where big is a number that stands out and pic is a small sketch */
  const nd = x => Array.isArray(x) ? { t: x[0], d: x[1], tone: x[2] } : typeof x === 'string' ? { t: x } : x;
  const inner = x => '<b>' + T(x.t) + '</b>' + (x.d ? '<span>' + T(x.d) + '</span>' : '') + (x.pic ? '<span class="d-pic">' + sketch(Object.assign({ title: x.t }, x.pic)) + '</span>' : '') + (x.big ? '<span class="d-num">' + T(x.big) + '</span>' : '') + (x.after ? '<span>' + T(x.after) + '</span>' : '');
  function flow(f) {
    const xs = f.steps.map(nd), n = xs.length;
    if (n > 5) return '<ol class="d-many' + (n % 4 === 0 ? ' four' : '') + '">' + xs.map(x => '<li class="d-node' + tone(x.tone) + '">' + inner(x) + '</li>').join('') + '</ol>' + (f.loop ? '<p class="d-back">' + T(f.loop) + '</p>' : '');
    const J = f.joins || [], jw = J.some(Boolean) ? (n > 3 ? 6 : 8) : n > 3 ? 2.75 : 4;
    return '<ol class="d-flow n' + n + '" style="--cols:' + xs.map((_, i) => (i ? jw + 'rem ' : '') + 'minmax(0,1fr)').join(' ') + '">' + xs.map((x, i) => (i ? '<li class="d-join" style="--k:' + i + '"' + (J[i - 1] ? '' : ' aria-hidden="true"') + '>' + (J[i - 1] ? '<span>' + T(J[i - 1]) + '</span>' : '') + '<i></i></li>' : '') + '<li class="d-node' + tone(x.tone) + '">' + inner(x) + '</li>').join('') + '</ol>' + (f.loop ? '<p class="d-back">' + T(f.loop) + '</p>' : '');
  }
  function split(f) {
    const a = nd(f.start), e = f.end && nd(f.end);
    return '<div class="d-split' + (e ? ' has-end' : '') + '"><div class="d-node' + tone(a.tone) + '">' + inner(a) + '</div><ul class="d-branches">' +
      f.branches.map(b => { const x = nd(b.to || b); return '<li' + (b.via ? ' class="has-via"' : '') + '>' + (b.via ? '<span class="d-via">' + T(b.via) + '</span>' : '') + '<div class="d-node' + tone(x.tone) + '">' + inner(x) + '</div></li>'; }).join('') + '</ul>' +
      (e ? '<span class="d-join" aria-hidden="true"><i></i></span><div class="d-node' + tone(e.tone) + '">' + inner(e) + '</div>' : '') + '</div>';
  }
  /* numbers joined by what happens to them: start and each `to` are ['1.0609', 'end of year 2'] */
  const chain = f => '<ol class="d-chain" style="--cols:auto' + ' minmax(4.6rem,1fr) auto'.repeat(f.hops.length) + '"><li><b>' + T(f.start[0]) + '</b><span>' + T(f.start[1]) + '</span></li>' +
    f.hops.map((h, i) => '<li class="d-hop' + tone(h.tone) + '"><span>' + T(h.by) + '</span><i></i></li><li' + (i === f.hops.length - 1 ? ' class="last"' : '') + '><b>' + T(h.to[0]) + '</b><span>' + T(h.to[1]) + '</span></li>').join('') + '</ol>';
  const sides = f => '<div class="d-two">' + [f.left, f.right].map(x => '<div><b>' + T(x[0]) + '</b><ul>' + x[1].map(l => '<li>' + T(l) + '</li>').join('') + '</ul></div>').join('') + '</div>';

  /* ---------- a drawing made for one idea, from simple marks on a canvas up to 520 wide ----------
     { type: 'sketch', w: 480, h: 260, title, draw: [ ... ] } with marks
       ['line', x1, y1, x2, y2, tone, width]   ['arrow', x1, y1, x2, y2, tone]   ['path', [[x, y], ...], tone, { arrow, dash, curve, width }]
       ['box', x, y, w, h, ['Heading', 'line'], tone]   ['dot', x, y, tone, r]   ['area', [[x, y], ...], tone]
       ['text', x, y, 'words', { at: 'start' | 'end', size, bold, soft, tone }]      tone is 1 blue, 2 orange, 3 green or 0 grey */
  const INK = { 0: 'var(--d-arrow)', 1: 'var(--d-1)', 2: 'var(--d-2)', 3: 'var(--d-3)' }, DEEP = { 1: 'var(--d-1d)', 2: 'var(--d-2d)', 3: 'var(--d-3d)' };
  const tip = (x0, y0, x, y, c) => { const a = Math.atan2(y - y0, x - x0) * 180 / Math.PI; return '<path d="M0 0L-12 -6.5L-12 6.5Z" style="fill:' + c + '" transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(a) + ')"/>'; };
  const txt = (x, y, t, o) => '<text class="' + (o.big ? 'fg-v' : o.bold ? 'fg-l' : 'fg-t') + '" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (o.at || 'middle') + '" style="font-size:' + (o.size || 16) + 'px;fill:' + (o.tone ? DEEP[o.tone] : o.soft ? 'var(--d-soft)' : 'var(--d-navy)') + '">' + esc(t) + '</text>';
  function sketch(f) {
    const s = f.draw.map(m => {
      const c = INK[(m[0] === 'text' ? 0 : m[0] === 'path' || m[0] === 'area' ? m[2] : m[0] === 'dot' ? m[3] : m[0] === 'box' ? m[6] : m[5]) || 0];
      if (m[0] === 'line') return '<line x1="' + m[1] + '" y1="' + m[2] + '" x2="' + m[3] + '" y2="' + m[4] + '" style="stroke:' + c + ';stroke-width:' + (m[6] || 3) + ';stroke-linecap:round"/>';
      if (m[0] === 'arrow') { const L = Math.hypot(m[3] - m[1], m[4] - m[2]) || 1, k = (L - 9) / L; return '<line x1="' + m[1] + '" y1="' + m[2] + '" x2="' + r1(m[1] + (m[3] - m[1]) * k) + '" y2="' + r1(m[2] + (m[4] - m[2]) * k) + '" style="stroke:' + c + ';stroke-width:3"/>' + tip(m[1], m[2], m[3], m[4], c); }
      if (m[0] === 'path') { const o = m[3] || {}, p = m[1], n = p.length; let d = 'M' + p[0].join(' ');
        if (o.curve) for (let i = 0; i < n - 1; i++) { const a = p[i - 1] || p[i], b = p[i], q = p[i + 1], z = p[i + 2] || q; d += 'C' + [b[0] + (q[0] - a[0]) / 6, b[1] + (q[1] - a[1]) / 6, q[0] - (z[0] - b[0]) / 6, q[1] - (z[1] - b[1]) / 6, q[0], q[1]].map(r1).join(' '); }
        else d += p.slice(1).map(q => 'L' + q.join(' ')).join('');
        return '<path d="' + d + '" style="fill:none;stroke:' + c + ';stroke-width:' + (o.width || 3) + ';stroke-linejoin:round;stroke-linecap:round' + (o.dash ? ';stroke-dasharray:5 6' : '') + '"/>' + (o.arrow ? tip(p[n - 2][0], p[n - 2][1], p[n - 1][0], p[n - 1][1], c) : ''); }
      if (m[0] === 'area') return '<path d="M' + m[1].map(q => q.join(' ')).join('L') + 'Z" style="fill:' + c + ';opacity:.16"/>';
      if (m[0] === 'dot') return '<circle cx="' + m[1] + '" cy="' + m[2] + '" r="' + (m[4] || 7) + '" style="fill:' + c + ';stroke:#fff;stroke-width:2"/>';
      if (m[0] === 'box') { const [, x, y, w, h, t] = m, a = Array.isArray(t) ? t : [t]; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" style="fill:#fff;stroke:' + (m[6] ? c : 'var(--d-rule)') + ';stroke-width:2"/>' + a.map((l, i) => l ? txt(x + w / 2, y + h / 2 + (a.length > 1 ? (i ? 17 : -4) : 6), l, { bold: !i, soft: !!i, size: i ? 14 : 16 }) : '').join(''); }
      if (m[0] === 'text') return txt(m[1], m[2], m[3], m[4] || {});
      throw new Error('unknown mark ' + m[0]);
    }).join('');
    return '<svg viewBox="0 0 ' + f.w + ' ' + f.h + '" role="img" aria-label="' + esc(f.alt || f.title).replace(/`|\*\*/g, '') + '">' + s + '</svg>';
  }

  /* ---------- a sketch on a narrow screen: draw it closer together sideways instead of shrinking its words ----------
     Finds the tightest width at which no label meets another label, a line, a dot or the edge more than it did in the full drawing. */
  const wide = s => [...String(s)].reduce((n, c) => n + (/[il.,:;'’|()\s]/.test(c) ? 0.3 : /[mwMW%]/.test(c) ? 0.88 : /[A-Z]/.test(c) ? 0.67 : 0.55), 0);
  function squeeze(f, k, x0, w) {
    const X = x => r1((x - x0) * k), P = ps => ps.map(p => [X(p[0]), p[1]]);
    return Object.assign({}, f, { w: r1(w * k), draw: f.draw.map(m => {
      const c = m.slice();
      if (m[0] === 'line' || m[0] === 'arrow') { c[1] = X(m[1]); c[3] = X(m[3]); }
      else if (m[0] === 'path' || m[0] === 'area') c[1] = P(m[1]);
      else { c[1] = X(m[1]); if (m[0] === 'box') c[3] = r1(m[3] * k); }
      return c;
    }) });
  }
  function clashes(f) {
    const T = [], S = [], D = [], B = [];
    const word = (x, y, t, px, at, own) => { const w = wide(t) * px, l = x - (at === 'start' ? 0 : at === 'end' ? w : w / 2); T.push({ l, r: l + w, t: y - px * 0.72, b: y + px * 0.1, own }); };
    f.draw.forEach(m => {
      if (m[0] === 'text') word(m[1], m[2], m[3], (m[4] || {}).size || 16, (m[4] || {}).at || 'middle');
      else if (m[0] === 'line' || m[0] === 'arrow') S.push([m[1], m[2], m[3], m[4]]);
      else if (m[0] === 'path') m[1].slice(1).forEach((p, i) => S.push([m[1][i][0], m[1][i][1], p[0], p[1]]));
      else if (m[0] === 'dot') D.push([m[1], m[2], m[4] || 7]);
      else if (m[0] === 'box') { const [, x, y, w, h, t] = m; B.push([x, y, w, h]); (Array.isArray(t) ? t : [t]).forEach((l, i, a) => l && word(x + w / 2, y + h / 2 + (a.length > 1 ? (i ? 17 : -4) : 6), l, i ? 14 : 16, 'middle', [x, w])); }
    });
    let n = 0;
    const cut = (t, [x1, y1, x2, y2]) => { for (let i = 0; i <= 24; i++) { const x = x1 + (x2 - x1) * i / 24, y = y1 + (y2 - y1) * i / 24; if (x > t.l + 1 && x < t.r - 1 && y > t.t && y < t.b) return true; } return false; };
    T.forEach((t, i) => {
      if (t.l < -3) n += 3; if (t.r > f.w + 3) n += 3;
      if (t.own && t.r - t.l > t.own[1] - 8) n += 3;
      T.slice(i + 1).forEach(q => { if (Math.min(t.r, q.r) - Math.max(t.l, q.l) > -4 && Math.min(t.b, q.b) - Math.max(t.t, q.t) > 1) n++; });
      S.forEach(q => { if (cut(t, q)) n++; });
      D.forEach(d => { if (d[0] + d[2] > t.l && d[0] - d[2] < t.r && d[1] + d[2] > t.t && d[1] - d[2] < t.b) n++; });
      if (!t.own) B.forEach(q => { const e = [[q[0], q[1], q[0], q[1] + q[3]], [q[0] + q[2], q[1], q[0] + q[2], q[1] + q[3]]]; if (e.some(v => v[0] > t.l && v[0] < t.r && Math.min(t.b, v[3]) > Math.max(t.t, v[1]))) n++; });
    });
    D.forEach((d, i) => D.slice(i + 1).forEach(q => { if (Math.hypot(d[0] - q[0], d[1] - q[1]) < (d[2] + q[2]) * 0.96) n++; }));
    return n;
  }
  /* the part of the canvas that is used, so empty margins do not cost width */
  function used(f) {
    let a = f.w, b = 0; const see = (l, r) => { a = Math.min(a, l); b = Math.max(b, r); };
    f.draw.forEach(m => {
      if (m[0] === 'line' || m[0] === 'arrow') see(Math.min(m[1], m[3]), Math.max(m[1], m[3]));
      else if (m[0] === 'path' || m[0] === 'area') m[1].forEach(p => see(p[0], p[0]));
      else if (m[0] === 'dot') see(m[1] - (m[4] || 7), m[1] + (m[4] || 7));
      else if (m[0] === 'box') see(m[1], m[1] + m[3]);
      else { const o = m[4] || {}, w = wide(m[3]) * (o.size || 16); see(m[1] - (o.at === 'start' ? 0 : o.at === 'end' ? w : w / 2), m[1] + (o.at === 'start' ? w : o.at === 'end' ? 0 : w / 2)); }
    });
    a = Math.max(0, a - 6); b = Math.min(f.w, b + 6); return [a, b - a];
  }
  function fit(f, W) {
    if (W >= f.w * 0.94) return f;
    const [x0, w] = used(f), was = clashes(f);
    for (let k = Math.max(0.5, Math.min(1, W / w)); k < 1; k += 0.03) { const g = squeeze(f, k, x0, w); if (clashes(g) <= was) return g; }
    return squeeze(f, 1, x0, w);
  }

  const KINDS = { line, bars, timeline, tree, flow, sides, split, chain, sketch };
  function body(f, W) { return f.type === 'sketch' ? sketch(W ? fit(f, W) : f) : KINDS[f.type](f, W); }
  /* quiet: true leaves the title out of sight when the heading beside the drawing already says it (screen readers still get it) */
  function html(f, i) {
    return '<figure class="d-fig fg fg-is-' + f.type + (f.type === 'sketch' ? ' d-sketch' : '') + '"><figcaption' + (f.quiet ? ' class="sr"' : '') + '>' + T(f.title) + '</figcaption><div class="fg-body" data-fig="' + i + '">' + body(f, 560) + '</div>' + (f.note ? '<p class="fg-note">' + T(f.note) + '</p>' : '') + '</figure>';
  }
  /* redraw at the real width so text keeps its size on every screen */
  function mount(rootEl, figs) {
    rootEl.querySelectorAll('[data-fig]').forEach(el => {
      const f = figs[+el.dataset.fig]; if (!f || !['line', 'timeline', 'tree', 'sketch'].includes(f.type)) return;
      let last = 0;
      /* measured in the reader's own text size, so a drawing's words grow when they enlarge text */
      const rem = root.getComputedStyle ? parseFloat(root.getComputedStyle(root.document.documentElement).fontSize) || 16 : 16;
      const draw = () => { const w = Math.floor(el.clientWidth * 16 / rem); if (w > 60 && Math.abs(w - last) > 2) { last = w; el.innerHTML = body(f, w); } };
      draw();
      if (root.ResizeObserver) new root.ResizeObserver(draw).observe(el);
    });
  }
  const api = { html, body, mount, fit, clashes, KINDS: Object.keys(KINDS) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Figs = api;
})(typeof window !== 'undefined' ? window : this);
