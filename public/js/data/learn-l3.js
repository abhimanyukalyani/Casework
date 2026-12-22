/* Learn it first: Level III teaching, written for this site. Same format as learn-l1.js; tests/learn-check.mjs
   works every number in `checks` again. */
(function () {
  const LEARN = window.LEARN = window.LEARN || {};
  const L = (id, o) => { LEARN[id] = o; };

  L('l3-constructed-response', {
    idea: [
      'Level III asks you to write short answers about a client. Graders look for specific points, not polish: the right recommendation, and a reason drawn from the case. Extra writing earns nothing and costs time.',
      'Read the **command word** first. “State” wants the answer alone; “justify” or “explain” wants the answer plus one reason tied to a fact in the case. Answer in the template’s boxes, in short phrases, and put the number or choice where the grader will look for it.'
    ],
    everyday: 'If a doctor’s form asks “Allergies? Yes or no, and which”, writing a paragraph about your childhood helps nobody. The nurse is looking for two things in one place.',
    setup: 'A client, 62, needs income from the portfolio for 20 years and is upset by large losses. Choose one of three allocations and justify it.',
    steps: [
      'Name the choice clearly: “Allocation B.”',
      'Give one reason tied to the case: “Its expected return covers the spending need.”',
      'Give a second where the question wants two: “Its lower volatility suits the client’s low willingness to take risk.”',
      'Say why the others fail only if asked; one short phrase each is enough.'
    ],
    result: 'Choice first, then a reason built on a case fact. That is where the marks are.',
    traps: [
      'Restating the case instead of using it.',
      'Giving two answers and hoping one is right: graders mark the first, or none.',
      'Missing a calculation’s final number or its sign; show the formula and the result.'
    ],
    links: [['l3-ips', 'The client facts these answers draw on.'], ['l3-behavioural', 'Spotting the bias the case describes.']],
    checks: []
  });

  L('l3-ips', {
    idea: [
      'An **investment policy statement** is the written plan between a client and their adviser. It sets out what the client needs from the money (return), how much risk they can and will take, and their constraints: time horizon, taxes, liquidity, legal limits and anything unique.',
      'Risk has two sides. **Ability** to take risk comes from the facts (wealth, horizon, how big the spending need is). **Willingness** comes from the person. When they disagree, the plan follows the lower of the two.'
    ],
    everyday: 'Planning a long drive: where you need to arrive and by when (return), how fast you are able to go safely and how fast you’re comfortable going (risk), and the stops you have to make on the way (constraints).',
    setup: 'A foundation spends 4% of the portfolio a year and wants to keep up with 5% inflation.',
    steps: [
      'Adding the two: 4% + 5% = 9%.',
      'Compounding them, the more exact answer: 1.04 × 1.05 − 1 = **9.2%**.',
      'Add any costs on top. That is the required return the portfolio must aim for.'
    ],
    result: 'The portfolio needs about 9.2% a year to spend 4% and keep its real value.',
    traps: [
      'Treating a client’s high willingness as permission when their ability is low.',
      'Forgetting liquidity needs for big near-term spending (a house purchase, a gift).',
      'Writing a return objective that ignores inflation for a goal stated in real terms.'
    ],
    links: [['l3-asset-allocation', 'Turning the IPS into a mix of assets.'], ['l3-constructed-response', 'Writing these points in the exam.'], ['l3-taxes-concentrated', 'The tax constraint in detail.']],
    checks: [['(1.04*1.05-1)*100', '9.2']]
  });

  L('l3-behavioural', {
    idea: [
      'People make predictable mistakes with money. **Cognitive** errors come from faulty reasoning or memory and can often be fixed with information. **Emotional** biases come from feelings and are harder to change; advisers often work around them instead.',
      'A common one is the **disposition effect**: selling winners too soon and holding losers too long, driven by loss aversion. People feel a loss far more than a gain of the same size, so they avoid making a loss “real”.'
    ],
    everyday: 'Waiting in a slow queue because you have already waited 20 minutes, even when the next one is moving faster: the time already spent shouldn’t decide where you stand now.',
    setup: 'A client bought a share at 50. It is now 30, and they want to hold until it gets back to 50.',
    steps: [
      'Name the bias: **loss aversion**, showing up as the disposition effect.',
      'Show the size of the hope: from 30, the share must rise (50 − 30) ÷ 30 = **66.7%** just to break even.',
      'Reframe the question: would you buy this share at 30 today? If not, holding it is the same as buying it.',
      'Loss aversion is emotional, so adapt: for example, sell in stages, or set rules in advance.'
    ],
    result: 'The price paid is irrelevant to the decision now; the question is whether the share is worth owning at 30.',
    traps: [
      'Mixing up the categories: overconfidence, loss aversion, endowment, regret and status quo are emotional; anchoring, framing, mental accounting and confirmation are cognitive.',
      'Trying to correct an emotional bias in a wealthy client with a strong preference; adapting may serve them better.',
      'Naming a bias without saying how it affects the portfolio.'
    ],
    links: [['l3-ips', 'Willingness to take risk.'], ['l3-constructed-response', 'Answering bias questions in writing.']],
    checks: [['(50-30)/30*100', '66.7']]
  });

  L('l3-cme', {
    idea: [
      '**Capital market expectations** are forecasts of return and risk for each asset class, the raw inputs for asset allocation. They are built from economic analysis, not just past returns.',
      'For equities, the **Grinold-Kroner** model breaks the expected return into income (dividend yield, less net share issuance), nominal earnings growth (inflation plus real growth) and repricing (a change in the P/E).'
    ],
    everyday: 'Guessing what a rented flat will earn you: the rent now, how fast rents rise with prices and with the area improving, and whether flats will sell for more or less times rent when you leave.',
    setup: 'Dividend yield 2%, inflation 3%, real earnings growth 4%, no change in valuation. Then the P/E falls 1% a year.',
    steps: [
      'Expected return = 2% + 3% + 4% + 0% = **9%**.',
      'If the P/E falls 1% a year: 9% − 1% = **8%**.'
    ],
    result: 'About 9% a year, or 8% if valuations drift down.',
    traps: [
      'Using past average returns as forecasts without checking today’s valuation.',
      'Forgetting net share issuance (dilution) in the income part.',
      'Over-precise forecasts: small input changes move allocations a lot.'
    ],
    links: [['l2-growth-accounting', 'Where long-run real growth comes from.'], ['l3-asset-allocation', 'These forecasts feed the mix.']],
    checks: [['2+3+4', '9'], ['2+3+4-1', '8']]
  });

  L('l3-asset-allocation', {
    idea: [
      'Asset allocation decides most of a portfolio’s risk and return. **Asset-only** allocation looks for the best trade-off between return and risk. **Liability-relative** allocation looks at the **surplus** (assets minus liabilities), so it favours assets that move with the liabilities. **Goals-based** allocation gives each goal its own sub-portfolio.',
      'Mean-variance choices are often scored with a utility formula: U = expected return − 0.005 × risk aversion × variance (with returns in percent). The mix with the highest utility wins.'
    ],
    everyday: 'Saving for next year’s school fees and for retirement in 30 years with one pot makes little sense. Goals-based investing keeps a safe pot for the fees and a growth pot for retirement.',
    setup: 'Option A: expected return 8%, risk 12%. Client risk aversion 4. A pension has assets of 120 and liabilities of 100.',
    steps: [
      'Utility of A = 8 − 0.005 × 4 × 12² = **5.12**. Compare with other options; the highest wins.',
      'Pension surplus = 120 − 100 = 20; funded ratio = 120 ÷ 100 = **1.2**.',
      'A liability-relative view prefers bonds that match the liabilities, because they keep the surplus steady.'
    ],
    result: 'Option A scores 5.12, and the pension’s question is how to protect a surplus of 20.',
    traps: [
      'Forgetting to square the risk in the utility formula.',
      'Judging a pension portfolio by asset risk instead of surplus risk.',
      'Corner solutions: unconstrained mean-variance often puts everything in a few assets; use constraints or resampling.'
    ],
    links: [['l3-ips', 'The objectives and constraints.'], ['l3-cme', 'The forecasts used.'], ['l1-two-asset-risk', 'Portfolio risk from weights and correlations.']],
    checks: [['8-0.005*4*144', '5.12'], ['120/100', '1.2']]
  });

  L('l3-immunisation', {
    idea: [
      '**Immunisation** sets up a bond portfolio so it can pay a known future liability whatever happens to interest rates. When rates rise, bond prices fall but coupons are reinvested at higher rates; when rates fall, the reverse. At the right duration, the two effects cancel.',
      'For a single liability: the portfolio’s present value must at least equal the liability’s, its **Macaulay duration** must match the liability’s date, and its convexity should be just above the liability’s (as low as possible), to limit risk from twists in the curve.'
    ],
    everyday: 'Saving for a fee due in exactly 7 years: a 7-year fixed deposit locks in the answer. Immunisation builds that same certainty from ordinary bonds that you rebalance over time.',
    setup: 'A liability of 100 is due in 7 years. Yields are 5%.',
    steps: [
      'Present value needed = 100 ÷ 1.05⁷ = **71.07**.',
      'Build a bond portfolio worth at least 71.07 with Macaulay duration 7.',
      'Keep convexity a little above the liability’s, and rebalance as time passes and rates move.'
    ],
    result: 'With 71.07 invested at a duration of 7, a parallel shift in rates leaves the liability covered.',
    traps: [
      'Matching modified duration when the rule is Macaulay duration (or matching money duration and BPV for multiple liabilities).',
      'High convexity is good for a bond holder but not for immunisation: a barbell is more exposed to the curve twisting.',
      'Forgetting to rebalance; duration drifts as time passes.'
    ],
    links: [['l1-bond-duration', 'Duration and convexity.'], ['l3-overlay-derivatives', 'Futures to fine-tune duration.'], ['l2-pensions', 'The liabilities pension funds are matching.']],
    checks: [['100/1.05**7', '71.07']]
  });

  L('l3-overlay-derivatives', {
    idea: [
      'Rather than selling bonds or shares, a manager can change a portfolio’s risk with futures. Futures are cheap to trade and leave the holdings alone.',
      'For bonds, work in **basis point value** (BPV: the price change for a 0.01% yield move). Contracts needed = (target BPV − portfolio BPV) ÷ BPV of one contract. For equities it is the same with beta: (target beta − current beta) ÷ futures beta × portfolio value ÷ contract value.'
    ],
    everyday: 'Turning up the volume on a speaker without changing the song: futures change how strongly the portfolio reacts, not what it holds.',
    setup: 'Portfolio BPV 50,000, target 70,000, futures BPV 400 a contract.',
    steps: [
      'Gap = 70,000 − 50,000 = 20,000.',
      'Contracts = 20,000 ÷ 400 = **50**.',
      'A positive answer means buy: duration goes up. A negative one would mean sell.'
    ],
    result: 'Buy 50 contracts to lift the portfolio’s rate sensitivity to the target.',
    traps: [
      'Using the cheapest-to-deliver bond’s BPV without dividing by its conversion factor.',
      'Getting the sign wrong: lengthening duration means buying futures.',
      'Basis risk: the futures and the portfolio may not move exactly together.'
    ],
    links: [['l3-immunisation', 'Fine-tuning duration to a liability.'], ['l2-valuing-forwards-swaps', 'Swaps can do the same job.']],
    checks: [['(70000-50000)/400', '50']]
  });

  L('l3-currency-management', {
    idea: [
      'A foreign investment has two returns: the asset’s return in its own currency, and the change in that currency. In your own currency, the total is (1 + asset return) × (1 + currency return) − 1.',
      'Hedging with forwards removes most of the currency part, at the cost or gain of the forward premium. The choice between no hedge, a partial hedge and a full hedge depends on how much currency risk the client wants and on the cost of hedging.'
    ],
    everyday: 'Buying a holiday flat abroad: even if its local price rises, a weaker local currency can leave you with less in your own money when you sell.',
    setup: 'A foreign holding earns 6% in its own currency, and that currency falls 5%. Ignore the cost of hedging.',
    steps: [
      'No hedge: 1.06 × 0.95 − 1 = **0.7%**.',
      'Half hedge: half the currency move remains, 1.06 × 0.975 − 1 = **3.35%**.',
      'Full hedge: about **6%**, the local return alone.'
    ],
    result: 'Hedging would have kept most of the 6%; going unhedged left 0.7%.',
    traps: [
      'Adding the returns instead of compounding them.',
      'Forgetting the forward premium or discount, which is the real cost or gain of hedging.',
      'Hedging the asset’s value at the start leaves the currency risk on any gain or loss since.'
    ],
    links: [['l2-parity-conditions', 'What sets the forward rate.'], ['l1-fx-cross-rates', 'Reading the quotes.']],
    checks: [['(1.06*0.95-1)*100', '0.7'], ['(1.06*0.975-1)*100', '3.35'], ['6', '6']]
  });

  L('l3-attribution', {
    idea: [
      '**Performance attribution** explains why a portfolio beat or lagged its benchmark. In the Brinson model, the gap splits into **allocation** (did you put more money in sectors that did well?) and **selection** (did you pick better holdings within each sector?).',
      'Allocation effect for a sector = (portfolio weight − benchmark weight) × (sector’s benchmark return − total benchmark return). Selection effect = benchmark weight × (portfolio’s return in the sector − sector’s benchmark return).'
    ],
    everyday: 'A team wins because the coach played more of the stronger players (allocation) or because the players on the field played better than usual (selection).',
    setup: 'You overweight a sector by 5 points. The sector’s benchmark return was 12%; the whole benchmark returned 8%. The sector is 20% of the benchmark, and your holdings in it returned 14%.',
    steps: [
      'Allocation = 0.05 × (12% − 8%) = **0.20%**.',
      'Selection = 0.20 × (14% − 12%) = **0.40%**.'
    ],
    result: 'The overweight added 0.20% and better picks in the sector added 0.40%.',
    traps: [
      'Measuring allocation against zero instead of the total benchmark return: overweighting a sector that rose, but by less than the benchmark, hurts.',
      'Appraisal ratios: Sharpe uses total risk, Treynor beta, information ratio active risk, Sortino downside risk.',
      'A benchmark must be specified in advance and investable to be valid.'
    ],
    links: [['l2-active-management', 'Information ratio and active risk.'], ['l3-equity-strategies', 'Active share.']],
    checks: [['0.05*(12-8)', '0.20'], ['0.20*(14-12)', '0.40']]
  });

  L('l3-taxes-concentrated', {
    idea: [
      'Taxes eat returns, and how they are charged matters as much as the rate. Tax every year on returns (like interest) compounds against you; tax deferred to the end lets the whole return compound first.',
      'A **concentrated position** (a large holding in one share or business) carries high risk, but selling it can trigger a big tax bill. Tools like exchange funds, collars and prepaid variable forwards reduce the risk while deferring the tax.'
    ],
    everyday: 'Two savings jars: one where a share of the interest is taken out every year, one where the share is only taken at the end. The second ends up bigger because more money stays in to grow.',
    setup: 'An 8% return, a 30% tax rate, over 10 years.',
    steps: [
      'Taxed every year: 8% × (1 − 0.30) = **5.6%** a year. After 10 years 1 becomes 1.056¹⁰ = **1.7244**.',
      'Tax-deferred: 1.08¹⁰ = **2.1589**, then 30% tax on the gain at the end: 1 + 1.1589 × 0.7 = **1.8112**.',
      'Deferral leaves about 0.087 more per unit invested.'
    ],
    result: 'The same 8% grows to 1.81 if taxed at the end but only 1.72 if taxed every year.',
    traps: [
      'Applying the tax rate to the whole amount at the end, not just the gain.',
      'Ignoring the cost basis: shares with a low basis carry more tax on sale.',
      'Selling a concentrated position all at once when a staged plan or hedge could spread the tax.'
    ],
    links: [['l3-ips', 'Taxes as a constraint.'], ['l3-option-strategies', 'A collar to protect a concentrated holding.']],
    checks: [['0.08*0.7*100', '5.6'], ['1.056**10', '1.7244'], ['1.08**10', '2.1589'], ['1+(1.08**10-1)*0.7', '1.8112']]
  });

  L('l3-trading-costs', {
    idea: [
      'The real cost of a trade is more than the commission. **Implementation shortfall** compares what you actually achieved with a “paper” portfolio that traded the whole order at the price when you decided.',
      'It splits into **execution cost** (the shares you did buy cost more than the decision price), **opportunity cost** (the shares you didn’t get, and the price moved away) and fees.'
    ],
    everyday: 'You decide to buy concert tickets at 50, get half at 51 after a queue, and the rest sell out and later resell at 53. The trip cost you more than the 50 you planned, both in what you paid and in what you missed.',
    setup: 'Decide to buy 1,000 shares at 50. Buy 500 at an average of 51; cancel the rest. The price ends at 53.',
    steps: [
      'Execution cost = 500 × (51 − 50) = **500**.',
      'Opportunity cost = 500 × (53 − 50) = **1,500**.',
      'Total = 2,000 against a paper portfolio of 1,000 × 50 = 50,000: a shortfall of **4.0%**.'
    ],
    result: 'Most of the cost came from not finishing the order.',
    traps: [
      'Measuring against VWAP only: a trader can beat VWAP and still lose a lot of value by trading slowly.',
      'Forgetting the shares you didn’t trade.',
      'Trading urgently when the alpha decays fast is correct, even though it costs more market impact.'
    ],
    links: [['l2-backtesting', 'Why costs must be in a backtest.'], ['l3-equity-strategies', 'Turnover in active strategies.']],
    checks: [['500*(51-50)', '500'], ['500*(53-50)', '1,500'], ['2000/50000*100', '4.0']]
  });

  L('l3-ethics-gips', {
    idea: [
      'The **Global Investment Performance Standards** make performance figures fair and comparable. Their core rule: every actual, fee-paying, discretionary portfolio must go into at least one **composite** (a group of portfolios with the same strategy), so a firm can’t show only its best accounts.',
      'Firms claim compliance for the whole firm, not for selected products, and must present returns for a minimum period, building up to ten years.'
    ],
    everyday: 'A gym advertising its results using only its three fittest members would mislead you; GIPS makes the gym show everyone on the same programme.',
    setup: 'A firm leaves a poorly performing account out of a composite because it “isn’t typical”.',
    steps: [
      'Ask: is the account actual, fee-paying and discretionary? If yes, it must be in a composite.',
      'Leaving it out to lift returns is cherry-picking: a breach of GIPS, and of the Code’s performance presentation standard (III(D)).',
      'A firm can only move a portfolio between composites when the client’s mandate changes, not because of its results.'
    ],
    result: 'The account must go back in; the composite’s returns will be lower and fairer.',
    traps: [
      'Thinking a non-discretionary account must be included; it must not.',
      'Claiming partial compliance (“except for…”); there is no such claim.',
      'Dropping a portfolio’s history when it leaves; past performance stays in the composite.'
    ],
    links: [['l1-ethics', 'The Code and Standards.'], ['l2-ethics-vignettes', 'Spotting breaches in a story.'], ['l3-attribution', 'Measuring performance fairly.']],
    checks: []
  });

  L('l3-option-strategies', {
    idea: [
      'Options let you reshape the possible outcomes of a holding. Buying a **put** sets a floor; selling a **call** caps the upside in return for income. Combining both on a share you own is a **collar**: a band of outcomes between the two strikes.',
      'Every strategy can be drawn as a payoff picture at expiry. Work out the value at a few prices (below the put, between the strikes, above the call) and you have the shape.'
    ],
    everyday: 'Agreeing with a friend that whatever your car sells for, they will make sure you get at least 90, and you’ll give them anything above 110: you have swapped the extremes for peace of mind.',
    setup: 'Own a share at 100. Buy a 90 put for 3 and sell a 110 call for 3.',
    steps: [
      'Net cost = 3 − 3 = **0**: a zero-cost collar.',
      'Share at 80: the put pays 10, so you have **90**, a loss of 10.',
      'Share at 100: neither option pays; you have 100.',
      'Share at 120: you must hand over the gain above 110, so you have **110**, a gain of 10.'
    ],
    result: 'The holding is now worth between 90 and 110, whatever happens.',
    traps: [
      'Forgetting the premiums when working out breakeven for spreads and straddles.',
      'A covered call adds income but caps gains; it is not protection.',
      'A straddle (buy a call and a put) profits from big moves either way; it loses if the price stays put.'
    ],
    links: [['l1-put-call-parity', 'How calls and puts relate.'], ['l2-option-valuation', 'How the premiums are priced.'], ['l3-taxes-concentrated', 'Collars for concentrated positions.']],
    checks: [['3-3', '0'], ['80+(90-80)', '90'], ['120-(120-110)', '110']]
  });

  L('l3-equity-strategies', {
    idea: [
      'Equity strategies range from **passive** (copy an index cheaply) to **active** (try to beat it). In between are factor and smart-beta strategies, which follow rules to tilt towards things like value or size.',
      'Two measures show how active a manager really is. **Active share** is how much the holdings differ from the benchmark: half the sum of the absolute weight differences. **Active risk** is how much the returns differ. A closet indexer has low active share but charges active fees.'
    ],
    everyday: 'Two cooks given the same recipe: one changes a pinch of salt, the other rewrites half the dish. Active share measures how much of the recipe was changed.',
    setup: 'A benchmark is 50% in each of two shares. The portfolio holds 80% and 20%.',
    steps: [
      'Differences: |80% − 50%| = 30% and |20% − 50%| = 30%.',
      'Active share = ½ × (30% + 30%) = **30%**.'
    ],
    result: 'The portfolio differs from the benchmark by 30% of its holdings.',
    traps: [
      'Forgetting to halve the sum.',
      'High active share with low active risk means many small, diversified bets; low active share with high active risk means concentrated factor bets.',
      'Passive strategies still have costs: tracking error from sampling, cash drag and rebalancing.'
    ],
    links: [['l2-active-management', 'The fundamental law.'], ['l3-attribution', 'Where the active return came from.'], ['l3-trading-costs', 'Turnover costs.']],
    checks: [['0.5*(30+30)', '30']]
  });

  L('l3-yield-curve-strategies', {
    idea: [
      'Bond managers position for changes in the yield curve: its level, its slope and its shape. Even if the curve doesn’t move, a bond earns its coupon and also **rolls down** the curve: as time passes it becomes a shorter bond, and if shorter yields are lower, its price rises.',
      'Typical positions: lengthen duration when you expect yields to fall, use a **barbell** (short and long) or **bullet** (middle) to bet on the curve’s shape, and buy where the roll-down is steepest if you expect the curve to stay put.'
    ],
    everyday: 'Walking down a slope with a ball: even standing still you drift downhill. A bond on a steep yield curve gains a little each year just from time passing.',
    setup: 'A 5-year bond with a 4% coupon trades at 100 (yield 4.0%). The 4-year yield is 3.5%, and the curve stays put for a year.',
    steps: [
      'In a year the bond is a 4-year bond, priced at 3.5%: **101.84**.',
      'Return = (101.84 − 100 + 4 coupon) ÷ 100 = **5.84%**.',
      'That beats the 4% yield because of the roll-down.'
    ],
    result: 'Rolling down a steep curve adds about 1.84% on top of the coupon.',
    traps: [
      'Assuming the curve stays put: roll-down gains vanish if yields rise.',
      'Barbells have more convexity than bullets of the same duration, which helps when yields move a lot.',
      'A steepening bet is a view on the gap between short and long yields, not their level.'
    ],
    links: [['l1-spot-forward-par', 'Reading the curve.'], ['l3-credit-strategies', 'Adding spread to the curve view.'], ['l1-bond-duration', 'Duration and convexity.']],
    checks: [['[1,2,3,4].reduce((a,t)=>a+4/1.035**t,0)+100/1.035**4', '101.84'], ['[1,2,3,4].reduce((a,t)=>a+4/1.035**t,0)+100/1.035**4-100+4', '5.84']]
  });

  L('l3-credit-strategies', {
    idea: [
      'A corporate bond pays a **spread** over government bonds to compensate for default risk and lower liquidity. Its excess return over governments comes mainly from that spread, minus losses from spread changes and defaults.',
      'Approximately: excess return ≈ spread earned − spread duration × change in spread − expected default loss. **Spread duration** works like ordinary duration but for the spread.'
    ],
    everyday: 'Lending to a small business at a higher rate than to the government pays more, unless the business looks shakier next month and nobody wants your loan without a bigger discount.',
    setup: 'Spread duration 5. Spreads widen by 0.40 points.',
    steps: [
      'Price effect = −5 × 0.40% = **−2.0%**.',
      'If the bond’s spread is 1.5% a year, a year’s spread income of 1.5% does not cover a 2.0% loss.'
    ],
    result: 'A 0.40-point widening costs about 2.0%, more than a year of spread.',
    traps: [
      'Forgetting that high-yield bonds react more to default expectations than to rates.',
      'Using modified duration for a floating-rate note; its rate duration is near zero but its spread duration is not.',
      'Liquidity dries up in stress, so bid-ask costs rise just when you want to sell.'
    ],
    links: [['l2-credit-cds', 'Expected loss and CDS.'], ['l3-yield-curve-strategies', 'The government curve underneath.'], ['l3-private-debt', 'Credit outside public markets.']],
    checks: [['-5*0.40', '−2.0']]
  });

  L('l3-private-structures', {
    idea: [
      'Private funds are usually **limited partnerships**: investors (limited partners) commit capital that the manager (general partner) calls over several years and returns as investments are sold. Returns are measured with **IRR**, which accounts for timing, and **multiples** (money back ÷ money in), which ignore it.',
      'Managers earn a management fee on committed or invested capital and **carried interest** (often 20%) on profits, usually after a hurdle. A waterfall sets the order of payouts.'
    ],
    everyday: 'Lending a friend 100 for their shop and getting 250 back is a great multiple; whether it was a great return depends on whether that took 2 years or 20.',
    setup: 'Invest 100; receive 250 after 5 years.',
    steps: [
      'Multiple = 250 ÷ 100 = **2.5x**.',
      'IRR: 100 × (1 + r)⁵ = 250, so r = 2.5^(1/5) − 1 = **20.11%**.',
      'The same 2.5x over 10 years would be only about 9.6% a year.'
    ],
    result: 'A 2.5x multiple over 5 years is about a 20.1% IRR.',
    traps: [
      'Comparing IRRs of funds with very different cash flow timing; early distributions inflate IRR.',
      'The J-curve: fees and early costs make returns look poor in the first years.',
      'Carried interest on a deal-by-deal basis pays the manager sooner than whole-fund carry.'
    ],
    links: [['l1-npv-irr', 'IRR from first principles.'], ['l3-buyouts', 'Where buyout returns come from.'], ['l1-hedge-fund-fees', 'Fee structures in hedge funds.']],
    checks: [['250/100', '2.5'], ['(Math.pow(2.5,0.2)-1)*100', '20.11']]
  });

  L('l3-buyouts', {
    idea: [
      'A **leveraged buyout** buys a company mostly with debt and a slice of equity. The equity return comes from three places: growing the earnings, selling at a higher multiple, and paying down debt with the company’s cash.',
      'Debt magnifies the result. Because the equity is small, a modest rise in company value becomes a large rise in equity value, and a modest fall can wipe it out.'
    ],
    everyday: 'Buying a house with a small deposit and a big mortgage: if the house rises 20% and you have paid down part of the loan, your deposit may have more than doubled.',
    setup: 'Buy at 500 with 300 of debt. Five years later, sell at 8 times EBITDA of 90, with 200 of debt left.',
    steps: [
      'Equity in = 500 − 300 = 200.',
      'Exit value = 8 × 90 = 720. Equity out = 720 − 200 = **520**.',
      'Multiple = 520 ÷ 200 = **2.6x**; over 5 years that is an IRR of about **21.06%**.'
    ],
    result: 'The equity grows from 200 to 520, helped as much by paying down debt as by growth.',
    traps: [
      'Forgetting to subtract the remaining debt at exit.',
      'Assuming the exit multiple will stay high; multiple contraction can erase gains.',
      'Too much debt leaves no room if earnings fall.'
    ],
    links: [['l3-private-structures', 'Fund structure and IRR.'], ['l1-leverage', 'How debt magnifies outcomes.'], ['l2-private-company', 'Valuing private firms.']],
    checks: [['8*90-200', '520'], ['520/200', '2.6'], ['(Math.pow(2.6,0.2)-1)*100', '21.06']]
  });

  L('l3-private-debt', {
    idea: [
      'Private debt lends to companies outside public bond markets: direct lending, mezzanine debt, distressed debt and more. Returns are higher to pay for less liquidity and more credit risk.',
      'In a default, claims are paid in order of **seniority**: senior secured lenders first, then junior lenders, then equity. Whatever the company is worth flows down that list until it runs out.'
    ],
    everyday: 'When a shop closes and sells everything, the bank with a claim on the stock gets paid first, other creditors split what’s left, and the owner gets whatever remains, often nothing.',
    setup: 'A firm is worth 300. Senior claims are 200 and junior claims 200.',
    steps: [
      'Senior lenders take the first 200: they recover **100%**.',
      'Junior lenders share the remaining 100 of their 200: they recover **50%**.',
      'Equity gets nothing.'
    ],
    result: 'Seniority decides recovery: full for senior, half for junior, nothing for equity.',
    traps: [
      'Sharing losses pro rata across classes; seniority comes first.',
      'Mezzanine debt often carries warrants or equity kickers that add return and risk.',
      'Distressed investing is about the recovery and the restructuring, not the coupon.'
    ],
    links: [['l1-securitization', 'Tranches and loss order.'], ['l2-credit-cds', 'Recovery and expected loss.'], ['l3-credit-strategies', 'Public credit.']],
    checks: [['200/200*100', '100'], ['(300-200)/200*100', '50']]
  });

  L('l3-real-assets', {
    idea: [
      'Private real estate and infrastructure offer steady income, some protection against inflation and diversification, at the cost of liquidity and lumpy valuations. Appraisal-based values move slowly, so their measured risk looks lower than it really is.',
      'Lenders check that the income covers the debt: the **debt service coverage ratio** is net operating income ÷ debt payments. Below 1, the property can’t pay its loan from its own income.'
    ],
    everyday: 'A landlord whose rent is 1.2 times the mortgage payment can absorb a vacancy or repair; one whose rent only just covers it is one empty month from trouble.',
    setup: 'Net operating income 1.2 million; annual debt service 1.0 million.',
    steps: [
      'Debt service coverage = 1.2 ÷ 1.0 = **1.2x**.',
      'Income can fall about 17% before it no longer covers the debt: (1.2 − 1.0) ÷ 1.2 = **16.7%**.'
    ],
    result: 'Coverage of 1.2x leaves a modest cushion.',
    traps: [
      'Trusting smooth appraisal-based returns as a measure of risk.',
      'Infrastructure: brownfield (existing assets) is lower risk than greenfield (to be built).',
      'Leverage at the property level adds risk the fund’s headline numbers may not show.'
    ],
    links: [['l2-real-estate', 'Cap rates and REITs.'], ['l2-commodities', 'Other real assets.']],
    checks: [['1.2/1.0', '1.2'], ['(1.2-1.0)/1.2*100', '16.7']]
  });
})();
