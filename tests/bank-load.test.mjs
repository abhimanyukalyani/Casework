// The written bank loads on demand: three files fetched once, the pool rebuilt, and the count shown beforehand is the count that arrives.
// node tests/bank-load.test.mjs
import { readFileSync } from 'node:fs'; import vm from 'node:vm'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const files = [...readFileSync(join(pub, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(f => /data\/|readings\/|qbank\/(?!qbank|timing)/.test(f));
async function page(blocked) {
  const got = [], box = { getItem: () => null, setItem() {}, removeItem() {} };
  const ctx = { console, setTimeout, localStorage: box, FORMATS: {}, addEventListener() {}, document: { addEventListener() {}, querySelector: () => null, createElement: () => ({}),
    head: { appendChild: s => setTimeout(() => { got.push(s.src); if (blocked && blocked.test(s.src)) return s.onerror(); vm.runInContext(readFileSync(join(pub, s.src), 'utf8'), ctx); s.onload(); }) } } };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of files) vm.runInContext(readFileSync(join(pub, f), 'utf8'), ctx, { filename: f });
  return { W: ctx, got };
}
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
{ const { W, got } = await page(), QB = W.QB, told = QB.counts(), before = QB.build().questions.length;
  ok(!QB.bankReady() && !files.some(f => /bank-l\d/.test(f)), 'nothing from the written bank loads with the page');
  await Promise.all([QB.loadBank(), QB.loadBank()]); const P = QB.build();
  ok(QB.bankReady() && got.length === 3, 'asked for twice, fetched once: ' + got.join(', '));
  ok(P.questions.length > before, 'the pool grows from ' + before + ' to ' + P.questions.length);
  for (const l of [1, 2, 3]) { const n = QB.different(P.questions.filter(q => q.level === l)), s = new Set(P.sets.filter(x => x.level === l).map(x => x.fam || x.id)).size;
    ok(n === told.level[l], 'Level ' + l + ' count shown (' + told.level[l] + ') is the count of different questions (' + n + ')'); ok(s === told.setLevel[l], 'Level ' + l + ' cases shown (' + told.setLevel[l] + ') are the cases there (' + s + ')'); }
}
{ const { W } = await page(/bank-l2/); await W.QB.loadBank(); ok(W.QB.bankReady() && W.QB.build().questions.length > 0, 'one file blocked: the rest of the bank still works'); }
process.exit(bad ? 1 : 0);
