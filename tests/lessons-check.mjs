// Lessons: shape, house style (no dashes, no markup) and every worked number recomputed. node tests/lessons-check.mjs [files]
// With no files it checks every lesson file in public/js/lessons/.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);
const MathText = need('../public/js/lib/mathtext.js'), katex = need('../public/vendor/katex/katex.min.js'), Figs = need('../public/js/lib/figs.js');
/* every formula and every bit of `maths` must typeset cleanly */
const typeset = (src, where) => { try { const t = MathText.tex(src); if (/\\text\{[^}]*[×÷=]/.test(t)) throw new Error('an operator ended up inside words'); katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); } catch (e) { ok(false, where + ' does not typeset: ' + src + ' (' + e.message + ')'); } };
let fails = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL ' + m); fails++; } };
const TYPES = ['p', 'eg', 'def', 'formula', 'h3', 'list', 'table', 'worked', 'trap', 'tip', 'key', 'fig'];
const figOk = (v, where) => { const plain = x => typeof x === 'string' ? ok(!/\*\*/.test(x), where + ' fig words are plain (no bold): ' + x.slice(0, 40)) : x && typeof x === 'object' && Object.values(x).forEach(plain); plain(v); };
const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync('public/js/lessons').filter(f => /^l[123]-/.test(f)).sort().map(f => 'public/js/lessons/' + f);
for (const f of files) {
  const store = {};
  const ctx = { LESSON: (id, L) => { store[id] = L; }, window: {} };
  ctx.window.LESSON = ctx.LESSON;
  vm.createContext(ctx);
  try { vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { console.log('FAIL ' + f + ' does not run: ' + e.message); fails++; continue; }
  for (const [id, L] of Object.entries(store)) {
    const P = id + ': ';
    ok(/^r[123]-[a-z]+-\d\d$/.test(id), P + 'id looks like r2-fi-01');
    ok(typeof L.why === 'string' && L.why.length > 40, P + 'has why');
    ok(Number.isFinite(L.minutes), P + 'has minutes');
    ok(Array.isArray(L.outcomes) && L.outcomes.length >= 2, P + 'has outcomes');
    ok(Array.isArray(L.sections) && L.sections.length >= 3, P + 'has sections');
    ok(Array.isArray(L.recap) && L.recap.length >= 4, P + 'has recap');
    const texts = [L.why, ...(L.outcomes || []), ...(L.recap || [])];
    (L.formulas || []).forEach(x => texts.push(...x));
    (L.glossary || []).forEach(x => texts.push(...x));
    /* the path through the chapter: parts in order, and why each section follows the last */
    if (L.parts) {
      const at = L.parts.map(p => (L.sections || []).findIndex(s => s.id === p.from));
      ok(at[0] === 0 && at.every((x, i) => x >= 0 && (!i || x > at[i - 1])), P + 'parts start at the first section and run in order');
      L.parts.forEach(p => { ok(p.h && p.why, P + 'part has a heading and a reason'); texts.push(p.h, p.why); });
      L.sections.forEach(s => { ok(s.q && s.q.endsWith('?'), P + s.id + ' has the question it answers (q)'); ok(s.link && s.link.length > 30, P + s.id + ' says why it follows (link)'); texts.push(s.q || '', s.link || ''); });
    }
    const covered = new Set();
    const ids = new Set();
    for (const s of L.sections || []) {
      ok(s.id && /^[a-z0-9-]+$/.test(s.id) && !ids.has(s.id), P + 'section id ok: ' + s.id); ids.add(s.id);
      ok(s.h, P + s.id + ' has heading'); texts.push(s.h);
      (s.los || []).forEach(i => { ok(i >= 0 && i < L.outcomes.length, P + s.id + ' los index ' + i); covered.add(i); });
      if (s.open) { figOk(s.open, P + s.id); ok(['flow', 'split', 'chain'].includes(s.open.type) && s.open.title, P + s.id + ' opens on a flow chart with a title'); try { ok(!/NaN|undefined|Infinity/.test(Figs.html(s.open, 0)), P + s.id + ' opening chart draws'); } catch (e) { ok(false, P + s.id + ' opening chart fails: ' + e.message); } texts.push(JSON.stringify(s.open)); }
      ok(Array.isArray(s.blocks) && s.blocks.length, P + s.id + ' has blocks');
      const last = s.blocks[s.blocks.length - 1];
      ok(last && last.key, P + s.id + ' ends with a key block');
      for (const b of s.blocks || []) {
        const k = Object.keys(b).filter(x => !['where', 'name', 'vars', 'tex', 'say', 'forms', 'bare'].includes(x));
        ok(k.length === 1 && TYPES.includes(k[0]), P + s.id + ' block type ' + JSON.stringify(Object.keys(b)));
        const v = b[k[0]];
        if (k[0] === 'def') { ok(Array.isArray(v) && v.length === 2, P + s.id + ' def is [term, meaning]'); texts.push(...v); }
        else if (k[0] === 'formula') { ok(b.bare || b.name, P + s.id + ' formula has a name: ' + v); v.split(/;\s+/).forEach(x => typeset(x, P + s.id)); texts.push(b.say || ''); (b.forms || []).forEach(x => { ok(x.length === 2, P + s.id + ' forms are [words, formula]'); texts.push(...x); typeset(x[1], P + s.id + ' forms'); }); if (b.tex) try { katex.renderToString(b.tex, { throwOnError: true, strict: 'ignore' }); } catch (e) { ok(false, P + s.id + ' tex: ' + e.message); }
          (b.vars || []).forEach(x => { ok(x.length === 2, P + s.id + ' vars are [symbol, meaning]'); if (!/^[A-Za-zÀ-ÿ’' -]{5,}$/.test(x[0])) typeset(x[0], P + s.id + ' vars'); texts.push(x[1]); }); texts.push(v, b.name || ''); }
        else if (k[0] === 'fig') { figOk(v, P + s.id); ok(Figs.KINDS.includes(v.type) && v.title, P + s.id + ' fig has a known type and a title'); try { const h = Figs.html(v, 0); ok(!/NaN|undefined|Infinity/.test(h), P + s.id + ' fig draws: ' + v.title); } catch (e) { ok(false, P + s.id + ' fig fails: ' + e.message); } texts.push(v.title, v.note || '', JSON.stringify(v)); }
        else if (k[0] === 'list') { ok(Array.isArray(v), P + s.id + ' list is array'); texts.push(...v); }
        else if (k[0] === 'table') { ok(v.head && v.rows, P + s.id + ' table has head and rows'); texts.push(v.caption || '', ...v.head, ...v.rows.flat()); v.rows.forEach(r => ok(r.length === v.head.length, P + s.id + ' table row length')); }
        else if (k[0] === 'worked') { ok(v.title && ((v.steps && v.steps.length) || v.grid), P + s.id + ' worked has title and steps or a grid'); texts.push(v.title, v.setup || '', ...(v.steps || []), v.answer || ''); if (v.grid) { texts.push(...v.grid.head, ...v.grid.rows.flat()); v.grid.rows.forEach(r => ok(r.length === v.grid.head.length, P + s.id + ' worked grid row length')); } }
        else { ok(typeof v === 'string' && v.length, P + s.id + ' ' + k[0] + ' is text'); texts.push(v); }
        if (b.where) texts.push(b.where);
      }
    }
    L.outcomes.forEach((o, i) => ok(covered.has(i), P + 'outcome ' + i + ' is taught by a section (' + o + ')'));
    (L.formulas || []).forEach(x => x[1].split(/;\s+/).forEach(y => typeset(y, P + 'formula sheet')));
    const all = texts.join('\n');
    texts.forEach(x => { ok((x.match(/`/g) || []).length % 2 === 0, P + 'backticks come in pairs: ' + x.slice(0, 90)); (x.match(/`[^`]+`/g) || []).forEach(m => typeset(m.slice(1, -1), P + 'maths')); });
    ok(!/[—–]/.test(all), P + 'no em or en dashes: ' + ((all.match(/.{0,30}[—–].{0,30}/) || [''])[0]));
    ok(!/<[a-z\/]/i.test(all), P + 'no HTML');
    const flat = all.replace(/\*\*|`/g, '');
    let n = 0;
    for (const [expr, shown] of L.checks || []) {
      n++;
      let v; try { v = Function('return (' + expr + ')')(); } catch (e) { ok(false, P + 'check does not run: ' + expr); continue; }
      const clean = String(shown).replace(/,/g, '').replace(/−/g, '-').replace(/%$/, '');
      const dp = (clean.split('.')[1] || '').length;
      const got = Number(v).toFixed(dp);
      ok(Math.abs(Number(got) - Number(clean)) < 1e-9, P + expr + ' gives ' + got + ', the text says ' + shown);
      ok(flat.includes(shown), P + 'the number ' + shown + ' appears in the text');
    }
    const drawn = L.sections.filter(s => s.open || s.blocks.some(b => b.fig)).length;
    const words = all.split(/\s+/).length;
    console.log(id + ': ' + L.sections.length + ' sections, ' + words + ' words, ' + n + ' checks, ' + L.outcomes.length + ' outcomes, ' + drawn + ' sections with a drawing');
  }
}
console.log(fails ? fails + ' failed' : 'All lessons pass.');
process.exit(fails ? 1 : 0);
