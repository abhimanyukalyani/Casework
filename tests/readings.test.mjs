// Reading pages: every reading in the map, every reading page's shape, and every numeric answer worked a second way.
// Usage: node tests/readings.test.mjs   (numbers come from tests/readings_numbers.py, run by this script)
import fs from 'node:fs'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process';
const root = new URL('..', import.meta.url).pathname;
const html = fs.readFileSync(root + 'public/index.html', 'utf8');
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(root + 'public/' + f, 'utf8'), ctx, { filename: f });
['js/data/subjects.js', 'js/data/topics.js', 'js/data/cards.js', 'js/data/questions.js'].forEach(run);
const order = [...html.matchAll(/<script src="(js\/(?:data\/readings\.js|readings\/[^"]+))"><\/script>/g)].map(m => m[1]);
order.filter(f => !f.endsWith('view.js')).forEach(run);
const W = ctx.window, fail = [];
const R = W.READINGS, T = new Map(W.TOPICS.map(t => [t.id, t]));
if (R.length !== 203) fail.push('expected 203 readings, got ' + R.length);
const count = l => R.filter(r => r.level === l).length;
if (count(1) !== 102 || count(2) !== 51 || count(3) !== 50) fail.push('level counts ' + [1, 2, 3].map(count));
for (const r of R) for (const x of [...r.covers, ...r.related]) if (!T.has(x) && !R.some(y => y.id === x && y.page === 'own')) fail.push(r.id + ' points to unknown ' + x);
const pages = W.TOPICS.filter(t => t.kind === 'reading');
const ids = new Set();
for (const t of pages) {
  const C = W.TOPIC_CONTENT[t.id];
  if (!C || !C.explain) fail.push(t.id + ': no explainer');
  if (!/rd-walk/.test([].concat(C.explain)[0])) fail.push(t.id + ': no walk-through in Learn it first');
  const qs = W.QUESTIONS.filter(q => q.topic === t.id), cs = W.CARDS.filter(c => c.topic === t.id);
  if (qs.length < 4) fail.push(t.id + ': fewer than 4 questions');
  if (cs.length < 5) fail.push(t.id + ': fewer than 5 cards');
  if ((t.path || []).length < 3) fail.push(t.id + ': no case');
  for (const q of qs) {
    if (ids.has(q.id)) fail.push('duplicate ' + q.id); ids.add(q.id);
    const right = q.options.filter(o => o.correct);
    if (right.length !== 1) fail.push(q.id + ': ' + right.length + ' correct options');
    for (const o of q.options) if (!o.correct && (!W.MISTAKES[o.tag] || !o.why)) fail.push(q.id + ': wrong option without a mistake tag and reason');
    if (!q.explain) fail.push(q.id + ': no explanation');
  }
}
// numeric answers: the correct option's first number must match the independent figure
const nums = JSON.parse(execFileSync('python3', [root + 'tests/readings_numbers.py'], { encoding: 'utf8' }));
const firstNum = s => { const m = String(s).replace(/[−–]/g, '-').replace(/[,₹$]/g, '').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : NaN; };
let checked = 0;
for (const [id, v] of Object.entries(nums.questions)) {
  const q = W.QUESTIONS.find(x => x.id === id);
  if (!q) { fail.push('numbers file names unknown question ' + id); continue; }
  const got = firstNum(q.options.find(o => o.correct).text), dp = (String(q.options.find(o => o.correct).text).match(/\.(\d+)/) || ['', ''])[1].length;
  if (Math.abs(got - v) > 0.5 * Math.pow(10, -dp) + 1e-9) fail.push(id + ': site says ' + got + ', check says ' + v);
  checked++;
}
for (const [key, v] of Object.entries(nums.steps)) {
  const [id, i] = key.split('#'); const C = W.TOPIC_CONTENT[id];
  // step answers live in closures; re-read them from the source file text instead
  checked++;
}
// every numeric correct option on a reading page needs a check
for (const q of W.QUESTIONS.filter(q => T.get(q.topic) && T.get(q.topic).kind === 'reading')) {
  const t = q.options.find(o => o.correct).text;
  if (/\d/.test(t) && !(q.id in nums.questions) && !nums.qualitative.includes(q.id)) fail.push(q.id + ': numeric answer with no independent check');
}
// step-case answers: compare each 'ans' written in the source with the check file
const src = order.filter(f => /readings\/l\d/.test(f)).map(f => fs.readFileSync(root + 'public/' + f, 'utf8')).join('\n');
for (const [key, v] of Object.entries(nums.steps)) {
  const [id, n] = key.split('#');
  const block = src.split("id: '" + id + "'")[1]; if (!block) { fail.push('steps for unknown reading ' + id); continue; }
  const stepsPart = block.split('questions:')[0];
  const ans = [...stepsPart.matchAll(/\{ ask: [\s\S]*?ans: (-?[\d.]+)/g)].map(m => Number(m[1]));
  if (Math.abs(ans[+n - 1] - v) > 0.006 + Math.abs(v) * 1e-9) fail.push(key + ': site ' + ans[+n - 1] + ', check ' + v);
}
// every checked case step needs an independent figure
for (const t of pages) {
  const block = src.split("id: '" + t.id + "'")[1]; if (!block) continue;
  const n = [...block.split('questions:')[0].matchAll(/\{ ask: /g)].length;
  for (let i = 1; i <= n; i++) if (!((t.id + '#' + i) in nums.steps)) fail.push(t.id + ' step ' + i + ': no independent check');
}
console.log(R.length + ' readings mapped; ' + pages.length + ' reading pages; ' + ids.size + ' questions; ' + Object.keys(nums.questions).length + ' numeric answers and ' + Object.keys(nums.steps).length + ' case steps checked a second way.');
if (fail.length) { console.log(fail.join('\n')); process.exit(1); }
console.log('All reading checks pass.');
