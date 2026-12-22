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

# r1-fsa-02 EPS
S['r1-fsa-02#1'] = (1000 - 100) / 450
S['r1-fsa-02#2'] = 40 - 40 * 20 / 25
S['r1-fsa-02#3'] = round((900 + 45) / (450 + 8 + 30), 2)
Q['q-r1-fsa-02-1'] = (500 - 50) / 300
Q['q-r1-fsa-02-2'] = 100 - 100 * 10 / 20
# r1-fsa-03 balance sheet
S['r1-fsa-03#1'] = 300 / 200
S['r1-fsa-03#2'] = (50 + 30 + 100) / 200
S['r1-fsa-03#3'] = 120 / 1000 * 100
S['r1-fsa-03#4'] = 250 / 500
Q['q-r1-fsa-03-1'] = 450 / 300
Q['q-r1-fsa-03-2'] = (60 + 90) / 300
# r1-fsa-05 cash flows II
S['r1-fsa-05#1'] = 400 + 50 * (1 - 0.25) - 150
S['r1-fsa-05#2'] = 400 - 150 + 30
S['r1-fsa-05#3'] = 400 / 1000
S['r1-fsa-05#4'] = 400 / 320
Q['q-r1-fsa-05-1'] = 250 + 40 * 0.7 - 100
Q['q-r1-fsa-05-2'] = 250 - 100 - 20
Q['q-r1-fsa-05-3'] = 800 - 30
# r1-fsa-08 leases and pensions
pv = sum(100 / 1.08 ** t for t in range(1, 6))
S['r1-fsa-08#1'] = round(pv, 2)
S['r1-fsa-08#2'] = round(pv * 0.08, 2)
S['r1-fsa-08#3'] = round(pv * 1.08 - 100, 2)
S['r1-fsa-08#4'] = round(pv / 5, 2)
Q['q-r1-fsa-08-1'] = round(sum(200 / 1.06 ** t for t in (1, 2, 3)), 2)
Q['q-r1-fsa-08-2'] = 800 - 700
# r1-fsa-11 ratios
S['r1-fsa-11#1'] = 120 / 1500 * 100
S['r1-fsa-11#2'] = 1500 / 1000
S['r1-fsa-11#3'] = 1000 / 400
S['r1-fsa-11#4'] = round(120 / 400 * 100, 2)
S['r1-fsa-11#5'] = round(365 / (900 / 150), 2)
Q['q-r1-fsa-11-1'] = 5 * 2 * 3
Q['q-r1-fsa-11-2'] = round(365 / 8, 1)
Q['q-r1-fsa-11-3'] = 300 / 60
# r1-fsa-12 modelling
rev = 1000 * 1.08; gp = 0.4 * rev; ebit = gp - (150 + 0.1 * rev)
S['r1-fsa-12#1'] = rev
S['r1-fsa-12#2'] = round(gp, 1)
S['r1-fsa-12#3'] = round(ebit, 1)
S['r1-fsa-12#4'] = round((ebit - 20) * 0.75, 1)
S['r1-fsa-12#5'] = round(rev * 45 / 365, 1)
Q['q-r1-fsa-12-1'] = 500 * 1.06
Q['q-r1-fsa-12-2'] = 730 * 36.5 / 365

# r1-equity-01, 02, 04, 08
Q['q-r1-equity-01-1'] = 3 * 5 + 5
Q['q-r1-equity-02-2'] = round(10 * 20 / (10 * 20 + 90) * 100)
S['r1-equity-04#1'] = 3 / 100 * 100
S['r1-equity-04#2'] = round((19 / 20 - 1) * 100, 2)
S['r1-equity-04#3'] = round(100 * 1.06 * 0.95, 2)
S['r1-equity-04#4'] = round((100 * 1.06 * 0.95 - 100 + 3), 2)
Q['q-r1-equity-04-1'] = round((18 / 15 - 1) * 100)
Q['q-r1-equity-04-2'] = 2 / 40 * 100
Q['q-r1-equity-04-3'] = 2 + 5 + 1
S['r1-equity-08#1'] = 800 * 1.1
S['r1-equity-08#2'] = round(0.15 * 880, 2)
S['r1-equity-08#3'] = round(0.15 * 880 * 0.75, 2)
S['r1-equity-08#4'] = round(0.15 * 880 * 0.75 + 30 - 50 - 10, 2)
Q['q-r1-equity-08-1'] = 0.12 * 2000
Q['q-r1-equity-08-2'] = 120 + 40 - 70 - 15
QUAL += ['q-r1-equity-10-2']

# r1-fi-07 yield spreads
S['r1-fi-07#1'] = round((6.20 - 5.10) * 100)
S['r1-fi-07#2'] = round((6.20 - 5.40) * 100)
S['r1-fi-07#3'] = round(5 / 95 * 100, 2)
S['r1-fi-07#4'] = round((1.03 ** 2 - 1) * 100, 2)
Q['q-r1-fi-07-1'] = round((5.85 - 4.60) * 100)
Q['q-r1-fi-07-2'] = round(4 / 92 * 100, 2)
Q['q-r1-fi-07-3'] = round(2 * (1.08 ** 0.5 - 1) * 100, 2)
# r1-fi-08 floaters and money market
S['r1-fi-08#1'] = round(1.25 / 100 * 360 / 90 * 100, 2)
S['r1-fi-08#2'] = round(1.25 / 98.75 * 365 / 90 * 100, 2)
S['r1-fi-08#3'] = (6 + 1) / 2
S['r1-fi-08#4'] = -1
Q['q-r1-fi-08-2'] = round(3 / 100 * 360 / 180 * 100, 2)
Q['q-r1-fi-08-3'] = round(2 / 98 * 365 / 120 * 100, 2)
# r1-fi-13 curve-based measures
S['r1-fi-13#1'] = round((102.5 - 97.8) / (2 * 0.005 * 100), 1)
S['r1-fi-13#2'] = round((102.5 + 97.8 - 200) / (0.005 ** 2 * 100))
S['r1-fi-13#3'] = round((-4.7 * 0.01 + 0.5 * 120 * 0.0001) * 100, 1)
S['r1-fi-13#4'] = round(0.8 + 1.6 + 2.3, 1)
Q['q-r1-fi-13-1'] = round((100.5 - 95.6) / (2 * 0.0025 * 98), 1)
Q['q-r1-fi-13-2'] = round(0.6 + 1.9 + 3.2, 1)
# r1-fi-14 credit risk
S['r1-fi-14#1'] = 100 - 40
S['r1-fi-14#2'] = round(0.02 * 0.6 * 100, 2)
S['r1-fi-14#3'] = round(0.02 * 0.6 * 10000)
Q['q-r1-fi-14-1'] = round(0.03 * 0.5 * 200, 1)
QUAL += ['q-r1-fi-14-2', 'q-r1-fi-02-3', 'q-r1-fi-08-4']
# r1-fi-16 corporate credit
S['r1-fi-16#1'] = 500 / 100
S['r1-fi-16#2'] = 1500 / 500
S['r1-fi-16#3'] = round(350 / 1500 * 100, 1)
S['r1-fi-16#4'] = round(1500 / 2500 * 100, 1)
Q['q-r1-fi-16-1'] = 2000 / 400
Q['q-r1-fi-16-2'] = 300 / 75

# r1-deriv-06 futures margin
S['r1-deriv-06#1'] = 1000 - (1000 - 990) * 10
S['r1-deriv-06#2'] = 900 - (990 - 970) * 10
S['r1-deriv-06#3'] = 1000 - 700
Q['q-r1-deriv-06-1'] = 2000 - 1400
# r1-deriv-07 swaps
d1, d2 = 1 / 1.03, 1 / 1.04 ** 2
S['r1-deriv-07#1'] = round(d1, 4)
S['r1-deriv-07#2'] = round(d2, 4)
S['r1-deriv-07#3'] = round((1 - d2) / (d1 + d2) * 100, 2)
Q['q-r1-deriv-07-1'] = round((1 - 0.95) / (0.98 + 0.95) * 100, 2)
# r1-deriv-08 options
S['r1-deriv-08#1'] = 105 - 100
S['r1-deriv-08#2'] = 12 - 5
S['r1-deriv-08#3'] = round(105 - 100 / 1.05, 2)
Q['q-r1-deriv-08-1'] = 2 - max(0, 48 - 50)
Q['q-r1-deriv-08-2'] = 3.5 - max(0, 50 - 48)
# r1-deriv-10 binomial
q = (1.05 - 0.9) / (1.2 - 0.9)
S['r1-deriv-10#1'] = max(0, 120 - 100)
S['r1-deriv-10#2'] = round(q, 2)
S['r1-deriv-10#3'] = round(q * 20 / 1.05, 2)
S['r1-deriv-10#4'] = round(20 / 30, 2)
q3 = (1.04 - 0.8) / (1.25 - 0.8)
Q['q-r1-deriv-10-1'] = round(q3, 2)
Q['q-r1-deriv-10-2'] = round(q3 * 10 / 1.04, 2)
Q['q-r1-deriv-10-3'] = round(10 / 18, 2)

# r1-alt-03, 04
Q['q-r1-alt-03-3'] = 250 / 100
S['r1-alt-04#1'] = 80 * 0.95
S['r1-alt-04#2'] = 80 * 0.95 - 26
S['r1-alt-04#3'] = round(50 / 0.08)
S['r1-alt-04#4'] = round(50 / 0.075, 2)
Q['q-r1-alt-04-1'] = round(120 / 0.06)

# L1 portfolio
Q['q-r1-port-03-1'] = 12 / 20
Q['q-r1-port-04-1'] = round((1.05 * 1.03 - 1) * 100, 2)
# ---- Level II (l2-a) ----
lo = lambda v: math.log(v)
S['r2-quant-04#1'] = 40 + 2.5 * 8 + 6
S['r2-quant-04#2'] = round(math.exp(-2 + 0.8 * 3), 2)
S['r2-quant-04#3'] = pct(math.exp(0.4) / (1 + math.exp(0.4)))
S['r2-quant-04#4'] = round(3 * (2 + 1) / 60, 2)
Q['q-r2-quant-04-1'] = 4 - 1
Q['q-r2-quant-04-2'] = pct(1 / (1 + math.exp(-(-1.2 + 0.5 * 4))))
Q['q-r2-quant-04-3'] = 3 * (4 + 1) / 50
Q['q-r2-quant-04-4'] = 2 + 1.5
Q['q-r2-fsa-05-1'] = 120 - 70
QUAL.append('q-r2-fsa-05-2')
S['r2-fsa-06#1'] = 90 / 120
S['r2-fsa-06#2'] = 120 / 150
S['r2-fsa-06#3'] = 1500 / 1000
S['r2-fsa-06#4'] = 1000 / 400
S['r2-fsa-06#5'] = round((90 / 120) * (120 / 150) * (150 / 1500) * (1500 / 1000) * (1000 / 400) * 100, 2)
assert abs(S['r2-fsa-06#5'] - 90 / 400 * 100) < 1e-9
Q['q-r2-fsa-06-1'] = pct(200 / ((800 + 1000) / 2))
Q['q-r2-corp-02-1'] = 2_000_000 * 500 / 1e7
S['r2-corp-04#1'] = pct((250 - 200) / 200)
S['r2-corp-04#2'] = 9 * 80
S['r2-corp-04#3'] = 9 * 80 - 120
S['r2-corp-04#4'] = (9 * 80 - 120) / 2.5
Q['q-r2-corp-04-1'] = 15 * 12 * 1.2
Q['q-r2-corp-04-2'] = (1000 - 300) / (250 - 50)
Q['q-r2-equity-01-1'] = 12 - 10
S['r2-equity-02#1'] = round(2 * 1.05 / (0.10 - 0.05), 2)
S['r2-equity-02#2'] = round(50 - 4 / 0.10, 2)
S['r2-equity-02#3'] = round((1 * 1.04 + 1 * (10 / 2) * (0.12 - 0.04)) / (0.09 - 0.04), 2)
S['r2-equity-02#4'] = pct(0.6 * 0.15)
d1, d2 = 1.2, 1.44
p2 = d2 * 1.05 / (0.10 - 0.05)
Q['q-r2-equity-02-1'] = round(d1 / 1.1 + (d2 + p2) / 1.1 ** 2, 2)
Q['q-r2-equity-02-2'] = 0.4 / (0.10 - 0.06)
Q['q-r2-equity-02-3'] = pct(3 / 60 + 0.05)
S['r2-equity-04#1'] = round(0.5 * 1.06 / (0.11 - 0.06), 2)
S['r2-equity-04#2'] = round((0.15 - 0.06) / (0.11 - 0.06), 2)
S['r2-equity-04#3'] = 800 + 300 - 100
S['r2-equity-04#4'] = (800 + 300 - 100) / 125
Q['q-r2-equity-04-1'] = 18 / 12
Q['q-r2-equity-04-2'] = round(3 / (1 / 10 + 1 / 20 + 1 / 40), 2)
Q['q-r2-equity-04-3'] = (7 * 200 - 400) / 50
# ---- Level II (l2-b) ----
S['r2-fi-01#1'] = pct(1.05 ** 2 / 1.04 - 1)
S['r2-fi-01#2'] = round(100 / 1.05 ** 2, 2)
S['r2-fi-01#3'] = pct((100 / 1.04) / (100 / 1.05 ** 2) - 1)
S['r2-fi-01#4'] = round((0.054 - 0.050) * 10000)
Q['q-r2-fi-01-1'] = pct((1.04 ** 3 / 1.03) ** 0.5 - 1)
Q['q-r2-fi-01-2'] = 2.5 * 0.10
Q['q-r2-alt-04-1'] = pct(100 / 95 - 1)
Q['q-r2-port-01-1'] = 1.5 + 3 + 0.5
Q['q-r2-port-01-2'] = 6 - 2
S['r2-port-03#1'] = pct((101.5 - 100) / 100)
S['r2-port-03#2'] = round(8.0 - 7.6, 2)
S['r2-port-03#3'] = round(st.stdev([-0.3, -0.5, -0.2, -0.6]), 2)
S['r2-port-03#4'] = round(0.20 * 3 + 0.30, 2)
Q['q-r2-port-03-1'] = pct(abs(49 - 50) / 50)
Q['q-r2-port-03-2'] = round(0.15 * 5 + 0.20, 2)
S['r2-port-04#1'] = round(3 + 1.2 * 4 + 0.5 * 2, 2)
S['r2-port-04#2'] = round(8 + 1.5 * 1 - 0.8 * 0.5, 2)
S['r2-port-04#3'] = round(0.2 * 5, 2)
S['r2-port-04#4'] = math.sqrt(3 ** 2 + 4 ** 2)
Q['q-r2-port-04-1'] = 2 / 5
Q['q-r2-port-04-2'] = pct(9 / 25)
S['r2-port-05#1'] = round(1.65 * 1.2 - 0.05, 2)
S['r2-port-05#2'] = round((1.65 * 1.2 - 0.05) / 100 * 1000, 2)
S['r2-port-05#3'] = round(st.mean([3.1, 2.8, 2.6, 2.4, 2.1]), 2)
S['r2-port-05#4'] = round(-(-6 * 0.01 + 0.5 * 50 * 0.01 ** 2) * 100, 2)
Q['q-r2-port-05-1'] = round(1.65 * 1.2 * math.sqrt(10), 2)
Q['q-r2-port-05-2'] = round(2.33 * 0.02 * 500, 2)
Q['q-r2-port-05-3'] = 0.6 * 10
# ---- Level III ----
S['r3-aa-05#1'] = round(6 * (1 - 0.30), 2)
S['r3-aa-05#2'] = round(2 * (1 - 0.15) + 7 * (1 - 0.20), 2)
S['r3-aa-05#3'] = round(18 * (1 - 0.25), 2)
S['r3-aa-05#4'] = round(100 - 0.20 * (100 - 60), 2)
Q['q-r3-aa-05-1'] = round(8 * (1 - 0.35), 2)
Q['q-r3-aa-05-2'] = 50 * (1 - 0.30)
Q['q-r3-pc-01-1'] = 100 * 0.005
Q['q-r3-pc-02-1'] = 4 + 0.5 - 5 * 0.4
Q['q-r3-pc-03-1'] = 50 * (1 - 0.40)
Q['q-r3-pc-05-1'] = 0.05 * st.mean([100, 110, 120])
Q['q-r3-pc-07-1'] = 2 * 5
Q['q-r3-perf-02-1'] = round((8 / 10) / (6 / 10), 2)
Q['q-r3-perf-02-2'] = 0.20 * (0.15 - 0.05) * 100
wp, wb, rr = [50, 30, 20], [40, 40, 20], [10, 5, 8]
S['r3-pwpm-03#1'] = 0.5 * sum(abs(a - b) for a, b in zip(wp, wb))
S['r3-pwpm-03#2'] = round(sum((a - b) / 100 * r for a, b, r in zip(wp, wb, rr)), 2)
S['r3-pwpm-03#3'] = round(math.sqrt((1.1 - 1) ** 2 * 20 ** 2 + 5), 2)
S['r3-pwpm-03#4'] = round(S['r3-pwpm-03#2'] / S['r3-pwpm-03#3'], 2)
Q['q-r3-pwpm-03-1'] = 0.5 * (100 + 100)
Q['q-r3-pwpm-03-2'] = 2 / 4
Q['q-r3-pwpm-08-1'] = round(0.7 * 50 * 1.04 + 0.3 * 0.05 * 1000, 2)
Q['q-r3-pwpm-08-2'] = 5 + 3 + 0.5
Q['q-r3-pwpmk-02-1'] = 500 * 0.02
Q['q-r3-pwpmk-02-2'] = 0.20 * 200
Q['q-r3-pwpw-01-1'] = 500 * 0.01
Q['q-r3-pwpw-03-1'] = round(10 * 1.08 ** 10 * 0.70, 2)
Q['q-r3-pwpw-04-1'] = pct(2 ** (1 / 10) - 1)
Q['q-r3-pwpw-06-1'] = (0.66 - 0.60) * 10
Q['q-r3-pwpw-07-1'] = round(1 / (1 - 0.40), 2)
#@@NEXT

print(json.dumps({'questions': Q, 'steps': S, 'qualitative': QUAL}))
