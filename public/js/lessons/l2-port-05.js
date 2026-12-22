/* Level II Portfolio Construction, Learning Module 5: Measuring and Managing Market Risk.
   Original teaching text written for this site. */
LESSON('r2-port-05', {
  minutes: 120,
  why: 'Market risk is the risk of losing money because prices, interest rates, currencies or volatilities move. This chapter gives you the three tools that banks, funds, pension plans and insurers use to measure it: value at risk, sensitivities and scenarios. You learn to work each one out by hand, to say exactly what it does and does not tell you, and to see how the numbers become limits that people have to obey and capital that a business has to hold.',
  before: ['r1-port-01', 'r1-fi-12', 'r2-deriv-02'],
  outcomes: [
    'Explain what value at risk (VaR) is and how it is used to describe the risk of a portfolio',
    'Compare the parametric (variance-covariance), historical simulation and Monte Carlo simulation methods of estimating VaR',
    'Estimate VaR with each of the three methods and interpret the result',
    'Describe the advantages and the limitations of VaR',
    'Describe the extensions of VaR: conditional VaR, incremental VaR, marginal VaR and relative VaR',
    'Describe sensitivity risk measures and scenario risk measures and compare them with VaR',
    'Show how equity, fixed-income and option exposure measures are used to measure and manage market risk and volatility risk',
    'Describe how sensitivity and scenario risk measures are used in practice',
    'Describe the advantages and limitations of sensitivity and scenario risk measures',
    'Explain the constraints used to manage market risk: risk budgeting, position limits, scenario limits and stop-loss limits',
    'Explain how risk measures are used in capital allocation decisions',
    'Describe the risk measures used by banks, asset managers, pension funds and insurers'
  ],
  sections: [
    { id: 'what-var-says', h: 'What value at risk says, and what it does not say', los: [0], blocks: [
      { p: 'Ask a fund manager “how risky is the fund?” and the honest answer could fill a report. A board wants one number. **Value at risk**, or VaR, is the most widely used attempt at that number. It takes everything the portfolio holds and turns it into a single loss amount with a probability attached.' },
      { def: ['Value at risk (VaR)', 'The smallest loss that is expected to occur a stated percentage of the time, over a stated period, given the assumptions made about the market. It is quoted in money or as a percentage of portfolio value.'] },
      { p: 'Our running example is the Larkfield Fund, an invented balanced fund worth $200 million: $120 million in shares and $80 million in government bonds. Later we will work out that its **5% one-day VaR is $2.36 million**. There are two correct ways to read that sentence, and you should be able to say both.' },
      { list: [
        '**As a minimum loss in the bad days:** on 5% of days, Larkfield is expected to lose at least $2.36 million.',
        '**As a maximum loss in the ordinary days:** on 95% of days, Larkfield is expected either to make money or to lose less than $2.36 million.'
      ] },
      { eg: 'A coastal town knows that on about one day in twenty the tide comes over the lower path. The path marks where bad days begin. It says nothing about how high the water gets on those days: it could be ankle deep, or it could be a flood. VaR is the path.' },
      { fig: { type: 'line', title: 'Larkfield’s one-day returns: VaR marks where the worst 5% begins', x: 'One-day return (%)', y: 'Relative likelihood', xTicks: [-2, -1, 0, 1, 2], series: [{ name: 'Normal curve', pts: [[-2.4, 0.002], [-2.2, 0.005], [-2, 0.012], [-1.8, 0.024], [-1.6, 0.046], [-1.4, 0.082], [-1.2, 0.134], [-1, 0.204], [-0.8, 0.289], [-0.6, 0.379], [-0.4, 0.461], [-0.2, 0.521], [0, 0.546], [0.2, 0.530], [0.4, 0.478], [0.6, 0.400], [0.8, 0.311], [1, 0.224], [1.2, 0.150], [1.4, 0.093], [1.6, 0.054], [1.8, 0.029], [2, 0.014], [2.2, 0.007], [2.4, 0.003]] }], marks: [{ x: -1.18, y: 0.140, label: '5% VaR: −1.18%' }], note: 'Five per cent of the area lies to the left of the mark. A one-day return of −1.18% on $200 million is a loss of about $2.36 million.' } },
      { p: 'Now what VaR does **not** say. It is not the most the fund can lose. In principle Larkfield can lose the whole $200 million. It is not the loss to expect on an average bad day either, because it is the **smallest** of the bad losses, not the middle of them. And it is an estimate that rests on assumptions, not a fact read off a meter.' },
      { trap: 'Exam answers love the phrase “maximum loss”. “Larkfield will not lose more than $2.36 million in a day” is wrong. “With 95% confidence, Larkfield will not lose more than $2.36 million in a day” is right. The words “with 95% confidence” or “5% of the time” carry the whole meaning, and so does the length of time.' },
      { p: 'A useful habit is to turn the probability into a frequency. A 5% one-day VaR should be beaten on about 1 trading day in 20, so a little more than once a month. A 1% one-day VaR should be beaten on about 1 day in 100, or two to three times a year. If a manager says that a 5% VaR was exceeded last month, that is news of a normal month, not of a failure.' },
      { key: 'VaR is the smallest loss expected in the worst stated percentage of periods; it marks where the bad tail starts and says nothing about how far the tail goes.' }
    ] },

    { id: 'three-elements', h: 'The three elements of a VaR statement and the choices behind it', los: [0], blocks: [
      { p: 'Every complete VaR statement has three elements. Leave one out and the number means nothing.' },
      { list: [
        '**An amount.** A sum of money, such as $2.36 million, or a percentage of value, such as 1.18%.',
        '**A time period.** One day, two weeks, a month or a year. A longer period normally gives a larger VaR.',
        '**A probability.** 5% or 1% are the usual ones. A smaller probability looks further into the tail and gives a larger VaR.'
      ] },
      { p: 'The probability can be quoted from either side. A “5% VaR” and a “95% VaR” are the same number: the first names the tail, the second names the confidence level. The 1% VaR (99% confidence) is always at least as large as the 5% VaR of the same portfolio over the same period.' },
      { h3: 'Which period and which probability?' },
      { p: 'Pick them to fit the decision. A bank’s trading desk can sell most of its positions within a day or two, so a one-day VaR is natural. A pension fund that changes its mix once a year may care about a one-year VaR. A 5% probability gives plenty of bad days to check the model against. A 1% probability speaks more about serious losses, but there are fewer observations out there, so the estimate is less reliable.' },
      { h3: 'The steps before any method can start' },
      { p: 'Whichever method you use, some work comes first. A portfolio may hold thousands of securities, so analysts describe it through a shorter list of **risk factors**: a share index, a few points on the yield curve, credit spreads, exchange rates, commodity prices, implied volatilities. Tying each holding to its factors is called **mapping**.' },
      { fig: { type: 'flow', title: 'What happens before a VaR figure appears', steps: [['Choose the terms', 'probability, period and currency'], ['Map the portfolio', 'each holding to its risk factors'], ['Pick a lookback period', 'the past data used'], ['Choose a method', 'parametric, historical or Monte Carlo'], ['Read the tail', 'find the loss at the 5% or 1% point']] } },
      { eg: 'A shop with 4,000 products does not forecast each one from scratch. It says “ice cream and cold drinks depend on temperature, umbrellas depend on rain”. Temperature and rain are the risk factors, and the link from product to weather is the mapping.' },
      { p: 'The **lookback period** is the stretch of history that supplies the data. A long one, say five years, has more observations and is likelier to include a crisis. A short one, say six months, reflects current conditions better. There is no right answer, and two honest analysts can choose differently and report different VaRs for the same portfolio.' },
      { key: 'A VaR needs an amount, a period and a probability, and behind it sit choices about risk factors, lookback and method that change the answer.' }
    ] },

    { id: 'parametric-one', h: 'Parametric VaR for a single asset', los: [1, 2], blocks: [
      { p: 'The **parametric method** (also called the variance-covariance or analytical method) assumes a shape for the distribution of returns, nearly always the normal distribution. A normal distribution is completely described by two parameters: its mean and its standard deviation. Know those two, and you know where every percentage point lies.' },
      { p: 'In a normal distribution, 5% of outcomes lie more than about 1.65 standard deviations below the mean. So the return at the 5% point is the mean minus 1.65 standard deviations. VaR is that return with its sign turned round, because losses are quoted as positive numbers.' },
      { formula: 'VaR = (z × σ − μ) × V', name: 'Parametric VaR', vars: [['z', 'number of standard deviations for the chosen probability'], ['σ', 'standard deviation of return over the VaR period'], ['μ', 'expected return over the same period'], ['V', 'market value of the portfolio']], where: 'The same thing written as a return is `μ − z × σ`, which is normally negative; drop the minus sign to quote the VaR.' },
      { table: { caption: 'The z-values to know', head: ['Probability in the tail', 'Confidence', 'z'], rows: [
        ['16%', '84%', '1.00'],
        ['5%', '95%', '1.65'],
        ['2.5%', '97.5%', '1.96'],
        ['1%', '99%', '2.33']
      ] } },
      { tip: 'The more exact figures are 1.645 for 5% and 2.326 for 1%. This chapter uses 1.65 and 2.33, the rounded values used in most teaching and exam material. If a question gives you a z-value, use that one.' },
      { h3: 'From yearly figures to daily figures' },
      { p: 'Expected returns and volatilities are usually quoted per year, but the VaR may be for a day. Returns add up over time, so a year’s expected return is shared equally between the days. Variances also add up over time if returns are independent from day to day, so the **variance** is shared equally and the standard deviation is divided by a square root. We use 250 trading days in a year.' },
      { formula: 'μ_(day) = μ_(year) ÷ 250; σ_(day) = σ_(year) ÷ √(250)', name: 'Annual to daily', vars: [['μ_(day)', 'expected daily return'], ['σ_(day)', 'daily standard deviation'], ['μ_(year)', 'expected annual return'], ['σ_(year)', 'annual standard deviation']] },
      { worked: { title: 'Worked example: the 5% one-day VaR of Larkfield’s shares alone', setup: 'The share holding is worth $120 million. Its expected return is 8% a year and its standard deviation is 18% a year.',
        steps: [
          'Daily mean: `8% ÷ 250 = 0.0320%`',
          'Daily standard deviation: `18% ÷ √(250) = 18% ÷ 15.8114 = 1.1384%`',
          'Return at the 5% point: `0.0320% − 1.65 × 1.1384% = −1.8464%`',
          'Turn the sign round and multiply by the value, in $ millions: `0.018464 × 120 = **2.216**`'
        ],
        answer: 'On 5% of days the shares alone are expected to lose at least $2.216 million, which is 1.85% of their value.' } },
      { worked: { title: 'Worked example: the same shares at 1%', setup: 'Nothing changes except the probability, so only z changes, from 1.65 to 2.33.',
        steps: [
          'Return at the 1% point: `0.0320% − 2.33 × 1.1384% = −2.6205%`',
          'In $ millions: `0.026205 × 120 = **3.145**`'
        ],
        answer: 'On 1 day in 100 the shares are expected to lose at least $3.145 million. Looking further into the tail raises the VaR by about two-fifths.' } },
      { trap: 'Two slips cost marks here. The first is dividing the standard deviation by 250 instead of by the square root of 250. The second is mixing periods: a yearly mean with a daily standard deviation. Convert both to the VaR period before you do anything else.' },
      { p: 'Look at the size of the daily mean: 0.03% against a standard deviation of 1.14%. Over a day the expected return hardly matters. That is why many practitioners set it to zero for short periods. Over a year it matters a great deal, as we will see when we scale VaR to longer horizons.' },
      { key: 'Parametric VaR takes the mean, goes z standard deviations down and turns the sign round; mean and standard deviation must both be stated for the VaR period.' }
    ] },

    { id: 'parametric-two', h: 'Parametric VaR for a two-asset portfolio', los: [1, 2], blocks: [
      { p: 'Larkfield also holds $80 million of government bonds. It is tempting to work out a VaR for the bonds and add it to the $2.216 million. That would assume that shares and bonds always have their worst days together. They do not. We need the standard deviation of the **portfolio**, and that depends on how the two move together.' },
      { table: { caption: 'Larkfield’s inputs (annual)', head: ['Asset', 'Weight', 'Expected return', 'Standard deviation'], rows: [
        ['Shares (E)', '60%', '8.0%', '18%'],
        ['Government bonds (B)', '40%', '3.5%', '7%']
      ] } },
      { p: 'The correlation between the two is 0.15. The portfolio formulas are the ones from Level I. The mean is a weighted average. The variance has a term for each asset and a term for the pair.' },
      { formula: 'μ_P = w_E μ_E + w_B μ_B; σ_P = √(w_E^2 σ_E^2 + w_B^2 σ_B^2 + 2 w_E w_B ρ σ_E σ_B)', tex: '\\begin{aligned}\\mu_P &= w_E\\mu_E + w_B\\mu_B\\\\ \\sigma_P &= \\sqrt{w_E^2\\sigma_E^2 + w_B^2\\sigma_B^2 + 2w_E w_B\\,\\rho\\,\\sigma_E\\sigma_B}\\end{aligned}', name: 'Portfolio mean and standard deviation', vars: [['w_E', 'weight in shares'], ['w_B', 'weight in bonds'], ['ρ', 'correlation between share and bond returns'], ['σ_P', 'portfolio standard deviation']], where: 'The product `ρ × σ_E × σ_B` is the covariance.' },
      { worked: { title: 'Worked example: the fund’s 5% one-day VaR, every line', setup: 'Weights 60% and 40%, correlation 0.15, value $200 million.',
        steps: [
          'Expected annual return: `0.60 × 8% + 0.40 × 3.5% = 4.8% + 1.4% = 6.2%`',
          'Share term: `0.60^2 × 0.18^2 = 0.36 × 0.0324 = 0.0116640`',
          'Bond term: `0.40^2 × 0.07^2 = 0.16 × 0.0049 = 0.0007840`',
          'Pair term: `2 × 0.60 × 0.40 × 0.15 × 0.18 × 0.07 = 0.0009072`',
          'Annual variance: `0.0116640 + 0.0007840 + 0.0009072 = 0.0133552`',
          'Annual standard deviation: `√(0.0133552) = 11.5565%`',
          'Daily mean: `6.2% ÷ 250 = 0.0248%`',
          'Daily standard deviation: `11.5565% ÷ 15.8114 = 0.7309%`',
          'Return at the 5% point: `0.0248% − 1.65 × 0.7309% = −1.1812%`',
          'In $ millions: `0.011812 × 200 = **2.362**`'
        ],
        answer: 'Larkfield’s 5% one-day VaR is $2.362 million, or 1.18% of the fund. On about one trading day in twenty it should lose at least that much.' } },
      { p: 'Compare that with the parts. On their own, the $80 million of bonds have a daily mean of 0.0140%, a daily standard deviation of 0.4427% and so a VaR of 0.7165%, or $0.573 million. Adding the two gives `2.216 + 0.573 = 2.789`. The fund’s VaR is only 2.362. The gap of $0.427 million is the **diversification benefit**.' },
      { fig: { type: 'bars', title: 'The whole is less than the sum of the parts: 5% one-day VaR ($ millions)', unit: '', dp: 3, items: [['Shares alone', 2.216], ['Bonds alone', 0.573], ['Sum of the two', 2.789], ['Larkfield as a whole', 2.362]] } },
      { p: 'The benefit depends entirely on correlation. If the correlation were 1, the portfolio VaR would equal the simple sum, 2.789. The lower the correlation, the smaller the portfolio VaR. This is also a weak spot: in a crisis correlations between risky assets often jump, and a VaR built on calm-weather correlations is then too low.' },
      { trap: 'Do not add VaRs, and do not take a weighted average of them. Add the variances and the covariance term, take the root, and only then apply z. VaRs add up only when correlation is exactly 1.' },
      { key: 'For a portfolio, build the portfolio mean and standard deviation first, then apply z; the result is less than the sum of the separate VaRs unless correlation is 1.' }
    ] },

    { id: 'parametric-three', h: 'Three assets, and the strengths and weaknesses of the parametric method', los: [1, 2], blocks: [
      { p: 'Suppose Larkfield’s manager thinks of taking 5% out of shares and 5% out of bonds and putting the 10% into a commodity fund. The commodity fund is the most volatile of the three. Will the VaR rise? With three assets the method is the same, but there are now three pair terms: one for every pair.' },
      { table: { caption: 'Inputs for the three-asset version (annual)', head: ['Asset', 'Weight', 'Expected return', 'Standard deviation'], rows: [
        ['Shares (E)', '55%', '8.0%', '18%'],
        ['Bonds (B)', '35%', '3.5%', '7%'],
        ['Commodities (C)', '10%', '5.0%', '22%']
      ] } },
      { p: 'Correlations: shares and bonds 0.15, shares and commodities 0.30, bonds and commodities −0.05. Multiply each by the two standard deviations to get the covariances: `0.15 × 0.18 × 0.07 = 0.00189`, `0.30 × 0.18 × 0.22 = 0.01188` and `−0.05 × 0.07 × 0.22 = −0.00077`.' },
      { formula: 'σ_P^2 = w_E^2 σ_E^2 + w_B^2 σ_B^2 + w_C^2 σ_C^2 + 2 w_E w_B Cov_(EB) + 2 w_E w_C Cov_(EC) + 2 w_B w_C Cov_(BC)', tex: '\\sigma_P^2 = w_E^2\\sigma_E^2 + w_B^2\\sigma_B^2 + w_C^2\\sigma_C^2 + 2w_Ew_B\\mathrm{Cov}_{EB} + 2w_Ew_C\\mathrm{Cov}_{EC} + 2w_Bw_C\\mathrm{Cov}_{BC}', name: 'Three-asset variance', vars: [['Cov', 'covariance of the pair named beside it']] },
      { worked: { title: 'Worked example: 5% one-day VaR with commodities added', setup: 'Weights 55%, 35% and 10% of $200 million.',
        steps: [
          'Share term: `0.55^2 × 0.0324 = 0.00980100`',
          'Bond term: `0.35^2 × 0.0049 = 0.00060025`',
          'Commodity term: `0.10^2 × 0.0484 = 0.00048400`',
          'Shares with bonds: `2 × 0.55 × 0.35 × 0.00189 = 0.00072765`',
          'Shares with commodities: `2 × 0.55 × 0.10 × 0.01188 = 0.00130680`',
          'Bonds with commodities: `2 × 0.35 × 0.10 × (−0.00077) = −0.00005390`',
          'Add all six: annual variance 0.0128658, so annual standard deviation is `√(0.0128658) = 11.3428%`',
          'Annual mean: `0.55 × 8% + 0.35 × 3.5% + 0.10 × 5% = 6.125%`',
          'Daily: mean `6.125% ÷ 250 = 0.0245%` and standard deviation `11.3428% ÷ 15.8114 = 0.7174%`',
          'Return at the 5% point: `0.0245% − 1.65 × 0.7174% = −1.1592%`, so the VaR in $ millions is `0.011592 × 200 = **2.318**`'
        ],
        answer: 'The VaR falls slightly, from $2.362 million to $2.318 million, even though the new asset is the most volatile one. It replaces some of the shares, and it has a low correlation with what is left.' } },
      { tip: 'With n assets there are n variance terms and `n(n − 1) ÷ 2` different pairs. Three assets give 3 pairs, four give 6, and 100 give 4,950. That is why real systems work with a handful of risk factors instead of with every security.' },
      { h3: 'Strengths' },
      { list: [
        '**Simple and quick.** A few inputs and a line of algebra. It can be recalculated all day long.',
        '**Easy to explore.** Change a weight, a volatility or a correlation and the effect shows at once.',
        '**Inputs can be adjusted.** If the past was unusually calm, you can raise the volatility to one that you believe in.'
      ] },
      { h3: 'Weaknesses' },
      { list: [
        '**The normal assumption.** Real returns have fatter tails than the normal curve and often lean to the left. Parametric VaR tends to understate extreme losses, above all at 1%.',
        '**Options do not fit.** An option’s payoff bends. Even if share returns are normal, option returns are not, so the method can be badly wrong for a portfolio with many options or with bonds that hold embedded options.',
        '**It depends on the estimates.** Means, volatilities and correlations are guesses about the future drawn from the past.'
      ] },
      { p: 'There is a partial fix for options. Over a very short period, prices move little, and a delta (the change in option value per 1 change in the underlying) describes the position well enough to put it into the formula. The longer the period and the bigger the move, the worse that approximation gets.' },
      { key: 'The parametric method extends to any number of assets by adding a term for each pair; it is fast and transparent but leans on normality and handles options badly.' }
    ] },

    { id: 'scaling-var', h: 'Moving VaR to another period or another confidence level', los: [2], blocks: [
      { p: 'Vignettes often give a daily VaR and ask for a ten-day or an annual one. Do not scale the VaR itself as your first move. Go back to its two parts, because they grow at different speeds: the mean grows with time, the standard deviation grows with the **square root** of time.' },
      { formula: 'VaR_T = (z × σ_(day) × √(T) − μ_(day) × T) × V', name: 'VaR over T days', vars: [['T', 'number of trading days'], ['z', 'standard deviations for the chosen probability'], ['σ_(day)', 'daily standard deviation'], ['μ_(day)', 'expected daily return'], ['V', 'portfolio value']], where: 'It assumes returns are independent from day to day and that the portfolio is held unchanged.' },
      { worked: { title: 'Worked example: Larkfield’s 5% VaR over ten days and over a year', setup: 'Two-asset fund: daily mean 0.0248%, daily standard deviation 0.730895% (now with more decimals), value $200 million.',
        steps: [
          'Ten-day mean: `0.0248% × 10 = 0.2480%`',
          'Ten-day standard deviation: `0.730895% × √(10) = 0.730895% × 3.162278 = 2.3113%`',
          'Ten-day VaR: `1.65 × 2.3113% − 0.2480% = 3.5656%`, or `0.035656 × 200 = **7.131**` in $ millions',
          'For a year, use the annual figures directly: `1.65 × 11.5565% − 6.2% = 12.8682%`, or `0.128682 × 200 = **25.736**`'
        ],
        answer: 'Ten days are ten times as long as one, but the VaR is only about three times as large: $7.131 million against $2.362 million. Over a year it is $25.736 million.' } },
      { h3: 'The square root shortcut' },
      { p: 'If the mean is assumed to be zero, VaR is just z standard deviations, and the whole VaR can be multiplied by the square root of time. Applied to our 1.18% VaR this gives `1.18118% × 3.162278 = 3.7352%`, against the exact 3.5656%. The shortcut is close over days, but it overstates the VaR when the expected return is positive, and over a year the error is large.' },
      { h3: 'Changing the probability' },
      { p: 'The same logic applies. Take the mean and the standard deviation and put in a new z. For the fund at 1%: `2.33 × 0.730895% − 0.0248% = 1.6782%`, or $3.356 million a day. Only if the mean is zero can you multiply the 5% VaR by the ratio `2.33 ÷ 1.65`.' },
      { worked: { title: 'Worked example: 5% one-day to 1% ten-day, mean assumed zero', setup: 'A trading desk reports a 5% one-day VaR of $1.5 million and assumes a zero mean. Head office wants the 1% ten-day VaR.',
        steps: [
          'Change the probability: `1.5 × 2.33 ÷ 1.65 = 2.1182`',
          'Change the period: `2.1182 × √(10) = 2.1182 × 3.162278 = 6.698`'
        ],
        answer: 'The 1% ten-day VaR is about $6.70 million, roughly four and a half times the figure the desk reported. The risk is the same; only the terms of the statement changed.' } },
      { eg: 'Two hotels advertise “from $90” and “from $140”. You cannot compare them until you know that one price is for a single room without breakfast and the other for a double with it. Two VaRs with different periods or probabilities are the same: convert first, compare second.' },
      { trap: 'If the question gives a mean, the square root applies to the standard deviation only. Multiplying the full VaR by the root of ten is the wrong answer that will be waiting among the choices.' },
      { key: 'The mean scales with time and the standard deviation with its square root; rebuild the VaR from the two parts, and scale the VaR directly only when the mean is zero.' }
    ] },

    { id: 'historical-simulation', h: 'Historical simulation: let past days speak for themselves', los: [1, 2], blocks: [
      { p: 'The **historical simulation method** makes no claim about the shape of returns. It takes **today’s** portfolio, runs it through a set of past days, and lists what the portfolio would have made or lost on each. VaR is then read from the sorted list.' },
      { list: [
        '**Step 1.** Choose a lookback period and collect the returns of each asset or risk factor for each day in it.',
        '**Step 2.** For each past day, apply those returns to the current weights. This gives one simulated portfolio return a day.',
        '**Step 3.** Sort the portfolio returns from worst to best.',
        '**Step 4.** Count in from the worst end until you have passed the chosen percentage of days. The return there, with its sign turned round, is the VaR.'
      ] },
      { trap: 'Step 2 uses the weights you hold **now**, not the weights the fund held at the time. The question is what today’s portfolio would do if those days came again. The fund’s own past returns answer a different question.' },
      { p: 'Larkfield takes the last 200 trading days. The list below shows the 12 worst days for today’s mix of 60% shares and 40% bonds. On the worst day shares fell 4.60% and bonds fell 0.35%, so the fund would have returned `0.60 × (−4.60%) + 0.40 × (−0.35%) = −2.76% − 0.14% = −2.90%`.' },
      { table: { caption: 'The 12 worst of 200 past days, applied to today’s weights', head: ['Rank', 'Shares', 'Bonds', 'Larkfield today'], rows: [
        ['1 (worst)', '−4.60%', '−0.35%', '−2.90%'],
        ['2', '−3.90%', '+0.10%', '−2.30%'],
        ['3', '−3.20%', '−0.30%', '−2.04%'],
        ['4', '−3.00%', '+0.05%', '−1.78%'],
        ['5', '−2.40%', '−0.50%', '−1.64%'],
        ['6', '−2.70%', '+0.20%', '−1.54%'],
        ['7', '−2.10%', '−0.55%', '−1.48%'],
        ['8', '−2.35%', '+0.05%', '−1.39%'],
        ['9', '−1.80%', '−0.70%', '−1.36%'],
        ['10', '−2.20%', '+0.05%', '−1.30%'],
        ['11', '−1.90%', '−0.25%', '−1.24%'],
        ['12', '−2.05%', '+0.10%', '−1.19%']
      ] } },
      { worked: { title: 'Worked example: historical VaR at 5% and 1%', setup: '200 daily returns, today’s weights, value $200 million.',
        steps: [
          'Number of days in the 5% tail: `0.05 × 200 = 10`',
          'The 10th worst return is −1.30%, so the 5% VaR is 1.30%, or `0.0130 × 200 = **2.60**` in $ millions',
          'Number of days in the 1% tail: `0.01 × 200 = 2`',
          'The 2nd worst return is −2.30%, so the 1% VaR is 2.30%, or `0.0230 × 200 = **4.60**` in $ millions'
        ],
        answer: 'The 5% one-day VaR is $2.60 million and the 1% VaR is $4.60 million. If the last 200 days are a fair guide, today’s fund would lose at least $2.60 million on one day in twenty.' } },
      { p: 'Compare with the parametric answers: 1.18% at 5% and 1.68% at 1%. At 5% the two methods are not far apart. At 1% history gives 2.30%, over a third more. That gap is the **fat tail**: real data contain more extreme days than the normal curve allows, and the further out you look, the more it shows.' },
      { tip: 'Conventions differ slightly. With 200 returns some people take the 10th worst, some take the point between the 10th and the 11th. With −1.30% and −1.24%, that is 1.30% or 1.27%. In an item set, count to the observation the wording points to, and expect the choices to be further apart than this.' },
      { h3: 'Strengths' },
      { list: [
        '**No assumed distribution.** Fat tails, skewness and the real way assets moved together are all in the data.',
        '**It rests on events that happened.** A board can be shown the actual day behind the number.',
        '**It copes with options and bent payoffs**, as long as each instrument is revalued properly for each past day.'
      ] },
      { h3: 'Weaknesses' },
      { list: [
        '**The past may not repeat.** If the lookback was calm, the VaR will be low just when you need a warning.',
        '**It cannot produce anything worse than it has seen.** A lookback without a crisis holds no crisis.',
        '**The tail rests on few points.** Here the 1% VaR is decided by one or two days out of 200.',
        '**Every day usually counts the same**, although last month may tell you more than last year. Some users give recent days a larger weight.'
      ] },
      { eg: 'You plan a garden party using the weather records of the last three summers. The records capture real weather, with real clusters of rainy days. But if all three summers were dry, your plan has no page for a storm.' },
      { key: 'Historical simulation applies past returns to today’s weights, sorts the results and reads off the tail; it needs no distribution but can only show what the lookback contains.' }
    ] },

    { id: 'monte-carlo', h: 'Monte Carlo simulation: build thousands of possible days', los: [1, 2], blocks: [
      { p: 'The **Monte Carlo simulation method** sits between the other two. Like the parametric method, it starts from assumptions about how the risk factors behave. Like the historical method, it ends with a sorted list of simulated returns. In between, a computer draws random outcomes from the assumed distribution, thousands of times.' },
      { list: [
        '**Step 1: assumptions.** Choose the risk factors, a distribution for each, and the means, standard deviations and correlations. They need not be normal.',
        '**Step 2: draw.** Generate a random value for every factor, linked so that the correlations hold.',
        '**Step 3: revalue.** Work out what the portfolio would be worth in that draw, repricing options and callable bonds in full.',
        '**Step 4: repeat.** Do it thousands of times and store every result.',
        '**Step 5: read the tail.** Sort the results. With 10,000 trials, the 5% VaR is the 500th worst and the 1% VaR the 100th worst.'
      ] },
      { p: 'One trial by hand makes the idea concrete. The computer draws two independent standard normal numbers, `z₁` and `z₂`. The first drives shares. Bonds use a blend of both, so that they end up with the right correlation with shares.' },
      { formula: 'r_E = μ_E + σ_E z₁; r_B = μ_B + σ_B (ρ z₁ + √(1 − ρ^2) z₂)', name: 'Two correlated random returns', vars: [['z₁', 'first random draw, mean 0 and standard deviation 1'], ['z₂', 'second random draw, independent of the first'], ['ρ', 'correlation of shares and bonds'], ['r_E', 'simulated share return'], ['r_B', 'simulated bond return']], where: 'This shows how the machine keeps correlations. It is here to help you understand; you are not expected to run it in the exam.' },
      { worked: { title: 'Worked example: one Monte Carlo trial for Larkfield', setup: 'Daily figures: shares have mean 0.0320% and standard deviation 1.1384%; bonds 0.0140% and 0.4427%; correlation 0.15. The draws are `z₁ = −1.20` and `z₂ = 0.50`.',
        steps: [
          'Share return: `0.0320% + 1.1384% × (−1.20) = −1.3341%`',
          'Blended bond draw: `0.15 × (−1.20) + √(1 − 0.0225) × 0.50 = −0.1800 + 0.4943 = 0.3143`',
          'Bond return: `0.0140% + 0.4427% × 0.3143 = 0.1532%`',
          'Fund return: `0.60 × (−1.3341%) + 0.40 × 0.1532% = −0.7392%`',
          'Fund loss in $ millions: `0.007392 × 200 = 1.478`'
        ],
        answer: 'Trial 1 is a loss of $1.478 million. Store it, draw again, and repeat until there are 10,000 of them.' } },
      { p: 'We ran exactly that for this chapter, 10,000 times, on a computer. Then we ran it again with one change: the random draws came from a fat-tailed distribution with the same means, volatilities and correlation. Your own run would differ a little, because the draws are random.' },
      { table: { caption: 'Larkfield, 10,000 simulated days', head: ['One-day result', 'Normal draws', 'Fat-tailed draws', 'Parametric formula'], rows: [
        ['5% VaR (500th worst)', '1.16%', '1.07%', '1.18%'],
        ['1% VaR (100th worst)', '1.64%', '2.03%', '1.68%'],
        ['Average of the worst 500', '1.46%', '1.67%', '1.48%']
      ] } },
      { p: 'Three lessons sit in that table. First, with normal draws the simulation simply finds the parametric answer again, so for a plain portfolio it adds nothing. Second, change the distribution and the 1% VaR jumps, although the volatility is the same. Third, fat tails do not raise every VaR: at 5% it is slightly **lower**, because the extra risk sits further out.' },
      { h3: 'Strengths' },
      { list: [
        '**Flexible.** Any distribution, many risk factors, changing volatility, several periods.',
        '**Good with options.** Each trial can reprice every contract in full.',
        '**Not tied to what happened.** It can produce days worse than any on record.'
      ] },
      { h3: 'Weaknesses' },
      { list: [
        '**Only as good as its assumptions.** A long run of precise-looking output cannot repair a wrong correlation.',
        '**Slow and costly.** Repricing thousands of complex positions thousands of times takes computing power, skill and checking.',
        '**Harder to explain.** Few board members can see inside it, and that adds the risk of an error in the model itself.'
      ] },
      { trap: 'Running more trials makes the answer more **precise**: it wobbles less from run to run. It does not make the assumptions more **true**. An exam statement that says “the error in the VaR can be removed by raising the number of trials” is wrong.' },
      { key: 'Monte Carlo draws thousands of outcomes from assumed distributions, reprices the portfolio each time and reads the tail; it is the most flexible method and depends wholly on its assumptions.' }
    ] },

    { id: 'method-comparison', h: 'The three methods side by side', los: [1], blocks: [
      { p: 'All three methods answer the same question and share the first steps: choose the terms, choose the risk factors, choose a lookback. They part company on one point: **where the distribution of returns comes from**. The parametric method assumes one and uses algebra. The historical method takes the past as it was. Monte Carlo assumes one and samples from it.' },
      { table: { caption: 'Choosing between the methods', head: ['Question', 'Parametric', 'Historical simulation', 'Monte Carlo'], rows: [
        ['Where does the distribution come from?', 'Assumed, nearly always normal', 'Actual past returns', 'Assumed; you choose the shape'],
        ['What do past data do?', 'Supply means, volatilities, correlations', 'Are the simulated days', 'Help to set the assumptions'],
        ['Fat tails and skewness?', 'Missed', 'Included if the lookback has them', 'Included if you put them in'],
        ['Options and embedded options?', 'Poor', 'Good, with full repricing', 'Good, with full repricing'],
        ['Can it show a day worse than any on record?', 'Yes, but gives it too low a chance', 'No', 'Yes'],
        ['Effort', 'Low', 'Medium', 'High'],
        ['Main danger', 'Normality', 'The past does not repeat', 'Wrong assumptions, hidden by complexity']
      ] } },
      { p: 'The parametric and Monte Carlo methods both let the analyst **adjust** the inputs. If the lookback was a calm one, a higher volatility can be put in by hand. In a pure historical simulation there is nothing to adjust except the lookback itself.' },
      { p: 'A simple rule covers most exam cases. A plain portfolio of shares and bonds over a day: the parametric method will do. Doubts about normality and good data: historical simulation. Many options, or a wish to test unusual assumptions: Monte Carlo. If a portfolio holds options and the vignette says that the analyst used the parametric method, expect a question on why the VaR is unreliable.' },
      { eg: 'Three ways to guess how long the drive to the airport may take on a bad day. Use a rule of thumb about average speed and spread. Look up your last 200 trips. Or let an app simulate thousands of trips with random traffic lights, rain and accidents. If every trip on record was in good weather, the second can never show you snow. The third can, but only if someone told it about snow.' },
      { p: 'When the three answers differ, that is information, not a fault. Larkfield’s 1% VaR is 1.68% on the parametric method, 2.30% from history and 2.03% from the fat-tailed simulation. Together they say: the normal curve is too kind to this fund in the far tail.' },
      { key: 'The methods differ in where the return distribution comes from: algebra on an assumed normal curve, the real past, or random draws from a distribution you choose.' }
    ] },

    { id: 'var-pros-cons', h: 'The advantages and limitations of VaR', los: [3], blocks: [
      { p: 'VaR became a standard for good reasons, and it has been blamed for real failures. The exam expects both lists, and it expects you to recognise each item when it is dressed up in a story.' },
      { h3: 'Advantages' },
      { list: [
        '**A simple idea.** One number, one probability, one period. Nobody needs a statistics degree to follow it.',
        '**Easy to communicate.** Risk managers, boards, clients and regulators can discuss the same figure.',
        '**A common yardstick.** It puts shares, bonds, currencies and options on one scale, so risk can be compared between assets, portfolios and desks.',
        '**Useful for allocating capital and judging performance.** Two desks that earned the same profit can be compared by the VaR they used to earn it.',
        '**It can be checked.** Because it is a statement about frequency, you can count how often it was exceeded. This is **backtesting**.',
        '**Widely accepted.** Regulators have used it, and firms report it in public documents.'
      ] },
      { worked: { title: 'Worked example: backtesting a 5% one-day VaR', setup: 'Over the last 250 trading days, the losses of a trading book were larger than its 5% one-day VaR on 24 days. Is the model all right?',
        steps: [
          'Expected number of exceedances: `0.05 × 250 = 12.5`',
          'If the model is right, the count has a standard deviation of `√(250 × 0.05 × 0.95) = 3.446`',
          'The actual count lies `(24 − 12.5) ÷ 3.446 = 3.34` standard deviations above what was expected'
        ],
        answer: 'Twenty-four is far too many to be bad luck. The VaR is too low: volatility has probably risen, or the tails are fatter than the model assumes. If there had been only 2 exceedances, the VaR would be too high and the book would be holding back for no reason.' } },
      { h3: 'Limitations' },
      { list: [
        '**Subjective choices.** Period, probability, lookback and method are all decided by people, and a manager can pick the ones that flatter.',
        '**It understates extreme events**, above all when a normal distribution is assumed.',
        '**It ignores liquidity.** It assumes that positions can be sold near current prices. In a crisis the seller moves the price, and losses pass the VaR.',
        '**It depends on correlations** that tend to rise just when diversification is needed.',
        '**It is fooled by trends and by calm.** After a quiet stretch the measured volatility is low, so VaR is low and seems to allow more risk, often just before volatility returns. A steady small daily loss can also pile up without a single VaR breach.',
        '**It is misunderstood.** People hear “the most we can lose”.',
        '**It oversimplifies.** One number hides where the risk comes from and invites false confidence.',
        '**It looks at one side only.** It says nothing about gains. Two portfolios can share a VaR while one has far more upside.'
      ] },
      { eg: 'A family drives with a car whose only warning light comes on when the fuel falls below a quarter tank. The light is simple, everyone understands it, and it is worth having. It says nothing about the brakes, the tyres or the ice on the bridge.' },
      { trap: 'If a vignette mentions that volatility has been unusually low over the lookback period, the point being tested is that VaR is probably **understated**. If it mentions thinly traded positions, the point is liquidity: again the VaR is too low.' },
      { key: 'VaR is simple, comparable and testable, but it rests on subjective choices and says too little about extreme losses, liquidity, changing correlations and upside.' }
    ] },

    { id: 'cvar', h: 'Conditional VaR: how bad are the bad days?', los: [4], blocks: [
      { p: 'The biggest gap in VaR is that it stops at the edge of the tail. **Conditional VaR** (CVaR), also called **expected shortfall** or expected tail loss, steps over the edge. It asks: when a loss does go beyond the VaR, how large is it on average?' },
      { def: ['Conditional VaR (expected shortfall)', 'The average loss over the outcomes in the tail beyond the VaR cutoff. It is always at least as large as the VaR with the same probability and period.'] },
      { p: 'With a list of simulated returns, from history or from Monte Carlo, it is easy: average everything in the tail. That is why CVaR goes naturally with those two methods. Under a normal curve it can also be found by formula, but then it inherits the normal curve’s thin tail and loses much of its point.' },
      { formula: 'CVaR = (Sum of the losses in the tail) ÷ (Number of outcomes in the tail)', name: 'Conditional VaR from simulated outcomes', vars: [['Tail', 'the worst 5% or 1% of outcomes']] },
      { worked: { title: 'Worked example: Larkfield’s 5% CVaR from the 200 days', setup: 'The ten days in the 5% tail lost 2.90%, 2.30%, 2.04%, 1.78%, 1.64%, 1.54%, 1.48%, 1.39%, 1.36% and 1.30%.',
        steps: [
          'Add them: the sum is 17.73%',
          'Divide by the number of days: `17.73% ÷ 10 = 1.773%`',
          'In $ millions: `0.01773 × 200 = **3.546**`',
          'Compare with the 5% VaR of $2.60 million: `3.546 ÷ 2.60 = 1.36`'
        ],
        answer: 'On one day in twenty Larkfield loses at least $2.60 million, and on those days it loses $3.546 million on average. The average bad day is over a third worse than the VaR suggests.' } },
      { fig: { type: 'bars', title: 'The ten tail days: VaR is the shortest bar, CVaR the average of them all', unit: '%', dp: 2, items: [['Worst day', 2.90], ['2nd', 2.30], ['3rd', 2.04], ['4th', 1.78], ['5th', 1.64], ['6th', 1.54], ['7th', 1.48], ['8th', 1.39], ['9th', 1.36], ['10th', 1.30, '5% VaR = 1.30%; average of the ten = 1.773%']] } },
      { p: 'CVaR is most useful where tails are long. Take two books with the same VaR of $1 million. The first holds shares. The second has sold far out-of-the-money options, collecting small premiums most of the time. Their VaRs match, but when the second book goes wrong it goes very wrong. VaR sees no difference; CVaR does. Bank regulators have moved in this direction too: the newer international rules for trading books are built on expected shortfall in place of VaR.' },
      { trap: 'CVaR is not the maximum loss either. It is an average, and some tail losses are above it: here the worst day lost 2.90%. And watch the wording in a list question: some count the VaR observation itself as part of the tail, as we did, and some average only the losses worse than it. Follow the vignette.' },
      { key: 'VaR gives the threshold and CVaR the average loss beyond it, so CVaR tells apart portfolios whose tails differ behind the same VaR.' }
    ] },

    { id: 'incremental-marginal', h: 'Incremental and marginal VaR: what a change does to the total', los: [4], blocks: [
      { p: 'A manager rarely asks only “how much risk do we have?” The next question is “what if I change something?” Two extensions of VaR answer it. **Incremental VaR** (IVaR) handles a real change of a definite size. **Marginal VaR** (MVaR) handles a tiny one.' },
      { def: ['Incremental VaR (IVaR)', 'The change in portfolio VaR when a position is added, removed or resized: the VaR after the change minus the VaR before it.'] },
      { worked: { title: 'Worked example: Larkfield moves 5% from bonds to shares', setup: 'The mix would go from 60/40 to 65/35. Find the incremental 5% one-day VaR.',
        steps: [
          'New annual mean: `0.65 × 8% + 0.35 × 3.5% = 6.425%`, so `6.425% ÷ 250 = 0.0257%` a day',
          'New annual variance: `0.65^2 × 0.0324 + 0.35^2 × 0.0049 + 2 × 0.65 × 0.35 × 0.00189 = 0.0151492`',
          'New daily standard deviation: `√(0.0151492) ÷ 15.8114 = 0.7784%`',
          'New VaR: `1.65 × 0.7784% − 0.0257% = 1.2587%`, or $2.517 million',
          'Incremental VaR in $ millions: `2.517 − 2.362 = **0.155**`'
        ],
        answer: 'Moving $10 million from bonds to shares would add $0.155 million to the fund’s one-day VaR. The full calculation has to be run twice: before and after.' } },
      { p: 'Incremental VaR can be negative. Earlier we found that adding 10% of commodities took the VaR from 2.362 to 2.318. That change has an incremental VaR of −$0.044 million: the new holding diversifies more than it adds.' },
      { def: ['Marginal VaR (MVaR)', 'The rate at which portfolio VaR changes for a very small change in a position: the slope of VaR with respect to that position.'] },
      { p: 'Marginal VaR is a derivative in the calculus sense, just as delta is the slope of an option’s value. For a parametric VaR it depends on the covariance between the asset and the portfolio, not on the asset’s own volatility.' },
      { formula: 'MVaR_i = z × Cov(i, P) ÷ σ_P − μ_i', name: 'Marginal VaR, parametric', vars: [['Cov(i, P)', 'covariance of asset i with the portfolio'], ['σ_P', 'portfolio standard deviation'], ['μ_i', 'expected return of asset i']], where: 'All figures are for the VaR period. The result is the change in VaR per 1 of extra money in asset i, with the other holdings unchanged.' },
      { worked: { title: 'Worked example: marginal VaR of shares and of bonds', setup: 'Two-asset fund, 5% one-day VaR. The covariances of each asset with the portfolio come from the weights.',
        steps: [
          'Shares with the portfolio: `0.60 × 0.0324 + 0.40 × 0.00189 = 0.020196` a year',
          'Divide by the portfolio’s annual standard deviation and go to a day: `0.020196 ÷ 0.115565 ÷ 15.8114 = 1.1053%`',
          'Marginal VaR of shares: `1.65 × 1.1053% − 0.0320% = 1.7917%`',
          'Bonds with the portfolio: `0.60 × 0.00189 + 0.40 × 0.0049 = 0.003094` a year, which gives `0.003094 ÷ 0.115565 ÷ 15.8114 = 0.1693%` a day',
          'Marginal VaR of bonds: `1.65 × 0.1693% − 0.0140% = 0.2654%`'
        ],
        answer: 'One more dollar in shares adds about 1.79 cents of VaR; one more dollar in bonds adds about 0.27 cents.' } },
      { p: 'These numbers do two jobs. First, they estimate the effect of a trade. Moving $10 million from bonds to shares should add about `10 × (0.017917 − 0.002654) = 0.153` in $ millions, close to the exact 0.155. Second, they split the total. Each holding times its marginal VaR is its **contribution**: shares `120 × 0.017917 = 2.150` and bonds `80 × 0.002654 = 0.212`, which add up to 2.362. Shares are 60% of the money and 91% of the risk.' },
      { tip: 'Incremental: a whole step, found by “after minus before”. Marginal: the slope at the point where you stand. For a small trade the two agree; for a large one use the incremental version, because the slope changes as you move.' },
      { trap: 'The incremental VaR of a position is not its stand-alone VaR. Shares alone had a VaR of 2.216 and bonds alone 0.573. What matters for the fund is what each one adds to everything else.' },
      { key: 'Incremental VaR is the VaR after a change minus the VaR before; marginal VaR is the slope for a tiny change, and position times marginal VaR splits the total into contributions.' }
    ] },

    { id: 'relative-var', h: 'Relative VaR: the risk of falling behind a benchmark', los: [4], blocks: [
      { p: 'Larkfield is judged against a benchmark of 50% shares and 50% bonds. Its manager may lose money without losing the job, as long as the benchmark lost as much. The manager’s own risk is to **lag**. **Relative VaR**, also called ex ante tracking error, measures that. “Ex ante” means looking forward: it uses today’s holdings, not the record of past differences.' },
      { def: ['Relative VaR (ex ante tracking error)', 'VaR worked out on the portfolio’s active weights: portfolio weights minus benchmark weights. It gives the shortfall against the benchmark expected in a stated percentage of periods.'] },
      { p: 'The method is short. Replace the portfolio weights by the active weights, which add up to zero, and run any VaR method. It is the VaR of owning the portfolio and being short the benchmark.' },
      { worked: { title: 'Worked example: Larkfield’s 5% one-month relative VaR', setup: 'Portfolio 60/40, benchmark 50/50. Same annual inputs as before. A month is one twelfth of a year.',
        steps: [
          'Active weights: shares `60% − 50% = +10%`, bonds `40% − 50% = −10%`',
          'Expected annual active return: `0.10 × 8% − 0.10 × 3.5% = 0.45%`, so `0.45% ÷ 12 = 0.0375%` a month',
          'Annual active variance: `0.10^2 × 0.0324 + 0.10^2 × 0.0049 − 2 × 0.10 × 0.10 × 0.00189 = 0.0003352`',
          'Annual tracking error: `√(0.0003352) = 1.8308%`; for a month `1.8308% ÷ √(12) = 0.5285%`',
          'Relative VaR: `1.65 × 0.5285% − 0.0375% = **0.8346%**`, or `0.008346 × 200 = 1.669` in $ millions'
        ],
        answer: 'In 5% of months Larkfield is expected to lag its benchmark by at least 0.83%, about $1.67 million. It says nothing about whether the fund makes or loses money in those months.' } },
      { p: 'Look at the pair term: it is **minus**, because one active weight is positive and the other negative. For assets that move closely together the pair term cancels much of the risk. Swapping one bank share for another gives little relative VaR; swapping shares for bonds gives a lot.' },
      { eg: 'Two runners train together. One cares about finishing in under four hours: that is absolute risk. The other only cares about not finishing behind a friend: that is relative risk. On a very hot day both are slow, and the second runner may still be perfectly happy.' },
      { trap: 'A fund that holds exactly its benchmark has a relative VaR of zero and may still have a very high VaR. A fund that sits in cash has a VaR of almost zero and a high relative VaR if the benchmark is all shares.' },
      { table: { caption: 'The VaR family', head: ['Measure', 'The question it answers', 'Larkfield (5%)'], rows: [
        ['VaR', 'Where do the bad days begin?', '$2.362 million (1 day, parametric)'],
        ['Conditional VaR', 'How bad is the average bad day?', '$3.546 million (1 day, historical)'],
        ['Incremental VaR', 'What does this trade add?', '$0.155 million (5% to shares)'],
        ['Marginal VaR', 'What does one more dollar add?', '1.79 cents for shares'],
        ['Relative VaR', 'How far may we lag the benchmark?', '$1.669 million (1 month)']
      ] } },
      { key: 'Relative VaR is ordinary VaR on active weights: it measures the danger of trailing the benchmark, not the danger of losing money.' }
    ] },

    { id: 'sensitivity-equity-bond', h: 'Sensitivity measures for shares and bonds: beta, duration and convexity', los: [5, 6], blocks: [
      { p: 'VaR rolls everything into one probability statement. **Sensitivity measures** do the opposite. They take one risk factor at a time and ask: if this factor moves by a small amount and nothing else does, how much does the portfolio gain or lose? They tell you **where** the risk sits, which is what you need in order to change it.' },
      { h3: 'Equity exposure: beta' },
      { p: '**Beta** is the sensitivity of a share, or a portfolio of shares, to the market. A beta of 1.10 means that when the market moves 1%, the holding is expected to move 1.10% in the same direction, on average. A portfolio’s beta is the value-weighted average of the betas in it.' },
      { formula: 'E(R_i) = R_F + β_i (E(R_M) − R_F); β_i = Cov(R_i, R_M) ÷ Var(R_M)', name: 'Beta in the CAPM', vars: [['R_F', 'risk-free rate'], ['R_M', 'return on the market'], ['β_i', 'sensitivity of asset i to the market']] },
      { p: 'Larkfield’s $120 million of shares have a beta of 1.10. For a market fall of 5%, the expected loss is `1.10 × 5% × 120 = 6.600` in $ millions. If the manager wants less market risk, beta shows how much to change: selling index futures with a beta of 1 on $132 million would take the beta to zero.' },
      { h3: 'Fixed-income exposure: duration and convexity' },
      { p: '**Duration** is the sensitivity of a bond’s price to its yield. A modified duration of 6.5 means that a rise of 1 percentage point in yield takes about 6.5% off the price. The true relation is a curve, not a straight line, and **convexity** is the correction for the bend. It is positive for ordinary bonds: they lose a little less and gain a little more than duration alone says.' },
      { formula: '%ΔP ≈ −D × Δy + ½ × C × (Δy)^2', name: 'Bond price change', vars: [['%ΔP', 'percentage change in price, as a decimal'], ['D', 'modified duration (effective duration for bonds with options)'], ['C', 'convexity'], ['Δy', 'change in yield, as a decimal']] },
      { worked: { title: 'Worked example: Larkfield’s bonds when yields fall by 0.40%', setup: 'The $80 million of bonds have a modified duration of 6.5 and a convexity of 60.',
        steps: [
          'Duration effect: `−6.5 × (−0.0040) = +0.026000`, a gain of 2.6000%',
          'Convexity effect: `½ × 60 × (−0.0040)^2 = +0.000480`, a further gain of 0.0480%',
          'Total: `2.6000% + 0.0480% = 2.6480%`',
          'In $ millions: `0.026480 × 80 = **2.118**`'
        ],
        answer: 'The bonds gain about $2.118 million. If yields rose by 0.40% instead, the loss would be 2.5520%, or $2.042 million: a little smaller than the gain, because of convexity.' } },
      { p: 'Duration as used here assumes that all yields move together. For exposure to one part of the curve, use key rate durations, which the first Level II fixed-income chapter covers. For corporate bonds there is a separate sensitivity to the credit spread, **spread duration**, because spreads can move while government yields stand still.' },
      { trap: 'Two portfolios can have the same duration and very different risk. A duration of 6.5 in a country whose yields move 0.2% in a normal month is not the same as 6.5 where they move 1%. A sensitivity says how much you lose **per unit of move**. It is silent on how big the move is likely to be.' },
      { key: 'Beta measures sensitivity to the share market, duration and convexity measure sensitivity to yields; each gives the effect of a given move, not the chance of it.' }
    ] },

    { id: 'sensitivity-options', h: 'Options: delta, gamma and vega, and a combined estimate', los: [6, 7], blocks: [
      { p: 'An option responds to the price of its underlying, to the bend in that relation and to expected volatility. The last Level II derivatives chapter works out these Greeks from the pricing model. Here we take them as given and use them to measure and manage the risk of a position.' },
      { list: [
        '**Delta** is the change in the option’s value for a change of 1 in the underlying price. It lies between 0 and 1 for a call and between −1 and 0 for a put. It plays the same part as duration: the first, straight-line estimate.',
        '**Gamma** is the change in delta for a change of 1 in the underlying price. It plays the same part as convexity: the correction for the bend. It is positive for anyone who owns options, calls or puts.',
        '**Vega** is the change in the option’s value for a rise of 1 percentage point in implied volatility. It is positive for owners of calls and puts. It is the direct measure of **volatility risk**, which shares and plain bonds do not have in this form.'
      ] },
      { formula: 'ΔV ≈ delta × ΔS + ½ × gamma × (ΔS)^2 + vega × Δσ', name: 'Option value change', vars: [['ΔS', 'change in the underlying price'], ['Δσ', 'change in implied volatility, in percentage points'], ['ΔV', 'change in the value of one option']] },
      { p: 'Larkfield owns, on top of its $200 million, put options on 20,000 units of a share index that stands at 2,000. Each put has a delta of −0.40, a gamma of 0.0014 and a vega of 5.5. Now test a “flight to safety” day: the market falls 5%, yields fall 0.40% and implied volatility rises 6 points.' },
      { worked: { title: 'Worked example: one bad day, every sensitivity together', setup: 'Shares $120 million with beta 1.10; bonds $80 million with duration 6.5 and convexity 60; 20,000 puts as above. Index down 5%, so `ΔS = −100`.',
        steps: [
          'Shares: `1.10 × (−0.05) × 120 = −6.600` in $ millions',
          'Bonds: a gain of 2.6480%, as before: `0.026480 × 80 = +2.118`',
          'Puts, delta part for each: `−0.40 × (−100) = +40.00`',
          'Puts, gamma part: `½ × 0.0014 × (−100)^2 = +7.00`',
          'Puts, vega part: `5.5 × 6 = +33.00`',
          'Puts in total: `40 + 7 + 33 = 80` each, and `80 × 20,000 = 1,600,000`, so +1.600 in $ millions',
          'Sum: `−6.600 + 2.118 + 1.600 = **−2.882**`'
        ],
        answer: 'The shares lose $6.6 million, but the bonds and the puts win back more than half. The day costs Larkfield about $2.882 million, or 1.44% of the fund.' } },
      { fig: { type: 'bars', title: 'Where a flight-to-safety day hits Larkfield ($ millions)', unit: '', dp: 3, items: [['Shares (beta)', -6.6], ['Bonds (duration, convexity)', 2.118], ['Puts (delta, gamma, vega)', 1.6], ['Whole fund', -2.882]] } },
      { p: 'The estimate shows more than a VaR can. About two-fifths of the puts’ gain comes from volatility, not from the fall itself. And it shows what Larkfield relies on: bonds that rise when shares fall. If yields had **risen** by 0.40% on the same day, the bonds would have lost 2.042, and the total loss would have been `6.600 + 2.042 − 1.600 = 7.042`. Such days are real: in 2022 shares and bonds fell together for much of the year.' },
      { h3: 'Using sensitivities to manage risk' },
      { p: 'Because each number belongs to one factor, each can be adjusted on its own. Sell index futures and beta falls. Swap long bonds for short ones and duration falls. Sell options and vega and gamma fall. A trader who has set delta to zero has no exposure to small moves, but gamma and vega remain: a large jump or a change in volatility still brings a gain or loss.' },
      { trap: 'Check the units of vega. A vega quoted “per 1 percentage point” is multiplied by 6 for a rise from 20% to 26%. Do not multiply it by 0.06. And keep the sign with the position: someone who has **sold** options has negative gamma and negative vega, and is hurt by jumps in either direction and by rising volatility.' },
      { key: 'Delta and gamma handle the price move and vega the volatility move; add the effects of all sensitivities to estimate what a given market day does to the whole portfolio.' }
    ] },

    { id: 'scenario-measures', h: 'Scenario measures: historical, hypothetical and stress tests', los: [5, 7], blocks: [
      { p: 'A sensitivity moves one factor by a small amount. Real trouble moves many factors by large amounts at once. **Scenario measures** estimate the profit or loss of the current portfolio if a whole described set of market moves took place. They need no probability: they say “if this happened, we would lose that”.' },
      { list: [
        '**Historical scenarios** replay a stretch of real history on today’s holdings: the share crash of October 1987, the crisis of 2007 to 2009, the first weeks of the pandemic in 2020, or the rate rises of 2022.',
        '**Hypothetical scenarios** are invented: moves that have not happened, or not together. They are built around what this portfolio could not stand.',
        '**Stress tests** push one or more factors, or the whole portfolio, to an extreme. The word is often used for any scenario with severe losses.'
      ] },
      { p: 'The historical scenario looks like historical simulation, but the aim differs. Historical simulation takes **all** the days of a lookback and reads off a percentile. A historical scenario picks **one** episode, normally days or weeks long, and reports the total result.' },
      { h3: 'What to do with a holding that did not exist then' },
      { p: 'Many of today’s securities were not there in 1987. So analysts apply the moves of that time to the **risk factors** and work out each holding from its sensitivities or, better, from a full pricing model. For options and bonds with embedded options, full repricing is a must: with a 30% fall in shares, a delta and gamma estimate can be far off.' },
      { worked: { title: 'Worked example: two scenarios for Larkfield’s shares and bonds', setup: 'Shares $120 million, beta 1.10. Bonds $80 million, duration 6.5, convexity 60. The puts are left out, because they would need full repricing. The moves are invented. “Credit crisis”: market −30%, yields −1.00%. “Inflation shock”: market −20%, yields +2.00%.',
        steps: [
          'Credit crisis, shares: `1.10 × (−0.30) × 120 = −39.60` in $ millions',
          'Credit crisis, bonds: `−6.5 × (−0.01) + ½ × 60 × 0.01^2 = 0.065 + 0.003 = 0.068`, so `0.068 × 80 = +5.44`',
          'Credit crisis, total: `−39.60 + 5.44 = **−34.16**`',
          'Inflation shock, shares: `1.10 × (−0.20) × 120 = −26.40`',
          'Inflation shock, bonds: `−6.5 × 0.02 + ½ × 60 × 0.02^2 = −0.130 + 0.012 = −0.118`, so `−0.118 × 80 = −9.44`',
          'Inflation shock, total: `−26.40 − 9.44 = **−35.84**`'
        ],
        answer: 'The inflation shock hurts more, $35.84 million against $34.16 million, although shares fall much less in it. The reason is that the bonds stop helping. Each loss is about 17% to 18% of the fund, far beyond anything the daily VaR hints at.' } },
      { h3: 'Building a good hypothetical scenario' },
      { p: 'Start from the portfolio, not from the news. Ask which exposures are largest and what would hit several of them together. Then think past the first shock. Who else would be forced to sell? Would our lenders ask for more collateral? Could we still trade? Many real losses came from the second round, when everyone acted at once, not from the first move.' },
      { eg: 'A fire drill does not predict that there will be a fire on Tuesday. It shows which door jams, who does not hear the alarm, and how long it takes to get out. A stress test is a fire drill for a portfolio.' },
      { trap: 'Scenarios give a loss without a likelihood. If an answer says that a stress test shows “a 1% chance of losing $35 million”, it has mixed up scenario analysis and VaR.' },
      { key: 'Scenario measures reprice today’s portfolio for a named set of large, simultaneous moves, taken from history or invented; they give a loss, not a probability.' }
    ] },

    { id: 'reverse-stress', h: 'Reverse stress tests: start with the loss and find the cause', los: [7], blocks: [
      { p: 'An ordinary stress test starts with a story and ends with a loss. A **reverse stress test** runs the other way. It starts with a loss the organisation could not live with, and asks which moves would produce it. Then people can judge whether those moves are as unlikely as they hoped.' },
      { fig: { type: 'sides', title: 'Two directions for the same question', left: ['Stress test', ['Start: a set of market moves', 'Work forward through the holdings', 'End: the loss']], right: ['Reverse stress test', ['Start: a loss that would break us', 'Work back through the holdings', 'End: the market moves that would cause it']] } },
      { p: 'Larkfield’s trustees decide that a loss of $30 million, 15% of the fund, would force them to cut the grants they pay. What would cause it? There is no single answer, because shares and bonds can combine in many ways. So fix the yield move and solve for the fall in shares.' },
      { formula: 'Market fall = (Loss limit + Bond gain) ÷ (β × Value of shares)', name: 'Fall in the market that reaches the loss limit', vars: [['Loss limit', 'the loss that must not be reached'], ['Bond gain', 'profit on the bonds in the scenario; negative if they lose'], ['β', 'beta of the shares']] },
      { worked: { title: 'Worked example: what breaks the $30 million limit?', setup: 'Here `β × Value of shares = 1.10 × 120 = 132`. All amounts in $ millions, puts left out.',
        steps: [
          'Yields unchanged: the bonds bring 0, so the fall is `30 ÷ 132 = 22.73%`',
          'Yields down 1.00%: the bonds gain 5.44, so the fall is `(30 + 5.44) ÷ 132 = 26.85%`',
          'Yields up 1.00%: the bonds change by `(−0.065 + 0.003) × 80 = −4.96`, so the fall is `(30 − 4.96) ÷ 132 = 18.97%`',
          'Yields up 2.00%: the bonds lose 9.44, so the fall is `(30 − 9.44) ÷ 132 = 15.58%`'
        ],
        answer: 'If bonds help, it takes a fall of almost 27% to break the limit. If yields rise by two points, a fall of less than 16% is enough. The trustees now know which day to fear: not the deepest crash, but a moderate one with rising yields.' } },
      { fig: { type: 'line', title: 'The line of trouble: every point on it loses Larkfield $30 million', x: 'Change in yields (percentage points)', y: 'Fall in the share market needed (%)', xTicks: [-1, 0, 1, 2], series: [{ name: 'Fall that reaches the limit', pts: [[-1, 26.85], [0, 22.73], [1, 18.97], [2, 15.58]] }], note: 'Anything above the line is worse than the limit. The line slopes down because rising yields take away the help from bonds.' } },
      { p: 'Reverse stress testing is widely used by banks and their supervisors, because it breaks a habit of mind. People who choose their own scenarios tend to choose ones they can survive. Starting from failure takes that comfort away. It is also good at finding hidden concentrations: if one modest move alone reaches the limit, there is too much of one risk.' },
      { key: 'A reverse stress test fixes an unacceptable loss first and works back to the market moves that would cause it, which shows where the portfolio is most fragile.' }
    ] },

    { id: 'compare-measures', h: 'Strengths and limits of sensitivities and scenarios, and how they work with VaR', los: [5, 7, 8], blocks: [
      { h3: 'Sensitivity measures' },
      { list: [
        '**Strength:** they show where the risk comes from, factor by factor, and so what to trade to change it.',
        '**Strength:** they need little history and no assumption about a distribution.',
        '**Limit:** they give no likelihood. A basis point move in yields and a one-point move in a share index are not equally likely, so sensitivities to different factors cannot be ranked by size.',
        '**Limit:** they are local. They describe small moves; for large ones the bend matters more than gamma or convexity can capture.',
        '**Limit:** each one stands alone and ignores that factors move together.'
      ] },
      { h3: 'Scenario measures' },
      { list: [
        '**Strength:** they focus on extreme events, which VaR covers badly, and need no normal distribution.',
        '**Strength:** they allow for large moves, for many factors at once and for correlations that break down.',
        '**Strength:** they can include liquidity, by letting the scenario run for as long as it takes to sell.',
        '**Strength:** they are easy to picture, which helps decisions to be made.',
        '**Limit:** history will not repeat in the same way, so a historical scenario is a guide and not a forecast.',
        '**Limit:** a hypothetical scenario may contain moves that could not happen together, or may miss the one that matters.',
        '**Limit:** good scenarios are hard to build and to keep up to date, and it is hard to know how extreme is extreme enough.'
      ] },
      { table: { caption: 'Three families of risk measure', head: ['', 'VaR', 'Sensitivities', 'Scenarios'], rows: [
        ['Question', 'How much could we lose, how often?', 'What if this one factor moves a little?', 'What if all this happens at once?'],
        ['Gives a probability?', 'Yes', 'No', 'No'],
        ['Combines many risks?', 'Yes, through correlations', 'No, one at a time', 'Yes, as the scenario describes'],
        ['Shows the source of risk?', 'Not by itself', 'Yes', 'Partly, by position'],
        ['Size of move', 'The edge of the tail', 'Small', 'Large'],
        ['Comparable between assets?', 'Yes', 'Only within one factor', 'Yes, for one scenario'],
        ['Main weakness', 'Silent beyond the cutoff', 'No likelihood, local', 'No likelihood, depends on imagination']
      ] } },
      { p: 'Read across the table and you see that each weakness is covered by another column. VaR adds up risks but hides their source; sensitivities show the source. Sensitivities stop at small moves; scenarios take the large ones. Scenarios have no probability; VaR has one. So a good risk report holds all three.' },
      { p: 'Sensitivities and scenarios can also be **weighted by how large a move is normal**. Multiply a duration by the usual daily yield change for that market, and you can compare an $80 million bond position with a $120 million share position. That is close to what a VaR does inside. For Larkfield, a one standard deviation day in shares is 1.14% and in bonds 0.44%, so shares bring the larger risk for each dollar.' },
      { h3: 'How a daily report might use them' },
      { p: 'A desk head reads the VaR first: is the total normal and within its limit? Then the sensitivities: which factor drives it, and what changed since yesterday? Then the scenarios: what would a repeat of an old crisis cost? If the VaR is quiet but a scenario loss has doubled, someone has probably sold options far from the current price.' },
      { eg: 'A doctor does not choose between a blood pressure reading, a list of allergies and a heart test on a treadmill. One number for the general state, one for particular weak points, one for behaviour under load. Any one of them alone can miss something serious.' },
      { trap: '“Which measure is best?” is nearly always a trick. The better answer names the use: for a limit on total risk, VaR; for hedging one factor, a sensitivity; for losses in a crisis with changed correlations, a scenario. The best practice is to use them together.' },
      { key: 'Sensitivities show the source of risk, scenarios show the damage of extreme joint moves, VaR adds a probability; each covers a gap in the others.' }
    ] },

    { id: 'constraints', h: 'Turning measures into limits: risk budgets, positions, scenarios and stop-losses', los: [9], blocks: [
      { p: 'Measuring risk changes nothing until somebody has to act on the number. Limits do that. Set too loosely, they let losses through. Set too tightly, they stop the firm from earning its living, because a business that takes no risk earns no reward for it. Four kinds of limit are used, usually together.' },
      { h3: 'Risk budgeting' },
      { p: '**Risk budgeting** starts at the top. The organisation decides how much risk it is willing to take in total, then divides that amount among its activities. The budget may be stated as a VaR, as tracking error or as another measure. The money budget says who gets the cash; the risk budget says who gets the right to lose it.' },
      { worked: { title: 'Worked example: dividing a VaR budget among three desks', setup: 'Orrin Securities allows itself a 5% one-day VaR of $10 million, with zero means. It gives the desks these limits: equities 6, rates 5, credit 4 ($ millions). Correlations: equities and rates −0.2, equities and credit 0.5, rates and credit 0.1.',
        steps: [
          'Sum of the limits: `6 + 5 + 4 = 15`, which is above 10',
          'With zero means, VaRs combine like standard deviations. Squares: `36 + 25 + 16 = 77`',
          'Pair terms: `2 × (−0.2 × 6 × 5 + 0.5 × 6 × 4 + 0.1 × 5 × 4) = 2 × (−6 + 12 + 2) = 16`',
          'Firm VaR if all desks are at their limit: `√(77 + 16) = √(93) = **9.644**`'
        ],
        answer: 'Even with every desk full, the firm’s VaR is $9.644 million, inside the $10 million budget. The desks may add up to 15 because they do not all lose together. If correlations went to 1, the VaR would be 15, which is why a scenario limit should stand beside the budget.' } },
      { h3: 'Position limits' },
      { p: '**Position limits** cap the size of a holding: no more than 5% in one issuer, no more than $50 million in one currency, no more than a certain share of the daily trading volume. They are blunt, and that is their merit. They need no model, so they still protect you when the model is wrong. They guard against concentration and against holdings too large to sell.' },
      { h3: 'Scenario limits' },
      { p: 'A **scenario limit** caps the loss in a named scenario. “The loss in our inflation shock must stay below $30 million.” Larkfield’s was $35.84 million, so it would have to act: less in shares, shorter bonds, or more protection. A stress test with no consequence attached is only an interesting report; the limit gives it force.' },
      { h3: 'Stop-loss limits' },
      { p: 'A **stop-loss limit** requires a position to be cut or closed when losses over a stated period reach a stated amount. It looks at what has already happened, not at what might. Its great use is against a slow bleed that a VaR never notices.' },
      { worked: { title: 'Worked example: a loss that VaR did not catch', setup: 'A desk has a 5% one-day VaR of $0.6 million and a stop-loss limit of $3 million over any 20 trading days. It loses $0.5 million every day.',
        steps: [
          'Each daily loss of 0.5 is below the VaR of 0.6, so there is no VaR breach on any day',
          'Loss after 5 days: `5 × 0.5 = 2.5`, still below the limit',
          'Loss after 6 days: `6 × 0.5 = 3.0`, so the stop-loss limit is reached'
        ],
        answer: 'The VaR report looks clean every morning. The stop-loss limit closes the position after six days. Without it, 20 such days would have cost $10 million.' } },
      { p: 'A stop-loss has a price. It can sell at the bottom of a brief dip and miss the recovery, and in a falling, thin market the sale may go through far below the trigger. A gentler relative is a **drawdown control** or portfolio insurance: the position is reduced step by step as losses grow, so it is smaller but not closed.' },
      { table: { caption: 'Which limit catches what?', head: ['Limit', 'Catches', 'Misses'], rows: [
        ['Risk budget (VaR)', 'Too much total risk', 'Losses beyond the cutoff; slow bleeding'],
        ['Position limit', 'Concentration and illiquidity', 'Many holdings that share one risk'],
        ['Scenario limit', 'Extreme losses that are foreseen', 'Extreme losses nobody thought of'],
        ['Stop-loss limit', 'Losses that build up', 'A single jump, because it acts only afterwards']
      ] } },
      { trap: 'A risk budget is not a loss limit. A desk with a VaR budget of $5 million may lose more than that on a bad day without breaking any rule. A stop-loss limit is about losses that have been made; a VaR limit is about losses that are possible.' },
      { key: 'Risk budgets share out total risk, position limits cap size, scenario limits cap losses in named crises and stop-loss limits cap losses already made; together they cover each other’s gaps.' }
    ] },

    { id: 'banks', h: 'Risk measures used by banks', los: [11], blocks: [
      { p: 'Which measures an institution uses depends on four things: how much **leverage** it has, how **many kinds of risk** it runs, what the **accounting and regulatory rules** require, and whether it must meet **promises on fixed dates**. A bank scores high on all four. It owes depositors money on demand, holds loans that run for years, trades for clients and borrows heavily. So banks use the longest list of measures.' },
      { list: [
        '**Liquidity gap.** The mismatch between when assets pay in and when liabilities must be paid out. It is the measure closest to what kills banks.',
        '**VaR and expected shortfall.** Mainly for the trading book, whose positions are marked to market every day. Usually one day for internal limits, longer for regulation.',
        '**Leverage.** Equity against total assets, or against assets weighted by risk. Regulators set minimum levels.',
        '**Sensitivities.** Duration, key rate durations, credit spread sensitivity and all the Greeks, down to desk and trader.',
        '**Economic capital.** An estimate of the equity needed to survive a very bad year.',
        '**Scenario analysis.** Stress tests of the whole bank, many of them designed by the regulator.'
      ] },
      { h3: 'The liquidity gap' },
      { p: 'Sort assets and liabilities into time buckets by the date the cash moves. In each bucket the gap is assets minus liabilities. Then add the gaps up from the nearest bucket outwards. A negative cumulative gap shows how much the bank must renew, borrow or raise by selling assets.' },
      { table: { caption: 'Fernhill Bank: when the cash comes and goes ($ billions)', head: ['Time bucket', 'Assets', 'Liabilities and equity', 'Gap', 'Cumulative gap'], rows: [
        ['Up to 1 month', '40', '95', '−55', '−55'],
        ['1 to 12 months', '60', '70', '−10', '−65'],
        ['1 to 5 years', '160', '45', '+115', '+50'],
        ['Over 5 years, and equity', '240', '290', '−50', '0'],
        ['Total', '500', '500', '0', '']
      ] } },
      { p: 'Within a year Fernhill must replace $65 billion of funding. In normal times deposits are renewed and nothing happens. If depositors lose faith, the gap becomes a crisis within days, however sound the loans are. A bank manages it with cash and liquid government bonds, longer-term borrowing and arranged credit lines.' },
      { h3: 'Leverage' },
      { worked: { title: 'Worked example: Fernhill’s two leverage measures', setup: 'Equity of $30 billion, total assets of $500 billion. Weighted by risk (nothing for cash, more for company loans), the assets come to $300 billion.',
        steps: [
          'Simple leverage measure: `30 ÷ 500 = 6.0%`',
          'Risk-weighted measure: `30 ÷ 300 = 10.0%`'
        ],
        answer: 'A fall of 6% in the value of all assets would wipe out the equity. The simple measure cannot be fooled by wrong risk weights; the weighted one does not treat a government bond like a loan to a start-up. Regulators look at both.' } },
      { h3: 'Economic capital and RAROC' },
      { p: '**Economic capital** is like a VaR for the whole bank, over a year and at a very high confidence level, often 99.9% or more. It brings together market, credit and operational risk. The **expected** loss on loans is not part of it: that is a cost of doing business and belongs in the interest rate charged. Capital is there for the **unexpected** loss.' },
      { formula: 'RAROC = (Revenue − Costs − Expected loss) ÷ Economic capital', name: 'Risk-adjusted return on capital', vars: [['Expected loss', 'average credit loss expected in a year'], ['Economic capital', 'capital needed for unexpected losses']], where: 'Versions differ: some take off tax or add the return earned on the capital itself. We return to it in the last section.' },
      { p: 'Accounting matters too. Losses on positions held for trading go straight to profit and are watched daily by VaR. Loans held to collect their interest are not marked to market every day, so a VaR says less about them, and credit measures and the liquidity gap say more.' },
      { trap: 'A liquidity gap is about the timing of **cash**, not about solvency or about price risk. A bank can have more assets than liabilities and still fail because the cash arrives too late.' },
      { key: 'Banks use VaR for the trading book, liquidity gaps for funding, leverage ratios for solvency, sensitivities for desks, and economic capital and stress tests for the whole bank.' }
    ] },

    { id: 'asset-managers', h: 'Risk measures used by traditional asset managers and hedge funds', los: [11], blocks: [
      { p: 'An asset manager invests other people’s money. If the fund falls, the clients bear the loss, not the firm. So capital is not the main concern. The questions are different: does each fund do what clients were told, how does it compare with its benchmark, and can it pay clients who want to leave?' },
      { h3: 'Traditional (long-only) managers' },
      { list: [
        '**Position limits** by issuer, country, sector and currency, often written into the fund’s rules.',
        '**Sensitivities:** beta for share funds, duration and spread duration for bond funds.',
        '**Beta sensitivity.** Beta serves as a guide to how much of the return comes from the market and not from skill.',
        '**Liquidity:** how many days would it take to sell the holdings?',
        '**Tracking error**, both ex ante (relative VaR, from today’s weights) and ex post (the volatility of past differences).',
        '**Active share:** how different the holdings are from the benchmark.',
        '**Redemption risk:** how much clients could withdraw at once.',
        '**Scenario analysis**, and VaR mostly where the fund aims at an absolute return.'
      ] },
      { formula: 'Active share = ½ × Σ abs(w_(P,i) − w_(B,i))', tex: '\\text{Active share} = \\tfrac{1}{2}\\sum_i \\left| w_{P,i} - w_{B,i} \\right|', name: 'Active share', vars: [['w_(P,i)', 'weight of security i in the portfolio'], ['w_(B,i)', 'weight of security i in the benchmark']], where: 'It runs from 0% (a copy of the benchmark) to 100% (nothing in common) for a long-only fund.' },
      { worked: { title: 'Worked example: active share and days to sell', setup: 'A four-share benchmark has 25% in each share. A fund holds 40%, 30%, 30% and 0%. One of its holdings is 3,000,000 shares of a small company that trades 500,000 a day; the desk will not be more than 20% of the volume.',
        steps: [
          'Differences without signs: `15% + 5% + 5% + 25% = 50%`',
          'Active share: `½ × 50% = **25%**`',
          'Shares the desk may sell in a day: `0.20 × 500,000 = 100,000`',
          'Days to sell the holding: `3,000,000 ÷ 100,000 = **30**`'
        ],
        answer: 'A quarter of the fund differs from its benchmark. The small company would take 30 trading days to leave, about six weeks, which is a problem if clients may withdraw every day.' } },
      { p: 'Active share and tracking error are not the same. A fund can hold quite different shares and still move with the benchmark, if they come from the same sectors: high active share, low tracking error. The chapter on multifactor models shows how active risk splits into its sources.' },
      { p: 'Redemptions feed on themselves. The manager meets the first requests by selling what is easy to sell. That leaves the rest of the clients with a less liquid fund, which gives them a reason to leave too. So a careful manager watches how concentrated the clients are: one client with a quarter of the fund is a risk in itself.' },
      { h3: 'Hedge funds' },
      { p: 'Hedge funds borrow, sell short and use derivatives, so their measures look more like those of a trading desk.' },
      { list: [
        '**Sensitivities of every kind**, since they often hedge one factor and keep another.',
        '**Gross and net exposure.** Gross is longs plus shorts, net is longs minus shorts. A fund with $100 million of equity, $150 million long and $90 million short has a gross exposure of 240% and a net exposure of 60%.',
        '**Leverage**, with attention to how quickly lenders can ask for more collateral.',
        '**VaR**, usually for short periods, and mainly for diversified strategies with liquid positions.',
        '**Scenario analysis**, fitted to the risk that the strategy is most exposed to.',
        '**Drawdown:** the fall from the highest value to the lowest that followed.'
      ] },
      { p: 'If a fund’s value rises to $120 million and then falls to $96 million, its **drawdown** is `(120 − 96) ÷ 120 = 20%`. Investors often agree in advance how large a drawdown they will bear. For funds with lopsided returns, small steady gains and a rare large loss, standard deviation and VaR flatter the fund. Merger arbitrage is an example: most deals close, and a few fail with a thud. Drawdowns and scenarios say more.' },
      { trap: 'Net exposure alone can mislead. A fund with $150 million long and $150 million short has a net exposure of zero, but it can lose heavily if the longs fall while the shorts rise. Look at gross exposure too.' },
      { key: 'Traditional managers watch position limits, tracking error, active share, liquidity and redemptions; hedge funds add gross exposure, leverage, drawdown and strategy-specific scenarios.' }
    ] },

    { id: 'pension-funds', h: 'Pension funds: risk against the promise', los: [11], blocks: [
      { p: 'A defined benefit pension fund has promised payments for decades. What matters is not whether the assets rise or fall but whether they keep up with the liabilities. The gap between the two is the **surplus**. A fall in interest rates may raise the value of the bonds held and still harm the fund, because it raises the present value of the promises by more.' },
      { def: ['Surplus at risk', 'VaR applied to the surplus: assets are treated as a long position and the pension liabilities as a short one. It gives the loss of surplus expected in a stated percentage of periods, usually over a year.'] },
      { formula: 'σ_S = √((A σ_A)^2 + (L σ_L)^2 − 2 ρ (A σ_A)(L σ_L)); SaR = z × σ_S − (Expected growth in assets − Expected growth in liabilities)', tex: '\\begin{aligned}\\sigma_S &= \\sqrt{(A\\sigma_A)^2 + (L\\sigma_L)^2 - 2\\rho\\,(A\\sigma_A)(L\\sigma_L)}\\\\ \\text{SaR} &= z\\,\\sigma_S - \\left(A\\mu_A - L\\mu_L\\right)\\end{aligned}', name: 'Surplus at risk (SaR)', vars: [['A', 'value of assets'], ['L', 'value of liabilities'], ['ρ', 'correlation of asset returns and liability growth'], ['σ_S', 'standard deviation of the surplus, in money'], ['μ_A', 'expected growth rate of the assets'], ['μ_L', 'expected growth rate of the liabilities']] },
      { worked: { title: 'Worked example: one-year 5% surplus at risk of the Dunmoor Pension Fund', setup: 'Assets $900 million (expected return 6%, standard deviation 10%). Liabilities $800 million (expected growth 4.5%, standard deviation 9%). Correlation 0.50. All amounts in $ millions.',
        steps: [
          'Surplus today: `900 − 800 = 100`',
          'Expected change in surplus: `900 × 6% − 800 × 4.5% = 54 − 36 = +18`',
          'Standard deviations in money: assets `900 × 10% = 90`, liabilities `800 × 9% = 72`',
          'Variance of the surplus: `90^2 + 72^2 − 2 × 0.50 × 90 × 72 = 8,100 + 5,184 − 6,480 = 6,804`',
          'Standard deviation of the surplus: `√(6,804) = 82.486`',
          'Surplus at risk: `1.65 × 82.486 − 18 = **118.10**`'
        ],
        answer: 'In 5% of years the surplus is expected to shrink by at least $118.10 million. That is more than the whole surplus of $100 million, so there is a better than 5% chance that the fund will be short of its promises within a year.' } },
      { p: 'An ordinary VaR on the assets gives `1.65 × 90 − 54 = 94.50`. It misses the point, because it ignores the liabilities. Now let the fund buy long bonds that move with the promises, so that the correlation rises to 0.90. The variance becomes `8,100 + 5,184 − 11,664 = 1,620`, the standard deviation 40.249, and the surplus at risk `1.65 × 40.249 − 18 = 48.41`. It falls by more than half with the same amount of asset volatility.' },
      { p: 'That is why pension funds split their portfolios into **liability-hedging** exposures (long bonds, inflation-linked bonds) and **return-generating** exposures (shares, property, private assets), and measure each on its own. They also watch interest rate and curve risk closely, comparing the duration of assets and liabilities bucket by bucket.' },
      { worked: { title: 'Worked example: Dunmoor’s exposure to lower yields', setup: 'Assets have a duration of 4 and liabilities a duration of 14. Yields fall by 0.50%. Ignore convexity.',
        steps: [
          'Assets gain `4 × 0.50% × 900 = 18`',
          'Liabilities grow by `14 × 0.50% × 800 = 56`',
          'Change in surplus: `18 − 56 = −38`'
        ],
        answer: 'Half a point off yields costs the fund $38 million of surplus although its bonds went up. For a pension fund with short assets and long promises, falling rates are the enemy.' } },
      { trap: 'A question may give a pension fund’s asset VaR and ask whether the fund is safe. The asset VaR cannot answer that. You need the liabilities too, and a rise in the correlation between assets and liabilities **lowers** the surplus at risk, the opposite of what more correlation does inside an asset portfolio.' },
      { key: 'A pension fund measures risk on its surplus: assets against promises, with the interest rate mismatch as the main danger and liability-hedging assets as the main cure.' }
    ] },

    { id: 'insurers', h: 'Risk measures used by insurers', los: [11], blocks: [
      { p: 'Insurers hold large investment portfolios, but the portfolio exists to pay claims. So market risk is always measured beside insurance risk. The two main kinds of insurer face very different claims.' },
      { h3: 'Property and casualty insurers' },
      { p: 'These insure cars, homes and businesses, normally for a year at a time. Claims arrive unevenly: a quiet year, then a storm. The insurance risk itself is often larger than the market risk, and part of it is passed on through **reinsurance**, which is insurance for insurers.' },
      { list: [
        '**Sensitivities and exposure limits** for the investments, which must stay liquid enough to pay sudden claims.',
        '**Economic capital and VaR**, often over a year, combining market risk with insurance risk.',
        '**Scenario analysis** for large catastrophes, on their own and together with falling markets.'
      ] },
      { p: 'A scenario for an insurer runs through the reinsurance as well. Suppose a storm causes $120 million of claims. The insurer keeps the first $20 million, and its reinsurance pays the next $80 million. Its own cost is `120 − 80 = 40`, that is $20 million at the bottom and $20 million above the cover. Then ask the next question: can the reinsurer pay, when it has the same storm from ten other clients?' },
      { h3: 'Life insurers' },
      { p: 'Life insurance and annuity contracts run for decades, so a life insurer resembles a pension fund. Its great market risk is the mismatch between long promises and shorter assets, and many contracts contain guarantees that behave like options sold to customers.' },
      { list: [
        '**Sensitivities:** interest rate and curve exposure of assets and liabilities, credit spreads, and share exposure from products linked to the market.',
        '**Asset and liability matching**, tested by how far the two could drift apart.',
        '**Scenario analysis** that goes beyond market moves to changes in how long people live and how many cancel their policies.'
      ] },
      { p: 'VaR plays a smaller part for both kinds of insurer than for a trading desk. Their liabilities are not traded and their horizon is years. The accounting may also show some assets and liabilities at values that differ from market prices, so managers watch the economic picture beside the reported one.' },
      { table: { caption: 'Who uses what, and why', head: ['Institution', 'What it fears most', 'Typical measures'], rows: [
        ['Bank', 'Loss of funding; loss of capital', 'Liquidity gap, VaR, leverage, economic capital, stress tests'],
        ['Traditional manager', 'Straying from the mandate; redemptions', 'Position limits, tracking error, active share, liquidity'],
        ['Hedge fund', 'Large drawdown; lenders pulling out', 'Sensitivities, gross exposure, leverage, drawdown, scenarios'],
        ['Pension fund', 'Assets falling behind promises', 'Surplus at risk, duration mismatch, hedging against return-seeking exposure'],
        ['Property and casualty insurer', 'A catastrophe in a bad market', 'Exposure limits, economic capital, catastrophe scenarios'],
        ['Life insurer', 'Long promises, short assets', 'Matching, rate and spread sensitivities, long-run scenarios']
      ] } },
      { key: 'Property and casualty insurers combine market risk with catastrophe claims and reinsurance; life insurers, like pension funds, worry most about long promises matched by shorter assets.' }
    ] },

    { id: 'capital-allocation', h: 'Using risk measures to allocate capital', los: [10], blocks: [
      { p: 'A company has a limited amount of money and a limited ability to bear losses. **Capital allocation** is the choice of which activities get them. Profit alone is a poor guide: a unit can earn the most simply because it takes the most risk. Risk measures put the units on an equal footing, by asking how much each earns **per unit of risk**.' },
      { p: 'The usual steps: decide how much risk the whole firm can take, measure what each activity uses, compare the profit expected per unit of risk, and move capital towards the best uses while keeping the total within the limit.' },
      { worked: { title: 'Worked example: RAROC for two lending units', setup: 'Fernhill Bank wants at least 15% on economic capital, before tax. Home loans: revenue $4.0 billion, costs 1.5, expected loss 0.7, economic capital 9. Company loans: revenue 5.0, costs 1.2, expected loss 1.6, economic capital 16.',
        steps: [
          'Home loans, profit after expected loss: `4.0 − 1.5 − 0.7 = 1.8`',
          'Home loans, RAROC: `1.8 ÷ 9 = 20.00%`',
          'Company loans, profit after expected loss: `5.0 − 1.2 − 1.6 = 2.2`',
          'Company loans, RAROC: `2.2 ÷ 16 = 13.75%`'
        ],
        answer: 'Company loans earn more money, 2.2 against 1.8, but use much more capital to do it. They miss the 15% target; home loans beat it. New capital should go to home loans, and company loans need better prices or fewer risky borrowers.' } },
      { h3: 'Stand-alone or incremental risk?' },
      { p: 'A unit’s risk on its own is not what it adds to the firm. If a unit does well when the rest does badly, it uses up little of the firm’s capacity for loss. So for a decision to add or drop an activity, compare its profit with its **incremental** VaR.' },
      { table: { caption: 'Two proposals for new capital ($ millions, one-year 5% VaR)', head: ['Proposal', 'Expected profit', 'Stand-alone VaR', 'Profit ÷ stand-alone', 'Incremental VaR', 'Profit ÷ incremental'], rows: [
        ['Share trading', '12', '40', '30.0%', '35', '34.3%'],
        ['Weather contracts', '9', '30', '30.0%', '12', '75.0%']
      ] } },
      { p: 'Judged alone, the two look equal: each earns 30% of its VaR. Within the firm, weather contracts add only 12 to the total VaR, because rain does not care about the share market. For the same added risk they earn more than twice as much. The incremental view changes the decision.' },
      { h3: 'More than one measure' },
      { p: 'No single measure should settle the matter. An activity may look cheap in VaR because its losses are rare and huge, such as selling insurance against a crash. Expected shortfall or a scenario will show the true cost. A bank may also find that its regulator’s capital rule, not its own model, is what limits it. Then the return on **regulatory** capital decides as well. Look hard at any activity that shines on only one measure.' },
      { p: 'The same thinking works outside finance. A company that makes tractors and has a treasury department, a foreign business and a pension plan can ask how much of its capacity for loss each one uses, and whether that is where its owners want risk to be taken.' },
      { eg: 'A family has a car boot of fixed size for a holiday. You do not pack the most expensive things, nor the largest. You pack what gives the most use for the space it takes, and an item that slips into a gap costs almost no space at all. That gap is diversification.' },
      { trap: 'Highest expected profit is not the answer, and neither is lowest risk. Look for profit per unit of the risk that the activity **adds**, checked against the total limit.' },
      { key: 'Allocate capital to the activities with the most expected profit per unit of risk added to the whole, and check the answer with more than one risk measure.' }
    ] }
  ],
  recap: [
    'VaR is the smallest loss expected a stated percentage of the time over a stated period; it needs an amount, a period and a probability, and it is not the maximum loss.',
    'Parametric VaR is z standard deviations minus the mean, times value; use 1.65 for 5% and 2.33 for 1%.',
    'For a portfolio, find the portfolio mean and standard deviation first; separate VaRs add up only when correlation is 1.',
    'Over a longer period the mean grows with time and the standard deviation with the square root of time.',
    'Historical simulation applies past returns to today’s weights and reads the tail; it needs no distribution but contains only what the lookback contains.',
    'Monte Carlo draws thousands of outcomes from assumed distributions; it handles options well and is only as good as its assumptions.',
    'VaR is simple, comparable and testable, but it understates extreme losses, ignores liquidity, depends on correlations and is fooled by calm periods.',
    'Conditional VaR averages the tail losses; incremental VaR is the change from a trade; marginal VaR is the slope; relative VaR uses active weights.',
    'Beta, duration, convexity, delta, gamma and vega show the effect of one factor’s move but not its likelihood.',
    'Scenarios reprice the portfolio for large joint moves from history or imagination; reverse stress tests start from the loss and find the moves.',
    'Risk budgets, position limits, scenario limits and stop-loss limits each catch something that the others miss.',
    'Banks watch liquidity gaps, VaR, leverage and economic capital; asset managers tracking error, active share, liquidity and redemptions; hedge funds gross exposure and drawdown.',
    'Pension funds measure surplus at risk, because their assets must keep up with long promises; insurers add catastrophe and longevity scenarios.',
    'Capital goes where expected profit is highest per unit of risk added to the firm, checked with more than one measure.'
  ],
  formulas: [
    ['Parametric VaR', 'VaR = (z × σ − μ) × V'],
    ['Annual to daily', 'μ_(day) = μ_(year) ÷ 250; σ_(day) = σ_(year) ÷ √(250)'],
    ['Two-asset variance', 'σ_P^2 = w_E^2 σ_E^2 + w_B^2 σ_B^2 + 2 w_E w_B ρ σ_E σ_B'],
    ['VaR over T days', 'VaR_T = (z × σ_(day) × √(T) − μ_(day) × T) × V'],
    ['Conditional VaR', 'CVaR = (Sum of the losses in the tail) ÷ (Number of outcomes in the tail)'],
    ['Incremental VaR', 'IVaR = VaR_(after) − VaR_(before)'],
    ['Marginal VaR', 'MVaR_i = z × Cov(i, P) ÷ σ_P − μ_i'],
    ['Beta', 'β_i = Cov(R_i, R_M) ÷ Var(R_M)'],
    ['Bond price change', '%ΔP ≈ −D × Δy + ½ × C × (Δy)^2'],
    ['Option value change', 'ΔV ≈ delta × ΔS + ½ × gamma × (ΔS)^2 + vega × Δσ'],
    ['Market fall that reaches a loss limit', 'Market fall = (Loss limit + Bond gain) ÷ (β × Value of shares)'],
    ['Surplus standard deviation', 'σ_S = √((A σ_A)^2 + (L σ_L)^2 − 2 ρ (A σ_A)(L σ_L))'],
    ['Surplus at risk', 'SaR = z × σ_S − (A μ_A − L μ_L)'],
    ['RAROC', 'RAROC = (Revenue − Costs − Expected loss) ÷ Economic capital'],
    ['Active share', 'Active share = ½ × (Sum of the absolute differences in weight)']
  ],
  glossary: [
    ['Value at risk (VaR)', 'The smallest loss expected in a stated percentage of periods of a stated length.'],
    ['Parametric method', 'Estimating VaR from a mean and a standard deviation under an assumed distribution, nearly always normal; also called variance-covariance.'],
    ['Historical simulation', 'Estimating VaR by applying past returns to today’s portfolio and sorting the results.'],
    ['Monte Carlo simulation', 'Estimating VaR from thousands of random outcomes drawn from assumed distributions.'],
    ['Lookback period', 'The stretch of past data used to estimate a risk measure.'],
    ['Risk factor', 'A market variable, such as an index, a yield or an exchange rate, that drives the value of holdings.'],
    ['Backtesting (of VaR)', 'Counting how often losses exceeded the VaR and comparing that with the stated probability.'],
    ['Conditional VaR (expected shortfall)', 'The average loss in the tail beyond the VaR cutoff.'],
    ['Incremental VaR', 'The change in portfolio VaR caused by adding, removing or resizing a position.'],
    ['Marginal VaR', 'The rate of change of portfolio VaR for a very small change in a position.'],
    ['Relative VaR', 'VaR on active weights; also called ex ante tracking error.'],
    ['Sensitivity measure', 'The effect on value of a small move in one risk factor, such as beta, duration or delta.'],
    ['Vega', 'The change in an option’s value for a one-point rise in implied volatility.'],
    ['Historical scenario', 'The result of today’s portfolio if a past market episode were repeated.'],
    ['Hypothetical scenario', 'The result of today’s portfolio under an invented set of market moves.'],
    ['Reverse stress test', 'A test that starts from an unacceptable loss and finds the moves that would cause it.'],
    ['Risk budgeting', 'Setting the total risk an organisation will take and dividing it among its activities.'],
    ['Position limit', 'A cap on the size of a holding or exposure.'],
    ['Stop-loss limit', 'A rule that a position is cut or closed once losses over a period reach a set amount.'],
    ['Liquidity gap', 'The mismatch between cash due in and cash due out in each time bucket.'],
    ['Economic capital', 'The capital needed to survive unexpected losses over a year at a very high confidence level.'],
    ['RAROC', 'Profit after expected losses divided by economic capital.'],
    ['Active share', 'Half the sum of the absolute differences between portfolio and benchmark weights.'],
    ['Drawdown', 'The percentage fall from a peak value to the following low.'],
    ['Surplus at risk', 'VaR applied to a pension fund’s assets minus its liabilities.']
  ],
  checks: [
    ['Math.sqrt(250)', '15.8114'], ['0.18/Math.sqrt(250)*100', '1.1384%'], ['8/250', '0.0320%'],
    ['(0.08/250-1.65*0.18/Math.sqrt(250))*100', '−1.8464%'], ['(1.65*0.18/Math.sqrt(250)-0.08/250)*120', '2.216'],
    ['(0.08/250-2.33*0.18/Math.sqrt(250))*100', '−2.6205%'], ['(2.33*0.18/Math.sqrt(250)-0.08/250)*120', '3.145'],
    ['0.36*0.0324', '0.0116640'], ['0.16*0.0049', '0.0007840'], ['2*0.6*0.4*0.15*0.18*0.07', '0.0009072'],
    ['0.6**2*0.18**2+0.4**2*0.07**2+2*0.6*0.4*0.15*0.18*0.07', '0.0133552'], ['Math.sqrt(0.0133552)*100', '11.5565%'],
    ['6.2/250', '0.0248%'], ['Math.sqrt(0.0133552/250)*100', '0.7309%'], ['Math.sqrt(0.0133552/250)*100', '0.730895%'],
    ['(0.062/250-1.65*Math.sqrt(0.0133552/250))*100', '−1.1812%'], ['(1.65*Math.sqrt(0.0133552/250)-0.062/250)*200', '2.362'],
    ['0.07/Math.sqrt(250)*100', '0.4427%'], ['(1.65*0.07/Math.sqrt(250)-0.035/250)*100', '0.7165%'], ['(1.65*0.07/Math.sqrt(250)-0.035/250)*80', '0.573'],
    ['2.216+0.573', '2.789'], ['2.789-2.362', '0.427'],
    ['0.15*0.18*0.07', '0.00189'], ['0.3*0.18*0.22', '0.01188'], ['-0.05*0.07*0.22', '−0.00077'],
    ['0.55**2*0.0324', '0.00980100'], ['0.35**2*0.0049', '0.00060025'], ['0.01*0.0484', '0.00048400'], ['2*0.55*0.35*0.00189', '0.00072765'],
    ['2*0.55*0.1*0.01188', '0.00130680'], ['2*0.35*0.1*-0.00077', '−0.00005390'],
    ['0.00980100+0.00060025+0.000484+0.00072765+0.0013068-0.0000539', '0.0128658'], ['Math.sqrt(0.0128658)*100', '11.3428%'],
    ['0.55*8+0.35*3.5+0.5', '6.125%'], ['Math.sqrt(0.0128658/250)*100', '0.7174%'], ['(0.06125/250-1.65*Math.sqrt(0.0128658/250))*100', '−1.1592%'],
    ['(1.65*Math.sqrt(0.0128658/250)-0.06125/250)*200', '2.318'], ['100*99/2', '4,950'],
    ['Math.sqrt(0.0133552*10/250)*100', '2.3113%'], ['(1.65*Math.sqrt(0.0133552*10/250)-0.0248/10)*100', '3.5656%'], ['(1.65*Math.sqrt(0.0133552*10/250)-0.00248)*200', '7.131'],
    ['(1.65*Math.sqrt(0.0133552)-0.062)*100', '12.8682%'], ['(1.65*Math.sqrt(0.0133552)-0.062)*200', '25.736'],
    ['100*(1.65*Math.sqrt(0.0133552/250)-0.000248)*Math.sqrt(10)', '3.7352%'], ['(2.33*Math.sqrt(0.0133552/250)-0.000248)*100', '1.6782%'], ['(2.33*Math.sqrt(0.0133552/250)-0.000248)*200', '3.356'],
    ['1.5*2.33/1.65', '2.1182'], ['1.5*2.33/1.65*Math.sqrt(10)', '6.698'],
    ['0.6*-4.6+0.4*-0.35', '−2.90%'], ['0.6*-3.9+0.4*0.1', '−2.30%'], ['0.6*-3.2-0.4*0.3', '−2.04%'], ['0.6*-3+0.4*0.05', '−1.78%'], ['0.6*-2.4-0.4*0.5', '−1.64%'],
    ['0.6*-2.7+0.4*0.2', '−1.54%'], ['0.6*-2.1-0.4*0.55', '−1.48%'], ['0.6*-2.35+0.4*0.05', '−1.39%'], ['0.6*-1.8-0.4*0.7', '−1.36%'], ['0.6*-2.2+0.4*0.05', '−1.30%'],
    ['0.6*-1.9-0.4*0.25', '−1.24%'], ['0.6*-2.05+0.4*0.1', '−1.19%'], ['0.013*200', '2.60'], ['0.023*200', '4.60'],
    ['0.032-1.2*18/Math.sqrt(250)', '−1.3341%'], ['Math.sqrt(1-0.15**2)*0.5', '0.4943'], ['0.15*-1.2+Math.sqrt(1-0.15**2)*0.5', '0.3143'],
    ['0.014+7/Math.sqrt(250)*(-0.18+Math.sqrt(0.9775)*0.5)', '0.1532%'], ['0.6*(0.032-1.2*18/Math.sqrt(250))+0.4*(0.014+7/Math.sqrt(250)*(-0.18+Math.sqrt(0.9775)*0.5))', '−0.7392%'], ['0.007392*200', '1.478'],
    ['(Math.exp(-(1.644854**2)/2)/Math.sqrt(2*Math.PI)/0.05)*Math.sqrt(0.0133552/250)*100-0.0248', '1.48%'],
    ['250*0.05', '12.5'], ['Math.sqrt(250*0.05*0.95)', '3.446'], ['(24-12.5)/Math.sqrt(11.875)', '3.34'],
    ['2.9+2.3+2.04+1.78+1.64+1.54+1.48+1.39+1.36+1.3', '17.73%'], ['17.73/10*2', '3.546'], ['3.546/2.6', '1.36'],
    ['0.65*8+0.35*3.5', '6.425%'], ['0.65**2*0.0324+0.35**2*0.0049+2*0.65*0.35*0.00189', '0.0151492'], ['Math.sqrt(0.0151492/250)*100', '0.7784%'],
    ['(1.65*Math.sqrt(0.0151492/250)-0.06425/250)*100', '1.2587%'], ['(1.65*Math.sqrt(0.0151492/250)-0.06425/250)*200', '2.517'],
    ['(1.65*(Math.sqrt(0.0151492/250)-Math.sqrt(0.0133552/250))-0.00225/250)*200', '0.155'], ['2.362-2.318', '0.044'],
    ['0.6*0.0324+0.4*0.00189', '0.020196'], ['0.020196/Math.sqrt(0.0133552*250)*100', '1.1053%'], ['1.65*0.020196/Math.sqrt(0.0133552*250)*100-0.032', '1.7917%'],
    ['0.6*0.00189+0.4*0.0049', '0.003094'], ['0.003094/Math.sqrt(0.0133552*250)*100', '0.1693%'], ['1.65*0.003094/Math.sqrt(0.0133552*250)*100-0.014', '0.2654%'],
    ['10*(0.017917-0.002654)', '0.153'], ['120*0.017917', '2.150'], ['80*0.002654', '0.212'], ['2.150/2.362*100', '91%'],
    ['0.45/12', '0.0375%'], ['0.01*(0.0324+0.0049-2*0.00189)', '0.0003352'], ['Math.sqrt(0.0003352)*100', '1.8308%'], ['Math.sqrt(0.0003352/12)*100', '0.5285%'],
    ['1.65*Math.sqrt(0.0003352/12)*100-0.0375', '0.8346%'], ['(1.65*Math.sqrt(0.0003352/12)-0.000375)*200', '1.669'],
    ['1.1*0.05*120', '6.600'], ['1.1*120', '132'], ['(6.5*0.004+30*0.004**2)*100', '2.6480%'], ['(6.5*0.004+30*0.004**2)*80', '2.118'], ['(6.5*0.004-30*0.004**2)*100', '2.5520%'], ['(6.5*0.004-30*0.004**2)*80', '2.042'],
    ['0.5*0.0014*100**2', '7.00'], ['5.5*6', '33.00'], ['(40+7+33)*20000', '1,600,000'], ['-6.6+(6.5*0.004+30*0.004**2)*80+1.6', '−2.882'], ['2.882/200*100', '1.44%'], ['6.6+2.042-1.6', '7.042'],
    ['1.1*-0.3*120', '−39.60'], ['(6.5*0.01+30*0.0001)*80', '5.44'], ['-39.6+5.44', '−34.16'], ['1.1*-0.2*120', '−26.40'], ['(-6.5*0.02+30*0.0004)*80', '−9.44'], ['-26.4-9.44', '−35.84'],
    ['30/132*100', '22.73%'], ['35.44/132*100', '26.85%'], ['(-0.065+0.003)*80', '−4.96'], ['25.04/132*100', '18.97%'], ['20.56/132*100', '15.58%'],
    ['Math.sqrt(36+25+16+2*(-0.2*30+0.5*24+0.1*20))', '9.644'], ['40-95+60-70', '−65'], ['40-95+60-70+160-45', '+50'], ['30/500*100', '6.0%'], ['30/300*100', '10.0%'],
    ['0.5*(15+5+5+25)', '25%'], ['3000000/(0.2*500000)', '30'], ['(150+90)/100*100', '240%'], ['(120-96)/120*100', '20%'],
    ['900*0.06-800*0.045', '18'], ['90**2+72**2-90*72', '6,804'], ['Math.sqrt(6804)', '82.486'], ['1.65*Math.sqrt(6804)-18', '118.10'], ['1.65*90-54', '94.50'],
    ['8100+5184-2*0.9*90*72', '1,620'], ['Math.sqrt(1620)', '40.249'], ['1.65*Math.sqrt(1620)-18', '48.41'], ['4*0.005*900-14*0.005*800', '−38'],
    ['1.8/9*100', '20.00%'], ['2.2/16*100', '13.75%'], ['12/35*100', '34.3%'], ['9/12*100', '75.0%']
  ]
});
