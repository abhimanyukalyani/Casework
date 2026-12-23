// Builds the written question bank: bank/*.mjs -> public/js/qbank/bank-l{1,2,3}.js and bank-counts.js.
// node build/bank.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = { 1: [], 2: [], 3: [] };
const strip = q => { const o = { d: q.d || 2, s: q.s, a: q.a, w: q.w, e: q.e }; return o; };
for (const f of readdirSync(join(root, 'bank')).filter(f => /^r[123]-.*\.mjs$/.test(f)).sort()) {
  const id = f.replace('.mjs', ''), b = (await import(pathToFileURL(join(root, 'bank', f)))).default;
  const d = {};
  if (b.qs) d.qs = b.qs.map(strip);
  if (b.sets) d.sets = b.sets.map(s => ({ t: s.t, d: s.d || 2, topic: s.topic, v: s.v, q: s.q.map(strip) }));
  if (b.essays) d.essays = b.essays.map(s => ({ t: s.t, d: s.d || 3, topic: s.topic, v: s.v, cr: s.cr.map(c => ({ p: c.p, pts: c.pts, m: c.m, g: c.g })) }));
  out[id[1]].push('QB.bank(' + JSON.stringify(id) + ',' + JSON.stringify(d) + ');');
}
for (const l of [1, 2, 3]) writeFileSync(join(root, 'public/js/qbank/bank-l' + l + '.js'),
  '/* Built by build/bank.mjs from bank/*.mjs. Do not edit here. Original questions, written for this site. */\n(function(){"use strict";const QB=window.QB;\n' + out[l].join('\n') + '\nQB.bankLoaded(' + l + ');})();\n');
/* the honest count: each written question once, each template once however many number variants it makes, each essay part once */
const { loadPool } = await import(pathToFileURL(join(root, 'tests/qbank-load.mjs')));
const w = loadPool(), P = w.QB.build(), counts = {};
for (const l of [1, 2, 3]) {
  const c = w.QB.different(P.questions.filter(q => q.level === l)), e = {};
  P.sets.filter(s => s.level === l && s.cr.length).forEach(s => { e[s.fam || s.id] = s.cr.length; });
  counts[l] = { questions: c, essays: Object.values(e).reduce((a, b) => a + b, 0), withVariants: P.questions.filter(q => q.level === l).length };
}
writeFileSync(join(root, 'public/js/qbank/bank-counts.js'), '/* Built by build/bank.mjs. Different questions per level: a template counts once, whatever numbers it is given. */\nwindow.BANK_COUNTS = ' + JSON.stringify(counts) + ';\n');
console.log(counts);
