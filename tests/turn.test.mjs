/* Lesson to questions and back, without a browser: the logic of js/lessons/turn.js on the real question pool and lessons index. */
import { readFileSync } from 'node:fs'; import vm from 'node:vm'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const html = readFileSync(join(pub, 'index.html'), 'utf8'), files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const box = () => { const m = {}; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }; };
const on = {}, ctx = { console, localStorage: box(), sessionStorage: box(), document: { title: '', body: { classList: { add() {}, remove() {}, toggle() {} } }, head: { appendChild: s => s.onload && s.onload() }, createElement: () => ({}), addEventListener: (n, f) => { on[n] = f; }, querySelector: () => null, querySelectorAll: () => [] }, location: { hash: '#/' }, setTimeout, FORMATS: {}, HashChangeEvent: class {}, addEventListener: (n, f) => { (on['w' + n] = on['w' + n] || []).push(f); }, dispatchEvent() {} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of files.filter(f => /data\/|lib\/store|qbank\/|readings\/|lessons\/(core|index|turn)/.test(f)).concat('js/qbank/bank-l1.js', 'js/qbank/bank-l2.js', 'js/qbank/bank-l3.js', 'js/data/taught-in.js', 'js/data/taught-in-bank.js')) vm.runInContext(readFileSync(join(pub, f), 'utf8'), ctx, { filename: f });
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 15) console.log('FAIL ' + m); } };
Object.assign(ctx.TAUGHT_IN, ctx.TAUGHT_IN_BANK);
const T = ctx.Turn, IX = ctx.LESSON_INDEX, P = ctx.QB.build();
/* the map: every key is a real question, every place a real section, and every question of a written chapter has a place */
const keys = new Set(P.questions.map(q => ctx.QB.sameKey(q)));
for (const [k, at] of Object.entries(ctx.TAUGHT_IN)) { const [id, s] = at.split('/'); ok(keys.has(k), 'taught-in: no question ' + k); ok(IX[id] && IX[id].sections.some(x => x[0] === s), 'taught-in: no section ' + at + ' for ' + k); }
const written = q => ctx.READINGS.some(r => IX[r.id] && ((r.page === 'own' && r.id === q.topic) || (r.covers || []).includes(q.topic)));
let lost = new Set(); P.questions.forEach(q => { if (q.topic && written(q) && !T.taught(q)) lost.add(ctx.QB.sameKey(q)); });
if (process.argv.includes('--all')) ok(!lost.size, 'questions with no section: ' + [...lost].join(' ')); else if (lost.size) console.log(lost.size + ' questions still without a section');
/* a walk: from a section to its question, answer, see where it is taught, and back */
const chapters = [...new Set(Object.values(ctx.TAUGHT_IN).map(a => a.split('/')[0]))];
for (const id of chapters) {
  const at = Object.values(ctx.TAUGHT_IN).find(a => a.startsWith(id + '/')).slice(id.length + 1), x = T.start(id, at);
  ok(x && x.items.length, id + ' opens questions'); if (!x) continue;
  const q0 = P.qIndex.get(x.items[0].q), first = x.items[0].set ? x.items.filter(i => i.set === x.items[0].set).map(i => P.qIndex.get(i.q)) : [q0];
  ok(first.some(q => (T.taught(q) || {}).s === at), id + ' starts with the section you came from (' + at + '), not ' + first.map(q => (T.taught(q) || {}).s).join());
  ok(new Set(x.items.filter(i => i.q).map(i => ctx.QB.sameKey(P.qIndex.get(i.q)))).size === x.items.filter(i => i.q).length, id + ' asks nothing twice');
  x.pos = Math.min(1, x.items.length - 1);
  ok(T.start(id, at) === x, id + ' carries on with the open questions'); ok(T.onLesson(id, at).includes('>Question ' + (x.pos + 1) + '<'), id + ' lesson says which question is waiting');
  ctx.location.hash = '#/qbank/run/' + x.id; on.click({ target: { closest: () => ({ dataset: { taught: id } }) } });
  ok(T.onLesson(id, at).includes('#/qbank/run/' + x.id), id + ' lesson leads back to the question'); ok(T.bar(x).includes('#/lesson/' + id), id + ' question leads back to the lesson');
  x.done = true; ok(T.onLesson(id, at).includes('#/try/' + id), id + ' starts again once finished');
}
console.log(bad ? bad + ' failed' : 'Lesson and questions: ' + n + ' checks over ' + chapters.length + ' chapters, all pass.'); process.exit(bad ? 1 : 0);
