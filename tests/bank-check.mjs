// Checks the written bank (bank/*.mjs): shape, tags, and every numeric option worked out again from its own function.
// node tests/bank-check.mjs [reading id ...]
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'bank');
const only = process.argv.slice(2);
const TAGS = new Set(['input', 'formula', 'sign', 'misread']);
/* lesson sections by reading, to check where each question says it is taught */
const SEC = {}; { const w = { LESSON_INDEX: {} }; new Function('window', readFileSync(process.env.LESSONS || join(dir, '..', 'public/js/lessons/index.js'), 'utf8'))(w); for (const [id, l] of Object.entries(w.LESSON_INDEX || {})) SEC[id] = new Set(l.sections.map(x => x[0])); }
const noAt = [];
let fails = 0, worked = 0, n = 0, parts = 0; const stems = new Map(), titles = new Map();
const fail = m => { fails++; console.log('FAIL ' + m); };
/* first number in a text: value and the size of half its last shown digit */
export function num(t) {
  const m = String(t).replace(/,(?=\d{3})/g, '').match(/([−-]?)[^\d−-]{0,4}(\d+(?:\.\d+)?)/); if (!m) return null;
  const neg = /[−-]/.test(m[1]) || /^\(\D{0,3}\d/.test(String(t).trim());
  return { v: (neg ? -1 : 1) * +m[2], tol: 0.5 * 10 ** -((m[2].split('.')[1] || '').length) };
}
const near = (fn, text, where) => {
  const x = num(text); let v; try { v = fn(); } catch (e) { return fail(where + ' check function throws: ' + e.message); }
  worked++;
  if (!x || !Number.isFinite(v) || Math.abs(v - x.v) > x.tol * 1.02 + 1e-9) fail(where + ' shows "' + text + '" but its function gives ' + v);
};
const isNum = t => /^[−\-+(]?\s?(?:[A-Z]{3}|[$€£¥₹])?\s?[−-]?\d[\d,.]*\)?\s?(%|x|×|bps|basis points|bp|years?|days?|million|billion|crore|lakh|per share|percentage points|times|contracts|units|shares|[A-Z]{3})?(\s?(million|billion|a year|per share|per unit))?$/i.test(String(t).trim());
const plain = (t, w) => { if (typeof t !== 'string' || !t.trim()) return fail(w + ' empty text'); if (/<\/?[a-z]+[ >]|\*\*|&[a-z]+;|—/.test(t)) fail(w + ' has HTML, markdown or a long dash'); };
function question(q, w) {
  n++;
  [q.s, q.a, q.e].forEach(t => plain(t, w));
  if (![1, 2, 3].includes(q.d)) fail(w + ' difficulty');
  if (!Array.isArray(q.w) || q.w.length !== 2) return fail(w + ' needs two wrong options');
  q.w.forEach((x, i) => { x.forEach(t => plain(t, w + ' wrong ' + (i + 1))); if (!TAGS.has(x[1])) fail(w + ' tag ' + x[1]); });
  if (q.at) { const [r, x] = q.at.includes('/') ? q.at.split('/') : [w.match(/^r\d-[a-z]+-\d+/)[0], q.at]; if (!SEC[r] || !SEC[r].has(x)) fail(w + ' at: no lesson section ' + r + '/' + x); }
  else if (SEC[w.match(/^r\d-[a-z]+-\d+/)[0]]) noAt.push(w);
  const opts = [q.a, q.w[0][0], q.w[1][0]];
  if (new Set(opts.map(t => t.toLowerCase())).size !== 3) fail(w + ' repeated option');
  if (q.c) near(q.c, q.a, w + ' right option');
  else if (opts.every(isNum) && !q.nc) fail(w + ' has number options but no c function (or nc note)');
  if (q.c && !q.cw && opts.every(isNum)) fail(w + ' needs cw functions for its wrong numbers');
  (q.cw || []).forEach((f, i) => { if (f) near(f, q.w[i][0], w + ' wrong option ' + (i + 1)); });
  const k = q.s.toLowerCase().replace(/[\d.,%]+/g, '#').replace(/\s+/g, ' ');
  if (/^r1/.test(w) && stems.has(k)) fail(w + ' is ' + stems.get(k) + ' with other numbers'); stems.set(k, w);
  return Math.min(...q.w.map(x => q.a.length - x[0].length)) > 12 && !opts.every(isNum);
}
const vig = (v, w) => { if (!Array.isArray(v) || !v.length) return fail(w + ' vignette'); v.forEach(b => { if (typeof b === 'string') plain(b, w); else if (!b.table || !b.table.head || b.table.rows.some(r => r.length !== b.table.head.length)) fail(w + ' table shape'); }); };
for (const f of readdirSync(dir).filter(f => /^r[123]-.*\.mjs$/.test(f)).sort()) {
  const id = f.replace('.mjs', ''); if (only.length && !only.includes(id)) continue;
  let b; try { b = (await import(pathToFileURL(join(dir, f)))).default; } catch (e) { fail(id + ' does not load: ' + e.message); continue; }
  let long = 0, m0 = n;
  if (id[1] === '1' && (b.sets || b.essays)) fail(id + ' Level I uses qs only');
  if (id[1] === '2' && (b.qs || b.essays)) fail(id + ' Level II uses sets only');
  (b.qs || []).forEach((q, i) => { if (question(q, id + '-' + (i + 1))) long++; });
  (b.sets || []).forEach((s, i) => {
    const w = id + '-s' + (i + 1); vig(s.v, w); plain(s.t, w);
    if (titles.has(s.t.toLowerCase())) fail(w + ' title repeats ' + titles.get(s.t.toLowerCase())); titles.set(s.t.toLowerCase(), w);
    if (s.q.length !== 4) fail(w + ' needs four questions, has ' + s.q.length);
    s.q.forEach((q, j) => { if (question(q, w + '-' + (j + 1))) long++; });
  });
  (b.essays || []).forEach((s, i) => {
    const w = id + '-e' + (i + 1); vig(s.v, w); plain(s.t, w);
    s.cr.forEach((c, j) => { const x = w + '-' + (j + 1); parts++; plain(c.p, x); plain(c.m, x); c.g.forEach(g => plain(g[1], x));
      if (c.g.reduce((a, g) => a + g[0], 0) !== c.pts) fail(x + ' guide points do not add to ' + c.pts);
      (c.c || []).forEach(([fn, t]) => { if (!c.m.includes(t)) fail(x + ' model answer does not show ' + t); near(fn, t, x); });
      if (!c.c && (c.m.match(/\d+\.\d+/g) || []).length > 1) fail(x + ' model answer has numbers but no c checks'); });
  });
  const share = long / Math.max(1, n - m0);
  if (share > 0.4) fail(id + ' the right option is clearly the longest in ' + long + ' of ' + (n - m0) + ' questions: even the options out');
}
if (noAt.length) console.log(noAt.length + ' questions with no `at` (lesson section): ' + noAt.slice(0, 6).join(', ') + (noAt.length > 6 ? ' ...' : ''));
console.log(`${n} questions and ${parts} essay parts read, ${worked} numbers worked again, ${fails} failures`);
process.exit(fails ? 1 : 0);
