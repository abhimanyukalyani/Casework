"""Independent figures for the reading pages, worked out here in Python, not with the site's code.
questions: question id -> value of the correct option (the first number in its text).
steps: 'reading id#step number' -> the step's answer.
qualitative: question ids whose correct option contains a digit but is not a calculation."""
import json, math, statistics as st

def irr(cfs, lo=-0.9, hi=1.0):
    f = lambda r: sum(c / (1 + r) ** t for t, c in enumerate(cfs))
    for _ in range(200):
        m = (lo + hi) / 2
        if f(lo) * f(m) <= 0: hi = m
        else: lo = m
    return (lo + hi) / 2

Q, S, QUAL = {}, {}, []
pct = lambda x: round(x * 100, 2)

# r1-quant-01 returns
Q['q-r1-quant-01-1'] = pct((43 - 40 + 1.2) / 40)
Q['q-r1-quant-01-2'] = pct(math.sqrt(1.25 * 0.80) - 1)
Q['q-r1-quant-01-4'] = round(3 / sum(1 / p for p in (20, 25, 50)), 2)
Q['q-r1-quant-01-5'] = pct(1.03 ** 4 - 1)
S['r1-quant-01#1'] = pct(1.2 * 0.9 * 1.05 - 1)
S['r1-quant-01#2'] = pct(st.mean([0.2, -0.1, 0.05]))
S['r1-quant-01#3'] = pct((1.2 * 0.9 * 1.05) ** (1 / 3) - 1)
S['r1-quant-01#4'] = pct(math.exp(math.log(1.02) * 365 / 90) - 1)

# r1-quant-02 types of returns
S['r1-quant-02#1'] = pct(12 / 10 - 1)
S['r1-quant-02#2'] = pct(11 / 12 - 1)
S['r1-quant-02#3'] = pct(math.sqrt((12 / 10) * (11 / 12)) - 1)
S['r1-quant-02#4'] = pct(irr([-1000, -1200, 2200]))
Q['q-r1-quant-02-2'] = pct(1.06 / 1.04 - 1)
Q['q-r1-quant-02-3'] = pct((0.09 * 300 - 0.05 * 100) / 200)

# r1-quant-03 benchmarking
act = [a - b for a, b in zip([12, 5, -3, 9], [10, 6, -5, 8])]
S['r1-quant-03#1'] = act[2]
S['r1-quant-03#2'] = st.mean(act)
S['r1-quant-03#3'] = round(st.stdev(act), 2)
Q['q-r1-quant-03-1'] = 7 - 9

# r1-quant-05 statistical characteristics
rs = [10, -5, 15, 0, 5]
S['r1-quant-05#1'] = st.mean(rs)
S['r1-quant-05#2'] = round(st.stdev(rs), 2)
S['r1-quant-05#3'] = round(st.stdev(rs) / st.mean(rs), 2)
S['r1-quant-05#4'] = round(math.sqrt(sum(min(r, 0) ** 2 for r in rs) / (len(rs) - 1)), 2)
Q['q-r1-quant-05-4'] = round(math.sqrt(300 / 5), 2)

# r1-quant-06 distributions
S['r1-quant-06#1'] = (-10 - 6) / 8
S['r1-quant-06#2'] = round(100 * 0.5 * (1 + math.erf(-2 / math.sqrt(2))), 2)
S['r1-quant-06#3'] = (6 - 2) / 8
S['r1-quant-06#4'] = round((4 - 2) / 3, 2)
Q['q-r1-quant-06-1'] = round(10 - 1.96 * 15, 1)

QUAL += ['q-r1-quant-03-4', 'q-r1-quant-06-2']

# r1-fi-01 instrument features
Q['q-r1-fi-01-1'] = 12 - 5

# r1-quant-10 simple regression
b1 = 40 / 50; b0 = 3 - b1 * 2
S['r1-quant-10#1'] = b1
S['r1-quant-10#2'] = round(b0, 2)
S['r1-quant-10#3'] = round(b0 + b1 * 5, 2)
S['r1-quant-10#4'] = round((60 - 28) / 60, 2)
S['r1-quant-10#5'] = round(math.sqrt(28 / 8), 2)
Q['q-r1-quant-10-1'] = round(0.0012 / 0.0008, 2)
Q['q-r1-quant-10-2'] = 1.2 + 0.6 * 4
Q['q-r1-quant-10-3'] = (100 - 40) / 100
Q['q-r1-quant-10-4'] = round(math.sqrt(40 / 20), 2)

# r1-econ-01 market structures
S['r1-econ-01#1'] = (100 - 20) / 4
S['r1-econ-01#2'] = 100 - 2 * (100 - 20) / 4
hhi = sum(x * x for x in (0.4, 0.3, 0.2, 0.1))
S['r1-econ-01#3'] = round(hhi, 2)
S['r1-econ-01#4'] = round(1 / hhi, 2)
Q['q-r1-econ-01-1'] = 0.5 ** 2 * 2
Q['q-r1-econ-03-1'] = round(1 / (1 - 0.75 * (1 - 0.2)), 1)
Q['q-r1-econ-04-1'] = 2.5 + 2
Q['q-r1-econ-07-4'] = round((1 - 83 / 85) * 100, 2)  # stated as a fall

# r1-corp-06 capital structure
S['r1-corp-06#1'] = 7 * (1 - 0.25)
S['r1-corp-06#2'] = round(0.4 * 7 * 0.75 + 0.6 * 12, 2)
S['r1-corp-06#3'] = 500 + 0.25 * 200
S['r1-corp-06#4'] = 10 + (10 - 6) * 0.5
Q['q-r1-corp-06-1'] = round(0.3 * 8 * (1 - 0.3) + 0.7 * 11, 2)
Q['q-r1-corp-07-3'] = 0.4 * 500 * 15 - 4000

#@@NEXT

print(json.dumps({'questions': Q, 'steps': S, 'qualitative': QUAL}))
