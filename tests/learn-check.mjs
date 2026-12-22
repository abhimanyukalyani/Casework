// Learn it first: every topic has teaching, and every number in the worked walk-throughs is worked again here.
// node tests/learn-check.mjs
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} };
ctx.window.window = ctx.window;
vm.createContext(ctx);
for (const f of ['public/js/data/subjects.js', 'public/js/data/topics.js', 'public/js/data/learn-l1.js', 'public/js/data/learn-l2.js', 'public/js/data/learn-l3.js'])
  if (existsSync(f)) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const W = ctx.window, TOPICS = W.TOPICS.filter(t => t.kind !== 'reading'), LEARN = W.LEARN || {};
let fails = 0, nums = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL ' + m); fails++; } };
const only = process.argv[2];
for (const t of TOPICS) {
  if (only && !t.id.startsWith(only)) continue;
  const L = LEARN[t.id];
  ok(L, t.id + ': has a Learn it first section');
  if (!L) continue;
  ok(Array.isArray(L.idea) && L.idea.length >= 2 && L.everyday && L.steps.length >= 2 && L.traps.length >= 2, t.id + ': has the idea, an everyday example, steps and traps');
  const words = [L.idea.join(' '), L.everyday, L.setup || '', L.steps.join(' '), L.result || '', L.traps.join(' ')].join(' ');
  ok(!/<[a-z]/i.test(words), t.id + ': no markup in the text');
  ok(/[—–]/.test(words) === false, t.id + ': no dashes in the text');
  for (const [id] of L.links || []) ok(W.TOPICS.some(x => x.id === id), t.id + ': links to a real topic (' + id + ')');
  const text = [L.setup || '', L.steps.join(' '), L.result || ''].join(' ');
  for (const [expr, shown] of L.checks || []) {
    nums++;
    const v = Function('return (' + expr + ')')();
    const clean = shown.replace(/,/g, '').replace('−', '-');
    const dp = (clean.split('.')[1] || '').length;
    const got = Number(v).toFixed(dp);
    ok(Math.abs(Number(got) - Number(clean)) < 1e-9, t.id + ': ' + expr + ' gives ' + got + ', the text says ' + shown);
    ok(text.includes(shown), t.id + ': the number ' + shown + ' appears in the walk-through');
  }
}
console.log(fails ? fails + ' failed' : 'Learn it first: ' + Object.keys(LEARN).length + ' topics, ' + nums + ' numbers worked again, all agree.');
process.exit(fails ? 1 : 0);
