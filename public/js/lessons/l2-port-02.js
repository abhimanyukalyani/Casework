/* Level II Portfolio Construction, Learning Module 2: Analysis of Active Portfolio Management.
   Original teaching text written for this site. */
LESSON('r2-port-02', {
  minutes: 105,
  why: 'Active managers charge for trying to beat a benchmark, so investors need a fair way to say how much was added, how much risk it took, and whether to expect it again. This chapter builds that toolkit from the ground up: value added, the information ratio, and the fundamental law that splits the information ratio into skill, number of decisions and freedom to act on them. By the end you can judge a manager, choose how aggressive an active fund should be, and say whether a change of strategy is likely to help.',
  before: ['r1-quant-08', 'r1-port-01', 'r1-port-02'],
  outcomes: [
    'Describe how the value added by active management is measured, and split it into asset allocation and security selection',
    'Calculate and interpret the information ratio, both forecast (ex ante) and realised (ex post), and contrast it with the Sharpe ratio',
    'Describe and interpret the fundamental law of active management and its parts: the information coefficient, the transfer coefficient, breadth and active risk',
    'Explain how the information ratio helps an investor select managers and choose the level of active risk',
    'Compare active strategies, such as market timing and security selection, and judge changes to a strategy with the fundamental law',
    'Describe the practical strengths and limitations of the fundamental law of active management'
  ],
  sections: [
    { id: 'active-or-passive', h: 'Active or passive, and choosing the benchmark', los: [0], blocks: [
      { p: 'A **passive** investor buys a portfolio that copies an index and accepts its return, less a small cost. An **active** investor holds something different from the index on purpose, hoping to do better. Everything in this chapter measures the active investor against the passive choice, because the passive choice is what the client could have had cheaply and without skill.' },
      { p: 'That passive choice is the **benchmark**. If a fund earned 11% and its benchmark earned 14%, the client did worse than doing nothing clever. If the benchmark earned 8%, the manager added something. The fund’s own return cannot tell you which.' },
      { eg: 'Judging a cricketer’s 60 runs means nothing until you know how everyone else did on that pitch. The benchmark is the score a sensible ordinary player would have made on the same day.' },
      { h3: 'What makes a benchmark a fair one' },
      { list: [
        '**Representative:** it covers the assets the manager would normally choose from. A small-company manager should not be judged against an index of giants.',
        '**Investable at low cost:** the client could really have held it, for example through an index fund. Free-float weights help here, because they count only shares that can be bought.',
        '**Known in advance:** the members and weights are published before the period starts, so nobody can pick a convenient yardstick afterwards.',
        '**Timely, total return data:** income is included, on both sides of the comparison.'
      ] },
      { p: 'Broad indices weighted by float-adjusted market value fit well and need little trading, since weights drift with prices by themselves. That is why they are the usual benchmark for equity funds. A fund that holds several asset classes uses a mix of indices in its policy weights, such as 50% equities, 40% bonds and 10% property.' },
      { h3: 'Beating the average is a zero-sum contest' },
      { p: 'Add up every portfolio in a market and you get the market itself. Passive investors hold the market and earn its return, so active investors as a group must also hold the market and earn its return, before costs. One active investor’s gain against the benchmark is another’s loss. After fees and trading costs, the average active investor must fall behind.' },
      { p: 'This does not say that nobody can win. It says that winning needs a real advantage, and that an investor must be able to tell skill from luck. In the notation we build next, the expected value added of the average manager is zero before costs, and only managers with better forecasts than the market deserve a positive figure.' },
      { trap: 'A high return is not evidence of value added. A manager who holds riskier assets than the benchmark in a rising market will beat it without any skill. A fair benchmark, or an adjustment for beta, is needed first.' },
      { key: 'Active management is judged against a representative, investable, pre-agreed benchmark, and before costs the value added by all active investors together is zero.' }
    ] },

    { id: 'value-added', h: 'Value added: active weights times active returns', los: [0], blocks: [
      { p: 'The simplest measure of success is the difference between the portfolio’s return and the benchmark’s. It is called **value added** or **active return**.' },
      { formula: 'R_A = R_P − R_B', name: 'Value added (active return)', vars: [['R_A', 'active return'], ['R_P', 'return on the managed portfolio'], ['R_B', 'return on the benchmark']] },
      { p: 'Both returns are weighted averages of the same list of securities. The only thing the manager changed is the weights. The gap between a security’s weight in the portfolio and its weight in the benchmark is its **active weight**.' },
      { formula: 'Δw_i = w_(P,i) − w_(B,i)', name: 'Active weight', vars: [['Δw_i', 'active weight of security i'], ['w_(P,i)', 'its weight in the portfolio'], ['w_(B,i)', 'its weight in the benchmark']], where: 'Both sets of weights add up to 1, so active weights always add up to zero.' },
      { p: 'A positive active weight is an **overweight**, a negative one an **underweight**. Every overweight has to be paid for with an underweight somewhere else. A stock you do not own at all is still a position: if it is 4% of the index and 0% of your fund, you have an active weight of −4%.' },
      { p: 'Subtract the two weighted averages and you get value added as a sum over securities. Because active weights sum to zero, you may also measure each security’s return relative to the benchmark. That relative return is the security’s own active return, `R_(A,i) = R_i − R_B`.' },
      { formula: 'R_A = Σ_(i=1)^N Δw_i × R_i = Σ_(i=1)^N Δw_i × R_(A,i)', name: 'Value added from active weights', vars: [['N', 'number of securities in the benchmark'], ['R_i', 'return on security i'], ['R_(A,i)', 'return on security i minus the benchmark return']], where: 'The two versions agree because the difference is `R_B × Σ Δw_i`, and the active weights sum to zero.' },
      { p: 'Our running example is a small model portfolio run by an invented firm, Fellbeck Partners. Its benchmark holds five shares at 20% each. Fellbeck likes Arden and Bexley, has no view on Corrin, and dislikes Dunmore and Eskdale. We will see later exactly where its weights came from.' },
      { table: { caption: 'Fellbeck’s five-share portfolio and what happened over the year', head: ['Share', 'Benchmark weight', 'Portfolio weight', 'Active weight', 'Return', 'Active return'], rows: [
        ['Arden Foods', '20%', '32%', '+12%', '44%', '+36%'],
        ['Bexley Biotech', '20%', '22%', '+2%', '−6%', '−14%'],
        ['Corrin Rail', '20%', '20%', '0%', '−4%', '−12%'],
        ['Dunmore Tools', '20%', '16%', '−4%', '−26%', '−34%'],
        ['Eskdale Power', '20%', '10%', '−10%', '32%', '+24%']
      ] } },
      { worked: { title: 'Worked example: value added two ways', setup: 'Find Fellbeck’s value added from total returns, and again from the active weights.',
        steps: [
          'Benchmark: `0.20 × (44% − 6% − 4% − 26% + 32%) = 0.20 × 40% = **8.00%**`',
          'Portfolio: `0.32 × 44% + 0.22 × (−6%) + 0.20 × (−4%) + 0.16 × (−26%) + 0.10 × 32%`',
          'That is `14.08% − 1.32% − 0.80% − 4.16% + 3.20% = **11.00%**`',
          'Method 1: `R_A = 11.00% − 8.00% = **3.00%**`',
          'Method 2, active weight times active return, share by share: `0.12 × 36% = 4.32%`; `0.02 × (−14%) = −0.28%`; `0 × (−12%) = 0`; `(−0.04) × (−34%) = 1.36%`; `(−0.10) × 24% = −2.40%`',
          'Add them: `4.32% − 0.28% + 0 + 1.36% − 2.40% = **3.00%**`'
        ],
        answer: 'Both methods give 3.00%. The second is more useful, because it shows where the value came from: Arden and Dunmore were good calls, Bexley and Eskdale were bad ones.' } },
      { fig: { type: 'bars', title: 'Contribution of each active decision to the 3.00% of value added', unit: '%', dp: 2, items: [['Arden (overweight, beat)', 4.32], ['Bexley (overweight, lagged)', -0.28], ['Corrin (no position)', 0], ['Dunmore (underweight, lagged)', 1.36], ['Eskdale (underweight, beat)', -2.4]], note: 'Underweighting a share that lags the benchmark adds value just as surely as overweighting one that beats it.' } },
      { p: 'Look at Dunmore. It fell 26%, and Fellbeck still owned 16% of it, yet the decision added 1.36%. Two negatives make a positive: a smaller-than-benchmark holding in something that did worse than the benchmark. And Eskdale made money in absolute terms, but holding less of it than the benchmark cost 2.40%.' },
      { h3: 'Active return is not quite alpha' },
      { p: 'The plain difference assumes that the portfolio has the same market risk as the benchmark, a beta of 1. If its beta differs, part of the difference is only pay for more or less market risk. **Alpha** takes that part out.' },
      { formula: 'α_P = (R_P − R_F) − β_P × (R_B − R_F)', name: 'Alpha, adjusting for beta', vars: [['α_P', 'the portfolio’s alpha'], ['β_P', 'its beta against the benchmark'], ['R_F', 'risk-free rate']], where: 'If `β_P = 1`, alpha and active return are the same number.' },
      { worked: { title: 'Worked example: the same 3.00% with a beta of 1.2', setup: 'Suppose the portfolio that earned 11% had a beta of 1.2 against a benchmark that earned 8%, with the risk-free rate at 3%.',
        steps: ['Portfolio excess return: `11% − 3% = 8%`', 'Pay for market risk: `1.2 × (8% − 3%) = 6%`', 'Alpha: `8% − 6% = **2.0%**`'],
        answer: 'One of the three points came from holding more market risk in a good year, which the client could have had with a little borrowing and an index fund.' } },
      { p: 'From here on we follow the curriculum and take the portfolio’s beta to be 1, so that active return and alpha can be used for the same thing. When a question gives you a beta that is not 1, use the alpha formula.' },
      { trap: 'When you multiply active weights by returns, either version of the return works. When you multiply total portfolio weights by active returns, you also get value added, but only because benchmark weights times active returns sum to zero. Do not mix versions within one sum.' },
      { key: 'Value added is the sum of active weight times active return, and it is positive when overweights beat the benchmark and underweights lag it.' }
    ] },

    { id: 'attribution', h: 'Splitting value added into allocation and selection', los: [0], blocks: [
      { p: 'A fund that spans several asset classes makes two kinds of decision. It decides how much to put in each class (**asset allocation**), and which securities to hold inside each class (**security selection**). The client usually wants to know which of the two earned the fee, because different people often make them.' },
      { formula: 'R_A = Σ_(j=1)^M Δw_j × R_(B,j) + Σ_(j=1)^M w_(P,j) × R_(A,j)', name: 'Value added from allocation and selection', vars: [['M', 'number of asset classes'], ['Δw_j', 'active weight of asset class j'], ['R_(B,j)', 'return on the benchmark for class j'], ['w_(P,j)', 'portfolio weight in class j'], ['R_(A,j)', 'fund’s return in class j minus that class’s benchmark return']], where: 'The first sum is asset allocation. The second is security selection.' },
      { p: 'Read each sum by asking what it holds still. The allocation sum uses index returns inside every class, so it shows what the change in class weights alone would have earned. The selection sum uses the fund’s actual weights, so it shows what the choice of securities earned on the money really placed there.' },
      { p: 'Why does it add up? The portfolio return is `Σ w_(P,j) × R_(P,j)` and the benchmark return is `Σ w_(B,j) × R_(B,j)`. Take away and add `Σ w_(P,j) × R_(B,j)` between them. The first pair becomes selection and the second pair becomes allocation. Nothing is left over.' },
      { worked: { title: 'Worked example: the Marlow Pension Fund', setup: 'Marlow’s policy benchmark is 50% equities, 40% bonds and 10% property. During the year it held 60%, 30% and 10%. The class benchmarks returned 10%, 4% and 6%. Marlow’s own holdings returned 11%, 4.5% and 3%.',
        steps: [
          'Benchmark return: `0.50 × 10% + 0.40 × 4% + 0.10 × 6% = 5.00% + 1.60% + 0.60% = 7.20%`',
          'Fund return: `0.60 × 11% + 0.30 × 4.5% + 0.10 × 3% = 6.60% + 1.35% + 0.30% = 8.25%`',
          'Value added: `8.25% − 7.20% = **1.05%**`',
          'Allocation: `(+0.10) × 10% + (−0.10) × 4% + 0 × 6% = 1.00% − 0.40% = **0.60%**`',
          'Selection: `0.60 × (11% − 10%) + 0.30 × (4.5% − 4%) + 0.10 × (3% − 6%) = 0.60% + 0.15% − 0.30% = **0.45%**`',
          'Check: `0.60% + 0.45% = 1.05%`'
        ],
        answer: 'Moving 10 points from bonds to equities earned 0.60%. Picking securities earned 0.45%, helped by equities and hurt by property.' } },
      { fig: { type: 'bars', title: 'Where Marlow’s 1.05% of value added came from', unit: '%', dp: 2, items: [['Asset allocation', 0.6], ['Selection: equities', 0.6], ['Selection: bonds', 0.15], ['Selection: property', -0.3]] } },
      { tip: 'You can also use class returns relative to the total benchmark in the allocation sum: `0.10 × (10% − 7.2%) − 0.10 × (4% − 7.2%) = 0.28% + 0.32% = 0.60%`. The total is the same, since active weights sum to zero, but it now shows that both moves were good: more of a class that beat the total, and less of one that lagged it.' },
      { p: 'Some systems split selection further. They measure it at benchmark weights, and report the overlap of the two decisions as a separate interaction term. Here selection at benchmark weights would be `0.50 × 1% + 0.40 × 0.5% + 0.10 × (−3%) = 0.40%`, and interaction would be the remaining 0.05%. In this chapter’s formula, interaction is folded into selection because the portfolio weight is used.' },
      { trap: 'The two sums use different weights: active weights for allocation, portfolio weights for selection. The common slip is to use benchmark weights in the selection sum. If your two parts do not add up to `R_P − R_B`, this is the first thing to check.' },
      { key: 'Allocation is active class weight times class benchmark return; selection is portfolio class weight times the fund’s active return inside the class; together they equal value added.' }
    ] },

    { id: 'sharpe', h: 'The Sharpe ratio, and why cash and borrowing leave it alone', los: [1], blocks: [
      { p: 'Return means little without the risk taken to get it. You met the **Sharpe ratio** at Level I: the reward above the risk-free rate for each unit of total risk.' },
      { formula: 'SR_P = (R_P − R_F) ÷ σ_P', name: 'Sharpe ratio', vars: [['R_P − R_F', 'excess return: the return above the risk-free rate'], ['σ_P', 'standard deviation of the portfolio’s return, its total risk']], where: 'Use forecasts for an ex ante ratio and historical averages for an ex post one.' },
      { p: 'Fellbeck also runs a full-sized fund, **Kestrel**, benchmarked to a broad equity index. All forecasts here are yearly. The risk-free rate is 3%. The index is expected to return 9% with a risk of 15%. Kestrel is expected to return 10.5% with a total risk of 15.811%.' },
      { worked: { title: 'Worked example: Sharpe ratios of the index and of Kestrel', setup: 'Use the forecasts just given.',
        steps: ['Index: `SR_B = (9% − 3%) ÷ 15% = 6% ÷ 15% = **0.40**`', 'Kestrel: `SR_P = (10.5% − 3%) ÷ 15.811% = 7.5% ÷ 15.811% = **0.4743**`'],
        answer: 'Kestrel offers 0.47 of excess return per unit of total risk, against 0.40 for the index.' } },
      { h3: 'Mixing in cash or borrowing' },
      { p: 'Suppose you put a fraction `w` of your money in the fund and the rest in cash at the risk-free rate. The cash earns no excess return and has no risk. So excess return is multiplied by `w`, risk is multiplied by `w`, and the ratio does not move. Borrowing at the risk-free rate is the same thing with `w` above 1.' },
      { formula: 'SR = (w × (R_P − R_F)) ÷ (w × σ_P) = SR_P', name: 'Cash and leverage cancel out of the Sharpe ratio', vars: [['w', 'share of wealth in the fund; above 1 means borrowing']] },
      { table: { caption: 'Kestrel mixed with cash or borrowing', head: ['Mix', 'Excess return', 'Risk', 'Sharpe ratio'], rows: [
        ['50% Kestrel, 50% cash', '3.75%', '7.906%', '0.4743'],
        ['100% Kestrel', '7.50%', '15.811%', '0.4743'],
        ['140% Kestrel, 40% borrowed', '10.50%', '22.136%', '0.4743']
      ] } },
      { p: 'This is a powerful idea. It separates two questions. First, find the risky portfolio with the highest Sharpe ratio. Second, use cash or borrowing to bring its risk to the level the client can live with. A cautious client and a bold one should hold the same risky portfolio, in different amounts.' },
      { eg: 'Squash from a bottle can be mixed weak or strong, but adding water does not change which brand tastes best. The Sharpe ratio picks the brand. Cash sets the strength.' },
      { trap: 'The result needs borrowing and lending at the same risk-free rate, and it applies to cash. Mixing the fund with its benchmark does change the Sharpe ratio, as we are about to see.' },
      { key: 'The Sharpe ratio is excess return over total risk, and adding cash or borrowing at the risk-free rate does not change it.' }
    ] },

    { id: 'information-ratio', h: 'The information ratio, and why aggressiveness leaves it alone', los: [1], blocks: [
      { p: 'The Sharpe ratio judges the whole portfolio. To judge only the active part, compare the active return with the risk of being different from the benchmark. That risk is called **active risk** or tracking error: the standard deviation of the active return.' },
      { formula: 'IR = (R_P − R_B) ÷ σ(R_P − R_B) = R_A ÷ σ_A', name: 'Information ratio', vars: [['R_A', 'average (or expected) active return'], ['σ_A', 'active risk: standard deviation of the active return']], where: 'Ex ante, both parts are forecasts. Ex post, both come from historical returns.' },
      { p: 'The **ex ante** ratio is the forecast an investor uses to choose a manager. It is normally positive, since nobody would hire a manager they expect to lose. The **ex post** ratio is the record. It can easily be negative: before costs, the ratios of all active managers centre on zero.' },
      { worked: { title: 'Worked example: Kestrel’s forecast information ratio', setup: 'Kestrel is expected to return 10.5% against 9% for the index. Its active return is not correlated with the index, and its active risk is 5%.',
        steps: ['Expected active return: `10.5% − 9% = 1.5%`', '`IR = 1.5% ÷ 5% = **0.30**`', 'Total risk, since the two parts are uncorrelated: `σ_P = √(15² + 5²) = √(250) = **15.811%**`, the figure used in the last section'],
        answer: 'Kestrel is expected to add 0.30% of return for every 1% of active risk.' } },
      { worked: { title: 'Worked example: both ratios from five years of history', setup: 'A different fund returned 13%, −5%, 9.5%, 19% and 1%. Its benchmark returned 10%, −4%, 7%, 15% and 2%. The risk-free rate was 3% every year.',
        steps: [
          'Averages: fund `37.5% ÷ 5 = 7.5%`; benchmark `30% ÷ 5 = 6.0%`',
          'Yearly active returns: 3.0%, −1.0%, 2.5%, 4.0%, −1.0%, with an average of `7.5% ÷ 5 = 1.5%`',
          'Squared gaps from 1.5%: `2.25 + 6.25 + 1.00 + 6.25 + 6.25 = 22.00`',
          'Active risk (divide by `n − 1`): `√(22.00 ÷ 4) = √(5.50) = 2.3452%`',
          '`IR = 1.5 ÷ 2.3452 = **0.6396**`',
          'For the Sharpe ratio, the fund’s squared gaps from 7.5% sum to `30.25 + 156.25 + 4.00 + 132.25 + 42.25 = 365.00`, so `σ_P = √(365 ÷ 4) = 9.5525%`',
          '`SR_P = (7.5 − 3.0) ÷ 9.5525 = **0.4711**`'
        ],
        answer: 'The realised information ratio is 0.64 and the realised Sharpe ratio is 0.47. They use the same returns but answer different questions.' } },
      { trap: 'Active risk is the standard deviation of the yearly differences. It is not the difference between the two standard deviations, and you cannot get it from the fund’s and the benchmark’s risks alone unless you know their correlation.' },
      { h3: 'Turning the active dial up or down' },
      { p: 'Take any fund and double every active weight. Each contribution to value added doubles, and so does the gap from the benchmark every day. Active return and active risk both double, and the information ratio stays where it was. The size of the active positions is called the **aggressiveness** of the strategy.' },
      { p: 'An investor can do this without the manager. Put a share `c` in the fund and `1 − c` in the benchmark. The combined active return is `c × R_A` and the active risk is `c × σ_A`. With `c` below 1, the investor tones the fund down. With `c` above 1, the investor sells the benchmark short to hold more of the fund.' },
      { table: { caption: 'Kestrel combined with its own benchmark', head: ['In Kestrel', 'In the index', 'Active return', 'Active risk', 'IR', 'Total risk', 'Sharpe ratio'], rows: [
        ['0%', '100%', '0%', '0%', 'none', '15.000%', '0.4000'],
        ['50%', '50%', '0.75%', '2.50%', '0.30', '15.207%', '0.4439'],
        ['100%', '0%', '1.50%', '5.00%', '0.30', '15.811%', '0.4743'],
        ['225%', '−125%', '3.375%', '11.25%', '0.30', '18.750%', '0.5000'],
        ['400%', '−300%', '6.00%', '20.00%', '0.30', '25.000%', '0.4800']
      ] } },
      { p: 'The information ratio does not move, but the Sharpe ratio rises and then falls. That is the hinge of this whole topic. The information ratio measures the quality of the active bets. How large to make them is a separate choice, and the next section finds the best one.' },
      { h3: 'The mirror image: cash does change the information ratio' },
      { worked: { title: 'Worked example: 80% Kestrel, 20% cash', setup: 'Find the information ratio of the mix against the index.',
        steps: [
          'Expected return: `0.80 × 10.5% + 0.20 × 3% = 8.4% + 0.6% = 9.0%`',
          'Expected active return: `9.0% − 9.0% = 0%`, so the information ratio is `**0**`',
          'The mix is also now 20% short of the market. Active risk is `√((0.20 × 15)² + (0.80 × 5)²) = √(9 + 16) = 5.0%`'
        ],
        answer: 'Cash drag has eaten the whole 1.5%. The Sharpe ratio is still 0.4743, but the information ratio has gone from 0.30 to zero, because holding cash is itself a bet against the benchmark.' } },
      { fig: { type: 'sides', title: 'What each ratio ignores and what changes it', left: ['Sharpe ratio', ['Excess return over total risk', 'Yardstick: the risk-free rate', 'Unmoved by adding cash or borrowing', 'Changed by mixing with the benchmark']], right: ['Information ratio', ['Active return over active risk', 'Yardstick: the benchmark', 'Unmoved by mixing with the benchmark or scaling active weights', 'Changed by adding cash or borrowing']] } },
      { h3: 'Two special cases' },
      { list: [
        '**Closet index fund:** a fund sold as active that hugs its index. Its Sharpe ratio is close to the benchmark’s. Its active risk is tiny, and its information ratio is often negative because fees drag the active return below zero.',
        '**Market-neutral long-short fund:** its beta is zero and its benchmark is the risk-free rate. Active return is then excess return and active risk is total risk, so the two ratios are the same number.'
      ] },
      { tip: 'Annualise the information ratio as you do the Sharpe ratio. Returns grow with time and risk grows with its square root, so a monthly ratio of 0.10 becomes `0.10 × √(12) = 0.346` a year.' },
      { key: 'The information ratio is active return over active risk; scaling the active weights or mixing with the benchmark leaves it unchanged, while adding cash does not.' }
    ] },

    { id: 'optimal-active-risk', h: 'How much active risk to take, and the best Sharpe ratio on offer', los: [1, 3], blocks: [
      { p: 'The investor’s real aim is the best total portfolio, so the best level of active risk is the one that gives the highest Sharpe ratio. The table above showed that Kestrel’s best mix is somewhere past 100%. Now we find it exactly.' },
      { h3: 'Finding the best level' },
      { p: 'Assume, as before, that active return is not correlated with the benchmark. With an information ratio of `IR`, an active risk of `σ_A` adds `IR × σ_A` to excess return, and total variance is `σ_B² + σ_A²`. So the Sharpe ratio, as a function of active risk, is this.' },
      { formula: 'SR_P = ((R_B − R_F) + IR × σ_A) ÷ √(σ_B² + σ_A²)', name: 'Sharpe ratio for a chosen active risk', vars: [['R_B − R_F', 'the benchmark’s excess return'], ['σ_B', 'the benchmark’s total risk'], ['σ_A', 'active risk, the thing being chosen']] },
      { p: 'A little active risk raises the top line at once but hardly moves the bottom, since 15% and a bit squared is still about 15%. Later, more active risk dominates the bottom line. At the peak the slope is zero, which gives `IR × (σ_B² + σ_A²) = σ_A × ((R_B − R_F) + IR × σ_A)`. The `IR × σ_A²` terms cancel, leaving `σ_A = IR × σ_B² ÷ (R_B − R_F)`. Since `(R_B − R_F) ÷ σ_B` is the benchmark’s Sharpe ratio, this tidies up nicely.' },
      { formula: 'σ_(opt) = (IR ÷ SR_B) × σ_B', name: 'Optimal active risk', vars: [['σ_(opt)', 'the active risk that gives the highest Sharpe ratio'], ['IR', 'the manager’s information ratio'], ['SR_B', 'the benchmark’s Sharpe ratio'], ['σ_B', 'the benchmark’s total risk']] },
      { formula: 'SR_P^2 = SR_B^2 + IR^2', name: 'Highest Sharpe ratio available', vars: [['SR_P', 'Sharpe ratio when active risk is at its best level']], where: 'It holds only at the optimal active risk.' },
      { p: 'Both results make sense. Take more active risk when the manager is good (high `IR`), less when the benchmark is already rewarding (high `SR_B`). And the information ratio is a direct measure of what the manager can add to the client’s final result, however aggressive the fund happens to be today.' },
      { worked: { title: 'Worked example: the best use of Kestrel', setup: '`IR = 0.30`, `SR_B = 0.40`, `σ_B = 15%`. Kestrel’s own active risk is 5%.',
        steps: [
          'Optimal active risk: `(0.30 ÷ 0.40) × 15% = **11.25%**`',
          'Highest Sharpe ratio: `√(0.40² + 0.30²) = √(0.25) = **0.50**`',
          'Kestrel has only 5% of active risk, so hold `11.25% ÷ 5% = 2.25`, that is **225%** in Kestrel and **−125%** in the index',
          'Check the return: excess `6% + 2.25 × 1.5% = 9.375%`',
          'Check the risk: `√(15² + 11.25²) = √(225 + 126.5625) = √(351.5625) = 18.75%`',
          'Sharpe ratio: `9.375% ÷ 18.75% = **0.50**`, as promised'
        ],
        answer: 'The investor should want more than twice Kestrel’s present active risk. Either the manager runs the fund more aggressively, or the investor shorts index futures against a bigger holding.' } },
      { fig: { type: 'line', title: 'Kestrel: the Sharpe ratio peaks at 11.25% of active risk', x: 'Active risk (%)', y: 'Sharpe ratio', yMin: 0.38, xTicks: [0, 5, 10, 15, 20, 25, 30], series: [{ name: 'Sharpe ratio', pts: [[0, 0.4], [1, 0.4191], [2, 0.4361], [3, 0.4511], [4, 0.4638], [5, 0.4743], [6, 0.4828], [7, 0.4893], [8, 0.4941], [9, 0.4973], [10, 0.4992], [11, 0.5], [12, 0.4998], [13, 0.4988], [14, 0.4971], [15, 0.495], [17, 0.4896], [20, 0.48], [25, 0.463], [30, 0.4472]] }], marks: [{ x: 11.25, y: 0.5, label: 'Best: 0.50', below: true }, { x: 5, y: 0.4743, label: 'Kestrel today', below: true }] } },
      { h3: 'When the fund is too aggressive' },
      { p: 'The same arithmetic can point the other way. **Merlin**, another fund on the same index, has an expected active return of 2.0% with an active risk of 10%, so its information ratio is `2.0% ÷ 10% = 0.20`.' },
      { worked: { title: 'Worked example: blending Merlin with the index', setup: 'Find the best mix of Merlin and the index, and its Sharpe ratio.',
        steps: [
          'Optimal active risk: `(0.20 ÷ 0.40) × 15% = **7.5%**`',
          'Share in Merlin: `7.5% ÷ 10% = 75%`, with the other **25%** in the index',
          'Excess return: `6% + 0.75 × 2.0% = 7.5%`',
          'Total risk: `√(15² + 7.5²) = √(281.25) = 16.771%`',
          'Sharpe ratio: `7.5% ÷ 16.771% = **0.4472**`, which matches `√(0.40² + 0.20²)`'
        ],
        answer: 'On its own, Merlin has total risk of `√(15² + 10²) = 18.028%` and a Sharpe ratio of `8% ÷ 18.028% = 0.4438`. Putting a quarter of the money in the index raises it to 0.4472. A fund with skill can still be more aggressive than its skill deserves.' } },
      { h3: 'Then set total risk with cash' },
      { p: 'The best mix with Kestrel has 18.75% of total risk. A client who wants only the index’s 15% puts `15% ÷ 18.75% = 80%` in the mix and 20% in cash. The expected excess return is `0.80 × 9.375% = 7.5%`, against 6% for the index at the same risk. The extra 1.5% is what active management is worth to this client.' },
      { p: 'So there are two dials, turned in order. Active risk is set by skill, through the information ratio, and is the same for every client. Total risk is then set by each client’s own risk aversion, with cash.' },
      { trap: 'The rule `SR_P^2 = SR_B^2 + IR^2` is not the Sharpe ratio of the fund as it stands. Kestrel’s own Sharpe ratio is 0.4743. The 0.50 is available only after active risk has been moved to 11.25%.' },
      { key: 'Optimal active risk is `(IR ÷ SR_B) × σ_B`, and at that level the squared Sharpe ratio equals the benchmark’s squared Sharpe ratio plus the squared information ratio.' }
    ] },

    { id: 'manager-selection', h: 'Using the information ratio to choose a manager', los: [3, 1], blocks: [
      { p: 'The last section has a striking consequence. The best Sharpe ratio a client can reach depends on the manager only through the information ratio. So among managers with the same benchmark, **the one with the highest information ratio is the best choice for every investor**, cautious or bold. The level of active risk can be fixed afterwards.' },
      { p: 'Compare three candidates for the same index mandate. **Pipit** is a very timid fund: 0.50% of expected active return for 1% of active risk. Its own Sharpe ratio is `6.5% ÷ √(15² + 1²) = 6.5% ÷ 15.033% = 0.4324`.' },
      { table: { caption: 'Three funds, one benchmark (Sharpe ratio 0.40, risk 15%)', head: ['', 'Merlin', 'Kestrel', 'Pipit'], rows: [
        ['Expected active return', '2.0%', '1.5%', '0.5%'],
        ['Active risk', '10%', '5%', '1%'],
        ['Information ratio', '0.20', '0.30', '0.50'],
        ['Sharpe ratio of the fund alone', '0.4438', '0.4743', '0.4324'],
        ['Optimal active risk', '7.50%', '11.25%', '18.75%'],
        ['Best Sharpe ratio reachable', '0.4472', '0.5000', '0.6403']
      ] } },
      { p: 'The three possible yardsticks pick three different funds. Merlin has the largest active return, Kestrel the best Sharpe ratio as it stands, and Pipit the best information ratio. Pipit is the right answer in theory: `√(0.40² + 0.50²) = 0.6403`. Its small active return only shows that it takes very small positions.' },
      { p: 'In practice, check that the scaling is possible. Pipit would need `18.75 ÷ 1 = 18.75` times its present active weights, which few investors could do by borrowing. The useful question for Pipit is whether its manager can run the same ideas more aggressively. If no scaling at all is possible and the client can hold at most 100% in a fund, Kestrel at 0.4743 is the best of the three.' },
      { eg: 'A quiet torch with a perfect beam and a bright lamp with a blurry one: if you can turn up the power, buy the better beam. If the switch is glued, you may have to settle for the lamp.' },
      { h3: 'How much history is enough?' },
      { p: 'Clients want a forecast information ratio but can only see the past one, and the past is noisy. A t-statistic for whether the average active return differs from zero is the information ratio times the square root of the number of years.' },
      { formula: 't = IR × √(T)', name: 'Statistical significance of a track record', vars: [['IR', 'realised annual information ratio'], ['T', 'years of history']], where: 'It follows from `t = R_A ÷ (σ_A ÷ √(T))`, the usual test of a mean.' },
      { worked: { title: 'Worked example: is ten years enough for Kestrel?', setup: 'Kestrel’s realised information ratio is 0.30. Use a t-statistic of 2 as the hurdle.',
        steps: ['After 10 years: `0.30 × √(10) = **0.95**`, well short of 2', 'Years needed: `(2 ÷ 0.30)² = **44.4**`'],
        answer: 'A real skill of 0.30 would take more than 44 years to show up beyond reasonable doubt. That is why investors also study the process behind the numbers, and why the fundamental law, which builds the ratio up from its causes, is so useful.' } },
      { p: 'As a rough guide often quoted in the industry, a sustained information ratio of 0.5 before fees is very good, and 1.0 is exceptional. Treat a much higher forecast with suspicion.' },
      { trap: 'Do not choose between managers on expected active return, or on their stand-alone Sharpe ratios, if the investor is free to adjust active risk. The information ratio is the answer the exam wants. The comparison works only for managers with the same benchmark.' },
      { key: 'For a given benchmark, pick the manager with the highest information ratio, then choose the amount of active risk, and only then the amount of cash.' }
    ] },

    { id: 'correlation-triangle', h: 'Three things that must line up: forecasts, weights and outcomes', los: [2], blocks: [
      { p: 'So far the information ratio has been a number handed to us. Now we ask where it comes from. For every security there are three facts: what the manager **forecast** for its active return, how big the **active weight** was, and what the active return **turned out** to be. Value added depends on how closely these three line up across the securities.' },
      { fig: { type: 'flow', title: 'From a forecast to value added', steps: [['Forecast `μ_i`', 'What the manager expects each share to do against the benchmark'], ['Active weight `Δw_i`', 'The transfer coefficient says how faithfully forecasts became weights'], ['Realised `R_(A,i)`', 'The information coefficient says how well forecasts matched outcomes'], ['Value added', 'Large only when the weights lined up with the outcomes']] } },
      { p: 'Picture a triangle with those three facts at its corners. Each side is a correlation between two corners, measured across securities.' },
      { table: { caption: 'The three sides of the triangle', head: ['Side', 'Joins', 'Name', 'Question it answers'], rows: [
        ['Signal quality', 'Forecasts and outcomes', 'Information coefficient, `IC`', 'Were the forecasts any good?'],
        ['Portfolio construction', 'Forecasts and active weights', 'Transfer coefficient, `TC`', 'Did the portfolio act on the forecasts?'],
        ['Result', 'Active weights and outcomes', 'Value added, `Σ Δw_i × R_(A,i)`', 'Did it make money?']
      ] } },
      { p: 'The third side is what the client cares about. The manager controls it only through the other two. Good forecasts that never reach the portfolio earn nothing. A portfolio that follows bad forecasts faithfully earns nothing either.' },
      { h3: 'Measuring the sides fairly' },
      { p: 'Shares differ in how much they bounce around. A 10% forecast for a steady utility is a bold call, and the same 10% for a biotech is a shrug. So each quantity is adjusted for the share’s own active risk, `σ_i`, before the correlation is taken. Returns and forecasts are divided by `σ_i`. Weights are multiplied by it, because a weight times its risk is how much risk the position uses.' },
      { formula: 'IC = corr(R_(A,i) ÷ σ_i, μ_i ÷ σ_i)', name: 'Information coefficient', vars: [['R_(A,i)', 'realised active return on security i'], ['μ_i', 'forecast active return on security i'], ['σ_i', 'active risk of security i']], where: 'Ex ante, it is the correlation the manager expects. Ex post, it is the one that happened.' },
      { formula: 'TC = corr(μ_i ÷ σ_i, Δw_i × σ_i)', name: 'Transfer coefficient', vars: [['Δw_i × σ_i', 'risk-weighted active weight of security i']], where: 'It is 1 when nothing gets in the way, and falls as constraints bend the weights away from the forecasts.' },
      { p: 'An `IC` of 1 would be perfect foresight, 0 is no skill, and a negative figure means the forecasts point the wrong way. In real markets, skilled forecasters live at small numbers: 0.02 to 0.10 is typical, because competition removes anything easy. The chapter shows how such weak signals can still produce a good information ratio.' },
      { eg: 'A cook has a recipe (the forecast), the dish as cooked (the weights) and the diners’ faces (the outcome). `IC` asks whether the recipe suits the diners. `TC` asks whether the cook followed it, or ran out of butter halfway through.' },
      { trap: 'Do not mix up the two correlations. `IC` compares forecasts with outcomes and is about skill. `TC` compares forecasts with weights and is about constraints. A long-only rule lowers `TC`; it does nothing to `IC`.' },
      { key: 'Value added needs forecasts that match outcomes (the information coefficient) and active weights that match forecasts (the transfer coefficient).' }
    ] },

    { id: 'scaling-alphas', h: 'From opinions to forecasts, and from forecasts to weights', los: [2], blocks: [
      { p: 'Analysts usually have rankings and hunches, not neat return forecasts. The first step is to turn views into **scores**: numbers with an average of zero and a standard deviation of one across the securities. A score of +1.5 says "one of our best ideas", 0 says "no opinion", and −1.5 says "one of our worst".' },
      { h3: 'Grinold’s scaling rule' },
      { p: 'A score still has to become a return. Richard Grinold’s rule multiplies three things. The score says how strong the view is. The share’s active risk says how far it can move. The information coefficient shrinks the result for how often such views are right.' },
      { formula: 'μ_i = IC × σ_i × S_i', name: 'Grinold’s rule for forecast active returns', vars: [['μ_i', 'forecast active return of security i'], ['IC', 'expected information coefficient'], ['σ_i', 'active risk of security i'], ['S_i', 'standardised score of security i']] },
      { p: 'The shrinking matters. With an `IC` of 0.05, even a two-sigma idea on a share with 30% of active risk deserves a forecast of only `0.05 × 30% × 2 = 3%`. Unscaled hopes of 30% would drive any optimiser into wild positions.' },
      { p: 'Back to Fellbeck’s five shares. We use a very generous `IC` of 0.20 so the numbers are easy to see with only five shares. The scores below average zero, and their squares add up to `2.25 + 0.25 + 0 + 0.25 + 2.25 = 5`, an average of 1.' },
      { table: { caption: 'Scores and forecasts, with an information coefficient of 0.20', head: ['Share', 'Score `S_i`', 'Active risk `σ_i`', 'Forecast `μ_i`'], rows: [
        ['Arden Foods', '1.5', '25%', '`0.20 × 25% × 1.5 = 7.5%`'],
        ['Bexley Biotech', '0.5', '50%', '`0.20 × 50% × 0.5 = 5.0%`'],
        ['Corrin Rail', '0', '20%', '0%'],
        ['Dunmore Tools', '−0.5', '25%', '`0.20 × 25% × (−0.5) = −2.5%`'],
        ['Eskdale Power', '−1.5', '30%', '`0.20 × 30% × (−1.5) = −9.0%`']
      ] } },
      { p: 'Compare Arden and Bexley. Bexley’s view is three times weaker, yet its forecast is not far behind, because a biotech moves twice as much. Keep that in mind for the weights.' },
      { h3: 'The best weights for a given active risk' },
      { p: 'How big should each position be? Assume the shares’ active returns are uncorrelated with each other. Each position then adds `Δw_i × μ_i` to expected active return and `Δw_i² × σ_i²` to active variance. Choose the weights that maximise expected active return minus a penalty for variance, `Σ Δw_i × μ_i − (λ ÷ 2) × Σ Δw_i² × σ_i²`, where `λ` is the strength of the penalty.' },
      { p: 'For each share, the best weight is where one more unit of weight adds as much return as penalty: `μ_i = λ × Δw_i × σ_i²`. So `Δw_i = μ_i ÷ (λ × σ_i²)`. Position size rises with the forecast and falls with the variance. That is **mean-variance optimal**.' },
      { p: 'Now pick `λ` so that total active risk equals the target. Active variance is `Σ μ_i² ÷ (λ² × σ_i²)`. Put in Grinold’s rule, `μ_i ÷ σ_i = IC × S_i`, and the squared scores add up to the number of shares, `BR`. That leaves `σ_A² = IC² × BR ÷ λ²`, so `λ = IC × √(BR) ÷ σ_A`.' },
      { formula: 'Δw_(opt,i) = (μ_i ÷ σ_i^2) × (σ_A ÷ (IC × √(BR)))', name: 'Optimal active weight', vars: [['Δw_(opt,i)', 'optimal active weight of security i'], ['μ_i ÷ σ_i^2', 'forecast divided by active variance: sets the shape'], ['σ_A', 'target active risk: sets the size'], ['BR', 'breadth, here the number of independent decisions']], where: 'With Grinold’s rule put in, it becomes `(S_i ÷ σ_i) × (σ_A ÷ √(BR))`.' },
      { worked: { title: 'Worked example: Fellbeck’s five active weights', setup: 'Fellbeck targets active risk of 4.4721% (chosen because it is `2% × √(5)`, which keeps the sums tidy). Find all five active weights.',
        steps: [
          'The common factor: `σ_A ÷ (IC × √(BR)) = 0.044721 ÷ (0.20 × √(5)) = 0.044721 ÷ 0.447214 = 0.10`',
          'Arden: `0.075 ÷ 0.25² = 1.20`, times 0.10 gives `**12%**`',
          'Bexley: `0.05 ÷ 0.50² = 0.20`, times 0.10 gives `**2%**`',
          'Corrin: `**0%**`',
          'Dunmore: `−0.025 ÷ 0.25² = −0.40`, times 0.10 gives `**−4%**`',
          'Eskdale: `−0.09 ÷ 0.30² = −1.00`, times 0.10 gives `**−10%**`',
          'They sum to `12% + 2% + 0% − 4% − 10% = 0%`'
        ],
        answer: 'These are exactly the active weights we met at the start of the chapter. Bexley has a healthy 5% forecast but only a 2% overweight, because its variance is four times Arden’s.' } },
      { p: 'The weights summed to zero because the scores were chosen that way. In general an optimiser adds that condition and shifts all the weights a little.' },
      { worked: { title: 'Worked example: checking the active risk and the expected value added', setup: 'Use the weights, forecasts and active risks above.',
        steps: [
          'Risk used by each position, `Δw_i × σ_i`: `0.12 × 25% = 3%`; `0.02 × 50% = 1%`; 0%; `−0.04 × 25% = −1%`; `−0.10 × 30% = −3%`',
          'Active risk: `√(3² + 1² + 0² + 1² + 3²) = √(20) = **4.4721%**`, the target',
          'Expected value added: `0.12 × 7.5% + 0.02 × 5% + 0 + 0.04 × 2.5% + 0.10 × 9% = 0.90% + 0.10% + 0.10% + 0.90% = **2.00%**`',
          'Forecast information ratio: `2.00% ÷ 4.4721% = **0.4472**`'
        ],
        answer: 'The positions use risk in the ratio 3, 1, 0, −1, −3, which is exactly the ratio of the scores 1.5, 0.5, 0, −0.5, −1.5. That is the mark of an unconstrained optimum: its transfer coefficient is 1.' } },
      { tip: 'An optimal portfolio spends risk, not money, in proportion to the strength of each view. If a table gives you scores and active risks, `S_i ÷ σ_i` tells you the relative weights at once.' },
      { trap: 'Do not divide the forecast by the active risk when the formula wants the active variance. Using `μ_i ÷ σ_i` would treat Bexley’s and Arden’s volatility as if it mattered only once; one `σ_i` is already hidden inside the forecast.' },
      { key: 'Scale scores into forecasts with `μ_i = IC × σ_i × S_i`, then size positions by forecast over active variance; the target active risk sets the overall scale.' }
    ] },

    { id: 'basic-law', h: 'The basic fundamental law: skill times the square root of breadth', los: [2, 3], blocks: [
      { p: 'Put the optimal weights into the sum for expected value added and nearly everything cancels. `Σ Δw_i × μ_i` becomes `(σ_A ÷ √(BR)) × IC × Σ S_i²`, and since the squared scores add to `BR`, the answer is `IC × √(BR) × σ_A`. This is the **basic fundamental law of active management**.' },
      { formula: 'E(R_A) = IC × √(BR) × σ_A', name: 'Basic fundamental law: expected value added', vars: [['E(R_A)', 'expected active return of the unconstrained optimal portfolio'], ['IC', 'information coefficient: skill'], ['BR', 'breadth: number of independent decisions a year'], ['σ_A', 'active risk: aggressiveness']] },
      { formula: 'IR_max = IC × √(BR)', name: 'Basic fundamental law: information ratio', vars: [['IR_max', 'information ratio with no constraints; the curriculum marks it with a star']] },
      { p: 'Three words are worth remembering: **skill**, **breadth** and **aggressiveness**. Skill is how good each forecast is. Breadth is how many separate chances the manager has to use it. Aggressiveness is how large the bets are. The first two make the information ratio. The third turns it into return without changing the ratio.' },
      { worked: { title: 'Worked example: the law agrees with the long way round', setup: 'Fellbeck’s five-share portfolio has `IC = 0.20`, `BR = 5` and `σ_A = 4.4721%`.',
        steps: ['`IR_max = 0.20 × √(5) = 0.20 × 2.236068 = **0.4472**`', '`E(R_A) = 0.4472 × 4.4721% = **2.00%**`'],
        answer: 'The same 0.4472 and 2.00% that we found by adding up the five positions. The law is a shortcut, not a separate theory.' } },
      { h3: 'What breadth is' },
      { def: ['Breadth (`BR`)', 'The number of independent active decisions made in a year. For a manager who forecasts N unrelated securities once a year, it is N. If fresh, unrelated forecasts are made each quarter, it is 4 times N.'] },
      { p: '**Independent** is the hard word. Fifty bank shares bought on one view about interest rates are one decision wearing fifty hats. A new forecast each month counts as new only if it does not repeat last month’s. Later we measure how fast breadth shrinks when decisions are related.' },
      { h3: 'Why a square root?' },
      { eg: 'A casino’s edge on one spin of the wheel is tiny. On one spin, luck decides. Over a million spins, the edge builds up in proportion to the number of spins, but the luck, being a mix of wins and losses that partly cancel, grows only with the square root. Edge over luck therefore grows with the square root of the number of bets.' },
      { p: 'Weak skill used often beats strong skill used rarely, but at a slowing rate. To double the information ratio you can double `IC`, or make four times as many independent decisions.' },
      { fig: { type: 'line', title: 'The information ratio grows with the square root of breadth', x: 'Breadth (independent decisions a year)', y: 'Information ratio', xTicks: [0, 100, 200, 300, 400], series: [{ name: 'IC 0.10', pts: [[0, 0], [4, 0.2], [16, 0.4], [36, 0.6], [64, 0.8], [100, 1], [144, 1.2], [196, 1.4], [256, 1.6], [324, 1.8], [400, 2]] }, { name: 'IC 0.05', pts: [[0, 0], [4, 0.1], [16, 0.2], [36, 0.3], [64, 0.4], [100, 0.5], [144, 0.6], [196, 0.7], [256, 0.8], [324, 0.9], [400, 1]] }, { name: 'IC 0.02', pts: [[0, 0], [4, 0.04], [16, 0.08], [36, 0.12], [64, 0.16], [100, 0.2], [144, 0.24], [196, 0.28], [256, 0.32], [324, 0.36], [400, 0.4]] }] } },
      { worked: { title: 'Worked example: the full-sized Kestrel fund, if it had no constraints', setup: 'Kestrel’s research team makes 100 independent forecasts a year with an information coefficient of 0.05. The index has `SR_B = 0.40` and `σ_B = 15%`.',
        steps: [
          '`IR_max = 0.05 × √(100) = 0.05 × 10 = **0.50**`',
          'Optimal active risk: `(0.50 ÷ 0.40) × 15% = **18.75%**`',
          'Expected value added there: `0.50 × 18.75% = 9.375%`',
          'Highest Sharpe ratio: `√(0.40² + 0.50²) = √(0.41) = **0.6403**`'
        ],
        answer: 'Forecasts that are barely better than a coin toss would support a superb fund, if they could be used freely. But we know Kestrel’s information ratio is 0.30, not 0.50. The next section explains the missing 0.20.' } },
      { trap: 'The square root goes on breadth, not on skill. For `IC = 0.05` and `BR = 100`, the answer is 0.50, not `√(5) = 2.24` or `0.05 × 100 = 5`.' },
      { key: 'Without constraints, the information ratio is skill times the square root of breadth, and expected value added is that ratio times active risk.' }
    ] },

    { id: 'transfer-coefficient', h: 'The full law: what constraints cost', los: [2], blocks: [
      { p: 'Real managers cannot simply hold the optimal weights. Clients forbid short selling, cap the size of positions, set limits by sector and country, limit turnover, and exclude certain shares. Each rule pushes the weights away from the forecasts, and the information that is lost on the way never earns anything.' },
      { p: 'The **transfer coefficient** measures how much survives. Start from expected value added, `Σ Δw_i × μ_i`, for any weights at all. Write each term as `(Δw_i × σ_i) × (μ_i ÷ σ_i)`. The second bracket is `IC × S_i`. A sum of products is a correlation times the two spreads, so the sum becomes `TC × IC × √(BR) × σ_A`. The only new thing is `TC`.' },
      { formula: 'E(R_A) = TC × IC × √(BR) × σ_A', name: 'Full fundamental law: expected value added', vars: [['TC', 'transfer coefficient, between −1 and 1'], ['σ_A', 'the active risk actually taken']], where: 'With `TC = 1` it is the basic law.' },
      { formula: 'IR = TC × IC × √(BR)', name: 'Full fundamental law: information ratio', vars: [['IR', 'information ratio of the constrained portfolio']] },
      { worked: { title: 'Worked example: the missing piece of Kestrel', setup: 'Kestrel is long only with strict sector limits. Its transfer coefficient is 0.60. `IC = 0.05`, `BR = 100`, and it runs 5% of active risk.',
        steps: ['`IR = 0.60 × 0.05 × √(100) = 0.60 × 0.50 = **0.30**`', '`E(R_A) = 0.30 × 5% = **1.5%**`'],
        answer: 'This is the 0.30 and the 1.5% used since the start. Two fifths of the research team’s insight is stopped at the door by the fund’s own rules.' } },
      { h3: 'Where a transfer coefficient comes from' },
      { p: 'Return to the five shares. Suppose Fellbeck’s client caps any overweight or underweight at 6 points, and Eskdale is so thinly traded that Fellbeck could sell only 3 points of it. After spreading the leftover weight, the active weights are +6%, +1%, +2%, −6% and −3%, in place of the ideal +12%, +2%, 0%, −4% and −10%.' },
      { table: { caption: 'Constrained weights against the scores', head: ['Share', 'Score `S_i`', 'Active weight', '`Δw_i × σ_i`', 'Score times risk used'], rows: [
        ['Arden Foods', '1.5', '+6%', '1.5%', '2.25'],
        ['Bexley Biotech', '0.5', '+1%', '0.5%', '0.25'],
        ['Corrin Rail', '0', '+2%', '0.4%', '0'],
        ['Dunmore Tools', '−0.5', '−6%', '−1.5%', '0.75'],
        ['Eskdale Power', '−1.5', '−3%', '−0.9%', '1.35'],
        ['Sum', '0', '0%', '0%', '4.60']
      ] } },
      { worked: { title: 'Worked example: calculating the transfer coefficient', setup: 'Both columns, scores and risk used, have a mean of zero, so the correlation is the sum of products over the square root of the two sums of squares. Forecasts are scores times a constant once divided by `σ_i`, so the scores can stand in for them.',
        steps: [
          'Sum of products: `2.25 + 0.25 + 0 + 0.75 + 1.35 = 4.60`',
          'Sum of squared scores: `5`',
          'Sum of squared risk used: `2.25 + 0.25 + 0.16 + 2.25 + 0.81 = 5.72`, so active risk is `√(5.72) = **2.3917%**`',
          '`TC = 4.60 ÷ √(5 × 5.72) = 4.60 ÷ 5.3479 = **0.8602**`',
          'Law: `E(R_A) = 0.8602 × 0.20 × √(5) × 2.3917% = **0.92%**`',
          'Long way: `0.06 × 7.5% + 0.01 × 5% + 0.02 × 0% + 0.06 × 2.5% + 0.03 × 9% = 0.45% + 0.05% + 0 + 0.15% + 0.27% = 0.92%`',
          '`IR = 0.92% ÷ 2.3917% = **0.3847**`, against 0.4472 without constraints'
        ],
        answer: 'The information ratio fell by 14%, exactly the shortfall in the transfer coefficient. The full law matches the sum over shares, whatever the weights are.' } },
      { h3: 'Shape, not size' },
      { p: 'If all five ideal weights were simply halved, the transfer coefficient would stay at 1. Active risk and value added would halve and the information ratio would not move. `TC` falls only when the **pattern** of weights is bent: here, too little in Eskdale and Arden, too much in Dunmore, and a stray position in Corrin about which Fellbeck had no view.' },
      { p: 'The long-only rule bends the pattern most. The smallest shares in an index may weigh 0.05%. The most a long-only manager can do with a terrible 0.05% share is to own none of it, an underweight of 0.05%. The dislike cannot be expressed, and that also leaves less cash to pay for overweights. In practice, transfer coefficients of constrained funds commonly fall somewhere between 0.2 and 0.8, while lightly constrained long-short funds can approach 1.' },
      { trap: 'A constraint changes `TC`, and often `σ_A`. It does not change `IC` or `BR`: the research is as good, and as broad, as before. In a vignette, sort each fact into one of the four letters before calculating.' },
      { key: 'The full law is `IR = TC × IC × √(BR)`; constraints lower the transfer coefficient, and the information ratio falls in the same proportion.' }
    ] },

    { id: 'constrained-optimal-risk', h: 'Optimal active risk when there are constraints', los: [2, 3], blocks: [
      { p: 'Constraints reduce the information ratio, and we already know that a lower ratio calls for less active risk. So replace the information ratio in the earlier rules with its constrained version, `TC × IR_max`.' },
      { formula: 'σ_(opt) = TC × (IR_max ÷ SR_B) × σ_B', name: 'Optimal active risk with constraints', vars: [['TC', 'transfer coefficient'], ['IR_max', 'unconstrained information ratio, `IC × √(BR)`'], ['SR_B', 'benchmark Sharpe ratio'], ['σ_B', 'benchmark risk']] },
      { formula: 'SR_P^2 = SR_B^2 + TC^2 × IR_max^2', name: 'Highest Sharpe ratio with constraints', vars: [['SR_P', 'Sharpe ratio at the constrained optimal active risk']] },
      { worked: { title: 'Worked example: Kestrel under three sets of rules', setup: '`IC = 0.05`, `BR = 100`, `SR_B = 0.40`, `σ_B = 15%`. Compare transfer coefficients of 1, 0.60 and 0.30.',
        steps: [
          '`TC = 1`: `σ_(opt) = (0.50 ÷ 0.40) × 15% = 18.75%`; `SR_P = √(0.16 + 0.25) = **0.6403**`',
          '`TC = 0.60`: `σ_(opt) = 0.60 × 18.75% = **11.25%**`; `SR_P = √(0.16 + 0.36 × 0.25) = √(0.25) = **0.50**`',
          '`TC = 0.30`: `σ_(opt) = 0.30 × 18.75% = **5.625%**`; `SR_P = √(0.16 + 0.09 × 0.25) = √(0.1825) = **0.4272**`'
        ],
        answer: 'Constraints hurt twice. Each unit of active risk earns less, and because it earns less, the investor should also take fewer units.' } },
      { fig: { type: 'bars', title: 'Highest Sharpe ratio reachable with the same research team', unit: '', dp: 4, items: [['Index alone', 0.4], ['Kestrel, TC 0.30', 0.4272], ['Kestrel, TC 0.60', 0.5], ['Kestrel, TC 1.00', 0.6403]] } },
      { p: 'The middle line repeats the answer we found by blending the fund with its index. At 11.25% of active risk the expected value added is `0.30 × 11.25% = 3.375%`, the same as `2.25 × 1.5%`. It does not matter whether the manager or the investor turns the dial, as long as turning it does not make the constraints bite harder.' },
      { p: 'That last condition matters. A long-only manager who raises active risk hits the zero-weight floor on more and more shares, so the transfer coefficient falls as active risk rises. Going from 5% to 11.25% inside a long-only fund would cost some of the 0.60. Shorting the index outside the fund would not.' },
      { trap: 'Two easy slips: forgetting to square `TC` in the Sharpe ratio formula, and applying `TC` twice by multiplying an information ratio that already includes it. If a question gives you "the fund’s information ratio", it is normally the constrained one already.' },
      { key: 'With constraints, optimal active risk is scaled down by `TC`, and the gain in the squared Sharpe ratio is scaled down by `TC²`.' }
    ] },

    { id: 'ex-post', h: 'After the year is over: expected and realised value added', los: [2], blocks: [
      { p: 'Everything so far was a forecast. In any one year the forecasts may work better or worse than usual. Call the correlation that really happened the **realised information coefficient**, `IC_R`. Its long-run average is `IC`, but it bounces around from year to year.' },
      { p: 'Once you know `IC_R`, you know what value added the portfolio should have earned, given how well the forecasts worked. Just put it into the law in place of `IC`.' },
      { formula: 'E(R_A given IC_R) = TC × IC_R × √(BR) × σ_A', tex: 'E(R_A \\mid IC_R) = TC \\times IC_R \\times \\sqrt{BR} \\times \\sigma_A', name: 'Value added expected, given how the forecasts turned out', vars: [['IC_R', 'realised information coefficient for the period']] },
      { formula: 'R_A = TC × IC_R × √(BR) × σ_A + Noise', name: 'Realised value added', vars: [['Noise', 'the part caused by constraints and by luck outside the forecasts']], where: 'If `TC = 1`, the portfolio follows the forecasts exactly and noise is close to zero.' },
      { worked: { title: 'Worked example: the five unconstrained shares', setup: 'Fellbeck’s ideal portfolio earned 3.00%, against 2.00% expected. Why? Use the active returns from the start of the chapter: 36%, −14%, −12%, −34% and 24%.',
        steps: [
          'Divide by active risk: `36 ÷ 25 = 1.44`; `−14 ÷ 50 = −0.28`; `−12 ÷ 20 = −0.60`; `−34 ÷ 25 = −1.36`; `24 ÷ 30 = 0.80`. These average zero, with a standard deviation of 1.00',
          'Multiply by the scores: `1.44 × 1.5 = 2.16`; `−0.28 × 0.5 = −0.14`; 0; `−1.36 × (−0.5) = 0.68`; `0.80 × (−1.5) = −1.20`',
          'Add: `2.16 − 0.14 + 0 + 0.68 − 1.20 = 1.50`',
          'Both columns have a mean of zero and a standard deviation of 1, so the correlation is just the average product: `IC_R = 1.50 ÷ 5 = **0.30**`',
          'Law: `R_A = 1 × 0.30 × √(5) × 4.4721% = 0.30 × 10% = **3.00%**`'
        ],
        answer: 'The forecasts worked better than usual this year, 0.30 against an expected 0.20. That alone explains the extra 1.00%, with nothing left for noise, because the transfer coefficient was 1.' } },
      { worked: { title: 'Worked example: the same year with the constrained weights', setup: 'The constrained portfolio held active weights of +6%, +1%, +2%, −6% and −3%, with `TC = 0.8602` and active risk of 2.3917%.',
        steps: [
          'Expected, given `IC_R`: `0.8602 × 0.30 × √(5) × 2.3917% = **1.38%**`',
          'Actual: `0.06 × 36% + 0.01 × (−14%) + 0.02 × (−12%) + (−0.06) × (−34%) + (−0.03) × 24%`',
          'That is `2.16% − 0.14% − 0.24% + 2.04% − 0.72% = **3.10%**`',
          'Noise: `3.10% − 1.38% = **1.72%**`'
        ],
        answer: 'More than half the result was luck. The constraints forced Fellbeck to hold less of its bad idea about Eskdale and more of its good one about Dunmore. Next year they could just as easily hurt.' } },
      { h3: 'How much of the result does skill explain?' },
      { p: 'Over many years, value added varies for two reasons: the forecasts work better in some years than others, and constraints add noise. The share of the variance that comes from the first is the square of the transfer coefficient.' },
      { formula: 'Share of variance from IC_R = TC^2; Share from noise = 1 − TC^2', tex: '\\text{Share of variance from } IC_R = TC^2, \\qquad \\text{Share from noise} = 1 - TC^2', name: 'Splitting the variance of value added', vars: [['TC^2', 'part explained by how well the forecasts worked'], ['1 − TC^2', 'part explained by constraint noise']] },
      { p: 'Here is why. With `BR` independent decisions, a correlation measured across them has a sampling standard deviation of about `1 ÷ √(BR)`. So the term `TC × IC_R × √(BR) × σ_A` has a standard deviation of about `TC × σ_A` and a variance of `TC² × σ_A²`. The whole variance is `σ_A²`, so the share is `TC²`.' },
      { worked: { title: 'Worked example: reading two of Kestrel’s years', setup: '`TC = 0.60`, `BR = 100`, `σ_A = 5%`, and an expected `IC` of 0.05, so 1.5% is expected in a normal year. In year 1, `IC_R` was 0.08 and value added was 1.9%. In year 2, `IC_R` was −0.02 and value added was 1.0%.',
        steps: [
          'Year 1, expected given `IC_R`: `0.60 × 0.08 × 10 × 5% = **2.4%**`, so noise was `1.9% − 2.4% = **−0.5%**`',
          'Year 2, expected given `IC_R`: `0.60 × (−0.02) × 10 × 5% = **−0.6%**`, so noise was `1.0% − (−0.6%) = **1.6%**`',
          'Share of variance explained by the forecasts: `0.60² = **36%**`, leaving **64%** for noise',
          'In risk terms: `0.60 × 5% = 3%` comes from forecast success and `√(1 − 0.36) × 5% = 4%` from noise, and `√(3² + 4²) = 5%`'
        ],
        answer: 'In year 1 the forecasts were excellent and the result a little disappointing. In year 2 the forecasts failed and the fund still beat its index. Paying a bonus on value added alone would have rewarded luck.' } },
      { p: 'For a heavily constrained fund, then, the results are a poor guide to the quality of the research, in either direction. If you want to judge the analysts, look at the realised information coefficient. If you want to judge the portfolio rules, look at the transfer coefficient.' },
      { trap: 'The share of variance explained is `TC²`, not `TC`. A fund with a transfer coefficient of 0.60 owes only 36% of the variation in its results to how well its forecasts worked.' },
      { key: 'Given the realised information coefficient, expected value added is `TC × IC_R × √(BR) × σ_A`; the rest is noise, and `TC²` is the share of variance that forecast success explains.' }
    ] },

    { id: 'global-equity', h: 'The law at work: a global equity portfolio', los: [2, 4], blocks: [
      { p: 'The law does not care what the "securities" are. They can be countries, sectors, currencies or shares. Here the securities are four regional equity markets, and the benchmark is a global index. All returns are measured in one currency, so the active return of a region is its return minus the global index’s.' },
      { p: 'The process has five steps. First, estimate each region’s active risk and turn views into scores. Second, scale scores into forecasts. Third, find the ideal weights for the target active risk. Fourth, apply the client’s rules. Fifth, compare the ideal with the real portfolio through the transfer coefficient.' },
      { table: { caption: 'Regional views, `IC = 0.10`, target active risk 4%', head: ['Region', 'Benchmark weight', 'Score', 'Active risk', 'Forecast `μ_i`', 'Ideal active weight'], rows: [
        ['Japan', '15%', '1.4', '14.0%', '1.96%', '+20%'],
        ['Europe', '20%', '0.2', '10.0%', '0.20%', '+4%'],
        ['North America', '60%', '−0.2', '5.0%', '−0.10%', '−8%'],
        ['Emerging Asia', '5%', '−1.4', '17.5%', '−2.45%', '−16%']
      ] } },
      { p: 'Notice North America’s small active risk. It is 60% of the index, so it can never move far from the index: it largely **is** the index. That is why a weak score still gives a fairly large active weight there. The figures are active risks, not total risks.' },
      { worked: { title: 'Worked example: ideal weights and the unconstrained result', setup: 'The four squared scores sum to `1.96 + 0.04 + 0.04 + 1.96 = 4`, so breadth is 4 for one round of yearly forecasts. Active returns are taken as uncorrelated.',
        steps: [
          'Japan’s forecast: `0.10 × 14% × 1.4 = 1.96%`; the others follow the same way',
          'Weight rule in score form: `Δw_i = (S_i ÷ σ_i) × (σ_A ÷ √(BR))`, and `σ_A ÷ √(BR) = 0.04 ÷ 2 = 0.02`',
          'Japan: `(1.4 ÷ 0.14) × 0.02 = 10 × 0.02 = 20%`',
          'Europe: `(0.2 ÷ 0.10) × 0.02 = 4%`; North America: `(−0.2 ÷ 0.05) × 0.02 = −8%`; Emerging Asia: `(−1.4 ÷ 0.175) × 0.02 = −16%`',
          '`IR_max = 0.10 × √(4) = **0.20**`',
          'Expected value added: `0.20 × 4% = **0.80%**`'
        ],
        answer: 'The plan needs Emerging Asia at `5% − 16% = −11%`. A long-only client cannot allow that.' } },
      { worked: { title: 'Worked example: the long-only portfolio', setup: 'Emerging Asia can fall only to zero, an active weight of −5%. The manager settles on Japan +9%, Europe +4%, North America −8% and Emerging Asia −5%.',
        steps: [
          'Risk used: `9% × 0.14 = 1.26%`; `4% × 0.10 = 0.40%`; `−8% × 0.05 = −0.40%`; `−5% × 0.175 = −0.875%`',
          'Active risk: `√(1.26² + 0.40² + 0.40² + 0.875²) = √(2.6732) = **1.635%**`',
          'Sum of score times risk used: `1.764 + 0.080 + 0.080 + 1.225 = 3.149`',
          '`TC = 3.149 ÷ (√(4) × 1.635) = **0.963**`',
          'Expected value added: `0.963 × 0.20 × 1.635% = **0.315%**`',
          'Long way: `0.09 × 1.96% + 0.04 × 0.20% + 0.08 × 0.10% + 0.05 × 2.45% = 0.315%`'
        ],
        answer: 'The transfer coefficient stayed high, because the pattern of the bets survived. What was lost was size: active risk fell from 4% to 1.6%, and the value added with it. (The risk column does not average exactly zero here, so we use the sum of products directly, which is what makes the law match the long way.)' } },
      { h3: 'More decisions: time and depth' },
      { p: 'An information ratio of 0.19 is modest, because four decisions a year is very little breadth. There are two ways to add more. The manager can make fresh regional forecasts each quarter. If they really are new, breadth becomes `4 × 4 = 16`, and the unconstrained ratio doubles to `0.10 × √(16) = 0.40`.' },
      { p: 'Or the manager can go deeper and pick shares inside the regions. Suppose the team scores 400 shares with a lower information coefficient of 0.03, because it knows each one less well, and a transfer coefficient of 0.50 under long-only rules. The ratio is `0.50 × 0.03 × √(400) = 0.50 × 0.60 = 0.30`. That beats the yearly regional bets, despite much weaker forecasts and much tighter constraints.' },
      { h3: 'When active returns are correlated' },
      { p: 'Regions do move together. Japan and Emerging Asia often beat or lag the global index in the same years. Real optimisers therefore use the full matrix of correlations between active returns. The ideal weights change, and the simple formula becomes an approximation. Overweighting one of two closely linked markets and underweighting the other then uses less risk than our sums suggest.' },
      { trap: 'Use each region’s active risk, relative to the benchmark, in Grinold’s rule and in the weights. Vignettes often give the total volatility in the next column. North America might have 16% of total risk but only 5% of active risk.' },
      { key: 'For any set of assets: score, scale, weight, constrain, then compare ideal and actual weights; with few assets, breadth is the bottleneck.' }
    ] },

    { id: 'fixed-income', h: 'The law at work: timing credit quality and duration', los: [2, 4], blocks: [
      { p: 'Bond managers often make one yes-or-no call at a time. Will lower-quality bonds beat higher-quality ones this quarter? Will yields rise or fall this month? With a two-way call, the information coefficient has a lovely simple form.' },
      { formula: 'IC = 2p − 1', name: 'Information coefficient of an up-or-down call', vars: [['p', 'probability that the call is right']], where: 'It is the share of right calls minus the share of wrong calls.' },
      { p: 'A manager who is right half the time has `IC = 0`. One who is always right has `IC = 1`. Being right 55% of the time gives `0.55 − 0.45 = 0.10`. It works like a correlation because both the forecast and the outcome are taken as +1 or −1, and their average product is right calls minus wrong calls.' },
      { h3: 'Timing credit quality' },
      { worked: { title: 'Worked example: high yield against investment grade', setup: 'A manager’s benchmark mixes investment-grade and high-yield bonds. Each quarter the manager moves 25% of the fund towards the class expected to win, and is right 55% of the time. The return gap between the classes has a standard deviation of 3% a quarter and is taken to be either +3% or −3%.',
        steps: [
          '`IC = 2 × 0.55 − 1 = **0.10**`, and `BR = 4` calls a year',
          '`IR = 0.10 × √(4) = **0.20**`',
          'Yearly risk of the gap: `3% × √(4) = 6%`, so active risk is `0.25 × 6% = **1.5%**`',
          'Law: `E(R_A) = 0.20 × 1.5% = **0.30%**` a year',
          'Long way, one quarter: `0.25 × (0.55 × 3% − 0.45 × 3%) = 0.25 × 0.30% = 0.075%`',
          'Four quarters: `4 × 0.075% = 0.30%`'
        ],
        answer: 'The two routes agree. If the client is happy with more risk, moving 50% instead of 25% doubles both the active risk and the value added, and leaves the ratio at 0.20.' } },
      { h3: 'Timing duration' },
      { p: 'A **duration** bet works the same way. The manager runs the portfolio with longer duration than the benchmark when a fall in yields is expected, and shorter when a rise is expected. For a small parallel move, active return is close to minus the duration gap times the change in yield.' },
      { worked: { title: 'Worked example: monthly calls on the direction of yields', setup: 'Each month a manager sets duration one year above or one year below the benchmark. The calls are right 54% of the time. Yields have a volatility of 1.00% a year, or `1.00% ÷ √(12) = 0.28868%` a month, and we take each month’s move as up or down by that amount.',
        steps: [
          '`IC = 2 × 0.54 − 1 = **0.08**`, and `BR = 12`',
          '`IR = 0.08 × √(12) = **0.2771**`',
          'Active risk: a duration gap of 1 times yearly yield volatility of 1.00% is `**1.00%**`',
          'Law: `E(R_A) = 0.2771 × 1.00% = **0.2771%**` a year',
          'Long way: each month `1 × (0.54 − 0.46) × 0.28868% = 0.023094%`, and `12 × 0.023094% = 0.2771%`'
        ],
        answer: 'Slightly weaker skill than the credit manager’s, but three times the number of calls, gives a better information ratio.' } },
      { h3: 'Putting two independent strategies together' },
      { p: 'If the credit calls and the duration calls are unrelated, a fund that runs both gets the benefit of both. When each is given the risk its ratio deserves, the squared information ratios add, just as they did for the benchmark and the active portfolio in the Sharpe ratio rule.' },
      { formula: 'IR^2 = IR_1^2 + IR_2^2', name: 'Two unrelated strategies combined at their best weights', vars: [['IR_1, IR_2', 'information ratios of the separate strategies']], where: 'It requires active returns that are not correlated.' },
      { worked: { title: 'Worked example: credit and duration together', setup: 'Combine the two strategies above.',
        steps: ['Squares: `0.20² = 0.0400` and `0.08² × 12 = 0.0768`', '`IR = √(0.0400 + 0.0768) = √(0.1168) = **0.3418**`'],
        answer: 'Two mediocre timing strategies make one respectable fund. If, however, both calls came from a single view about the economy, they would be closely related and the gain would mostly vanish.' } },
      { trap: 'A manager who reviews the duration position monthly but changes it once a year does not have a breadth of 12. If the same view is carried from month to month, the number of independent decisions is nearer to one or two.' },
      { key: 'For up-or-down calls, `IC = 2p − 1`; bond timing strategies usually have small breadth, so they need either better skill or combination with other independent calls.' }
    ] },

    { id: 'timing-vs-selection', h: 'Market timing against security selection, and judging a change of strategy', los: [4, 2], blocks: [
      { p: 'A **market timer** makes one big decision again and again: more or less of the market. A **security selector** makes many small decisions at once. The law lets us compare them on equal terms by asking how good each must be to reach the same information ratio.' },
      { worked: { title: 'Worked example: skill needed for an information ratio of 0.50', setup: 'Assume no constraints. A timer makes 4 independent calls a year. A selector makes 100 independent forecasts each quarter, 400 a year.',
        steps: [
          'Rearrange the law: `IC = IR ÷ √(BR)`',
          'Timer: `0.50 ÷ √(4) = **0.25**`',
          'Selector: `0.50 ÷ √(400) = **0.025**`',
          'As a hit rate, using `p = (1 + IC) ÷ 2`: timer `(1 + 0.25) ÷ 2 = **62.5%**`; selector `(1 + 0.025) ÷ 2 = **51.25%**`'
        ],
        answer: 'The timer must be right five times out of eight on one of the most studied questions in finance. The selector needs to be right only a little more often than a coin, but on 400 separate questions.' } },
      { fig: { type: 'bars', title: 'Hit rate needed for an information ratio of 0.50', unit: '%', dp: 2, items: [['4 calls a year', 62.5], ['12 calls a year', 57.22], ['100 calls a year', 52.5], ['400 calls a year', 51.25]], note: 'With 12 calls, `IC = 0.50 ÷ √(12) = 0.1443`, which is a hit rate of 57.22%.' } },
      { p: 'This does not make timing foolish. It makes it demanding. A timer’s lack of breadth has to be made up by real insight. Selection has its own weak points: it costs more in research and trading, its hundreds of forecasts are rarely independent, and long-only rules lower its transfer coefficient. Timing with futures can have a transfer coefficient close to 1.' },
      { p: 'Many funds do both. If the timing and selection decisions are unrelated, their squared information ratios add. A timer at 0.20 and a selector at 0.40 combine to `√(0.04 + 0.16) = 0.4472`.' },
      { h3: 'Would this change help?' },
      { p: 'The law is at its best when a manager proposes a change. Ask which letter moves, and what happens to the others. Kestrel starts at `IC = 0.05`, `BR = 100`, `TC = 0.60`, so its ratio is 0.30.' },
      { table: { caption: 'Five proposals for Kestrel', head: ['Proposal', '`TC`', '`IC`', '`BR`', '`IR`', 'Verdict'], rows: [
        ['Today', '0.60', '0.050', '100', '0.3000', 'Starting point'],
        ['Cover 200 shares, a little less deeply', '0.60', '0.040', '200', '0.3394', 'Helps'],
        ['Specialise in the 50 best-known shares', '0.60', '0.065', '50', '0.2758', 'Hurts'],
        ['Let the fund sell short', '0.80', '0.050', '100', '0.4000', 'Helps most'],
        ['Forecast twice a year, repeating most views', '0.60', '0.050', 'about 100', '0.3000', 'No gain, more trading'],
        ['Double every active weight', '0.60', '0.050', '100', '0.3000', 'More risk, same ratio']
      ] } },
      { worked: { title: 'Worked example: wider or deeper?', setup: 'Check the second and third rows, and find how much skill the specialist version would need to break even.',
        steps: [
          'Wider: `0.60 × 0.04 × √(200) = 0.60 × 0.04 × 14.1421 = **0.3394**`',
          'Deeper: `0.60 × 0.065 × √(50) = 0.60 × 0.065 × 7.0711 = **0.2758**`',
          'Break-even for 50 shares: `0.60 × IC × 7.0711 = 0.30`, so `IC = 0.30 ÷ 4.2426 = **0.0707**`'
        ],
        answer: 'Halving breadth needs skill to rise by a factor of `√(2)`, or 41%, from 0.05 to 0.0707. The specialist plan offers only 30% more skill, so it falls short.' } },
      { tip: 'For a quick verdict, square everything. Multiplying breadth by a number is worth the same as multiplying `IC` or `TC` by the square root of that number.' },
      { trap: 'Doubling the active weights raises expected value added, so it looks like an improvement. It is not: the information ratio is unchanged. It helps the client only if active risk was below the optimal level to begin with.' },
      { key: 'Judge any strategy, or change of strategy, by its effect on `TC × IC × √(BR)`: timing has few calls and needs high skill, selection has many and can live with little.' }
    ] },

    { id: 'limits', h: 'Strengths and limits of the law in practice', los: [5], blocks: [
      { p: 'The law’s great strength is clarity. It separates skill, breadth, constraints and aggressiveness, so each can be argued about on its own. It works for any asset class. It sets sensible expectations before money is committed, and it explains results afterwards. But its output is only as good as three uncertain inputs.' },
      { h3: 'The information coefficient is a guess' },
      { p: 'Managers tend to overrate their own skill, and a small error matters. Nobody can observe the true `IC`; it is estimated from past forecasts, in markets that keep changing. It also differs between groups of securities and over time. A model may work well for small industrial firms and not at all for banks.' },
      { worked: { title: 'Worked example: the price of overconfidence', setup: 'Kestrel’s team believes `IC = 0.05` and the client therefore runs active risk of 11.25%. The true figure is 0.03. `TC = 0.60`, `BR = 100`, benchmark excess return 6% and risk 15%.',
        steps: [
          'True ratio: `0.60 × 0.03 × 10 = **0.18**`, not 0.30',
          'Sharpe ratio actually reached: `(6% + 0.18 × 11.25%) ÷ 18.75% = 8.025% ÷ 18.75% = **0.428**`, not 0.50',
          'Active risk that would have been right: `(0.18 ÷ 0.40) × 15% = **6.75%**`, with a Sharpe ratio of `√(0.16 + 0.0324) = **0.439**`',
          'If the true `IC` is zero, the Sharpe ratio is `6% ÷ 18.75% = **0.32**`, well below the 0.40 of the index'
        ],
        answer: 'Overestimated skill does damage twice: the return does not come, and the extra risk was taken for nothing. Sensible investors shrink the estimate and take less active risk than the formula suggests.' } },
      { p: 'There is a second effect. If skill itself comes and goes, value added swings more than the forecast active risk says it should. Realised active risk is then higher, and the realised information ratio lower, than the law predicts from the average `IC`.' },
      { h3: 'Decisions are rarely independent' },
      { p: 'Breadth counts independent decisions, but shares in one industry respond to the same news, and forecasts often come from the same model. A value model that likes 60 cheap shares is largely making one bet: that cheap shares will win. When every pair of decisions has the same correlation, there is a simple correction.' },
      { formula: 'BR = N ÷ (1 + (N − 1) × ρ)', name: 'Effective breadth with related decisions', vars: [['N', 'number of decisions counted'], ['ρ', 'correlation between each pair of decisions']], where: 'With `ρ = 0`, breadth is N. With `ρ = 1`, breadth is 1.' },
      { worked: { title: 'Worked example: Kestrel’s 100 shares, honestly counted', setup: 'Suppose the active returns behind Kestrel’s 100 decisions have a pairwise correlation of just 0.05.',
        steps: [
          '`BR = 100 ÷ (1 + 99 × 0.05) = 100 ÷ 5.95 = **16.81**`',
          '`IR = 0.60 × 0.05 × √(16.81) = 0.03 × 4.0996 = **0.123**`',
          'Now cover 1,000 shares at the same correlation: `1,000 ÷ (1 + 999 × 0.05) = 1,000 ÷ 50.95 = **19.63**`'
        ],
        answer: 'A tiny correlation has cut breadth from 100 to about 17 and the information ratio from 0.30 to 0.12. Ten times more shares adds fewer than 3 effective decisions.' } },
      { p: 'However many names you add, effective breadth can never pass `1 ÷ ρ`. At a correlation of 0.05 the ceiling is 20. At 0.20 it is 5. The way to more breadth is not a longer list but different kinds of decision: another signal, another asset class, another horizon.' },
      { fig: { type: 'line', title: 'Effective breadth levels off when decisions are related', x: 'Number of decisions counted', y: 'Effective breadth', xTicks: [1, 50, 100, 150, 200], series: [{ name: 'Correlation 0.02', pts: [[1, 1], [10, 8.47], [25, 16.89], [50, 25.25], [100, 33.56], [150, 37.69], [200, 40.16]] }, { name: 'Correlation 0.05', pts: [[1, 1], [10, 6.9], [25, 11.36], [50, 14.49], [100, 16.81], [150, 17.75], [200, 18.26]] }, { name: 'Correlation 0.20', pts: [[1, 1], [10, 3.57], [25, 4.31], [50, 4.63], [100, 4.81], [150, 4.87], [200, 4.9]] }], note: 'The three curves head for ceilings of 50, 20 and 5.' } },
      { p: 'The same problem appears over time. Doubling the number of rebalancing dates doubles breadth only if each new forecast is fresh. If a signal takes a year to change, monthly rebalancing makes 12 trades and one decision. Hedging strategies show the opposite: with two bonds that move almost together, a bet on the gap between them carries little risk, so the number of securities understates what can be done.' },
      { h3: 'What the law leaves out' },
      { list: [
        '**Costs:** higher breadth usually means more trading, research and staff. The law counts none of it, so compare ratios after costs.',
        '**Constraints that change with size:** `TC` falls as active risk rises in a long-only fund, so the law is not a straight line for real funds.',
        '**Capacity:** a signal that works on small positions may fade as the fund grows and moves prices against itself.',
        '**Its framework:** it assumes mean-variance investors, forecasts scaled the same way for every security, and active return unrelated to the benchmark.'
      ] },
      { p: 'Careful managers reduce the independence problem by first removing shared drivers. They forecast the part of each share’s return left over after market, industry and style effects, which is much less correlated across shares. The chapter on multifactor models shows how those effects are measured.' },
      { eg: 'Asking 50 friends which film to see feels like 50 opinions. If all of them read the same review, you have asked one person.' },
      { trap: 'A vignette may boast of "5,000 forecasts a year". Before plugging 5,000 into the law, look for the sentence that says they come from one model, one industry or one slow-moving signal. The right comment is that breadth, and so the information ratio, is overstated.' },
      { key: 'The law is an excellent way to think, but its forecasts depend on an uncertain information coefficient and on decisions that are rarely as independent as their number suggests.' }
    ] }
  ],
  recap: [
    'Value added is portfolio return minus benchmark return, and equals the sum of active weight times active return.',
    'Active weights always sum to zero, so an underweight in something that lags adds value just as an overweight in a winner does.',
    'Value added splits into allocation (active class weight times class benchmark return) and selection (portfolio class weight times active return within the class).',
    'The Sharpe ratio is not changed by cash or borrowing; the information ratio is not changed by scaling active weights or mixing with the benchmark.',
    'Optimal active risk is the information ratio over the benchmark’s Sharpe ratio, times benchmark risk.',
    'At the optimal active risk, the squared Sharpe ratio is the benchmark’s squared Sharpe ratio plus the squared information ratio.',
    'For a given benchmark, the manager with the highest information ratio is the best choice for every investor who can adjust active risk.',
    'Forecasts should be scaled as information coefficient times active risk times score, and optimal weights are proportional to forecast over active variance.',
    'The basic law says the information ratio is skill times the square root of breadth.',
    'The full law multiplies by the transfer coefficient, which measures how faithfully constrained weights follow the forecasts.',
    'Constraints lower both the reward for active risk and the best amount of it.',
    'After the fact, expected value added uses the realised information coefficient; the squared transfer coefficient is the share of variance it explains.',
    'Market timing has low breadth and needs high skill; security selection has high breadth and can live with little skill per decision.',
    'The law’s weak points are an uncertain information coefficient and decisions that are not independent, which can shrink breadth dramatically.'
  ],
  formulas: [
    ['Active return', 'R_A = R_P − R_B'],
    ['Active return from weights', 'R_A = Σ_(i=1)^N Δw_i × R_(A,i)'],
    ['Alpha', 'α_P = (R_P − R_F) − β_P × (R_B − R_F)'],
    ['Allocation plus selection', 'R_A = Σ_(j=1)^M Δw_j × R_(B,j) + Σ_(j=1)^M w_(P,j) × R_(A,j)'],
    ['Sharpe ratio', 'SR_P = (R_P − R_F) ÷ σ_P'],
    ['Information ratio', 'IR = R_A ÷ σ_A'],
    ['Significance of a record', 't = IR × √(T)'],
    ['Optimal active risk', 'σ_(opt) = (IR ÷ SR_B) × σ_B'],
    ['Highest Sharpe ratio', 'SR_P^2 = SR_B^2 + IR^2'],
    ['Total risk, active return unrelated to benchmark', 'σ_P^2 = σ_B^2 + σ_A^2'],
    ['Information coefficient', 'IC = corr(R_(A,i) ÷ σ_i, μ_i ÷ σ_i)'],
    ['Transfer coefficient', 'TC = corr(μ_i ÷ σ_i, Δw_i × σ_i)'],
    ['Grinold’s rule', 'μ_i = IC × σ_i × S_i'],
    ['Optimal active weight', 'Δw_(opt,i) = (μ_i ÷ σ_i^2) × (σ_A ÷ (IC × √(BR)))'],
    ['Basic fundamental law', 'IR_max = IC × √(BR)'],
    ['Full fundamental law', 'E(R_A) = TC × IC × √(BR) × σ_A'],
    ['Optimal active risk, constrained', 'σ_(opt) = TC × (IR_max ÷ SR_B) × σ_B'],
    ['Highest Sharpe ratio, constrained', 'SR_P^2 = SR_B^2 + TC^2 × IR_max^2'],
    ['Realised value added', 'R_A = TC × IC_R × √(BR) × σ_A + Noise'],
    ['Up-or-down calls', 'IC = 2p − 1'],
    ['Effective breadth', 'BR = N ÷ (1 + (N − 1) × ρ)']
  ],
  glossary: [
    ['Active management', 'Holding a portfolio that differs from the benchmark on purpose, in the hope of a higher return for the risk.'],
    ['Active return (value added)', 'Portfolio return minus benchmark return.'],
    ['Active risk', 'The standard deviation of active return, also called tracking error or tracking risk.'],
    ['Active weight', 'A security’s weight in the portfolio minus its weight in the benchmark.'],
    ['Aggressiveness', 'How large the active positions are, measured by active risk.'],
    ['Alpha', 'Return above what the portfolio’s beta would have earned.'],
    ['Asset allocation (in attribution)', 'The part of value added that comes from holding classes at weights different from the benchmark’s.'],
    ['Breadth', 'The number of independent active decisions made in a year.'],
    ['Closet index fund', 'A fund sold as active that in fact stays very close to its benchmark.'],
    ['Ex ante', 'Looking forward: based on forecasts.'],
    ['Ex post', 'Looking back: based on what actually happened.'],
    ['Fundamental law of active management', 'The rule that the information ratio is the product of the transfer coefficient, the information coefficient and the square root of breadth.'],
    ['Information coefficient', 'The risk-weighted correlation between forecast and realised active returns: the measure of skill.'],
    ['Information ratio', 'Active return divided by active risk.'],
    ['Market timing', 'Shifting exposure to a whole market or class according to a forecast of its direction.'],
    ['Noise', 'The part of realised value added not explained by how well the forecasts worked.'],
    ['Score', 'A view on a security expressed as a number with mean zero and standard deviation one across securities.'],
    ['Security selection', 'Choosing which securities to overweight and underweight within a class.'],
    ['Sharpe ratio', 'Excess return over the risk-free rate divided by total risk.'],
    ['Transfer coefficient', 'The correlation between forecasts and active weights, adjusted for risk; 1 when no constraints bind.']
  ],
  checks: [
    ['0.2*(44-6-4-26+32)', '8.00%'],
    ['.32*44+.22*-6+.2*-4+.16*-26+.1*32', '11.00%'],
    ['.32*44', '14.08%'], ['.22*6', '1.32%'], ['.16*26', '4.16%'],
    ['.12*36-.02*14+.04*34-.1*24', '3.00%'],
    ['.12*36', '4.32%'], ['.04*34', '1.36%'], ['-.1*24', '−2.40%'], ['-.02*14', '−0.28%'],
    ['(11-3)-1.2*(8-3)', '2.0%'],
    ['.5*10+.4*4+.1*6', '7.20%'], ['.6*11+.3*4.5+.1*3', '8.25%'],
    ['.6*11+.3*4.5+.1*3-(.5*10+.4*4+.1*6)', '1.05%'],
    ['.1*10-.1*4', '0.60%'], ['.6*1+.3*.5-.1*3', '0.45%'],
    ['.1*(10-7.2)', '0.28%'], ['-.1*(4-7.2)', '0.32%'], ['.5*1+.4*.5-.1*3', '0.40%'], ['.1*1-.1*.5', '0.05%'],
    ['6/15', '0.40'], ['Math.sqrt(250)', '15.811%'], ['7.5/Math.sqrt(250)', '0.4743'],
    ['.5*Math.sqrt(250)', '7.906%'], ['1.4*Math.sqrt(250)', '22.136%'], ['1.4*7.5', '10.50%'],
    ['1.5/5', '0.30'],
    ['(13-5+9.5+19+1)/5', '7.5%'], ['(10-4+7+15+2)/5', '6.0%'],
    ['(()=>{const a=[3,-1,2.5,4,-1],m=a.reduce((x,y)=>x+y)/5;return a.reduce((s,x)=>s+(x-m)**2,0)})()', '22.00'],
    ['(()=>{const a=[3,-1,2.5,4,-1],m=a.reduce((x,y)=>x+y)/5;return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/4)})()', '2.3452%'],
    ['(()=>{const a=[3,-1,2.5,4,-1],m=a.reduce((x,y)=>x+y)/5;return m/Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/4)})()', '0.6396'],
    ['(()=>{const a=[13,-5,9.5,19,1],m=a.reduce((x,y)=>x+y)/5;return a.reduce((s,x)=>s+(x-m)**2,0)})()', '365.00'],
    ['(()=>{const a=[13,-5,9.5,19,1],m=a.reduce((x,y)=>x+y)/5;return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/4)})()', '9.5525%'],
    ['(()=>{const a=[13,-5,9.5,19,1],m=a.reduce((x,y)=>x+y)/5;return (m-3)/Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/4)})()', '0.4711'],
    ['Math.sqrt(225+2.5**2)', '15.207%'], ['6.75/Math.sqrt(225+2.5**2)', '0.4439'], ['12/Math.sqrt(225+400)', '0.4800'], ['Math.sqrt(225+400)', '25.000%'],
    ['Math.sqrt((.2*15)**2+(.8*5)**2)', '5.0%'], ['.8*10.5+.2*3', '9.0%'],
    ['.1*Math.sqrt(12)', '0.346'],
    ['.3/.4*15', '11.25%'], ['Math.sqrt(.4**2+.3**2)', '0.50'], ['6+2.25*1.5', '9.375%'], ['Math.sqrt(225+11.25**2)', '18.75%'], ['11.25**2', '126.5625'],
    ['.2/.4*15', '7.5%'], ['Math.sqrt(225+56.25)', '16.771%'], ['7.5/Math.sqrt(281.25)', '0.4472'], ['8/Math.sqrt(325)', '0.4438'], ['Math.sqrt(325)', '18.028%'], ['Math.sqrt(226)', '15.033%'],
    ['6.5/Math.sqrt(226)', '0.4324'], ['Math.sqrt(.16+.25)', '0.6403'], ['.5/.4*15', '18.75%'],
    ['.3*Math.sqrt(10)', '0.95'], ['(2/.3)**2', '44.4'],
    ['.05*30*2', '3%'], ['.2*25*1.5', '7.5%'], ['.2*50*.5', '5.0%'], ['.2*25*-.5', '−2.5%'], ['.2*30*-1.5', '−9.0%'],
    ['2*Math.sqrt(5)', '4.4721%'], ['.2*Math.sqrt(5)', '0.447214'], ['2*Math.sqrt(5)/100/(.2*Math.sqrt(5))', '0.10'],
    ['.075/.25**2', '1.20'], ['.05/.5**2', '0.20'], ['-.025/.25**2', '−0.40'], ['-.09/.3**2', '−1.00'],
    ['.12*7.5+.02*5+.04*2.5+.1*9', '2.00%'], ['Math.sqrt((.12*25)**2+(.02*50)**2+(.04*25)**2+(.1*30)**2)', '4.4721%'],
    ['(.12*7.5+.02*5+.04*2.5+.1*9)/Math.sqrt(20)', '0.4472'],
    ['.05*Math.sqrt(100)', '0.50'], ['.5*18.75', '9.375%'], ['Math.sqrt(5)', '2.24'],
    ['.6*.05*10*5', '1.5%'],
    ['1.5*1.5+.5*.5+.5*1.5+1.5*.9', '4.60'], ['1.5**2+.5**2+.4**2+1.5**2+.9**2', '5.72'], ['Math.sqrt(5.72)', '2.3917%'], ['Math.sqrt(28.6)', '5.3479'], ['4.6/Math.sqrt(28.6)', '0.8602'],
    ['.06*7.5+.01*5+.06*2.5+.03*9', '0.92%'], ['.92/Math.sqrt(5.72)', '0.3847'], ['(1-4.6/Math.sqrt(28.6))*100', '14%'],
    ['.6*18.75', '11.25%'], ['.3*18.75', '5.625%'], ['Math.sqrt(.16+.09*.25)', '0.4272'], ['.3*11.25', '3.375%'],
    ['36/25', '1.44'], ['-14/50', '−0.28'], ['-12/20', '−0.60'], ['-34/25', '−1.36'], ['24/30', '0.80'],
    ['Math.sqrt((1.44**2+.28**2+.6**2+1.36**2+.8**2)/5)', '1.00'],
    ['1.44*1.5-.28*.5+1.36*.5-.8*1.5', '1.50'], ['(1.44*1.5-.28*.5+1.36*.5-.8*1.5)/5', '0.30'],
    ['4.6/Math.sqrt(28.6)*.3*Math.sqrt(5)*Math.sqrt(5.72)', '1.38%'], ['.06*36-.01*14-.02*12+.06*34-.03*24', '3.10%'], ['3.1-1.38', '1.72%'],
    ['.6*.08*10*5', '2.4%'], ['1.9-2.4', '−0.5%'], ['-.6*.02*10*5', '−0.6%'], ['1+.6', '1.6%'], ['.6**2*100', '36%'],
    ['.1*14*1.4', '1.96%'], ['.1*17.5*-1.4', '−2.45%'], ['1.4/.14*.02*100', '20%'], ['-1.4/.175*.02*100', '−16%'], ['-.2/.05*.02*100', '−8%'], ['.2*4', '0.80%'],
    ['1.26**2+.4**2+.4**2+.875**2', '2.6732'], ['Math.sqrt(1.26**2+.32+.875**2)', '1.635%'], ['1.4*1.26+.2*.4+.2*.4+1.4*.875', '3.149'],
    ['3.149/2/Math.sqrt(1.26**2+.32+.875**2)', '0.963'], ['.09*1.96+.04*.2+.08*.1+.05*2.45', '0.315%'], ['.315/1.635', '0.19'], ['.5*.03*20', '0.30'],
    ['.25*(.55*3-.45*3)', '0.075%'], ['4*.25*(.55*3-.45*3)', '0.30%'],
    ['1/Math.sqrt(12)', '0.28868%'], ['.08*Math.sqrt(12)', '0.2771'], ['.08/Math.sqrt(12)', '0.023094%'], ['Math.sqrt(.04+.08**2*12)', '0.3418'], ['.08**2*12', '0.0768'],
    ['.5/2', '0.25'], ['.5/20', '0.025'], ['(1+.025)/2*100', '51.25%'], ['.5/Math.sqrt(12)', '0.1443'], ['(1+.5/Math.sqrt(12))/2*100', '57.22%'], ['Math.sqrt(.04+.16)', '0.4472'],
    ['.6*.04*Math.sqrt(200)', '0.3394'], ['.6*.065*Math.sqrt(50)', '0.2758'], ['.8*.05*10', '0.4000'], ['.3/(.6*Math.sqrt(50))', '0.0707'], ['(Math.SQRT2-1)*100', '41%'],
    ['.6*.03*10', '0.18'], ['(6+.18*11.25)/18.75', '0.428'], ['.18/.4*15', '6.75%'], ['Math.sqrt(.16+.18**2)', '0.439'], ['6/18.75', '0.32'],
    ['100/(1+99*.05)', '16.81'], ['.03*Math.sqrt(100/5.95)', '0.123'], ['Math.sqrt(100/5.95)', '4.0996'], ['1000/(1+999*.05)', '19.63'],
    ['200/(1+199*.02)', '40.16'], ['200/(1+199*.05)', '18.26']
  ]
});
