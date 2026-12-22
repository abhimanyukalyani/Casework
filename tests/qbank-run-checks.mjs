// Checks every QBank question: shape, one right answer, three distinct options, a real topic,
// and for every template variant, the answer against a separately written calculation in tests/checks/*.mjs.
// Usage: node tests/qbank-run-checks.mjs [familyPrefix]
import { readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadPool } from './qbank-load.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const only = process.argv[2] || '';
const w = loadPool();
const P = w.QB.build();
const TOPICS = new Set(w.TOPICS.map(t => t.id)), SUBJ = new Set(w.SUBJECTS.map(s => s.id));
const CHECK = {};
for (const f of readdirSync(join(here, 'checks')).filter(f => f.endsWith('.mjs'))) Object.assign(CHECK, (await import(pathToFileURL(join(here, 'checks', f)))).default);
let fails = 0, checked = 0;
const fail = m => { fails++; if (fails < 60) console.log('FAIL ' + m); };
const close = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const ids = new Set();
for (const q of P.questions) {
  if (only && !(q.fam || '').startsWith(only)) continue;
  if (ids.has(q.id)) fail('duplicate id ' + q.id); ids.add(q.id);
  if (![1, 2, 3].includes(q.level)) fail(q.id + ' level');
  if (!SUBJ.has(q.subject)) fail(q.id + ' subject ' + q.subject);
  if (q.topic && !TOPICS.has(q.topic)) fail(q.id + ' topic ' + q.topic);
  if (!q.stem || !q.explain) fail(q.id + ' missing stem or explain');
  if (q.options.filter(o => o.correct).length !== 1) fail(q.id + ' needs exactly one right option');
  if (q.src !== 'topic' && q.options.length !== 3) fail(q.id + ' should have 3 options');
  if (new Set(q.options.map(o => o.text)).size !== q.options.length) fail(q.id + ' duplicate option text');
  q.options.filter(o => !o.correct).forEach(o => { if (q.src !== 'topic' && (!o.tag || !o.why)) fail(q.id + ' wrong option needs tag and why'); });
  if (q.src === 'gen' && q.answer != null) {
    const c = CHECK[q.fam];
    if (!c) { fail('no independent check for ' + q.fam); continue; }
    let exp = c(q.inputs);
    if (Array.isArray(exp)) exp = exp[q.qi];
    if (exp == null) continue;
    checked++;
    if (!close(q.answer, exp)) fail(q.id + ' answer ' + q.answer + ' but check gives ' + exp);
  }
}
for (const s of P.sets) {
  if (only && !(s.fam || '').startsWith(only)) continue;
  if (s.kind === 'item' && s.qids.length !== 4 && s.src !== 'topic') fail(s.id + ' item set should have 4 questions, has ' + s.qids.length);
  if (s.src === 'gen' && s.answers) {
    const c = CHECK[s.fam];
    if (!c) fail('no independent check for ' + s.fam);
    else { const exp = c(s.inputs); s.answers.forEach((a, i) => { checked++; if (!close(a, exp[i])) fail(s.id + ' essay answer ' + i + ' ' + a + ' but check gives ' + exp[i]); }); }
  }
  if (s.kind === 'essay' && s.src === 'gen' && !s.answers) fail(s.id + ' essay set needs answers for checking');
  (s.cr || []).forEach((c, i) => { if (!c.prompt || !c.model || !c.guide || !c.guide.length) fail(s.id + ' essay item ' + i + ' needs prompt, model answer and marking guide'); });
}
/* hand-written questions: no repeated stems, so no scenario appears twice */
const stems = new Map();
P.questions.filter(q => q.src === 'hand').forEach(q => { const k = q.stem.toLowerCase().replace(/\s+/g, ' '); if (stems.has(k)) fail(q.id + ' repeats the stem of ' + stems.get(k)); stems.set(k, q.id); });
/* ethics carries 10-15% of each exam: enough for three Level I mocks (about 21 per mock), three full Level II mocks
   (about 3 sets each) and Level III sessions (about 1 item set each) without repeats */
if (!only) {
  const e1 = P.questions.filter(q => q.level === 1 && q.subject === 'ethics' && !q.set).length;
  const e2 = P.sets.filter(s => s.level === 2 && s.subject === 'ethics' && s.kind === 'item').length;
  const e3 = P.sets.filter(s => s.level === 3 && s.subject === 'ethics' && s.kind === 'item').length;
  if (e1 < 63) fail('Level I ethics: ' + e1 + ' questions, want at least 63');
  if (e2 < 9) fail('Level II ethics: ' + e2 + ' item sets, want at least 9');
  if (e3 < 6) fail('Level III ethics: ' + e3 + ' item sets, want at least 6');
  console.log(`ethics: Level I ${e1} questions, Level II ${e2} item sets, Level III ${e3} item sets and ${P.sets.filter(s => s.level === 3 && s.subject === 'ethics' && s.kind === 'essay').length} essay sets`);
}
const fams = {}; P.questions.forEach(q => { if (q.fam) fams[q.fam] = (fams[q.fam] || 0) + 1; });
const lv = l => P.questions.filter(q => q.level === l).length;
console.log(`${P.questions.length} questions (L1 ${lv(1)}, L2 ${lv(2)}, L3 ${lv(3)}), ${P.sets.length} sets, ${Object.keys(fams).length} templates; ${checked} answers checked independently; ${fails} failures`);
process.exit(fails ? 1 : 0);
