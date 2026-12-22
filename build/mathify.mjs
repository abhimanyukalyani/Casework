// Marks the maths inside lesson sentences with `backticks`, so the page can typeset it (js/lib/mathtext.js).
// node build/mathify.mjs public/js/lessons/l2-fi-01.js [more files]    add --dry to only list the changes
// Safe to run twice: text that already has backticks is left alone.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const M = createRequire(import.meta.url)('../public/js/lib/mathtext.js');
const dry = process.argv.includes('--dry');
export function mark(x) {
  if (x.includes('`')) return x;
  let o = '', p = 0;
  for (const [a, z] of M.runs(x)) { if (/^\(?(I{1,3}|IV|VI{0,2})\([A-E]\)/.test(x.slice(a, z))) continue; /* a Standard's number, not maths */ o += x.slice(p, a) + '`' + x.slice(a, z) + '`'; p = z; }
  return o + x.slice(p);
}
for (const f of process.argv.slice(2).filter(a => !a.startsWith('--'))) {
  let src = readFileSync(f, 'utf8'), n = 0; const lost = [];
  const todo = [];
  vm.runInNewContext(src, { LESSON: (id, L) => {
    const walk = (v, k) => {
      if (typeof v === 'string') { if (!['formula', 'h', 'id', 'tex', 'name', 'why', 'h3'].includes(k)) todo.push(v); }
      else if (Array.isArray(v)) v.forEach(x => walk(x, k));
      else if (v && typeof v === 'object') for (const [kk, x] of Object.entries(v)) { if (kk === 'vars') x.forEach(y => walk(y[1], kk)); else if (kk !== 'fig') walk(x, kk); } /* symbols on a formula card are maths already */
    };
    walk(L.sections); walk(L.recap); walk(L.outcomes); (L.glossary || []).forEach(g => walk(g));
  } });
  const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  for (const x of new Set(todo)) {
    const y = mark(x); if (y === x) continue;
    if (dry) { console.log(y); continue; }
    if (!src.includes(q(x))) { lost.push(x.slice(0, 80)); continue; }
    src = src.split(q(x)).join(q(y)); n++;
  }
  if (!dry) { writeFileSync(f, src); console.log(f + ': ' + n + ' texts marked' + (lost.length ? ', not found: ' + lost.join(' | ') : '')); }
}
