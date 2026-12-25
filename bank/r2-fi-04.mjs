/* price of an annual-pay bond from its yield, and the yield from its price */
const ytm = (p, cpn, n) => { let a = -0.5, b = 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; let v = 100 / (1 + m) ** n; for (let t = 1; t <= n; t++) v += cpn / (1 + m) ** t; if (v > p) a = m; else b = m; } return a; };
/* the port operator's tree, set 4 */
const tree = (() => {
  const v2 = [0.067, 0.045, 0.03].map(r => 106 / (1 + r));
  const u = ((v2[0] + v2[1]) / 2 + 6) / 1.049, d = ((v2[1] + v2[2]) / 2 + 6) / 1.033, e1 = (u + d) / 2 + 6;
  return { u, d, e1, vnd: e1 / 1.03 };
})();
const zero = 100 / 1.03 ** 3, zeroFair = rec => zero - (1 - rec) * zero * (1 - 0.98 ** 3);

export default { sets: [
  { t: 'Halvorsen prices a ferry operator’s zero', d: 2,
    v: [
      'Halvorsen values corporate debt for a fund in Bergen. The bond on the desk today is a three-year zero-coupon bond issued by a ferry operator. It pays 100 at the end of year 3.',
      { table: { head: ['Input', 'Value'], rows: [['Government spot rate, all maturities (annual)', '3.00%'], ['Hazard rate, each year', '2.00%'], ['Recovery rate, as a share of exposure', '40%'], ['Market price of the ferry operator’s bond', '86.90'], ['Coupon on the operator’s older bond, due in seven years', '5.25%']] } },
      'Halvorsen assumes that default can happen only at the end of a year, and that recovery is paid at once. In each year, the exposure is what the bond would be worth at that date if it could not default.',
      'Before the investment committee meets, a colleague, Quispe, sends a message: “Suppose the recovery rate is 55% and not 40%, and nothing else in your table changes. Then two things happen. Your model’s fair value for the bond goes up. And the hazard rate that we would infer from the market price of 86.90 goes down.”',
      'The fund can hold the bond to maturity, and it has no other exposure to shipping.'
    ],
    q: [
      { d: 1, at: 'exposure-recovery-lgd', s: 'The loss given default at the end of year 2, per 100 of face value, is closest to:',
        a: '58.25',
        w: [['60.00', 'input', 'This takes 60% of the 100 due in year 3. At the end of year 2 that payment is still a year away, so the exposure is smaller than 100.'],
            ['38.83', 'misread', 'This is the amount recovered, 40% of the exposure. The loss is the other 60%.']],
        e: 'Exposure at the end of year 2 is the value then of 100 due one year later: 100 ÷ 1.03 = 97.09. Loss given default = 97.09 × (1 − 0.40) = 58.25.',
        c: () => 100 / 1.03 * 0.6, cw: [() => 100 * 0.6, () => 100 / 1.03 * 0.4] },
      { d: 2, at: 'cva-worked', s: 'Based on Halvorsen’s hazard and recovery rates, the credit spread that would be fair for the ferry operator’s bond is closest to:',
        a: '124 basis points',
        w: [['82 basis points', 'input', 'This multiplies the exposure by the 40% recovery rate when working out the loss. The loss is the 60% that is not recovered.'],
            ['210 basis points', 'formula', 'This treats every default as a loss of the full exposure. Lenders get 40% back, so the credit valuation adjustment is smaller.']],
        e: 'Value with no default = 100 ÷ 1.03³ = 91.51. With one flat rate, the present value of the exposure is 91.51 in every year, so CVA = 91.51 × 0.60 × (1 − 0.98³) = 3.23. Fair value = 88.29, which is a yield of (100 ÷ 88.29)^(1/3) − 1 = 4.24%. The spread is 4.24% − 3.00% = 1.24%.',
        c: () => (ytm(zeroFair(0.4), 0, 3) - 0.03) * 1e4, cw: [() => (ytm(zeroFair(0.6), 0, 3) - 0.03) * 1e4, () => (ytm(zeroFair(0), 0, 3) - 0.03) * 1e4] },
      { d: 3, at: 'implied-hazard', s: 'Keeping the 40% recovery rate, the constant annual hazard rate implied by the market price is closest to:',
        a: '2.88%',
        w: [['1.79%', 'formula', 'This is the bond’s credit spread at 86.90. A spread is only the hazard rate times the loss share, so it must be scaled up for recovery.'],
            ['8.40%', 'misread', 'This is the chance of default over all three years together, not the yearly rate.']],
        e: 'The market’s CVA is 91.51 − 86.90 = 4.61. Dividing by 91.51 × 0.60 gives a three-year default probability of 8.40%. So (1 − h)³ = 0.9160 and h = 2.88%. The market is asking to be paid for more default risk than Halvorsen’s 2.00%.',
        c: () => (1 - (1 - (zero - 86.9) / (0.6 * zero)) ** (1 / 3)) * 100, cw: [() => (ytm(86.9, 0, 3) - 0.03) * 100, () => (zero - 86.9) / (0.6 * zero) * 100] },
      { d: 3, at: 'implied-hazard', s: 'Quispe’s message is best described as correct about:',
        a: 'the model value only',
        w: [['the implied hazard rate only', 'sign', 'It is the other way round. Higher recovery lowers expected losses, which lifts the model value, but the implied hazard rate rises.'],
            ['both the model value and the implied hazard rate', 'formula', 'The market price fixes the expected loss. If each default costs less, more defaults are needed to explain the same price.']],
        e: 'Higher recovery cuts the loss on each default, so with a 2.00% hazard rate the fair value rises. The market price still implies a CVA of 4.61. Spread over a loss share of 45% instead of 60%, that needs a three-year default probability of 11.2% instead of 8.4%, so the implied hazard rate goes up, not down.' }
    ] },
  { t: 'Moyo reads a rating from both sides', d: 2,
    v: [
      'Moyo runs investment-grade credit at an asset manager in Harare. One holding is a senior unsecured bond of a cement group, rated BBB. It yields 5.10%, and at the end of the year it will have a modified duration of 5.2 and a convexity of 34. Moyo’s transition data for BBB bonds are below.',
      { table: { head: ['Rating in one year', 'Probability', 'Typical credit spread'], rows: [['A', '7%', '0.90%'], ['BBB', '84%', '1.50%'], ['BB', '8%', '3.10%'], ['B', '1%', '5.00%']] } },
      'Moyo assumes that benchmark yields and the typical spreads do not change, and ignores convexity when working with the transition table.',
      'The group also has a subordinated bond outstanding, rated BB+, one notch below BBB−. The agency rates the issuer itself BBB. Every bond of the group has a cross-default clause, so missing a payment on one puts all of them in default.',
      'Moyo’s assistant, Farouk, makes two statements while preparing a client note:',
      'Statement 1: “Rating agencies aim for ratings that stay stable through the business cycle, so a bond’s spread can widen long before its rating is cut.”',
      'Statement 2: “In our consumer loan fund, a borrower with a credit score of 760 is half as likely to default as one with a score of 380.”'
    ],
    q: [
      { d: 2, at: 'transition-expected-return', s: 'The expected one-year return on the senior bond is closest to:',
        a: '4.47%',
        w: [['5.73%', 'sign', 'This adds the expected price change. The spread is expected to widen on average, so the price effect is a loss.'],
            ['4.98%', 'formula', 'This subtracts the expected spread change of 0.121% itself. It must first be multiplied by the modified duration of 5.2.']],
        e: 'Expected spread change = 7% × (−0.60%) + 84% × 0 + 8% × 1.60% + 1% × 3.50% = +0.121%. Expected price change = −5.2 × 0.121% = −0.63%. Expected return = 5.10% − 0.63% = 4.47%.',
        c: () => 5.1 - 5.2 * (0.07 * -0.6 + 0.08 * 1.6 + 0.01 * 3.5), cw: [() => 5.1 + 5.2 * (0.07 * -0.6 + 0.08 * 1.6 + 0.01 * 3.5), () => 5.1 - (0.07 * -0.6 + 0.08 * 1.6 + 0.01 * 3.5)] },
      { d: 2, at: 'scores-ratings', s: 'The best explanation for the lower rating on the subordinated bond is that it has:',
        a: 'a lower expected recovery if the group defaults',
        w: [['a higher probability of default than the senior bond', 'misread', 'The cross-default clause means that the bonds default together, so the probability of default is the same.'],
            ['a lower price that already reflects weak demand', 'formula', 'Agencies notch an issue for where it ranks and what holders would recover, not for its market price.']],
        e: 'An issuer rating speaks to the chance of default. Issue ratings are then moved up or down for how holders would rank and what they would recover. With cross-default the probability is shared, so the notching reflects the larger loss given default on the junior bond.' },
      { d: 2, at: 'interpreting-spread-changes', s: 'At the end of the year the senior bond’s spread jumps from 1.50% to 2.40% while benchmark yields stay put. Using duration and convexity, the price change is closest to:',
        a: '−4.54%',
        w: [['−4.82%', 'sign', 'This subtracts the convexity term. For a bond with positive convexity, the term always adds to the price change.'],
            ['−11.50%', 'input', 'This uses the new spread of 2.40% as if it were the change. The change in spread is 0.90%.']],
        e: '−5.2 × 0.0090 = −4.68%. The convexity term is ½ × 34 × 0.0090² = +0.14%. The total is −4.54%.',
        c: () => (-5.2 * 0.009 + 0.5 * 34 * 0.009 ** 2) * 100, cw: [() => (-5.2 * 0.009 - 0.5 * 34 * 0.009 ** 2) * 100, () => (-5.2 * 0.024 + 0.5 * 34 * 0.024 ** 2) * 100] },
      { d: 1, at: 'scores-ratings', s: 'Which of Farouk’s statements is correct?',
        a: 'Statement 1 only',
        w: [['Statement 2 only', 'misread', 'A credit score only ranks borrowers. Double the score does not mean half the risk of default.'],
            ['Both statements', 'formula', 'The first is right, but the second reads a ranking as if it were a measured probability.']],
        e: 'Agencies change ratings slowly by design, while spreads react to news every day, so prices often move first. Credit scores and ratings are ordinal: 760 is safer than 380, but the numbers do not say how much safer.' }
    ] },
  { t: 'Kaya compares two families of model', d: 3,
    v: [
      'Kaya heads credit research at a bank in Izmir and is studying a listed shipbuilder. The shipbuilder’s only debt is one zero-coupon bond.',
      { table: { head: ['Item', 'Amount (millions of lira)'], rows: [['Market value of the shipbuilder’s assets', '840'], ['Market value of its equity', '230'], ['Face value of the bond, due in two years', '700'], ['Value of 700 due in two years at the risk-free rate', '647'], ['Book value of the assets', '905']] } },
      'The shipbuilder’s owners plan to sell its steady repair yards at market value and put all the money into experimental vessels. The new project has a net present value of zero, so the total market value of the assets will not change.',
      'Elsewhere at the bank, the trading desk must price 600 bonds every morning. Most of the issuers are private. The desk wants default risk to rise and fall with interest rates and unemployment, and to match quoted bond prices. It does not need to know why an issuer might fail.',
      'Kaya also follows a department store chain whose 8% bonds trade at credit spreads of 88% for one year, 30% for three years and 21% for five years. They are quoted at 56, 54 and 52 per 100.'
    ],
    q: [
      { d: 3, at: 'structural-models', s: 'Under a structural model, the put option that the shipbuilder’s lenders have in effect written is worth closest to:',
        a: '37 million',
        w: [['90 million', 'formula', 'This is the face value of 700 less the debt’s value of 610. Part of that gap is only the time value of money, not credit risk.'],
            ['140 million', 'misread', 'This is assets less face value, 840 − 700. It is what owners would keep if the debt fell due today, which describes their call.']],
        e: 'Debt = assets − equity = 840 − 230 = 610 million. In a structural model, risky debt = risk-free debt − put on the assets. So the put is worth 647 − 610 = 37 million. That is the price of the credit risk the lenders carry.',
        c: () => 647 - (840 - 230), cw: [() => 700 - (840 - 230), () => 840 - 700] },
      { d: 2, at: 'structural-models', s: 'Under a structural model, the owners’ plan should cause the value of the shipbuilder’s:',
        a: 'equity to rise and the value of its debt to fall',
        w: [['equity to fall and the value of its debt to rise', 'sign', 'More volatile assets help the holder of an option. The owners hold a call, while the lenders have written a put.'],
            ['equity and debt to stay as they are, as assets are unchanged', 'formula', 'Only the total is unchanged. More volatility changes how the 840 million is split between the two groups.']],
        e: 'Equity is a call on the assets with an exercise price of 700, and a call is worth more when the assets are more volatile. The sum of equity and debt stays at 840 million, so the owners’ gain is the lenders’ loss: the put they have written becomes dearer and the credit spread widens.' },
      { d: 2, at: 'reduced-form-models', s: 'The approach that best fits the trading desk’s needs is:',
        a: 'a reduced-form model, as it needs no asset values and fits market prices',
        w: [['a structural model, as it links default to interest rates and unemployment', 'misread', 'A structural model links default to the firm’s asset value. It is the reduced-form hazard rate that can depend on economic variables.'],
            ['a reduced-form model, as it explains the reason for each default', 'formula', 'It does not. It treats default as a surprise that arrives at some rate and says nothing about the cause.']],
        e: 'For private issuers, asset values and volatility can’t be observed, which rules out a structural model for 600 bonds a day. A reduced-form model lets the hazard rate depend on observable variables such as interest rates and unemployment, and it is calibrated to quoted prices. It says nothing about why a firm fails, but the desk does not need that.' },
      { d: 2, at: 'credit-term-structure', s: 'The best reading of the department store’s spreads and prices is that investors:',
        a: 'fear a default soon and are pricing the bonds on likely recovery',
        w: [['see little risk now but expect credit quality to weaken later', 'sign', 'That gives a curve that slopes upward, with the lowest spread at one year. Here the one-year spread is the highest.'],
            ['are paid more for one-year bonds mainly because they are less liquid', 'misread', 'Poor liquidity can add a little to a spread. It can’t explain spreads of 21% to 88%, or prices near 54 at every maturity.']],
        e: 'An inverted credit curve says that default risk is front-loaded. When default looks near, bonds of all maturities have the same claim in bankruptcy, so their prices bunch around the expected recovery whatever their maturity. The same discount spread over a shorter life then shows up as a higher yield.' }
    ] },
  { t: 'Nakagawa adds default to the tree', d: 3,
    v: [
      'Nakagawa values bonds issued by a port operator in Kobe. The bond in question is a three-year, option-free bond that pays a 6% annual coupon on 100 of face value. The tree of one-year government rates below is free of arbitrage, and every move has a 50% probability.',
      { table: { head: ['Node', 'Today', 'Year 1', 'Year 2'], rows: [['Highest', '3.00%', '4.90%', '6.70%'], ['Middle', '', '', '4.50%'], ['Lowest', '', '3.30%', '3.00%']] } },
      'Using a constant hazard rate of 1.50% and a recovery rate of 35%, Nakagawa works out a credit valuation adjustment (CVA) of 2.89. Default can happen only at the end of a year. The recovery rate applies to the bond’s value at that date plus the coupon due.',
      'A colleague, Brandt, remarks: “Your three yearly default probabilities add up to 4.4%. If all of that 4.4% fell at the end of year 3 instead, the CVA would be the same, because the total is the same.”',
      'The port operator is also selling 4,200 small container leases to a special purpose entity (SPE). The SPE will issue senior and junior notes that are paid only from the leases. The sale is a true sale, and a separate firm will collect the payments. The port operator itself is rated BB.'
    ],
    q: [
      { d: 2, at: 'tree-cva', s: 'The expected exposure at the end of year 1 is closest to:',
        a: '109.07',
        w: [['103.07', 'formula', 'This is the average of the two year-1 bond values without the 6 coupon. The coupon due on that date is lost too if the issuer defaults.'],
            ['105.89', 'misread', 'This is the value today with no default. Exposure is measured at the date of default, before discounting to today.']],
        e: 'Year-2 values after the coupon are 106 ÷ 1.067 = 99.34, 106 ÷ 1.045 = 101.44 and 106 ÷ 1.03 = 102.91. Year-1 values are (100.39 + 6) ÷ 1.049 = 101.42 and (102.17 + 6) ÷ 1.033 = 104.72. Their average is 103.07, and adding the coupon gives 109.07.',
        c: () => tree.e1, cw: [() => tree.e1 - 6, () => tree.vnd] },
      { d: 3, at: 'tree-cva', s: 'Using Nakagawa’s CVA, the bond’s credit spread over a government bond with the same coupon and maturity is closest to:',
        a: '102 basis points',
        w: [['190 basis points', 'input', 'This subtracts today’s one-year rate of 3.00%. The benchmark is the three-year yield, 3.88%, on the same cash flows without default risk.'],
            ['289 basis points', 'misread', 'This reads the CVA of 2.89 per 100 as a yearly spread. It is a one-off amount in today’s money that covers all three years.']],
        e: 'The value with no default is 109.07 ÷ 1.03 = 105.89, a yield to maturity of 3.88%. Fair value = 105.89 − 2.89 = 103.00, a yield of 4.90%. The spread is 4.90% − 3.88% = 1.02%.',
        c: () => (ytm(tree.vnd - 2.89, 6, 3) - ytm(tree.vnd, 6, 3)) * 1e4, cw: [() => (ytm(tree.vnd - 2.89, 6, 3) - 0.03) * 1e4, () => 2.89 * 100] },
      { d: 3, at: 'tree-cva', s: 'Brandt’s remark is best described as:',
        a: 'incorrect, because the CVA would be lower',
        w: [['correct, because the CVA depends on the total probability', 'formula', 'Each year’s probability multiplies that year’s discounted loss, and those losses differ from year to year.'],
            ['incorrect, because the CVA would be higher', 'sign', 'It would be if later exposure were worth more today. Here two coupons are safely paid by year 3, so there is less to lose.']],
        e: 'The CVA weights each year’s probability by the present value of that year’s loss. Expected exposure is worth about 105.9 today for year 1, 100.1 for year 2 and 94.5 for year 3. Moving all the probability to year 3 puts it on the smallest loss, so the CVA falls, to about 2.72.' },
      { d: 1, at: 'securitized-vs-corporate', s: 'In analysing the notes to be issued by the SPE, Nakagawa should put the most weight on:',
        a: 'the lease pool, the firm collecting the payments and the note structure',
        w: [['the port operator’s BB rating, as it will remain liable for the leases', 'misread', 'With a true sale to the SPE, the leases are out of reach of the operator’s creditors and noteholders are paid only from the pool.'],
            ['a loan-by-loan study of all 4,200 lessees, as with a corporate borrower', 'formula', 'With thousands of small, similar leases, statistics on the pool work better. Item-by-item study suits pools with a few large loans.']],
        e: 'Securitised notes have no operating company behind them. What matters is how granular and uniform the pool is, how good the servicer is at collecting, how losses are split between junior and senior notes, and whether the SPE is legally separate from the seller. A true sale means the seller’s own rating is not the main issue.' }
    ] }
] };
