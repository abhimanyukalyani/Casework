// Gathers every formula on the site into one list per level for the printable sheets: public/js/lessons/formulas-1.js, -2, -3.
// Formulas come from each lesson's `formulas` list, their symbols from the formula cards of the same chapter; chapters without
// a lesson use the short lists in formulas-extra.mjs. Run after adding or editing a lesson (lessons-index.mjs runs it too):
//   node build/formulas-index.mjs          writes the files and says what is not explained yet
//   node build/formulas-index.mjs --check  only compares          --gaps  lists symbols without a meaning
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { CHAPTERS, SYMS, DICT, FUNCS } from './formulas-extra.mjs';
const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'js'), dir = join(pub, 'lessons');

/* ---------- symbols in a formula ---------- */
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₜ': 't', 'ₙ': 'n', 'ₖ': 'k', 'ᵢ': 'i', 'ⱼ': 'j', 'ₘ': 'm', 'ₚ': 'p', 'ₓ': 'x', 'ₑ': 'e', 'ₐ': 'a', '₋': '−', '₊': '+', '₍': '(', '₎': ')' };
const SUBS = new RegExp('[' + Object.keys(SUB).join('') + ']+', 'g');
export const norm = s => s.replace(/`/g, '').replace(SUBS, (m, at, all) => '_' + (m.length > 1 ? '(' + [...m].map(c => SUB[c]).join('') + ')' : SUB[m]) + (/[A-Za-zα-ω]/.test(all[at + m.length] || '') ? ' ' : ''))
  .replace(/_\{([^}]*)\}/g, '_($1)').replace(/_\(([A-Za-z0-9]+)\)/g, '_$1').replace(/_\(\(([^)]*)\)\)/g, '_($1)')
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ᵗⁿᵀᵏ⁻⁺]+/g, '').replace(/([A-Za-z])\^[ud]\b/g, '$1');
const TOKEN = /([A-Za-zÀ-ÖØ-öø-ÿα-ωΑ-Ωµ∂’]+[1-9]?)((?:_(?:\([^)]*\)|[A-Za-z0-9α-ω]+|[−+]))?)/gu;
export function symbols(f) {
  const s = norm(f), out = []; let m; TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(s))) {
    let b = m[1]; const sub = m[2], after = s.slice(m.index + m[0].length), before = s.slice(0, m.index);
    if (/_$/.test(before) || /[A-Za-z]-$/.test(before)) continue;
    b = b.replace(/^[Δ∂]+/, '');
    if (!b || b === 'Σ' || b === 'Π' || /^(ln|log|exp|max|min|and|if|or|of|sin|lim|bp)$/.test(b)) continue;
    /* a word, not a symbol: "Average", "a year" */
    if (/^[A-Z]?[a-z]{4,}$/.test(b) && /^(_[te]\b|_\(t|_end|_start|$)/.test(sub)) continue;
    const isSym = sub || b.length === 1 || /^[A-Z]{2,6}[1-9s]?$/.test(b) || /^[α-ωΑ-Ω]/.test(b) || /^[A-Z][a-z]{0,3}[A-Z]/.test(b);
    if (!isSym) continue;
    if (b.length === 1 && !sub && /[ a-z][a-z]{2,} $/i.test(before) && /^ [a-z]{3,}/i.test(after)) continue;
    if (/^[aA]$/.test(b) && !sub && /^ [a-z]{2}/.test(after)) continue;
    if (/^[de]$/.test(b) && !sub && (b === 'e' || /^ ln/.test(after) || /^[a-zα-ω]/i.test(after))) continue;
    if (/^d[a-zA-Z]$/.test(b)) b = b[1];
    out.push((/^[([]/.test(after) && b in FUNCS && !sub ? b + '(' : b + sub));
  }
  return [...new Set(out)];
}
const base = t => t.split('_')[0], sub = t => (t.split('_')[1] || '').replace(/[()]/g, '');
const INDEX = /^(t|T|n|N|i|j|k|m|h)([−+]\d+)?$/;
/* does the key "DF_t" explain the token "DF_1"? 3 the same symbol, 2 the general one, 0 no */
function fits(key, tok) {
  if (key === tok) return 3;
  if (base(key) !== base(tok) || !sub(key) || !sub(tok)) return 0;
  const a = sub(key), b = sub(tok);
  if (INDEX.test(a) && (INDEX.test(b) || /^\d$/.test(b))) return a === b ? 3 : 2;
  if (/^\d$/.test(a) && (/^\d$/.test(b) || INDEX.test(b)) && a !== '0' && b !== '0') return 1.5;
  if (INDEX.test(a) && /^[A-Z]$/.test(b)) return 1;
  const pa = a.split(','), pb = b.split(',');
  return pa.length === pb.length && pa.length > 1 && pa.every((x, i) => x === pb[i] || (INDEX.test(x) && (/^\d$/.test(pb[i]) || INDEX.test(pb[i])))) ? 2 : 0;
}
/* the symbols a card key stands for, when the key is a symbol or a list of them (not a compound such as r − g) */
function keySyms(k) {
  const s = norm(k).trim();
  if (/^[A-Z][A-Za-z]*\([^()]*\)$/.test(s) && FUNCS[s.split('(')[0]] !== undefined) return [s];
  const plain = s.replace(/^[%Δ∂]+/, '').replace(/^([A-Za-z]+(?:_[A-Za-z0-9]+)?)\((T|t|A|B|A, B−A|j, k|t, T|T, L)\)$/, '$1');
  if (/[÷×+=√Σ|]|\S [−-] \S/.test(plain)) return [];
  const parts = plain.replace(/\([^()]*\)/g, m => m.replace(/, ?/g, '\u0001')).split(/, | and /).map(x => x.replace(/\u0001/g, ','));
  const all = parts.map(p => symbols(p.replace(/^[−-]/, '')));
  return all.every(a => a.length === 1) ? all.map(a => a[0].replace('(', '')) : [];
}
const cards = (b, o = []) => { (b || []).forEach(x => { if (x && typeof x === 'object') { if (x.formula && x.vars) o.push(x); Object.values(x).forEach(v => { if (Array.isArray(v)) cards(v, o); }); } }); return o; };
const words = s => new Set(s.toLowerCase().match(/[a-zα-ω]{3,}/g) || []);
const same = (a, b) => { const A = words(a), B = words(b); let n = 0; A.forEach(w => { if (B.has(w)) n++; }); return n / Math.max(1, Math.min(A.size, B.size)); };
const clean = m => m.replace(/\.$/, '').trim();

const loose = x => norm(x).replace(/\s/g, '').replace(/_[A-Za-z0-9]\b/g, '_·').replace(/_(?=[A-Za-z0-9])[A-Za-z0-9](?![A-Za-z0-9])/g, '_·');
export const doubt = [];
export function explain(id, name, f, cs) {
  const seen = {}, got = [], miss = [], nf = loose(f), inner = new Set();
  /* what the formula's own name says, and the counters of a sum, need no line of their own */
  const named = f.split(/;|,(?![^(]*\))/).map(x => norm(x.split(/[=≈]/)[0]).trim()), counters = [...f.matchAll(/([a-z])\s?=\s?[01]\)/g)].map(m => m[1]);
  for (const tok of symbols(f)) {
    const fn = tok.endsWith('('), t = fn ? tok.slice(0, -1) : tok; let best = null;
    const own = (SYMS[id] || {}), take = (k, m, score) => { (seen[t] = seen[t] || []).push([score, k, m]); if (!best || score > best.score) best = { k, m, score }; };
    for (const k in own) { const s = fn ? (k === t || k.startsWith(t + '(') ? 3 : 0) : Math.max(0, ...keySyms(k).concat(norm(k)).map(x => fits(x, t))); if (s) take(k, own[k], 100 + s); }
    cs.forEach((c, ci) => (c.vars || []).forEach(([k, m]) => {
      let s = 0;
      /* lines that say what to do with a term, and keys such as %ΔP or Net PPE unless the formula says exactly that */
      if (/^(plus|minus):/.test(m) || (/^[%Δ]|[A-Za-z]{3,} /.test(norm(k)) && !nf.includes(loose(k)))) return;
      if (fn) { const n = loose(k); s = n.startsWith(t + '(') && n.endsWith(')') && nf.includes(n) ? 3 : 0; }
      else s = Math.max(0, ...keySyms(k).map(x => fits(x, t)));
      if (s) take(k, m, s * 10 + (loose(c.formula) === nf ? 6 : 0) + 3 * same(c.name || '', name) + (c.formula.length ? 2 * same(c.formula, f) : 0) - ci / 1000);
    }));
    if (!best && fn && FUNCS[t]) { const [k, m] = FUNCS[t].split('|'); best = { k, m }; }
    if (!best && !fn && DICT[t]) best = { k: t, m: DICT[t] };
    if (best && best.score < 100) { const alt = (seen[t] || []).filter(a => a[0] > best.score - 8 && a[2] !== best.m && same(a[2], best.m) < 0.34); if (alt.length && best.score % 10 < 5.9) doubt.push([id, f, best.k + ' = ' + best.m, alt[0][1] + ' = ' + alt[0][2]]); }
    if (best && named.includes(t) && /^[tFz]$/.test(t) && !/statistic|score/i.test(best.m)) best = null;
    if (best && fn) symbols(best.k.slice(t.length)).forEach(x => inner.add(x));
    if (best) { if (!got.some(g => g[0] === best.k)) got.push([best.k, clean(best.m)]); }
    else if (!fn && !named.includes(t) && !counters.includes(t)) miss.push(t);
  }
  return { got, miss: miss.filter(t => ![...inner].some(k => fits(k, t))) };
}

/* ---------- gather ---------- */
const box = { console }; box.window = box; vm.createContext(box);
vm.runInContext(readFileSync(join(pub, 'data', 'readings.js'), 'utf8'), box);
const L = {};
for (const f of readdirSync(dir).filter(f => /^l[123]-[a-z]+-\d\d\.js$/.test(f)).sort()) vm.runInNewContext(readFileSync(join(dir, f), 'utf8'), { LESSON: (id, l) => { L[id] = l; } });
export const levels = { 1: [], 2: [], 3: [] }, gaps = [];
let count = 0, syms = 0;
for (const r of box.READINGS) {
  const full = !!L[r.id], list = full ? L[r.id].formulas || [] : CHAPTERS[r.id] || [];
  const cs = full ? cards(L[r.id].sections.flatMap(s => s.blocks)) : [], seen = {};
  const f = list.map(([name, formula, vars, tex]) => {
    count++;
    let got = full ? null : vars ? Object.entries(vars) : null;
    if (full) { const x = explain(r.id, name, formula, cs); got = x.got; x.miss.forEach(m => gaps.push([r.id, m, formula])); syms += x.got.length + x.miss.length; }
    /* a symbol is explained the first time a chapter uses it, and again only when it means something else */
    got = got.filter(([k, m]) => { const key = norm(k); if (seen[key] && same(seen[key], m) > 0.3) return false; seen[key] = m; return true; });
    if (tex) return [name, formula, got, tex];
    return got.length ? [name, formula, got] : [name, formula];
  });
  levels[r.level].push({ id: r.id, area: r.area, areaName: r.areaName, pathway: r.pathway || undefined, title: r.title, full, f });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check'); let stale = 0;
  for (const n of [1, 2, 3]) {
    const out = '/* Made by build/formulas-index.mjs from the lesson files and build/formulas-extra.mjs. Do not edit by hand. */\nwindow.FORMULAS = window.FORMULAS || {};\nwindow.FORMULAS[' + n + '] = [\n' + levels[n].map(c => JSON.stringify(c)).join(',\n') + '\n];\n';
    const file = join(dir, 'formulas-' + n + '.js'); let now = ''; try { now = readFileSync(file, 'utf8'); } catch (e) { /* first run */ }
    if (check) { if (now !== out) { stale++; console.log('FAIL js/lessons/formulas-' + n + '.js is out of date: run node build/formulas-index.mjs'); } }
    else writeFileSync(file, out);
  }
  if (stale) process.exit(1);
  console.log(count + ' formulas; ' + (syms - gaps.length) + ' of ' + syms + ' symbols explained.' + (gaps.length ? ' Add the rest to build/formulas-extra.mjs (node build/formulas-index.mjs --gaps).' : ''));
  if (process.argv.includes('--doubt')) doubt.forEach(d => console.log(d[0] + ' | ' + d[1].slice(0, 90) + ' | ' + d[2].slice(0, 80) + ' | or: ' + d[3].slice(0, 80)));
  if (process.argv.includes('--gaps')) { const by = {}; gaps.forEach(([id, t, f]) => ((by[id] = by[id] || {})[t] = f)); for (const id in by) console.log(id + ': ' + Object.entries(by[id]).map(([t, f]) => t + ' «' + f.slice(0, 80) + '»').join('  ')); }
}
