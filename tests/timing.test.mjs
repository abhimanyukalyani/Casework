// Checks the per-question clock and the pace judgement (js/qbank/timing.js). node tests/timing.test.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { loadPool } from './qbank-load.mjs';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const w = loadPool(); w.addEventListener = () => {};
vm.runInNewContext(readFileSync(new URL('../public/js/qbank/timing.js', import.meta.url), 'utf8'), { window: w });
const T = w.Timing, P = w.QB.build();
{ /* the clock, with a pretend document and time */
  let t = 0; const L = {}; const doc = { visibilityState: 'visible', addEventListener: (e, f) => { L[e] = f; }, removeEventListener: e => { delete L[e]; } };
  const got = {}; const c = T.clock((k, s) => { got[k] = (got[k] || 0) + s; }, { now: () => t * 1000, doc });
  c.on('a'); t = 50; c.on('b'); t = 80; c.on('a'); t = 90; c.tick();
  ok(got.a === 60 && got.b === 30, 'time goes to the question on screen, and adds up on a second visit');
  doc.visibilityState = 'hidden'; L.visibilitychange(); t = 400; doc.visibilityState = 'visible'; L.visibilitychange(); t = 410; c.tick();
  ok(got.a === 70, 'time in another tab does not count');
  t = 410 + 5000; c.tick(); const a1 = got.a; t += 100; L.pointerdown(); t += 5; c.tick();
  ok(a1 <= 70 + 600 && got.a - a1 === 5, 'a walk away stops counting after ten minutes, and a touch starts it again');
  c.on(null); t += 60; c.tick(); ok(got.a - a1 === 5, 'no question, no time'); c.stop(); ok(!Object.keys(L).length, 'stop removes its listeners');
}
ok(T.paceOf(1) === 90 && T.paceOf(2) === 180 && T.paceOf(3) === 180 && T.paceOf(3, 4) === 240, 'pace: 90 s, 3 min, 3 min, and a minute a point for essays');
{ /* Level I: judged question by question */
  const q = P.questions.filter(x => x.level === 1 && !x.set).slice(0, 3), s = { level: 1, items: q.map(x => ({ q: x.id })), answers: { [q[0].id]: 0, [q[1].id]: 0 }, cr: {}, times: { [q[0].id]: 60, [q[1].id]: 200, [q[2].id]: 5 } };
  const R = T.session(s, P);
  ok(R.units.length === 2 && R.slow === 1 && R.rows[1].slow && !R.rows[0].slow, 'one of two answered questions is slow; a skipped one is left out');
  ok(/1 of 2 questions ran past exam pace/.test(T.resultsHtml(s, P)) && /2 min 10 s/.test(T.resultsHtml(s, P)), 'results say how many and the average');
  ok(T.resultsHtml(Object.assign({}, s, { times: undefined }), P) === '', 'an older session with no times shows nothing');
}
{ /* Level II: judged by case */
  const set = P.sets.find(x => x.level === 2 && x.qids.length === 4), times = {}, answers = {};
  set.qids.forEach((id, i) => { times[id] = i ? 100 : 400; answers[id] = 0; });
  const s = { level: 2, items: set.qids.map((q, sj) => ({ q, set: set.id, si: 0, sj, sn: 4 })), answers, cr: {}, times };
  let R = T.session(s, P); ok(R.slow === 0 && R.pace === 720 && R.secs === 700, 'a long first question that includes reading the case is not slow when the case is within 12 minutes');
  times[set.qids[3]] = 200; R = T.session(s, P); ok(R.slow === 1 && R.rows.every(r => r.slow), 'the case is slow when it runs past 12 minutes in all');
}
{ /* Level III essays */
  const set = P.sets.find(x => x.level === 3 && (x.cr || []).length > 1), s = { level: 3, items: set.cr.map((c, i) => ({ cr: set.id, i, si: 0, sj: i, sn: set.cr.length })), answers: {}, cr: {}, times: {} };
  set.cr.forEach((c, i) => { s.cr['cr:' + set.id + ':' + i] = 'x'; s.times['cr:' + set.id + ':' + i] = 60; });
  const R = T.session(s, P); ok(R.pace === set.cr.reduce((a, c) => a + c.points, 0) * 60, 'an essay set gets a minute a point');
}
{ /* the shared store */
  const mem = {}; const box = { window: {}, localStorage: { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = v; } } };
  vm.runInNewContext(readFileSync(new URL('../public/js/lib/store.js', import.meta.url), 'utf8'), box); const S = box.window.Store;
  const qs = P.questions.filter(x => x.level === 1 && !x.set); const tid = qs[0].topic, mine = qs.filter(x => x.topic === tid).slice(0, 5);
  mine.forEach(q => S.record('qs', q.pageId || q.id, true, null, 120.4)); S.record('qs', 'z', false, 'x');
  ok(S.get('qs', mine[0].pageId || mine[0].id).history[0].s === 120 && !('s' in S.get('qs', 'z').history[0]), 'the time is saved with the answer, and left out when there is none');
  const O = T.overall(1, P.questions, S); ok(O.n === 5 && O.topics.length === 1 && O.topics[0].slow, 'timed answers add up by topic across sessions');
}
console.log(fails ? fails + ' failed' : 'Timing checks pass.'); process.exit(fails ? 1 : 0);
