// Diagram labels must not overlap each other or run off the drawing, at laptop and phone widths.
// node tests/figs-check.mjs [reading id ...]   text widths are estimated, so small touches are allowed
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const F = createRequire(import.meta.url)('../public/js/lib/figs.js');
const want = process.argv.slice(2), DIR = new URL('../public/js/lessons/', import.meta.url), PX = { 'fg-v': 15, 'fg-t': 14, 'fg-l': 14, 'fg-ax': 14 };
const wide = s => [...s].reduce((n, c) => n + (/[il.,:;'’|()\s]/.test(c) ? 0.3 : /[mwMW%]/.test(c) ? 0.88 : /[A-Z]/.test(c) ? 0.67 : 0.55), 0);
let bad = 0, seen = 0;
for (const f of readdirSync(DIR).filter(f => /^l\d-/.test(f))) vm.runInNewContext(readFileSync(new URL(f, DIR), 'utf8'), { console, LESSON: (id, L) => {
  if (want.length && !want.includes(id)) return;
  /* sketches can also sit inside the nodes of a flow chart */
  const pics = f => !f || typeof f !== 'object' ? [] : (Array.isArray(f) ? f : Object.values(f)).flatMap(pics).concat(f.draw ? [Object.assign({ type: 'sketch', title: 'picture in a flow chart' }, f)] : []);
  L.sections.forEach(s => [...s.blocks, { fig: s.open }].filter(b => b.fig).flatMap(b => pics(b.fig).map(fig => ({ fig })).concat(['line', 'timeline', 'tree'].includes(b.fig.type) ? [b] : [])).forEach(b => {
    seen++;
    if (b.fig.type === 'sketch' && b.fig.w > 520) { bad++; console.log(id + ' ' + s.id + ': sketch wider than 520 (420 is better)'); }
    /* on a 390 phone the drawing gets about 362: its words must stay readable there */
    if (b.fig.type === 'sketch' && b.fig.w > 300) { const g = F.fit(b.fig, 362), px = Math.min(...b.fig.draw.map(m => m[0] === 'text' ? (m[4] || {}).size || 16 : m[0] === 'box' && Array.isArray(m[5]) && m[5].length > 1 ? 14 : 16)) * Math.min(1, 362 / g.w); if (px < 9.8) { bad++; console.log(id + ' ' + s.id + ' “' + b.fig.title.slice(0, 40) + '”: words only ' + px.toFixed(1) + ' px on a phone'); } }
    for (const W of b.fig.type === 'sketch' ? [b.fig.w] : [430, 330]) {
      const h = F.body(b.fig, W), H = +(h.match(/viewBox="0 0 [\d.]+ ([\d.]+)"/) || [])[1];
      const T = [...h.matchAll(/<text class="([^"]+)"([^>]*)>([^<]*)</g)].map(m => {
        const a = k => (m[2].match(new RegExp(' ' + k + '="([^"]*)"')) || [])[1], px = +((m[2].match(/font-size:([\d.]+)px/) || [])[1]) || PX[m[1]] || 13, t = m[3].replace(/&[a-z]+;/g, 'x');
        const w = wide(t) * px, x = +a('x') - (a('text-anchor') === 'middle' ? w / 2 : a('text-anchor') === 'end' ? w : 0), y = +a('y');
        return { t, x, w, y0: y - px * 0.72, y1: y };
      }).filter(t => t.t.trim());
      const say = m => { bad++; console.log(id + ' ' + s.id + ' @' + W + ' “' + b.fig.title.slice(0, 40) + '”: ' + m); };
      T.forEach((p, i) => {
        if (p.x < -6 || p.x + p.w > W + 6 || (H && (p.y1 > H + 3 || p.y0 < -3))) say('off the drawing: ' + p.t);
        T.slice(i + 1).forEach(q => { const ox = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), oy = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0); if (ox > 5 && oy > 3) say('overlap: ' + p.t + ' / ' + q.t); });
      });
    }
  }));
} });
console.log(bad ? bad + ' label problems in ' + seen + ' drawings' : 'Diagram labels: ' + seen + ' drawings, all clear.');
process.exit(bad ? 1 : 0);
