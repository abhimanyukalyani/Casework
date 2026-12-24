"""Independent audit of the site's worked numbers.

Each figure below is re-derived in Python from first principles, without
importing any of the site's JavaScript, and compared with the figure the
site shows. Run: python3 tests/audit.py
"""
from math import sqrt, exp, log

fails = 0
def check(name, got, want, tol=0.005):
    global fails
    ok = abs(got - want) <= tol
    if not ok:
        fails += 1
    print(('ok   ' if ok else 'FAIL ') + f'{name}: {got:.6g} (site shows {want})')

def bisect(f, lo, hi):
    flo = f(lo)
    for _ in range(200):
        m = (lo + hi) / 2
        if (f(m) > 0) == (flo > 0): lo = m
        else: hi = m
    return (lo + hi) / 2

# ---------- Level I ----------
check('CFO, indirect method', 50 + 10 - 8 + 5, 57)
check('FIFO COGS', 100 * 10 + 50 * 12, 1600)
check('LIFO COGS', 100 * 12 + 50 * 10, 1700)
check('average COGS', 150 * (100 * 10 + 100 * 12) / 200, 1650)
check('deferred tax liability', (300 - 100 - (300 - 150)) * 0.25, 12.5)
check('duration and convexity estimate, %', (-7 * 0.01 + 0.5 * 60 * 0.01 ** 2) * 100, -6.7)
check('put-call parity gap', (5 + 100) - (8 + 95.24), 1.76)
check('CAPM required return, %', 6 + 1.2 * (11 - 6), 12)
check('EUR/INR cross', 1.08 * 83.00, 89.64)
npv = lambda r, cf: sum(c / (1 + r) ** t for t, c in enumerate(cf))
check('NPV', npv(0.10, [-100, 60, 60]), 4.13)
check('IRR, %', 100 * bisect(lambda r: npv(r, [-100, 60, 60]), 0, 1), 13.07)
check('cash conversion cycle', 45 + 30 - 40, 35)
check('operating income change for DOL 2, %', 2 * 10, 20)
check('margin call price', 50 * (1 - 0.5) / (1 - 0.25), 33.33)
check('Gordon value', 2 / (0.10 - 0.05), 40)
check('junior tranche loss share', min(15, 20) / 15, 1)
mf = 0.02 * 100; check('hedge fund investor net', 120 - mf - 0.2 * (120 - mf - 100), 114.4)
check('two-asset risk, %', 100 * sqrt(0.25 * 0.04 + 0.25 * 0.01), 11.18)
r = 0.0075; n = 240; emi_end = 5_000_000 * r / (1 - (1 + r) ** -n)
check('home loan payment, month end', emi_end, 44986, 1)
check('home loan payment, month start', emi_end / (1 + r), 44651, 1)
check('ordinary annuity PV', 1000 * (1 - 1.08 ** -5) / 0.08, 3992.71)
check('effective annual rate, %', 100 * ((1 + 0.10 / 4) ** 4 - 1), 10.38)
check('z-statistic', 0.6 / (4 / sqrt(36)), 0.90)
check('IFRS impairment loss', 300 - max(220, 250), 50)
check('implementation shortfall (plan case)', 500 * 0.4 + 500 * 0.3 + 500 * 1.5 + 500 * 0.02, 1110)

# ---------- Level II ----------
check('partial goodwill', 900 - 0.8 * 1000, 100)
check('closing DBO', 1000 + 40 + 50 - 60 + 20, 1050)
cfs = [8 * 1.15 ** t for t in range(1, 5)]
tv = cfs[-1] * 1.05 / (0.11 - 0.05)
v = sum(c / 1.11 ** (t + 1) for t, c in enumerate(cfs)) + tv / 1.11 ** 4
check('FCFE value', v, 196.29)
check('terminal value share, %', 100 * (tv / 1.11 ** 4) / v, 82, 0.5)
check('residual income', 20 * (0.15 - 0.10), 1.00)
check('expected loss, %', 2 * 0.6, 1.2)
check('one-year USD/INR forward', 83 * 1.07 / 1.04, 85.39)
check('information ratio', 0.05 * sqrt(400), 1.0)
check('AR(1) mean-reverting level', 1.2 / (1 - 0.4), 2.0)
p_, r_ = 40 / 50, 40 / 60
check('precision', p_, 0.80); check('recall', r_, 0.67); check('F1', 2 * p_ * r_ / (p_ + r_), 0.73)
check('relevered equity beta', 0.8 * (1 + (1 - 0.25) * 0.5), 1.10)
check('EPS after debt-funded buyback', (100 - 400 * 0.05 * 0.75) / (50 - 10), 2.125)
check('combined discount, %', 100 * (1 - 0.8 * 0.75), 40)
check('roll return, % (near-contract convention)', 100 * (100 - 103) / 100, -3.0)
check('property value', 6 / 0.075, 80)
check('GDP growth, %', 1 + 0.4 * 5 + 0.6 * 1, 3.6)

# ---------- Level III ----------
check('required return, compounded, %', 100 * (1.04 * 1.05 - 1), 9.2)
check('Grinold-Kroner, %', 2 - 0 + 3 + 4 + 0, 9)
check('bond futures to buy', (70000 - 50000) / 400, 50)
check('Brinson-Fachler allocation, %', 100 * 0.05 * (0.12 - 0.08), 0.20)
check('after-tax return, %', 8 * (1 - 0.30), 5.6)
check('collar floor and cap', (100 - 90) + (110 - 100), 20)
check('active share, %', 100 * 0.5 * (abs(0.8 - 0.5) + abs(0.2 - 0.5)), 30)
check('roll-down return, %', 100 * (1.04 ** 5 / 1.035 ** 4 - 1), 6.02)
check('spread duration price change, %', -5 * 0.40, -2.0)
check('private equity IRR, %', 100 * (2.5 ** 0.2 - 1), 20.1, tol=0.05)
check('buyout exit equity', 8 * 90 - 200, 520)
check('buyout multiple', (8 * 90 - 200) / (500 - 300), 2.6)
check('junior recovery, %', 100 * (300 - 200) / 200, 50)
check('debt service coverage', 1.2 / 1.0, 1.2)
check('unhedged currency effect, %', 30 * -10 / 100, -3)
check('funded ratio, %', 100 * 900 / 1000, 90)

print(f'{fails} FAILED' if fails else 'Audit: every figure agrees.')
raise SystemExit(1 if fails else 0)
