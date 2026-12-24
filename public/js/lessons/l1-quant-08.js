/* Level I Quantitative Methods, Learning Module 8: The Return and Risk of a Financial Portfolio.
   Original teaching text written for this site. */
LESSON('r1-quant-08', {
  minutes: 90,
  why: 'Nobody holds just one investment, so the question that matters is how a whole mixture behaves. This chapter shows how to work out the return and the risk of a portfolio from the assets inside it, why mixing assets cuts risk without cutting return in step, and how an investor picks one mixture out of thousands. The same few formulas come back in portfolio management, in risk management and at every later level of the exam.',
  before: ['r1-quant-05', 'r1-quant-06'],
  outcomes: [
    'Calculate, interpret and evaluate the expected return, variance, standard deviation, covariance and correlation of portfolio returns',
    'Describe, calculate and interpret the minimum-variance portfolio and the portfolios that lie on the efficient frontier',
    'Explain how an investor’s risk aversion and the capital allocation line select an optimal portfolio, and how the same idea extends to the market portfolio and the capital market line'
  ],
  sections: [
    { id: 'weights', h: 'A portfolio is a set of weights', los: [0], blocks: [
      { p: 'A **portfolio** is simply everything an investor owns, looked at as one thing. If you have some money in shares, some in bonds and some in a savings account, you do not live with three separate results at the end of the year. You live with one: what happened to the total.' },
      { p: 'To describe a portfolio we use **weights**. The weight of an asset is its share of the total value at the start of the period. Weights always add up to 1, because together the pieces are the whole.' },
      { formula: 'w_i = V_i ÷ V_P', name: 'Portfolio weight', vars: [['w_i', 'weight of asset i'], ['V_i', 'market value held in asset i at the start of the period'], ['V_P', 'total market value of the portfolio at the start']], where: 'The weights must satisfy `Σ w_i = 1`.' },
      { p: 'The return on the portfolio over the period is the weighted average of the returns on the assets. This is just bookkeeping: every asset adds its own gain to the pot, in proportion to how much money started there.' },
      { formula: 'R_P = w_1 × R_1 + w_2 × R_2 + ... + w_n × R_n', name: 'Return on a portfolio over one period', vars: [['R_P', 'portfolio return'], ['R_i', 'return on asset i over the same period'], ['n', 'number of assets']] },
      { worked: { title: 'Worked example: one year in Priya’s portfolio', setup: 'Priya starts the year with $60,000 in the Harbour share fund and $40,000 in the Meadow bond fund. Over the year Harbour returns 15% and Meadow returns −2%. What does the portfolio return?',
        steps: [
          'Total at the start: `$60,000 + $40,000 = $100,000`',
          'Weights: `60,000 ÷ 100,000 = 0.60` in Harbour and `40,000 ÷ 100,000 = 0.40` in Meadow',
          'Weighted average: `0.60 × 15% + 0.40 × (−2%) = 9.0% − 0.8% = **8.2%**`',
          'Check in dollars: Harbour gains $9,000 and Meadow loses $800, so the total gain is $8,200 on $100,000, which is 8.2%'
        ],
        answer: 'The portfolio returned 8.2%. The weighted average and the dollar count must always agree, because they are the same sum written two ways.' } },
      { h3: 'Weights can be negative or above one' },
      { p: 'Weights do not have to lie between 0 and 1. If you borrow an asset, sell it now and promise to give it back later, you are **short** that asset and its weight is negative. If you borrow cash to buy more of something, the cash has a negative weight and the other asset has a weight above 1. The weights still add to 1.' },
      { eg: 'You have $100 and borrow another $30, then put all $130 in a fund. The fund’s weight is 1.30 and the cash loan’s weight is −0.30. Together they make 1.00, which is your own $100.' },
      { trap: 'Weights use market values at the **start** of the period, not the amounts originally paid and not the values at the end. If a question gives the cost of each holding and its current value, use current value.' },
      { tip: 'If one weight is missing, it is 1 minus the others. With two assets, once you know `w_A` you know `w_B = 1 − w_A`. We use that trick again and again below.' },
      { key: 'A portfolio is described by weights that add to 1, and its return over a period is the weighted average of the asset returns.' }
    ] },

    { id: 'expected-return', h: 'Expected return of a portfolio', los: [0], blocks: [
      { p: 'At the start of the year nobody knows the returns that are coming. What we can state is an **expected return**: the average of all possible returns, each weighted by how likely it is. Earlier chapters worked this out for one asset. For a portfolio, there is a lovely shortcut.' },
      { formula: 'E(R_P) = w_1 × E(R_1) + w_2 × E(R_2) + ... + w_n × E(R_n)', name: 'Expected return of a portfolio', vars: [['E(R_P)', 'expected return of the portfolio'], ['E(R_i)', 'expected return of asset i'], ['w_i', 'weight of asset i']] },
      { p: 'Why is it this simple? Two facts about averages do all the work. If you multiply every outcome by a fixed number, the average is multiplied by that number. And the average of a sum is the sum of the averages. The weights are fixed numbers, and the portfolio return is a sum, so the expected value slides straight through.' },
      { p: 'Notice what is missing from the formula. It does not matter whether the assets move together or apart. **How assets relate to one another has no effect at all on the portfolio’s expected return.** It matters only for risk, and that is why diversification is so valuable.' },
      { p: 'Here is the running example for the whole chapter. All three funds are invented. **Standard deviation**, from the chapter on statistical characteristics, measures how widely returns spread around their average.' },
      { table: { caption: 'The three funds used throughout this chapter (annual figures)', head: ['Fund', 'What it holds', 'Expected return', 'Standard deviation'], rows: [
        ['Harbour (H)', 'Shares', '10.00%', '20%'],
        ['Meadow (M)', 'Bonds', '4.00%', '8%'],
        ['Orchard (O)', 'Property', '6.75%', '12%']
      ] } },
      { worked: { title: 'Worked example: expected return of two mixtures', setup: 'Portfolio X holds 60% Harbour and 40% Meadow. Portfolio Y holds 50% Harbour, 30% Meadow and 20% Orchard.',
        steps: [
          'X: `0.60 × 10% + 0.40 × 4% = 6.0% + 1.6% = **7.60%**`',
          'Y: `0.50 × 10% + 0.30 × 4% + 0.20 × 6.75% = 5.0% + 1.2% + 1.35% = **7.55%**`'
        ],
        answer: 'The two mixtures promise almost the same return. Whether they carry the same risk is a different matter, and the rest of the chapter answers it.' } },
      { tip: 'A portfolio with no short positions must have an expected return between the lowest and the highest of its assets. An answer outside that range is wrong.' },
      { key: 'Expected portfolio return is always a plain weighted average, and correlation between the assets plays no part in it.' }
    ] },

    { id: 'joint-table', h: 'How two funds move together: covariance and correlation', los: [0], blocks: [
      { p: 'Risk is where mixing gets interesting. Suppose you own an ice cream stall. Hot days are good for you and wet days are bad. Buying a second ice cream stall doubles the same bet. Buying an umbrella stall is different: its good days are your bad days. To measure the risk of a mixture you need to know how the pieces move **together**.' },
      { p: 'A **joint probability table** lists every pair of outcomes and the chance of that pair. Below, each cell in the middle is the probability that Harbour and Meadow both give the returns named by its row and column. The totals at the edges are the chances for each fund on its own.' },
      { table: { caption: 'Joint probabilities of next year’s returns on Harbour (rows) and Meadow (columns)', head: ['Harbour return', 'Meadow 14%', 'Meadow 4%', 'Meadow −6%', 'Row total'], rows: [
        ['35%', '0.16', '0.08', '0.08', '0.32'],
        ['10%', '0.08', '0.20', '0.08', '0.36'],
        ['−15%', '0.08', '0.08', '0.16', '0.32'],
        ['Column total', '0.32', '0.36', '0.32', '1.00']
      ] } },
      { p: 'Read the corner: there is a 0.16 chance that shares have a great year (35%) and bonds do too (14%). The chance of a great year for shares with a poor one for bonds is only 0.08. So the good years lean together a little. Covariance turns that lean into a number.' },
      { h3: 'Step one: each fund on its own' },
      { p: 'Remember that **variance** is the average squared distance from the expected return, and standard deviation is its square root. In this chapter we keep returns in percent, so a variance comes out in "percent squared". A variance of 400 in percent squared is 0.0400 in decimals: divide by 10,000 to switch.' },
      { worked: { title: 'Worked example: mean and spread of each fund from the table', setup: 'Use the row totals for Harbour and the column totals for Meadow.',
        steps: [
          'Harbour mean: `0.32 × 35 + 0.36 × 10 + 0.32 × (−15) = 11.2 + 3.6 − 4.8 = **10.0**`',
          'Harbour variance: `0.32 × (35 − 10)² + 0.36 × (10 − 10)² + 0.32 × (−15 − 10)² = 200 + 0 + 200 = **400**`',
          'Harbour standard deviation: `√400 = **20**` percent',
          'Meadow mean: `0.32 × 14 + 0.36 × 4 + 0.32 × (−6) = 4.48 + 1.44 − 1.92 = **4.0**`',
          'Meadow variance: `0.32 × 10² + 0.36 × 0² + 0.32 × (−10)² = 32 + 0 + 32 = **64**`',
          'Meadow standard deviation: `√64 = **8**` percent'
        ],
        answer: 'These match the fund table: 10% with a 20% spread, and 4% with an 8% spread.' } },
      { h3: 'Step two: covariance' },
      { p: '**Covariance** is the average product of the two distances from the mean. When both funds are above their means, or both below, the product is positive. When one is up and the other is down, it is negative. Average those products over all the cells and you learn which case wins.' },
      { formula: 'Cov(R_A, R_B) = Σ_i Σ_j P(i, j) × [R_(A,i) − E(R_A)] × [R_(B,j) − E(R_B)]', name: 'Covariance from a joint probability table', vars: [['P(i, j)', 'joint probability of outcome i for A and outcome j for B'], ['R_(A,i)', 'return on A in outcome i'], ['R_(B,j)', 'return on B in outcome j']], where: 'The two Σ signs together mean: add up over every cell of the table.' },
      { worked: { title: 'Worked example: covariance of Harbour and Meadow, cell by cell', setup: 'Harbour’s distances from its mean of 10 are +25, 0 and −25. Meadow’s distances from its mean of 4 are +10, 0 and −10.',
        steps: [
          'Any cell with a distance of 0 contributes nothing, so the whole middle row and middle column drop out',
          'Both up: `0.16 × 25 × 10 = 40`',
          'Harbour up, Meadow down: `0.08 × 25 × (−10) = −20`',
          'Harbour down, Meadow up: `0.08 × (−25) × 10 = −20`',
          'Both down: `0.16 × (−25) × (−10) = 40`',
          'Add: `40 − 20 − 20 + 40 = **40**`'
        ],
        answer: 'The covariance is 40 in percent squared, or 0.0040 in decimals. It is positive, so on balance the two funds rise and fall together.' } },
      { h3: 'Step three: correlation' },
      { p: 'Is 40 a lot? It is hard to say, because covariance depends on how spread out the two funds are. **Correlation** fixes that by dividing out both standard deviations. The result has no units and always lies between −1 and +1.' },
      { formula: 'ρ_(A,B) = Cov(R_A, R_B) ÷ (σ_A × σ_B)', name: 'Correlation', vars: [['ρ_(A,B)', 'correlation between the returns on A and B'], ['σ_A', 'standard deviation of A'], ['σ_B', 'standard deviation of B']], where: 'Turned round: `Cov(R_A, R_B) = ρ_(A,B) × σ_A × σ_B`. Exam questions often give correlation and expect you to rebuild covariance this way.' },
      { p: 'For our funds, `ρ = 40 ÷ (20 × 8) = 40 ÷ 160 = **0.25**`. That is a weak positive link. Good years for shares are slightly more likely to be good years for bonds, but either one often goes its own way.' },
      { trap: 'If the joint table were built from **independent** funds, each cell would equal its row total times its column total and covariance would be zero. Zero covariance does not prove independence, though: two returns can be linked in a curved way and still have a covariance of zero.' },
      { tip: 'Covariance of an asset with itself is its variance, because each distance is multiplied by itself. That small fact makes the matrix in a later section easy to read.' },
      { key: 'Covariance is the probability-weighted average product of deviations; divide it by the two standard deviations and you get correlation, a pure number from −1 to +1.' }
    ] },

    { id: 'two-asset-variance', h: 'The variance of a two-asset portfolio', los: [0], blocks: [
      { p: 'You might guess that the risk of a 60/40 mixture is 60% of one risk plus 40% of the other: `0.60 × 20% + 0.40 × 8% = 15.2%`. That guess is too high. It assumes both funds have their bad years at the same time, every time. In truth they sometimes offset each other, and the variance formula gives credit for that.' },
      { h3: 'Where the formula comes from' },
      { p: 'Let `d_A` be the distance of A’s return from its mean, and `d_B` the same for B. The portfolio’s distance from its own mean is `w_A × d_A + w_B × d_B`. Variance is the average of the square of that. School algebra expands the square of a sum into three parts.' },
      { formula: '(w_A × d_A + w_B × d_B)² = w_A² × d_A² + w_B² × d_B² + 2 × w_A × w_B × d_A × d_B', name: 'Expanding the square', vars: [['d_A', 'A’s return minus its expected return'], ['d_B', 'B’s return minus its expected return']] },
      { p: 'Now take averages. The average of `d_A²` is A’s variance. The average of `d_B²` is B’s variance. The average of `d_A × d_B` is the covariance. The formula falls out.' },
      { formula: 'σ_P² = w_A² × σ_A² + w_B² × σ_B² + 2 × w_A × w_B × Cov(R_A, R_B)', name: 'Variance of a two-asset portfolio', vars: [['σ_P²', 'variance of the portfolio return'], ['w_A', 'weight of A'], ['w_B', 'weight of B'], ['Cov(R_A, R_B)', 'covariance, which equals `ρ × σ_A × σ_B`']], where: 'The portfolio standard deviation is the square root: `σ_P = √(σ_P²)`.' },
      { worked: { title: 'Worked example: risk of the 60/40 portfolio X', setup: 'Harbour has variance 400, Meadow has variance 64 and their covariance is 40. Weights are 0.60 and 0.40.',
        steps: [
          'Harbour’s own part: `0.60² × 400 = 0.36 × 400 = 144.00`',
          'Meadow’s own part: `0.40² × 64 = 0.16 × 64 = 10.24`',
          'The part they share: `2 × 0.60 × 0.40 × 40 = 0.48 × 40 = 19.20`',
          'Variance: `144.00 + 10.24 + 19.20 = **173.44**`',
          'Standard deviation: `√173.44 = **13.17%**`'
        ],
        answer: 'The portfolio’s standard deviation is 13.17%, not the 15.2% a simple average suggests. The gap of about 2 percentage points is the diversification benefit, and it cost nothing in expected return.' } },
      { h3: 'Checking it the long way' },
      { p: 'It is worth seeing once that the formula is not magic. We can list the portfolio’s return in every cell of the joint table and find its variance directly. For instance, when both funds do well the portfolio earns `0.60 × 35 + 0.40 × 14 = 26.6`, which is 19.0 above its mean of 7.6.' },
      { table: { caption: 'Portfolio X in each cell: return in percent, with its distance from 7.6 in brackets', head: ['Harbour', 'Meadow 14%', 'Meadow 4%', 'Meadow −6%'], rows: [
        ['35%', '26.6 (+19)', '22.6 (+15)', '18.6 (+11)'],
        ['10%', '11.6 (+4)', '7.6 (0)', '3.6 (−4)'],
        ['−15%', '−3.4 (−11)', '−7.4 (−15)', '−11.4 (−19)']
      ] } },
      { worked: { title: 'Worked example: variance of X directly from the nine cells', setup: 'Multiply each squared distance by the probability of its cell in the joint table. Cells come in matching pairs, one above and one below the mean.',
        steps: [
          'Distances of ±19, probability 0.16 each: `2 × 0.16 × 19² = 115.52`',
          'Distances of ±15, probability 0.08 each: `2 × 0.08 × 15² = 36.00`',
          'Distances of ±11, probability 0.08 each: `2 × 0.08 × 11² = 19.36`',
          'Distances of ±4, probability 0.08 each: `2 × 0.08 × 4² = 2.56`',
          'Add: `115.52 + 36.00 + 19.36 + 2.56 = **173.44**`'
        ],
        answer: 'Exactly the same variance. The formula is a shortcut that needs only two variances and one covariance instead of every cell.' } },
      { p: 'How should you read 13.17%? It is a typical distance of the year’s result from 7.6%. If returns were roughly normal, about two years in three would land within one standard deviation, between about −5.6% and 20.8%.' },
      { h3: 'When an answer runs backwards' },
      { worked: { title: 'Worked example: finding the correlation from the portfolio’s risk', setup: 'A 50/50 portfolio of two other funds has a standard deviation of 12%. The funds’ own standard deviations are 20% and 8%. What correlation does this imply?',
        steps: [
          'Portfolio variance: `12² = 144`',
          'The two own parts: `0.25 × 400 + 0.25 × 64 = 100 + 16 = 116`',
          'The shared part must be the rest: `144 − 116 = 28`',
          'The shared part is `2 × 0.5 × 0.5 × ρ × 20 × 8 = 80 × ρ`',
          'So `ρ = 28 ÷ 80 = **0.35**`'
        ],
        answer: 'A correlation of 0.35. Any one missing item in the variance formula can be found this way.' } },
      { trap: 'Three slips cost most of the marks here: forgetting to square the weights, forgetting the 2 in the shared term, and stopping at the variance when the question asks for standard deviation. A fourth is putting correlation where covariance belongs, without multiplying by both standard deviations.' },
      { key: 'Portfolio variance is each weight squared times its variance, plus twice the product of the weights and the covariance; standard deviation is the square root of the total.' }
    ] },

    { id: 'covariance-matrix', h: 'Three assets and the covariance matrix', los: [0], blocks: [
      { p: 'With more assets the logic does not change: every asset meets every asset, itself included. A **covariance matrix** is just a square table that stores all those meetings. Assets label the rows and the columns, and each cell holds the covariance of its row asset with its column asset.' },
      { p: 'The third fund, Orchard, has a standard deviation of 12%, so its variance is `12² = 144`. Its correlation is 0.60 with Harbour and 0.125 with Meadow. Rebuild the covariances: `0.60 × 20 × 12 = 144` with Harbour, and `0.125 × 8 × 12 = 12` with Meadow.' },
      { table: { caption: 'Covariance matrix of the three funds (percent squared)', head: ['', 'Harbour', 'Meadow', 'Orchard'], rows: [
        ['Harbour', '400', '40', '144'],
        ['Meadow', '40', '64', '12'],
        ['Orchard', '144', '12', '144']
      ] } },
      { list: [
        '**The diagonal** (400, 64, 144) holds variances, because an asset’s covariance with itself is its variance.',
        '**The rest is a mirror image.** Harbour with Meadow is the same number as Meadow with Harbour, so each covariance appears twice.',
        '**Different covariances to estimate:** with n assets there are `n × (n − 1) ÷ 2`. Three assets need 3. Fifty assets need `50 × 49 ÷ 2 = 1,225`, plus 50 variances.'
      ] },
      { formula: 'σ_P² = Σ_(i=1)^n Σ_(j=1)^n w_i × w_j × Cov(R_i, R_j)', name: 'Variance of a portfolio of n assets', vars: [['w_i', 'weight of the row asset'], ['w_j', 'weight of the column asset'], ['Cov(R_i, R_j)', 'the cell of the matrix; when i and j are the same it is the variance']], where: 'In words: multiply every cell of the matrix by its row weight and its column weight, then add all the cells.' },
      { p: 'For three assets this can be written out in full: three squared terms and three "2 times" terms, one for each pair.' },
      { formula: 'σ_P² = w_1² × σ_1² + w_2² × σ_2² + w_3² × σ_3² + 2 × w_1 × w_2 × Cov_(1,2) + 2 × w_1 × w_3 × Cov_(1,3) + 2 × w_2 × w_3 × Cov_(2,3)', name: 'Variance of a three-asset portfolio', vars: [['Cov_(1,2)', 'covariance between assets 1 and 2, and so on for the other pairs']] },
      { worked: { title: 'Worked example: risk of portfolio Y, cell by cell', setup: 'Y holds 50% Harbour, 30% Meadow and 20% Orchard. Multiply each cell of the covariance matrix by its row weight and its column weight.',
        steps: [
          'Harbour with Harbour: `0.50 × 0.50 × 400 = 100.00`',
          'Meadow with Meadow: `0.30 × 0.30 × 64 = 5.76`',
          'Orchard with Orchard: `0.20 × 0.20 × 144 = 5.76`',
          'Harbour with Meadow: `0.50 × 0.30 × 40 = 6.00`, and it appears twice, so 12.00',
          'Harbour with Orchard: `0.50 × 0.20 × 144 = 14.40`, twice, so 28.80',
          'Meadow with Orchard: `0.30 × 0.20 × 12 = 0.72`, twice, so 1.44',
          'Add all nine cells: `100.00 + 5.76 + 5.76 + 12.00 + 28.80 + 1.44 = **153.76**`',
          'Standard deviation: `√153.76 = **12.40%**`'
        ],
        answer: 'Portfolio Y expects 7.55% with a standard deviation of 12.40%. Portfolio X expects 7.60% with 13.17%. Giving up 0.05 of a point of return removed about 0.77 of a point of risk, simply by spreading the money across a third fund.' } },
      { table: { caption: 'The same nine cells laid out as a table: weight × weight × covariance', head: ['', 'Harbour (0.50)', 'Meadow (0.30)', 'Orchard (0.20)', 'Row total'], rows: [
        ['Harbour (0.50)', '100.00', '6.00', '14.40', '120.40'],
        ['Meadow (0.30)', '6.00', '5.76', '0.72', '12.48'],
        ['Orchard (0.20)', '14.40', '0.72', '5.76', '20.88'],
        ['Total', '120.40', '12.48', '20.88', '153.76']
      ] } },
      { trap: 'If the exam gives a **correlation** matrix, the diagonal is all 1s. Convert every cell to a covariance first. Weighting the correlations themselves gives a meaningless number.' },
      { key: 'For any number of assets, portfolio variance is the sum over every cell of the covariance matrix of row weight × column weight × covariance.' }
    ] },

    { id: 'covariance-with-portfolio', h: 'Covariance with a portfolio, and where the risk comes from', los: [0], blocks: [
      { p: 'So far covariance has linked two single funds. The same idea links a fund to a whole portfolio, or one portfolio to another. This matters because an investor does not care how jumpy a fund is alone. They care what it does to the mixture they already hold.' },
      { formula: 'Cov(R_i, R_P) = Σ_(j=1)^n w_j × Cov(R_i, R_j)', name: 'Covariance of an asset with a portfolio', vars: [['R_i', 'return on the asset'], ['R_P', 'return on the portfolio'], ['w_j', 'weight of asset j in the portfolio']], where: 'It is a weighted average of the asset’s own row in the covariance matrix. Remember to include the asset’s covariance with itself.' },
      { worked: { title: 'Worked example: each fund’s covariance with portfolio Y', setup: 'Y holds 50% Harbour, 30% Meadow and 20% Orchard. Read each fund’s row of the matrix and weight it.',
        steps: [
          'Harbour: `0.50 × 400 + 0.30 × 40 + 0.20 × 144 = 200 + 12 + 28.8 = **240.8**`',
          'Meadow: `0.50 × 40 + 0.30 × 64 + 0.20 × 12 = 20 + 19.2 + 2.4 = **41.6**`',
          'Orchard: `0.50 × 144 + 0.30 × 12 + 0.20 × 144 = 72 + 3.6 + 28.8 = **104.4**`',
          'Weight these by the holdings: `0.50 × 240.8 + 0.30 × 41.6 + 0.20 × 104.4 = 120.40 + 12.48 + 20.88 = 153.76`'
        ],
        answer: 'The last line gives back the variance of Y. A portfolio’s variance is the weighted average of its assets’ covariances with it.' } },
      { p: 'That last line is useful, because it splits the risk into pieces that add up. The three pieces are also the row totals in the table of nine cells. Divide each one by the total to see who is responsible for the risk.' },
      { fig: { type: 'bars', title: 'Half the money in Harbour, but more than three quarters of the variance of portfolio Y', unit: '%', dp: 1, items: [['Harbour: share of money', 50], ['Harbour: share of variance', 78.3], ['Meadow: share of money', 30], ['Meadow: share of variance', 8.1], ['Orchard: share of money', 20], ['Orchard: share of variance', 13.6]], note: 'Shares of variance: 120.40, 12.48 and 20.88, each divided by 153.76.' } },
      { p: 'Harbour supplies `120.40 ÷ 153.76 = 78.3%` of the variance with only 50% of the money. Meadow holds 30% of the money and supplies 8.1%. A portfolio that looks balanced by value can be very lopsided by risk.' },
      { h3: 'Covariance and correlation between two portfolios' },
      { p: 'Investors often compare a portfolio with another one, such as a rival’s or an index. For two portfolios, run through every pair: each asset in the first with each asset in the second. The quick route is to use the asset-with-portfolio covariances you already have.' },
      { formula: 'Cov(R_X, R_Y) = Σ_i w_(X,i) × Cov(R_i, R_Y)', name: 'Covariance between two portfolios', vars: [['w_(X,i)', 'weight of asset i in portfolio X'], ['Cov(R_i, R_Y)', 'covariance of asset i with portfolio Y']], where: 'Correlation then follows as usual: `ρ_(X,Y) = Cov(R_X, R_Y) ÷ (σ_X × σ_Y)`.' },
      { worked: { title: 'Worked example: how alike are portfolios X and Y?', setup: 'X is 60% Harbour and 40% Meadow, with a standard deviation of 13.17%. Y is the three-fund mix, with 12.40%.',
        steps: [
          'Covariance: `0.60 × 240.8 + 0.40 × 41.6 = 144.48 + 16.64 = **161.12**`',
          'Product of the standard deviations: `13.17 × 12.40 = 163.31`',
          'Correlation: `161.12 ÷ 163.31 = **0.987**`'
        ],
        answer: 'The two portfolios are almost twins. Owning both would diversify very little, because Harbour drives them both.' } },
      { trap: 'Do not average the correlations of the assets to get the correlation of a portfolio. Covariances can be averaged with weights; correlations and standard deviations cannot.' },
      { key: 'An asset’s covariance with the portfolio, not its own variance, decides how much risk it adds; weighted by the holdings, those covariances add up to the portfolio’s variance.' }
    ] },

    { id: 'from-history', h: 'Estimating the same numbers from past returns', los: [0], blocks: [
      { p: 'A joint probability table is a forecast. In practice, analysts often start from past returns instead. The ideas are the same, with two changes: every past period counts equally, and variances and covariances are divided by the number of periods minus 1. That correction for working with a sample was explained in the chapter on statistical characteristics.' },
      { formula: 's_(A,B) = [Σ_(t=1)^T (R_(A,t) − M_A) × (R_(B,t) − M_B)] ÷ (T − 1)', name: 'Sample covariance', vars: [['s_(A,B)', 'sample covariance of A and B'], ['R_(A,t)', 'return on A in period t'], ['M_A', 'average past return on A'], ['M_B', 'average past return on B'], ['T', 'number of periods']], where: 'Put A in both places and you have the sample variance `s_A²`.' },
      { table: { caption: 'Four years of past returns, in percent', head: ['Year', 'Harbour', 'Meadow', '60/40 portfolio'], rows: [
        ['1', '30', '2', '18.8'],
        ['2', '−10', '6', '−3.6'],
        ['3', '16', '8', '12.8'],
        ['4', '4', '0', '2.4'],
        ['Average', '10', '4', '7.6']
      ] } },
      { worked: { title: 'Worked example: portfolio risk from four years of data', setup: 'Distances from average are +20, −20, +6, −6 for Harbour and −2, +2, +4, −4 for Meadow. There are 4 years, so divide by 3.',
        steps: [
          'Harbour variance: `(400 + 400 + 36 + 36) ÷ 3 = 872 ÷ 3 = 290.67`',
          'Meadow variance: `(4 + 4 + 16 + 16) ÷ 3 = 40 ÷ 3 = 13.33`',
          'Covariance: `[20 × (−2) + (−20) × 2 + 6 × 4 + (−6) × (−4)] ÷ 3 = (−40 − 40 + 24 + 24) ÷ 3 = −32 ÷ 3 = **−10.67**`',
          'Portfolio variance: `0.36 × 290.67 + 0.16 × 13.33 + 0.48 × (−10.67) = 104.64 + 2.13 − 5.12 = **101.65**`',
          'Portfolio standard deviation: `√101.65 = **10.08%**`',
          'Check with the last column of the table: distances from 7.6 are +11.2, −11.2, +5.2 and −5.2, and `(125.44 + 125.44 + 27.04 + 27.04) ÷ 3 = 101.65`'
        ],
        answer: 'Both routes agree. In these four years shares and bonds moved slightly in opposite directions, so the portfolio was calmer than the forward-looking table suggests.' } },
      { p: 'The correlation in this sample is `−10.67 ÷ (17.05 × 3.65) = −0.17`, against 0.25 in our forecast. Four years is a tiny sample, and correlations also drift over time. They often **rise in a crisis**, which is the moment you most want them low. Treat any estimate as a rough guide, not a law.' },
      { p: 'The formula with fixed weights also assumes the portfolio is brought back to 60/40 at the start of each year. That is called **rebalancing**. Left alone, the fund that grew fastest would take up more and more of the portfolio.' },
      { tip: 'On a BA II Plus, enter the pairs in the DATA worksheet (Harbour as X, Meadow as Y), open the STAT worksheet and choose LIN. It shows both sample standard deviations and the correlation `r`, but not the covariance. Multiply the three: `r × s_X × s_Y`.' },
      { key: 'With past data, average the products of deviations using T − 1; then the portfolio formula works exactly as before, but the estimates are only as good as the sample.' }
    ] },

    { id: 'correlation-effect', h: 'What correlation does to portfolio risk', los: [0, 1], blocks: [
      { p: 'Two funds’ own risks are given. Their expected returns are given. The one thing that decides how much risk disappears when you mix them is correlation. Let us keep the 60/40 split and change only the correlation.' },
      { formula: 'σ_P² = w_A² × σ_A² + w_B² × σ_B² + 2 × w_A × w_B × ρ × σ_A × σ_B', name: 'Portfolio variance written with correlation', vars: [['ρ', 'correlation between A and B']] },
      { p: 'For the 60/40 mix the first two parts are always `144.00 + 10.24 = 154.24`. The shared part is `2 × 0.60 × 0.40 × ρ × 20 × 8 = 76.8 × ρ`. So the variance is `154.24 + 76.8 × ρ`.' },
      { table: { caption: 'The 60/40 portfolio at five different correlations (expected return is 7.60% in every row)', head: ['Correlation', 'Variance', 'Standard deviation', 'Below the 15.20% average by'], rows: [
        ['+1', '231.04', '15.20%', '0.00'],
        ['+0.25', '173.44', '13.17%', '2.03'],
        ['0', '154.24', '12.42%', '2.78'],
        ['−0.5', '115.84', '10.76%', '4.44'],
        ['−1', '77.44', '8.80%', '6.40']
      ] } },
      { h3: 'Correlation of +1: no benefit' },
      { p: 'When `ρ = 1`, the formula is a perfect square: `σ_P² = (w_A × σ_A + w_B × σ_B)²`. So the standard deviation is just the weighted average, `0.60 × 20 + 0.40 × 8 = 15.2`. This is the **only** case where averaging the standard deviations is correct. Every other correlation gives less risk.' },
      { h3: 'Correlation of zero: risk still falls' },
      { p: 'When `ρ = 0` the shared part vanishes. People often think that diversification needs assets that move in opposite directions. It does not. Funds that ignore each other already cut risk from 15.20% to 12.42%, because it is unlikely that both have a terrible year at once.' },
      { h3: 'Correlation of −1: risk can be removed completely' },
      { p: 'When `ρ = −1` the formula is again a perfect square, with a minus sign: the standard deviation is `w_A × σ_A − w_B × σ_B`, dropping any minus sign from the answer. For 60/40 that is `12 − 3.2 = 8.8`. But some other mix makes the two pieces cancel exactly.' },
      { formula: 'w_A = σ_B ÷ (σ_A + σ_B)', name: 'Zero-risk mix when correlation is −1', vars: [['w_A', 'weight in A that brings risk to zero'], ['σ_A', 'standard deviation of A'], ['σ_B', 'standard deviation of B']], where: 'It comes from setting `w_A × σ_A = (1 − w_A) × σ_B`.' },
      { p: 'Here `w_A = 8 ÷ (20 + 8) = 28.57%` in Harbour and 71.43% in Meadow. The expected return is `0.2857 × 10% + 0.7143 × 4% = 5.71%`, with no risk at all. In real markets two risky assets almost never have a correlation of −1, so read this as the outer limit, not a recipe.' },
      { fig: { type: 'line', title: 'Mixtures of Harbour and Meadow at three correlations: the lower the correlation, the further left the curve bends', x: 'Standard deviation (%)', y: 'Expected return (%)', xTicks: [0, 5, 10, 15, 20], series: [
        { name: 'Correlation +1', pts: [[8, 4], [20, 10]], dash: true },
        { name: 'Correlation +0.25', pts: [[8, 4], [7.91, 4.3], [7.91, 4.38], [7.94, 4.6], [8.09, 4.9], [8.35, 5.2], [8.72, 5.5], [9.17, 5.8], [9.71, 6.1], [10.31, 6.4], [10.96, 6.7], [11.66, 7], [12.4, 7.3], [13.17, 7.6], [13.97, 7.9], [14.78, 8.2], [15.62, 8.5], [16.47, 8.8], [17.34, 9.1], [18.22, 9.4], [19.1, 9.7], [20, 10]] },
        { name: 'Correlation −1', pts: [[8, 4], [0, 5.71], [20, 10]] }
      ], note: 'Every curve starts at all Meadow (8, 4) and ends at all Harbour (20, 10). Left is safer, up is better paid. At −1 the line touches zero risk at a return of 5.71%.' } },
      { eg: 'Think of two rowers. At +1 they always surge and tire together, so the boat jerks. At zero their efforts are unrelated, and the bumps partly even out. At −1 one pulls harder exactly when the other eases, and the boat glides.' },
      { trap: 'Watch the wording. Risk falls whenever correlation is **less than +1**, not only when it is negative or zero. "Diversification requires negatively correlated assets" is a favourite wrong option.' },
      { key: 'Portfolio risk equals the weighted average of the risks only at a correlation of +1; any lower correlation gives less risk at the same expected return.' }
    ] },

    { id: 'many-assets', h: 'Diversification with many assets, and its limit', los: [0], blocks: [
      { p: '**Diversification** means spreading money so that no single disappointment can do much harm. Two or three funds already helped. What happens with 10, 30 or 100? The clean way to see it is an **equally weighted** portfolio, where every one of n assets has weight `1 ÷ n`.' },
      { p: 'Put `1 ÷ n` into the matrix. There are n variance cells on the diagonal and `n × (n − 1)` covariance cells elsewhere, and each cell is multiplied by `1 ÷ n²`. Replace the variances by their average and the covariances by their average, and the whole matrix collapses into two terms.' },
      { formula: 'σ_P² = (1 ÷ n) × V_avg + ((n − 1) ÷ n) × C_avg', name: 'Variance of an equally weighted portfolio', vars: [['n', 'number of assets'], ['V_avg', 'average variance of the assets'], ['C_avg', 'average covariance between pairs of assets']], where: 'As n grows, the first term shrinks towards zero and the second moves towards `C_avg`.' },
      { worked: { title: 'Worked example: adding shares one by one', setup: 'A market has many shares. Each has a standard deviation of 30% and the average correlation between pairs is 0.30. Find the risk of equally weighted portfolios of 1, 10 and 100 shares.',
        steps: [
          'Average variance: `30² = 900`. Average covariance: `0.30 × 30 × 30 = 270`',
          'One share: variance 900, standard deviation 30.00%',
          'Ten shares: `900 ÷ 10 + (9 ÷ 10) × 270 = 90 + 243 = 333`, and `√333 = **18.25%**`',
          'One hundred shares: `900 ÷ 100 + (99 ÷ 100) × 270 = 9 + 267.3 = 276.3`, and `√276.3 = **16.62%**`',
          'The limit as n grows without end: `√270 = **16.43%**`'
        ],
        answer: 'The first few shares remove a great deal of risk; the next ninety remove less than two points. No number of shares takes the risk below 16.43%.' } },
      { fig: { type: 'line', title: 'Risk falls fast at first, then flattens at the level set by the average covariance', x: 'Number of shares held equally', y: 'Standard deviation (%)', yMin: 14, xTicks: [1, 20, 40, 60, 80, 100], series: [
        { name: 'Portfolio risk', pts: [[1, 30], [2, 24.19], [3, 21.91], [4, 20.68], [5, 19.9], [7, 18.97], [10, 18.25], [15, 17.66], [20, 17.36], [30, 17.06], [40, 16.9], [60, 16.75], [80, 16.67], [100, 16.62]] },
        { name: 'Floor of 16.43', pts: [[1, 16.43], [100, 16.43]], dash: true }
      ] } },
      { p: 'The part that disappears is risk particular to one company: a lost contract, a factory fire, a bad product. Across many companies those surprises cancel out. The part that stays comes from things that hit every company at once, such as a recession or a jump in interest rates. The portfolio management chapter Portfolio Risk and Return: Part II gives these two parts names (nonsystematic and systematic risk) and asks which one investors are paid for.' },
      { p: 'The lesson for a large portfolio is that **covariances matter and individual variances hardly do**. With 100 assets there are 100 variance cells and 9,900 covariance cells. That is another way of saying what we found earlier: an asset’s risk to you is how it moves with everything else you own.' },
      { trap: 'If the average covariance were zero, risk really would shrink to zero as n grows. Read the question: "uncorrelated assets" gives a limit of zero, but "positively correlated assets" gives a floor at the square root of the average covariance.' },
      { key: 'Adding assets removes risk quickly at first, then the portfolio’s variance settles at the average covariance, which no amount of further diversification can remove.' }
    ] },

    { id: 'minimum-variance', h: 'The minimum-variance portfolio of two assets', los: [1], blocks: [
      { p: 'Every weight in Harbour gives a different mixture. One of them has the lowest risk of all. It is called the **minimum-variance portfolio**. It is not automatically the best choice, but it marks the turning point of the curve, so it is worth finding exactly.' },
      { h3: 'Finding it with school algebra' },
      { p: 'Let `w` be the weight in Harbour, so `1 − w` is in Meadow. Put this into the variance formula and collect terms.' },
      { worked: { title: 'Worked example: the risk of every Harbour and Meadow mix in one line', setup: 'Variances 400 and 64, covariance 40.',
        steps: [
          'Start: `σ_P² = 400 × w² + 64 × (1 − w)² + 2 × 40 × w × (1 − w)`',
          'Expand the brackets: `400 × w² + 64 − 128 × w + 64 × w² + 80 × w − 80 × w²`',
          'Collect the squared terms: `400 + 64 − 80 = 384`',
          'Collect the plain terms: `−128 + 80 = −48`',
          'Result: `σ_P² = 384 × w² − 48 × w + 64`'
        ],
        answer: 'This is a quadratic, a U-shaped curve. At `w = 0` it gives 64 (all Meadow) and at `w = 1` it gives 400 (all Harbour), as it should.' } },
      { p: 'From school, the lowest point of `a × w² − b × w + c` is at `w = b ÷ (2 × a)`. Here that is `48 ÷ (2 × 384) = 0.0625`. Doing the same with letters in place of numbers gives the general formula.' },
      { formula: 'w_A = (σ_B² − Cov(R_A, R_B)) ÷ (σ_A² + σ_B² − 2 × Cov(R_A, R_B))', name: 'Minimum-variance weight in asset A', vars: [['w_A', 'weight in A that gives the lowest portfolio variance'], ['σ_A²', 'variance of A'], ['σ_B²', 'variance of B']], where: 'The weight in B is `1 − w_A`. Notice that A’s weight has **B’s** variance on top: the riskier B is, the more you lean on A.' },
      { worked: { title: 'Worked example: the safest mix of Harbour and Meadow', setup: 'Use the formula, then find the return and risk of the result.',
        steps: [
          'Top: `64 − 40 = 24`. Bottom: `400 + 64 − 2 × 40 = 384`',
          'Harbour weight: `24 ÷ 384 = 0.0625`, or **6.25%**; Meadow weight **93.75%**',
          'Expected return: `0.0625 × 10% + 0.9375 × 4% = **4.375%**`',
          'Variance: `384 × 0.0625² − 48 × 0.0625 + 64 = 1.5 − 3.0 + 64 = **62.5**`',
          'Standard deviation: `√62.5 = **7.91%**`'
        ],
        answer: 'Adding a little of the riskier fund to the bond fund lowers risk from 8% to 7.91% and raises the expected return from 4% to 4.375%. An investor who holds only bonds "to be safe" is not in the safest position.' } },
      { p: 'There is a neat way to see why this is the minimum. Find each fund’s covariance with this portfolio. Harbour: `0.0625 × 400 + 0.9375 × 40 = 62.5`. Meadow: `0.0625 × 40 + 0.9375 × 64 = 62.5`. They are equal, and equal to the portfolio’s variance. If one were lower, moving a little money towards it would cut risk further, so we would not be at the lowest point yet.' },
      { h3: 'When does a riskier asset reduce risk?' },
      { p: 'The top of the formula must be positive for A to deserve a positive weight. That means `Cov < σ_B²`, which is the same as `ρ < σ_B ÷ σ_A`. Here the cut-off is `8 ÷ 20 = 0.40`. With the actual correlation of 0.25, a little Harbour helps. With 0.50 it would not.' },
      { worked: { title: 'Worked example: correlation above the cut-off', setup: 'Suppose the correlation between Harbour and Meadow were 0.50.',
        steps: [
          'Covariance: `0.50 × 20 × 8 = 80`',
          'Harbour weight: `(64 − 80) ÷ (400 + 64 − 160) = −16 ÷ 304 = **−5.26%**`'
        ],
        answer: 'The formula asks for a short position in Harbour. If short selling is not allowed, the safest choice is simply 100% Meadow.' } },
      { list: [
        '**Correlation of zero:** covariance drops out and `w_A = σ_B² ÷ (σ_A² + σ_B²)`. For our funds, `64 ÷ 464 = 13.79%`.',
        '**Correlation of −1:** the formula becomes `σ_B ÷ (σ_A + σ_B)`, the zero-risk mix of 28.57% from the last section.',
        '**Equal standard deviations:** whatever the correlation (below 1), the answer is 50/50.'
      ] },
      { trap: 'The usual slip is to put A’s own variance on top. Sense check: the calmer asset should get the bigger weight. If your answer gives most of the money to the riskier asset, you have swapped them.' },
      { key: 'The minimum-variance weight in A is B’s variance minus the covariance, divided by both variances minus twice the covariance; a riskier asset can lower risk if its correlation is low enough.' }
    ] },

    { id: 'efficient-frontier', h: 'The efficient frontier', los: [1], blocks: [
      { p: 'Now lay out all the choices. Changing the Harbour weight from 0 to 100% traces a path of risk and return. This full set of achievable mixtures is the **investment opportunity set**.' },
      { table: { caption: 'Mixtures of Harbour and Meadow (correlation 0.25)', head: ['Harbour weight', 'Expected return', 'Variance', 'Standard deviation'], rows: [
        ['0%', '4.000%', '64.00', '8.00%'],
        ['6.25%', '4.375%', '62.50', '7.91%'],
        ['20%', '5.200%', '69.76', '8.35%'],
        ['40%', '6.400%', '106.24', '10.31%'],
        ['60%', '7.600%', '173.44', '13.17%'],
        ['80%', '8.800%', '271.36', '16.47%'],
        ['100%', '10.000%', '400.00', '20.00%']
      ] } },
      { p: 'Compare the first two rows. The second has a higher return **and** a lower risk. No sensible investor would pick the first when the second is available. We say the second **dominates** the first.' },
      { def: ['Dominance (the mean-variance rule)', 'Portfolio 1 dominates portfolio 2 if it has at least as high an expected return and no more risk, and is strictly better on one of the two.'] },
      { p: 'Compare the last two rows. Moving from 80% to 100% adds return and adds risk. Neither dominates the other. Which to choose is a matter of taste, and we come to taste in the next section.' },
      { h3: 'With many assets' },
      { p: 'With three or more assets the choices fill an area, not a line, because the same return can be reached by many different mixes. For each level of return, one mix has the least risk. Join those best mixes and you get the **minimum-variance frontier**, a sideways U. Its leftmost point is the **global minimum-variance portfolio**: the lowest risk available from any mix at all.' },
      { p: 'The lower half of the sideways U is no use to anyone, since directly above each point sits another with the same risk and more return. Throw it away. The upper half, from the global minimum-variance portfolio upwards, is the **efficient frontier**, first set out by Harry Markowitz in the 1950s.' },
      { def: ['Efficient frontier', 'The portfolios of risky assets that give the highest expected return for each level of risk. It is the part of the minimum-variance frontier at and above the global minimum-variance portfolio.'] },
      { table: { caption: 'Lowest-risk mixes of all three funds, with no short selling, against the best that Harbour and Meadow can do alone', head: ['Expected return', 'Harbour', 'Meadow', 'Orchard', 'Lowest risk, three funds', 'Risk, two funds'], rows: [
        ['4.78%', '0.0%', '71.7%', '28.3%', '7.02%', '8.01%'],
        ['5.00%', '0.0%', '63.6%', '36.4%', '7.11%', '8.16%'],
        ['6.30%', '20.0%', '40.0%', '40.0%', '9.09%', '10.10%'],
        ['7.60%', '40.0%', '16.4%', '43.6%', '12.26%', '13.17%'],
        ['8.50%', '53.8%', '0.0%', '46.2%', '14.77%', '15.62%'],
        ['10.00%', '100.0%', '0.0%', '0.0%', '20.00%', '20.00%']
      ] } },
      { p: 'The first row is the global minimum-variance portfolio when short selling is not allowed. You can check it with the two-asset formula, since Harbour gets nothing: Meadow’s weight is `(144 − 12) ÷ (64 + 144 − 2 × 12) = 132 ÷ 184 = 71.7%`. Finding the other rows needs a computer routine called an optimiser. The exam does not ask you to do that by hand, but it does expect you to know what the result means.' },
      { fig: { type: 'line', title: 'A third fund pushes the frontier to the left: less risk at every return in between', x: 'Standard deviation (%)', y: 'Expected return (%)', xTicks: [8, 10, 12, 14, 16, 18, 20], series: [
        { name: 'All three funds', pts: [[8, 4], [7.58, 4.2], [7.26, 4.4], [7.08, 4.6], [7.02, 4.78], [7.05, 4.9], [7.11, 5], [7.52, 5.4], [8.12, 5.8], [9.09, 6.3], [10.22, 6.8], [11.21, 7.2], [12.26, 7.6], [13.36, 8], [14.77, 8.5], [16.33, 9], [18.09, 9.5], [20, 10]] },
        { name: 'Harbour and Meadow', pts: [[8, 4], [7.91, 4.3], [7.91, 4.38], [7.94, 4.6], [8.09, 4.9], [8.35, 5.2], [8.72, 5.5], [9.17, 5.8], [9.71, 6.1], [10.31, 6.4], [10.96, 6.7], [11.66, 7], [12.4, 7.3], [13.17, 7.6], [13.97, 7.9], [14.78, 8.2], [15.62, 8.5], [16.47, 8.8], [17.34, 9.1], [18.22, 9.4], [19.1, 9.7], [20, 10]], dash: true }
      ], marks: [{ x: 7.02, y: 4.78, label: 'Global minimum variance', below: true }], note: 'The part of the solid curve above the marked point is efficient. The part below it is not.' } },
      { list: [
        '**Above and to the left of the frontier** nothing is achievable with these assets.',
        '**On the frontier** you cannot get more return without more risk.',
        '**Below and to the right** a portfolio is achievable but inefficient. Portfolio Y (7.55% at 12.40%) is just inside: the least risk for 7.55% is 12.13%.',
        '**More assets never make the frontier worse.** You can always give a new asset a weight of zero, so the curve moves left or stays put.'
      ] },
      { p: 'As you climb the efficient frontier it gets flatter: each extra unit of risk buys less extra return. From 7.11% to 9.09% risk, return rises from 5.00% to 6.30%. From 14.77% to 20.00% risk, a far bigger step, it rises only from 8.50% to 10.00%.' },
      { trap: 'The minimum-variance frontier and the efficient frontier are not the same thing. The first includes the poor lower half. Only the global minimum-variance portfolio and everything above it are efficient. Also, a single risky asset is usually inside the frontier. The exception here is Harbour: with no short selling, the asset with the highest return is always the top end of the curve.' },
      { key: 'The efficient frontier is the top half of the minimum-variance frontier: the best expected return for each level of risk, starting from the global minimum-variance portfolio.' }
    ] },

    { id: 'risk-aversion', h: 'Risk aversion, utility and indifference curves', los: [2], blocks: [
      { p: 'The efficient frontier narrows thousands of portfolios to a short list, but it does not pick one. The choice depends on the investor. Offer someone a sure $50, or a coin toss that pays $100 or nothing. Both are worth $50 on average. Someone who takes the sure $50 dislikes risk for its own sake.' },
      { list: [
        '**Risk averse:** takes the sure $50. Will accept risk, but only for extra expected return. Investment theory assumes most investors are like this.',
        '**Risk neutral:** does not mind which. Looks only at expected return and ignores risk.',
        '**Risk seeking:** prefers the coin toss. Gets pleasure from the gamble itself, as with a lottery ticket.'
      ] },
      { p: 'To compare portfolios we need a score that rewards return and takes marks off for risk. That score is called **utility**, which just means satisfaction. The size of the penalty is set by the investor’s **risk aversion coefficient**, written A.' },
      { formula: 'U = E(R) − ½ × A × σ²', name: 'Utility of a portfolio', vars: [['U', 'utility: the score for this investor'], ['E(R)', 'expected return, as a decimal'], ['A', 'risk aversion coefficient: positive if risk averse, 0 if neutral, negative if risk seeking'], ['σ²', 'variance of the portfolio, in decimals']], where: 'Higher A means a heavier penalty for the same risk. The score ranks portfolios for one investor; do not compare scores between people.' },
      { worked: { title: 'Worked example: scoring the 60/40 portfolio for two investors', setup: 'Portfolio X expects 7.60% and has a variance of 173.44 in percent squared. Leila has `A = 2` and Tomas has `A = 8`.',
        steps: [
          'Turn variance into decimals: `173.44 ÷ 10,000 = 0.017344`',
          'Leila: `0.076 − 0.5 × 2 × 0.017344 = 0.076 − 0.017344 = 0.0587`, or **5.87%**',
          'Tomas: `0.076 − 0.5 × 8 × 0.017344 = 0.076 − 0.069376 = 0.0066`, or **0.66%**'
        ],
        answer: 'For Leila the mixture is as good as a certain 5.87%. For Tomas, who dislikes risk much more, it is worth no more than a certain 0.66%, so he would rather keep his money in a safe account that pays 2%.' } },
      { p: 'That reading gives utility a real meaning. A risk-free asset has no variance, so its utility equals its return. So the utility of a risky portfolio is the sure return that the investor would accept in its place. This is the **certainty equivalent**.' },
      { table: { caption: 'Utility (as a certain return) of each Harbour and Meadow mix for three investors', head: ['Harbour weight', '`A = 2`', '`A = 4`', '`A = 8`'], rows: [
        ['0%', '3.36%', '2.72%', '1.44%'],
        ['20%', '4.50%', '3.80%', '**2.41%**'],
        ['40%', '5.34%', '**4.28%**', '2.15%'],
        ['60%', '5.87%', '4.13%', '0.66%'],
        ['80%', '**6.09%**', '3.37%', '−2.05%'],
        ['100%', '6.00%', '2.00%', '−6.00%']
      ] } },
      { p: 'The best score in each column is in bold. The more risk averse the investor, the smaller the best Harbour weight. All three look at the same facts and all three choose well, yet they choose differently.' },
      { h3: 'Indifference curves' },
      { p: 'An **indifference curve** joins all the combinations of risk and return that give one investor the same utility. The investor is equally happy anywhere along it. For a risk-averse investor it slopes upwards (more risk must be paid for) and gets steeper (each extra unit of risk needs a bigger payment than the last).' },
      { list: [
        '**Higher curves are better.** A curve further up and to the left gives more utility.',
        '**One investor’s curves never cross.** Crossing would mean one portfolio had two different scores.',
        '**Steeper curves mean more risk aversion.** A risk-neutral investor’s curves are flat; a risk seeker’s slope downwards.'
      ] },
      { p: 'The **optimal portfolio** for an investor is where their highest reachable indifference curve just touches the set of available portfolios. With only Harbour and Meadow to choose from, the curve for `A = 4` touches at a Harbour weight of 45.3%, and the curve for `A = 8` at 25.8%.' },
      { fig: { type: 'line', title: 'Each investor picks the point where their best indifference curve just touches the available mixes', x: 'Standard deviation (%)', y: 'Expected return (%)', xTicks: [0, 5, 10, 15, 20], series: [
        { name: 'Harbour and Meadow', pts: [[8, 4], [7.91, 4.3], [7.91, 4.38], [7.94, 4.6], [8.09, 4.9], [8.35, 5.2], [8.72, 5.5], [9.17, 5.8], [9.71, 6.1], [10.31, 6.4], [10.96, 6.7], [11.66, 7], [12.4, 7.3], [13.17, 7.6], [13.97, 7.9], [14.78, 8.2], [15.62, 8.5], [16.47, 8.8], [17.34, 9.1], [18.22, 9.4], [19.1, 9.7], [20, 10]] },
        { name: 'Curve for A = 4', pts: [[0, 4.3], [1, 4.32], [2, 4.38], [3, 4.48], [4, 4.62], [5, 4.8], [6, 5.02], [7, 5.28], [8, 5.58], [9, 5.92], [10, 6.3], [11, 6.72], [12, 7.18], [13, 7.68], [14, 8.22], [15, 8.8], [16, 9.42], [17, 10.08]] },
        { name: 'Curve for A = 8', pts: [[0, 2.46], [1, 2.5], [2, 2.62], [3, 2.82], [4, 3.1], [5, 3.46], [6, 3.9], [7, 4.42], [8, 5.02], [9, 5.7], [10, 6.46], [11, 7.3], [12, 8.22], [13, 9.22], [14, 10.3]] }
      ], marks: [{ x: 11, y: 6.72, label: '45.3% Harbour', below: true }, { x: 8.78, y: 5.55, label: '25.8% Harbour', below: true }] } },
      { trap: 'In the utility formula, use decimals: `0.076` and `0.017344`, not 7.6 and 173.44. Mixing percent returns with a percent-squared variance gives a wildly negative score.' },
      { key: 'Utility is expected return minus half of A times variance; the higher the risk aversion A, the steeper the indifference curves and the safer the best portfolio.' }
    ] },

    { id: 'capital-allocation-line', h: 'Adding a risk-free asset: the capital allocation line', los: [2], blocks: [
      { p: 'So far every choice was risky. Now add a safe one: a short-term government bill that pays a certain 2%. An asset with a known return has a standard deviation of zero, and because it never moves, its covariance with everything else is zero too. We call its return the **risk-free rate**.' },
      { p: 'Put a fraction `y` of your money in some risky portfolio P and the rest, `1 − y`, in the risk-free asset. Look what happens to the variance formula: two of its three parts vanish.' },
      { formula: 'σ_C² = y² × σ_P² + (1 − y)² × 0 + 2 × y × (1 − y) × 0 = y² × σ_P²', name: 'Variance when one asset is risk-free', vars: [['σ_C²', 'variance of the combined portfolio'], ['y', 'fraction of money in the risky portfolio P'], ['σ_P²', 'variance of the risky portfolio P']], where: 'Take the square root: `σ_C = y × σ_P`. Half in the risky portfolio means half its risk.' },
      { p: 'Expected return is a weighted average as always: `E(R_C) = (1 − y) × R_f + y × E(R_P)`. Rearranged, that is the risk-free rate plus y times the extra return on P. Both risk and return now move in a straight line with `y`, so in a risk and return picture all these mixtures lie on a straight line. Replace `y` by `σ_C ÷ σ_P` and you have its equation.' },
      { formula: 'E(R_C) = R_f + ((E(R_P) − R_f) ÷ σ_P) × σ_C', name: 'The capital allocation line (CAL)', vars: [['E(R_C)', 'expected return of the combined portfolio'], ['R_f', 'risk-free rate, where the line starts'], ['E(R_P) − R_f', 'excess return of the risky portfolio P'], ['σ_P', 'standard deviation of P'], ['σ_C', 'standard deviation of the combined portfolio']] },
      { p: 'The line starts at the risk-free rate on the left and runs up through P. Its slope is the extra return earned for each unit of risk. That slope has its own name, the **Sharpe ratio**, after William Sharpe.' },
      { formula: 'Sharpe ratio = (E(R_P) − R_f) ÷ σ_P', name: 'Sharpe ratio, the slope of the CAL', vars: [['E(R_P) − R_f', 'excess return over the risk-free rate'], ['σ_P', 'standard deviation of the risky portfolio']] },
      { worked: { title: 'Worked example: mixing Harbour with the risk-free asset', setup: 'The risk-free rate is 2%. Harbour expects 10% with a standard deviation of 20%. Put 60% in Harbour and 40% in bills.',
        steps: [
          'Expected return: `0.40 × 2% + 0.60 × 10% = 0.8% + 6.0% = **6.8%**`',
          'Standard deviation: `0.60 × 20% = **12%**`',
          'Slope of the line: `(10% − 2%) ÷ 20% = **0.40**`',
          'Check with the line: `2% + 0.40 × 12% = 6.8%`'
        ],
        answer: 'Each extra 1% of risk buys 0.40% of extra expected return, however much of the money is in Harbour.' } },
      { h3: 'Lending and borrowing' },
      { p: 'If `y` is below 1, part of your money is lent out at the risk-free rate. If `y` is exactly 1, you hold only P. If `y` is above 1, you have borrowed at the risk-free rate and put more than your own money into P. That is **leverage**: it moves you further up the same line, with more return and more risk.' },
      { p: 'Every risky portfolio has its own CAL. A steeper line is better for every risk-averse investor, because at any level of risk it offers more return. So the question becomes simple: which risky portfolio gives the steepest line?' },
      { table: { caption: 'Sharpe ratios of the portfolios met so far, plus one new mix, T, explained in the next section (risk-free rate 2%)', head: ['Risky portfolio', 'Excess return', 'Standard deviation', 'Sharpe ratio'], rows: [
        ['Meadow alone', '2.00%', '8.00%', '0.250'],
        ['Global minimum variance', '2.78%', '7.02%', '0.396'],
        ['Orchard alone', '4.75%', '12.00%', '0.396'],
        ['Harbour alone', '8.00%', '20.00%', '0.400'],
        ['X: 60/40 Harbour and Meadow', '5.60%', '13.17%', '0.425'],
        ['Y: 50/30/20', '5.55%', '12.40%', '0.448'],
        ['T: 20/40/40', '4.30%', '9.09%', '**0.473**']
      ] } },
      { trap: 'The lowest-risk portfolio is not the one with the best Sharpe ratio. The global minimum-variance portfolio scores only 0.396 here, below plain Harbour. Once cash is available you do not need a risky portfolio that is itself calm; you can calm it with cash.' },
      { key: 'Mixing any risky portfolio with the risk-free asset gives a straight line, the CAL, whose slope is the Sharpe ratio; the steeper the line, the better for everyone.' }
    ] },

    { id: 'optimal-portfolio', h: 'The optimal portfolio: one best risky mix, then your own dose', los: [1, 2], blocks: [
      { p: 'Swing a straight line upwards from the 2% point on the left axis. It gets steeper and steeper until it only just touches the efficient frontier at one point. Any steeper and it would miss the frontier altogether. That touching point is the **tangency portfolio**, or optimal risky portfolio. We call it T.' },
      { p: 'For our three funds, T holds 20% Harbour, 40% Meadow and 40% Orchard. Let us check its numbers with the tools of this chapter.' },
      { worked: { title: 'Worked example: return, risk and Sharpe ratio of T', setup: 'Weights 0.20, 0.40 and 0.40. The risk-free rate is 2%.',
        steps: [
          'Expected return: `0.20 × 10% + 0.40 × 4% + 0.40 × 6.75% = 2.0% + 1.6% + 2.7% = **6.30%**`',
          'Harbour’s covariance with T: `0.20 × 400 + 0.40 × 40 + 0.40 × 144 = 80 + 16 + 57.6 = 153.6`',
          'Meadow’s covariance with T: `0.20 × 40 + 0.40 × 64 + 0.40 × 12 = 8 + 25.6 + 4.8 = 38.4`',
          'Orchard’s covariance with T: `0.20 × 144 + 0.40 × 12 + 0.40 × 144 = 28.8 + 4.8 + 57.6 = 91.2`',
          'Variance: `0.20 × 153.6 + 0.40 × 38.4 + 0.40 × 91.2 = 30.72 + 15.36 + 36.48 = **82.56**`',
          'Standard deviation: `√82.56 = **9.09%**`',
          'Sharpe ratio: `(6.30% − 2%) ÷ 9.09% = **0.473**`'
        ],
        answer: 'T earns 0.473 of excess return per unit of risk. No other mix of these three funds does better.' } },
      { h3: 'How do we know nothing beats it?' },
      { p: 'Ask what each fund gives and what it costs. It gives excess return. It costs risk, and its cost in risk is its covariance with T. Divide one by the other.' },
      { table: { caption: 'At the tangency portfolio, every fund earns the same reward per unit of risk it adds', head: ['Fund', 'Excess return', 'Covariance with T', 'Reward ÷ covariance'], rows: [
        ['Harbour', '8.00', '153.6', '0.0521'],
        ['Meadow', '2.00', '38.4', '0.0521'],
        ['Orchard', '4.75', '91.2', '0.0521']
      ] } },
      { p: 'All three are equal. If one fund paid more per unit of added risk, you would buy more of it and improve the mix, so you would not yet be at the best point. This also explains a puzzle: Meadow has the worst Sharpe ratio on its own (0.250) and still gets 40% of the money. It earns little, but it adds very little risk.' },
      { fig: { type: 'line', title: 'The steepest line from the risk-free rate touches the efficient frontier at T', x: 'Standard deviation (%)', y: 'Expected return (%)', xTicks: [0, 5, 10, 15, 20], series: [
        { name: 'Frontier of three funds', pts: [[8, 4], [7.58, 4.2], [7.26, 4.4], [7.08, 4.6], [7.02, 4.78], [7.05, 4.9], [7.11, 5], [7.52, 5.4], [8.12, 5.8], [9.09, 6.3], [10.22, 6.8], [11.21, 7.2], [12.26, 7.6], [13.36, 8], [14.77, 8.5], [16.33, 9], [18.09, 9.5], [20, 10]] },
        { name: 'CAL through T', pts: [[0, 2], [20, 11.46]] },
        { name: 'CAL through Harbour', pts: [[0, 2], [20, 10]], dash: true }
      ], marks: [{ x: 9.09, y: 6.3, label: 'T: 20/40/40' }], note: 'Everywhere except T itself, the steeper line lies above the frontier: cash plus T beats every all-risky portfolio.' } },
      { h3: 'Now choose the dose' },
      { p: 'Every investor who agrees on these numbers wants the same risky portfolio, T. They differ only in how much of it they hold. Put the CAL into the utility formula and find the `y` that gives the highest score. For Tomas (A = 8), with `y` in T:' },
      { worked: { title: 'Worked example: how much should Tomas put in T?', setup: 'In decimals, the excess return of T is 0.043 and its variance is 0.008256. Tomas has `A = 8`.',
        steps: [
          'Expected return of the mix: `0.02 + 0.043 × y`. Variance of the mix: `0.008256 × y²`',
          'Utility: `U = 0.02 + 0.043 × y − 0.5 × 8 × 0.008256 × y² = 0.02 + 0.043 × y − 0.033024 × y²`',
          'This is an upside-down U. Its top is at `y = 0.043 ÷ (2 × 0.033024) = 0.043 ÷ 0.066048 = **0.651**`',
          'Expected return: `2% + 0.651 × 4.3% = **4.80%**`',
          'Standard deviation: `0.651 × 9.09% = **5.92%**`',
          'Utility: `0.0480 − 0.5 × 8 × 0.0592² = 0.0340`, or **3.40%**'
        ],
        answer: 'Tomas puts 65.1% in T and lends 34.9% at the risk-free rate. His score of 3.40% beats the 2.41% he could reach with Harbour and Meadow alone.' } },
      { formula: 'y_best = (E(R_T) − R_f) ÷ (A × σ_T²)', name: 'Optimal share in the risky portfolio', vars: [['y_best', 'fraction of wealth to hold in the optimal risky portfolio'], ['E(R_T) − R_f', 'excess return of the risky portfolio, in decimals'], ['A', 'investor’s risk aversion coefficient'], ['σ_T²', 'variance of the risky portfolio, in decimals']], where: 'More reward raises the share; more variance or more risk aversion lowers it.' },
      { table: { caption: 'Same risky portfolio, three doses', head: ['Investor', 'Share in T', 'Cash', 'Expected return', 'Standard deviation'], rows: [
        ['`A = 8`', '65.1%', '34.9% lent', '4.80%', '5.92%'],
        ['`A = 5.21`', '100.0%', 'None', '6.30%', '9.09%'],
        ['`A = 4`', '130.2%', '30.2% borrowed', '7.60%', '11.83%']
      ] } },
      { p: 'Look at the last row. The investor with `A = 4` borrows and reaches 7.60% with 11.83% of risk. Without borrowing, the least risk for 7.60% was 12.26%, and with only Harbour and Meadow it was 13.17%. Each step, a third fund and then a risk-free asset, bought the same return with less risk.' },
      { p: 'Splitting the job in two like this is called **separation**. Step one, finding T, is pure calculation and is the same for everybody. Step two, choosing `y`, is personal. In the picture, the best `y` is where the investor’s indifference curve touches the CAL.' },
      { eg: 'A café makes one very good coffee concentrate. Some customers like it with lots of water, some neat, some want a double. Nobody needs a different concentrate; they only need a different strength.' },
      { trap: 'Do not say that a cautious investor should hold a risky portfolio with more bonds in it. In this model everyone holds the **same** risky portfolio. The cautious investor holds more of the risk-free asset next to it.' },
      { key: 'First find the risky portfolio with the highest Sharpe ratio, the same for all investors; then risk aversion decides only how much of it to hold: excess return divided by A times variance.' }
    ] },

    { id: 'market-portfolio-cml', h: 'From one investor to everyone: the market portfolio and the capital market line', los: [2], blocks: [
      { p: 'Now suppose **everyone** thinks this way and everyone agrees on the same expected returns, risks and correlations. Then everyone works out the same tangency portfolio. What must that portfolio be?' },
      { p: 'All the shares, bonds and property in the market are owned by somebody. If every investor holds risky assets in the same proportions, those proportions can only be the ones in which the assets exist. So the tangency portfolio must be the **market portfolio**.' },
      { def: ['Market portfolio (M)', 'The portfolio of all risky assets, each weighted by its share of total market value.'] },
      { worked: { title: 'Worked example: a tiny market where our funds are everything', setup: 'Suppose the only risky assets in the world are Harbour, worth $200 billion, Meadow, worth $400 billion, and Orchard, worth $400 billion.',
        steps: [
          'Total value: `200 + 400 + 400 = 1,000` billion',
          'Market weights: `200 ÷ 1,000 = 20%`, `400 ÷ 1,000 = 40%` and `400 ÷ 1,000 = 40%`'
        ],
        answer: 'The market weights are exactly T’s weights: 20/40/40. If they were not, investors would try to buy more of one fund than exists, and its price would move until its expected return, and so its weight in T, fitted the supply.' } },
      { p: 'When the risky portfolio on a CAL is the market portfolio, the line gets a special name: the **capital market line**, or **CML**. It is the one best CAL, shared by all investors.' },
      { formula: 'E(R_P) = R_f + ((E(R_M) − R_f) ÷ σ_M) × σ_P', name: 'The capital market line (CML)', vars: [['E(R_P)', 'expected return of an efficient portfolio'], ['R_f', 'risk-free rate'], ['E(R_M)', 'expected return of the market portfolio'], ['σ_M', 'standard deviation of the market portfolio'], ['σ_P', 'standard deviation of the efficient portfolio']], where: 'The slope `(E(R_M) − R_f) ÷ σ_M` is the market’s Sharpe ratio, also called the **market price of risk**.' },
      { worked: { title: 'Worked example: using the CML both ways', setup: 'The risk-free rate is 2%. The market expects 6.30% with a standard deviation of 9.09%, so the slope is 0.473. One client accepts 6% of risk. Another wants an expected return of 8%.',
        steps: [
          'First client, share in the market: `6% ÷ 9.09% = 66.0%`, with 34.0% lent at 2%',
          'First client, expected return: `2% + 0.473 × 6% = **4.84%**`',
          'Second client, share in the market: `(8% − 2%) ÷ (6.30% − 2%) = 6.0 ÷ 4.3 = 139.5%`, so 39.5% is borrowed',
          'Second client, risk: `1.395 × 9.09% = **12.68%**`'
        ],
        answer: 'Points on the CML to the left of the market lend; points to its right borrow. Both clients hold the same market portfolio.' } },
      { fig: { type: 'sides', title: 'CAL and CML: the family and its best-known member', left: ['Capital allocation line', ['Any risky portfolio joined to the risk-free asset', 'There are as many as there are risky portfolios', 'The best one depends on each investor’s own forecasts']], right: ['Capital market line', ['Only the market portfolio joined to the risk-free asset', 'There is just one', 'Needs everyone to share the same forecasts']] } },
      { h3: 'What sits on the line and what sits below it' },
      { p: 'Only efficient portfolios, mixes of the market and the risk-free asset, lie on the CML. Everything else lies below it. Take Harbour, with 20% of risk. The CML offers `2% + 0.473 × 20% = 11.46%` for that risk, yet Harbour expects only 10%. Is Harbour a bad investment? No. It belongs in the market portfolio.' },
      { p: 'The reason is one we have met twice. Part of Harbour’s 20% disappears when it is mixed with other funds, and nobody will pay you for a risk you can shed for free. So total risk is the wrong measure for a single asset. The right one is based on its covariance with the market. The portfolio chapter Portfolio Risk and Return: Part II turns that idea into beta, the capital asset pricing model and the security market line.' },
      { h3: 'What the model assumes, and where real life differs' },
      { list: [
        '**Investors are risk averse, judge portfolios by expected return and variance, and look one period ahead.** Real returns can be lopsided or have fat tails, and real plans span many years.',
        '**Everyone has the same forecasts.** In truth they disagree, so there is more than one opinion on the best risky portfolio.',
        '**Everyone can lend and borrow at the risk-free rate.** Most people pay more to borrow. If the borrowing rate is 3%, the line beyond the market has slope `(6.30 − 3) ÷ 9.09 = 0.363`, so it bends down after that point.',
        '**No taxes or trading costs, and every asset can be bought in any amount.** Real portfolios are shaped by all of these.',
        '**The market portfolio can be observed.** It should include everything, even private firms and homes. In practice a broad share index stands in for it.'
      ] },
      { p: 'The practical message is still strong. If you believe that prices already reflect what is known, hold a broad market index fund and adjust your risk with cash: a **passive** approach. If you believe you can forecast better than others, tilt away from market weights: an **active** approach. Then your line is a CAL built on your own risky portfolio, not the CML.' },
      { trap: 'The CML uses **standard deviation** (total risk) and holds only for efficient portfolios. The security market line uses beta and holds for any asset. Read which risk measure is on the horizontal axis before choosing an answer.' },
      { key: 'If all investors agree, the best risky portfolio is the market portfolio, and the line from the risk-free rate through it, the CML, holds every efficient portfolio.' }
    ] }
  ],
  recap: [
    'A portfolio is a set of weights that add to 1, based on market values at the start of the period.',
    'Expected portfolio return is the weighted average of the assets’ expected returns, whatever their correlations.',
    'Covariance is the probability-weighted average product of two assets’ distances from their means; correlation rescales it to lie between −1 and +1.',
    'Two-asset portfolio variance is `w_A² × σ_A² + w_B² × σ_B² + 2 × w_A × w_B × Cov(R_A, R_B)`; take the square root for standard deviation.',
    'With any number of assets, multiply each cell of the covariance matrix by its two weights and add up all the cells.',
    'Portfolio variance is also the weighted average of each asset’s covariance with the portfolio, which shows where the risk comes from.',
    'Portfolio risk equals the weighted average of the risks only when correlation is +1; any lower correlation reduces risk.',
    'In a large equally weighted portfolio, variance falls towards the average covariance and no further.',
    'The two-asset minimum-variance weight in A is `(σ_B² − Cov) ÷ (σ_A² + σ_B² − 2 × Cov)`, and it can include some of the riskier asset.',
    'The efficient frontier is the part of the minimum-variance frontier at and above the global minimum-variance portfolio.',
    'Risk-averse investors score portfolios by expected return minus half of A times variance, and more risk aversion means steeper indifference curves.',
    'Joining a risky portfolio to the risk-free asset gives a capital allocation line, whose slope is the Sharpe ratio.',
    'The best risky portfolio is where the steepest line touches the efficient frontier; risk aversion then decides only how much of it to hold.',
    'If everyone agrees on forecasts, that portfolio is the market portfolio and the line is the capital market line.'
  ],
  formulas: [
    ['Portfolio weight', 'w_i = V_i ÷ V_P'],
    ['Expected portfolio return', 'E(R_P) = Σ_(i=1)^n w_i × E(R_i)'],
    ['Covariance from a joint table', 'Cov(R_A, R_B) = Σ_i Σ_j P(i, j) × [R_(A,i) − E(R_A)] × [R_(B,j) − E(R_B)]'],
    ['Sample covariance', 's_(A,B) = [Σ_(t=1)^T (R_(A,t) − M_A) × (R_(B,t) − M_B)] ÷ (T − 1)'],
    ['Correlation', 'ρ_(A,B) = Cov(R_A, R_B) ÷ (σ_A × σ_B)'],
    ['Two-asset variance', 'σ_P² = w_A² × σ_A² + w_B² × σ_B² + 2 × w_A × w_B × Cov(R_A, R_B)'],
    ['Three-asset variance', 'σ_P² = w_1² × σ_1² + w_2² × σ_2² + w_3² × σ_3² + 2 × w_1 × w_2 × Cov_(1,2) + 2 × w_1 × w_3 × Cov_(1,3) + 2 × w_2 × w_3 × Cov_(2,3)'],
    ['n-asset variance', 'σ_P² = Σ_(i=1)^n Σ_(j=1)^n w_i × w_j × Cov(R_i, R_j)'],
    ['Number of different covariances', 'n × (n − 1) ÷ 2'],
    ['Covariance of an asset with a portfolio', 'Cov(R_i, R_P) = Σ_(j=1)^n w_j × Cov(R_i, R_j)'],
    ['Covariance between two portfolios', 'Cov(R_X, R_Y) = Σ_i w_(X,i) × Cov(R_i, R_Y)'],
    ['Equally weighted portfolio variance', 'σ_P² = (1 ÷ n) × V_avg + ((n − 1) ÷ n) × C_avg'],
    ['Zero-risk weight at correlation −1', 'w_A = σ_B ÷ (σ_A + σ_B)'],
    ['Minimum-variance weight, two assets', 'w_A = (σ_B² − Cov(R_A, R_B)) ÷ (σ_A² + σ_B² − 2 × Cov(R_A, R_B))'],
    ['Utility', 'U = E(R) − ½ × A × σ²'],
    ['Risk when mixing with the risk-free asset', 'σ_C = y × σ_P'],
    ['Capital allocation line', 'E(R_C) = R_f + ((E(R_P) − R_f) ÷ σ_P) × σ_C'],
    ['Sharpe ratio', 'Sharpe ratio = (E(R_P) − R_f) ÷ σ_P'],
    ['Optimal share in the risky portfolio', 'y_best = (E(R_T) − R_f) ÷ (A × σ_T²)'],
    ['Capital market line', 'E(R_P) = R_f + ((E(R_M) − R_f) ÷ σ_M) × σ_P']
  ],
  glossary: [
    ['Portfolio weight', 'An asset’s share of the portfolio’s total market value at the start of the period.'],
    ['Short position', 'Selling a borrowed asset, which gives it a negative weight.'],
    ['Joint probability table', 'A table showing the chance of every pair of outcomes for two variables.'],
    ['Covariance', 'The average product of two returns’ distances from their means; its sign shows whether they tend to move together.'],
    ['Correlation', 'Covariance divided by both standard deviations; a number from −1 to +1.'],
    ['Covariance matrix', 'A square table with variances on the diagonal and covariances everywhere else.'],
    ['Diversification', 'Spreading money over assets that are not perfectly correlated so that part of their risk cancels out.'],
    ['Rebalancing', 'Trading to bring weights back to their targets after prices have moved them.'],
    ['Minimum-variance portfolio', 'The mix of a given set of assets with the lowest possible variance.'],
    ['Minimum-variance frontier', 'The lowest-risk portfolio for each level of expected return.'],
    ['Global minimum-variance portfolio', 'The leftmost point of the minimum-variance frontier: the least risky mix of all.'],
    ['Efficient frontier', 'The portfolios of risky assets with the highest expected return for each level of risk.'],
    ['Dominance', 'One portfolio beats another when it is no worse on return and risk and strictly better on at least one.'],
    ['Risk aversion coefficient (A)', 'A number that shows how strongly an investor dislikes risk; higher means more dislike.'],
    ['Utility', 'A score for a portfolio that rewards expected return and penalises variance.'],
    ['Certainty equivalent', 'The risk-free return that an investor would find just as good as a risky portfolio.'],
    ['Indifference curve', 'All combinations of risk and return that give one investor the same utility.'],
    ['Capital allocation line (CAL)', 'The straight line of mixtures of the risk-free asset and one risky portfolio.'],
    ['Sharpe ratio', 'Excess return divided by standard deviation; the slope of the CAL.'],
    ['Tangency portfolio', 'The risky portfolio with the highest Sharpe ratio, where the steepest CAL touches the efficient frontier.'],
    ['Leverage', 'Borrowing to invest more than your own money.'],
    ['Market portfolio', 'All risky assets, weighted by market value.'],
    ['Capital market line (CML)', 'The CAL whose risky portfolio is the market portfolio.']
  ],
  checks: [
    ['(0.15*60000-0.02*40000)/1000', '8.2'], ['60000*0.15-40000*0.02', '8,200'], ['0.6*10+0.4*4', '7.60'], ['0.5*10+0.3*4+0.2*6.75', '7.55'],
    ['0.32*35+0.36*10-0.32*15', '10.0'], ['0.32*14+0.36*4-0.32*6', '4.0'],
    ['0.32*35*35+0.36*100+0.32*225-100', '400'], ['0.32*196+0.36*16+0.32*36-16', '64'],
    ['0.16*35*14+0.08*35*4-0.08*35*6+0.08*10*14+0.2*10*4-0.08*10*6-0.08*15*14-0.08*15*4+0.16*15*6-40', '40'],
    ['40/(20*8)', '0.25'], ['0.6*20+0.4*8', '15.2'], ['0.6*(0.6*400+0.4*40)+0.4*(0.6*40+0.4*64)', '173.44'], ['Math.sqrt(173.44)', '13.17'],
    ['0.6*35+0.4*14', '26.6'], ['0.6*35-0.4*6', '18.6'], ['0.6*10+0.4*14', '11.6'], ['0.6*10-0.4*6', '3.6'], ['-0.6*15+0.4*14', '−3.4'], ['-0.6*15+0.4*4', '−7.4'], ['-0.6*15-0.4*6', '−11.4'],
    ['2*0.16*361', '115.52'], ['2*0.08*225', '36.00'], ['2*0.08*121', '19.36'], ['2*0.08*16', '2.56'],
    ['7.6-Math.sqrt(173.44)', '−5.6'], ['7.6+Math.sqrt(173.44)', '20.8'], ['(144-116)/80', '0.35'],
    ['0.6*20*12', '144'], ['0.125*8*12', '12'], ['50*49/2', '1,225'],
    ['0.5*240.8+0.3*41.6+0.2*104.4', '153.76'], ['Math.sqrt(0.25*400+0.09*64+0.04*144+2*(0.15*40+0.1*144+0.06*12))', '12.40'], ['Math.sqrt(173.44)-12.4', '0.77'],
    ['0.5*400+0.3*40+0.2*144', '240.8'], ['0.5*40+0.3*64+0.2*12', '41.6'], ['0.5*144+0.3*12+0.2*144', '104.4'],
    ['0.5*240.8', '120.40'], ['0.3*41.6', '12.48'], ['0.2*104.4', '20.88'], ['120.4/153.76*100', '78.3'], ['12.48/153.76*100', '8.1'], ['20.88/153.76*100', '13.6'],
    ['0.6*0.5*400+0.6*0.3*40+0.6*0.2*144+0.4*0.5*40+0.4*0.3*64+0.4*0.2*12', '161.12'], ['161.12/Math.sqrt(173.44*153.76)', '0.987'], ['13.17*12.4', '163.31'],
    ['0.6*30+0.4*2', '18.8'], ['-0.6*10+0.4*6', '−3.6'], ['0.6*16+0.4*8', '12.8'], ['0.6*4', '2.4'], ['(30-10+16+4)/4', '10'], ['(18.8-3.6+12.8+2.4)/4', '7.6'],
    ['872/3', '290.67'], ['40/3', '13.33'], ['-32/3', '−10.67'], ['(125.44*2+27.04*2)/3', '101.65'], ['0.36*872/3', '104.64'], ['0.48*32/3', '5.12'], ['Math.sqrt(0.36*872/3+0.16*40/3-0.48*32/3)', '10.08'], ['-32/3/Math.sqrt(872/3*40/3)', '−0.17'], ['Math.sqrt(872/3)', '17.05'], ['Math.sqrt(40/3)', '3.65'],
    ['2*0.6*0.4*20*8', '76.8'], ['15.2*15.2', '231.04'], ['154.24-76.8/2', '115.84'], ['8.8*8.8', '77.44'], ['Math.sqrt(154.24)', '12.42'], ['Math.sqrt(115.84)', '10.76'], ['0.6*20-0.4*8', '8.80'],
    ['15.2-Math.sqrt(173.44)', '2.03'], ['15.2-Math.sqrt(154.24)', '2.78'], ['15.2-Math.sqrt(115.84)', '4.44'], ['15.2-8.8', '6.40'],
    ['8/28*100', '28.57'], ['20/28*100', '71.43'], ['4+6*8/28', '5.71'],
    ['0.3*30*30', '270'], ['Math.sqrt(900/10+0.9*270)', '18.25'], ['900/100+0.99*270', '276.3'], ['Math.sqrt(276.3)', '16.62'], ['Math.sqrt(270)', '16.43'], ['100*99', '9,900'],
    ['24/384', '0.0625'], ['0.0625*10+0.9375*4', '4.375'], ['(400*64-40*40)/384', '62.5'], ['Math.sqrt(62.5)', '7.91'], ['8/20', '0.40'], ['-16/304*100', '−5.26'], ['64/464*100', '13.79'],
    ['384*0.04-48*0.2+64', '69.76'], ['Math.sqrt(69.76)', '8.35'], ['0.16*400+0.36*64+0.48*40', '106.24'], ['Math.sqrt(106.24)', '10.31'], ['0.64*400+0.04*64+0.32*40', '271.36'], ['Math.sqrt(271.36)', '16.47'],
    ['132/184*100', '71.7'], ['52/184*100', '28.3'], ['(4*132+6.75*52)/184', '4.78'], ['Math.sqrt((64*144-144)/184)', '7.02'],
    ['Math.sqrt(384*Math.pow((4*132/184+6.75*52/184-4)/6,2)-8*(4*132/184+6.75*52/184-4)+64)', '8.01'],
    ['700/11', '63.6'], ['400/11', '36.4'], ['Math.sqrt(49/121*64+16/121*144+2*28/121*12)', '7.11'], ['Math.sqrt(384/36-8+64)', '8.16'], ['Math.sqrt(384*Math.pow(2.3/6,2)-48*2.3/6+64)', '10.10'],
    ['(0.8-7/11)*100', '16.4'], ['(0.8-4/11)*100', '43.6'], ['((a,b,c)=>Math.sqrt(400*a*a+64*b*b+144*c*c+80*a*b+288*a*c+24*b*c))(0.4,0.8-7/11,0.8-4/11)', '12.26'],
    ['1.75/3.25*100', '53.8'], ['1.5/3.25*100', '46.2'], ['((a,c)=>Math.sqrt(400*a*a+144*c*c+288*a*c))(1.75/3.25,1.5/3.25)', '14.77'], ['Math.sqrt(384*0.5625-36+64)', '15.62'],
    ['((a)=>{const b=7/11-a*13/11,c=1-a-b;return Math.sqrt(400*a*a+64*b*b+144*c*c+80*a*b+288*a*c+24*b*c)})(2.55/6.5)', '12.13'],
    ['(0.076-0.017344)*100', '5.87'], ['(0.076-4*0.017344)*100', '0.66'],
    ['(0.04-0.0064)*100', '3.36'], ['(0.04-2*0.0064)*100', '2.72'], ['(0.04-4*0.0064)*100', '1.44'], ['(0.052-0.006976)*100', '4.50'], ['(0.052-2*0.006976)*100', '3.80'], ['(0.052-4*0.006976)*100', '2.41'],
    ['(0.064-0.010624)*100', '5.34'], ['(0.064-2*0.010624)*100', '4.28'], ['(0.064-4*0.010624)*100', '2.15'], ['(0.076-2*0.017344)*100', '4.13'], ['(0.088-0.027136)*100', '6.09'], ['(0.088-2*0.027136)*100', '3.37'], ['(0.088-4*0.027136)*100', '−2.05'], ['(0.1-0.04)*100', '6.00'], ['(0.1-4*0.04)*100', '−6.00'],
    ['(0.06+0.0024*4)/(0.0384*4)*100', '45.3'], ['(0.06+0.0024*8)/(0.0384*8)*100', '25.8'],
    ['0.4*2+0.6*10', '6.8'], ['(10-2)/20', '0.40'], ['(4-2)/8', '0.250'], ['(4*132/184+6.75*52/184-2)/Math.sqrt(9072/184)', '0.396'], ['4.75/12', '0.396'], ['5.6/Math.sqrt(173.44)', '0.425'], ['5.55/12.4', '0.448'], ['(4*132+6.75*52)/184-2', '2.78'],
    ['0.2*10+0.4*4+0.4*6.75', '6.30'], ['0.2*400+0.4*40+0.4*144', '153.6'], ['0.2*40+0.4*64+0.4*12', '38.4'], ['0.2*144+0.4*12+0.4*144', '91.2'],
    ['0.04*400+0.16*64+0.16*144+2*(0.08*40+0.08*144+0.16*12)', '82.56'], ['Math.sqrt(82.56)', '9.09'], ['4.3/Math.sqrt(82.56)', '0.473'], ['8/153.6', '0.0521'], ['2/38.4', '0.0521'], ['4.75/91.2', '0.0521'],
    ['0.5*8*0.008256', '0.033024'], ['0.043/(8*0.008256)', '0.651'], ['2+0.043/(8*0.008256)*4.3', '4.80'], ['0.043/(8*0.008256)*Math.sqrt(82.56)', '5.92'], ['(0.02+0.043*0.043/(2*8*0.008256))*100', '3.40'],
    ['0.043/0.008256', '5.21'], ['0.043/(4*0.008256)*100', '130.2'], ['2+0.043/(4*0.008256)*4.3', '7.60'], ['0.043/(4*0.008256)*Math.sqrt(82.56)', '11.83'], ['(1-0.043/(8*0.008256))*100', '34.9'],
    ['6/Math.sqrt(82.56)*100', '66.0'], ['2+4.3/Math.sqrt(82.56)*6', '4.84'], ['6/4.3*100', '139.5'], ['6/4.3*Math.sqrt(82.56)', '12.68'], ['2+4.3/Math.sqrt(82.56)*20', '11.46'], ['3.3/Math.sqrt(82.56)', '0.363']
  ]
});
