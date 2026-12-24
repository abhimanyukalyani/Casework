// Counts genuinely different questions per topic and fails if any topic falls below the floor.
// node tests/qbank-depth.mjs
import { loadPool } from './qbank-load.mjs';
const w = loadPool(); const P = w.QB.build();
const per = {};
const add = (t, k, key) => { per[t] = per[t] || { page: new Set(), hand: new Set(), tpl: new Set(), conc: new Set() }; per[t][k].add(key); };
for (const q of P.questions) {
  const t = q.topic; if (!t) continue;
  const numeric = q.answer != null;
  if (q.src === 'topic') add(t, 'page', q.id);
  else if (q.src === 'hand') add(t, 'hand', q.id);
  else if (q.src === 'gen') add(t, 'tpl', q.fam + '#' + (q.qi ?? ''));
  if (q.src !== 'gen' ? !/^[−\-+₹$]?\d/.test(q.options.find(o => o.correct).text) : !numeric) add(t, 'conc', q.src === 'gen' ? q.fam + '#' + (q.qi ?? '') : q.id);
}
const rows = w.TOPICS.map(t => { const r = per[t.id] || { page: new Set(), hand: new Set(), tpl: new Set(), conc: new Set() }; return { id: t.id, lv: t.level, page: r.page.size, hand: r.hand.size, tpl: r.tpl.size, distinct: r.page.size + r.hand.size + r.tpl.size, conc: r.conc.size }; });
/* Floor for every topic: at least 8 genuinely different questions (a template counts once, however many
   variants it makes) and at least 3 that test a concept rather than a number. */
const MIN_DISTINCT = 8, MIN_CONCEPT = 3;
rows.sort((a, b) => a.distinct - b.distinct);
let fails = 0;
for (const r of rows) if (r.distinct < MIN_DISTINCT || r.conc < MIN_CONCEPT) { fails++; console.log('FAIL ' + r.id + ': ' + r.distinct + ' different, ' + r.conc + ' concept'); }
for (const lv of [1, 2, 3]) {
  const rs = rows.filter(r => r.lv === lv);
  console.log('Level ' + 'I'.repeat(lv) + ': ' + rs.length + ' topics, fewest different questions ' + Math.min(...rs.map(r => r.distinct)) + ', median ' + rs.map(r => r.distinct).sort((a, b) => a - b)[rs.length >> 1] + ', fewest concept questions ' + Math.min(...rs.map(r => r.conc)));
}
console.log(fails ? fails + ' topics below the floor' : 'Every topic has at least ' + MIN_DISTINCT + ' different questions and ' + MIN_CONCEPT + ' concept questions.');
process.exit(fails ? 1 : 0);
