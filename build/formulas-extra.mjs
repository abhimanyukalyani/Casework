/* What build/formulas-index.mjs needs beyond the lessons themselves.
   CHAPTERS  the main formulas taught on the reading and practice pages of chapters that have no full lesson yet.
             Each line: name, formula, { symbol: meaning }, and the LaTeX only where the plain notation cannot say it.
             A chapter's list here is ignored as soon as its lesson exists, so nothing has to be removed by hand.
   SYMS      meanings of symbols that a lesson uses in its formula list but does not explain on a formula card, by chapter
   DICT      the same short names wherever they appear (a chapter's own meaning always wins)
   FUNCS     letters that stand for a function: E(...), N(...), P(...) */
export const CHAPTERS = {
  'r1-fi-06': [
    ['Price of a bond', 'PV = PMT ÷ (1 + r)^1 + PMT ÷ (1 + r)^2 + ... + (PMT + FV) ÷ (1 + r)^N', { PMT: 'coupon per period', FV: 'face value repaid at maturity', r: 'market discount rate per period', N: 'number of periods to maturity' }]
  ],
  'r1-fi-07': [
    ['Effective annual rate', 'EAR = (1 + r_p)^m − 1', { EAR: 'effective annual rate', r_p: 'rate per period', m: 'periods in a year' }],
    ['Current yield', 'Current yield = Annual coupon ÷ Price', {}],
    ['Option-adjusted spread, callable bond', 'OAS = Z-spread − Option cost', { OAS: 'spread left after taking out the value of the option' }]
  ],
  'r1-fi-08': [
    ['Coupon on a floater', 'Coupon = (MRR + QM) × Principal × Fraction of year', { MRR: 'market reference rate at the start of the period', QM: 'quoted margin, fixed at issue' }],
    ['Add-on yield', 'AOR = (FV − PV) ÷ PV × Year ÷ Days', { AOR: 'add-on rate', FV: 'amount paid at maturity', PV: 'price today', Year: 'days in the year, 360 or 365', Days: 'days to maturity' }]
  ],
  'r1-fi-09': [
    ['Par rate', '1 = c × (DF_1 + DF_2 + ... + DF_N) + DF_N', { c: 'par rate: the coupon that makes the price equal face value', DF_N: 'discount factor for year N' }],
    ['Discount factor from a spot rate', 'DF_N = 1 ÷ (1 + S_N)^N', { S_N: 'spot rate for year N' }]
  ],
  'r1-fi-11': [
    ['Modified duration', 'ModDur = MacDur ÷ (1 + r)', { ModDur: 'modified duration: % price change for a 1% yield change', MacDur: 'Macaulay duration, in periods', r: 'yield per period' }],
    ['Price change from duration', '%ΔPV ≈ −ModDur × ΔYield', { PV: 'full price of the bond' }]
  ],
  'r1-fi-12': [
    ['Price change from duration and convexity', '%ΔPV ≈ −ModDur × ΔYield + ½ × Convexity × (ΔYield)^2', { PV: 'full price of the bond', ModDur: 'modified duration' }]
  ],
  'r1-fi-13': [
    ['Effective duration', 'EffDur = (PV_down − PV_up) ÷ (2 × ΔCurve × PV_0)', { EffDur: 'effective duration', PV_down: 'price after the benchmark curve falls', PV_up: 'price after the benchmark curve rises', ΔCurve: 'size of the shift in the curve', PV_0: 'price today' }],
    ['Effective convexity', 'EffCon = (PV_down + PV_up − 2 × PV_0) ÷ ((ΔCurve)^2 × PV_0)', { EffCon: 'effective convexity' }]
  ],
  'r1-fi-14': [
    ['Expected loss', 'EL = POD × LGD × EE', { EL: 'expected loss', POD: 'probability of default', LGD: 'loss given default, as a share of the exposure', EE: 'expected exposure' }],
    ['Loss given default', 'LGD = 1 − RR', { RR: 'recovery rate' }]
  ],
  'r1-alt-02': [
    ['Net return to a hedge fund investor', 'r_i = (P_1 − P_0 − R_GP) ÷ P_0', { r_i: 'investor’s return after fees', P_0: 'fund value at the start', P_1: 'fund value at the end, before fees', R_GP: 'fees taken by the manager' }],
    ['Total fees, management fee on year-end value', 'R_GP = P_1 × r_m + max(0, (P_1 − P_0) × p)', { r_m: 'management fee rate', p: 'incentive fee rate' }],
    ['Incentive fee net of the management fee', 'Incentive = max(0, (P_1 × (1 − r_m) − P_0) × p)', {}]
  ],
  'r1-alt-04': [
    ['Net operating income', 'NOI = Rental income − Vacancy − Operating expenses', { NOI: 'net operating income, before interest and tax' }],
    ['Value from the cap rate', 'Value = NOI ÷ Cap rate', {}]
  ],
  'r1-port-01': [
    ['Variance of two assets', 'σ_P^2 = w_1^2 × σ_1^2 + w_2^2 × σ_2^2 + 2 × w_1 × w_2 × ρ × σ_1 × σ_2', { σ_P: 'standard deviation of the portfolio', w_1: 'weight of asset 1', w_2: 'weight of asset 2', σ_1: 'standard deviation of asset 1', σ_2: 'standard deviation of asset 2', ρ: 'correlation of the two returns' }]
  ],
  'r1-port-02': [
    ['Capital asset pricing model', 'E(R_i) = R_f + β_i × (E(R_m) − R_f)', { 'E(R_i)': 'expected return of asset i', R_f: 'risk-free rate', β_i: 'beta: how strongly asset i moves with the market', 'E(R_m)': 'expected return of the market' }]
  ],
  'r1-port-03': [
    ['Diversification ratio', 'Diversification ratio = Portfolio risk ÷ Average risk of the holdings', {}]
  ],
  'r3-aa-02': [
    ['Expected equity return, Grinold-Kroner', 'E(R_e) ≈ D ÷ P + (%ΔE − %ΔS) + %ΔPE', { 'E(R_e)': 'expected return on equity', 'D ÷ P': 'dividend yield', '%ΔE': 'expected nominal growth in total earnings', '%ΔS': 'expected change in shares outstanding', '%ΔPE': 'expected change in the P/E multiple' }]
  ],
  'r3-aa-03': [
    ['Funded ratio', 'Funded ratio = Assets ÷ Liabilities', {}],
    ['Surplus', 'Surplus = Assets − Liabilities', {}]
  ],
  'r3-aa-04': [
    ['Utility of a mix, returns in percent', 'U = E(R) − 0.005 × λ × σ^2', { U: 'the investor’s utility', 'E(R)': 'expected return of the mix, in percent', λ: 'risk aversion', σ: 'standard deviation of the mix, in percent' }]
  ],
  'r3-aa-05': [
    ['After-tax value of an asset', 'After-tax value = Market value − t × Unrealised gain', { t: 'tax rate on the gain' }]
  ],
  'r3-pc-02': [
    ['Rolling yield', 'Rolling yield = Yield income + Rolldown return', {}]
  ],
  'r3-pc-06': [
    ['Implementation shortfall, buy order', 'IS = Delay + Execution + Missed trade + Fees', { IS: 'implementation shortfall: paper gain less real gain' }],
    ['Delay cost', 'Delay = Q_f × (P_a − P_d)', { Q_f: 'shares filled', P_a: 'arrival price, when the order reaches the market', P_d: 'decision price' }],
    ['Execution cost', 'Execution = Q_f × (P_f − P_a)', { P_f: 'average fill price' }],
    ['Missed trade cost', 'Missed trade = Q_u × (P_c − P_d)', { Q_u: 'shares not filled', P_c: 'price when the rest is cancelled' }]
  ],
  'r3-perf-01': [
    ['Allocation effect', 'Allocation_i = (w_i − W_i) × (B_i − B)', { w_i: 'portfolio’s weight in sector i', W_i: 'benchmark’s weight in sector i', B_i: 'benchmark’s return in sector i', B: 'total benchmark return' }],
    ['Selection effect', 'Selection_i = W_i × (R_i − B_i)', { R_i: 'portfolio’s return in sector i' }],
    ['Interaction effect', 'Interaction_i = (w_i − W_i) × (R_i − B_i)', {}],
    ['Excess return', 'Excess return = Allocation + Selection + Interaction', {}]
  ],
  'r3-perf-02': [
    ['Upside and downside capture', 'Capture = Manager’s return ÷ Benchmark’s return', {}],
    ['Capture ratio', 'Capture ratio = Upside capture ÷ Downside capture', {}]
  ],
  'r3-drm-01': [
    ['Covered call at expiry', 'Profit = S_T − max(0, S_T − X) − S_0 + c_0', { S_T: 'share price at expiry', X: 'exercise price', S_0: 'share price at the start', c_0: 'call premium received' }],
    ['Protective put at expiry', 'Profit = S_T + max(0, X − S_T) − S_0 − p_0', { p_0: 'put premium paid' }],
    ['Collar at expiry', 'Profit = S_T + max(0, X_L − S_T) − max(0, S_T − X_H) − S_0 − p_0 + c_0', { X_L: 'exercise price of the put bought', X_H: 'exercise price of the call sold' }],
    ['Breakevens of a long straddle', 'Breakeven = X ± (c_0 + p_0)', {}]
  ],
  'r3-drm-02': [
    ['Futures needed to move duration', 'N_f = (BPV_T − BPV_P) ÷ BPV_F', { N_f: 'contracts to buy; sell when negative', BPV_T: 'target basis point value', BPV_P: 'portfolio’s basis point value', BPV_F: 'basis point value of one contract' }]
  ],
  'r3-drm-03': [
    ['Return in the investor’s own currency', 'R_DC = (1 + R_FC) × (1 + R_FX) − 1', { R_DC: 'return in domestic currency', R_FC: 'asset’s return in foreign currency', R_FX: 'change in value of the foreign currency' }]
  ],
  'r3-pwpm-03': [
    ['Active share', 'Active share = ½ × Σ_(i=1)^(n) |w_i − W_i|', { w_i: 'portfolio weight of holding i', W_i: 'benchmark weight of holding i', n: 'number of holdings in either one' }, '\\text{Active share} = \\tfrac{1}{2} \\sum_{i=1}^{n} \\left| w_i - W_i \\right|'],
    ['Information ratio', 'IR = R_A ÷ σ_A', { IR: 'information ratio', R_A: 'active return: portfolio less benchmark', σ_A: 'active risk' }]
  ],
  'r3-pwpm-06': [
    ['Excess return on a credit bond', 'E(ExR) ≈ s − SD × Δs − POD × LGD', { 'E(ExR)': 'expected excess return over a matching government bond', s: 'spread earned over the holding period', SD: 'spread duration', POD: 'probability of default over the period', LGD: 'loss given default' }]
  ],
  'r3-pwpm-08': [
    ['Smoothed spending rule', 'Spending_t = w × Spending_(t−1) × (1 + i) + (1 − w) × k × V_(t−1)', { w: 'weight on last year’s spending, such as 70%', i: 'inflation', k: 'spending rate, such as 5%', 'V_(t−1)': 'value of the endowment last year', 'Spending_(t−1)': 'last year’s spending' }]
  ],
  'r3-pwpmk-01': [
    ['Cash back so far', 'DPI = Distributions ÷ Paid-in capital', { DPI: 'distributed to paid-in capital' }],
    ['Total value', 'TVPI = (Distributions + Remaining value) ÷ Paid-in capital', { TVPI: 'total value to paid-in capital' }]
  ],
  'r3-pwpmk-03': [
    ['Multiple of invested capital', 'MOIC = Equity at exit ÷ Equity invested', { MOIC: 'multiple of invested capital' }],
    ['Yearly return with one exit', 'IRR = MOIC^(1/n) − 1', { IRR: 'internal rate of return', n: 'years held' }]
  ],
  'r3-pwpmk-04': [
    ['Debt service coverage', 'DSCR = Cash flow available ÷ (Interest + Principal due)', { DSCR: 'debt service coverage ratio' }]
  ],
  'r3-pwpmk-06': [
    ['Property value', 'Value = NOI ÷ Cap rate', { NOI: 'net operating income' }],
    ['Debt service coverage', 'DSCR = NOI ÷ (Interest + Principal due)', { DSCR: 'debt service coverage ratio' }]
  ],
  'r3-pwpw-03': [
    ['After-tax value, taxed once at the end', 'FV_AT = (1 + r)^n × (1 − T)', { FV_AT: 'after-tax value per 1 saved before tax', r: 'return per year', n: 'years', T: 'tax rate at withdrawal' }]
  ],
  'r3-pwpw-04': [
    ['Return needed to reach a goal', 'r = (Target ÷ Current)^(1/n) − 1', { r: 'return needed per year, with nothing added or taken out', n: 'years to the goal' }]
  ],
  'r3-pwpw-07': [
    ['Relative value of a tax-paid gift', 'RV = ((1 + r_g × (1 − t_g))^n × (1 − T_g)) ÷ ((1 + r_e × (1 − t_e))^n × (1 − T_e))', { RV: 'above 1, giving now beats leaving it in the estate', r_g: 'return on the gifted assets', t_g: 'recipient’s tax rate on returns', T_g: 'gift tax rate', r_e: 'return if kept', t_e: 'giver’s tax rate on returns', T_e: 'estate tax rate', n: 'years until the bequest' }]
  ]
};
export const FUNCS = { E: 'E( )|expected value of what is in the brackets', P: 'P( )|probability of what is in the brackets', N: 'N( )|area under the standard normal curve up to that point', Var: '', Cov: '', max: '', min: '', PV: 'PV( )|present value of what is in the brackets', d: '', e: '' };
export const DICT = {
  ADV: 'average daily volume traded', AFFO: 'adjusted funds from operations', AIC: 'Akaike information criterion', AOR: 'add-on rate', ATC: 'average total cost', BIC: 'Schwarz’s Bayesian information criterion',
  BVPS: 'book value per share', CAGR: 'compound annual growth rate', CDS: 'credit default swap', CFO: 'cash flow from operations', COGS: 'cost of goods sold', CVA: 'credit valuation adjustment', DR: 'depositary receipt',
  EAR: 'effective annual rate', EBIT: 'earnings before interest and tax', EBITDA: 'earnings before interest, tax, depreciation and amortisation', EBT: 'earnings before tax', EPS: 'earnings per share', ETF: 'exchange-traded fund', EV: 'enterprise value',
  FCFE: 'free cash flow to equity', FCFF: 'free cash flow to the firm', FFO: 'funds from operations', FIFO: 'first in, first out inventory method', FRA: 'forward rate agreement', GDP: 'gross domestic product', HHI: 'Herfindahl-Hirschman index',
  IQR: 'interquartile range', LIFO: 'last in, first out inventory method', MRR: 'market reference rate', NAVPS: 'net asset value per share', NOI: 'net operating income', NOPAT: 'net operating profit after tax', NPV: 'net present value', NRV: 'net realisable value',
  OAS: 'option-adjusted spread', OIS: 'overnight indexed swap', PPE: 'property, plant and equipment', PVGO: 'present value of growth opportunities', ReLU: 'rectified linear unit: negative inputs become 0', RI: 'residual income', ROE: 'return on equity', ROIC: 'return on invested capital',
  ROU: 'right-of-use', TC: 'total cost', TR: 'total revenue', WACC: 'weighted average cost of capital', YTM: 'yield to maturity', VaR: 'value at risk', DFL: 'degree of financial leverage', DFs: 'discount factors'
};
export const SYMS = {
  'r2-port-02': { TC: 'transfer coefficient, between −1 and 1' },
  'r1-fsa-05': { CFO: 'cash flow from operations' },
  'r1-quant-02': { n: 'compounding periods a year for the second rate' },
  'r1-quant-03': { Y: 'number of years' },
  'r1-quant-04': { PV: 'value today', r: 'rate per period; for a share, the required return', PV_ordinary: 'value when each payment comes at the end of the period', E_1: 'earnings per share expected next year', 'S_(f/d)': 'spot rate, units of f per 1 of d' },
  'r1-quant-05': { Mean_X: 'mean of X', Mean_Y: 'mean of Y' },
  'r1-quant-06': { A: 'an event', X: 'a random variable', Y: 'a second random variable', 'ρ': 'correlation', C: 'number of ways to choose x of the n trials', 'μ': 'mean of the continuously compounded return, per year', 'σ': 'standard deviation; in the share price formula, of the yearly continuously compounded return', T: 'years', 'μT': 'mean yearly continuously compounded return times the years', 'σT': 'variance grows with the years T' },
  'r1-quant-07': { 'z_(α/2)': 'critical z-value for confidence 1 − α', 't_(α/2)': 'critical t-value for confidence 1 − α', O: 'observed count in a cell' },
  'r1-quant-08': { 'Cov_(1,3)': 'covariance of assets 1 and 3', 'Cov_(2,3)': 'covariance of assets 2 and 3' },
  'r1-quant-09': { 'σz': 'standard deviation times a random standard normal draw z', 'σz_t': 'standard deviation times the random draw for period t', p: 'share of trials with the outcome' },
  'r1-quant-10': { X: 'independent variable', Y: 'dependent variable', 's_(b_1)': 'standard error of the slope', R_i: 'return on asset i', R_m: 'return on the market', 'σ_i': 'standard deviation of asset i', 'σ_m': 'standard deviation of the market', 'σ_ε': 'standard deviation of the residual' },
  'r1-econ-03': { X: 'exports', M: 'imports' },
  'r1-econ-07': { S: 'private saving', 'S_(f/d)': 'spot rate, units of f per 1 of d', 'S_(d/f)': 'spot rate, units of d per 1 of f', 'rate_(d/f)': 'the real rate, d per f', X: 'exports', M: 'imports', I: 'private investment', T: 'taxes', G: 'government spending', C: 'consumption' },
  'r1-econ-08': { i_d: 'yearly interest rate on the base currency d', i_f: 'yearly interest rate on the price currency f', 'S_(A/B)': 'spot rate, units of A per 1 of B', 'S_(B/C)': 'spot rate, units of B per 1 of C', 'g_(A/C)': '% change of C against A', 'g_(A/B)': '% change of B against A', 'g_(B/C)': '% change of C against B', 'S_(f/d)': 'spot rate, units of f per 1 of d', 'F_(f/d)': 'forward rate, units of f per 1 of d' },
  'r1-corp-06': { E: 'market value of equity', R_m: 'return on the market' },
  'r1-fsa-04': { L: 'liabilities', E: 'equity', A: 'assets other than cash' },
  'r1-equity-06': { FCFF_1: 'free cash flow to the firm next year' },
  'r1-equity-07': { P: 'price per share', E: 'earnings per share', B: 'book value per share' },
  'r1-equity-08': { 'FCFF_(T+1)': 'free cash flow to the firm in the first year after the forecast', V: 'value of the company', p_1: 'probability of scenario 1', V_1: 'value in scenario 1', p_2: 'probability of scenario 2', V_2: 'value in scenario 2', p_3: 'probability of scenario 3', V_3: 'value in scenario 3' },
  'r1-equity-12': { 'α_i': 'alpha: return beyond what beta explains', D_1: 'dividend expected next year', P_0: 'price today', g: 'long-run growth rate', 'b_(i,K)': 'sensitivity of share i to factor K', F_K: 'surprise in factor K', 'β_(i,K)': 'sensitivity of share i to factor K', 'λ_K': 'risk premium of factor K', 'β_(i,MKT)': 'sensitivity of share i to the market factor' },
  'r1-deriv-01': { T: 'delivery date' },
  'r1-deriv-04': { S_T: 'spot price at time T', PV_0: 'present value today', C: 'costs of holding the asset', I: 'income from holding the asset', 'F_(0,f/d)': 'forward rate today, units of f per 1 of d' },
  'r1-deriv-05': { PV_0: 'present value today', PV_t: 'present value at time t', I: 'income from holding the asset', C: 'costs of holding the asset', A: 'years to the start of the forward period', B: 'years to the end of the forward period', Days_A: 'days in the shorter period', 'Days_(B−A)': 'days in the forward period', Days_B: 'days in the whole period' },
  'r1-deriv-06': { PV_0: 'present value today', I: 'income from holding the asset', C: 'costs of holding the asset', t: 'today, in years since the start' },
  'r1-deriv-07': { i: 'year of the payment' },
  'r1-deriv-08': { t: 'today, in years since the start' },
  'r1-deriv-10': { V_1: 'value of the hedged position after one period, the same up or down', u: 'up move', d: 'down move' },
  'r2-quant-01': { Y_i: 'dependent variable for observation i', b_1: 'slope on the first independent variable', b_2: 'slope on the second independent variable', X_1i: 'first independent variable for observation i', X_2i: 'second independent variable for observation i', Y: 'dependent variable', 's_(b_j)': 'standard error of coefficient j', R: 'multiple correlation; its square is the share of variation explained' },
  'r2-quant-02': { k: 'number of independent variables', b_1: 'slope on the first independent variable', b_2: 'slope on the second independent variable', SE: 'standard error', X_1: 'assumed value of the first independent variable', X_2: 'assumed value of the second', X_k: 'assumed value of the last', Y_f: 'forecast of the dependent variable' },
  'r2-quant-03': { R: 'multiple correlation; its square is the share of variation explained' },
  'r2-quant-04': { 'ε': 'error term', 'Φ': 'cumulative standard normal distribution', X: 'independent variable', D: 'dummy variable, 0 or 1' },
  'r2-quant-05': { b_0: 'intercept', b_1: 'slope on the first term', b_p: 'slope on the value p periods earlier', 'x_(t−k)': 'value k periods earlier', 'x_(t−p)': 'value p periods earlier', 'x_(t−n+1)': 'oldest of the n values averaged', 'θ_1': 'moving-average coefficient', 'ε_(t−q)': 'error q periods earlier' },
  'r2-quant-06': { CV: 'cross-validation', w_1: 'weight on the first input', w_2: 'weight on the second input', x: 'an input feature', 'x_1': 'first input', 'x_2': 'second input', j: 'number of the component' },
  'r2-quant-07': { 'χ': 'chi; its square is the chi-square statistic', F1: 'balance of precision and recall', z: 'the model’s linear score' },
  'r2-econ-01': { 'S_(A/B)': 'spot rate, units of A per 1 of B', 'S_(B/C)': 'spot rate, units of B per 1 of C', 'Offer_(A/B)': 'offer price of B in units of A', 'Bid_(A/B)': 'bid price of B in units of A', 'S_(f/d)': 'spot rate, units of f per 1 of d', 'F_(f/d)': 'forward rate, units of f per 1 of d', 'q_(L/H)': 'real exchange rate, low-yield currency per 1 of high-yield', i_H: 'nominal rate, high-yield currency', i_L: 'nominal rate, low-yield currency', 'π_H': 'expected inflation, high-yield currency', 'π_L': 'expected inflation, low-yield currency', 'φ_H': 'risk premium, high-yield currency', 'φ_L': 'risk premium, low-yield currency', y: 'log of actual output', 'y_potential': 'log of potential output' },
  'r2-econ-02': { R: 'return on equities' },
  'r2-fsa-04': { CET1: 'common equity Tier 1 capital', AT1: 'additional Tier 1 capital' },
  'r2-fsa-05': { Debt_t: 'total debt', 'Debt_(t−1)': 'total debt a year earlier', CA_t: 'current assets', TA_t: 'total assets', 'CA_(t−1)': 'current assets a year earlier', 'TA_(t−1)': 'total assets a year earlier', PPE_t: 'property, plant and equipment', 'PPE_(t−1)': 'property, plant and equipment a year earlier', SGA_t: 'selling, general and administrative expenses', 'SGA_(t−1)': 'selling, general and administrative expenses a year earlier' },
  'r2-fsa-06': { NOA_end: 'net operating assets at the end of the year', NOA_begin: 'net operating assets at the start of the year', P: 'price' },
  'r2-corp-01': { r: 'required return on equity' },
  'r2-corp-03': { b: 'share of earnings retained', R_i: 'return on share i', R_m: 'return on the market', D: 'market value of debt', E: 'market value of equity', ERP_developed: 'equity risk premium of a developed market', CRP: 'country risk premium' },
  'r2-corp-04': { D: 'market value of debt', E: 'market value of equity' },
  'r2-equity-02': { E: 'earnings per share' },
  'r2-equity-04': { S_0: 'sales per share' },
  'r2-equity-05': { q: 'market value over replacement cost', capital_0: 'total capital invested today', t: 'years from now' },
  'r2-equity-06': { D: 'market value of debt', E: 'market value of equity' },
  'r2-fi-01': { B: 'years to the end of the forward period', A: 'years to the start of the forward period', f: 'forward rate: f(1,1) starts in 1 year and lasts 1 year', rate_N: 'swap rate for N years', yield_N: 'government yield for N years', t: 'year of the cash flow', D_S: 'sensitivity to slope', D_C: 'sensitivity to curvature' },
  'r2-fi-02': { t: 'time in years', f: 'forward rate: f(t, 1) starts at t and lasts 1 year', r_lowest: 'lowest rate at that date in the tree' },
  'r2-fi-03': { V: 'value at the node if the option is not used', r_lower: 'the lower rate of a neighbouring pair', 'σ': 'interest rate volatility', 'PV_+': 'price after the curve rises', Z: 'zero-volatility' },
  'r2-fi-04': { P: 'price of the bond', S: 'credit spread', S_i: 'credit spread in rating i', A: 'value of the company’s assets', 'σ': 'volatility of the assets', T: 'years to the debt’s maturity' },
  'r2-fi-05': { t: 'year', Notional_1: 'notional of the first CDS', Duration_1: 'duration of the first CDS', Notional_2: 'notional of the second CDS', Duration_2: 'duration of the second CDS' },
  'r2-deriv-01': { S_t: 'spot price now', t: 'today, in years since the start', 'L_(T−g)': 'market reference rate for the time left', 't_(T−g)': 'time left, as a fraction of a year', MRR_set: 'floating rate already set for the next payment', 'S_(last reset)': 'index level at the last payment date' },
  'r2-deriv-02': { c: 'call value today', p: 'put value today', 'γT': 'income yield times years to expiration', d_1: 'first term of the Black-Scholes-Merton model', d_2: 'second term: d₁ less σ√T', t_2: 'years to the end of the FRA period' },
  'r2-alt-03': { P_0: 'price today', n: 'years in the forecast' },
  'r2-alt-04': { 'F_(K,t)': 'return on factor K in month t', 'ε_t': 'part not explained in month t', loading_k: 'exposure to factor k' },
  'r2-port-01': { y: 'log of actual output', y_n: 'log of normal, or potential, output', E_1: 'earnings per share expected next year' },
  'r2-port-03': { cost_A: 'yearly cost of fund A', cost_B: 'yearly cost of fund B' },
  'r2-port-04': { 'b_(p,K)': 'portfolio’s sensitivity to factor K', R_p: 'portfolio’s return', 'b_(i,K)': 'sensitivity of asset i to factor K', s: 'standard deviation of what is in the brackets' },
  'r2-port-05': { P: 'the portfolio', 'σ_E': 'standard deviation of equities', 'σ_B': 'standard deviation of bonds', VaR_after: 'value at risk with the change', VaR_before: 'value at risk without it', i: 'position i', R_i: 'return on asset i', 'σ_A': 'volatility of the assets', 'σ_L': 'volatility of the liabilities' },
  'r2-port-06': { y_mean: 'mean of y', Sharpe_monthly: 'Sharpe ratio from monthly returns', R_mean: 'mean return', s: 'standard deviation of returns' },
  'r2-ethics-04': { 'σ_p': 'standard deviation of the portfolio', w_1: 'weight of asset 1', 'σ_1': 'standard deviation of asset 1', w_2: 'weight of asset 2', 'σ_2': 'standard deviation of asset 2', 'ρ': 'correlation of the two returns' }
};
