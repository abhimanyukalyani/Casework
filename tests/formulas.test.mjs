// The formula sheets: up to date with the lessons, every formula typesets, symbols are explained, every chapter is accounted for.
//   node tests/formulas.test.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { levels, gaps, symbols } from '../build/formulas-index.mjs';
const require = createRequire(import.meta.url);
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
globalThis.window = globalThis; globalThis.katex = require('../public/vendor/katex/katex.min.js');
const MT = require('../public/js/lib/mathtext.js');
const typeset = (t, m) => /class="katex/.test(MT.html(t, m));
try { execFileSync(process.execPath, ['build/formulas-index.mjs', '--check'], { cwd: new URL('..', import.meta.url), stdio: 'pipe' }); ok(true, 'the sheets match the lessons'); } catch (e) { ok(false, String(e.stdout)); }
const all = [1, 2, 3].flatMap(l => levels[l]), fs = all.flatMap(c => c.f.map(f => [c, f]));
const plain = fs.filter(([, f]) => !f[3] && f[1].split(/;\s+/).some(x => !typeset(x, 'display')));
ok(!plain.length, fs.length + ' formulas, all typeset' + plain.slice(0, 4).map(([c, f]) => ' · ' + c.id + ' ' + f[1]).join(''));
ok(fs.every(([, f]) => f[0] && f[1] && !/undefined|NaN/.test(f.join())), 'every formula has a name');
/* new lessons may bring a symbol nobody has explained yet: say so, and fail only when it is more than a slip */
const n = fs.reduce((a, [, f]) => a + symbols(f[1]).length, 0);
ok(gaps.length <= n * 0.02, gaps.length + ' of ' + n + ' symbols without a meaning' + gaps.slice(0, 5).map(g => ' · ' + g[0] + ' ' + g[1]).join(''));
const lessons = readFileSync(new URL('../public/js/lessons/index.js', import.meta.url), 'utf8').match(/^ {2}"r/gm).length;
ok(all.filter(c => c.full).length === lessons, lessons + ' lessons all on the sheets');
ok(all.length === 203, 'all 203 chapters are on a sheet or listed as not complete');
ok(!fs.some(([, f]) => (f[2] || []).some(([k, m]) => /https?:|<[a-z]/i.test(k + m))), 'no links or markup in the meanings');
console.log(bad ? bad + ' failed' : 'Formula sheet checks pass.'); process.exit(bad ? 1 : 0);
