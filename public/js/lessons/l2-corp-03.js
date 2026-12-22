/* Level II Corporate Finance, Learning Module 3: Cost of Capital: Advanced Topics.
   Original teaching text written for this site. */
LESSON('r2-corp-03', {
  minutes: 115,
  why: 'Almost every valuation at Level II divides by a cost of capital, and a one-point change in it can move the answer by a fifth or more. At Level I the inputs were handed to you. Here you learn where they come from: how to estimate a cost of debt when no bond trades, how to choose an equity risk premium, how to find a required return for a listed company, a private one or a foreign one, and how to judge whether the result looks right beside its peers.',
  before: ['r1-corp-06', 'r1-port-02', 'r1-equity-12'],
  outcomes: [
    'Explain the top-down (economy-wide) and bottom-up (company-specific) factors that raise or lower a company’s cost of capital',
    'Compare the ways to estimate the cost of debt for traded debt, non-traded debt, bank loans, leases and foreign borrowers',
    'Explain the historical and forward-looking approaches to the equity risk premium, with the choices and weaknesses of each',
    'Compare the ways to estimate the required return on equity: dividend discount, bond yield plus risk premium, CAPM, factor models, expanded CAPM, build-up and the international models',
    'Estimate the cost of debt and the required return on equity for a public company and for a private company, and combine them in a WACC',
    'Evaluate a company’s capital structure and cost of capital against those of its peers'
  ],
  sections: [
    { id: 'wacc-recap', h: 'The cost of capital: a quick recap and two companies to follow', los: [4], blocks: [
      { p: 'A company raises money from lenders and from shareholders. Each group could have put that money somewhere else, so each demands a return. The **cost of capital** is the return the company must earn to keep both groups content. Seen from inside the company it is a cost. Seen from outside it is the investors’ required return. They are the same number.' },
      { p: 'The **weighted average cost of capital (WACC)** blends the two required returns by how much of the funding each group supplies. Interest is usually tax-deductible, so the company’s own cost of debt is reduced by the tax it saves. Level I taught the formula; this chapter teaches you to find what goes into it.' },
      { formula: 'WACC = w_d × r_d × (1 − t) + w_p × r_p + w_e × r_e', name: 'Weighted average cost of capital', vars: [['w_d, w_p, w_e', 'shares of debt, preferred stock and common equity in total capital, at market value'], ['r_d', 'pre-tax cost of debt'], ['r_p', 'cost of preferred stock, its dividend divided by its price'], ['r_e', 'required return on common equity'], ['t', 'marginal tax rate']], where: 'Drop the middle term when there is no preferred stock, as in both companies we follow here.' },
      { h3: 'Three rules for the inputs' },
      { list: [
        '**Today’s cost, not yesterday’s.** Use what lenders and shareholders would require now for new money. A coupon set six years ago is history.',
        '**Market or target weights, not book values.** Book equity records what was paid in and retained. Investors want a return on what their stake is worth today.',
        '**The marginal tax rate.** Use the rate that applies to the next unit of profit, because that is the tax the next unit of interest saves.'
      ] },
      { eg: 'You bought a flat years ago for 100,000 and it would sell for 300,000 today. When you ask whether letting it out is worthwhile, you compare the rent with 300,000, because that is the money you are giving up by keeping it. Market-value weights follow the same logic.' },
      { p: 'Two invented companies run through the chapter. **Calder Ridge Filtration** is listed, makes industrial water filters, and has a traded bond and a share price. **Penhallow Cold Stores** is a private, family-run refrigerated warehouse business with neither. The question is identical for both; only the evidence differs.' },
      { table: { caption: 'What we can observe for each company', head: ['Item', 'Calder Ridge (public)', 'Penhallow (private)'], rows: [
        ['Share price', 'Yes, $48.00', 'None'],
        ['Traded bond', 'Yes, 8 years to maturity', 'None, only bank loans and leases'],
        ['Own beta', 'Can be estimated', 'Must be borrowed from listed peers'],
        ['Size', 'Mid-sized', 'Small'],
        ['Weights', 'Market values', 'Target or peer weights']
      ] } },
      { p: 'Throughout, both companies operate in one developed home market. Its 10-year government bond yields 4.00%, which is our risk-free rate, and the marginal corporate tax rate is 25%.' },
      { trap: 'If a question lists book and market values side by side, the book values are there to tempt you. Use target weights if the question gives them, otherwise market weights.' },
      { key: 'WACC blends today’s required returns, after tax for debt, using target or market weights; the hard part is estimating the inputs, not the arithmetic.' }
    ] },
    { id: 'top-down', h: 'Top-down factors: what the whole economy does to the cost of capital', los: [0], blocks: [
      { p: 'Take two identical filter makers and place them in different countries. They would pay different costs of capital. **Top-down factors** are the outside conditions that affect every company in a market, whatever its own merits. There are four groups.' },
      { h3: 'Capital availability' },
      { p: 'Capital is cheaper where there is plenty of it and many ways to reach it. Developed economies tend to have deep, liquid stock and bond markets, stable currencies and strong property rights. Companies there can choose between banks, bond investors and shareholders, and that competition holds down the price of money.' },
      { p: 'Where the corporate bond market is thin, companies lean on banks and pay whatever the banks ask, or accept short loans because long ones do not exist. A smaller choice of lenders usually means a higher cost and a less suitable maturity.' },
      { h3: 'Market conditions' },
      { p: 'Every required return starts with a risk-free rate and adds a premium for risk. Market conditions move both parts. Higher expected inflation raises nominal interest rates. A weakening economy widens **credit spreads**, the extra yield over government bonds, and raises the premium shareholders want. Expansion usually narrows both.' },
      { list: [
        '**Interest rates and monetary policy.** A higher risk-free rate raises the cost of debt and of equity together. A central bank with a credible record on inflation keeps the inflation premium small.',
        '**The business cycle.** Spreads and equity premiums tend to rise in recessions and fall in booms.',
        '**Exchange rates.** An unstable currency adds risk for foreign investors, who demand more, and for companies whose debts are in one currency and revenues in another.'
      ] },
      { eg: 'When the economy sours, the government’s own yield may fall as investors rush to safety. That does not mean companies borrow more cheaply. If the government yield drops from 4.0% to 3.2% while the spread for a weak borrower jumps from 2.5% to 5.0%, its cost of debt has gone from 6.5% up to 8.2%.' },
      { h3: 'Legal and regulatory considerations, and country risk' },
      { p: 'A lender’s promise is only as good as the court that enforces it. Strong creditor and shareholder rights, reliable contracts and honest disclosure lower the cost of capital. Research commonly finds that countries with common law systems, where judges’ rulings build the law, have offered investors stronger protection on average than those with civil law systems. It is a tendency, not a rule for every country.' },
      { p: 'Regulation also shapes the capital structure directly. Banks and insurers must hold minimum capital, and regulated utilities may have their permitted return and their borrowing set or watched by a regulator. **Country risk** covers the rest: political instability, expropriation, currency controls and sovereign default.' },
      { h3: 'Tax jurisdiction' },
      { p: 'Interest saves tax, so the higher the marginal tax rate, the cheaper debt becomes after tax. A pre-tax cost of 6.00% costs `6.00% × (1 − 0.30) = 4.20%` at a 30% tax rate but `6.00% × (1 − 0.15) = 5.10%` at 15%. All else equal, high-tax places make debt more attractive.' },
      { worked: { title: 'Worked example: when the law caps interest deductions', setup: 'Many countries limit how much interest a company may deduct, often to a set share of a profit measure. A borrower has EBITDA (earnings before interest, tax, depreciation and amortisation) of $150 million, interest of $60 million at 7.00%, a 25% tax rate, and a cap of 30% of EBITDA.',
        steps: [
          'Deductible interest is the smaller of 60 and the cap: `0.30 × 150 = 45`',
          'Tax saved: `45 × 0.25 = 11.25`',
          'Tax saved per dollar of interest: `11.25 ÷ 60 = 0.1875`, not 0.25',
          'After-tax cost of debt: `7.00% × (1 − 0.1875) = **5.69%**`',
          'Without the cap it would be `7.00% × (1 − 0.25) = 5.25%`'
        ],
        answer: 'The full `r_d × (1 − t)` shortcut assumes every dollar of interest is deductible. A cap, or a company with no taxable profit, makes debt dearer than the formula suggests. An extra dollar of interest here saves no tax now.' } },
      { table: { caption: 'Top-down factors and their usual effect', head: ['Change in the environment', 'Effect on the cost of capital'], rows: [
        ['Deeper, more liquid capital markets', 'Lower'],
        ['Higher expected inflation or policy rates', 'Higher'],
        ['Recession, wider credit spreads', 'Higher'],
        ['More volatile currency', 'Higher'],
        ['Stronger investor protection', 'Lower'],
        ['Higher tax rate, interest fully deductible', 'Lower after-tax cost of debt']
      ] } },
      { key: 'Top-down factors are capital availability, market conditions, law and country risk, and tax; they set the level from which every company in that market starts.' }
    ] },
    { id: 'bottom-up', h: 'Bottom-up factors: what the company itself does to its cost of capital', los: [0], blocks: [
      { p: 'Now hold the country fixed and compare companies inside it. **Bottom-up factors** are the features of a business that make its cash flows safer or riskier. Lenders and shareholders both look at them, so they usually push the cost of debt and the cost of equity the same way.' },
      { h3: 'Revenue, earnings and cash flow volatility' },
      { p: '**Business risk** is the uncertainty in operating profit before any borrowing. It begins with revenue: how steady and how predictable are sales? It is then magnified by fixed operating costs, called operating leverage. If costs do not fall when sales fall, profit swings much more than revenue does.' },
      { list: [
        '**Revenue model.** Subscriptions and long contracts give steadier sales than one-off orders or pay-per-use.',
        '**Customer concentration.** Losing one customer that buys 30% of output is a disaster; losing one of ten thousand is nothing.',
        '**Cyclicality.** Machinery and luxury goods move with the economy more than food or water do.',
        '**Earnings quality.** Profits that rarely turn into cash, or that jump around, support less borrowing at a higher price.'
      ] },
      { eg: 'A gym with yearly memberships knows most of next month’s income today. A food van outside a stadium depends on the fixture list and the weather. A bank would lend to the gym at a lower rate even if both earned the same last year.' },
      { h3: 'Asset nature and liquidity' },
      { p: 'If a borrower fails, lenders look to its assets. Assets that are **tangible**, easy to sell and useful to many buyers make good collateral. A warehouse or a standard delivery truck can be sold to almost anyone. Such assets lower the loss after a default, so they lower the cost of debt and raise the amount that can be borrowed.' },
      { p: 'Assets built for one purpose, and intangible ones such as goodwill, are worth much less in a forced sale. A software company may be excellent and still have little to pledge. Some intangibles, for example a licensed patent with steady royalties, can still support debt, so judge the cash and the resale market rather than the label.' },
      { h3: 'Financial strength, profitability and leverage' },
      { p: '**Financial risk** is the extra risk created by borrowing. Interest must be paid in good years and bad, so debt makes the return to shareholders more variable. Ratios show how much room there is: debt to EBITDA, interest coverage (EBIT divided by interest), and free cash flow to debt. Higher margins and more cash improve them. Higher leverage worsens them, and both `r_d` and `r_e` rise.' },
      { h3: 'Features of the securities' },
      { p: 'The structure of a security moves risk between the company and the investor, and its price moves in return.' },
      { table: { caption: 'Security features and the return investors require', head: ['Feature', 'Who it helps', 'Required return'], rows: [
        ['Callable debt', 'Issuer, who may repay early', 'Higher'],
        ['Putable debt', 'Investor, who may demand repayment', 'Lower'],
        ['Convertible debt', 'Investor, who may switch into shares', 'Lower coupon'],
        ['Secured or senior debt', 'Investor, with a stronger claim', 'Lower'],
        ['Cumulative preferred stock', 'Investor: missed dividends build up', 'Lower than non-cumulative'],
        ['Common shares with weak voting rights', 'Holders of the strong-voting class', 'Usually higher']
      ] } },
      { trap: 'A convertible’s low coupon is not its true cost. The company has also given away an option on its shares. The yield on a callable or convertible bond therefore does not measure the plain cost of borrowing.' },
      { fig: { type: 'sides', title: 'Two sets of forces meet in one cost of capital', left: ['Top-down: the setting', ['Capital availability', 'Market conditions', 'Law, regulation and country risk', 'Tax']], right: ['Bottom-up: the company', ['Revenue and earnings volatility', 'Nature and liquidity of assets', 'Financial strength and leverage', 'Security features']] } },
      { worked: { title: 'Worked example: reading two companies', setup: 'Company X sells maintenance contracts to 4,000 hospitals, owns its buildings and has debt of 1.2 times EBITDA. Company Y builds stadium roofs, wins about five contracts a year and has debt of 3.5 times EBITDA. Both are in the same country. Who has the higher cost of capital?',
        steps: [
          'Top-down factors are the same for both, so they cannot explain a difference',
          'Revenue: X has recurring, spread-out income; Y has a few large, irregular contracts. Y has more business risk',
          'Assets: X’s buildings can be pledged; Y’s unfinished roofs are hard to sell. Y offers lenders less protection',
          'Leverage: Y has nearly three times the debt relative to EBITDA, so it adds financial risk to higher business risk'
        ],
        answer: 'Y should face a higher cost of debt and of equity. Every bottom-up factor points the same way. When factors conflict in an exam vignette, say which one dominates and why.' } },
      { key: 'Bottom-up factors are volatility of revenue and earnings, the nature of the assets, financial strength and leverage, and security features; more risk raises the cost of both debt and equity.' }
    ] },
    { id: 'traded-debt', h: 'Cost of debt I: when the company has a traded bond', los: [1, 4], blocks: [
      { p: 'The cost of debt is the rate at which the company could borrow today. The method depends on what you can observe. The best evidence is a price set by real buyers, so begin there.' },
      { formula: 'r_d = r_f + Credit spread', name: 'What the cost of debt is made of', vars: [['r_f', 'benchmark (risk-free) yield for a similar maturity and currency'], ['Credit spread', 'extra yield for expected default losses, uncertainty about them, and poor liquidity']], where: 'Every method in this chapter is a way of finding the spread, or of finding the total directly.' },
      { p: 'If the company has a plain, liquid bond, its **yield to maturity (YTM)** already contains both parts. Choose a bond whose remaining life is close to the life of the assets being valued. For a company or a long project that means the longest liquid straight bond, not the one that matures next year.' },
      { worked: { title: 'Worked example: Calder Ridge’s pre-tax cost of debt', setup: 'Calder’s senior bond has 8 years left, a 5.20% coupon paid twice a year, and trades at 96.50 per 100. The tax rate is 25%.',
        steps: [
          'Periods: `N = 8 × 2 = 16`. Coupon per period: `5.20 ÷ 2 = 2.60`',
          'Solve for the half-year yield with `PV = −96.50`, `PMT = 2.60` and `FV = 100`: 2.8760%',
          'Annual yield as bond markets quote it: `2.8760% × 2 = **5.75%**`',
          'Credit spread over the 4.00% government yield: `5.75% − 4.00% = 1.75%`',
          'After-tax cost: `5.75% × (1 − 0.25) = **4.3125%**`'
        ],
        answer: 'New long-term debt would cost Calder about 5.75% before tax. The 5.20% coupon is not the answer: the bond trades below par because the required yield has risen since it was issued.' } },
      { p: 'If the other cash flows in the valuation are annual, you can convert to an effective annual rate: `1.028760² − 1 = 5.83%`. The difference is small, and exam questions normally use the quoted yield. Follow the question.' },
      { h3: 'When the yield misleads' },
      { list: [
        '**Illiquid bonds.** A price from a trade three weeks ago may be stale. Use matrix pricing as a check.',
        '**Options.** A call feature raises the yield and a conversion feature lowers it. Use a straight bond.',
        '**High default risk.** YTM is the promised return, earned only if nothing defaults. The expected return is lower.'
      ] },
      { worked: { title: 'Worked example: promised yield against expected return', setup: 'A distressed company’s bond yields 11.00%. Analysts put its default probability at 5% a year and the loss given default (the share of value lost if it defaults) at 60%.',
        steps: [
          'Expected yearly loss: `0.05 × 0.60 = 3.00%`',
          'Approximate expected return: `11.00% − 3.00% = **8.00%**`'
        ],
        answer: 'Lenders expect about 8%, not 11%. For investment-grade companies the gap is a few hundredths of a point, so YTM is used as it stands. For weak credits it matters. The credit analysis chapter in Fixed Income builds this idea properly.' } },
      { key: 'With a liquid straight bond of suitable maturity, the pre-tax cost of debt is its yield to maturity, never its coupon.' }
    ] },
    { id: 'non-traded-debt', h: 'Cost of debt II: matrix pricing and synthetic ratings', los: [1, 4], blocks: [
      { p: 'Many companies have no bond that trades. The answer is to ask what the market charges borrowers who look the same. There are two routes, depending on whether the company has a credit rating.' },
      { h3: 'Matrix pricing: the company has a rating' },
      { p: '**Matrix pricing** takes traded bonds with the same rating and similar terms, groups them by maturity, and reads off a yield for the maturity you need. If no comparable has that exact maturity, interpolate in a straight line between the ones on either side.' },
      { worked: { title: 'Worked example: matrix pricing by interpolation', setup: 'Linden Meters is rated BBB. Its only debt is a private note with 6 years left. Two BBB bonds with 4 years left yield 5.04% and 5.16%. Two with 9 years left yield 5.62% and 5.78%. Estimate Linden’s cost of debt.',
        steps: [
          'Average 4-year yield: `(5.04% + 5.16%) ÷ 2 = 5.10%`',
          'Average 9-year yield: `(5.62% + 5.78%) ÷ 2 = 5.70%`',
          'Six years is 2 years into a 5-year gap: `(6 − 4) ÷ (9 − 4) = 0.40`',
          'Interpolate: `5.10% + 0.40 × (5.70% − 5.10%) = **5.34%**`'
        ],
        answer: 'Linden would pay about 5.34% before tax. Adjust upwards if its note is subordinated or unusually hard to sell compared with the bonds in the matrix.' } },
      { tip: 'The interpolation weight belongs to the longer bond: distance from the short maturity over the whole gap. Check that the answer lies between the two yields, closer to the nearer maturity.' },
      { h3: 'Synthetic rating: the company has none' },
      { p: 'Smaller and private companies are often unrated. A **synthetic credit rating** is one you assign yourself. Rating agencies lean heavily on a few financial ratios, so you compute those ratios, find which rating group usually has values like them, and use that group’s spread.' },
      { table: { caption: 'An invented table linking ratios to ratings and spreads', head: ['Interest coverage (EBIT ÷ interest)', 'Debt ÷ EBITDA', 'Rating', 'Spread'], rows: [
        ['Above 9.0', 'Below 1.5', 'A', '1.10%'],
        ['6.0 to 9.0', '1.5 to 2.5', 'BBB', '1.75%'],
        ['3.5 to 6.0', '2.5 to 3.5', 'BB', '2.75%'],
        ['2.0 to 3.5', '3.5 to 5.0', 'B', '4.25%'],
        ['Below 2.0', 'Above 5.0', 'CCC', '7.50%']
      ] } },
      { worked: { title: 'Worked example: a synthetic rating for Penhallow', setup: 'Penhallow has EBIT of $14.4 million, EBITDA of $22.0 million, interest of $4.0 million and debt of $64.0 million. The risk-free rate is 4.00%.',
        steps: [
          'Interest coverage: `14.4 ÷ 4.0 = 3.6` times, in the BB row',
          'Debt to EBITDA: `64.0 ÷ 22.0 = 2.9` times, also in the BB row',
          'Both ratios agree, so assign BB with a spread of 2.75%',
          'Pre-tax cost of debt: `4.00% + 2.75% = **6.75%**`',
          'After tax: `6.75% × (1 − 0.25) = **5.0625%**`'
        ],
        answer: 'Penhallow’s estimated cost of debt is 6.75%. Coverage of 3.6 is only just inside the BB range, so a poor year would push it to B and add 1.50 points. A careful analyst says so.' } },
      { p: 'The method has limits. Ratios are only part of a rating: agencies also weigh size, diversification, governance and outlook. A small private firm with BB ratios might really be a B. Interest coverage also depends on the interest actually paid, so an old cheap loan flatters it. And when two ratios disagree, you must decide which tells the truer story.' },
      { trap: 'Do not pick the spread from one ratio when the vignette gives two that conflict. Look for the sentence that breaks the tie, such as falling margins or a planned borrowing, and lean towards the more cautious rating unless told otherwise.' },
      { key: 'No traded bond: use matrix pricing if the company is rated, and a synthetic rating built from its ratios if it is not; both borrow a yield from look-alike borrowers.' }
    ] },
    { id: 'loans-leases', h: 'Cost of debt III: bank loans and leases', los: [1], blocks: [
      { p: 'Private and smaller companies borrow mostly from banks and lessors. These deals have no market price, but they do have contracts, and the contract contains a rate if you know where to look.' },
      { h3: 'Bank debt' },
      { p: 'A bank loan usually pays a **market reference rate** plus a margin, for example a reference rate of 3.80% plus 1.60%, giving 5.40%. The right cost is what the bank would quote now. A margin agreed four years ago, when the company was weaker or credit was tighter, is out of date in the same way as an old coupon.' },
      { p: 'Also check whether the loan is **amortising** (principal is repaid in stages) or **non-amortising** (principal is repaid at the end, also called a bullet). It changes the average life of the money, and so the benchmark maturity you should compare with. It also changes what an upfront fee really costs per year.' },
      { worked: { title: 'Worked example: the all-in cost of a loan with a fee', setup: 'A bank offers $10,000,000 for 5 years at a fixed 6.00% with a 1.50% fee taken at the start. Compare a loan repaid by five equal yearly payments with one repaid in full at the end.',
        steps: [
          'Cash received in both cases: `10,000,000 × (1 − 0.015) = 9,850,000`',
          'Amortising: the equal payment is `10,000,000 × 0.06 ÷ (1 − 1.06^(−5)) = 2,373,964`',
          'Solve `N = 5`, `PV = 9,850,000`, `PMT = −2,373,964`, `FV = 0`: the rate is **6.56%**',
          'Bullet: interest is 600,000 a year and 10,000,000 is due at year 5',
          'Solve `N = 5`, `PV = 9,850,000`, `PMT = −600,000`, `FV = −10,000,000`: the rate is **6.36%**'
        ],
        answer: 'The quoted rate is 6.00% in both cases, but the fee adds 0.56 points to the amortising loan and 0.36 to the bullet. The amortising borrower has the money for a shorter time on average, so the same fee is spread over less borrowing.' } },
      { h3: 'Leases' },
      { p: 'A **lease** is borrowing in disguise: the lessor hands over an asset and the lessee pays for it over time. Lease liabilities therefore belong in debt. The rate buried in the contract is the **rate implicit in the lease**: the discount rate that makes the lessor’s receipts worth what the lessor put in.' },
      { formula: 'PV of lease payments + PV of residual value = Fair value of asset + Lessor direct costs', name: 'Rate implicit in the lease', vars: [['PV', 'present value at the implicit rate, the unknown'], ['Residual value', 'what the lessor expects the asset to be worth when the lease ends'], ['Lessor direct costs', 'the lessor’s own costs of arranging the lease']] },
      { worked: { title: 'Worked example: Penhallow’s forklift lease', setup: 'A forklift fleet has a fair value of $500,000. The lessor spends $10,000 setting up the deal, receives five year-end payments of $112,000, and expects the fleet to be worth $60,000 at the end.',
        steps: [
          'Lessor’s outlay: `500,000 + 10,000 = 510,000`',
          'Find r so that five payments of 112,000 plus 60,000 at year 5 are worth 510,000',
          'Calculator: `N = 5`, `PV = −510,000`, `PMT = 112,000`, `FV = 60,000`',
          'The rate is **6.45%**',
          'Check: the payments are worth 466,099 and the residual 43,901, which add to `466,099 + 43,901 = 510,000`'
        ],
        answer: 'The lease costs 6.45%, a little below Penhallow’s 6.75% general borrowing cost. That makes sense, because the lessor can take the forklifts back.' } },
      { p: 'The lessee rarely knows the lessor’s residual value or setup costs. When the implicit rate cannot be worked out, use the **incremental borrowing rate (IBR)**: what the company would pay to borrow the same amount, for the same term, secured on a similar asset. Accounting rules use the same fallback.' },
      { trap: 'Two easy slips with leases. If payments come at the start of each year, set the calculator to begin mode. And include the residual value: leaving it out of this example would give a rate far too low.' },
      { key: 'Bank debt: use the rate the bank would charge now, including fees. Leases: solve for the implicit rate, or use the incremental borrowing rate if you cannot.' }
    ] },
    { id: 'debt-international', h: 'Cost of debt IV: borrowers in other countries, and all the methods compared', los: [1], blocks: [
      { p: 'A company in a riskier country usually pays more to borrow than an equally sound one in a safer country. The government may limit currency exchange, courts may be slow, and a sovereign crisis can bring down healthy companies. The extra yield is a **country risk premium** for debt.' },
      { p: 'One practical method uses a **country risk rating**. Countries are scored for economic, political and legal conditions. You find the median corporate or sovereign yield for countries with the score you need, subtract the median yield for a developed benchmark group, and add the difference to the cost of debt that the company would face at home.' },
      { formula: 'r_(d,foreign) = r_(d,home) + (Median yield for the country’s rating − Median yield for the benchmark)', name: 'Cost of debt with a country risk premium', vars: [['r_(d,foreign)', 'cost of debt for a borrower in the riskier country'], ['r_(d,home)', 'cost of debt for the same credit quality in the developed market']], where: 'Both medians must be for debt in the same currency and of similar maturity.' },
      { worked: { title: 'Worked example: borrowing in Valdoria', setup: 'Calder plans a plant in Valdoria, an invented emerging market. Dollar bonds from countries with Valdoria’s risk rating have a median yield of 7.10%. The developed-country median is 4.60%. Calder’s home cost of debt is 5.75%. Expected inflation is 7% in Valdoria and 2% at home.',
        steps: [
          'Country risk premium for debt: `7.10% − 4.60% = 2.50%`',
          'Dollar cost of debt for the Valdorian business: `5.75% + 2.50% = **8.25%**`',
          'To express it in Valdorian currency, adjust for the inflation gap: `1.0825 × 1.07 ÷ 1.02 − 1 = **13.56%**`'
        ],
        answer: 'The project’s debt costs 8.25% in dollars or about 13.56% in local currency. These are the same cost in two units, not a cheap option and a dear one.' } },
      { trap: 'Match the currency of the rate to the currency of the cash flows. Discounting local-currency cash flows at 8.25% would overstate value badly, because the cash flows include 7% inflation and the rate does not.' },
      { eg: 'A road is 5 miles long, or about 8 kilometres. Nobody would call the second road longer. A cost of 8.25% in dollars and 13.56% in a high-inflation currency is the same kind of pair: one cost, two units.' },
      { p: 'The pass-through is not automatic. A Valdorian exporter that earns dollars, keeps its cash abroad and has a foreign parent’s guarantee may borrow for less than its country’s rating suggests. Adjust the premium for how exposed the borrower really is.' },
      { h3: 'All the methods side by side' },
      { table: { caption: 'Choosing a method for the cost of debt', head: ['Situation', 'Method', 'Main weakness'], rows: [
        ['Liquid straight bond', 'Yield to maturity', 'Promised, not expected, return'],
        ['Rated, but no active bond', 'Matrix pricing', 'Comparables may differ in terms'],
        ['Unrated', 'Synthetic rating', 'Ratios miss size and judgement'],
        ['Bank loan', 'Current reference rate plus margin, with fees', 'Quoted margin may be out of date'],
        ['Lease', 'Implicit rate, or incremental borrowing rate', 'Lessor’s inputs are often hidden'],
        ['Riskier country', 'Add a country risk premium', 'Ratings are broad and slow to change']
      ] } },
      { tip: 'Work down the list in order: is there a traded bond, is there a rating, is there a recent loan or lease, is there country risk? The first "yes" gives the method; country risk is then added on top.' },
      { key: 'Add a country risk premium for borrowers in riskier countries, keep rate and cash flows in one currency, and pick the method that rests on the most direct market evidence.' }
    ] },
    { id: 'erp-historical', h: 'The equity risk premium I: learning from history', los: [2], blocks: [
      { p: 'The **equity risk premium (ERP)** is the extra return investors expect from the whole stock market over a risk-free asset. It is the price of bearing market risk. Nearly every cost of equity model uses it, and it cannot be observed. It has to be estimated, and sensible people disagree by two points or more.' },
      { def: ['Equity risk premium', 'The expected return on a broad equity market minus the expected return on a risk-free asset. It is about the future, even when the past is used to estimate it.'] },
      { p: 'The **historical approach** takes the average return on a stock index over a long period and subtracts the average return on government debt. It assumes that returns come from a stable process, so that the past average is a fair guess for the future. To use it you must make four choices, and each one moves the answer.' },
      { h3: 'Choice 1: which equity index' },
      { p: 'The index should represent what equity investors in that market really hold: broad, weighted by market value and including dividends. An index of 30 large shares weighted by price is a poor stand-in for the market. Leaving out dividends would remove a large part of the return.' },
      { h3: 'Choice 2: which period' },
      { p: 'A long period contains many booms, recessions and shocks, and gives a more precise average. But it may include conditions that no longer apply, such as wars, fixed exchange rates or different rules. A short, recent period feels more relevant but the average is so noisy that it means little.' },
      { worked: { title: 'Worked example: how precise is a historical average?', setup: 'Yearly equity returns over government bonds have a standard deviation of 18%. Compare the standard error of the mean with 25 years and with 100 years of data.',
        steps: [
          '25 years: `18% ÷ √25 = 3.60%`',
          '100 years: `18% ÷ √100 = 1.80%`',
          'With 100 years and an average of 5.5%, a rough 95% range is `5.5% ± 2 × 1.80%`, from 1.9% to 9.1%'
        ],
        answer: 'Even a century leaves a wide range. A quarter of a century tells you almost nothing about the true mean. This is why most analysts prefer the longest reliable series.' } },
      { h3: 'Choice 3: arithmetic or geometric mean' },
      { p: 'The **arithmetic mean** adds the yearly returns and divides by the number of years. It is the best estimate of next year’s return if returns are independent, and it fits one-period models such as CAPM. The **geometric mean** is the compound rate that turns the starting value into the final value. It suits long horizons, and it is always lower when returns vary.' },
      { h3: 'Choice 4: bills or bonds as the risk-free asset' },
      { p: 'Short-term bills have almost no price risk, but a business produces cash for decades, not three months. Long-term government bonds match that horizon better, so most analysts use them. Bonds have usually returned more than bills, so a premium over bonds is smaller. Whichever you choose, add the premium back to the same kind of rate.' },
      { table: { caption: 'Eight invented years of returns', head: ['Year', 'Equity index', 'Long government bonds', 'Bills'], rows: [
        ['1', '16%', '5%', '2.0%'], ['2', '−11%', '7%', '2.5%'], ['3', '27%', '1%', '3.0%'], ['4', '4%', '6%', '3.5%'],
        ['5', '19%', '3%', '3.0%'], ['6', '−6%', '8%', '2.0%'], ['7', '22%', '2%', '2.0%'], ['8', '9%', '4%', '2.0%']
      ] } },
      { worked: { title: 'Worked example: one data set, four equity risk premiums', setup: 'Compute the premium with each mean and each risk-free asset.',
        steps: [
          'Arithmetic means: equities `80% ÷ 8 = 10.00%`, bonds `36% ÷ 8 = 4.50%`, bills `20% ÷ 8 = 2.50%`',
          'Geometric, equities: multiply the eight growth factors `1.16 × 0.89 × 1.27 × ... × 1.09 = 2.0284`, then `2.0284^(1/8) − 1 = 9.24%`',
          'Geometric, bonds: `1.4194^(1/8) − 1 = 4.47%`. Bills barely vary, so their geometric mean is also 2.50%',
          'Arithmetic over bonds: `10.00% − 4.50% = **5.50%**`',
          'Geometric over bonds: `9.24% − 4.47% = **4.77%**`',
          'Arithmetic over bills: `10.00% − 2.50% = **7.50%**`',
          'Geometric over bills: `9.24% − 2.50% = **6.74%**`'
        ],
        answer: 'The same eight years give anything from 4.77% to 7.50%. When someone quotes a historical premium, ask which mean and which risk-free asset. Eight years is also far too short for real use; it is here so that you can check every step.' } },
      { fig: { type: 'bars', title: 'One set of returns, four answers', unit: '%', dp: 2, items: [['Geometric over bonds', 4.77], ['Arithmetic over bonds', 5.5], ['Geometric over bills', 6.74], ['Arithmetic over bills', 7.5]] } },
      { h3: 'What can go wrong' },
      { list: [
        '**The premium changes over time.** It tends to be high in bad times and low in good times. A long average hides this.',
        '**Survivorship bias.** If the index today contains only companies, or countries, that survived, failures are missing and the past return is overstated.',
        '**Luck in the sample.** An unexpected fall in interest rates or rise in price-to-earnings ratios lifts past returns without telling us that investors expected them.',
        '**Prices and expectations move in opposite directions.** When investors begin to accept a lower premium, share prices jump. The past average rises just as the future premium falls.'
      ] },
      { trap: 'Remember the directions: arithmetic is above geometric, and over bills is above over bonds when the yield curve slopes up. Survivorship bias and lucky surprises push the historical estimate up, so the corrected estimate is lower.' },
      { key: 'A historical ERP depends on the index, the period, the type of mean and the risk-free proxy; a long period with long-term bonds is the usual choice, and the result is often biased upwards.' }
    ] },
    { id: 'erp-forward', h: 'The equity risk premium II: surveys and the dividend discount approach', los: [2], blocks: [
      { p: 'We want what investors expect from now on. **Forward-looking** or ex ante approaches try to measure that from current information instead of assuming the past will repeat. There are three: ask people, infer it from prices, or build it from the economy.' },
      { h3: 'Surveys' },
      { p: 'A **survey-based** estimate asks finance professionals, academics or company treasurers what premium they expect or use. It is simple, current and needs no model.' },
      { worked: { title: 'Worked example: reading a survey', setup: 'Seven strategists are asked for the premium over long government bonds. They answer 3.9%, 4.4%, 4.6%, 4.8%, 5.0%, 5.3% and 9.1%.',
        steps: [
          'Mean: `(3.9 + 4.4 + 4.6 + 4.8 + 5.0 + 5.3 + 9.1) ÷ 7 = 5.30%`',
          'Median, the fourth of seven in order: **4.80%**'
        ],
        answer: 'One extreme answer pulls the mean up half a point. The median is the better summary. We will carry 4.80% forward.' } },
      { p: 'Surveys have three weaknesses. The answer depends on who is asked. People tend to extrapolate, so after a strong market they expect more, which is the reverse of what valuations suggest. And answers often use different definitions, with some meaning a premium over bills and others over bonds.' },
      { h3: 'The dividend discount approach with constant growth' },
      { p: 'The price of the market today is the present value of its future dividends. If we know the price and forecast the dividends, we can solve for the discount rate the market is using. That rate is the market’s required return. Subtract the risk-free rate and you have the premium.' },
      { formula: 'ERP = D₁ ÷ V₀ + g − r_f', name: 'Equity risk premium from the Gordon growth model', vars: [['D₁', 'dividends expected on the index over the next year'], ['V₀', 'index level today'], ['g', 'expected long-run growth of index dividends and earnings'], ['r_f', 'long-term government bond yield']], where: 'The first two terms are the dividend yield and the capital gain, which together make the expected return on the market.' },
      { worked: { title: 'Worked example: the home market’s implied premium', setup: 'The home index stands at 4,000. Analysts expect dividends of 96 over the next year, growing at 5.80% a year in the long run. The 10-year government yield is 4.00%.',
        steps: [
          'Expected dividend yield: `96 ÷ 4,000 = 2.40%`',
          'Expected market return: `2.40% + 5.80% = 8.20%`',
          'Premium: `8.20% − 4.00% = **4.20%**`'
        ],
        answer: 'At today’s price, investors who expect 5.80% growth are earning a 4.20% premium. If prices fell and nothing else changed, the yield and the premium would rise.' } },
      { p: 'The method assumes that dividends, earnings and prices all grow at the same rate for ever, so the price-to-earnings ratio (P/E) stays constant. It needs adjusting if companies return cash through share buybacks, because the dividend yield then understates the cash paid. It also relies on growth forecasts, which analysts tend to set too high.' },
      { trap: 'If the vignette gives the last dividend instead of the next one, grow it first: `D₁ = D₀ × (1 + g)`. A "forward" or "expected" dividend yield is already `D₁ ÷ V₀`.' },
      { h3: 'More than one growth stage' },
      { p: 'Constant growth is a poor description of a fast-growing market. Split the future into a fast stage, a transition and a mature stage, value each, and find the single rate at which they add up to the index level. This is an **internal rate of return (IRR)** calculation.' },
      { formula: 'V₀ = PV(stage 1) + PV(stage 2) + PV(stage 3)', name: 'Multi-stage approach', vars: [['V₀', 'index level today'], ['PV(stage 1)', 'value of dividends in the fast-growth years'], ['PV(stage 2)', 'value of dividends in the transition years'], ['PV(stage 3)', 'value of all dividends in the mature years']], where: 'All three are discounted at the same unknown rate r. Then `ERP = r − r_f`.' },
      { worked: { title: 'Worked example: a three-stage premium for a growing market', setup: 'The index in Merrow, an invented growth market, stands at 1,000. Its last dividend was 25. Dividends should grow 9.0% a year for 5 years, 6.5% for the next 5 and 4.5% for ever after. The government yield is 3.50%.',
        steps: [
          'Year 5 dividend: `25 × 1.09⁵ = 38.47`. Year 10 dividend: `38.47 × 1.065⁵ = 52.70`',
          'Try 7.5%: the three stages add up to 1,151, which is too high, so the rate must be higher',
          'Try 8.0%: they add up to 983, slightly too low',
          'A solver gives `r = **7.94%**`. Stage 1 is then worth 128.72 and stage 2 is worth 126.08',
          'Value at year 10 of the mature stage: `52.70 × 1.045 ÷ (0.07942 − 0.045) = 1,600`, worth 745.19 today',
          'Check: `128.72 + 126.08 + 745.19 = 1,000`, matching the index to rounding',
          'Premium: `7.94% − 3.50% = **4.44%**`'
        ],
        answer: 'About three quarters of the value comes from the mature stage, so the long-run growth rate matters most. In the exam you may be given the IRR or a choice of rates; test one by checking whether the present values add to the index.' } },
      { key: 'Forward-looking premiums come from surveys (use the median and beware of extrapolation) or from solving for the return that justifies today’s index level, minus the risk-free rate.' }
    ] },
    { id: 'erp-macro', h: 'The equity risk premium III: building it from the economy', los: [2], blocks: [
      { p: 'Over long periods, a stock market’s profits cannot outrun the economy that produces them. **Macroeconomic modelling** uses this link. It adds up the pieces of the expected return on equities, each tied to something economists already forecast. The best-known version is the Grinold-Kroner model.' },
      { p: 'Shareholders gain in three ways: income, growth in earnings, and a change in the price paid for each unit of earnings. Growth in earnings per share splits into inflation, real economic growth, and the effect of companies issuing or buying back shares.' },
      { formula: 'ERP = [DY + ΔPE + i + g − ΔS] − r_f', name: 'Building-block (Grinold-Kroner) equity risk premium', vars: [['DY', 'expected dividend yield'], ['ΔPE', 'expected yearly change in the price-to-earnings ratio'], ['i', 'expected inflation'], ['g', 'expected real growth in the economy'], ['ΔS', 'expected yearly change in shares outstanding'], ['r_f', 'long-term government bond yield']], where: 'Terms in the bracket are the expected return on equities.' },
      { h3: 'Where each piece comes from' },
      { p: '**Inflation** can be read from the bond market. Compare an ordinary government bond with an inflation-linked one of the same maturity. The gap in yields is the inflation rate at which both would pay the same.' },
      { formula: 'i = (1 + y_nominal) ÷ (1 + y_real) − 1', name: 'Break-even inflation', vars: [['y_nominal', 'yield on the ordinary government bond'], ['y_real', 'yield on the inflation-linked bond of the same maturity']] },
      { p: '**Real growth** is the growth in what each worker produces plus the growth in the number of workers: `g` = labour productivity growth + labour supply growth. **Change in P/E** is zero if the market looks fairly priced, negative if it looks dear, and positive if it looks cheap.' },
      { p: '**Change in shares** needs care with its sign. New shares dilute existing holders, so growth in the share count is subtracted. If companies buy back more than they issue, `ΔS` is negative, and subtracting a negative adds to the return.' },
      { worked: { title: 'Worked example: a building-block premium for the home market', setup: 'Expected dividend yield 2.40%. The 20-year government bond yields 4.20% and the inflation-linked one 1.90%. Labour productivity should grow 1.90% a year and the labour supply 0.70%. The market looks slightly cheap, so P/E should add 0.30% a year. Net buybacks shrink the share count by 0.80% a year. The 10-year yield is 4.00%.',
        steps: [
          'Expected inflation: `1.0420 ÷ 1.0190 − 1 = 2.26%`',
          'Expected real growth: `1.90% + 0.70% = 2.60%`',
          'Expected equity return: `2.40% + 0.30% + 2.26% + 2.60% − (−0.80%) = 8.36%`',
          'Premium: `8.36% − 4.00% = **4.36%**`'
        ],
        answer: 'The premium is 4.36%, close to the 4.20% from the dividend method. The two should be close: nominal growth of `2.26% + 2.60% = 4.86%` plus 0.80% from buybacks is 5.66%, near the 5.80% growth assumed there.' } },
      { trap: 'Two sign errors cost marks here: adding `ΔS` when the share count is rising, and forgetting to subtract the risk-free rate at the end. If the question asks for the expected return on equities, stop before that last step.' },
      { p: 'The strength of this approach is that every input is visible and open to argument. It suits developed economies whose listed companies resemble the economy as a whole. Its weakness is that it depends on forecasts and on a model that may be wrong. In a country where listed companies are a few banks and exporters, the link between GDP and market earnings is loose.' },
      { h3: 'Weighing the evidence' },
      { table: { caption: 'Four estimates for the same home market', head: ['Approach', 'Estimate', 'Strength', 'Weakness'], rows: [
        ['Historical, arithmetic over bonds', '5.50%', 'Based on actual returns', 'Assumes the past repeats; biases push it up'],
        ['Survey, median', '4.80%', 'Quick and current', 'Depends on who is asked and on recent mood'],
        ['Dividend discount', '4.20%', 'Uses today’s prices', 'Sensitive to the growth forecast'],
        ['Building block', '4.36%', 'Transparent link to the economy', 'Relies on forecasts and a model']
      ] } },
      { p: 'No method is correct, so analysts look at several and choose one figure to use consistently. For the rest of the chapter our analyst uses **5.00%**. It lies inside the range of 4.20% to 5.50% and leans towards the long record. The sensitivity tables later show what a point either way would do.' },
      { key: 'The building-block premium is dividend yield plus P/E change plus inflation plus real growth minus the change in shares, all less the risk-free rate; compare several methods before settling on one figure.' }
    ] },
    { id: 'ke-ddm-byprp', h: 'Cost of equity I: dividend discount and bond yield plus risk premium', los: [3, 4], blocks: [
      { p: 'Debt has a contract that states what is owed. Equity does not. The **cost of equity** or required return on equity is what shareholders need to expect before they will hold the shares, and it can only be inferred. We start with two methods that do not need a beta.' },
      { h3: 'The dividend discount approach for one company' },
      { p: 'The logic used for the market works for a single share. If the price is the present value of a growing dividend, the discount rate can be backed out from the price.' },
      { formula: 'r_e = D₁ ÷ P₀ + g', name: 'Cost of equity from the constant-growth dividend model', vars: [['D₁', 'dividend per share expected next year'], ['P₀', 'share price today'], ['g', 'constant long-run growth in dividends']] },
      { p: 'Growth is often estimated as the **sustainable growth rate**: the share of profit kept in the business times the return earned on it, `g = b × ROE`, where `b` is the retention rate and ROE is return on equity.' },
      { worked: { title: 'Worked example: Calder’s cost of equity from dividends', setup: 'Calder’s share price is $48.00. Next year’s earnings should be $3.60 a share, of which 60% will be paid out. Its long-run ROE is 12%.',
        steps: [
          'Next dividend: `3.60 × 0.60 = 2.16`',
          'Growth: `(1 − 0.60) × 12% = 4.80%`',
          'Dividend yield: `2.16 ÷ 48.00 = 4.50%`',
          'Cost of equity: `4.50% + 4.80% = **9.30%**`'
        ],
        answer: 'Shareholders paying $48.00 and expecting 4.80% growth require 9.30%. A growth rate near the economy’s nominal growth of 4.86% is believable for ever; one of 8% would not be.' } },
      { p: 'The approach is direct and uses the market price. But it works only for companies that pay a stable, forecastable dividend, and it takes the price as fair. If you use the result to value the same share, you go in a circle and get back the price you started with. Growing companies need a multi-stage version, solved by IRR as before.' },
      { h3: 'Bond yield plus risk premium' },
      { p: 'Shareholders stand behind lenders, so they must expect more than lenders earn. The **bond yield plus risk premium (BYPRP)** approach starts from the company’s own long-term bond yield and adds a margin for the extra risk of its equity.' },
      { formula: 'r_e = r_d + RP', name: 'Bond yield plus risk premium', vars: [['r_d', 'yield to maturity on the company’s own long-term debt, before tax'], ['RP', 'premium of the company’s equity over its own debt']], where: 'The premium is estimated, often from the past gap between returns on similar shares and on their bonds.' },
      { worked: { title: 'Worked example: Calder’s cost of equity from its bond', setup: 'Calder’s bond yields 5.75%. Over a long period, shares of BBB-rated industrial companies returned 9.40% a year and their bonds 5.90%.',
        steps: [
          'Premium of equity over the same companies’ debt: `9.40% − 5.90% = 3.50%`',
          'Cost of equity: `5.75% + 3.50% = **9.25%**`'
        ],
        answer: 'The estimate is 9.25%, very close to the 9.30% from dividends.' } },
      { trap: 'Two different premiums have similar names. The ERP is the market over risk-free debt (5.00% here). The premium in this method is one company’s equity over its own risky debt (3.50%). Adding the full ERP to the company’s bond yield charges for some of the same risk twice, because the bond yield already holds a credit spread. Also use the pre-tax yield: shareholders compare returns before the company’s tax saving.' },
      { p: 'The method is quick and reacts to changes in credit conditions, but the premium is a judgement, and the company must have traded debt. If it has several bonds, use the longest-dated one that trades well.' },
      { key: 'The dividend model reads the required return from price, dividend and growth; bond yield plus risk premium adds an equity margin to the company’s own pre-tax debt yield.' }
    ] },
    { id: 'ke-capm', h: 'Cost of equity II: CAPM and getting beta right', los: [3, 4], blocks: [
      { p: 'The **capital asset pricing model (CAPM)** says investors are paid only for risk they cannot diversify away. That risk is **beta**: how strongly the share moves with the market. Level I derived the model. Here the work is in choosing its inputs.' },
      { formula: 'r_e = r_f + β × ERP', name: 'CAPM cost of equity', vars: [['r_f', 'long-term government bond yield'], ['β', 'sensitivity of the share’s return to the market’s return'], ['ERP', 'equity risk premium measured over the same kind of risk-free rate']] },
      { h3: 'Estimating beta' },
      { p: 'For a listed company, regress its excess returns on the market’s excess returns. The slope is the **raw beta**. Analysts often use five years of monthly returns or two years of weekly ones. More data gives precision; older data may describe a company that has since changed.' },
      { formula: 'β = Cov(R_i, R_m) ÷ σ_m² = ρ × σ_i ÷ σ_m', name: 'Beta from returns', vars: [['Cov(R_i, R_m)', 'covariance of the share’s return with the market’s return'], ['ρ', 'correlation of the two returns'], ['σ_i', 'standard deviation of the share’s return'], ['σ_m', 'standard deviation of the market’s return']] },
      { p: 'Raw betas are noisy, and over time they tend to drift towards 1, the average of all companies. An **adjusted beta** moves the estimate part of the way there. The usual weights are two thirds on the raw beta and one third on 1.' },
      { formula: 'β_adj = (2 ÷ 3) × β_raw + (1 ÷ 3) × 1.0', name: 'Adjusted beta', vars: [['β_adj', 'forward-looking beta'], ['β_raw', 'beta from the regression']] },
      { worked: { title: 'Worked example: Calder’s beta and CAPM cost of equity', setup: 'Over 60 months, Calder’s returns had an annualised standard deviation of 30%, the market’s was 15%, and their correlation was 0.59. The risk-free rate is 4.00% and the ERP is 5.00%.',
        steps: [
          'Raw beta: `0.59 × 0.30 ÷ 0.15 = 1.18`',
          'Adjusted beta: `(2 ÷ 3) × 1.18 + (1 ÷ 3) × 1.0 = **1.12**`',
          'Cost of equity: `4.00% + 1.12 × 5.00% = **9.60%**`'
        ],
        answer: 'CAPM gives 9.60%. Using the raw beta would give 9.90%. The adjustment pulls an above-average beta down; it would pull a beta of 0.70 up to 0.80.' } },
      { p: 'How sure are we of 1.18? The market explains `0.59² = 0.3481`, about 35%, of Calder’s variance, and with 60 months the standard error of beta is about 0.21. A 95% range therefore runs from roughly 0.76 to 1.60. That is four points of cost of equity. This is why analysts cross-check against peers and other models.' },
      { h3: 'Choices that change beta' },
      { list: [
        '**The index.** Use a broad index for the market whose investors set the price. A share looks different against a narrow local index and a world index.',
        '**The period and frequency.** A merger or a big change in debt makes older returns misleading.',
        '**Thin trading.** If a share trades rarely, its price reacts late and its beta comes out too low.',
        '**The risk-free match.** If the ERP was measured over long bonds, `r_f` must be a long bond yield.'
      ] },
      { trap: 'A vignette may give both an ERP and an "expected market return". If it gives the market return of 9%, the premium is `9% − 4% = 5%`; do not multiply beta by 9%. Mixing a bill rate with a premium measured over bonds understates the cost of equity.' },
      { p: 'CAPM is simple, widely understood and works for companies that pay no dividend. Its weakness is that one factor may not capture all the risks investors are paid for. In long samples, small and cheap shares have earned more than their betas predict. Factor models respond to that.' },
      { key: 'CAPM needs a risk-free rate, an ERP measured on the same basis, and a beta that is usually adjusted a third of the way towards 1.' }
    ] },
    { id: 'ke-factors', h: 'Cost of equity III: the Fama-French factor models', los: [3, 4], blocks: [
      { p: 'If investors are paid for more than market risk, add the other sources of risk to the equation. A factor model gives a share one beta for each factor and each factor its own premium. The **Fama-French three-factor model** adds size and value to the market factor.' },
      { formula: 'r_e = r_f + β₁ × ERP + β₂ × SMB + β₃ × HML', name: 'Fama-French three-factor model', vars: [['ERP', 'market premium'], ['SMB', 'small minus big: return of small-company shares over large ones'], ['HML', 'high minus low: return of shares with high book-to-market ratios (value) over low ones (growth)'], ['β₁, β₂, β₃', 'the share’s sensitivity to each factor']] },
      { p: 'The **five-factor model** adds two more. **RMW** (robust minus weak) is the return of companies with strong operating profitability over those with weak profitability. **CMA** (conservative minus aggressive) is the return of companies that invest cautiously over those that expand their assets quickly.' },
      { formula: 'r_e = r_f + β₁ × ERP + β₂ × SMB + β₃ × HML + β₄ × RMW + β₅ × CMA', name: 'Fama-French five-factor model', vars: [['RMW', 'robust minus weak profitability premium'], ['CMA', 'conservative minus aggressive investment premium']] },
      { eg: 'CAPM describes a meal by its calories alone. The factor models also list the protein, fat and sugar. Two meals with the same calories can be quite different, and two shares with the same market beta can be too.' },
      { table: { caption: 'Factor premiums and Calder’s estimated betas', head: ['Factor', 'Premium', 'Three-factor beta', 'Five-factor beta'], rows: [
        ['Market', '5.00%', '1.10', '1.08'],
        ['SMB', '1.80%', '0.25', '0.30'],
        ['HML', '2.60%', '−0.20', '−0.15'],
        ['RMW', '2.50%', 'not used', '0.10'],
        ['CMA', '2.00%', 'not used', '−0.05']
      ] } },
      { worked: { title: 'Worked example: Calder’s cost of equity with three and five factors', setup: 'Use the table above and a risk-free rate of 4.00%.',
        steps: [
          'Three factors, market: `1.10 × 5.00% = 5.50%`',
          'Size: `0.25 × 1.80% = 0.45%`. Value: `−0.20 × 2.60% = −0.52%`',
          'Three-factor cost of equity: `4.00% + 5.50% + 0.45% − 0.52% = **9.43%**`',
          'Five factors, market: `1.08 × 5.00% = 5.40%`. Size: `0.30 × 1.80% = 0.54%`. Value: `−0.15 × 2.60% = −0.39%`',
          'Profitability: `0.10 × 2.50% = 0.25%`. Investment: `−0.05 × 2.00% = −0.10%`',
          'Five-factor cost of equity: `4.00% + 5.40% + 0.54% − 0.39% + 0.25% − 0.10% = **9.70%**`'
        ],
        answer: 'The models give 9.43% and 9.70%, on either side of CAPM’s 9.60%. The market beta differs between them because all the betas are estimated together.' } },
      { h3: 'Reading the signs' },
      { p: 'Calder’s positive SMB beta says its shares behave like those of smaller companies, which adds to the required return. Its negative HML beta says it behaves like a growth share, which lowers it. The positive RMW beta marks it as a profitable company, and the slightly negative CMA beta as one that invests a little aggressively.' },
      { trap: 'A profitable company with a positive RMW beta has a higher required return in this model, not a lower one. The model reports which groups of shares have earned more, not which companies feel safer. Follow the sign.' },
      { p: 'Factor models usually explain past returns better than CAPM. The price is more inputs to estimate, each with its own error, and factor premiums that change over time and can stay negative for years. Factor models are treated more fully in the portfolio management chapter on multifactor models.' },
      { key: 'Fama-French adds size and value to the market factor, and the five-factor version adds profitability and investment; the cost of equity is the risk-free rate plus each beta times its premium.' }
    ] },
    { id: 'unlever-relever', h: 'Borrowing a beta: unlevering and relevering', los: [3, 4], blocks: [
      { p: 'Penhallow has no share price, so it has no returns and no beta of its own. The solution is to borrow one from listed companies in the same business. But a peer’s beta mixes two things: the risk of the business and the risk added by its debt. Only the first can be borrowed. The second depends on each company’s own capital structure.' },
      { def: ['Unlevered (asset) beta', 'The beta a company’s shares would have if it had no debt. It reflects business risk only. The beta you observe in the market is the levered (equity) beta.'] },
      { formula: 'β_u = β_e ÷ [1 + (1 − t) × (D ÷ E)]', name: 'Unlevering a beta', vars: [['β_u', 'unlevered or asset beta'], ['β_e', 'levered or equity beta observed for the peer'], ['t', 'the peer’s own marginal tax rate'], ['D ÷ E', 'the peer’s debt divided by equity, at market values']] },
      { formula: 'β_e = β_u × [1 + (1 − t) × (D ÷ E)]', name: 'Relevering a beta', vars: [['β_e', 'equity beta for the company you are valuing'], ['t, D ÷ E', 'now the tax rate and target debt-to-equity of the company you are valuing']] },
      { p: 'These formulas assume that the debt itself has a beta of about zero and that the amount of debt is fairly steady. Both are reasonable for sound companies. For a heavily indebted one, lenders share some of the business risk, so the formula puts too much on the shareholders and gives too high an equity beta.' },
      { fig: { type: 'flow', title: 'How a beta travels from listed peers to a private company', steps: [['Collect peer betas', 'Same business, listed'], ['Unlever each one', 'Peer’s own tax and debt'], ['Average or take the median', 'A clean business-risk beta'], ['Relever', 'Target company’s tax and debt']] } },
      { worked: { title: 'Worked example: a beta for Penhallow', setup: 'Three listed cold-storage companies are found. Penhallow’s target is 30% debt and 70% equity, and its tax rate is 25%.',
        steps: [
          'Aldermoor Storage: beta 0.92, `D ÷ E` of 0.50, tax 25%. Unlevered: `0.92 ÷ (1 + 0.75 × 0.50) = 0.6691`',
          'Brackwater Chill: beta 1.10, `D ÷ E` of 0.80, tax 25%. Unlevered: `1.10 ÷ (1 + 0.75 × 0.80) = 0.6875`',
          'Norreys Freeze: beta 0.80, `D ÷ E` of 0.30, tax 20%. Unlevered: `0.80 ÷ (1 + 0.80 × 0.30) = 0.6452`',
          'Average: `(0.6691 + 0.6875 + 0.6452) ÷ 3 = 0.67`',
          'Penhallow’s target `D ÷ E`: `0.30 ÷ 0.70 = 0.4286`',
          'Relever: `0.67 × (1 + 0.75 × 0.4286) = **0.885**`'
        ],
        answer: 'The raw peer betas run from 0.80 to 1.10, but the unlevered ones sit between 0.65 and 0.69. Most of the difference was debt, not business risk. That tight cluster is good evidence that these are true peers.' } },
      { trap: 'The common slips: using the target’s tax or debt ratio when unlevering a peer; averaging the levered betas and then unlevering once; and confusing debt-to-capital with debt-to-equity. A company with 30% debt in its capital has `D ÷ E` of 0.4286, not 0.30.' },
      { tip: 'To turn debt-to-capital w into debt-to-equity, compute `w ÷ (1 − w)`. Sense check: an unlevered beta is always below the levered one, and a relevered beta rises with debt.' },
      { p: 'The same steps help with a listed company too. If Calder plans a new capital structure, unlever its beta at the old one and relever at the new one. We do that in the section on peers. They also help with one division of a mixed company: find companies that do only what the division does and borrow their business risk.' },
      { key: 'Unlever each peer with its own tax rate and debt-to-equity, average, then relever with the target company’s; only business risk travels between companies.' }
    ] },
    { id: 'private-ke', h: 'Cost of equity for a private company: expanded CAPM and build-up', los: [3, 4], blocks: [
      { p: 'Even with a borrowed beta, CAPM would understate what a buyer of Penhallow requires. CAPM assumes a well-diversified investor holding shares that trade every day. A small private business is riskier in ways the peers’ beta does not show. Two methods add those risks one at a time.' },
      { h3: 'The extra premiums' },
      { list: [
        '**Size premium (SP).** Small companies have thinner management, fewer products and less access to finance. Data providers estimate the premium from returns on the smallest listed companies.',
        '**Industry risk premium (IP).** Added when the industry is riskier than the market, subtracted when it is safer.',
        '**Company-specific risk premium (SCRP).** For risks particular to this business: a key person, one big customer, one location, weak records, an untested product.'
      ] },
      { p: 'The first two can be supported by market data. The third is a judgement, so it must be explained. Good practice is to list the specific risks, say how serious each one is, and check that none is already in the cash flow forecast or in another premium.' },
      { h3: 'Expanded CAPM' },
      { formula: 'r_e = r_f + β_peer × ERP + SP + IP + SCRP', name: 'Expanded CAPM', vars: [['β_peer', 'beta from listed peers, relevered for the company’s target debt'], ['SP', 'size premium'], ['IP', 'industry risk premium, only if not already captured by beta'], ['SCRP', 'company-specific risk premium']], where: 'With a beta drawn from true industry peers, IP is normally zero.' },
      { h3: 'The build-up method' },
      { p: 'If no good listed peers exist, there is no beta to borrow. The **build-up method** gives up on beta, which is the same as setting it to 1, and stacks premiums on the risk-free rate. Industry risk then enters as a separate premium.' },
      { formula: 'r_e = r_f + ERP + SP + IP + SCRP', name: 'Build-up method', vars: [['ERP', 'equity risk premium, with an implied beta of 1'], ['SP, IP, SCRP', 'size, industry and company-specific premiums']] },
      { p: 'Texts differ on where they show the industry premium: some leave it out of one formula or the other. Do not fight over labels. A peer beta and an industry premium do the same job, which is to say how this industry’s risk differs from the market’s. Use the premiums the question gives you, and be suspicious when both seem to charge for the same thing.' },
      { worked: { title: 'Worked example: Penhallow’s company-specific premium', setup: 'The analyst visits Penhallow and records its particular risks.',
        steps: [
          'One supermarket chain provides 31% of revenue: add 1.00%',
          'The founder negotiates every major contract and has no successor: add 0.75%',
          'All three warehouses stand on one river plain: add 0.75%',
          'Total SCRP: `1.00% + 0.75% + 0.75% = 2.50%`'
        ],
        answer: 'The premium is 2.50%. Each part is an argument that a buyer could accept, reject or remove, for example by asking the founder to stay for three years.' } },
      { worked: { title: 'Worked example: Penhallow’s cost of equity two ways', setup: 'Risk-free rate 4.00%, ERP 5.00%, relevered peer beta 0.8854, size premium 3.00%, SCRP 2.50%.',
        steps: [
          'Expanded CAPM, market risk: `0.8854 × 5.00% = 4.43%`',
          'Add up: `4.00% + 4.43% + 3.00% + 2.50% = **13.93%**`',
          'Build-up: suppose the data provider’s premium for this industry is −0.57%, because cold storage is steadier than the average business',
          'Add up: `4.00% + 5.00% + 3.00% − 0.57% + 2.50% = **13.93%**`'
        ],
        answer: 'Both give 13.93%. This is no accident: `(0.8854 − 1) × 5.00% = −0.57%`, so a beta below 1 and a negative industry premium are the same statement. In practice the two sources rarely agree so neatly.' } },
      { table: { caption: 'Which risks each model charges for', head: ['Risk', 'CAPM', 'Expanded CAPM', 'Build-up'], rows: [
        ['Market', '`β × ERP`', '`β_peer × ERP`', '`1 × ERP`'],
        ['Industry', 'In beta', 'In beta', 'Separate premium'],
        ['Size', 'No', 'Yes', 'Yes'],
        ['Company-specific', 'No', 'Yes', 'Yes']
      ] } },
      { trap: 'Double counting is the favourite test. If the size premium comes from data on the very smallest listed companies, part of it may already pay for poor liquidity and distress. If the forecast already assumes the big customer leaves, do not also charge for concentration in the SCRP.' },
      { p: 'Pay attention to who the owner is as well. A diversified buyer cares little about risks that vanish in a portfolio; a founder with all their wealth in the firm cares a great deal. The premium should reflect the likely buyer. The private company valuation chapter in Equities uses these rates and adds discounts for lack of control and marketability.' },
      { key: 'Expanded CAPM adds size and company-specific premiums to a peer-beta CAPM; build-up drops beta and stacks premiums on the risk-free rate; never charge for the same risk twice.' }
    ] },
    { id: 'ke-international', h: 'Cost of equity across borders', los: [3], blocks: [
      { p: 'Calder’s planned plant in Valdoria earns its money in a riskier country. Should shareholders require more? If the added risk cannot be diversified away, yes. Emerging markets often move together in a crisis, so many analysts treat country risk as something investors must be paid for.' },
      { h3: 'The country spread approach' },
      { p: 'Start with the ERP of a developed market and add a **country risk premium (CRP)**. The simplest measure of the CRP is the **sovereign yield spread**: the yield on the country’s bonds minus the yield on a developed government’s bonds in the same currency.' },
      { p: 'A bond spread describes bond risk, and equities are more volatile than bonds. So the spread is often scaled up by how much more volatile the local stock market is than the local bond market. A company’s own exposure, **lambda** (`λ`), then sets how much of the country’s premium applies to it.' },
      { formula: 'CRP = Sovereign yield spread × (σ_equity ÷ σ_bond)', name: 'Country risk premium for equity', vars: [['Sovereign yield spread', 'emerging minus developed government yield, same currency'], ['σ_equity', 'standard deviation of the local equity index'], ['σ_bond', 'standard deviation of the local government bond market']] },
      { formula: 'ERP_local = ERP_developed + λ × CRP', name: 'Equity risk premium with country risk', vars: [['λ', 'exposure of the company to the country: 1 is typical, 0 is none']] },
      { worked: { title: 'Worked example: required return on Calder’s Valdorian plant', setup: 'Valdoria’s dollar government bond yields 6.60% against 4.00% at home. Valdorian equities have a standard deviation of 28% and its bonds 16%. The plant sells partly to exporters, so its `λ` is 0.60. Beta is 1.12 and the developed ERP is 5.00%.',
        steps: [
          'Sovereign spread: `6.60% − 4.00% = 2.60%`',
          'Scale for equity risk: `2.60% × 28 ÷ 16 = 4.55%`',
          'Country premium for this plant: `0.60 × 4.55% = 2.73%`',
          'Local ERP: `5.00% + 2.73% = 7.73%`',
          'Cost of equity in dollars: `4.00% + 1.12 × 7.73% = **12.66%**`'
        ],
        answer: 'Shareholders should require 12.66% from the Valdorian plant, compared with 9.60% at home. Using the company-wide rate for this project would make a risky plant look better than it is.' } },
      { p: 'Some analysts add the country premium outside beta: `4.00% + 1.12 × 5.00% + 2.73% = 12.33%`. The first version assumes that high-beta companies feel country risk more. Use whichever form the question sets out.' },
      { p: 'The approach has weak points. A sovereign bond’s spread measures the risk of government default, which is not the same as business risk. The volatility ratio jumps around. And some country risk can be diversified by global investors, or belongs in the cash flow forecasts instead.' },
      { h3: 'The global CAPM' },
      { p: 'The **global CAPM (GCAPM)** treats the world as one market. There is a single factor, the return on a world equity index, and beta is measured against it. It assumes that investors hold shares across borders freely and that exchange rates bring no extra reward.' },
      { formula: 'r_e = r_f + β_G × (R_gm − r_f)', name: 'Global CAPM', vars: [['β_G', 'beta against the world index'], ['R_gm', 'expected return on the world index']] },
      { p: 'Its known problem is that shares in emerging markets often have a low correlation with the world index. Their global betas come out low, sometimes near zero, and the model then gives a cost of equity below that of a safe developed company. Few investors would accept that.' },
      { h3: 'The international CAPM' },
      { p: 'The **international CAPM (ICAPM)** adds a second factor for currency risk. The company’s returns are compared with a world index and with a wealth-weighted index of foreign currencies, all measured in the investor’s home currency.' },
      { formula: 'r_e = r_f + β_G × (R_gm − r_f) + β_C × (R_c − r_f)', name: 'International CAPM', vars: [['β_C', 'sensitivity of the share’s return to the foreign currency index'], ['R_c', 'expected return on the wealth-weighted foreign currency index']] },
      { p: 'The currency beta depends on the company’s business. An exporter whose foreign income is worth more when other currencies rise will tend to have a positive one. A company that imports its materials may have a negative one, because a stronger foreign currency raises its costs.' },
      { worked: { title: 'Worked example: global and international CAPM for Calder', setup: 'The world index has an expected premium of 4.60%. Against it alone, Calder’s beta is 1.05. When the currency index is added, the betas are 1.02 on the world index and 0.30 on currencies. The currency index has an expected premium of 1.50%.',
        steps: [
          'Global CAPM: `4.00% + 1.05 × 4.60% = **8.83%**`',
          'International CAPM, world factor: `1.02 × 4.60% = 4.69%`',
          'Currency factor: `0.30 × 1.50% = 0.45%`',
          'International CAPM: `4.00% + 4.69% + 0.45% = **9.14%**`'
        ],
        answer: 'Both are below the domestic CAPM’s 9.60%, mainly because the world index carries a smaller premium than the home market’s 5.00%. Global diversification removes some risk that a home-only investor is stuck with.' } },
      { trap: 'Read the bracket carefully. If the question gives a "currency index return", subtract the risk-free rate first. If it gives a "premium", multiply it by beta as it stands.' },
      { key: 'Country spread models add `λ × CRP` to the developed ERP; the global CAPM uses a world index alone and can understate emerging-market returns; the international CAPM adds a currency factor.' }
    ] },
    { id: 'choosing-ke', h: 'Choosing between the cost of equity methods', los: [3], blocks: [
      { p: 'You now have nine ways to estimate one number. No single one is best. The choice depends on what can be observed, and the exam often asks for exactly that judgement: given this company, which method fits and which does not?' },
      { table: { caption: 'The cost of equity methods compared', head: ['Method', 'Needs', 'Best for', 'Main weakness'], rows: [
        ['Dividend discount', 'Price, dividend, growth', 'Mature, steady payers', 'Useless without predictable dividends'],
        ['Bond yield plus premium', 'Traded long-term debt', 'Companies with liquid bonds', 'Premium is a judgement'],
        ['CAPM', 'Beta, ERP', 'Most listed companies', 'One factor may miss risks'],
        ['Fama-French', 'Three or five betas and premiums', 'Shares with size or style tilts', 'More inputs, unstable premiums'],
        ['Expanded CAPM', 'Peer beta, size and specific premiums', 'Private firms with listed peers', 'Specific premium is subjective'],
        ['Build-up', 'Premiums only', 'Private firms without good peers', 'Ignores beta; adds judgements'],
        ['Country spread', 'Sovereign yields, volatilities', 'Emerging-market exposure', 'Bond spread is a rough proxy'],
        ['Global CAPM', 'Global beta', 'Integrated developed markets', 'Too low for emerging markets'],
        ['International CAPM', 'Global and currency betas', 'Companies with currency exposure', 'Two betas to estimate']
      ] } },
      { h3: 'Reading the clues' },
      { list: [
        '**"The company has never paid a dividend."** The dividend model is out, at least in its simple form.',
        '**"The company has only bank debt."** Bond yield plus risk premium is out, unless you first build a synthetic yield.',
        '**"The shares were listed eight months ago."** Its own beta is unreliable; borrow one from peers.',
        '**"There are no comparable listed companies."** Build-up is the natural choice.',
        '**"The founder makes every decision."** A company-specific premium is expected.'
      ] },
      { fig: { type: 'bars', title: 'Five estimates of Calder’s cost of equity', unit: '%', dp: 2, items: [['Bond yield plus premium', 9.25], ['Dividend discount', 9.3], ['Fama-French, three factors', 9.43], ['CAPM', 9.6], ['Fama-French, five factors', 9.7]], note: 'All five fall within half a point of one another.' } },
      { p: 'Calder’s five domestic estimates run from 9.25% to 9.70%. When methods that use different evidence agree this well, you can be fairly confident. When they are three points apart, do not simply average them. Find out which input is behaving oddly: a stale price, a growth rate that cannot last, or a beta distorted by one event.' },
      { p: 'Always run one sanity check. A company’s cost of equity must exceed its own pre-tax cost of debt, because shareholders are paid last. If your model says otherwise, an input is wrong.' },
      { key: 'Pick the method whose inputs you can actually observe, cross-check it with another, and make sure the cost of equity is above the company’s own cost of debt.' }
    ] },
    { id: 'wacc-public', h: 'Full case: Calder Ridge, a public company', los: [4], blocks: [
      { p: 'Now assemble the pieces. For a listed company the order is: market values, weights, cost of debt, cost of equity, WACC, then a check of how much the answer depends on the shakiest inputs.' },
      { table: { caption: 'Calder Ridge: capital at market value', head: ['Source of capital', 'Detail', 'Market value ($ million)', 'Rate'], rows: [
        ['Common shares', '60 million at $48.00', '2,880.0', '9.60%'],
        ['Senior bond', '500 face value at 96.50', '482.5', '5.75%'],
        ['Bank term loan', 'Floating rate, worth its face value', '157.5', '5.40%'],
        ['Leases', 'Present value of payments', '80.0', '5.10%']
      ] } },
      { worked: { title: 'Worked example: Calder Ridge’s WACC', setup: 'Use CAPM for equity, the bond yield for debt and a 25% tax rate. The current structure is also the company’s target.',
        steps: [
          'Equity: `60 × 48.00 = 2,880`',
          'Debt: `482.5 + 157.5 + 80.0 = 720`',
          'Total capital: `2,880 + 720 = 3,600`',
          'Weights: `w_e = 2,880 ÷ 3,600 = 0.80` and `w_d = 720 ÷ 3,600 = 0.20`',
          'After-tax cost of debt: `5.75% × 0.75 = 4.3125%`',
          'WACC: `0.80 × 9.60% + 0.20 × 4.3125% = 7.68% + 0.8625% = **8.54%**`'
        ],
        answer: 'Calder must earn about 8.54% after tax on the capital it uses, for investments of average risk. Equity supplies 7.68 of those 8.54 points, so errors in the cost of equity matter far more than errors in the cost of debt.' } },
      { p: 'Should we have blended all three kinds of debt? The blended rate is `(482.5 × 5.75% + 157.5 × 5.40% + 80 × 5.10%) ÷ 720 = 5.60%`. Using it would lower the WACC by only about 0.02 points. The bond yield is the better choice for long-lived assets, since it is the long-term market rate, and it saves work.' },
      { h3: 'How sensitive is it?' },
      { p: 'The ERP and beta are the least certain inputs, so vary both. Each cell repeats the calculation above with the new cost of equity, keeping debt unchanged.' },
      { table: { caption: 'Calder’s WACC for different betas and equity risk premiums', head: ['ERP', 'Beta 1.02', 'Beta 1.12', 'Beta 1.22'], rows: [
        ['4.00%', '7.33%', '7.65%', '7.97%'],
        ['5.00%', '8.14%', '8.54%', '8.94%'],
        ['6.00%', '8.96%', '9.44%', '9.92%']
      ] } },
      { p: 'Check one corner: with a beta of 1.22 and an ERP of 6.00%, the cost of equity is `4.00% + 1.22 × 6.00% = 11.32%` and the WACC is `0.80 × 11.32% + 0.8625% = 9.92%`. A one-point change in the ERP moves the WACC by `0.80 × 1.12 = 0.90` points. A change of 0.10 in beta moves it by 0.40 points.' },
      { worked: { title: 'Worked example: what half a point does to value', setup: 'Calder’s free cash flow to the firm should be $200 million next year and grow 3% a year. Value the firm at WACCs of 8.0425%, 8.5425% and 9.0425%.',
        steps: [
          'Base: `200 ÷ (0.085425 − 0.03) = **3,608**` million, very close to the market’s 3,600',
          'Half a point lower: `200 ÷ (0.080425 − 0.03) = 3,966` million, or 9.9% more',
          'Half a point higher: `200 ÷ (0.090425 − 0.03) = 3,310` million, or 8.3% less'
        ],
        answer: 'Half a point of WACC moves the value by 8% to 10%. This is why a valuation should show a range and not one precise figure.' } },
      { trap: 'WACC fits projects of average risk with average financing. For the Valdorian plant, use that project’s own rates: 12.66% for equity and 8.25% for debt. Applying 8.54% everywhere leads a company to accept risky projects and turn down safe ones.' },
      { key: 'For a public company: market-value weights, bond yield for debt, a cross-checked cost of equity, then a sensitivity table on beta and the ERP.' }
    ] },
    { id: 'wacc-private', h: 'Full case: Penhallow Cold Stores, a private company', los: [4], blocks: [
      { p: 'The private case follows the same path with substitutes for the missing market data. The first obstacle is the weights. Penhallow’s equity has no market value, and finding that value is usually why we want the WACC in the first place. That is a circle: value depends on WACC, and WACC depends on value.' },
      { p: 'There are two ways out. Use a **target capital structure**, from management’s stated plan or from the average of listed peers. Or guess an equity value, compute the WACC and the value, and repeat until the two agree. Target weights are simpler and are what the exam normally uses.' },
      { fig: { type: 'flow', title: 'From no market data to a WACC', steps: [['Target weights', '30% debt, 70% equity'], ['Synthetic rating', 'BB, so debt costs 6.75%'], ['Peer beta, relevered', '0.885'], ['Add premiums', 'Size 3.00%, specific 2.50%'], ['Blend', 'WACC of 11.27%']] } },
      { worked: { title: 'Worked example: Penhallow’s WACC', setup: 'Bring together the synthetic rating, the relevered beta and the expanded CAPM. The tax rate is 25%.',
        steps: [
          'Cost of debt: `4.00% + 2.75% = 6.75%`, or `6.75% × 0.75 = 5.0625%` after tax',
          'Beta: `0.67 × (1 + 0.75 × 0.4286) = 0.8854`',
          'Cost of equity: `4.00% + 0.8854 × 5.00% + 3.00% + 2.50% = 13.93%`',
          'Equity part: `0.70 × 13.93% = 9.75%`. Debt part: `0.30 × 5.0625% = 1.52%`',
          'WACC: `9.75% + 1.52% = **11.27%**`'
        ],
        answer: 'Penhallow needs 11.27%, compared with 8.54% for Calder, even though its business risk is lower (an unlevered beta of 0.67). The gap comes from size and company-specific risk: together they add `0.70 × 5.50% = 3.85` points to the WACC.' } },
      { h3: 'How sensitive is it?' },
      { p: 'For a private company the SCRP and the capital structure are the soft inputs. When the debt share changes, two other things must change with it. Beta is relevered, and the cost of debt moves with the rating: assume 5.75% (BBB) at 20% debt, 6.75% (BB) at 30% and 8.25% (B) at 40%.' },
      { table: { caption: 'Penhallow’s WACC for different debt shares and company-specific premiums', head: ['SCRP', '20% debt', '30% debt', '40% debt'], rows: [
        ['1.50%', '10.85%', '10.57%', '10.59%'],
        ['2.50%', '11.65%', '11.27%', '11.19%'],
        ['3.50%', '12.45%', '11.97%', '11.79%']
      ] } },
      { worked: { title: 'Worked example: checking the 40% debt cell', setup: 'SCRP of 2.50% and 40% debt.',
        steps: [
          '`D ÷ E = 0.40 ÷ 0.60 = 0.6667`',
          'Beta: `0.67 × (1 + 0.75 × 0.6667) = 1.005`',
          'Cost of equity: `4.00% + 1.005 × 5.00% + 3.00% + 2.50% = 14.53%`',
          'After-tax cost of debt: `8.25% × 0.75 = 6.1875%`',
          'WACC: `0.60 × 14.525% + 0.40 × 6.1875% = 8.715% + 2.475% = **11.19%**`'
        ],
        answer: 'Moving from 30% to 40% debt saves only 0.08 points, because shareholders and lenders both ask for more. The WACC is nearly flat here. A point of SCRP moves it by 0.60 to 0.80 points, so the argument about specific risks is worth far more time.' } },
      { trap: 'If you raise the debt weight and leave the cost of equity and the cost of debt alone, WACC falls sharply and it looks as if debt is free money. At 40% debt that would give `0.60 × 13.93% + 0.40 × 5.0625% = 10.38%`, which is wrong. Relever the beta and reprice the debt every time.' },
      { key: 'For a private company: target or peer weights, a synthetic rating, a relevered peer beta plus size and specific premiums, and a sensitivity table in which beta and the cost of debt move with leverage.' }
    ] },
    { id: 'peer-comparison', h: 'Judging capital structure and cost of capital against peers', los: [5, 0], blocks: [
      { p: 'A WACC on its own is hard to judge. Put beside its competitors’, it starts to tell you something. The aim is not to find out who has the lowest number. It is to explain the differences: do they come from the business, from the financing, from the place, or from a mistake in our inputs?' },
      { table: { caption: 'Calder and three listed filter makers in the same country (tax 25%, risk-free 4.00%, ERP 5.00%)', head: ['Measure', 'Calder', 'Thornbury', 'Wexley', 'Osterhaus'], rows: [
        ['Debt share of capital', '20%', '30%', '25%', '10%'],
        ['Debt ÷ EBITDA', '1.8', '3.0', '2.2', '0.9'],
        ['Interest coverage', '8.2', '4.6', '6.9', '15.0'],
        ['Rating', 'BBB', 'BB', 'BBB', 'A'],
        ['Cost of debt before tax', '5.75%', '6.75%', '5.75%', '5.10%'],
        ['Equity beta', '1.12', '1.30', '1.18', '1.02'],
        ['Unlevered beta', '0.94', '0.98', '0.94', '0.94'],
        ['Cost of equity', '9.60%', '10.50%', '9.90%', '9.10%'],
        ['WACC', '8.54%', '8.87%', '8.50%', '8.57%']
      ] } },
      { h3: 'A method in four steps' },
      { list: [
        '**1. Are they true peers?** Check business lines, geography, size and life-cycle stage before comparing any number.',
        '**2. Compare business risk.** Unlever the betas. If they match, the businesses are alike in risk.',
        '**3. Compare financial risk.** Look at debt share, debt to EBITDA, coverage and rating together.',
        '**4. Explain what is left.** Tax, country mix, asset type, debt maturity, or an input error.'
      ] },
      { worked: { title: 'Worked example: explaining Thornbury’s higher WACC', setup: 'Thornbury has the highest equity beta, cost of debt and WACC. Is its debt to blame?',
        steps: [
          'Its debt to equity: `0.30 ÷ 0.70 = 0.4286`',
          'Unlevered beta: `1.30 ÷ (1 + 0.75 × 0.4286) = 0.98`, compared with 0.94 for the other three',
          'So some of its extra risk is in the business. Suppose the vignette says it sells more to construction projects, which are cyclical',
          'If its unlevered beta were 0.94, its equity beta at the same debt would be `0.94 × 1.3214 = 1.24`, not 1.30',
          'The cost of equity would be `4.00% + 1.24 × 5.00% = 10.20%` and the WACC `0.70 × 10.20% + 0.30 × 5.0625% = 8.66%`'
        ],
        answer: 'Of Thornbury’s 0.33 point gap over Calder (8.87% against 8.54%), about 0.21 comes from riskier business and about 0.12 from debt so costly that it no longer pays its way.' } },
      { h3: 'Should Calder borrow more?' },
      { p: 'Calder’s 20% debt share is a little below the peer median of 25% (the other three are at 10%, 25% and 30%). Would moving towards its peers lower the WACC? Unlever its beta, `1.12 ÷ (1 + 0.75 × 0.25) = 0.9432`, then relever at each debt share and reprice the debt from the rating it would probably have.' },
      { table: { caption: 'Calder’s WACC at different debt shares', head: ['Debt share', 'Relevered beta', 'Cost of equity', 'Cost of debt', 'WACC'], rows: [
        ['0%', '0.943', '8.72%', 'none', '8.72%'],
        ['10%', '1.022', '9.11%', '5.10%', '8.58%'],
        ['20%', '1.120', '9.60%', '5.75%', '8.54%'],
        ['25%', '1.179', '9.89%', '5.85%', '8.52%'],
        ['30%', '1.246', '10.23%', '6.75%', '8.68%'],
        ['40%', '1.415', '11.07%', '7.50%', '8.89%']
      ] } },
      { fig: { type: 'line', title: 'Calder’s WACC falls gently, then climbs once the rating slips', x: 'Debt share of capital (%)', y: 'WACC (%)', yMin: 8.4, series: [{ name: 'WACC', pts: [[0, 8.72], [10, 8.58], [20, 8.54], [25, 8.52], [30, 8.68], [40, 8.89]] }], marks: [{ x: 20, y: 8.54, label: 'Calder today' }] } },
      { p: 'The curve is almost flat between 10% and 25% debt. Moving to the peer median would save about 0.02 points, which is far smaller than the uncertainty in the inputs. Going past 25% risks a downgrade, and the WACC then rises. So the sound conclusion is that Calder’s structure is close to its best level and that keeping some spare borrowing capacity costs almost nothing.' },
      { h3: 'Why good companies differ from their peers' },
      { p: 'Being away from the average is not a fault in itself. A company may keep debt low because its sales are cyclical, because it plans an acquisition, or because its assets are hard to pledge. Young companies carry little debt since they have little profit to shield from tax. Mature ones with steady cash and solid assets can carry more. Judge whether the reasons fit the company.' },
      { p: 'Look at the trend and the make-up of debt as well. Two companies may both have 25% debt, while one has fixed-rate bonds due in twelve years and the other has loans to refinance next spring. The second faces more risk if rates rise or credit dries up, even though the ratio is the same.' },
      { trap: 'A lower WACC does not prove better management. It may reflect a safer business, a lower-risk country, or simply a more generous analyst. And a higher equity beta does not prove a riskier business until you have removed the effect of debt.' },
      { key: 'Compare with peers in order: true peers, unlevered beta for business risk, leverage and coverage for financial risk, then tax, country and debt make-up; near the best structure, WACC is almost flat.' }
    ] }
  ],
  recap: [
    'The cost of capital is what investors could earn elsewhere at the same risk, so it uses today’s rates and target or market weights.',
    'Top-down factors (capital availability, market conditions, law and country risk, tax) set the general level; bottom-up factors (volatility, assets, leverage, security features) set a company’s place within it.',
    'Traded straight debt: use yield to maturity. Rated but not traded: matrix pricing. Unrated: a synthetic rating from financial ratios.',
    'Bank debt costs what the bank would charge now, including fees; a lease costs its implicit rate or, failing that, the incremental borrowing rate.',
    'A historical equity risk premium changes with the index, period, type of mean and risk-free proxy, and is often biased upwards.',
    'Forward-looking premiums come from surveys, from the return implied by today’s index level, or from economic building blocks.',
    'The Grinold-Kroner premium adds dividend yield, P/E change, inflation and real growth, subtracts growth in shares, then subtracts the risk-free rate.',
    'The dividend model and bond yield plus risk premium need no beta; the second uses the company’s own pre-tax bond yield and a premium over it, not the ERP.',
    'CAPM uses one factor with an adjusted beta; Fama-French adds size and value, then profitability and investment.',
    'Unlever a peer’s beta with the peer’s own tax and debt, average, then relever with the target company’s.',
    'Private companies add size and company-specific premiums, with a peer beta (expanded CAPM) or without one (build-up).',
    'Country risk enters equity through a sovereign spread scaled for equity volatility and for the company’s exposure; the international CAPM adds a currency factor.',
    'When leverage changes, relever beta and reprice debt, or WACC will look falsely low.',
    'Peers’ unlevered betas separate business risk from financial risk, which is the first step in explaining any difference in WACC.'
  ],
  formulas: [
    ['WACC', 'WACC = w_d × r_d × (1 − t) + w_p × r_p + w_e × r_e'],
    ['Cost of debt, general', 'r_d = r_f + Credit spread'],
    ['Implicit lease rate', 'PV of lease payments + PV of residual value = Fair value of asset + Lessor direct costs'],
    ['Cost of debt with country risk', 'r_(d,foreign) = r_(d,home) + Country risk premium'],
    ['ERP, constant growth', 'ERP = D₁ ÷ V₀ + g − r_f'],
    ['ERP, building block', 'ERP = [DY + ΔPE + i + g − ΔS] − r_f'],
    ['Break-even inflation', 'i = (1 + y_nominal) ÷ (1 + y_real) − 1'],
    ['Cost of equity, dividend model', 'r_e = D₁ ÷ P₀ + g'],
    ['Sustainable growth', 'g = b × ROE'],
    ['Bond yield plus risk premium', 'r_e = r_d + RP'],
    ['CAPM', 'r_e = r_f + β × ERP'],
    ['Beta', 'β = Cov(R_i, R_m) ÷ σ_m² = ρ × σ_i ÷ σ_m'],
    ['Adjusted beta', 'β_adj = (2 ÷ 3) × β_raw + (1 ÷ 3) × 1.0'],
    ['Fama-French, three factors', 'r_e = r_f + β₁ × ERP + β₂ × SMB + β₃ × HML'],
    ['Fama-French, five factors', 'r_e = r_f + β₁ × ERP + β₂ × SMB + β₃ × HML + β₄ × RMW + β₅ × CMA'],
    ['Unlevered beta', 'β_u = β_e ÷ [1 + (1 − t) × (D ÷ E)]'],
    ['Relevered beta', 'β_e = β_u × [1 + (1 − t) × (D ÷ E)]'],
    ['Expanded CAPM', 'r_e = r_f + β_peer × ERP + SP + IP + SCRP'],
    ['Build-up', 'r_e = r_f + ERP + SP + IP + SCRP'],
    ['Country risk premium', 'CRP = Sovereign yield spread × (σ_equity ÷ σ_bond)'],
    ['ERP with country risk', 'ERP_local = ERP_developed + λ × CRP'],
    ['Global CAPM', 'r_e = r_f + β_G × (R_gm − r_f)'],
    ['International CAPM', 'r_e = r_f + β_G × (R_gm − r_f) + β_C × (R_c − r_f)']
  ],
  glossary: [
    ['Cost of capital', 'The return a company must earn to satisfy those who fund it; the same number as investors’ required return'],
    ['Top-down factors', 'Conditions outside the company, such as interest rates, law and tax, that affect its cost of capital'],
    ['Bottom-up factors', 'Features of the company itself, such as volatile sales or high debt, that affect its cost of capital'],
    ['Business risk', 'Uncertainty in operating profit before any effect of borrowing'],
    ['Financial risk', 'Extra uncertainty for shareholders caused by borrowing'],
    ['Matrix pricing', 'Estimating a yield from traded bonds with a similar rating and maturity'],
    ['Synthetic credit rating', 'A rating an analyst assigns to an unrated company from its financial ratios'],
    ['Rate implicit in the lease', 'The discount rate at which the lessor’s receipts equal its outlay on the leased asset'],
    ['Incremental borrowing rate', 'What a lessee would pay to borrow a similar amount for a similar term with similar security'],
    ['Country risk rating', 'A score for a country’s economic, political and legal risk'],
    ['Equity risk premium', 'Expected return on the equity market above a risk-free rate'],
    ['Survivorship bias', 'Overstated past returns because failures have dropped out of the data'],
    ['Grinold-Kroner model', 'A building-block forecast of equity returns from yield, valuation change, inflation, growth and share count'],
    ['Break-even inflation', 'The inflation rate at which ordinary and inflation-linked bonds earn the same'],
    ['Adjusted beta', 'A regression beta moved part of the way towards 1'],
    ['SMB', 'Small minus big: the return of small-company shares over large ones'],
    ['HML', 'High minus low: the return of value shares over growth shares'],
    ['RMW', 'Robust minus weak: the return of highly profitable companies over less profitable ones'],
    ['CMA', 'Conservative minus aggressive: the return of low-investment companies over high-investment ones'],
    ['Unlevered beta', 'Beta with the effect of debt removed, reflecting business risk only'],
    ['Size premium', 'Extra return required on small companies beyond what beta explains'],
    ['Company-specific risk premium', 'Extra return for risks particular to one business, such as reliance on one person'],
    ['Lambda', 'How exposed a company is to a country’s risk'],
    ['Target capital structure', 'The mix of debt and equity a company plans to keep over the long run']
  ],
  checks: [
    ['3.2+5.0', '8.2'],
    ['6*(1-0.30)', '4.20'], ['6*(1-0.15)', '5.10'],
    ['0.30*150', '45'], ['Math.min(60,0.3*150)*0.25', '11.25'], ['45*0.25/60', '0.1875'],
    ['7*(1-45*0.25/60)', '5.69'], ['7*0.75', '5.25'],
    ['(()=>{let a=0,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;let s=0;for(let k=1;k<=16;k++)s+=2.6/(1+m)**k;s+=100/(1+m)**16;if(s>96.5)a=m;else b=m}return a*100})()', '2.8760'],
    ['(()=>{let a=0,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;let s=0;for(let k=1;k<=16;k++)s+=2.6/(1+m)**k;s+=100/(1+m)**16;if(s>96.5)a=m;else b=m}return a*200})()', '5.75'],
    ['5.75*0.75', '4.3125'], ['(1.02876**2-1)*100', '5.83'], ['5.75-4', '1.75'],
    ['0.05*0.6*100', '3.00'], ['11-0.05*0.6*100', '8.00'],
    ['(5.04+5.16)/2', '5.10'], ['(5.62+5.78)/2', '5.70'], ['5.1*(3/5)+5.7*(2/5)', '5.34'],
    ['14.4/4', '3.6'], ['64/22', '2.9'], ['4+2.75', '6.75'], ['6.75*0.75', '5.0625'],
    ['3.8+1.6', '5.40'], ['1e7*0.985', '9,850,000'], ['1e7*0.06/(1-1.06**-5)', '2,373,964'],
    ['(()=>{const p=1e7*0.06/(1-1.06**-5);let a=0,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;if(p*(1-(1+m)**-5)/m>9850000)a=m;else b=m}return a*100})()', '6.56'],
    ['(()=>{let a=0.001,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;if(6e5*(1-(1+m)**-5)/m+1e7/(1+m)**5>9850000)a=m;else b=m}return a*100})()', '6.36'],
    ['(()=>{let a=0.001,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;if(112000*(1-(1+m)**-5)/m+60000/(1+m)**5>510000)a=m;else b=m}return a*100})()', '6.45'],
    ['112000*(1-1.06447313**-5)/0.06447313', '466,099'], ['60000/1.06447313**5', '43,901'],
    ['7.1-4.6', '2.50'], ['5.75+7.1-4.6', '8.25'], ['(1.0825*1.07/1.02-1)*100', '13.56'],
    ['18/Math.sqrt(25)', '3.60'], ['18/Math.sqrt(100)', '1.80'], ['5.5-3.6', '1.9'], ['5.5+3.6', '9.1'],
    ['(16-11+27+4+19-6+22+9)/8', '10.00'], ['(5+7+1+6+3+8+2+4)/8', '4.50'], ['(2+2.5+3+3.5+3+2+2+2)/8', '2.50'],
    ['1.16*0.89*1.27*1.04*1.19*0.94*1.22*1.09', '2.0284'], ['((1.16*0.89*1.27*1.04*1.19*0.94*1.22*1.09)**(1/8)-1)*100', '9.24'],
    ['1.05*1.07*1.01*1.06*1.03*1.08*1.02*1.04', '1.4194'], ['((1.05*1.07*1.01*1.06*1.03*1.08*1.02*1.04)**(1/8)-1)*100', '4.47'],
    ['((1.16*0.89*1.27*1.04*1.19*0.94*1.22*1.09)**(1/8)-(1.05*1.07*1.01*1.06*1.03*1.08*1.02*1.04)**(1/8))*100', '4.77'],
    ['10-2.5', '7.50'], ['((1.16*0.89*1.27*1.04*1.19*0.94*1.22*1.09)**(1/8)-(1.02*1.025*1.03*1.035*1.03*1.02*1.02*1.02)**(1/8))*100', '6.74'],
    ['(3.9+4.4+4.6+4.8+5+5.3+9.1)/7', '5.30'],
    ['96/4000*100', '2.40'], ['96/40+5.8', '8.20'], ['96/40+5.8-4', '4.20'],
    ['25*1.09**5', '38.47'], ['25*1.09**5*1.065**5', '52.70'],
    ['(()=>{const f=r=>{let d=25,s=0;for(let t=1;t<=10;t++){d*=t<=5?1.09:1.065;s+=d/(1+r)**t}return s+d*1.045/(r-0.045)/(1+r)**10};return f(0.075)})()', '1,151'],
    ['(()=>{const f=r=>{let d=25,s=0;for(let t=1;t<=10;t++){d*=t<=5?1.09:1.065;s+=d/(1+r)**t}return s+d*1.045/(r-0.045)/(1+r)**10};return f(0.08)})()', '983'],
    ['(()=>{const f=r=>{let d=25,s=0;for(let t=1;t<=10;t++){d*=t<=5?1.09:1.065;s+=d/(1+r)**t}return s+d*1.045/(r-0.045)/(1+r)**10};let a=0.05,b=0.2;for(let i=0;i<100;i++){const m=(a+b)/2;if(f(m)>1000)a=m;else b=m}return a*100})()', '7.94'],
    ['(()=>{let s=0;for(let t=1;t<=5;t++)s+=25*1.09**t/1.0794172**t;return s})()', '128.72'],
    ['(()=>{let s=0;for(let t=1;t<=5;t++)s+=25*1.09**5*1.065**t/1.0794172**(t+5);return s})()', '126.08'],
    ['25*1.09**5*1.065**5*1.045/(0.0794172-0.045)', '1,600'], ['25*1.09**5*1.065**5*1.045/(0.0794172-0.045)/1.0794172**10', '745.19'], ['7.94-3.5', '4.44'],
    ['(1.042/1.019-1)*100', '2.26'], ['1.9+0.7', '2.60'], ['2.4+0.3+(1.042/1.019-1)*100+2.6+0.8', '8.36'], ['2.4+0.3+(1.042/1.019-1)*100+2.6+0.8-4', '4.36'],
    ['(1.042/1.019-1)*100+2.6', '4.86'], ['(1.042/1.019-1)*100+2.6+0.8', '5.66'],
    ['3.6*0.6', '2.16'], ['0.4*12', '4.80'], ['2.16/48*100', '4.50'], ['2.16/48*100+4.8', '9.30'],
    ['9.4-5.9', '3.50'], ['5.75+9.4-5.9', '9.25'],
    ['0.59*0.3/0.15', '1.18'], ['1.18-(1.18-1)/3', '1.12'], ['4+1.12*5', '9.60'], ['4+1.18*5', '9.90'], ['0.7*2/3+1/3', '0.80'],
    ['0.59**2', '0.3481'], ['1.18*Math.sqrt((1-0.59**2)/0.59**2/58)', '0.21'], ['1.18-2*0.212', '0.76'], ['1.18+2*0.212', '1.60'],
    ['4+1.1*5+0.25*1.8-0.2*2.6', '9.43'], ['0.25*1.8', '0.45'], ['-0.2*2.6', '−0.52'],
    ['1.08*5', '5.40'], ['0.3*1.8', '0.54'], ['-0.15*2.6', '−0.39'], ['0.1*2.5', '0.25'], ['-0.05*2', '−0.10'], ['4+1.08*5+0.3*1.8-0.15*2.6+0.1*2.5-0.05*2', '9.70'],
    ['0.92/1.375', '0.6691'], ['1.1/1.6', '0.6875'], ['0.8/1.24', '0.6452'], ['(0.92/1.375+1.1/1.6+0.8/1.24)/3', '0.67'], ['0.3/0.7', '0.4286'],
    ['0.67*(1+0.75*0.3/0.7)', '0.885'], ['0.67*(1+0.75*0.3/0.7)', '0.8854'],
    ['1+0.75+0.75', '2.50'], ['0.67*(1+0.75*0.3/0.7)*5', '4.43'], ['4+0.67*(1+0.75*0.3/0.7)*5+3+2.5', '13.93'], ['(0.67*(1+0.75*0.3/0.7)-1)*5', '−0.57'], ['4+5+3-0.57+2.5', '13.93'],
    ['6.6-4', '2.60'], ['2.6*28/16', '4.55'], ['0.6*2.6*28/16', '2.73'], ['5+0.6*2.6*28/16', '7.73'], ['4+1.12*(5+0.6*2.6*28/16)', '12.66'], ['9.6+2.73', '12.33'],
    ['4+1.05*4.6', '8.83'], ['1.02*4.6', '4.69'], ['0.3*1.5', '0.45'], ['4+1.02*4.6+0.3*1.5', '9.14'],
    ['60*48', '2,880'], ['500*0.965', '482.5'], ['482.5+157.5+80', '720'], ['2880/3600', '0.80'],
    ['0.8*9.6', '7.68'], ['0.2*5.75*0.75', '0.8625'], ['(2880*9.6+720*5.75*0.75)/3600', '8.54'], ['(482.5*5.75+157.5*5.4+80*5.1)/720', '5.60'], ['0.2*0.75*(5.75-5.6012)', '0.02'],
    ['0.8*(4+1.02*4)+0.8625', '7.33'], ['0.8*(4+1.12*4)+0.8625', '7.65'], ['0.8*(4+1.22*4)+0.8625', '7.97'],
    ['0.8*(4+1.02*5)+0.8625', '8.14'], ['0.8*(4+1.22*5)+0.8625', '8.94'],
    ['0.8*(4+1.02*6)+0.8625', '8.96'], ['0.8*(4+1.12*6)+0.8625', '9.44'], ['0.8*(4+1.22*6)+0.8625', '9.92'], ['4+1.22*6', '11.32'], ['0.8*1.12', '0.90'], ['0.8*0.1*5', '0.40'],
    ['200/(0.085425-0.03)', '3,608'], ['200/(0.080425-0.03)', '3,966'], ['200/(0.090425-0.03)', '3,310'], ['((0.055425/0.050425)-1)*100', '9.9'], ['(1-0.055425/0.060425)*100', '8.3'],
    ['0.7*(4+0.67*(1+0.75*0.3/0.7)*5+5.5)', '9.75'], ['0.3*6.75*0.75', '1.52'], ['0.7*(9.5+0.67*(1+0.75*0.3/0.7)*5)+0.3*6.75*0.75', '11.27'], ['0.7*5.5', '3.85'],
    ['0.8*(8.5+0.67*(1+0.75*0.25)*5)+0.2*5.75*0.75', '10.85'], ['0.7*(8.5+0.67*(1+0.75*0.3/0.7)*5)+0.3*6.75*0.75', '10.57'], ['0.6*(8.5+0.67*1.5*5)+0.4*8.25*0.75', '10.59'],
    ['0.8*(9.5+0.67*(1+0.75*0.25)*5)+0.2*5.75*0.75', '11.65'], ['0.6*(9.5+0.67*1.5*5)+0.4*8.25*0.75', '11.19'],
    ['0.8*(10.5+0.67*(1+0.75*0.25)*5)+0.2*5.75*0.75', '12.45'], ['0.7*(10.5+0.67*(1+0.75*0.3/0.7)*5)+0.3*6.75*0.75', '11.97'], ['0.6*(10.5+0.67*1.5*5)+0.4*8.25*0.75', '11.79'],
    ['0.67*1.5', '1.005'], ['9.5+0.67*1.5*5', '14.525'], ['8.25*0.75', '6.1875'], ['0.6*14.525', '8.715'], ['0.4*6.1875', '2.475'], ['11.2675-11.19', '0.08'],
    ['0.6*13.93+0.4*5.0625', '10.38'],
    ['1.12/1.1875', '0.94'], ['1.3/(1+0.75*3/7)', '0.98'], ['1.18/1.25', '0.94'], ['1.02/(1+0.75/9)', '0.94'],
    ['4+1.3*5', '10.50'], ['4+1.18*5', '9.90'], ['4+1.02*5', '9.10'],
    ['0.7*10.5+0.3*6.75*0.75', '8.87'], ['0.75*9.9+0.25*5.75*0.75', '8.50'], ['0.9*9.1+0.1*5.1*0.75', '8.57'],
    ['1+0.75*3/7', '1.3214'], ['0.94*(1+0.75*3/7)', '1.24'], ['4+1.24*5', '10.20'], ['0.7*10.2+0.3*5.0625', '8.66'], ['8.86875-8.5425', '0.33'], ['8.86875-8.65875', '0.21'], ['8.65875-8.5425', '0.12'],
    ['1.12/1.1875', '0.9432'], ['1.12/1.1875', '0.943'], ['4+5*1.12/1.1875', '8.72'],
    ['1.12/1.1875*(1+0.75/9)', '1.022'], ['4+5*1.12/1.1875*(1+0.75/9)', '9.11'], ['0.9*(4+5*1.12/1.1875*(1+0.75/9))+0.1*5.1*0.75', '8.58'],
    ['1.12/1.1875*1.25', '1.179'], ['4+5*1.12/1.1875*1.25', '9.89'], ['0.75*(4+5*1.12/1.1875*1.25)+0.25*5.85*0.75', '8.52'],
    ['1.12/1.1875*(1+0.75*3/7)', '1.246'], ['4+5*1.12/1.1875*(1+0.75*3/7)', '10.23'], ['0.7*(4+5*1.12/1.1875*(1+0.75*3/7))+0.3*6.75*0.75', '8.68'],
    ['1.12/1.1875*1.5', '1.415'], ['4+5*1.12/1.1875*1.5', '11.07'], ['0.6*(4+5*1.12/1.1875*1.5)+0.4*7.5*0.75', '8.89'],
    ['330/40.3', '8.2'], ['720/400', '1.8']
  ]
});
