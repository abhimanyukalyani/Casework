/* Hand-written Level II single questions that add depth where topics had few genuinely different questions.
   All original. Mostly concept questions; every numeric answer is worked again a second way in
   tests/checks/hand-depth.mjs. Mistake tags: 'input', 'formula', 'sign', 'misread'. */
(function () {
  'use strict';
  const QB = window.QB;
  if (!QB || !QB.addQuestion) return;
  const T = id => (window.TOPICS || []).find(t => t.id === id) || {};
  const Q = (topic, n, diff, stem, right, w1, w2, explain) => {
    const t = T(topic);
    QB.addQuestion({ id: 'h-d2-' + topic.replace(/^l2-/, '') + '-' + n, level: 2, subject: t.subject, topic, difficulty: diff, stem,
      options: [{ text: right, correct: true }, { text: w1[0], tag: w1[1], why: w1[2] }, { text: w2[0], tag: w2[1], why: w2[2] }], explain });
  };

  /* ---------- foreign currency translation ---------- */
  Q('l2-fx-translation', 1, 1, 'Under the current rate method, the gains and losses from translating a subsidiary’s statements are reported in:',
    'Other comprehensive income, building up as a translation adjustment in equity',
    ['Net income', 'formula', 'Remeasurement gains and losses under the temporal method go to net income; current rate translation does not.'],
    ['Retained earnings directly, with no statement showing them', 'misread', 'They pass through other comprehensive income.'],
    'The current rate method is used when the subsidiary’s functional currency is its local currency. Its translation adjustment sits in equity until the subsidiary is sold.');
  Q('l2-fx-translation', 2, 2, 'A foreign subsidiary’s functional currency is the parent’s presentation currency. Its local-currency accounts are converted using:',
    'The temporal method, with remeasurement gains and losses in net income',
    ['The current rate method', 'formula', 'The current rate method applies when the local currency is the functional currency.'],
    ['Historical rates for every line', 'formula', 'The temporal method uses current rates for monetary items and historical rates for non-monetary ones.'],
    'When the subsidiary really works in the parent’s currency, its books are remeasured as if it had used that currency all along.');
  Q('l2-fx-translation', 3, 2, 'A subsidiary translated with the current rate method has net assets. Its local currency strengthens against the parent’s presentation currency. The parent most likely reports:',
    'A translation gain, because the net assets are translated at a higher rate',
    ['A translation loss', 'sign', 'Net assets translated at a stronger currency are worth more in the presentation currency.'],
    ['No effect, because the subsidiary’s own accounts didn’t change', 'formula', 'Translation itself changes the parent-currency value of the net assets.'],
    'Under the current rate method the exposure is the net asset position. A net asset position plus an appreciating currency gives a gain in OCI.');
  Q('l2-fx-translation', 4, 3, 'A subsidiary remeasured with the temporal method holds more monetary liabilities than monetary assets. Its local currency strengthens. The parent most likely reports:',
    'A remeasurement loss in net income',
    ['A remeasurement gain in net income', 'sign', 'Monetary liabilities in a strengthening currency cost more to settle, so there is a loss.'],
    ['A loss in other comprehensive income', 'formula', 'Temporal-method remeasurement goes through net income, not OCI.'],
    'Under the temporal method the exposure is the net monetary position. Net monetary liabilities lose when the local currency rises.');

  /* ---------- share-based pay and banks ---------- */
  Q('l2-share-pay-banks', 1, 1, 'Compensation expense for employee share options is measured at:',
    'Fair value at the grant date, spread over the service period',
    ['Intrinsic value when the options are exercised', 'formula', 'Expense is fixed at grant-date fair value; later price moves don’t change it.'],
    ['Zero if the options are out of the money at grant', 'misread', 'An option with no intrinsic value still has fair value from time value.'],
    'Fair value at grant, usually from an option pricing model, is expensed over the vesting period as the employees earn the options.');
  Q('l2-share-pay-banks', 2, 2, 'An analyst notices a company pays a growing share of staff costs in restricted shares rather than cash. Compared with paying cash, this most likely:',
    'Lifts operating cash flow, while the expense still reduces net income',
    ['Removes the expense from the income statement', 'misread', 'Share-based pay is still expensed at grant-date fair value.'],
    ['Lowers operating cash flow', 'sign', 'Paying in shares saves cash, so operating cash flow is higher than with cash pay.'],
    'Share-based pay is a real cost that shows up as dilution rather than cash. Analysts often compare operating cash flow with and without it.');
  Q('l2-share-pay-banks', 3, 1, 'In the CAMELS approach to analysing banks, the L stands for:',
    'Liquidity position',
    ['Leverage', 'misread', 'Capital adequacy covers leverage; the L is liquidity.'],
    ['Loan growth', 'misread', 'Loan quality falls under asset quality; the L is liquidity.'],
    'CAMELS: Capital adequacy, Asset quality, Management capabilities, Earnings sufficiency, Liquidity position and Sensitivity to market risk.');
  Q('l2-share-pay-banks', 4, 2, 'A bank’s Common Equity Tier 1 ratio compares its CET1 capital with:',
    'Its risk-weighted assets',
    ['Its total assets', 'formula', 'Capital over total assets is the leverage ratio.'],
    ['Its total deposits', 'misread', 'Deposits are a source of funding, not the base for capital ratios.'],
    'Risk-weighting holds more capital against riskier assets, such as unsecured loans, than against safer ones, such as government bonds.');

  /* ---------- binomial trees, callable and putable bonds ---------- */
  Q('l2-rate-tree-callable', 1, 1, 'The value of a callable bond equals:',
    'The value of the same bond without the call, minus the value of the call option',
    ['The straight bond value plus the call option value', 'sign', 'The issuer holds the call, so it reduces the bond’s value to the investor.'],
    ['The lower of par and the straight bond value', 'formula', 'The call is checked at each node of the tree, not once against par.'],
    'The investor has effectively sold the issuer an option to buy the bond back, so they hold a straight bond minus a call.');
  Q('l2-rate-tree-callable', 2, 2, 'Expected interest rate volatility rises. The value of a callable bond most likely:',
    'Falls',
    ['Rises', 'sign', 'Higher volatility makes the issuer’s call option worth more, which is taken off the bond’s value.'],
    ['Stays the same, because the coupon is fixed', 'formula', 'The embedded option is sensitive to volatility even though the coupon is fixed.'],
    'Option values rise with volatility. For a callable bond the option belongs to the issuer, so the investor’s bond loses value.');
  Q('l2-rate-tree-callable', 3, 2, 'Expected interest rate volatility rises. The value of a putable bond most likely:',
    'Rises',
    ['Falls', 'sign', 'The put belongs to the investor, so a more valuable put lifts the bond’s value.'],
    ['Stays the same', 'formula', 'The embedded put is sensitive to volatility.'],
    'Putable bond = straight bond + put. Higher volatility makes the put worth more.');
  Q('l2-rate-tree-callable', 4, 3, 'The option-adjusted spread of a callable bond is best described as:',
    'The constant spread added to every rate in the tree that makes the model value equal the market price',
    ['The Z-spread plus the cost of the call option', 'sign', 'For a callable bond, OAS = Z-spread − option cost.'],
    ['The spread over government bonds that the issuer paid at issue', 'misread', 'OAS is a model spread at today’s price, not the issue spread.'],
    'Removing the option’s effect lets investors compare callable bonds with option-free ones on credit and liquidity alone.');

  /* ---------- option valuation ---------- */
  Q('l2-option-valuation', 1, 2, 'In a one-period binomial model the share can rise by a factor of 1.2 or fall by a factor of 0.9. The risk-free rate for the period is 3%. The risk-neutral probability of an up move is closest to:',
    '0.4333',
    ['0.5667', 'sign', 'That is the probability of the down move.'],
    ['0.5000', 'formula', 'Risk-neutral probabilities come from the up and down factors and the rate, not equal weights.'],
    'π = (1 + r − d) ÷ (u − d) = (1.03 − 0.90) ÷ (1.20 − 0.90) = 0.13 ÷ 0.30 = 0.4333.');
  Q('l2-option-valuation', 2, 2, 'A dealer is long call options and wants to be delta-neutral. The dealer should:',
    'Sell shares equal to the calls’ delta times the number of options',
    ['Buy shares equal to the delta times the number of options', 'sign', 'A long call already gains when the share rises; the hedge must lose, so shares are sold.'],
    ['Sell put options with the same strike', 'formula', 'Selling puts adds more positive delta, not less.'],
    'A call’s delta is between 0 and 1, so a long call is like owning part of a share. Selling that many shares offsets small price moves.');
  Q('l2-option-valuation', 3, 2, 'Gamma is usually largest for options that are:',
    'At the money and close to expiry',
    ['Deep in the money with a long time to expiry', 'formula', 'Deep in-the-money options already behave like the share, so their delta barely changes.'],
    ['Deep out of the money', 'formula', 'Far out-of-the-money options have delta near zero that hardly moves.'],
    'Gamma measures how fast delta changes. Near the strike and near expiry, a small price move can swing delta from near 0 to near 1.');
  Q('l2-option-valuation', 4, 1, 'All else equal, higher expected volatility of the underlying:',
    'Raises the value of both calls and puts',
    ['Raises calls and lowers puts', 'formula', 'Volatility helps both, because both have limited downside and open upside.'],
    ['Lowers the value of both', 'sign', 'Wider possible outcomes make an option more valuable.'],
    'Vega is positive for long calls and long puts: more volatility means more chance of a large payoff with the loss still capped at the premium.');

  /* ---------- backtesting and simulation ---------- */
  Q('l2-backtesting', 1, 2, 'A backtest ranks stocks each March using company accounts as later restated, not as first published. This is an example of:',
    'Look-ahead bias',
    ['Survivorship bias', 'misread', 'Survivorship bias is about which companies are in the sample, not when data was known.'],
    ['Data snooping', 'misread', 'Data snooping is trying many strategies and keeping the best; this is using data not yet available.'],
    'A backtest should only use information an investor could have had at the time. Restated figures weren’t known then.');
  Q('l2-backtesting', 2, 1, 'A backtest uses only companies that are still listed today. Its results are most likely:',
    'Too good, because companies that failed or were delisted are left out',
    ['Too poor, because winners were taken over and removed', 'sign', 'Dropping failures overstates returns more than dropping takeover targets understates them.'],
    ['Unbiased, because today’s list is the most up to date', 'formula', 'The strategy would have held companies that no longer exist.'],
    'Survivorship bias flatters returns. A point-in-time database that keeps dead companies removes it.');
  Q('l2-backtesting', 3, 2, 'In a rolling-window backtest, the model is:',
    'Fitted on one window of past data, tested on the period after it, then rolled forward and repeated',
    ['Fitted and tested on the same full history', 'formula', 'Testing on the data used to fit the model hides overfitting.'],
    ['Fitted once on the earliest data and never changed', 'misread', 'Rolling means the fitting window moves forward through time.'],
    'Rolling windows copy how a strategy would really be run: decide using what is known, see what happens next, then update.');
  Q('l2-backtesting', 4, 3, 'A team tests 200 versions of a strategy and reports the best one, which has a t-statistic of 2.1. The most appropriate response is to:',
    'Demand a higher hurdle, such as a t-statistic near 3, and test out of sample',
    ['Accept it, because 2.1 is above the usual 2.0 cut-off', 'formula', 'With 200 tries, some will pass 2.0 by luck alone.'],
    ['Reject all quantitative strategies as unreliable', 'misread', 'The remedy is a stricter test, not throwing out the method.'],
    'Data snooping makes the best of many backtests look better than it is. Raising the bar and checking on new data guards against it.');

  /* ---------- machine learning ---------- */
  Q('l2-machine-learning', 1, 1, 'A model fits its training data almost perfectly but predicts poorly on new data. This is most likely:',
    'Overfitting, which can be reduced with cross-validation and a simpler model',
    ['Underfitting, which needs more features', 'sign', 'Underfitting does badly on training data too.'],
    ['A sign the model is ready to use', 'misread', 'Out-of-sample performance is what counts.'],
    'An overfit model has learned noise as well as signal. Penalties, fewer features and validation on unseen data help.');
  Q('l2-machine-learning', 2, 1, 'Grouping companies by similarity when no labels or target variable are given is an example of:',
    'Unsupervised learning, such as k-means clustering',
    ['Supervised learning', 'formula', 'Supervised learning needs a labelled target to predict.'],
    ['Reinforcement learning', 'misread', 'Reinforcement learning learns from rewards for actions, not from grouping data.'],
    'Clustering finds structure in the inputs alone, which is the definition of unsupervised learning.');
  Q('l2-machine-learning', 3, 2, 'LASSO regression differs from ordinary least squares because it:',
    'Adds a penalty on the size of the coefficients, which can shrink some exactly to zero',
    ['Fits a separate line to each cluster of data', 'misread', 'That isn’t what LASSO does.'],
    ['Always uses every feature with larger coefficients', 'sign', 'The penalty pushes coefficients towards zero, not away.'],
    'Because LASSO can set coefficients to zero, it also selects features, which helps against overfitting.');

  /* ---------- dividends and share repurchases ---------- */
  Q('l2-dividends-buybacks', 1, 2, 'A company trades at 50 with earnings per share of 4. It borrows at an after-tax cost of 5% to buy back shares. All else equal, its EPS will most likely:',
    'Rise, because the earnings yield of 8% is above the after-tax cost of debt',
    ['Fall, because interest reduces net income', 'sign', 'Interest does reduce income, but by less than the drop in share count helps EPS.'],
    ['Stay the same, because buybacks only move cash', 'formula', 'The share count and interest cost both change.'],
    'Earnings yield = 4 ÷ 50 = 8%. Buying back shares that earn 8% with debt costing 5% after tax raises EPS.');
  Q('l2-dividends-buybacks', 2, 2, 'A company buys back shares at a price above its book value per share. Its book value per share will:',
    'Fall',
    ['Rise', 'sign', 'Paying more than book value for each share takes out more equity per share than the average.'],
    ['Stay the same', 'formula', 'Only a buyback at exactly book value leaves it unchanged.'],
    'Equity falls by more per share retired than the average share’s book value, so the remaining shares carry less book value each.');
  Q('l2-dividends-buybacks', 3, 2, 'With no taxes or transaction costs, a cash dividend and a share buyback of the same total amount:',
    'Leave shareholders’ total wealth the same',
    ['Make shareholders richer with the buyback', 'formula', 'A buyback shifts value between selling and remaining holders but adds none in total.'],
    ['Make shareholders richer with the dividend', 'formula', 'Cash out of the company is the same either way.'],
    'Either way the same cash leaves the company. Taxes, signalling and flexibility are what make them differ in practice.');

  /* ---------- private company valuation ---------- */
  Q('l2-private-company', 1, 2, 'A valuation needs a 20% discount for lack of control and a 25% discount for lack of marketability. The combined discount is closest to:',
    '40%',
    ['45%', 'formula', 'Discounts combine by multiplying what is left after each, not by adding them.'],
    ['5%', 'formula', 'The discounts don’t net against each other.'],
    'Combined discount = 1 − (1 − 0.20) × (1 − 0.25) = 1 − 0.80 × 0.75 = 40%.');
  Q('l2-private-company', 2, 2, 'An analyst values a controlling stake using prices of minority shares in similar listed companies. The analyst most likely needs to:',
    'Add a control premium',
    ['Apply a discount for lack of control', 'sign', 'Listed share prices already reflect minority stakes; a controlling stake is worth more.'],
    ['Make no adjustment', 'formula', 'Minority and controlling stakes are priced differently.'],
    'The guideline public company method gives a minority, marketable value. Control is worth more, so a premium is added.');
  Q('l2-private-company', 3, 1, 'The owner-manager of a private company pays himself far more than a hired manager would cost. To normalise earnings, the analyst should:',
    'Add back the pay above a market salary',
    ['Deduct a further market salary', 'sign', 'The pay is already in costs; only the excess over market rate is added back.'],
    ['Leave earnings as reported', 'formula', 'Normalised earnings should show what a buyer would earn with a market-paid manager.'],
    'Normalising removes items that wouldn’t continue under new owners, such as above-market owner pay or personal expenses.');

  /* ---------- commodities ---------- */
  Q('l2-commodities', 1, 2, 'A commodity futures curve is in contango. An investor who keeps rolling a long position most likely earns:',
    'A negative roll return, because expiring contracts are sold for less than the new ones cost',
    ['A positive roll return', 'sign', 'Positive roll return comes from backwardation, when longer contracts are cheaper.'],
    ['No roll return, because rolling only changes the expiry date', 'formula', 'Each roll sells one price and buys another, which creates a return.'],
    'In contango, later contracts cost more. A long position that rolls keeps buying high and letting contracts drift down to spot.');
  Q('l2-commodities', 2, 1, 'The total return on a fully collateralised long commodity futures position is made up of:',
    'Price return, roll return and the return on the collateral',
    ['Price return only', 'formula', 'Rolling and the interest on collateral also add to or take from the return.'],
    ['Spot return plus dividends', 'misread', 'Commodities pay no dividends; collateral earns interest instead.'],
    'Investors post cash as collateral, which earns interest, and they roll contracts as they expire, which adds a roll return.');
  Q('l2-commodities', 3, 2, 'Under the theory of storage, a commodity with low inventories relative to demand is most likely to have a futures curve in:',
    'Backwardation',
    ['Contango', 'sign', 'Contango comes with plentiful stocks, when storage costs dominate.'],
    ['Neither, because inventories don’t affect futures prices', 'formula', 'The theory of storage links the curve’s shape to inventories.'],
    'Scarce stocks give holders a convenience yield, which pushes spot prices above futures.');

  /* ---------- growth accounting ---------- */
  Q('l2-growth-accounting', 1, 2, 'Total factor productivity grows 1%, capital 4% and labour 1%. Capital’s share of income is 0.3. Potential GDP growth is closest to:',
    '2.9%',
    ['6.0%', 'formula', 'Capital and labour growth are weighted by their income shares, not added in full.'],
    ['2.2%', 'input', 'That leaves out labour’s contribution of 0.7 × 1%.'],
    'Growth = 1% + 0.3 × 4% + 0.7 × 1% = 1% + 1.2% + 0.7% = 2.9%.');
  Q('l2-growth-accounting', 2, 2, 'In the neoclassical growth model, sustained growth in output per worker in the long run comes from:',
    'Technological progress (total factor productivity)',
    ['Adding more capital per worker', 'formula', 'Diminishing returns mean capital deepening alone fades over time.'],
    ['Faster population growth', 'misread', 'More workers raise total output, not output per worker.'],
    'Each extra unit of capital adds less output, so only rising productivity keeps output per worker growing.');
  Q('l2-growth-accounting', 3, 3, 'Conditional convergence means that:',
    'Countries with the same savings rate, population growth and technology converge to the same income per person',
    ['All countries converge to the same income per person', 'formula', 'That is absolute convergence.'],
    ['Rich countries grow faster than poor ones', 'sign', 'Convergence means poorer countries catch up.'],
    'Poorer countries can grow faster through capital deepening, but only towards their own steady state, which depends on those conditions.');

  /* ---------- intercorporate investments ---------- */
  Q('l2-intercorporate', 1, 1, 'Under the equity method, a dividend received from the investee:',
    'Reduces the carrying amount of the investment',
    ['Is reported as dividend income', 'formula', 'The investor already took its share of the investee’s profit; the dividend returns part of it.'],
    ['Increases the carrying amount', 'sign', 'Cash coming out of the investee lowers the investment.'],
    'The investment rises with the investor’s share of profit and falls with dividends received.');
  Q('l2-intercorporate', 2, 1, 'An investor owns 30% of a company’s voting shares and has a seat on its board. It most likely accounts for the stake using:',
    'The equity method',
    ['Full consolidation', 'formula', 'Consolidation needs control, usually more than half the votes.'],
    ['Fair value through profit or loss', 'formula', 'Significant influence calls for the equity method.'],
    'A 20% to 50% holding plus a board seat signals significant influence, which is accounted for with the equity method.');

  /* ---------- pensions ---------- */
  Q('l2-pensions', 1, 1, 'The discount rate used to measure a defined benefit obligation rises. All else equal, the obligation:',
    'Falls',
    ['Rises', 'sign', 'Future benefits discounted at a higher rate are worth less today.'],
    ['Stays the same', 'formula', 'The obligation is a present value, so it moves with the discount rate.'],
    'A higher discount rate lowers the present value of promised benefits, which improves the plan’s funded status.');

  /* ---------- residual income ---------- */
  Q('l2-residual-income', 1, 1, 'A company’s residual income is positive when:',
    'Its return on equity is above its cost of equity',
    ['Its net income is positive', 'formula', 'Net income must also cover the charge for equity capital.'],
    ['Its dividends exceed its earnings', 'misread', 'Dividends don’t enter residual income.'],
    'Residual income = net income − cost of equity × opening book value. It is positive when ROE beats the cost of equity.');

  /* ---------- credit default swaps ---------- */
  Q('l2-credit-cds', 1, 2, 'After a CDS is entered, the reference company’s credit spread widens. The protection buyer:',
    'Gains, because the protection already bought is now worth more',
    ['Loses, because it pays a fixed premium', 'sign', 'The fixed premium is now cheaper than new protection would cost, which is a gain.'],
    ['Is unaffected until a default happens', 'formula', 'The contract is marked to market as spreads move.'],
    'A wider spread means protection costs more. Holding protection at the old price is worth the difference.');
  Q('l2-credit-cds', 2, 2, 'A CDS has a standard coupon of 1%, but the market credit spread for the name is 3%. At the start, most likely:',
    'The protection buyer pays the seller an upfront amount',
    ['The protection seller pays the buyer upfront', 'sign', 'The seller is under-paid by the 1% coupon, so the buyer makes it up.'],
    ['No upfront payment is made', 'formula', 'An upfront payment balances the gap between the coupon and the spread.'],
    'The upfront payment is roughly the present value of (spread − coupon) over the contract’s life.');

  /* ---------- active management ---------- */
  Q('l2-active-management', 1, 2, 'A manager doubles the number of independent active bets, keeping skill per bet and constraints the same. The information ratio rises by a factor of about:',
    '1.41 (the square root of 2)',
    ['2', 'formula', 'Breadth enters the fundamental law as a square root.'],
    ['4', 'formula', 'That squares the change; the law uses the square root of breadth.'],
    'IR ≈ IC × √BR × TC. Doubling breadth multiplies the IR by √2 ≈ 1.41.');
  Q('l2-active-management', 2, 2, 'A long-only constraint on an active portfolio most likely:',
    'Lowers the transfer coefficient and so the information ratio',
    ['Raises the transfer coefficient', 'sign', 'Constraints stop the manager acting fully on forecasts, which lowers TC.'],
    ['Has no effect on the information ratio', 'formula', 'The transfer coefficient is part of the fundamental law.'],
    'The transfer coefficient measures how well forecasts turn into weights. Not being able to short underweight names limits that.');

  /* ---------- cost of capital ---------- */
  Q('l2-cost-of-capital', 1, 2, 'When valuing a company in an emerging market with a developed-market CAPM, analysts often add:',
    'A country risk premium to the equity risk premium',
    ['Nothing, because beta already captures country risk', 'formula', 'A developed-market beta usually misses risks specific to the country.'],
    ['A discount to the cost of equity for faster growth', 'sign', 'Growth goes in the cash flows, not as a cut to the discount rate.'],
    'A country risk premium, often based on the sovereign spread scaled by relative volatility, covers political and economic risks.');
  Q('l2-cost-of-capital', 2, 1, 'A company with debt faces a higher corporate tax rate. All else equal, its weighted average cost of capital:',
    'Falls, because the after-tax cost of debt falls',
    ['Rises', 'sign', 'Interest is tax deductible, so a higher rate makes debt cheaper after tax.'],
    ['Is unchanged, because the pre-tax cost of debt is the same', 'formula', 'WACC uses the after-tax cost of debt.'],
    'After-tax cost of debt = rd × (1 − t). A higher t lowers it and so lowers WACC.');

  /* ---------- real estate ---------- */
  Q('l2-real-estate', 1, 1, 'Investors start demanding a higher capitalisation rate for office buildings. With net operating income unchanged, values:',
    'Fall',
    ['Rise', 'sign', 'Value = NOI ÷ cap rate, so a higher cap rate gives a lower value.'],
    ['Stay the same, because rents are unchanged', 'formula', 'The price paid per unit of income has changed.'],
    'A cap rate is like an earnings yield. When buyers want a higher yield, they pay less for the same income.');
  Q('l2-real-estate', 2, 2, 'A building earns net operating income of 6 million a year. Similar buildings sell at a cap rate of 7.5%. Its value by direct capitalisation is closest to:',
    '80 million',
    ['45 million', 'formula', 'That multiplies by 7.5 instead of dividing by 7.5%.'],
    ['85.7 million', 'input', 'That uses a 7% cap rate.'],
    'Value = NOI ÷ cap rate = 6 ÷ 0.075 = 80 million.');

  /* ---------- FCFF and FCFE ---------- */
  Q('l2-fcff-fcfe', 1, 1, 'All else equal, net new borrowing during the year makes free cash flow to equity:',
    'Higher, because the borrowed cash is available to shareholders',
    ['Lower, because debt must be repaid', 'sign', 'Repayments reduce FCFE when they happen; net new borrowing adds to it now.'],
    ['Unchanged, because borrowing is a financing flow', 'formula', 'FCFE = FCFF − interest × (1 − t) + net borrowing.'],
    'FCFF ignores financing, but FCFE counts cash that reaches shareholders, including what lenders add.');

  /* ---------- valuing swaps ---------- */
  Q('l2-valuing-forwards-swaps', 1, 1, 'A company enters a pay-fixed, receive-floating interest rate swap at market rates. Rates then rise. The swap’s value to the company becomes:',
    'Positive',
    ['Negative', 'sign', 'The company still pays the old, lower fixed rate while receiving more on the floating leg.'],
    ['Zero, because swaps are always worth zero', 'formula', 'A swap is worth zero only at the start.'],
    'The fixed payer is like someone who borrowed at a fixed rate and lent at a floating rate; higher rates help them.');
  Q('l2-active-management', 3, 1, 'In the fundamental law of active management, the information coefficient measures:',
    'The correlation between the manager’s forecasts of active returns and the active returns that follow',
    ['Active return divided by active risk', 'formula', 'That is the information ratio.'],
    ['The number of independent bets a year', 'misread', 'That is breadth.'],
    'The information coefficient is a measure of skill: how well forecasts line up with what actually happens.');
  Q('l2-real-estate', 3, 2, 'Compared with an appraisal-based index of directly owned property, a REIT index most likely shows:',
    'Higher short-term volatility and a closer link to the stock market',
    ['Lower volatility, because REITs are diversified', 'sign', 'Appraisal-based indexes are smoothed, which makes them look less volatile.'],
    ['No link to property values', 'misread', 'REITs own property, so values feed through over time.'],
    'Appraisals lag and smooth market moves. REIT prices react daily, so they look riskier in the short run though they track property over longer periods.');
})();
