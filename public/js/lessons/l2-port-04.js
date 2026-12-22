/* Level II Portfolio Management, Learning Module 4: Using Multifactor Models.
   Original teaching text written for this site. */
LESSON('r2-port-04', {
  minutes: 105,
  why: 'Level I treated risk as one number, beta. Real portfolios carry several kinds of risk at once: growth, inflation, interest rates, company size, value, momentum. A multifactor model puts a number on each of them. This chapter shows where the models come from (arbitrage pricing theory), the three ways to build one, and how managers use them to explain a return, measure active risk, build a portfolio and decide which risks are worth taking.',
  before: ['r1-port-01', 'r1-port-02', 'r2-quant-01', 'r2-port-02'],
  outcomes: [
    'Describe arbitrage pricing theory, the assumptions behind it and how it connects to multifactor models',
    'Define an arbitrage opportunity, decide whether one exists and set out the trades that exploit it',
    'Calculate an asset’s expected return from its factor sensitivities and the factor risk premiums',
    'Describe and compare macroeconomic, fundamental and statistical factor models',
    'Describe what multifactor models are used for and interpret the results of return attribution, risk attribution and portfolio construction built on them',
    'Describe how investors can benefit from thinking about several dimensions of risk when they model returns',
    'Explain where active risk comes from, and interpret tracking risk and the information ratio'
  ],
  sections: [
    { id: 'one-risk-to-many', h: 'From one source of risk to several', los: [0, 5], blocks: [
      { p: 'Level I built portfolio theory in two steps. **Mean-variance analysis** said that investors care about expected return and variance, and that mixing assets which do not move together lowers variance for free. The **capital asset pricing model (CAPM)** then asked what happens if everybody invests that way. Its answer: everyone holds the same market portfolio, so the only risk that earns a reward is the risk an asset adds to that portfolio, its beta.' },
      { formula: 'E(R_i) = R_F + β_i × (E(R_M) − R_F)', name: 'CAPM, the one-factor starting point', vars: [['E(R_i)', 'expected return on asset i'], ['R_F', 'risk-free rate'], ['β_i', 'sensitivity of asset i to the market'], ['E(R_M) − R_F', 'the market risk premium']] },
      { p: 'With a 3% risk-free rate, a 5% market premium and a beta of 1.2, the expected return is `3% + 1.2 × 5% = 9%`. One sensitivity, one premium. The model is simple and useful, but it leaves out a lot.' },
      { list: [
        '**The evidence is against a single factor.** Groups of assets with the same beta, such as small-company shares and large-company shares, have earned different average returns over long periods.',
        '**The market portfolio cannot be observed.** It should hold every risky asset in the world. In practice we use a share index and hope it is close enough.',
        '**The assumptions are demanding.** CAPM needs everyone to be a mean-variance investor with the same horizon and the same forecasts.'
      ] },
      { eg: 'A doctor who only took your temperature would catch some illnesses and miss many. Two patients can have the same temperature and very different problems. Beta is the temperature. A multifactor model also takes blood pressure, pulse and weight.' },
      { h3: 'What a multifactor model says' },
      { p: 'A **factor** is a common influence that moves the returns of many assets at once: a surprise in economic growth, a jump in interest rates, a month in which cheap shares beat expensive ones. A **multifactor model** says that an asset’s return is driven by several such factors, plus something that belongs to the asset alone.' },
      { def: ['Factor sensitivity', 'How much an asset’s return changes, on average, when a factor moves by one unit and the other factors stay still. It is also called a factor loading, factor exposure or factor beta.'] },
      { def: ['Systematic and asset-specific risk', 'Systematic risk comes from the factors and stays in a portfolio however many assets it holds. Asset-specific (idiosyncratic) risk belongs to one asset, such as a lost lawsuit, and fades as holdings are added.'] },
      { p: 'A systematic risk that investors are paid to bear is a **priced risk**. Its reward per unit of sensitivity is the **factor risk premium**. Asset-specific risk earns nothing on average, because anyone can remove it at almost no cost by diversifying.' },
      { h3: 'A practical gift: far fewer numbers to estimate' },
      { p: 'Factor models also solve a practical problem. Portfolio variance needs the covariance between every pair of assets. For a large universe that is a hopeless number of estimates. If the only reason two shares move together is that they share factors, then the factor sensitivities and the factor covariances are enough to rebuild every pair.' },
      { worked: { title: 'Worked example: how many risk estimates for 500 shares?', setup: 'Compare estimating every variance and covariance directly with using a 5-factor model.',
        steps: [
          'Direct route, covariances: `500 × 499 ÷ 2 = 124,750`',
          'Add 500 variances: `124,750 + 500 = **125,250**` numbers',
          'Factor route, sensitivities: `500 × 5 = 2,500`',
          'Factor variances and covariances: `5 × 6 ÷ 2 = 15`',
          'One specific variance for each share: 500',
          'Total: `2,500 + 15 + 500 = **3,015**` numbers'
        ],
        answer: 'The factor model needs about 2.4% as many estimates, and each is measured from more data, so the estimated risk is usually more stable as well.' } },
      { key: 'A multifactor model explains returns with several common factors plus an asset-specific part; only the factor risk stays after diversification, so only factor risk can earn a premium.' }
    ] },

    { id: 'apt', h: 'Arbitrage pricing theory: assumptions and equation', los: [0, 2], blocks: [
      { p: 'If returns come from several factors, how much should an investor expect to earn for each one? **Arbitrage pricing theory (APT)**, developed by Stephen Ross in the 1970s, answers with a very light argument. Two well-diversified portfolios with the same factor sensitivities are the same investment, so they must offer the same expected return. If they did not, people would buy one, sell the other and keep the difference without risk.' },
      { h3: 'The three assumptions' },
      { list: [
        '**A factor model describes asset returns.** Returns are a linear function of a set of factors, plus an asset-specific part.',
        '**There are many assets.** Investors can therefore build **well-diversified portfolios**, in which asset-specific risk is so small that it can be ignored.',
        '**No arbitrage opportunities exist among well-diversified portfolios.** If one appears, trading removes it.'
      ] },
      { p: 'Each assumption does one job. The first says what risk is made of. The second lets us strip out everything except factor risk. The third turns "same risk" into "same expected return". Together they give a straight-line pricing equation.' },
      { formula: 'E(R_p) = λ₀ + λ₁ × b_(p,1) + λ₂ × b_(p,2) + ... + λ_K × b_(p,K)', name: 'The APT equation', vars: [['E(R_p)', 'expected return on well-diversified portfolio p'], ['λ₀', 'the return on a portfolio with no factor risk: the risk-free rate if a risk-free asset exists'], ['λ_j', 'risk premium for factor j'], ['b_(p,j)', 'sensitivity of portfolio p to factor j'], ['K', 'number of factors']] },
      { def: ['Factor risk premium (`λ_j`)', 'Also called the factor price. The expected return, above the risk-free rate, on a **pure factor portfolio**: a well-diversified portfolio with a sensitivity of 1 to factor j and 0 to every other factor.'] },
      { p: 'The equation is an equilibrium statement: it holds when no arbitrage is left. It is strictly true for well-diversified portfolios. For a single share it is used as an approximation, because arbitrage in one share would still leave the trader with that share’s specific risk.' },
      { h3: 'Our two-factor market' },
      { p: 'The next few sections share one invented market. Two factors matter. **Growth** is the surprise in economic growth. **Confidence** is the surprise in business confidence. The risk-free rate is 3%, the growth premium is 5% and the confidence premium is 2%. The next section shows how those numbers can be found from portfolio returns.' },
      { worked: { title: 'Worked example: expected return from sensitivities and premiums', setup: 'Portfolio V has sensitivities of 1.2 to growth and 0.5 to confidence. Portfolio W has 0.8 and −0.4. Use `λ₀ = 3%`, `λ₁ = 5%` and `λ₂ = 2%`.',
        steps: [
          'V, growth reward: `1.2 × 5% = 6.0%`',
          'V, confidence reward: `0.5 × 2% = 1.0%`',
          'V: `3% + 6.0% + 1.0% = **10.0%**`',
          'W, growth reward: `0.8 × 5% = 4.0%`',
          'W, confidence reward: `−0.4 × 2% = −0.8%`',
          'W: `3% + 4.0% − 0.8% = **6.2%**`'
        ],
        answer: 'V earns more because it carries more of both risks. W does well when confidence falls, so it works as insurance against that risk, and its investors accept 0.8% less for the protection.' } },
      { trap: 'Check whether you are given a factor premium or a factor return. The 5% here is already an excess return over the risk-free rate. If a question gives the expected return on a pure factor portfolio, such as 8%, subtract the 3% risk-free rate before using it as `λ`.' },
      { h3: 'APT beside CAPM' },
      { fig: { type: 'sides', title: 'Two theories of expected return', left: ['CAPM', ['One factor: the market portfolio', 'Investors are mean-variance optimisers who share the same forecasts', 'Says exactly what the factor is', 'Everyone holds the market portfolio']], right: ['APT', ['As many factors as the data need', 'Investors only need to prefer more to less and to trade away arbitrage', 'Does not say what the factors are, or how many', 'No special role for the market portfolio']] } },
      { p: 'CAPM can be seen as a special case of APT with one factor, the market. APT needs weaker assumptions, and it pays for them by saying less: it never names the factors. Choosing them is the job of the multifactor models later in the chapter. That is the link between the two ideas: **a multifactor model describes how returns are generated; APT says what expected returns must be if they are generated that way**.' },
      { trap: 'Exam statements often claim that APT requires investors to hold the market portfolio, or that APT identifies the factors. Both are false.' },
      { key: 'APT assumes a factor model, enough assets to diversify and no arbitrage; it follows that expected return equals `λ₀` plus each sensitivity times its factor premium.' }
    ] },

    { id: 'solving-premiums', h: 'Finding the factor premiums from portfolio returns', los: [0, 2], blocks: [
      { p: 'Premiums are not printed in a newspaper. But if a few well-diversified portfolios are correctly priced, their expected returns must all fit the APT equation. Each portfolio gives one equation, and the unknowns are the premiums. Solve the equations and you have the premiums.' },
      { p: 'How many portfolios are needed? One for every unknown. A one-factor model has two unknowns, `λ₀` and `λ₁`, so two portfolios. A two-factor model has three unknowns, so three portfolios. If the risk-free rate is known, `λ₀` is known, and you need one fewer.' },
      { worked: { title: 'Worked example: one factor, two portfolios', setup: 'In a one-factor model, well-diversified portfolio A has a sensitivity of 0.6 and an expected return of 6%. Portfolio B has a sensitivity of 1.4 and an expected return of 10%. Find `λ₀` and `λ₁`.',
        steps: [
          'Write the two equations: `6 = λ₀ + 0.6 × λ₁` and `10 = λ₀ + 1.4 × λ₁`',
          'Subtract the first from the second, and `λ₀` drops out: `4 = 0.8 × λ₁`',
          '`λ₁ = 4 ÷ 0.8 = **5**`, a premium of 5% per unit of sensitivity',
          'Put it back in the first equation: `λ₀ = 6 − 0.6 × 5 = **3**`, or 3%',
          'Check in the second: `3 + 1.4 × 5 = 10`, as given'
        ],
        answer: 'The pricing line is `E(R_p) = 3% + 5% × b_p`. Any well-diversified portfolio in this market should sit on it.' } },
      { h3: 'Two factors: three equations' },
      { p: 'With two factors the pricing line becomes a plane, and it takes three points to fix a plane. Our market has three correctly priced, well-diversified portfolios.' },
      { table: { caption: 'Three well-diversified portfolios in the two-factor market', head: ['Portfolio', 'Expected return', 'Growth sensitivity', 'Confidence sensitivity'], rows: [
        ['P', '9.0%', '1.0', '0.5'],
        ['Q', '7.5%', '0.5', '1.0'],
        ['R', '9.5%', '1.5', '−0.5']
      ] } },
      { worked: { title: 'Worked example: solving three equations for `λ₀`, `λ₁` and `λ₂`', setup: 'Use portfolios P, Q and R. Work in percentages.',
        steps: [
          'P: `9.0 = λ₀ + 1.0 × λ₁ + 0.5 × λ₂`',
          'Q: `7.5 = λ₀ + 0.5 × λ₁ + 1.0 × λ₂`',
          'R: `9.5 = λ₀ + 1.5 × λ₁ − 0.5 × λ₂`',
          'P minus Q removes `λ₀`: `1.5 = 0.5 × λ₁ − 0.5 × λ₂`. Double it: `λ₁ − λ₂ = 3`',
          'R minus P removes `λ₀` again: `0.5 = 0.5 × λ₁ − 1.0 × λ₂`. Double it: `λ₁ − 2 × λ₂ = 1`',
          'Subtract the second result from the first: `λ₂ = 3 − 1 = **2**`',
          'Then `λ₁ = 3 + 2 = **5**`',
          'Back to P: `λ₀ = 9.0 − 5 − 0.5 × 2 = **3**`',
          'Check with Q: `3 + 0.5 × 5 + 1.0 × 2 = 7.5`, and with R: `3 + 1.5 × 5 − 0.5 × 2 = 9.5`'
        ],
        answer: 'The pricing equation is `E(R_p) = 3% + 5% × b_(p,1) + 2% × b_(p,2)`. These are the premiums used for V and W in the last section.' } },
      { tip: 'Always subtract equations in pairs to remove `λ₀` first. That turns three equations into two. In the exam, if time is short, test the answer choices: put each set of premiums into all the equations and keep the one that fits every portfolio.' },
      { p: 'The method assumes that the portfolios used to solve for the premiums are themselves fairly priced. If one is not, the solved premiums are wrong too. In exam questions you are told which portfolios are in line, and the job is to test another one against them.' },
      { key: 'Each fairly priced, well-diversified portfolio gives one equation, so K factors need K + 1 portfolios (K if the risk-free rate is known); subtract pairs to remove `λ₀`, then solve.' }
    ] },

    { id: 'arbitrage', h: 'Spotting and building an arbitrage', los: [1], blocks: [
      { def: ['Arbitrage opportunity', 'A chance to earn an expected positive net profit without risk and with no net investment of money.'] },
      { p: 'All three parts matter. If the trade needs your own money, it is an investment. If it can lose, it is a bet. In APT the trade is a set of long and short positions in well-diversified portfolios. Their market values sum to zero, and so do their factor sensitivities.' },
      { h3: 'The test' },
      { p: 'Work out what a portfolio should offer, given its sensitivities. Compare that with what it does offer. If the offered return is higher, the portfolio is **underpriced**: you get too much return for the risk, so buy it. If the offered return is lower, it is **overpriced**: sell it short.' },
      { fig: { type: 'line', title: 'Portfolio C sits above the one-factor pricing line, so it is underpriced', x: 'Factor sensitivity', y: 'Expected return (%)', series: [{ name: 'Fair pricing line', pts: [[0, 3], [0.6, 6], [1, 8], [1.4, 10]] }], marks: [{ x: 1, y: 9, label: 'C offers 9%, fair is 8%' }], note: 'A and B lie on the line at sensitivities of 0.6 and 1.4.' } },
      { worked: { title: 'Worked example: one factor, an underpriced portfolio', setup: 'A (sensitivity 0.6, expected return 6%) and B (1.4, 10%) are fairly priced. Well-diversified portfolio C has a sensitivity of 1.0 and offers 9%. Trade $100,000 of C.',
        steps: [
          'Fair return for C: `3% + 1.0 × 5% = 8%`. It offers 9%, so C is underpriced: buy C',
          'Copy C’s risk with A and B. Let w be the weight in A: `0.6 × w + 1.4 × (1 − w) = 1.0`',
          'Then `1.4 − 0.8 × w = 1.0`, so `w = 0.4 ÷ 0.8 = 0.5`. The copy is half A and half B',
          'The copy’s expected return: `0.5 × 6% + 0.5 × 10% = 8%`, which is the fair return, as it should be',
          'The trade: buy $100,000 of C, paid for by shorting $50,000 of A and $50,000 of B. Net investment: `100,000 − 50,000 − 50,000 = 0`',
          'Net sensitivity: `1.0 − 0.5 × 0.6 − 0.5 × 1.4 = 0`',
          'Expected profit: `$100,000 × (9% − 8%) = **$1,000**`'
        ],
        answer: 'No money down, no factor risk, and a profit of $1,000.' } },
      { p: 'Is it really riskless? Test it with surprises in the factor. A portfolio’s actual return is its expected return plus its sensitivity times the surprise. Specific risk is zero because every portfolio is well diversified.' },
      { table: { caption: 'The arbitrage pays the same whatever the factor does', head: ['Factor surprise', 'A: `6 + 0.6 × F`', 'B: `10 + 1.4 × F`', 'Half A, half B', 'C: `9 + 1.0 × F`', 'C less the copy'], rows: [
        ['+2%', '7.2%', '12.8%', '10.0%', '11.0%', '1.0%'],
        ['0%', '6.0%', '10.0%', '8.0%', '9.0%', '1.0%'],
        ['−2%', '4.8%', '7.2%', '6.0%', '7.0%', '1.0%']
      ] } },
      { worked: { title: 'Worked example: an overpriced portfolio', setup: 'Well-diversified portfolio D has a sensitivity of 0.8 and offers 6.5%. A and B are still fairly priced.',
        steps: [
          'Fair return: `3% + 0.8 × 5% = 7%`. D offers only 6.5%, so D is overpriced: sell D short',
          'Copy D: `0.6 × w + 1.4 × (1 − w) = 0.8`, so `w = 0.6 ÷ 0.8 = 0.75` in A and 0.25 in B',
          'The copy’s expected return: `0.75 × 6% + 0.25 × 10% = 7.0%`',
          'For each $100 of D sold short, buy $75 of A and $25 of B',
          'Expected profit: `7.0% − 6.5% = **0.5%**` of the amount shorted'
        ],
        answer: 'The direction flips but the logic does not: sell whichever of the two identical risks pays less, buy the one that pays more.' } },
      { h3: 'Two factors' },
      { p: 'With two factors the copy must match both sensitivities, and its weights must sum to 1. That is three conditions, so the copy needs three fairly priced portfolios.' },
      { worked: { title: 'Worked example: a two-factor arbitrage', setup: 'P, Q and R are fairly priced. Well-diversified portfolio S has sensitivities of 1.0 to growth and 0.4 to confidence, and offers 9.4%. Does an arbitrage exist, and what is it?',
        steps: [
          'Fair return for S: `3% + 1.0 × 5% + 0.4 × 2% = 8.8%`. It offers 9.4%, so S is underpriced: buy S and short a copy',
          'Weights sum to 1: `w_P + w_Q + w_R = 1`',
          'Match growth: `1.0 × w_P + 0.5 × w_Q + 1.5 × w_R = 1.0`',
          'Match confidence: `0.5 × w_P + 1.0 × w_Q − 0.5 × w_R = 0.4`',
          'Subtract the first equation from the second: `−0.5 × w_Q + 0.5 × w_R = 0`, so `w_Q = w_R`, and `w_P = 1 − 2 × w_Q`',
          'Put both into the third: `0.5 × (1 − 2 × w_Q) + w_Q − 0.5 × w_Q = 0.4`, which is `0.5 − 0.5 × w_Q = 0.4`, so `w_Q = 0.2`',
          'So `w_R = 0.2` and `w_P = 0.6`',
          'Copy’s expected return: `0.6 × 9.0% + 0.2 × 7.5% + 0.2 × 9.5% = 5.4% + 1.5% + 1.9% = 8.8%`',
          'Profit: `9.4% − 8.8% = **0.6%**`'
        ],
        answer: 'Buy $100 of S and short $60 of P, $20 of Q and $20 of R. The trade costs nothing, has no exposure to either factor, and earns 0.6% of the position.' } },
      { h3: 'Why it does not last' },
      { p: 'Everyone who sees the gap buys C and sells the copy. Buying pushes C’s price up. A higher price for the same expected payoff means a lower expected return. Suppose C costs $100 and is expected to pay $109 in a year. If its price rises to `$109 ÷ 1.08 = $100.93`, its expected return is back to 8% and the opportunity is gone. That pressure is what keeps the APT equation true.' },
      { trap: 'Do not call it an arbitrage just because one portfolio has a higher expected return than another. Compare each one with the fair return for its own sensitivities. R offers 9.5% and Q only 7.5%, and neither is mispriced.' },
      { tip: 'High return for its risk means a low price: buy. Low return for its risk means a high price: sell. Return and price always point in opposite directions.' },
      { key: 'Compare the offered return with the APT return; if they differ, go long the higher-return side and short the lower-return side with matching sensitivities, so the trade has zero cost and zero factor risk.' }
    ] },

    { id: 'carhart', h: 'The Carhart four-factor model', los: [0, 2], blocks: [
      { p: 'APT leaves the factors blank. One widely used way to fill them in for shares is the **Carhart four-factor model**, also called the four-factor model. It takes the three Fama-French factors that you met in the cost of capital chapter (market, size and value) and adds **momentum**: the tendency of shares that have done well over the past year to keep doing well for a while.' },
      { formula: 'R_p − R_F = a_p + b_(p,1) × RMRF + b_(p,2) × SMB + b_(p,3) × HML + b_(p,4) × WML + ε_p', name: 'Carhart four-factor model', vars: [['RMRF', 'return on a value-weighted share index less the short-term risk-free rate'], ['SMB', 'small minus big: average return on small-cap portfolios less large-cap portfolios'], ['HML', 'high minus low: average return on high book-to-market (value) portfolios less low book-to-market (growth) portfolios'], ['WML', 'winners minus losers: return on the past year’s winning shares less the past year’s losing shares'], ['a_p', 'alpha: the average excess return the factors do not explain'], ['ε_p', 'the asset-specific part, zero on average']] },
      { p: 'Look at how the last three factors are built. Each one is a long position in one group of shares, paid for by a short position in the opposite group. They are zero-cost portfolios, so their returns are already premiums and you do not subtract the risk-free rate again. For WML the most recent month is normally left out when ranking the shares, because very short-term returns tend to reverse.' },
      { p: 'If all four factors are priced and the portfolio has no skill or mispricing in it, alpha is zero on average. Taking expected values of the equation then gives a pricing formula in the APT shape.' },
      { formula: 'E(R_p) = R_F + b_(p,1) × E(RMRF) + b_(p,2) × E(SMB) + b_(p,3) × E(HML) + b_(p,4) × E(WML)', name: 'Expected return in the four-factor model' },
      { worked: { title: 'Worked example: a fund’s expected return', setup: 'The Marram Growth Fund has the sensitivities below. The risk-free rate is 3.0%. Expected premiums: market 5.0%, SMB 2.0%, HML 3.0%, WML 4.0%.',
        steps: [
          'Market, sensitivity 0.95: `0.95 × 5.0% = 4.75%`',
          'Size, sensitivity 0.40: `0.40 × 2.0% = 0.80%`',
          'Value, sensitivity −0.30: `−0.30 × 3.0% = −0.90%`',
          'Momentum, sensitivity 0.20: `0.20 × 4.0% = 0.80%`',
          'Sum of the rewards: `4.75% + 0.80% − 0.90% + 0.80% = 5.45%`',
          'Add the risk-free rate: `3.0% + 5.45% = **8.45%**`'
        ],
        answer: 'An investor who wanted these four exposures should expect 8.45%. With the market factor alone, the figure would be 7.75%.' } },
      { p: 'Read the sensitivities as a description of style. Marram moves a little less than the market. The positive SMB number says that it behaves like smaller companies, the negative HML number says that it leans to growth shares, and the positive WML number says that it holds recent winners.' },
      { h3: 'What is left over is alpha' },
      { p: 'Suppose Marram in fact earned 6.10% a year above the risk-free rate, over a period in which the factors earned exactly the premiums above. The factors account for 5.45%. The rest, `6.10% − 5.45% = 0.65%`, is alpha.' },
      { p: 'Judged against the market factor alone, alpha would have looked like `6.10% − 4.75% = 1.35%`. The net 0.70% in between was reward for style: size and momentum exposure helped, and the lean to growth shares hurt. Anyone can buy those exposures cheaply, so it is not skill.' },
      { trap: 'The sensitivity to RMRF in a four-factor model is not the CAPM beta. The two are estimated from different regressions, and the number usually changes when other factors are added. Never carry a beta from one model into another.' },
      { p: 'Extended versions exist. The Fama-French five-factor model adds profitability and investment factors instead of momentum. The method never changes: multiply each sensitivity by its premium and add the risk-free rate.' },
      { key: 'Carhart explains excess returns with the market, size, value and momentum; the factors are already excess returns or long-short spreads, and what they leave unexplained on average is alpha.' }
    ] },

    { id: 'three-types', h: 'Three kinds of multifactor model', los: [3], blocks: [
      { p: 'Now to building a factor model. All the types share the same skeleton. What differs is what the factors are, what is observed and what is estimated.' },
      { formula: 'R_i = a_i + b_(i,1) × F₁ + b_(i,2) × F₂ + ... + b_(i,K) × F_K + ε_i', name: 'The general multifactor model', vars: [['R_i', 'return on asset i in one period'], ['a_i', 'the intercept, whose meaning depends on the type of model'], ['b_(i,k)', 'sensitivity of asset i to factor k'], ['F_k', 'value of factor k in the period'], ['ε_i', 'asset-specific part, with a mean of zero']] },
      { p: 'Two technical assumptions stand behind it. The asset-specific part is uncorrelated with the factors. And the asset-specific parts of different assets are uncorrelated with each other. The second is what lets the factors explain all the common movement. If the leftovers of two shares still move together, a factor is missing.' },
      { list: [
        '**Macroeconomic factor models.** The factors are surprises in economic variables, such as growth, inflation or interest rates. We observe the surprises and estimate the sensitivities.',
        '**Fundamental factor models.** The factors relate to attributes of the companies, such as size, dividend yield, price multiples or industry. We observe the attributes, turn them into sensitivities, and estimate the factor returns.',
        '**Statistical factor models.** A computer extracts the factors from past returns. Both the factors and the sensitivities are estimated, and nobody names them in advance.'
      ] },
      { eg: 'Think of explaining house prices in a town. A macro approach asks how each house’s price reacts to interest rates and jobs. A fundamental approach records bedrooms, garden and distance to the station, then works out what buyers paid this year for each. A statistical approach only looks at which prices rise and fall together, and leaves you to guess why.' },
      { p: 'In practice many models are **mixed**. A risk system might combine a market factor, some economic surprises and a set of company attributes. The three labels are ways to build a factor, not separate worlds. The next three sections take each in turn.' },
      { key: 'Macro models use economic surprises, fundamental models use company attributes and statistical models let past returns choose the factors; the equation has the same shape in all three.' }
    ] },

    { id: 'macro', h: 'Macroeconomic factor models', los: [2, 3], blocks: [
      { p: 'Share prices already contain what everyone expects. If forecasters all expect 2.5% growth and growth is 2.5%, there is no news and no reason for prices to jump. Only the **surprise** moves them. So a macroeconomic factor model uses surprises, not levels.' },
      { def: ['Surprise', 'The actual value of an economic variable minus its predicted (consensus) value. A surprise has an expected value of zero, because otherwise the forecast would have been biased.'] },
      { formula: 'R_i = a_i + b_(i,1) × F_GDP + b_(i,2) × F_INF + ε_i', name: 'A two-factor macroeconomic model', vars: [['a_i', 'the expected return on asset i'], ['F_GDP', 'surprise in economic growth: actual less predicted'], ['F_INF', 'surprise in inflation: actual less predicted'], ['ε_i', 'company-specific surprise, zero on average']] },
      { h3: 'Why the intercept is the expected return' },
      { p: 'Take the expected value of both sides. The expected surprises are zero and the expected specific part is zero. Everything disappears except `a_i`, so `a_i = E(R_i)`. In words: with no surprises of any kind, you earn exactly what you expected. This is true only because the factors are surprises.' },
      { worked: { title: 'Worked example: one share, one eventful year', setup: 'Corrib Cement has an expected return of 9%, a growth sensitivity of 1.5 and an inflation sensitivity of −0.8. Forecasters predicted growth of 2.5% and inflation of 3.0%. Actual growth was 3.1% and actual inflation 3.5%. Corrib also won an unexpected contract worth +0.7% of return.',
        steps: [
          'Growth surprise: `3.1% − 2.5% = +0.6%`',
          'Inflation surprise: `3.5% − 3.0% = +0.5%`',
          'Growth effect: `1.5 × 0.6% = +0.9%`',
          'Inflation effect: `−0.8 × 0.5% = −0.4%`',
          'Actual return: `9% + 0.9% − 0.4% + 0.7% = **10.2%**`'
        ],
        answer: 'Of the 10.2%, 9% was expected. Economic news added a net 0.5% and company news added 0.7%.' } },
      { p: 'The sensitivities have a plain reading. Corrib gains 1.5% of extra return for each 1% of unexpected growth, holding inflation fixed. Each 1% of unexpected inflation costs it 0.8%. A cement maker is tied to building work, so a high growth sensitivity is what we would expect.' },
      { h3: 'From shares to a portfolio' },
      { p: 'Portfolio sensitivities are weighted averages of the holdings’ sensitivities. So is the intercept, and so is the specific part in any one period.' },
      { worked: { title: 'Worked example: a two-share portfolio', setup: 'Put 60% in Corrib Cement and 40% in Tarn Utilities. Tarn has an expected return of 5.76%, a growth sensitivity of 0.3, an inflation sensitivity of −1.2 and a specific surprise of −0.2%.',
        steps: [
          'Expected return: `0.6 × 9% + 0.4 × 5.76% = 7.704%`',
          'Growth sensitivity: `0.6 × 1.5 + 0.4 × 0.3 = 1.02`',
          'Inflation sensitivity: `0.6 × (−0.8) + 0.4 × (−1.2) = −0.96`',
          'Specific part: `0.6 × 0.7% + 0.4 × (−0.2%) = 0.34%`',
          'Return: `7.704% + 1.02 × 0.6% − 0.96 × 0.5% + 0.34% = 7.704% + 0.612% − 0.48% + 0.34% = **8.176%**`',
          'Check through the shares. Tarn: `5.76% + 0.3 × 0.6% − 1.2 × 0.5% − 0.2% = 5.14%`. Then `0.6 × 10.2% + 0.4 × 5.14% = 8.176%`'
        ],
        answer: 'Both routes give 8.176%. The portfolio route needs only three numbers per holding, however large the portfolio is.' } },
      { p: 'The specific part shrank from +0.7% and −0.2% to 0.34%. With hundreds of holdings it would be close to zero. The factor sensitivities do not shrink: averaging 1.5 and 0.3 gives 1.02, not zero. This is diversification, seen through a factor model.' },
      { h3: 'Where the 9% came from: joining the model to APT' },
      { p: 'The model takes the expected return as given. APT supplies it. Suppose the premiums in this model are 3.2% for growth and −1.5% for inflation, with a 3% risk-free rate. Then Corrib’s expected return is `3% + 1.5 × 3.2% + (−0.8) × (−1.5%) = 3% + 4.8% + 1.2% = 9%`, and Tarn’s is `3% + 0.3 × 3.2% + (−1.2) × (−1.5%) = 3% + 0.96% + 1.8% = 5.76%`.' },
      { formula: 'R_i = [λ₀ + λ₁ × b_(i,1) + λ₂ × b_(i,2)] + b_(i,1) × F₁ + b_(i,2) × F₂ + ε_i', name: 'Expected part plus surprise part', where: 'The square bracket is what APT says you should expect. The rest is what you could not have expected.' },
      { p: 'Why is the inflation premium negative? An asset with a positive inflation sensitivity gains when inflation is unexpectedly high, which is when most investors are hurting. It is a hedge, so people accept a lower return to hold it. Corrib and Tarn do the opposite. They lose when inflation jumps, so they must offer more.' },
      { h3: 'How the model is estimated' },
      { p: 'Collect a time series of surprises, say 60 months of actual less predicted values. Then, for each share, regress its monthly returns on those surprises. The slopes are the sensitivities and the intercept is its average return when nothing surprises, an estimate of the expected return. The factor values are data; the sensitivities are estimates. The regression chapters cover the method and its pitfalls.' },
      { p: 'The factors chosen are usually ones that change either the cash flows companies will earn or the rate used to discount them: growth in output, inflation, the gap between long and short government yields, and the gap between risky and safe bond yields.' },
      { trap: 'Do not multiply a sensitivity by the level of growth or inflation. If a question gives "actual growth 3.1%" it must also give a forecast. The factor is the difference, 0.6%, and a variable that matches its forecast contributes nothing.' },
      { key: 'In a macroeconomic model the factors are surprises with a mean of zero, so the intercept is the expected return and the slopes, estimated by time-series regression, show the reaction to news.' }
    ] },

    { id: 'fundamental', h: 'Fundamental factor models', los: [3], blocks: [
      { p: 'A fundamental model starts from things an analyst can look up: a company’s dividend yield, its price-to-earnings ratio, its size, its industry. The logic runs the other way round from the macro model. Here the **sensitivities come first**, straight from the company’s data. The **factor returns** are then estimated: how much did the market pay this month for each attribute?' },
      { h3: 'Standardised sensitivities' },
      { p: 'Attributes come in different units. A dividend yield of 4.5% and a P/E of 12 cannot be compared directly. So each attribute is **standardised**: subtract the average across all shares, then divide by the standard deviation across all shares. The result says how many standard deviations the company is from a typical one.' },
      { formula: 'b_(i,k) = (Attribute_(i,k) − Average_k) ÷ σ_k', name: 'Standardised sensitivity', vars: [['Attribute_(i,k)', 'value of attribute k for company i'], ['Average_k', 'mean of attribute k across all the shares'], ['σ_k', 'standard deviation of attribute k across all the shares']] },
      { worked: { title: 'Worked example: Aldgate Foods in standard units', setup: 'Aldgate has a P/E of 12, a dividend yield of 4.5% and expected earnings growth of 10%. Across all shares the averages are 18, 2.5% and 8%, and the standard deviations are 6, 1.0% and 4%.',
        steps: [
          'P/E: `(12 − 18) ÷ 6 = **−1.0**`',
          'Dividend yield: `(4.5 − 2.5) ÷ 1.0 = **+2.0**`',
          'Earnings growth: `(10 − 8) ÷ 4 = **+0.5**`'
        ],
        answer: 'Aldgate is a cheap share (P/E one standard deviation below average) with a very high dividend yield and slightly better growth than most.' } },
      { p: 'A sensitivity of zero means "average", not "no dividend yield" or "no P/E". After standardising, the sensitivities average zero across the shares and have a standard deviation of 1, so a 2.0 on yield and a 2.0 on growth are equally unusual.' },
      { trap: 'Some attributes cannot be standardised sensibly. For **industry** or country membership the sensitivity is 1 if the company belongs and 0 if it does not. These are dummy variables.' },
      { h3: 'Estimating the factor returns' },
      { p: 'Take one month. For every share we know the sensitivity and the return. Regress the returns on the sensitivities **across shares**. This is a **cross-sectional regression**. The slope is the factor return: the extra return the market gave that month to shares one standard deviation higher on the attribute. Repeat every month and you build up a history of factor returns.' },
      { worked: { title: 'Worked example: this month’s dividend yield factor return', setup: 'Five shares have standardised yields of −1.5, −0.5, 0, 0.5 and 1.5. Their returns this month are 0.6%, 0.7%, 1.2%, 1.5% and 2.0%. Fit `R_i = a + b_i × F`, with dividend yield as the only factor.',
        steps: [
          'The sensitivities average zero, so the slope is `F = (Σ b_i × R_i) ÷ (Σ b_i²)`',
          'Top: `−0.90 − 0.35 + 0 + 0.75 + 3.00 = 2.50`',
          'Bottom: `2.25 + 0.25 + 0 + 0.25 + 2.25 = 5.00`',
          'Factor return: `2.50 ÷ 5.00 = **0.50%**`',
          'Intercept: the average return, `(0.6 + 0.7 + 1.2 + 1.5 + 2.0) ÷ 5 = **1.20%**`'
        ],
        answer: 'This month the market gave an extra 0.50% to a share one standard deviation above average on yield. A share with an average yield earned 1.20%.' } },
      { worked: { title: 'Worked example: explaining Aldgate’s month', setup: 'A fuller model with all three attributes gives an intercept of 1.2% and factor returns of −0.40% for P/E, 0.45% for yield and 0.60% for growth. Aldgate returned 3.3%.',
        steps: [
          'P/E: `−1.0 × (−0.40%) = +0.40%`',
          'Dividend yield: `2.0 × 0.45% = +0.90%`',
          'Earnings growth: `0.5 × 0.60% = +0.30%`',
          'Return explained by the model: `1.2% + 0.40% + 0.90% + 0.30% = 2.80%`',
          'Specific return: `3.3% − 2.80% = **0.50%**`'
        ],
        answer: 'High-P/E shares did badly this month, so Aldgate’s low P/E helped. Its yield helped most. Only 0.50% was about Aldgate itself.' } },
      { h3: 'What the intercept means here' },
      { p: 'The factors are now returns, not surprises, and their averages need not be zero. So the intercept is **not** the share’s expected return. With standardised sensitivities it has no special economic meaning.' },
      { p: 'The intercept is the constant that the regression needs so that specific returns average zero, and it works out as the return of a share that is average on everything. If the sensitivities were not standardised, a zero would mean no exposure to any factor, and the intercept could be read as a risk-free rate.' },
      { h3: 'What the factors usually are' },
      { list: [
        '**Company fundamentals:** earnings growth, earnings variability, debt relative to assets, profitability.',
        '**Share-related attributes:** price-to-earnings, price-to-book, dividend yield, market capitalisation, past returns (momentum), trading activity.',
        '**Economic groupings:** industry or sector membership, country, and sometimes the share’s past beta to an index.'
      ] },
      { p: 'There is a second route to a fundamental-style model. Fama-French and Carhart use company attributes to **sort** shares into long-short portfolios. The factor returns are then known data, and the sensitivities are the slopes from a time-series regression. The attributes are the same kind of idea, but the estimation is the same as in a macro model. Look at what is observed and what is estimated to tell them apart.' },
      { trap: 'In a fundamental model with standardised sensitivities, a sensitivity is not a regression slope. It is a company attribute expressed in standard deviations. The regression produces the factor returns.' },
      { key: 'Fundamental models standardise company attributes to get sensitivities, then run a cross-sectional regression each period to find factor returns; the intercept is not the expected return.' }
    ] },

    { id: 'statistical', h: 'Statistical factor models and the three types compared', los: [3], blocks: [
      { p: 'The third approach does not ask anyone for an opinion. Feed in the past returns of many assets and let the mathematics find a small number of portfolios that explain how the assets move together. Those portfolios are the factors.' },
      { list: [
        '**Factor analysis** looks for the portfolios that best explain (reproduce) the **covariances** of past returns.',
        '**Principal components analysis** looks for the portfolios that best explain the **variances** of past returns. The first component explains as much as possible, the second as much as possible of what is left, and so on, with each uncorrelated with the others.'
      ] },
      { worked: { title: 'Worked example: principal components with two bonds', setup: 'Two bonds have the same volatility and a correlation of 0.8. Put their returns in standard units, so each has a variance of 1.',
        steps: [
          'Total variance to explain: `1 + 1 = 2`',
          'With equal volatilities the first component is an equal mix of the two bonds. Its variance is `1 + 0.8 = 1.8`',
          'The second component is long one bond and short the other. Its variance is `1 − 0.8 = 0.2`',
          'Share explained by the first: `1.8 ÷ 2 = **90%**`. The second explains `0.2 ÷ 2 = 10%`'
        ],
        answer: 'One factor captures 90% of the movement. We would probably call it "the level of rates", but the method did not tell us so. We added the name.' } },
      { p: 'You have met this already: level, steepness and curvature of the yield curve, in the first fixed income chapter, are names given afterwards to statistical factors.' },
      { p: 'The advantage is that very little has to be assumed. No theory and no list of factors are needed, and the factors fit the sample as well as possible. The weakness is interpretation. A factor may be a blend of 300 shares with no obvious story. It may also describe quirks of one sample and change in the next one. A manager cannot easily act on "factor 3 is going to do well".' },
      { h3: 'Side by side' },
      { table: { caption: 'The three types of multifactor model', head: ['', 'Macroeconomic', 'Fundamental', 'Statistical'], rows: [
        ['Factors are', 'Surprises in economic variables', 'Returns linked to company attributes', 'Portfolios extracted from past returns'],
        ['What we observe', 'The factor values', 'The attributes (sensitivities)', 'Only asset returns'],
        ['What we estimate', 'Sensitivities, by time-series regression', 'Factor returns, by cross-sectional regression', 'Both factors and sensitivities'],
        ['Mean of the factors', 'Zero, because they are surprises', 'Usually not zero', 'Depends on how they are extracted'],
        ['Intercept', 'Expected return on the asset', 'A regression constant, not the expected return', 'Expected return if the extracted factors have a mean of zero'],
        ['Main strength', 'Clear economic story; few factors', 'Detailed; intuitive for share pickers', 'Few assumptions'],
        ['Main weakness', 'Surprises are hard to measure; weak link to many shares', 'Many overlapping attributes', 'Hard to interpret']
      ] } },
      { tip: 'Three questions sort any model in an exam vignette. Are the factors actual minus forecast? Macroeconomic. Are the sensitivities (value − average) ÷ standard deviation? Fundamental. Are the factors unnamed portfolios chosen to fit past data? Statistical.' },
      { key: 'Statistical models find factors by factor analysis (covariances) or principal components (variances); they assume least, and are the hardest to interpret.' }
    ] },

    { id: 'fixed-income-macro', h: 'Factor models beyond shares: bonds and asset classes', los: [3, 4], blocks: [
      { p: 'Factor models are not only for shares. Bonds are natural candidates, because most of their return comes from a few common forces: the level and shape of the yield curve, credit spreads and currencies. The same is true of a whole multi-asset portfolio.' },
      { h3: 'A macroeconomic model across asset classes' },
      { p: 'Two economic surprises, growth and inflation, go a long way in explaining why asset classes behave differently. Unexpected growth is good for shares and high-yield bonds and bad for safe government bonds, whose yields rise. Unexpected inflation hurts nearly all fixed cash flows, but helps inflation-linked bonds.' },
      { table: { caption: 'Sensitivities to economic surprises, and the weights of the Fenland balanced fund', head: ['Asset class', 'Weight', 'Growth sensitivity', 'Inflation sensitivity'], rows: [
        ['Government bonds', '40%', '−0.6', '−1.4'],
        ['Inflation-linked bonds', '10%', '−0.3', '0.5'],
        ['High-yield bonds', '20%', '0.9', '−0.5'],
        ['Shares', '30%', '2.0', '−0.8']
      ] } },
      { worked: { title: 'Worked example: the fund in a stagflation shock', setup: 'Find the fund’s factor sensitivities. Then estimate the effect of growth 1.0% below forecast and inflation 1.5% above forecast.',
        steps: [
          'Growth: `0.4 × (−0.6) + 0.1 × (−0.3) + 0.2 × 0.9 + 0.3 × 2.0 = −0.24 − 0.03 + 0.18 + 0.60 = **0.51**`',
          'Inflation: `0.4 × (−1.4) + 0.1 × 0.5 + 0.2 × (−0.5) + 0.3 × (−0.8) = −0.56 + 0.05 − 0.10 − 0.24 = **−0.85**`',
          'Growth effect: `0.51 × (−1.0%) = −0.51%`',
          'Inflation effect: `−0.85 × 1.5% = −1.275%`',
          'Total: `−0.51% − 1.275% = **−1.785%**`'
        ],
        answer: 'The fund would earn about 1.8% less than expected. Bonds and shares balance each other on growth, but almost everything in the fund loses to inflation. The weights alone would not show that.' } },
      { h3: 'A risk-based model for a bond portfolio' },
      { p: 'Bond managers often prefer factors that match the decisions they take. Each factor is the return on a basket that isolates one type of risk: government bond **duration**, **investment-grade credit** spread, **high-yield** spread, **securitised** bonds, **emerging market** debt and **currency**. The sensitivities come from regressing the fund’s excess returns on the baskets’ returns.' },
      { worked: { title: 'Worked example: what drove a bond fund’s quarter', setup: 'The Solway Bond Fund earned 2.00% above the risk-free rate. Its sensitivities and the factor returns are: duration 1.1 and 1.2%; investment-grade credit 0.6 and 0.8%; high yield 0.15 and −1.0%; currency 0.2 and 0.5%.',
        steps: [
          'Duration: `1.1 × 1.2% = 1.32%`',
          'Investment-grade credit: `0.6 × 0.8% = 0.48%`',
          'High yield: `0.15 × (−1.0%) = −0.15%`',
          'Currency: `0.2 × 0.5% = 0.10%`',
          'Explained: `1.32% + 0.48% − 0.15% + 0.10% = 1.75%`',
          'Not explained: `2.00% − 1.75% = **0.25%**`'
        ],
        answer: 'About two thirds of the return, 1.32% of the 2.00%, was simply payment for owning long bonds in a quarter when yields fell.' } },
      { p: '**Style factors** also exist for bonds. Examples are value (a wide spread for the credit risk), momentum (recent winners), carry (high income), quality and low risk. They work just as SMB or HML do for shares: go long the group with more of the attribute and short the group with less.' },
      { trap: 'Sensitivities to different kinds of factor are not directly comparable. A 0.51 on a growth surprise and a 1.1 on a duration basket are in different units. Compare contributions (sensitivity × factor value), not raw sensitivities.' },
      { key: 'For bonds and multi-asset funds, use growth and inflation surprises to see the economic risks, or duration, spread and currency baskets to match a manager’s decisions; weighted sensitivities then show where the fund is truly exposed.' }
    ] },

    { id: 'return-attribution', h: 'Return attribution: where did the active return come from?', los: [4, 6], blocks: [
      { p: 'Now we put the models to work. Their first use is **return attribution**: splitting a past return into its sources. For an active manager, the return that matters is the part that differs from the benchmark.' },
      { def: ['Active return', 'Portfolio return minus benchmark return, `R_A = R_p − R_B`.'] },
      { p: 'A portfolio can only beat its benchmark in two ways. It can lean towards certain factors more or less than the benchmark does: **factor tilts**. Or it can hold shares that do better than their factor exposures suggest: **security selection**.' },
      { formula: 'R_A = Σ_(k=1)^K (b_(p,k) − b_(B,k)) × F_k + Security selection', name: 'Active return attribution', vars: [['b_(p,k)', 'portfolio’s sensitivity to factor k'], ['b_(B,k)', 'benchmark’s sensitivity to factor k'], ['F_k', 'actual return on factor k in the period']], where: 'The difference `b_(p,k) − b_(B,k)` is the **active factor sensitivity**, or tilt.' },
      { p: 'Security selection is normally found as what is left: active return less the total factor part. It therefore contains skill, luck and anything the factor model misses.' },
      { table: { caption: 'Saltmarsh Equity Fund and its benchmark, last year', head: ['Factor', 'Fund sensitivity', 'Benchmark sensitivity', 'Active sensitivity', 'Factor return'], rows: [
        ['RMRF', '1.05', '1.00', '0.05', '6.0%'],
        ['SMB', '0.35', '−0.05', '0.40', '−2.0%'],
        ['HML', '−0.20', '0.10', '−0.30', '3.0%'],
        ['WML', '0.30', '0.00', '0.30', '5.0%']
      ] } },
      { worked: { title: 'Worked example: attributing Saltmarsh’s year', setup: 'Saltmarsh returned 12.4% and its benchmark 10.9%. Use the table above.',
        steps: [
          'Active return: `12.4% − 10.9% = 1.5%`',
          'Market tilt: `0.05 × 6.0% = 0.30%`',
          'Size tilt: `0.40 × (−2.0%) = −0.80%`',
          'Value tilt: `−0.30 × 3.0% = −0.90%`',
          'Momentum tilt: `0.30 × 5.0% = 1.50%`',
          'Factor tilts together: `0.30% − 0.80% − 0.90% + 1.50% = **0.10%**`',
          'Security selection: `1.5% − 0.10% = **1.40%**`'
        ],
        answer: 'Selection produced 1.40% of the 1.5%, or about 93%. The factor tilts almost cancelled out.' } },
      { fig: { type: 'bars', title: 'Saltmarsh’s active return of 1.5%, by source', unit: '%', dp: 2, items: [['Market tilt', 0.3], ['Size tilt', -0.8], ['Value tilt', -0.9], ['Momentum tilt', 1.5], ['Security selection', 1.4]] } },
      { h3: 'Reading the result' },
      { p: 'A small total does not mean small bets. Two tilts lost 1.70% and two gained 1.80%. Saltmarsh describes itself as a stock picker, and this year the returns agree. But it also took a large bet on momentum. If that bet had gone the other way, the year would have been poor for reasons that have nothing to do with picking shares. Return attribution tells you what happened; it does not tell you how much risk was run. That is the next job.' },
      { p: 'Clients use this in three ways. They check whether the manager is doing what was promised. They separate skill from style that could be bought cheaply. And they see how their several managers combine, since five "different" managers may share one momentum tilt.' },
      { trap: 'Use the **active** sensitivity, fund minus benchmark. Using 0.35 for size here instead of 0.40 forgets that the benchmark itself has a small negative exposure of −0.05.' },
      { key: 'Active return = sum of (active sensitivity × factor return) + security selection, and security selection is found as the remainder.' }
    ] },

    { id: 'tracking-risk', h: 'Tracking risk and the information ratio', los: [6], blocks: [
      { p: 'A manager who beats the benchmark by 1.5% might do it smoothly or by wild swings. To judge the difference we need a measure of how much active return varies.' },
      { def: ['Active risk (tracking risk, tracking error)', 'The standard deviation of active returns. All three names mean the same thing here.'] },
      { formula: 'TR = s(R_p − R_B) = √(Σ_(t=1)^n (R_(A,t) − R_A_bar)² ÷ (n − 1))', tex: '\\text{TR} = s(R_p - R_B) = \\sqrt{\\frac{\\sum_{t=1}^{n}(R_{A,t} - \\bar{R}_A)^2}{n-1}}', name: 'Tracking risk', vars: [['R_(A,t)', 'active return in period t'], ['n', 'number of periods']], where: 'The bar over `R_A` marks the average active return over the n periods.' },
      { formula: 'IR = Average active return ÷ Tracking risk', name: 'Information ratio' },
      { p: 'The **information ratio (IR)** is the active return earned for each unit of active risk. It does for a benchmark what the Sharpe ratio does for cash. The Sharpe ratio asks about return above the risk-free rate per unit of total risk. The IR asks about return above the benchmark per unit of risk relative to it.' },
      { table: { caption: 'Five years of the Orford Fund', head: ['Year', 'Fund', 'Benchmark', 'Active return', 'Deviation from average', 'Squared'], rows: [
        ['1', '10.0%', '8.0%', '2.0%', '0.5', '0.25'],
        ['2', '−5.0%', '−4.0%', '−1.0%', '−2.5', '6.25'],
        ['3', '14.0%', '11.0%', '3.0%', '1.5', '2.25'],
        ['4', '6.5%', '6.0%', '0.5%', '−1.0', '1.00'],
        ['5', '12.0%', '9.0%', '3.0%', '1.5', '2.25']
      ] } },
      { worked: { title: 'Worked example: Orford’s tracking risk and information ratio', setup: 'Use the five active returns in the table.',
        steps: [
          'Average active return: `(2.0 − 1.0 + 3.0 + 0.5 + 3.0) ÷ 5 = 7.5 ÷ 5 = 1.5%`',
          'Sum of squared deviations: `0.25 + 6.25 + 2.25 + 1.00 + 2.25 = 12.00`',
          'Divide by `n − 1 = 4`: `12.00 ÷ 4 = 3.00`',
          'Tracking risk: `√3.00 = **1.73%**`',
          'Information ratio: `1.5 ÷ 1.73 = **0.87**`'
        ],
        answer: 'Orford earned 0.87% of active return for each 1% of active risk. If active returns are roughly normal, in about two years out of three the active return should fall between `1.5% − 1.73% = −0.23%` and `1.5% + 1.73% = 3.23%`.' } },
      { h3: 'Comparing managers' },
      { p: 'Suppose a rival fund averaged a larger active return, 2.4%, with tracking risk of 4.0%. Its IR is `2.4 ÷ 4.0 = 0.60`. The rival added more, but Orford added its 1.5% more consistently for the risk taken. An investor who can choose how much to allocate to each will prefer the higher ratio, as the chapter on active management shows.' },
      { h3: 'How to interpret the numbers' },
      { list: [
        '**Low tracking risk** means that returns stay close to the benchmark. It does not mean low total risk. A perfect index fund on a volatile market has almost no tracking risk and plenty of volatility.',
        '**Backward or forward looking.** Tracking risk computed from past returns is what happened. Tracking risk computed from today’s holdings and a factor model is a forecast. A manager who changes style needs the forecast.',
        '**Annualising.** Multiply monthly tracking risk by `√12`: a monthly 0.50% becomes `0.50% × √12 = 1.73%` a year. Annualise the average active return by multiplying by 12.',
        '**Few observations.** An IR from five years is a rough estimate. Luck alone can produce a good one.',
        '**The right benchmark.** With the wrong benchmark, style differences show up as active risk, and both measures lose their meaning.'
      ] },
      { p: 'In practice an IR that stays around 0.5 after costs over many years is hard to achieve. A negative IR means the manager lagged the benchmark. In that case do not rank by IR: more tracking risk makes a negative ratio look closer to zero, which rewards the worse behaviour.' },
      { trap: 'Tracking risk is the standard deviation of the differences, not the difference of the standard deviations. And divide by `n − 1`, not n, when you are given a sample of returns.' },
      { key: 'Tracking risk is the standard deviation of active return, and the information ratio is average active return divided by tracking risk: reward per unit of departure from the benchmark.' }
    ] },

    { id: 'active-risk-split', h: 'Risk attribution: splitting active risk', los: [4, 6], blocks: [
      { p: 'Active return has two sources, factor tilts and security selection. Active risk has the same two. Risk attribution measures each. It works with the **square** of active risk, a variance, because variances of unrelated pieces add up and standard deviations do not.' },
      { formula: 'Active risk squared = Active factor risk + Active specific risk', name: 'The split of active risk', where: 'Active risk squared is `s²(R_p − R_B)`.' },
      { list: [
        '**Active factor risk** is the part that comes from tilting towards or away from factors, compared with the benchmark.',
        '**Active specific risk** (also called security selection risk) is the part that comes from holding individual assets at weights different from the benchmark’s, once the factor tilts are removed.'
      ] },
      { formula: 'Active specific risk = Σ_(i=1)^n (w_(p,i) − w_(B,i))² × σ_(ε,i)²', name: 'Active specific risk', vars: [['w_(p,i)', 'weight of asset i in the portfolio'], ['w_(B,i)', 'weight of asset i in the benchmark'], ['σ_(ε,i)²', 'variance of asset i’s specific return']] },
      { p: 'There are no covariance terms because the model assumes that specific returns are unrelated across assets. A share held at its benchmark weight adds nothing, however risky it is.' },
      { worked: { title: 'Worked example: specific risk from four positions', setup: 'Four of Saltmarsh’s positions have active weights of +4%, +3%, −2% and −5%. Their specific volatilities are 25%, 30%, 20% and 15%.',
        steps: [
          'First: `(0.04 × 25)² = 1.00² = 1.0000`',
          'Second: `(0.03 × 30)² = 0.90² = 0.8100`',
          'Third: `(−0.02 × 20)² = 0.40² = 0.1600`',
          'Fourth: `(−0.05 × 15)² = 0.75² = 0.5625`',
          'Sum: `1.0000 + 0.8100 + 0.1600 + 0.5625 = **2.5325**`'
        ],
        answer: 'These four positions add 2.5325 in units of percent squared. Shares held at less than their benchmark weight add risk just as extra holdings do. Saltmarsh’s other active positions add 14.9650, for a total active specific risk of 17.4975.' } },
      { p: 'Percent squared looks strange, but it is just the unit of a variance when returns are in percent. A volatility of 4% has a variance of 16. Take the square root at the end to return to percent.' },
      { h3: 'What the split says about a manager' },
      { p: 'With the split in hand, you can tell different kinds of manager apart without asking them. Compare three funds, using a model with industry factors and style factors.' },
      { table: { caption: 'Active risk squared for three funds (percent squared)', head: ['Fund', 'Industry factors', 'Style factors', 'Total factor', 'Active specific', 'Active risk squared', 'Active risk'], rows: [
        ['Kestrel', '4.00', '5.00', '9.00', '16.00', '25.00', '5.0%'],
        ['Lapwing', '36.00', '9.00', '45.00', '4.00', '49.00', '7.0%'],
        ['Merlin', '0.10', '0.20', '0.30', '1.95', '2.25', '1.5%']
      ] } },
      { worked: { title: 'Worked example: shares of active risk squared', setup: 'Find the percentage of active risk squared that comes from each source, and describe the managers.',
        steps: [
          'Kestrel: factor `9.00 ÷ 25.00 = 36%`, specific `16.00 ÷ 25.00 = 64%`',
          'Lapwing: factor `45.00 ÷ 49.00 = 91.8%`, specific `4.00 ÷ 49.00 = 8.2%`',
          'Merlin: factor `0.30 ÷ 2.25 = 13.3%`, specific `1.95 ÷ 2.25 = 86.7%`',
          'Lapwing’s industry bets alone: `36.00 ÷ 49.00 = 73.5%`'
        ],
        answer: 'Kestrel is a stock picker with some tilts. Lapwing is a sector rotator: nearly all its risk is factor risk and most of that is industry bets. Merlin stays close to its index and takes tiny, mostly stock-specific bets.' } },
      { trap: 'Percentages show the mix, absolute numbers show the size. Merlin has a larger percentage of specific risk than Kestrel, 86.7% against 64%, but in absolute terms Kestrel takes far more: 16.00 against 1.95. Read which one the question asks for.' },
      { p: 'The same arithmetic works for **total risk**. If a fund is judged against cash and not a benchmark, use its full sensitivities and full weights instead of the active ones. The variance then splits into systematic risk and specific risk.' },
      { key: 'Active risk squared = active factor risk + active specific risk; the mix shows what kind of manager it is and the total shows how far they stray.' }
    ] },

    { id: 'fmcar', h: 'Which factor adds the most active risk?', los: [4, 6], blocks: [
      { p: 'Active factor risk is one number for all the tilts together. To act on it, a manager wants to know how much each tilt contributes. That depends on three things: how big the tilt is, how volatile the factor is, and how the factor moves with the manager’s other tilts.' },
      { formula: 'Active factor risk = Σ_(j=1)^K Σ_(k=1)^K b_(a,j) × b_(a,k) × Cov(F_j, F_k)', name: 'Active factor risk', vars: [['b_(a,j)', 'active sensitivity to factor j: portfolio less benchmark'], ['Cov(F_j, F_k)', 'covariance between factors j and k; when `j = k` it is the variance']] },
      { p: 'This is the usual portfolio variance formula, with active sensitivities in place of weights and factors in place of assets. To find one factor’s contribution, keep only the terms that start with that factor.' },
      { formula: 'FMCAR_j = (b_(a,j) × Σ_(k=1)^K b_(a,k) × Cov(F_j, F_k)) ÷ Active risk squared', tex: '\\text{FMCAR}_j = \\frac{b_{a,j}\\,\\sum_{k=1}^{K} b_{a,k}\\,\\text{Cov}(F_j, F_k)}{\\text{Active risk squared}}', name: 'Factor’s marginal contribution to active risk squared (FMCAR)', where: 'The sum in the top line includes the factor’s own variance (the term where `k = j`).' },
      { p: 'The tilts for Saltmarsh were found earlier: 0.05 on the market, 0.40 on size, −0.30 on value and 0.30 on momentum. The risk system supplies the covariances.' },
      { table: { caption: 'Annual factor covariance matrix (percent squared)', head: ['', 'RMRF', 'SMB', 'HML', 'WML'], rows: [
        ['RMRF', '225', '30', '−15', '−25'],
        ['SMB', '30', '100', '10', '−10'],
        ['HML', '−15', '10', '100', '−40'],
        ['WML', '−25', '−10', '−40', '196']
      ] } },
      { p: 'The diagonal holds the variances. The market’s 225 is a volatility of 15%, and momentum’s 196 is a volatility of 14%. The matrix is symmetric, because the covariance of size with value is the covariance of value with size.' },
      { worked: { title: 'Worked example: Saltmarsh’s active factor risk, one factor at a time', setup: 'For each factor, multiply its row of the matrix by the four tilts and add up. Then multiply by the factor’s own tilt.',
        steps: [
          'RMRF row: `0.05 × 225 + 0.40 × 30 + (−0.30) × (−15) + 0.30 × (−25) = 11.25 + 12.00 + 4.50 − 7.50 = 20.25`',
          'RMRF contribution: `0.05 × 20.25 = **1.0125**`',
          'SMB row: `0.05 × 30 + 0.40 × 100 + (−0.30) × 10 + 0.30 × (−10) = 1.50 + 40.00 − 3.00 − 3.00 = 35.50`',
          'SMB contribution: `0.40 × 35.50 = **14.2000**`',
          'HML row: `0.05 × (−15) + 0.40 × 10 + (−0.30) × 100 + 0.30 × (−40) = −0.75 + 4.00 − 30.00 − 12.00 = −38.75`',
          'HML contribution: `−0.30 × (−38.75) = **11.6250**`',
          'WML row: `0.05 × (−25) + 0.40 × (−10) + (−0.30) × (−40) + 0.30 × 196 = −1.25 − 4.00 + 12.00 + 58.80 = 65.55`',
          'WML contribution: `0.30 × 65.55 = **19.6650**`',
          'Active factor risk: `1.0125 + 14.2000 + 11.6250 + 19.6650 = **46.5025**`'
        ],
        answer: 'The factor tilts alone would give an active risk of `√46.5025 = 6.82%`.' } },
      { worked: { title: 'Worked example: total active risk and the FMCARs', setup: 'Active specific risk is 17.4975, from the last section.',
        steps: [
          'Active risk squared: `46.5025 + 17.4975 = **64.0000**`',
          'Active risk: `√64 = **8.0%**`',
          'FMCAR of RMRF: `1.0125 ÷ 64 = 1.6%`',
          'FMCAR of SMB: `14.2000 ÷ 64 = 22.2%`',
          'FMCAR of HML: `11.6250 ÷ 64 = 18.2%`',
          'FMCAR of WML: `19.6650 ÷ 64 = 30.7%`',
          'All factors: `46.5025 ÷ 64 = 72.7%`. Specific: `17.4975 ÷ 64 = 27.3%`'
        ],
        answer: 'Momentum is the largest single source of active risk, bigger than all the stock picking put together.' } },
      { fig: { type: 'bars', title: 'Where Saltmarsh’s active risk squared comes from', unit: '%', dp: 1, items: [['Market', 1.6], ['Size', 22.2], ['Value', 18.2], ['Momentum', 30.7], ['Active specific', 27.3]] } },
      { h3: 'A contribution can be negative' },
      { p: 'A tilt can lower risk if it offsets the others. Take two factors, each with a variance of 100, and a covariance of 60. With one tilt of 0.40, active factor risk is `0.40² × 100 = 16.0`. Add a small opposite tilt of −0.10 to the second factor. Its contribution is `−0.10 × (0.40 × 60 − 0.10 × 100) = −0.10 × 14 = −1.4`.' },
      { p: 'The first factor’s contribution falls to `0.40 × (0.40 × 100 − 0.10 × 60) = 13.6`. The total is `13.6 − 1.4 = 12.2`, down from 16.0. The second tilt is a hedge, and its negative FMCAR says so.' },
      { h3: 'Reading return and risk together' },
      { table: { caption: 'Saltmarsh’s year in one table', head: ['Source', 'Active return', 'Share of active risk squared'], rows: [
        ['Factor tilts', '0.10%', '72.7%'],
        ['Security selection', '1.40%', '27.3%'],
        ['Total', '1.50%', '100%']
      ] } },
      { p: 'This table is worth more than either half. Saltmarsh’s information ratio, if 1.5% is what it earns in a normal year, is `1.5 ÷ 8.0 = 0.19`, which is poor. But the stock picking earned 1.40% with a risk of `√17.4975 = 4.18%`, a ratio of `1.40 ÷ 4.18 = 0.33`. The tilts took nearly three quarters of the risk and brought in almost nothing. The advice writes itself: cut the style tilts, keep the stock picking.' },
      { trap: 'Do not judge a factor’s risk only by the size of its tilt. Size has the largest tilt (0.40), but momentum contributes more because its variance is nearly twice as large. And do not leave out the covariance terms: `0.40² × 100 = 16.0` is not size’s contribution, 14.2 is.' },
      { key: 'A factor’s contribution is its active sensitivity times the sum of (every active sensitivity × covariance with that factor); divide by active risk squared to get FMCAR, and all the shares, with specific risk, add to 100%.' }
    ] },

    { id: 'construction', h: 'Building portfolios: passive, active and rules-based', los: [4], blocks: [
      { p: 'Attribution looks backwards. The same model also works forwards. If you know how each asset loads on each factor, you can choose holdings that give a portfolio exactly the factor exposures you want.' },
      { h3: 'Passive management: tracking an index with fewer names' },
      { p: 'An index with 3,000 members is costly to hold in full, since many of the small ones hardly trade. The manager can instead hold a few hundred shares chosen so that the portfolio’s **factor sensitivities match the index’s**. Active factor risk is then close to zero, and only active specific risk remains, spread thinly over many names.' },
      { worked: { title: 'Worked example: which basket tracks better?', setup: 'Two sample portfolios aim to track the same index. Basket 1 matches every factor sensitivity and has active specific risk of 1.21. Basket 2 has lower active specific risk, 0.64, but an active sensitivity of 0.15 to the size factor, whose variance is 100.',
        steps: [
          'Basket 1, active factor risk: 0. Active risk squared: `0 + 1.21 = 1.21`',
          'Basket 1, tracking risk: `√1.21 = **1.1%**`',
          'Basket 2, active factor risk: `0.15² × 100 = 2.25`',
          'Basket 2, active risk squared: `2.25 + 0.64 = 2.89`',
          'Basket 2, tracking risk: `√2.89 = **1.7%**`'
        ],
        answer: 'Basket 1 tracks better although its names differ more from the index. A small mismatch in one common factor costs more than many small mismatches in single shares.' } },
      { h3: 'Active management: choosing the bets' },
      { p: 'An active manager uses the model to take the risks they mean to take and no others. A stock picker with no view on style can pick favourites and then adjust the other holdings until the active sensitivities are near zero. A manager with a view that small companies will do well can raise the size tilt and leave the others alone.' },
      { p: 'A long-short manager can go further, set the market sensitivity to zero, and earn only selection returns. In every case the model gives **control**: a forecast of active risk before the trade, and a list of the tilts that crept in by accident.' },
      { p: 'It also gives a volume knob. If Saltmarsh’s client will accept only 4% of active risk, not 8%, the client can hold half in the fund and half in the benchmark. Active risk halves to `0.5 × 8.0% = 4.0%`, and so does the active return. The information ratio is unchanged.' },
      { h3: 'Rules-based management: in between' },
      { p: '**Rules-based** strategies, often sold as factor or alternatively weighted index funds, follow published rules: for example, hold the cheapest third of the index, weighted by book value, and rebalance twice a year. They depart from the market-weighted index in a systematic way in order to earn a factor premium such as value, momentum or low volatility.' },
      { p: 'There are no discretionary decisions, so fees are usually lower than for active funds and the approach is transparent.' },
      { p: 'Multifactor models are used both to design these funds and to check them. A "value" fund may turn out to have a large accidental tilt to small companies or to banks. A model shows it. Combining several factors, such as value with momentum, which often move in opposite directions, can smooth the results.' },
      { table: { caption: 'What each approach asks of the factor model', head: ['Approach', 'Active factor sensitivities', 'Main source of active risk', 'Use of the model'], rows: [
        ['Passive', 'Close to zero on every factor', 'A little specific risk', 'Match the index with fewer holdings'],
        ['Active', 'Chosen on purpose, others near zero', 'Selection, tilts or both', 'Take intended risks, remove accidental ones'],
        ['Rules-based', 'Large on the targeted factors', 'Factor tilts', 'Build the tilt and check for side effects']
      ] } },
      { trap: 'A fund that follows fixed rules is not automatically passive in the sense of low active risk. A rules-based value fund can have large tracking risk against the broad market index.' },
      { key: 'Match all the index’s sensitivities to track it, set chosen tilts to be active, or let published rules set the tilts; in each case the model shows the intended and the accidental exposures.' }
    ] },

    { id: 'factor-portfolios', h: 'Factor portfolios and tracking portfolios', los: [0, 4], blocks: [
      { p: 'Two special portfolios are the building blocks of factor investing. Both are found by solving for weights that give a chosen set of sensitivities.' },
      { def: ['Factor portfolio', 'A well-diversified portfolio with a sensitivity of 1 to one factor and 0 to all the others. It is a pure bet on that factor.'] },
      { def: ['Tracking portfolio', 'A portfolio built to have a chosen set of factor sensitivities, usually those of a benchmark or of another portfolio that it is meant to copy.'] },
      { p: 'We return to the growth and confidence market. P has sensitivities (1.0, 0.5) and an expected return of 9.0%. Q has (0.5, 1.0) and 7.5%. R has (1.5, −0.5) and 9.5%.' },
      { worked: { title: 'Worked example: the growth factor portfolio', setup: 'Find weights in P, Q and R that give a sensitivity of 1 to growth and 0 to confidence.',
        steps: [
          'Weights: `w_P + w_Q + w_R = 1`',
          'Growth: `1.0 × w_P + 0.5 × w_Q + 1.5 × w_R = 1`',
          'Confidence: `0.5 × w_P + 1.0 × w_Q − 0.5 × w_R = 0`',
          'Growth minus weights: `−0.5 × w_Q + 0.5 × w_R = 0`, so `w_Q = w_R` and `w_P = 1 − 2 × w_Q`',
          'Into the confidence equation: `0.5 − w_Q + w_Q − 0.5 × w_Q = 0`, so `w_Q = 1`',
          'So `w_R = 1` and `w_P = −1`: short 100% of P, long 100% of Q and 100% of R',
          'Expected return: `−1 × 9.0% + 1 × 7.5% + 1 × 9.5% = **8.0%**`'
        ],
        answer: 'The return above the 3% risk-free rate is `8.0% − 3% = 5%`, which is exactly the growth premium `λ₁`. This is what a factor risk premium is: the reward on a pure factor portfolio.' } },
      { p: 'The same steps for confidence give weights of −3 in P, 3 in Q and 1 in R. Check them: growth `−3 × 1.0 + 3 × 0.5 + 1 × 1.5 = 0`, confidence `−3 × 0.5 + 3 × 1.0 + 1 × (−0.5) = 1`. The expected return is `−3 × 9.0% + 3 × 7.5% + 1 × 9.5% = 5.0%`, which is 3% plus the confidence premium of 2%.' },
      { h3: 'What factor portfolios are for' },
      { p: 'A manager who expects growth to surprise on the upside buys the growth factor portfolio. The position gains if they are right about growth, and confidence does not matter. A manager who has an unwanted exposure can sell it.' },
      { worked: { title: 'Worked example: hedging an unwanted tilt', setup: 'A $100 million fund has a growth sensitivity 0.20 above its target. Remove the excess with the growth factor portfolio.',
        steps: [
          'Excess exposure in money: `0.20 × $100 million = $20 million` of growth sensitivity',
          'One dollar of the growth factor portfolio has a sensitivity of 1, so sell $20 million of it short',
          'Put the $20 million of proceeds in the risk-free asset, which has no factor sensitivity',
          'If growth surprises by −2%, the unwanted tilt loses `0.20 × 2% × $100 million = $400,000`. The short position gains `$20 million × 2% = $400,000`'
        ],
        answer: 'The growth surprise no longer matters, and the confidence exposure is untouched. The cost is the premium given up: `$20 million × 5% = $1 million` a year.' } },
      { h3: 'Building a tracking portfolio' },
      { worked: { title: 'Worked example: copying a benchmark’s sensitivities', setup: 'A benchmark has sensitivities of 1.10 to growth and 0.25 to confidence. Build a tracking portfolio from P, Q and R.',
        steps: [
          'Weights: `w_P + w_Q + w_R = 1`',
          'Growth: `1.0 × w_P + 0.5 × w_Q + 1.5 × w_R = 1.10`. Subtract the weights equation: `−0.5 × w_Q + 0.5 × w_R = 0.10`, so `w_R = w_Q + 0.20`',
          'Then `w_P = 1 − w_Q − w_R = 0.80 − 2 × w_Q`',
          'Confidence: `0.5 × (0.80 − 2 × w_Q) + w_Q − 0.5 × (w_Q + 0.20) = 0.25`',
          'Tidy up: `0.40 − w_Q + w_Q − 0.5 × w_Q − 0.10 = 0.25`, so `0.5 × w_Q = 0.05` and `w_Q = 0.10`',
          'So `w_R = 0.30` and `w_P = 0.60`',
          'Check growth: `0.60 × 1.0 + 0.10 × 0.5 + 0.30 × 1.5 = 0.60 + 0.05 + 0.45 = 1.10`',
          'Check confidence: `0.60 × 0.5 + 0.10 × 1.0 − 0.30 × 0.5 = 0.30 + 0.10 − 0.15 = 0.25`',
          'Expected return: `0.60 × 9.0% + 0.10 × 7.5% + 0.30 × 9.5% = 5.40% + 0.75% + 2.85% = **9.0%**`. APT agrees: `3% + 1.10 × 5% + 0.25 × 2% = 9.0%`'
        ],
        answer: 'Hold 60% in P, 10% in Q and 30% in R. The portfolio reacts to growth and confidence just as the benchmark does.' } },
      { p: 'There is a shortcut once you have the factor portfolios. Hold 1.10 of the growth portfolio, 0.25 of the confidence portfolio, and the rest, `1 − 1.10 − 0.25 = −0.35`, in the risk-free asset (that is, borrow 35%). The expected return is `1.10 × 8.0% + 0.25 × 5.0% − 0.35 × 3% = 8.80% + 1.25% − 1.05% = 9.0%`, the same.' },
      { p: 'Tracking portfolios have two main uses. A passive manager uses one to follow an index. An active manager builds one with the benchmark’s factor sensitivities out of the shares they like best, so that all the active risk comes from selection. And you have already used a third: the "copy" in every arbitrage was a tracking portfolio for the mispriced asset.' },
      { trap: 'A factor portfolio usually needs short positions, so its weights can be negative or above 100%. They must still sum to 1. If your weights do not sum to 1, a risk-free position is missing or there is an arithmetic slip.' },
      { key: 'A factor portfolio has a sensitivity of 1 to one factor and 0 to the rest; a tracking portfolio matches a chosen set of sensitivities; both come from solving for the weights.' }
    ] },

    { id: 'strategic', h: 'Why several dimensions of risk help the big decisions', los: [5], blocks: [
      { p: 'Finally, the largest decision of all: which risks should an investor hold in the long run? In a CAPM world the answer is the same for everyone. Hold the market, and add cash or borrowing to suit your nerves. In a world with several priced risks, the answer depends on who you are.' },
      { p: 'Each priced factor has a premium because **the average investor dislikes that risk**. If you mind it less than average, you can carry it and be paid for something that hardly hurts you. If you mind it more, you should hold less than average, even though the expected return falls. The question changes from "how much risk?" to "**which risks do I have an advantage in bearing?**"' },
      { eg: 'A tall person and a short person see the same job advert: "Change light bulbs in high ceilings, paid by the hour." The pay is set by what the average person needs in order to accept. For the tall person it is easy money. Look for the risks where you are the tall person.' },
      { h3: 'Where an advantage comes from' },
      { list: [
        '**A long horizon and little need for cash.** A young sovereign fund or an endowment with small withdrawals can wait out bad years. It can hold assets that are illiquid or that fall in crises, and collect those premiums.',
        '**Other income that does not depend on the economy.** Someone with a secure pension or a tenured job can bear recession risk better than someone whose job disappears in a recession.',
        '**Liabilities that move with a factor.** A pension fund that owes inflation-linked benefits is hurt by inflation already. Assets with a positive inflation sensitivity reduce its overall risk.',
        '**Knowledge.** An investor with real skill at judging one type of risk can choose to take more of it.'
      ] },
      { worked: { title: 'Worked example: same expected return, different risks', setup: 'In the growth and confidence market, portfolio M has sensitivities of 1.2 and 0.25, and portfolio N has 0.6 and 1.75. Ravi is a site engineer whose job and bonus depend on economic growth. Which portfolio suits him?',
        steps: [
          'M: `3% + 1.2 × 5% + 0.25 × 2% = 3% + 6.0% + 0.5% = 9.5%`',
          'N: `3% + 0.6 × 5% + 1.75 × 2% = 3% + 3.0% + 3.5% = 9.5%`',
          'Expected returns are equal, so the choice is about risk',
          'In a recession with growth 3% below forecast, M loses `1.2 × 3% = 3.6%` against expectations and N loses `0.6 × 3% = 1.8%`',
          'That is the same recession in which Ravi’s bonus vanishes'
        ],
        answer: 'N suits Ravi. It halves the hit in the state of the world where he can least afford it. He takes more confidence risk instead, which his pay does not already depend on. A tenured professor with a safe income could take M.' } },
      { p: 'A one-number view of risk cannot make this distinction. If M and N have the same volatility, or the same market beta, mean-variance analysis and CAPM call them equally risky. The factor view shows that they fail in different conditions.' },
      { h3: 'Better diversification' },
      { p: 'Counting asset classes is not the same as diversifying risks. Shares, high-yield bonds, private equity and property look like four things, but all of them depend heavily on growth. Listing factor exposures shows concentration that the pie chart hides.' },
      { p: 'Recall the Fenland fund, with a growth sensitivity of 0.51 and an inflation sensitivity of −0.85. Suppose Fenland is a pension fund with inflation-linked benefits, so inflation is the risk it can least afford.' },
      { worked: { title: 'Worked example: repairing a factor exposure', setup: 'Move 20% of the fund from government bonds (−0.6 growth, −1.4 inflation) to inflation-linked bonds (−0.3 growth, 0.5 inflation).',
        steps: [
          'Change in inflation sensitivity: `0.20 × (0.5 − (−1.4)) = 0.20 × 1.9 = +0.38`',
          'New inflation sensitivity: `−0.85 + 0.38 = **−0.47**`',
          'Change in growth sensitivity: `0.20 × (−0.3 − (−0.6)) = 0.20 × 0.3 = +0.06`',
          'New growth sensitivity: `0.51 + 0.06 = **0.57**`'
        ],
        answer: 'One switch between two kinds of government bond cuts the inflation exposure by almost half and barely changes the growth exposure.' } },
      { h3: 'Keep some doubt' },
      { list: [
        '**Premiums are not promises.** Value and momentum have both had long, painful losing stretches. An advantage in bearing a risk is worth something only if you can hold on.',
        '**Some factors are flukes.** Researchers have tested hundreds. By chance alone some will look good in past data. Prefer factors with an economic reason and evidence from many markets and periods.',
        '**Sensitivities drift.** They are estimates from past data, and they change as companies and portfolios change.',
        '**Crowding.** When a factor becomes popular its prices rise and its future premium can shrink.'
      ] },
      { trap: 'More dimensions do not mean that every investor should hold every factor. The benefit comes from matching exposures to the investor’s own circumstances, which can mean avoiding a factor that pays well.' },
      { key: 'Thinking in several risk dimensions lets investors take the risks they can bear better than others and avoid those that hit when they are already hurting, and it shows concentration that asset-class labels hide.' }
    ] }
  ],
  recap: [
    'A multifactor model explains returns with several common factors plus an asset-specific part, and only factor risk can earn a premium.',
    'APT rests on three assumptions: a factor model describes returns, investors can build well-diversified portfolios, and no arbitrage exists among them.',
    'Under APT, expected return equals the risk-free rate plus each sensitivity times its factor premium, but APT does not name the factors.',
    'Factor premiums can be found by solving the APT equations of fairly priced, well-diversified portfolios, one portfolio for each unknown.',
    'An arbitrage earns a positive expected profit with no risk and no money down: buy the higher-return side and short an equal-sensitivity copy.',
    'The Carhart model uses the market, size, value and momentum, and average return that they leave unexplained is alpha.',
    'In a macroeconomic model the factors are surprises, so the intercept is the expected return and the sensitivities are regression slopes.',
    'In a fundamental model the sensitivities are standardised attributes, the factor returns come from cross-sectional regressions, and the intercept is not the expected return.',
    'Statistical models extract factors from past returns with factor analysis or principal components; they need few assumptions but are hard to interpret.',
    'Active return equals active sensitivities times factor returns, plus security selection as the remainder.',
    'Tracking risk is the standard deviation of active returns, and the information ratio is average active return divided by tracking risk.',
    'Active risk squared equals active factor risk plus active specific risk, and each factor’s share depends on its tilt, its variance and its covariances.',
    'Matching the benchmark’s factor sensitivities is the key to tracking it; choosing tilts, or letting rules choose them, is how portfolios depart from it.',
    'A factor portfolio isolates one factor, and investors should seek the factor risks that they can bear more easily than the average investor.'
  ],
  formulas: [
    ['CAPM', 'E(R_i) = R_F + β_i × (E(R_M) − R_F)'],
    ['APT', 'E(R_p) = λ₀ + λ₁ × b_(p,1) + λ₂ × b_(p,2) + ... + λ_K × b_(p,K)'],
    ['Carhart four-factor model', 'R_p − R_F = a_p + b_(p,1) × RMRF + b_(p,2) × SMB + b_(p,3) × HML + b_(p,4) × WML + ε_p'],
    ['General multifactor model', 'R_i = a_i + b_(i,1) × F₁ + b_(i,2) × F₂ + ... + b_(i,K) × F_K + ε_i'],
    ['Macroeconomic model', 'R_i = E(R_i) + b_(i,1) × F_GDP + b_(i,2) × F_INF + ε_i'],
    ['Standardised sensitivity', 'b_(i,k) = (Attribute_(i,k) − Average_k) ÷ σ_k'],
    ['Active return', 'R_A = R_p − R_B'],
    ['Active return attribution', 'R_A = Σ_(k=1)^K (b_(p,k) − b_(B,k)) × F_k + Security selection'],
    ['Tracking risk', 'TR = s(R_p − R_B)'],
    ['Information ratio', 'IR = Average active return ÷ Tracking risk'],
    ['Active risk squared', 'Active risk squared = Active factor risk + Active specific risk'],
    ['Active specific risk', 'Active specific risk = Σ_(i=1)^n (w_(p,i) − w_(B,i))² × σ_(ε,i)²'],
    ['Active factor risk', 'Active factor risk = Σ_(j=1)^K Σ_(k=1)^K b_(a,j) × b_(a,k) × Cov(F_j, F_k)'],
    ['Factor’s marginal contribution to active risk squared', 'FMCAR_j = (b_(a,j) × Σ_(k=1)^K b_(a,k) × Cov(F_j, F_k)) ÷ Active risk squared']
  ],
  glossary: [
    ['Factor', 'a common influence that moves the returns of many assets at once'],
    ['Factor sensitivity', 'how much an asset’s return changes for a one-unit move in a factor, with other factors unchanged'],
    ['Factor risk premium', 'the expected return above the risk-free rate on a pure factor portfolio'],
    ['Priced risk', 'a systematic risk that investors are paid to bear'],
    ['Asset-specific risk', 'risk that belongs to one asset and can be diversified away'],
    ['Well-diversified portfolio', 'a portfolio with so many holdings that specific risk can be ignored'],
    ['Arbitrage opportunity', 'a chance to earn an expected positive net profit with no risk and no net investment'],
    ['Pricing line or plane', 'all the combinations of sensitivity and expected return that the APT equation calls fair'],
    ['Momentum (WML)', 'the return on past winners less the return on past losers'],
    ['Surprise', 'the actual value of an economic variable less its predicted value'],
    ['Standardised sensitivity', 'a company attribute expressed as standard deviations from the average company'],
    ['Cross-sectional regression', 'a regression across many assets in one period, used to estimate factor returns'],
    ['Time-series regression', 'a regression for one asset over many periods, used to estimate its sensitivities'],
    ['Factor analysis', 'a statistical method that finds the portfolios that best explain the covariances of returns'],
    ['Principal components analysis', 'a statistical method that finds the portfolios that best explain the variances of returns'],
    ['Active return', 'portfolio return less benchmark return'],
    ['Active factor sensitivity', 'portfolio sensitivity less benchmark sensitivity, also called a tilt'],
    ['Security selection', 'the part of active return that factor tilts do not explain'],
    ['Active risk', 'the standard deviation of active returns, also called tracking risk or tracking error'],
    ['Information ratio', 'average active return divided by active risk'],
    ['Active factor risk', 'the part of active risk squared that comes from factor tilts'],
    ['Active specific risk', 'the part of active risk squared that comes from active weights in individual assets'],
    ['FMCAR', 'the share of active risk squared contributed by one factor'],
    ['Factor portfolio', 'a portfolio with a sensitivity of 1 to one factor and 0 to all the others'],
    ['Tracking portfolio', 'a portfolio built to have a chosen set of factor sensitivities']
  ],
  checks: [
    ['3+1.2*5', '9%'], ['500*499/2', '124,750'], ['500*499/2+500', '125,250'], ['500*5+15+500', '3,015'], ['5*6/2', '15'], ['3015/125250*100', '2.4%'],
    ['3+1.2*5+0.5*2', '10.0%'], ['3+0.8*5-0.4*2', '6.2%'], ['-0.4*2', '−0.8%'],
    ['(10-6)/(1.4-0.6)', '5'], ['6-0.6*5', '3'],
    ['((9.5-9)*2-(9-7.5)*2)/-1', '2'], ['3+0.5*5+1*2', '7.5'], ['3+1.5*5-0.5*2', '9.5'], ['3+1*5+0.5*2', '9.0'],
    ['(1.4-1)/(1.4-0.6)', '0.5'], ['0.5*6+0.5*10', '8%'], ['100000*(0.09-0.08)', '1,000'],
    ['6+0.6*2', '7.2%'], ['10+1.4*2', '12.8%'], ['(6+0.6*2+10+1.4*2)/2', '10.0%'], ['9+2', '11.0%'], ['6-0.6*2', '4.8%'], ['10-1.4*2', '7.2%'], ['(4.8+7.2)/2', '6.0%'], ['9-2', '7.0%'],
    ['(1.4-0.8)/0.8', '0.75'], ['0.75*6+0.25*10', '7.0%'], ['0.75*6+0.25*10-6.5', '0.5%'],
    ['3+1*5+0.4*2', '8.8%'], ['0.6*9+0.2*7.5+0.2*9.5', '8.8%'], ['9.4-(0.6*9+0.2*7.5+0.2*9.5)', '0.6%'], ['0.6*0.5+0.2*1-0.2*0.5', '0.4'], ['109/1.08', '100.93'],
    ['0.95*5', '4.75%'], ['0.4*2-0.3*3+0.2*4', '0.70%'], ['0.95*5+0.4*2-0.3*3+0.2*4', '5.45%'], ['3+0.95*5+0.4*2-0.3*3+0.2*4', '8.45%'], ['3+0.95*5', '7.75%'], ['6.1-5.45', '0.65%'], ['6.1-4.75', '1.35%'],
    ['9+1.5*(3.1-2.5)-0.8*(3.5-3)+0.7', '10.2%'], ['3.1-2.5', '0.6%'], ['0.6*9+0.4*5.76', '7.704%'], ['0.6*1.5+0.4*0.3', '1.02'], ['-0.6*0.8-0.4*1.2', '−0.96'], ['0.6*0.7-0.4*0.2', '0.34%'],
    ['1.02*0.6', '0.612%'], ['7.704+1.02*0.6-0.96*0.5+0.34', '8.176%'], ['0.6*(9+0.9-0.4+0.7)+0.4*(5.76+0.18-0.6-0.2)', '8.176%'], ['5.76+0.3*0.6-1.2*0.5-0.2', '5.14%'],
    ['3+1.5*3.2+0.8*1.5', '9%'], ['3+0.3*3.2+1.2*1.5', '5.76%'], ['0.3*3.2', '0.96%'],
    ['(12-18)/6', '−1.0'], ['(4.5-2.5)/1', '+2.0'], ['(10-8)/4', '+0.5'],
    ['(-1.5*0.6-0.5*0.7+0.5*1.5+1.5*2)/(2*1.5**2+2*0.5**2)', '0.50%'], ['(0.6+0.7+1.2+1.5+2)/5', '1.20%'], ['-1.5*0.6-0.5*0.7+0.5*1.5+1.5*2', '2.50'], ['2*1.5**2+2*0.5**2', '5.00'],
    ['1.2+0.4+2*0.45+0.5*0.6', '2.80%'], ['3.3-(1.2+0.4+2*0.45+0.5*0.6)', '0.50%'], ['2*0.45', '0.90%'],
    ['(1+0.8)/2*100', '90%'], ['(1-0.8)/2*100', '10%'],
    ['-0.4*0.6-0.1*0.3+0.2*0.9+0.3*2', '0.51'], ['-0.4*1.4+0.1*0.5-0.2*0.5-0.3*0.8', '−0.85'], ['-0.85*1.5', '−1.275%'], ['-0.51-0.85*1.5', '−1.785%'],
    ['1.1*1.2', '1.32%'], ['1.1*1.2+0.6*0.8-0.15+0.2*0.5', '1.75%'], ['2-1.75', '0.25%'],
    ['12.4-10.9', '1.5%'], ['0.35+0.05', '0.40'], ['-0.2-0.1', '−0.30'], ['0.4*-2', '−0.80%'], ['-0.3*3', '−0.90%'], ['0.05*6-0.4*2-0.3*3+0.3*5', '0.10%'], ['1.5-(0.05*6-0.4*2-0.3*3+0.3*5)', '1.40%'], ['1.4/1.5*100', '93%'], ['0.8+0.9', '1.70%'], ['0.3+1.5', '1.80%'],
    ['(2-1+3+0.5+3)/5', '1.5%'], ['0.25+6.25+2.25+1+2.25', '12.00'],
    ['(()=>{const a=[10-8,-5+4,14-11,6.5-6,12-9],m=a.reduce((p,q)=>p+q)/5;return Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/4)})()', '1.73%'],
    ['(()=>{const a=[10-8,-5+4,14-11,6.5-6,12-9],m=a.reduce((p,q)=>p+q)/5;return m/Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/4)})()', '0.87'],
    ['1.5-1.73', '−0.23%'], ['1.5+1.73', '3.23%'], ['2.4/4', '0.60'], ['0.5*Math.sqrt(12)', '1.73%'],
    ['(0.04*25)**2+(0.03*30)**2+(0.02*20)**2+(0.05*15)**2', '2.5325'], ['(0.05*15)**2', '0.5625'], ['17.4975-2.5325', '14.9650'],
    ['9/25*100', '36%'], ['16/25*100', '64%'], ['45/49*100', '91.8%'], ['4/49*100', '8.2%'], ['0.3/2.25*100', '13.3%'], ['1.95/2.25*100', '86.7%'], ['36/49*100', '73.5%'], ['Math.sqrt(4+5+16)', '5.0%'], ['Math.sqrt(36+9+4)', '7.0%'], ['Math.sqrt(0.1+0.2+1.95)', '1.5%'],
    ['0.05*225+0.4*30+0.3*15-0.3*25', '20.25'], ['0.05*(0.05*225+0.4*30+0.3*15-0.3*25)', '1.0125'], ['0.05*30+0.4*100-0.3*10-0.3*10', '35.50'], ['0.4*(0.05*30+0.4*100-0.3*10-0.3*10)', '14.2000'],
    ['-0.05*15+0.4*10-0.3*100-0.3*40', '−38.75'], ['-0.3*(-0.05*15+0.4*10-0.3*100-0.3*40)', '11.6250'], ['-0.05*25-0.4*10+0.3*40+0.3*196', '65.55'], ['0.3*(-0.05*25-0.4*10+0.3*40+0.3*196)', '19.6650'],
    ['0.05**2*225+0.4**2*100+0.3**2*100+0.3**2*196+2*(0.05*0.4*30+0.05*0.3*15-0.05*0.3*25-0.4*0.3*10-0.4*0.3*10+0.3*0.3*40)', '46.5025'],
    ['Math.sqrt(46.5025)', '6.82%'], ['Math.sqrt(46.5025+17.4975)', '8.0%'], ['1.0125/64*100', '1.6%'], ['14.2/64*100', '22.2%'], ['11.625/64*100', '18.2%'], ['19.665/64*100', '30.7%'], ['46.5025/64*100', '72.7%'], ['17.4975/64*100', '27.3%'],
    ['0.4*0.4*100', '16.0'], ['-0.1*(0.4*60-0.1*100)', '−1.4'], ['0.4*(0.4*100-0.1*60)', '13.6'], ['0.16*100+0.01*100-2*0.4*0.1*60', '12.2'],
    ['1.5/8', '0.19'], ['Math.sqrt(17.4975)', '4.18%'], ['1.4/Math.sqrt(17.4975)', '0.33'],
    ['Math.sqrt(1.21)', '1.1%'], ['0.15**2*100', '2.25'], ['Math.sqrt(0.15**2*100+0.64)', '1.7%'], ['0.5*8', '4.0%'],
    ['-9+7.5+9.5', '8.0%'], ['-3*9+3*7.5+9.5', '5.0%'], ['20*0.05', '1'], ['0.2*0.02*100e6', '400,000'], ['20e6*0.02', '400,000'],
    ['0.6*9+0.1*7.5+0.3*9.5', '9.0%'], ['0.6+0.1*0.5+0.3*1.5', '1.10'], ['0.6*0.5+0.1-0.3*0.5', '0.25'], ['3+1.1*5+0.25*2', '9.0%'], ['1.1*8+0.25*5-0.35*3', '9.0%'], ['1-1.1-0.25', '−0.35'],
    ['3+1.2*5+0.25*2', '9.5%'], ['3+0.6*5+1.75*2', '9.5%'], ['1.2*3', '3.6%'], ['0.6*3', '1.8%'],
    ['-0.85+0.2*(0.5+1.4)', '−0.47'], ['0.51+0.2*(-0.3+0.6)', '0.57'], ['0.2*1.9', '0.38']
  ]
});
