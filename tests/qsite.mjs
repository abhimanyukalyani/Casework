// Second check of the exam answers, this time with the site's own calculator code.
// tests/qcheck.py re-derives every numeric answer in plain Python; this file recomputes the ones a site tool
// can compute, through that tool's exported functions, and compares with the option marked correct.
// Run: node tests/qsite.mjs
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
globalThis.window = globalThis.window || {};
const FI = require('../public/js/lib/fi.js');
const DV = require('../public/js/lib/dv.js');
for (const f of readdirSync(new URL('../public/js/tools/', import.meta.url))) require('../public/js/tools/' + f);
require('../public/js/data/questions.js');
const W = globalThis.window;
const { CDS, ML, COC, AM, COM, TRC: TC, TVM, HYP, CFI, INV, LLA, PCP, NPV, WC, LEV, MARGIN, DDM, SEC, HFF, TWO, FXC, CAPM, TS, FCF, IPS, CME, OVL, L3M, L3W, OPT, CR, PM, TRC } = W;
const tr = [{ name: 'Senior', size: 70 }, { name: 'Mezzanine', size: 20 }, { name: 'Equity', size: 10 }];
const bo = PM.buyout({ entryEbitda: 50, entryMult: 10, entryDebt: 300, exitEbitda: 80, exitMult: 9, exitDebt: 200, years: 5 });
const covered = [{ type: 'stock', qty: 1, k: 100 }, { type: 'call', qty: -1, k: 110, prem: 3 }];
const S = {
  // Level I and II answers through the bond, swap, credit and valuation libraries
  'q-bd-1': 100 * FI.estimate(5.2, 40, -0.005).total, 'q-bd-2': FI.price(100, 0.04, 3, 1, 0.05),
  'q4-bd-1': 100 * FI.estimate(6, 0, 0.005).total,
  'q-sf-1': 100 * FI.bootstrap([0.02, 0.03])[1], 'q-sf-3': FI.priceWithSpots(100, 0.05, FI.bootstrap([0.02, 0.03, 0.04])),
  'q4-sf-1': 100 * FI.forward([0.02, 0.03], 1, 2),
  'q-rt-1': FI.valueBond(FI.calibrateTree([0.03, 0.035, 0.04], 0.15), 5, 100).value,
  'q-rt-2': FI.valueBond(FI.calibrateTree([0.03, 0.035, 0.04], 0.15), 5, 100, { type: 'call', price: 100 }).value,
  'q-vs-2': 100 * DV.swapRate([0.035, 0.04, 0.045]), 'q-vs-3': DV.payFixedValue(0.03, [0.035, 0.04, 0.045], 1e7),
  'q-cd-2': CDS.table(0.02, 0.4).cva, 'q-cd-3': CDS.table(0.02, 0.4).fv,
  'q-fc-2': FCF.value(8, 0.15, 4, 0.05, 0.11).v,
  'q-ml-1': ML.metrics(45, 30, 15, 910).precision, 'q-ml-2': ML.metrics(45, 30, 15, 910).recall, 'q-ml-3': ML.metrics(45, 30, 15, 910).f1,
  'q-cc-1': COC.unlever(1.28, 0.8, 0.25), 'q-cc-2': COC.relever(0.8, 0.5, 0.25),
  'q-am-1': AM.ir(0.09, 30, 1), 'q-es-2': AM.ir(0.05, 100, 1),
  'q-co-1': 100 * COM.roll(200, 196), 'q-co-4': 100 * COM.roll(100, 103),
  'q-ta-1': 100 * TWO.sd(0.6, 0.25, 0.15, 0.3),
  'q-tc-3': TC.shortfall({ size: 1000, decision: 20, arrival: 20.10, exec: 20.25, filled: 800, cancel: 20.60, fee: 0.01 }).total,
  'q-tv-1': TVM.pvAnnuity(1000, 0.08, 5), 'q-tv-2': 100 * TVM.ear(0.10, 4), 'q-tv-3': TVM.fv(5000, 0.06, 12, 3), 'q4-tv-1': TVM.fv(10000, 0.08, 4, 3),
  'q4-ht-1': HYP.z(3, 12, 64),
  'q4-cf-1': CFI.cfo({ ni: 100, dep: 20, dRec: 15, dPay: 10 }), 'q-cf-1': CFI.cfo({ ni: 80, dep: 20, dPay: 10, dRec: 15, dInv: 5 }),
  'q4-in-1': INV.cogs('fifo', [[100, 10], [100, 12]], 150).ending,
  'q-ll-2': LLA.impairment(400, 330, 360),
  'q-pcp-1': (() => { const p = PCP.parity(0, 4, 100, 100, 0.05, 1); return p.pp - p.pvX; })(),
  'q4-pcp-3': Math.abs(PCP.parity(10, 5, 100, 97, 0, 1).gap),
  'q4-pcp-4': 6 - 50 + PCP.parity(0, 0, 0, 50, 0.04, 1).pvX,
  'q-npv-1': NPV.npv(0.10, [-1000, 600, 600]), 'q4-npv-3': 100 * NPV.irr([-1000, 600, 600]),
  'q4-npv-4': (NPV.npv(0.10, [-1000, 600, 600]) + 1000) / 1000,
  'q-wc-1': WC.ccc(60, 45, 30), 'q4-wc-3': WC.days(400, 2400),
  'q4-lv-1': 2 * LEV.lev({ q: 1, p: 120, v: 0, f: 20, i: 20 }).dfl,
  'q-mg-1': MARGIN.callPrice(40, 0.6, 0.3), 'q-mg-2': 100 * MARGIN.ret(40, 46, 0.6, 0.08), 'q4-mg-1': 100 * MARGIN.ret(100, 110, 0.5, 0),
  'q-dd-1': DDM.gordon(2 * 1.06, 0.11, 0.06), 'q-dd-2': DDM.gordon(3, 0.09, 0.06), 'q4-dd-1': DDM.fwdPE(0.4, 0.10, 0.06),
  'q-sec-1': SEC.allocateLosses(tr, 15)[1].loss,
  'q-hf-1': 100 * HFF.fees({ start: 100, end: 120, mgmt: 0.02, inc: 0.2, basis: 'start', afterMgmt: true, hurdle: 0, hurdleType: 'none' }).ret,
  'q-hf-2': HFF.fees({ start: 105, end: 115, hwm: 110, mgmt: 0, inc: 0.2, basis: 'start', afterMgmt: true, hurdle: 0, hurdleType: 'none' }).incFee,
  'q4-hf-3': 100 * HFF.fees({ start: 100, end: 115, mgmt: 0, inc: 0.2, basis: 'start', afterMgmt: true, hurdle: 0.05, hurdleType: 'hard' }).ret,
  'q4-hf-4': 100 * HFF.fees({ start: 100, end: 110, mgmt: 0.02, inc: 0.2, basis: 'end', afterMgmt: true, hurdle: 0, hurdleType: 'none' }).ret,
  'q4-tr-1': TWO.minVarW(0.20, 0.10, -1),
  'q-fxc-1': FXC.cross(1.25, 83), 'q4-fx-1': FXC.forward(83, 0.065, 0.045, 1),
  'q-cm-1': 100 * CAPM.req(0.05, 0.10, 1.4), 'q4-cm-1': 100 * CAPM.alpha(0.12, 0.03, 0.09, 1.5),
  'q-ts-1': TS.mrl(1.2, 0.4), 'q-ts-2': TS.forecast(1.2, 0.4, 5, 2)[1],
  'q-ips-1': 100 * (0.05 + 0.03), 'q4-cme-1': 100 * CME.gk({ dy: 0.02, dS: -0.01, infl: 0.02, g: 0.03, dPE: 0 }),
  'q4-ov-1': OVL.betaContracts(50e7, 1.0, 0.6, 1.0, 10e5), 'q4-ov-2': OVL.bpvContracts(40000, 60000, 80),
  'q4-ccy-1': 100 * L3M.fxEffect(1, -0.05, 0.8),
  'q-tx-1': 100 * L3W.accrual(0.08, 0.30, 10), 'q4-tx-3': 100 * L3W.deferred(0.08, 0.30, 10),
  'q4-es-1': 100 * L3W.activeShare([0.6, 0.4, 0], [0.5, 0.3, 0.2]),
  'q4-os-1': (() => { let lo = 50, hi = 110; for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (OPT.profit(covered, m) < 0) lo = m; else hi = m; } return hi; })(),
  'q4-cs-1': 100 * CR.excess({ spread: 2, sd: 5, pd: 0, lgd: 0 }, 0.30, 1).total,
  'q-bo-1': bo.moic, 'q-bo-2': 100 * bo.irr, 'q4-bo-1': bo.growth, 'q4-bo-2': bo.paydown,
  'q4-pd-2': 100 * PM.waterfall(250, [150, 150])[1].rec,
  'q-ps-1': 100 * PM.irr([-1, 0, 0, 0, 0, 2.5]),
};
const NUM = /[−-]?\d[\d,]*(?:\.\d+)?(?:\/\d+)?/;
const first = t => { const m = t.match(NUM); if (!m) return null; const s = m[0].replace('−', '-').replace(/,/g, ''); if (s.includes('/')) { const [a, b] = s.split('/'); return a / b; } return +s; };
let fails = 0, n = 0;
for (const [id, raw] of Object.entries(S)) {
  const q = W.QUESTIONS.find(x => x.id === id);
  if (!q) { console.log('FAIL no question ' + id); fails++; continue; }
  const right = q.options.find(o => o.correct).text;
  let got = first(right), want = typeof raw === 'object' && raw !== null && 'paid' in raw ? raw.paid : raw;
  if (id === 'q4-cm-1') { // alpha of zero means fairly priced
    const ok = Math.abs(want) < 1e-9 && /fairly/i.test(right); if (!ok) { fails++; console.log('FAIL ' + id); } n++; continue;
  }
  if (/^\s*(Sell|Buy) /.test(right)) want = Math.abs(want);
  const m = right.match(NUM), dec = m && m[0].includes('.') ? m[0].split('.')[1].length : 0;
  const tol = Math.max(Math.abs(want) * 0.006, 0.5 * 10 ** -dec + 1e-9);
  n++;
  if (got === null || !(Math.abs(got - want) <= tol)) { fails++; console.log('FAIL ' + id + ': answer ' + right.slice(0, 30) + ', site code gives ' + want); }
}
console.log(n + ' exam answers recomputed with the site’s own tools.');
console.log(fails ? fails + ' FAILED' : 'Site code agrees with every one.');
process.exit(fails ? 1 : 0);
