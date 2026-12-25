// Builds the written question bank: bank/*.mjs -> public/js/qbank/bank-l{1,2,3}.js and bank-counts.js.
// node build/bank.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const taught = {}, place = (id, q, key) => { if (q.at) taught[key] = q.at.includes('/') ? q.at : id + '/' + q.at; };
const size = { 1: { q: 0, s: 0, e: 0 }, 2: { q: 0, s: 0, e: 0 }, 3: { q: 0, s: 0, e: 0 } };
const out = { 1: [], 2: [], 3: [] };
const strip = q => { const o = { d: q.d || 2, s: q.s, a: q.a, w: q.w, e: q.e }; return o; };
for (const f of readdirSync(join(root, 'bank')).filter(f => /^r[123]-.*\.mjs$/.test(f)).sort()) {
  const id = f.replace('.mjs', ''), b = (await import(pathToFileURL(join(root, 'bank', f)))).default;
  const d = {}, z = size[id[1]];
  z.q += (b.qs || []).length + (b.sets || []).reduce((a, s) => a + s.q.length, 0); z.s += (b.sets || []).length + (b.essays || []).length; z.e += (b.essays || []).reduce((a, s) => a + s.cr.length, 0);
  (b.qs || []).forEach((q, i) => place(id, q, 'h-' + id + '-' + (i + 1)));
  (b.sets || []).forEach((s, i) => s.q.forEach((q, j) => place(id, q, 'h-' + id + '-s' + (i + 1) + '-' + (j + 1))));
  if (b.qs) d.qs = b.qs.map(strip);
  if (b.sets) d.sets = b.sets.map(s => ({ t: s.t, d: s.d || 2, topic: s.topic, v: s.v, q: s.q.map(strip) }));
  if (b.essays) d.essays = b.essays.map(s => ({ t: s.t, d: s.d || 3, topic: s.topic, v: s.v, cr: s.cr.map(c => ({ p: c.p, pts: c.pts, m: c.m, g: c.g })) }));
  out[id[1]].push('QB.bank(' + JSON.stringify(id) + ',' + JSON.stringify(d) + ');');
}
for (const l of [1, 2, 3]) writeFileSync(join(root, 'public/js/qbank/bank-l' + l + '.js'),
  '/* Built by build/bank.mjs from bank/*.mjs. Do not edit here. Original questions, written for this site. */\n(function(){"use strict";const QB=window.QB;\n' + out[l].join('\n') + '\nQB.bankLoaded(' + l + ');})();\n');
writeFileSync(join(root, 'public/js/data/taught-in-bank.js'), '/* Built by build/bank.mjs: the lesson section that teaches each question of the written bank, in the format of taught-in.js. */\nwindow.TAUGHT_IN_BANK = ' + JSON.stringify(taught) + ';\n');
/* the written bank's size, so pages can show it before the files load: each question once, each case once, each essay part once */
const counts = {};
for (const l of [1, 2, 3]) counts[l] = { questions: size[l].q, sets: size[l].s, essays: size[l].e };
writeFileSync(join(root, 'public/js/qbank/bank-counts.js'), '/* Built by build/bank.mjs. The size of the written bank at each level: questions, cases (essay cases included) and essay parts. */\nwindow.BANK_COUNTS = ' + JSON.stringify(counts) + ';\n');
/* and the whole site's honest count, for the notes: a template counts once, whatever numbers it is given */
const { loadPool } = await import(pathToFileURL(join(root, 'tests/qbank-load.mjs')));
const w = loadPool(), P = w.QB.build();
console.log('written bank', counts);
for (const l of [1, 2, 3]) console.log('Level ' + l + ': ' + w.QB.different(P.questions.filter(q => q.level === l)) + ' different questions on the site');
