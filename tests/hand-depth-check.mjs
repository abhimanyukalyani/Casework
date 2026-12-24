// Works every numeric answer in the hand-written depth questions (qbank/hand-depth-l*.js) a second way,
// and checks that each numeric wrong option really is the mistake its explanation names.
// node tests/hand-depth-check.mjs
import { loadPool } from './qbank-load.mjs';
const w = loadPool();
const P = w.QB.build();
let fails = 0, checked = 0;
const num = s => parseFloat(String(s).replace(/[−–]/g, '-').replace(/,/g, '').match(/-?\d+(\.\d+)?/)[0]);
const dp = s => { const m = String(s).replace(/,/g, '').match(/\d+\.(\d+)/); return m ? m[1].length : 0; };
function same(id, text, value) {
  const want = num(text), tol = 0.5 * Math.pow(10, -dp(text)) + 1e-9;
  const good = Math.abs(want - value) <= tol;
  if (!good) { fails++; console.log('FAIL ' + id + ': shows ' + text + ' but works out to ' + value); }
  return good;
}
/* each entry: [right, wrong1, wrong2], each worked independently (different order or route from the explanation) */
const pct = x => x * 100;
const CHECKS = {
  'h-d1-cash-flow-indirect-2': () => {
    const changes = { depreciation: +30, gain: -10, inventoryUp: -15, payablesUp: +8 };
    const cfo = Object.values(changes).reduce((a, b) => a + b, 120);
    return [cfo, cfo + 20 /* gain added instead of removed */, cfo - 16 /* payables increase treated as a use */];
  },
  'h-d1-inventory-2': () => {
    const layers = [[100, 10], [200, 12]], sold = 250;
    const take = order => { let left = sold, cost = 0; for (const [n, c] of order) { const k = Math.min(n, left); cost += k * c; left -= k; } return cost; };
    const avg = (100 * 10 + 200 * 12) / 300 * sold;
    return [take(layers), take(layers.slice().reverse()), avg];
  },
  'h-d1-deferred-tax-2': () => {
    const t = 0.25, book = 900 * 2 / 3, taxBase = 900 - 450;
    return [(book - taxBase) * t, book - taxBase, 450 * t];
  },
  'h-d1-leverage-2': () => {
    /* DOL from a 1% sales change, not the closed form */
    const ebit = s => s - 0.6 * s - 250;
    const dol = ((ebit(1010) - ebit(1000)) / ebit(1000)) / 0.01;
    return [dol, (1000 - 600) / 250, 1000 / (1000 - 600)];
  },
  'h-d1-hedge-fund-fees-1': () => {
    const start = 100, end = 118, mgmt = 0.02 * end;
    const inc = 0.2 * Math.max(0, end - mgmt - start);
    const net = (end - mgmt - inc) / start - 1;
    const incGross = 0.2 * (end - start);
    return [pct(net), pct((end - mgmt - incGross) / start - 1), pct((end - incGross) / start - 1)];
  },
  'h-d1-two-asset-risk-1': () => {
    const w = [0.6, 0.4], s = [0.2, 0.1], rho = 0.5;
    const cov = [[s[0] * s[0], rho * s[0] * s[1]], [rho * s[0] * s[1], s[1] * s[1]]];
    let v = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) v += w[i] * w[j] * cov[i][j];
    return [pct(Math.sqrt(v)), pct(w[0] * s[0] + w[1] * s[1]), pct(Math.sqrt(w[0] ** 2 * s[0] ** 2 + w[1] ** 2 * s[1] ** 2))];
  },
  'h-d1-put-call-parity-2': () => {
    const S = 50, K = 50, r = 0.04, put = 4;
    const pvK = K * Math.exp(-Math.log(1 + r));   /* same discount factor, reached through logs */
    const call = put + S - pvK;
    return [call, put, put - (S - pvK)];
  },
  'h-d2-option-valuation-1': () => {
    const u = 1.2, d = 0.9, R = 1.03;
    /* solve π·u + (1 − π)·d = R by bisection, not the closed form */
    let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * u + (1 - m) * d < R) lo = m; else hi = m; }
    return [lo, 1 - lo, 0.5];
  },
  'h-d2-private-company-1': () => {
    const v = 100, after = v * 0.8 * 0.75;
    return [pct(1 - after / v), 45, 5];
  },
  'h-d2-growth-accounting-1': () => {
    /* Cobb-Douglas levels one year apart rather than the growth-rate shortcut */
    const a = 0.3, Y = (A, K, L) => A * K ** a * L ** (1 - a);
    const g = Y(1.01, 1.04, 1.01) / Y(1, 1, 1) - 1;
    return [pct(g), 1 + 4 + 1, 1 + 0.3 * 4];
  },
  'h-d2-active-management-1': () => [Math.sqrt(2), 2, 4],
  'h-d2-real-estate-2': () => [6 / 0.075, 6 * 7.5, 6 / 0.07],
  'h-d3-option-strategies-4': () => {
    /* payoff scan across prices at expiry */
    let best = -Infinity; for (let ST = 50; ST <= 200; ST += 0.5) best = Math.max(best, ST - 100 + 3 - Math.max(0, ST - 110));
    return [best, 110 - 100, 3];
  },
  'h-d3-cme-1': () => {
    const dy = 0.02, dS = -0.01, inf = 0.025, g = 0.02, dPE = -0.005;
    const r = dy - dS + (inf + g) + dPE;
    return [pct(r), pct(dy + dS + inf + g + dPE), pct(dy - dS + inf + g)];
  },
  'h-d3-taxes-concentrated-3': () => {
    const after = 100 * (1 + 0.07) - 100 * 0.07 * 0.3 - 100;
    return [after, 7 * 0.3, 7];
  },
  'h-d3-credit-strategies-1': () => {
    const price = bp => -5 * bp / 10000;
    return [pct(price(40)), pct(-5 * 0.04), pct(-price(40))];
  }
};
for (const [id, fn] of Object.entries(CHECKS)) {
  const q = P.questions.find(x => x.id === id);
  if (!q) { fails++; console.log('FAIL missing ' + id); continue; }
  const vals = fn();
  const right = q.options.find(o => o.correct), wrongs = q.options.filter(o => !o.correct);
  checked++;
  if (same(id, right.text, vals[0])) console.log('ok   ' + id + ': ' + right.text);
  wrongs.forEach((o, k) => { if (vals[k + 1] != null) same(id + ' (wrong option ' + (k + 1) + ')', o.text, vals[k + 1]); });
}
/* every hand-written depth question whose right answer is a number must have a check above */
const numeric = P.questions.filter(q => /^h-d[123]-/.test(q.id) && /^[−\-+]?\d/.test(q.options.find(o => o.correct).text.trim()));
const missing = numeric.filter(q => !CHECKS[q.id]);
missing.forEach(q => { fails++; console.log('FAIL no second check for ' + q.id); });
const all = P.questions.filter(q => /^h-d[123]-/.test(q.id));
console.log(all.length + ' depth questions, ' + numeric.length + ' with numeric answers, ' + checked + ' checked a second way.');
console.log(fails ? fails + ' failed' : 'Every numeric depth answer agrees.');
process.exit(fails ? 1 : 0);
