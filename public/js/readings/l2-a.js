/* Level II reading pages: quantitative methods, financial statement analysis, corporate issuers and equity valuation.
   Readings that the hands-on topics already teach are linked from the Readings page instead. Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r2-quant-04',
    walk: { intro: 'A salary model: Salary (₹ lakh) = 40 + 2.5 × Years + 6 × MBA, where MBA is 1 for MBA holders and 0 otherwise.',
      steps: ['For someone with 8 years and no MBA: 40 + 2.5 × 8 = 60.', 'For someone with 8 years and an MBA: 60 + 6 = <b>66</b>.', 'The dummy shifts the intercept: MBA holders earn 6 more at every level of experience.', 'The slope on Years (2.5) is the same for both groups, unless you add an interaction term.'],
      end: 'A dummy coefficient is the difference between the group coded 1 and the base group, holding the other variables fixed.' },
    struggle: 'Three extensions arrive at once: points that bend the line, categories coded as 0s and 1s, and a model for yes-or-no outcomes.',
    flow: 'A regression can be pulled around by a few unusual points, so first find them. Then extend the model: dummy variables bring categories in, and logistic regression handles outcomes that are only yes or no.',
    ideas: [
      { h: 'Influential observations: leverage and outliers',
        p: 'High leverage means an extreme value of an independent variable; an outlier has an extreme value of the dependent variable (a large residual). Flag leverage above 3 × (k + 1) / n, and studentised residuals beyond the critical t. Cook’s distance combines both: values above about 1 (or above 2√(k/n)) suggest a point changes the results.',
        eg: 'One mega-cap in a sample of small companies can tilt the whole line toward it.',
        trap: 'An influential point isn’t automatically an error. Check it, don’t just delete it.' },
      { h: 'Dummy variables',
        p: 'A dummy takes the value 1 or 0. An intercept dummy shifts the line up or down; a slope dummy (dummy × X) changes the slope for that group. With n categories, use n − 1 dummies; the left-out category is the base.',
        eg: 'Four quarters need three dummies; the quarter left out is the base the others are compared with.',
        trap: 'Using a dummy for every category alongside an intercept creates perfect multicollinearity (the dummy trap).' },
      { h: 'Logistic regression for yes-or-no outcomes',
        p: 'When the outcome is binary (default or not, takeover or not), model the log of the odds: ln(p / (1 − p)) = b₀ + b₁X. Turn a fitted value back into a probability with p = 1 / (1 + e^(−value)). Coefficients are estimated by maximum likelihood.',
        eg: 'A bank scores loan applicants: the model gives the log-odds of default, which convert to a probability between 0 and 1.',
        trap: 'A coefficient changes the log-odds by that amount, not the probability.' },
      { h: 'Reading a logistic model’s fit',
        p: 'Use the likelihood ratio test to compare models and pseudo-R² to compare fit between models on the same data. Pseudo-R² isn’t the share of variation explained, as R² is in linear regression.',
        eg: 'Adding a variable that raises the log-likelihood only slightly may not be worth it.',
        trap: 'Don’t read pseudo-R² as if it were an ordinary R².' }
    ],
    case: {
      title: 'Scoring mid-cap takeover targets',
      intro: '<p style="margin-top:0">An analyst fits two models. A salary model: <strong>Salary = 40 + 2.5 × Years + 6 × MBA</strong>. A takeover model: <strong>ln(odds) = −2 + 0.8 × X</strong>, where X is a cash-richness score. The sample for a third model has <strong>n = 60</strong> companies and <strong>k = 2</strong> independent variables. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Predicted salary (₹ lakh) for an MBA holder with 8 years’ experience?', ans: 66, tol: 0.01, dp: 0, wrong: [{ v: 60, tol: 0.01, msg: 'That leaves out the MBA dummy. Add its coefficient, 6.' }, { v: 54, tol: 0.01, msg: 'The dummy adds to salary for MBA holders.' }], hint: '40 + 2.5 × 8 + 6 × 1.', show: '40 + 20 + 6' },
        { ask: 'For a company with X = 3, the odds of a takeover?', ans: 1.49, tol: 0.01, dp: 2, wrong: [{ v: 0.4, tol: 0.01, msg: 'That is the log-odds. Odds = e raised to it.' }], hint: 'Log-odds = −2 + 0.8 × 3 = 0.4; odds = e^0.4.', show: 'e^0.4' },
        { ask: 'Its probability of a takeover?', unit: ' %', ans: 59.87, tol: 0.05, dp: 2, wrong: [{ v: 40, tol: 0.5, msg: 'That reads the log-odds as a probability. Use p = odds / (1 + odds).' }, { v: 149.18, tol: 0.5, msg: 'A probability can’t exceed 100%. Use odds / (1 + odds).' }], hint: 'p = 1.4918 / (1 + 1.4918).', show: '1.4918 / 2.4918' },
        { ask: 'Leverage above what value marks a point as potentially influential?', ans: 0.15, tol: 0.001, dp: 2, wrong: [{ v: 0.1, tol: 0.001, msg: 'That uses k instead of k + 1. The rule is 3 × (k + 1) / n.' }, { v: 0.05, tol: 0.001, msg: 'Multiply by 3: the rule is 3 × (k + 1) / n.' }], hint: '3 × (2 + 1) / 60.', show: '9 / 60' }
      ],
      done: 'Dummies and the logistic link let one regression handle categories and yes-or-no outcomes, as long as a few unusual points aren’t driving the answer.'
    },
    questions: [
      { stem: 'A model of monthly sales uses calendar quarters as categories, with an intercept. How many quarter dummies should it include?',
        options: [
          { text: '3', correct: true },
          { text: '4', tag: 'formula', why: 'Four dummies plus an intercept is the dummy trap: perfect multicollinearity.' },
          { text: '1', tag: 'misread', why: 'One dummy can only separate one quarter from the other three combined.' }
        ],
        explain: 'Use one fewer dummy than categories; the left-out quarter is the base.' },
      { stem: 'A logistic model gives ln(odds) = −1.2 + 0.5 × X. For X = 4, the probability of the event is closest to:',
        options: [
          { text: '69.00%', correct: true },
          { text: '80.00%', tag: 'formula', why: 'That reads the log-odds (0.8) as a probability.' },
          { text: '222.55%', tag: 'formula', why: 'That is the odds, e^0.8 = 2.2255, read as a percentage. Convert with odds / (1 + odds).' }
        ],
        explain: 'Log-odds = 0.8; odds = e^0.8 = 2.2255; p = 2.2255 / 3.2255 = 69.00%.' },
      { stem: 'With n = 50 observations and k = 4 independent variables, an observation is potentially influential if its leverage exceeds:',
        options: [
          { text: '0.30', correct: true },
          { text: '0.24', tag: 'formula', why: 'That uses k instead of k + 1.' },
          { text: '0.10', tag: 'formula', why: 'The rule multiplies by 3: 3 × (k + 1) / n.' }
        ],
        explain: '3 × (4 + 1) / 50 = 0.30.' },
      { stem: 'A model is Y = 10 + 2X + 3D + 1.5(D × X), where D is a dummy. For the group with D = 1, the slope on X is:',
        options: [
          { text: '3.5', correct: true },
          { text: '2', tag: 'misread', why: 'That is the slope for the base group (D = 0).' },
          { text: '5', tag: 'formula', why: 'The intercept dummy (3) shifts the line; it doesn’t change the slope.' }
        ],
        explain: 'The slope dummy adds 1.5 to the base slope of 2.' },
      { stem: 'Logistic regression is the right tool when the dependent variable is:',
        options: [
          { text: 'binary, such as default or no default', correct: true },
          { text: 'continuous and normally distributed', tag: 'misread', why: 'That suits ordinary linear regression.' },
          { text: 'a time series with a trend', tag: 'misread', why: 'That calls for time-series models.' }
        ],
        explain: 'It models the log-odds of a yes-or-no outcome.' }
    ],
    cards: [
      ['Leverage threshold', 'Potentially influential if leverage exceeds 3 × (k + 1) / n.'],
      ['Cook’s distance', 'Combines leverage and residual size; above about 1 (or 2√(k/n)) suggests an influential point.'],
      ['Number of dummies for n categories', 'n − 1, with an intercept; using n causes the dummy trap.'],
      ['Intercept dummy vs slope dummy', 'Intercept dummy shifts the line; slope dummy (D × X) changes the slope for that group.'],
      ['Logistic regression', 'ln(p / (1 − p)) = b₀ + b₁X; p = 1 / (1 + e^(−value)); fitted by maximum likelihood.'],
      ['Pseudo-R²', 'Compares fit of logistic models on the same data; not a share of variance explained.']
    ]
  });

  Rd({
    id: 'r2-fsa-05',
    walk: { intro: 'A retailer’s net income rose 20% while cash from operations fell, and receivables grew far faster than sales.',
      steps: ['Compare earnings with cash: accruals of this size are a warning sign.', 'Check revenue recognition: are sales being booked early, or with easy return terms?', 'Look at the auditor’s report, management changes and pressure to meet targets.', 'Conclusion: treat reported earnings as lower quality until the gap is explained.'] },
    struggle: 'Reporting can follow the rules and still mislead. The reading asks you to judge quality, not just read numbers.',
    flow: 'Quality has two parts: is the reporting faithful and useful, and are the earnings sustainable? Managers have motives and chances to bend the numbers, so learn where they do it, how to spot the signs, and which models help.',
    ideas: [
      { h: 'A spectrum of quality',
        p: 'From best to worst: compliant and decision-useful with sustainable earnings; compliant and useful but with low-quality (unsustainable) earnings; compliant but chosen to bias results; non-compliant; and finally fictitious transactions (fraud).',
        eg: 'A company that keeps its reserves exactly as the rules allow but always at the most flattering end sits in the middle of the spectrum.',
        trap: 'Conservative reporting is still biased; it can let managers release hidden profits later.' },
      { h: 'Why and when it happens',
        p: 'Like fraud, misreporting needs motivation (targets, bonuses, debt covenants), opportunity (weak controls, complex rules, a weak board) and rationalisation (“it’s only timing”).',
        eg: 'A CEO whose bonus depends on hitting an earnings target has a reason to stretch the year-end numbers.',
        trap: 'Opportunity is the factor a company’s controls and governance can most easily reduce.' },
      { h: 'Where the warning signs show',
        p: 'Revenue booked early or with unusual terms; receivables or inventory growing faster than sales; costs capitalised that should be expensed; long asset lives; earnings rising while operating cash flow lags; frequent “one-off” charges; a change of auditor.',
        eg: 'Net income ₹120 crore with operating cash flow of ₹70 crore leaves ₹50 crore of accruals to explain.',
        trap: 'Big accruals compared with cash are a classic sign of low earnings quality.' },
      { h: 'Models that flag problems',
        p: 'The Beneish M-score uses eight ratios to estimate the chance of manipulation: the higher (less negative) the score, the higher the chance; above about −1.78 is a common warning line. The Altman Z-score estimates bankruptcy risk; lower is worse.',
        eg: 'An M-score of −1.5 is a stronger warning than one of −2.5.',
        trap: 'Models give probabilities, not proof; a company can learn to game them.' }
    ],
    case: {
      title: 'A results season that looks too good',
      intro: '<p>A mid-size engineering firm beats forecasts for the eighth quarter in a row. Its days sales outstanding rose from 60 to 95. It started capitalising software development costs this year. Its CFO resigned, and it changed auditors. Its Beneish M-score is −1.4.</p>',
      qa: [
        { q: 'Which signs point to aggressive revenue recognition?', a: '<p>Receivables collected much more slowly (DSO 60 to 95) while results keep beating forecasts.</p>' },
        { q: 'Why does the new capitalisation matter?', a: '<p>It moves costs off the income statement onto the balance sheet, lifting current profit.</p>' },
        { q: 'What do the M-score and the management changes add?', a: '<p>An M-score above −1.78 is a warning; a departing CFO and a new auditor add to the concern.</p>' },
        { q: 'What should the analyst do?', a: '<p>Adjust earnings for the suspect items, lean more on cash flow, and raise the risk premium or recommend caution until explained.</p>' }
      ]
    },
    questions: [
      { stem: 'Net income is ₹120 crore and cash flow from operations is ₹70 crore. Aggregate accruals are:',
        options: [
          { text: '₹50 crore', correct: true },
          { text: '₹190 crore', tag: 'sign', why: 'Accruals are the difference between earnings and cash, not the sum.' },
          { text: '₹70 crore', tag: 'misread', why: 'That is the cash flow.' }
        ],
        explain: '120 − 70 = 50; a large gap lowers earnings quality.' },
      { stem: 'Which Beneish M-score signals the highest chance of manipulation?',
        options: [
          { text: '−1.2', correct: true },
          { text: '−2.4', tag: 'sign', why: 'Lower (more negative) scores mean a lower chance.' },
          { text: '−3.0', tag: 'sign', why: 'This is the least worrying of the three.' }
        ],
        explain: 'Higher M-scores mean a higher probability of manipulation.' },
      { stem: 'Which is most likely a warning sign about earnings quality?',
        options: [
          { text: 'Receivables growing much faster than sales', correct: true },
          { text: 'Operating cash flow above net income', tag: 'sign', why: 'That usually points to higher-quality earnings.' },
          { text: 'A stable, long-serving auditor', tag: 'misread', why: 'Auditor changes, not stability, are a warning sign.' }
        ],
        explain: 'Fast-growing receivables can mean sales booked too early.' },
      { stem: 'Conservative accounting choices:',
        options: [
          { text: 'are still biased and can shift profit into later periods', correct: true },
          { text: 'always give the highest-quality reporting', tag: 'formula', why: 'Bias in either direction lowers decision usefulness.' },
          { text: 'are not allowed under IFRS or US GAAP', tag: 'misread', why: 'They are often within the rules.' }
        ],
        explain: 'Over-conservatism can build hidden reserves released later.' }
    ],
    cards: [
      ['Two parts of reporting quality', 'Faithful, decision-useful reporting; and sustainable, adequate earnings.'],
      ['Conditions for misreporting', 'Motivation, opportunity and rationalisation.'],
      ['Accruals and quality', 'Large accruals relative to cash flow suggest lower earnings quality.'],
      ['Beneish M-score', 'Higher (less negative) means more likely manipulation; about −1.78 is a common threshold.'],
      ['Altman Z-score', 'Estimates bankruptcy risk; lower scores mean higher risk.']
    ]
  });

  Rd({
    id: 'r2-fsa-06',
    walk: { intro: 'A company earns net income of ₹90 crore on average equity of ₹400 crore. Why is its ROE 22.5%?',
      steps: ['Tax burden = net income / EBT = 90 / 120 = 0.75.', 'Interest burden = EBT / EBIT = 120 / 150 = 0.80.', 'EBIT margin = 150 / 1,500 = 10%; asset turnover = 1,500 / 1,000 = 1.5.', 'Leverage = assets / equity = 1,000 / 400 = 2.5. ROE = 0.75 × 0.80 × 10% × 1.5 × 2.5 = <b>22.5%</b>.'],
      end: 'The five parts tell you whether ROE comes from operations, efficiency or borrowing.' },
    struggle: 'The reading is a long case that ties many earlier tools together. The skill is knowing which tool answers which question.',
    flow: 'Start with the question you are trying to answer. Break ROE into its drivers, look at segments to see where profit and capital sit, check earnings quality with accruals and cash, and adjust the statements for anything that hides the true picture.',
    ideas: [
      { h: 'Five-part DuPont',
        p: 'ROE = tax burden × interest burden × EBIT margin × asset turnover × financial leverage. Each part isolates one driver: tax, financing cost, operating profitability, efficiency and borrowing.',
        eg: 'Two companies both earning 15% ROE can be one with fat margins and one with heavy borrowing.',
        trap: 'A higher interest burden ratio means less interest cost (closer to 1 is better).' },
      { h: 'Segments and capital allocation',
        p: 'Segment data show which businesses earn their keep: compare each segment’s EBIT margin, its return on assets and its share of capital spending.',
        eg: 'If a low-return segment gets most of the capex, management may be throwing good money after bad.',
        trap: 'Compare capex share with return, not just with revenue share.' },
      { h: 'Earnings quality with accruals',
        p: 'The balance-sheet accruals ratio = (net operating assets at end − at start) / average net operating assets. A high or rising ratio means earnings lean more on accruals than on cash.',
        eg: 'Net operating assets rising from ₹800 crore to ₹1,000 crore gives an accruals ratio of 200 / 900 = 22.2%.',
        trap: 'Compare the ratio over time and with peers; one year alone says little.' },
      { h: 'Adjusting the statements',
        p: 'Adjust for items that hide the picture: investments in associates, off-balance-sheet obligations, unusual one-off items, and differences in accounting choices between peers.',
        eg: 'A company that owns 30% of a fast-growing associate shows only its share of profit, not the associate’s sales or debt.',
        trap: 'Equity-method profit lifts net income but not EBIT or revenue, which flatters margins.' }
    ],
    case: {
      title: 'What drives Sahyadri Industries’ ROE?',
      intro: '<p style="margin-top:0">Sahyadri Industries: revenue <strong>₹1,500 crore</strong>, EBIT <strong>₹150 crore</strong>, EBT <strong>₹120 crore</strong>, net income <strong>₹90 crore</strong>, average total assets <strong>₹1,000 crore</strong>, average equity <strong>₹400 crore</strong>. Give ratios to two decimals.</p>',
      steps: [
        { ask: 'Tax burden?', ans: 0.75, tol: 0.001, dp: 2, wrong: [{ v: 0.6, tol: 0.001, msg: 'That is net income over EBIT. Tax burden is net income over EBT.' }], hint: 'Net income / EBT.', show: '90 / 120' },
        { ask: 'Interest burden?', ans: 0.8, tol: 0.001, dp: 2, wrong: [{ v: 1.25, tol: 0.001, msg: 'Flip it: EBT over EBIT.' }], hint: 'EBT / EBIT.', show: '120 / 150' },
        { ask: 'Asset turnover?', ans: 1.5, tol: 0.001, dp: 2, wrong: [{ v: 3.75, tol: 0.01, msg: 'That divides revenue by equity. Use total assets.' }], hint: 'Revenue / average total assets.', show: '1,500 / 1,000' },
        { ask: 'Financial leverage?', ans: 2.5, tol: 0.001, dp: 2, wrong: [{ v: 0.4, tol: 0.001, msg: 'Flip it: assets over equity.' }], hint: 'Average assets / average equity.', show: '1,000 / 400' },
        { ask: 'ROE from the five parts?', unit: ' %', ans: 22.5, tol: 0.01, dp: 2, wrong: [{ v: 9, tol: 0.01, msg: 'That is return on assets. Multiply by leverage, 2.5.' }], hint: '0.75 × 0.80 × 10% × 1.5 × 2.5.', show: '0.75 × 0.80 × 10 × 1.5 × 2.5' }
      ],
      done: 'Sahyadri’s 22.5% ROE rests on 9% return on assets lifted by leverage of 2.5. A peer with the same ROE and lower leverage would be earning it from operations.'
    },
    questions: [
      { stem: 'Net operating assets rose from ₹800 crore to ₹1,000 crore. The balance-sheet accruals ratio is closest to:',
        options: [
          { text: '22.22%', correct: true },
          { text: '20.00%', tag: 'formula', why: 'Divide by the average net operating assets (900), not the ending amount.' },
          { text: '25.00%', tag: 'formula', why: 'Divide by the average (900), not the opening amount.' }
        ],
        explain: '200 / ((800 + 1,000) / 2) = 22.22%.' },
      { stem: 'An interest burden ratio closer to 1 means:',
        options: [
          { text: 'lower interest costs relative to EBIT', correct: true },
          { text: 'higher interest costs', tag: 'sign', why: 'EBT close to EBIT means little interest is paid.' },
          { text: 'higher taxes', tag: 'misread', why: 'Taxes appear in the tax burden.' }
        ],
        explain: 'Interest burden = EBT / EBIT.' },
      { stem: 'A segment earns the lowest return on assets but receives the largest share of capital spending. This most likely suggests:',
        options: [
          { text: 'capital may be poorly allocated', correct: true },
          { text: 'the segment is the company’s best performer', tag: 'misread', why: 'Its return is the lowest.' },
          { text: 'the company’s leverage is too high', tag: 'misread', why: 'Segment capex says nothing directly about leverage.' }
        ],
        explain: 'Capital should flow to segments that earn more than their cost.' },
      { stem: 'Two companies have the same ROE. Company A has higher financial leverage. Compared with B, A most likely has:',
        options: [
          { text: 'a lower return on assets', correct: true },
          { text: 'a higher return on assets', tag: 'sign', why: 'With the same ROE, more leverage means less return from assets.' },
          { text: 'a lower interest burden ratio for certain', tag: 'misread', why: 'Not certain; leverage and interest burden aren’t the same measure.' }
        ],
        explain: 'ROE = ROA × leverage; same ROE with more leverage means lower ROA.' }
    ],
    cards: [
      ['Five-part DuPont', 'ROE = (NI/EBT) × (EBT/EBIT) × (EBIT/Revenue) × (Revenue/Assets) × (Assets/Equity).'],
      ['Tax burden and interest burden', 'Tax burden = NI / EBT; interest burden = EBT / EBIT; closer to 1 is better.'],
      ['Balance-sheet accruals ratio', '(NOA end − NOA start) / average NOA; higher means lower earnings quality.'],
      ['Segment analysis', 'Compare each segment’s return with its share of capex.'],
      ['Equity-method income', 'Lifts net income but not revenue or EBIT, so it can flatter margins.']
    ]
  });

  Rd({
    id: 'r2-corp-02',
    walk: { intro: 'An analyst values a cement maker facing a new carbon tax.',
      steps: ['Materiality: for cement, carbon emissions are a material factor; for a software firm they are not.', 'Quantify: 2 million tonnes of emissions × ₹500 per tonne = ₹100 crore a year of new cost.', 'Build it into forecasts: lower margins, or higher capex to cut emissions.', 'Check governance: does the board have a credible plan? Adjust the valuation and risk view.'] },
    struggle: 'ESG can feel vague. The reading makes it concrete: find the factors that matter for this company, then put them into the numbers.',
    flow: 'Not every ESG factor matters to every company. Find the material ones for the industry, judge governance, choose an investment approach, and turn the findings into forecasts, discount rates or scenarios.',
    ideas: [
      { h: 'Materiality depends on the industry',
        p: 'A factor is material if it could change the company’s value. Water use matters for a beverage maker, data privacy for a bank, emissions for a utility. Industry frameworks help identify them.',
        eg: 'Worker safety is material for a mining company; for an asset manager, it barely moves the value.',
        trap: 'An ESG rating isn’t the same as materiality analysis; ratings can weigh factors that don’t affect value.' },
      { h: 'Governance first',
        p: 'Look at board independence and skills, the split of CEO and chair, ownership and voting structures (dual-class shares, controlling families), related-party transactions, executive pay and shareholder rights.',
        eg: 'A family that controls 60% of votes with 20% of the shares can push decisions that suit the family over minority holders.',
        trap: 'Strong governance on paper can hide weak practice; check what the board has actually done.' },
      { h: 'Ways to invest with ESG',
        p: 'Exclusionary screening (leave out sectors), best-in-class (pick leaders within each sector), thematic investing (clean energy), impact investing (measurable outcomes), engagement and voting, and full ESG integration into analysis.',
        eg: 'A fund that drops tobacco shares uses exclusionary screening; one that picks the lowest-emission utility in each market uses best-in-class.',
        trap: 'Exclusion narrows the universe and can raise tracking error against a broad index.' },
      { h: 'Putting ESG into valuation',
        p: 'Adjust revenue (lost customers, new markets), costs (carbon taxes, fines), capex (cleaner plants) and asset lives (stranded assets). Some analysts adjust the discount rate instead; scenario analysis helps with uncertain outcomes.',
        eg: 'A coal plant expected to close five years early has a shorter life in the model, lowering its value.',
        trap: 'Counting the same risk in both the cash flows and the discount rate double-counts it.' }
    ],
    case: {
      title: 'Valuing Deccan Cement under a carbon price',
      intro: '<p>Deccan Cement emits 2 million tonnes of CO₂ a year. A carbon tax of ₹500 a tonne starts in two years. The founder’s family holds 55% of votes through a special share class. A new kiln that cuts emissions by 30% costs ₹400 crore.</p>',
      qa: [
        { q: 'What is the annual cost of the tax at current emissions?', a: '<p>2 million × ₹500 = <strong>₹100 crore</strong> a year.</p>' },
        { q: 'How should the analyst use the new kiln option?', a: '<p>Model both paths: pay the tax, or invest ₹400 crore to cut the tax by about ₹30 crore a year, and compare values.</p>' },
        { q: 'What governance issue matters?', a: '<p>The dual-class structure gives the family control, so minority shareholders depend on its choices.</p>' },
        { q: 'How should the risk enter the valuation?', a: '<p>Mainly in the cash flows (tax, capex); avoid also raising the discount rate for the same risk.</p>' }
      ]
    },
    questions: [
      { stem: 'A company emits 2 million tonnes of CO₂ a year and faces a tax of ₹500 a tonne. The annual cost (₹ crore) is:',
        options: [
          { text: '100', correct: true },
          { text: '1,000', tag: 'input', why: '₹1,000 million is ₹100 crore (1 crore = 10 million).' },
          { text: '10', tag: 'input', why: 'Check the units: 2,000,000 × 500 = ₹1 billion = ₹100 crore.' }
        ],
        explain: '2,000,000 × 500 = ₹1,000,000,000 = ₹100 crore.' },
      { stem: 'A fund invests only in companies with the best ESG scores within each sector. This approach is:',
        options: [
          { text: 'best-in-class', correct: true },
          { text: 'exclusionary screening', tag: 'misread', why: 'Exclusion removes whole sectors or activities.' },
          { text: 'thematic investing', tag: 'misread', why: 'Thematic investing targets a theme, such as clean energy.' }
        ],
        explain: 'Best-in-class keeps every sector but picks its leaders.' },
      { stem: 'Which ESG factor is most likely material for a commercial bank?',
        options: [
          { text: 'Data privacy and security', correct: true },
          { text: 'Water use in production', tag: 'misread', why: 'Banks use little water in operations.' },
          { text: 'Mine site rehabilitation', tag: 'misread', why: 'That matters for miners.' }
        ],
        explain: 'Banks hold sensitive customer data; breaches can be very costly.' },
      { stem: 'An analyst raises both the forecast costs and the discount rate for the same carbon risk. The main problem is:',
        options: [
          { text: 'double-counting the risk', correct: true },
          { text: 'ignoring materiality', tag: 'misread', why: 'The risk is being included, perhaps twice.' },
          { text: 'using exclusionary screening', tag: 'misread', why: 'That is a portfolio approach, not a valuation method.' }
        ],
        explain: 'Put the risk in the cash flows or the rate, not both.' }
    ],
    cards: [
      ['ESG materiality', 'A factor is material if it could change the company’s value; it varies by industry.'],
      ['Governance checks', 'Board independence, CEO/chair split, ownership and voting, related-party deals, pay, shareholder rights.'],
      ['ESG investment approaches', 'Exclusion, best-in-class, thematic, impact, engagement, full integration.'],
      ['ESG in valuation', 'Adjust revenue, costs, capex and asset lives; or the discount rate; or use scenarios.'],
      ['Stranded assets', 'Assets that lose value early because of regulation or changing demand.']
    ]
  });

  Rd({
    id: 'r2-corp-04',
    walk: { intro: 'An acquirer offers ₹250 a share for a target trading at ₹200.',
      steps: ['Premium = (250 − 200) / 200 = 25%.', 'Check against comparable deals: if similar companies sold at 9 times EBITDA, value the target the same way.', 'EV = 9 × ₹80 crore EBITDA = ₹720 crore; less ₹120 crore net debt = ₹600 crore equity.', 'With 2.5 crore shares, that is ₹240 a share, so the ₹250 offer is a little rich.'] },
    struggle: 'Many kinds of restructuring, each with its own reasons. Valuation uses the same three tools throughout.',
    flow: 'Companies grow, shrink or reshape themselves. Learn the types of action and why managers take them, then value the target with comparable companies, comparable transactions and a premium check, and look at the effect on the combined company.',
    ideas: [
      { h: 'Investment actions',
        p: 'Equity investments (minority stakes), joint ventures and acquisitions. Reasons include growth, synergies, access to new markets or technology, and buying undervalued assets.',
        eg: 'A carmaker buys 20% of a battery start-up to secure supply and learn the technology.',
        trap: 'Synergies are often overestimated, so many acquirers overpay.' },
      { h: 'Divestment actions',
        p: 'Sales of a division to another company, spin-offs (shares of the unit given to existing shareholders) and split-offs. Reasons include focus, unlocking value hidden in a conglomerate, or raising cash.',
        eg: 'A conglomerate spins off its consumer arm so investors can value it separately from heavy industry.',
        trap: 'A spin-off raises no cash for the parent; a sale does.' },
      { h: 'Restructuring actions',
        p: 'Cost cutting, balance-sheet changes (sale and leaseback, debt changes, buybacks), and reorganisation, including in bankruptcy. The aim is better returns from the same business.',
        eg: 'A company sells its head office and leases it back to free up cash.',
        trap: 'Restructuring charges are often treated as one-off, but some companies have them every year.' },
      { h: 'Three ways to value a target',
        p: 'Comparable companies: apply peers’ trading multiples, then add a takeover premium. Comparable transactions: apply multiples paid in past deals, which already include a premium. Premium analysis: compare the offer with the pre-announcement price.',
        eg: 'Peers trade at 15 times earnings; the target earns ₹12 a share; with a 20% premium, value is ₹216.',
        trap: 'Don’t add a premium to a comparable-transaction value; deal multiples already include one.' }
    ],
    case: {
      title: 'Is ₹250 a fair offer for Kaveri Tech?',
      intro: '<p style="margin-top:0">An acquirer offers <strong>₹250</strong> a share for Kaveri Tech, which traded at <strong>₹200</strong> before the bid. Recent comparable deals were done at a median <strong>9×</strong> EBITDA. Kaveri’s EBITDA is <strong>₹80 crore</strong>, net debt <strong>₹120 crore</strong>, and it has <strong>2.5 crore</strong> shares.</p>',
      steps: [
        { ask: 'Takeover premium on the offer?', unit: ' %', ans: 25, tol: 0.01, dp: 2, wrong: [{ v: 20, tol: 0.01, msg: 'Divide by the pre-bid price (200), not the offer.' }], hint: '(250 − 200) / 200.', show: '50 / 200' },
        { ask: 'Enterprise value from comparable transactions (₹ crore)?', ans: 720, tol: 0.5, dp: 0, wrong: [{ v: 600, tol: 0.5, msg: 'That already subtracts net debt. First find EV: 9 × 80.' }], hint: '9 × EBITDA.', show: '9 × 80' },
        { ask: 'Equity value (₹ crore)?', ans: 600, tol: 0.5, dp: 0, wrong: [{ v: 840, tol: 0.5, msg: 'Subtract net debt from EV, don’t add it.' }], hint: 'EV − net debt.', show: '720 − 120' },
        { ask: 'Value per share (₹)?', ans: 240, tol: 0.5, dp: 0, wrong: [{ v: 288, tol: 0.5, msg: 'Don’t add a premium: deal multiples already include one.' }], hint: 'Equity value / shares.', show: '600 / 2.5' }
      ],
      done: 'Comparable deals suggest about ₹240 a share, so the ₹250 offer is slightly generous to Kaveri’s shareholders.'
    },
    questions: [
      { stem: 'Peers trade at 15 times earnings. The target earns ₹12 a share and a 20% takeover premium is typical. A comparable-company value per share is:',
        options: [
          { text: '₹216', correct: true },
          { text: '₹180', tag: 'formula', why: 'That leaves out the takeover premium.' },
          { text: '₹225', tag: 'formula', why: 'Apply the premium to ₹180: 180 × 1.2.' }
        ],
        explain: '15 × 12 = 180; × 1.2 = 216.' },
      { stem: 'A company with ₹1,000 crore of debt and EBITDA of ₹250 crore sells a division (EBITDA ₹50 crore) for ₹300 crore and repays debt. Debt / EBITDA afterwards is:',
        options: [
          { text: '3.5', correct: true },
          { text: '2.8', tag: 'formula', why: 'That keeps the sold division’s EBITDA. After the sale EBITDA is 200.' },
          { text: '4.0', tag: 'misread', why: 'That is the ratio before the sale.' }
        ],
        explain: '(1,000 − 300) / (250 − 50) = 700 / 200 = 3.5.' },
      { stem: 'Which action raises cash for the parent company?',
        options: [
          { text: 'Selling a division to another company', correct: true },
          { text: 'A spin-off of a division to existing shareholders', tag: 'misread', why: 'A spin-off distributes shares; no cash comes in.' },
          { text: 'A share buyback', tag: 'sign', why: 'A buyback uses cash.' }
        ],
        explain: 'Only a sale brings in proceeds.' },
      { stem: 'When valuing a target with comparable transactions, an analyst should:',
        options: [
          { text: 'not add a separate takeover premium', correct: true },
          { text: 'add the typical takeover premium', tag: 'formula', why: 'Deal multiples already include the premium paid.' },
          { text: 'use only the target’s own trading multiple', tag: 'misread', why: 'That is not a comparable-transaction approach.' }
        ],
        explain: 'Past deal prices already reflect control premiums.' }
    ],
    cards: [
      ['Investment, divestment, restructuring', 'Buy or invest; sell, spin off or split off; cut costs or reshape the balance sheet.'],
      ['Spin-off vs sale', 'A spin-off gives shares to existing holders and raises no cash; a sale brings in proceeds.'],
      ['Comparable company analysis', 'Apply peer trading multiples, then add a takeover premium.'],
      ['Comparable transaction analysis', 'Apply multiples paid in past deals; no extra premium.'],
      ['Takeover premium', '(Offer − pre-announcement price) / pre-announcement price.']
    ]
  });

  Rd({
    id: 'r2-equity-01',
    walk: { intro: 'An analyst thinks a share is worth ₹120. It trades at ₹100.',
      steps: ['Perceived mispricing: 120 − 100 = ₹20.', 'Part of that may be her estimate being wrong, and part a true mispricing.', 'If she expects 12% a year but investors require 10%, the expected alpha is 2%.', 'Before acting, she checks how confident she is in each input.'] },
    struggle: 'Many models exist. The skill is choosing one that suits the company and the purpose.',
    flow: 'Decide what “value” means here (going concern, liquidation, fair value), understand the business and its industry, forecast, choose a model that fits, and turn the forecasts into a value, then compare it with the price.',
    ideas: [
      { h: 'Definitions of value',
        p: 'Intrinsic value is what the asset is worth given full understanding; going-concern value assumes the business keeps running; liquidation value assumes it is sold off; fair value is the price in an orderly sale between willing parties.',
        eg: 'A struggling retailer may be worth more broken up and sold (liquidation) than run on (going concern).',
        trap: 'Investment value to one buyer (with synergies) can exceed fair value.' },
      { h: 'Mispricing and alpha',
        p: 'Value − price = true mispricing + error in the value estimate. Ex ante alpha = expected return − required return; ex post alpha = actual return − required return.',
        eg: 'Expecting 12% from a share whose required return is 10% gives an ex ante alpha of 2%.',
        trap: 'A gap between value and price may just mean your estimate is wrong.' },
      { h: 'The valuation process',
        p: 'Understand the business and its industry; forecast performance; select a model; convert forecasts to a value; apply the conclusion. Check the quality of the financial reports along the way.',
        eg: 'Forecasting a bank’s loans and deposits comes before choosing a model for it.',
        trap: 'The model choice should follow from the business, not the other way round.' },
      { h: 'Choosing a model',
        p: 'Absolute models (dividend discount, free cash flow, residual income, asset-based) estimate value directly. Relative models (multiples) compare with peers. Sum-of-the-parts values each division separately; conglomerates often trade at a discount to that sum.',
        eg: 'A mature utility paying steady dividends suits a dividend model; a loss-making start-up may need free cash flow or multiples of sales.',
        trap: 'Multiples show relative value only; a whole sector can be overvalued.' }
    ],
    case: {
      title: 'Which model for which company?',
      intro: '<p>An analyst covers three companies: a utility that pays out 80% of earnings as steady dividends; a fast-growing software firm that pays no dividends and has negative free cash flow; and a conglomerate with cement, finance and retail arms.</p>',
      qa: [
        { q: 'Which model suits the utility?', a: '<p>A <strong>dividend discount model</strong>: dividends are stable and tied to earnings.</p>' },
        { q: 'What about the software firm?', a: '<p>No dividends and negative free cash flow now: use a multi-stage free cash flow model with a later positive phase, or <strong>price-to-sales</strong> multiples, or residual income.</p>' },
        { q: 'How should the conglomerate be valued?', a: '<p><strong>Sum of the parts</strong>: value each arm with a method that suits it, then add them up.</p>' },
        { q: 'Why might the conglomerate trade below its sum of the parts?', a: '<p>A <strong>conglomerate discount</strong>: poor capital allocation between divisions, less transparency, or investors preferring focused firms.</p>' }
      ]
    },
    questions: [
      { stem: 'An analyst expects a share to return 12% a year; its required return is 10%. Ex ante alpha is:',
        options: [
          { text: '2%', correct: true },
          { text: '22%', tag: 'sign', why: 'Alpha is the difference, not the sum.' },
          { text: '12%', tag: 'misread', why: 'That is the expected return.' }
        ],
        explain: 'Ex ante alpha = expected − required.' },
      { stem: 'An analyst estimates a value of ₹120 for a share priced at ₹100. The difference of ₹20 equals:',
        options: [
          { text: 'true mispricing plus error in the value estimate', correct: true },
          { text: 'true mispricing only', tag: 'formula', why: 'Her estimate may be wrong.' },
          { text: 'the share’s required return', tag: 'misread', why: 'Required return is a rate, not a price gap.' }
        ],
        explain: 'Perceived mispricing has two parts.' },
      { stem: 'A conglomerate’s market value is below the sum of its divisions’ values. This is called:',
        options: [
          { text: 'a conglomerate discount', correct: true },
          { text: 'a takeover premium', tag: 'misread', why: 'That is extra paid for control.' },
          { text: 'liquidation value', tag: 'misread', why: 'That assumes the business is sold off.' }
        ],
        explain: 'Investors often value diversified groups below their parts.' },
      { stem: 'Which value assumes the company keeps operating?',
        options: [
          { text: 'Going-concern value', correct: true },
          { text: 'Liquidation value', tag: 'sign', why: 'That assumes the company is broken up and sold.' },
          { text: 'Book value', tag: 'misread', why: 'That is an accounting figure, not a valuation basis.' }
        ],
        explain: 'Going-concern value assumes the business continues.' }
    ],
    cards: [
      ['Intrinsic, going-concern, liquidation, fair value', 'True worth; value if it keeps running; value if sold off; orderly market price.'],
      ['Perceived mispricing', 'Value estimate − price = true mispricing + estimation error.'],
      ['Ex ante vs ex post alpha', 'Expected − required return; actual − required return.'],
      ['Absolute vs relative models', 'Absolute: DDM, FCF, residual income, asset-based. Relative: multiples versus peers.'],
      ['Sum of the parts', 'Value each division separately; a conglomerate discount is common.']
    ]
  });

  Rd({
    id: 'r2-equity-02',
    walk: { intro: 'A company just paid a dividend of ₹2.00, which will grow 5% a year forever. Investors require 10%.',
      steps: ['Next year’s dividend: 2.00 × 1.05 = ₹2.10.', 'Gordon growth model: V = D₁ / (r − g) = 2.10 / (0.10 − 0.05).', 'V = 2.10 / 0.05 = <b>₹42</b>.', 'Growth must be below the required return, or the formula breaks down.'],
      end: 'Use next year’s dividend, D₁, not the one just paid.' },
    struggle: 'Several models with similar formulas, and the classic slip of using D₀ instead of D₁.',
    flow: 'A share is worth the present value of its future dividends. If they grow at a constant rate, use the Gordon model. If growth changes, use two-stage or H-models. Growth itself comes from reinvesting at a good return, and part of a share’s price is the value of growth opportunities.',
    ideas: [
      { h: 'Gordon growth model',
        p: 'V₀ = D₁ / (r − g), where D₁ = D₀ × (1 + g). It suits mature companies growing steadily below the economy’s long-run rate. Rearranged, r = D₁ / P₀ + g gives the market’s implied return.',
        eg: 'A share at ₹60 paying ₹3 next year and growing 5% implies a return of 3/60 + 5% = 10%.',
        trap: 'Using D₀ in the numerator understates the value.' },
      { h: 'Multi-stage models',
        p: 'Two-stage: forecast dividends during high growth, then add a terminal value at the start of stable growth, all discounted back. H-model: growth falls in a straight line from high to long-run; V = [D₀(1 + gL) + D₀ × H × (gS − gL)] / (r − gL), where H is half the length of the decline.',
        eg: 'A company growing 12% now, slowing to 4% over 10 years, has H = 5.',
        trap: 'In a two-stage model, the terminal value sits at the end of the high-growth period and must be discounted back.' },
      { h: 'Where growth comes from',
        p: 'Sustainable growth = retention ratio × ROE. Reinvesting adds value only if the return on new investment exceeds the required return.',
        eg: 'Keeping 60% of earnings and earning 15% on equity supports 9% growth.',
        trap: 'Growth from reinvesting at less than the required return destroys value.' },
      { h: 'Present value of growth opportunities',
        p: 'V₀ = E₁ / r + PVGO. E₁ / r is the value with no growth (all earnings paid out); PVGO is what the market pays for future growth.',
        eg: 'A share earning ₹4 next year with a 10% required return is worth ₹40 without growth; at ₹50, PVGO is ₹10.',
        trap: 'A high PVGO share is more sensitive to changes in growth expectations.' }
    ],
    case: {
      title: 'Valuing Narmada Power',
      intro: '<p style="margin-top:0">Narmada Power just paid a dividend of <strong>₹2.00</strong>, growing <strong>5%</strong> a year; investors require <strong>10%</strong>. It expects earnings of <strong>₹4.00</strong> next year and its shares trade at <strong>₹50</strong>. A faster-growing peer paid <strong>₹1.00</strong>, with growth of <strong>12%</strong> now falling evenly to <strong>4%</strong> over <strong>10</strong> years; its required return is <strong>9%</strong>.</p>',
      steps: [
        { ask: 'Narmada’s value with the Gordon growth model (₹)?', ans: 42, tol: 0.01, dp: 2, wrong: [{ v: 40, tol: 0.01, msg: 'That uses D₀. Use next year’s dividend: 2.00 × 1.05.' }], hint: 'D₁ / (r − g).', show: '2.10 / 0.05' },
        { ask: 'Narmada’s PVGO at the market price (₹)?', ans: 10, tol: 0.01, dp: 2, wrong: [{ v: 8, tol: 0.01, msg: 'That compares with the Gordon value. PVGO compares price with E₁ / r.' }], hint: 'Price − E₁ / r.', show: '50 − 4 / 0.10' },
        { ask: 'The peer’s value with the H-model (₹)?', ans: 28.8, tol: 0.01, dp: 2, wrong: [{ v: 20.8, tol: 0.01, msg: 'That leaves out the extra-growth term D₀ × H × (gS − gL).' }, { v: 36.8, tol: 0.01, msg: 'H is half the length of the decline: 10 / 2 = 5.' }], hint: '[1 × 1.04 + 1 × 5 × (0.12 − 0.04)] / (0.09 − 0.04).', show: '(1.04 + 0.40) / 0.05' },
        { ask: 'Narmada retains 60% of earnings and earns 15% on equity. Sustainable growth?', unit: ' %', ans: 9, tol: 0.01, dp: 2, wrong: [{ v: 6, tol: 0.01, msg: 'Use the retention ratio (0.6), not the payout ratio (0.4).' }], hint: 'b × ROE.', show: '0.6 × 15' }
      ],
      done: 'At ₹50, the market pays ₹10 for Narmada’s growth above the ₹42 the Gordon model gives at 5% growth. If it can sustain 9%, the gap may be justified.'
    },
    questions: [
      { stem: 'A share just paid ₹1.00. Dividends grow 20% for two years, then 5% forever. Required return is 10%. Its value is closest to:',
        options: [
          { text: '₹27.27', correct: true },
          { text: '₹30.24', tag: 'formula', why: 'That is the terminal value at year 2, not discounted.' },
          { text: '₹25.00', tag: 'formula', why: 'Include the high-growth dividends and discount the terminal value.' }
        ],
        explain: 'D₁ = 1.20, D₂ = 1.44, P₂ = 1.512 / 0.05 = 30.24; V = 1.20/1.10 + (1.44 + 30.24)/1.21 = 27.27.' },
      { stem: 'Payout ratio 40%, growth 6%, required return 10%. The justified leading P/E is:',
        options: [
          { text: '10.0', correct: true },
          { text: '15.0', tag: 'formula', why: 'That uses the retention ratio (0.6) instead of the payout ratio.' },
          { text: '10.6', tag: 'formula', why: 'That is the trailing P/E, multiplied by (1 + g).' }
        ],
        explain: 'Leading P/E = payout / (r − g) = 0.4 / 0.04 = 10.' },
      { stem: 'A share trades at ₹60, next year’s dividend is ₹3 and growth is 5%. The implied required return is:',
        options: [
          { text: '10%', correct: true },
          { text: '5%', tag: 'misread', why: 'That is the growth rate alone; add the dividend yield.' },
          { text: '0%', tag: 'sign', why: 'Required return = dividend yield + growth.' }
        ],
        explain: 'r = D₁ / P₀ + g = 5% + 5%.' },
      { stem: 'The Gordon growth model is least suitable for:',
        options: [
          { text: 'a young company growing faster than the required return', correct: true },
          { text: 'a mature utility with steady dividends', tag: 'misread', why: 'That is its ideal use.' },
          { text: 'a bank with stable payouts', tag: 'misread', why: 'Stable payouts suit the model.' }
        ],
        explain: 'The model needs g below r and constant.' }
    ],
    cards: [
      ['Gordon growth model', 'V₀ = D₁ / (r − g), with D₁ = D₀(1 + g); needs g < r.'],
      ['H-model', 'V₀ = [D₀(1 + gL) + D₀ × H × (gS − gL)] / (r − gL); H = half the decline period.'],
      ['Sustainable growth', 'g = retention ratio × ROE.'],
      ['PVGO', 'Price − E₁ / r: the value the market places on future growth.'],
      ['Justified P/E from the Gordon model', 'Leading = payout / (r − g); trailing = payout × (1 + g) / (r − g).'],
      ['Implied required return', 'r = D₁ / P₀ + g.']
    ]
  });

  Rd({
    id: 'r2-equity-04',
    walk: { intro: 'A company pays out half its earnings, grows 6% a year, and investors require 11%.',
      steps: ['Justified trailing P/E = payout × (1 + g) / (r − g).', '= 0.5 × 1.06 / (0.11 − 0.06).', '= 0.53 / 0.05 = <b>10.6</b>.', 'If it trades at 14 times earnings, it looks expensive on fundamentals.'] },
    struggle: 'Many multiples, each with a right and wrong time to use it, and the choice between price and enterprise value.',
    flow: 'Multiples compare a share’s price with earnings, book value, sales or cash flow. Two ways to judge them: against what fundamentals justify, or against similar companies. Enterprise value multiples look at the whole firm, so they handle different debt levels better.',
    ideas: [
      { h: 'Justified multiples from fundamentals',
        p: 'Justified trailing P/E = payout × (1 + g) / (r − g); justified leading P/E = payout / (r − g); justified P/B = (ROE − g) / (r − g).',
        eg: 'With ROE 15%, growth 6% and required return 11%, P/B = 9 / 5 = 1.8.',
        trap: 'P/B above 1 is justified only when ROE beats the required return.' },
      { h: 'Comparables',
        p: 'Compare a company’s multiple with a peer median or average, or with an index. Adjust for differences in growth and risk; the PEG ratio (P/E ÷ growth %) is a rough fix for growth.',
        eg: 'A P/E of 18 with 12% expected growth gives a PEG of 1.5.',
        trap: 'An average P/E can be pulled up by one very high value; the harmonic mean or median reduces this.' },
      { h: 'Choosing the right multiple',
        p: 'P/E for profitable companies with stable earnings; P/B for banks and asset-heavy firms; P/S when earnings are negative or volatile; P/CF when accruals distort earnings.',
        eg: 'A loss-making start-up has no meaningful P/E, so analysts use price to sales.',
        trap: 'P/S ignores costs: high sales don’t mean profits.' },
      { h: 'Enterprise value multiples',
        p: 'EV = market value of equity + debt + preferred + minority interest − cash. EV/EBITDA compares companies with different debt levels and depreciation policies.',
        eg: 'Market cap ₹800 crore, debt ₹300 crore, cash ₹100 crore gives EV ₹1,000 crore; with EBITDA ₹125 crore, EV/EBITDA = 8.',
        trap: 'Match numerator and denominator: EV with EBITDA (all capital providers), price with EPS (shareholders).' }
    ],
    case: {
      title: 'Is Godavari Retail cheap?',
      intro: '<p style="margin-top:0">Godavari Retail pays out <strong>50%</strong> of earnings, grows <strong>6%</strong> a year, earns ROE of <strong>15%</strong>, and investors require <strong>11%</strong>. Its market cap is <strong>₹800 crore</strong>, debt <strong>₹300 crore</strong>, cash <strong>₹100 crore</strong>, and EBITDA <strong>₹125 crore</strong>.</p>',
      steps: [
        { ask: 'Justified trailing P/E?', ans: 10.6, tol: 0.01, dp: 2, wrong: [{ v: 10, tol: 0.01, msg: 'That is the leading P/E. Trailing multiplies by (1 + g).' }], hint: '0.5 × 1.06 / (0.11 − 0.06).', show: '0.53 / 0.05' },
        { ask: 'Justified P/B?', ans: 1.8, tol: 0.01, dp: 2, wrong: [{ v: 3, tol: 0.01, msg: 'That divides ROE by (r − g). Subtract g from ROE first.' }], hint: '(ROE − g) / (r − g).', show: '(15 − 6) / (11 − 6)' },
        { ask: 'Enterprise value (₹ crore)?', ans: 1000, tol: 0.5, dp: 0, wrong: [{ v: 1200, tol: 0.5, msg: 'Subtract cash, don’t add it.' }, { v: 1100, tol: 0.5, msg: 'Subtract the cash of ₹100 crore.' }], hint: 'Market cap + debt − cash.', show: '800 + 300 − 100' },
        { ask: 'EV / EBITDA?', ans: 8, tol: 0.01, dp: 2, wrong: [{ v: 6.4, tol: 0.01, msg: 'That uses market cap. Use enterprise value.' }], hint: 'EV / EBITDA.', show: '1,000 / 125' }
      ],
      done: 'Compare these with Godavari’s actual multiples and its peers. If it trades at 8 times EBITDA but peers with similar growth trade at 10, it may be cheap.'
    },
    questions: [
      { stem: 'A share has a P/E of 18 and expected earnings growth of 12% a year. Its PEG ratio is:',
        options: [
          { text: '1.5', correct: true },
          { text: '0.67', tag: 'formula', why: 'That divides growth by P/E. PEG = P/E ÷ growth.' },
          { text: '216', tag: 'formula', why: 'Divide, don’t multiply.' }
        ],
        explain: '18 / 12 = 1.5.' },
      { stem: 'Three peers trade at P/Es of 10, 20 and 40. The harmonic mean P/E is closest to:',
        options: [
          { text: '17.14', correct: true },
          { text: '23.33', tag: 'formula', why: 'That is the arithmetic mean, pulled up by 40.' },
          { text: '20.00', tag: 'misread', why: 'That is the median.' }
        ],
        explain: '3 / (1/10 + 1/20 + 1/40) = 3 / 0.175 = 17.14.' },
      { stem: 'Peers trade at a median 7× EV/EBITDA. The target’s EBITDA is ₹200 crore, net debt ₹400 crore and it has 50 crore shares. Value per share is:',
        options: [
          { text: '₹20', correct: true },
          { text: '₹28', tag: 'formula', why: 'That leaves out net debt. Equity = EV − net debt.' },
          { text: '₹36', tag: 'sign', why: 'Subtract net debt, don’t add it.' }
        ],
        explain: 'EV = 1,400; equity = 1,000; ÷ 50 = ₹20.' },
      { stem: 'Why is EV/EBITDA often preferred to P/E when comparing companies with different debt levels?',
        options: [
          { text: 'It values the whole firm before interest, so leverage distorts it less', correct: true },
          { text: 'It always gives lower values', tag: 'misread', why: 'Its level isn’t the reason.' },
          { text: 'It ignores the company’s debt entirely', tag: 'formula', why: 'EV includes debt; EBITDA is before interest.' }
        ],
        explain: 'Both EV and EBITDA belong to all capital providers.' }
    ],
    cards: [
      ['Justified trailing and leading P/E', 'Trailing = payout(1 + g)/(r − g); leading = payout/(r − g).'],
      ['Justified P/B', '(ROE − g) / (r − g); above 1 only if ROE > r.'],
      ['PEG ratio', 'P/E ÷ expected growth in %; a rough growth adjustment.'],
      ['Harmonic mean', 'Reduces the pull of very high multiples in a peer group.'],
      ['Enterprise value', 'Equity + debt + preferred + minority interest − cash.'],
      ['Which multiple when', 'P/E stable earners; P/B banks; P/S losses; EV/EBITDA different leverage.']
    ]
  });
})();
