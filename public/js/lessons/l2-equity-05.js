/* Level II Equity Valuation, Learning Module 5: Residual Income Valuation.
   Original teaching text written for this site. */
LESSON('r2-equity-05', {
  minutes: 105,
  why: 'An income statement charges a company for its lenders’ money but never for its shareholders’ money. Residual income puts that missing charge back, and so shows whether a company is really creating value or only reporting a profit. This chapter turns that idea into a full valuation model: start from book value, add the present value of future residual income, and adjust the accounts so the answer can be trusted. It also explains why two companies with the same earnings can deserve very different price-to-book ratios.',
  before: ['r2-equity-02', 'r2-equity-03', 'r2-equity-04', 'r1-equity-06'],
  outcomes: [
    'Calculate and interpret residual income, economic value added (EVA) and market value added (MVA)',
    'Describe what residual income models are used for',
    'Calculate the intrinsic value of a share with the residual income model, and compare when value is recognised in this model and in other present value models',
    'Explain the fundamental drivers of residual income',
    'Explain how residual income valuation is connected to the justified price-to-book ratio based on forecast fundamentals',
    'Calculate and interpret the value of a share with single-stage (constant-growth) and multistage residual income models',
    'Calculate the growth rate in residual income implied by a market price-to-book ratio and a required return on equity',
    'Explain continuing residual income and justify an estimate of it at the forecast horizon from the outlook for the company and its industry',
    'Compare residual income models with dividend discount and free cash flow models',
    'Explain the strengths and weaknesses of residual income models and justify choosing one to value a company’s shares',
    'Describe the accounting issues that arise when residual income models are applied, and adjust for them'
  ],
  sections: [
    { id: 'the-idea', h: 'Residual income: profit after paying the shareholders too', los: [0], blocks: [
      { p: 'A company uses two kinds of money. Lenders charge interest, and the income statement subtracts it. Shareholders also expect a return, because they could have invested elsewhere at the same risk. Yet no line of the income statement subtracts that cost. **Net income is profit before the cost of equity.**' },
      { p: '**Residual income** is what is left of net income once shareholders’ required return has been subtracted as well. The amount subtracted is called the **equity charge**: the cost of equity multiplied by the equity capital in use.' },
      { eg: 'You leave a job paying $50,000 to open a bakery, and the bakery makes $42,000 in its first year. The accounts show a profit. You are still $8,000 worse off than in your old job. Residual income thinks like you do: it asks whether the profit beats what the same resources could have earned elsewhere.' },
      { formula: 'RI = Net income − (r × Equity capital)', name: 'Residual income (whole company)', vars: [['RI', 'residual income for the year'], ['r', 'required rate of return on equity (the cost of equity)'], ['Equity capital', 'book value of common equity at the start of the year']], where: 'The product of `r` and equity capital is the equity charge.' },
      { h3: 'A company with a profit that destroys value' },
      { p: 'Halden Ferries has $4,000 million of assets, funded half by debt and half by equity. It reports a healthy-looking profit. The question is whether that profit is large enough for the $2,000 million that shareholders have tied up.' },
      { worked: { title: 'Worked example: positive net income, negative residual income', setup: 'Halden Ferries: EBIT $320 million, debt $2,000 million at a pre-tax interest rate of 6%, equity $2,000 million, tax rate 25%, cost of equity 10%.',
        steps: [
          'Interest: `6% × $2,000 = $120` million',
          'Pre-tax income: `$320 − $120 = $200` million',
          'Net income after 25% tax: `$200 × (1 − 0.25) = $150` million',
          'Equity charge: `10% × $2,000 = $200` million',
          'Residual income: `$150 − $200 = **−$50**` million'
        ],
        answer: 'Halden is profitable in the accounting sense but not in the economic sense. Its return on equity is `150 ÷ 2,000 = 7.5%`, below the 10% shareholders require, so it fell $50 million short of paying for its capital.' } },
      { h3: 'The same answer from the operating side' },
      { p: 'You can also begin with **NOPAT**, net operating profit after tax: `EBIT × (1 − t)`. It is profit before any financing cost, so now you must subtract the charge for both kinds of capital: after-tax interest on debt and the required return on equity.' },
      { worked: { title: 'Worked example: Halden again, starting from NOPAT', setup: 'Same data. All amounts are in $ millions.',
        steps: [
          'NOPAT: `320 × (1 − 0.25) = 240`',
          'After-tax debt charge: `2,000 × 6% × (1 − 0.25) = 90`',
          'Equity charge: `2,000 × 10% = 200`',
          'Total capital charge: `90 + 200 = 290`',
          'Residual income: `240 − 290 = **−50**`'
        ],
        answer: 'The two routes agree. The first subtracts interest inside net income; the second subtracts it as part of the capital charge.' } },
      { trap: 'Match the profit to the charge. Net income already has interest taken out, so subtract only the equity charge. NOPAT has nothing taken out, so subtract the charge for debt and equity. Taking the total capital charge away from net income counts interest twice.' },
      { p: 'A few names mean the same thing: residual income is also called **economic profit** or **abnormal earnings**. If a company earns exactly its cost of equity, residual income is zero. That is not failure: shareholders received precisely what they asked for.' },
      { key: 'Residual income is net income minus the cost of equity times beginning book equity; a company can report a profit and still destroy value.' }
    ] },

    { id: 'per-share', h: 'Residual income per share and the ROE spread', los: [0, 3], blocks: [
      { p: 'To value a share we work per share. Replace net income with earnings per share, `E_t`, and equity capital with book value per share at the start of the year, `B_(t−1)`. Shareholders’ money was at work from the first day of the year, so the charge is on the **opening** balance.' },
      { formula: 'RI_t = E_t − r × B_(t−1)', name: 'Residual income per share', vars: [['RI_t', 'residual income per share in year t'], ['E_t', 'earnings per share in year t'], ['B_(t−1)', 'book value per share at the end of year t − 1, which is the start of year t']] },
      { p: 'Now define return on equity on that same opening book value: `ROE_t = E_t ÷ B_(t−1)`. Then earnings are `ROE_t × B_(t−1)`. Put this into the formula and take the common factor outside the bracket.' },
      { formula: 'RI_t = (ROE_t − r) × B_(t−1)', name: 'Residual income as a spread', vars: [['ROE_t', 'return on beginning-of-year equity'], ['ROE_t − r', 'the spread: return earned above the return required']] },
      { p: 'This version says everything about where residual income comes from: a **spread** multiplied by the **amount of equity** earning that spread. A big spread on a tiny base and a small spread on a huge base can produce the same residual income.' },
      { h3: 'Meet the running example' },
      { p: 'We will follow one invented company, Orrin Tools, for most of the chapter. Its book value today is $20.00 a share and its cost of equity is 10%. An analyst forecasts earnings and dividends per share for three years.' },
      { table: { caption: 'Orrin Tools: forecasts per share, cost of equity 10%', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Opening book value `B_(t−1)`', '$20.00', '$21.50', '$23.20'],
        ['Earnings `E_t`', '$3.00', '$3.30', '$3.50'],
        ['Dividends `D_t`', '$1.50', '$1.60', '$1.70'],
        ['Closing book value `B_t`', '$21.50', '$23.20', '$25.00'],
        ['Equity charge `r × B_(t−1)`', '$2.00', '$2.15', '$2.32'],
        ['Residual income `RI_t`', '$1.00', '$1.15', '$1.18']
      ] } },
      { worked: { title: 'Worked example: building the first two columns', setup: 'Work through years 1 and 2 of the Orrin table, line by line.',
        steps: [
          'Year 1 equity charge: `10% × $20.00 = $2.00`',
          'Year 1 residual income: `$3.00 − $2.00 = **$1.00**`',
          'Check with the spread: `ROE₁ = 3.00 ÷ 20.00 = 15%`, so `(15% − 10%) × $20.00 = $1.00`',
          'Closing book value: opening plus earnings less dividends, `$20.00 + $3.00 − $1.50 = $21.50`',
          'Year 2 equity charge uses the new opening balance: `10% × $21.50 = $2.15`',
          'Year 2 residual income: `$3.30 − $2.15 = **$1.15**`'
        ],
        answer: 'Year 3 works the same way: `$3.50 − $2.32 = $1.18`. Book value has to be rolled forward before each new equity charge can be found.' } },
      { trap: 'Some data services quote ROE on average or ending equity. The residual income formula needs earnings divided by beginning equity. If a question gives ROE without comment, treat it as return on beginning book value; if it gives average equity, compute earnings first and then subtract `r × B_(t−1)`.' },
      { key: 'Residual income per share is `(ROE_t − r) × B_(t−1)`: the spread over the cost of equity times opening book value.' }
    ] },

    { id: 'eva', h: 'Economic value added: residual income for the whole firm', los: [0], blocks: [
      { p: '**Economic value added (EVA)** is a trademarked commercial version of residual income, developed by the consulting firm Stern Stewart. It looks at the whole firm, lenders and shareholders together, so it uses NOPAT and charges the weighted average cost of capital (WACC) on total capital.' },
      { formula: 'EVA = NOPAT − (WACC × Total capital)', name: 'Economic value added', vars: [['NOPAT', 'net operating profit after tax, `EBIT × (1 − t)`, before financing costs'], ['WACC', 'weighted average cost of capital, written as C% in some questions'], ['Total capital', 'net working capital plus net fixed assets, which equals book long-term debt plus book equity']], where: 'Capital is normally taken at the start of the year.' },
      { worked: { title: 'Worked example: EVA for Corvane Systems', setup: 'Corvane has EBIT of $640 million, a 25% tax rate, and opening book capital of $4,000 million ($1,600 million debt and $2,400 million equity). Target weights are 40% debt and 60% equity. The pre-tax cost of debt is 6% and the cost of equity is 11%.',
        steps: [
          'NOPAT: `640 × (1 − 0.25) = 480`',
          'After-tax cost of debt: `6% × (1 − 0.25) = 4.5%`',
          'WACC: `0.40 × 4.5% + 0.60 × 11% = 1.8% + 6.6% = 8.4%`',
          'Capital charge: `8.4% × 4,000 = 336`',
          'EVA: `480 − 336 = **144**`'
        ],
        answer: 'Corvane earned $144 million more than all its capital providers required. Return on capital was `480 ÷ 4,000 = 12%`, a 3.6 percentage point spread over the 8.4% WACC, and `3.6% × 4,000 = 144`.' } },
      { h3: 'Adjusting the accounts before calculating EVA' },
      { p: 'Reported accounts expense some spending that is really investment, and they carry some figures that reflect rules more than economics. EVA users therefore adjust both NOPAT and capital. The rule behind every adjustment is consistency: **whatever you add to capital must have its matching effect on profit**.' },
      { table: { caption: 'Common EVA adjustments', head: ['Item', 'Change to capital', 'Change to NOPAT'], rows: [
        ['Research and development', 'Add unamortised past R&D as an asset', 'Add back R&D expense, subtract amortisation of the asset'],
        ['Deferred taxes', 'Add the net deferred tax liability', 'Charge only cash taxes: add the year’s rise in the liability'],
        ['LIFO inventory', 'Add the LIFO reserve', 'Add the year’s increase in the reserve'],
        ['Leases not on the balance sheet', 'Add the lease asset and debt', 'Add back the implied interest in rent'],
        ['Goodwill', 'Add back past amortisation or impairment', 'Add back any charge in the year'],
        ['Long-horizon strategic projects', 'Leave out until they are due to earn', 'No charge until then'],
        ['One-off gains and losses', 'Treat losses as capital spent', 'Remove from operating profit']
      ] } },
      { p: 'Why add a deferred tax liability to capital? As long as the company keeps growing or renewing its assets, that liability may not be paid for many years. It behaves like money shareholders have left in the business, so it earns a capital charge. In return, profit is charged only with taxes actually paid.' },
      { worked: { title: 'Worked example: Corvane’s EVA after adjustments', setup: 'Extra data in $ millions. R&D expense this year is 200, and amortisation of past R&D would have been 140. At the start of the year unamortised R&D was 500, the deferred tax liability 120 and the LIFO reserve 80. During the year the deferred tax liability rose by 15 and the LIFO reserve by 10. The adjustments change no actual tax bill.',
        steps: [
          'Adjusted operating profit before tax: `640 + 200 − 140 + 10 = 710`',
          'Tax on reported EBIT: `25% × 640 = 160`; less the part deferred, cash operating taxes are `160 − 15 = 145`',
          'Adjusted NOPAT: `710 − 145 = 565`',
          'Adjusted opening capital: `4,000 + 500 + 120 + 80 = 4,700`',
          'Capital charge: `8.4% × 4,700 = 394.8`',
          'Adjusted EVA: `565 − 394.8 = **170.2**`'
        ],
        answer: 'EVA rises from $144 million to $170.2 million. Capital went up, which raised the charge, but profit went up by more, because the company is spending more on R&D than it would be amortising.' } },
      { trap: 'A candidate who adds R&D back to profit but forgets to add the R&D asset to capital overstates EVA. Check that every adjustment has two sides.' },
      { key: 'EVA is NOPAT minus WACC times total capital, usually after adjusting both profit and capital so that investment-like spending is treated as investment.' }
    ] },

    { id: 'mva', h: 'Market value added: what investors expect from here', los: [0], blocks: [
      { p: 'EVA looks at one year. **Market value added (MVA)** looks at the value the market believes management has created, and will create, on all the capital put into the company.' },
      { formula: 'MVA = Market value of the company − Book value of total capital', name: 'Market value added', vars: [['MVA', 'market value added'], ['Market value of the company', 'market value of debt plus market value of equity']] },
      { worked: { title: 'Worked example: MVA for Corvane', setup: 'Corvane has 295 million shares at $20.00. Its debt trades at book value, $1,600 million. Book capital is $4,000 million. Use the unadjusted figures.',
        steps: [
          'Market value of equity: `295 × $20.00 = $5,900` million',
          'Market value of the company: `5,900 + 1,600 = 7,500`',
          'MVA: `7,500 − 4,000 = **3,500**`'
        ],
        answer: 'Investors value each $1.00 of capital put into Corvane at `7,500 ÷ 4,000 = 1.875` dollars. The $3,500 million difference is value added in the market’s eyes.' } },
      { h3: 'How EVA and MVA fit together' },
      { p: 'MVA should equal the **present value of all expected future EVA**, discounted at WACC. If a firm is never expected to earn more than its cost of capital, its market value should equal its capital and MVA should be zero.' },
      { worked: { title: 'Worked example: the EVA growth hidden inside MVA', setup: 'Suppose next year’s EVA is 144 and EVA then grows for ever at a constant rate g. WACC is 8.4%. What growth does an MVA of 3,500 assume?',
        steps: [
          'Growing perpetuity: `3,500 = 144 ÷ (0.084 − g)`',
          'Rearrange: `0.084 − g = 144 ÷ 3,500 = 0.041143`',
          'Solve: `g = 0.084 − 0.041143 = 0.042857`, about **4.29%**'
        ],
        answer: 'The market price only makes sense if EVA grows by about 4.29% a year for ever. An analyst who finds that too hopeful has a reason to call the shares expensive.' } },
      { eg: 'EVA is this year’s exam mark. MVA is the reputation you have built, including what people expect of you next. A single good year can come with a poor MVA if nobody believes it will last.' },
      { trap: 'MVA depends on the market price, so it moves with the whole stock market even when the company does nothing different. EVA does not use market prices apart from the inputs to WACC.' },
      { key: 'MVA is the market value of debt and equity minus book capital, and in theory it equals the present value of expected future EVA.' }
    ] },

    { id: 'uses', h: 'What residual income models are used for', los: [1], blocks: [
      { p: 'Residual income is an old idea with several jobs. The exam expects you to recognise all of them.' },
      { list: [
        '**Valuing shares.** Book value plus the present value of future residual income gives intrinsic value. This is the main subject of the chapter.',
        '**Measuring managers.** A manager judged on net income can raise it simply by spending more capital, even at poor returns. A manager judged on residual income gains only if the new project beats the cost of capital.',
        '**Setting pay.** Some companies link bonuses to EVA or a similar measure for the same reason.',
        '**Testing goodwill for impairment.** Accountants and valuers can use residual income models when estimating the fair value of a business unit.',
        '**Reading market expectations.** The model can be run backwards to find the growth or persistence the market price assumes.'
      ] },
      { worked: { title: 'Worked example: why the measure changes behaviour', setup: 'A division earns $30 million after tax on $200 million of equity. A new project needs $100 million of equity and would earn $8 million a year. The cost of equity is 10%.',
        steps: [
          'Net income with the project: `30 + 8 = 38`, so profit rises by 8',
          'Residual income before: `30 − 10% × 200 = 10`',
          'Residual income after: `38 − 10% × 300 = 8`',
          'Change in residual income: `8 − 10 = **−2**`'
        ],
        answer: 'A bonus tied to net income rewards accepting this project. A bonus tied to residual income rejects it, correctly, because an 8% return does not cover a 10% cost.' } },
      { p: 'Residual income also avoids the opposite fault. A manager paid on ROE alone might refuse a project earning 12% because it drags down a division average of 15%, although 12% beats the 10% cost of equity. Residual income would rise, so it gives the right signal.' },
      { p: 'Does it work better than ordinary earnings in explaining share returns? Studies disagree. Some of the early promotion of EVA claimed clear superiority, but independent research has found mixed results. Treat residual income as a sound framework, not as a magic number.' },
      { key: 'Residual income models are used for valuation, performance measurement, pay, impairment testing and reading market expectations; evidence that they beat plain earnings is mixed.' }
    ] },

    { id: 'the-model', h: 'The residual income model: from book value to share value', los: [2], blocks: [
      { p: 'Now the valuation idea. Suppose a company’s equity is worth $20 a share in the books. If it will only ever earn exactly the 10% that shareholders require, what should you pay? Exactly $20. You would be buying a fair return at a fair price. Anything you pay above book value must be justified by returns **above** the requirement.' },
      { p: 'So the value of a share has two parts: the book value already there, plus the present value of all expected future residual income.' },
      { formula: 'V₀ = B₀ + Σ RI_t ÷ (1 + r)^t', name: 'The residual income model', vars: [['V₀', 'intrinsic value of a share today'], ['B₀', 'current book value per share'], ['RI_t', 'expected residual income per share in year t'], ['r', 'required return on equity']], where: 'The sum runs over all future years. Because `RI_t = E_t − r × B_(t−1) = (ROE_t − r) × B_(t−1)`, any of the three forms can go on top.', tex: 'V_0 = B_0 + \\sum_{t=1}^{\\infty} \\frac{\\mathrm{RI}_t}{(1+r)^t}' },
      { eg: 'Think of a savings account that pays more than the going rate. The balance is book value. What a buyer would pay above the balance is the present value of the extra interest. If the account pays the going rate, nobody pays a penny over the balance.' },
      { h3: 'The assumption that makes it work: clean surplus' },
      { p: 'The model rests on one accounting identity. Opening equity, plus earnings, minus dividends, must equal closing equity. Nothing else may touch equity except dealings with shareholders themselves. This is the **clean surplus relation**.' },
      { formula: 'B_t = B_(t−1) + E_t − D_t', name: 'Clean surplus relation', vars: [['B_t', 'book value per share at the end of year t'], ['E_t', 'earnings per share in year t'], ['D_t', 'dividends per share in year t']], where: 'Share issues and buybacks are assumed to take place at fair value.' },
      { h3: 'Where the model comes from' },
      { p: 'The residual income model is not a rival theory of value. It is the dividend discount model rewritten. The steps are short, and seeing them once tells you why the two must agree.' },
      { list: [
        '**Start with dividends.** A share bought today and held for one year is worth `V₀ = (D₁ + V₁) ÷ (1 + r)`.',
        '**Replace the dividend.** Clean surplus says `D₁ = E₁ + B₀ − B₁`.',
        '**Split earnings.** By definition `E₁ = RI₁ + r × B₀`. So `D₁ = RI₁ + (1 + r) × B₀ − B₁`.',
        '**Substitute.** `V₀ = B₀ + (RI₁ + V₁ − B₁) ÷ (1 + r)`.',
        '**Repeat.** The term `V₁ − B₁` can be opened up in the same way for year 2, then year 3, and so on. Each round adds one more discounted residual income.'
      ] },
      { p: 'After T rounds we are left with one remaining term: the premium of value over book value at year T, discounted back. That gives a version for a finite forecast, which is the one you will use most.' },
      { formula: 'V₀ = B₀ + Σ_(t=1)^T RI_t ÷ (1 + r)^t + (P_T − B_T) ÷ (1 + r)^T', name: 'Residual income model with a finite horizon', vars: [['P_T', 'expected share price (value) at the horizon'], ['B_T', 'expected book value per share at the horizon'], ['P_T − B_T', 'the premium over book value at the horizon']] },
      { trap: 'The terminal item is the premium `P_T − B_T`, not the price `P_T`. Book value is already counted in `B₀` and in the equity charges along the way. Adding the whole price at the horizon counts it twice.' },
      { key: 'A share is worth its book value plus the present value of expected residual income, provided clean surplus holds.' }
    ] },

    { id: 'same-value', h: 'One set of forecasts, two models, the same value', los: [2, 8], blocks: [
      { p: 'Take the Orrin Tools forecasts and value the share twice. To keep the horizon simple, assume that after year 3 competition removes all excess returns, so residual income is zero from year 4. Then the share is worth its book value at the end of year 3: `P₃ = B₃ = $25.00`.' },
      { worked: { title: 'Worked example: Orrin with the residual income model', setup: 'Book value $20.00, residual income $1.00, $1.15 and $1.18, cost of equity 10%, no premium at the horizon.',
        steps: [
          'Year 1: `1.00 ÷ 1.10 = 0.9091`',
          'Year 2: `1.15 ÷ 1.10² = 1.15 ÷ 1.21 = 0.9504`',
          'Year 3: `1.18 ÷ 1.10³ = 1.18 ÷ 1.331 = 0.8866`',
          'Horizon premium: `(25.00 − 25.00) ÷ 1.331 = 0`',
          'Value: `20.00 + 0.9091 + 0.9504 + 0.8866 = **$22.75**` (22.7461 before rounding)'
        ],
        answer: 'Shares are worth $2.75 more than book value, and that $2.75 is entirely the three years of above-normal returns.' } },
      { worked: { title: 'Worked example: Orrin with the dividend discount model', setup: 'Dividends $1.50, $1.60 and $1.70, and a share price at the end of year 3 of $25.00.',
        steps: [
          'Year 1: `1.50 ÷ 1.10 = 1.3636`',
          'Year 2: `1.60 ÷ 1.21 = 1.3223`',
          'Year 3: `(1.70 + 25.00) ÷ 1.331 = 20.0601`',
          'Value: `1.3636 + 1.3223 + 20.0601 = **$22.75**` (22.7461 with unrounded figures)'
        ],
        answer: 'The value is identical. It had to be: both models used the same earnings, the same dividends, the same horizon and the same cost of equity.' } },
      { h3: 'Same total, very different timing' },
      { p: 'The total matches, but look at where each model finds it. In the dividend model, the price at year 3 is worth `25.00 ÷ 1.331 = $18.78` today, or 82.6% of the total. In the residual income model, 87.9% of the value is book value that exists today, and nothing depends on a terminal value.' },
      { fig: { type: 'bars', title: 'Where Orrin’s $22.75 of value is found', unit: '$', dp: 2, items: [['RI model: book value today', 20, 'Known now'], ['RI model: years 1 to 3', 2.75, 'Forecast'], ['Dividend model: years 1 to 3', 3.96, 'Forecast'], ['Dividend model: price at year 3', 18.78, 'Terminal value']], note: 'The first two bars and the last two bars each add up to the same value, apart from a cent of rounding.' } },
      { p: 'This is called **earlier recognition of value**. Dividend and free cash flow models usually place most of the value in a distant terminal value, the least certain number in the analysis. The residual income model places much of it in book value, which you can read off today’s balance sheet.' },
      { trap: 'Earlier recognition does not mean higher value. If a question says the residual income value is larger because it includes book value, that is false. With consistent assumptions the models give the same number.' },
      { key: 'With the same forecasts the residual income and dividend models give the same value, but the residual income model recognises most of it earlier.' }
    ] },

    { id: 'drivers', h: 'What drives residual income', los: [3], blocks: [
      { p: 'The spread form, `RI_t = (ROE_t − r) × B_(t−1)`, shows that only three things matter: the return on equity, the required return, and how much equity is invested. Everything an analyst learns about strategy, competition or costs has to pass through one of them.' },
      { list: [
        '**ROE above r:** residual income is positive and the share is worth more than book value.',
        '**ROE equal to r:** residual income is zero and the share is worth exactly book value, however fast it grows.',
        '**ROE below r:** residual income is negative and the share is worth less than book value.'
      ] },
      { p: 'ROE itself can be broken down with DuPont analysis from Level I. This links the model to the operating facts you forecast.' },
      { formula: 'ROE = (Net income ÷ Sales) × (Sales ÷ Assets) × (Assets ÷ Equity)', name: 'DuPont breakdown of ROE', where: 'Net profit margin, asset turnover and financial leverage. Use opening assets and equity here, to match the opening book value in the residual income formula.' },
      { worked: { title: 'Worked example: from operating drivers to residual income', setup: 'Orrin’s net margin is 8%, sales are 1.25 times opening assets, and opening assets are 1.5 times opening equity. Book value is $20.00 and the cost of equity 10%. What happens if the margin slips to 7%?',
        steps: [
          'ROE now: `8% × 1.25 × 1.5 = 15%`',
          'Residual income now: `(15% − 10%) × $20.00 = $1.00`',
          'ROE at a 7% margin: `7% × 1.25 × 1.5 = 13.125%`',
          'Residual income then: `(13.125% − 10%) × $20.00 = **$0.625**`'
        ],
        answer: 'Earnings fall by one eighth, from $3.00 to $2.625, but residual income falls by three eighths. Residual income is a thin slice on top of a fixed charge, so it is more sensitive than earnings.' } },
      { p: 'Be careful with leverage. More debt raises the assets-to-equity ratio and so usually lifts ROE. It also makes the shares riskier, which raises `r`. A rise in the spread that comes only from borrowing is not the same as a better business.' },
      { h3: 'Growth is only valuable when the spread is positive' },
      { p: 'Retaining earnings enlarges the equity base. If that extra equity earns more than r, value rises. If it earns exactly r, value does not change. If it earns less, every retained dollar destroys value and the company should pay the money out instead.' },
      { eg: 'A shop that loses $1 on every sale does not fix the problem by opening more branches. Growth multiplies whatever the spread is, good or bad.' },
      { p: 'Over the long run, competition pushes ROE towards the cost of equity. High returns attract rivals; poor returns drive capital out. How quickly that happens depends on barriers to entry, brands, patents, switching costs and regulation. We will put a number on that speed when we reach continuing residual income.' },
      { key: 'Residual income depends on ROE, the cost of equity and book value; growth adds value only when ROE exceeds the cost of equity.' }
    ] },

    { id: 'single-stage', h: 'The single-stage model: constant ROE and constant growth', los: [2, 5], blocks: [
      { p: 'Suppose ROE stays constant for ever and book value grows at a constant rate g. Then residual income also grows at g, because it is a fixed spread times a base that grows at g. A stream growing at a constant rate is a growing perpetuity, so the infinite sum collapses into one fraction.' },
      { formula: 'V₀ = B₀ + ((ROE − r) × B₀) ÷ (r − g)', name: 'Single-stage residual income model', vars: [['V₀', 'intrinsic value per share'], ['B₀', 'current book value per share'], ['ROE', 'constant return on beginning equity'], ['r', 'required return on equity'], ['g', 'constant growth rate of book value, earnings and residual income']], where: 'The top of the fraction is `RI₁`, next year’s residual income. The model needs `r > g`.' },
      { p: 'Read it in words: value is book value, plus next year’s residual income capitalised as a growing perpetuity. The assumption is strong. It says the company beats its cost of equity by the same margin for ever.' },
      { worked: { title: 'Worked example: Penrose Water', setup: 'Penrose is a regulated utility. Book value is $30.00 a share, ROE is expected to stay at 12%, the cost of equity is 9%, and growth is 4% a year.',
        steps: [
          'Next year’s residual income: `(12% − 9%) × $30.00 = $0.90`',
          'Present value of all residual income: `0.90 ÷ (0.09 − 0.04) = $18.00`',
          'Value: `$30.00 + $18.00 = **$48.00**`'
        ],
        answer: 'Penrose is worth $48.00: $30.00 of equity in place and $18.00 for the right to earn 3 points above the required return for ever, on a growing base.' } },
      { h3: 'Check it with the Gordon growth model' },
      { p: 'Constant growth paid for from retained earnings means `g = b × ROE`, where b is the share of earnings kept in the business (the retention rate). That gives us the dividend that fits the same assumptions.' },
      { worked: { title: 'Worked example: Penrose with dividends', setup: 'ROE 12%, g 4%, r 9%, book value $30.00.',
        steps: [
          'Retention rate: `b = g ÷ ROE = 4% ÷ 12% = 0.3333`, so one third is kept and two thirds are paid out',
          'Next year’s earnings: `12% × $30.00 = $3.60`',
          'Next year’s dividend: `$3.60 × (1 − 0.3333) = $2.40`',
          'Gordon growth value: `2.40 ÷ (0.09 − 0.04) = **$48.00**`'
        ],
        answer: 'Same company, same assumptions, same value.' } },
      { trap: 'Do not multiply residual income by `(1 + g)` in this formula. `(ROE − r) × B₀` already is next year’s figure, because today’s book value is the opening balance for year 1.' },
      { tip: 'If a question says ROE equals the cost of equity, stop calculating. The fraction is zero and the value is book value, whatever growth rate is offered as a distraction.' },
      { key: 'With constant ROE and growth, value equals book value plus `(ROE − r) × B₀ ÷ (r − g)`, and it matches the Gordon growth value.' }
    ] },

    { id: 'justified-pb', h: 'The link to the justified price-to-book ratio', los: [4], blocks: [
      { p: 'Divide the single-stage model by `B₀` and it becomes a theory of the **justified price-to-book ratio**: the P/B a share deserves given its fundamentals. The multiples chapter gave the same ratio from the dividend model; here you see what it means.' },
      { formula: 'P₀ ÷ B₀ = 1 + (ROE − r) ÷ (r − g) = (ROE − g) ÷ (r − g)', name: 'Justified price-to-book ratio', vars: [['P₀', 'justified price today, equal to `V₀`'], ['B₀', 'current book value per share'], ['ROE', 'sustainable return on beginning equity']] },
      { p: 'The first form is the clearer one. Every share starts with a P/B of 1. The second term is the premium or discount for the spread. **The premium of P/B over 1 is the present value of future residual income per dollar of book value.**' },
      { worked: { title: 'Worked example: Penrose’s justified P/B', setup: 'ROE 12%, r 9%, g 4%.',
        steps: [
          'Premium: `(12% − 9%) ÷ (9% − 4%) = 3 ÷ 5 = 0.60`',
          'Justified P/B: `1 + 0.60 = **1.60**`',
          'Check: `(12% − 4%) ÷ (9% − 4%) = 8 ÷ 5 = 1.60`, and `$48.00 ÷ $30.00 = 1.60`'
        ],
        answer: 'If Penrose trades at 1.4 times book, it looks cheap on these forecasts. At 1.9 times book it looks expensive.' } },
      { table: { caption: 'Justified P/B for different ROE and growth, cost of equity 9%', head: ['Growth g', 'ROE 7%', 'ROE 9%', 'ROE 12%'], rows: [
        ['0%', '0.78', '1.00', '1.33'],
        ['2%', '0.71', '1.00', '1.43'],
        ['4%', '0.60', '1.00', '1.60'],
        ['6%', '0.33', '1.00', '2.00']
      ] } },
      { p: 'Read down each column. In the middle column growth changes nothing. On the right, faster growth raises P/B. On the left, faster growth **lowers** it, because more equity is being put to work at a loss to its owners.' },
      { fig: { type: 'line', title: 'Justified P/B rises with growth only if ROE beats the 9% cost of equity', x: 'Growth rate (%)', y: 'Justified P/B', xTicks: [0, 2, 4, 6], yMin: 0, series: [
        { name: 'ROE 12%', pts: [[0, 1.33], [2, 1.43], [4, 1.6], [6, 2]] },
        { name: 'ROE 9%', pts: [[0, 1], [2, 1], [4, 1], [6, 1]], dash: true },
        { name: 'ROE 7%', pts: [[0, 0.78], [2, 0.71], [4, 0.6], [6, 0.33]] }
      ] } },
      { h3: 'A relative of P/B: Tobin’s q' },
      { p: '**Tobin’s q** compares the market value of the whole company with what it would cost to rebuild its assets today. It uses replacement cost, not historical book value, and it includes debt as well as equity.' },
      { formula: 'Tobin’s q = (Market value of debt + Market value of equity) ÷ Replacement cost of total assets', name: 'Tobin’s q' },
      { p: 'For example, a firm with equity worth $900 million, debt worth $500 million and assets that would cost $1,250 million to replace has a q of `(500 + 900) ÷ 1,250 = 1.12`. A q above 1 suggests the assets are worth more inside this company than their cost, which is the same message as a P/B above 1.' },
      { key: 'Justified P/B is 1 plus the present value of residual income per dollar of book value: above 1 when ROE exceeds r, below 1 when it does not.' }
    ] },

    { id: 'implied-growth', h: 'Running the model backwards: implied growth', los: [6], blocks: [
      { p: 'The market gives you a price for free. If you trust your ROE and cost of equity, you can solve the single-stage model for the one unknown left: the growth rate in residual income that investors must be assuming.' },
      { p: 'Begin with `V₀ − B₀ = ((ROE − r) × B₀) ÷ (r − g)`. Swap the two sides of the division: `r − g = ((ROE − r) × B₀) ÷ (V₀ − B₀)`. Then isolate g.' },
      { formula: 'g = r − ((ROE − r) × B₀) ÷ (V₀ − B₀)', name: 'Implied growth rate in residual income', vars: [['V₀', 'set equal to the market price'], ['B₀', 'current book value per share'], ['ROE − r', 'expected constant spread']], where: 'With a P/B ratio in place of prices: `g = r − (ROE − r) ÷ (P₀ ÷ B₀ − 1)`.' },
      { worked: { title: 'Worked example: what a P/B of 1.40 says about Penrose', setup: 'Penrose trades at $42.00 with book value $30.00, so P/B is 1.40. ROE is 12% and r is 9%.',
        steps: [
          'Next year’s residual income: `(0.12 − 0.09) × 30.00 = 0.90`',
          'Premium over book: `42.00 − 30.00 = 12.00`',
          'Divide: `0.90 ÷ 12.00 = 0.075`',
          'Implied growth: `g = 0.09 − 0.075 = 0.015 = **1.5%**`',
          'Check with the ratio form: `0.03 ÷ (1.40 − 1) = 0.075`, the same'
        ],
        answer: 'The market is pricing in growth of only 1.5% a year. If you are confident in 4%, the share is undervalued: it was worth $48.00 on that forecast.' } },
      { worked: { title: 'Worked example: a price that asks for a lot', setup: 'Now suppose Penrose trades at $57.00, a P/B of 1.90.',
        steps: [
          'Premium over book: `57.00 − 30.00 = 27.00`',
          'Divide: `0.90 ÷ 27.00 = 0.033333`',
          'Implied growth: `0.09 − 0.033333 = 0.056667`, about **5.67%**'
        ],
        answer: 'A regulated utility would have to grow by 5.67% a year for ever, faster than most economies grow over the long run. The price looks too optimistic, or the market expects a higher ROE than 12%.' } },
      { p: 'Always finish an implied-growth answer with a judgement. Compare the number with long-run growth in the economy and the industry. The figure is also only as good as the ROE and the cost of equity you fed in: a small error in the spread moves it a lot.' },
      { trap: 'Subtract book value from price in the bottom line. Dividing residual income by the full price, `0.90 ÷ 42.00`, is the classic slip and gives a growth rate far too high.' },
      { key: 'Implied growth is `r − (ROE − r) × B₀ ÷ (P₀ − B₀)`: the growth in residual income that makes the model equal the market price.' }
    ] },

    { id: 'multistage', h: 'The multistage model: forecasting year by year', los: [2, 5], blocks: [
      { p: 'Few companies earn a constant ROE for ever. The **multistage model** forecasts residual income one year at a time for as long as you can say something useful, then makes a simpler assumption about everything after that.' },
      { p: 'The routine is always the same. For each year: find earnings (often as `ROE_t × B_(t−1)`), find dividends from the payout ratio, subtract the equity charge, discount, then roll book value forward for the next year.' },
      { fig: { type: 'flow', title: 'The yearly routine, repeated until the horizon', steps: [['Opening book', 'Start with `B_(t−1)`'], ['Earnings', 'ROE times opening book'], ['Residual income', 'Earnings less r times opening book'], ['Discount', 'Divide by `(1 + r)^t`'], ['Closing book', 'Add earnings, subtract dividends']] } },
      { worked: { title: 'Worked example: Calloway Foods, a fading ROE', setup: 'Book value is $12.50 a share and the cost of equity is 9%. Forecast ROE is 20% for three years, 15% in year 4 and 12% in year 5. Payout is 40% of earnings each year. From year 6, ROE equals the cost of equity.',
        steps: [
          'Year 1 earnings: `20% × 12.50 = 2.50`; equity charge: `9% × 12.50 = 1.125`; residual income: `2.50 − 1.125 = 1.375`',
          'Roll forward: dividends are `40% × 2.50 = 1.00`, so book value becomes `12.50 + 2.50 − 1.00 = 14.00`',
          'Year 2: `(20% − 9%) × 14.00 = 1.5400`; earnings `2.80`, dividends `1.12`, closing book value `15.68`',
          'Year 3: `(20% − 9%) × 15.68 = 1.7248`; closing book value `17.5616`',
          'Year 4: `(15% − 9%) × 17.5616 = 1.0537`; earnings `2.6342`, dividends `1.0537`, closing book value `19.1421`',
          'Year 5: `(12% − 9%) × 19.1421 = 0.5743`',
          'From year 6 residual income is zero, so there is no terminal value',
          'Discount each at 9%, as in the table below, and add: `1.2615 + 1.2962 + 1.3319 + 0.7465 + 0.3732 = 5.0093`',
          'Value: `12.50 + 5.0093 = **$17.51**`'
        ],
        answer: 'Calloway is worth $17.51 a share, a P/B of 1.40. The $5.01 above book is five years of superior returns, with nothing assumed afterwards.' } },
      { table: { caption: 'Calloway Foods: residual income year by year ($ per share)', head: ['Year', 'Opening book', 'ROE', 'RI', '`1.09^t`', 'Present value'], rows: [
        ['1', '12.5000', '20%', '1.3750', '1.0900', '1.2615'],
        ['2', '14.0000', '20%', '1.5400', '1.1881', '1.2962'],
        ['3', '15.6800', '20%', '1.7248', '1.2950', '1.3319'],
        ['4', '17.5616', '15%', '1.0537', '1.4116', '0.7465'],
        ['5', '19.1421', '12%', '0.5743', '1.5386', '0.3732']
      ] } },
      { p: 'Notice that residual income rose until year 3 even though ROE was flat. The spread did not change, but retained earnings made the base larger. From year 4 the shrinking spread wins over the growing base.' },
      { trap: 'Two rolling errors cost marks: using closing book value for the equity charge, and forgetting to subtract dividends when rolling book value forward. Set out the columns in the order shown and neither can happen.' },
      { key: 'In a multistage model, forecast ROE and payout, compute residual income on opening book each year, roll book value forward, and discount; then decide what happens after the horizon.' }
    ] },

    { id: 'continuing-ri', h: 'Continuing residual income and the persistence factor', los: [7], blocks: [
      { p: '**Continuing residual income** is the residual income expected after the forecast horizon. It is the model’s terminal value. Unlike the terminal value of a dividend model it can sensibly be zero, small or even negative, because competition tends to wear excess returns away.' },
      { p: 'There are four standard assumptions about what happens after year T:' },
      { list: [
        '**It continues at the same level for ever.** The company keeps a permanent advantage.',
        '**It drops to zero at once.** From year T + 1 the company earns just its cost of equity.',
        '**It declines over time.** ROE fades towards the cost of equity, year after year.',
        '**It settles at a long-run level.** ROE falls to a mature industry average that may still differ from the cost of equity.'
      ] },
      { h3: 'The persistence factor' },
      { p: 'The third case is the most realistic, and it needs a speed. The **persistence factor**, written ω (omega), is the fraction of one year’s residual income that survives into the next. It lies between 0 and 1. If ω is 0.6, then each year’s residual income is 60% of the year before.' },
      { formula: 'RI_(t+1) = ω × RI_t', name: 'Fading residual income after the horizon', vars: [['ω', 'persistence factor, from 0 to 1']] },
      { p: 'Take `RI_T`, the last forecast year. The stream from year T onwards is `RI_T`, then `ω × RI_T`, then `ω² × RI_T` and so on. It is a perpetuity whose growth rate is `ω − 1`, a negative number. Put `g = ω − 1` into the growing perpetuity `RI_T ÷ (r − g)` and the bottom line becomes `1 + r − ω`.' },
      { formula: 'V₀ = B₀ + Σ_(t=1)^(T−1) RI_t ÷ (1 + r)^t + RI_T ÷ ((1 + r − ω) × (1 + r)^(T−1))', name: 'Residual income model with a persistence factor', vars: [['T', 'the last year forecast explicitly'], ['RI_T', 'residual income in that last year'], ['ω', 'persistence factor']], where: 'The last term values year T **and** every year after it, as at the end of year `T − 1`. That is why it is discounted `T − 1` times.' },
      { trap: 'With this formula, the explicit sum stops at year `T − 1`. If you also discount `RI_T` on its own, you count year T twice.' },
      { p: 'Some textbooks and solutions split it the other way: discount `RI_T` explicitly, then add a terminal value at year T of `(ω × RI_T) ÷ (1 + r − ω)`, discounted T times. Both layouts give the same value. Choose one and stay with it.' },
      { table: { caption: 'How $1.18 of residual income fades after the horizon', head: ['Years after the horizon', '`ω = 0.9`', '`ω = 0.6`', '`ω = 0.3`'], rows: [
        ['0', '1.18', '1.18', '1.18'],
        ['1', '1.06', '0.71', '0.35'],
        ['2', '0.96', '0.42', '0.11'],
        ['3', '0.86', '0.25', '0.03'],
        ['4', '0.77', '0.15', '0.01'],
        ['5', '0.70', '0.09', '0.00']
      ] } },
      { fig: { type: 'line', title: 'The persistence factor sets how fast excess returns are competed away', x: 'Years after the horizon', y: 'Residual income ($ per share)', yMin: 0, series: [
        { name: 'ω = 0.9', pts: [[0, 1.18], [1, 1.06], [2, 0.96], [3, 0.86], [4, 0.77], [5, 0.7]] },
        { name: 'ω = 0.6', pts: [[0, 1.18], [1, 0.71], [2, 0.42], [3, 0.25], [4, 0.15], [5, 0.09]] },
        { name: 'ω = 0.3', pts: [[0, 1.18], [1, 0.35], [2, 0.11], [3, 0.03], [4, 0.01], [5, 0]] }
      ] } },
      { h3: 'What makes persistence high or low' },
      { p: 'Exam questions often describe a company and ask which way its persistence factor should lean. Research on large samples of companies points to these influences. Studies of the broad US market have found an average of roughly 0.6, which is a useful centre point.' },
      { table: { caption: 'What pushes the persistence factor up or down', head: ['Feature of the company', 'Effect on ω', 'Reason'], rows: [
        ['Very high (or very low) ROE', 'Lower', 'Extreme returns attract entry or force change'],
        ['Large special or one-off items', 'Lower', 'They are unlikely to repeat'],
        ['Large accounting accruals', 'Lower', 'Accrual profit is less durable than cash profit'],
        ['Low dividend payout', 'Higher', 'Often signals good reinvestment opportunities'],
        ['Industry with historically persistent returns', 'Higher', 'Barriers to entry protect profits']
      ] } },
      { eg: 'A phone game that tops the charts this month has a very high return and very low persistence. A company that owns the only pipeline into a city may earn a smaller spread, but it can hold it for decades.' },
      { key: 'The persistence factor ω is the share of residual income that survives each year; strong barriers and low payouts raise it, while extreme ROE, special items and accruals lower it.' }
    ] },

    { id: 'terminal-choices', h: 'Four endings for one company', los: [5, 7], blocks: [
      { p: 'Return to Orrin Tools: book value $20.00, r 10%, residual income $1.00, $1.15 and $1.18 in years 1 to 3. Only the ending changes. The first two years are worth `0.9091 + 0.9504 = 1.8595` in every case where the persistence formula is used, so `20.00 + 1.8595 = 21.8595` is a common starting block.' },
      { h3: 'Ending 1: residual income lasts for ever' },
      { p: 'Set `ω = 1`. The bottom line `1 + r − ω` becomes simply r, so the last term is a level perpetuity starting in year T.' },
      { worked: { title: 'Worked example: permanent advantage', setup: 'Residual income stays at $1.18 from year 3 for ever.',
        steps: [
          'Value at the end of year 2 of the stream starting in year 3: `1.18 ÷ 0.10 = 11.80`',
          'Discount two years: `11.80 ÷ 1.21 = 9.7521`',
          'Value: `21.8595 + 9.7521 = **$31.61**`'
        ],
        answer: 'A permanent advantage is worth $8.87 more than one that ends after year 3. It is the most generous of the usual endings and needs a strong story behind it.' } },
      { h3: 'Ending 2: residual income drops to zero' },
      { worked: { title: 'Worked example: advantage ends at the horizon', setup: 'ROE falls to 10% from year 4. Set `ω = 0`.',
        steps: [
          'Last term: `1.18 ÷ (1.10 × 1.21) = 1.18 ÷ 1.331 = 0.8866`',
          'Value: `21.8595 + 0.8866 = **$22.75**`'
        ],
        answer: 'With no persistence the last term is just the present value of year 3 itself. This is the value we found at the start.' } },
      { h3: 'Ending 3: residual income fades' },
      { worked: { title: 'Worked example: persistence of 0.6', setup: 'Orrin has some brand strength but no legal protection, so you choose `ω = 0.6`.',
        steps: [
          'Bottom line: `1 + 0.10 − 0.60 = 0.50`',
          'Value at the end of year 2: `1.18 ÷ 0.50 = 2.36`',
          'Discount two years: `2.36 ÷ 1.21 = 1.9504`',
          'Value: `21.8595 + 1.9504 = **$23.81**`',
          'Check with the other layout: year 3 alone is `0.8866`; the value at year 3 of later years is `0.6 × 1.18 ÷ 0.50 = 1.416`, worth `1.416 ÷ 1.331 = 1.0639` today; and `0.8866 + 1.0639 = 1.9505`, the same apart from rounding'
        ],
        answer: 'Fading adds $1.06 to the no-persistence value. Sixty per cent sounds like a lot of persistence, yet most of the advantage is gone within three years of the horizon.' } },
      { h3: 'Ending 4: a premium to book value at the horizon' },
      { p: 'Instead of modelling residual income after year T, you can estimate the price-to-book ratio the share will have then, perhaps the average for mature companies in the industry. The terminal value is the premium `P_T − B_T`.' },
      { worked: { title: 'Worked example: P/B of 1.30 at year 3', setup: 'Book value at the end of year 3 is $25.00. Mature toolmakers trade at about 1.30 times book.',
        steps: [
          'Expected price: `1.30 × 25.00 = 32.50`',
          'Premium over book: `32.50 − 25.00 = 7.50`',
          'Discount three years: `7.50 ÷ 1.331 = 5.6349`',
          'All three explicit years count this time: `20.00 + 0.9091 + 0.9504 + 0.8866 = 22.7461`',
          'Value: `22.7461 + 5.6349 = **$28.38**`'
        ],
        answer: 'The horizon premium of $7.50 is itself the present value, at year 3, of the residual income the market expects afterwards. So this method hides an assumption about persistence inside a multiple.' } },
      { fig: { type: 'bars', title: 'Orrin’s value under each ending', unit: '$', dp: 2, items: [['Drops to zero', 22.75, '`ω = 0`'], ['Fades', 23.81, '`ω = 0.6`'], ['P/B of 1.30 at year 3', 28.38, 'Horizon premium'], ['Lasts for ever', 31.61, '`ω = 1`']] } },
      { h3: 'A variation: settling at a long-run level' },
      { p: 'Sometimes a mature company keeps a small, lasting advantage. Suppose Orrin’s residual income falls to $0.50 in year 4 and stays there. At year 3 that is worth `0.50 ÷ 0.10 = 5.00`, or `5.00 ÷ 1.331 = 3.7566` today, so the share is worth `22.7461 + 3.7566 = $26.50`. The $5.00 is also the premium over book at year 3, so the matching P/B is `30.00 ÷ 25.00 = 1.20`.' },
      { h3: 'Justifying the choice' },
      { list: [
        '**Permanent:** protected monopolies or regulated assets with allowed returns above r. Rare.',
        '**Zero:** commodity products, easy entry, or a patent that expires at the horizon.',
        '**Fading:** the sensible default for most companies in competitive markets.',
        '**Long-run level or horizon P/B:** a mature industry with a stable average ROE that you can observe.'
      ] },
      { p: 'The longer your explicit forecast, the less this choice matters, because fading has already happened inside the forecast. When returns are extreme, extend the forecast until ROE has come down to a believable level, and only then apply an ending.' },
      { trap: 'Persistence of 1 means residual income stays **level**. It does not mean it grows, and it does not mean earnings are constant. Growth would need a growing perpetuity.' },
      { key: 'The ending can be permanent, zero, fading or a horizon premium to book; choose it from the company’s competitive position, and use the discounting that belongs to it.' }
    ] },

    { id: 'comparison', h: 'Residual income against dividend and free cash flow models', los: [2, 8], blocks: [
      { p: 'All three equity models answer the same question, what is a share worth, but each measures a different thing. The **dividend discount model** follows cash paid to shareholders. The **FCFE model** follows cash that could be paid. The **residual income model** follows accounting profit above the required return and starts from book value.' },
      { worked: { title: 'Worked example: Orrin valued with free cash flow to equity', setup: 'Per share, Orrin’s net investment in fixed and working capital (after depreciation) is $2.50, $2.90 and $3.10 in years 1 to 3. Net new borrowing is $1.00, $1.20 and $1.30. The share is worth $25.00 at the end of year 3 and r is 10%.',
        steps: [
          '`FCFE = Net income − Net investment + Net borrowing`',
          'Year 1: `3.00 − 2.50 + 1.00 = 1.50`',
          'Year 2: `3.30 − 2.90 + 1.20 = 1.60`',
          'Year 3: `3.50 − 3.10 + 1.30 = 1.70`',
          'Value: `1.50 ÷ 1.10 + 1.60 ÷ 1.21 + (1.70 + 25.00) ÷ 1.331 = **$22.75**`'
        ],
        answer: 'Here Orrin pays out exactly its FCFE, so the cash flows equal the dividends, and the value equals both earlier answers.' } },
      { p: 'If a company paid less than its FCFE and invested the difference at exactly the cost of equity, the value would still not change. Models disagree only when spare cash earns more or less than r, or when the analyst’s assumptions do not fit together.' },
      { table: { caption: 'Three equity models side by side', head: ['', 'Dividend discount', 'FCFE', 'Residual income'], rows: [
        ['Measures', 'Cash paid out', 'Cash available to pay out', 'Profit above the required return'],
        ['Starting point', 'Zero', 'Zero', 'Book value today'],
        ['Discount rate', 'Cost of equity', 'Cost of equity', 'Cost of equity'],
        ['When value appears', 'Late, large terminal value', 'Late, large terminal value', 'Early, small terminal value'],
        ['Main weakness', 'Dividends may not reflect ability to pay', 'Cash flow can be negative for years', 'Depends on the quality of accounting'],
        ['Viewpoint', 'Minority shareholder', 'Shareholder with control', 'Either']
      ] } },
      { h3: 'When two answers do not match' },
      { p: 'In practice, an analyst may run two models and get two values. That is not evidence that one model is better. It means the two sets of assumptions tell different stories, most often in the terminal value.' },
      { worked: { title: 'Worked example: finding the hidden disagreement', setup: 'One analyst values Orrin with residual income falling to zero after year 3 and gets $22.75. A colleague uses the same three dividends but then grows dividends at 4% for ever. What explains the gap?',
        steps: [
          'Colleague’s price at year 3: `(1.70 × 1.04) ÷ (0.10 − 0.04) = 1.768 ÷ 0.06 = 29.4667`',
          'Colleague’s value: `1.3636 + 1.3223 + (1.70 + 29.4667) ÷ 1.331 = **$26.10**`',
          'Book value at year 3 is `25.00`, so that price contains a premium of `29.4667 − 25.00 = 4.4667`',
          'Add the same premium to the residual income model: `22.7461 + 4.4667 ÷ 1.331 = 22.7461 + 3.3559 = $26.10`'
        ],
        answer: 'The gap was never about the models. The colleague assumed, without saying so, that Orrin earns excess returns after year 3. Once both use that assumption, both say $26.10.' } },
      { h3: 'A whole-firm version' },
      { p: 'Just as FCFE has a partner in FCFF, equity residual income has a firm-level partner. The value of the firm is total capital plus the present value of future EVA, discounted at WACC. Subtract the market value of debt to reach equity.' },
      { formula: 'V_firm = Total capital₀ + Σ EVA_t ÷ (1 + WACC)^t', name: 'Firm value from future EVA', vars: [['V_firm', 'value of debt plus equity'], ['EVA_t', 'NOPAT in year t minus WACC times opening total capital']], where: 'The sum on the right is the MVA the firm deserves.', tex: 'V_{\\text{firm}} = \\text{Total capital}_0 + \\sum_{t=1}^{\\infty} \\frac{\\text{EVA}_t}{(1 + \\text{WACC})^t}' },
      { trap: 'Do not mix levels. Equity residual income goes with the cost of equity and book equity. Firm-level residual income goes with WACC and total capital.' },
      { key: 'All three equity models agree when their assumptions agree; differences in practice come from inconsistent forecasts, usually in the terminal value.' }
    ] },

    { id: 'choosing', h: 'Strengths, weaknesses and when to choose the model', los: [9], blocks: [
      { h3: 'Strengths' },
      { list: [
        '**Terminal value is a small part of the total.** Less depends on the most uncertain number.',
        '**It uses accounting data that is readily available.** Book value and earnings are published by every listed company.',
        '**It works without dividends.** A company that pays nothing still has earnings and book value.',
        '**It works when free cash flow is negative.** Heavy investment turns cash flow negative but shows up as growing book value.',
        '**It works when cash flows are hard to forecast.** Banks and insurers are a common example.',
        '**It focuses on economic profit.** It asks directly whether returns beat the cost of capital.'
      ] },
      { h3: 'Weaknesses' },
      { list: [
        '**It is built on accounting numbers** that management can influence.',
        '**Those numbers may need large adjustments** before they are fit for use.',
        '**It assumes clean surplus holds,** or that the analyst has corrected for breaches of it.',
        '**It assumes the interest line reflects the true cost of debt capital.** If the interest expense in the accounts understates that cost, net income is overstated.'
      ] },
      { p: 'Each strength has a matching weakness. The model is less exposed to the terminal value because it relies more on the balance sheet. So the question to ask is always: which do I trust more for this company, its book value or a distant forecast of its cash flows?' },
      { fig: { type: 'sides', title: 'Is residual income the right tool?', left: ['A good fit', ['Pays no dividend, or an erratic one', 'Free cash flow is negative for the foreseeable future', 'Terminal value would be very uncertain', 'Assets are carried close to fair value, as at many banks']], right: ['A poor fit', ['Clean surplus is broken often and by large amounts', 'Book value or ROE cannot be forecast with confidence', 'Key assets are missing from the balance sheet', 'Dividends or cash flows are stable and easy to forecast']] } },
      { table: { caption: 'Choosing a model from a short description', head: ['Company', 'Sensible first choice', 'Why'], rows: [
        ['Mature utility, 65% payout for 20 years', 'Dividend discount', 'Dividends are stable and linked to earnings'],
        ['Young chain opening stores, no dividend, FCFE below zero until year 8', 'Residual income', 'Cash flow gives no usable forecast; book value and ROE do'],
        ['Bank with assets near fair value', 'Residual income', 'Free cash flow is hard to define for a bank; book value means something'],
        ['Steady exporter that hoards cash', 'FCFE', 'Dividends understate what could be paid'],
        ['Shipping group with big currency losses in equity each year', 'FCFE, or residual income after adjustment', 'Clean surplus is broken']
      ] } },
      { p: 'One of the poor-fit points needs a word. The model does not fail when dividends or cash flows are predictable. It is just that a simpler model is available. Using a second model is still useful as a check, because it forces your assumptions into the open.' },
      { trap: 'A company with no dividends and negative free cash flow does not automatically qualify. If its book value is unreliable or clean surplus is broken, residual income has the same trouble. Read the accounting clues in the vignette before you choose.' },
      { key: 'Choose residual income when dividends and free cash flow are absent or erratic and the balance sheet is trustworthy; avoid it when clean surplus is badly broken or book value cannot be forecast.' }
    ] },

    { id: 'clean-surplus', h: 'Accounting issue 1: breaches of clean surplus', los: [10], blocks: [
      { p: 'Clean surplus says that only earnings and dividends move book value. Real accounting rules break this. Some gains and losses skip the income statement and go straight to equity through **other comprehensive income (OCI)**. Net income is then too high or too low as a measure of what happened to shareholders’ equity.' },
      { p: 'The main items that take this route are:' },
      { list: [
        '**Currency translation:** gains and losses from translating foreign subsidiaries under the current rate method.',
        '**Certain investments:** changes in the fair value of securities classified as fair value through OCI (called available-for-sale for debt securities under US GAAP).',
        '**Pensions:** remeasurements (actuarial gains and losses) on defined benefit plans.',
        '**Hedging:** the effective part of gains and losses on cash flow hedges.',
        '**Revaluations:** upward revaluation of property and equipment, allowed under IFRS but not US GAAP.',
        '**Own credit risk:** changes in the fair value of certain liabilities caused by the company’s own credit quality.'
      ] },
      { eg: 'Imagine tracking your savings by recording only pay and spending. If the value of your holiday home abroad falls every year and you never write it down, your records say you are richer than you are. OCI is where companies put such changes.' },
      { h3: 'When does it matter?' },
      { p: 'Ask whether the OCI items are expected to **average out to zero** or to **persist in one direction**. If currency gains one year are followed by losses the next, your forecast of ROE need not change. If a company’s OCI is negative year after year, future ROE based on net income is overstated and so is your value.' },
      { worked: { title: 'Worked example: Brannock Chemicals and persistent OCI losses', setup: 'Book value is $40.00 a share and r is 10%. Earnings are forecast at $6.00 and $6.30, and dividends at $3.00 and $3.15. Brannock’s subsidiaries operate where the currency keeps falling, so the analyst expects a translation loss of $1.00 a share each year in OCI. After year 2 residual income is zero. First, the careless version that ignores OCI.',
        steps: [
          'Year 1 residual income: `6.00 − 10% × 40.00 = 2.00`',
          'Closing book value, ignoring OCI: `40.00 + 6.00 − 3.00 = 43.00`',
          'Year 2 residual income: `6.30 − 10% × 43.00 = 2.00`',
          'Value: `40.00 + 2.00 ÷ 1.10 + 2.00 ÷ 1.21 = $43.47`'
        ],
        answer: 'The figure of $43.47 looks reasonable, but the book value in it never suffers the losses the analyst expects.' } },
      { worked: { title: 'Worked example: Brannock adjusted', setup: 'Use **comprehensive income**, which is net income plus OCI, in place of net income, both in the residual income and in rolling book value forward.',
        steps: [
          'Year 1 comprehensive income: `6.00 − 1.00 = 5.00`',
          'Year 1 residual income: `5.00 − 4.00 = 1.00`',
          'Closing book value: `40.00 + 5.00 − 3.00 = 42.00`',
          'Year 2 comprehensive income: `6.30 − 1.00 = 5.30`; residual income: `5.30 − 10% × 42.00 = 1.10`',
          'Closing book value: `42.00 + 5.30 − 3.15 = 44.15`',
          'Value: `40.00 + 1.00 ÷ 1.10 + 1.10 ÷ 1.21 = **$41.82**`',
          'Check with dividends, using a year 2 price equal to book value: `3.00 ÷ 1.10 + (3.15 + 44.15) ÷ 1.21 = 2.7273 + 39.0909 = $41.82`'
        ],
        answer: 'The adjusted residual income model agrees with the dividend model. Ignoring OCI overstated the share by $1.65.' } },
      { p: 'There is also today’s book value to consider. Opening equity already includes **accumulated** OCI from the past. If part of it will reverse, as when a debt security that has fallen in value climbs back to par by maturity, an analyst may adjust `B₀` for that part.' },
      { trap: 'Adjusting is about the future, not the past. A large OCI loss last year needs no change to forecast ROE if such items are expected to cancel out over time.' },
      { key: 'OCI items break clean surplus; if they are expected to persist in one direction, use comprehensive income in the forecasts, and if they average to zero, leave the forecasts alone.' }
    ] },

    { id: 'balance-sheet', h: 'Accounting issue 2: getting book value right', los: [10], blocks: [
      { p: 'Book value is the foundation of the model, so `B₀` should be close to the fair value of what shareholders own. Check for items carried far from fair value and for assets or debts that do not appear on the balance sheet at all.' },
      { list: [
        '**Off-balance-sheet financing.** Examples are receivables sold while the seller still bears the losses, guarantees given to other entities, leases that escape recognition, and take-or-pay contracts. Bring them on.',
        '**Inventory.** A US company using LIFO in a period of rising prices carries inventory at old, low costs. Add the LIFO reserve, after tax.',
        '**Deferred tax liabilities.** If a liability is not expected to reverse in the foreseeable future, treat it as equity.',
        '**Land and property.** Historical cost may be far below current value. Mark up, after tax, if you can support the figure.',
        '**Allowances and reserves.** A bad-debt allowance that is too small or a warranty provision that is too large distorts equity. Compare with experience and peers.'
      ] },
      { worked: { title: 'Worked example: restating Fenwick Retail', setup: 'Fenwick reports equity of $800 million, debt of $500 million, net income of $104 million and 50 million shares. Tax is 25% and r is 10%. Notes show a LIFO reserve of $80 million at the start of the year, which grew by $8 million in the year; a guarantee, not recorded, that you expect to cost $100 million; and $120 million of receivables sold with full recourse, meaning Fenwick pays if customers do not.',
        steps: [
          'LIFO reserve after tax: `80 × (1 − 0.25) = +60`',
          'Guarantee after tax: `100 × (1 − 0.25) = 75`, a reduction in equity',
          'Adjusted equity: `800 + 60 − 75 = 785`, or `785 ÷ 50 = $15.70` a share against $16.00 reported',
          'Adjusted net income: `104 + 8 × (1 − 0.25) = 110`',
          'Reported residual income: `104 − 10% × 800 = 24`',
          'Adjusted residual income: `110 − 10% × 785 = **31.5**`',
          'Receivables: put `120` back in assets and `120` in debt. Equity is unchanged, but debt becomes `500 + 120 = 620`, and debt to equity moves from `500 ÷ 800 = 0.63` to `620 ÷ 785 = 0.79`'
        ],
        answer: 'The adjustments lower book value and raise residual income. The receivables change neither, yet they show that Fenwick is riskier than it looked, which is a reason to review the cost of equity.' } },
      { p: 'Follow every balance sheet change into income. If you raise inventory by the LIFO reserve, raise earnings by the after-tax increase in the reserve. If you mark a building up, depreciation goes up as well. A one-sided adjustment changes `B₀` without the matching change in future residual income, and gives a wrong value.' },
      { trap: 'Putting sold receivables back on the balance sheet does not alter equity: assets and debt rise together. The effect works through leverage and risk, not through `B₀`.' },
      { key: 'Bring hidden items on to the balance sheet, move assets and liabilities towards fair value after tax, and carry each change through to earnings.' }
    ] },

    { id: 'intangibles', h: 'Accounting issue 3: goodwill and other intangibles', los: [10], blocks: [
      { p: 'Accounting treats a brand you **buy** differently from a brand you **build**. Buy it and it goes on the balance sheet at fair value. Build it and most of the spending is expensed, so it never appears. Two identical businesses can therefore report very different book values and ROEs.' },
      { h3: 'Acquisitions: the same business, a lower ROE' },
      { p: 'When one company buys another, the target’s identifiable assets, including customer lists and technology, are recorded at fair value, and anything paid beyond that is **goodwill**. Goodwill is tested for impairment, not amortised. Identifiable intangibles with finite lives are amortised, which reduces earnings.' },
      { worked: { title: 'Worked example: Kestrel Labs buys Wren Assays', setup: 'Neither company grows and both pay out all their income. The cost of equity is 10%. Kestrel has equity of $500 million and earns $90 million. Wren has equity of $150 million and earns $30 million. Kestrel issues shares worth $300 million to buy Wren. Of the price, $100 million is assigned to Wren’s customer list, amortised over 10 years, and $50 million to goodwill. Ignore tax.',
        steps: [
          'Value of Wren alone: `150 + (30 − 15) ÷ 0.10 = 300`, so Kestrel paid a fair price',
          'Value of Kestrel alone: `500 + (90 − 50) ÷ 0.10 = 900`; the two together are worth `900 + 300 = 1,200`',
          'Combined equity after the deal: `500 + 300 = 800`',
          'Yearly amortisation: `100 ÷ 10 = 10`, so reported net income is `90 + 30 − 10 = 110`',
          'Reported ROE: `110 ÷ 800 = 13.75%`, down from `90 ÷ 500 = 18%` for Kestrel and `30 ÷ 150 = 20%` for Wren',
          'Careless value, treating 110 as permanent on equity of 800: `800 + (110 − 80) ÷ 0.10 = 1,100`',
          'Adjusted: add back the amortisation, ROE is `120 ÷ 800 = 15%`, and value is `800 + (120 − 80) ÷ 0.10 = **1,200**`'
        ],
        answer: 'Nothing real changed on the day of the deal, and the adjusted model says so. The careless version loses $100 million because it charges amortisation for ever while leaving the asset in book value for ever.' } },
      { p: 'Why is adding back justified here? Wren keeps winning customers through marketing, and that cost is already expensed each year. Amortising the purchased list as well counts the cost of customers twice. If you prefer to leave amortisation in, you must also let book value fall by 10 a year and stop the charge after year 10. Done fully, that route gives 1,200 too.' },
      { h3: 'Research and development' },
      { p: 'R&D is mostly expensed at once, so companies that invest in research have understated book value. Their reported earnings may be too low while R&D grows, and ROE is usually too high because the base is missing an asset. The analyst has two honest choices.' },
      { list: [
        '**Capitalise it yourself.** Add an R&D asset to equity, add back the expense and subtract amortisation, as in the EVA section.',
        '**Leave it expensed but forecast with care.** Accept a low `B₀` and a high ROE, and forecast that high ROE for as long as the research keeps paying off.'
      ] },
      { p: 'What is not honest is mixing them: a low book value together with an ROE that fades quickly to the cost of equity. That ignores the research asset altogether and undervalues the company.' },
      { p: 'Goodwill impairment deserves a similar caution. A large write-down cuts book value and pushes up next year’s ROE, though the business has not improved. Some analysts keep the written-off amount in invested capital when judging whether management’s acquisitions paid off.' },
      { key: 'Purchased intangibles depress ROE and home-grown ones inflate it; treat amortisation, R&D and goodwill consistently in both earnings and book value so that value does not depend on the accounting.' }
    ] },

    { id: 'earnings-quality', h: 'Accounting issue 4: nonrecurring items and aggressive accounting', los: [10], blocks: [
      { h3: 'Nonrecurring items' },
      { p: 'Residual income should be forecast from **recurring** earnings. Unusual gains, restructuring charges, asset write-downs, results of discontinued operations and the effects of accounting changes may never repeat. Leave them in the base year and you project them for ever.' },
      { worked: { title: 'Worked example: normalising Delgado Marine', setup: 'Delgado reports net income of $52 million on opening equity of $400 million. This includes a pre-tax gain of $24 million on selling a building and a pre-tax restructuring charge of $40 million. Tax is 25% and r is 10%. The analyst values residual income as a level perpetuity.',
        steps: [
          'After-tax gain: `24 × 0.75 = 18`; after-tax charge: `40 × 0.75 = 30`',
          'Recurring net income: `52 − 18 + 30 = 64`',
          'Residual income on reported earnings: `52 − 40 = 12`; value: `400 + 12 ÷ 0.10 = 520`',
          'Residual income on recurring earnings: `64 − 40 = 24`; value: `400 + 24 ÷ 0.10 = **640**`'
        ],
        answer: 'Two one-off items change the valuation by $120 million, because each $1 of mistaken recurring income is multiplied by ten.' } },
      { p: 'Now judge the label. Suppose Delgado’s notes show restructuring charges in four of the last five years, averaging $20 million after tax. A cost that keeps coming back is recurring, whatever the company calls it. Sustainable income is then `64 − 20 = 44`, residual income is `44 − 40 = 4`, and value is `400 + 4 ÷ 0.10 = 440`.' },
      { trap: 'Companies are quick to call losses unusual and slow to call gains unusual. Remove both, and count “one-off” costs as normal when they appear nearly every year.' },
      { h3: 'Aggressive accounting' },
      { p: '**Aggressive accounting** brings income forward or pushes costs back: booking revenue early, treating running costs as assets, stretching asset lives, or keeping reserves too small. It raises earnings and book value now. Because the assets are overstated, larger expenses follow, so future ROE falls.' },
      { p: 'Here is a surprising and useful result. If the analyst forecasts those later expenses correctly, the residual income model gives the **right value anyway**. A higher `B₀` is exactly offset by lower residual income later. The example proves it.' },
      { worked: { title: 'Worked example: Sablewood Software, two sets of books', setup: 'Sablewood spent $10 on marketing last year. Honest accounting expensed it: book value is $100, net income and dividends will be $15 a year for two years, and the shares are worth book value of $100 at the end. Aggressive accounting made the $10 an asset, so book value is $110, and it is written off at $5 a year. r is 10%.',
        steps: [
          'Honest books: residual income is `15 − 10 = 5` in each year',
          'Value: `100 + 5 ÷ 1.10 + 5 ÷ 1.21 = 108.68`',
          'Aggressive books: net income is `15 − 5 = 10` a year; dividends are still 15, so book value goes from `110` to `105` to `100`',
          'Residual income: `10 − 11 = −1.0` in year 1 and `10 − 10.5 = −0.5` in year 2',
          'Value: `110 − 1.0 ÷ 1.10 − 0.5 ÷ 1.21 = **108.68**`'
        ],
        answer: 'The accounting changed the split between book value and residual income, not the total. Clean surplus makes accounting tricks unwind.' } },
      { p: 'So where is the danger? In the forecast. Last year’s aggressive net income was $25 instead of $15, on opening equity of $100, an ROE of 25%. An analyst who projects 25% on the inflated base of $110, with all income paid out, gets residual income of `0.25 × 110 − 11 = 16.5` a year and a value of `110 + 16.5 ÷ 1.10 + 16.5 ÷ 1.21 = 138.64`. That is $30 too high.' },
      { p: 'Warning signs include receivables or capitalised costs growing much faster than sales, net income running well above operating cash flow, depreciation lives longer than those of peers, and frequent changes in accounting estimates. When you see them, reduce both `B₀` and the ROE you project.' },
      { key: 'Forecast from recurring earnings; aggressive accounting does not change value if its reversal is forecast, but it badly misleads anyone who projects the inflated ROE.' }
    ] },

    { id: 'international', h: 'Accounting issue 5: comparing across countries', los: [10], blocks: [
      { p: 'Most large markets now use either IFRS or US GAAP, and the two have moved closer. Differences remain, and each can change book value and ROE without any difference in the business. In theory the residual income value is unaffected, provided clean surplus holds and forecasts are consistent. In practice, **comparisons of ROE and P/B** across borders can mislead.' },
      { table: { caption: 'Differences that matter for residual income', head: ['Topic', 'IFRS', 'US GAAP'], rows: [
        ['Inventory', 'LIFO not allowed', 'LIFO allowed'],
        ['Development costs', 'Capitalised once criteria are met', 'Mostly expensed, with exceptions such as some software'],
        ['Property and equipment', 'Cost, or revaluation to fair value', 'Cost only'],
        ['Reversing impairments of long-lived assets', 'Allowed, but not for goodwill', 'Not allowed for assets held for use'],
        ['Pension remeasurements', 'Go to OCI and stay there', 'May go to OCI, then move into income over time']
      ] } },
      { worked: { title: 'Worked example: putting two toolmakers on the same basis', setup: 'Norvik reports under IFRS: opening equity 600, net income 84. It capitalised 30 of development costs this year and amortised 18 of earlier costs; the capitalised asset stood at 100 at the start of the year. Dalton reports under US GAAP, expenses all such costs, and has an ROE of 14.2%. Tax is 25% and r is 10%. Restate Norvik as if it expensed development costs.',
        steps: [
          'Reported ROE: `84 ÷ 600 = 14.0%`, apparently a little below Dalton',
          'Income effect before tax: expense the 30, remove the amortisation of 18, a net `30 − 18 = 12` more cost',
          'Adjusted net income: `84 − 12 × 0.75 = 75`',
          'Adjusted opening equity: `600 − 100 × 0.75 = 525`',
          'Adjusted ROE: `75 ÷ 525 = **14.3%**`',
          'Residual income moves from `84 − 60 = 24` to `75 − 52.5 = 22.5`'
        ],
        answer: 'On a like-for-like basis Norvik’s 14.3% is slightly ahead of Dalton’s 14.2%, not behind it. Both the income and the equity had to be restated.' } },
      { h3: 'Three questions to ask about any country' },
      { list: [
        '**Are earnings forecasts reliable** and widely available there?',
        '**Is clean surplus broken systematically?** Local rules may allow many items to go directly to equity.',
        '**Do local rules produce delayed or distorted recognition of value changes?** If book value and earnings follow tax or legal form more than economics, large adjustments are needed.'
      ] },
      { p: 'The model works best where the answers are yes, no and no. Where they are not, either make the adjustments from the previous sections or give more weight to a cash flow model.' },
      { trap: 'If a question says a company moved from one set of standards to another and its ROE jumped, do not conclude that value has risen. Look for the matching change in book value.' },
      { key: 'Restate income and equity to a common basis before comparing ROE or P/B across countries, and trust the model less where clean surplus is routinely broken.' }
    ] },

    { id: 'full-case', h: 'Putting it together: a full valuation of Lindqvist Bearings', los: [2, 5, 7, 9, 10], blocks: [
      { p: 'This last section runs one valuation from accounts to recommendation, in the order you would use for an exam vignette. Lindqvist Bearings makes specialist parts for wind turbines. It pays a dividend, but the payout has been irregular, and free cash flow has been negative during a factory programme. Its balance sheet is clean apart from one item. Residual income is a sensible choice.' },
      { list: [
        '**Reported book value:** $24.50 a share. This includes $0.50, after tax, of customer acquisition costs that peers expense.',
        '**Cost of equity:** 10%.',
        '**ROE forecast on adjusted opening book:** 18%, 17% and 16% for years 1 to 3, with 50% paid out.',
        '**Outlook:** strong know-how and long contracts, but two large rivals are entering.',
        '**OCI:** small, and swings either way. No adjustment.',
        '**Market price:** $36.00.'
      ] },
      { worked: { title: 'Worked example, step 1: adjust and forecast', setup: 'Remove the capitalised costs, then roll the company forward.',
        steps: [
          'Adjusted book value: `24.50 − 0.50 = 24.00`',
          'Year 1: residual income `(18% − 10%) × 24.00 = 1.92`; earnings `4.32`, dividends `2.16`, closing book value `26.16`',
          'Year 2: residual income `(17% − 10%) × 26.16 = 1.8312`; earnings `4.4472`, dividends `2.2236`, closing book value `28.3836`',
          'Year 3: residual income `(16% − 10%) × 28.3836 = 1.7030`'
        ],
        answer: 'Residual income is already drifting down as ROE slips, even though book value grows.' } },
      { worked: { title: 'Worked example, step 2: choose an ending and value the share', setup: 'Know-how and contracts argue for high persistence; new rivals argue against. You choose `ω = 0.7`, a little above the broad average of about 0.6.',
        steps: [
          'Year 1: `1.92 ÷ 1.10 = 1.7455`',
          'Year 2: `1.8312 ÷ 1.21 = 1.5134`',
          'Bottom line of the last term: `1 + 0.10 − 0.70 = 0.40`',
          'Year 3 onwards: `1.7030 ÷ (0.40 × 1.21) = 3.5186`',
          'Value: `24.00 + 1.7455 + 1.5134 + 3.5186 = **$30.78**`'
        ],
        answer: 'Your estimate is $30.78, a P/B of 1.28 on adjusted book. The market price of $36.00 is 17% higher.' } },
      { worked: { title: 'Worked example, step 3: ask what the market believes', setup: 'Solve for the persistence factor that supports $36.00.',
        steps: [
          'Amount the last term must supply: `36.00 − 24.00 − 1.7455 − 1.5134 = 8.7411`',
          'Set it equal to the formula: `1.7030 ÷ ((1.10 − ω) × 1.21) = 8.7411`',
          'Rearrange: `1.10 − ω = 1.7030 ÷ (8.7411 × 1.21) = 0.1610`',
          'Solve: `ω = 1.10 − 0.1610 = **0.94**`'
        ],
        answer: 'The price assumes that Lindqvist keeps 94% of its excess return every year. With two strong rivals entering, that looks hopeful.' } },
      { table: { caption: 'Lindqvist: value under different persistence factors', head: ['`ω`', 'Story', 'Value per share'], rows: [
        ['0', 'Rivals remove all excess returns after year 3', '$28.54'],
        ['0.7', 'Your base case', '$30.78'],
        ['0.94', 'What the market price needs', '$36.00'],
        ['1.0', 'Permanent advantage', '$41.33']
      ] } },
      { p: 'The recommendation follows from the numbers: the shares look overvalued, and only a belief in nearly permanent excess returns would justify the price. Notice what the table does not contain. There is no wild range driven by a growth rate, because `$24.00` of the value is on the balance sheet in every row.' },
      { tip: 'For a vignette, work in this order: adjust book value, adjust earnings, compute residual income on opening book, pick the ending the story supports, discount, compare with price. If a sentence in the vignette mentions OCI, one-off items or an acquisition, it is there for a reason.' },
      { key: 'A complete residual income valuation adjusts the accounts, forecasts ROE and book value, justifies an ending from competition, and then tests what the market price assumes.' }
    ] }
  ],
  recap: [
    'Residual income is net income minus an equity charge, the cost of equity times beginning book equity.',
    'A company with positive net income has negative residual income when its ROE is below its cost of equity.',
    'EVA is NOPAT minus WACC times total capital; MVA is market value minus book capital and should equal the present value of future EVA.',
    'Share value equals current book value plus the present value of expected residual income.',
    'The model is the dividend discount model rewritten with the clean surplus relation, so consistent forecasts give the same value.',
    'Residual income models recognise value earlier because current book value is a large part of the total.',
    'Growth raises value only if ROE exceeds the cost of equity; when they are equal, value is book value at any growth rate.',
    'Justified P/B is `(ROE − g) ÷ (r − g)`, and the premium over 1 is the present value of residual income per dollar of book.',
    'Implied growth is found by setting model value equal to market price and solving for g.',
    'The persistence factor ω is the share of residual income that survives each year: 1 is permanent, 0 is an immediate end.',
    'Persistence is lower with extreme ROE, special items and accruals, and higher with low payouts and strong industry barriers.',
    'The model suits companies without steady dividends or positive free cash flow, but only if book value and clean surplus can be trusted.',
    'Persistent OCI items should be included in forecast income; items that average out to zero need no change.',
    'Adjust earnings and book value together; one-sided adjustments create false value.'
  ],
  formulas: [
    ['Residual income (company)', 'RI = Net income − (r × Equity capital)'],
    ['Residual income per share', 'RI_t = E_t − r × B_(t−1) = (ROE_t − r) × B_(t−1)'],
    ['Economic value added', 'EVA = NOPAT − (WACC × Total capital)'],
    ['Market value added', 'MVA = Market value of the company − Book value of total capital'],
    ['Clean surplus relation', 'B_t = B_(t−1) + E_t − D_t'],
    ['DuPont breakdown of ROE', 'ROE = (Net income ÷ Sales) × (Sales ÷ Assets) × (Assets ÷ Equity)'],
    ['Finite horizon with a premium', 'V₀ = B₀ + Σ_(t=1)^T RI_t ÷ (1 + r)^t + (P_T − B_T) ÷ (1 + r)^T'],
    ['Single-stage model', 'V₀ = B₀ + ((ROE − r) × B₀) ÷ (r − g)'],
    ['Justified price-to-book', 'P₀ ÷ B₀ = 1 + (ROE − r) ÷ (r − g) = (ROE − g) ÷ (r − g)'],
    ['Implied growth', 'g = r − ((ROE − r) × B₀) ÷ (V₀ − B₀)'],
    ['Fading residual income', 'RI_(t+1) = ω × RI_t'],
    ['Persistence factor model', 'V₀ = B₀ + Σ_(t=1)^(T−1) RI_t ÷ (1 + r)^t + RI_T ÷ ((1 + r − ω) × (1 + r)^(T−1))'],
    ['Tobin’s q', 'Tobin’s q = (Market value of debt + Market value of equity) ÷ Replacement cost of total assets'],
    ['Firm value from EVA', 'V_firm = Total capital₀ + Σ EVA_t ÷ (1 + WACC)^t']
  ],
  glossary: [
    ['Residual income', 'Net income less the required return on the equity used to earn it.'],
    ['Equity charge', 'The cost of equity multiplied by beginning book equity.'],
    ['Economic profit', 'Another name for residual income, also called abnormal earnings.'],
    ['NOPAT', 'Net operating profit after tax, before any financing cost.'],
    ['Economic value added (EVA)', 'NOPAT less WACC times total capital, usually after accounting adjustments.'],
    ['Market value added (MVA)', 'Market value of debt and equity less book value of total capital.'],
    ['Clean surplus relation', 'The rule that book value changes only through earnings and dividends, apart from dealings with shareholders.'],
    ['Comprehensive income', 'Net income plus other comprehensive income.'],
    ['Other comprehensive income (OCI)', 'Gains and losses that go straight to equity without passing through net income.'],
    ['Continuing residual income', 'Residual income expected after the explicit forecast horizon.'],
    ['Persistence factor (ω)', 'The fraction of residual income in one year that carries over to the next.'],
    ['Justified price-to-book ratio', 'The P/B that a share deserves given its ROE, growth and cost of equity.'],
    ['Implied growth rate', 'The growth rate that makes the model value equal the market price.'],
    ['Horizon premium', 'Expected share price less book value per share at the end of the forecast.'],
    ['Tobin’s q', 'Market value of debt and equity divided by the replacement cost of total assets.'],
    ['LIFO reserve', 'The amount by which inventory would be higher under FIFO than under LIFO.'],
    ['Goodwill', 'The part of an acquisition price beyond the fair value of identifiable net assets.'],
    ['Aggressive accounting', 'Choices that bring income forward or defer costs, raising current earnings and book value.'],
    ['Nonrecurring item', 'A gain or loss that is not expected to repeat and should be left out of forecasts.']
  ],
  checks: [
    ['(320-120)*0.75-0.1*2000', '−50'], ['320*0.75-2000*0.06*0.75-200', '−50'], ['150/2000*100', '7.5%'],
    ['(3/20-0.1)*20', '1.00'], ['3.3-0.1*(20+3-1.5)', '1.15'], ['3.5-0.1*(20+3-1.5+3.3-1.6)', '1.18'], ['20+3-1.5+3.3-1.6+3.5-1.7', '25.00'],
    ['(0.4*0.06*0.75+0.6*0.11)*100', '8.4%'], ['640*0.75-0.084*4000', '144'], ['(480/4000-0.084)*4000', '144'],
    ['640+200-140+10-(160-15)', '565'], ['(4000+500+120+80)*0.084', '394.8'], ['565-0.084*4700', '170.2'],
    ['295*20+1600-4000', '3,500'], ['7500/4000', '1.875'], ['144/3500', '0.041143'], ['0.084-144/3500', '0.042857'], ['(0.084-144/3500)*100', '4.29%'],
    ['(38-30)-(0.1*300-0.1*200)', '−2'],
    ['1/1.1', '0.9091'], ['1.15/1.1**2', '0.9504'], ['1.18/1.1**3', '0.8866'], ['20+1/1.1+1.15/1.21+1.18/1.331', '22.7461'], ['20+1/1.1+1.15/1.21+1.18/1.331', '22.75'],
    ['1.5/1.1', '1.3636'], ['1.6/1.21', '1.3223'], ['26.7/1.331', '20.0601'], ['1.5/1.1+1.6/1.21+26.7/1.331', '22.7461'],
    ['25/1.331', '18.78'], ['25/1.331/22.746056*100', '82.6%'], ['20/22.746056*100', '87.9%'], ['1.5/1.1+1.6/1.21+1.7/1.331', '3.96'],
    ['8*1.25*1.5', '15%'], ['7*1.25*1.5', '13.125%'], ['(0.07*1.25*1.5-0.1)*20', '0.625'], ['0.07*1.25*1.5*20', '2.625'],
    ['30+(0.12-0.09)*30/(0.09-0.04)', '48.00'], ['0.12*30*(1-0.04/0.12)/(0.09-0.04)', '48.00'],
    ['(0.12-0.04)/(0.09-0.04)', '1.60'], ['(0.07-0)/(0.09-0)', '0.78'], ['(0.07-0.02)/(0.09-0.02)', '0.71'], ['(0.07-0.04)/(0.09-0.04)', '0.60'], ['(0.07-0.06)/(0.09-0.06)', '0.33'],
    ['(0.12-0)/(0.09-0)', '1.33'], ['(0.12-0.02)/(0.09-0.02)', '1.43'], ['(0.12-0.06)/(0.09-0.06)', '2.00'], ['(500+900)/1250', '1.12'],
    ['0.03*30/12', '0.075'], ['(0.09-0.03/(1.4-1))*100', '1.5%'], ['0.9/27', '0.033333'], ['0.09-0.03/(57/30-1)', '0.056667'], ['(0.09-0.9/27)*100', '5.67%'],
    ['12.5*1.12', '14.00'], ['0.11*12.5', '1.375'], ['0.11*12.5*1.12', '1.5400'], ['12.5*1.12**2', '15.68'], ['0.11*12.5*1.12**2', '1.7248'], ['12.5*1.12**3', '17.5616'],
    ['0.06*12.5*1.12**3', '1.0537'], ['0.15*12.5*1.12**3', '2.6342'], ['12.5*1.12**3*1.09', '19.1421'], ['0.03*12.5*1.12**3*1.09', '0.5743'],
    ['1.375/1.09', '1.2615'], ['1.54/1.09**2', '1.2962'], ['1.7248/1.09**3', '1.3319'], ['0.06*17.5616/1.09**4', '0.7465'], ['0.03*19.142144/1.09**5', '0.3732'],
    ['1.2615+1.2962+1.3319+0.7465+0.3732', '5.0093'], ['12.5+1.375/1.09+1.54/1.09**2+1.7248/1.09**3+0.06*17.5616/1.09**4+0.03*19.142144/1.09**5', '17.51'], ['17.50921/12.5', '1.40'],
    ['1.18*0.9', '1.06'], ['1.18*0.9**2', '0.96'], ['1.18*0.9**3', '0.86'], ['1.18*0.9**4', '0.77'], ['1.18*0.9**5', '0.70'],
    ['1.18*0.6', '0.71'], ['1.18*0.6**2', '0.42'], ['1.18*0.6**3', '0.25'], ['1.18*0.6**4', '0.15'], ['1.18*0.6**5', '0.09'], ['1.18*0.3', '0.35'], ['1.18*0.09', '0.11'], ['1.18*0.027', '0.03'],
    ['1/1.1+1.15/1.21', '1.8595'], ['20+1/1.1+1.15/1.21', '21.8595'], ['1.18/0.1/1.21', '9.7521'], ['20+1/1.1+1.15/1.21+1.18/0.1/1.21', '31.61'], ['1.18/0.1/1.331', '8.87'],
    ['1.18/(1.1-0.6)', '2.36'], ['1.18/0.5/1.21', '1.9504'], ['20+1/1.1+1.15/1.21+1.18/0.5/1.21', '23.81'], ['0.6*1.18/0.5', '1.416'], ['0.6*1.18/0.5/1.331', '1.0639'], ['0.6*1.18/0.5/1.331', '1.06'],
    ['(1.3*25-25)/1.331', '5.6349'], ['20+1/1.1+1.15/1.21+1.18/1.331+7.5/1.331', '28.38'],
    ['0.5/0.1/1.331', '3.7566'], ['20+1/1.1+1.15/1.21+(1.18+5)/1.331', '26.50'], ['30/25', '1.20'],
    ['3.3-2.9+1.2', '1.60'], ['3.5-3.1+1.3', '1.70'], ['1.7*1.04/0.06', '29.4667'], ['1.5/1.1+1.6/1.21+(1.7+1.7*1.04/0.06)/1.331', '26.10'], ['1.7*1.04/0.06-25', '4.4667'], ['(1.7*1.04/0.06-25)/1.331', '3.3559'],
    ['40+2/1.1+2/1.21', '43.47'], ['40+1/1.1+1.1/1.21', '41.82'], ['3/1.1', '2.7273'], ['(3.15+44.15)/1.21', '39.0909'], ['(2/1.1+2/1.21)-(1/1.1+1.1/1.21)', '1.65'], ['42+5.3-3.15', '44.15'],
    ['800+80*0.75-100*0.75', '785'], ['785/50', '15.70'], ['104+8*0.75', '110'], ['110-0.1*785', '31.5'], ['500/800', '0.63'], ['620/785', '0.79'],
    ['110/800*100', '13.75%'], ['500+(90-50)/0.1+150+(30-15)/0.1', '1,200'], ['800+(110-80)/0.1', '1,100'], ['800+(120-80)/0.1', '1,200'],
    ['800+[0,1,2,3,4,5,6,7,8,9].reduce((s,k)=>s+(110-0.1*(800-10*k))/1.1**(k+1),0)+(120-70)/0.1/1.1**10', '1,200'],
    ['52-24*0.75+40*0.75', '64'], ['400+(52-40)/0.1', '520'], ['400+(64-40)/0.1', '640'], ['400+(44-40)/0.1', '440'],
    ['100+5/1.1+5/1.21', '108.68'], ['110+(10-11)/1.1+(10-10.5)/1.21', '108.68'], ['110+(0.25*110-11)*(1/1.1+1/1.21)', '138.64'],
    ['84/600*100', '14.0%'], ['84-(30-18)*0.75', '75'], ['600-100*0.75', '525'], ['75/525*100', '14.3%'], ['75-0.1*525', '22.5'],
    ['0.08*24', '1.92'], ['24*1.09', '26.16'], ['0.07*24*1.09', '1.8312'], ['24*1.09*1.085', '28.3836'], ['0.06*24*1.09*1.085', '1.7030'], ['0.17*26.16', '4.4472'],
    ['1.92/1.1', '1.7455'], ['1.8312/1.21', '1.5134'], ['1.703016/(0.4*1.21)', '3.5186'], ['24+1.92/1.1+1.8312/1.21+1.703016/(0.4*1.21)', '30.78'], ['30.77747/24', '1.28'], ['(36/30.77747-1)*100', '17%'],
    ['36-24-1.7455-1.5134', '8.7411'], ['1.703016/((36-24-1.92/1.1-1.8312/1.21)*1.21)', '0.1610'], ['1.1-1.703016/((36-24-1.92/1.1-1.8312/1.21)*1.21)', '0.94'],
    ['24+1.92/1.1+1.8312/1.21+1.703016/1.331', '28.54'], ['24+1.92/1.1+1.8312/1.21+1.703016/(0.1*1.21)', '41.33']
  ]
});
