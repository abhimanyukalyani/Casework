// Hand-checked numbers behind every calculator and worked answer. Run: node tests/fi.test.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const FI = require('../public/js/lib/fi.js');
let fails = 0;
const near = (name, got, want, tol = 0.00005) => { const ok = Math.abs(got - want) <= tol; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + got.toFixed(6) + ' (want ' + want + ')'); };
// Bond duration topic
const r = FI.risk(100, 0.05, 10, 1, 0.06);
near('10y 5% bond at 6%: price', r.price, 92.6399, 0.0001);
near('Macaulay duration', r.macaulay, 8.0225, 0.0001);
near('Modified duration', r.modified, 7.5684, 0.0001);
near('Convexity', r.convexity, 72.57, 0.01);
near('Plan example: ModDur 7, conv 60, +1%', FI.estimate(7, 60, 0.01).total, -0.067, 1e-9);
near('Case: estimate for +75bp', FI.estimate(r.modified, r.convexity, 0.0075).total, -0.05472, 0.00001);
near('Case: actual for +75bp', FI.price(100, .05, 10, 1, .0675) / r.price - 1, -0.05478, 0.00001);
near('Q1: ModDur 5.2, conv 40, -50bp', FI.estimate(5.2, 40, -0.005).total, 0.0265, 1e-9);
near('Q2: 3y 4% annual at 5%', FI.price(100, .04, 3, 1, .05), 97.2768, 0.0001);
near('Q2 distractor: semiannual', FI.price(100, .04, 3, 2, .05), 97.2459, 0.0001);
// Spot, forward, par topic
const z = FI.bootstrap([.02, .03, .04]);
near('z2 from par 2%, 3%', z[1], 0.030152, 0.000001);
near('z3', z[2], 0.040550, 0.000001);
near('1y1y forward', FI.forward(z, 1, 2), 0.040405, 0.000001);
near('Q2: 1y1y from 3% and 4%', 1.04 ** 2 / 1.03 - 1, 0.0501, 0.00001);
const p3 = FI.priceWithSpots(100, .05, z);
near('3y 5% bond with spots', p3, 102.8103, 0.0001);
near('its YTM', FI.yieldFromPrice(100, .05, 3, 1, p3), 0.039876, 0.000001);
near('par bond reprices at 100', FI.priceWithSpots(100, .04, z), 100, 1e-6);
// Rate tree topic
const tree = FI.calibrateTree([.03, .035, .04], 0.15);
near('tree root', tree[0][0], 0.03, 1e-6);
near('tree year-2 low', tree[2][0], 0.036851, 0.000001);
near('tree year-2 middle', tree[2][1], 0.049744, 0.000001);
near('adjacent node ratio = e^(2σ)', tree[1][1] / tree[1][0], Math.exp(0.3), 1e-9);
const straight = FI.valueBond(tree, 5, 100, null).value;
near('straight bond on tree = spot price', straight, FI.priceWithSpots(100, .05, FI.bootstrap([.03, .035, .04])), 1e-6);
near('straight bond', straight, 102.7925, 0.0001);
near('callable at 100', FI.valueBond(tree, 5, 100, { type: 'call', price: 100 }).value, 101.7441, 0.0001);
near('callable at 25% vol', FI.valueBond(FI.calibrateTree([.03, .035, .04], 0.25), 5, 100, { type: 'call', price: 100 }).value, 101.3076, 0.0001);
console.log(fails ? fails + ' FAILED' : 'All checks pass.');
process.exit(fails ? 1 : 0);
