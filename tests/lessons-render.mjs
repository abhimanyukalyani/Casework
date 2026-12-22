// Learn and Practice pages render for every level, subject, chapter and lesson, with working links.
// node tests/lessons-render.mjs   (no browser needed: the views build HTML strings)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync('public/index.html', 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const want = s => /^js\/(data|readings|lessons)\//.test(s) || s === 'js/lib/learn.js';
const mem = {};
const ctx = { console, localStorage: { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = String(v); } } };
ctx.window = ctx; ctx.window.window = ctx;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
ctx.App = { esc, crumbs: items => '<ol class="crumbs">' + items.map(i => '<li>' + esc(i[0]) + '</li>').join('') + '</ol>' };
ctx.FORMATS = {};
ctx.document = { title: '' };
vm.createContext(ctx);
for (const s of scripts.filter(want)) vm.runInContext(readFileSync('public/' + s, 'utf8'), ctx, { filename: s });
let fails = 0, pages = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL ' + m); fails++; } };
const TOPICS = ctx.TOPICS, READINGS = ctx.READINGS, LESSONS = ctx.LESSONS;
function page(route, parts, params) {
  pages++;
  const r = ctx.Routes[route](parts, params || {});
  const h = r.html || '';
  const where = '#/' + parts.join('/');
  ok(h && !/undefined|NaN|\[object/.test(h), where + ' renders without undefined/NaN');
  for (const tag of ['div', 'section', 'ol', 'ul', 'li', 'nav', 'details', 'table', 'a', 'p'])
    ok((h.match(new RegExp('<' + tag + '[ >]', 'g')) || []).length === (h.match(new RegExp('</' + tag + '>', 'g')) || []).length, where + ' balanced <' + tag + '>');
  for (const m of h.matchAll(/href="#\/(topic|lesson|learn|practice|qbank|flashcards)([^"]*)"/g)) {
    const [kind, rest] = [m[1], m[2]];
    if (kind === 'topic') ok(TOPICS.some(t => t.id === rest.slice(1).split('/')[0]), where + ' topic link ' + rest);
    if (kind === 'lesson') ok(LESSONS[rest.slice(1).split('?')[0]], where + ' lesson link ' + rest);
    if (kind === 'qbank' || kind === 'flashcards') { const t = (rest.match(/topic=([^&]+)/) || [])[1]; if (t) ok(TOPICS.some(x => x.id === t), where + ' ' + kind + ' topic ' + t); }
  }
  return h;
}
page('learn', ['learn']); page('practice', ['practice']);
for (const l of [1, 2, 3]) {
  page('learn', ['learn', String(l)]); page('practice', ['practice', String(l)]);
  for (const [aid] of ctx.READING_AREAS[l]) { page('learn', ['learn', String(l), aid]); page('practice', ['practice', String(l), aid]); }
}
for (const id of Object.keys(LESSONS)) {
  const r = READINGS.find(x => x.id === id);
  ok(r, id + ' is a reading in the curriculum map');
  const h = page('lesson', ['lesson', id]);
  const L = LESSONS[id];
  L.sections.forEach(s => ok(h.includes('id="sec-' + s.id + '"'), id + ' section ' + s.id + ' rendered'));
  ok(h.includes('#/practice/' + r.level + '/' + r.area + '/' + id), id + ' ends with a link to its practice');
  ok(!/class="(q|qopt|practice)/.test(h), id + ' has no questions on the lesson page');
  page('practice', ['practice', String(r.level), r.area, id]);
}
/* topic pages for chapters taught in full open on a pointer to the lesson */
const C = ctx.TOPIC_CONTENT;
for (const id of ['l2-rate-tree-callable', 'l2-credit-cds']) ok(String(C[id].explain).includes('#/lesson/'), id + ' points to its lessons');
console.log(fails ? fails + ' failed' : 'Lessons render: ' + pages + ' pages, ' + Object.keys(LESSONS).length + ' lessons, all links resolve.');
process.exit(fails ? 1 : 0);
