/* Level I Corporate Issuers, Learning Module 6: Capital Structure.
   Original teaching text written for this site. */
LESSON('r1-corp-06', {
  minutes: 90,
  why: 'Every company has to choose how much of its money comes from lenders and how much from owners. This chapter teaches what that choice costs, what pushes companies one way or the other, and whether the choice can make a company worth more. You learn to calculate the weighted average cost of capital, then follow the most famous argument in corporate finance: first that the mix should not matter, then why taxes, the danger of failure and imperfect information mean that it does. The cost of capital you build here is the discount rate used to judge projects and to value whole companies.',
  before: ['r1-corp-02', 'r1-corp-05', 'r1-quant-04'],
  outcomes: [
    'Calculate a company’s weighted average cost of capital from its component costs and weights, and say what the number means',
    'Explain the company-specific and market-wide factors that affect capital structure and the weighted average cost of capital, including the company’s life cycle stage',
    'Explain the Modigliani-Miller propositions on capital structure, without and with corporate taxes',
    'Describe optimal and target capital structures, and why a company’s actual mix differs from both'
  ],
  sections: [
    { id: 'what-it-is', h: 'What capital structure means', los: [0, 1], blocks: [
      { p: 'Two friends each buy a flat for $200,000. One pays the whole price from savings. The other puts in $60,000 and borrows $140,000. The flats are the same. What differs is who has a claim on them, and in what order. A company faces the same choice each time it needs money.' },
      { def: ['Capital structure', 'The mix of long-term funding a company uses to pay for its assets, mainly debt and equity, usually stated as shares of the total. It describes the financing side of the business, not what the business does.'] },
      { p: '**Debt** is borrowed money: bank loans and bonds. Interest and repayment are a contract, so lenders must be paid on time whatever sort of year the company has. **Common equity** is the owners’ money: shares sold plus profit kept in the business. Shareholders are promised nothing and get what is left after everyone else is paid.' },
      { p: '**Preferred stock** (preference shares) sits between the two. It pays a stated dividend that comes before any common dividend, but skipping it does not normally put the company into default. Many companies have none.' },
      { table: { caption: 'Three kinds of capital compared', head: ['', 'Debt', 'Preferred stock', 'Common equity'], rows: [
        ['Payment', 'Interest, fixed by contract', 'Stated dividend, may be skipped', 'Dividends only if declared'],
        ['Order of claim', 'First', 'Second', 'Last'],
        ['Tax effect for the company', 'Interest is usually deductible', 'Dividend usually not deductible', 'Dividend usually not deductible'],
        ['Risk to the investor', 'Lowest', 'Middle', 'Highest'],
        ['Return the investor asks for', 'Lowest', 'Middle', 'Highest']
      ] } },
      { p: 'Read the last two rows together. The more risk an investor bears, the more return they ask for. That is why debt is the cheapest kind of capital and common equity the dearest, and it is the fact that drives this whole chapter.' },
      { h3: 'Two ways to state the mix' },
      { p: 'The first way is a **weight**: debt as a share of all capital, `D ÷ (D + E)`. The second is the **debt-to-equity ratio**, `D ÷ E`. A company with $40 of debt and $60 of equity has a debt weight of 40% and a debt-to-equity ratio of `40 ÷ 60 = 0.667`. Both describe the same company, so you must be able to switch between them.' },
      { formula: 'w_d = (D ÷ E) ÷ (1 + D ÷ E)', name: 'From debt-to-equity to a debt weight', vars: [['w_d', 'debt as a share of debt plus equity'], ['D ÷ E', 'debt-to-equity ratio, often written D/E']], where: 'The equity weight is what is left: `w_e = 1 ÷ (1 + D ÷ E)`.' },
      { worked: { title: 'Worked example: turning a ratio into weights', setup: 'A company has a debt-to-equity ratio of 0.60 and no preferred stock. Find its weights.',
        steps: [
          'Picture equity as 1. Debt is then 0.60, and the total is `1 + 0.60 = 1.60`',
          'Debt weight: `0.60 ÷ 1.60 = 0.375`, or **37.5%**',
          'Equity weight: `1 ÷ 1.60 = 0.625`, or **62.5%**'
        ],
        answer: 'A ratio of 0.60 means 37.5% debt, not 60% debt.' } },
      { trap: 'A question may give “debt-to-equity of 0.60” and hope you use 60% as the debt weight. Ask whether the figure is out of equity or out of total capital.' },
      { h3: 'Two sorts of risk' },
      { p: '**Business risk** is the uncertainty in operating profit: sales rise and fall, and some costs do not fall with them. It exists even with no debt. **Financial risk** is the extra uncertainty that shareholders bear because interest must be paid first. Capital structure decides financial risk. It does not change business risk.' },
      { key: 'Capital structure is the mix of debt and equity behind a company’s assets; debt is safer for the investor and cheaper for the company, while equity takes what is left and costs more.' }
    ] },

    { id: 'component-costs', h: 'The cost of each kind of capital', los: [0], blocks: [
      { p: 'Your savings could go into a safe deposit or into a friend’s café. You would lend to the café only if it paid more, because it is riskier. That extra pay is not greed; it is the return you could get elsewhere for the same risk. A company’s **cost of capital** is this same required return, seen from the other side.' },
      { def: ['Cost of capital', 'The return investors require for supplying money to a company, given its risk. It is an opportunity cost: what they could expect to earn on another investment of similar risk.'] },
      { p: 'We follow an invented company, **Harbourlight Foods**, which makes tinned soup and fish. It has one bond, one class of preferred stock and common shares. Its tax rate is 25%. All its amounts are in millions of dollars unless stated.' },
      { h3: 'Cost of debt: today’s yield, after tax' },
      { p: 'The cost of debt is the rate the company would pay to borrow **now**. The best evidence is the **yield to maturity** on its existing bonds: the one discount rate that makes the bond’s remaining payments worth its market price. The coupon only tells you what borrowing cost on the day the bond was sold.' },
      { worked: { title: 'Worked example: Harbourlight’s pre-tax cost of debt', setup: 'The bond has 8 years left, pays a 5% annual coupon and trades at 96.21 per 100 of face value.',
        steps: [
          'Set out the inputs: 8 payments of 5, plus 100 at the end, bought for 96.21',
          'Calculator: `N = 8`, `PV = −96.21`, `PMT = 5`, `FV = 100`, then compute I/Y',
          'I/Y = **5.60%**, so `r_d = 5.60%`',
          'Sense check: the price is below 100, so the yield must be above the 5% coupon. It is'
        ],
        answer: 'Harbourlight would have to offer about 5.60% to borrow for eight years today. The 5% coupon is history.' } },
      { tip: 'If the bond pays twice a year, halve the coupon, double the number of periods and double the I/Y answer. Forgetting the last step gives a cost of debt half its true size.' },
      { p: 'Next, tax. In most countries interest is subtracted before the tax bill is worked out. If Harbourlight pays $1.00 more interest, its taxable profit falls by $1.00 and its tax falls by $0.25. The interest really costs $0.75. This saving is the **interest tax shield**.' },
      { formula: 'After-tax cost of debt = r_d × (1 − t)', name: 'After-tax cost of debt', vars: [['r_d', 'pre-tax cost of debt, the yield to maturity'], ['t', 'marginal tax rate, the rate on the next dollar of profit']] },
      { p: 'For Harbourlight: `5.60% × (1 − 0.25) = 4.20%`. Use the **marginal** tax rate, because we care about the tax saved on one more dollar of interest. A company with no taxable profit saves nothing now, so for it the after-tax cost is close to the full pre-tax rate.' },
      { h3: 'Cost of preferred stock' },
      { p: 'Plain preferred stock pays the same dividend for ever. A payment for ever is a perpetuity, worth the payment divided by the required return. Turn that round and the required return is the dividend divided by the price.' },
      { formula: 'r_p = D_p ÷ P_p', name: 'Cost of preferred stock', vars: [['r_p', 'cost of preferred stock'], ['D_p', 'annual preferred dividend per share'], ['P_p', 'current market price per preferred share']] },
      { p: 'Harbourlight’s preferred share pays $2.80 a year and trades at $40, so `r_p = 2.80 ÷ 40 = 7.00%`. There is no tax adjustment, because preferred dividends are paid out of profit that has already been taxed.' },
      { h3: 'Cost of common equity' },
      { p: 'No contract states what shareholders want, so this cost must be estimated. The usual tool is the **capital asset pricing model (CAPM)**: start with the return on a safe government bond and add a reward for risk, scaled by **beta**, which measures how strongly the share moves with the whole market.' },
      { formula: 'r_e = r_f + β × (E(R_m) − r_f)', name: 'Cost of equity from the CAPM', vars: [['r_e', 'required return on common equity'], ['r_f', 'risk-free rate'], ['β', 'beta of the company’s shares'], ['E(R_m) − r_f', 'equity risk premium: the extra return expected from the market over the risk-free rate']] },
      { p: 'With a risk-free rate of 3.5%, a beta of 1.2 and an equity risk premium of 5%: `r_e = 3.5% + 1.2 × 5% = 9.50%`.' },
      { p: 'A second route uses dividends. If a dividend grows at a steady rate `g`, the return shareholders expect is next year’s dividend yield plus that growth. Harbourlight’s next dividend is $0.63, its share price is $14 and growth is 5%: `0.63 ÷ 14 + 5% = 4.5% + 5% = 9.50%`. The two routes will rarely agree this neatly in real life.' },
      { trap: 'Equity is not free because dividends are optional. Retained profit is not free either: it belongs to shareholders, who could have invested it elsewhere. Both carry the full cost of equity.' },
      { key: 'Use today’s required returns: yield to maturity cut by the tax saved for debt, dividend over price for preferred stock, and the CAPM or a dividend model for equity.' }
    ] },

    { id: 'wacc', h: 'The weighted average cost of capital', los: [0], blocks: [
      { p: 'Mix 3 litres of juice that costs $2 a litre with 1 litre that costs $6 a litre. A litre of the mixture costs `(3 × 2 + 1 × 6) ÷ 4 = $3`, not the simple average of $4, because you used more of the cheap juice. A company’s overall cost of capital is blended the same way.' },
      { formula: 'WACC = w_d × r_d × (1 − t) + w_p × r_p + w_e × r_e', name: 'Weighted average cost of capital', vars: [['w_d, w_p, w_e', 'weights of debt, preferred stock and common equity; they add up to 1'], ['r_d', 'pre-tax cost of debt'], ['t', 'marginal tax rate'], ['r_p', 'cost of preferred stock'], ['r_e', 'cost of common equity']] },
      { h3: 'Weights come from market values' },
      { p: 'Investors want a return on what their claim is worth today, not on what was paid in years ago. So weights use **market value**: price times quantity. The balance sheet shows **book value**, which for equity is mostly past share sales plus kept profits, and it can be far from what the shares are worth.' },
      { worked: { title: 'Worked example: Harbourlight’s WACC from start to finish', setup: 'Bond: face value 300, price 96.21 per 100. Preferred: 1.5 million shares at $40. Common: 45 million shares at $14. Costs from the last section: 5.60% pre-tax debt, 7.00% preferred, 9.50% equity; tax 25%.',
        steps: [
          'Market value of debt: `300 × 0.9621 = 288.6`',
          'Market value of preferred stock: `1.5 × 40 = 60.0`',
          'Market value of common equity: `45 × 14 = 630.0`',
          'Total capital: `288.6 + 60.0 + 630.0 = 978.6`',
          'Weights: debt `288.6 ÷ 978.6 = 0.2949`; preferred `60 ÷ 978.6 = 0.0613`; equity `630 ÷ 978.6 = 0.6438`. They add to 1',
          'After-tax cost of debt: `5.60% × 0.75 = 4.20%`',
          'Debt’s part: `0.2949 × 4.20% = 1.239%`',
          'Preferred’s part: `0.0613 × 7.00% = 0.429%`',
          'Equity’s part: `0.6438 × 9.50% = 6.116%`',
          'WACC: `1.239% + 0.429% + 6.116% = **7.78%**`'
        ],
        answer: 'Harbourlight must earn about 7.78% a year after tax on its capital to give every investor the return they require. Notice that nearly four fifths of the cost comes from equity.' } },
      { fig: { type: 'bars', title: 'Where Harbourlight’s 7.78% comes from', unit: '%', dp: 3, items: [['Debt', 1.239, '29.5% of capital at 4.20%'], ['Preferred stock', 0.429, '6.1% of capital at 7.00%'], ['Common equity', 6.116, '64.4% of capital at 9.50%']] } },
      { h3: 'What the number means' },
      { p: 'Turn it into money. In a year lenders need `288.6 × 4.20% = 12.12` after the tax saving, preferred holders `60 × 7% = 4.20` and shareholders `630 × 9.5% = 59.85`. Together that is 76.17, and `76.17 ÷ 978.6 = 7.78%`. If the business earns more than 76.17 after tax, before paying any investor, it creates value. If it earns less, it destroys value, even if it reports a profit.' },
      { eg: 'A company that earns 6% on its capital with a WACC of 7.78% may show a healthy net income. But its owners could have done better elsewhere at the same risk. Accounting profit counts interest as a cost and leaves out the cost of equity.' },
      { p: 'The WACC is the discount rate for a project of **average risk for the company**, and for free cash flows that belong to all investors. The previous chapter used such a rate for net present value. A riskier project needs a higher rate, and a safer project a lower one.' },
      { h3: 'What goes wrong with book weights' },
      { p: 'On Harbourlight’s balance sheet debt is 294, preferred stock 60 and common equity 250, a total of 604. Those weights are 48.7%, 9.9% and 41.4%, and they give a WACC of `0.4868 × 4.20% + 0.0993 × 7.00% + 0.4139 × 9.50% = 6.67%`. That is more than a full point too low, because the balance sheet makes equity look much smaller than it is.' },
      { trap: 'If a question gives both book and market values, use market values. The usual result of using book values is too much weight on cheap debt and a WACC that is too low.' },
      { key: 'WACC weights each after-tax cost by its share of market-value capital; it is the return the company must earn, on projects of average risk, to satisfy all its investors.' }
    ] },

    { id: 'target-weights', h: 'Target weights and quick versions of the calculation', los: [0, 3], blocks: [
      { p: 'If you wanted to know what someone usually spends on food, one festive week would mislead you. You would ask about a normal week. In the same way, today’s weights may be unusual: perhaps the company has just borrowed for a purchase, or its share price has just halved. A project lasts years, so the better weights are the ones the company means to keep.' },
      { def: ['Target capital structure', 'The mix of debt and equity that a company aims to have over the long run. When it is known, its weights are the right ones for the WACC.'] },
      { p: 'An outside analyst often has to estimate the target. Three common ways are: use the current market-value weights and assume they are the target; use what management has said, or the trend in its past weights; or use the average weights of similar companies.' },
      { worked: { title: 'Worked example: weights from peers', setup: 'Harbourlight’s three closest peers have debt-to-equity ratios of 0.40, 0.50 and 0.60. Estimate a target debt weight from them, ignoring preferred stock.',
        steps: [
          'Peer 1: `0.40 ÷ 1.40 = 0.2857`',
          'Peer 2: `0.50 ÷ 1.50 = 0.3333`',
          'Peer 3: `0.60 ÷ 1.60 = 0.3750`',
          'Average debt weight: `(0.2857 + 0.3333 + 0.3750) ÷ 3 = 0.3313`, or **33.1%**',
          'Compare with Harbourlight itself, also ignoring preferred stock: `288.6 ÷ (288.6 + 630) = 0.3142`, or 31.4%'
        ],
        answer: 'Peers use about 33% debt and Harbourlight about 31%, so today’s weights look close to normal for the industry.' } },
      { p: 'Turn each ratio into a weight first and then average. Averaging the ratios and converting once gives a slightly different figure, because the conversion is not a straight line.' },
      { worked: { title: 'Worked example: WACC from a target debt-to-equity ratio', setup: 'A company with no preferred stock has a target debt-to-equity ratio of 0.25. Its bonds yield 6%, its cost of equity is 11% and its marginal tax rate is 30%.',
        steps: [
          'Debt weight: `0.25 ÷ 1.25 = 0.20`',
          'Equity weight: `1 ÷ 1.25 = 0.80`',
          'After-tax debt: `6% × (1 − 0.30) = 4.2%`',
          'WACC: `0.20 × 4.2% + 0.80 × 11% = 0.84% + 8.80% = **9.64%**`'
        ],
        answer: 'The company needs 9.64% on average-risk projects.' } },
      { h3: 'Which data to use when the question offers too many' },
      { table: { caption: 'Choosing WACC inputs', head: ['You are offered', 'Use', 'Not'], rows: [
        ['Coupon and yield', 'Yield to maturity', 'Coupon rate'],
        ['Book and market values', 'Market values', 'Book values'],
        ['Current and target weights', 'Target weights', 'Current weights'],
        ['Average and marginal tax rate', 'Marginal rate', 'Average rate'],
        ['Preferred dividend and tax rate', 'Dividend ÷ price, no tax', 'An after-tax preferred cost']
      ] } },
      { trap: 'Do not change the weights and leave the component costs alone. It is tempting to say “more debt at 4.20% and less equity at 9.50% must lower the WACC”. The next sections show that more debt also raises the cost of the equity, and in time the cost of the debt.' },
      { p: 'Level II goes further into estimating each input, in its chapter on advanced topics in the cost of capital. For Level I you need the calculation, the meaning and what moves it.' },
      { key: 'Use target weights if you have them, otherwise current market weights or peer averages; convert D/E into a weight before you put it into the WACC.' }
    ] },

    { id: 'leverage-effect', h: 'What borrowing does to shareholders’ returns', los: [1, 2], blocks: [
      { p: 'Go back to the two flats bought for $200,000. Prices rise 10%, a gain of $20,000. The cash buyer has gained 10% on savings of $200,000. The borrower has gained the same $20,000 on savings of $60,000, about 33% before interest. If prices fall 10%, the borrower loses about 33%. Borrowing did not change the flat. It stretched the owner’s result in both directions. This stretching is **financial leverage**.' },
      { p: 'Now a company. Two identical café chains each have assets of 1,000. One has no debt. The other is funded with 500 of debt at 6% and 500 of equity. Tax is 25%. **EBIT** is earnings before interest and tax, the profit from operations. **ROE**, return on equity, is net income divided by equity.' },
      { table: { caption: 'Same operations, two capital structures', head: ['EBIT', 'Net income, no debt', 'ROE, no debt', 'Net income, half debt', 'ROE, half debt'], rows: [
        ['20', '15.0', '1.5%', '−7.5', '−1.5%'],
        ['60', '45.0', '4.5%', '22.5', '4.5%'],
        ['100', '75.0', '7.5%', '52.5', '10.5%'],
        ['140', '105.0', '10.5%', '82.5', '16.5%']
      ] } },
      { p: 'Take the third row. With no debt: `100 × 0.75 = 75`, and `75 ÷ 1,000 = 7.5%`. With debt: interest is `500 × 6% = 30`, net income is `(100 − 30) × 0.75 = 52.5`, and `52.5 ÷ 500 = 10.5%`. Net income is lower with debt, but it is shared over half as much equity. In the first row the indebted chain makes a loss, and we assume the loss earns a tax refund, to keep the comparison simple.' },
      { fig: { type: 'line', title: 'Debt makes return on equity steeper, up and down', x: 'EBIT', y: 'Return on equity (%)', series: [{ name: 'No debt', pts: [[20, 1.5], [60, 4.5], [100, 7.5], [140, 10.5]] }, { name: 'Half debt', pts: [[20, -1.5], [60, 4.5], [100, 10.5], [140, 16.5]], dash: true }], note: 'The lines cross at EBIT of 60, where the assets earn exactly the 6% paid on the debt.' } },
      { p: 'The lines cross where the business earns 6% on its assets before tax, the same as the interest rate. Above that point each borrowed dollar earns more than it costs, and the extra goes to shareholders. Below it, shareholders pay the shortfall.' },
      { h3: 'Measuring it: degrees of leverage' },
      { p: 'The 2027 outcomes for this chapter do not name these measures, but they make the idea exact and they help explain which companies can carry debt. **Operating leverage** comes from fixed operating costs such as rent and salaries. **Financial leverage** comes from fixed interest. Each turns a change at one level of the income statement into a bigger change lower down.' },
      { formula: 'DOL = (S − VC) ÷ (S − VC − F); DFL = EBIT ÷ (EBIT − I); DTL = DOL × DFL', name: 'Degrees of operating, financial and total leverage', vars: [['S', 'sales'], ['VC', 'total variable operating costs'], ['F', 'fixed operating costs'], ['I', 'interest'], ['DOL', '% change in EBIT for a 1% change in sales'], ['DFL', '% change in net income for a 1% change in EBIT'], ['DTL', '% change in net income for a 1% change in sales']], where: 'Note that `S − VC − F` is EBIT.' },
      { worked: { title: 'Worked example: a 10% rise in sales at the indebted café chain', setup: 'Sales are 500, variable costs 300, fixed costs 100 and interest 30. Tax is 25%.',
        steps: [
          'EBIT: `500 − 300 − 100 = 100`',
          'Degree of operating leverage: `200 ÷ 100 = 2.0`',
          'Degree of financial leverage: `100 ÷ (100 − 30) = 1.429`',
          'Degree of total leverage: `2.0 × 1.429 = 2.857`',
          'So a 10% rise in sales should raise net income by about 28.57%',
          'Check: sales 550 and variable costs 330 give EBIT of `550 − 330 − 100 = 120`',
          'Net income goes from 52.5 to `(120 − 30) × 0.75 = 67.5`, and `67.5 ÷ 52.5 − 1 = **28.57%**`'
        ],
        answer: 'One tenth more sales becomes more than a quarter more profit. A fall in sales of 10% would cut profit by the same 28.57%.' } },
      { p: 'This is why the cost of equity rises when a company borrows. Shareholders face wider swings and stand behind the lenders, so they ask for a higher return. Keep that in mind: it is the whole engine of the Modigliani-Miller argument.' },
      { trap: 'A higher expected ROE does not prove that debt has made shareholders better off. They are also bearing more risk, and the required return has gone up too.' },
      { key: 'Debt raises expected return on equity when the assets earn more than the interest rate, but it widens the swings, so shareholders require a higher return.' }
    ] },

    { id: 'company-factors', h: 'Company factors that shape the mix', los: [1], blocks: [
      { p: 'A bank will lend more to a civil servant with a steady salary and a house than to a street musician, even if they earn the same in an average year. Steady income means the instalments will be paid. The house means the bank recovers something if they are not. Lenders judge companies by the same two tests.' },
      { h3: 'Steady cash flow' },
      { p: 'A company with predictable revenue can promise fixed payments safely. Subscriptions, long contracts and everyday products give steady revenue. Fashion, mining and construction do not. A high share of fixed operating costs makes profit swing more, so a company with high operating leverage has less room for financial leverage on top.' },
      { h3: 'Assets that can be sold or pledged' },
      { p: 'If the company fails, lenders are repaid from its assets. Land, buildings, ships and standard machines keep value in other hands, so they make good **collateral**: assets pledged to a lender. Brands, software and staff skills may be worth little once the business stops. Companies rich in **tangible** assets that are easy to sell can usually borrow more, and more cheaply.' },
      { h3: 'Profit, tax and existing debt' },
      { list: [
        '**Profitability.** A company with high, reliable profit has the cash to pay interest, so its **debt capacity** is large. Profit also gives it another choice: it can fund itself and borrow little.',
        '**Tax rate.** The higher the marginal tax rate, the more each dollar of interest saves. A company that makes losses has no tax to save, so debt loses this attraction.',
        '**Debt already owed.** Each extra loan makes the next one riskier. Lenders raise the rate or refuse, and existing loan contracts may forbid more borrowing.',
        '**Management policy.** Some boards set a limit, such as debt of no more than twice EBITDA, or a credit rating they want to keep. EBITDA is EBIT before depreciation and amortisation, a rough measure of operating cash earnings.'
      ] },
      { worked: { title: 'Worked example: how much debt can each company carry?', setup: 'Two companies each expect EBIT of 100 in an average year. Steady Water’s worst year is 80. Bright Toys’ worst year is 20. Lenders want EBIT to cover interest at least 2.5 times even in the worst year, and the rate is 6%.',
        steps: [
          'Steady Water, largest interest bill: `80 ÷ 2.5 = 32`',
          'Steady Water, largest debt: `32 ÷ 0.06 = **533**`',
          'Bright Toys, largest interest bill: `20 ÷ 2.5 = 8`',
          'Bright Toys, largest debt: `8 ÷ 0.06 = **133**`'
        ],
        answer: 'Average profit is the same, yet Steady Water can carry four times the debt. Debt capacity depends on the bad years, not the average one.' } },
      { h3: 'Features of the securities themselves' },
      { p: 'The cost of a given piece of capital also depends on its terms. Security over assets, a senior place in the queue and strict **covenants** (promises in the loan contract) protect the lender and lower the rate. A right for the company to repay early helps the company, so lenders charge more for it. A right to convert a bond into shares helps the investor, so the stated interest rate is lower, although the share option has a cost of its own.' },
      { p: 'Look at how these factors reach the WACC. Business risk raises **every** component: lenders and shareholders alike ask for more from an unsteady company. Then it pushes the company towards more equity, the dearest component. So risky companies have a high WACC twice over.' },
      { trap: '“High operating leverage” does not support high debt. Fixed operating costs already magnify swings in profit, so such companies tend to use less financial leverage, not more.' },
      { key: 'Steady cash flow, pledgeable assets, solid profit and a high tax rate support more debt; volatile revenue, high fixed costs, intangible assets and existing debt support less.' }
    ] },

    { id: 'market-factors', h: 'Market and industry factors', los: [1], blocks: [
      { p: 'A careful household can still pay more for its mortgage than its neighbour did, simply because it borrowed in a year when all rates were high. Companies also live in a market they do not control. The outside factors work through three prices: the risk-free rate, the credit spread and the equity risk premium.' },
      { formula: 'r_d = Benchmark rate + Credit spread', name: 'What makes up the cost of debt', where: 'The **benchmark rate** is the yield on a government bond of similar maturity, the same for everyone. The **credit spread** is the extra yield for this borrower’s risk and for how hard its bonds are to sell.' },
      { list: [
        '**Interest rates and inflation.** When benchmark rates rise, new debt costs more. The cost of equity rises as well, because it starts from the risk-free rate.',
        '**The business cycle.** In good times lenders are relaxed and spreads are narrow. In a recession profits fall, defaults rise and spreads widen, most of all for weak borrowers. Share prices usually fall too, which raises the cost of selling shares.',
        '**Market conditions.** In a panic even sound companies may find that nobody will buy a new bond at any fair price. Access matters as well as cost.',
        '**Industry.** Companies in one industry share similar assets and cash flow patterns, so they tend to have similar debt levels. Utilities and property companies usually carry a lot; software companies usually carry little.',
        '**Rules and taxes.** Banks and insurers must hold minimum capital. Some countries limit how much interest can be deducted. The company’s own country also matters: weak legal protection for investors or an unstable economy raises all its costs.'
      ] },
      { worked: { title: 'Worked example: benchmark rates rise by one point', setup: 'The risk-free rate rises by 1 percentage point. Harbourlight’s credit spread, beta and equity risk premium do not change, and its preferred stock now yields 8%. Weights stay at 0.2949, 0.0613 and 0.6438.',
        steps: [
          'New pre-tax cost of debt: `5.60% + 1% = 6.60%`; after tax `6.60% × 0.75 = 4.95%`',
          'New cost of equity: `4.5% + 1.2 × 5% = 10.50%`',
          'New WACC: `0.2949 × 4.95% + 0.0613 × 8% + 0.6438 × 10.50% = **8.71%**`',
          'Rise: `8.71% − 7.78% = 0.93%`'
        ],
        answer: 'The WACC rises by 0.93 points, a little less than the full point, because tax relief absorbs a quarter of the rise on the debt.' } },
      { p: 'A tax change works in the other direction. If Harbourlight’s tax rate fell to zero and nothing else changed, its debt would cost the full 5.60% and the WACC would be `0.2949 × 5.60% + 0.0613 × 7% + 0.6438 × 9.50% = 8.20%`. Lower tax rates raise the WACC, although shareholders keep more of the profit.' },
      { trap: 'When market rates rise, the coupons on a company’s **old** fixed-rate bonds do not change. Its cost of capital still rises, because it measures what new money costs today, not what past borrowing costs.' },
      { table: { caption: 'Which way does each change push the WACC, other things equal?', head: ['Change', 'WACC', 'Why'], rows: [
        ['Benchmark rate rises', 'Up', 'Raises the cost of debt and equity'],
        ['Credit spreads widen', 'Up', 'Raises the cost of debt'],
        ['Equity risk premium rises', 'Up', 'Raises the cost of equity'],
        ['Company’s cash flows become steadier', 'Down', 'Lower spread and lower beta'],
        ['Tax rate rises', 'Down', 'Each dollar of interest saves more tax']
      ] } },
      { key: 'Benchmark rates, credit spreads, the equity risk premium, industry norms and tax rules move the cost of capital from outside, and they affect debt and equity together.' }
    ] },

    { id: 'life-cycle', h: 'How the mix changes over a company’s life', los: [1], blocks: [
      { p: 'People borrow differently at different ages. A student has little income and nothing to pledge, so the bank says no. A worker with a steady job can take a mortgage. Companies pass through similar stages, and the factors of the last two sections change as they do.' },
      { fig: { type: 'flow', title: 'As a company matures, it can carry more debt', steps: [['Start-up', 'Cash going out, nothing to pledge: almost all equity'], ['Growth', 'Cash flow turning positive: some debt, often secured'], ['Maturity', 'Large, steady cash flow: debt is cheap and easy to raise']] } },
      { table: { caption: 'Capital structure through the life cycle', head: ['', 'Start-up', 'Growth', 'Maturity'], rows: [
        ['Revenue', 'None or just beginning', 'Rising fast', 'Slow growth, steady'],
        ['Cash flow', 'Negative', 'Improving, may still need funds for investment', 'Positive and predictable'],
        ['Business risk', 'Very high', 'High to medium', 'Low'],
        ['Assets to pledge', 'Few', 'Some: receivables, stock, equipment', 'Many, or strong cash flow instead'],
        ['Debt available', 'Little or none', 'Limited, usually secured', 'Plenty, often unsecured'],
        ['Typical debt weight', 'Close to zero', 'Low', 'Highest of the three']
      ] } },
      { p: '**Start-ups** are funded by founders and by investors who buy shares in risky young companies. Lenders get only their interest if things go well and lose their money if things go badly, which is a poor bargain when most of the outcomes are bad. The company also gains little from debt: with no profit there is no tax to save.' },
      { p: '**Growth companies** begin to have customers, stock and equipment. Lenders will now lend against those assets. Many growth companies still choose little debt, because they do not want fixed payments to force them to cancel good projects in a slow year.' },
      { p: '**Mature companies** produce more cash than they can usefully reinvest. They can borrow large sums at narrow spreads. Often debt also rises because equity shrinks: the company buys back its own shares with borrowed or spare money. If a steady company did nothing, its debt weight would tend to drift down as its equity value grew, so staying at a target takes action.' },
      { eg: 'Think of a water company and a young app maker. The water company knows next year’s bills almost to the dollar and owns pipes in the ground. The app maker owns laptops and an idea. Nobody needs a formula to guess which one has the bonds.' },
      { trap: 'The pattern describes debt **capacity**, not a rule. Some mature, very profitable technology companies have hardly any net debt. Some young companies with heavy equipment, such as aircraft lessors, borrow from early on because their assets make good collateral.' },
      { key: 'Start-ups rely on equity, growth companies add limited and often secured debt, and mature companies with steady cash flow can use the most debt.' }
    ] },

    { id: 'mm-value', h: 'Modigliani-Miller without taxes: the mix does not change value', los: [2], blocks: [
      { p: 'A pizza is the same size whether you cut it into four slices or eight. Franco Modigliani and Merton Miller argued in 1958 that a company is like the pizza. Its value comes from the cash its operations produce. Capital structure only decides how that cash is sliced between lenders and shareholders.' },
      { h3: 'The assumptions' },
      { p: 'The claim holds in an idealised world. Learn the list, because the rest of the chapter removes the assumptions one by one, and because the exam asks which ones are needed.' },
      { list: [
        '**Same expectations.** Investors agree on the cash flows a given company will produce.',
        '**Perfect capital markets.** There are no taxes, no transaction costs and no bankruptcy costs, and everyone has the same information.',
        '**Borrowing at the same rate.** Investors and companies can borrow and lend at one risk-free rate.',
        '**No agency costs.** Managers always act for shareholders.',
        '**Independent decisions.** How the company is financed does not affect which investments it makes or its operating income.'
      ] },
      { formula: 'V_L = V_U', name: 'MM Proposition I, no taxes', vars: [['V_L', 'value of the company with debt (levered)'], ['V_U', 'value of the same company with no debt (unlevered)']], where: 'The total value of a company does not depend on its capital structure.' },
      { h3: 'Two companies that differ only in funding' },
      { p: 'We use one pair of companies for the rest of the argument. **Oakfield** and **Elmfield** each earn EBIT of 100 a year for ever, with the same risk. Oakfield has no debt. Elmfield has 400 of debt at 6%. For now there is no tax. Shareholders in Oakfield require 10%, so Oakfield is worth `100 ÷ 0.10 = 1,000`.' },
      { table: { caption: 'Who gets the 100 a year? (no taxes)', head: ['', 'Oakfield, no debt', 'Elmfield, 400 of debt'], rows: [
        ['EBIT', '100', '100'],
        ['Interest to lenders', '0', '24'],
        ['Income to shareholders', '100', '76'],
        ['Total to all investors', '100', '100']
      ] } },
      { p: 'The two companies pay the same total to investors, with the same risk, in every year. Two things that deliver the same cash must have the same price. So Elmfield is worth 1,000 too, and its equity is worth `1,000 − 400 = 600`.' },
      { h3: 'Why investors would force the prices together' },
      { p: 'Suppose the market got excited about Elmfield’s debt and priced its equity at 650, so that the whole company was worth 1,050. A shareholder can take that extra 50 apart, by borrowing personally in place of the company. This is called **homemade leverage**.' },
      { worked: { title: 'Worked example: homemade leverage', setup: 'You own 10% of Elmfield’s shares, priced at 65. You receive 10% of the 76 income, which is 7.6 a year. You can borrow at 6%, like the companies.',
        steps: [
          'Sell your Elmfield shares for 65',
          'Borrow `10% × 400 = 40` yourself. This copies your share of Elmfield’s debt',
          'Buy 10% of Oakfield for `10% × 1,000 = 100`, using the 40 borrowed and 60 of your own',
          'Each year receive `10% × 100 = 10` from Oakfield and pay interest of `40 × 6% = 2.4`',
          'Income left: `10 − 2.4 = 7.6`, exactly what you had before',
          'Cash left in your pocket: `65 − 60 = **5**`'
        ],
        answer: 'You have the same income, the same risk and 5 to spare. Everyone would do this, selling Elmfield and buying Oakfield until the two companies are worth the same.' } },
      { p: 'It works the other way as well. If Elmfield’s equity cost only 550, you could buy 10% of it for 55 and **lend** 40 at 6%. You would spend 95 and receive `7.6 + 2.4 = 10` a year, the same as 10% of Oakfield that costs 100. Lending undoes the company’s borrowing. Since shareholders can add or remove debt themselves, they will not pay a company to do it for them.' },
      { trap: 'Proposition I says that capital structure does not affect **value**. It does not say that debt has no effect on shareholders. It changes their risk and their required return, as Proposition II shows.' },
      { key: 'With no taxes, no frictions and equal access to borrowing, company value depends only on operating cash flows, so the levered and unlevered company are worth the same.' }
    ] },

    { id: 'mm-equity', h: 'Modigliani-Miller without taxes: the cost of equity rises', los: [2], blocks: [
      { p: 'Here is the puzzle. Debt at 6% is cheaper than equity at 10%. If a company swaps equity for debt, surely its average cost falls and its value rises? Proposition II explains why this does not happen: the equity that remains becomes riskier, and its cost rises by just enough to cancel the saving.' },
      { h3: 'Deriving it in five lines' },
      { p: 'Write `r₀` for the cost of capital with no debt, here 10%. The assets do not change when the funding does, so the return on the whole company stays at `r₀`. That return is shared between lenders and shareholders.' },
      { worked: { title: 'From one average to the cost of equity', setup: '`D` is the value of debt, `E` the value of equity, and `V = D + E`. There is no tax.',
        steps: [
          'The weighted average must equal the return on the assets: `(D ÷ V) × r_d + (E ÷ V) × r_e = r₀`',
          'Multiply every term by `V`: `D × r_d + E × r_e = r₀ × V`',
          'Replace `V` with `D + E`: `D × r_d + E × r_e = r₀ × D + r₀ × E`',
          'Move the debt term to the right: `E × r_e = r₀ × E + (r₀ − r_d) × D`',
          'Divide by `E`: `r_e = r₀ + (r₀ − r_d) × (D ÷ E)`'
        ],
        answer: 'The cost of equity starts at `r₀` and rises in a straight line as D/E rises.' } },
      { formula: 'r_e = r_0 + (r_0 − r_d) × (D ÷ E)', name: 'MM Proposition II, no taxes', vars: [['r_e', 'cost of equity of the levered company'], ['r_0', 'cost of equity, and of all capital, with no debt'], ['r_d', 'cost of debt'], ['D ÷ E', 'debt-to-equity ratio at market values']], where: 'The first term pays for business risk. The second term pays for financial risk.' },
      { worked: { title: 'Worked example: Elmfield’s cost of equity and WACC', setup: 'Debt is 400 at 6%, equity is worth 600 and `r₀` is 10%.',
        steps: [
          'By the formula: `r_e = 10% + (10% − 6%) × (400 ÷ 600) = 10% + 2.667% = **12.667%**`',
          'Check from income: shareholders receive 76 on equity worth 600, and `76 ÷ 600 = 12.667%`',
          'WACC: `0.4 × 6% + 0.6 × 12.667% = 2.4% + 7.6% = **10.0%**`'
        ],
        answer: 'Elmfield uses 40% cheap debt, yet its WACC is the same 10% as Oakfield’s. The dearer equity has cancelled the saving exactly.' } },
      { table: { caption: 'No taxes: the same company at five debt levels', head: ['Debt weight', 'D/E', 'Cost of debt', 'Cost of equity', 'WACC'], rows: [
        ['0%', '0', '6%', '10.0%', '10%'],
        ['20%', '0.25', '6%', '11.0%', '10%'],
        ['40%', '0.667', '6%', '12.7%', '10%'],
        ['60%', '1.50', '6%', '16.0%', '10%'],
        ['80%', '4.00', '6%', '26.0%', '10%']
      ] } },
      { fig: { type: 'line', title: 'No taxes: the cost of equity climbs and the WACC stays flat', x: 'Debt as % of capital', y: 'Cost (%)', series: [{ name: 'Cost of equity', pts: [[0, 10], [20, 11], [40, 12.7], [60, 16], [80, 26]] }, { name: 'WACC', pts: [[0, 10], [20, 10], [40, 10], [60, 10], [80, 10]], dash: true }, { name: 'Cost of debt', pts: [[0, 6], [20, 6], [40, 6], [60, 6], [80, 6]] }], note: 'Against D/E the cost of equity would be a straight line. Against the debt weight it curves, because D/E grows ever faster as the weight nears 100%.' } },
      { p: 'Compare 20% debt with 60% debt. At 60% the company uses three times as much cheap money, but each dollar of equity now carries more of the risk, and costs 16% where it cost 11%. The business risk has not grown. It has been packed into a smaller piece of equity.' },
      { p: 'The same idea can be told with beta. The beta of a company’s assets is a weighted average of the betas of its debt and its equity. The asset beta is fixed by the business, so when debt with a low beta is added, the equity beta must rise.' },
      { trap: 'Know the shapes. Without taxes, as debt rises the cost of equity **rises** and the WACC is **constant**. An option saying that the WACC falls because debt is cheaper has forgotten Proposition II.' },
      { key: 'Without taxes the cost of equity rises in line with D/E, just enough to offset the cheaper debt, so the WACC does not change.' }
    ] },

    { id: 'mm-tax', h: 'Modigliani-Miller with corporate taxes', los: [2], blocks: [
      { p: 'Now the pizza has a third guest: the tax office takes a slice first. If one way of cutting gives that guest a smaller slice, there is more left for everyone else. Interest does this, because it is deducted before profit is taxed, while dividends are not.' },
      { p: 'Give both companies a tax rate of 25%. Nothing in their operations changes.' },
      { table: { caption: 'Who gets the 100 a year? (25% tax)', head: ['', 'Oakfield, no debt', 'Elmfield, 400 of debt'], rows: [
        ['EBIT', '100', '100'],
        ['Interest to lenders', '0', '24'],
        ['Taxable profit', '100', '76'],
        ['Tax at 25%', '25', '19'],
        ['Net income to shareholders', '75', '57'],
        ['Total to investors (interest + net income)', '75', '81']
      ] } },
      { p: 'Elmfield’s investors get 81 a year, 6 more than Oakfield’s. The 6 is the tax saved on interest: `24 × 25% = 6`. The tax office gets exactly 6 less. The operations produced no extra cash.' },
      { h3: 'Proposition I with taxes' },
      { p: 'What is a saving of 6 a year for ever worth today? It is as safe as the debt that creates it, so discount it at the 6% cost of debt: `6 ÷ 0.06 = 100`. In symbols the yearly saving is `t × r_d × D`. Divide by `r_d` and the rate cancels, which leaves `t × D`.' },
      { formula: 'V_L = V_U + t × D', name: 'MM Proposition I, with taxes', vars: [['V_L', 'value of the levered company'], ['V_U', 'value of the unlevered company'], ['t', 'corporate tax rate'], ['D', 'amount of debt, assumed permanent'], ['t × D', 'present value of the interest tax shield']] },
      { worked: { title: 'Worked example: valuing Oakfield and Elmfield with tax', setup: 'EBIT is 100 for ever, tax is 25%, the unlevered cost of capital is 10% and Elmfield’s debt is 400.',
        steps: [
          'Oakfield: `V_U = 100 × (1 − 0.25) ÷ 0.10 = 75 ÷ 0.10 = 750`',
          'Tax shield: `0.25 × 400 = 100`',
          'Elmfield: `V_L = 750 + 100 = **850**`',
          'Elmfield’s equity: `850 − 400 = 450`'
        ],
        answer: 'Debt makes Elmfield worth 100 more. Each extra $1 of debt adds $0.25, which is the tax rate.' } },
      { h3: 'Proposition II with taxes' },
      { p: 'The cost of equity still rises with debt, but more gently, because the tax office shares part of the interest bill.' },
      { formula: 'r_e = r_0 + (r_0 − r_d) × (1 − t) × (D ÷ E)', name: 'MM Proposition II, with taxes', vars: [['r_0', 'cost of capital with no debt'], ['r_d', 'pre-tax cost of debt'], ['t', 'corporate tax rate'], ['D ÷ E', 'debt-to-equity ratio at market values']] },
      { worked: { title: 'Worked example: Elmfield’s costs with tax', setup: 'Debt is 400, equity is 450 and total value is 850.',
        steps: [
          'Cost of equity: `10% + (10% − 6%) × 0.75 × (400 ÷ 450) = 10% + 2.667% = **12.667%**`',
          'Check from income: `57 ÷ 450 = 12.667%`',
          'WACC: `(400 ÷ 850) × 6% × 0.75 + (450 ÷ 850) × 12.667% = 2.118% + 6.706% = **8.82%**`',
          'Check from value: `75 ÷ 0.0882 = 850`, to the nearest whole number'
        ],
        answer: 'The WACC falls from 10% to 8.82%. Lower WACC and higher value are the same fact seen from two sides.' } },
      { p: 'The 12.667% is the same as in the no-tax case, which may surprise you. The debt is still 400, but equity is now worth 450 where it was 600, so D/E is higher: 0.889 against 0.667. The higher D/E and the `(1 − t)` cancel out here. Compare companies at the **same D/E** and the cost of equity is lower with tax.' },
      { table: { caption: 'With 25% tax: the same company at five debt weights', head: ['Debt weight', 'After-tax cost of debt', 'Cost of equity', 'WACC'], rows: [
        ['0%', '4.5%', '10.00%', '10.0%'],
        ['20%', '4.5%', '10.75%', '9.5%'],
        ['40%', '4.5%', '12.00%', '9.0%'],
        ['60%', '4.5%', '14.50%', '8.5%'],
        ['80%', '4.5%', '22.00%', '8.0%']
      ] } },
      { p: 'Test one row. At 40% debt, D/E is `40 ÷ 60 = 0.667`, the cost of equity is `10% + 4% × 0.75 × 0.667 = 12.00%`, and the WACC is `0.4 × 4.5% + 0.6 × 12.00% = 9.0%`.' },
      { fig: { type: 'line', title: 'With taxes: the WACC falls steadily as debt rises', x: 'Debt as % of capital', y: 'Cost (%)', series: [{ name: 'Cost of equity', pts: [[0, 10], [20, 10.75], [40, 12], [60, 14.5], [80, 22]] }, { name: 'WACC', pts: [[0, 10], [20, 9.5], [40, 9], [60, 8.5], [80, 8]], dash: true }, { name: 'After-tax cost of debt', pts: [[0, 4.5], [20, 4.5], [40, 4.5], [60, 4.5], [80, 4.5]] }] } },
      { p: 'Follow this to its end and the advice is absurd: use as close to 100% debt as possible. No real company does. The model is not wrong; it leaves something out. The next section puts it back.' },
      { table: { caption: 'The MM results side by side: what happens as debt increases', head: ['', 'Company value', 'Cost of equity', 'WACC', 'Best debt level'], rows: [
        ['No taxes', 'Unchanged', 'Rises', 'Unchanged', 'Any; it makes no difference'],
        ['With taxes', 'Rises by `t × D`', 'Rises, but less at the same D/E', 'Falls', 'As much as possible']
      ] } },
      { trap: 'The tax shield’s value is `t × D`, the tax rate times the **debt**. The yearly tax saving is `t × r_d × D`, the tax rate times the **interest**. For Elmfield these are 100 and 6. Options often offer both.' },
      { key: 'With taxes, debt adds `t × D` to value and lowers the WACC, because interest shrinks the tax bill; taken alone this points to nearly all debt.' }
    ] },

    { id: 'distress', h: 'The costs of financial distress', los: [1, 3], blocks: [
      { p: 'Imagine an airline that is rumoured to be running out of money. Would you buy a ticket for next summer? Would you supply it with fuel and wait 60 days to be paid? The airline may not have missed one payment, yet it is already losing business. That loss is a cost of having too much debt.' },
      { def: ['Financial distress', 'The state in which a company has trouble meeting its obligations, or is widely expected to. It can end in bankruptcy, but its costs begin well before that.'] },
      { list: [
        '**Direct costs** are cash paid because of distress and bankruptcy: lawyers, accountants, advisers and court fees.',
        '**Indirect costs** are value lost while the company struggles: customers leave, suppliers demand cash, good staff resign, managers cancel profitable projects, and assets are sold in a hurry at poor prices. They are harder to measure and are often larger than the direct costs.'
      ] },
      { p: 'What matters today is the **expected** cost: how likely distress is, times what it would cost. More debt raises the likelihood. The cost itself depends on the type of business.' },
      { formula: 'Expected cost of distress = Probability of distress × Cost if it happens', name: 'Expected cost of financial distress', where: 'Both parts are taken as present values here.' },
      { table: { caption: 'Elmfield: expected cost of distress at each debt level', head: ['Debt', 'Probability of distress', 'Cost if it happens', 'Expected cost'], rows: [
        ['0', '0%', '200', '0'],
        ['100', '1%', '200', '2'],
        ['200', '4%', '200', '8'],
        ['300', '10%', '220', '22'],
        ['400', '22%', '250', '55'],
        ['500', '40%', '275', '110']
      ] } },
      { p: 'Look at the last column. The first 200 of debt costs almost nothing in expected distress. The step from 400 to 500 costs `110 − 55 = 55`. The cost does not rise evenly; it speeds up. Remember that shape, because it creates the optimum in the next section.' },
      { h3: 'Who suffers most?' },
      { p: 'Costs are low when assets can be sold to someone else at close to full value and customers do not care who owns the business. A hotel can change hands and still take bookings. Costs are high when value lies in reputation, staff, research or a promise to be there later: software, consulting, or a maker of machines that need years of spare parts.' },
      { p: 'Shareholders bear these costs even though the lenders are the ones who might not be repaid. Lenders see the danger in advance and charge a higher interest rate, so the expected loss is built into the cost of debt from the start.' },
      { trap: 'A fall in the value of the business because its product failed is **not** a cost of financial distress. It would have happened with no debt at all. Count only what is lost because of the debt.' },
      { key: 'Expected distress cost is probability times cost; it is small at low debt, speeds up at high debt, and is worst for companies whose value cannot easily be sold or pledged.' }
    ] },

    { id: 'trade-off', h: 'The static trade-off theory and the optimal capital structure', los: [3], blocks: [
      { p: 'A little salt improves a soup; a lot ruins it. Somewhere in between is the best amount. The **static trade-off theory** says the same about debt. Each extra dollar brings a tax saving and brings distress closer. A company should borrow until the two are equal at the margin.' },
      { formula: 'V_L = V_U + t × D − PV(Costs of financial distress)', name: 'Static trade-off theory', vars: [['V_L', 'value of the company with debt'], ['V_U', 'value with no debt'], ['t × D', 'present value of the tax shield'], ['PV(Costs of financial distress)', 'present value of the expected costs of distress']] },
      { def: ['Optimal capital structure', 'The mix of debt and equity at which the company’s value is highest. At the same mix the WACC is lowest.'] },
      { worked: { title: 'Worked example: finding Elmfield’s best debt level', setup: '`V_U` is 750 and the tax rate is 25%. Use the expected distress costs from the last section.',
        steps: [
          'Debt of 100: `750 + 25 − 2 = 773`',
          'Debt of 200: `750 + 50 − 8 = 792`',
          'Debt of 300: `750 + 75 − 22 = **803**`',
          'Debt of 400: `750 + 100 − 55 = 795`',
          'Debt of 500: `750 + 125 − 110 = 765`',
          'The highest value is 803, at debt of 300. As a weight: `300 ÷ 803 = 37.4%`'
        ],
        answer: 'Elmfield’s optimal capital structure is about 37% debt. Its actual 400 is a little too much: it gives up 8 of value.' } },
      { table: { caption: 'Think in steps: what does the next 100 of debt add?', head: ['Step', 'Extra tax shield', 'Extra distress cost', 'Net gain'], rows: [
        ['0 to 100', '25', '2', '+23'],
        ['100 to 200', '25', '6', '+19'],
        ['200 to 300', '25', '14', '+11'],
        ['300 to 400', '25', '33', '−8'],
        ['400 to 500', '25', '55', '−30']
      ] } },
      { p: 'The tax gain is the same 25 at every step. The distress cost starts small and grows. As long as the extra gain beats the extra cost, borrow more. At the optimum the two are equal. Total distress cost is still well below the total tax shield there (22 against 75); it is the **next** dollar that breaks even.' },
      { fig: { type: 'line', title: 'Company value rises, peaks and falls as debt grows', x: 'Debt', y: 'Company value', yMin: 700, series: [{ name: 'With distress costs', pts: [[0, 750], [100, 773], [200, 792], [300, 803], [400, 795], [500, 765]] }, { name: 'MM with taxes only', pts: [[0, 750], [100, 775], [200, 800], [300, 825], [400, 850], [500, 875]], dash: true }], marks: [{ x: 300, y: 803, label: 'Optimum', below: true }], note: 'The gap between the lines is the expected cost of distress.' } },
      { h3: 'The same optimum seen through the WACC' },
      { p: 'Now use Harbourlight, treating it as funded by debt and common equity only. Its advisers estimate what each debt weight would cost. Unlike the MM tables, the cost of debt now rises, because lenders see the risk, and the cost of equity rises faster.' },
      { table: { caption: 'Harbourlight: cost of capital at each debt weight (tax 25%)', head: ['Debt weight', 'Pre-tax debt', 'After-tax debt', 'Equity', 'WACC', 'Value if cash flow is 72 for ever'], rows: [
        ['0%', 'none', 'none', '8.3%', '8.30%', '867'],
        ['10%', '4.8%', '3.60%', '8.6%', '8.10%', '889'],
        ['20%', '5.2%', '3.90%', '9.0%', '7.98%', '902'],
        ['30%', '5.6%', '4.20%', '9.5%', '**7.91%**', '**910**'],
        ['40%', '6.6%', '4.95%', '10.3%', '8.16%', '882'],
        ['50%', '8.4%', '6.30%', '11.8%', '9.05%', '796'],
        ['60%', '11.0%', '8.25%', '14.4%', '10.71%', '672']
      ] } },
      { worked: { title: 'Worked example: checking three rows', setup: 'Recalculate the WACC around the lowest point, and the value it implies for free cash flow of 72 a year.',
        steps: [
          '20% debt: `0.20 × 3.90% + 0.80 × 9.0% = 0.78% + 7.20% = 7.98%`',
          '30% debt: `0.30 × 4.20% + 0.70 × 9.5% = 1.26% + 6.65% = **7.91%**`',
          '40% debt: `0.40 × 4.95% + 0.60 × 10.3% = 1.98% + 6.18% = 8.16%`',
          'Value at 30%: `72 ÷ 0.0791 = 910`; at 40%: `72 ÷ 0.0816 = 882`'
        ],
        answer: 'The WACC is lowest and the value highest at the same 30% debt. Harbourlight’s present 31% is almost there.' } },
      { fig: { type: 'line', title: 'The WACC is U-shaped once distress is counted', x: 'Debt as % of capital', y: 'Cost (%)', series: [{ name: 'Cost of equity', pts: [[0, 8.3], [10, 8.6], [20, 9], [30, 9.5], [40, 10.3], [50, 11.8], [60, 14.4]] }, { name: 'WACC', pts: [[0, 8.3], [10, 8.1], [20, 7.98], [30, 7.91], [40, 8.16], [50, 9.05], [60, 10.71]], dash: true }, { name: 'After-tax cost of debt', pts: [[10, 3.6], [20, 3.9], [30, 4.2], [40, 4.95], [50, 6.3], [60, 8.25]] }] } },
      { p: 'The curve is flat near the bottom: between 20% and 30% debt the WACC moves by only 0.07 points. Being a few points away from the optimum costs little. Being far above it costs a great deal, and far more than being the same distance below it.' },
      { trap: 'The optimum is where the **WACC** is lowest. It is not where the cost of debt is lowest (that is at almost no debt), and not where expected earnings per share or ROE are highest (that is usually at more debt than is wise).' },
      { key: 'The optimal capital structure balances the tax shield against the costs of distress; there the value of the company is highest and the WACC is lowest.' }
    ] },

    { id: 'agency-costs', h: 'Agency costs: when debt changes behaviour', los: [1, 3], blocks: [
      { p: 'You drive your own car with more care than a hire car. When the person who decides is not the person who pays, behaviour changes. Economists call the resulting losses **agency costs**. The governance chapter covers these conflicts in general; here we need the two that affect capital structure.' },
      { h3: 'Managers and shareholders: a point in favour of debt' },
      { p: 'Managers who own few shares may spend spare cash on comfort, on size for its own sake or on weak projects. Shareholders pay to limit this through **monitoring costs** (audits, board oversight), **bonding costs** (promises and pay plans that tie managers to owners) and a **residual loss** that remains anyway. These are the agency costs of equity.' },
      { p: 'Debt helps. Interest must be paid, so there is less cash lying about to waste, and a manager who misses payments may lose the job. This idea is known as the **free cash flow hypothesis**. It suggests that a mature company with plenty of cash and few good projects gains from having more debt.' },
      { h3: 'Shareholders and lenders: a point against debt' },
      { p: 'With heavy debt, shareholders and lenders no longer want the same thing. Shareholders keep all the gains above the debt but cannot lose more than their stake. That can make a bad gamble attractive to them.' },
      { worked: { title: 'Worked example: a bad gamble that shareholders like', setup: 'A failing company has 100 in cash and must repay 100 of debt next year. Ignore interest. It can sit still, or put the 100 into a project that pays 180 or 0 with equal chances.',
        steps: [
          'Sit still: lenders get 100 and shareholders get 0',
          'Project, expected payoff: `0.5 × 180 + 0.5 × 0 = 90`, less than the 100 invested, so it destroys 10 of value',
          'Lenders expect: `0.5 × 100 + 0.5 × 0 = 50`',
          'Shareholders expect: `0.5 × (180 − 100) + 0.5 × 0 = **40**`'
        ],
        answer: 'The project loses 10 overall, but shareholders gain 40 because lenders lose 50. Shareholders control the choice.' } },
      { p: 'This is **risk shifting**. The opposite problem also occurs: shareholders of a company deep in debt may refuse to fund a **good** project, because most of the benefit would go to the lenders. That is the underinvestment problem.' },
      { p: 'Lenders know all this. They protect themselves with covenants that limit new debt, dividends and asset sales, and with higher interest rates. Both are agency costs of debt, both grow with leverage, and both push the optimum to a lower debt level than taxes and bankruptcy alone would suggest.' },
      { key: 'Debt disciplines managers who have too much spare cash, but at high levels it sets shareholders against lenders, and the cost of that conflict limits how much to borrow.' }
    ] },

    { id: 'pecking-order', h: 'Information, the pecking order and market timing', los: [1, 3], blocks: [
      { p: 'Someone offers you a used car at a good price. Your first thought is: what do they know that I do not? Investors think the same when a company sells new shares. Managers know more about the business than outsiders do. This gap is called **asymmetric information**, and it breaks the MM assumption that everyone knows the same.' },
      { h3: 'What financing choices signal' },
      { p: 'Managers prefer to sell shares when they think the shares are dear, not cheap. Investors know that, so news of a share sale is often read as a bad sign and the price tends to fall. Borrowing sends a better message: managers are confident that the fixed payments can be met. Using the company’s own cash sends no message at all.' },
      { worked: { title: 'Worked example: the cost of selling shares too cheaply', setup: 'A company has 10 million shares. Managers know they are worth $30 each, but the market price is $24. The company needs $60 million for a project that is worth exactly what it costs.',
        steps: [
          'New shares needed: `60 ÷ 24 = 2.5` million',
          'True value afterwards: `10 × 30 + 60 = 360` million, over `10 + 2.5 = 12.5` million shares',
          'True value per share: `360 ÷ 12.5 = **$28.80**`',
          'Loss to each old share: `30 − 28.80 = $1.20`, or `1.20 × 10 = 12` million in all'
        ],
        answer: 'Old shareholders hand 12 million to the new ones. Managers acting for the old shareholders would rather use cash or debt.' } },
      { def: ['Pecking order theory', 'The idea that managers choose the source of money that reveals least to outsiders: first internal funds (retained cash flow), then debt, and new common equity last.'] },
      { fig: { type: 'flow', title: 'The pecking order', steps: [['1. Internal funds', 'No outsider to convince, no signal'], ['2. Debt', 'Lenders need some information; a sign of confidence'], ['3. New equity', 'Most information needed; often read as bad news']] } },
      { p: 'The pecking order has no best debt weight. The capital structure is simply the running total of past needs: how much cash the company made, against how much it had to invest. It explains something the trade-off theory does not: why many very profitable companies have **little** debt. They never needed to leave the first step.' },
      { h3: 'Market timing' },
      { p: 'A related view is **market timing**: companies sell shares when share prices look high, and borrow or buy back shares when prices look low or when interest rates are low. The mix we see is then partly the record of past market conditions, not the result of a plan.' },
      { table: { caption: 'Four explanations of the mix', head: ['Theory', 'What decides the mix', 'Is there an optimum?'], rows: [
        ['MM without taxes', 'Nothing; all mixes are equal', 'No'],
        ['Static trade-off', 'Tax shield against distress costs', 'Yes'],
        ['Pecking order', 'Need for funds beyond internal cash', 'No'],
        ['Market timing', 'Prices of shares and debt when money was raised', 'No']
      ] } },
      { trap: 'In the pecking order, debt comes **second**, not first. And the order is not by cost to the company as in the WACC; it is by how much information outsiders need and what they will infer.' },
      { key: 'Because managers know more than investors, companies tend to use internal cash first, debt next and new shares last, whatever the textbook optimum.' }
    ] },

    { id: 'target-practice', h: 'Target structures in practice', los: [1, 3], blocks: [
      { p: 'A driver aims for the middle of the lane, but the car is always a little to one side. Companies are like that with debt. The **optimal** structure is an idea that nobody can measure exactly, because distress costs and the reaction of investors are estimates. The **target** structure is a practical aim. The **actual** structure is where the company happens to be today.' },
      { table: { caption: 'Three terms that exam options mix up', head: ['Term', 'Meaning', 'Can you observe it?'], rows: [
        ['Optimal', 'The mix that maximises value and minimises the WACC', 'No, only estimate it'],
        ['Target', 'The mix, often a range, that management aims for', 'Sometimes stated, otherwise inferred'],
        ['Actual', 'The mix today, at market values', 'Yes, approximately']
      ] } },
      { h3: 'How companies state a target' },
      { list: [
        '**A range of debt weights or D/E**, for example debt at 25% to 35% of capital.',
        '**A multiple of earnings**, for example net debt below two times EBITDA. Net debt is debt minus cash.',
        '**A credit rating to keep**, for example the lowest grade of investment grade or better. Falling below it raises borrowing costs and closes off some lenders.'
      ] },
      { p: 'The WACC needs market-value weights, but companies often state targets in **book** values. There are practical reasons. Market values move daily for reasons managers do not control. The company’s aim is usually about the money it has borrowed and must repay. Lenders and rating agencies also work largely from book debt, earnings and cash flow.' },
      { h3: 'Why the actual mix drifts from the target' },
      { worked: { title: 'Worked example: a share price fall moves the mix', setup: 'Harbourlight’s target range is 25% to 35% debt, counting debt and common equity only. Debt is 288.6 and equity 630. Its share price falls 30%, and the company does nothing.',
        steps: [
          'Before: `288.6 ÷ 918.6 = 31.4%`, inside the range',
          'New equity value: `630 × 0.70 = 441`',
          'After: `288.6 ÷ (288.6 + 441) = 288.6 ÷ 729.6 = **39.6%**`, above the range'
        ],
        answer: 'The debt weight jumped by eight points with no borrowing at all.' } },
      { p: 'Should Harbourlight sell shares at once to get back inside the range? Probably not. Its shares have just become cheap, and selling them costs fees and sends a poor signal. Three things explain why companies live with such gaps for a time:' },
      { list: [
        '**Market values move** every day, while funding decisions are made now and then.',
        '**Raising money costs money.** Fees make one large bond issue better than ten small ones, so debt jumps after an issue and then drifts back.',
        '**Conditions offer chances.** A company may borrow more than its target when rates are low, or wait when markets are closed or expensive.'
      ] },
      { h3: 'What each stakeholder would choose' },
      { p: 'The value-maximising mix is not what every group would vote for. The chapter on investors and other stakeholders explains their interests in full. Applied to leverage, they look like this:' },
      { table: { caption: 'Views on more debt', head: ['Group', 'Usual view', 'Reason'], rows: [
        ['Shareholders', 'Welcome a moderate amount', 'Higher expected return; loss limited to their stake'],
        ['Existing lenders', 'Against', 'More risk, with no share of the gains'],
        ['Managers', 'Mixed', 'Share-based pay favours leverage; fear of losing the job discourages it'],
        ['Employees and suppliers', 'Mostly against', 'Distress threatens jobs, orders and unpaid bills'],
        ['Customers', 'Against if they need long-term service', 'They rely on repairs, warranties or supply'],
        ['Government', 'Cautious', 'Less tax collected; wider harm if a large employer fails']
      ] } },
      { tip: 'For any question on “more or less debt?”, run through the same checks: steady cash flow, pledgeable assets, taxable profit, cost of distress, and access to markets. Then ask which theory the wording points to: taxes and distress mean trade-off, information means pecking order.' },
      { key: 'The optimum is an ideal, the target is management’s aim and the actual mix wanders around it, because prices move, issuing costs money and good moments to raise funds come and go.' }
    ] }
  ],
  recap: [
    'Capital structure is the mix of debt, preferred stock and common equity that funds a company; it sets financial risk but not business risk.',
    'Convert a debt-to-equity ratio into a debt weight with D/E divided by one plus D/E.',
    'The cost of debt is the yield to maturity times one minus the marginal tax rate; preferred stock costs its dividend over its price; equity cost usually comes from the CAPM.',
    'The WACC uses target weights if known, otherwise market-value weights, never book weights when market values are available.',
    'The WACC is the return needed on projects of average risk to satisfy all investors.',
    'Debt magnifies return on equity in both directions, so shareholders require a higher return as leverage rises.',
    'Steady cash flow, pledgeable assets, taxable profit and maturity support more debt; volatile revenue, high fixed costs and intangible assets support less.',
    'Higher benchmark rates, wider spreads and a higher equity risk premium raise the WACC; a higher tax rate lowers it.',
    'MM without taxes: value and WACC do not depend on the mix, because the cost of equity rises to offset the cheaper debt.',
    'MM with taxes: value rises by the tax rate times debt and the WACC falls, which taken alone favours nearly all debt.',
    'Costs of financial distress are direct and indirect, and their expected value speeds up at high debt levels.',
    'The static trade-off theory puts the optimum where the extra tax shield equals the extra expected cost of distress; there value peaks and the WACC is lowest.',
    'Agency costs, asymmetric information and market timing explain choices that the trade-off theory does not, including the pecking order of internal funds, debt, then new equity.',
    'The optimal mix cannot be observed, the target is management’s aim, and the actual mix drifts around it.'
  ],
  formulas: [
    ['Debt weight from D/E', 'w_d = (D ÷ E) ÷ (1 + D ÷ E)'],
    ['After-tax cost of debt', 'After-tax cost of debt = r_d × (1 − t)'],
    ['Cost of preferred stock', 'r_p = D_p ÷ P_p'],
    ['Cost of equity (CAPM)', 'r_e = r_f + β × (E(R_m) − r_f)'],
    ['Weighted average cost of capital', 'WACC = w_d × r_d × (1 − t) + w_p × r_p + w_e × r_e'],
    ['Cost of debt parts', 'r_d = Benchmark rate + Credit spread'],
    ['Degree of operating leverage', 'DOL = (S − VC) ÷ (S − VC − F)'],
    ['Degree of financial leverage', 'DFL = EBIT ÷ (EBIT − I)'],
    ['Degree of total leverage', 'DTL = DOL × DFL'],
    ['MM Proposition I, no taxes', 'V_L = V_U'],
    ['MM Proposition II, no taxes', 'r_e = r_0 + (r_0 − r_d) × (D ÷ E)'],
    ['MM Proposition I, with taxes', 'V_L = V_U + t × D'],
    ['MM Proposition II, with taxes', 'r_e = r_0 + (r_0 − r_d) × (1 − t) × (D ÷ E)'],
    ['Expected cost of distress', 'Expected cost of distress = Probability of distress × Cost if it happens'],
    ['Static trade-off theory', 'V_L = V_U + t × D − PV(Costs of financial distress)']
  ],
  glossary: [
    ['Capital structure', 'The mix of debt and equity a company uses to fund its assets.'],
    ['Cost of capital', 'The return investors require for supplying money, given the risk.'],
    ['Weighted average cost of capital', 'The average of the after-tax costs of each kind of capital, weighted by its share of the total.'],
    ['Interest tax shield', 'The tax saved because interest is deducted before profit is taxed.'],
    ['Business risk', 'Uncertainty in operating profit, present whether or not there is debt.'],
    ['Financial risk', 'The extra uncertainty that shareholders bear because of debt.'],
    ['Financial leverage', 'The magnifying effect of fixed interest on shareholders’ returns.'],
    ['Operating leverage', 'The magnifying effect of fixed operating costs on operating profit.'],
    ['Collateral', 'Assets pledged to a lender, who may take them if the loan is not repaid.'],
    ['Covenant', 'A promise in a loan contract about what the borrower must or must not do.'],
    ['Credit spread', 'The extra yield over a government bond that a borrower pays for its risk.'],
    ['Levered and unlevered company', 'A company with debt, and the same company with none.'],
    ['Homemade leverage', 'Borrowing or lending by a shareholder to copy or undo a company’s capital structure.'],
    ['Costs of financial distress', 'Direct and indirect losses caused by a company’s difficulty in meeting its obligations.'],
    ['Static trade-off theory', 'The view that the best debt level balances the tax shield against distress costs.'],
    ['Optimal capital structure', 'The mix at which company value is highest and the WACC is lowest.'],
    ['Target capital structure', 'The mix that management aims to hold over the long run.'],
    ['Agency costs', 'Losses that arise when those who decide have different interests from those who bear the results.'],
    ['Asymmetric information', 'A situation where managers know more about the company than investors do.'],
    ['Pecking order theory', 'The view that managers prefer internal funds, then debt, then new equity.'],
    ['Market timing', 'Raising each kind of capital when its price looks favourable to the company.']
  ],
  checks: [
    ['40/60', '0.667'], ['0.6/1.6', '0.375'], ['1/1.6', '0.625'], ['100*0.375', '37.5'], ['100*0.625', '62.5'],
    ['(()=>{let a=0,b=1;for(let i=0;i<99;i++){const y=(a+b)/2;let s=100/(1+y)**8;for(let k=1;k<9;k++)s+=5/(1+y)**k;s>96.21?a=y:b=y}return a*100})()', '5.60'],
    ['5.6*0.75', '4.20'], ['280/40', '7.00'], ['3.5+1.2*5', '9.50'], ['63/14', '4.5'], ['(3*2+6)/4', '3'],
    ['300*0.9621', '288.6'], ['45*14', '630.0'], ['1.5*40', '60.0'], ['300*0.9621+60+630', '978.6'],
    ['288.6/978.6', '0.2949'], ['60/978.6', '0.0613'], ['630/978.6', '0.6438'],
    ['288.6/978.6*4.2', '1.239'], ['60/978.6*7', '0.429'], ['630/978.6*9.5', '6.116'], ['(288.6*4.2+60*7+630*9.5)/978.6', '7.78'],
    ['28860/978.6', '29.5'], ['6000/978.6', '6.1'], ['63000/978.6', '64.4'],
    ['288.6*0.042', '12.12'], ['630*0.095', '59.85'], ['288.6*0.042+4.2+59.85', '76.17'],
    ['294+60+250', '604'], ['29400/604', '48.7'], ['6000/604', '9.9'], ['25000/604', '41.4'], ['294/604', '0.4868'], ['60/604', '0.0993'], ['250/604', '0.4139'], ['(294*4.2+60*7+250*9.5)/604', '6.67'],
    ['0.4/1.4', '0.2857'], ['0.5/1.5', '0.3333'], ['0.6/1.6', '0.3750'], ['(0.4/1.4+0.5/1.5+0.6/1.6)/3', '0.3313'], ['100*(0.4/1.4+0.5/1.5+0.6/1.6)/3', '33.1'], ['288.6/918.6', '0.3142'], ['28860/918.6', '31.4'],
    ['0.2*6*0.7+0.8*11', '9.64'],
    ['(20-30)*0.75', '−7.5'], ['(20-30)*75/500', '−1.5'], ['(60-30)*0.75', '22.5'], ['(60-30)*75/500', '4.5'], ['(100-30)*0.75', '52.5'], ['(100-30)*75/500', '10.5'], ['(140-30)*0.75', '82.5'], ['(140-30)*75/500', '16.5'], ['140*0.75', '105.0'],
    ['100/70', '1.429'], ['2*100/70', '2.857'], ['(90/70-1)*100', '28.57'],
    ['80/2.5/0.06', '533'], ['20/2.5/0.06', '133'],
    ['6.6*0.75', '4.95'], ['4.5+1.2*5', '10.50'], ['(288.6*4.95+60*8+630*10.5)/978.6', '8.71'], ['(288.6*0.75+60+630)/978.6', '0.93'], ['(288.6*5.6+60*7+630*9.5)/978.6', '8.20'],
    ['100-400*0.06', '76'], ['76/10-0', '7.6'], ['10-40*0.06', '7.6'], ['65-60', '5'], ['55+40', '95'],
    ['10+4*400/600', '12.667'], ['7600/600', '12.667'], ['0.4*6+7600/1000', '10.0'], ['10+4*0.25', '11.0'], ['10+4*2/3', '12.7'], ['10+4*1.5', '16.0'], ['10+4*4', '26.0'],
    ['(100-24)*0.25', '19'], ['(100-24)*0.75', '57'], ['24+57', '81'], ['75/0.1', '750'], ['750+0.25*400', '850'], ['5700/450', '12.667'], ['10+4*0.75*400/450', '12.667'], ['400/850*4.5', '2.118'], ['5700/850', '6.706'], ['7500/850', '8.82'], ['400/450', '0.889'],
    ['10+3*0.25', '10.75'], ['10+3*2/3', '12.00'], ['10+3*1.5', '14.50'], ['10+3*4', '22.00'], ['0.2*4.5+0.8*10.75', '9.5'], ['0.4*4.5+0.6*12', '9.0'], ['0.6*4.5+0.4*14.5', '8.5'], ['0.8*4.5+0.2*22', '8.0'],
    ['0.1*220', '22'], ['0.22*250', '55'], ['0.4*275', '110'], ['0.04*200', '8'],
    ['750+25-0.01*200', '773'], ['750+50-0.04*200', '792'], ['750+75-0.1*220', '803'], ['750+100-0.22*250', '795'], ['750+125-0.4*275', '765'], ['30000/803', '37.4'],
    ['25-(55-22)', '−8'], ['25-(110-55)', '−30'], ['25-(22-8)', '+11'],
    ['0.1*4.8*0.75+0.9*8.6', '8.10'], ['0.2*5.2*0.75+0.8*9', '7.98'], ['0.3*5.6*0.75+0.7*9.5', '7.91'], ['0.4*6.6*0.75+0.6*10.3', '8.16'], ['0.5*8.4*0.75+0.5*11.8', '9.05'], ['0.6*11*0.75+0.4*14.4', '10.71'],
    ['7200/8.3', '867'], ['7200/8.1', '889'], ['7200/7.98', '902'], ['7200/7.91', '910'], ['7200/8.16', '882'], ['7200/9.05', '796'], ['7200/10.71', '672'], ['7.98-7.91', '0.07'],
    ['0.5*180', '90'], ['0.5*80', '40'], ['360/12.5', '28.80'], ['30-360/12.5', '1.20'], ['(30-360/12.5)*10', '12'],
    ['630*0.7', '441'], ['28860/(288.6+441)', '39.6']
  ]
});
