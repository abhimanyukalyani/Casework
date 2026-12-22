/* Learn it first: Level I teaching, written for this site. Each topic: the idea in plain words, an everyday
   example, a worked walk-through that matches the topic's own tool or case, exam traps and links to nearby topics.
   `checks` are worked again by tests/learn-check.mjs: each expression must give the number written in the steps. */
(function () {
  const LEARN = window.LEARN = window.LEARN || {};
  const L = (id, o) => { LEARN[id] = o; };

  L('l1-time-value', {
    idea: [
      'Money today is worth more than the same money later, because today’s money can earn a return in the meantime. **Discounting** turns a future amount into what it is worth now: divide by (1 + r) once for every period you wait.',
      'Most exam errors come from timing, not from the formula. Draw a timeline, mark exactly when each cash flow lands, and make sure the rate and the period match: a monthly payment needs a monthly rate.'
    ],
    everyday: 'A shop offers a phone for 12 monthly payments instead of a single price. Whether the deal is good depends on what those 12 payments are worth today, and paying at the start of each month costs you a little more than paying at the end, because each payment leaves your account a month earlier.',
    setup: 'A loan is repaid with 12 monthly payments of 10,000 at 1% a month. What are the payments worth today?',
    steps: [
      'Match the rate to the period: payments are monthly, so use 1% a month and 12 periods.',
      'Payments at the end of each month form an **ordinary annuity**: PV = 10,000 × (1 − 1.01^−12) ÷ 0.01 = **112,550.77**.',
      'Move each payment to the start of the month and it becomes an **annuity due**: every payment is one period earlier, so multiply by 1.01: 112,550.77 × 1.01 = **113,676.28**.',
      'The gap, 1,125.51, is one month of interest on the whole amount.'
    ],
    result: 'Paying at the start of each month is worth 1,125.51 more today than paying at the end.',
    traps: [
      'Using an annual rate with monthly periods. Divide the annual rate and multiply the number of years to match.',
      'Forgetting the calculator’s BEGIN mode for payments at the start of each period, or leaving it on afterwards.',
      'Treating a payment that starts in year 3 as starting in year 1. A deferred annuity is valued one period before its first payment, then discounted back the rest of the way.',
      'Mixing up the effective annual rate with the stated rate: 12% compounded monthly is about 12.68% a year.'
    ],
    links: [['l1-npv-irr', 'NPV is the same discounting applied to a project’s cash flows.'], ['l1-bond-duration', 'A bond price is the present value of its coupons and principal.'], ['l1-ddm-multiples', 'A share’s value is the present value of its expected dividends.']],
    checks: [['10000*(1-Math.pow(1.01,-12))/0.01', '112,550.77'], ['10000*(1-Math.pow(1.01,-12))/0.01*1.01', '113,676.28'], ['10000*(1-Math.pow(1.01,-12))/0.01*0.01', '1,125.51']]
  });

  L('l1-hypothesis-testing', {
    idea: [
      'A hypothesis test asks whether a result is too large to put down to chance. You start by assuming there is nothing there (the **null hypothesis**), work out how surprising your result would be if that were true, and only reject the null when the result is very surprising.',
      'The **test statistic** measures the result in units of its own noise: (what you found − what the null says) ÷ standard error. The standard error shrinks as the sample grows, so the same result is more convincing with more data.'
    ],
    everyday: 'Your friend wins 6 coin tosses out of 10. That is more than half, but a fair coin does that often. Win 60 out of 100 and you would start to wonder about the coin. The test puts a number on that feeling.',
    setup: 'A fund beat its benchmark by an average of 0.5% a month over 36 months, with a standard deviation of 2% a month. Is that skill?',
    steps: [
      'Null: the true average excess return is 0 or less. Alternative: it is above 0. That makes it a **one-tailed** test.',
      'Standard error = 2% ÷ √36 = 2% ÷ 6 = 0.333%.',
      't = 0.5% ÷ 0.333% = **1.5**.',
      'At a 5% significance level with 35 degrees of freedom, the one-tailed critical value is about 1.69.',
      '1.5 is below 1.69, so the result is not surprising enough: you **fail to reject** the null.'
    ],
    result: 'Three years of beating the benchmark by 0.5% a month is not enough evidence of skill at the 5% level.',
    traps: [
      '“Fail to reject” is not “accept”. The test only says the evidence is not strong enough.',
      'Using a two-tailed critical value for a one-tailed question, or the other way round.',
      'A Type I error rejects a true null (a lucky manager called skilled); a Type II error misses a real effect. Lowering the significance level cuts Type I errors and raises Type II errors.',
      'Dividing by the standard deviation instead of the standard error.'
    ],
    links: [['l2-regression', 'Every slope in a regression gets the same kind of t-test.'], ['l2-backtesting', 'Testing many strategies makes some pass by luck, the same Type I problem at scale.']],
    checks: [['0.5/(2/Math.sqrt(36))', '1.5']]
  });

  L('l1-cash-flow-indirect', {
    idea: [
      'Net income is not cash. It counts sales made on credit and subtracts costs like depreciation that use no cash this year. The **indirect method** starts from net income and undoes those differences to reach **cash flow from operations (CFO)**.',
      'Two rules carry almost every question. Add back expenses that used no cash (depreciation, amortisation, impairments) and take out non-cash gains. Then, for working capital: an asset that goes up used cash (subtract it); a liability that goes up kept cash in the business (add it).'
    ],
    everyday: 'A tutor bills 50,000 this month, but 8,000 of it is still owed by parents, and the tutor hasn’t yet paid 5,000 of the rent. The bank account rose by less than the bill book says because of the unpaid fees, and by more because of the unpaid rent.',
    setup: 'Net income 50, depreciation 10, receivables up 8, payables up 5. Find CFO.',
    steps: [
      'Start with net income: 50.',
      'Add back depreciation, which used no cash: 50 + 10 = 60.',
      'Receivables (an asset) rose by 8: those sales were booked but not collected, so subtract 8: 60 − 8 = 52.',
      'Payables (a liability) rose by 5: costs were booked but not yet paid, so add 5: 52 + 5 = **57**.'
    ],
    result: 'CFO is 57, more than net income because of depreciation and unpaid bills, less because customers still owe money.',
    traps: [
      'Getting the sign of a working capital change backwards. Say it out loud: “asset up, cash down”.',
      'Leaving a gain on selling equipment inside CFO. Subtract it here; the full sale proceeds belong in investing.',
      'Under IFRS, interest and dividends paid can sit in operating or financing; under US GAAP interest paid is operating and dividends paid are financing.'
    ],
    links: [['l1-working-capital', 'Working capital days explain why receivables and payables move.'], ['l2-fcff-fcfe', 'Free cash flow starts from CFO.'], ['l1-deferred-tax', 'A change in deferred tax is another non-cash adjustment.']],
    checks: [['50+10-8+5', '57']]
  });

  L('l1-inventory', {
    idea: [
      'When prices change, identical units in the warehouse cost different amounts. The **cost flow method** decides which costs go to the income statement (cost of goods sold) and which stay on the balance sheet (ending inventory). The units are the same; only the costs assigned to them differ.',
      '**FIFO** sends the oldest costs to COGS, **LIFO** the newest, and **weighted average** a blend. When prices are rising, FIFO gives the lowest COGS, the highest profit and the most up-to-date inventory value; LIFO the reverse. LIFO is allowed under US GAAP but not IFRS.'
    ],
    everyday: 'You fill your car’s tank at 100 a litre, then top it up at 120. Which litres you “used” on today’s drive doesn’t change how far you went, but it does change what you’d say the drive cost.',
    setup: 'Buy 100 units at 10, then 100 at 12. Sell 150.',
    steps: [
      'FIFO: the first 100 sold cost 10, the next 50 cost 12. COGS = 1,000 + 600 = **1,600**. Left in stock: 50 at 12 = 600.',
      'LIFO: the newest 100 cost 12, then 50 at 10. COGS = 1,200 + 500 = **1,700**. Left in stock: 50 at 10 = 500.',
      'Weighted average: total cost 2,200 ÷ 200 units = 11 a unit. COGS = 150 × 11 = **1,650**. Left in stock: 50 × 11 = 550.',
      'Check: COGS + ending inventory is 2,200 under every method.'
    ],
    result: 'With prices rising, FIFO shows 100 more profit than LIFO, and LIFO leaves 100 less on the balance sheet.',
    traps: [
      'COGS plus ending inventory always equals goods available for sale; if your two numbers don’t add up, one is wrong.',
      'Under LIFO, a **LIFO liquidation** (selling old, cheap layers) temporarily boosts profit; it isn’t sustainable.',
      'The LIFO reserve converts LIFO to FIFO: FIFO inventory = LIFO inventory + LIFO reserve.',
      'In a period of falling prices every conclusion flips.'
    ],
    links: [['l1-working-capital', 'Inventory days use these inventory values.'], ['l1-deferred-tax', 'Different book and tax methods create temporary differences.']],
    checks: [['100*10+50*12', '1,600'], ['100*12+50*10', '1,700'], ['150*2200/200', '1,650']]
  });

  L('l1-long-lived-assets', {
    idea: [
      'When a company spends on something that lasts several years, it can **capitalise** it (put it on the balance sheet and spread the cost through depreciation) or **expense** it at once. Total profit over the asset’s life is the same either way; what changes is the timing, and where the cash outflow shows in the cash flow statement.',
      'If an asset later turns out to be worth less than its carrying amount, it is **impaired**: written down, with a loss in the income statement. Impairment uses no cash.'
    ],
    everyday: 'Buying a laptop for work: you could feel the whole cost this month, or think of it as costing a slice each year it serves you. Your bank account paid the same on day one either way.',
    setup: 'A firm spends 100 on software it will use for 4 years.',
    steps: [
      'Expense it: profit in year 1 falls by 100; years 2 to 4 are unaffected.',
      'Capitalise it: depreciation is 100 ÷ 4 = **25** a year, so profit falls by 25 in each of the 4 years.',
      'Year 1: capitalising shows profit higher by 100 − 25 = **75**. Years 2 to 4: profit is lower by 25 each year. Over 4 years the totals match.',
      'Cash flow: expensing puts the 100 in **operating** cash flow; capitalising puts it in **investing**. So capitalising makes CFO look 100 higher in year 1.'
    ],
    result: 'Capitalising lifts early profit and operating cash flow, lowers later profit, and raises assets and equity at first.',
    traps: [
      'Thinking capitalising changes total cash. It only moves the outflow from operating to investing.',
      'Ratios: capitalising raises early return on assets less than you might think, because assets are higher too.',
      'Under IFRS an impairment can be reversed later (except goodwill); under US GAAP it cannot for assets held for use.'
    ],
    links: [['l1-cash-flow-indirect', 'Depreciation and impairments are added back in the indirect method.'], ['l1-deferred-tax', 'Book and tax depreciation often differ.']],
    checks: [['100/4', '25'], ['100-25', '75']]
  });

  L('l1-deferred-tax', {
    idea: [
      'Companies keep two sets of rules: accounting rules for the financial statements and tax rules for the tax return. When the two record the same item in different years, a **temporary difference** opens up, and it reverses later.',
      'Compare an asset’s **carrying amount** (book) with its **tax base**. If the book amount is higher, the company has taken more tax deductions than book expense so far and will pay more tax later: a **deferred tax liability**. Deferred tax = difference × tax rate.'
    ],
    everyday: 'If your employer deducts less tax this year than you really owe, you get a bigger pay cheque now and a bill when you file. The bill was always coming; only its timing moved.',
    setup: 'A machine costs 300. The books depreciate it 100 a year; the tax rules allow 150 in year 1. The tax rate is 25%.',
    steps: [
      'Carrying amount after year 1: 300 − 100 = 200.',
      'Tax base after year 1: 300 − 150 = 150.',
      'Book is higher than tax by 50, so taxable income was lower than book income: a liability.',
      'Deferred tax liability = 50 × 25% = **12.5**.'
    ],
    result: 'The company paid 12.5 less tax than its accounts imply this year, and expects to pay it back as the difference reverses.',
    traps: [
      'For a liability (not an asset) the logic flips: a book amount above the tax base gives a deferred tax asset.',
      'A permanent difference, such as a fine that is never deductible, creates no deferred tax; it changes the effective tax rate instead.',
      'When the tax rate changes, existing deferred tax balances are remeasured at the new rate.'
    ],
    links: [['l1-long-lived-assets', 'Depreciation choices are the usual source of the difference.'], ['l1-cash-flow-indirect', 'An increase in a deferred tax liability is added back to reach CFO.']],
    checks: [['(300-100-(300-150))*0.25', '12.5']]
  });

  L('l1-bond-duration', {
    idea: [
      'A bond’s price moves the opposite way to yields: future cash flows are discounted at a higher rate, so they are worth less today. **Duration** measures how much the price moves for a small change in yield: a modified duration of 7 means about a 7% price fall for a 1 percentage point rise in yield.',
      'Duration draws a straight line, but the real link between price and yield curves. **Convexity** corrects for the curve, and for an ordinary bond the correction always helps the holder: prices rise a bit more than duration says when yields fall, and fall a bit less when yields rise.'
    ],
    everyday: 'A long-term fixed-rate deposit feels worse than a short one when rates go up: you are locked into the old rate for longer. Longer, lower-coupon bonds are locked in for longer, so they have higher duration.',
    setup: 'Modified duration 7, convexity 60. Yields rise by 1 percentage point (0.01).',
    steps: [
      'Duration effect: −7 × 0.01 = −0.07, a fall of 7%.',
      'Convexity effect: ½ × 60 × 0.01² = 0.003, a gain of 0.3%.',
      'Add them: −7% + 0.3% = **−6.7%**.'
    ],
    result: 'The price falls about 6.7%, a little less than duration alone predicts.',
    traps: [
      'Forgetting to square the yield change in the convexity term, or to halve it.',
      'Macaulay duration is a time in years; modified duration is a price sensitivity. Modified = Macaulay ÷ (1 + yield per period).',
      'Duration only works well for small yield changes; for big moves convexity matters more.',
      'Callable bonds can have negative convexity at low yields because the price is capped near the call price.'
    ],
    links: [['l1-spot-forward-par', 'The yield a bond trades at comes from the curve of spot rates.'], ['l3-immunisation', 'Matching duration to a liability is the base of immunisation.'], ['l2-rate-tree-callable', 'Why callable bonds have negative convexity.']],
    checks: [['-7*0.01*100', '−7'], ['0.5*60*0.01*0.01', '0.003'], ['(-7*0.01+0.5*60*0.0001)*100', '−6.7']]
  });

  L('l1-spot-forward-par', {
    idea: [
      'A **spot rate** is the yield for a single payment at one date, starting today. Each cash flow of a bond should be discounted at the spot rate for its own date, not one rate for all.',
      'A **forward rate** is a rate locked in today for borrowing later; it comes out of the spot curve. A **par rate** is the coupon that would make a bond price exactly 100. All three describe the same curve from different angles.'
    ],
    everyday: 'If a 1-year deposit pays 3% and a 2-year deposit pays 4% a year, the second year of the 2-year deposit must be paying you about 5%, or nobody would take the 2-year deposit. That hidden second-year rate is the forward rate.',
    setup: 'A 3-year bond pays a 5% annual coupon. Spot rates are 3%, 4% and 5% for years 1, 2 and 3.',
    steps: [
      'Year 1 coupon: 5 ÷ 1.03 = 4.854.',
      'Year 2 coupon: 5 ÷ 1.04² = 4.623.',
      'Year 3 coupon and principal: 105 ÷ 1.05³ = 90.703.',
      'Price = 4.854 + 4.623 + 90.703 = **100.18**.',
      'The single yield that gives this price is about **4.93%**: a blend of the three spot rates, weighted towards year 3 where most of the money is.',
      'Forward rate for year 2: 1.04² ÷ 1.03 − 1 = **5.01%**.'
    ],
    result: 'Pricing each cash flow at its own spot rate gives 100.18, and the yield to maturity is just one number that summarises that price.',
    traps: [
      'Discounting every cash flow at the 3-year spot rate.',
      'Thinking the yield to maturity is the return you will earn: only if you hold to maturity, every payment arrives and coupons are reinvested at that same yield.',
      'Forgetting the exponent when backing out a forward rate from two spot rates.'
    ],
    links: [['l1-bond-duration', 'Once you have a price and a yield, duration tells you how it moves.'], ['l2-rate-tree-callable', 'A binomial tree spreads these forward rates into up and down paths.'], ['l3-yield-curve-strategies', 'Rolling down the curve uses the same spot curve.']],
    checks: [['5/1.03', '4.854'], ['5/1.04**2', '4.623'], ['105/1.05**3', '90.703'], ['5/1.03+5/1.04**2+105/1.05**3', '100.18'], ['(1.04**2/1.03-1)*100', '5.01']]
  });

  L('l1-forward-pricing', {
    idea: [
      'A forward contract fixes today the price for a trade that happens later. Its fair price comes from one idea: two ways of ending up with the asset on the same date must cost the same. You can buy now and hold it, paying for the money tied up, or agree a forward price now and pay later.',
      'With no income from the asset, the fair forward price is spot × (1 + r)^T. If a quote is higher, sell the forward and buy the asset with borrowed money; if lower, do the reverse. That locked-in profit is **arbitrage**, and traders keep prices close to the fair value by chasing it.'
    ],
    everyday: 'A friend offers to sell you their bike in a year for 107. You could instead borrow 100 today, buy the same bike now and pay back 105 in a year. Their offer costs 2 more than doing it yourself.',
    setup: 'Spot 100, one-year interest rate 5%, no income. A dealer quotes a one-year forward at 107.',
    steps: [
      'Fair forward = 100 × 1.05 = **105**.',
      'The quote of 107 is too high, so sell the forward at 107.',
      'Borrow 100 and buy the asset today.',
      'In one year: deliver the asset, receive 107, repay 105. Profit = **2**, with no risk.'
    ],
    result: 'A forward above 105 can be sold for a riskless 2, so the market price is pushed back towards 105.',
    traps: [
      'Income from the asset (dividends, coupons) lowers the forward price; storage costs raise it.',
      'The value of an existing forward is not the forward price; it starts at zero and moves as the spot moves.',
      'Do the arbitrage in the right direction: sell what is too dear, buy what is too cheap.'
    ],
    links: [['l1-put-call-parity', 'Put-call parity is the same no-arbitrage idea for options.'], ['l2-valuing-forwards-swaps', 'Valuing a forward after it has started.'], ['l2-commodities', 'Storage, income and roll yield for commodity futures.']],
    checks: [['100*1.05', '105'], ['107-105', '2']]
  });

  L('l1-put-call-parity', {
    idea: [
      'A call gives the right to buy at a strike price; a put gives the right to sell. Two very different-looking portfolios end up paying exactly the same at expiry: a **fiduciary call** (a call plus cash that grows to the strike) and a **protective put** (the share plus a put).',
      'Because they pay the same, they must cost the same: **call + PV(strike) = put + share**. If they don’t, buy the cheaper one and sell the dearer one for a riskless gain.'
    ],
    everyday: 'Insurance on your phone (a put) plus the phone gives you “at least its insured value, or more if it’s worth more”. A voucher to buy the phone later at that value (a call) plus the cash set aside gives exactly the same outcome.',
    setup: 'Call 8, put 5, share 100, strike 100, and the present value of the strike is 95.24.',
    steps: [
      'Fiduciary call = 8 + 95.24 = **103.24**.',
      'Protective put = 5 + 100 = **105**.',
      'They pay the same at expiry, so they should cost the same. The fiduciary call is cheaper by **1.76**.',
      'Buy the fiduciary call (buy the call, set aside 95.24) and sell the protective put (sell the put, short the share). You take in 1.76 today and the two sides cancel at expiry.'
    ],
    result: 'The gap of 1.76 is a riskless profit, which is why traders hold these prices together.',
    traps: [
      'Using the strike itself instead of its present value.',
      'Parity holds for European options; American options can be exercised early, so it becomes a range.',
      'Rearranging: a synthetic call = share + put − PV(strike). Keep signs straight: “+” means buy, “−” means sell or borrow.'
    ],
    links: [['l1-forward-pricing', 'The same no-arbitrage reasoning, for forwards.'], ['l2-option-valuation', 'How each option price itself is set.'], ['l3-option-strategies', 'Collars and spreads built from calls and puts.']],
    checks: [['8+100/1.05', '103.24'], ['5+100', '105'], ['5+100-(8+100/1.05)', '1.76']]
  });

  L('l1-capm-sml', {
    idea: [
      'Investors are paid for risk they can’t get rid of by diversifying. **Beta** measures how much of that market risk an asset carries: a beta of 1.2 moves about 1.2% for each 1% the market moves.',
      'The **capital asset pricing model** turns beta into a required return: risk-free rate + beta × (market return − risk-free rate). Plot that for every beta and you get the **security market line**. An asset whose expected return sits above the line looks undervalued; below it, overvalued.'
    ],
    everyday: 'A delivery job that pays the same whatever the weather is safe; one that pays extra on rainy days only is not much riskier if you also have a rain-proof income. What matters is how a job adds to the risk you already have, which is what beta captures.',
    setup: 'Risk-free rate 6%, expected market return 11%, beta 1.2. An analyst forecasts a 13% return.',
    steps: [
      'Market risk premium = 11% − 6% = 5%.',
      'Required return = 6% + 1.2 × 5% = **12%**.',
      'The forecast of 13% is above 12%, so the share plots above the security market line.',
      'Alpha = 13% − 12% = **1%**: the share looks undervalued.'
    ],
    result: 'Beta 1.2 needs 12%; a forecast of 13% means the price looks too low.',
    traps: [
      'Multiplying beta by the market return instead of by the market risk premium.',
      'The security market line uses beta; the capital market line uses total risk (standard deviation) and is only for efficient portfolios.',
      'Unsystematic risk earns no extra return in CAPM.'
    ],
    links: [['l1-two-asset-risk', 'Diversification is why only market risk is paid for.'], ['l2-cost-of-capital', 'CAPM gives the cost of equity, with a re-levered beta.'], ['l1-ddm-multiples', 'The required return is the discount rate in a dividend model.']],
    checks: [['6+1.2*(11-6)', '12'], ['13-(6+1.2*(11-6))', '1']]
  });

  L('l1-fx-cross-rates', {
    idea: [
      'An exchange rate is the price of one currency in another. Read the quote as a fraction: USD/INR 83.00 means 83.00 rupees per one dollar, the first currency being the one you are pricing.',
      'A **cross rate** links two currencies through a third. Line the quotes up so the middle currency cancels, as in multiplying fractions: (USD per EUR) × (INR per USD) = INR per EUR.'
    ],
    everyday: 'If a euro buys 1.08 dollars and a dollar buys 83 rupees, then a euro buys 1.08 lots of 83 rupees. That is all a cross rate is.',
    setup: 'USD/INR = 83.00 and EUR/USD = 1.08. Find EUR/INR.',
    steps: [
      'EUR/USD 1.08 is dollars per euro. USD/INR 83.00 is rupees per dollar.',
      'Dollars cancel: rupees per euro = 1.08 × 83.00 = **89.64**.',
      'So EUR/INR = 89.64.'
    ],
    result: 'One euro costs 89.64 rupees.',
    traps: [
      'Dividing when you should multiply. Write the units next to each number and cancel them.',
      'Forward points are added to the spot quote (or subtracted when shown as negative); they are usually scaled by 10,000.',
      'With bid and offer quotes, a cross rate uses the side that leaves the dealer better off.'
    ],
    links: [['l2-parity-conditions', 'Interest rate differences set the forward rate.'], ['l2-fx-translation', 'Translating a foreign subsidiary’s accounts at these rates.'], ['l3-currency-management', 'Hedging currency risk in a portfolio.']],
    checks: [['1.08*83', '89.64']]
  });

  L('l1-ethics', {
    idea: [
      'The Code and Standards ask one thing above all: put clients first, act with integrity and be open about anything that could affect your judgement. Most questions come down to spotting a conflict of interest and knowing who must be told and when.',
      'Gifts are a common test. A gift for **past** good work from a client is less of a threat to independence and should be disclosed to your employer. A reward tied to **future** results is additional compensation and needs your employer’s written consent before you accept.'
    ],
    everyday: 'A teacher getting a thank-you card after exams is fine. A parent offering money if their child’s marks go up next term is a different thing, and the school should know before the teacher says yes.',
    setup: 'After a strong year, a client sends their analyst a gift. Next year the client offers a bonus if returns beat 15%.',
    steps: [
      'The first gift rewards past performance. Independence is not badly threatened, but the analyst should tell their employer about it.',
      'The second offer depends on future returns. It could tempt the analyst to favour this client over others.',
      'That makes it additional compensation: the analyst needs written consent from the employer, with the terms disclosed, before accepting.'
    ],
    result: 'Past gift: disclose to the employer. Future bonus: get the employer’s written consent first.',
    traps: [
      'Thinking a modest value makes any gift acceptable. Gifts from people trying to win business (not clients) are the most dangerous.',
      'Disclosure goes to whoever is affected: the employer for compensation, clients for conflicts that touch their accounts.',
      'Local law that is less strict than the Code does not lower the standard; follow the stricter one.'
    ],
    links: [['l2-ethics-vignettes', 'The same standards in longer vignettes.'], ['l3-ethics-gips', 'Ethics with GIPS and fair performance reporting.']],
    checks: []
  });

  L('l1-npv-irr', {
    idea: [
      '**Net present value** asks: after paying back the money and the return investors expect, does a project leave value over? Discount every cash flow at the cost of capital and add them up, including the initial cost. Positive NPV adds value.',
      'The **internal rate of return** is the discount rate that makes NPV exactly zero: the project’s own rate of return. Accept a project when its IRR beats the cost of capital. When NPV and IRR disagree between two projects, follow NPV.'
    ],
    everyday: 'Paying 100 for solar panels that save you 60 on bills in each of the next two years is worth it if you’d otherwise earn less than about 13% on that 100.',
    setup: 'Cost 100 today, then 60 a year for 2 years. Cost of capital 10%.',
    steps: [
      'Year 1: 60 ÷ 1.10 = 54.55.',
      'Year 2: 60 ÷ 1.10² = 49.59.',
      'NPV = −100 + 54.55 + 49.59 = **4.13**. Positive, so accept.',
      'IRR: find r where 60 ÷ (1 + r) + 60 ÷ (1 + r)² = 100. Solving gives about **13.07%**, above 10%.'
    ],
    result: 'The project earns about 13.07% against a 10% cost of capital, leaving 4.13 of value in today’s money.',
    traps: [
      'Discounting the initial outlay at time 0.',
      'Ranking projects of different sizes or timings by IRR; NPV gives the right answer.',
      'Unusual cash flows (negative later on) can give more than one IRR.',
      'Using the firm’s overall cost of capital for a project much riskier than the firm.'
    ],
    links: [['l1-time-value', 'NPV is just present value with a cost up front.'], ['l2-cost-of-capital', 'Where the discount rate comes from.'], ['l3-private-structures', 'IRR and multiples in private equity.']],
    checks: [['60/1.1', '54.55'], ['60/1.21', '49.59'], ['-100+60/1.1+60/1.21', '4.13'], ['100*(1/((-1+Math.sqrt(1+4*100/60))/2)-1)', '13.07']]
  });

  L('l1-working-capital', {
    idea: [
      'Working capital is the cash tied up in running the business day to day: stock on shelves and money customers still owe, less the bills the firm hasn’t paid yet.',
      'The **cash conversion cycle** counts how many days cash is out of the firm’s pocket: days of inventory + days of receivables − days of payables. Shorter is better: less money has to be borrowed to keep the business running.'
    ],
    everyday: 'A bakery buys flour on 40 days’ credit, takes 45 days to turn it into sold bread, and its café customers pay 30 days later. The baker is out of pocket for 45 + 30 − 40 = 35 days.',
    setup: 'Sales of 3,650 a year with receivables of 300. Inventory days 45, payables days 40.',
    steps: [
      'Days of receivables = 300 ÷ 3,650 × 365 = **30** days.',
      'Cash conversion cycle = 45 + 30 − 40 = **35** days.',
      'Ways to shorten it: collect from customers faster, hold less stock, or pay suppliers later without losing discounts.'
    ],
    result: 'The firm finances 35 days of operations itself.',
    traps: [
      'Adding payable days instead of subtracting them.',
      'Using sales for inventory days: inventory days use cost of goods sold.',
      'Stretching payables can cost more than it saves if it means losing an early-payment discount.'
    ],
    links: [['l1-cash-flow-indirect', 'Changes in these balances show up in operating cash flow.'], ['l1-inventory', 'How the inventory number is measured.']],
    checks: [['300/3650*365', '30'], ['45+30-40', '35']]
  });

  L('l1-leverage', {
    idea: [
      '**Operating leverage** comes from fixed costs: once they are covered, each extra sale adds a lot to profit, and each lost sale takes a lot away. The **degree of operating leverage** (contribution margin ÷ operating income) tells you how many percent operating income moves for each 1% move in sales.',
      '**Financial leverage** comes from fixed interest: it does the same to net income. The two multiply into total leverage.'
    ],
    everyday: 'A gym with a big fixed rent makes little at 100 members and a lot at 150; a personal trainer who rents rooms by the hour earns about the same per client either way. The gym has high operating leverage.',
    setup: 'Sales 1,000, variable costs 600, fixed costs 200, interest 50.',
    steps: [
      'Contribution margin = 1,000 − 600 = 400. Operating income = 400 − 200 = 200.',
      'DOL = 400 ÷ 200 = **2**.',
      'Sales up 10%: contribution margin becomes 440, operating income 240, up **20%**, as DOL predicts.',
      'Financial leverage = 200 ÷ (200 − 50) = **1.33**; total leverage = 2 × 1.33 = **2.67**.'
    ],
    result: 'A 10% rise in sales lifts operating income 20% and pre-tax profit about 26.7%.',
    traps: [
      'DOL depends on the starting sales level; it is not a fixed property of the firm.',
      'Leverage works in both directions: a 10% fall in sales cuts operating income 20%.',
      'The breakeven point is where operating income is zero: fixed costs ÷ contribution margin per unit.'
    ],
    links: [['l2-cost-of-capital', 'More debt means a higher equity beta.'], ['l1-margin', 'Borrowing to invest is leverage for an investor.']],
    checks: [['400/200', '2'], ['(440-200)/(400-200)*100-100', '20'], ['200/150', '1.33'], ['2*200/150', '2.67']]
  });

  L('l1-margin', {
    idea: [
      'Buying **on margin** means paying for part of a share purchase with your own money and borrowing the rest from the broker. Your equity is what the shares are worth minus the loan, and it swings far more than the share price.',
      'If your equity falls below the **maintenance margin**, the broker asks for more money: a **margin call**. The price that triggers it is: purchase price × (1 − initial margin) ÷ (1 − maintenance margin).'
    ],
    everyday: 'A home bought with a 50% deposit: if the price falls, the loan stays the same and all of the loss comes out of your share. The bank gets nervous when your share gets too small.',
    setup: 'Buy at 50 with 50% initial margin and 25% maintenance margin.',
    steps: [
      'You borrow 50% of 50 = 25 a share; your equity is 25.',
      'A margin call comes when equity ÷ price = 25%: (P − 25) ÷ P = 0.25.',
      'P = 25 ÷ 0.75 = **33.33**.',
      'Check: at 33.33, equity = 8.33, which is 25% of 33.33.'
    ],
    result: 'A fall below about 33.33 triggers a margin call.',
    traps: [
      'Using the initial margin in the denominator instead of the maintenance margin.',
      'A margin call restores equity to the initial margin in some questions and to the maintenance level in others; read which.',
      'Returns on margin include interest on the loan and any dividends.'
    ],
    links: [['l1-leverage', 'The same magnifying effect, for a company.'], ['l2-commodities', 'Futures margins work on a similar idea.']],
    checks: [['50*(1-0.5)/(1-0.25)', '33.33'], ['50*(1-0.5)/(1-0.25)-25', '8.33']]
  });

  L('l1-ddm-multiples', {
    idea: [
      'A share is worth the present value of the cash it will pay its owners. If dividends grow at a steady rate forever, that sum has a neat answer, the **Gordon growth model**: value = next year’s dividend ÷ (required return − growth).',
      'A **multiple**, such as price to earnings, is a shortcut for the same idea. A justified P/E comes straight out of the model: payout ratio ÷ (required return − growth). Higher growth or lower risk deserves a higher multiple.'
    ],
    everyday: 'A rented flat that pays 2 a year now, with rent rising 5% a year, is worth more than one paying a flat 2 forever. How much more depends on the return you want from your money.',
    setup: 'Next year’s dividend is 2, the required return is 10% and dividends grow 5% a year.',
    steps: [
      'Value = 2 ÷ (0.10 − 0.05) = **40**.',
      'If earnings next year are 4, the payout ratio is 50%.',
      'Justified forward P/E = 0.5 ÷ 0.05 = **10**, and 10 × 4 = 40, the same answer.'
    ],
    result: 'The share is worth 40, or 10 times next year’s earnings.',
    traps: [
      'Using this year’s dividend instead of next year’s: multiply by (1 + g) first.',
      'The model breaks if growth is close to or above the required return.',
      'Trailing and forward P/E use different earnings, so they give different justified multiples.'
    ],
    links: [['l1-capm-sml', 'CAPM gives the required return.'], ['l2-fcff-fcfe', 'The same idea with free cash flows and several growth stages.'], ['l2-residual-income', 'A model built on book value and returns above the cost of equity.']],
    checks: [['2/(0.10-0.05)', '40'], ['0.5/0.05', '10']]
  });

  L('l1-securitization', {
    idea: [
      'Securitization pools many loans (mortgages, car loans, card balances) and sells bonds backed by the pool’s payments. Splitting the bonds into **tranches** decides who gets paid first and who takes losses first.',
      'Losses hit the **junior** tranche first, so it pays a higher yield; the **senior** tranche is only hurt once the junior is wiped out. Mortgage-backed securities also carry **prepayment risk**: borrowers repay early when rates fall, just when investors least want their money back.'
    ],
    everyday: 'A group of friends lends money to a shop. They agree that the two who put in the least will absorb the first losses in return for a bigger share of the interest. The others sleep better and earn less.',
    setup: 'A pool of 100 is split into a senior tranche of 80 and a junior tranche of 20.',
    steps: [
      'Losses of 15: all fall on the junior tranche, which loses 15 of its 20 (**75%**). The senior tranche is untouched.',
      'Losses of 25: the junior loses all 20, and the remaining 5 falls on the senior tranche, a loss of **6.25%** of its 80.'
    ],
    result: 'The junior tranche protects the senior one until the losses are larger than the junior tranche itself.',
    traps: [
      'Thinking losses are shared in proportion. They are not: the order of payment decides.',
      'Contraction risk (faster prepayment when rates fall) and extension risk (slower when rates rise) both hurt the investor.',
      'Credit enhancement can be internal (subordination, overcollateralisation, reserves) or external (a guarantee).'
    ],
    links: [['l1-bond-duration', 'Prepayment changes a mortgage bond’s duration.'], ['l2-credit-cds', 'Expected loss = probability of default × loss given default.'], ['l3-private-debt', 'Seniority decides recovery in a default.']],
    checks: [['15/20*100', '75'], ['(25-20)/80*100', '6.25']]
  });

  L('l1-hedge-fund-fees', {
    idea: [
      'Hedge funds usually charge a **management fee** on assets (say 2%) and an **incentive fee** on gains (say 20%). The order matters: whether the incentive fee is worked out before or after the management fee changes what the investor keeps.',
      'A **hurdle rate** means no incentive fee until returns pass a set level. A **high-water mark** means no incentive fee until the fund recovers any earlier losses.'
    ],
    everyday: 'A builder charges a fixed fee for being on site plus a share of whatever you gain if the house sells above a set price. Whether that share is counted before or after the fixed fee makes a real difference to your cheque.',
    setup: 'A fund grows from 100 to 120. Management fee 2% of starting assets; incentive fee 20% of gains after the management fee.',
    steps: [
      'Management fee = 2% × 100 = 2.',
      'Gain after that fee = 120 − 100 − 2 = 18.',
      'Incentive fee = 20% × 18 = **3.6**.',
      'Total fees = 5.6. The investor keeps 120 − 5.6 = **114.4**, a return of **14.4%**.'
    ],
    result: 'A 20% gross return becomes 14.4% for the investor.',
    traps: [
      'Charging the incentive fee on the gross gain when the question says it comes after the management fee.',
      'Applying a hurdle as a “hard” hurdle (fee only on the return above it) when it is “soft” (fee on the whole return once it is passed), or the reverse.',
      'Forgetting the high-water mark after a loss year.'
    ],
    links: [['l3-private-structures', 'Fees and carried interest in private funds.'], ['l1-npv-irr', 'IRR measures returns when money goes in and out over time.']],
    checks: [['0.2*(120-100-2)', '3.6'], ['120-2-0.2*(120-100-2)', '114.4']]
  });

  L('l1-two-asset-risk', {
    idea: [
      'Putting two risky assets together usually gives less risk than their average, because when one has a bad day the other often doesn’t. How much less depends on **correlation**: the lower it is, the more the risks cancel.',
      'Portfolio variance = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂. The risk (standard deviation) is its square root. Only with a correlation of +1 is the portfolio’s risk the simple average.'
    ],
    everyday: 'An umbrella seller and an ice-cream seller who share their takings have steadier income than either alone, because their good days come with different weather.',
    setup: 'Half in an asset with risk of 20%, half in one with risk of 10%. Correlation 0.',
    steps: [
      'Variance = 0.5² × 0.20² + 0.5² × 0.10² + 0 = 0.01 + 0.0025 = 0.0125.',
      'Risk = √0.0125 = **11.18%**.',
      'With correlation +1 the risk would be the average, **15%**; with −1 it would be 0.5 × 20% − 0.5 × 10% = **5%**.'
    ],
    result: 'Zero correlation brings risk down from 15% to about 11.18% for the same expected return.',
    traps: [
      'Forgetting to square the weights and the standard deviations.',
      'Using covariance where the formula wants correlation × the two standard deviations (they are the same thing; don’t count it twice).',
      'Diversification lowers risk but not expected return: the return is always the weighted average.'
    ],
    links: [['l1-capm-sml', 'Why only the risk you can’t diversify away earns a reward.'], ['l3-asset-allocation', 'Choosing a mix of many assets.']],
    checks: [['Math.sqrt(0.25*0.04+0.25*0.01)*100', '11.18'], ['0.5*20+0.5*10', '15'], ['0.5*20-0.5*10', '5']]
  });
})();
