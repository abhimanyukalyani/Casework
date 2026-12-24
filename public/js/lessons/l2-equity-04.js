/* Level II Equity Investments, Learning Module 4: Market-Based Valuation: Price and Enterprise Value Multiples.
   Original teaching text written for this site. */
LESSON('r2-equity-04', {
  minutes: 105,
  why: 'Multiples are the language that analysts, bankers and fund managers use every day: “it trades on 15 times earnings”. A multiple looks simple, one number divided by another, but it hides a full valuation model inside it. This chapter shows you how to build each multiple properly, what makes a high or low one deserved, how to compare a share with its peers without being fooled, and when to trust enterprise value instead of price. One invented company, Halden Instruments, is valued by every method so you can see where the answers agree and why they sometimes do not.',
  before: ['r1-equity-07', 'r2-equity-02', 'r2-equity-03'],
  outcomes: [
    'Contrast the method of comparables with the method based on forecasted fundamentals, and give the economic reasoning behind each',
    'Calculate a justified price multiple and say what it means',
    'Describe the reasons for using each price multiple and dividend yield, and the drawbacks of each',
    'Calculate and interpret the main price multiples and dividend yield',
    'Calculate underlying earnings, explain the ways to normalise earnings per share, and calculate normalised EPS',
    'Explain and justify the use of earnings yield',
    'Describe the fundamental factors that move each price multiple and dividend yield',
    'Calculate and interpret a predicted P/E from a cross-sectional regression, and explain the limits of that approach',
    'Calculate and interpret the justified P/E, P/B and P/S from forecasted fundamentals',
    'Calculate and interpret the PEG ratio and explain how it is used in relative valuation',
    'Use price multiples to find the terminal value in a multistage discounted cash flow model',
    'Judge whether a share is overvalued, fairly valued or undervalued from comparisons of multiples',
    'Evaluate a share with the method of comparables and explain why fundamentals matter in the comparison',
    'Explain the different cash flow definitions used in price and enterprise value multiples, and the limits of each',
    'Calculate and interpret enterprise value multiples and evaluate the use of EV/EBITDA',
    'Explain why multiples differ across countries and what to adjust in cross-border comparisons',
    'Describe momentum indicators and how they are used in valuation',
    'Explain when to use the arithmetic mean, the harmonic mean, the weighted harmonic mean and the median to summarise a group of multiples'
  ],
  sections: [
    { id: 'two-methods', h: 'Two ways to use a multiple', los: [0, 1], blocks: [
      { p: 'A share at $45 is not dearer than a share at $20 in any useful sense, because the two shares may stand for very different amounts of business. A **price multiple** fixes this by dividing the price by something each share owns or earns: earnings, book value, sales or cash flow. The answer is the price of one unit of that thing.' },
      { eg: 'Two bags of rice cost 300 and 500. You cannot say which is the better buy until you see the weights, 5 kg and 10 kg. The price per kilo, 60 against 50, settles it. A P/E is the price per kilo of a company, with a dollar of yearly profit as the kilo.' },
      { p: 'An **enterprise value multiple** does the same for the whole company instead of for its shares alone. It divides the value of all the capital in the business, debt included, by something earned for all the capital providers, such as EBITDA. Most of this chapter is about price multiples; enterprise value has two sections of its own later.' },
      { p: 'Once you have the multiple, you need something to compare it with. There are two methods, and the difference between them runs through the entire chapter.' },
      { def: ['Method of comparables', 'Judge a share by comparing its multiple with a benchmark: the multiples of similar companies, of the industry or market, or of the same company in the past.'] },
      { p: 'The economic idea behind comparables is the **law of one price**: two identical assets should sell for the same price. If two companies are alike in growth, risk and profitability, the market should pay the same for a dollar of earnings from each. This method gives a **relative** verdict. It can say a share is cheap against its peers; it cannot say the peers themselves are sensibly priced.' },
      { def: ['Method based on forecasted fundamentals', 'Work out what the multiple ought to be from forecasts of the company’s own growth, risk, profitability and payout, using a discounted cash flow model. The result is the justified multiple.'] },
      { p: 'The idea here is that a share is worth the present value of its future cash flows. Divide that intrinsic value by earnings, book value or sales, and you have the multiple the share deserves. This gives an **absolute** verdict, because it does not lean on what other shares happen to cost.' },
      { fig: { type: 'sides', title: 'The same multiple, two different yardsticks', left: ['Comparables', ['Yardstick: what the market pays for similar shares', 'Rests on the law of one price', 'Verdict is relative', 'Fails when the whole peer group is mispriced']], right: ['Forecasted fundamentals', ['Yardstick: what a valuation model says is fair', 'Rests on the present value of cash flows', 'Verdict is absolute', 'Fails when the forecasts are wrong']] } },
      { formula: 'Justified multiple = V₀ ÷ X', name: 'Any justified price multiple', vars: [['V₀', 'intrinsic value of the share today, from a valuation model'], ['X', 'earnings, book value, sales or cash flow per share']], where: 'The actual multiple is the market price `P₀` divided by the same X. Actual above justified means overvalued; actual below justified means undervalued.' },
      { p: 'The two methods meet in the middle. A comparison of peers is only fair if you allow for differences in growth, risk and profitability, and the justified multiple formulas are what tell you which differences matter. So fundamentals sit underneath both methods.' },
      { h3: 'Meet Halden Instruments' },
      { p: 'Halden makes measuring equipment for laboratories. It is a steady company with 100 million shares and no options or convertibles. We use the figures below all chapter.' },
      { table: { caption: 'Halden Instruments: the running example', head: ['Item', 'Total ($ million)', 'Per share ($)'], rows: [
        ['Share price', '4,500', '45.00'],
        ['Sales, last 12 months', '3,000', '30.00'],
        ['Underlying net income, last 12 months', '300', '3.00'],
        ['Expected net income, next 12 months', '318', '3.18'],
        ['Book value of common equity', '2,650', '26.50'],
        ['Dividends, last 12 months', '150', '1.50']
      ] } },
      { p: 'Its fundamentals: return on equity (ROE) 12%, dividend payout 50%, sustainable growth `g = 0.50 × 12% = 6%`, beta 1.1 and a required return on equity of 10%. ROE is measured on opening book value, so next year’s earnings are `0.12 × 26.50 = 3.18`, which matches the table.' },
      { key: 'Comparables ask what the market pays for similar shares; forecasted fundamentals ask what a model says is fair; both need growth, risk and profitability to be judged properly.' }
    ] },

    { id: 'pe-basics', h: 'The P/E ratio: why it is used, and which earnings to use', los: [2, 3], blocks: [
      { p: 'The **price-to-earnings ratio (P/E)** is the share price divided by earnings per share. Halden at $45 with EPS of $3.00 trades on 15 times earnings: investors pay $15 for each dollar of the last year’s profit.' },
      { h3: 'Why analysts like it' },
      { list: [
        '**Earnings drive value.** Earning power is the main reason a share is worth anything, and EPS is the figure analysts forecast most.',
        '**It is everywhere.** Investors know it, quote it and compare it, so it helps you speak to the market in its own terms.',
        '**It has some link to returns.** Research has often found that differences in P/E are related to differences in long-run average share returns.'
      ] },
      { h3: 'Where it goes wrong' },
      { list: [
        '**EPS can be zero, negative or tiny.** The ratio then means nothing, or is absurdly large.',
        '**Lasting and one-off items are mixed together.** The value of a share depends on earnings that will continue, and those are hard to separate out.',
        '**Management has choices.** Depreciation lives, provisions and the timing of revenue all move EPS, so two similar companies may not be comparable.'
      ] },
      { h3: 'Trailing or forward' },
      { def: ['Trailing P/E', 'Price divided by EPS over the most recent four quarters. Also called the current P/E. The four quarters together are the trailing 12 months, or TTM.'] },
      { def: ['Forward P/E', 'Price divided by expected EPS, usually for the next year. Also called the leading or prospective P/E.'] },
      { formula: 'Trailing P/E = P₀ ÷ E₀; Forward P/E = P₀ ÷ E₁', name: 'Trailing and forward P/E', vars: [['P₀', 'share price today'], ['E₀', 'EPS over the last four quarters'], ['E₁', 'expected EPS for the next year']] },
      { p: 'For Halden the trailing P/E is `45 ÷ 3.00 = 15.0` and the forward P/E is `45 ÷ 3.18 = 14.15`. When earnings are growing, the forward P/E is the lower of the two. Always compare like with like: trailing with trailing, forward with forward.' },
      { p: 'The forward P/E fits the logic of valuation better, because a price reflects the future. It is the natural choice after a takeover, a sale of a division or any change that makes last year a poor guide. The trailing P/E is the fallback when forecasts are missing or unreliable. Its strength is that the earnings are facts.' },
      { worked: { title: 'Worked example: building trailing and forward EPS between year ends', setup: 'Orrin Foods has a December year end. Today is early April and first-quarter results are out. EPS for the last full year was $4.10. First-quarter EPS was $1.25 this year and $0.95 in the same quarter last year. Analysts expect $4.80 for this fiscal year and $5.40 for the next. The price is $66.',
        steps: [
          'Trailing 12 months: take the last full year, add the new quarter and remove the old one: `4.10 + 1.25 − 0.95 = 4.40`',
          'Trailing P/E: `66 ÷ 4.40 = **15.0**`',
          'The next 12 months cover 9 months of this fiscal year and 3 months of the next, so weight the two forecasts by time: `(9 ÷ 12) × 4.80 + (3 ÷ 12) × 5.40 = 3.60 + 1.35 = 4.95`',
          'Forward P/E on the next 12 months (NTM): `66 ÷ 4.95 = **13.33**`',
          'Forward P/E on this fiscal year alone: `66 ÷ 4.80 = **13.75**`'
        ],
        answer: 'All three are correct and all three differ, so the definition must be the same for every company you compare. Weighting by time also puts companies with different year ends on the same footing.' } },
      { trap: 'Do not compute the trailing P/E from the last annual report if later quarters have been published. Roll the earnings forward: last full year, plus the new quarters, minus the same quarters a year earlier.' },
      { key: 'P/E is the price of one dollar of earnings; use forward EPS when the past is a poor guide, trailing EPS when forecasts are weak, and the same definition for every company.' }
    ] },

    { id: 'underlying-earnings', h: 'Underlying earnings and dilution', los: [4, 3], blocks: [
      { p: 'A P/E puts a price on this year’s earnings as if they were typical of the years ahead. If the year contains a one-off gain or loss, that assumption breaks. So before dividing, clean the earnings.' },
      { def: ['Underlying earnings', 'Earnings with the non-recurring items removed. Also called persistent, continuing or core earnings.'] },
      { p: 'Typical items to remove are gains and losses on asset sales, impairments and write-downs, restructuring costs, provisions for future losses, litigation settlements, and the effect of changes in accounting estimates. Search the notes and the management commentary as well as the income statement, because many one-offs sit inside ordinary cost lines.' },
      { worked: { title: 'Worked example: Halden’s underlying EPS', setup: 'Halden reports net income to common shareholders of $270 million on 100 million shares. The year includes a $60 million restructuring charge and a $20 million gain on selling an old warehouse, both before tax. The tax rate is 25%. Management’s own “adjusted profit” also adds back share-based pay.',
        steps: [
          'Reported EPS: `270 ÷ 100 = 2.70`, so the reported trailing P/E is `45 ÷ 2.70 = 16.67`',
          'Restructuring charge after tax: `60 × (1 − 0.25) = 45`. It reduced profit, so add it back',
          'Warehouse gain after tax: `20 × (1 − 0.25) = 15`. It raised profit, so take it out',
          'Share-based pay recurs every year and is a real cost to shareholders, so leave it in, whatever management does',
          'Underlying net income: `270 + 45 − 15 = 300`',
          'Underlying EPS: `300 ÷ 100 = 3.00`, and trailing P/E: `45 ÷ 3.00 = **15.0**`'
        ],
        answer: 'On reported figures Halden looks dearer (16.67) than it is on earnings that will continue (15.0).' } },
      { trap: 'Two slips are common here: adjusting by the pre-tax amount when EPS is after tax, and getting the sign wrong. Remove a loss by adding it; remove a gain by subtracting it.' },
      { p: 'Some companies book “one-off” restructuring charges nearly every year. Those are a normal cost of doing business and belong in underlying earnings. The test is whether you expect the item to come back, not what the company calls it.' },
      { h3: 'Dilution' },
      { p: 'Employee options, warrants and convertible securities can become new shares. **Diluted EPS** spreads earnings over the shares that would exist if every dilutive holder converted. Use it for the P/E, especially when companies differ in how much they rely on options: basic EPS makes the heavy user look cheaper than it is.' },
      { formula: 'Net new shares = N − N × X ÷ P', name: 'Extra shares from options: the treasury stock method', vars: [['N', 'number of options that are in the money'], ['X', 'exercise price'], ['P', 'share price']], where: 'The company is assumed to use the exercise money, `N × X`, to buy back shares at P.' },
      { worked: { title: 'Worked example: how dilution changes a P/E', setup: 'Ferrow Software earns $90 million, has 50 million shares, and has granted 10 million options with an exercise price of $12. The share price is $20.',
        steps: [
          'Basic EPS: `90 ÷ 50 = 1.80`, so basic P/E is `20 ÷ 1.80 = 11.11`',
          'Cash from exercise buys back `10 × 12 ÷ 20 = 6` million shares',
          'Net new shares: `10 − 6 = 4` million, so diluted shares are `50 + 4 = 54` million',
          'Diluted EPS: `90 ÷ 54 = 1.6667`',
          'Diluted P/E: `20 ÷ 1.6667 = **12.0**`'
        ],
        answer: 'The basic P/E of 11.11 flatters Ferrow. A rival with no options on 12 times earnings is priced exactly the same.' } },
      { key: 'Price a share on diluted, underlying EPS: strip one-off items after tax, keep the costs that recur, and count the shares that options will create.' }
    ] },

    { id: 'normalised-eps', h: 'Normalised EPS for cyclical companies', los: [4], blocks: [
      { p: 'Some earnings have no one-off items and still mislead, because the whole company moves with the business cycle. A steel maker’s EPS may be four times higher in a boom than in a slump. Neither year is typical.' },
      { def: ['Molodovsky effect', 'The tendency of cyclical companies to show very high P/Es at the bottom of the cycle, when EPS is depressed, and very low P/Es at the top, when EPS is at its peak.'] },
      { p: 'The reason is that prices look through the cycle and earnings do not. In a slump the price falls less than EPS because investors expect recovery. So the P/E sends the wrong signal: it looks dear just before earnings recover and cheap just before they collapse.' },
      { p: 'The cure is **normalised EPS**: the EPS the company would earn in the middle of the cycle, in average conditions. There are two standard methods.' },
      { list: [
        '**Historical average EPS.** Average EPS over the most recent full cycle. Simple, but it ignores growth: if the company is much bigger now, the average is too low.',
        '**Average ROE.** Average the ROE over the full cycle, then multiply by the current book value per share. This allows for size, because the current book value reflects the company as it is today. It is usually preferred for that reason.'
      ] },
      { formula: 'Normalised EPS = (1 ÷ n) × Σ_(t=1)^n EPS_t; Normalised EPS = Average ROE × BVPS₀', name: 'Two ways to normalise EPS', vars: [['n', 'number of years in the last full cycle'], ['EPS_t', 'EPS in year t of the cycle'], ['BVPS₀', 'current book value per share']] },
      { table: { caption: 'Brannock Steel over one full cycle', head: ['Year', 'EPS ($)', 'Book value per share ($)', 'ROE'], rows: [
        ['1', '2.40', '20.00', '12%'],
        ['2', '3.30', '22.00', '15%'],
        ['3 (peak)', '3.84', '24.00', '16%'],
        ['4', '2.00', '25.00', '8%'],
        ['5 (trough)', '0.78', '26.00', '3%'],
        ['6 (latest)', '1.68', '28.00', '6%']
      ] } },
      { worked: { title: 'Worked example: normalising Brannock’s EPS', setup: 'Brannock trades at $35 at the end of year 6. Find its P/E on latest EPS and on normalised EPS, both ways.',
        steps: [
          'On latest EPS: `35 ÷ 1.68 = 20.83`',
          'Historical average EPS: `(2.40 + 3.30 + 3.84 + 2.00 + 0.78 + 1.68) ÷ 6 = 14.00 ÷ 6 = 2.33`',
          'P/E on average EPS: `35 ÷ 2.3333 = **15.0**`',
          'Average ROE, in percent: `(12 + 15 + 16 + 8 + 3 + 6) ÷ 6 = 60 ÷ 6 = 10`, so 10%',
          'Normalised EPS from average ROE: `0.10 × 28.00 = 2.80`',
          'P/E on this figure: `35 ÷ 2.80 = **12.5**`'
        ],
        answer: 'A P/E of 20.83 shrinks to 12.5 once earnings are put on a mid-cycle basis. The average ROE method gives the higher EPS because book value has grown 40% since year 1.' } },
      { fig: { type: 'bars', title: 'Brannock at $35: the P/E depends on which EPS you believe', dp: 2, items: [['Latest EPS, 1.68', 20.83], ['Average EPS, 2.33', 15], ['Average ROE method, 2.80', 12.5]] } },
      { tip: 'When a question gives several years of EPS, ROE and book value, look for the words “full cycle” and use only those years. Then multiply average ROE by the latest book value per share, not by the average.' },
      { trap: 'A cyclical share on a very low P/E is often near peak earnings. The low multiple is the market expecting EPS to fall, not a bargain.' },
      { key: 'For cyclical companies, replace this year’s EPS with a mid-cycle figure: average EPS over the cycle, or, better when size has changed, average ROE × current book value per share.' }
    ] },

    { id: 'earnings-yield', h: 'Earnings yield: turning the P/E upside down', los: [5, 3], blocks: [
      { p: 'When EPS is negative or close to zero, the P/E breaks. The remedy is to flip the fraction. **Earnings yield** is earnings divided by price, E/P. The price is never zero or negative, so the ratio always has a meaning.' },
      { formula: 'Earnings yield = E ÷ P', name: 'Earnings yield', vars: [['E', 'EPS, trailing or forward'], ['P', 'share price']], where: 'It is the reciprocal of the P/E. Halden: `3.00 ÷ 45 = 6.67%`.' },
      { p: 'The gain shows up when you rank shares from cheap to dear. A high earnings yield is cheap and a low one is dear, all the way down through zero to negative values. The P/E gives no such order, because it jumps from a huge positive number to a huge negative one as EPS crosses zero.' },
      { table: { caption: 'Five shares, all priced at $40', head: ['Share', 'EPS ($)', 'P/E', 'E/P', 'True order, cheapest first'], rows: [
        ['A', '4.00', '10.0', '10.00%', '1'],
        ['B', '1.00', '40.0', '2.50%', '2'],
        ['C', '0.10', '400.0', '0.25%', '3'],
        ['D', '−0.50', '−80.0', '−1.25%', '4'],
        ['E', '−8.00', '−5.0', '−20.00%', '5']
      ] } },
      { p: 'Sort by P/E from lowest to highest and you get D, E, A, B, C: two loss-makers appear to be the cheapest, with the smaller loss ranked first. Sort by E/P from highest to lowest and you get A, B, C, D, E, which is the sensible order.' },
      { eg: 'Think of speed. “Minutes per kilometre” explodes when someone stands still, while “kilometres per hour” simply reads zero. Same facts, but one version survives the awkward case.' },
      { p: 'E/P also reads as a return: the profit earned in a year on each dollar paid. That makes it easy to set beside a bond yield, a comparison we return to when we reach market benchmarks. It is not the return you will receive, though, because part of the profit is kept in the company and the future is uncertain.' },
      { trap: 'A high P/E means a low earnings yield. When a screen says “highest E/P first”, the cheapest shares are at the top.' },
      { key: 'Earnings yield is the reciprocal of the P/E; it stays meaningful and keeps the right ranking when earnings are tiny, zero or negative.' }
    ] },

    { id: 'justified-pe', h: 'The justified P/E: what growth, risk and payout deserve', los: [1, 6, 8], blocks: [
      { p: 'What P/E should a share have? Start from any discounted cash flow value and divide by earnings. The simplest route uses the Gordon growth model from the discounted dividend chapter, where dividends grow at a constant rate g for ever.' },
      { p: 'Begin with `V₀ = D₁ ÷ (r − g)`. Next year’s dividend is the share of next year’s earnings that is paid out, `D₁ = E₁ × (1 − b)`, where b is the retention rate. Divide both sides by `E₁` and earnings cancel on the right. What is left is the justified forward P/E.' },
      { formula: 'P₀ ÷ E₁ = (1 − b) ÷ (r − g); P₀ ÷ E₀ = (1 − b) × (1 + g) ÷ (r − g)', tex: '\\frac{P_0}{E_1} = \\frac{1-b}{r-g} \\qquad\\qquad \\frac{P_0}{E_0} = \\frac{(1-b)(1+g)}{r-g}', name: 'Justified forward and trailing P/E', vars: [['1 − b', 'dividend payout ratio; b is the share of earnings retained'], ['r', 'required return on equity'], ['g', 'constant growth rate of dividends and earnings']], where: 'The trailing version is the forward version times `(1 + g)`, because `E₁ = E₀ × (1 + g)`.' },
      { worked: { title: 'Worked example: Halden’s justified P/E', setup: 'Payout 50%, `r = 10%`, `g = 6%`, `E₀ = 3.00`, `E₁ = 3.18`. The share price is $45.',
        steps: [
          'Forward: `0.50 ÷ (0.10 − 0.06) = **12.5**`',
          'Trailing: `(0.50 × 1.06) ÷ (0.10 − 0.06) = 0.53 ÷ 0.04 = **13.25**`',
          'Value per share from either: `12.5 × 3.18 = 39.75` and `13.25 × 3.00 = 39.75`',
          'Actual trailing P/E is 15.0, against a justified 13.25. The price is above value by `45 ÷ 39.75 − 1 = 13.2%`'
        ],
        answer: 'On these forecasts Halden is overvalued: the market pays 15 for earnings that deserve 13.25. The two versions must give the same value per share, which is a useful check.' } },
      { h3: 'What moves the justified P/E' },
      { list: [
        '**Growth up, P/E up.** Faster growth makes `r − g` smaller.',
        '**Required return up, P/E down.** More risk, or higher interest rates, makes `r − g` larger.',
        '**Payout: it depends.** A higher payout lifts the top of the fraction, but it also cuts retained earnings and therefore growth.'
      ] },
      { table: { caption: 'Justified forward P/E at a 50% payout: small input changes, large output changes', head: ['Required return', '`g = 5%`', '`g = 6%`', '`g = 7%`'], rows: [
        ['9%', '12.50', '16.67', '25.00'],
        ['10%', '10.00', '12.50', '16.67'],
        ['11%', '8.33', '10.00', '12.50']
      ] } },
      { fig: { type: 'line', title: 'The justified P/E bends upwards sharply as growth nears the required return', x: 'Growth rate g (%)', y: 'Justified forward P/E (payout 50%, required return 10%)', series: [{ name: 'Justified forward P/E', pts: [[2, 6.25], [4, 8.33], [5, 10], [6, 12.5], [7, 16.67], [8, 25]] }], marks: [{ x: 6, y: 12.5, label: 'Halden, 12.5' }] } },
      { p: 'One point more or less of growth lifts the answer by a third or cuts it by a fifth. So a justified P/E should be quoted as a range across reasonable inputs, never as a single exact figure.' },
      { h3: 'Payout, ROE and the value of growth' },
      { p: 'Growth comes from reinvestment: `g = b × ROE`. Suppose Halden cuts its payout to 40%. Growth rises to `0.60 × 12% = 7.2%`, and the justified forward P/E becomes `0.40 ÷ (0.10 − 0.072) = 14.29`, up from 12.5. Retaining more helps because Halden earns 12% on money for which investors require only 10%.' },
      { p: 'If ROE were exactly 10%, growth at a 50% payout would be 5%, and the P/E `0.50 ÷ (0.10 − 0.05) = 10.0`. At a 40% payout growth would be 6% and the P/E `0.40 ÷ (0.10 − 0.06) = 10.0` again. Growth adds nothing when ROE equals r. If ROE were below r, retaining more would lower the P/E.' },
      { p: 'You can see the same thing by splitting the P/E in two. A company with no profitable growth deserves `1 ÷ r`, here `1 ÷ 0.10 = 10.0`. Halden’s other 2.5 is the present value of growth opportunities per dollar of next year’s earnings. The discounted dividend chapter covers this split in full.' },
      { trap: 'Match the formula to the earnings. `0.50 ÷ 0.04 = 12.5` is a forward multiple, so it multiplies `E₁`. Multiplying it by `E₀` gives 37.50, which is wrong by one year of growth.' },
      { key: 'Justified forward P/E is the payout ratio divided by `r − g`; multiply by `1 + g` for trailing. It rises with growth, falls with risk, and growth only helps when ROE exceeds r.' }
    ] },

    { id: 'predicted-pe', h: 'Predicting a P/E with a regression', los: [7], blocks: [
      { p: 'The justified formula imposes a model. A second way to link P/E with fundamentals is to let the market speak: take a large sample of shares on one date and run a **cross-sectional regression** of their P/Es on the things that should matter, such as growth, payout and a measure of risk. The fitted equation then predicts the P/E the market would usually pay for a company with given fundamentals.' },
      { formula: 'Predicted P/E = b₀ + b₁ × Payout + b₂ × Growth + b₃ × Beta', name: 'A typical cross-sectional P/E regression', vars: [['b₀', 'intercept'], ['b₁, b₂, b₃', 'estimated effect on P/E of one more unit of each fundamental']], where: 'Expect a positive sign on growth and a negative sign on beta. Take the units (percent or decimal) from the question.' },
      { worked: { title: 'Worked example: Halden’s predicted P/E', setup: 'A regression across 300 industrial shares gives: `9.2 + 7.0 × Payout + 1.1 × Growth − 3.0 × Beta`, with payout as a decimal and growth in percent. Halden has payout 0.50, growth 6 and beta 1.1. Its trailing P/E is 15.0 on EPS of $3.00.',
        steps: [
          'Payout term: `7.0 × 0.50 = 3.5`',
          'Growth term: `1.1 × 6 = 6.6`',
          'Beta term: `−3.0 × 1.1 = −3.3`',
          'Predicted P/E: `9.2 + 3.5 + 6.6 − 3.3 = **16.0**`',
          'Implied price: `16.0 × 3.00 = 48.00`. The actual P/E is `15 ÷ 16 − 1 = −6.25%` from the prediction'
        ],
        answer: 'The market currently pays 16.0 for companies with Halden’s profile, so at 15.0 Halden looks slightly undervalued relative to the market. The justified P/E said the opposite, because it asks a different question: what the cash flows are worth, not what others pay.' } },
      { h3: 'Limits of the approach' },
      { list: [
        '**It describes one sample on one day.** The equation has unknown power to predict for other companies or other dates.',
        '**The relationships shift.** The market pays more for growth in some years than in others, and even the ranking of what matters can change.',
        '**The explanatory variables are related to one another.** High-growth companies tend to have low payouts and high betas. This multicollinearity makes single coefficients hard to interpret.',
        '**It accepts market prices.** If the whole sample is overpriced, so is the prediction.'
      ] },
      { tip: 'Exam vignettes like to hide the units. If growth is entered as 6, the coefficient is per percentage point. If it is entered as 0.06, the coefficient will be about 100 times larger.' },
      { key: 'A regression P/E tells you what the market has been paying for a given mix of growth, payout and risk; it is sample-specific, unstable over time and blurred by multicollinearity.' }
    ] },

    { id: 'pe-comparables', h: 'Comparing P/Es with peers, and the PEG ratio', los: [9, 11, 12], blocks: [
      { p: 'Now the method of comparables in practice. The steps are always the same, whichever multiple you pick.' },
      { fig: { type: 'flow', title: 'The method of comparables, step by step', steps: [['Pick the multiple', 'Define it the same way for everyone'], ['Choose the benchmark', 'Peers, industry, market or own history'], ['Summarise it', 'Median or mean of the group'], ['Compare', 'Premium or discount to the benchmark'], ['Explain the gap', 'Growth, risk, profitability, or mispricing']] } },
      { formula: 'Implied value = Benchmark multiple × X', name: 'Value per share from a benchmark multiple', vars: [['X', 'the company’s own earnings, book value, sales or cash flow per share']] },
      { table: { caption: 'Halden and five listed makers of measuring equipment', head: ['Company', 'Trailing P/E', 'Expected growth', 'ROE', 'PEG'], rows: [
        ['Averis', '14.0', '6.0%', '12%', '2.33'],
        ['Brightmoor', '16.0', '8.0%', '15%', '2.00'],
        ['Corvane', '18.0', '9.0%', '17%', '2.00'],
        ['Dunmore', '17.0', '8.5%', '16%', '2.00'],
        ['Eskdale', '20.0', '10.0%', '18%', '2.00'],
        ['**Peer median**', '**17.0**', '**8.5%**', '**16%**', '**2.00**'],
        ['Halden', '15.0', '6.0%', '12%', '2.50']
      ] } },
      { worked: { title: 'Worked example: is Halden cheap against its peers?', setup: 'Use the table, with Halden’s EPS of $3.00 and price of $45.',
        steps: [
          'Implied value at the peer median: `17.0 × 3.00 = 51.00`',
          'Discount to the peers: `15 ÷ 17 − 1 = −11.8%`. At first sight, undervalued',
          'Check the fundamentals. Halden grows at 6% against a median 8.5%, and its ROE is 12% against 16%. It deserves a lower P/E',
          'Find the closest match. Averis has the same growth and ROE and trades on 14.0, which implies `14.0 × 3.00 = 42.00`'
        ],
        answer: 'The discount to the median is explained by lower growth and profitability. Against its nearest twin Halden is slightly dear. A low P/E is a question to investigate, not a verdict.' } },
      { p: 'This is why fundamentals matter in comparables. A lower P/E than the peers signals undervaluation only if the company has similar or better growth, similar or lower risk, and similar or better profitability. If not, the discount may be exactly what it deserves.' },
      { h3: 'The PEG ratio' },
      { p: 'The **PEG ratio** is a quick way to allow for growth. It divides the P/E by the expected growth rate in percent, giving the P/E paid for each point of growth. Other things equal, a lower PEG is more attractive.' },
      { formula: 'PEG = (P₀ ÷ E₀) ÷ (g × 100)', name: 'PEG ratio', vars: [['P₀ ÷ E₀', 'P/E ratio; a forward P/E is also used, if used for all'], ['g', 'expected growth rate as a decimal, so that 6% enters as 6']] },
      { p: 'Halden’s PEG is `15 ÷ 6 = 2.50`, against a peer median of 2.00. On P/E alone Halden looked cheap; after allowing for growth it looks dear. A PEG of 2.00 would put Halden on a P/E of `2.00 × 6 = 12.0`, or $36.00 a share.' },
      { h3: 'Why the PEG is only a rough tool' },
      { list: [
        '**It assumes a straight line.** It treats 12% growth as worth exactly twice the P/E of 6% growth. The justified P/E shows that the true relationship is curved.',
        '**It ignores risk.** Two companies with the same PEG can have very different betas and required returns.',
        '**It ignores how long growth lasts.** Growth of 10% for three years is not the same as 10% for fifteen, and the PEG cannot tell them apart.'
      ] },
      { table: { caption: 'Fairly priced shares do not share one PEG (payout 50%, required return 10%)', head: ['Growth', 'Justified forward P/E', 'PEG at fair value'], rows: [
        ['2%', '6.25', '3.13'],
        ['5%', '10.00', '2.00'],
        ['8%', '25.00', '3.13']
      ] } },
      { p: 'Every share in that table is priced exactly right, yet the PEGs run from 2.00 to 3.13. A gap in PEGs is therefore no proof of mispricing. The PEG is also useless for companies with very low or negative growth.' },
      { key: 'A discount to peers means undervalued only if growth, risk and profitability are at least as good; the PEG adjusts for growth, but crudely, and says nothing about risk or how long growth lasts.' }
    ] },

    { id: 'benchmarks', h: 'Industry, market and own-history benchmarks, and inflation', los: [6, 11, 12], blocks: [
      { p: 'Close peers are one benchmark. There are three wider ones: the industry or sector, the whole market, and the company’s own past. Each asks a slightly different question.' },
      { h3: 'Industry and sector' },
      { p: 'A **sector or industry average** covers more companies, so one odd figure matters less. The drawback is less similarity. Use the median when the group contains extreme values, and ask whether the sector itself is sensibly priced against the market.' },
      { h3: 'The whole market' },
      { p: 'Comparing with an index gives the **relative P/E**: the company’s P/E divided by the index’s P/E. Suppose the index trades on 20.0. Halden’s relative P/E is `15 ÷ 20 = 0.75`. If its five-year average relative P/E is 0.82, a return to that average implies a P/E of `0.82 × 20 = 16.4` and a value of `16.4 × 3.00 = 49.20`. The index’s own level may be wrong, and a large index is dominated by its biggest members.' },
      { p: 'Is the market itself dear? A popular check compares the index’s earnings yield with a bond yield. The **Fed model** calls shares undervalued when the forward earnings yield of the index is above the yield on long-term government bonds, and overvalued when it is below. Its faults are serious: it ignores the equity risk premium and earnings growth, and it compares a nominal bond yield with an earnings yield that partly adjusts for inflation.' },
      { formula: 'E₁ ÷ P₀ = CBY − b × LTEG', name: 'The Yardeni model of the market’s earnings yield', vars: [['CBY', 'current yield on A-rated corporate bonds'], ['b', 'weight that the market gives to growth'], ['LTEG', 'consensus five-year earnings growth forecast for the index']], where: 'It improves on the Fed model by using a corporate yield, which carries some risk premium, and by including growth. Its reciprocal is a justified market P/E.' },
      { p: 'For example, with a corporate yield of 5.8%, growth of 8% and b of 0.10, the fair earnings yield is `5.8% − 0.10 × 8% = 5.0%`, a P/E of `1 ÷ 0.05 = 20.0`. A higher weight on growth would justify a higher market P/E.' },
      { h3: 'The company’s own history' },
      { p: 'If a share usually trades on a certain multiple, it may return to it. Take the average of past trailing P/Es, commonly four or five years, and multiply by current EPS. Halden’s year-end P/Es were 17.0, 16.2, 15.6, 16.8 and 15.9. Their average is `81.5 ÷ 5 = 16.3`, which implies `16.3 × 3.00 = 48.90`.' },
      { formula: 'Justified price = Average historical multiple × Most recent X', name: 'Value from the company’s own history', vars: [['X', 'current earnings, book value, sales or cash flow per share']] },
      { p: 'This only works if the past still applies. Check for changes in business mix, in debt levels, in growth prospects, and in interest rates and inflation. If any of these has moved, the old average is no longer a fair target.' },
      { h3: 'Why inflation changes the deserved P/E' },
      { p: 'Higher inflation raises the nominal return that investors demand. If the company can raise its prices fully, its nominal earnings growth rises by just as much and `r − g` does not change. Most companies cannot. The part of inflation they fail to pass on lowers the P/E they deserve.' },
      { formula: 'P₀ ÷ E₁ = 1 ÷ (ρ + (1 − λ) × I)', name: 'Justified P/E with inflation (no real growth, all earnings paid out)', vars: [['ρ', 'real required return'], ['λ', 'share of inflation passed through to earnings, from 0 to 1'], ['I', 'inflation rate']], where: 'It is `1 ÷ (r − g)` with `r = ρ + I` and `g = λ × I`.' },
      { worked: { title: 'Worked example: the same company at two inflation rates', setup: 'The real required return is 6%. The company passes 75% of inflation through to earnings. Compare inflation of 2% and 4%.',
        steps: [
          'At 2%: `1 ÷ (0.06 + 0.25 × 0.02) = 1 ÷ 0.065 = **15.38**`',
          'At 4%: `1 ÷ (0.06 + 0.25 × 0.04) = 1 ÷ 0.070 = **14.29**`',
          'With full pass-through at either rate: `1 ÷ 0.06 = 16.67`',
          'With only 25% pass-through at 4%: `1 ÷ (0.06 + 0.75 × 0.04) = 1 ÷ 0.090 = 11.11`'
        ],
        answer: 'Rising inflation lowers the deserved P/E, and it lowers it most for companies with weak pricing power. A share trading below its low-inflation average may not be cheap at all.' } },
      { key: 'Wider groups are steadier but less similar; past averages only bind if the company, interest rates and inflation are still the same; inflation that cannot be passed on lowers the justified P/E.' }
    ] },

    { id: 'terminal-value', h: 'Using a P/E to find terminal value', los: [10], blocks: [
      { p: 'Multistage models forecast cash flows year by year for a while, then need one number for everything after that: the **terminal value**. The earlier chapters found it with the Gordon growth model. A multiple is the other route: forecast earnings at the end of the fast-growth years and multiply by a P/E that suits a mature company.' },
      { formula: 'V_n = (P₀ ÷ E₀) × E_n; V_n = (P₀ ÷ E₁) × E_(n+1)', name: 'Terminal value from a P/E', vars: [['V_n', 'value of the share at the end of year n'], ['E_n', 'forecast EPS for year n; pairs with a trailing P/E'], ['E_(n+1)', 'forecast EPS for the following year; pairs with a forward P/E']], where: 'The P/E is the one you expect to apply at year n, either justified from fundamentals or taken from comparables.' },
      { worked: { title: 'Worked example: Halden with three fast years', setup: 'An optimistic colleague expects a new product to lift Halden’s growth to 10% for three years, then back to 6% for ever. Payout stays at 50% and r at 10%. Value the share with three terminal multiples: the justified trailing P/E of 13.25, Averis’s 14.0 and the peer median of 17.0.',
        steps: [
          'EPS: `3.00 × 1.10 = 3.30`, then 3.63, then `3.00 × 1.10³ = 3.993`',
          'Dividends at half of EPS: 1.65, 1.815 and 1.9965',
          'Present value of the dividends: `1.65 ÷ 1.10 + 1.815 ÷ 1.21 + 1.9965 ÷ 1.331 = 1.50 + 1.50 + 1.50 = 4.50`',
          'Terminal value on the justified P/E: `13.25 × 3.993 = 52.91`. Present value: `52.907 ÷ 1.331 = 39.75`',
          'Share value: `4.50 + 39.75 = **44.25**`',
          'With 14.0 instead: `14.0 × 3.993 ÷ 1.331 = 42.00`, so the share is worth `4.50 + 42.00 = **46.50**`',
          'With 17.0 instead: `17.0 × 3.993 ÷ 1.331 = 51.00`, so the share is worth `4.50 + 51.00 = **55.50**`'
        ],
        answer: 'The dividends never change, yet the value runs from 44.25 to 55.50. The terminal multiple is the most important input in the model.' } },
      { p: 'The justified route gives exactly what Gordon growth would: `D₄ ÷ (r − g) = 2.1163 ÷ 0.04 = 52.91`. It is the same model in different clothes. The comparables route is truly different: it brings market prices into the valuation. That grounds it in what buyers pay, and also imports any mispricing in today’s peers.' },
      { p: 'The peer median of 17.0 is a poor choice here. Those peers are growing at 8.5%, while Halden after year 3 grows at 6%. Pick a benchmark that looks like the company **as it will be** at the terminal date, not as it is today.' },
      { trap: 'A trailing P/E goes with `E_n` and a forward P/E with `E_(n+1)`. Either way the terminal value sits at year n and is discounted n years, not n + 1.' },
      { key: 'Terminal value = expected multiple × forecast earnings at the horizon; use a multiple fit for the mature company, pair trailing with `E_n`, and discount n years.' }
    ] },

    { id: 'price-to-book', h: 'Price to book value', los: [1, 2, 3, 6, 8], blocks: [
      { p: '**Price to book (P/B)** compares the market’s value of the shares with the accountants’ value of the shareholders’ stake. Book value is a balance sheet figure, a stock built up over the years, where earnings are a flow over one year.' },
      { formula: 'BVPS = (Total equity − Preferred equity) ÷ Common shares outstanding', name: 'Book value per share', where: 'Leave out non-controlling interests too, because they belong to other owners. Then P/B is price per share divided by BVPS.', tex: '\\text{BVPS} = \\frac{\\text{Shareholders’ equity} - \\text{Preferred equity}}{\\text{Common shares outstanding}}' },
      { p: 'Halden’s common equity is $2,650 million on 100 million shares, so BVPS is $26.50 and P/B is `45 ÷ 26.50 = 1.70`. Investors pay $1.70 for each dollar that shareholders have put in or left in the business.' },
      { h3: 'Reasons to use it' },
      { list: [
        '**It is usually positive** even when EPS is negative.',
        '**It is steadier than EPS**, so it helps when earnings swing about.',
        '**It suits companies whose assets are mostly liquid**, such as banks, insurers and investment companies, where book value is close to market value.',
        '**It helps value companies that are being wound up**, when assets matter more than future profits.',
        '**It has been linked to long-run average returns** in many studies.'
      ] },
      { h3: 'Reasons for care' },
      { list: [
        '**Valuable assets are missing.** Brands built in-house, know-how and staff skills are mostly not on the balance sheet.',
        '**Asset intensity differs.** A company that outsources its factories has less book value than one that owns them.',
        '**Accounting differs.** Expensed research, depreciation choices, and historical cost against fair value all change book value without changing the business.',
        '**Old assets lose touch with reality.** Inflation and new technology open a gap between carrying value and true value.',
        '**Buybacks and share issues distort it.** Repurchases above book value reduce BVPS and raise P/B.'
      ] },
      { h3: 'Adjusting book value' },
      { p: 'Analysts often adjust before comparing. **Tangible book value** removes goodwill, and sometimes other acquired intangibles, because a company that grew by takeover carries them while one that grew on its own does not. Patents and licences that could be sold separately may be left in. Other steps bring off-balance-sheet items on, put inventory on the same basis (FIFO against LIFO), and replace stale values with fair values.' },
      { worked: { title: 'Worked example: Halden’s adjusted P/B', setup: 'Common equity is $2,650 million. It includes goodwill of $500 million and acquired customer lists of $200 million. Property is worth more than its carrying amount by $90 million after tax. An under-provided legal claim would cost $40 million after tax.',
        steps: [
          'Fair value adjustments: `2,650 + 90 − 40 = 2,700`, or 27.00 per share',
          'P/B on adjusted book: `45 ÷ 27.00 = 1.67`',
          'Tangible book: `2,700 − 500 − 200 = 2,000`, or 20.00 per share',
          'Price to tangible book: `45 ÷ 20.00 = **2.25**`'
        ],
        answer: 'Taking out acquired intangibles moves the ratio from 1.67 to 2.25. Use tangible book when some peers grew by acquisition and others did not, and apply it to all of them.' } },
      { h3: 'The justified P/B' },
      { p: 'Take Gordon growth again. Next year’s earnings are ROE times today’s book value, and the dividend is what is left after retaining enough to grow. So `D₁ = B₀ × ROE × (1 − b) = B₀ × (ROE − g)`, because `g = b × ROE`. Divide the value by `B₀`:' },
      { formula: 'P₀ ÷ B₀ = (ROE − g) ÷ (r − g)', name: 'Justified P/B', vars: [['ROE', 'sustainable return on equity'], ['r', 'required return on equity'], ['g', 'sustainable growth rate'], ['B₀', 'book value per share today']] },
      { p: 'Halden: `(0.12 − 0.06) ÷ (0.10 − 0.06) = 1.50`, which implies `1.50 × 26.50 = 39.75`, the same value as the justified P/E gave. The actual 1.70 is above it, so Halden again looks overvalued on fundamentals.' },
      { p: 'The formula says one clear thing: the **gap between ROE and r** drives P/B. If ROE equals r the justified P/B is exactly 1.0, whatever the growth rate. If ROE is above r, the company creates value and deserves more than 1.0, and growth lifts it further. If ROE is below r, it deserves less than 1.0. The residual income chapter tells the same story as book value plus the present value of future excess profits.' },
      { trap: 'Never compare P/Bs without comparing ROEs. The peer median P/B is 2.6, which would put Halden at `2.6 × 26.50 = 68.90`. But the peers earn a median 16% on equity and Halden earns 12%. A low P/B with a low ROE is fair, not cheap.' },
      { key: 'Justified P/B = `(ROE − g) ÷ (r − g)`: above 1 only when ROE beats the required return, so always read a P/B next to the ROE.' }
    ] },

    { id: 'price-to-sales', h: 'Price to sales', los: [1, 2, 3, 6, 8], blocks: [
      { p: '**Price to sales (P/S)** divides the share price by annual net sales per share. Net sales means after returns and discounts. For Halden it is `45 ÷ 30.00 = 1.50`: investors pay $1.50 for each dollar of sales.' },
      { h3: 'Reasons to use it' },
      { list: [
        '**Sales are always positive**, so it works for young companies, distressed ones and those having a bad year.',
        '**Sales are harder to distort** than EPS or book value, which pass through many more accounting choices.',
        '**It is steadier than P/E**, because operating and financial leverage magnify swings in profit but not in sales.',
        '**It suits mature, cyclical and loss-making companies**, and studies have linked it to long-run average returns.'
      ] },
      { h3: 'Reasons for care' },
      { list: [
        '**Sales are not profit.** A company can grow sales quickly while losing money on every one, and P/S will not say so.',
        '**It mixes levels.** Price belongs to shareholders only; sales are earned before interest and so support lenders too. High debt can make P/S look low.',
        '**It ignores differences in cost structure** between companies.',
        '**Revenue recognition can still distort it.** Examples are booking sales before customers take the goods, or recording gross amounts where only a commission is earned.'
      ] },
      { worked: { title: 'Worked example: gross or net revenue', setup: 'Two travel booking companies are the same in every way. Each handles $500 million of bookings, keeps a 10% commission and has a market value of $200 million. Vela reports the full bookings as revenue. Wren reports only its commission.',
        steps: [
          'Vela’s P/S: `200 ÷ 500 = 0.40`',
          'Wren’s revenue: `0.10 × 500 = 50`, so its P/S is `200 ÷ 50 = 4.00`',
          'Put both on a net basis: both are 4.00'
        ],
        answer: 'Vela looked ten times cheaper only because of how it reports. Revenue policy must match before P/S ratios are compared.' } },
      { h3: 'The justified P/S' },
      { p: 'Earnings are sales times net profit margin. So multiply the justified trailing P/E by the margin and you have price over sales.' },
      { formula: 'P₀ ÷ S₀ = (E₀ ÷ S₀) × (1 − b) × (1 + g) ÷ (r − g)', tex: '\\frac{P_0}{S_0} = \\frac{(E_0/S_0)\\,(1-b)\\,(1+g)}{r-g}', name: 'Justified P/S', vars: [['E₀ ÷ S₀', 'net profit margin'], ['1 − b', 'payout ratio'], ['r', 'required return on equity'], ['g', 'constant growth rate']] },
      { p: 'Halden’s margin is `3.00 ÷ 30.00 = 10%`, so the justified P/S is `0.10 × 13.25 = 1.325`. Times sales of $30.00 per share, that is $39.75 once more. The actual 1.50 is higher.' },
      { p: 'Margin matters twice. It appears directly, and it also feeds growth, because `g = b × ROE` and ROE is margin × asset turnover × leverage. Suppose Halden’s margin rises to 12% with turnover and leverage unchanged. ROE becomes 14.4% and growth `0.50 × 14.4% = 7.2%`.' },
      { p: 'The justified P/S is then `(0.12 × 0.50 × 1.072) ÷ (0.10 − 0.072) = 2.30`. A margin one fifth higher lifts the deserved multiple by 73%.' },
      { trap: 'Halden’s P/S of 1.50 is below the peer median of 2.2, but the peers’ median margin is 13% against Halden’s 10%. As with P/B and ROE, compare P/S side by side with the net margin.' },
      { key: 'P/S works when earnings do not, but it ignores costs and debt; it is justified by the net margin first, then by growth, payout and risk.' }
    ] },

    { id: 'price-to-cash-flow', h: 'Price to cash flow, and four meanings of cash flow', los: [2, 3, 6, 13], blocks: [
      { p: 'Cash is harder to manage than earnings, and it is usually steadier. So analysts also divide price by cash flow per share. The difficulty is that “cash flow” is used for at least four different things, and the ratios they give are far apart.' },
      { table: { caption: 'Halden’s four cash flows ($ million, 100 million shares)', head: ['Measure', 'How it is built', 'Per share', 'Price multiple'], rows: [
        ['Earnings plus non-cash charges (CF)', '`300 + 140 = 440`', '4.40', '10.23'],
        ['Cash flow from operations (CFO)', '`440 − 50 = 390`', '3.90', '11.54'],
        ['Free cash flow to equity (FCFE)', '`390 − 310 + 70 = 150`', '1.50', '30.00'],
        ['EBITDA', 'Before interest, tax and D&A: 600', '6.00', '7.50']
      ] } },
      { p: 'In the table 140 is depreciation and amortisation (D&A), 50 is the rise in working capital, 310 is spending on fixed capital and 70 is net new borrowing.' },
      { list: [
        '**CF (earnings plus depreciation, amortisation and depletion).** Quick, and common in data services. It ignores changes in working capital and other non-cash items, so it is only a rough proxy for cash.',
        '**CFO.** The figure in the cash flow statement. More accurate, but it can be lifted for a time by paying suppliers late or selling receivables. Analysts often adjust it for items that will not repeat.',
        '**FCFE.** Has the strongest link to valuation theory, because it is what shareholders could actually be paid. It is also the most volatile and is often negative for growing companies.',
        '**EBITDA.** Earned for lenders and shareholders together, so it does not belong under a share price. It should be matched with enterprise value.'
      ] },
      { formula: 'CF = Net income + Depreciation and amortisation; FCFE = CFO − FCInv + Net borrowing', name: 'The two cash flows most often tested here', vars: [['FCInv', 'investment in fixed capital'], ['Net borrowing', 'new debt raised minus debt repaid']], where: 'Divide by shares, then `Price ÷ Cash flow per share` gives the multiple.' },
      { h3: 'Reasons for and against' },
      { list: [
        '**For:** less open to management choices than earnings, usually more stable than P/E, and it removes differences in depreciation policy between otherwise similar companies.',
        '**Against:** the easy version leaves out working capital; FCFE swings with capital spending and borrowing; and firms increasingly use accounting choices that flatter CFO as well.',
        '**Against:** cash flow definitions differ by standard. IFRS and US GAAP do not classify interest and dividends in the same way, so CFO needs aligning first.'
      ] },
      { h3: 'What it deserves to be' },
      { p: 'There is no neat ratio formula to learn. Value the share with a discounted cash flow model, then divide by whichever cash flow per share you are using. With FCFE growing at a constant rate the value is `V₀ = FCFE₀ × (1 + g) ÷ (r − g)`.' },
      { p: 'Halden: `(1.50 × 1.06) ÷ 0.04 = 39.75`. The justified price to FCFE is `39.75 ÷ 1.50 = 26.5` against an actual 30.0. The justified price to CFO is `39.75 ÷ 3.90 = 10.19` against 11.54. As usual the multiple rises with growth and falls with the required return.' },
      { trap: 'Read the definition in the vignette. “Cash flow” with no more detail in a data table normally means net income plus D&A, and it will give a lower multiple than CFO whenever working capital is growing.' },
      { key: 'Price to cash flow is less open to manipulation than P/E, but say which cash flow: CF is quick and rough, CFO is better, FCFE is best in theory and most volatile, and EBITDA belongs with enterprise value.' }
    ] },

    { id: 'dividend-yield', h: 'Dividend yield', los: [2, 3, 6], blocks: [
      { p: '**Dividend yield** is dividends per share divided by the share price. Like earnings yield it is an inverted multiple: a high figure means a low price for what you get.' },
      { formula: 'Trailing yield = D₀ ÷ P₀; Leading yield = D₁ ÷ P₀', name: 'Dividend yield', vars: [['D₀', 'last four quarters of dividends, or the latest quarter × 4'], ['D₁', 'dividends expected over the next year']] },
      { worked: { title: 'Worked example: Halden’s dividend yields', setup: 'Halden paid $1.50 over the last year. Its latest quarterly dividend was $0.39. Next year’s dividends are forecast at `1.50 × 1.06 = 1.59`. The price is $45.',
        steps: [
          'Trailing, four quarters paid: `1.50 ÷ 45 = **3.33%**`',
          'Trailing, latest quarter annualised: `(4 × 0.39) ÷ 45 = 1.56 ÷ 45 = **3.47%**`',
          'Leading: `1.59 ÷ 45 = **3.53%**`'
        ],
        answer: 'Annualising the last quarter picks up a recent increase, but it overstates the yield if the company pays one larger dividend a year.' } },
      { h3: 'Reasons for and against' },
      { list: [
        '**For:** dividends are a part of total return, and many investors see them as less risky than hoped-for price gains.',
        '**Against:** it is only part of the return. Looking at yield alone ignores growth.',
        '**Against:** higher dividends now usually mean lower earnings growth later, so a high yield is paid for by slower growth.',
        '**Against:** markets may price the relative risk of dividends and capital gains fairly, in which case there is no bargain in the safer part.',
        '**Watch buybacks.** A company that returns cash by repurchase has a low dividend yield without being mean to its owners.'
      ] },
      { h3: 'What it deserves to be' },
      { formula: 'D₀ ÷ P₀ = (r − g) ÷ (1 + g); D₁ ÷ P₀ = r − g', name: 'Justified dividend yield', vars: [['r', 'required return on equity'], ['g', 'constant dividend growth rate']] },
      { p: 'It is Gordon growth turned upside down. The deserved yield **rises with risk and falls with growth**, the opposite of a price multiple. Halden: trailing `0.04 ÷ 1.06 = 3.77%`, leading `0.10 − 0.06 = 4.00%`. The actual yields, 3.33% and 3.53%, are lower, so the shares are again too dear.' },
      { trap: 'A dividend yield below the justified yield means overvalued. This is the reverse of the P/E rule, because price is on the bottom of the fraction. An unusually high yield, meanwhile, often means that the market expects a dividend cut.' },
      { key: 'Dividend yield is low when growth is high and risk is low; compare it with `r − g`, and remember that a yield above the justified level, not below it, suggests a cheap share.' }
    ] },

    { id: 'enterprise-value', h: 'Enterprise value and EV/EBITDA', los: [2, 13, 14], blocks: [
      { p: 'A share price is the value of what is left after lenders have been served. Two identical businesses with different debt therefore have different P/Es. To compare the businesses themselves, value **all** the capital, then divide by something earned for all of it.' },
      { def: ['Enterprise value (EV)', 'The market value of a company’s common equity, preferred equity, non-controlling interests and debt, minus cash and short-term investments. Roughly, the net price of buying the whole business free of its financing.'] },
      { formula: 'EV = Common equity + Preferred equity + Non-controlling interest + Debt − Cash and short-term investments', name: 'Enterprise value', where: 'Use market values where they exist. Book value is an accepted stand-in for debt that does not trade.' },
      { p: '**Why subtract cash?** A buyer who takes over the company gets its cash too, which cuts the net price. There is also a matching reason: EBITDA leaves out interest income, so the asset that earns that income must be left out as well.' },
      { p: '**Why add non-controlling interest?** Consolidated EBITDA includes 100% of a subsidiary’s EBITDA even if the parent owns 80%. EV must then include the outsiders’ 20%. The mirror case is an associate held by the equity method. Its profit is not in EBITDA, so take the value of the stake out of EV.' },
      { eg: 'You buy a house for 300,000 and take over the seller’s 100,000 mortgage, and there is 20,000 in the safe that comes with it. The house really cost you 380,000. The safe’s contents are the cash you subtract.' },
      { p: '**EBITDA** is earnings before interest, taxes, depreciation and amortisation. Build it from the bottom up: net income plus tax, interest, depreciation and amortisation. Leave out one-off items, as with underlying EPS.' },
      { worked: { title: 'Worked example: Halden’s EV/EBITDA in full', setup: 'All in $ million, with one-offs already removed. Net income to common shareholders 300, preferred dividends 5, profit belonging to non-controlling interests 4, tax 103, interest 48, D&A 140. Common shares 100 million at $45. Preferred shares are worth 80, non-controlling interests 70, debt 1,000, and cash and short-term investments 250.',
        steps: [
          'Total net income: `300 + 5 + 4 = 309`',
          'EBIT: `309 + 103 + 48 = 460`',
          'EBITDA: `460 + 140 = 600`',
          'Market value of common equity: `100 × 45 = 4,500`',
          'Enterprise value: `4,500 + 80 + 70 + 1,000 − 250 = 5,400`',
          'EV/EBITDA: `5,400 ÷ 600 = **9.0**`'
        ],
        answer: 'The market values the whole of Halden at nine times its yearly EBITDA.' } },
      { p: 'Going from a peer multiple back to a share price is the step that exam questions like most. The multiple gives EV, so you must take off everyone else’s claims before dividing by the number of shares.' },
      { worked: { title: 'Worked example: from a peer EV/EBITDA to a share value', setup: 'The five peers trade on EV/EBITDA of 8.0, 9.0, 10.5, 9.8 and 11.7. The median is 9.8. What does it imply for Halden?',
        steps: [
          'Implied EV: `9.8 × 600 = 5,880`',
          'Take off debt, preferred and non-controlling interests, and add back cash: `5,880 − 1,000 − 80 − 70 + 250 = 4,980`',
          'Per share: `4,980 ÷ 100 = **49.80**`'
        ],
        answer: 'Against the peer median Halden looks about 11% undervalued, but as before the peers grow faster and earn more on their capital.' } },
      { h3: 'Reasons to use EV/EBITDA' },
      { list: [
        '**Better than P/E for comparing companies with different debt**, because EBITDA is measured before interest.',
        '**Better for capital-intensive businesses**, because it adds back depreciation and amortisation, which depend heavily on accounting choices.',
        '**Usually positive when EPS is negative.**',
        '**Common in takeovers**, where the buyer takes on the debt as well as the shares.'
      ] },
      { table: { caption: 'The same business, two ways to finance it ($ million, tax rate 25%, tax effects on value ignored)', head: ['Item', 'No debt', 'Debt of 400 at 5%'], rows: [
        ['EBITDA', '100', '100'],
        ['D&A', '20', '20'],
        ['EBIT', '80', '80'],
        ['Interest', '0', '20'],
        ['Net income', '60', '45'],
        ['Value of equity', '800', '400'],
        ['EV', '800', '800'],
        ['**EV/EBITDA**', '**8.0**', '**8.0**'],
        ['**P/E**', '**13.33**', '**8.89**']
      ] } },
      { p: 'The indebted company looks a third cheaper on P/E. It is not cheaper; its shareholders carry more risk, so they pay less for each dollar of profit. EV/EBITDA sees through the financing.' },
      { h3: 'Weaknesses' },
      { list: [
        '**It overstates cash from operations when working capital is growing**, since the cash tied up in stock and receivables is ignored.',
        '**It ignores capital spending.** Two companies with the same EBITDA are not equal if one must spend most of it on new machines. FCFF, which deducts both working capital and capital spending, has the stronger link to value.',
        '**Revenue policy still matters**, because sales are the starting point of EBITDA.',
        '**Leases need care.** Under IFRS most lease costs fall below EBITDA, as depreciation and interest, and the lease liability is debt. Under US GAAP the cost of an operating lease is an operating expense that reduces EBITDA. Put both sides on the same basis.'
      ] },
      { trap: 'Never put a share price over EBITDA, or enterprise value over net income. The top and the bottom must belong to the same people.' },
      { key: 'EV = all capital at market value minus cash; EV/EBITDA compares businesses whatever their debt, but it ignores working capital and capital spending.' }
    ] },

    { id: 'other-ev', h: 'Justified EV multiples and the rest of the EV family', los: [1, 6, 14], blocks: [
      { h3: 'What EV/EBITDA deserves to be' },
      { p: 'Follow the usual recipe with whole-company inputs. Value the firm by discounting free cash flow to the firm (FCFF) at the weighted average cost of capital (WACC), then divide by EBITDA.' },
      { formula: 'EV ÷ EBITDA₀ = FCFF₁ ÷ (WACC − g) ÷ EBITDA₀', tex: '\\frac{\\mathrm{EV}}{\\mathrm{EBITDA}_0} = \\frac{\\mathrm{FCFF}_1 / (\\mathrm{WACC} - g)}{\\mathrm{EBITDA}_0}', name: 'Justified EV/EBITDA with constant growth', vars: [['FCFF₁', 'free cash flow to the firm expected next year'], ['WACC', 'weighted average cost of capital'], ['g', 'constant growth rate of FCFF']] },
      { worked: { title: 'Worked example: Halden’s justified EV/EBITDA', setup: 'Halden’s EBIT is 460, tax rate 25%, D&A 140, fixed capital investment 310 and the rise in working capital 50. FCFF grows at 6% and WACC is estimated at 8.65%. EBITDA is 600.',
        steps: [
          'FCFF for the last year: `460 × (1 − 0.25) + 140 − 310 − 50 = 345 + 140 − 360 = 125`',
          'Next year: `125 × 1.06 = 132.5`',
          'Firm value: `132.5 ÷ (0.0865 − 0.06) = 132.5 ÷ 0.0265 = 5,000`',
          'Justified EV/EBITDA: `5,000 ÷ 600 = **8.33**`, against an actual 9.0',
          'Per share: `(5,000 − 900) ÷ 100 = 41.00`, where 900 is debt, preferred and non-controlling interests less cash'
        ],
        answer: 'Halden looks overvalued here too. The 41.00 is close to the 39.75 from the equity models but not equal, because the WACC and FCFF forecasts are separate estimates.' } },
      { list: [
        '**Higher expected FCFF growth** raises it.',
        '**Higher return on invested capital (ROIC)** raises it, because less reinvestment is needed for each dollar of growth, so more of EBITDA turns into free cash flow.',
        '**A higher WACC** lowers it.'
      ] },
      { h3: 'The other members of the family' },
      { p: 'The top line stays the same and the bottom line changes. Every denominator below is earned by, or belongs to, all capital providers.' },
      { table: { caption: 'Halden’s EV multiples (EV of 5,400)', head: ['Multiple', 'Denominator', 'Result', 'When it helps'], rows: [
        ['EV/EBIT', '460', '11.74', 'Depreciation is a true cost and policies are similar'],
        ['EV/FCFF', '125', '43.20', 'Capital needs differ; strongest theory, but volatile'],
        ['EV/Sales', '3,000', '1.80', 'EBITDA is negative or margins are in flux'],
        ['EV/Invested capital', '3,550', '1.52', 'Capital-heavy industries; read it beside ROIC'],
        ['EV/EBITDAR', 'EBITDA plus rent', 'Not given', 'Airlines and retailers that rent rather than own']
      ] } },
      { list: [
        '**EV/FCFF** deducts capital spending and working capital, so it repairs the main fault of EV/EBITDA. In a year of heavy investment, such as this one for Halden, it can be very high and say little.',
        '**EV/Sales** is the better form of P/S. Sales are earned for lenders and shareholders alike, so enterprise value is the matching numerator, and differences in debt no longer distort the ratio.',
        '**EV/Invested capital** is the whole-company version of P/B. Invested capital is the book value of debt and equity, less cash. For Halden: `2,650 + 80 + 70 + 1,000 − 250 = 3,550`.',
        '**EV/EBITDAR** adds rent back as well, to compare companies that lease with companies that own. EV should then include the value of the leases.'
      ] },
      { p: 'EV to invested capital plays by the P/B rule. A company deserves more than 1.0 only if it earns more than its cost of capital. Halden’s ROIC is `345 ÷ 3,550 = 9.72%`, above its WACC of 8.65%, so a ratio above 1.0 makes sense.' },
      { p: 'A near relative of EV is **total invested capital (TIC)**, also called the market value of invested capital. It is the same sum **without subtracting cash**. For Halden it is `4,500 + 80 + 70 + 1,000 = 5,650`, and TIC/EBITDA is `5,650 ÷ 600 = 9.42`. Check which one a data source uses.' },
      { tip: 'Pair them in your head. Price goes with EPS, book value, FCFE and dividends. Enterprise value goes with sales, EBITDA, EBIT, FCFF and invested capital.' },
      { key: 'Justified EV multiples rise with FCFF growth and ROIC and fall with WACC; EV/Sales fixes the debt problem of P/S, and EV/FCFF fixes the capital spending problem of EV/EBITDA.' }
    ] },

    { id: 'international', h: 'Comparing multiples across countries', los: [15], blocks: [
      { p: 'Comparables only work when the companies are alike and measured alike. Crossing a border strains both. Differences come from three places: accounting, economics and the market itself.' },
      { h3: 'Accounting differences' },
      { p: 'IFRS and US GAAP agree on most things and differ on some that matter here. LIFO inventory is banned under IFRS and allowed under US GAAP. IFRS lets companies revalue property upwards and requires development costs to be capitalised once certain tests are met, while US GAAP expenses most of them. National rules in other countries can differ further.' },
      { worked: { title: 'Worked example: adjusting for capitalised development costs', setup: 'Sorvik reports under IFRS. EPS is $5.00 and the price is $88. During the year it capitalised development costs of $1.20 per share and amortised $0.40 per share of costs capitalised earlier. Its tax rate is 25%. A US rival expenses all such costs and trades on 19 times earnings.',
        steps: [
          'Reported P/E: `88 ÷ 5.00 = 17.6`. Sorvik looks cheaper than its rival',
          'Expensing instead would add 1.20 of cost and remove 0.40 of amortisation: `1.20 − 0.40 = 0.80` before tax',
          'After tax: `0.80 × 0.75 = 0.60`',
          'Comparable EPS: `5.00 − 0.60 = 4.40`',
          'Comparable P/E: `88 ÷ 4.40 = **20.0**`'
        ],
        answer: 'On the same accounting, Sorvik is dearer than its rival. The apparent bargain came from the rule book.' } },
      { p: 'The multiples do not suffer equally. Price to CFO and price to FCFE are usually **least** affected by accounting differences. P/B, P/E and multiples based on EBITDA are usually **most** affected, because they depend on management’s and standard setters’ choices. Even CFO is not immune: Sorvik’s capitalised costs sit in investing cash flow, which flatters its CFO but not its FCFE.' },
      { h3: 'Economic and market differences' },
      { list: [
        '**Growth and business cycle.** Countries at different points in the cycle have earnings at different points too. Normalise before comparing.',
        '**Interest rates and inflation.** Higher inflation lowers justified multiples, and more so where companies cannot pass it on, as the inflation formula showed.',
        '**Risk.** Political risk, weak shareholder protection and poor governance raise the required return and lower the deserved multiple.',
        '**Culture and structure.** Large cross-holdings between companies, payout habits and tax rules all move average P/Es between countries.',
        '**Currency.** The ratio itself has no currency, but the growth and inflation behind it are measured in one, and they must match the required return.'
      ] },
      { trap: 'If inflation is higher in country A than in country B, the same company deserves a **lower** P/E in A, all else equal, unless it can pass all of the inflation on. A lower P/E in a high-inflation market is not by itself a sign of value.' },
      { key: 'Across borders, first put accounting on one basis, then allow for growth, inflation, interest rates and risk; cash flow multiples travel best, while P/E, P/B and EBITDA multiples travel worst.' }
    ] },

    { id: 'averaging', h: 'Averaging multiples: which mean to use', los: [17], blocks: [
      { p: 'A benchmark is one number that stands for many. How you average matters, because multiples have an awkward shape: a meaningful one cannot go below zero, but one share with tiny earnings can have a multiple in the hundreds. Leave out negative P/Es before averaging, or average earnings yields instead.' },
      { formula: 'Arithmetic mean = (1 ÷ n) × Σ_(i=1)^n X_i; Harmonic mean = n ÷ (Σ_(i=1)^n (1 ÷ X_i))', name: 'Arithmetic and harmonic means of a set of multiples', vars: [['X_i', 'multiple of share i'], ['n', 'number of shares']], where: 'The harmonic mean is the reciprocal of the average of the reciprocals. For P/Es, that means averaging earnings yields and then flipping the result.' },
      { formula: 'Weighted harmonic mean = 1 ÷ (Σ_(i=1)^n (w_i ÷ X_i))', name: 'Weighted harmonic mean', vars: [['w_i', 'share i’s weight by market value; the weights add to 1'], ['X_i', 'multiple of share i']] },
      { h3: 'A portfolio’s true P/E' },
      { worked: { title: 'Worked example: the P/E of a two-share portfolio', setup: 'A fund owns all of two companies. Alder has a market value of $600 million and earns $40 million. Birch has a market value of $400 million and earns $10 million.',
        steps: [
          'Separate P/Es: Alder `600 ÷ 40 = 15.0`, Birch `400 ÷ 10 = 40.0`',
          'The true portfolio P/E is total value over total earnings: `1,000 ÷ 50 = **20.0**`',
          'Weighted harmonic mean, weights 0.60 and 0.40: `1 ÷ (0.60 ÷ 15 + 0.40 ÷ 40) = 1 ÷ (0.04 + 0.01) = **20.0**`',
          'Simple harmonic mean: `2 ÷ (1 ÷ 15 + 1 ÷ 40) = 2 ÷ 0.091667 = 21.82`',
          'Weighted arithmetic mean: `0.60 × 15 + 0.40 × 40 = 25.0`',
          'Simple arithmetic mean: `(15 + 40) ÷ 2 = 27.5`'
        ],
        answer: 'Only the weighted harmonic mean gives the true figure. Arithmetic means are too high because they let the high P/E count too much.' } },
      { p: 'The reason is what sits on the bottom of the ratio. Fund weights are based on price, the top of the P/E. To add things correctly you must add earnings, and `w_i ÷ X_i` is exactly the earnings that each dollar of the fund brings. So use the **weighted harmonic mean** for the multiple of a portfolio or an index.' },
      { h3: 'Extreme values in a peer group' },
      { worked: { title: 'Worked example: one odd peer', setup: 'Add a sixth peer, Quillon, to Halden’s five (14, 16, 18, 17 and 20). First suppose that Quillon’s earnings collapsed and its P/E is 90. Then suppose instead that a one-off profit gives it a P/E of 2.',
        steps: [
          'With 90, arithmetic mean: `175 ÷ 6 = 29.17`',
          'With 90, median: the middle of 17 and 18 is 17.5',
          'With 90, harmonic mean: the reciprocals add up to `1 ÷ 14 + 1 ÷ 16 + 1 ÷ 18 + 1 ÷ 17 + 1 ÷ 20 + 1 ÷ 90 = 0.309419`, so it is `6 ÷ 0.309419 = 19.39`',
          'With 2, arithmetic mean: `87 ÷ 6 = 14.5`. Median: 16.5. Harmonic mean: `6 ÷ 0.798308 = 7.52`'
        ],
        answer: 'The harmonic mean tames a very high outlier but is dragged down badly by a very low one. The median barely moves in either case.' } },
      { table: { caption: 'Which summary to use', head: ['Measure', 'Effect of a very high multiple', 'Effect of a very low multiple', 'Best use'], rows: [
        ['Arithmetic mean', 'Pulled up strongly', 'Pulled down a little', 'Groups with no extreme values'],
        ['Harmonic mean', 'Pulled up a little', 'Pulled down strongly', 'Groups with large outliers; equal amounts invested in each share'],
        ['Weighted harmonic mean', 'Depends on its weight', 'Depends on its weight', 'Portfolio or index multiples'],
        ['Median', 'Almost none', 'Almost none', 'Small peer groups with outliers either way']
      ] } },
      { tip: 'The harmonic mean is always below the arithmetic mean unless every multiple is the same. If your harmonic figure comes out higher, there is a slip. On a calculator, add the reciprocals, divide by n, then take the reciprocal.' },
      { key: 'Use the weighted harmonic mean for the multiple of a portfolio or index, the harmonic mean or median when very high outliers are present, and the arithmetic mean only for well-behaved groups.' }
    ] },

    { id: 'momentum', h: 'Momentum indicators: surprises and relative strength', los: [16], blocks: [
      { p: 'Multiples compare price with a fundamental. **Momentum indicators** compare price, or a fundamental, with its own past or with what was expected. They do not say what a share is worth. They are used beside valuation because news and price trends have often taken time to work fully into prices.' },
      { h3: 'Unexpected earnings' },
      { formula: 'UE_t = EPS_t − E(EPS_t); SUE_t = (EPS_t − E(EPS_t)) ÷ σ(EPS_t − E(EPS_t))', tex: '\\mathrm{UE}_t = \\mathrm{EPS}_t - E(\\mathrm{EPS}_t) \\qquad \\mathrm{SUE}_t = \\frac{\\mathrm{EPS}_t - E(\\mathrm{EPS}_t)}{\\sigma\\left[\\mathrm{EPS}_t - E(\\mathrm{EPS}_t)\\right]}', name: 'Unexpected earnings and standardised unexpected earnings', vars: [['EPS_t', 'reported EPS for the period'], ['E(EPS_t)', 'expected EPS, usually the analysts’ consensus'], ['σ', 'standard deviation of past forecast errors']] },
      { p: '**Unexpected earnings (UE)**, or the earnings surprise, is reported EPS minus expected EPS. The logic is that expected results are already in the price, so only the surprise is news. Surprises are often quoted as a percentage of the forecast.' },
      { p: 'A surprise of four cents means a lot for a company whose results are easy to forecast and little for one whose results are always a shock. **Standardised unexpected earnings (SUE)** adjusts for that by dividing the surprise by how large surprises normally are.' },
      { worked: { title: 'Worked example: Halden’s SUE', setup: 'Halden reports quarterly EPS of $0.84 against a consensus of $0.80. Its last five surprises were +0.02, −0.01, +0.03, −0.02 and +0.03. Dunmore reports the same four-cent surprise, but the standard deviation of its past surprises is $0.10.',
        steps: [
          'Unexpected earnings: `0.84 − 0.80 = 0.04`, or `0.04 ÷ 0.80 = 5.0%` of the forecast',
          'Mean past surprise: `0.05 ÷ 5 = 0.01`. Deviations: 0.01, −0.02, 0.02, −0.03 and 0.02',
          'Sum of squares: `0.0001 + 0.0004 + 0.0004 + 0.0009 + 0.0004 = 0.0022`',
          'Sample standard deviation: `√(0.0022 ÷ 4) = 0.02345`',
          'Halden’s SUE: `0.04 ÷ 0.02345 = **1.71**`',
          'Dunmore’s SUE: `0.04 ÷ 0.10 = **0.40**`'
        ],
        answer: 'Same cents, very different news. Halden’s surprise is 1.71 times its usual forecast error; Dunmore’s is well within its normal noise.' } },
      { p: 'A variant called the **scaled earnings surprise** divides by the standard deviation of analysts’ current forecasts instead, so it measures the surprise against how much analysts disagree. Studies have found that shares with large positive surprises tend to keep drifting up for some weeks after the announcement, which suggests that investors react too slowly.' },
      { h3: 'Relative strength' },
      { p: '**Relative strength** compares a share’s price performance over a period with its own past performance or, more often, with a group or index. The usual method is to divide the share price by the index level at each date and set the first date to 1.00. A rising line means that the share is beating the index.' },
      { table: { caption: 'Halden’s relative strength over a year', head: ['Date', 'Halden price', 'Index', 'Price ÷ index', 'Rebased'], rows: [
        ['Start', '40.00', '1,000', '0.040000', '1.000'],
        ['After 6 months', '42.00', '1,020', '0.041176', '1.029'],
        ['After 12 months', '45.00', '1,035', '0.043478', '1.087']
      ] } },
      { p: 'Halden rose 12.5% and the index 3.5%, so its relative strength is `1.125 ÷ 1.035 = 1.087`, an 8.7% lead. The evidence broadly shows winners over the past several months continuing for a while, but patterns reversing over very short periods and over several years. The length of the window matters.' },
      { trap: 'Relative strength here is a share against a benchmark. The “relative strength index” (RSI) of chart analysis is a different tool, which compares a share’s up days with its own down days.' },
      { p: 'Most analysts use momentum as a second opinion. A share that looks cheap **and** has rising estimates or good relative strength is less likely to be a value trap, meaning a share that is cheap because the business is in decline. Momentum alone ignores value, and it can turn suddenly.' },
      { key: 'Momentum measures news and trend, not value: SUE scales an earnings surprise by its usual size, and relative strength tracks a share against a benchmark.' }
    ] },

    { id: 'screens', h: 'Stock screens and their dangers', los: [11, 2], blocks: [
      { p: 'A **stock screen** filters a large list of shares down to a short one by applying set conditions, such as a P/E below 15 and a dividend yield above 3%. It is a cheap first cut that turns thousands of names into a few worth reading about. It is where research begins, not where it ends.' },
      { worked: { title: 'Worked example: running a value screen', setup: 'Conditions: P/E of 15 or less, dividend yield of at least 3%, debt to equity of 0.60 or less, and positive EPS. The data are in the table that follows.',
        steps: [
          'P/E of 15 or less: Orla Stores, Halden, Averis, Norvane Bank and Pell Shipping pass. Tamsin Biotech’s −12 is below 15 too, so without the condition of positive EPS it would slip through',
          'Dividend yield of at least 3%: Orla Stores drops out',
          'Debt to equity of 0.60 or less: Norvane Bank drops out',
          'Left on the list: Halden, Averis and Pell Shipping'
        ],
        answer: 'Three names survive, and none is yet a buy. Pell’s P/E of 4.0 comes from record freight rates. On mid-cycle earnings it may not pass at all.' } },
      { table: { caption: 'The six shares in the screen', head: ['Share', 'P/E', 'Dividend yield', 'Debt to equity', 'Result'], rows: [
        ['Halden', '15.0', '3.3%', '0.38', 'Pass'],
        ['Averis', '14.0', '3.4%', '0.40', 'Pass'],
        ['Norvane Bank', '8.0', '5.5%', '9.00', 'Fails on debt'],
        ['Pell Shipping', '4.0', '9.0%', '0.50', 'Pass'],
        ['Tamsin Biotech', '−12.0', '0.0%', '0.10', 'Fails: loss-making'],
        ['Orla Stores', '13.0', '1.2%', '0.30', 'Fails on yield']
      ] } },
      { h3: 'The dangers' },
      { list: [
        '**One-dimensional choices.** A list of low multiples is often a list of slow-growing, risky or troubled companies. Add conditions on growth, profitability and debt.',
        '**Sector bias.** Low P/E and P/B screens fill up with banks and utilities; growth screens fill up with technology. Compare each share with its own sector to avoid one big bet. Norvane failed on a debt test that makes no sense for a bank.',
        '**You did not define the inputs.** Data vendors calculate EPS, growth and book value in their own ways, with and without one-offs. Know the definition before trusting the filter.',
        '**Qualitative facts are missing.** A screen cannot see a lost patent, a weak board or a new competitor.',
        '**Back-tests flatter.** Results on past data may suffer from survivorship bias (failed companies are missing), look-ahead bias (figures used before they were published) and data snooping (rules tried until one works).'
      ] },
      { p: 'Screens can be built for different styles. A **value** screen sets a ceiling on P/E or P/B. A **growth** screen sets a floor on EPS growth, often with a check on ROE. A **market-oriented** screen mixes both. Adding a momentum condition is common in all three.' },
      { key: 'A screen narrows the search; it does not value anything. Require positive earnings, control for growth, risk and sector, and check the vendor’s definitions.' }
    ] },

    { id: 'conclusion', h: 'Bringing the evidence together', los: [0, 11, 12], blocks: [
      { p: 'We have now valued Halden many ways. No single figure is the answer. The skill lies in knowing what each one asks, and which ones are asking the right question.' },
      { table: { caption: 'Halden at $45: every method side by side', head: ['Method', 'Benchmark used', 'Value per share', 'Verdict at $45'], rows: [
        ['Justified P/E, P/B, P/S, FCFE and yield', 'Gordon growth inputs', '39.75', 'Overvalued'],
        ['Justified EV/EBITDA', '8.33', '41.00', 'Overvalued'],
        ['Peer PEG', '2.00', '36.00', 'Overvalued'],
        ['Closest peer’s P/E', '14.0', '42.00', 'Overvalued'],
        ['Regression P/E', '16.0', '48.00', 'Undervalued'],
        ['Own five-year P/E', '16.3', '48.90', 'Undervalued'],
        ['Relative P/E to the index', '16.4', '49.20', 'Undervalued'],
        ['Peer median EV/EBITDA', '9.8', '49.80', 'Undervalued'],
        ['Peer median P/E', '17.0', '51.00', 'Undervalued']
      ] } },
      { fig: { type: 'bars', title: 'The market price of $45 sits between two camps of estimates', unit: '$', dp: 2, items: [['Peer PEG', 36], ['Justified multiples', 39.75], ['Justified EV/EBITDA', 41], ['Closest peer P/E', 42], ['Market price', 45, 'what you pay'], ['Regression P/E', 48], ['Own history', 48.9], ['Peer median EV/EBITDA', 49.8], ['Peer median P/E', 51]] } },
      { p: 'The estimates fall into two camps. The high ones use raw market averages, from faster-growing, more profitable companies or from Halden’s own past. The low ones allow for Halden’s modest growth and 12% ROE. Once fundamentals are allowed for, most of the apparent bargain disappears.' },
      { p: 'There is a second reading. The lower values assume growth of 6% for ever. If you believed your colleague’s forecast of three fast years, the share would be worth 44.25, close to the market price. The market may simply be expecting a little more than we are. A fair conclusion is that Halden is **fairly valued to slightly overvalued**.' },
      { h3: 'Choosing the right multiple' },
      { table: { caption: 'Which multiple for which company', head: ['Company', 'Good first choice', 'Why'], rows: [
        ['Stable and profitable', 'P/E, forward', 'Earnings are a fair guide to the future'],
        ['Bank or insurer', 'P/B with ROE', 'Assets are mostly financial and near market value'],
        ['Cyclical', 'P/E on normalised EPS, or P/S', 'One year’s EPS misleads'],
        ['Loss-making or young', 'EV/Sales or P/S', 'Sales are positive'],
        ['Capital-intensive, varied debt', 'EV/EBITDA, checked with EV/FCFF', 'Neutral to debt and depreciation policy'],
        ['Mature dividend payer', 'Dividend yield with P/E', 'Income is a large part of return']
      ] } },
      { tip: 'For an exam conclusion, state three things: how the multiple compares with the benchmark, how growth, risk and profitability compare, and therefore whether the gap is deserved. A verdict that skips the middle step usually matches a wrong option.' },
      { key: 'Compare several multiples, explain every gap with growth, risk and profitability, and call a share cheap only when the gap is still there after that.' }
    ] }
  ],
  recap: [
    'A multiple is judged either against similar shares (comparables, a relative verdict) or against what a valuation model supports (a justified multiple, an absolute verdict).',
    'Use diluted, underlying EPS: remove one-off items after tax, but keep costs that keep coming back.',
    'For cyclical companies normalise EPS with the average over a full cycle, or with average ROE × current book value per share.',
    'Earnings yield is the P/E upside down and ranks shares correctly even when earnings are negative.',
    'The justified forward P/E is the payout ratio over `r − g`; the trailing version is higher by `(1 + g)`.',
    'The PEG ratio adjusts for growth but assumes a straight line and ignores both risk and how long growth lasts.',
    'Terminal value can be a multiple × forecast earnings at the horizon; choose a multiple that fits the mature company.',
    'P/B depends on ROE against the required return, and P/S depends on the net margin, so compare each beside its driver.',
    'Of the cash flow measures, FCFE is closest to theory, CFO is practical, earnings plus D&A is rough, and EBITDA belongs with enterprise value.',
    'A dividend yield below its justified level means overvalued, the reverse of a price multiple.',
    'EV/EBITDA removes the effect of debt and depreciation policy, but it ignores working capital and capital spending.',
    'Across countries, adjust the accounting first, then allow for inflation, growth, interest rates and risk.',
    'The weighted harmonic mean gives the true multiple of a portfolio; the median is safest for small groups with outliers.',
    'Momentum indicators and stock screens help to choose what to study; they do not value a share.'
  ],
  formulas: [
    ['Trailing and forward P/E', 'Trailing P/E = P₀ ÷ E₀; Forward P/E = P₀ ÷ E₁'],
    ['Net new shares, treasury stock method', 'Net new shares = N − N × X ÷ P'],
    ['Normalised EPS, average ROE method', 'Normalised EPS = Average ROE × BVPS₀'],
    ['Earnings yield', 'Earnings yield = E ÷ P'],
    ['Justified forward P/E', 'P₀ ÷ E₁ = (1 − b) ÷ (r − g)'],
    ['Justified trailing P/E', 'P₀ ÷ E₀ = ((1 − b) × (1 + g)) ÷ (r − g)'],
    ['Justified P/E with inflation', 'P₀ ÷ E₁ = 1 ÷ (ρ + (1 − λ) × I)'],
    ['Yardeni model', 'E₁ ÷ P₀ = CBY − b × LTEG'],
    ['PEG ratio', 'PEG = (P₀ ÷ E₀) ÷ (g × 100)'],
    ['Terminal value from a trailing P/E', 'V_n = (P₀ ÷ E₀) × E_n'],
    ['Justified P/B', 'P₀ ÷ B₀ = (ROE − g) ÷ (r − g)'],
    ['Justified P/S', 'P₀ ÷ S₀ = (E₀ ÷ S₀) × ((1 − b) × (1 + g)) ÷ (r − g)'],
    ['Free cash flow to equity', 'FCFE = CFO − FCInv + Net borrowing'],
    ['Justified dividend yield', 'D₀ ÷ P₀ = (r − g) ÷ (1 + g); D₁ ÷ P₀ = r − g'],
    ['Enterprise value', 'EV = Common equity + Preferred equity + Non-controlling interest + Debt − Cash'],
    ['Firm value for a justified EV multiple', 'EV = FCFF₁ ÷ (WACC − g)'],
    ['Harmonic mean', 'Harmonic mean = n ÷ (Σ_(i=1)^n (1 ÷ X_i))'],
    ['Weighted harmonic mean', 'Weighted harmonic mean = 1 ÷ (Σ_(i=1)^n (w_i ÷ X_i))'],
    ['Standardised unexpected earnings', 'SUE_t = (EPS_t − E(EPS_t)) ÷ σ(EPS_t − E(EPS_t))']
  ],
  glossary: [
    ['Price multiple', 'Share price divided by a per-share figure such as earnings, book value, sales or cash flow.'],
    ['Method of comparables', 'Judging a share by comparing its multiple with that of similar shares, a wider group or its own past.'],
    ['Law of one price', 'The principle that identical assets should sell for the same price.'],
    ['Justified multiple', 'The multiple that a share deserves given forecasts of its fundamentals.'],
    ['Trailing P/E', 'Price divided by EPS over the last four quarters.'],
    ['Forward P/E', 'Price divided by expected EPS for the next year.'],
    ['Underlying earnings', 'Earnings with non-recurring items removed.'],
    ['Normalised EPS', 'An estimate of EPS in mid-cycle conditions.'],
    ['Molodovsky effect', 'Cyclical shares showing high P/Es when earnings are low and low P/Es when earnings are high.'],
    ['Earnings yield', 'EPS divided by price, the reciprocal of the P/E.'],
    ['PEG ratio', 'P/E divided by expected earnings growth in percent.'],
    ['Relative P/E', 'A company’s P/E divided by the P/E of the market index.'],
    ['Terminal value', 'The value at the end of the forecast years of everything that comes after them.'],
    ['Tangible book value', 'Common equity less goodwill and, often, other acquired intangibles.'],
    ['Enterprise value', 'Market value of all capital in a company, less cash and short-term investments.'],
    ['EBITDA', 'Earnings before interest, taxes, depreciation and amortisation.'],
    ['Total invested capital', 'Enterprise value without the deduction for cash.'],
    ['Harmonic mean', 'The reciprocal of the average of the reciprocals, which gives less weight to very high values.'],
    ['Standardised unexpected earnings', 'The earnings surprise divided by the standard deviation of past surprises.'],
    ['Relative strength', 'A share’s price performance compared with a benchmark or with its own past.'],
    ['Stock screen', 'A set of conditions used to filter a long list of shares.'],
    ['Value trap', 'A share that looks cheap on multiples because the business is in decline.']
  ],
  checks: [
    ['0.12*2650/100', '3.18'], ['45/3.18', '14.15'], ['4.10+1.25-0.95', '4.40'], ['66/(4.10+1.25-0.95)', '15.0'], ['0.75*4.8+0.25*5.4', '4.95'], ['66/(0.75*4.8+0.25*5.4)', '13.33'], ['66/4.8', '13.75'],
    ['45/2.7', '16.67'], ['270+60*0.75-20*0.75', '300'], ['45/((270+45-15)/100)', '15.0'],
    ['90/50', '1.80'], ['20/(90/50)', '11.11'], ['50+10-10*12/20', '54'], ['90/54', '1.6667'], ['20*54/90', '12.0'],
    ['35/1.68', '20.83'], ['(2.4+3.3+3.84+2+0.78+1.68)/6', '2.33'], ['35*6/(2.4+3.3+3.84+2+0.78+1.68)', '15.0'], ['(2.4/20+3.3/22+3.84/24+2/25+0.78/26+1.68/28)/6*28', '2.80'], ['35/((2.4/20+3.3/22+3.84/24+2/25+0.78/26+1.68/28)/6*28)', '12.5'], ['(28/20-1)*100', '40'],
    ['100*3/45', '6.67'], ['40/0.1', '400.0'], ['-0.5/40*100', '−1.25'], ['40/-0.5', '−80.0'], ['-8/40*100', '−20.00'],
    ['0.5/0.04', '12.5'], ['0.5*1.06/0.04', '13.25'], ['1.59/(0.10-0.06)', '39.75'], ['(45/39.75-1)*100', '13.2'], ['0.5/(0.09-0.06)', '16.67'], ['0.5/(0.09-0.07)', '25.00'], ['0.5/(0.11-0.05)', '8.33'], ['0.5/(0.10-0.02)', '6.25'], ['0.6*12', '7.2'], ['0.4/(0.10-0.6*0.12)', '14.29'], ['0.4/(0.10-0.6*0.10)', '10.0'], ['12.5*3', '37.50'],
    ['9.2+7*0.5+1.1*6-3*1.1', '16.0'], ['(9.2+7*0.5+1.1*6-3*1.1)*3', '48.00'], ['(15/16-1)*100', '−6.25'],
    ['17*3', '51.00'], ['(15/17-1)*100', '−11.8'], ['14*3', '42.00'], ['14/6', '2.33'], ['17/8.5', '2.00'], ['15/6', '2.50'], ['2*6*3', '36.00'], ['0.5/0.08/2', '3.13'], ['0.5/0.02/8', '3.13'],
    ['0.82*20', '16.4'], ['0.82*20*3', '49.20'], ['1/(0.058-0.1*0.08)', '20.0'], ['(17+16.2+15.6+16.8+15.9)/5', '16.3'], ['(17+16.2+15.6+16.8+15.9)/5*3', '48.90'], ['1/(0.06+0.25*0.02)', '15.38'], ['1/(0.06+0.25*0.04)', '14.29'], ['1/0.06', '16.67'], ['1/(0.06+0.75*0.04)', '11.11'],
    ['3*1.1**3', '3.993'], ['3*1.1**2', '3.63'], ['3*1.1**3/2', '1.9965'], ['13.25*3*1.1**3', '52.91'], ['3*1.1**3/2*1.06', '2.1163'], ['3*1.1**3/2*1.06/0.04', '52.91'], ['1.65/1.1+1.815/1.21+1.9965/1.331+13.25*3', '44.25'], ['4.5+14*3', '46.50'], ['4.5+17*3', '55.50'],
    ['4500/2650', '1.70'], ['4500/(2650+90-40)', '1.67'], ['4500/(2650+90-40-700)', '2.25'], ['(0.12-0.06)/(0.10-0.06)', '1.50'], ['1.5*26.5', '39.75'], ['2.6*26.5', '68.90'],
    ['4500/3000', '1.50'], ['200/50', '4.00'], ['200/500', '0.40'], ['0.1*13.25', '1.325'], ['0.12*0.5*1.072/(0.10-0.072)', '2.30'], ['(0.12*0.5*1.072/(0.10-0.072)/1.325-1)*100', '73'],
    ['4500/440', '10.23'], ['4500/390', '11.54'], ['4500/(390-310+70)', '30.00'], ['4500/600', '7.50'], ['39.75/1.5', '26.5'], ['39.75/3.9', '10.19'],
    ['1.5/45*100', '3.33'], ['4*0.39/45*100', '3.47'], ['1.59/45*100', '3.53'], ['0.04/1.06*100', '3.77'],
    ['300+5+4+103+48', '460'], ['(600-140-48)*0.25', '103'], ['300+5+4+103+48+140', '600'], ['4500+80+70+1000-250', '5,400'], ['5400/600', '9.0'], ['9.8*600', '5,880'], ['(9.8*600-1000-80-70+250)/100', '49.80'], ['(49.8/45-1)*100', '11'], ['800/60', '13.33'], ['(100-20-20)*0.75', '45'], ['400/45', '8.89'],
    ['460*0.75+140-310-50', '125'], ['125*1.06', '132.5'], ['132.5/0.0265', '5,000'], ['5000/600', '8.33'], ['(5000-900)/100', '41.00'], ['5400/460', '11.74'], ['5400/125', '43.20'], ['5400/3000', '1.80'], ['5400/3550', '1.52'], ['2650+80+70+1000-250', '3,550'], ['460*0.75/3550*100', '9.72'], ['5400+250', '5,650'], ['5650/600', '9.42'],
    ['88/5', '17.6'], ['5-(1.2-0.4)*0.75', '4.40'], ['88/(5-(1.2-0.4)*0.75)', '20.0'],
    ['1000/50', '20.0'], ['1/(0.6/15+0.4/40)', '20.0'], ['2/(1/15+1/40)', '21.82'], ['1/15+1/40', '0.091667'], ['0.6*15+0.4*40', '25.0'], ['55/2', '27.5'], ['(14+16+18+17+20+90)/6', '29.17'], ['1/14+1/16+1/18+1/17+1/20+1/90', '0.309419'], ['6/(1/14+1/16+1/18+1/17+1/20+1/90)', '19.39'], ['(14+16+18+17+20+2)/6', '14.5'], ['1/14+1/16+1/18+1/17+1/20+1/2', '0.798308'], ['6/(1/14+1/16+1/18+1/17+1/20+1/2)', '7.52'],
    ['Math.sqrt(0.0022/4)', '0.02345'], ['0.04/Math.sqrt(((0.02-0.01)**2+(-0.01-0.01)**2+(0.03-0.01)**2+(-0.02-0.01)**2+(0.03-0.01)**2)/4)', '1.71'], ['0.04/0.1', '0.40'], ['0.04/0.8*100', '5.0'], ['42/1020', '0.041176'], ['45/1035', '0.043478'], ['42/1020/0.04', '1.029'], ['1.125/1.035', '1.087'], ['1000/2650', '0.38']
  ]
});
