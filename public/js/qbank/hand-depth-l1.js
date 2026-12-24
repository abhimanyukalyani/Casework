/* Hand-written Level I questions that add depth where topics had few genuinely different questions.
   All original. Mostly concept questions (what moves, which way, and why); every numeric answer is
   worked again a second way in tests/checks/hand-depth.mjs. Wrong options carry the site's mistake tags:
   'input' wrong number used, 'formula' wrong method or rule, 'sign' wrong direction, 'misread' misread the case. */
(function () {
  'use strict';
  const QB = window.QB;
  if (!QB || !QB.addQuestion) return;
  const T = id => (window.TOPICS || []).find(t => t.id === id) || {};
  const Q = (topic, n, diff, stem, right, w1, w2, explain) => {
    const t = T(topic);
    QB.addQuestion({ id: 'h-d1-' + topic.replace(/^l1-/, '') + '-' + n, level: 1, subject: t.subject, topic, difficulty: diff, stem,
      options: [{ text: right, correct: true }, { text: w1[0], tag: w1[1], why: w1[2] }, { text: w2[0], tag: w2[1], why: w2[2] }], explain });
  };

  /* ---------- cash flow statement, indirect method ---------- */
  Q('l1-cash-flow-indirect', 1, 1, 'Using the indirect method, an increase in accounts receivable during the year is:',
    'Subtracted from net income, because some sales were booked but not yet collected in cash',
    ['Added to net income, because receivables are an asset that will turn into cash', 'sign', 'More receivables means less cash collected than revenue booked, so it is a deduction.'],
    ['Left out, because receivables belong on the balance sheet', 'formula', 'Changes in working capital accounts are exactly what the indirect method adjusts for.'],
    'Net income counts revenue when earned. If receivables grew, part of that revenue is still owed by customers, so operating cash flow is lower than net income by the increase.');
  Q('l1-cash-flow-indirect', 2, 2, 'Kaveri Textiles reports net income of 120, depreciation of 30 and a gain of 10 on selling a loom. Inventory rose by 15 and accounts payable rose by 8. Cash flow from operations is closest to:',
    '133',
    ['153', 'sign', 'The gain is not operating cash (the sale proceeds sit in investing), so it is subtracted, not added.'],
    ['117', 'sign', 'Higher payables mean the company held on to cash it owes suppliers, so the increase is added.'],
    'CFO = 120 + 30 − 10 − 15 + 8 = 133. Add back the non-cash charge, remove the non-operating gain, subtract the build-up of inventory and add the rise in payables.');
  Q('l1-cash-flow-indirect', 3, 2, 'A company moves from US GAAP to IFRS and chooses to show interest paid under financing rather than operating activities. All else equal, its cash flow from operations will:',
    'Rise, while its total change in cash is unchanged',
    ['Fall, because interest is now shown twice', 'sign', 'Moving an outflow out of the operating section makes operating cash flow larger, and nothing is counted twice.'],
    ['Stay the same, because interest is a non-cash item', 'misread', 'Interest paid is a cash outflow. Only its place in the statement changes.'],
    'US GAAP puts interest paid in operating activities. IFRS allows operating or financing. Reclassifying an outflow lifts CFO and lowers financing cash flow by the same amount.');

  /* ---------- inventory ---------- */
  Q('l1-inventory', 1, 1, 'Prices are rising and inventory quantities are stable. Compared with FIFO, a company using LIFO will most likely report:',
    'Higher cost of sales and lower ending inventory',
    ['Lower cost of sales and higher ending inventory', 'sign', 'LIFO charges the newest, dearer costs to cost of sales, so cost of sales is higher, not lower.'],
    ['Higher gross profit and higher income taxes', 'sign', 'Higher cost of sales under LIFO lowers gross profit and taxes when prices rise.'],
    'LIFO sends the latest costs to the income statement and leaves the oldest, cheaper costs in inventory. LIFO is allowed under US GAAP but not under IFRS.');
  Q('l1-inventory', 2, 2, 'A shop starts the year with 100 units costing 10 each and buys 200 units at 12 each. It sells 250 units. Under FIFO, cost of sales is closest to:',
    '2,800',
    ['2,900', 'formula', 'That is LIFO: the 200 newest units at 12, then 50 at 10.'],
    ['2,833', 'formula', 'That is the weighted average cost: 3,400 ÷ 300 × 250.'],
    'FIFO sells the oldest units first: 100 × 10 + 150 × 12 = 1,000 + 1,800 = 2,800. The 50 units left in inventory cost 12 each.');
  Q('l1-inventory', 3, 3, 'A LIFO company sells more units than it buys this year, eating into old inventory layers bought years ago at low prices. Its gross profit this year will most likely be:',
    'Higher than usual, because old, cheap costs flow into cost of sales',
    ['Lower than usual, because it has to buy at today’s prices', 'sign', 'It sold old layers instead of buying, so the cost charged is the old, low cost.'],
    ['Unaffected, because LIFO always charges the newest costs', 'misread', 'Once purchases run out, LIFO has to reach back into older layers.'],
    'This is a LIFO liquidation. The profit boost is one-off and does not come from better operations, so analysts strip it out.');

  /* ---------- deferred tax ---------- */
  Q('l1-deferred-tax', 1, 1, 'A company depreciates a machine faster for tax than in its financial statements. This difference most likely creates:',
    'A deferred tax liability',
    ['A deferred tax asset', 'sign', 'Tax paid now is lower than the tax expense in the accounts, so more tax is owed later: a liability.'],
    ['A permanent difference with no deferred tax', 'formula', 'Depreciation timing reverses over the asset’s life, so it is a temporary difference.'],
    'Faster tax depreciation makes the tax base smaller than the carrying amount. The company pays less tax now and more later, which is a deferred tax liability.');
  Q('l1-deferred-tax', 2, 2, 'A machine costs 900. The accounts depreciate it straight line over 3 years; the tax return deducts 450 in year 1. The tax rate is 25%. At the end of year 1 the deferred tax liability is closest to:',
    '37.5',
    ['150', 'formula', '150 is the temporary difference itself. Multiply it by the tax rate.'],
    ['112.5', 'input', 'That is 25% of the tax depreciation. The liability comes from the gap between carrying amount and tax base.'],
    'Carrying amount = 900 − 300 = 600. Tax base = 900 − 450 = 450. Difference 150 × 25% = 37.5.');
  Q('l1-deferred-tax', 3, 2, 'The enacted tax rate rises. A company with a net deferred tax liability will most likely:',
    'Increase the liability and report a higher income tax expense this period',
    ['Decrease the liability and report a tax gain', 'sign', 'A higher rate means more tax when the differences reverse, so the liability grows.'],
    ['Leave the liability alone until the differences reverse', 'formula', 'Deferred taxes are remeasured at the new enacted rate straight away.'],
    'Deferred tax balances use the rate expected when they reverse. A rate rise enlarges a net liability, and the change goes through tax expense.');

  /* ---------- operating and financial leverage ---------- */
  Q('l1-leverage', 1, 1, 'Two companies sell the same product. Company A has higher fixed operating costs and lower variable costs than Company B. Compared with B, A’s degree of operating leverage is most likely:',
    'Higher, so its operating income swings more when sales change',
    ['Lower, because its variable costs are lower', 'sign', 'Fixed costs are what create operating leverage, and A has more of them.'],
    ['The same, because they sell the same product', 'misread', 'Leverage depends on cost structure, not on the product.'],
    'With more fixed costs, each extra unit sold adds more contribution that falls straight to operating income, so profits are more sensitive to sales.');
  Q('l1-leverage', 2, 2, 'Sales are 1,000, variable costs 600 and fixed operating costs 250. The degree of operating leverage is closest to:',
    '2.67',
    ['1.60', 'formula', 'That divides contribution by fixed costs. DOL is contribution divided by operating income.'],
    ['2.50', 'formula', 'That divides sales by contribution. DOL is contribution divided by operating income.'],
    'Contribution = 1,000 − 600 = 400. Operating income = 400 − 250 = 150. DOL = 400 ÷ 150 = 2.67, so a 1% rise in sales lifts operating income by about 2.67%.');
  Q('l1-leverage', 3, 2, 'A company with high operating leverage takes on a large loan. Compared with before, a small fall in sales will most likely cause:',
    'A bigger percentage fall in net income, because total leverage is operating leverage times financial leverage',
    ['A smaller fall in net income, because interest is tax deductible', 'sign', 'The tax shield does not offset the fixed interest charge, which magnifies swings in net income.'],
    ['The same fall as before, because debt does not affect operations', 'formula', 'Debt adds financial leverage on top of operating leverage.'],
    'Fixed interest makes net income more sensitive to operating income, just as fixed operating costs make operating income more sensitive to sales.');

  /* ---------- hedge fund fees ---------- */
  Q('l1-hedge-fund-fees', 1, 3, 'A fund charges 2 and 20. It starts the year at 100 million and ends at 118 million before fees. The management fee is on year-end assets, and the incentive fee is on the gain net of the management fee. The investor’s net return is closest to:',
    '12.51%',
    ['12.04%', 'formula', 'That charges the incentive fee on the gross gain of 18. Here it is charged after the management fee.'],
    ['14.40%', 'input', 'That leaves out the management fee of 2.36.'],
    'Management fee = 2% × 118 = 2.36. Incentive fee = 20% × (118 − 2.36 − 100) = 3.128. Net = (118 − 2.36 − 3.128 − 100) ÷ 100 = 12.51%.');
  Q('l1-hedge-fund-fees', 2, 2, 'A fund with a high-water mark fell from 120 to 100 last year. This year it rises to 115. The incentive fee this year is most likely:',
    'Zero, because 115 is still below the 120 high-water mark',
    ['20% of the 15 gain', 'formula', 'The high-water mark means fees are only charged on value above the previous peak.'],
    ['20% of the gain above any hurdle rate', 'formula', 'A hurdle never applies before the fund is back above its high-water mark.'],
    'A high-water mark stops the manager earning incentive fees twice on the same ground. Fees start again only once value passes 120.');
  Q('l1-hedge-fund-fees', 3, 2, 'A soft hurdle rate differs from a hard hurdle rate because, once the fund beats the hurdle, the incentive fee is charged on:',
    'The whole return, not just the part above the hurdle',
    ['Only the part of the return above the hurdle', 'sign', 'That describes a hard hurdle.'],
    ['The hurdle rate itself', 'misread', 'The hurdle is a threshold, not the base for the fee.'],
    'With a hard hurdle the manager is paid only on returns above it. With a soft hurdle, clearing it earns the fee on the full return.');

  /* ---------- two-asset portfolio risk ---------- */
  Q('l1-two-asset-risk', 1, 2, 'A portfolio holds 60% in asset X (standard deviation 20%) and 40% in asset Y (standard deviation 10%). The correlation is 0.5. The portfolio’s standard deviation is closest to:',
    '14.42%',
    ['16.00%', 'formula', 'That is the weighted average, which only holds when the correlation is +1.'],
    ['12.65%', 'input', 'That uses a correlation of 0 and drops the cross term.'],
    'Variance = 0.6² × 0.2² + 0.4² × 0.1² + 2 × 0.6 × 0.4 × 0.5 × 0.2 × 0.1 = 0.0144 + 0.0016 + 0.0048 = 0.0208. Square root = 14.42%.');
  Q('l1-two-asset-risk', 2, 1, 'A two-asset portfolio’s standard deviation equals the weighted average of the two assets’ standard deviations only when:',
    'The correlation between them is +1',
    ['The correlation is 0', 'formula', 'At zero correlation the portfolio is less risky than the weighted average.'],
    ['The two weights are equal', 'misread', 'Weights don’t create or remove diversification; correlation does.'],
    'Any correlation below +1 gives a diversification benefit, so the portfolio’s risk is below the weighted average.');
  Q('l1-two-asset-risk', 3, 2, 'Two risky assets have a correlation of −1. Combining them can produce:',
    'A portfolio with zero standard deviation, at one particular mix of weights',
    ['A portfolio no less risky than the less risky asset', 'formula', 'With perfect negative correlation, the risks can cancel completely.'],
    ['A portfolio whose risk is half the weighted average, at best', 'formula', 'The cancellation can be complete, not just halfway.'],
    'With correlation −1 the two returns move exactly opposite each other, so weighting each by the other’s standard deviation removes all risk.');

  /* ---------- long-lived assets ---------- */
  Q('l1-long-lived-assets', 1, 2, 'A company capitalises a cost that a peer would expense. In the year the cost is paid, the capitalising company will most likely show:',
    'Higher cash flow from operations and higher net income',
    ['Lower cash flow from operations, because the spending is larger', 'sign', 'Capitalised spending goes to investing activities, which lifts operating cash flow.'],
    ['The same operating cash flow, because the cash spent is the same', 'formula', 'Total cash is the same, but it sits in a different section of the cash flow statement.'],
    'Capitalising spreads the cost through depreciation, so first-year profit is higher, and the outflow is classed as investing rather than operating.');
  Q('l1-long-lived-assets', 2, 2, 'Under the IFRS revaluation model, an increase in a building’s fair value, where no earlier loss was booked, is recognised in:',
    'Other comprehensive income, as a revaluation surplus in equity',
    ['Profit or loss as a gain', 'formula', 'Only a reversal of an earlier write-down goes through profit or loss.'],
    ['Nowhere, because upward revaluation isn’t allowed under IFRS', 'misread', 'IFRS allows the revaluation model for property, plant and equipment; US GAAP does not.'],
    'Upward revaluations go to a revaluation surplus through OCI, except where they reverse a loss previously charged to profit or loss.');

  /* ---------- spot, forward and par rates ---------- */
  Q('l1-spot-forward-par', 1, 1, 'The spot curve slopes upward. Forward rates for future one-year periods are most likely:',
    'Above the spot rates for the same maturities',
    ['Below the spot rates', 'sign', 'Rising spot rates mean each later year adds a higher one-year rate, so forwards lie above spot.'],
    ['Equal to the spot rates', 'formula', 'Forwards only equal spot rates when the curve is flat.'],
    'A spot rate is an average of the one-year forward rates up to that date. If the average is rising, the newest forward must be above the average.');
  Q('l1-spot-forward-par', 2, 2, 'The spot curve slopes upward. The 5-year par yield is most likely:',
    'Slightly below the 5-year spot rate',
    ['Slightly above the 5-year spot rate', 'sign', 'A par bond’s early coupons are discounted at lower spot rates, which pulls its yield below the 5-year spot rate.'],
    ['Equal to the 5-year spot rate', 'formula', 'They are equal only for a zero-coupon bond or a flat curve.'],
    'A par yield is a blend of all the spot rates its cash flows use. With an upward curve, the shorter, lower rates pull the blend below the longest spot rate.');
  Q('l1-spot-forward-par', 3, 2, 'Bootstrapping a spot curve from par yields starts with:',
    'The shortest par bond, whose yield equals its spot rate, then solves each longer spot rate in turn',
    ['The longest bond, then works back to the shortest', 'sign', 'Each step needs the shorter spot rates already found, so it runs from short to long.'],
    ['An average of all the par yields', 'formula', 'Averaging par yields doesn’t give spot rates; each one is solved from the prices.'],
    'The one-period par bond pays a single cash flow, so its yield is a spot rate. Each longer bond then has only one unknown spot rate left to solve.');

  /* ---------- forward pricing ---------- */
  Q('l1-forward-pricing', 1, 1, 'At the moment a forward contract is agreed, its value to either party is:',
    'Zero, because the forward price is set so neither side pays to enter',
    ['The spot price minus the forward price', 'formula', 'That kind of gap matters later, as prices move. At the start the price is set so the value is nil.'],
    ['The present value of the forward price', 'input', 'That is one leg of the contract, not its value.'],
    'The forward price is chosen to rule out arbitrage, which makes the contract worth nothing at the start. Value builds up as the spot price and time move.');
  Q('l1-forward-pricing', 2, 2, 'A share will pay a dividend before a forward on it expires. Compared with a forward on an otherwise identical share that pays no dividend, its forward price is:',
    'Lower, because the long doesn’t receive the dividend',
    ['Higher, because the dividend makes the share more valuable', 'sign', 'The holder of the share gets the dividend; the forward buyer doesn’t, so the forward price is reduced by its present value.'],
    ['The same, because dividends don’t affect forward prices', 'formula', 'Income on the underlying lowers the forward price; costs such as storage raise it.'],
    'Forward price = (spot − PV of income + PV of costs) × (1 + r)^T. A dividend is income to the holder, so it lowers the forward price.');

  /* ---------- working capital ---------- */
  Q('l1-working-capital', 1, 1, 'A company starts paying its suppliers in 45 days instead of 30, with nothing else changing. Its cash conversion cycle:',
    'Shortens by 15 days',
    ['Lengthens by 15 days', 'sign', 'Days payable are subtracted in the cash conversion cycle, so paying later shortens it.'],
    ['Stays the same, because payables are a liability', 'formula', 'The cycle is days of inventory plus days of receivables minus days of payables.'],
    'Cash conversion cycle = DIO + DSO − DPO. Paying 15 days later means cash stays in the business 15 days longer.');
  Q('l1-working-capital', 2, 2, 'A supplier offers terms of 2/10, net 30. For a buyer that could pay on day 10, not taking the discount is most likely:',
    'Expensive: like borrowing at more than 40% a year',
    ['Cheap, because 2% is a small amount', 'misread', '2% for 20 extra days is a very high annual rate.'],
    ['Exactly as costly as a loan at 2% a year', 'formula', 'The 2% is paid for 20 days of credit, not a year.'],
    'Paying 100 instead of 98 to keep the cash 20 more days costs 2 ÷ 98 = 2.04% per 20 days. Compounded over a year: 1.0204^(365/20) − 1 ≈ 44.6%.');
  Q('l1-working-capital', 3, 1, 'Which of these is a primary source of liquidity?',
    'Cash, short-term funding such as trade credit and bank lines, and cash flow from the business',
    ['Selling long-term assets', 'formula', 'Selling assets is a secondary source: it changes how the business runs.'],
    ['Renegotiating debt with lenders', 'formula', 'Renegotiating debt is a secondary source, used when primary sources fall short.'],
    'Primary sources are the everyday ones. Secondary sources, such as selling assets, renegotiating debt or bankruptcy protection, signal a weaker position.');

  /* ---------- margin trading ---------- */
  Q('l1-margin', 1, 1, 'Buying shares on margin increases risk mainly because:',
    'Gains and losses are magnified relative to the investor’s own money, because the loan stays fixed as the price moves',
    ['The interest rate on the loan floats', 'misread', 'The loan rate matters for cost, but the main risk is the leverage itself.'],
    ['Margin accounts are not protected by the broker', 'misread', 'The risk comes from borrowing to invest, not from the type of account.'],
    'With a fixed loan, every move in the share price falls entirely on the investor’s equity, so percentage gains and losses are larger.');
  Q('l1-margin', 2, 2, 'For an investor who has bought on margin, which change makes a margin call more likely?',
    'A higher maintenance margin requirement',
    ['A lower maintenance margin requirement', 'sign', 'A lower requirement lets equity fall further before a call.'],
    ['A rise in the share price', 'sign', 'A rising price adds to the investor’s equity.'],
    'A call comes when equity ÷ position value drops below the maintenance margin. Raising the requirement brings that point closer.');
  Q('l1-margin', 3, 2, 'An investor has sold a share short on margin. A margin call is most likely when:',
    'The share price rises enough that equity falls below the maintenance margin',
    ['The share price falls', 'sign', 'A falling price is a gain for a short seller.'],
    ['The company cuts its dividend', 'misread', 'A dividend cut helps a short seller, who must pay any dividends to the lender.'],
    'A short seller owes the shares back, so a higher price raises what is owed and eats into equity.');

  /* ---------- securitisation ---------- */
  Q('l1-securitization', 1, 2, 'Interest rates fall sharply. Holders of a mortgage pass-through security mostly face:',
    'Contraction risk: principal comes back sooner, to be reinvested at lower rates',
    ['Extension risk: principal comes back later than expected', 'sign', 'Extension risk is the problem when rates rise and prepayments slow.'],
    ['Higher credit risk, because borrowers refinance', 'formula', 'Refinancing is a prepayment, not a default.'],
    'Falling rates lead homeowners to refinance, so prepayments speed up. Investors get money back just when reinvesting it pays less.');
  Q('l1-securitization', 2, 3, 'In a sequential-pay collateralised mortgage obligation, the tranches mainly serve to:',
    'Redistribute prepayment risk: earlier tranches take more contraction risk, later ones more extension risk',
    ['Remove prepayment risk from the pool', 'formula', 'Tranching reshapes prepayment risk among investors; it cannot remove it.'],
    ['Redistribute credit risk between senior and junior investors', 'misread', 'That is credit tranching. Sequential-pay tranches split up prepayment timing.'],
    'All principal goes to the first tranche until it is paid off, then the next. That gives investors a choice of shorter or longer, more or less certain, cash flows.');

  /* ---------- hypothesis testing ---------- */
  Q('l1-hypothesis-testing', 1, 2, 'A researcher lowers the significance level of a test from 5% to 1%, keeping the sample the same. This:',
    'Reduces the chance of a Type I error and raises the chance of a Type II error',
    ['Reduces the chance of both kinds of error', 'formula', 'With the same sample, cutting one kind of error raises the other.'],
    ['Raises the chance of a Type I error', 'sign', 'The significance level is the chance of a Type I error, so lowering it lowers that chance.'],
    'A Type I error rejects a true null; a Type II error fails to reject a false one. Only a bigger sample can lower both at once.');

  /* ---------- put-call parity ---------- */
  Q('l1-put-call-parity', 1, 1, 'A protective put (long share, long put) has the same payoff at expiry as:',
    'A long call plus a risk-free bond that pays the strike price',
    ['A short call plus a risk-free bond', 'sign', 'A protective put keeps the upside, which needs a long call, not a short one.'],
    ['A long call plus a short share', 'formula', 'Long call plus short share replicates a put, not a protective put.'],
    'Put-call parity: S + P = C + PV(K). Both sides pay the strike in a fall and the share value in a rise, so they must cost the same.');
  Q('l1-put-call-parity', 2, 2, 'A share trades at 50. A one-year European put with a strike of 50 costs 4.00, and the risk-free rate is 4% a year. By put-call parity, the matching call is worth closest to:',
    '5.92',
    ['4.00', 'formula', 'A call and put at the same strike are only equal in price when the strike equals the forward price, not the spot price.'],
    ['2.08', 'sign', 'This subtracts the interest effect instead of adding it.'],
    'C = P + S − K ÷ (1 + r)^T = 4.00 + 50 − 50 ÷ 1.04 = 4.00 + 50 − 48.08 = 5.92.');

  /* ---------- currency quotes ---------- */
  Q('l1-fx-cross-rates', 1, 1, 'The USD/EUR rate (US dollars per euro) rises from 1.08 to 1.10. The euro has:',
    'Appreciated against the US dollar',
    ['Depreciated against the US dollar', 'sign', 'Each euro now buys more dollars, so the euro is stronger.'],
    ['Stayed the same; only the quote changed', 'misread', 'The number of dollars per euro has risen, which is a real move.'],
    'In a quote of A/B, B is the base currency. A higher USD/EUR means more dollars per euro, so the euro has gained.');
  Q('l1-fx-cross-rates', 2, 2, 'Domestic interest rates are higher than foreign rates. Quoted as domestic currency per unit of foreign, the forward rate is most likely:',
    'Above the spot rate: the foreign currency trades at a forward premium',
    ['Below the spot rate', 'sign', 'The higher-rate currency trades at a forward discount, which here is the domestic one.'],
    ['Equal to the spot rate', 'formula', 'Forward and spot are equal only when the two interest rates are equal.'],
    'Covered interest parity: F = S × (1 + i domestic) ÷ (1 + i foreign). A higher domestic rate makes F larger than S.');

  /* ---------- NPV and IRR ---------- */
  Q('l1-npv-irr', 1, 1, 'Two mutually exclusive projects rank differently by NPV and IRR. A company maximising value should choose:',
    'The project with the higher NPV',
    ['The project with the higher IRR', 'formula', 'IRR is a rate, not an amount; a smaller project can have a higher IRR but add less value.'],
    ['The project with the shorter payback period', 'formula', 'Payback ignores the time value of money and cash flows after payback.'],
    'NPV measures the value a project adds at the company’s cost of capital, so it is the right tie-breaker when the methods disagree.');
  Q('l1-npv-irr', 2, 2, 'The NPV and IRR methods differ in what they assume about reinvesting a project’s interim cash flows. NPV assumes reinvestment at:',
    'The cost of capital',
    ['The project’s IRR', 'formula', 'That is the IRR method’s assumption.'],
    ['The risk-free rate', 'input', 'NPV discounts at the cost of capital, so that is its implied reinvestment rate.'],
    'Assuming reinvestment at the cost of capital is usually more realistic than at a high IRR, which is one reason NPV is preferred.');

  /* ---------- dividend discount model and multiples ---------- */
  Q('l1-ddm-multiples', 1, 2, 'In the constant-growth model, the expected growth rate rises while the payout ratio and required return stay the same. The justified forward P/E becomes:',
    'Higher',
    ['Lower', 'sign', 'Justified forward P/E = payout ÷ (r − g). A higher g shrinks the denominator.'],
    ['Unchanged, because the payout ratio is unchanged', 'formula', 'Growth enters the denominator, so it changes the multiple.'],
    'With the payout ratio fixed, faster growth means a smaller gap between r and g and a larger multiple.');
  Q('l1-ddm-multiples', 2, 1, 'The constant-growth dividend discount model is best suited to:',
    'A mature company whose dividends grow at a steady rate below the required return',
    ['A fast-growing start-up that pays no dividend', 'misread', 'With no dividend and unstable growth, the model has nothing steady to work with.'],
    ['A company whose dividends will grow faster than the required return for ever', 'formula', 'If g is at or above r, the formula breaks down.'],
    'The model values a perpetuity growing at g, which only makes sense for a stable payer with g below r.');

  /* ---------- duration and convexity ---------- */
  Q('l1-bond-duration', 1, 1, 'All else equal, which bond has the highest modified duration?',
    'A 20-year zero-coupon bond',
    ['A 20-year bond with an 8% coupon', 'formula', 'Coupons return money early, which shortens duration.'],
    ['A 5-year zero-coupon bond', 'input', 'A shorter maturity means a shorter duration.'],
    'Duration rises with maturity and falls with coupon size. A long zero has all its cash at the end, so its duration is close to its maturity.');
  Q('l1-bond-duration', 2, 2, 'Yields fall by 100 basis points. For an option-free bond, the actual price rise compared with the duration estimate is:',
    'Larger, because of positive convexity',
    ['Smaller, because of convexity', 'sign', 'For an option-free bond, convexity adds to the price in both directions.'],
    ['The same, because duration is exact for a 1% move', 'formula', 'Duration is a straight-line estimate; the real price-yield curve bends.'],
    'Positive convexity means duration understates price rises and overstates price falls.');

  /* ---------- time value of money ---------- */
  Q('l1-time-value', 1, 1, 'For a given stated annual rate, compounding more often makes the effective annual rate:',
    'Higher',
    ['Lower', 'sign', 'More frequent compounding earns interest on interest sooner.'],
    ['Unchanged', 'formula', 'Only the stated rate is unchanged; the effective rate rises.'],
    'EAR = (1 + stated rate ÷ m)^m − 1, which rises as m, the number of compounding periods a year, rises.');
  Q('l1-time-value', 2, 2, 'An annuity due differs from an ordinary annuity with the same payments because:',
    'Each payment arrives one period earlier, so its present value is higher by a factor of (1 + r)',
    ['Each payment arrives one period later, so it is worth less', 'sign', 'An annuity due pays at the start of each period, not the end.'],
    ['Its payments grow each period', 'misread', 'That describes a growing annuity.'],
    'Shifting every payment one period earlier multiplies the present value by (1 + r).');
  Q('l1-time-value', 3, 1, 'The discount rate on a level perpetuity halves. Its present value:',
    'Doubles',
    ['Halves', 'sign', 'PV = payment ÷ r, so a smaller r gives a larger value.'],
    ['Rises by half', 'formula', 'Halving the denominator doubles the result.'],
    'A perpetuity’s value is its payment divided by the rate, so the value moves in inverse proportion to the rate.');
  Q('l1-hedge-fund-fees', 4, 2, 'Investing in hedge funds through a fund of hedge funds rather than directly most likely adds:',
    'A second layer of fees, in return for diversification and manager selection',
    ['Lower total fees, because the fund of funds negotiates discounts', 'sign', 'Discounts rarely offset the extra management and incentive fees the fund of funds charges.'],
    ['Daily liquidity', 'misread', 'Funds of funds can be no more liquid than the funds they hold, and often add their own lock-ups.'],
    'A fund of funds charges its own fees on top of the underlying funds’ fees, which buys access, research and diversification across managers.');
  Q('l1-put-call-parity', 3, 3, 'A European call trades above its put-call parity value. An arbitrageur would most likely:',
    'Sell the call and build a synthetic call: buy the put and the share, and borrow the present value of the strike',
    ['Buy the call and sell the put', 'sign', 'The call is too dear, so it should be sold, not bought.'],
    ['Do nothing, because parity holds only for American options', 'misread', 'Put-call parity is exact for European options.'],
    'Selling the dear call and buying its cheaper copy locks in the price gap today, with matching payoffs at expiry.');
})();
