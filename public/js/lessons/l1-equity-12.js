/* Level I Equity Investments, Learning Module 12: The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models.
   Original teaching text written for this site. */
LESSON('r1-equity-12', {
  minutes: 85,
  why: 'Every valuation of a share needs one number that no company reports: the return its shareholders require. This chapter shows how to estimate it. You start with the kind of risk that investors are paid for, turn it into a required return with the CAPM, estimate the inputs with the market model, and then widen the picture to several sources of risk with arbitrage pricing theory and the Fama-French and Carhart models.',
  before: ['r1-quant-08', 'r1-quant-10', 'r1-equity-06'],
  outcomes: [
    'Explain how the CAPM and the market model are used to estimate the return that shareholders require from a company',
    'Describe arbitrage pricing theory and explain why models with several factors matter in equity investing'
  ],
  /* the path through the chapter: each part says why it comes where it does */
  parts: [
    { from: 'required-return', h: 'Find the risk that is paid for', why: 'A required return is a reward for risk, so first settle which risk earns a reward and how to measure it.' },
    { from: 'capm', h: 'Put a price on that risk', why: 'With beta in hand, the CAPM turns it into a required return, and its inputs can be chosen.' },
    { from: 'market-model', h: 'Estimate it from real returns', why: 'The CAPM needs a beta from somewhere, and the market model is how analysts get it from data.' },
    { from: 'using-it', h: 'Use it, and know its limits', why: 'Now the number can drive decisions, and you can judge how far to trust it.' },
    { from: 'factor-models', h: 'Go beyond one factor', why: 'The main weakness of the CAPM is that it sees a single source of risk, so the chapter ends with models that see several.' }
  ],
  sections: [
    { id: 'required-return', h: 'The return shareholders require', q: 'How much return is enough to make a share worth owning?',
      link: 'A value for a share is only as good as the return used to discount its cash flows, so we begin with that number and why it matters so much.',
      los: [0], blocks: [
      { h3: 'The idea: a price for lending your money to a risk' },
      { p: 'Suppose a friend asks for $1,000 for a year. If a government bill pays 3% for certain, you would not hand the money to a risky venture for 3%. You would ask for more. The least you would accept, given the risk, is your **required return**.' },
      { eg: 'A taxi driver charges one fare on a clear day and more on an icy night. The extra is not greed. It is what it takes to get the driver on the road. A required return works the same way: a base rate, plus extra for the ice.' },
      { def: ['Required return on equity', 'The lowest expected return that investors will accept for holding a company’s shares, given their risk. Seen from the company’s side, the same number is its **cost of equity**.'] },
      { h3: 'Three returns that sound alike' },
      { p: 'Three words describe returns in this chapter, and exam questions swap them on purpose. The **required return** is what you should be paid for the risk. The **expected return** is what you forecast you will be paid, given today’s price. The **realised return** is what actually arrived, known only afterwards.' },
      { p: 'If a share is fairly priced, the expected return equals the required return. If you expect more than you require, the share looks cheap. If you expect less, it looks expensive.' },
      { h3: 'Why the number matters: value is very sensitive to it' },
      { p: 'The chapter on discounted cash flow and growth models gave the constant growth formula: value is next year’s dividend divided by the required return minus growth, `V₀ = D₁ ÷ (r − g)`. Our running company, **Brackenridge Hotels**, will pay a dividend of $2.30 next year, growing at 5% a year. Watch what one point of required return does.' },
      { worked: { title: 'Worked example: the same dividends at two required returns', setup: 'Brackenridge Hotels: next year’s dividend $2.30, growth 5% a year. Value the share with a required return of 9%, then 10%.',
        steps: [
          'At 9%: `V₀ = 2.30 ÷ (0.09 − 0.05) = 2.30 ÷ 0.04 = **57.50**`',
          'At 10%: `V₀ = 2.30 ÷ (0.10 − 0.05) = 2.30 ÷ 0.05 = **46.00**`',
          'Change in value: `46.00 ÷ 57.50 − 1 = **−20.0%**`'
        ],
        answer: 'Nothing about the company changed. One extra point of required return removed a fifth of its value. That is why the rest of this chapter spends so much care on one percentage.' } },
      { fig: { type: 'line', title: 'Value of one Brackenridge share falls quickly as the required return rises', x: 'Required return (%)', y: 'Value per share ($)', series: [{ name: 'Value of the share', pts: [[8, 76.67], [9, 57.50], [10, 46.00], [11, 38.33], [12, 32.86]] }], note: 'Dividend of $2.30 next year, growing at 5% a year.' } },
      { h3: 'The two pieces of every required return' },
      { p: 'Any required return has two pieces: the **risk-free rate**, paid for waiting, and a **risk premium**, paid for bearing risk. The risk-free rate can be read from the market. All the difficulty sits in the premium. How much risk does Brackenridge carry, and what does the market pay for each unit of it?' },
      { trap: '"Required" and "expected" are equal only when the share is fairly priced. A question that gives both is asking you to compare them, not to choose either one.' },
      { key: 'The required return on equity is the risk-free rate plus a premium for risk, and small changes in it move the value of a share a great deal.' }
    ] },

    { id: 'two-risks', h: 'Two kinds of risk, and only one is paid for', q: 'Which risks does the market reward you for taking?',
      link: 'The premium pays for risk. But some risk can be removed for free, so before measuring anything we must know which part counts.',
      los: [0], blocks: [
      { h3: 'Two kinds of bad news' },
      { p: 'Bad news for Brackenridge Hotels comes in two kinds. One kind hits nearly every company: a recession, a jump in interest rates, a pandemic. The other hits Brackenridge alone: a kitchen fire, a failed booking system, a chief executive who resigns.' },
      { eg: 'Think of a street of shops. A power cut in the whole city closes them all: that is the first kind. A burst pipe closes only one, and its customers walk to the shop next door. If you own a small slice of every shop, the burst pipe hardly matters to you, but the power cut still does.' },
      { def: ['Systematic risk', 'Risk from forces that affect the whole market. It cannot be removed by holding more shares. Also called market risk or non-diversifiable risk.'] },
      { def: ['Nonsystematic risk', 'Risk that belongs to one company or one small group of companies. It largely cancels out in a well-spread portfolio. Also called company-specific, idiosyncratic or diversifiable risk.'] },
      { h3: 'Why only systematic risk earns a premium' },
      { p: 'Picture two investors looking at the same share. Ana holds only that share and feels all of its risk. Ben holds hundreds of shares and feels only its systematic part. If the price were low enough to pay Ana for both kinds, Ben would see a bargain and buy, and buyers like Ben would push the price up. They would stop only when the expected return covered systematic risk alone.' },
      { p: 'So Ana is left carrying a risk that nobody pays her for. The market does not reward risk as such. It rewards risk that **cannot be diversified away**.' },
      { p: 'The chapter on the return and risk of a portfolio showed the same thing in numbers: as shares are added, risk falls quickly at first and then settles at a floor. The part above the floor is nonsystematic. The floor is systematic.' },
      { fig: { type: 'sides', title: 'Total risk splits into a part you are paid for and a part you are not', left: ['Systematic risk', ['Recessions, interest rates, inflation, wars', 'Stays however many shares you own', 'Earns a risk premium']], right: ['Nonsystematic risk', ['Fires, lawsuits, product failures, resignations', 'Fades as you add shares', 'Earns no risk premium']] } },
      { trap: '"Higher total risk means a higher expected return" is false. A share can be very volatile and still have a low required return, if most of its ups and downs are its own. Look for the word **systematic**.' },
      { tip: 'Total risk = systematic risk + nonsystematic risk. This adds up for **variances**, not for standard deviations.' },
      { key: 'Investors are paid for systematic risk only, because nonsystematic risk can be diversified away at almost no cost.' }
    ] },

    { id: 'beta', h: 'Beta: measuring systematic risk', q: 'How strongly does this share move when the whole market moves?',
      link: 'Only the risk shared with the market is paid for. So the next step is a number that measures exactly that share and ignores the rest.',
      los: [0], blocks: [
      { h3: 'The idea: how much the share joins in' },
      { p: 'If the market rises 10%, does Brackenridge tend to rise 5%, 10% or 15%? That typical response is its **beta**, written `β`. It says how much of the market’s movement a share takes part in.' },
      { eg: 'Imagine boats tied to the same floating dock. When the tide lifts the dock by 1 metre, a boat on a loose, springy rope may swing by more than a metre, and one held tight by less. Beta measures the swing that comes from the tide. Waves made by the boat’s own engine are not counted.' },
      { h3: 'Building the formula' },
      { p: 'We need the part of the share’s movement that is shared with the market. That is what **covariance** measures. We then divide by the market’s own variance, so that the market itself scores exactly 1.' },
      { formula: 'β_i = Cov(R_i, R_M) ÷ σ_M²', name: 'Beta from covariance', vars: [['β_i', 'beta of share i'], ['Cov(R_i, R_M)', 'covariance of the share’s return with the market’s return'], ['σ_M²', 'variance of the market’s return']] },
      { p: 'Often you are given the correlation instead. Correlation and covariance are linked by `Cov(R_i, R_M) = ρ_(i,M) × σ_i × σ_M`. Put that into the formula and one `σ_M` cancels.' },
      { formula: 'β_i = ρ_(i,M) × (σ_i ÷ σ_M)', name: 'Beta from correlation', vars: [['ρ_(i,M)', 'correlation of the share with the market'], ['σ_i', 'standard deviation of the share’s return'], ['σ_M', 'standard deviation of the market’s return']], where: 'Read it as "how closely it follows the market" times "how large its moves are next to the market’s".' },
      { h3: 'Three companies' },
      { p: 'The market’s standard deviation is 16%. We will follow three invented shares through the chapter: a hotel group, a water and power utility, and a gold explorer.' },
      { worked: { title: 'Worked example: Brackenridge’s beta, both ways', setup: 'Brackenridge has a standard deviation of 30% and a correlation of 0.72 with the market. The covariance with the market is 0.03456.',
        steps: [
          'Market variance in decimals: `0.16² = 0.0256`',
          'From covariance: `β = 0.03456 ÷ 0.0256 = **1.35**`',
          'From correlation: `β = 0.72 × (30 ÷ 16) = 0.72 × 1.875 = **1.35**`'
        ],
        answer: 'When the market moves by 1%, Brackenridge tends to move by about 1.35% in the same direction. Hotels feel a recession more than most, so a beta above 1 makes sense.' } },
      { table: { caption: 'The three shares of this chapter (market standard deviation 16%)', head: ['Share', 'Standard deviation', 'Correlation with market', 'Beta'], rows: [
        ['Brackenridge Hotels', '30%', '0.72', '`0.72 × 30 ÷ 16 = 1.35`'],
        ['Fenwater Utilities', '20%', '0.48', '`0.48 × 20 ÷ 16 = 0.60`'],
        ['Galloway Gold', '45%', '0.16', '`0.16 × 45 ÷ 16 = 0.45`']
      ] } },
      { p: 'Look at Galloway Gold. It is the most volatile of the three, yet it has the lowest beta. Its price jumps when a drill finds gold or fails to, and that has little to do with the economy. A diversified investor barely feels those jumps.' },
      { h3: 'Reading a beta' },
      { list: [
        '**Beta of 1:** the market itself, or a share with the same systematic risk as the market.',
        '**Beta above 1:** more systematic risk than the market. Common for travel, luxury goods, cars and building firms.',
        '**Beta between 0 and 1:** less. Common for utilities, food and basic medicines, which people buy in good times and bad.',
        '**Beta of 0:** no straight-line link with the market. The risk-free asset has a beta of 0.',
        '**Negative beta:** tends to move against the market. Rare in ordinary shares, and it acts like insurance.'
      ] },
      { h3: 'How much of the risk is systematic?' },
      { p: 'Beta also splits a share’s variance into the two kinds of risk. The part that comes from the market is beta squared times the market’s variance.' },
      { formula: 'σ_i² = β_i² × σ_M² + σ_(ε,i)²', name: 'Total variance split in two', vars: [['β_i² × σ_M²', 'systematic variance'], ['σ_(ε,i)²', 'nonsystematic variance, the variance of the company’s own surprises']] },
      { worked: { title: 'Worked example: splitting the risk of the hotels and the gold explorer', setup: 'Work in squared percentage points. The market’s variance is `16² = 256`.',
        steps: [
          'Brackenridge, total variance: `30² = 900`',
          'Brackenridge, systematic: `1.35² × 256 = 466.56`, which is `466.56 ÷ 900 = **51.8%**` of the total',
          'Galloway, total variance: `45² = 2,025`',
          'Galloway, systematic: `0.45² × 256 = 51.84`, which is `51.84 ÷ 2,025 = **2.6%**` of the total'
        ],
        answer: 'About half of the hotel group’s risk is market risk. Nearly all of the gold explorer’s risk is its own, so nearly all of it goes unpaid.' } },
      { tip: 'The systematic share is simply the correlation squared: `0.72² = 0.518` and `0.16² = 0.0256`. Use that when a question gives you the correlation.' },
      { h3: 'The beta of a portfolio' },
      { p: 'Betas combine in the simplest way possible: a portfolio’s beta is the **weighted average** of its holdings’ betas. Half in Brackenridge and half in Fenwater gives `0.5 × 1.35 + 0.5 × 0.60 = 0.975`. Standard deviations do not average like this, but betas do.' },
      { trap: 'Divide by the **market’s** variance, never by the share’s own. And check the units: a covariance of 0.03456 goes with a variance of 0.0256, not with a standard deviation of 0.16.' },
      { key: 'Beta is covariance with the market divided by the market’s variance; it measures systematic risk alone, so a very volatile share can have a low beta.' }
    ] },

    { id: 'capm', h: 'The CAPM: turning beta into a required return', q: 'What return should a share with this beta pay?',
      link: 'You can now measure the risk that earns a reward. What is missing is the size of the reward, and a simple recipe with two ingredients gives it.',
      los: [0], blocks: [
      { h3: 'Build the same beta yourself' },
      { p: 'Here is a neat way to see what a beta of 0.60 should pay. The risk-free rate is 3% and the market is expected to return 8%. Put 60% of your money in a market index fund and 40% in risk-free bills. The market has a beta of 1 and bills have a beta of 0, so your mix has a beta of `0.60 × 1 + 0.40 × 0 = 0.60`.' },
      { worked: { title: 'Worked example: home-made betas and what they earn', setup: 'Risk-free rate 3%, expected market return 8%. Build a beta of 0.60, then a beta of 1.35.',
        steps: [
          'Beta 0.60, with 60% in the market and 40% in bills: `0.60 × 8% + 0.40 × 3% = 4.8% + 1.2% = **6.0%**`',
          'Beta 1.35 means investing 135% of your money: borrow 35% at the risk-free rate and put it all in the market',
          'Return on the market part: `1.35 × 8% = 10.80%`',
          'Interest on the loan: `0.35 × 3% = 1.05%`',
          'Return on the mix: `10.80% − 1.05% = **9.75%**`'
        ],
        answer: 'Anyone can expect to earn 6.0% with a beta of 0.60 and 9.75% with a beta of 1.35, using nothing but an index fund and the risk-free rate. No share with the same beta should be accepted for less.' } },
      { h3: 'The same steps as one equation' },
      { p: 'In both cases the answer is the risk-free rate, plus beta times the market’s extra return. That extra return, `8% − 3% = 5%`, is the **market risk premium** (also called the equity risk premium when the market is a share index). Written for any share, this is the **capital asset pricing model**, or **CAPM**.' },
      { formula: 'E(R_i) = R_f + β_i × (E(R_M) − R_f)', name: 'Capital asset pricing model (CAPM)', vars: [['E(R_i)', 'expected return on share i when it is fairly priced: its required return'], ['R_f', 'risk-free rate, the pay for waiting'], ['β_i', 'beta, the amount of systematic risk'], ['E(R_M) − R_f', 'market risk premium, the pay for each unit of beta']] },
      { worked: { title: 'Worked example: required returns for the three shares', setup: 'Risk-free rate 3%, market risk premium 5%.',
        steps: [
          'Brackenridge Hotels: `3% + 1.35 × 5% = 3% + 6.75% = **9.75%**`',
          'Fenwater Utilities: `3% + 0.60 × 5% = 3% + 3.00% = **6.00%**`',
          'Galloway Gold: `3% + 0.45 × 5% = 3% + 2.25% = **5.25%**`'
        ],
        answer: 'The gold explorer has the largest standard deviation and the smallest required return. That is the whole message of the CAPM in one line.' } },
      { h3: 'What has to be true for it to hold' },
      { p: 'Our home-made betas quietly assumed an ideal world. The CAPM states that world openly. Its main **assumptions** are these.' },
      { list: [
        '**Investors are rational and risk averse.** They want more return and less risk, and judge a portfolio by its expected return and its variance.',
        '**Markets are frictionless.** No taxes, no trading costs, no limits on short selling, and anyone can borrow or lend at the risk-free rate.',
        '**Everyone plans for the same single period.**',
        '**Everyone has the same expectations** (homogeneous expectations) about returns, variances and correlations.',
        '**Investments can be split into any size**, so you can buy a tiny part of anything.',
        '**No investor is large enough to move prices.** Each one is a price taker.'
      ] },
      { p: 'Together these mean that everybody chooses the same best mix of risky assets, which must then be the **market portfolio**: all risky assets, held in proportion to their value. If everyone holds the market, the only risk a share can add is the risk it shares with the market. That is why beta is the only risk in the equation. The full argument, with the capital market line, is in the portfolio chapters.' },
      { trap: 'Read whether you are given the market **return** or the market **risk premium**. With an 8% market return you must subtract 3% first. With a 5% premium you must not. `3% + 1.35 × 8% = 13.8%` is the wrong answer that will be waiting in the options.' },
      { key: 'The CAPM says a share’s required return is the risk-free rate plus beta times the market risk premium; nothing about the company’s own risk appears in it.' }
    ] },

    { id: 'sml', h: 'The security market line, and spotting mispriced shares', q: 'How do you see at a glance whether a share pays enough?',
      link: 'The CAPM gives one required return at a time. Draw it for every beta at once and you get a line that each share can be held up against.',
      los: [0], blocks: [
      { h3: 'The CAPM as a picture' },
      { p: 'Put beta on the horizontal axis and return on the vertical axis. Because the CAPM adds 5% for every unit of beta, it draws a straight line. It starts at the risk-free rate, 3%, where beta is 0, and passes through the market at a beta of 1 and 8%. This is the **security market line**, or **SML**.' },
      { def: ['Security market line (SML)', 'The graph of the CAPM: required return against beta. Its intercept is the risk-free rate and its slope is the market risk premium.'] },
      { h3: 'Comparing a forecast with the line' },
      { p: 'The line shows what each share **should** pay. An analyst’s forecast shows what it is **likely** to pay at today’s price. The gap between them is the analyst’s expected **alpha**.' },
      { formula: 'α_i = Expected return − Required return', tex: '\\alpha_i = \\text{Expected return}_i - \\left[ R_f + \\beta_i \\left( E(R_M) - R_f \\right) \\right]', name: 'Expected alpha against the SML', vars: [['Expected return', 'forecast from dividends and the future price, at today’s price'], ['Required return', 'the return on the SML for the share’s beta']] },
      { worked: { title: 'Worked example: three forecasts against the line', setup: 'Brackenridge trades at $40.00; the analyst expects a $2.30 dividend and a price of $42.00 in a year. Fenwater trades at $60.00, with a $2.10 dividend and $60.90 expected. Galloway trades at $12.00, pays nothing, and $12.63 is expected.',
        steps: [
          'Brackenridge expected: `(42.00 + 2.30) ÷ 40.00 − 1 = 10.75%`. Required: 9.75%. Alpha: `10.75% − 9.75% = **+1.00%**`',
          'Fenwater expected: `(60.90 + 2.10) ÷ 60.00 − 1 = 5.00%`. Required: 6.00%. Alpha: `5.00% − 6.00% = **−1.00%**`',
          'Galloway expected: `12.63 ÷ 12.00 − 1 = 5.25%`. Required: 5.25%. Alpha: `**0.00%**`'
        ],
        answer: 'Brackenridge pays more than its risk calls for, so it is undervalued: buy. Fenwater pays less, so it is overvalued: avoid or sell. Galloway is fairly priced.' } },
      { fig: { type: 'line', title: 'Brackenridge plots above the security market line and Fenwater below it', x: 'Beta', y: 'Return (%)', xTicks: [0, 0.5, 1, 1.5], series: [{ name: 'SML', pts: [[0, 3], [1, 8], [1.6, 11]] }], marks: [{ x: 1.35, y: 10.75, label: 'Brackenridge' }, { x: 0.6, y: 5, label: 'Fenwater', below: true }], note: 'The dot at beta 1 is the market: 8%. Brackenridge: beta 1.35, forecast 10.75%, line 9.75%. Fenwater: beta 0.60, forecast 5.00%, line 6.00%. Galloway would sit exactly on the line.' } },
      { h3: 'Why above the line means cheap' },
      { p: 'This feels backwards at first, because "above" sounds expensive. But the vertical axis is **return**, not price. A low price today makes the return from here high. If many investors agreed with the analyst, they would buy Brackenridge, its price would rise, its expected return would fall, and the dot would sink onto the line.' },
      { p: 'How far might the price move? Use the required return in the constant growth formula: `V₀ = 2.30 ÷ (0.0975 − 0.05) = 48.42`. The share is worth about $48.42 and costs $40.00. (The $42.00 forecast simply lets today’s price grow 5% with the dividend, so it assumes the gap has not closed within the year.) An alpha of only 1 point a year is a large gap in value when it is expected to last.' },
      { h3: 'Do not confuse the SML with the CML' },
      { p: 'The **capital market line** (CML), taught with the return and risk of a portfolio, looks similar but answers a different question.' },
      { table: { caption: 'Two lines that start at the same risk-free rate', head: ['', 'Security market line', 'Capital market line'], rows: [
        ['Risk on the axis', 'Beta: systematic risk', 'Standard deviation: total risk'],
        ['What sits on it', 'Any fairly priced share or portfolio', 'Only mixes of the market and the risk-free asset'],
        ['Slope', 'Market risk premium, `E(R_M) − R_f`', 'Market Sharpe ratio, `(E(R_M) − R_f) ÷ σ_M`']
      ] } },
      { trap: 'Above the SML = undervalued = buy. Below it = overvalued = sell. The exam often gives a price story and lets you reverse it by accident.' },
      { key: 'The SML plots required return against beta; a share whose forecast return lies above the line is undervalued, and one below it is overvalued.' }
    ] },

    { id: 'capm-inputs', h: 'Choosing the inputs', q: 'Where do the risk-free rate and the market premium come from?',
      link: 'So far the 3% and the 5% were handed to you. An analyst has to find them, and we already know how much one point is worth.',
      los: [0], blocks: [
      { h3: 'The risk-free rate' },
      { p: 'The **risk-free rate** should come from a government bond with almost no chance of default, in the **same currency** as the cash flows. Match the length too. Shares have cash flows that stretch far ahead, so analysts who value companies usually take the yield on a long-term government bond, often ten years or more, and not a three-month bill.' },
      { trap: 'If the market risk premium was measured over long-term bonds, use a long-term bond yield as the risk-free rate. Mixing a short bill rate with a premium over long bonds leaves part of the return out.' },
      { h3: 'The market risk premium: look back, or look forward' },
      { p: 'The premium cannot be read off a screen, because nobody can see what investors expect. There are two common routes. The **historical** route averages how much shares have beaten government bonds over many decades. The **forward-looking** route works out the return that today’s share prices imply, and subtracts today’s bond yield.' },
      { list: [
        '**Historical: easy to calculate, slow to change.** It depends on the years chosen, and it can be flattered by looking only at markets that survived and did well.',
        '**Forward-looking: up to date.** It depends on forecasts of growth, which can be wrong.'
      ] },
      { worked: { title: 'Worked example: a forward-looking market risk premium', setup: 'A share index is expected to pay a dividend of 2.5% of its level over the next year. Dividends are expected to grow by 5.5% a year for the long run. The long-term government bond yields 3%.',
        steps: [
          'Rearrange the constant growth formula for the return: `r = D₁ ÷ P₀ + g`',
          'Implied return on the market: `2.5% + 5.5% = 8.0%`',
          'Market risk premium: `8.0% − 3.0% = **5.0%**`'
        ],
        answer: 'At today’s prices, investors in the index are being offered 5 points a year more than on government bonds. This is the premium we use all chapter.' } },
      { h3: 'How much do the inputs matter?' },
      { p: 'Reasonable people choose premiums a point apart. A good analyst therefore shows a range. Below, everything about Brackenridge stays the same except the input named in the first column.' },
      { table: { caption: 'Brackenridge: required return and value as one input changes (dividend $2.30, growth 5%)', head: ['Change', 'Required return', 'Value per share'], rows: [
        ['Base: beta 1.35, premium 5%', '`3 + 1.35 × 5 = 9.75`%', '$48.42'],
        ['Premium 4%', '`3 + 1.35 × 4 = 8.40`%', '$67.65'],
        ['Premium 6%', '`3 + 1.35 × 6 = 11.10`%', '$37.70'],
        ['Beta 1.20', '`3 + 1.20 × 5 = 9.00`%', '$57.50'],
        ['Beta 1.50', '`3 + 1.50 × 5 = 10.50`%', '$41.82']
      ] } },
      { p: 'The premium moves every share in the market at once. The beta is the only input that belongs to the company, so that is the one an equity analyst spends the most time on.' },
      { tip: 'A change in the premium hits high-beta shares hardest, because it is multiplied by beta. One extra point of premium adds 1.35 points to Brackenridge’s required return and only 0.60 to Fenwater’s.' },
      { key: 'Use a long-term government yield in the right currency, a market premium measured over that same kind of bond, and a range of values, because the inputs are estimates.' }
    ] },

    { id: 'market-model', h: 'The market model: reading beta from past returns', q: 'How do you get a beta out of a list of past returns?',
      link: 'Of the three inputs, only beta belongs to the company, and until now we were simply given it. The market model is the tool that finds it.',
      los: [0], blocks: [
      { h3: 'From a theory to a line through dots' },
      { p: 'The CAPM is a **theory** about what returns should be. The **market model** makes no such claim. It just describes, as a straight line, how a share’s returns have moved with the market’s. Plot one dot per month, the market’s return across and the share’s return up, and draw the best-fitting line.' },
      { formula: 'R_i = α_i + β_i × R_M + ε_i', name: 'The market model', vars: [['R_i', 'return on the share in one period'], ['α_i', 'intercept: the average return when the market return is zero'], ['β_i', 'slope: the share’s beta'], ['R_M', 'return on the market index in the same period'], ['ε_i', 'the company’s own surprise in that period, zero on average']] },
      { p: 'Each piece has a meaning you already know. The term `β_i × R_M` is the systematic part of the return. The `ε_i` is the nonsystematic part. A formula like this, which says what produces a return, is called a **return-generating model**. This one has a single source of common movement, the market, so it is also called a **single-index model**.' },
      { h3: 'Finding the line' },
      { p: 'The slope that fits best is the covariance divided by the market’s variance: exactly the beta formula from before. The chapter on simple linear regression explains why, and how to test the result. Here we use a tiny sample so that you can see every number. Real work uses far more, often 60 months.' },
      { worked: { title: 'Worked example: Brackenridge’s market model from six months', setup: 'Monthly returns in percent. Market: 4, −2, 3, −3, 5, −1. Brackenridge: 7.1, −1.6, 2.7, −2.6, 7.0, −4.2.',
        steps: [
          'Average market return: `(4 − 2 + 3 − 3 + 5 − 1) ÷ 6 = 6 ÷ 6 = 1.0`',
          'Average Brackenridge return: `(7.1 − 1.6 + 2.7 − 2.6 + 7.0 − 4.2) ÷ 6 = 8.4 ÷ 6 = 1.4`',
          'Market deviations from its average: 3, −3, 2, −4, 4, −2',
          'Brackenridge deviations from its average: 5.7, −3.0, 1.3, −4.0, 5.6, −5.6',
          'Multiply in pairs and add: `17.1 + 9.0 + 2.6 + 16.0 + 22.4 + 11.2 = 78.3`',
          'Square the market deviations and add: `9 + 9 + 4 + 16 + 16 + 4 = 58`',
          'Slope: `β = 78.3 ÷ 58 = **1.35**`',
          'Intercept: `α = 1.4 − 1.35 × 1.0 = **0.05**`'
        ],
        answer: 'The fitted line is `R_i = 0.05 + 1.35 × R_M`, in percent a month. Dividing both 78.3 and 58 by 5 would give the sample covariance and variance, but the 5s cancel.' } },
      { fig: { type: 'line', title: 'Six months of returns and the market model line through them', x: 'Market return in the month (%)', y: 'Brackenridge return in the month (%)', xTicks: [-3, -1, 1, 3, 5], series: [{ name: 'Fitted line', pts: [[-3, -4], [5, 6.8]] }], marks: [{ x: 4, y: 7.1, label: '' }, { x: -2, y: -1.6, label: '' }, { x: 3, y: 2.7, label: '' }, { x: -3, y: -2.6, label: '' }, { x: 5, y: 7, label: '' }, { x: -1, y: -4.2, label: '' }], note: 'The larger marks are the six months. The slope of the line, 1.35, is beta. The gap between a mark and the line is that month’s company surprise.' } },
      { h3: 'What the line is good for' },
      { p: 'The first use is the beta itself. The second is to separate news about the market from news about the company. Put the market’s actual return into the line and you get the return that was to be expected. What is left over is the **abnormal return**.' },
      { worked: { title: 'Worked example: was it the market or the company?', setup: 'In the month Brackenridge warned that profits would be lower, the market rose 2.0% and Brackenridge fell 1.3%.',
        steps: [
          'Return the line expects: `0.05 + 1.35 × 2.0 = 2.75`, so 2.75%',
          'Abnormal return: `−1.3 − 2.75 = **−4.05**`, so −4.05%'
        ],
        answer: 'The fall of 1.3% hides how bad the news was. In a month when the market should have lifted the share by 2.75%, the warning cost holders about 4 points.' } },
      { trap: 'The market model uses **raw** returns, not returns above the risk-free rate, so its intercept is not the CAPM’s alpha. The next section shows how the two are linked.' },
      { key: 'The market model is a straight line fitted to past returns: its slope is beta, and what the line leaves unexplained is the company’s own news.' }
    ] },

    { id: 'two-routes', h: 'Two routes to a required return', q: 'Should you trust the theory or the fitted line for next year’s return?',
      link: 'The fitted line has its own intercept as well as a slope. That gives a second way to estimate a return, so we set it against the CAPM.',
      los: [0], blocks: [
      { h3: 'Same slope, different starting point' },
      { p: 'Both models multiply beta by something about the market and add a constant. The CAPM’s constant comes from **theory**: it has to be the risk-free rate, and beta multiplies the market’s premium. The market model’s constant comes from **data**: it is whatever the last few years happened to produce, and beta multiplies the market’s whole return.' },
      { formula: 'E(R_i) = α_i + β_i × E(R_M)', name: 'Expected return from the market model', vars: [['α_i', 'intercept estimated from past returns, for the same length of period'], ['β_i', 'slope estimated from past returns'], ['E(R_M)', 'expected return on the market, not the premium']] },
      { worked: { title: 'Worked example: Brackenridge by both routes', setup: 'Risk-free rate 3%, expected market return 8%, beta 1.35. The market model’s monthly intercept is 0.05%.',
        steps: [
          'Put the intercept on a yearly footing, simply: `12 × 0.05% = 0.60%`',
          'Market model: `0.60% + 1.35 × 8% = 0.60% + 10.80% = **11.40%**`',
          'CAPM: `3% + 1.35 × (8% − 3%) = **9.75%**`',
          'Gap: `11.40% − 9.75% = **1.65%**`'
        ],
        answer: 'The beta is the same. The whole gap comes from the intercept, so the question is what intercept the CAPM would have expected.' } },
      { h3: 'The intercept the CAPM would allow' },
      { p: 'Multiply out the CAPM so that it has the market model’s shape: `R_f + β × (E(R_M) − R_f) = R_f × (1 − β) + β × E(R_M)`. So if the CAPM is right, the market model’s intercept should be `R_f × (1 − β)`.' },
      { formula: 'α_i = R_f × (1 − β_i)', name: 'Market model intercept if the CAPM holds', vars: [['α_i', 'intercept of the market model'], ['R_f', 'risk-free rate for the same period'], ['β_i', 'beta of the share']] },
      { worked: { title: 'Worked example: explaining the 1.65% gap', setup: 'Use the yearly figures from the last example.',
        steps: [
          'Intercept the CAPM allows: `3% × (1 − 1.35) = 3% × (−0.35) = −1.05%`',
          'Intercept found in the data: 0.60%',
          'Difference: `0.60% − (−1.05%) = **1.65%**`'
        ],
        answer: 'Over the sample, Brackenridge earned about 1.65% a year more than its beta called for. The market model carries that good luck, or skill, into the future. The CAPM does not.' } },
      { h3: 'Which one to use' },
      { p: 'Past extra return is a weak guide to the future, and an intercept from a small sample is very uncertain. It is also odd to say that shareholders **require** more from a company because it did well lately. So the common practice is to take the **beta** from the market model and put it into the **CAPM**.' },
      { table: { caption: 'The two models next to each other', head: ['', 'CAPM', 'Market model'], rows: [
        ['What it is', 'A theory of what returns should be', 'A statistical description of what they were'],
        ['Constant', 'The risk-free rate', 'Intercept estimated from data'],
        ['Beta multiplies', 'The market risk premium', 'The market return'],
        ['Needs a risk-free rate?', 'Yes', 'No'],
        ['Best use', 'Setting the required return', 'Estimating beta and abnormal returns']
      ] } },
      { trap: 'In the market model, beta multiplies the full market **return**. In the CAPM it multiplies the **premium**. Using the premium in the market model understates the answer.' },
      { key: 'Take beta from the market model, then use it in the CAPM; the market model’s own intercept carries past luck into the forecast.' }
    ] },

    { id: 'better-beta', h: 'Getting a beta you can trust', q: 'What if the beta you calculated is not the beta you need?',
      link: 'So everything rests on the estimated beta. But it came from past data, and a required return is about the future, so we need some judgement.',
      los: [0], blocks: [
      { h3: 'Why two analysts get two betas' },
      { p: 'Beta depends on choices. Which index stands for the market? How many years? Daily, weekly or monthly returns? A longer history gives more data but may describe a company that has since changed. A shorter one is up to date but noisy. There is no single right answer, so state your choices.' },
      { eg: 'It is like judging how fast someone runs. One lap is up to date but could be a fluke. Ten years of laps average out the flukes, but the runner was younger then.' },
      { h3: 'Betas drift towards 1: the adjusted beta' },
      { p: 'Studies of shares have found that a very high beta tends to be followed by a lower one, and a very low beta by a higher one. Part of the reason is error: an unusually high estimate is probably too high. Part is real: companies grow and spread into other businesses. So many analysts pull the raw beta one third of the way towards 1.' },
      { formula: 'Adjusted β = (2 ÷ 3) × Raw β + (1 ÷ 3) × 1', name: 'Adjusted beta', vars: [['Raw β', 'the slope from the market model'], ['1', 'the beta of the market, towards which betas drift']] },
      { worked: { title: 'Worked example: adjusted beta and its effect on value', setup: 'Brackenridge’s raw beta is 1.35. Risk-free rate 3%, premium 5%, dividend $2.30 growing at 5%.',
        steps: [
          'Adjusted beta: `(2 ÷ 3) × 1.35 + (1 ÷ 3) × 1 = 0.900 + 0.333 = **1.233**`',
          'Required return: `3% + 1.2333 × 5% = **9.17%**`',
          'Value: `2.30 ÷ (0.091667 − 0.05) = **55.20**`, against $48.42 with the raw beta'
        ],
        answer: 'A sensible adjustment to one input changed the value by almost $7. That is a reason to show a range, and to be open about which beta you used.' } },
      { tip: 'Adjusted beta always lands **between** the raw beta and 1. For Fenwater, `(2 ÷ 3) × 0.60 + 1 ÷ 3 = 0.733`: up, not down.' },
      { h3: 'When the company has no price history' },
      { p: 'A private company, or one newly listed, has no useful list of returns. The usual answer is to borrow a beta from **similar listed companies**: take their average. One correction is needed. Debt makes shareholders’ returns swing more, so a company with more debt has a higher equity beta. Before using the peers’ average, analysts remove the effect of the peers’ debt and add back the effect of the company’s own. The arithmetic of that step is taught at Level II.' },
      { p: 'Ask as well whether the number makes sense. Beta comes from real things: how sensitive sales are to the economy, how much of the costs are fixed, and how much debt there is. A hotel group with a beta of 0.4 should make you check the data, not celebrate.' },
      { trap: 'If a question gives a raw beta and says "adjusted for the tendency to move towards the mean", do the two-thirds and one-third step first, and only then the CAPM.' },
      { key: 'Beta is an estimate: check its choices, consider pulling it towards 1, and use similar companies when a share has no history of its own.' }
    ] },

    { id: 'using-it', h: 'Putting the required return to work', q: 'What can you decide once you have the number?',
      link: 'You now have a required return built on a beta you can defend. Three everyday decisions are waiting for it.',
      los: [0], blocks: [
      { h3: 'Job one: value the share' },
      { p: 'The required return is the `r` in the dividend discount model and in any model that discounts cash flows **to shareholders**. We have done this already: 9.75% gives Brackenridge a value of $48.42. Inside the company, the same number is the cost of equity, one part of the weighted average cost of capital in the chapter on capital structure.' },
      { h3: 'Job two: judge a project by its own risk' },
      { p: 'A company should earn on a new project at least what its shareholders could earn elsewhere **at the same risk**. The risk that matters is the project’s, not the company’s. Think of Brackenridge as a parcel of businesses: each piece deserves its own beta.' },
      { worked: { title: 'Worked example: two projects at Brackenridge', setup: 'Assume both are paid for with equity only. Project A is a solar farm with a beta of 0.60, expected to return 7.5%. Project B is a chain of nightclubs with a beta of 1.80, expected to return 11.0%. Risk-free rate 3%, premium 5%.',
        steps: [
          'Solar farm, required: `3% + 0.60 × 5% = 6.0%`. Expected 7.5% is higher, so **accept**',
          'Nightclubs, required: `3% + 1.80 × 5% = 12.0%`. Expected 11.0% is lower, so **reject**',
          'Compare with one company-wide rate of 9.75%: it would reject the solar farm and accept the nightclubs'
        ],
        answer: 'One rate for everything gets both decisions wrong. It turns away good safe projects and lets in poor risky ones, and over time the company becomes riskier without being paid for it.' } },
      { h3: 'Job three: look back and judge performance' },
      { p: 'Put the **actual** market return into the CAPM and it says what a holding of that beta should have earned. The realised return minus that benchmark is **Jensen’s alpha**.' },
      { worked: { title: 'Worked example: did Brackenridge have a good year?', setup: 'Last year the market returned 12% and bills returned 3%. Brackenridge, with a beta of 1.35, returned 14%.',
        steps: [
          'Return its beta called for: `3% + 1.35 × (12% − 3%) = 3% + 12.15% = 15.15%`',
          'Jensen’s alpha: `14% − 15.15% = **−1.15%**`'
        ],
        answer: 'It beat the market by 2 points and was still a disappointment. In a strong year, a share with this much systematic risk should have done better.' } },
      { p: 'Jensen’s alpha has three close relatives. The Sharpe ratio, already met as the slope of the capital allocation line, and M-squared both use total risk. The Treynor ratio, like Jensen’s alpha, uses beta. The chapter Portfolio Risk and Return: Part II calculates and compares all four.' },
      { trap: 'For a project, use the project’s beta. For the past, use the market’s **actual** return. For the future, use the market’s **expected** return. Pick the wrong one and the arithmetic still works, which is why the exam likes it.' },
      { key: 'The CAPM return is the discount rate for a share, the hurdle for a project of the same risk, and the yardstick for a past result.' }
    ] },

    { id: 'capm-limits', h: 'Where the CAPM falls short', q: 'Can one number really capture everything that makes a share risky?',
      link: 'The CAPM has now done a lot of work for us. Before relying on it, look honestly at what it leaves out.',
      los: [0, 1], blocks: [
      { h3: 'Limits of the theory' },
      { list: [
        '**One factor.** The only risk that counts is the market. If investors also worry about inflation, oil or how easily they can sell, the model has no place for it.',
        '**One period.** Real investors plan for many years, and the risks and rates change along the way.',
        '**An ideal world.** Taxes, trading costs, different opinions and higher borrowing rates all exist.'
      ] },
      { h3: 'Limits in practice' },
      { list: [
        '**The true market portfolio cannot be seen.** It should hold every risky asset, including homes, private firms and even people’s skills. A share index is only a stand-in. If a test of the CAPM fails, you cannot tell whether the theory or the stand-in is at fault. This point is known as Roll’s critique.',
        '**Beta is estimated with error**, and changes with the index, the period and the frequency.',
        '**It predicts returns poorly.** In studies of past returns, low-beta shares have tended to earn more than the CAPM says, and high-beta shares less. Company size and cheapness have also seemed to matter, which beta alone cannot explain.'
      ] },
      { h3: 'Why everyone still uses it' },
      { p: 'It is simple, it needs only three inputs, and the same rule applies to every company. Its central idea, that only risk you cannot diversify away earns a premium, has survived every criticism. Use it as a sensible first estimate, show a range and check it against other methods.' },
      { eg: 'A city map that shows only the main roads is wrong in a thousand small ways and still gets you across town. For the last few streets, you want a map with more detail. The rest of this chapter draws it.' },
      { tip: 'If a question asks why a **multi-factor** model may be better, the short answer is this: one market factor does not explain all the systematic differences in returns.' },
      { key: 'The CAPM is a useful first estimate, but it allows for one source of risk, needs a market portfolio nobody can observe, and has explained past returns only in part.' }
    ] },

    { id: 'factor-models', h: 'Factor models: several sources of common movement', q: 'What if a share responds to more than just "the market"?',
      link: 'The clearest gap was the single source of risk. The natural repair is to let a share respond to several, starting with a simple description of how that works.',
      los: [1], blocks: [
      { h3: 'The idea: open up "the market"' },
      { p: '"The market rose" hides the reason. Did growth surprise people? Did oil get cheaper? Did loans become easier to get? Two shares with the same market beta can react very differently to each. A **factor** is any force that moves many shares at the same time, and a **multi-factor model** gives each share a separate sensitivity to each factor.' },
      { eg: 'A household budget has more than one weak spot. One family depends on overtime pay, another on the price of petrol. "How bad is a bad month?" is a vague question. "How much do you lose if petrol rises by 10%?" is one you can plan around.' },
      { h3: 'Only surprises move prices' },
      { p: 'If everybody expected growth of 2.5% and growth is 2.5%, nothing happens to prices: it was already in them. What moves prices is the **surprise**, the actual figure minus the forecast. So the return on a share is what was expected, plus its response to each surprise, plus its own news.' },
      { formula: 'R_i = E(R_i) + b_(i,1) × F_1 + b_(i,2) × F_2 + ... + b_(i,K) × F_K + ε_i', name: 'A factor model of returns', vars: [['E(R_i)', 'return expected at the start of the period'], ['F_1', 'surprise in factor 1, and so on: actual minus forecast'], ['b_(i,1)', 'sensitivity of share i to factor 1, also called its factor beta or loading'], ['K', 'number of factors'], ['ε_i', 'the company’s own news']], where: 'With one factor, the surprise in the market’s return, this is the market model written in terms of surprises.' },
      { worked: { title: 'Worked example: explaining Brackenridge’s year with three factors', setup: 'The expected return was 8.80%. Sensitivities: economic growth 1.4, credit conditions 0.8, oil −0.5. During the year growth was 1.5% against a forecast of 2.5%, the credit factor surprised by +0.5% (borrowing became easier), and the oil factor surprised by +2.0%. The company’s own news added 1.2%.',
        steps: [
          'Growth surprise: `1.5% − 2.5% = −1.0%`. Effect: `1.4 × (−1.0%) = −1.4%`',
          'Credit effect: `0.8 × 0.5% = +0.4%`',
          'Oil effect: `−0.5 × 2.0% = −1.0%`, because dearer fuel means fewer trips',
          'All factors together: `−1.4% + 0.4% − 1.0% = −2.0%`',
          'Return: `8.80% − 2.0% + 1.2% = **8.0%**`'
        ],
        answer: 'The year ended close to plan, but for reasons that cancelled. Weak growth and dear oil took away 2 points net of easier credit, and a good company result gave back 1.2.' } },
      { h3: 'Three families of factor' },
      { table: { caption: 'Where the factors can come from', head: ['Type', 'The factors are', 'Examples'], rows: [
        ['**Macroeconomic**', 'Surprises in the economy', 'Growth, inflation, interest rates, credit conditions'],
        ['**Fundamental**', 'Features of companies that go with different returns', 'Size, value, profitability, recent price strength'],
        ['**Statistical**', 'Patterns a computer finds in past returns', 'Factor 1, factor 2: often hard to name']
      ] } },
      { p: 'Statistical factors fit the past well, but it can be hard to say what they mean, so equity investors mostly work with the first two.' },
      { trap: 'If the question says "growth was 3%, as forecast", the surprise is **zero** and the factor has no effect on the return. Always subtract the forecast first.' },
      { key: 'A multi-factor model explains a return as the expected return, plus the share’s sensitivity to each common surprise, plus the company’s own news.' }
    ] },

    { id: 'apt', h: 'Arbitrage pricing theory: a price for each factor', q: 'What return should you expect for being exposed to several risks?',
      link: 'The last example started from an expected return of 8.80% without saying where it came from. Arbitrage pricing theory supplies it.',
      los: [1], blocks: [
      { h3: 'One reward for each risk' },
      { p: 'The CAPM pays you for one thing: units of market beta. **Arbitrage pricing theory**, or **APT**, was put forward by Stephen Ross in the 1970s. It pays you for each systematic factor separately. Each factor has its own price per unit, the **factor risk premium**, written `λ` (the Greek letter lambda).' },
      { eg: 'The CAPM is a set menu with one price per head. The APT is a restaurant bill: so many of this at one price, so many of that at another, added up at the bottom.' },
      { formula: 'E(R_i) = R_f + β_(i,1) × λ_1 + β_(i,2) × λ_2 + ... + β_(i,K) × λ_K', name: 'Arbitrage pricing theory (APT)', vars: [['E(R_i)', 'expected, and so required, return on asset or portfolio i'], ['R_f', 'risk-free rate, the return with no exposure to any factor'], ['β_(i,1)', 'sensitivity of i to factor 1'], ['λ_1', 'risk premium of factor 1: extra return for one unit of sensitivity'], ['K', 'number of systematic factors']] },
      { worked: { title: 'Worked example: Brackenridge’s required return from the APT', setup: 'Risk-free rate 3%. Premiums: growth 3.5%, credit 1.5%, oil 0.6%. Sensitivities: 1.4, 0.8 and −0.5.',
        steps: [
          'Growth: `1.4 × 3.5% = 4.90%`',
          'Credit: `0.8 × 1.5% = 1.20%`',
          'Oil: `−0.5 × 0.6% = −0.30%`',
          'Required return: `3% + 4.90% + 1.20% − 0.30% = **8.80%**`'
        ],
        answer: 'Here is the 8.80% from the last section. Most of it is pay for exposure to economic growth.' } },
      { p: 'Notice the oil line. The premium on oil is positive, so holders of shares that rise with oil are paid extra. Brackenridge moves the other way, which makes it a partial hedge, so it needs to pay slightly **less**. A negative sensitivity to a factor with a positive premium lowers the required return.' },
      { h3: 'What the APT assumes' },
      { list: [
        '**A factor model describes returns.** Common factors plus company news.',
        '**There are many assets**, so investors can build well-diversified portfolios in which company news cancels out.',
        '**No arbitrage opportunities survive** among well-diversified portfolios. An **arbitrage** is a profit with no risk and no money of your own put in.'
      ] },
      { p: 'That is a much shorter list than the CAPM’s. Nobody has to hold the market portfolio, share the same forecasts or judge everything by mean and variance. It is enough that some investors jump on free profits.' },
      { h3: 'What the APT does not tell you' },
      { p: 'The price of asking for less is getting less. The theory does not say **which** factors to use, **how many** there are, or **how large** each premium is. You have to find those from data and judgement. It also holds only approximately for a single share, because it is an argument about well-diversified portfolios.' },
      { table: { caption: 'CAPM and APT compared', head: ['', 'CAPM', 'APT'], rows: [
        ['Sources of risk paid for', 'One: the market', 'Several'],
        ['Needs the market portfolio?', 'Yes', 'No'],
        ['Names the factors?', 'Yes', 'No'],
        ['Rests on', 'Everyone choosing the best portfolio', 'No free profits'],
        ['Assumptions', 'Many and strong', 'Few and weaker'],
        ['Applies to', 'Every asset', 'Well-diversified portfolios; single assets approximately']
      ] } },
      { tip: 'The CAPM can be seen as a special case of the APT with one factor, the market, whose premium `λ` is `E(R_M) − R_f`.' },
      { trap: '"The APT identifies the factors that drive returns" is a classic false statement. It says factors are priced; it never names them.' },
      { key: 'The APT sets a required return as the risk-free rate plus each factor sensitivity times that factor’s premium, resting on the absence of arbitrage, not on everyone holding the market.' }
    ] },

    { id: 'apt-arbitrage', h: 'Why the APT must hold: a free profit, step by step', q: 'What stops a portfolio from paying more than its risks deserve?',
      link: 'The APT leans on one claim: free profits do not last. It is worth seeing a free profit once, to understand how traders wipe it out.',
      los: [1], blocks: [
      { h3: 'Three portfolios, one factor' },
      { p: 'Keep it as simple as possible: one factor and three well-diversified portfolios, so company news has cancelled out.' },
      { table: { caption: 'Three well-diversified portfolios', head: ['Portfolio', 'Factor sensitivity', 'Expected return'], rows: [
        ['U', '0.5', '5%'],
        ['V', '1.5', '9%'],
        ['W', '1.0', '8%']
      ] } },
      { h3: 'First, find the going rate' },
      { p: 'U and V tell us what the market pays. Moving from U to V adds `1.5 − 0.5 = 1.0` of sensitivity and `9% − 5% = 4%` of return, so the premium is `λ = 4%`. Take the pay for risk away from U and the risk-free rate is left: `5% − 0.5 × 4% = 3%`. So a sensitivity of 1.0 should pay `3% + 1.0 × 4% = 7%`. W pays 8%. It is too generous, so it is too cheap.' },
      { h3: 'Then collect the difference' },
      { p: 'Half in U and half in V has a sensitivity of `0.5 × 0.5 + 0.5 × 1.5 = 1.0`, exactly like W, and expects `0.5 × 5% + 0.5 × 9% = 7%`. So **buy W and sell the U and V mix short**. Selling short means borrowing shares, selling them now and buying them back later. The money from the short sale pays for W.' },
      { worked: { title: 'Worked example: the arbitrage in dollars', setup: 'Sell short $50,000 of U and $50,000 of V, and buy $100,000 of W. The factor surprise turns out to be +2%, or −2%. No fees.',
        steps: [
          'Own money needed: `100,000 − 50,000 − 50,000 = 0`',
          'If the surprise is +2%: W returns `8% + 1.0 × 2% = 10%`, a gain of $10,000',
          'U returns `5% + 0.5 × 2% = 6%` and V returns `9% + 1.5 × 2% = 12%`, so the short positions cost `3,000 + 6,000 = 9,000`',
          'Profit: `10,000 − 9,000 = **1,000**`',
          'If the surprise is −2%: W returns 6%, a gain of $6,000. U returns 4% and V returns 6%, so the short positions cost `2,000 + 3,000 = 5,000`',
          'Profit: `6,000 − 5,000 = **1,000**`'
        ],
        answer: 'The profit is $1,000, which is 1% of $100,000, whatever the factor does. No money of your own, no risk, a sure gain.' } },
      { h3: 'How the opportunity disappears' },
      { fig: { type: 'flow', title: 'Arbitrage pushes the odd portfolio back into line', steps: [['W pays too much', '8% for a sensitivity that deserves 7%'], ['Traders buy W', 'and sell the U and V mix short'], ['The price of W rises', 'so its expected return falls'], ['W pays 7%', 'and the free profit is gone']] } },
      { p: 'In practice the price of U and V would also fall a little as they are sold, and trading costs leave small gaps unclosed. But the direction is clear. Portfolios with the same factor sensitivities must offer the same expected return.' },
      { trap: 'Buy the portfolio whose expected return is too **high** for its sensitivity, because high expected return means low price. Sell short the one that pays too little.' },
      { key: 'If two well-diversified portfolios have the same factor sensitivities but different expected returns, buying the higher and shorting the lower earns a riskless profit, and that trading closes the gap.' }
    ] },

    { id: 'fama-french', h: 'The Fama-French and Carhart models', q: 'Which factors do equity investors actually use?',
      link: 'The APT proves that several factors can be priced but refuses to name them. Researchers filled in the names by looking at which shares had earned more.',
      los: [1], blocks: [
      { h3: 'What the data showed' },
      { p: 'Eugene Fama and Kenneth French studied decades of share returns. Beta alone did not explain them well. Two groups had tended to earn more than the CAPM said: shares of **small** companies, and **value** shares, whose price is low compared with their accounting (book) value. So in the early 1990s they added two factors to the market.' },
      { list: [
        '**Market, `R_M − R_f`:** the market return minus the risk-free rate, as in the CAPM.',
        '**SMB, small minus big:** the return on small companies minus the return on large ones.',
        '**HML, high minus low:** the return on shares with a high book-to-market ratio (value) minus those with a low one (growth).'
      ] },
      { p: 'Mark Carhart later added a fourth, because shares that had done well over the past year tended to keep doing well for a while. This pattern is called **momentum**.' },
      { list: [
        '**WML, winners minus losers:** the return on recent winners minus recent losers. Some texts call it UMD (up minus down) or MOM.'
      ] },
      { h3: 'Reading a "minus" factor' },
      { p: 'Each extra factor is the return on a **long-short portfolio**: buy one group and sell the other short. If small companies return 11% and large ones 9%, then `SMB = 11% − 9% = 2%`. If value returns 12% and growth 9%, `HML = 12% − 9% = 3%`. If recent winners return 13% and losers 9%, `WML = 13% − 9% = 4%`. The average over time is used as the factor’s premium. We use these three as our premiums.' },
      { formula: 'E(R_i) = R_f + β_(i,MKT) × (E(R_M) − R_f) + β_(i,SMB) × SMB + β_(i,HML) × HML', tex: 'E(R_i) = R_f + \\beta_{i,MKT} \\left[ E(R_M) - R_f \\right] + \\beta_{i,SMB} \\, SMB + \\beta_{i,HML} \\, HML', name: 'Fama-French three-factor model', vars: [['β_(i,SMB)', 'sensitivity to size: positive if the share behaves like a small company'], ['β_(i,HML)', 'sensitivity to value: positive if it behaves like a value share, negative if like a growth share'], ['SMB', 'expected premium on the size factor'], ['HML', 'expected premium on the value factor']] },
      { formula: 'E(R_i) = R_f + β_(i,MKT) × (E(R_M) − R_f) + β_(i,SMB) × SMB + β_(i,HML) × HML + β_(i,WML) × WML', tex: '\\begin{aligned} E(R_i) = R_f &+ \\beta_{i,MKT} \\left[ E(R_M) - R_f \\right] + \\beta_{i,SMB} \\, SMB \\\\ &+ \\beta_{i,HML} \\, HML + \\beta_{i,WML} \\, WML \\end{aligned}', name: 'Carhart four-factor model', vars: [['β_(i,WML)', 'sensitivity to momentum: positive if it behaves like recent winners'], ['WML', 'expected premium on the momentum factor']] },
      { h3: 'A required return from four factors' },
      { worked: { title: 'Worked example: Brackenridge with three factors, then four', setup: 'Risk-free rate 3%. Premiums: market 5%, SMB 2%, HML 3%, WML 4%. Brackenridge’s sensitivities: market 1.10, SMB 0.60, HML 0.40, WML −0.25. For simplicity, keep the first three the same when WML is added.',
        steps: [
          'Market: `1.10 × 5% = 5.50%`',
          'Size: `0.60 × 2% = 1.20%`. Brackenridge is a smaller company, so it behaves like one',
          'Value: `0.40 × 3% = 1.20%`. Its price is low next to its hotels’ book value',
          'Three-factor required return: `3% + 5.50% + 1.20% + 1.20% = **10.90%**`',
          'Momentum: `−0.25 × 4% = −1.00%`. It has lately behaved like the losers',
          'Four-factor required return: `10.90% − 1.00% = **9.90%**`'
        ],
        answer: 'Adding factors changed the answer in both directions. More factors do not always mean a higher required return.' } },
      { p: 'The market sensitivity here is 1.10, not the 1.35 of the market model. That is normal. Alone, the market factor had to stand in for size and value as well. Once they have their own terms, part of the movement is credited to them. In real work all the sensitivities are estimated together, in one regression with several factors, and they change each time a factor is added.' },
      { fig: { type: 'bars', title: 'Brackenridge’s required return under each model of this chapter', unit: '%', dp: 2, items: [['CAPM', 9.75], ['APT, three macro factors', 8.80], ['Fama-French, three factors', 10.90], ['Carhart, four factors', 9.90]], note: 'Four reasonable models span about 2 points. The differences come from the factors chosen and their premiums.' } },
      { h3: 'Are the extra returns a reward or a mistake?' },
      { p: 'Nobody has settled this. One view is that small and value companies carry real extra risk, for example of failing in a recession, so the premium is fair pay. Another is that investors make predictable mistakes, such as overpaying for exciting growth stories. A third is that some patterns were luck in the data. The premiums have also gone through long stretches when they were small or negative.' },
      { p: 'The search has gone on. Fama and French later proposed five factors, adding one for profitability (profitable companies minus unprofitable) and one for investment (cautious companies minus fast-growing spenders). You need to know that such extensions exist, not to calculate with them.' },
      { trap: 'HML stands for high minus low **book-to-market**. High book-to-market means a low price for the book value: that is **value**. Do not read "high" as "highly priced".' },
      { tip: 'Every name is "the group that earned more, minus the group that earned less": small minus big, high minus low, winners minus losers.' },
      { key: 'Fama-French adds size (SMB) and value (HML) to the market factor, and Carhart adds momentum (WML); each sensitivity times its premium is added to the risk-free rate.' }
    ] },

    { id: 'factor-uses', h: 'What equity investors do with factors', q: 'Why does it help to know a portfolio’s factor exposures?',
      link: 'You can now estimate a required return with several factors. Investors use the same sensitivities for something more: to see what they really own.',
      los: [1], blocks: [
      { h3: 'Use one: see where the return came from' },
      { p: 'A manager who beats the CAPM’s benchmark may have skill, or may simply have held value shares in a year when value did well. An index fund that follows value shares gives you that cheaply. A multi-factor model tells the two apart. This is called **return attribution**.' },
      { worked: { title: 'Worked example: skill, or a value tilt?', setup: 'A fund holds half Brackenridge and half Fenwater and returned 12.00% last year. Bills returned 3%, the market 7 points more than bills, SMB 1%, HML 4% and WML −2%. Fenwater’s four sensitivities are 0.70, −0.30, 0.50 and 0.10.',
        steps: [
          'CAPM view. Beta: `0.5 × 1.35 + 0.5 × 0.60 = 0.975`. Benchmark: `3% + 0.975 × 7% = 9.825%`',
          'CAPM alpha: `12.00% − 9.825% = **2.175%**`',
          'Four-factor view. Market: `0.5 × 1.10 + 0.5 × 0.70 = 0.90`',
          'Size: `0.5 × 0.60 + 0.5 × (−0.30) = 0.15`. Value: `0.5 × 0.40 + 0.5 × 0.50 = 0.45`',
          'Momentum: `0.5 × (−0.25) + 0.5 × 0.10 = −0.075`',
          'Benchmark: `3% + 0.90 × 7% + 0.15 × 1% + 0.45 × 4% + (−0.075) × (−2%) = 3% + 6.30% + 0.15% + 1.80% + 0.15% = 11.40%`',
          'Four-factor alpha: `12.00% − 11.40% = **0.60%**`'
        ],
        answer: 'The CAPM credits the manager with more than 2 points of skill. Most of it was a tilt towards value in a good year for value. Only 0.60% is left unexplained.' } },
      { fig: { type: 'bars', title: 'Where the fund’s 12.00% came from', unit: '%', dp: 2, items: [['Risk-free rate', 3.00], ['Market', 6.30], ['Size', 0.15], ['Value', 1.80], ['Momentum', 0.15], ['Unexplained (alpha)', 0.60]], note: 'The six pieces add up to 12.00%.' } },
      { h3: 'Use two: see and control the risk' },
      { p: 'A list of 60 companies in 12 industries looks diversified. If all of them are small, cheap companies, the portfolio has a hidden bet on two factors. Adding up the exposures reveals it. The manager can then keep the bet on purpose, shrink it, or **hedge** it by adding shares with the opposite exposure. In the fund above, Fenwater’s negative size sensitivity offsets part of Brackenridge’s positive one.' },
      { h3: 'Use three: build a portfolio on purpose' },
      { list: [
        '**Factor investing** (often called smart beta): tilt towards factors expected to be rewarded, such as value or momentum, using fixed rules and not opinions on single companies.',
        '**Index tracking:** match the index’s factor exposures with fewer shares, so that the portfolio moves with the index at lower cost.',
        '**Expressing a view:** an investor who expects growth to surprise on the upside can raise the portfolio’s growth sensitivity and leave the others alone.'
      ] },
      { h3: 'Use four: a fuller required return' },
      { p: 'For a company whose risk is clearly more than market risk, such as a very small one, a multi-factor estimate can capture pay for risks that the CAPM ignores. The price is more inputs, and each one must be estimated.' },
      { h3: 'The warnings that come with it' },
      { list: [
        '**Data mining.** Search hundreds of features and some will have "worked" by chance. Ask whether there is a good reason for a factor to be paid, and whether it holds in other countries and periods.',
        '**Premiums change.** A factor can disappoint for many years, and may shrink once everyone knows about it.',
        '**More inputs, more error.** Four uncertain sensitivities times four uncertain premiums is not automatically better than one of each.'
      ] },
      { trap: 'A positive CAPM alpha is not proof of skill. If the question adds that the fund holds mostly small value shares, the expected answer is that size and value exposures may explain it.' },
      { key: 'Multi-factor models show which risks an equity portfolio really takes, separate skill from factor exposure, and let investors choose their exposures, but their factors and premiums are uncertain.' }
    ] }
  ],
  recap: [
    'The required return on equity is the least investors will accept for a share’s risk; it is the discount rate for its dividends and the company’s cost of equity.',
    'Only systematic risk earns a premium, because nonsystematic risk can be diversified away.',
    'Beta is covariance with the market divided by the market’s variance, or correlation times the ratio of standard deviations.',
    'The CAPM required return is the risk-free rate plus beta times the market risk premium.',
    'A share that plots above the security market line is undervalued; one below it is overvalued.',
    'Use a long-term government yield in the right currency and a market premium measured over the same kind of bond.',
    'The market model fits a line to past returns: the slope is beta and the leftover in each period is company news.',
    'Take beta from the market model and put it into the CAPM; the market model’s intercept only reflects the past.',
    'Raw betas are often pulled one third of the way towards 1, and similar listed companies supply a beta when there is no price history.',
    'Judge a project by the project’s own beta, not the company’s.',
    'The CAPM relies on one factor and on a market portfolio that nobody can observe.',
    'The APT adds up several factor sensitivities times their premiums; it assumes no arbitrage but does not name the factors.',
    'Fama-French uses market, size and value; Carhart adds momentum.',
    'Multi-factor models separate skill from factor exposure and reveal hidden bets in a portfolio.'
  ],
  formulas: [
    ['Beta from covariance', 'β_i = Cov(R_i, R_M) ÷ σ_M²'],
    ['Beta from correlation', 'β_i = ρ_(i,M) × (σ_i ÷ σ_M)'],
    ['Splitting total variance', 'σ_i² = β_i² × σ_M² + σ_(ε,i)²'],
    ['CAPM required return', 'E(R_i) = R_f + β_i × (E(R_M) − R_f)'],
    ['Expected alpha', 'α_i = Expected return − Required return'],
    ['Forward-looking market risk premium', 'E(R_M) − R_f = D₁ ÷ P₀ + g − R_f'],
    ['Market model', 'R_i = α_i + β_i × R_M + ε_i'],
    ['Market model intercept if the CAPM holds', 'α_i = R_f × (1 − β_i)'],
    ['Adjusted beta', 'Adjusted β = (2 ÷ 3) × Raw β + (1 ÷ 3) × 1'],
    ['Factor model of returns', 'R_i = E(R_i) + b_(i,1) × F_1 + ... + b_(i,K) × F_K + ε_i'],
    ['Arbitrage pricing theory', 'E(R_i) = R_f + β_(i,1) × λ_1 + ... + β_(i,K) × λ_K'],
    ['Fama-French three-factor model', 'E(R_i) = R_f + β_(i,MKT) × (E(R_M) − R_f) + β_(i,SMB) × SMB + β_(i,HML) × HML'],
    ['Carhart four-factor model', 'E(R_i) = R_f + β_(i,MKT) × (E(R_M) − R_f) + β_(i,SMB) × SMB + β_(i,HML) × HML + β_(i,WML) × WML']
  ],
  glossary: [
    ['Required return on equity', 'The lowest expected return investors will accept for holding a share, given its risk.'],
    ['Cost of equity', 'The required return on equity seen from the company’s side.'],
    ['Risk premium', 'Extra return above the risk-free rate, paid for bearing risk.'],
    ['Systematic risk', 'Risk that affects the whole market and cannot be diversified away.'],
    ['Nonsystematic risk', 'Risk that belongs to one company and fades in a well-spread portfolio.'],
    ['Beta', 'The sensitivity of a share’s return to the market’s return; its amount of systematic risk.'],
    ['Market risk premium', 'The expected market return minus the risk-free rate.'],
    ['Capital asset pricing model (CAPM)', 'The theory that required return equals the risk-free rate plus beta times the market risk premium.'],
    ['Security market line (SML)', 'The graph of the CAPM, with beta on the horizontal axis and required return on the vertical axis.'],
    ['Alpha', 'Return above (or below) what the share’s risk calls for.'],
    ['Market model', 'A straight line fitted to a share’s past returns and the market’s, giving an intercept and a beta.'],
    ['Return-generating model', 'An equation that says what produces an asset’s return, such as the market model or a factor model.'],
    ['Abnormal return', 'The actual return minus the return expected given what the market did.'],
    ['Adjusted beta', 'A raw beta pulled towards 1, because extreme betas tend to become less extreme.'],
    ['Factor', 'A force or feature that moves the returns of many shares together.'],
    ['Factor sensitivity', 'How much an asset’s return responds to one unit of a factor; also called a factor beta or loading.'],
    ['Factor risk premium', 'Extra expected return for one unit of sensitivity to a factor.'],
    ['Arbitrage pricing theory (APT)', 'The theory that expected return is the risk-free rate plus the sum of factor sensitivities times factor premiums, because arbitrage removes anything else.'],
    ['Arbitrage', 'A riskless profit made with no money of your own.'],
    ['SMB', 'Small minus big: the return on small companies minus that on large ones.'],
    ['HML', 'High minus low book-to-market: the return on value shares minus that on growth shares.'],
    ['WML', 'Winners minus losers: the return on recent strong performers minus recent weak ones; the momentum factor.'],
    ['Factor investing', 'Tilting a portfolio by rule towards factors expected to be rewarded.']
  ],
  checks: [
    ['2.30/(0.09-0.05)', '57.50'], ['2.30/(0.10-0.05)', '46.00'], ['((0.04/0.05)-1)*100', '−20.0'],
    ['2.30/0.03', '76.67'], ['2.30/0.06', '38.33'], ['2.30/0.07', '32.86'],
    ['0.16**2', '0.0256'], ['0.72*0.30*0.16', '0.03456'], ['0.03456/0.16**2', '1.35'], ['0.72*30/16', '1.35'], ['0.48*20/16', '0.60'], ['0.16*45/16', '0.45'],
    ['1.35**2*256', '466.56'], ['0.72**2*100', '51.8'], ['0.45**2*256', '51.84'], ['0.16**2*100', '2.6'], ['0.72**2', '0.518'], ['(1.35+0.60)/2', '0.975'],
    ['0.6*8+0.4*3', '6.0'], ['1.35*8', '10.80'], ['0.35*3', '1.05'], ['3+1.35*5', '9.75'], ['3+0.60*5', '6.00'], ['3+0.45*5', '5.25'], ['1.35*5', '6.75'], ['3+1.35*8', '13.8'],
    ['((42+2.30)/40-1)*100', '10.75'], ['((60.90+2.10)/60-1)*100', '5.00'], ['(12.63/12-1)*100', '5.25'], ['(44.3/40-1)*100-(3+1.35*5)', '+1.00'], ['(63/60-1)*100-6', '−1.00'],
    ['2.30/(0.03+1.35*0.05-0.05)', '48.42'],
    ['2.5+5.5', '8.0'], ['2.5+5.5-3', '5.0'], ['3+1.35*4', '8.40'], ['2.30/0.034', '67.65'], ['3+1.35*6', '11.10'], ['2.30/0.061', '37.70'], ['3+1.5*5', '10.50'], ['2.30/0.055', '41.82'],
    ['(4-2+3-3+5-1)/6', '1.0'], ['(7.1-1.6+2.7-2.6+7.0-4.2)/6', '1.4'], ['7.1-1.4', '5.7'], ['-4.2-1.4', '−5.6'],
    ['[[4,7.1],[-2,-1.6],[3,2.7],[-3,-2.6],[5,7.0],[-1,-4.2]].reduce((s,[x,y])=>s+(x-1)*(y-1.4),0)', '78.3'],
    ['[4,-2,3,-3,5,-1].reduce((s,x)=>s+(x-1)**2,0)', '58'], ['78.3/58', '1.35'], ['1.4-1.35', '0.05'],
    ['0.05+1.35*2', '2.75'], ['-1.3-(0.05+1.35*2)', '−4.05'],
    ['12*0.05', '0.60'], ['12*0.05+1.35*8', '11.40'], ['12*0.05+1.35*8-(3+1.35*5)', '1.65'], ['3*(1-1.35)', '−1.05'],
    ['1.35*2/3+1/3', '1.233'], ['3+(1.35*2/3+1/3)*5', '9.17'], ['2.30/((3+(1.35*2/3+1/3)*5)/100-0.05)', '55.20'], ['0.6*2/3+1/3', '0.733'],
    ['3+1.8*5', '12.0'], ['3+1.35*(12-3)', '15.15'], ['14-(3+1.35*9)', '−1.15'], ['1.35*9', '12.15'],
    ['1.4*(1.5-2.5)', '−1.4'], ['1.4*(1.5-2.5)+0.8*0.5-0.5*2', '−2.0'], ['8.8+1.4*(1.5-2.5)+0.8*0.5-0.5*2+1.2', '8.0'],
    ['1.4*3.5', '4.90'], ['0.8*1.5', '1.20'], ['-0.5*0.6', '−0.30'], ['3+1.4*3.5+0.8*1.5-0.5*0.6', '8.80'],
    ['100000*0.10-50000*0.06-50000*0.12', '1,000'], ['100000*0.06-50000*0.04-50000*0.06', '1,000'], ['50000*0.06+50000*0.12', '9,000'], ['50000*0.04+50000*0.06', '5,000'],
    ['1.10*5', '5.50'], ['3+1.1*5+0.6*2+0.4*3', '10.90'], ['3+1.1*5+0.6*2+0.4*3-0.25*4', '9.90'],
    ['3+0.975*7', '9.825'], ['12-(3+0.975*7)', '2.175'], ['(1.10+0.70)/2', '0.90'], ['(0.60-0.30)/2', '0.15'], ['(0.40+0.50)/2', '0.45'], ['(-0.25+0.10)/2', '−0.075'],
    ['3+0.9*7+0.15*1+0.45*4+0.075*2', '11.40'], ['12-(3+0.9*7+0.15*1+0.45*4+0.075*2)', '0.60'], ['0.9*7', '6.30'], ['0.45*4', '1.80']
  ]
});
