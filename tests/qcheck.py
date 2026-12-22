"""Independent check of every numeric exam-question answer.

Each value below is worked out again in Python from the question's own inputs, without the site's code.
The script reads the questions from public/js/data/questions.js (through Node), takes the first number in
the option marked correct and compares. Any question whose right answer starts with a number and has no
entry here fails, so new questions cannot slip through unchecked.

Run: python3 tests/qcheck.py
"""
import json, math, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.QUESTIONS))"
Q = json.loads(subprocess.check_output(['node', '-e', js, str(ROOT / 'public/js/data/questions.js')]))

def irr2(c0, c1, c2):
    lo, hi = 0.0, 1.0
    for _ in range(200):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if c1 / (1 + m) + c2 / (1 + m) ** 2 > c0 else (lo, m)
    return m

def tree():
    par, s, levels = [0.03, 0.035, 0.04], 0.15, [[0.03]]
    def price(lv, cpn, n, call=None):
        vals = [100.0] * (n + 1)
        for t in range(n - 1, -1, -1):
            new = []
            for i, r in enumerate(lv[t]):
                pv = 0.5 * ((vals[i] + cpn) + (vals[i + 1] + cpn)) / (1 + r)
                new.append(min(pv, call) if call is not None and t > 0 else pv)
            vals = new
        return vals[0]
    for n in (2, 3):
        lo, hi = 1e-4, 0.2
        for _ in range(200):
            m = (lo + hi) / 2
            lv = levels + [[m * math.exp(2 * s * k) for k in range(n)]]
            lo, hi = (m, hi) if price(lv, par[n - 1] * 100, n) > 100 else (lo, m)
        levels.append([m * math.exp(2 * s * k) for k in range(n)])
    return price(levels, 5, 3), price(levels, 5, 3, call=100), levels[2][1]

straight, callable_, mid_node = tree()
z2 = (103 / (100 - 3 / 1.02)) ** 0.5 - 1
z3 = (104 / (100 - 4 / 1.02 - 4 / (1 + z2) ** 2)) ** (1 / 3) - 1
P7 = 1e6 / 1.05 ** 7
cva = sum(sum(cf / 1.03 ** (k - t) for k, cf in [(1, 5), (2, 5), (3, 105)] if k >= t) * 0.6 * 0.02 * 0.98 ** (t - 1) / 1.03 ** t for t in (1, 2, 3))
rf_bond = 5 / 1.03 + 5 / 1.03 ** 2 + 105 / 1.03 ** 3

V = {
  # Level I
  'q-bd-1': 100 * (5.2 * 0.005 + 0.5 * 40 * 0.005 ** 2), 'q-bd-2': 4 / 1.05 + 4 / 1.05 ** 2 + 104 / 1.05 ** 3,
  'q-sf-1': 100 * z2, 'q-sf-2': 100 * (1.04 ** 2 / 1.03 - 1), 'q-sf-3': 5 / 1.02 + 5 / (1 + z2) ** 2 + 105 / (1 + z3) ** 3,
  'q-fw-1': 80 * 1.05, 'q-fw-3': (50 - 2) * 1.04,
  'q-cm-1': 5 + 1.4 * 5, 'q-ta-1': 100 * math.sqrt(0.6**2 * 0.25**2 + 0.4**2 * 0.15**2 + 2 * 0.6 * 0.4 * 0.3 * 0.25 * 0.15),
  'q-lv-1': 200000 / 80000, 'q-lv-2': 100 * 2.5 * (80000 / 50000) * 0.05,
  'q-mg-1': 40 * 0.4 / 0.7, 'q-mg-2': 100 * (46 - 40 - 16 * 0.08) / 24, 'q-mg-3': 1 / 0.4,
  'q-dd-1': 2 * 1.06 / 0.05, 'q-dd-2': 3 / 0.03,
  'q-fxc-1': 1.25 * 83, 'q-fxc-2': 1.1 + 45 / 10000,
  'q-iv-1': 300 * 6 + 100 * 5, 'q-iv-2': 100 * 6, 'q-cf-1': 80 + 20 + 10 - 15 - 5, 'q-ll-2': 400 - max(330, 360),
  'q-tv-1': 1000 * (1 - 1.08 ** -5) / 0.08, 'q-tv-2': 100 * (1.025 ** 4 - 1), 'q-tv-3': 5000 * (1 + 0.005) ** 36,
  'q-ht-1': 0.6 / (4 / 6),
  'q-pcp-1': 100 + 4 - 100 / 1.05, 'q-npv-1': 600 / 1.1 + 600 / 1.21 - 1000, 'q-wc-1': 45 + 60 - 30,
  'q-wc-2': 100 * ((1 + 2 / 98) ** (365 / 20) - 1), 'q-sec-1': 15 - 10, 'q-hf-1': 100 * (20 - 2 - 0.2 * 18) / 100, 'q-hf-2': 0.2 * (115 - 110),
  'q4-tv-1': 10000 * 1.02 ** 12, 'q4-ht-1': 3 / (12 / math.sqrt(64)), 'q4-cf-1': 100 + 20 - 15 + 10, 'q4-in-1': 50 * 12,
  'q4-la-1': 100000 * 2 / 5, 'q4-dt-3': 100 * 0.20, 'q4-dt-4': 80 + 10 - 4, 'q4-bd-1': -6 * 0.005 * 100,
  'q4-sf-1': 100 * (1.03 ** 2 / 1.02 - 1), 'q4-fp-1': 50 * 1.04 ** 0.5, 'q4-pcp-3': (10 + 97) - (100 + 5),
  'q4-pcp-4': 6 - 50 + 50 / 1.04, 'q4-fx-1': 83 * 1.065 / 1.045, 'q4-npv-3': 100 * irr2(1000, 600, 600),
  'q4-npv-4': (600 / 1.1 + 600 / 1.21) / 1000, 'q4-wc-3': 365 / (2400 / 400), 'q4-wc-4': 100 * ((100 / 98.8) ** (365 / 90) - 1),
  'q4-lv-1': 2 * 100 / (100 - 20), 'q4-mg-1': 100 * 10 / 50, 'q4-dd-1': 0.4 / (0.10 - 0.06), 'q4-sec-3': 100 * (20 + 10) / 100,
  'q4-sec-4': 7 - 5 - 0.5, 'q4-hf-3': 15 - 0.2 * (15 - 5), 'q4-hf-4': 100 * (110 - 2.2 - 0.2 * (110 - 2.2 - 100) - 100) / 100,
  'q4-tr-1': 10 / (20 + 10),
  # Level II
  'q-rt-1': straight, 'q-rt-2': callable_, 'q-rt-3': 105 / (1 + mid_node),  # read after the '=' in the answer
  'q-vs-1': 104 - 105 / 1.05 ** 0.5,
  'q-vs-2': 100 * (1 - 1 / 1.045 ** 3) / (1 / 1.035 + 1 / 1.04 ** 2 + 1 / 1.045 ** 3),
  'q-vs-3': (0.044706 - 0.03) * (1 / 1.035 + 1 / 1.04 ** 2 + 1 / 1.045 ** 3) * 1e7,
  'q-ov-1': 1000 * 0.6, 'q-ov-2': 1000 * 0.7 - 600, 'q-ov-3': 0.6 - 1,
  'q-fc-1': 10 + 3 + 2 * 0.75 - 4.5 - 1, 'q-fc-4': (10 + 3 + 2 * 0.75 - 4.5 - 1) - 2 * 0.75 + 0.5, 'q-fc-2': sum(8 * 1.15 ** k / 1.11 ** k for k in range(1, 5)) + 8 * 1.15 ** 4 * 1.05 / 0.06 / 1.11 ** 4,
  'q-ri-1': 0.15 * 20 - 0.10 * 20, 'q-ri-2': 20 + 1 / (0.10 - 0.4 * 0.15), 'q-ri-4': 20,
  'q-rg-3': 1 / (1 - 0.9), 'q-rg-4': 1 - 0.4 * 39 / 36,
  'q-fx-1': 200 * (1.08 - 1.2) + 115 * (1.08 - 1.14), 'q-fx-2': -250 * (1.08 - 1.2) + 160 * (1.08 - 1.14), 'q-fx-3': 1.2, 'q-fx-4': 115 * 1.14,
  'q-pe-1': 1000 + 40 + 0.05 * 1000 - 60 + 20, 'q-pe-2': 40 + 5, 'q-pe-3': 40 + 50 - 72,
  'q-ic-1': 0.3 * 150 - 6, 'q-ic-2': 330 + 39 - 0.3 * 50, 'q-ic-3': 900 + 225 - 1000, 'q-ic-4': (150 - 200 / 10) * 0.2,
  'q-cd-1': 100 * 0.02 * 0.98, 'q-cd-2': cva, 'q-cd-3': rf_bond - cva, 'q-cd-4': (0.0124 - 0.01) * 4.5 * 1e7,
  'q-pa-1': 83 * 1.07 / 1.04, 'q-pa-4': 7 - 5, 'q-pa-3': 100 * (83 * 1.07 / 84 - 1.04),
  'q-cc-1': 1.28 / (1 + 0.75 * 0.8), 'q-cc-2': 0.8 * (1 + 0.75 * 0.5), 'q-cc-3': 7 + 1.1 * (6 + 2 * 1.5),
  'q-cc-4': 2 / 3 * (7 + 1.1 * 6) + 1 / 3 * 9 * 0.75,
  'q-am-1': 0.09 * math.sqrt(30), 'q-am-2': 0.5 * 0.03 * math.sqrt(600) * 5, 'q-am-3': 0.09 * math.sqrt(30) / 0.35 * 16,
  'q-am-4': math.sqrt(0.35 ** 2 + (0.09 * math.sqrt(30)) ** 2),
  'q-pc-1': 100 * (1 - 1 / 1.25), 'q-pc-2': 100 * (1 - 0.8 * 0.75), 'q-pc-3': 14 / 0.10 * 0.10 * (1 - 0.4),
  'q-bb-1': (60 - 9) / (30 - 150 / 25), 'q-bb-3': (900 - 150) / 24, 'q-bb-4': 2 / 0.06,
  'q-re-1': (50 / 0.075 + 20 - 250) / 20, 'q-re-2': (30 + 18 - 3) / 20, 'q-re-3': (45 - 5) / 20, 'q-re-4': (50 / 0.08 + 20 - 250) / 20,
  'q-ml-1': 45 / 75, 'q-ml-2': 45 / 60, 'q-ml-3': 2 * 0.6 * 0.75 / 1.35,
  'q-ga-1': 1.5 + 0.35 * 7 + 0.65 * 2, 'q-ga-2': 1.5 + 0.35 * 5, 'q-ga-3': 1.5 / 0.65,
  'q-sb-1': 100000 * 12 / 4, 'q-sb-3': 100 * 90 / 1000, 'q-sb-4': 100 * 150 / 120,
  'q-co-1': 100 * (200 - 196) / 200, 'q-co-2': 3 + 2 + 5, 'q-co-4': 100 * (100 - 103) / 100,
  'q-ts-1': 1.2 / (1 - 0.4), 'q-ts-2': 1.2 + 0.4 * (1.2 + 0.4 * 5),
  'q4-fc-1': 200 + 30 * 0.75 - 80, 'q4-vs-1': (85 - 84) / 1.06 ** 0.25,
  # Level III
  'q-im-1': P7, 'q-im-2': 100 * 5 / 9,
  'q-im-4': -((5 / 9 * P7 * 1.05 ** 3) / 1.042 ** 3 + (4 / 9 * P7 * 1.05 ** 12) / 1.06 ** 12 - P7),
  'q-yc-1': 100 * ((1.04 ** 5) / (1.035 ** 4) - 1), 'q-yc-2': 100 * 5 / 8,
  'q-cr-1': -4 * 0.40, 'q-cr-2': 2.5 - 4 * 0.3 - 1 * 0.6, 'q-cr-3': 2.5 / 4,
  'q-os-1': 100 - 90, 'q-os-2': 100 - 3, 'q-os-3': 100 - 11,
  'q-at-1': 0.10 * -4, 'q-at-2': 0.30 * 2,
  'q-tc-1': 800 * 0.10, 'q-tc-2': 200 * 0.60, 'q-tc-3': 80 + 800 * 0.15 + 120 + 8,
  'q-cm3-1': 1.5 + 1 + 4 + 3 - 0.5, 'q-ovl-1': (50000 - 80000) / 500, 'q-ovl-2': (0.8 - 1.1) * 20e7 / 10e5,
  'q-pd-1': 0, 'q-pd-2': 100 * 120 / 200, 'q-ps-1': 100 * (2.5 ** 0.2 - 1), 'q-ps-2': 60 / 80, 'q-ra-1': 45 / 30, 'q-ra-2': 6 / 0.075,
  'q-ips-1': 100 * 150000 / 3e6 + 3, 'q-aa-1': (95 - 91.8) - (100 - 90), 'q-ccy-1': 100 * (1.08 * 0.97 - 1),
  'q-ccy-2': 100 * (1.02 / 1.05 - 1), 'q-tx-1': 100 * (1 + 0.08 * 0.7) ** 10, 'q-es-1': 2 / 4, 'q-es-2': 0.05 * math.sqrt(100),
  'q-bo-1': (9 * 80 - 200) / 200, 'q-bo-2': 100 * (2.6 ** 0.2 - 1),
  'q4-ips-3': 4 + 2.5 + 0.5, 'q4-cme-1': 2 + 2 + 3 + 1, 'q4-cme-2': 2.5 + 4 + 0.5 * (4 - 2) + 0.5 * 1,
  'q4-aa-3': 100 * (0.08 - 0.5 * 4 * 0.15 ** 2), 'q4-ov-1': (0.6 - 1.0) / 1.0 * 50e7 / 10e5,
  'q4-ov-2': (100e6 * 6 * 1e-4 - 100e6 * 4 * 1e-4) / 80, 'q4-ccy-1': -0.2 * 5, 'q4-at-1': 0.4 * (10 - 8),
  'q4-tc-1': 1e4 * (100.20 - 100) / 100, 'q4-tx-3': 100 + (1.08 ** 10 - 1) * 100 * 0.7, 'q4-tx-4': 10000 * 0.3,
  'q4-os-1': 100 - 3, 'q4-es-1': 0.5 * (10 + 10 + 20), 'q4-cs-1': 2 - 5 * 0.30, 'q4-ps-1': 60 / 100,
  'q4-bo-1': (80 - 50) * 10, 'q4-bo-2': 300 - 200, 'q4-pd-1': 4 + 5.5 + 2 / 4, 'q4-pd-2': 100 * (250 - 150) / 150,
  'q4-ra-1': 12 / 0.06,
}
AFTER_EQUALS = {'q-rt-3'}  # the answer quotes its own sum; check the result after '='

NUM = re.compile(r'[−-]?\d[\d,]*(?:\.\d+)?(?:/\d+)?')
def first_number(text):
    m = NUM.search(text)
    if not m: return None
    s = m.group(0).replace('−', '-').replace(',', '')
    if '/' in s:
        a, b = s.split('/'); return float(a) / float(b)
    return float(s)

fails, checked = [], 0
for q in Q:
    right = next(o['text'] for o in q['options'] if o.get('correct'))
    starts_numeric = bool(re.match(r'\s*(?:[+−-]|₹|About |A (?:gain|loss) of |Buy |Sell )?\s*\d', right))
    if q['id'] not in V:
        if starts_numeric: fails.append(q['id'] + ': numeric answer with no independent check')
        continue
    shown = right.split('=', 1)[1] if q['id'] in AFTER_EQUALS else right
    got, want = first_number(shown), V[q['id']]
    m = NUM.search(shown); dec = len(m.group(0).split('.')[1]) if m and '.' in m.group(0) else 0
    if got is None:
        fails.append(q['id'] + ': no number in the right answer'); continue
    if re.match(r'\s*(Sell|Buy) ', right) or q['id'] in ('q-im-4',): want = abs(want)
    tol = max(abs(want) * 0.006, 0.5 * 10 ** -dec + 1e-9)
    checked += 1
    if abs(got - want) > tol:
        fails.append('%s: site says %s, Python gets %.4f' % (q['id'], right[:30], want))
    # a wrong option must never equal the right answer
    for o in q['options']:
        if not o.get('correct') and first_number(o['text']) is not None and first_number(o['text']) == got and NUM.fullmatch(o['text'].strip().lstrip('₹+').rstrip('%×').strip()):
            fails.append(q['id'] + ': a wrong option shows the same number as the right one')
unused = set(V) - {q['id'] for q in Q}
for u in sorted(unused): fails.append(u + ': check for a question that does not exist')
for f in fails: print('FAIL', f)
print('%d numeric answers re-derived in Python, %d questions in all.' % (checked, len(Q)))
print('%d FAILED' % len(fails) if fails else 'Every numeric answer agrees.')
sys.exit(1 if fails else 0)
