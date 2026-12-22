// Logic checks for the study platform: spaced repetition, progress, planner and search. Run: node tests/platform.test.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let fails = 0;
const ok = (name, cond, extra) => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra !== undefined ? ': ' + JSON.stringify(extra) : '')); };

/* a browser-like window with in-memory localStorage */
const mem = {};
const storage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
global.window = { localStorage: storage };
Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true, writable: true });
for (const f of ['data/subjects', 'data/topics', 'data/cards', 'data/questions', 'lib/store']) require('../public/js/' + f + '.js');
const P = require('../public/js/platform/progress.js');
const SRS = require('../public/js/platform/srs.js');
const PL = require('../public/js/platform/planner.js');
const SX = require('../public/js/platform/search.js');
const W = window;
const DAY = 864e5;
const T0 = new Date('2027-01-10T09:00:00').getTime();
const reset = () => { for (const k of Object.keys(mem)) delete mem[k]; W.Store.reset(); P.reset(); };

/* ---------- spaced repetition ---------- */
{
  const h = (d, r, hr = 0) => ({ t: T0 + d * DAY + hr * 3600e3, r });
  let s = SRS.replay([h(0, 'k')]);
  ok('new card known on first sight: box 2, due in 3 days', s.box === 2 && s.due === new Date('2027-01-13T00:00:00').getTime(), s.box);
  s = SRS.replay([h(0, 'm')]);
  ok('missed card: learning box, due now', s.box === 0 && s.due === T0);
  s = SRS.replay([h(0, 'm'), h(0, 'k', 1)]);
  ok('missed then known later that session: box 1, due tomorrow', s.box === 1 && s.due === new Date('2027-01-11T00:00:00').getTime(), s.box);
  s = SRS.replay([h(0, 'k'), h(1, 'k')]);
  ok('known again before due (day 1 of 3): stays in box 2', s.box === 2, s.box);
  s = SRS.replay([h(0, 'k'), h(3, 'k'), h(10, 'k'), h(24, 'k')]);
  ok('known on time three times: box 5, 30-day interval', s.box === 5 && Math.round((s.due - new Date('2027-02-03T00:00:00').getTime()) / DAY) === 30, s.box);
  s = SRS.replay([h(0, 'k'), h(3, 'k'), h(10, 'm')]);
  ok('a miss sends a box-3 card back to learning and counts a lapse', s.box === 0 && s.lapses === 1);
  s = SRS.replay([h(0, 'k'), h(3, 'k'), h(10, 'k')], new Date('2027-01-25T00:00:00').getTime());
  ok('exam date caps the interval: a 14-day card comes back the day before the exam', s.box === 4 && s.due === new Date('2027-01-24T00:00:00').getTime(), new Date(s.due).toDateString());
  s = SRS.replay([h(0, 'k'), h(3, 'k'), h(10, 'k'), h(24, 'k')], new Date('2027-02-10T00:00:00').getTime());
  ok('a 30-day card due after the exam comes back the day before it', s.box === 5 && s.due === new Date('2027-02-09T00:00:00').getTime(), new Date(s.due).toDateString());

  reset();
  const cards = W.CARDS.filter(c => c.level === 1);
  let q = SRS.queue(cards, T0, { newLimit: 10 });
  ok('fresh start: queue is 10 new cards', q.list.length === 10 && q.fresh === 10 && q.review === 0, q.list.length);
  W.Store.record('cards', cards[0].id, false); W.Store.record('cards', cards[1].id, true);
  q = SRS.queue(cards, Date.now(), { newLimit: 10 });
  ok('after 1 miss and 1 known today: miss first, known card gone, 8 new left today', q.list[0].id === cards[0].id && !q.list.some(c => c.id === cards[1].id) && q.fresh === 8, { first: q.list[0].id, fresh: q.fresh });
  ok('forecast counts the missed card today', SRS.forecast(7)[0].count === 1);
  ok('label for a missed card says it comes back this session', /this session/.test(SRS.label(cards[0].id)));
  ok('label for a known card says box 2, in 3 days', /Box 2 · next in 3 days/.test(SRS.label(cards[1].id)), SRS.label(cards[1].id));
}

/* ---------- progress ---------- */
{
  reset();
  const id = 'l1-bond-duration';
  const qs = W.QUESTIONS.filter(q => q.topic === id);
  let s = P.topicStats(id);
  ok('untouched topic is not started', s.status === 'not-started' && !s.tried);
  W.Store.record('qs', qs[0].id, false, 'formula');
  s = P.topicStats(id);
  ok('one wrong answer: tried, needs work, 0% right', s.tried && s.status === 'needs-work' && s.acc === 0);
  qs.forEach(q => { W.Store.record('qs', q.id, true); W.Store.record('qs', q.id, true); });
  W.CARDS.filter(c => c.topic === id).forEach(c => W.Store.record('cards', c.id, true));
  P.markUsed(id);
  s = P.topicStats(id);
  ok('all questions right twice, cards known, tool used: solid', s.status === 'solid', { status: s.status, acc: s.acc, known: s.cKnown });
  ok('accuracy counts every answer: ' + 2 * qs.length + ' of ' + (2 * qs.length + 1), Math.abs(s.acc - 2 * qs.length / (2 * qs.length + 1)) < 1e-9, s.acc);
  const O = P.overview();
  ok('overview rolls up: 1 topic tried at Level I', O.levels[0].tried === 1 && O.all.tried === 1);
  ok('fixed-income subject at Level I shows it', O.levels[0].subjects.find(x => x.id === 'fixed-income').tried === 1);
  ok('mistake tags counted', P.mistakes().formula === 1);
  const st = P.streak();
  ok('streak is 1 day after studying today', st.current === 1 && st.today);
  ok('markUsed is rate-limited to once a minute', P.markUsed(id) === false);
  const ex = P.exportAll();
  ok('export holds both stores', !!ex.data['casework-progress-v1'] && !!ex.data[P.KEY]);
  reset(); P.importAll(ex);
  ok('import restores progress', JSON.parse(mem['casework-progress-v1']).qs[qs[0].id].hits === 2);
  let threw = false; try { P.importAll({ app: 'other' }); } catch (e) { threw = true; }
  ok('import refuses a file that is not ours', threw);
}

/* ---------- planner ---------- */
{
  reset();
  const now = new Date('2027-01-04T10:00:00').getTime();
  let r = PL.build({ level: 2, exam: '2027-05-20', hours: 5 }, now);
  ok('Level II plan builds', r.ok, r.error);
  ok('20 weeks from 4 Jan to 20 May (the last one short)', r.weeks.length === 20 && r.weeks[19].days === 3, r.weeks.length);
  ok('first week starts today', r.weeks[0].start === new Date('2027-01-04T00:00:00').getTime());
  ok('last week ends the day before the exam', r.weeks[r.weeks.length - 1].end === new Date('2027-05-19T00:00:00').getTime());
  ok('every Level II topic is in the plan', new Set(r.weeks.flatMap(w => w.items.filter(i => i.kind === 'learn').map(i => i.id))).size === 23);
  ok('no week goes over its hours', r.weeks.every(w => w.used <= w.cap + 1e-9));
  ok('no piece of a topic is under 30 minutes', r.weeks.every(w => w.items.every(i => i.hours >= 0.5 - 1e-9)), Math.min(...r.weeks.flatMap(w => w.items.map(i => i.hours))));
  ok('two revision weeks at the end', r.summary.reserveWeeks === 2 && r.weeks.slice(-2).every(w => w.revision && w.items.every(i => i.kind === 'revise')));
  const firstArea = r.weeks[0].items[0].area;
  ok('heaviest areas first (12.5% subjects before 7.5% ones)', ['FSA', 'Equity', 'Fixed income', 'Portfolio', 'Ethics'].includes(firstArea), firstArea);
  const hrs = r.weeks.flatMap(w => w.items.filter(i => i.kind === 'learn')).reduce((a, i) => a + i.hours, 0);
  ok('learning hours add up to what the topics need', Math.abs(hrs - r.summary.need) < 1e-6, { hrs, need: r.summary.need });

  /* weakness moves a topic up inside the same exam weight */
  const qs = W.QUESTIONS.filter(q => q.topic === 'l2-pensions');
  qs.forEach(q => W.Store.record('qs', q.id, false, 'input'));
  r = PL.build({ level: 2, exam: '2027-05-20', hours: 5 }, now);
  const order = r.weeks.flatMap(w => w.items.filter(i => i.kind === 'learn').map(i => i.id));
  ok('weak FSA makes FSA the first area', r.weeks[0].items[0].area === 'FSA', r.weeks[0].items[0].area);
  ok('weak topic ranks above an untouched one in the same weight band', PL.candidates(2, null, P.allTopicStats(now)).find(c => c.id === 'l2-pensions').priority > PL.candidates(2, null, P.allTopicStats(now)).find(c => c.id === 'l2-intercorporate').priority);
  ok('topics in one area stay in site order', order.indexOf('l2-intercorporate') < order.indexOf('l2-pensions'));

  /* not enough time: lowest priority dropped, with the hours that would fit */
  r = PL.build({ level: 2, exam: '2027-02-01', hours: 3 }, now);
  ok('tight plan drops topics and says so', r.ok && r.dropped.length > 0 && /won’t fit/.test(r.warnings[0]), r.dropped.length);
  ok('dropped topics are lower priority than every kept one', Math.max(...r.dropped.map(c => c.priority)) <= Math.min(...PL.candidates(2, null, P.allTopicStats(now)).filter(c => !r.dropped.some(d => d.id === c.id)).map(c => c.priority)) + 1e-9);
  ok('suggested hours would fit everything', r.summary.fitHours * 4 >= r.summary.need - 1e-9, r.summary.fitHours);

  /* Level III needs a pathway, and only that pathway's topics appear */
  ok('Level III without a pathway asks for one', !PL.build({ level: 3, exam: '2027-08-20', hours: 6 }, now).ok);
  r = PL.build({ level: 3, exam: '2027-08-20', hours: 6, pathway: 'pmk' }, now);
  const ids = new Set(r.weeks.flatMap(w => w.items.map(i => i.id)));
  ok('private markets pathway: its 4 topics in, other pathways out', ['l3-buyouts', 'l3-private-debt'].every(x => ids.has(x)) && !ids.has('l3-credit-strategies') && !ids.has('l3-ips'));
  ok('Level III core weights sum with pathway to 100%', ['ethics', 'derivatives', 'performance', 'construction', 'allocation', 'pathway'].reduce((a, k) => a + PL.WEIGHTS[3][k], 0) === 100);
  ok('each weight is the midpoint of the published range', [1, 2, 3].every(l => Object.keys(PL.RANGES[l]).filter(k => /\d/.test(PL.RANGES[l][k])).every(k => { const [a, b] = PL.RANGES[l][k].match(/\d+/g).map(Number); return PL.WEIGHTS[l][k] === (a + b) / 2; })));
  ok('past exam date is refused', PL.build({ level: 1, exam: '2026-12-01', hours: 5 }, now).error.includes('passed'));
  ok('every Level III topic maps to an exam area', W.TOPICS.filter(t => t.level === 3).every(t => PL.L3_AREA[t.id]));
  const cal = PL.ics(PL.build({ level: 1, exam: '2027-05-20', hours: 6 }, now), 'https://example.test/#/plan');
  ok('calendar file has a week event and the exam', cal.startsWith('BEGIN:VCALENDAR') && cal.includes('DTSTART;VALUE=DATE:20270104') && cal.includes('SUMMARY:CFA Level I exam'));
  ok('calendar lines are folded to 75 characters', cal.split('\r\n').every(l => l.length <= 75));

  /* daily schedule: only on study days, every planned hour placed, skipped days reshuffle */
  const set = { level: 2, exam: '2027-05-20', hours: 6, days: [0, 2, 4] };
  const rs = PL.build(set, now), ds = PL.schedule(rs, set);
  ok('schedule covers every day to the exam', ds.length === Math.round((PL.parseDay(set.exam) - P.dayStart(now)) / 864e5));
  ok('nothing is planned on days off', ds.filter(d => !d.study).every(d => !d.items.length));
  ok('study days are Mon, Wed and Fri only', ds.filter(d => d.items.length).every(d => [0, 2, 4].includes(d.dow)));
  ok('every planned hour lands on a day', rs.weeks.every(w => Math.abs(ds.filter(d => d.week === w.i).reduce((a, d) => a + d.items.reduce((b, it) => b + it.hours, 0), 0) - w.items.reduce((a, it) => a + it.hours, 0)) < 0.3 || w.unplaced));
  const firstDay = ds.find(d => d.items.length);
  const skipSet = Object.assign({}, set, { skips: { [firstDay.key]: 1 } });
  const ds2 = PL.schedule(PL.build(skipSet, now), skipSet);
  ok('a skipped day gets nothing', !ds2.find(d => d.key === firstDay.key).items.length && ds2.find(d => d.key === firstDay.key).skipped);
  ok('a skipped day’s topic moves to a later day', ds2.some(d => d.t > firstDay.t && d.items.some(it => it.id === firstDay.items[0].id)));
  /* credit from earlier sessions shortens a topic; enough credit finishes it */
  const tId = firstDay.items[0].id, full = PL.topicHours(W.TOPICS.find(t => t.id === tId));
  const partSet = Object.assign({}, set, { credit: { [tId]: { '2000-01-01': full / 2 } } });
  const partHours = PL.build(partSet, now).weeks.flatMap(w => w.items).filter(it => it.id === tId && it.kind === 'learn').reduce((a, it) => a + it.hours, 0);
  ok('half a topic done earlier leaves about half planned', Math.abs(partHours - full / 2) <= 0.25, partHours + ' of ' + full);
  const fullSet = Object.assign({}, set, { credit: { [tId]: { '2000-01-01': full } } });
  ok('a topic fully done earlier is not planned to learn again', !PL.build(fullSet, now).weeks.flatMap(w => w.items).some(it => it.id === tId && it.kind === 'learn'));
  const credToday = Object.assign({}, set, { credit: { [tId]: { [PL.dayKey(now)]: full } } });
  ok('today’s own work does not reshuffle today', PL.build(credToday, now).weeks.flatMap(w => w.items).some(it => it.id === tId && it.kind === 'learn'));
  /* the calendar holds one repeating block, so it never needs editing */
  const blk = PL.icsBlocks(Object.assign({ time: '06:45' }, set), now, 'https://example.test/#/today');
  ok('block calendar repeats on the study days until the day before the exam', blk.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR;UNTIL=20270519T235959'));
  ok('block starts at the chosen time and lasts hours ÷ days', blk.includes('T064500') && blk.includes('T084500') && PL.blockLength(set) === 120);
  ok('block calendar has the exam day and folds lines', blk.includes('DTSTART;VALUE=DATE:20270520') && blk.split('\r\n').every(l => l.length <= 75));
  const g = PL.googleLink(set, now, 'https://example.test/#/today');
  ok('Google Calendar link is a repeating template event', g.startsWith('https://calendar.google.com/calendar/render?action=TEMPLATE&') && decodeURIComponent(g).includes('recur=RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR;UNTIL=20270519'));
}

/* ---------- search ---------- */
{
  SX.init();
  const top = (q, o) => SX.search(q, o).results[0];
  ok('"duration" finds the bond duration topic first', top('duration').d.id === 'l1-bond-duration', top('duration').d.id);
  ok('"wacc" finds the cost of capital topic', SX.search('wacc', { kind: 'topic' }).results.some(r => r.d.id === 'l2-cost-of-capital'));
  ok('"fcff" finds the FCFF topic', SX.search('fcff', { kind: 'topic' }).results[0].d.id === 'l2-fcff-fcfe');
  ok('"level 2 goodwill" only returns Level II', SX.search('level 2 goodwill').results.every(r => r.d.level === 2) && SX.search('level 2 goodwill').results.length > 0);
  ok('every word must match', SX.search('duration zzzqqq').results.length === 0);
  ok('word starts match: "immuni"', SX.search('immuni').results.some(r => r.d.id === 'l3-immunisation'));
  ok('questions are searchable', SX.search('callable', { kind: 'question' }).results.length > 0);
  ok('counts by kind add up', (() => { const s = SX.search('rate'); return s.counts.topic + s.counts.card + s.counts.question === s.results.length; })());
  ok('every question links to a topic with a practice step', W.QUESTIONS.every(q => W.TOPICS.find(t => t.id === q.topic).path.includes('practice')));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  ok('highlight escapes and marks', SX.highlight('Bond <duration> & convexity', ['duration'], esc) === 'Bond &lt;<mark>duration</mark>&gt; &amp; convexity');
}

console.log(fails ? '\n' + fails + ' FAILED' : '\nAll platform checks pass.');
process.exit(fails ? 1 : 0);
