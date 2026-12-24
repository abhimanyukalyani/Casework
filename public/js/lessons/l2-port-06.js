/* Level II Portfolio Management, Learning Module 6: Backtesting and Simulation.
   Original teaching text written for this site. */
LESSON('r2-port-06', {
  minutes: 120,
  why: 'An investment idea is cheap; evidence that it works is not. A backtest runs the idea through past data as if you had really traded it, and a simulation asks what else could have happened. This chapter teaches you to build both by hand on a small example, to read every number and chart that comes out, and to find the errors that make a poor strategy look brilliant. You finish able to read a backtest report the way a sceptical investor should.',
  before: ['r1-quant-07', 'r1-quant-09', 'r2-quant-06', 'r2-port-04', 'r2-port-05'],
  outcomes: [
    'Describe what a backtest of an investment strategy is meant to achieve and what it cannot prove',
    'Describe and contrast the steps and procedures of a backtest: strategy design, rolling historical simulation and analysis of the output, including hedged portfolio, information coefficient and multifactor approaches',
    'Interpret the metrics and visuals reported in a backtest',
    'Identify the problems that can spoil a backtest, such as survivorship bias, look-ahead bias, data snooping and ignored costs',
    'Evaluate and interpret a historical scenario analysis across regimes and structural breaks',
    'Contrast historical simulation with Monte Carlo simulation',
    'Explain the inputs and decisions needed to run a simulation, and interpret its results',
    'Demonstrate how sensitivity analysis tests the assumptions behind a simulation'
  ],
  sections: [
    { id: 'objectives', h: 'What a backtest is for', los: [0], blocks: [
      { p: 'Suppose an analyst says that companies with plenty of cash flow for each dollar of share price tend to beat companies with little. It sounds sensible. Before putting money behind it, you would like to know what would have happened if you had followed that rule in the past. A **backtest** answers that question: it applies the rule to historical data, date by date, as if you had been trading at the time.' },
      { def: ['Backtest', 'A simulation of an investment strategy on historical data, using only information that was available at each past date, to see how the strategy would have performed.'] },
      { p: 'A backtest copies the real investment process. At a past date you look at the data you could have had, form a portfolio, and hold it for a while. Then you record the return, step forward and do it again. The result is a history of returns for a strategy that perhaps nobody ever ran.' },
      { h3: 'The objectives' },
      { list: [
        '**Assess the strategy.** Estimate the return it would have earned, the risk it would have taken and when it would have hurt.',
        '**Reject weak ideas cheaply.** The main value is negative: most ideas fail, and it is far cheaper to find out on old data than with client money.',
        '**Compare and refine.** Test one version of a process against another, for example two ways of weighting the same signals.',
        '**Understand behaviour.** Learn how the strategy reacts to recessions, volatile markets, trading costs and changes in its settings.',
        '**Support a decision.** Give a manager, risk team or client a common set of evidence before launch.'
      ] },
      { p: 'Backtesting grew up with rules-based quantitative managers, because a rule can be coded and replayed. It is also useful to a fundamental manager. A stock screen, a valuation ratio or a sector rotation rule can be tested in the same way, even when a person makes the final decision.' },
      { h3: 'What a backtest assumes and cannot prove' },
      { p: 'The hidden assumption is that **the future will at least somewhat resemble the past**. That is never certain. Markets change, other investors copy good ideas, and the past is only one of many histories that could have occurred. A good backtest is therefore evidence, not proof, and it is only as good as the care taken to make it realistic.' },
      { eg: 'A flight simulator does not prove that a pilot will never crash. But a pilot who crashes in the simulator should not be given the aeroplane. A backtest works the same way: failing it is strong evidence against a strategy, while passing it only earns the strategy a closer look.' },
      { trap: 'An answer that says a backtest “confirms the strategy will earn 8% a year” is wrong. A backtest does not forecast. It estimates how a rule behaved in one past, under the assumptions built into the test.' },
      { key: 'A backtest replays a rule on past data to reject bad ideas, compare versions and understand risk; it rests on the hope that the future will partly resemble the past, and it proves nothing on its own.' }
    ] },

    { id: 'three-steps', h: 'The three steps and the parameters to fix first', los: [1], blocks: [
      { p: 'Every backtest goes through the same three steps. They are easy to remember because they mirror how a manager works: decide the plan, carry it out, review the results.' },
      { fig: { type: 'flow', title: 'The three steps of a backtest', steps: [
        ['1. Strategy design', 'State the idea, the signal and the portfolio rule; fix the parameters'],
        ['2. Historical simulation', 'Form the portfolio at each past date, hold it, record the return, roll forward'],
        ['3. Analysis of output', 'Compute return, risk and cost measures; look for flaws and weak periods']
      ], note: 'If step 3 sends you back to step 1, every extra lap raises the danger of data snooping, which has its own section.' } },
      { p: 'We will carry one invented case through the whole chapter. **Harbour Lane Asset Management** wants to test a value idea: shares with a high **cash flow yield** (operating cash flow per share divided by share price) should beat shares with a low one. To keep the arithmetic visible, its test market has only six shares, called Aldine, Birchway, Corvex, Dunmore, Elmstone and Farrow. A real test would use hundreds or thousands.' },
      { h3: 'Four parameters to settle before running anything' },
      { p: 'The **investment universe** is the full set of securities the strategy is allowed to choose from. It should match what the manager could really trade: size, country, liquidity. Researchers often use the members of a broad index, but it must be the members **as they stood on each past date**, not today’s list. A later section shows why.' },
      { p: 'The **return definition** says exactly how gains are measured: total return with dividends, before or after costs, and in which currency. If the universe covers several countries, you must choose between converting everything into one currency and measuring each share in its own local currency, which in effect treats currency moves as hedged away.' },
      { worked: { title: 'Worked example: the same share, two return definitions', setup: 'A foreign share returns 5.0% in its own currency in a month when that currency falls 3.0% against the investor’s home currency.',
        steps: [
          'Local-currency return: **5.0%**',
          'Home-currency return: `(1 + 0.05) × (1 − 0.03) − 1`',
          '`1.05 × 0.97 = 1.0185`, so the return is **1.85%**'
        ],
        answer: 'Same share, same month, but 5.0% on one definition and 1.85% on the other. A report must say which it used, and the choice must match how the strategy would actually be run.' } },
      { p: 'The **rebalancing frequency** says how often the portfolio is rebuilt: daily, monthly, quarterly. Practitioners often test monthly. More frequent trading reacts faster to new information but costs more, so the frequency and the **transaction cost** assumption belong together. Daily tests also need more care, because recorded prices may not be prices at which you could have traded in size.' },
      { p: 'The **start and end dates** set the length of the history. A long history gives more observations and covers more kinds of market. But very old data may come from a world with different rules, costs and technology, so the relationship may no longer apply. There is no perfect length: you want several full cycles, and you should then check the sub-periods separately.' },
      { table: { caption: 'Harbour Lane’s fixed parameters', head: ['Parameter', 'Choice in our example', 'What can go wrong'], rows: [
        ['Universe', 'Six shares, as listed at each date', 'Using only firms that survived'],
        ['Return definition', 'Monthly total return in home currency', 'Mixing local and home currency'],
        ['Rebalancing', 'Monthly, at the last close of the month', 'Ignoring the trading it causes'],
        ['Transaction cost', 'Zero at first; 0.20% of value traded later', 'Leaving it at zero'],
        ['Start and end', '12 months shown; later 100 months', 'Picking dates that flatter the result']
      ] } },
      { trap: 'Parameters must be fixed **before** the results are seen. Trying five start dates and reporting the best one is not a parameter choice. It is data snooping.' },
      { key: 'Design, simulate, analyse; and before simulating, write down the universe, the return definition, the rebalancing frequency with its costs, and the start and end dates.' }
    ] },

    { id: 'strategy-design', h: 'Step 1: turning an idea into a signal and a rule', los: [1], blocks: [
      { p: 'An idea such as “buy cheap shares” cannot be tested until it is precise enough for a computer to follow with no judgement. Design means answering three questions: why should it work, how is it measured, and what portfolio does the measurement produce?' },
      { h3: 'Why should it work?' },
      { p: 'Write the economic reason first. It might be a **reward for risk** (cheap firms are often troubled, and investors want to be paid to hold them) or a **behavioural error** (investors overreact to bad news). A reason matters because random data always contain patterns. A pattern with no reason behind it is much more likely to vanish.' },
      { h3: 'How is it measured?' },
      { def: ['Signal (factor score)', 'A number calculated for every share at every rebalancing date, used to rank the shares from most to least attractive. Here it is operating cash flow per share ÷ price per share.'] },
      { p: 'You must also decide the **direction**. For cash flow yield, high is good, so shares are ranked from highest to lowest. For a signal such as debt to equity, low is usually good, so the order is reversed. Getting the direction wrong turns a good factor into a bad one.' },
      { p: 'Raw signals come in different units, so they are often **standardised** into a z-score: subtract the average across all shares on that date and divide by the standard deviation across all shares on that date. The comparison is across shares at one moment. This is called **cross-sectional** standardising, and it uses no future data.' },
      { formula: 'z_i = (x_i − x_mean) ÷ s_x', name: 'Cross-sectional z-score', vars: [['x_i', 'signal of share i on the date'], ['x_mean', 'average signal of all shares on that date'], ['s_x', 'standard deviation of the signal across shares on that date']] },
      { worked: { title: 'Worked example: cash flow yields and z-scores at the start of month 1', setup: 'Cash flow yields are Aldine 12%, Birchway 10%, Corvex 8%, Dunmore 6%, Elmstone 4% and Farrow 2%.',
        steps: [
          'Average: `(12 + 10 + 8 + 6 + 4 + 2) ÷ 6 = 7.0`',
          'Deviations: `5`, `3`, `1`, `−1`, `−3`, `−5`',
          'Sum of squares: `25 + 9 + 1 + 1 + 9 + 25 = 70`',
          'Sample standard deviation: `√(70 ÷ 5) = 3.742`',
          'Aldine’s z-score: `5 ÷ 3.742 = **1.336**`; Farrow’s is `**−1.336**`'
        ],
        answer: 'Aldine is 1.336 standard deviations cheaper than the average share on this date; Farrow is just as far on the expensive side.' } },
      { h3: 'What portfolio does it produce?' },
      { p: 'The rule must say which shares are held, how they are weighted and for how long. Harbour Lane’s rule is this. At each month end, rank the six shares by cash flow yield. Buy the top two in equal amounts and sell short the bottom two in equal amounts. Hold for one month, then repeat.' },
      { tip: 'A quick test of a well-written design: could a colleague who has never met you code it and get the same trades? If not, a parameter is missing.' },
      { key: 'Strategy design turns an idea into a reason, a measurable signal with a direction, and a mechanical portfolio rule that leaves nothing to judgement.' }
    ] },

    { id: 'hedged-portfolio', h: 'Step 2: the long-short hedged portfolio, month by month', los: [1, 2], blocks: [
      { p: 'The most common way to test one signal is the **long/short hedged portfolio**. Sort the shares by the signal and cut the list into equal groups, called quantiles: three groups are terciles, five are quintiles and ten are deciles. Buy the most attractive group and sell short the least attractive one. The gap between the two returns is the reward for the signal.' },
      { def: ['Hedged portfolio return', 'The return of the most attractive quantile minus the return of the least attractive quantile. Because the long and short sides are of equal value, most of the general market move cancels out.'] },
      { formula: 'R_hedged = R_long − R_short', name: 'Hedged (long-short) portfolio return', vars: [['R_long', 'average return of the most attractive quantile'], ['R_short', 'average return of the least attractive quantile']], where: 'With equal weights, each quantile’s return is the simple average of its members’ returns over the holding period.' },
      { table: { caption: 'Month 1: signal at the start, return over the following month', head: ['Share', 'Cash flow yield', 'Tercile', 'Return in month 1'], rows: [
        ['Aldine', '12%', 'Top (long)', '2.0%'],
        ['Birchway', '10%', 'Top (long)', '4.0%'],
        ['Corvex', '8%', 'Middle', '−1.0%'],
        ['Dunmore', '6%', 'Middle', '3.0%'],
        ['Elmstone', '4%', 'Bottom (short)', '0.0%'],
        ['Farrow', '2%', 'Bottom (short)', '−2.0%']
      ] } },
      { worked: { title: 'Worked example: the hedged return for month 1', setup: 'Use the table. The yields were known before the month began and the returns came afterwards.',
        steps: [
          'Top tercile: `(2.0 + 4.0) ÷ 2 = 3.0`, so 3.0%',
          'Middle tercile: `(−1.0 + 3.0) ÷ 2 = 1.0`, so 1.0%',
          'Bottom tercile: `(0.0 − 2.0) ÷ 2 = −1.0`, so −1.0%',
          'Hedged return: `3.0 − (−1.0) = **4.0**`, so **4.0%**'
        ],
        answer: 'The long side gained 3.0%. The short side fell 1.0%, which is a gain for a short seller. Together they earned 4.0% on each dollar of long and matching short.' } },
      { h3: 'Rolling forward' },
      { p: 'One month tells us nothing. So the test steps forward: at the end of month 1 it reads the **new** yields, re-ranks, trades and holds through month 2. The next table lists the shares in order of attractiveness at the start of each month, with the return that followed. The first two are bought and the last two are sold short.' },
      { table: { caption: 'Months 2 to 4: shares in signal order, with the return that followed', head: ['Month', 'Long', 'Middle', 'Short'], rows: [
        ['2', 'Aldine 1.0%, Corvex −2.0%', 'Birchway 1.5%, Dunmore −0.5%', 'Farrow −1.0%, Elmstone 3.0%'],
        ['3', 'Corvex 5.0%, Dunmore 1.0%', 'Aldine 2.5%, Birchway 0.5%', 'Elmstone 1.5%, Farrow −0.5%'],
        ['4', 'Corvex 1.0%, Aldine 2.0%', 'Dunmore −0.5%, Birchway 2.5%', 'Farrow −0.8%, Elmstone 1.8%']
      ] } },
      { table: { caption: 'Tercile returns, months 1 to 4', head: ['Month', 'Top', 'Middle', 'Bottom', 'Hedged'], rows: [
        ['1', '3.0%', '1.0%', '−1.0%', '4.0%'],
        ['2', '−0.5%', '0.5%', '1.0%', '−1.5%'],
        ['3', '3.0%', '1.5%', '0.5%', '2.5%'],
        ['4', '1.5%', '1.0%', '0.5%', '1.0%'],
        ['Average', '1.75%', '1.00%', '0.25%', '1.50%']
      ] } },
      { fig: { type: 'bars', title: 'Average return falls steadily from the top tercile to the bottom', unit: '%', dp: 2, items: [['Top tercile', 1.75], ['Middle tercile', 1.00], ['Bottom tercile', 0.25]], note: 'A steady staircase is called a monotonic pattern. It suggests that the signal carries information across the whole list.' } },
      { p: 'Look at the averages. They fall in order from top to middle to bottom. That **monotonic** pattern is reassuring. If the top group beat the bottom only because of one odd group, or if the middle group were best, the signal would not be ranking shares in the way the theory says.' },
      { h3: 'Drawbacks of the hedged portfolio approach' },
      { list: [
        '**It ignores the middle.** Shares in the middle groups are never traded, so whatever the signal says about them is thrown away.',
        '**It treats the group as equal.** The best share in the top group and the worst share in it get the same weight, however different their scores.',
        '**It needs short selling.** Many investors cannot short, and some shares are hard or costly to borrow. A long-only manager cannot earn the short half of the return.',
        '**It can be concentrated.** The extreme groups often lean towards one sector, one size or high volatility, so the portfolio is not as well hedged as its name suggests.'
      ] },
      { trap: 'A fall in the shares you sold short is a **gain**. In month 2 the bottom tercile rose 1.0%, which hurt: `−0.5 − 1.0 = −1.5`. Always subtract the short group’s return, with its sign.' },
      { key: 'Rank, buy the best quantile, short the worst, record long minus short, roll forward; and check that the average return steps down steadily from the best quantile to the worst.' }
    ] },

    { id: 'rolling-windows', h: 'Rolling windows: learn from the past, test on the next month', los: [1], blocks: [
      { p: 'Some strategies must **estimate** something before they can trade: a volatility, a regression slope, or which factor has worked lately. The data used for that estimate must all come from before the trade. The standard solution is the **rolling window**, also called walk-forward testing.' },
      { def: ['Rolling window (walk-forward) backtest', 'At each date, estimate the model on a fixed length of the most recent past (in-sample), use it to invest for the next period (out-of-sample), record the result, then move both windows forward by one period and repeat.'] },
      { p: '**In-sample** data are those used to choose or fit the model. **Out-of-sample** data are those the model has not seen. Only out-of-sample results tell you anything about how the model copes with the unknown. In a rolling test, joining up all the out-of-sample months gives the strategy’s track record.' },
      { p: 'Harbour Lane adds a second factor, **Quality** (high return on assets good, low bad), run as its own hedged portfolio. It wonders whether to hold, each month, whichever factor has the higher average return over the last three months.' },
      { table: { caption: 'Hedged monthly returns of the two factors (before costs)', head: ['Month', 'Value', 'Quality', 'Month', 'Value', 'Quality'], rows: [
        ['1', '4.0%', '1.5%', '7', '3.5%', '0.5%'],
        ['2', '−1.5%', '1.5%', '8', '2.0%', '−0.5%'],
        ['3', '2.5%', '−0.5%', '9', '0.5%', '1.0%'],
        ['4', '1.0%', '1.5%', '10', '−1.0%', '1.0%'],
        ['5', '−3.0%', '2.0%', '11', '3.0%', '−0.5%'],
        ['6', '−2.0%', '−1.0%', '12', '3.0%', '0.7%']
      ] } },
      { worked: { title: 'Worked example: three rolls of a three-month window', setup: 'At the end of months 3, 4 and 5, pick the factor with the better average over the last three months, then hold it for the next month.',
        steps: [
          'End of month 3, window months 1 to 3. Value: `(4.0 − 1.5 + 2.5) ÷ 3 = 1.667`. Quality: `(1.5 + 1.5 − 0.5) ÷ 3 = 0.833`. Hold Value in month 4 and earn **1.0%**',
          'End of month 4, window months 2 to 4. Value: `(−1.5 + 2.5 + 1.0) ÷ 3 = 0.667`. Quality: `(1.5 − 0.5 + 1.5) ÷ 3 = 0.833`. Hold Quality in month 5 and earn **2.0%**',
          'End of month 5, window months 3 to 5. Value: `(2.5 + 1.0 − 3.0) ÷ 3 = 0.167`. Quality: `(−0.5 + 1.5 + 2.0) ÷ 3 = 1.000`. Hold Quality in month 6 and lose **1.0%**',
          'Out-of-sample average: `(1.0 + 2.0 − 1.0) ÷ 3 = **0.667**`, so 0.667% a month'
        ],
        answer: 'The track record is 1.0%, 2.0% and −1.0%. Months 1 to 3 are not part of it, because they were only used to learn. Each decision used data that ended before the month it was judged on.' } },
      { fig: { type: 'flow', title: 'How the window rolls: learn on three months, test on the fourth', steps: [
        ['Roll 1', 'Learn on months 1 to 3, invest in month 4'],
        ['Roll 2', 'Learn on months 2 to 4, invest in month 5'],
        ['Roll 3', 'Learn on months 3 to 5, invest in month 6']
      ] } },
      { h3: 'Rolling or expanding?' },
      { p: 'A **rolling** window keeps a fixed length and drops the oldest month as it adds the newest, so it adapts when the world changes. An **expanding** window keeps everything from the start, so its estimates are steadier but slower to adapt. A short window is noisy; a long one is stale. That length is one more parameter to fix in advance.' },
      { eg: 'It is like judging a cricketer by form or by career average. The last ten innings react quickly but bounce around. The whole career is stable but may describe a player who no longer exists.' },
      { trap: 'If the window that picks the factor for month 5 includes month 5 itself, the test is worthless: it is choosing the winner after the race. Check that the last date of the learning window comes before the first date of the holding period.' },
      { key: 'In a rolling-window backtest every estimate uses only earlier data, every result comes from the next unseen period, and the joined-up unseen periods form the track record.' }
    ] },

    { id: 'information-coefficient', h: 'The information coefficient: Pearson and Spearman by hand', los: [1, 2], blocks: [
      { p: 'The hedged portfolio looks only at the two ends of the list. The **information coefficient (IC)** uses every share. It asks: on this date, how closely did the signals line up with the returns that followed? The answer is a correlation, so it lies between −1 and +1.' },
      { def: ['Information coefficient (IC)', 'The cross-sectional correlation between the signals of all shares at the start of a period and their returns over that period. Positive means that the signal pointed the right way.'] },
      { p: 'There are two versions. The **Pearson IC** is the ordinary correlation between the signal values and the returns. The **Spearman rank IC** first replaces both by their ranks and then correlates the ranks. Practitioners usually prefer the rank version because one extreme value cannot dominate it.' },
      { formula: 'IC_Pearson = (Σ (x_i − x_mean)(y_i − y_mean)) ÷ √(Σ (x_i − x_mean)^2 × Σ (y_i − y_mean)^2)', name: 'Pearson information coefficient', vars: [['x_i', 'signal of share i at the start of the period'], ['y_i', 'return of share i over the period']] },
      { worked: { title: 'Worked example: Pearson IC for month 1', setup: 'Signals 12, 10, 8, 6, 4, 2 and returns 2, 4, −1, 3, 0, −2 (Aldine to Farrow, all in %).',
        steps: [
          'Average signal 7. Deviations: `5`, `3`, `1`, `−1`, `−3`, `−5`; sum of squares 70 (from the z-score example)',
          'Average return: `(2 + 4 − 1 + 3 + 0 − 2) ÷ 6 = 1.0`. Deviations: `1`, `3`, `−2`, `2`, `−1`, `−3`',
          'Sum of squared return deviations: `1 + 9 + 4 + 4 + 1 + 9 = 28`',
          'Sum of products: `5 + 9 − 2 − 2 + 3 + 15 = 28`',
          'Pearson IC: `28 ÷ √(70 × 28) = 28 ÷ 44.272 = **0.632**`'
        ],
        answer: 'In month 1, shares with higher cash flow yields clearly tended to earn higher returns.' } },
      { formula: 'IC_Spearman = 1 − (6 × Σ d_i^2) ÷ (n × (n^2 − 1))', name: 'Spearman rank information coefficient', vars: [['d_i', 'rank by signal minus rank by return, for share i'], ['n', 'number of shares']], where: 'This shortcut holds when there are no tied ranks. With ties, calculate the ordinary correlation of the ranks.' },
      { table: { caption: 'Ranks for month 1 (1 = highest)', head: ['Share', 'Signal rank', 'Return rank', 'd', 'd squared'], rows: [
        ['Aldine', '1', '3', '−2', '4'],
        ['Birchway', '2', '1', '1', '1'],
        ['Corvex', '3', '5', '−2', '4'],
        ['Dunmore', '4', '2', '2', '4'],
        ['Elmstone', '5', '4', '1', '1'],
        ['Farrow', '6', '6', '0', '0']
      ] } },
      { worked: { title: 'Worked example: Spearman rank IC for month 1', setup: 'Use the squared rank differences in the table, with `n = 6`.',
        steps: [
          'Sum of squared differences: `4 + 1 + 4 + 4 + 1 + 0 = 14`',
          'Bottom of the fraction: `6 × (36 − 1) = 210`',
          'Rank IC: `1 − (6 × 14) ÷ 210 = 1 − 0.400 = **0.600**`'
        ],
        answer: 'The rank IC of 0.600 tells the same story as the Pearson IC of 0.632.' } },
      { h3: 'Why the rank version is safer' },
      { p: 'Now suppose Birchway had received a takeover bid in month 1 and returned 40% instead of 4%. It was already the best share, so its rank does not change and the Spearman IC stays at 0.600. The Pearson IC does move.' },
      { worked: { title: 'Worked example: one outlier and the Pearson IC', setup: 'Returns are now 2, 40, −1, 3, 0, −2.',
        steps: [
          'Average return: `(2 + 40 − 1 + 3 + 0 − 2) ÷ 6 = 7.0`. Deviations: `−5`, `33`, `−8`, `−4`, `−7`, `−9`',
          'Sum of squares: `25 + 1,089 + 64 + 16 + 49 + 81 = 1,324`',
          'Sum of products: `−25 + 99 − 8 + 4 + 21 + 45 = 136`',
          'Pearson IC: `136 ÷ √(70 × 1,324) = 136 ÷ 304.43 = **0.447**`'
        ],
        answer: 'One news event cut the Pearson IC from 0.632 to 0.447, although the signal ranked the shares exactly as well as before.' } },
      { h3: 'From one month to a verdict' },
      { p: 'Repeat the rank calculation each month and you get a time series of ICs. For our four months they are 0.600, −0.314, 0.714 and 0.086. Summarise them with the average and with how steady they are.' },
      { worked: { title: 'Worked example: average IC and its t-statistic', setup: 'Rank ICs 0.600, −0.314, 0.714 and 0.086. Their sample standard deviation is 0.477.',
        steps: [
          'Average IC: `(0.600 − 0.314 + 0.714 + 0.086) ÷ 4 = **0.271**`',
          'Average divided by standard deviation: `0.271 ÷ 0.477 = 0.569` (the IC’s own reward-to-risk ratio)',
          't-statistic: `0.569 × √4 = **1.14**`'
        ],
        answer: 'The average is positive but the t-statistic is only 1.14, so with four months we cannot rule out luck.' } },
      { p: 'Do not expect ICs like these in real life. Six shares give very noisy, very large numbers. In a universe of several hundred shares, an average monthly rank IC of a few hundredths, such as 0.03 to 0.05, can support a useful strategy, because the small edge is applied to many shares many times. That is the fundamental law of active management from the active management chapter.' },
      { table: { caption: 'Two ways to test one factor', head: ['', 'Hedged portfolio', 'Information coefficient'], rows: [
        ['Uses', 'Only the extreme quantiles', 'Every share in the universe'],
        ['Output', 'A return you can picture earning', 'A correlation, not a return'],
        ['Strength', 'Intuitive; shows profit and drawdown', 'Efficient; less dependent on a few names'],
        ['Weakness', 'Wastes the middle; needs shorting', 'Does not show costs or a tradable result']
      ] } },
      { trap: 'The order of dates matters: signals at the **start** of the month, returns **over** the month. Correlating this month’s signal with this month’s already-earned return tells you nothing about prediction.' },
      { key: 'The IC is the correlation between today’s signals and the returns that follow; the Spearman version uses ranks, so outliers cannot distort it, and a small but steady average IC is what matters.' }
    ] },

    { id: 'return-metrics', h: 'Step 3: average return, volatility, Sharpe and Sortino', los: [2], blocks: [
      { p: 'The simulation is done, and we have a list of monthly returns. Step 3 turns the list into numbers that can be compared. We use the full year of hedged Value returns: 4.0, −1.5, 2.5, 1.0, −3.0, −2.0, 3.5, 2.0, 0.5, −1.0, 3.0 and 3.0, all in % and before costs.' },
      { p: 'Start with the **average return** and the **volatility**, the standard deviation of returns. Then the **Sharpe ratio** divides the average excess return by volatility, giving reward for each unit of total risk.' },
      { formula: 'Sharpe = (R_p − R_f) ÷ s_p; Sharpe_annual = Sharpe_monthly × √12', name: 'Sharpe ratio, and annualising it from monthly data', vars: [['R_p', 'average return of the strategy'], ['R_f', 'risk-free return'], ['s_p', 'standard deviation of the strategy’s returns']], where: 'A hedged portfolio is funded by its own short sales, so its return is already an excess return and no risk-free rate is subtracted here. A long-only strategy needs the subtraction.' },
      { worked: { title: 'Worked example: Sharpe ratio of the Value factor', setup: 'Twelve monthly hedged returns, listed above.',
        steps: [
          'Sum of returns 12.0, so the average is `12.0 ÷ 12 = 1.0`, or **1.0%** a month',
          'Squared deviations from 1.0: `9 + 6.25 + 2.25 + 0 + 16 + 9 + 6.25 + 1 + 0.25 + 4 + 4 + 4 = 62`',
          'Sample standard deviation: `√(62 ÷ 11) = 2.374`, or **2.374%** a month',
          'Monthly Sharpe: `1.0 ÷ 2.374 = 0.421`',
          'Annual Sharpe: `0.421 × 3.464 = **1.46**`'
        ],
        answer: 'The factor earned about 1.46 units of return for each unit of risk on a yearly scale. That is high, but it rests on 12 months and ignores costs.' } },
      { p: 'Why the square root of 12? The average return grows with time, so a year has 12 times the monthly average. Volatility grows with the square root of time if returns are independent. Divide the two and `12 ÷ √12 = √12` is left. If monthly returns are positively autocorrelated, this shortcut overstates the annual Sharpe ratio.' },
      { h3: 'Sortino: count only the bad risk' },
      { p: 'The Sharpe ratio punishes a month of +4.0% as if it were risk. The **Sortino ratio** replaces volatility with **downside deviation**, which counts only the shortfalls below a target. Months above the target enter as zero.' },
      { formula: 'Sortino = (R_p − T) ÷ s_down; s_down = √((Σ min(R_t − T, 0)^2) ÷ n)', name: 'Sortino ratio and downside deviation', vars: [['T', 'target return, here 0%'], ['R_t', 'return in month t'], ['s_down', 'downside deviation'], ['n', 'number of all months, not only the bad ones']] },
      { worked: { title: 'Worked example: Sortino ratio of the Value factor', setup: 'Target 0%. The months below target are −1.5, −3.0, −2.0 and −1.0.',
        steps: [
          'Squared shortfalls: `2.25 + 9 + 4 + 1 = 16.25`',
          'Downside deviation: `√(16.25 ÷ 12) = 1.164`, or 1.164% a month',
          'Monthly Sortino: `1.0 ÷ 1.164 = 0.859`',
          'Annual Sortino: `0.859 × 3.464 = **2.98**`'
        ],
        answer: 'Sortino is about twice the Sharpe ratio, because much of this factor’s volatility came from good months.' } },
      { trap: 'Do not compare one manager’s Sortino ratio with another’s Sharpe ratio, and do not divide the shortfalls by the number of bad months only. If a question gives you its own definition of downside deviation, use that one.' },
      { h3: 'Is the average return real or luck?' },
      { p: 'Test whether the average differs from zero: `t = 1.0 ÷ (2.374 ÷ √12) = 1.46`. That is below the usual 2, so one year of data does not settle the matter. There is a neat link here: **the t-statistic is about the annual Sharpe ratio times the square root of the number of years**.' },
      { eg: 'A strategy with a true annual Sharpe ratio of 0.5 needs `(2 ÷ 0.5)^2 = 16` years of data before its t-statistic is expected to reach 2. Modest skill takes a very long time to show.' },
      { key: 'Sharpe divides excess return by all volatility and Sortino by downside deviation only; annualise monthly ratios with the square root of 12, and remember that t is about annual Sharpe times the square root of years.' }
    ] },

    { id: 'tail-metrics', h: 'Maximum drawdown, VaR and CVaR from the return list', los: [2], blocks: [
      { p: 'Two strategies can share the same Sharpe ratio while one of them gives its investors a far worse ride. **Maximum drawdown** measures the worst ride: the largest fall from a peak in cumulative value to the lowest point that follows, before a new peak is reached.' },
      { formula: 'Drawdown_t = V_t ÷ Peak_t − 1', name: 'Drawdown at date t', vars: [['V_t', 'cumulative value of the strategy at date t'], ['Peak_t', 'highest value reached up to and including date t']], where: 'Maximum drawdown is the most negative drawdown over the whole test. It is usually quoted as a positive size.' },
      { table: { caption: 'Cumulative value of 100 invested in the Value factor', head: ['Month', 'Return', 'Value', 'Peak so far', 'Drawdown'], rows: [
        ['1', '4.0%', '104.00', '104.00', '0.00%'],
        ['2', '−1.5%', '102.44', '104.00', '−1.50%'],
        ['3', '2.5%', '105.00', '105.00', '0.00%'],
        ['4', '1.0%', '106.05', '106.05', '0.00%'],
        ['5', '−3.0%', '102.87', '106.05', '−3.00%'],
        ['6', '−2.0%', '100.81', '106.05', '−4.94%'],
        ['7', '3.5%', '104.34', '106.05', '−1.61%'],
        ['8', '2.0%', '106.43', '106.43', '0.00%'],
        ['9', '0.5%', '106.96', '106.96', '0.00%'],
        ['10', '−1.0%', '105.89', '106.96', '−1.00%'],
        ['11', '3.0%', '109.07', '109.07', '0.00%'],
        ['12', '3.0%', '112.34', '112.34', '0.00%']
      ] } },
      { fig: { type: 'line', title: 'The Value factor’s cumulative value, with its maximum drawdown', x: 'Month', y: 'Value of 100 invested', series: [{ name: 'Value factor', pts: [[0, 100], [1, 104], [2, 102.44], [3, 105], [4, 106.05], [5, 102.87], [6, 100.81], [7, 104.34], [8, 106.43], [9, 106.96], [10, 105.89], [11, 109.07], [12, 112.34]] }], yMin: 98, xTicks: [0, 2, 4, 6, 8, 10, 12], marks: [{ x: 4, y: 106.05, label: 'Peak 106.05' }, { x: 6, y: 100.81, label: 'Trough 100.81', below: true }], note: 'The fall from peak to trough is 4.94%, and it took two more months to pass the old peak.' } },
      { worked: { title: 'Worked example: maximum drawdown', setup: 'Read the table. The peak before the worst fall is month 4 and the lowest point after it is month 6.',
        steps: [
          'Fall from peak: `100.81 ÷ 106.05 − 1 = −0.0494`',
          'Check with the two losing months: `0.97 × 0.98 − 1 = −0.0494`',
          'Maximum drawdown: **4.94%**, from month 4 to month 6, recovered in month 8'
        ],
        answer: 'An investor who joined at the worst moment lost 4.94% and waited four months from the peak to get back. Report the size, the length and the recovery time together.' } },
      { trap: 'Losses in a row compound; they do not simply add. Here `3.0 + 2.0 = 5.0` is close, but with large losses the gap is wide. Two falls of 30% make a drawdown of 51%, not 60%.' },
      { h3: 'VaR and CVaR from a ranked list' },
      { p: 'The market risk chapter teaches **value at risk (VaR)** and **conditional VaR (CVaR)**, also called expected shortfall, in full. In a backtest they come straight from the list of past returns. The 95% VaR is the loss that was matched or exceeded in the worst 5% of months. The CVaR is the average loss **within** that worst 5%.' },
      { p: 'Twelve months are too few for a 5% tail. So Harbour Lane extended the Value test to 100 months. Over that longer history the average return is 0.60% a month and the standard deviation is 2.50%. The six worst months were −7.9%, −6.1%, −5.2%, −4.6%, −4.2% and −3.9%.' },
      { worked: { title: 'Worked example: historical 95% VaR and CVaR', setup: 'With 100 months, the worst 5% is the worst five months. We take VaR as the fifth worst loss.',
        steps: [
          '95% VaR: the fifth worst month is −4.2%, so VaR is **4.2%**',
          'Sum of the five worst losses: `7.9 + 6.1 + 5.2 + 4.6 + 4.2 = 28.0`',
          '95% CVaR: `28.0 ÷ 5 = **5.6**`, so 5.6%',
          'Compare with a normal distribution: `1.645 × 2.50 − 0.60 = 3.51`, so 3.51%'
        ],
        answer: 'In one month in twenty the factor lost 4.2% or more, and in those months it lost 5.6% on average. The normal formula suggests only 3.51%, so this factor has a fatter left tail than the bell curve.' } },
      { tip: 'Reports differ on whether VaR sits on the fifth or the sixth worst of 100, or between them. The size difference is usually small. Follow the convention the question states.' },
      { key: 'Maximum drawdown is the worst peak-to-trough fall in cumulative value; historical VaR is a point on the ranked list of losses, and CVaR averages everything beyond it, so CVaR is never smaller than VaR.' }
    ] },

    { id: 'turnover-costs', h: 'Turnover, transaction costs and signal decay', los: [2, 3], blocks: [
      { p: 'A backtest that trades for free is a fantasy. Every rebalancing means commissions, the gap between buying and selling prices, and the **market impact** of pushing the price against yourself. Short sellers also pay a fee to borrow shares. The more a strategy trades, the more these costs matter.' },
      { def: ['Turnover', 'How much of a portfolio is replaced at a rebalancing. One-way turnover counts the value bought or the value sold, whichever is smaller, as a share of the portfolio. Two-way turnover counts both.'] },
      { worked: { title: 'Worked example: turnover and cost at the start of month 2', setup: 'The long side moves from Aldine and Birchway to Aldine and Corvex, half in each. The short side stays Elmstone and Farrow. Trading costs 0.20% of the value traded, and borrowing shares costs 0.05% a month. Ignore the small drift in weights.',
        steps: [
          'Sell Birchway: 50% of the long side. Buy Corvex: 50% of the long side',
          'One-way turnover of the long side: **50%**. The short side has no turnover',
          'Value traded: `50% + 50% = 100%` of the long side’s value',
          'Trading cost: `100% × 0.20% = 0.20%`',
          'Total cost for the month: `0.20% + 0.05% = **0.25%**`'
        ],
        answer: 'If this pace continues, the strategy pays 0.25% a month, or about 3.0% a year, before it has earned anything.' } },
      { worked: { title: 'Worked example: the Value factor after costs', setup: 'Average return 1.0% a month and standard deviation 2.374% before costs. Costs are a steady 0.25% a month, so they do not change the volatility.',
        steps: [
          'Net average: `1.00 − 0.25 = **0.75**`, or 0.75% a month',
          'Net monthly Sharpe: `0.75 ÷ 2.374 = 0.316`',
          'Net annual Sharpe: `0.316 × 3.464 = **1.09**`, down from 1.46',
          'Break-even trading cost: `(1.00 − 0.05) ÷ 1.00 = 0.95`, so 0.95% of the value traded would wipe out the whole profit'
        ],
        answer: 'Costs removed a quarter of the return and a quarter of the Sharpe ratio. The break-even cost shows how much room is left if trading turns out dearer than planned.' } },
      { p: 'Costs also depend on size. The first few million may trade at 0.20%, while a very large fund moves prices and pays much more. A backtest in small, thinly traded shares can look superb and still have no **capacity**, meaning that it cannot absorb a useful amount of money.' },
      { h3: 'Signal decay' },
      { p: '**Signal decay** measures how fast a signal loses its power. Calculate the IC between today’s signal and the return one month ahead, then two months ahead, and so on. A signal that fades quickly must be traded quickly, which is costly. A slow one can be rebalanced less often.' },
      { fig: { type: 'bars', title: 'Average rank IC of the Value signal against returns further ahead', dp: 3, items: [['1 month', 0.045], ['2 months', 0.038], ['3 months', 0.030], ['6 months', 0.018], ['12 months', 0.006]], note: 'Figures from Harbour Lane’s 100-month test on a larger universe.' } },
      { p: 'The IC is 0.045 at one month, still 0.030 at three months, and close to nothing, 0.006, at twelve months. Two thirds of the power survives to month three, so this signal does not need to be traded every month.' },
      { worked: { title: 'Worked example: rebalance monthly or quarterly?', setup: 'Monthly: 1.00% average gross return, 100% of value traded each month. Quarterly: the gross return falls to 0.85% a month because the signal is staler, and 60% of value is traded each quarter. Trading costs 0.20% and borrowing 0.05% a month.',
        steps: [
          'Monthly plan, net: `1.00 − 0.20 − 0.05 = **0.75**`, or 0.75% a month',
          'Quarterly trading cost for each month: `60% × 0.20% ÷ 3 = 0.04%`',
          'Quarterly plan, net: `0.85 − 0.04 − 0.05 = **0.76**`, or 0.76% a month'
        ],
        answer: 'After costs the slower plan is as good, and it depends less on the cost estimate being right.' } },
      { trap: 'If costs rise, the gross return does not change, but the best rebalancing frequency does. High turnover combined with fast decay is the warning pattern: the strategy must trade often, and trading often is what kills it.' },
      { key: 'Cost equals value traded times cost for each unit traded, so judge a strategy net of costs, and match the rebalancing frequency to how quickly the signal decays.' }
    ] },

    { id: 'visuals', h: 'Reading the charts in a backtest report', los: [2], blocks: [
      { p: 'Reports lean heavily on charts, and the exam may describe one and ask what it shows. Each chart answers one question. Learn the question and the reading follows.' },
      { table: { caption: 'Common backtest visuals and how to read them', head: ['Chart', 'Question it answers', 'Healthy sign', 'Warning sign'], rows: [
        ['Average return by quantile', 'Does the signal rank the whole list?', 'Steady staircase', 'One extreme bar, or the middle group best'],
        ['Cumulative return over time', 'When was the money made?', 'Steady rise', 'All profit from one period; flat in recent years'],
        ['Rolling 12-month IC or Sharpe', 'Is the power stable?', 'Mostly above zero', 'A clear downward drift'],
        ['Drawdown chart', 'How deep and long were the losses?', 'Shallow and short', 'Long spells under water'],
        ['Histogram of returns', 'What shape are the returns?', 'Few extreme losses', 'Long left tail, sharp peak'],
        ['Decay chart', 'How fast must I trade?', 'Slow fade', 'Collapse after one month'],
        ['Turnover over time', 'What will it cost?', 'Low and stable', 'Spikes that fall in crises']
      ] } },
      { h3: 'The cumulative return chart needs a log scale' },
      { p: 'On an ordinary scale, equal distances mean equal **amounts**. A 10% gain on 1,000 looks ten times as tall as a 10% gain on 100. So early years look flat, later years look dramatic, and early losses are hidden. On a **logarithmic scale**, equal distances mean equal **percentage** changes, so a steady growth rate is a straight line and slopes can be compared fairly.' },
      { eg: 'A fund grows from 100 to 200 in its first decade and from 200 to 400 in its second. An ordinary chart makes the second decade look twice as good. A log chart shows two equal steps, because each decade doubled the money.' },
      { h3: 'Skewness and kurtosis in the histogram' },
      { p: 'A return histogram shows more than an average and a spread. **Negative skewness** means a longer left tail: many small gains and a few large losses. **Excess kurtosis** above zero means a sharper peak and fatter tails than the normal curve. When you see either, the Sharpe ratio flatters the strategy, because standard deviation understates the size of the rare bad month. Look at CVaR and maximum drawdown as well.' },
      { p: 'Finally, compare the pictures of competing strategies side by side. If two factors have cumulative lines that dip at different times, a mix of them should fall less than either. That thought leads to multifactor tests.' },
      { trap: 'A smooth line that rises without a pause is not automatically good news. It can mean hidden tail risk, stale prices, or an error that lets future data into the test.' },
      { key: 'Ask of every chart which question it answers: quantile bars show ranking power, cumulative lines (on a log scale) show when profit came, and histograms show tail risk that the Sharpe ratio hides.' }
    ] },

    { id: 'multifactor', h: 'From one factor to many: combining signals', los: [1], blocks: [
      { p: 'A **univariate** backtest studies one signal alone. A **multifactor** backtest studies a strategy that uses several at once. Start with one, because you need to know that each ingredient works. Then combine, because single factors have long bad spells and different factors tend to suffer at different times.' },
      { fig: { type: 'sides', title: 'Two ways to build a multifactor strategy', left: ['Combine the scores', ['Standardise each signal', 'Average them into one score for each share', 'Build one portfolio from the combined score']], right: ['Combine the portfolios', ['Build a separate hedged portfolio for each factor', 'Treat each one like an asset', 'Choose weights for the factor portfolios']] } },
      { h3: 'Combining the scores' },
      { worked: { title: 'Worked example: a combined Value and Quality score for month 1', setup: 'Value z-scores from cash flow yields 12, 10, 8, 6, 4, 2 use a standard deviation of 3.742. Return on assets is Aldine 4%, Birchway 14%, Corvex 6%, Dunmore 16%, Elmstone 12% and Farrow 8%. Weight the two z-scores equally.',
        steps: [
          'Quality average: `(4 + 14 + 6 + 16 + 12 + 8) ÷ 6 = 10.0`. Deviations: `−6`, `4`, `−4`, `6`, `2`, `−2`',
          'Quality standard deviation: `√((36 + 16 + 16 + 36 + 4 + 4) ÷ 5) = √22.4 = 4.733`',
          'Birchway: Value `3 ÷ 3.742 = 0.802`, Quality `4 ÷ 4.733 = 0.845`; combined `(0.802 + 0.845) ÷ 2 = **0.823**`',
          'Dunmore: Value `−1 ÷ 3.742 = −0.267`, Quality `6 ÷ 4.733 = 1.268`; combined `(−0.267 + 1.268) ÷ 2 = **0.500**`',
          'Aldine: Value `1.336`, Quality `−6 ÷ 4.733 = −1.268`; combined `(1.336 − 1.268) ÷ 2 = **0.034**`'
        ],
        answer: 'Aldine was the best share on Value alone but has poor quality, so it drops to the middle. The combined rule buys Birchway and Dunmore: shares that are good overall.' } },
      { table: { caption: 'Combined ranking for month 1', head: ['Share', 'Value z', 'Quality z', 'Combined', 'Position'], rows: [
        ['Birchway', '0.802', '0.845', '0.823', 'Long'],
        ['Dunmore', '−0.267', '1.268', '0.500', 'Long'],
        ['Aldine', '1.336', '−1.268', '0.034', 'None'],
        ['Elmstone', '−0.802', '0.423', '−0.190', 'None'],
        ['Corvex', '0.267', '−0.845', '−0.289', 'Short'],
        ['Farrow', '−1.336', '−0.423', '−0.879', 'Short']
      ] } },
      { p: 'The combined portfolio’s month 1 return is the average of Birchway 4.0% and Dunmore 3.0%, minus the average of Corvex −1.0% and Farrow −2.0%. That is `3.5 − (−1.5) = 5.0`, or 5.0%, against 4.0% for Value alone. One month proves nothing, but it shows the mechanics.' },
      { h3: 'What changes when there are many factors' },
      { list: [
        '**Correlation matters.** Two factors that measure nearly the same thing add cost and complexity but little diversification.',
        '**More choices.** You must now choose the factors, their weights and when to change them. Each choice is another chance to overfit.',
        '**Turnover can net off.** When one factor buys what another sells, combining the scores cancels trades that separate portfolios would both pay for.',
        '**The rolling window does more work.** Weights based on volatility or correlation must be estimated from past data at every rebalancing.'
      ] },
      { p: 'Another way to test several signals together is a **cross-sectional regression**: each month, regress the returns of all shares on their factor scores from the start of the month, then average each slope over time and test it against zero. This is the idea behind the Fama-MacBeth method. It shows what each factor adds **after** allowing for the others, which a univariate test cannot do.' },
      { trap: 'You cannot average raw signals in different units, such as a cash flow yield and a debt ratio. Standardise first, and make sure that a high score is good for both.' },
      { key: 'Test factors one at a time first, then combine standardised scores or factor portfolios; the gain comes from factors that fail at different times.' }
    ] },

    { id: 'benchmark-risk-parity', h: 'Weighting the factors: benchmark versus risk parity', los: [1, 2], blocks: [
      { p: 'Harbour Lane now treats its two hedged portfolios, Value and Quality, as two assets and asks how much to put in each. Two simple answers are worth backtesting against each other.' },
      { def: ['Benchmark (equal weight) strategy', 'Put the same amount of money into every factor portfolio at each rebalancing. It needs no estimates at all, which makes it a fair and surprisingly tough standard to beat.'] },
      { def: ['Risk parity strategy', 'Choose weights so that every factor contributes the same amount to the total risk of the portfolio. Low-volatility factors get more money and high-volatility factors get less.'] },
      { p: 'Equal money is not equal risk. From the 12 months in our table, Value has an average of 1.00% and a standard deviation of 2.374%; Quality has 0.60% and 0.996%. Their correlation is −0.24, from a covariance of −0.577. With half the money in each, Value supplies nearly all of the ups and downs.' },
      { formula: 'RC_1 = w_1^2 × σ_1^2 + w_1 × w_2 × Cov_(1,2)', name: 'Contribution of factor 1 to portfolio variance (two factors)', vars: [['w_1, w_2', 'weights of the two factors'], ['σ_1', 'standard deviation of factor 1'], ['Cov_(1,2)', 'covariance of the two factors']], where: 'Swap the labels for factor 2. With more factors, add one covariance term for each of the others. The contributions of all the factors add up to the portfolio variance.' },
      { worked: { title: 'Worked example: who supplies the risk at 50/50?', setup: 'Variances: Value `2.374^2 = 5.636`, Quality `0.996^2 = 0.993`. Covariance −0.577.',
        steps: [
          'Value: `0.25 × 5.636 + 0.25 × (−0.577) = 1.265`',
          'Quality: `0.25 × 0.993 + 0.25 × (−0.577) = 0.104`',
          'Portfolio variance: `1.265 + 0.104 = 1.369`, so the standard deviation is `√1.369 = 1.170`',
          'Value’s share of the risk: `1.265 ÷ 1.369 = **92.4%**`'
        ],
        answer: 'Half of the money but 92.4% of the risk is in Value. The “balanced” benchmark is mostly a Value bet.' } },
      { p: 'With two assets, equal risk contributions need weights in proportion to one over each volatility, whatever the correlation. With three or more, that shortcut is only exact if all correlations are equal. The full version uses the whole covariance matrix and is solved by computer.' },
      { formula: 'w_i = (1 ÷ σ_i) ÷ Σ_(j=1)^n (1 ÷ σ_j)', name: 'Inverse-volatility weights (exact risk parity for two assets)', vars: [['w_i', 'weight of factor i'], ['σ_i', 'volatility of factor i']] },
      { worked: { title: 'Worked example: risk parity weights for Value and Quality', setup: 'Volatilities 2.374% and 0.996%.',
        steps: [
          'Inverses: `1 ÷ 2.374 = 0.421` and `1 ÷ 0.996 = 1.004`',
          'Value weight: `0.421 ÷ (0.421 + 1.004) = **29.6%**`; Quality weight: **70.4%**',
          'Check, Value: `0.296^2 × 5.636 + 0.296 × 0.704 × (−0.577) = 0.37`',
          'Check, Quality: `0.704^2 × 0.993 + 0.704 × 0.296 × (−0.577) = 0.37`'
        ],
        answer: 'Each factor now contributes the same 0.37 of variance. We round the weights to 30/70 for the rest of the chapter.' } },
      { table: { caption: 'Backtest of the two strategies over the 12 months (before costs)', head: ['Metric', 'Benchmark 50/50', 'Risk parity 30/70', 'Value alone'], rows: [
        ['Average monthly return', '0.80%', '0.72%', '1.00%'],
        ['Monthly standard deviation', '1.170%', '0.867%', '2.374%'],
        ['Annual Sharpe ratio', '2.37', '2.88', '1.46'],
        ['Maximum drawdown', '1.99%', '1.30%', '4.94%']
      ] } },
      { p: 'Read the table slowly, because the exam likes this comparison. Risk parity has a **lower** average return, since it holds less of the high-return factor. It also has much lower risk, so its **Sharpe ratio is higher** and its drawdown smaller. Mixing also helped both strategies beat Value alone on risk: the factors’ correlation is negative.' },
      { worked: { title: 'Worked example: bringing risk parity up to the benchmark’s risk', setup: 'An investor is content with the benchmark’s 1.170% volatility. Lever the risk parity strategy to match it. Ignore the cost of borrowing.',
        steps: [
          'Leverage needed: `1.170 ÷ 0.867 = 1.35` times',
          'Levered average return: `1.35 × 0.72 = **0.97**`, or 0.97% a month, against 0.80%'
        ],
        answer: 'At equal risk, risk parity earned more in this test. But that comparison relies on leverage being available, cheap and safe.' } },
      { list: [
        '**Leverage.** Risk parity often needs borrowing to reach a useful return, and borrowing can be withdrawn at the worst time.',
        '**Turnover.** Weights move whenever estimated volatility moves, so it usually trades more than a fixed-weight benchmark. Compare them net of costs.',
        '**Estimation.** It relies on past volatility and correlation. It ignores expected returns altogether.'
      ] },
      { trap: 'Our 30/70 weights were set from the same 12 months they were tested on. That is look-ahead bias, accepted here only to keep the arithmetic short. An honest test re-estimates the weights each month from a trailing window that ends before the trade.' },
      { key: 'Equal weighting splits the money and risk parity splits the risk; in a backtest, risk parity typically shows lower return, lower risk and a better Sharpe ratio, to be judged after leverage, turnover and costs.' }
    ] },

    { id: 'survivorship', h: 'Survivorship bias: the missing failures', los: [3], blocks: [
      { p: 'Now we turn from building backtests to breaking them. The first flaw concerns the universe. If you download today’s list of companies and study their past, you have already removed every company that went bankrupt, was taken over or shrank out of the index. The history you see belongs only to the winners.' },
      { def: ['Survivorship bias', 'The distortion that arises when a test uses only securities that still exist at the end of the period and leaves out those that disappeared along the way.'] },
      { eg: 'Ask the guests at a 50-year school reunion about their health and you will conclude that everyone from that school lives long. The people who could change your mind are not in the room.' },
      { worked: { title: 'Worked example: how much two failures matter', setup: 'At the start of a year, ten cheap shares met a value screen. Eight survived and averaged 9.0%. The other two were delisted, losing 60% and 40%.',
        steps: [
          'Survivors only: the average is **9.0%**',
          'All ten, total: `8 × 9.0 − 60 − 40 = −28.0`',
          'All ten, average: `−28.0 ÷ 10 = **−2.8**`, so −2.8%',
          'Bias: `9.0 − (−2.8) = 11.8` percentage points'
        ],
        answer: 'The survivors-only database turns a loss into a strong gain. A screen that favours troubled, cheap or small companies suffers most, because those are the ones that vanish.' } },
      { h3: 'The bias can point either way' },
      { p: 'Survivorship bias does not always flatter the long side only. A strategy that sells short weak companies would have profited from the failures, so leaving them out can **understate** its return. More generally, it can change the ranking of factors: a signal that avoids failures, such as low debt, looks useless in a database that has no failures in it. The lesson is that the results are unreliable, not simply too high.' },
      { h3: 'The cure' },
      { list: [
        '**Point-in-time universe.** At each date, use the list of securities as it stood on that date, including those that later died.',
        '**Delisting returns.** Include the final, often large and negative, return when a share leaves the market.',
        '**Fund data too.** Hedge fund and mutual fund databases have the same problem when closed funds are dropped, so average fund returns look better than investors received.'
      ] },
      { trap: '“We tested the current members of the index over the last 20 years” is a confession of survivorship bias. It also contains look-ahead bias, because in year one nobody knew which firms would be in the index 20 years later.' },
      { key: 'Test on the universe as it was at each date, dead companies and their delisting returns included; a survivors-only database can turn a losing strategy into a winner.' }
    ] },

    { id: 'look-ahead', h: 'Look-ahead bias: using tomorrow’s newspaper', los: [3], blocks: [
      { p: '**Look-ahead bias** arises when the test uses information that was not yet available on the date of the decision. It is the easiest error to make, because in a database the future sits in the very next column. It is also deadly: a tiny leak can produce a wonderful and completely false result.' },
      { def: ['Look-ahead bias', 'Using, at a past decision date, information that investors could not have had at that time.'] },
      { h3: 'Reporting lags' },
      { p: 'A company’s financial year may end on 31 December, but its accounts are published weeks or months later. A database that files the figures under “December” invites you to trade on them in early January, before anyone outside the company had seen them.' },
      { fig: { type: 'timeline', title: 'Dunmore’s year-end figures are not known until March', from: 0, to: 4, unit: 'Month', flows: [[1, 'Trade', 'Jan end'], [3, 'Report', 'in March']], note: 'Today is the 31 December year end. A trade at the end of January must use the older accounts.' } },
      { worked: { title: 'Worked example: Dunmore’s yield with and without the leak', setup: 'Dunmore’s price at the end of January is $50.00. Last year’s operating cash flow was $6.00 a share, but it is only announced on 5 March. The previous published figure is $3.00 a share.',
        steps: [
          'What the careless test sees: `6.00 ÷ 50.00 = **12%**`, one of the cheapest shares, so it buys',
          'What an investor could see: `3.00 ÷ 50.00 = **6%**`, a middling share, so no trade',
          'On 5 March the good news is announced and the price rises'
        ],
        answer: 'The careless backtest books the jump in March as skill. In reality it bought because it had read the March announcement in January.' } },
      { h3: 'Four more ways the future leaks in' },
      { list: [
        '**Restated figures.** Companies and statistical agencies revise old numbers. A database that keeps only the final version shows figures that nobody saw at the time.',
        '**Whole-sample statistics.** Standardising a signal with the average of all 100 months, or setting risk parity weights from full-period volatility, uses months that had not happened.',
        '**Prices used twice.** Calculating a signal from today’s closing price and assuming you bought at that same close is often impossible. Trade at a later price.',
        '**Late classifications.** Using today’s sector, index or credit rating labels for a company’s past.'
      ] },
      { h3: 'The cure: point-in-time data' },
      { p: 'A **point-in-time** database stores every number with the date it became public and keeps the original version as well as later revisions. If you do not have one, assume a **reporting lag**: for example, wait several months after the year end before using annual figures. A lag that is too long uses slightly stale data. A lag that is too short cheats. Err on the long side.' },
      { p: 'Survivorship bias and look-ahead bias are cousins. Both use knowledge from the future: one about which companies lived, the other about what numbers would be.' },
      { trap: 'If a question says that annual accounts were matched to share prices at the financial year end, the flaw is look-ahead bias, not data snooping. Look for a **timing** problem.' },
      { key: 'At every date ask “who knew this, and when?”; use point-in-time data or a cautious reporting lag so that no decision relies on a number published later.' }
    ] },

    { id: 'data-snooping', h: 'Data snooping, p-hacking and cross-validation', los: [3], blocks: [
      { p: 'The third flaw is subtler because every single step can be honest. Try enough ideas on the same data and one of them will look brilliant by chance. If you then report only that one, you have fooled your reader and probably yourself.' },
      { def: ['Data snooping', 'Drawing conclusions from a pattern found by searching the same data again and again. Also called data mining or, when the search is for a low p-value, p-hacking.'] },
      { eg: 'Have 1,000 people toss a coin ten times each. You should expect about one of them to toss ten heads. Interview that person about technique and you have done data snooping.' },
      { h3: 'How quickly luck builds up' },
      { p: 'A test at the 5% level has a 5% chance of “finding” an effect that is not there. With many independent tests, the chance that at least one of them is falsely significant grows fast.' },
      { formula: 'P(at least one false discovery) = 1 − (1 − α)^m', name: 'Chance of at least one false discovery', vars: [['α', 'significance level of each test'], ['m', 'number of independent tests, all of them on worthless ideas']] },
      { worked: { title: 'Worked example: twenty worthless factors', setup: 'A researcher tests 20 unrelated factors, none of which works, at the 5% level.',
        steps: [
          'Chance that one test gives no false alarm: `1 − 0.05 = 0.95`',
          'Chance that all 20 give none: `0.95^20 = 0.3585`',
          'Chance of at least one false discovery: `1 − 0.3585 = **64.2%**`'
        ],
        answer: 'It is more likely than not that something will look significant. With 50 tests the chance is 92.3%.' } },
      { fig: { type: 'line', title: 'The more worthless ideas you test, the surer you are to “discover” one', x: 'Number of independent tests', y: 'Chance of at least one false discovery (%)', series: [{ name: 'At the 5% level', pts: [[1, 5], [10, 40.1], [20, 64.2], [30, 78.5], [40, 87.1], [50, 92.3]] }], yMin: 0, marks: [{ x: 20, y: 64.2, label: '20 tests: 64.2%', below: true }] } },
      { h3: 'Cure 1: raise the bar' },
      { p: 'If many ideas were tried, demand stronger evidence from the winner. Academic work on factor discovery suggests a t-statistic of about **3.0** rather than 2.0 for a newly claimed factor. A simple formal version is the **Bonferroni adjustment**: divide the significance level by the number of tests. For 20 tests at 5%, each needs a p-value below `0.05 ÷ 20 = 0.0025`. It is strict, but it makes the number of trials part of the evidence.' },
      { h3: 'Cure 2: cross-validation and out-of-sample tests' },
      { p: '**Cross-validation** means that the data used to choose a model are kept apart from the data used to judge it. Split the history into a **training** set for fitting, a **validation** set for choosing between versions, and a **test** set that is opened once, at the end. The machine learning chapter teaches the method in full.' },
      { table: { caption: 'Choosing a look-back length: annual Sharpe ratios', head: ['Look-back', 'Training period', 'Later unseen period'], rows: [
        ['3 months', '1.10', '0.35'],
        ['6 months', '0.95', '0.70'],
        ['12 months', '0.80', '0.72']
      ] } },
      { p: 'On the training period the 3-month version wins with 1.10. On unseen data it collapses to 0.35, losing 68% of its Sharpe ratio, while the 12-month version barely changes. The big drop is the mark of **overfitting**: the winning version had learned the noise. A useful check is that neighbouring settings give similar results. A profit that exists only at exactly 3 months is not a profit to trust.' },
      { p: 'With time series, keep the order of time. Shuffling months at random into training and test sets can let the model learn from the future to explain the past. Rolling windows respect time by design. You can also validate **across markets**: a factor found in one country gains credibility if it works, untouched, in others.' },
      { trap: 'A test set can be used only once. If you look at the result, change the model and look again, the test set has quietly become training data. Even an out-of-sample claim can be snooped.' },
      { key: 'The more versions you try, the more likely the best one is luck; count the trials, demand a t-statistic nearer 3 than 2, and judge the chosen version once on data it has never seen.' }
    ] },

    { id: 'scenario-analysis', h: 'Historical scenario analysis: regimes and structural breaks', los: [4], blocks: [
      { p: 'A single average hides a great deal. A strategy could owe all of its profit to calm years and lose badly in recessions, or the reverse. **Historical scenario analysis** cuts the backtest into different kinds of period and looks at each on its own.' },
      { def: ['Historical scenario analysis', 'Splitting a backtest by market regime, or around a structural break, and comparing the strategy’s return and risk in each part, to see where its results come from and when it is fragile.'] },
      { list: [
        '**Regime.** A state of the world that comes and goes: expansion or recession, high or low volatility, rising or falling interest rates.',
        '**Structural break.** A lasting change after which the old relationships may not return: a new regulatory framework, a move to electronic trading, a shift in how monetary policy is run, or a crisis that reshapes an industry.'
      ] },
      { p: 'The two need different handling. Regimes repeat, so past recessions tell you something about the next one. After a structural break, data from before it may mislead, so give more weight to the later period or test the two parts separately.' },
      { p: 'Harbour Lane splits its 100 months into 85 months of expansion and 15 months of recession and compares its two factor strategies.' },
      { table: { caption: 'The 100-month backtest by regime (monthly figures, before costs)', head: ['', 'Benchmark, expansion', 'Benchmark, recession', 'Risk parity, expansion', 'Risk parity, recession'], rows: [
        ['Average return', '0.60%', '−0.40%', '0.48%', '0.10%'],
        ['Standard deviation', '1.30%', '2.60%', '0.90%', '1.35%'],
        ['Annual Sharpe ratio', '1.60', '−0.53', '1.85', '0.26'],
        ['Months', '85', '15', '85', '15']
      ] } },
      { worked: { title: 'Worked example: reading the regime table', setup: 'Check two Sharpe ratios and rebuild the overall averages from the parts.',
        steps: [
          'Benchmark, expansion: `0.60 ÷ 1.30 × 3.464 = 1.60`',
          'Benchmark, recession: `−0.40 ÷ 2.60 × 3.464 = −0.53`',
          'Benchmark overall average: `0.85 × 0.60 + 0.15 × (−0.40) = **0.45**`, so 0.45% a month',
          'Risk parity overall average: `0.85 × 0.48 + 0.15 × 0.10 = **0.423**`, so 0.423% a month'
        ],
        answer: 'Overall, the averages look almost the same. By regime they are very different: the benchmark loses money in recessions and its risk doubles, while risk parity still makes a small gain.' } },
      { h3: 'Using the regimes to look forward' },
      { p: 'The overall average assumes that the future has the same mix of regimes as the past, 85% and 15%. If you expect a rougher future, change the mix and see what happens.' },
      { worked: { title: 'Worked example: a future with more recession', setup: 'Suppose that 30% of future months are recessionary, twice the historical share, and that each regime behaves as before.',
        steps: [
          'Benchmark: `0.70 × 0.60 + 0.30 × (−0.40) = **0.30**`, down a third from 0.45',
          'Risk parity: `0.70 × 0.48 + 0.30 × 0.10 = **0.366**`, down 13% from 0.423'
        ],
        answer: 'The benchmark was slightly ahead on average return in the backtest, but it falls behind if recessions become more common. The ranking of the two strategies depends on the regime mix.' } },
      { h3: 'How much can 15 months tell you?' },
      { p: 'Crises are rare, so the recession column rests on few observations. The benchmark’s average differs by `0.60 − (−0.40) = 1.00` between regimes. Its standard error is `√(1.30^2 ÷ 85 + 2.60^2 ÷ 15) = 0.686`, so `t = 1.00 ÷ 0.686 = 1.46`. The gap is large and plausible, yet not statistically significant. The doubling of risk is the firmer finding.' },
      { p: 'Volatility regimes are treated in the same way: sort months by a market volatility index into calm and stressed, and compare. Reports often show the **return distribution** for each regime, one curve laid over the other. Look for the stressed curve being further left (lower average), wider (more risk) and with a longer left tail (worse extremes).' },
      { trap: 'Regimes are labelled with hindsight. Recessions are often dated many months after they begin. So a regime split is a fair way to **diagnose** a strategy, but a rule that switches at the exact start of each recession has look-ahead bias.' },
      { key: 'Split the backtest by regime and around structural breaks to see where return and risk really come from; an attractive average can hide a strategy that fails exactly when it is needed.' }
    ] },

    { id: 'why-simulate', h: 'Why simulate, and the steps every simulation follows', los: [5, 6], blocks: [
      { p: 'A backtest walks along the one path that history took. If a certain crash had come a year earlier, or not at all, the report would look different. **Simulation** relaxes this: it draws many possible sets of returns, applies the strategy to each one, and studies the whole range of results.' },
      { eg: 'A backtest is one replay of a cricket match exactly as it was played. A simulation plays the same two teams against each other 10,000 times and asks how often each side wins and how bad the worst defeats are.' },
      { p: 'The **target variable** is what you want to know, for example next month’s return on the 50/50 and 30/70 strategies. The **key decision variables** are the random inputs that drive it, for example the returns of Value and Quality. Everything else is held fixed.' },
      { table: { caption: 'The steps of a simulation', head: ['Step', 'What you do', 'In our example'], rows: [
        ['1', 'Define the target variable', 'Next month’s return on each strategy'],
        ['2', 'Choose the key decision variables', 'Value and Quality factor returns'],
        ['3', 'Choose the number of trials N', '10,000'],
        ['4', 'Decide how the variables are distributed', 'Past data (historical) or a formula (Monte Carlo)'],
        ['5', 'Use a random number generator to draw one value for each variable', 'One joint draw of the two factor returns'],
        ['6', 'Calculate the target variable for that draw', '30% of Value plus 70% of Quality'],
        ['7', 'Repeat steps 5 and 6 until N trials are done', '10,000 simulated months'],
        ['8', 'Summarise the N results', 'Average, volatility, Sharpe, VaR, CVaR, drawdown']
      ] } },
      { p: 'The two families differ in one place only: **step 4**, and so in where the draws of step 5 come from. **Historical simulation** draws from the actual past. **Monte Carlo simulation** draws from a statistical distribution that the analyst chooses and fits.' },
      { table: { caption: 'Historical simulation versus Monte Carlo simulation', head: ['', 'Historical simulation', 'Monte Carlo simulation'], rows: [
        ['Source of draws', 'Random dates picked from past data', 'Random numbers fed through a chosen distribution'],
        ['Distribution', 'Whatever the data show', 'Specified by the analyst'],
        ['Main assumption', 'The past sample represents the future', 'The chosen model and its parameters are right'],
        ['Strength', 'Simple; keeps real fat tails, skew and co-movement', 'Flexible; can create events worse than any seen'],
        ['Weakness', 'Cannot go beyond past values; needs long data', 'Model risk; many parameters; complex'],
        ['Best when', 'A long, relevant history exists', 'Data are short, or the future may differ']
      ] } },
      { h3: 'How many trials?' },
      { p: 'More trials reduce **random sampling noise**: the error of a simulated average falls with the square root of N, so 100 times as many trials cut the noise by ten. But more trials do nothing for a **wrong assumption**. A million draws from the wrong distribution give a very precise wrong answer.' },
      { p: 'A last design choice is the level at which to simulate. Drawing thousands of individual shares needs an enormous correlation matrix. It is usually better to simulate a few factor returns, or the returns of the strategies themselves.' },
      { trap: 'A simulation is not a way around a flawed backtest. If the factor returns fed into it already contain survivorship or look-ahead bias, every simulated path inherits the error.' },
      { key: 'Both simulations follow the same eight steps; historical simulation draws from what did happen, Monte Carlo draws from a distribution the analyst specifies.' }
    ] },

    { id: 'historical-simulation', h: 'Historical simulation: the bootstrap step by step', los: [5, 6], blocks: [
      { p: '**Historical simulation** builds new histories by picking past periods at random and stringing them together. If the draws are made **with replacement**, meaning that a month goes back into the bag after being drawn and can be drawn again, the method is called the **bootstrap**.' },
      { def: ['Bootstrap', 'Random sampling with replacement from historical data. The same past period can appear several times in one simulated path and not at all in another.'] },
      { p: 'Why replacement? With 12 months and no replacement, a 12-month path is just the same months in a different order, and its simple average never changes. With replacement, paths can hold several bad months or several good ones, which is closer to real uncertainty. It also allows more draws than there are months.' },
      { worked: { title: 'Worked example: a four-month path for the 30/70 strategy', setup: 'Use the 12-month factor table. A random number generator gives numbers between 0 and 1: 0.47, 0.13, 0.44 and 0.71. Turn each into a month by multiplying by 12 and rounding up.',
        steps: [
          'Dates: `0.47 × 12 = 5.64`, month 6; `0.13 × 12 = 1.56`, month 2; `0.44 × 12 = 5.28`, month 6 again; `0.71 × 12 = 8.52`, month 9',
          'Month 6 (Value −2.0%, Quality −1.0%): `0.30 × (−2.0) + 0.70 × (−1.0) = −1.30`',
          'Month 2 (−1.5%, 1.5%): `0.30 × (−1.5) + 0.70 × 1.5 = 0.60`',
          'Month 6 again: −1.30',
          'Month 9 (0.5%, 1.0%): `0.30 × 0.5 + 0.70 × 1.0 = 0.85`',
          'Growth over the path: `0.987 × 1.006 × 0.987 × 1.0085 = 0.9883`, a loss of **1.17%**'
        ],
        answer: 'This path contains the bad month twice, a history that never happened but could have. Repeat this 10,000 times and you have a distribution of outcomes.' } },
      { p: 'Notice that both factor returns came from the **same** date. Drawing a whole row keeps the real relationship between the factors, including any tendency to fall together, without estimating a single correlation. Drawing Value from one month and Quality from another would destroy it.' },
      { h3: 'What the bootstrap can and cannot do' },
      { list: [
        '**No distribution to choose.** The data bring their own skewness, fat tails and co-movement.',
        '**Nothing worse than the past.** No single simulated month can be worse than the worst month in the sample. Here the 30/70 strategy can never lose more than 1.30% in a month.',
        '**Time order is lost.** Independent draws break up volatility clusters and trends. A **block bootstrap**, which draws runs of consecutive months, keeps some of it.',
        '**The sample must be relevant.** Data from a calm decade produce only calm simulated decades.'
      ] },
      { trap: 'Do not say that historical simulation makes no assumptions. It assumes that past observations are a fair picture of the future and, in its simple form, that each period is equally likely and independent of the others.' },
      { key: 'The bootstrap draws whole past dates at random with replacement, which keeps real tails and co-movement but can never produce a month worse than the worst one observed.' }
    ] },

    { id: 'monte-carlo', h: 'Monte Carlo simulation: from random number to portfolio return', los: [5, 6], blocks: [
      { p: '**Monte Carlo simulation** needs a decision first: what distribution do the key variables follow? The simplest choice for several variables is the **multivariate normal** distribution. It is fully described by each variable’s average and standard deviation and by the correlation of each pair.' },
      { formula: 'Parameters = K + K + K(K − 1) ÷ 2', name: 'Number of inputs for a multivariate normal with K variables', vars: [['K', 'number of variables: K averages, K standard deviations and one correlation for each pair']] },
      { p: 'For 2 factors that is `2 + 2 + 1 = 5` numbers. For 8 factors it is `8 + 8 + 28 = 44`. For 500 individual shares the correlations alone number `500 × 499 ÷ 2 = 124,750`. That is why analysts simulate factors rather than shares. The parameters are then **calibrated**, meaning estimated, from past data and adjusted if the analyst has reason to expect a change.' },
      { h3: 'The inverse transform: turning a uniform number into a return' },
      { p: 'A computer produces **uniform** random numbers: any value between 0 and 1 is equally likely. We need numbers that follow our chosen distribution. The bridge is the **cumulative distribution function (CDF)**, which gives the probability of a result at or below each value. Run it backwards: treat the uniform number as a probability and read off the value.' },
      { formula: 'x = F^(−1)(u)', tex: 'x = F^{-1}(u)', name: 'Inverse transform method', vars: [['u', 'uniform random number between 0 and 1'], ['F', 'cumulative distribution function of the chosen distribution'], ['x', 'simulated value']] },
      { fig: { type: 'line', title: 'Inverse transform: go across from u, then down to z', x: 'Standard normal value z', y: 'Cumulative probability u', series: [{ name: 'Normal CDF', pts: [[-3, 0.0013], [-2.5, 0.0062], [-2, 0.0228], [-1.5, 0.0668], [-1, 0.1587], [-0.5, 0.3085], [0, 0.5], [0.5, 0.6915], [1, 0.8413], [1.5, 0.9332], [2, 0.9772], [2.5, 0.9938], [3, 0.9987]] }], xTicks: [-3, -2, -1, 0, 1, 2, 3], marks: [{ x: -1.2816, y: 0.10, label: 'u = 0.10 gives z = −1.28', below: true }, { x: 0.5244, y: 0.70, label: 'u = 0.70 gives z = 0.52', below: true }], note: 'The curve is steep in the middle, so many values of u land on ordinary results and few land in the tails.' } },
      { p: 'Check that you see why it works. A tenth of all uniform numbers fall below 0.10, and a tenth of normal values fall below −1.28. Matching probability to probability gives each region of the distribution exactly its fair share of draws. The bootstrap uses the same trick: multiplying u by 12 and rounding up was an inverse transform on 12 equally likely months.' },
      { h3: 'Drawing two correlated factors' },
      { p: 'Harbour Lane calibrates its model by rounding the backtest numbers. Value: average 1.0%, volatility 2.4%. Quality: average 0.6%, volatility 1.0%. Correlation: −0.2. Two independent normal draws are turned into two correlated ones by giving the second a share of the first.' },
      { formula: 'e_1 = z_1; e_2 = ρ × z_1 + √(1 − ρ^2) × z_2', name: 'Two correlated standard normal draws', vars: [['z_1, z_2', 'independent standard normal draws'], ['ρ', 'target correlation'], ['e_1, e_2', 'correlated standard normal draws']] },
      { worked: { title: 'Worked example: one Monte Carlo trial from start to finish', setup: 'The random number generator gives `u = 0.10` and `u = 0.70`. Find the simulated return of the 30/70 strategy.',
        steps: [
          'Inverse transform: `z_1 = −1.2816` and `z_2 = 0.5244`',
          'Value: `1.0 + 2.4 × (−1.2816) = −2.076`, so −2.076%',
          'Correlated draw for Quality: `−0.2 × (−1.2816) + √(1 − 0.04) × 0.5244 = 0.2563 + 0.5138 = 0.7701`',
          'Quality: `0.6 + 1.0 × 0.7701 = 1.370`, so 1.370%',
          'Strategy: `0.30 × (−2.076) + 0.70 × 1.370 = **0.336**`, so 0.336%'
        ],
        answer: 'In this trial Value has a bad month, Quality a good one, and the mix gains 0.336%. That is one of the 10,000 results. The computer repeats these five lines with fresh random numbers.' } },
      { p: 'In the long run the simulated average and volatility must match the formulas. The average is `0.30 × 1.0 + 0.70 × 0.6 = 0.72`. The variance is `0.09 × 5.76 + 0.49 × 1.00 + 2 × 0.30 × 0.70 × (−0.2) × 2.4 × 1.0 = 0.8068`, a volatility of 0.898%. If your simulation is far from this, there is a bug.' },
      { tip: 'For a single normal variable and a fixed-weight portfolio you do not need simulation; the formula does it. Simulation earns its keep when distributions are not normal, when rules depend on the path, or when you want results such as drawdown that have no simple formula.' },
      { key: 'Monte Carlo turns uniform random numbers into returns by running the CDF backwards, adds correlation, applies the strategy and repeats; the output is only as good as the distribution chosen.' }
    ] },

    { id: 'fat-tails', h: 'Choosing the distribution: fat tails, skew and tail dependence', los: [6], blocks: [
      { p: 'The multivariate normal is easy, but real returns break it in three ways. Extreme months are more common than the normal allows. Large losses are more common than equally large gains. And assets that seem unrelated in ordinary times tend to fall together in a crisis.' },
      { list: [
        '**Fat tails (excess kurtosis).** More probability in the extremes and in the centre, less in between.',
        '**Negative skewness.** The left tail is longer than the right one.',
        '**Tail dependence.** The chance that one variable has an extreme loss, given that another is having one. In a multivariate normal with correlation below 1, this chance fades towards zero as you look further into the tail. In real markets it does not.'
      ] },
      { h3: 'How much difference do fat tails make?' },
      { p: 'The **Student’s t** distribution has a parameter called **degrees of freedom**. The lower it is, the fatter the tails; as it grows, the shape approaches the normal. Compare a normal with a Student’s t with 4 degrees of freedom, both scaled to the same volatility. The chance of a result more than 3 standard deviations below average is 0.135% under the normal and 0.66% under the t.' },
      { worked: { title: 'Worked example: how often is a “three sigma” month?', setup: 'Turn the two probabilities into waiting times in months.',
        steps: [
          'Normal: `1 ÷ 0.00135 = 741` months, about 62 years',
          'Student’s t: `1 ÷ 0.0066 = 152` months, about 13 years',
          'Ratio: `0.66 ÷ 0.135 = 4.9`'
        ],
        answer: 'Same average, same volatility, but the disaster is almost five times as likely. A normal simulation would call it a once-in-a-lifetime event.' } },
      { h3: 'The multivariate skewed Student’s t' },
      { p: 'The **multivariate skewed Student’s t** distribution handles all three problems at once. It keeps the averages, volatilities and correlations and adds two ingredients: a skewness parameter for each variable, and one degrees-of-freedom number shared by all.' },
      { p: 'Here is the idea behind it. Each month, first draw a random “stress level”. In most months it is normal, and in a few it is very high. The stress level stretches **all** the variables’ moves at the same moment and pushes them in the direction of their skew. So big losses are more frequent, they are larger than big gains, and they arrive together. That is where tail dependence comes from.' },
      { p: 'The price is more parameters. With K variables it needs K skewness numbers and one degrees-of-freedom number on top of the normal’s list. For 8 factors that is `44 + 8 + 1 = 53`. More parameters fit the past better, but they are harder to estimate and easier to overfit, especially when crises are few.' },
      { table: { caption: 'Choosing a distribution', head: ['Choice', 'Captures', 'Misses'], rows: [
        ['Multivariate normal', 'Averages, volatilities, correlations', 'Fat tails, skew, tail dependence'],
        ['Multivariate Student’s t', 'The above, fat tails and tail dependence', 'Skew'],
        ['Multivariate skewed Student’s t', 'All of the above, including skew', 'Little, but it needs the most parameters']
      ] } },
      { eg: 'Umbrella sales and beach traffic seem negatively linked in normal weather. A hurricane shuts both shops. Ordinary correlation describes the everyday weather; tail dependence describes the hurricane.' },
      { trap: 'Low correlation does not mean safety in a crisis. A question that says “the factors are uncorrelated, so they will not lose money together” is testing whether you know about tail dependence.' },
      { key: 'The normal distribution understates extreme and joint losses; the multivariate skewed Student’s t adds fat tails, skew and tail dependence at the cost of more parameters to estimate.' }
    ] },

    { id: 'interpret-simulation', h: 'Interpreting the output of a simulation', los: [5, 6], blocks: [
      { p: 'Here are the results of 10,000 simulated months for both strategies, using three methods. The bootstrap draws from the 12 past months. The two Monte Carlo runs use the **same** averages, volatilities and correlation, and differ only in the shape of the distribution.' },
      { table: { caption: 'Next month’s return: 10,000 trials for each method (all figures in % except skewness)', head: ['Strategy and method', 'Average', 'Volatility', 'Skewness', '95% VaR', '95% CVaR', 'Worst trial'], rows: [
        ['Benchmark, historical', '0.78', '1.13', '−0.29', '1.50', '1.50', '−1.50'],
        ['Benchmark, normal', '0.79', '1.20', '0.01', '1.20', '1.69', '−3.54'],
        ['Benchmark, skewed t', '0.81', '1.18', '−0.77', '1.16', '2.13', '−8.76'],
        ['Risk parity, historical', '0.70', '0.84', '−0.59', '1.30', '1.30', '−1.30'],
        ['Risk parity, normal', '0.72', '0.89', '0.01', '0.76', '1.13', '−2.98'],
        ['Risk parity, skewed t', '0.73', '0.88', '−0.93', '0.73', '1.48', '−6.83']
      ] } },
      { h3: 'Reading it line by line' },
      { list: [
        '**Averages and volatilities barely differ** across the methods, because all were built from the same numbers. If you looked only at these, or at the Sharpe ratio, you would think that the choice of distribution does not matter.',
        '**The tails differ a lot.** For the benchmark, CVaR goes from 1.69% under the normal to 2.13% under the skewed t, and the worst trial from −3.54% to −8.76%.',
        '**VaR hides it.** At 95%, the two Monte Carlo VaRs are almost equal. A fat-tailed distribution has more very bad months, not many more moderately bad ones. CVaR sees the difference because it averages beyond the cut-off.',
        '**The historical run is trapped by its short sample.** Its worst trial is just the worst of the 12 months. That month is 1 in 12, or 8.3% of all draws, so it fills the whole 5% tail and makes VaR and CVaR equal.',
        '**The ranking is stable.** Risk parity has less risk than the benchmark under all three methods. A conclusion that survives every method deserves more trust.'
      ] },
      { worked: { title: 'Worked example: does the normal run agree with theory?', setup: 'Under the normal, 95% VaR is 1.645 volatilities below the average and 95% CVaR is 2.063 volatilities below it. Test the risk parity run, whose true average is 0.72% and true volatility 0.898%.',
        steps: [
          'VaR: `1.645 × 0.898 − 0.72 = **0.757**`, against 0.76 simulated',
          'CVaR: `2.063 × 0.898 − 0.72 = **1.133**`, against 1.13 simulated'
        ],
        answer: 'The simulation reproduces the formula, so the machinery works. We can now trust it for cases with no formula, such as the skewed t.' } },
      { h3: 'Simulating a whole path' },
      { p: 'Some results depend on the order of returns. To study drawdown, simulate 12 months in a row, record the maximum drawdown of the path and repeat 10,000 times. Under the normal model, the benchmark’s middle (median) maximum drawdown over a year is 1.29%, and one path in twenty is worse than 3.22%.' },
      { p: 'Now look back at the backtest, which reported a maximum drawdown of 1.99% for the benchmark. We can see that this is just one draw from a wide range. An investor who set the loss limit at 2% because “the worst was 1.99%” would be likely to hit it sooner or later, with nothing wrong with the strategy.' },
      { trap: 'Never read a simulated 5th percentile as a limit on losses. It says that about one outcome in twenty is worse, **if** the model is right.' },
      { key: 'Compare methods in the tails, not at the average: similar Sharpe ratios can hide very different CVaRs, and a conclusion that holds under every method is the one to trust.' }
    ] },

    { id: 'sensitivity-analysis', h: 'Sensitivity analysis: how much depends on the assumptions?', los: [6, 7], blocks: [
      { p: 'A simulation rests on assumptions that are partly guesses. **Sensitivity analysis** asks how much the results move when an assumption moves. If a small change in one input overturns the conclusion, the conclusion was really a statement about that input.' },
      { def: ['Sensitivity analysis', 'Re-running a model while changing its key assumptions, usually one at a time, to see how the target variable and the conclusion respond.'] },
      { h3: 'What to change' },
      { list: [
        '**Parameters.** Averages, volatilities and correlations, moved by amounts that are believable.',
        '**The distribution.** Replace the multivariate normal with a skewed Student’s t, or change the degrees of freedom.',
        '**The strategy’s settings.** Window length, rebalancing frequency, number of holdings.',
        '**Costs.** Double them and see whether the profit survives.'
      ] },
      { worked: { title: 'Worked example: what if the correlation rises?', setup: 'The 30/70 strategy benefited from a correlation of −0.2 between Value and Quality. Suppose it becomes +0.3, with everything else unchanged.',
        steps: [
          'Covariance term, base: `2 × 0.30 × 0.70 × (−0.2) × 2.4 × 1.0 = −0.2016`; now: `2 × 0.30 × 0.70 × 0.3 × 2.4 × 1.0 = 0.3024`',
          'Variance: `0.5184 + 0.4900 + 0.3024 = 1.3108`, up from 0.8068',
          'Volatility: `√1.3108 = **1.145**`, up from 0.898',
          '95% VaR: `1.645 × 1.145 − 0.72 = **1.163**`, up from 0.757'
        ],
        answer: 'The average return does not change at all, yet VaR rises by more than half. The strategy’s safety depends on the two factors not moving together.' } },
      { table: { caption: 'Sensitivity table for the 30/70 strategy (monthly, %)', head: ['Case', 'Average', 'Volatility', '95% VaR', '95% CVaR'], rows: [
        ['Base: normal, correlation −0.2', '0.72', '0.898', '0.757', '1.133'],
        ['Correlation +0.3', '0.72', '1.145', '1.163', '1.642'],
        ['Both volatilities up by half', '0.72', '1.347', '1.496', '2.060'],
        ['Both average returns halved', '0.36', '0.898', '1.117', '1.493'],
        ['Skewed t instead of normal (simulated)', '0.73', '0.88', '0.73', '1.48']
      ] } },
      { p: 'Read down each column. Rising volatility is the most damaging change. Halving the average returns, a very sensible thing to test because backtested averages are usually too high, raises VaR about as much as the correlation shock. Changing the distribution leaves VaR alone and raises CVaR by about 31%, from 1.133 to 1.48. So a manager who monitored only VaR would miss the last risk entirely.' },
      { h3: 'One at a time, or together?' },
      { p: 'Moving one input at a time shows clearly which one matters. But in a crisis volatility, correlation and average returns all worsen at once. So add a few **joint** cases as well. This is where sensitivity analysis meets the stress testing of the market risk chapter.' },
      { eg: 'Before a long drive you ask what happens if traffic is bad, if it rains, or if you leave late. Then you ask what happens if all three occur, because on the day that matters they often do.' },
      { p: 'Sensitivity analysis also applies to the backtest itself. If the annual Sharpe ratio is 0.72 with a 12-month look-back, try 10, 11, 13 and 14 months. Similar results form a **plateau** and suggest a real effect. A lonely spike at 12 suggests luck.' },
      { trap: 'Sensitivity analysis is not a search for the best setting. Once you use it to pick the parameter that gives the highest return, it has turned into data snooping. Its purpose is to test the choice you already made.' },
      { key: 'Change the assumptions one at a time and then together: a robust strategy bends a little, while a fragile one depends on a single correlation, parameter or bell curve.' }
    ] },

    { id: 'judging-a-report', h: 'Judging a backtest report as a sceptical investor', los: [0, 2, 3], blocks: [
      { p: 'Now put it all together. You are an adviser and a manager sends you a glossy report. Nobody ever shows a client a bad backtest, so the fact that it looks good tells you nothing. The question is whether it would still look good after you have asked everything in this chapter.' },
      { table: { caption: 'The sceptic’s checklist', head: ['Ask', 'Flaw it uncovers', 'What a good answer sounds like'], rows: [
        ['Which securities were eligible, and when?', 'Survivorship bias', 'Members as of each date, with delisting returns'],
        ['When was each number published?', 'Look-ahead bias', 'Point-in-time data or a cautious lag'],
        ['How many versions did you try?', 'Data snooping', 'An honest count, and an untouched test period'],
        ['Is the return net of costs?', 'Ignored trading, borrowing and impact', 'Net figures, turnover and capacity stated'],
        ['How did it do in each regime?', 'One lucky period', 'Results by regime and before and after breaks'],
        ['What are the tails like?', 'Sharpe ratio hiding crash risk', 'Drawdown, CVaR, skewness, simulations'],
        ['Do small changes break it?', 'Overfitting', 'Similar results for nearby settings'],
        ['Why should it work?', 'A pattern without a cause', 'A risk or behavioural reason, stated in advance']
      ] } },
      { p: 'Take an invented manager, Tarn Systematic Equity. Its long/short strategy shows an average return of 14.0% a year and a volatility of 8.0% over 10 years, a Sharpe ratio of 1.75. The small print reveals more. The universe is today’s index members. Annual accounts are used from the financial year end. Returns are before costs, and 40% of the portfolio is replaced each month (one way). The team tested 50 versions before choosing this one.' },
      { worked: { title: 'Worked example: putting Tarn’s backtest on a diet', setup: 'Tarn re-runs the test at your request. Using point-in-time index members lowers the return by 1.5% a year, and lagging the accounts lowers it by 1.0%. Trading costs 0.25% of the value traded and share borrowing costs 0.6% a year. Volatility stays at 8.0%.',
        steps: [
          'Value traded each year: `2 × 40% × 12 = 960%`, counting purchases and sales',
          'Trading cost: `9.6 × 0.25 = 2.4`, so 2.4% a year',
          'Adjusted return: `14.0 − 1.5 − 1.0 − 2.4 − 0.6 = **8.5**`, so 8.5% a year',
          'Adjusted Sharpe ratio: `8.5 ÷ 8.0 = **1.06**`, against 1.75 claimed',
          'Claimed t-statistic: `1.75 × √10 = 5.53`. Adjusted: `1.0625 × √10 = **3.36**`',
          'Hurdle for 50 trials at 5%: each needs a p-value of `0.05 ÷ 50 = 0.001`, a two-sided t of about 3.29'
        ],
        answer: 'Corrections removed 39% of the return. The evidence just clears the bar for 50 trials, with nothing to spare. That justifies more work, not a cheque: ask for regime results, an unseen market and nearby settings.' } },
      { h3: 'Clues in the wording' },
      { p: 'Vignettes rarely name the flaw. They describe it, and you supply the name. Match the description to the cause.' },
      { table: { caption: 'What the vignette says and what it means', head: ['Phrase in the case', 'Flaw'], rows: [
        ['“Current constituents of the index”', 'Survivorship bias (and look-ahead)'],
        ['“Fiscal year-end data matched to year-end prices”', 'Look-ahead bias'],
        ['“Latest revised economic figures”', 'Look-ahead bias'],
        ['“After testing several hundred signals”', 'Data snooping'],
        ['“Parameters were optimised over the full sample”', 'Look-ahead bias and overfitting'],
        ['“Returns are shown gross; monthly turnover is 80%”', 'Transaction costs ignored'],
        ['“Data begin just after the last recession”', 'A missing regime; flattering start date'],
        ['“Returns were assumed to be normal”', 'Tail risk understated']
      ] } },
      { h3: 'A fair verdict' },
      { p: 'Scepticism is not cynicism. No backtest is perfect, and refusing all of them means investing on stories alone. A fair verdict says three things: what the evidence supports, which flaws remain and in which direction they push the result, and what further test would change your mind. The usual next step is paper trading or a small live allocation, because the only data that nobody can have snooped are data that do not exist yet.' },
      { trap: 'Do not call every weakness “bias”. A strategy that lost money in recessions does not have a flawed backtest. The test did its job by showing you a risk.' },
      { key: 'Judge a backtest by the questions it survives: right universe, right dates, few trials, net of costs, every regime, honest tails, stable settings and a reason to work.' }
    ] }
  ],
  recap: [
    'A backtest replays a rule on past data to reject weak ideas and understand risk; it assumes the future will partly resemble the past and proves nothing.',
    'The three steps are strategy design, historical simulation with rolling windows, and analysis of the output.',
    'Fix the universe, the return definition, the rebalancing frequency with its costs, and the start and end dates before you see any results.',
    'The hedged portfolio return is the best quantile minus the worst quantile; look for a steady staircase across the quantiles.',
    'The information coefficient is the correlation between signals and the returns that follow, and the Spearman rank version resists outliers.',
    'Sharpe uses all volatility, Sortino only downside deviation; maximum drawdown and CVaR reveal pain that both can hide.',
    'Costs equal value traded times the cost for each unit; fast signal decay forces high turnover.',
    'An equal-weight benchmark splits the money, while risk parity splits the risk and usually shows lower return, lower risk and a higher Sharpe ratio.',
    'Survivorship bias is about which securities are in the data; look-ahead bias is about when the information was known.',
    'The more versions you test, the more likely the best is luck; raise the t-statistic hurdle and use untouched out-of-sample data.',
    'Historical scenario analysis compares results across regimes and structural breaks, and changing the regime mix can change the ranking of strategies.',
    'Historical simulation draws whole past dates with replacement; Monte Carlo draws from a chosen distribution and can go beyond past extremes.',
    'The normal distribution misses fat tails, skew and tail dependence; the multivariate skewed Student’s t captures them with more parameters.',
    'Sensitivity analysis changes the assumptions to see whether the conclusion survives; it is not a search for the best setting.'
  ],
  formulas: [
    ['Cross-sectional z-score', 'z_i = (x_i − x_mean) ÷ s_x'],
    ['Hedged portfolio return', 'R_hedged = R_long − R_short'],
    ['Pearson IC', 'IC_Pearson = (Σ (x_i − x_mean)(y_i − y_mean)) ÷ √(Σ (x_i − x_mean)^2 × Σ (y_i − y_mean)^2)'],
    ['Spearman rank IC', 'IC_Spearman = 1 − (6 × Σ d_i^2) ÷ (n × (n^2 − 1))'],
    ['Sharpe ratio', 'Sharpe = (R_p − R_f) ÷ s_p'],
    ['Annualised Sharpe ratio', 'Sharpe_annual = Sharpe_monthly × √12'],
    ['Sortino ratio', 'Sortino = (R_p − T) ÷ s_down'],
    ['Downside deviation', 's_down = √((Σ min(R_t − T, 0)^2) ÷ n)'],
    ['Drawdown', 'Drawdown_t = V_t ÷ Peak_t − 1'],
    ['t-statistic of the average return', 't = R_mean ÷ (s ÷ √n)'],
    ['Trading cost', 'Cost = Value traded × Cost for each unit traded'],
    ['Contribution to variance', 'RC_1 = w_1^2 × σ_1^2 + w_1 × w_2 × Cov_(1,2)'],
    ['Inverse-volatility weight', 'w_i = (1 ÷ σ_i) ÷ Σ_(j=1)^n (1 ÷ σ_j)'],
    ['Chance of a false discovery', 'P(at least one false discovery) = 1 − (1 − α)^m'],
    ['Inverse transform', 'x = F^(−1)(u)'],
    ['Correlated normal draws', 'e_1 = z_1; e_2 = ρ × z_1 + √(1 − ρ^2) × z_2'],
    ['Inputs of a multivariate normal', 'Parameters = K + K + K(K − 1) ÷ 2']
  ],
  glossary: [
    ['Backtest', 'A replay of an investment rule on historical data, using only information available at each past date.'],
    ['Investment universe', 'The set of securities a strategy may choose from at each date.'],
    ['Signal', 'A number used to rank securities from most to least attractive.'],
    ['Hedged portfolio', 'Long the most attractive quantile and short the least attractive one, in equal value.'],
    ['Monotonic pattern', 'Average returns that fall (or rise) steadily from one quantile to the next.'],
    ['Rolling window', 'A fixed length of recent data used to fit a model, moved forward one period at a time.'],
    ['Out-of-sample', 'Data not used in choosing or fitting the model.'],
    ['Information coefficient (IC)', 'The correlation across securities between signals and the returns that follow.'],
    ['Signal decay', 'The fall in a signal’s predictive power as the horizon lengthens.'],
    ['Sortino ratio', 'Average return above target divided by downside deviation.'],
    ['Maximum drawdown', 'The largest fall in cumulative value from a peak to the following trough.'],
    ['CVaR (expected shortfall)', 'The average loss in the cases at or beyond the VaR level.'],
    ['Turnover', 'The share of a portfolio replaced at a rebalancing.'],
    ['Risk parity', 'Weighting so that every component contributes the same amount of risk.'],
    ['Survivorship bias', 'Distortion from leaving out securities that disappeared during the period.'],
    ['Look-ahead bias', 'Using information that was not yet available at the decision date.'],
    ['Point-in-time data', 'Data stored with the date they became public and in their original version.'],
    ['Data snooping (p-hacking)', 'Searching the same data repeatedly until something looks significant.'],
    ['Cross-validation', 'Keeping the data used to judge a model apart from the data used to choose it.'],
    ['Structural break', 'A lasting change in how markets behave, after which old relationships may not hold.'],
    ['Bootstrap', 'Random sampling with replacement from historical data.'],
    ['Monte Carlo simulation', 'Generating outcomes by drawing random numbers from a specified distribution.'],
    ['Inverse transform', 'Turning a uniform random number into a draw from a distribution by reading its CDF backwards.'],
    ['Tail dependence', 'The tendency of variables to have extreme results at the same time.'],
    ['Sensitivity analysis', 'Changing a model’s assumptions to see how far the results depend on them.']
  ],
  checks: [
    ['((1.05*0.97)-1)*100', '1.85'],
    ['(12+10+8+6+4+2)/6', '7.0'],
    ['Math.sqrt(70/5)', '3.742'],
    ['5/Math.sqrt(14)', '1.336'],
    ['(2+4)/2-(0-2)/2', '4.0'],
    ['(1-2)/2-(-1+3)/2', '−1.5'],
    ['(5+1)/2-(1.5-0.5)/2', '2.5'],
    ['(1+2)/2-(-0.8+1.8)/2', '1.0'],
    ['(3-0.5+3+1.5)/4', '1.75'],
    ['(1+0.5+1.5+1)/4', '1.00'],
    ['(-1+1+0.5+0.5)/4', '0.25'],
    ['(4-1.5+2.5+1)/4', '1.50'],
    ['(4-1.5+2.5)/3', '1.667'],
    ['(1.5+1.5-0.5)/3', '0.833'],
    ['(-1.5+2.5+1)/3', '0.667'],
    ['(2.5+1-3)/3', '0.167'],
    ['(-0.5+1.5+2)/3', '1.000'],
    ['28/Math.sqrt(70*28)', '0.632'],
    ['Math.sqrt(70*28)', '44.272'],
    ['1-6*14/(6*35)', '0.600'],
    ['Math.sqrt(70*1324)', '304.43'],
    ['136/Math.sqrt(70*1324)', '0.447'],
    ['1-6*(4+16+1+0+0+25)/210', '−0.314'],
    ['1-6*(0+4+1+1+4+0)/210', '0.714'],
    ['1-6*(9+0+4+9+1+9)/210', '0.086'],
    ['(()=>{const a=[0.6,-66/210,1-60/210,1-192/210];const m=a.reduce((x,y)=>x+y)/4;return m})()', '0.271'],
    ['(()=>{const a=[0.6,-66/210,1-60/210,1-192/210];const m=a.reduce((x,y)=>x+y)/4;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/3)})()', '0.477'],
    ['(()=>{const a=[0.6,-66/210,1-60/210,1-192/210];const m=a.reduce((x,y)=>x+y)/4;return m/Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/3)})()', '0.569'],
    ['(()=>{const a=[0.6,-66/210,1-60/210,1-192/210];const m=a.reduce((x,y)=>x+y)/4;return 2*m/Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/3)})()', '1.14'],
    ['[4,-1.5,2.5,1,-3,-2,3.5,2,0.5,-1,3,3].reduce((a,b)=>a+b)', '12.0'],
    ['[4,-1.5,2.5,1,-3,-2,3.5,2,0.5,-1,3,3].reduce((a,b)=>a+(b-1)**2,0)', '62'],
    ['Math.sqrt([4,-1.5,2.5,1,-3,-2,3.5,2,0.5,-1,3,3].reduce((a,b)=>a+(b-1)**2,0)/11)', '2.374'],
    ['1/Math.sqrt(62/11)', '0.421'],
    ['Math.sqrt(12)', '3.464'],
    ['Math.sqrt(12)/Math.sqrt(62/11)', '1.46'],
    ['Math.sqrt(16.25/12)', '1.164'],
    ['1/Math.sqrt(16.25/12)', '0.859'],
    ['Math.sqrt(12)/Math.sqrt(16.25/12)', '2.98'],
    ['(2/0.5)**2', '16'],
    ['104*0.985', '102.44'],
    ['104*0.985*1.025', '105.00'],
    ['104*0.985*1.025*1.01', '106.05'],
    ['104*0.985*1.025*1.01*0.97', '102.87'],
    ['104*0.985*1.025*1.01*0.97*0.98', '100.81'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035', '104.34'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035*1.02', '106.43'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035*1.02*1.005', '106.96'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035*1.02*1.005*0.99', '105.89'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035*1.02*1.005*0.99*1.03', '109.07'],
    ['104*0.985*1.025*1.01*0.97*0.98*1.035*1.02*1.005*0.99*1.03*1.03', '112.34'],
    ['(0.97*0.98*1.035-1)*100', '−1.61'],
    ['(0.97*0.98-1)*100', '−4.94'],
    ['100.81/106.05-1', '−0.0494'],
    ['(1-0.7*0.7)*100', '51'],
    ['7.9+6.1+5.2+4.6+4.2', '28.0'],
    ['(7.9+6.1+5.2+4.6+4.2)/5', '5.6'],
    ['1.645*2.5-0.6', '3.51'],
    ['1.0*0.20+0.05', '0.25'],
    ['0.75/Math.sqrt(62/11)', '0.316'],
    ['0.75/Math.sqrt(62/11)*Math.sqrt(12)', '1.09'],
    ['(1-0.05)/1', '0.95'],
    ['0.6*0.20/3', '0.04'],
    ['0.85-0.04-0.05', '0.76'],
    ['(4+14+6+16+12+8)/6', '10.0'],
    ['Math.sqrt(112/5)', '4.733'],
    ['3/Math.sqrt(14)', '0.802'],
    ['4/Math.sqrt(22.4)', '0.845'],
    ['(3/Math.sqrt(14)+4/Math.sqrt(22.4))/2', '0.823'],
    ['-1/Math.sqrt(14)', '−0.267'],
    ['6/Math.sqrt(22.4)', '1.268'],
    ['(-1/Math.sqrt(14)+6/Math.sqrt(22.4))/2', '0.500'],
    ['(5/Math.sqrt(14)-6/Math.sqrt(22.4))/2', '0.034'],
    ['(-3/Math.sqrt(14)+2/Math.sqrt(22.4))/2', '−0.190'],
    ['(1/Math.sqrt(14)-4/Math.sqrt(22.4))/2', '−0.289'],
    ['(-5/Math.sqrt(14)-2/Math.sqrt(22.4))/2', '−0.879'],
    ['(4+3)/2-(-1-2)/2', '5.0'],
    ['[1.5,1.5,-0.5,1.5,2,-1,0.5,-0.5,1,1,-0.5,0.7].reduce((a,b)=>a+b)/12', '0.60'],
    ['Math.sqrt([1.5,1.5,-0.5,1.5,2,-1,0.5,-0.5,1,1,-0.5,0.7].reduce((a,b)=>a+(b-0.6)**2,0)/11)', '0.996'],
    ['(()=>{const v=[4,-1.5,2.5,1,-3,-2,3.5,2,0.5,-1,3,3],q=[1.5,1.5,-0.5,1.5,2,-1,0.5,-0.5,1,1,-0.5,0.7];return v.reduce((a,x,i)=>a+(x-1)*(q[i]-0.6),0)/11})()', '−0.577'],
    ['-6.35/Math.sqrt(62*10.92)', '−0.24'],
    ['62/11', '5.636'],
    ['10.92/11', '0.993'],
    ['0.25*62/11-0.25*6.35/11', '1.265'],
    ['0.25*10.92/11-0.25*6.35/11', '0.104'],
    ['0.25*(62+10.92-12.7)/11', '1.369'],
    ['Math.sqrt(0.25*(62+10.92-12.7)/11)', '1.170'],
    ['(62-6.35)/(62+10.92-12.7)*100', '92.4'],
    ['1/Math.sqrt(10.92/11)', '1.004'],
    ['100/Math.sqrt(62)/(1/Math.sqrt(62)+1/Math.sqrt(10.92))', '29.6'],
    ['100/Math.sqrt(10.92)/(1/Math.sqrt(62)+1/Math.sqrt(10.92))', '70.4'],
    ['0.296**2*62/11-0.296*0.704*6.35/11', '0.37'],
    ['0.704**2*10.92/11-0.296*0.704*6.35/11', '0.37'],
    ['0.5*1+0.5*0.6', '0.80'],
    ['0.3*1+0.7*0.6', '0.72'],
    ['Math.sqrt((0.09*62+0.49*10.92-0.42*6.35)/11)', '0.867'],
    ['0.8/Math.sqrt(0.25*(62+10.92-12.7)/11)*Math.sqrt(12)', '2.37'],
    ['0.72/Math.sqrt((0.09*62+0.49*10.92-0.42*6.35)/11)*Math.sqrt(12)', '2.88'],
    ['(1-0.995*0.985)*100', '1.99'],
    ['-(0.3*-2+0.7*-1)', '1.30'],
    ['1.170/0.867', '1.35'],
    ['1.35*0.72', '0.97'],
    ['8*9-60-40', '−28.0'],
    ['(8*9-60-40)/10', '−2.8'],
    ['9-(8*9-60-40)/10', '11.8'],
    ['6/50*100', '12'],
    ['0.95**20', '0.3585'],
    ['(1-0.95**20)*100', '64.2'],
    ['(1-0.95**10)*100', '40.1'],
    ['(1-0.95**30)*100', '78.5'],
    ['(1-0.95**40)*100', '87.1'],
    ['(1-0.95**50)*100', '92.3'],
    ['0.05/20', '0.0025'],
    ['(1-0.35/1.10)*100', '68'],
    ['0.60/1.30*Math.sqrt(12)', '1.60'],
    ['-0.40/2.60*Math.sqrt(12)', '−0.53'],
    ['0.48/0.90*Math.sqrt(12)', '1.85'],
    ['0.10/1.35*Math.sqrt(12)', '0.26'],
    ['0.85*0.6-0.15*0.4', '0.45'],
    ['0.85*0.48+0.15*0.10', '0.423'],
    ['0.7*0.6-0.3*0.4', '0.30'],
    ['0.7*0.48+0.3*0.10', '0.366'],
    ['(1-0.366/0.423)*100', '13'],
    ['Math.sqrt(1.3**2/85+2.6**2/15)', '0.686'],
    ['1/Math.sqrt(1.3**2/85+2.6**2/15)', '1.46'],
    ['0.47*12', '5.64'],
    ['0.13*12', '1.56'],
    ['0.44*12', '5.28'],
    ['0.71*12', '8.52'],
    ['0.3*-1.5+0.7*1.5', '0.60'],
    ['0.3*0.5+0.7*1', '0.85'],
    ['0.987*1.006*0.987*1.0085', '0.9883'],
    ['(1-0.987*1.006*0.987*1.0085)*100', '1.17'],
    ['8+8+8*7/2', '44'],
    ['500*499/2', '124,750'],
    ['1-2.4*1.2816', '−2.076'],
    ['0.2*1.2816', '0.2563'],
    ['Math.sqrt(0.96)*0.5244', '0.5138'],
    ['0.2*1.2816+Math.sqrt(0.96)*0.5244', '0.7701'],
    ['0.6+0.2*1.2816+Math.sqrt(0.96)*0.5244', '1.370'],
    ['0.3*(1-2.4*1.2816)+0.7*(0.6+0.2*1.2816+Math.sqrt(0.96)*0.5244)', '0.336'],
    ['0.09*5.76+0.49-0.42*0.2*2.4', '0.8068'],
    ['Math.sqrt(0.09*5.76+0.49-0.42*0.2*2.4)', '0.898'],
    ['(()=>{const t=-3*Math.sqrt(2),k=1+t*t/4;return 100*(0.5+3/8*(t/Math.sqrt(k)*(1-t*t/(12*k))))})()', '0.66'],
    ['1/0.00135', '741'],
    ['1/0.0066', '152'],
    ['0.66/0.135', '4.9'],
    ['44+8+1', '53'],
    ['100/12', '8.3'],
    ['1.645*0.898-0.72', '0.757'],
    ['Math.exp(-(1.64485**2)/2)/Math.sqrt(2*Math.PI)/0.05', '2.063'],
    ['2.063*Math.sqrt(0.8068)-0.72', '1.133'],
    ['-0.42*0.2*2.4', '−0.2016'],
    ['0.42*0.3*2.4', '0.3024'],
    ['0.09*5.76+0.49+0.42*0.3*2.4', '1.3108'],
    ['Math.sqrt(1.3108)', '1.145'],
    ['1.645*Math.sqrt(1.3108)-0.72', '1.163'],
    ['2.063*Math.sqrt(1.3108)-0.72', '1.642'],
    ['1.5*Math.sqrt(0.8068)', '1.347'],
    ['1.645*1.5*Math.sqrt(0.8068)-0.72', '1.496'],
    ['2.063*1.5*Math.sqrt(0.8068)-0.72', '2.060'],
    ['1.645*0.898-0.36', '1.117'],
    ['2.063*Math.sqrt(0.8068)-0.36', '1.493'],
    ['(1.48/1.133-1)*100', '31'],
    ['14/8', '1.75'],
    ['2*40*12', '960'],
    ['9.6*0.25', '2.4'],
    ['14-1.5-1-2.4-0.6', '8.5'],
    ['8.5/8', '1.06'],
    ['1.75*Math.sqrt(10)', '5.53'],
    ['8.5/8*Math.sqrt(10)', '3.36'],
    ['0.05/50', '0.001'],
    ['(14-8.5)/14*100', '39']
  ]
});
