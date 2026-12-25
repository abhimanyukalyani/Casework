// Learn and Practice pages render for every level, subject, chapter and lesson, with working links.
// node tests/lessons-render.mjs   (no browser needed: the views build HTML strings)
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync('public/index.html', 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const want = s => /^js\/(data|readings|lessons)\//.test(s) || ['js/lib/learn.js', 'js/lib/mathtext.js', 'js/lib/figs.js', 'js/lib/compose.js', 'vendor/katex/katex.min.js'].includes(s);
const mem = {};
const ctx = { console, localStorage: { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = String(v); } } };
ctx.window = ctx; ctx.window.window = ctx;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
ctx.App = { esc, crumbs: items => '<ol class="crumbs">' + items.map(i => '<li>' + esc(i[0]) + '</li>').join('') + '</ol>' };
ctx.FORMATS = {};
ctx.document = { title: '' }; ctx.location = { hash: '' };
vm.createContext(ctx);
for (const s of scripts.filter(want)) vm.runInContext(readFileSync('public/' + s, 'utf8'), ctx, { filename: s });
for (const f of readdirSync('public/js/lessons').filter(f => /^l[123]-/.test(f))) vm.runInContext(readFileSync('public/js/lessons/' + f, 'utf8'), ctx, { filename: f }); /* fetched on demand on the site */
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
  const L = LESSONS[id], N = L.sections.length;
  ok(ctx.LESSON_INDEX[id] && ctx.LESSON_INDEX[id].sections.map(s => s[0]).join() === L.sections.map(s => s.id).join(), id + ' is in the lesson index');
  const open = page('lesson', ['lesson', id]);
  ok(open.includes('?s=' + L.sections[0].id), id + ' opening page leads to the first section');
  L.sections.forEach((s, i) => {
    const h = page('lesson', ['lesson', id], { s: s.id }), where = id + ' ' + s.id;
    ok(h.includes('class="ls-next" href="#/lesson/' + id + '?s=' + (i + 1 < N ? L.sections[i + 1].id : 'recap') + '"'), where + ' has a Next section button');
    ok((h.match(/<li class="[^"]*here"><a [^>]*aria-current="page"/g) || []).length === 1, where + ' is marked in the contents');
    ok((h.match(/class="d-switch"/g) || []).length === 3 && h.includes('href="#/try/' + id + '/' + s.id + '"'), where + ' leads to its questions');
    ok(!/katex-error|`|\*\*|&lt;b/.test(h), where + ' typesets every formula');
    ok((h.match(/class="(d-formula|d-bare)"/g) || []).length === s.blocks.filter(b => b.formula).length, where + ' shows every formula');
    const gone = s.blocks.filter(b => b.fig || b.table).length + (s.open ? 1 : 0), drawn = (h.match(/<figure class="(d-small )?d-fig/g) || []).length + (h.match(/<table class="d-table/g) || []).length - s.blocks.filter(b => b.worked && b.worked.grid).length;
    ok(gone === drawn, where + ' shows every drawing and table (' + drawn + ' of ' + gone + ')');
    ok((h.match(/class="d-worked"/g) || []).length === s.blocks.filter(b => b.worked).length, where + ' shows every worked example');
    ok(!/class="(q|qopt|practice)/.test(h), where + ' has no questions on the page');
    /* the reading order on the page is the order of the text */
    const plain = h.replace(/<[^>]+>/g, ''); let at = -1;
    s.blocks.filter(b => b.p && !/[`*&<>"]/.test(b.p)).forEach(b => { const k = plain.indexOf(b.p); ok(k > at, where + ' keeps its order: ' + b.p.slice(0, 50)); at = k; });
  });
  const h = page('lesson', ['lesson', id], { s: 'recap' });
  ok(!/katex-error|`/.test(h), id + ' recap typesets');
  ok(h.includes('#/practice/' + r.level + '/' + r.area + '/' + id), id + ' ends with a link to its practice');
  page('practice', ['practice', String(r.level), r.area, id]);
}
/* topic pages for chapters taught in full open on a pointer to the lesson */
const C = ctx.TOPIC_CONTENT;
for (const id of ['l2-rate-tree-callable', 'l2-credit-cds']) ok(String(C[id].explain).includes('#/lesson/'), id + ' points to its lessons');
console.log(fails ? fails + ' failed' : 'Lessons render: ' + pages + ' pages, ' + Object.keys(LESSONS).length + ' lessons, all links resolve.');
process.exit(fails ? 1 : 0);
