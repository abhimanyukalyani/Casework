/* Learn it first: Level II teaching, written for this site. Same format as learn-l1.js; tests/learn-check.mjs
   works every number in `checks` again. */
(function () {
  const LEARN = window.LEARN = window.LEARN || {};
  const L = (id, o) => { LEARN[id] = o; };

  L('l2-intercorporate', {
    idea: [
      'How you account for owning part of another company depends on how much say you have. Little influence: hold it as a financial asset at fair value. Significant influence (often 20% to 50%): the **equity method**, a one-line share of its profit. Control: **consolidate**, adding all its assets, liabilities, revenue and costs to your own.',
      'In an acquisition, anything you pay above your share of the target’s net assets at fair value is **goodwill**. The rest of the target, owned by others, shows as **non-controlling interest**. IFRS lets you value that interest at fair value (full goodwill) or at its share of net assets (partial goodwill); US GAAP requires full goodwill.'
    ],
    everyday: 'Paying 900 for 80% of a café whose fittings, stock and lease are worth 1,000 in total means you paid 100 more than your share of the things you can count. That extra is for the regulars, the name and the recipes: goodwill.',
    setup: 'Pay 900 for 80% of a firm whose identifiable net assets are worth 1,000 at fair value.',
    steps: [
      'Your share of net assets at fair value = 80% × 1,000 = 800.',
      'Partial goodwill = 900 − 800 = **100**. Non-controlling interest = 20% × 1,000 = 200.',
      'Full goodwill instead values the whole firm at 900 ÷ 0.8 = 1,125 (if that is its fair value). Goodwill = 1,125 − 1,000 = **125**; non-controlling interest = 225.',
      'Total assets and equity are 25 higher under full goodwill, so ratios like return on assets come out a little lower.'
    ],
    result: 'Partial goodwill 100, full goodwill 125: the difference is the non-controlling owners’ share of goodwill.',
    traps: [
      'Using book values instead of fair values for the target’s net assets.',
      'Goodwill is not amortised; it is tested for impairment.',
      'Under the equity method, dividends received reduce the investment; they are not income.',
      'Consolidation adds 100% of the subsidiary’s lines even when you own 80%; the outside share appears only in non-controlling interest.'
    ],
    links: [['l1-long-lived-assets', 'Goodwill impairment works like other impairments.'], ['l2-fx-translation', 'A foreign subsidiary must be translated before it is consolidated.']],
    checks: [['900-0.8*1000', '100'], ['900/0.8-1000', '125']]
  });

  L('l2-pensions', {
    idea: [
      'In a **defined benefit** plan the company promises a pension and carries the risk of paying it. The promise is measured as the **defined benefit obligation**: the present value of pensions already earned. The plan assets set aside to pay it are measured at fair value. Obligation minus assets is the deficit on the balance sheet.',
      'The obligation grows each year by the pension newly earned (**service cost**) and by interest, shrinks by pensions paid, and jumps up or down with **actuarial** changes in assumptions such as the discount rate or life expectancy.'
    ],
    everyday: 'Promising your helper a lump sum when they retire, in return for each year they work, builds up a debt every year they stay, plus interest on it because the payment is in the future. If they’re likely to live longer than you thought, the debt is bigger than you thought.',
    setup: 'Opening obligation 1,000, service cost 40, interest 50, benefits paid 60, actuarial loss 20.',
    steps: [
      'Start: 1,000.',
      'Add service cost 40 and interest 50: 1,090.',
      'Take off benefits paid 60: 1,030.',
      'Add the actuarial loss 20: closing obligation **1,050**.',
      'Under IFRS, service cost and net interest go through profit or loss; the actuarial loss goes to other comprehensive income.'
    ],
    result: 'The obligation closes at 1,050.',
    traps: [
      'Benefits paid reduce both the obligation and the plan assets, so they don’t change the deficit.',
      'A higher discount rate makes the obligation smaller (and gives an actuarial gain).',
      'Under US GAAP, the expected return on assets and amortisation of past items also run through profit; under IFRS net interest uses the discount rate for both sides.'
    ],
    links: [['l1-time-value', 'The obligation is a present value.'], ['l3-immunisation', 'Pension funds match assets to these liabilities.']],
    checks: [['1000+40+50-60+20', '1,050']]
  });

  L('l2-fx-translation', {
    idea: [
      'Before a parent can add up a foreign subsidiary’s accounts, it has to convert them into its own currency. Which rate applies depends on how independent the subsidiary is.',
      'A self-contained subsidiary uses the **current rate method**: everything at today’s rate, with the gain or loss going to equity (other comprehensive income), so net income stays steady. A subsidiary that is really an extension of the parent uses the **temporal method**: cash, receivables and debt (**monetary** items) at today’s rate, inventory and fixed assets at the old rates, with gains or losses going through net income.'
    ],
    everyday: 'If you hold money abroad and the currency weakens, the cash is worth less in your own money straight away; a house you own there is a different matter, which depends on whether you think of it at today’s or at the day-you-bought-it value.',
    setup: 'A subsidiary holds cash 100, inventory 200 and debt 150, all in its own currency. The currency weakens 10%, from 1.00 to 0.90 of the parent’s currency.',
    steps: [
      'Current rate method: the exposure is net assets, 100 + 200 − 150 = 150. A 0.10 fall gives a translation loss of **15**, in equity.',
      'Temporal method: only monetary items are exposed. Net monetary position = 100 − 150 = −50, a net liability.',
      'A weaker currency shrinks that liability: −50 × (0.90 − 1.00) = a gain of **5**, in net income.'
    ],
    result: 'The same move is a 15 loss in equity under one method and a 5 gain in net income under the other.',
    traps: [
      'Under the temporal method, cost of goods sold and depreciation use historical rates, which changes margins.',
      'A subsidiary in a hyperinflationary economy uses the temporal method under US GAAP; IFRS restates for inflation first.',
      'Ratios mixing balance sheet and income statement items can change under translation even when nothing real happened.'
    ],
    links: [['l1-fx-cross-rates', 'Reading the exchange rates.'], ['l2-intercorporate', 'What happens after translation: consolidation.']],
    checks: [['(100+200-150)*0.10', '15'], ['-50*(0.90-1.00)', '5']]
  });

  L('l2-share-pay-banks', {
    idea: [
      'Pay in shares or options is a real cost even though no cash leaves. It is measured at **fair value when granted** and spread as an expense over the years staff must stay to earn it (the vesting period).',
      'Banks are read differently from other firms: their raw material is money. Analysts look at capital (can it absorb losses?), asset quality (will the loans be repaid?), earnings, liquidity and sensitivity to rates. The key capital test is **CET1 capital ÷ risk-weighted assets**.'
    ],
    everyday: 'A bank is like a lender who has borrowed most of the money they lend out. The thinner their own stake, the smaller the share of bad loans they can take before they can’t pay back their own lenders.',
    setup: 'Options worth 300 at grant vest over 3 years. A bank has CET1 capital of 12 and risk-weighted assets of 150.',
    steps: [
      'Option expense = 300 ÷ 3 = **100** a year for three years, whatever happens to the share price later.',
      'CET1 ratio = 12 ÷ 150 = **8%**.',
      'Compare with the bank’s required minimum plus buffers; a ratio near the line leaves little room for loan losses.'
    ],
    result: 'The firm books 100 of option cost a year, and the bank holds 8% loss-absorbing capital against its risk-weighted assets.',
    traps: [
      'Revaluing equity-settled options each year. Only cash-settled awards are remeasured.',
      'Using total assets for a capital ratio that needs risk-weighted assets.',
      'A high loan-to-deposit ratio means less liquidity, not more strength.'
    ],
    links: [['l2-credit-cds', 'Expected loss on a loan book.'], ['l1-leverage', 'Banks are highly levered firms.']],
    checks: [['300/3', '100'], ['12/150*100', '8']]
  });

  L('l2-fcff-fcfe', {
    idea: [
      '**Free cash flow** is what a business throws off after paying for what it needs to keep growing. **FCFF** is cash for all providers of capital, so it is discounted at the weighted average cost of capital to value the whole firm. **FCFE** is what is left for shareholders after debt payments, discounted at the cost of equity to value the shares directly.',
      'Most valuations have a fast-growth stage and then a steady stage. The steady stage is captured by a **terminal value**, using the growth formula one year after the fast growth ends, and it is often most of the answer.'
    ],
    everyday: 'Valuing a small rental business: what matters is the rent left after repairs and new furniture, not the profit on paper. If you borrowed to buy it, your share is what remains after the loan payments.',
    setup: 'FCFE is 8.00 now and grows 15% a year for 4 years, then 5% forever. Required return 11%.',
    steps: [
      'FCFE for years 1 to 4: 9.20, 10.58, 12.17, 13.99.',
      'Their present value at 11% adds up to **34.99**.',
      'Terminal value at year 4 = 13.99 × 1.05 ÷ (0.11 − 0.05) = **244.86**. Discounted 4 years: **161.30**.',
      'Value = 34.99 + 161.30 = **196.29**.'
    ],
    result: 'The share is worth about 196.29, and about 82% of that comes from the terminal value.',
    traps: [
      'Discounting FCFF at the cost of equity, or FCFE at the WACC.',
      'Discounting the terminal value by 5 years instead of 4: it is a value at the end of year 4.',
      'Small changes to the long-run growth rate or discount rate move the terminal value a lot.',
      'Net borrowing adds to FCFE; repaying debt takes from it.'
    ],
    links: [['l1-cash-flow-indirect', 'Free cash flow starts from cash flow from operations.'], ['l2-cost-of-capital', 'The discount rates.'], ['l2-residual-income', 'Another way to value the same equity.']],
    checks: [['8*1.15', '9.20'], ['8*1.15**2', '10.58'], ['8*1.15**3', '12.17'], ['8*1.15**4', '13.99'], ['[1,2,3,4].reduce((a,t)=>a+8*1.15**t/1.11**t,0)', '34.99'], ['8*1.15**4*1.05/0.06', '244.86'], ['8*1.15**4*1.05/0.06/1.11**4', '161.30'], ['[1,2,3,4].reduce((a,t)=>a+8*1.15**t/1.11**t,0)+8*1.15**4*1.05/0.06/1.11**4', '196.29']]
  });

  L('l2-residual-income', {
    idea: [
      'Accounting profit ignores the cost of shareholders’ money. **Residual income** charges for it: net income minus the required return on the book value of equity. A firm only creates value when it earns more than its cost of equity on that book value.',
      'Value = book value today + present value of future residual income. It suits firms that pay no dividends or have negative free cash flow, and it puts less weight on a far-off terminal value than dividend or cash flow models.'
    ],
    everyday: 'A shop that makes 15,000 a year on 100,000 of the owner’s money has done well only if the owner couldn’t have earned more than 15% elsewhere. Earning 15% against a 10% alternative leaves 5,000 of real gain.',
    setup: 'Book value 20 a share, return on equity 15%, cost of equity 10%. Assume that spread lasts forever with no growth.',
    steps: [
      'Residual income = (15% − 10%) × 20 = **1.00** a share this year.',
      'Present value of 1.00 a year forever at 10% = 1.00 ÷ 0.10 = 10.',
      'Value = 20 + 10 = **30**, or 1.5 times book value.'
    ],
    result: 'The share is worth 30: 20 of book value plus 10 for earning above its cost of equity.',
    traps: [
      'Using the end-of-year book value; the charge is on the capital in place at the start of the year.',
      'Residual income that fades away (a persistence factor below 1) gives a lower value than one that lasts.',
      'Accounting items that skip the income statement (some OCI items) can break the clean surplus link; adjust for them.'
    ],
    links: [['l1-ddm-multiples', 'Price to book from the same inputs.'], ['l2-fcff-fcfe', 'Cash flow models for the same equity.']],
    checks: [['(0.15-0.10)*20', '1.00'], ['20+1/0.10', '30']]
  });

  L('l2-rate-tree-callable', {
    idea: [
      'A **binomial interest rate tree** lays out the paths rates might take. You value a bond by starting at maturity and working backwards: at each node, the value is the average of the two values ahead, plus the coupon, discounted at that node’s rate.',
      'A **callable** bond lets the issuer buy it back at a set price. At any node where the bond is worth more than the call price, the issuer calls it, so the value is capped there. The gap between the straight bond and the callable bond is the value of that call option.'
    ],
    everyday: 'A fixed-rate home loan that you can repay early whenever rates fall is great for you and costly for the lender. A callable bond gives the issuer the same right, so investors pay less for it.',
    setup: 'A 2-year bond with a 5% annual coupon, callable at 100 at year 1. The year-0 rate is 4%; at year 1 the rate is 6% (up) or 4% (down), each equally likely.',
    steps: [
      'Year 1, up node: the final 105 discounted at 6% = **99.06**.',
      'Year 1, down node: 105 at 4% = **100.96**. Above 100, so the issuer calls: the value is capped at 100.',
      'Straight bond today: average of (99.06 + 5) and (100.96 + 5), discounted at 4% = **100.97**.',
      'Callable bond today: average of (99.06 + 5) and (100 + 5), discounted at 4% = **100.51**.',
      'Value of the call option = 100.97 − 100.51 = **0.46**.'
    ],
    result: 'The call is used only in the low-rate state, and it costs the investor 0.46.',
    traps: [
      'Adding the coupon at the node before checking the call price. Compare the bond’s value without that coupon to the call price.',
      'A putable bond is the reverse: the value has a floor at the put price, and the put adds value.',
      'The option-adjusted spread is the spread over the tree that makes the model price match the market price, after the option is taken out.'
    ],
    links: [['l1-spot-forward-par', 'The tree is built to fit today’s spot curve.'], ['l1-bond-duration', 'Callable bonds can have negative convexity.'], ['l2-option-valuation', 'The same backward-working tree, for options.']],
    checks: [['105/1.06', '99.06'], ['105/1.04', '100.96'], ['(0.5*(105/1.06+5)+0.5*(105/1.04+5))/1.04', '100.97'], ['(0.5*(105/1.06+5)+0.5*105)/1.04', '100.51'], ['(0.5*(105/1.06+5)+0.5*(105/1.04+5))/1.04-(0.5*(105/1.06+5)+0.5*105)/1.04', '0.46']]
  });

  L('l2-credit-cds', {
    idea: [
      'Credit risk comes down to two questions: how likely is the borrower to default, and how much is lost if it does? **Expected loss = probability of default × loss given default**, where loss given default is 1 − the recovery rate.',
      'A **credit default swap** is insurance against default: the buyer pays a fixed coupon each year and is paid the loss if a credit event happens. When the market’s credit spread is above the fixed coupon, the buyer also pays an upfront amount, roughly (spread − coupon) × the CDS’s duration.'
    ],
    everyday: 'Lending to a friend who has a 2% chance of not paying you back, and who would repay 40% even then, costs you 1.2% of the loan on average. You’d want at least that much extra interest.',
    setup: 'Probability of default 2%, recovery 40%. A 5-year CDS has a 1% fixed coupon, the credit spread is 2% and the CDS duration is 4.',
    steps: [
      'Loss given default = 1 − 40% = 60%.',
      'Expected loss = 2% × 60% = **1.2%** of the exposure.',
      'CDS upfront ≈ (2% − 1%) × 4 = **4%** of notional, paid by the protection buyer.'
    ],
    result: 'Expect to lose 1.2% a year, and to pay 4% upfront for 5-year protection at a 1% coupon.',
    traps: [
      'Using the recovery rate where loss given default belongs.',
      'Probabilities of default compound: the chance of surviving 5 years is (1 − annual hazard rate)⁵, not 1 − 5 × the rate.',
      'Buying protection is a short credit position: it gains when the credit worsens.'
    ],
    links: [['l1-securitization', 'Losses by seniority.'], ['l3-credit-strategies', 'Spread duration and credit positioning.'], ['l3-private-debt', 'Recovery in a restructuring.']],
    checks: [['0.02*0.6*100', '1.2'], ['(2-1)*4', '4']]
  });

  L('l2-valuing-forwards-swaps', {
    idea: [
      'A forward or swap is worth nothing on the day it is agreed: the terms are set so neither side pays. After that its value moves with the market. For a long forward, value = (today’s forward price for the same date − the agreed price), discounted to today.',
      'A swap is a bundle of fixed-for-floating payments. When rates rise, the side paying fixed is better off: it locked in a lower rate. Its value is the gap between the new swap rate and the old one, times the notional, times the sum of the discount factors for the payments left.'
    ],
    everyday: 'Agreeing in January to buy a used car in July for 105: if by April the going July price is 108, your deal is worth about 3 to you, a little less because you only get it in July.',
    setup: 'A long forward agreed at 105 now has 6 months left; the new forward price for that date is 108 and the rate is 5% a year. Separately, a pay-fixed swap at 3% has 2 annual payments left, notional 100, and the current 2-year swap rate is 4%.',
    steps: [
      'Forward value = (108 − 105) ÷ 1.05^0.5 = **2.93** to the long side.',
      'Discount factors at 4%: 1 ÷ 1.04 + 1 ÷ 1.04² = **1.8861**.',
      'Swap value to the fixed payer = (4% − 3%) × 100 × 1.8861 = **1.89**.'
    ],
    result: 'The forward is worth 2.93 to its buyer and the swap 1.89 to the fixed payer.',
    traps: [
      'Forgetting to discount the forward gain over the time left.',
      'Thinking the fixed payer loses when rates rise; it gains.',
      'For currency swaps, the principal is usually exchanged, so value both currencies’ bonds.'
    ],
    links: [['l1-forward-pricing', 'How the forward price is set at the start.'], ['l3-overlay-derivatives', 'Using swaps and futures to change duration.']],
    checks: [['3/Math.sqrt(1.05)', '2.93'], ['1/1.04+1/1.04**2', '1.8861'], ['0.01*100*(1/1.04+1/1.04**2)', '1.89']]
  });

  L('l2-option-valuation', {
    idea: [
      'An option can be copied with the share and borrowing: choose a number of shares (the **hedge ratio**, or delta) so that the mix pays exactly what the option pays in every state. If the copy costs a certain amount, so must the option.',
      'That gives **risk-neutral** pricing: weight the payoffs by special probabilities that make the share earn the risk-free rate, then discount at the risk-free rate. Delta also tells a dealer how many shares to hold to hedge, and the hedge has to be changed as the share moves (gamma).'
    ],
    everyday: 'If a ticket to a concert pays out 20 when the band turns up and nothing if not, and you can build the same result from things with known prices, the ticket must cost the same as those things.',
    setup: 'A share at 100 will be 120 or 90 in a year. A call with a strike of 100. Interest rate 5%.',
    steps: [
      'Call payoffs: 20 if up, 0 if down.',
      'Risk-neutral probability of up = (1.05 − 0.90) ÷ (1.20 − 0.90) = 0.5.',
      'Call value = 0.5 × 20 ÷ 1.05 = **9.52**.',
      'Hedge ratio = (20 − 0) ÷ (120 − 90) = **0.667** shares per call.',
      'A dealer short 1,000 calls with a delta of 0.6 buys 600 shares, and buys or sells more as delta changes.'
    ],
    result: 'The call is worth 9.52, and each one is hedged with about two-thirds of a share.',
    traps: [
      'Using real-world probabilities instead of risk-neutral ones.',
      'Delta hedging works for small moves; gamma makes the hedge drift for big ones.',
      'In Black-Scholes-Merton, N(d2) is the risk-neutral probability of finishing in the money, and N(d1) is the delta of a call.'
    ],
    links: [['l1-put-call-parity', 'The put follows from the call.'], ['l2-rate-tree-callable', 'The same tree logic for bonds.'], ['l3-option-strategies', 'Putting options to work in portfolios.']],
    checks: [['0.5*20/1.05', '9.52'], ['20/30', '0.667']]
  });

  L('l2-regression', {
    idea: [
      'A multiple regression explains one variable using several others at once. Each slope says how much the result moves for a one-unit change in that variable, holding the others fixed. A **t-test** checks each slope; the **F-test** checks whether all the variables together explain anything.',
      'Regression assumes the errors are well behaved. When they aren’t, the estimates or their standard errors go wrong: **heteroskedasticity** (errors spread unevenly), **serial correlation** (errors follow each other) and **multicollinearity** (the explaining variables move together).'
    ],
    everyday: 'Trying to tell whether ice-cream sales rise because of heat or because of holidays, when the hot weeks are the holiday weeks: both seem to matter together, but you can’t pin either down. That is multicollinearity.',
    setup: 'A model with 3 variables on 30 observations has R² of 0.90 and a significant F-test, but no slope is significant on its own.',
    steps: [
      'High R² and a significant F, with no significant t-statistics, is the classic sign of **multicollinearity**.',
      'Adjusted R² = 1 − (1 − 0.90) × (30 − 1) ÷ (30 − 3 − 1) = **0.8885**: a little lower, as it penalises extra variables.',
      'The fix: drop one of the variables that move together, or combine them.'
    ],
    result: 'The variables explain the result together, but the model can’t say which one matters.',
    traps: [
      'Heteroskedasticity and positive serial correlation both make standard errors too small, so t-statistics look too strong.',
      'Serial correlation is tested with Durbin-Watson or Breusch-Godfrey; heteroskedasticity with Breusch-Pagan.',
      'Multicollinearity does not bias the slopes; it makes them unreliable.'
    ],
    links: [['l1-hypothesis-testing', 'The t-test behind every slope.'], ['l2-time-series', 'Regressions on data over time have their own problems.'], ['l2-machine-learning', 'Methods for when there are many variables.']],
    checks: [['1-(1-0.90)*(30-1)/(30-3-1)', '0.8885']]
  });

  L('l2-parity-conditions', {
    idea: [
      'Exchange rates and interest rates are tied together. **Covered interest parity** says the forward rate must make it pointless to borrow in one currency and lend in another with the currency risk hedged: the higher-interest currency trades at a forward **discount**.',
      'The uncovered version (no hedge) says the higher-interest currency is expected to weaken by the gap. It often fails in the short run, which is what the carry trade bets on.'
    ],
    everyday: 'If rupee deposits pay 7% and dollar deposits 4%, a bank can’t offer you a guaranteed exchange rate in a year that lets you earn 7% in rupees and swap back into more dollars than 4% would give. The forward rate takes the extra interest away.',
    setup: 'Spot USD/INR 83 (rupees per dollar). One-year rates: INR 7%, USD 4%.',
    steps: [
      'Forward = spot × (1 + rupee rate) ÷ (1 + dollar rate).',
      'Forward = 83 × 1.07 ÷ 1.04 = **85.39**.',
      'More rupees per dollar forward: the rupee trades at a forward discount because it pays more interest.'
    ],
    result: 'The one-year forward is about 85.39 rupees per dollar.',
    traps: [
      'Putting the rates the wrong way up. The price currency’s rate goes on top.',
      'Covered parity holds by arbitrage; uncovered parity, purchasing power parity and the Fisher effect are long-run tendencies.',
      'Real interest rate parity: if real rates are equal, interest gaps only reflect expected inflation.'
    ],
    links: [['l1-fx-cross-rates', 'Reading and crossing the quotes.'], ['l3-currency-management', 'Hedging decisions in a portfolio.']],
    checks: [['83*1.07/1.04', '85.39']]
  });

  L('l2-active-management', {
    idea: [
      'Active managers try to beat a benchmark. Their skill is measured by the **information ratio**: active return ÷ active risk. The **fundamental law** splits it into how good each call is (the **information coefficient**, the correlation between forecasts and results) and how many independent calls they make (breadth).',
      'IR ≈ IC × √breadth, and in practice it is scaled down by the **transfer coefficient**, how well constraints let the forecasts reach the portfolio.'
    ],
    everyday: 'A weather forecaster who is only slightly better than a coin toss can still be valuable if they make thousands of forecasts, because small edges add up across many independent calls.',
    setup: 'Information coefficient 0.05 across 400 independent bets. Then a transfer coefficient of 0.6.',
    steps: [
      'IR = 0.05 × √400 = 0.05 × 20 = **1.0**.',
      'With constraints: IR = 0.6 × 0.05 × 20 = **0.6**.'
    ],
    result: 'A small edge on many bets gives an information ratio of 1.0, cut to 0.6 by constraints.',
    traps: [
      'Breadth means independent bets; 400 stocks that move together are not 400 bets.',
      'The Sharpe ratio uses total return over the risk-free rate; the information ratio uses return over the benchmark.',
      'Adding active risk does not raise the information ratio; it scales active return up and down.'
    ],
    links: [['l1-capm-sml', 'Alpha against a benchmark.'], ['l3-equity-strategies', 'Active share and active risk in equity portfolios.'], ['l3-attribution', 'Measuring where active return came from.']],
    checks: [['0.05*Math.sqrt(400)', '1.0'], ['0.6*0.05*Math.sqrt(400)', '0.6']]
  });

  L('l2-ethics-vignettes', {
    idea: [
      'Level II ethics comes as vignettes: a story with several people and several possible breaches. Read for actions, not job titles, and ask for each one: did this put clients and markets first, and was anything that could bias the work disclosed?',
      'Research independence is a common theme. An analyst’s rating must reflect their own judgement; pressure from the investment banking side, from the company or from a big client is exactly what Standard I(B) on independence and objectivity guards against.'
    ],
    everyday: 'A restaurant critic who softens a review after a call from the newspaper’s advertising team has stopped being a critic. Readers relied on the review being the critic’s honest view.',
    setup: 'A research analyst plans a Sell rating. The firm’s banking team, which is pitching the company, calls to “discuss the tone”. The analyst changes it to Hold.',
    steps: [
      'The change came from pressure, not new information, so the analyst breached independence and objectivity.',
      'The firm should keep research and banking apart (information barriers) and not tie analyst pay to banking deals.',
      'If the analyst’s view did change for good reasons, they should be able to show the research behind it.'
    ],
    result: 'Changing a rating under banking pressure breaks the independence standard, for the analyst and the firm’s procedures.',
    traps: [
      'Assuming a supervisor’s instruction excuses the breach.',
      'Missing a second breach in the same vignette, such as not disclosing a holding in the stock.',
      'Thinking a breach needs harm; the standards are about conduct.'
    ],
    links: [['l1-ethics', 'The standards themselves.'], ['l3-ethics-gips', 'Ethics and fair performance reporting.']],
    checks: []
  });

  L('l2-time-series', {
    idea: [
      'A time series is one variable over time. An **autoregressive** model, AR(1), forecasts the next value from the last: x(t) = b0 + b1 x(t−1). If b1 is between −1 and 1, the series is pulled back towards a long-run level, the **mean-reverting level**, b0 ÷ (1 − b1).',
      'If b1 is 1 the series has a **unit root**: a random walk with no level to come back to, and the usual regression results can’t be trusted. Test for it before you forecast; difference the data if you find one.'
    ],
    everyday: 'A rubber band pulled away from a peg springs back towards it, quickly at first and then gently. A mean-reverting series behaves like that; a random walk is like a ball on a flat floor with nothing pulling it anywhere.',
    setup: 'x(t) = 1.2 + 0.4 x(t−1), and the latest value is 3.',
    steps: [
      'Mean-reverting level = 1.2 ÷ (1 − 0.4) = **2.0**.',
      'Next value: 1.2 + 0.4 × 3 = **2.4**.',
      'The one after: 1.2 + 0.4 × 2.4 = **2.16**, moving towards 2.0.'
    ],
    result: 'Starting at 3, the series falls towards its long-run level of 2.0.',
    traps: [
      'Forecasting two steps ahead with the actual value instead of the first forecast.',
      'Seasonality shows as a significant autocorrelation at the seasonal lag (for example lag 4 in quarterly data); add that lag.',
      'Regressing one random walk on another can show a strong link that isn’t there, unless the two are cointegrated.'
    ],
    links: [['l2-regression', 'The same regression tools, with time effects.'], ['l2-backtesting', 'Testing a strategy over a history.']],
    checks: [['1.2/(1-0.4)', '2.0'], ['1.2+0.4*3', '2.4'], ['1.2+0.4*2.4', '2.16']]
  });

  L('l2-machine-learning', {
    idea: [
      'Machine learning finds patterns in data without a model you wrote down first. The central danger is **overfitting**: learning the noise in the training data so well that the model fails on new data. That is why models are judged on data they haven’t seen.',
      'A classifier is judged with a **confusion matrix**. **Precision** asks: of everything flagged, how much was right? **Recall** asks: of everything that should have been flagged, how much was caught? **F1** balances the two.'
    ],
    everyday: 'A spam filter that marks almost nothing as spam has high precision but lets spam through (low recall); one that marks everything catches all spam but buries real mail. You want a sensible balance.',
    setup: 'A model flags 50 firms as likely to cut dividends: 40 do (true positives), 10 don’t (false positives). It misses 20 that do (false negatives).',
    steps: [
      'Precision = 40 ÷ (40 + 10) = **0.80**.',
      'Recall = 40 ÷ (40 + 20) = **0.667**.',
      'F1 = 2 × 0.80 × 0.667 ÷ (0.80 + 0.667) = **0.73**.'
    ],
    result: 'Four in five flags are right, but a third of real cuts are missed.',
    traps: [
      'Mixing up precision and recall: precision’s denominator is what you flagged, recall’s is what was really there.',
      'Supervised learning has labelled outcomes; unsupervised learning (such as clustering) does not.',
      'For a project, cleaning and preparing the data usually takes most of the time.'
    ],
    links: [['l2-regression', 'The classic method ML extends.'], ['l2-backtesting', 'Overfitting is data snooping by another name.']],
    checks: [['40/50', '0.80'], ['40/60', '0.667'], ['2*0.8*(2/3)/(0.8+2/3)', '0.73']]
  });

  L('l2-cost-of-capital', {
    idea: [
      'Beta reflects both the business and how much debt the firm carries. To use another company’s beta, first strip out its debt to get an **asset beta** (business risk only), then add back your target’s debt.',
      'Equity beta = asset beta × [1 + (1 − tax rate) × debt ÷ equity]. For firms in riskier countries, analysts often add a **country risk premium** to the cost of equity.'
    ],
    everyday: 'Two people with the same job and salary have the same income risk; the one with a big mortgage has a much shakier bank balance. Asset beta is the job; equity beta is the job plus the mortgage.',
    setup: 'Asset beta 0.8, debt-to-equity 0.5, tax rate 25%. Risk-free rate 4%, market risk premium 6%.',
    steps: [
      'Tax-adjusted debt to equity = (1 − 0.25) × 0.5 = 0.375.',
      'Equity beta = 0.8 × 1.375 = **1.10**.',
      'Cost of equity = 4% + 1.10 × 6% = **10.6%**.'
    ],
    result: 'Adding the firm’s debt lifts beta from 0.8 to 1.10 and the cost of equity to 10.6%.',
    traps: [
      'Leaving out the tax adjustment, or using debt to total capital where the formula needs debt to equity.',
      'Using book values when market values of debt and equity are available.',
      'Adding the country risk premium to the whole cost of capital instead of to equity.'
    ],
    links: [['l1-capm-sml', 'The CAPM gives the cost of equity.'], ['l2-fcff-fcfe', 'These rates discount free cash flows.'], ['l1-leverage', 'Why debt magnifies risk.']],
    checks: [['0.8*(1+0.75*0.5)', '1.10'], ['4+0.8*(1+0.75*0.5)*6', '10.6']]
  });

  L('l2-dividends-buybacks', {
    idea: [
      'A buyback returns cash by buying shares back. It doesn’t change the value of the firm by itself, but it does change earnings per share: there are fewer shares, and less cash or more debt.',
      'Whether EPS goes up depends on a simple comparison: if the **earnings yield** of the shares bought (EPS ÷ price) is higher than the after-tax cost of the money used, EPS rises.'
    ],
    everyday: 'Borrowing at 3.75% after tax to buy back a share of something that earns 5% a year leaves you better off per share, at the cost of more debt.',
    setup: 'Earnings 100, 50 shares at 40. Borrow 400 at 5% (25% tax) and buy back 10 shares.',
    steps: [
      'EPS before = 100 ÷ 50 = **2.00**.',
      'After-tax interest = 400 × 5% × (1 − 0.25) = 15. Earnings fall to 85.',
      'Shares fall to 40. EPS after = 85 ÷ 40 = **2.125**.',
      'Check: earnings yield 2 ÷ 40 = 5% beats the after-tax cost of debt of 3.75%, so EPS rises.'
    ],
    result: 'EPS rises from 2.00 to 2.125, paid for with more debt and more risk.',
    traps: [
      'Thinking higher EPS means higher value; the extra debt raises risk and the cost of equity.',
      'Buying back above book value per share lowers book value per share.',
      'A dividend and a buyback of the same size leave shareholders’ wealth the same before taxes.'
    ],
    links: [['l1-ddm-multiples', 'Dividends and value.'], ['l2-cost-of-capital', 'More debt, higher equity beta.']],
    checks: [['100/50', '2.00'], ['(100-400*0.05*0.75)/40', '2.125']]
  });

  L('l2-private-company', {
    idea: [
      'Private companies are valued with the same tools as listed ones, but two things make a stake worth less. A **lack of control** discount applies when the stake can’t direct the company. A **lack of marketability** discount applies because the shares can’t be sold quickly on a market.',
      'Discounts **multiply**, they don’t add: combined = 1 − (1 − control discount) × (1 − marketability discount). Also adjust the company’s earnings for owner-specific items, such as an owner’s salary far above market.'
    ],
    everyday: 'A minority share in a family restaurant is worth less than the same fraction of the whole place: you can’t decide the menu, and finding a buyer for your slice could take years.',
    setup: 'Control discount 20%, marketability discount 25%. The pro-rata value of the stake is 1,000.',
    steps: [
      'Combined discount = 1 − 0.80 × 0.75 = **40%**.',
      'Value of the stake = 1,000 × 0.60 = **600**.',
      'Adding the discounts (45%) would overstate the cut.'
    ],
    result: 'The stake is worth 600, a 40% combined discount.',
    traps: [
      'Adding discounts instead of multiplying.',
      'Applying a control discount when the comparables are themselves minority prices from the stock market.',
      'Using a public-company cost of capital without size and company-specific premiums.'
    ],
    links: [['l2-fcff-fcfe', 'The cash flow models used.'], ['l3-buyouts', 'Buying the whole company, with control.']],
    checks: [['(1-0.8*0.75)*100', '40'], ['1000*0.8*0.75', '600']]
  });

  L('l2-commodities', {
    idea: [
      'Investors usually hold commodities through futures, and a futures return has three parts: the change in the spot price, the interest on the cash set aside as collateral, and the **roll return** from replacing an expiring contract with the next one.',
      'When the next contract costs more than the expiring one (**contango**), rolling loses money. When it costs less (**backwardation**), rolling earns money.'
    ],
    everyday: 'A gym membership that renews at a higher price each month costs you a little every time you renew, even if the gym itself is no better. Rolling futures in contango is like that.',
    setup: 'The expiring contract is at 100 and the next one at 103.',
    steps: [
      'You sell the expiring contract at 100 and buy the next at 103.',
      'Roll return = (100 − 103) ÷ 100 = **−3.0%**.',
      'The market is in contango, so the roll costs 3% before any price change.'
    ],
    result: 'Rolling into a dearer contract loses 3% of value.',
    traps: [
      'Thinking contango always means prices will rise; it reflects storage costs and interest, not a forecast.',
      'Forgetting the collateral return in total return.',
      'Theories: insurance (producers pay to hedge, so backwardation), hedging pressure, and storage costs explain the curve’s shape.'
    ],
    links: [['l1-forward-pricing', 'Storage costs and the futures price.'], ['l3-real-assets', 'Other real assets in a portfolio.']],
    checks: [['(100-103)/100*100', '−3.0']]
  });

  L('l2-real-estate', {
    idea: [
      'Income property is valued by what it earns. **Net operating income** (rent less operating costs, before financing and depreciation) divided by a **capitalisation rate** gives a value. The cap rate is roughly the required return minus expected growth in income.',
      'REITs can be valued like property (net asset value) or like shares, using **funds from operations** (net income plus depreciation, less gains on property sales) and **adjusted** FFO, which also takes out the spending needed to keep buildings rentable.'
    ],
    everyday: 'A flat that brings in 6 a year after costs is worth 80 if buyers want a 7.5% income yield. If they’ll accept 6%, it’s worth 100: falling yields lift property prices.',
    setup: 'Net operating income 6, cap rate 7.5%.',
    steps: [
      'Value = 6 ÷ 0.075 = **80**.',
      'If the cap rate falls to 6%: 6 ÷ 0.06 = **100**, a 25% rise for the same income.'
    ],
    result: 'The property is worth 80, and very sensitive to the cap rate.',
    traps: [
      'Taking interest or depreciation out of net operating income.',
      'Using next year’s income with today’s cap rate when the comparable sales used trailing income.',
      'FFO adds back depreciation; AFFO then subtracts recurring capital spending.'
    ],
    links: [['l1-ddm-multiples', 'A cap rate is the growth model turned around.'], ['l3-real-assets', 'Real estate in a portfolio.']],
    checks: [['6/0.075', '80'], ['6/0.06', '100']]
  });

  L('l2-backtesting', {
    idea: [
      'A backtest runs a strategy on past data to see how it would have done. It is only as good as the data and the honesty of the test. Three biases make backtests look better than reality.',
      '**Survivorship bias**: using only firms that still exist leaves out the failures. **Look-ahead bias**: using data that wasn’t available yet, such as earnings before they were published. **Data snooping**: testing many ideas and keeping the one that worked by chance.'
    ],
    everyday: 'Judging restaurants by the ones still open on your street makes running a restaurant look easy; the ones that closed have vanished from the picture.',
    setup: 'You test 20 unrelated strategies on the same data at a 5% significance level.',
    steps: [
      'With no real skill in any of them, each has a 5% chance of passing.',
      'Expected number that pass by luck = 20 × 5% = **1**.',
      'So one “winning” strategy out of 20 is what chance alone would give. Test it again on data it hasn’t seen.'
    ],
    result: 'Keep the winner only if it also works out of sample.',
    traps: [
      'Ignoring delisted firms in the history.',
      'Using restated accounting data that wasn’t known at the time.',
      'Leaving out trading costs and the price impact of large trades.'
    ],
    links: [['l1-hypothesis-testing', 'Type I errors behind data snooping.'], ['l2-machine-learning', 'Overfitting is the same problem.'], ['l2-time-series', 'Time effects in historical data.']],
    checks: [['20*0.05', '1']]
  });

  L('l2-growth-accounting', {
    idea: [
      'A country grows by using more workers, more capital, or using both better. **Growth accounting** splits GDP growth into those sources: growth = productivity growth + capital share × capital growth + labour share × labour growth.',
      'Adding capital alone runs into **diminishing returns**: each extra machine adds less. Long-run growth in living standards comes from productivity (better technology and methods).'
    ],
    everyday: 'A bakery sells more if it hires more bakers, buys more ovens, or finds a faster recipe. More ovens without more bakers soon stops helping; the faster recipe keeps paying.',
    setup: 'Productivity growth 1%, capital share 0.4, capital growth 5%, labour growth 1%.',
    steps: [
      'Capital’s contribution = 0.4 × 5% = 2.0%.',
      'Labour’s contribution = 0.6 × 1% = 0.6%.',
      'GDP growth = 1% + 2.0% + 0.6% = **3.6%**.'
    ],
    result: 'The economy grows 3.6%, most of it from adding capital.',
    traps: [
      'Using the capital share for labour; labour’s share is 1 minus capital’s.',
      'Potential GDP growth drives long-run equity returns; a gap to actual GDP points to inflation or slack.',
      'In neoclassical theory, poorer countries should grow faster (convergence), if their institutions allow it.'
    ],
    links: [['l3-cme', 'Long-run growth feeds expected equity returns.']],
    checks: [['0.4*5', '2.0'], ['0.6*1', '0.6'], ['1+0.4*5+0.6*1', '3.6']]
  });
})();
