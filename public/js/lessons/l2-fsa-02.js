/* Level II Financial Statement Analysis, Learning Module 2: Employee Compensation: Post-Employment and Share-Based.
   Original teaching text written for this site. */
LESSON('r2-fsa-02', {
  minutes: 115,
  why: 'Pay is one of the largest costs most companies have, and two parts of it are easy to misread: pay in shares, which uses no cash today, and pensions, which are earned now and paid decades later. This chapter teaches how both reach the income statement, balance sheet and cash flow statement, which numbers rest on management’s assumptions, and how to forecast and value them. You will meet the results again in free cash flow valuation, in earnings quality and in the full financial analysis case.',
  before: ['r1-fsa-02', 'r1-fsa-08', 'r1-fsa-09'],
  outcomes: [
    'Contrast the main types of employee compensation by purpose, timing, form of settlement and accounting treatment',
    'Explain how share-based compensation affects the income statement, balance sheet, cash flow statement, taxes and diluted share count',
    'Forecast share-based compensation expense and shares outstanding in a financial statement model, and use them correctly in valuation',
    'Explain how post-employment benefits, both defined contribution and defined benefit, affect the financial statements under IFRS and US GAAP',
    'Explain how to adjust, model and value a company that has post-employment benefits'
  ],
  sections: [
    { id: 'pay-types', h: 'The types of employee pay and the one rule behind them all', los: [0], blocks: [
      { p: 'A company pays its people in many ways: a monthly salary, a year-end bonus, health cover, shares, a pension. They look very different, but one accounting idea covers all of them. **The cost belongs to the period in which the employee does the work**, whenever and however the company finally pays.' },
      { p: 'So the only real questions are three. When is the pay earned? When is it settled? And is it settled in cash or in the company’s own shares? The longer the gap between earning and settling, the more the accounts depend on estimates, and the more careful an analyst has to be.' },
      { table: { caption: 'Employee compensation by type', head: ['Type', 'Examples', 'Settled', 'Where the difficulty lies'], rows: [
        ['Short-term benefits', 'Salary, wages, annual bonus, paid leave, health cover while employed', 'Cash, within about 12 months', 'Little: accrue what is owed'],
        ['Share-based compensation', 'Stock grants, restricted stock, share options', 'Own shares, or cash tied to the share price', 'Measuring fair value; dilution'],
        ['Post-employment benefits', 'Pensions, health care in retirement', 'Cash, often decades later', 'Estimating and discounting a distant promise'],
        ['Other long-term benefits', 'Long-service leave, bonuses deferred for several years', 'Cash, after more than 12 months', 'Discounting; smaller amounts'],
        ['Termination benefits', 'Severance pay', 'Cash, at or after departure', 'Deciding when the company is committed']
      ] } },
      { h3: 'Short-term pay: the simple case' },
      { p: 'Salary is expensed as it is earned. If it is paid the same month, cash falls and profit falls together. If it is paid later, the company records an **accrued compensation liability** in between. No discounting is needed, because the delay is short.' },
      { worked: { title: 'Worked example: a bonus paid after the year end', setup: 'Fernhill Robotics, the company we use for the first half of this chapter, owes its staff a bonus of $24 million for Year 1. It is paid in March of Year 2.',
        steps: [
          'Year 1 income statement: compensation expense of $24 million, because the work was done in Year 1',
          'Year 1 balance sheet: accrued compensation liability rises by $24 million',
          'Year 1 cash flow: nothing is paid. Net income is lower, and the rise in the liability is added back in operating cash flow',
          'Year 2: cash falls by $24 million and the liability goes to zero. There is no expense in Year 2'
        ],
        answer: 'The expense follows the work and the cash follows the payment. Every other kind of pay in this chapter is a stretched version of this example.' } },
      { p: 'Pay can also become part of an asset. Wages of factory staff go into inventory and reach profit as cost of sales; wages of engineers building a plant are capitalised with the plant. The same is true of share-based pay and pension cost. That is why the pay cost in the notes can differ from the amount charged directly to profit this year.' },
      { h3: 'Why companies mix the types' },
      { list: [
        '**Attract and keep people.** Pay that only becomes yours after three years is a reason to stay three years.',
        '**Align interests.** An employee who owns shares gains and loses with the shareholders.',
        '**Save cash.** A young company with little cash can hire good people by offering shares.',
        '**Reward specific results.** Bonuses and performance shares can be tied to profit, returns or share price targets.',
        '**Share risk.** A fixed salary puts business risk on the company; shares pass some of it to staff. A pension promise can put decades of investment risk on the company.'
      ] },
      { eg: 'Think of a restaurant that pays its chef partly in wages, partly in a slice of the business, and partly by promising to pay her rent after she retires. All three are the cost of tonight’s cooking. Only the first is easy to put a number on tonight.' },
      { trap: 'Do not match the expense to the payment date. A pension paid in 2060 for work done this year is this year’s cost, and share awards that vest in three years are spread over those three years, not booked when the shares arrive.' },
      { key: 'All employee pay is an expense of the period in which the work is done; the types differ in how long settlement takes, whether it is in cash or shares, and how much estimation that forces.' }
    ] },

    { id: 'award-forms', h: 'The forms of share-based pay', los: [0, 1], blocks: [
      { p: '**Share-based compensation** pays employees with the company’s own shares, or with cash whose amount depends on the share price. Its great attraction to a company is that it needs no cash now. Its cost falls on the existing shareholders, whose slice of the company becomes smaller. That shrinking is called **dilution**.' },
      { h3: 'Awards of shares' },
      { list: [
        '**Outright stock grant.** Shares handed over with no strings. The full fair value is an expense at once.',
        '**Restricted stock.** Real shares are issued on day one, but the employee cannot sell them, and must give them back if they leave too soon. The holder often votes and receives dividends in the meantime.',
        '**Restricted stock unit (RSU).** A promise to deliver a share later. No share exists until the conditions are met, so there is no vote, and often no dividend, before then. This has become the main form at many large listed companies.',
        '**Performance shares.** The number delivered depends on results, such as return on capital or share price performance against rivals.'
      ] },
      { h3: 'Awards of options' },
      { p: 'An **employee share option** gives the right, not the duty, to buy a share from the company at a fixed **exercise price**, usually the market price on the day of the award. If the share price rises, the employee buys at the old price and keeps the difference. If it falls, the option is simply not used.' },
      { h3: 'Awards settled in cash' },
      { p: '**Share appreciation rights (SARs)** pay the rise in the share price since the award, often in cash. **Phantom shares** pay the value of a share without ever issuing one. Employees get the exposure, and shareholders are not diluted, but the company needs the cash.' },
      { table: { caption: 'How the main awards compare', head: ['Feature', 'RSU', 'Option', 'Cash-settled SAR'], rows: [
        ['Employee pays', 'Nothing', 'Exercise price', 'Nothing'],
        ['Worth something if the share price falls?', 'Yes, just less', 'No, once below the exercise price', 'No, once below the starting price'],
        ['New shares issued', 'Yes', 'Yes, if exercised', 'No'],
        ['Company receives cash', 'No', 'Yes, on exercise', 'No, it pays cash'],
        ['Other side of the entry', 'Equity', 'Equity', 'Liability'],
        ['Fair value fixed at grant?', 'Yes', 'Yes', 'No, updated every period']
      ] } },
      { p: 'Look at the incentive each one creates. An RSU holder feels both gains and losses, like a shareholder. An option holder has only the upside, so options can encourage risk taking: a bigger swing in the share price makes the option worth more. On the other hand, options that are far **underwater** (exercise price well above the share price) stop motivating anyone.' },
      { eg: 'An RSU is a gift voucher for a whole cake: worth less if cakes get cheaper, but still worth something. An option is a coupon to buy a cake at last year’s price: useless if cakes are now cheaper than that.' },
      { trap: 'Restricted stock and RSUs sound alike but differ in one way that matters for share counts. Restricted stock is legally issued on day one, yet unvested shares are still left out of basic shares outstanding for earnings per share. RSUs are not issued until they vest.' },
      { key: 'Share-based pay swaps cash cost for dilution; share and option awards are booked against equity, while awards settled in cash create a liability.' }
    ] },

    { id: 'expense-vesting', h: 'From grant to vest: measuring and spreading the expense', los: [1], blocks: [
      { p: 'Two dates run the accounting. The **grant date** is when the company and the employee agree the award and its terms. The **vesting date** is when the employee has met the conditions and the award is truly theirs. The time between them is the **vesting period** (also called the service period).' },
      { fig: { type: 'flow', title: 'The life of a share award', steps: [['Grant date', 'Terms agreed, fair value fixed'], ['Vesting period', 'Expense spread as work is done'], ['Vesting date', 'Award is earned; RSUs become shares'], ['Exercise date', 'Options only: pay the price, get the share'], ['Sale', 'Employee’s own affair, no accounting']] } },
      { p: 'IFRS and US GAAP share the same basic method for awards settled in shares, which IFRS calls **equity-settled**. Measure **fair value at the grant date**. Then spread that value as an expense over the vesting period. Later moves in the share price do not change the expense. The logic is that the two sides struck a bargain on the grant date: this many shares, worth this much, for this much work.' },
      { formula: 'Expense to date = Fair value per award × Number expected to vest × (Service completed ÷ Vesting period)', name: 'Cumulative share-based compensation expense', where: 'This year’s expense is the cumulative figure at the end of the year minus the cumulative figure at the start.' },
      { p: 'The value per award is locked. The **number expected to vest** is not. Some people leave before they vest and lose their awards, which is called **forfeiture**. The company estimates forfeitures, and trues up the cumulative expense as the estimate changes. IFRS requires that estimate. US GAAP allows a choice: estimate, or simply reverse the expense when someone leaves.' },
      { worked: { title: 'Worked example: Fernhill’s RSU grant over three years', setup: 'On the first day of Year 1, Fernhill grants 3.0 million RSUs that vest all at once after three years of service. The share price is $40 and no dividends are paid, so fair value is $40 each. It expects 10% to be forfeited. In Year 2 it raises that estimate to 15%. In the end 2.5 million vest. Work in millions.',
        steps: [
          'Year 1: expected to vest `3.0 × (1 − 0.10) = 2.7`. Total expected cost `2.7 × $40 = $108.0`. One third is earned: `$108.0 ÷ 3 = **$36.0**`',
          'Year 2: expected to vest `3.0 × (1 − 0.15) = 2.55`. Total expected cost `2.55 × $40 = $102.0`. Two thirds are earned: `$102.0 × 2 ÷ 3 = $68.0`',
          'Year 2 expense is the change in the cumulative figure: `$68.0 − $36.0 = **$32.0**`',
          'Year 3: the real number is known. Total cost `2.5 × $40 = $100.0`. Year 3 expense: `$100.0 − $68.0 = **$32.0**`'
        ],
        answer: 'Expenses of $36.0, $32.0 and $32.0 million add to $100.0 million, the grant-date value of the awards that vested. The share price on the vesting date, $56, appears nowhere.' } },
      { h3: 'What the entry does to the statements' },
      { p: 'Each year the company debits compensation expense and credits an equity account, called **additional paid-in capital** under US GAAP or a share-based payment reserve under IFRS. Expense lowers retained earnings; the credit raises paid-in capital by the same amount. Before tax, **total equity does not change** at all, and no asset or liability moves.' },
      { p: 'In the cash flow statement the expense is added back to net income, because no cash left. So a company that pays heavily in shares reports higher operating cash flow than an identical company that pays in cash. We come back to that in the valuation section.' },
      { h3: 'When the company pays dividends' },
      { p: 'If RSU holders do not receive dividends while they wait, an RSU is worth a little less than a share. Its fair value is the share price minus the present value of the dividends missed.' },
      { worked: { title: 'Worked example: an RSU without dividends', setup: 'The share price is $40, the company pays $0.80 a share at the end of each year, the vesting period is three years and the discount rate is 5%.',
        steps: [
          'Present value of the missed dividends: `$0.80 ÷ 1.05 + $0.80 ÷ 1.05² + $0.80 ÷ 1.05³ = $2.18`',
          'Fair value of one RSU: `$40.00 − $2.18 = **$37.82**`'
        ],
        answer: 'Each RSU is expensed at $37.82 rather than $40. If the plan credits dividends to unvested units, no deduction is made.' } },
      { trap: 'Questions love to give you the share price at the vesting date. For awards settled in shares it does not affect the expense. It matters for tax, for dilution and for what the employee gets, but not for compensation expense.' },
      { tip: 'Always compute the cumulative expense first, then subtract what was already booked. It handles changed forfeiture estimates without any special rule.' },
      { key: 'Expense = grant-date fair value of the awards expected to vest, spread over the vesting period; it cuts profit but leaves total equity and cash unchanged.' }
    ] },

    { id: 'option-value', h: 'Share options: fair value and the assumptions inside it', los: [1], blocks: [
      { p: 'An RSU has an obvious value: the share price. An employee option has no market price, because it cannot be traded. So the company must use an **option pricing model**, usually Black-Scholes-Merton or a binomial tree. The derivatives chapter on contingent claims teaches the models themselves. Here you need to know the inputs, who chooses them, and which way each one pushes the expense.' },
      { p: 'The share price, exercise price and risk-free rate can be looked up. **Volatility, expected life and dividend yield** are management’s estimates. Employees tend to exercise early, to diversify or because they leave, so the model uses the expected life rather than the full contract life of, say, ten years.' },
      { worked: { title: 'Worked example: Fernhill’s option grant', setup: 'Fernhill grants 2.0 million options at the money: share price and exercise price are both $40. Its inputs are expected life 6 years, volatility 35%, risk-free rate 4% (continuously compounded) and no dividends. Vesting takes 4 years, all at once, and no forfeitures are expected.',
        steps: [
          'The Black-Scholes-Merton model gives a fair value of `**$16.56**` per option',
          'Total fair value in millions: `2.0 × $16.56 = $33.12`',
          'Yearly expense in millions: `$33.12 ÷ 4 = **$8.28**`'
        ],
        answer: 'An option worth nothing if exercised today still costs $16.56, because six years of possible gains with no possible loss is valuable. Profit falls by $8.28 million a year for four years.' } },
      { table: { caption: 'One change at a time: what each input does to the $16.56', head: ['Change', 'New fair value', 'Expense'], rows: [
        ['Volatility 45% instead of 35%', '$19.54', 'Higher'],
        ['Volatility 25% instead of 35%', '$13.49', 'Lower'],
        ['Expected life 4 years instead of 6', '$13.35', 'Lower'],
        ['Risk-free rate 3% instead of 4%', '$15.73', 'Lower'],
        ['Dividend yield 2% instead of 0%', '$13.21', 'Lower']
      ] } },
      { p: 'The reasons are worth more than the numbers. More volatility raises the chance of a big gain while the loss stays capped at zero. A longer life gives more time for that gain. A higher interest rate lowers the present value of the exercise price. Dividends leave the company before the option holder owns the share, so they take value away.' },
      { worked: { title: 'Worked example: the profit effect of one quiet assumption', setup: 'Suppose Fernhill had assumed volatility of 25% rather than 35%.',
        steps: [
          'Fair value falls from $16.56 to $13.49, a difference of `$16.56 − $13.49 = $3.07` per option',
          'Over 2.0 million options, total expense is lower by `2.0 × $3.07 = $6.14` million',
          'Yearly profit before tax is higher by a quarter of that, about **$1.5** million'
        ],
        answer: 'Nothing real has changed, only an estimate. That is why analysts compare a company’s assumed volatility with its own history and with its rivals.' } },
      { h3: 'What the expense can and cannot tell you' },
      { p: 'The amount is an estimate made on one day. If the share price triples, employees receive far more than was ever expensed. If the options end up worthless, the expense already booked **is not reversed**, provided the employees served their time. The company paid with something that had value on the day, even if it turned out badly for the receiver.' },
      { p: 'Companies sometimes rescue staff whose options are underwater by cutting the exercise price or swapping old options for new ones. The accounting treats this as a **modification**: any extra fair value created by the change is an additional expense. For shareholders it is a warning sign, because the reward was meant to depend on the share price rising.' },
      { eg: 'You give a colleague a raffle ticket as thanks for a week’s help. If the ticket loses, you still gave away the price of the ticket. If it wins, you do not go back and record a bigger thank-you.' },
      { trap: 'The value of an at-the-money option is not zero. Its **intrinsic value** (share price minus exercise price) is zero, but the expense uses **fair value**, which includes time value.' },
      { key: 'Option expense is grant-date model value spread over vesting; higher volatility, longer life and higher rates raise it, higher dividends lower it, and management picks the softest inputs.' }
    ] },

    { id: 'conditions', h: 'Vesting patterns, performance conditions and cash-settled awards', los: [1], blocks: [
      { p: 'Real awards come with strings attached. Three variations change the pattern or the amount of the expense, and each has its own rule.' },
      { h3: 'Vesting in steps' },
      { p: 'With **cliff vesting** the whole award vests on one date. With **graded vesting** it vests in slices, for example a quarter each year for four years. Each slice is really a separate award with its own vesting period: the first quarter is earned over one year, the last over four. Treating them separately puts more of the cost in the early years.' },
      { worked: { title: 'Worked example: graded vesting, slice by slice', setup: 'An award is worth $24 million in total and vests in four equal slices of $6 million at the end of Years 1, 2, 3 and 4.',
        steps: [
          'Slice 1 costs $6.0 million, all in Year 1. Slice 2 costs `$6.0 ÷ 2 = $3.0` million a year for two years',
          'Slice 3 costs `$6.0 ÷ 3 = $2.0` million a year for three years. Slice 4 costs `$6.0 ÷ 4 = $1.5` million a year for four years',
          'Year 1: `$6.0 + $3.0 + $2.0 + $1.5 = **$12.5**` million',
          'Year 2: `$3.0 + $2.0 + $1.5 = **$6.5**` million. Year 3: `$2.0 + $1.5 = **$3.5**` million. Year 4: `**$1.5**` million'
        ],
        answer: 'More than half of the $24 million is expensed in the first year. Straight-line would show $6.0 million every year.' } },
      { fig: { type: 'line', title: 'The same $24 million award: slice by slice or straight-line', x: 'Year', y: 'Expense ($ million)', yMin: 0, series: [{ name: 'Slice by slice', pts: [[1, 12.5], [2, 6.5], [3, 3.5], [4, 1.5]] }, { name: 'Straight-line', pts: [[1, 6], [2, 6], [3, 6], [4, 6]], dash: true }], note: 'Total cost is the same. Only the timing differs.' } },
      { p: 'IFRS requires the slice-by-slice method. US GAAP lets a company choose straight-line when the only condition is staying employed. So a US company and an IFRS company with identical awards can show different profit in each year, with the same total.' },
      { h3: 'Performance conditions' },
      { p: 'Accounting splits targets into two kinds. A **non-market performance condition** depends on the company’s own results, such as earnings growth. It is left out of the fair value per award and dealt with through the number expected to vest. If the target is missed and nothing vests, all the expense is reversed.' },
      { p: 'A **market condition** depends on the share price, such as beating an index. It is built into the grant-date fair value, which is lower because the target may be missed. In return, the expense is **not reversed** if the target is missed, as long as the employee stays. The possibility of failure was already in the price.' },
      { table: { caption: 'What happens when a condition is not met', head: ['Condition', 'Built into fair value?', 'If missed'], rows: [
        ['Service (stay three years)', 'No', 'Expense for the leavers is reversed'],
        ['Non-market performance (profit target)', 'No', 'Expense is reversed'],
        ['Market (share price target)', 'Yes, lowers it', 'Expense stays']
      ] } },
      { h3: 'Awards settled in cash' },
      { p: 'A cash-settled SAR is a debt whose size depends on the share price. So the other side of the entry is a **liability**, and the liability is measured again at fair value on every reporting date until it is paid. All changes go through profit. Here the final expense does equal what the employee receives.' },
      { worked: { title: 'Worked example: cash-settled SARs', setup: 'A company grants 1.0 million SARs that vest after three years and are paid in cash at that point. Their fair value is $10 at the end of Year 1, $14 at the end of Year 2 and $12 when paid at the end of Year 3. No one leaves.',
        steps: [
          'End of Year 1: liability `1.0 × $10 × 1 ÷ 3 = $3.33` million, so the Year 1 expense is $3.33 million',
          'End of Year 2: liability `1.0 × $14 × 2 ÷ 3 = $9.33` million. Year 2 expense: `$9.33 − $3.33 = **$6.00**` million',
          'End of Year 3: liability `1.0 × $12 = $12.00` million. Year 3 expense: `$12.00 − $9.33 = **$2.67**` million',
          'The company pays $12.00 million and the liability disappears'
        ],
        answer: 'Total expense is $12.00 million, exactly the cash paid. The yearly pattern jumps about with the share price, which adds noise to profit.' } },
      { trap: 'Remeasure cash-settled awards; never remeasure share-settled ones. A question that gives year-end share prices is testing whether you can tell which kind you have.' },
      { key: 'Non-market conditions change the count and can reverse the expense, market conditions change the price and cannot, and cash-settled awards are liabilities remeasured through profit until paid.' }
    ] },

    { id: 'settlement', h: 'When awards settle: equity, cash and buybacks', los: [1], blocks: [
      { p: 'By the vesting date the expense is over. What is left is delivery, and delivery affects the share count, equity and cash, but **never profit before tax**.' },
      { h3: 'RSUs vest' },
      { p: 'When Fernhill’s 2.5 million RSUs vest, it issues 2.5 million shares and receives nothing. The $100 million already sitting in paid-in capital is relabelled as share capital. Total equity does not move, but it is now spread over more shares.' },
      { h3: 'Options are exercised' },
      { p: 'An option holder pays the exercise price, so cash comes in and equity rises by that amount. The receipt is a **financing cash inflow**. If 1.0 million Fernhill options are exercised at $40 when the share price is $60, the company collects $40 million. The employee gains $20 a share, and that gain is the existing shareholders’ loss: they sold something worth $60 for $40.' },
      { h3: 'Net settlement for tax' },
      { p: 'Employees usually owe income tax when RSUs vest. Many companies hold back part of the shares and pay the tax in cash on the employee’s behalf. This is **net share settlement**. In substance the company buys back some of the shares on the spot.' },
      { worked: { title: 'Worked example: net settlement of the RSUs', setup: 'The 2.5 million RSUs vest when the share price is $56, and tax of 40% is withheld. Work in millions.',
        steps: [
          'Value delivered: `2.5 × $56 = $140.0`',
          'Tax paid in cash by the company: `$140.0 × 40% = **$56.0**`',
          'Shares held back: `$56.0 ÷ $56 = 1.0`. Shares issued: `2.5 − 1.0 = **1.5**`',
          'Equity falls by the $56.0 paid out. The payment is a financing outflow under US GAAP'
        ],
        answer: 'Dilution is smaller, but the company has spent $56.0 million of real cash on staff pay, and it sits in financing, where many analysts never look.' } },
      { h3: 'Buybacks that only stand still' },
      { p: 'Companies often repurchase shares to cancel out the new ones. Suppose Fernhill takes in $40 million from the 1.0 million exercised options and buys 1.0 million shares back at $60, for $60 million. The share count is unchanged and $20 million of cash has gone. That net $20 million is the true cash cost of the award, and it appears only in the financing section.' },
      { table: { caption: 'Where each step appears', head: ['Step', 'Income statement', 'Total equity', 'Cash flow statement'], rows: [
        ['Expense during vesting', 'Expense', 'No net change before tax', 'Added back in operating'],
        ['RSUs vest', 'None', 'No change', 'None'],
        ['Tax withheld and paid', 'None', 'Falls', 'Financing outflow'],
        ['Options exercised', 'None', 'Rises by the exercise price', 'Financing inflow'],
        ['Offsetting buyback', 'None', 'Falls', 'Financing outflow']
      ] } },
      { eg: 'A baker pays staff in cake slices and then buys the slices back from them at the door so that the cake stays whole for the owners. The till is emptier, yet the wage bill says "no cash paid".' },
      { trap: 'A large buyback programme is not always a return of cash to shareholders. First take off the buybacks that merely offset employee shares. If the share count is flat after billions of repurchases, the money was largely pay.' },
      { key: 'Settlement never touches pre-tax profit, but tax withholding and offsetting buybacks turn share-based pay into real cash, reported under financing.' }
    ] },

    { id: 'share-tax', h: 'Taxes on share-based pay', los: [1], blocks: [
      { p: 'The tax rules and the accounting rules measure the same award at different times and at different values. The accounts expense the grant-date fair value, year by year. In many countries, the US included, the tax authority allows a deduction only when the award vests or is exercised, for the value the employee actually receives. Some countries limit or refuse the deduction, so check the local rule.' },
      { h3: 'During vesting: a deferred tax asset' },
      { p: 'Expense now with a tax deduction later is a deductible temporary difference, so it creates a **deferred tax asset (DTA)**, exactly as you learned for income taxes at Level I.' },
      { worked: { title: 'Worked example: Year 1 of the RSU grant with tax', setup: 'Fernhill’s Year 1 expense is $36.0 million and its tax rate is 25%.',
        steps: [
          'Deferred tax asset and tax benefit: `$36.0 × 25% = $9.0` million',
          'Net income falls by `$36.0 − $9.0 = **$27.0**` million',
          'Equity: retained earnings down $27.0 million, paid-in capital up $36.0 million, so total equity rises by $9.0 million, matched by the new asset',
          'Operating cash flow: `−$27.0 + $36.0 − $9.0 = $0` million (net income, add back the expense, take off the non-cash tax benefit)'
        ],
        answer: 'No cash has moved in any direction. By the end of Year 3 the asset has built up to 25% of $100.0 million, which is $25.0 million.' } },
      { h3: 'At settlement: excess benefit or shortfall' },
      { p: 'The real deduction depends on the share price on the day. If it is above the expense booked, the company saves more tax than it had recorded: an **excess tax benefit** (or windfall). If it is below, there is a **tax shortfall**.' },
      { worked: { title: 'Worked example: the RSUs vest at $56, and at $30', setup: 'Cumulative expense is $100.0 million and the deferred tax asset is $25.0 million. The tax rate is 25%. Work in millions.',
        steps: [
          'At $56: deduction `2.5 × $56 = $140.0`, tax saved `$140.0 × 25% = $35.0`',
          'Excess tax benefit: `$35.0 − $25.0 = **$10.0**`',
          'At $30: deduction `2.5 × $30 = $75.0`, tax saved `$75.0 × 25% = $18.75`',
          'Shortfall: `$25.0 − $18.75 = **$6.25**`'
        ],
        answer: 'A rising share price gives the company a bonus tax saving, and a falling one takes part of the recorded saving away.' } },
      { p: 'The two frameworks report that difference in different places. **US GAAP** puts the excess benefit or shortfall in income tax expense. **IFRS** puts the part of the tax benefit that exceeds the cumulative expense directly in equity, so profit is not flattered. IFRS also updates the deferred tax asset during vesting to reflect the current share price.' },
      { worked: { title: 'Worked example: what the excess benefit does to the tax rate', setup: 'In the vesting year Fernhill earns $360 million before tax. The excess tax benefit is $10.0 million.',
        steps: [
          'Normal tax: `$360 × 25% = $90` million',
          'US GAAP tax expense: `$90 − $10 = $80` million. Effective rate: `$80 ÷ $360 = **22.2%**`',
          'IFRS tax expense: $90 million. Effective rate: 25.0%'
        ],
        answer: 'US GAAP net income is $280 million and IFRS net income is $270 million, from the same business in the same year.' } },
      { tip: 'When a US company’s effective tax rate drops after a strong run in its share price, look for excess tax benefits in the tax note. Do not carry the lower rate into your forecast, because it depends on future share prices.' },
      { trap: 'The excess benefit goes to equity under IFRS and to the income statement under US GAAP. Swapping them is one of the easiest marks to lose.' },
      { key: 'Expense builds a deferred tax asset; at settlement the actual deduction creates an excess benefit or shortfall that US GAAP runs through tax expense and IFRS takes to equity when it is an excess.' }
    ] },

    { id: 'dilution', h: 'Dilution and the treasury stock method', los: [1, 2], blocks: [
      { p: 'Basic earnings per share divides profit by the shares that are outstanding now. **Diluted earnings per share** asks what would happen if awards already granted turned into shares. You met the **treasury stock method** at Level I. Here we add the piece that employee awards need: the expense that has not been recognised yet.' },
      { p: 'The method imagines that all awards become shares today, that the company receives certain **assumed proceeds**, and that it spends them buying back shares at the average market price for the period. Only the extra shares that cannot be bought back are added to the count.' },
      { formula: 'Assumed proceeds = Number of awards × (Exercise price + Average unrecognised expense per award)', name: 'Assumed proceeds for employee awards', where: 'For an RSU the exercise price is zero, so the proceeds are the unrecognised expense alone.' },
      { formula: 'Extra shares = Number of awards − Assumed proceeds ÷ Average share price', name: 'Treasury stock method' },
      { p: 'Why count unrecognised expense as proceeds? The company has not yet received the work that this expense stands for. Those future services are something the holder still has to pay for the share, just like an exercise price. As vesting nears, the unrecognised amount shrinks and dilution grows, until vested RSUs enter basic shares in full.' },
      { worked: { title: 'Worked example: Fernhill’s diluted EPS', setup: 'Net income is $300 million and weighted average basic shares are 100.0 million. The average share price is $50. Outstanding awards: 4.0 million options with an exercise price of $30 and average unrecognised expense of $5 each; 3.0 million unvested RSUs with average unrecognised expense of $20 each; and 2.0 million options with an exercise price of $65. Work in millions.',
        steps: [
          'Basic EPS: `$300 ÷ 100.0 = **$3.00**`',
          'Options at $30: proceeds `4.0 × ($30 + $5) = $140`, buying `$140 ÷ $50 = 2.8` shares. Extra shares `4.0 − 2.8 = 1.2`',
          'RSUs: proceeds `3.0 × ($0 + $20) = $60`, buying `$60 ÷ $50 = 1.2` shares. Extra shares `3.0 − 1.2 = 1.8`',
          'Options at $65: exercising above the market price makes no sense, and including them would raise EPS. They are **antidilutive**, so leave them out',
          'Diluted shares: `100.0 + 1.2 + 1.8 = 103.0`. Diluted EPS: `$300 ÷ 103.0 = **$2.91**`'
        ],
        answer: 'Awards already granted dilute EPS from $3.00 to $2.91, about 3%.' } },
      { h3: 'A higher share price means more dilution' },
      { worked: { title: 'Worked example: the same awards at an average price of $70', setup: 'Nothing changes except the average share price. To keep the focus on the first two groups, continue to leave the $65 options out here.',
        steps: [
          'Options at $30: `4.0 − $140 ÷ $70 = 2.0` million extra shares',
          'RSUs: `3.0 − $60 ÷ $70 = 2.14` million extra shares',
          'Together: `2.0 + 2.14 = **4.14**` million, against 3.0 million before'
        ],
        answer: 'The assumed proceeds now buy fewer shares. In practice the $65 options, once in the money, could add to dilution as well.' } },
      { p: 'So the disclosed diluted share count understates dilution in two ways. It leaves out awards that are out of the money today, and it says nothing about awards that will be granted in future years. The forecasting section deals with both.' },
      { trap: 'Do not forget the unrecognised expense in the proceeds. Using only the exercise price for unvested options, or treating every RSU as a full extra share, overstates diluted shares for EPS.' },
      { key: 'Extra shares = awards minus assumed proceeds ÷ average price, where proceeds include the exercise price plus unrecognised expense; dilution rises with the share price and antidilutive awards are left out.' }
    ] },

    { id: 'forecast-shares', h: 'Forecasting share-based expense and the share count', los: [2], blocks: [
      { p: 'A financial model needs two linked forecasts: the **expense**, which feeds profit and the cash flow add-back, and the **shares outstanding**, which turn total value into value per share. Forecast one without the other and the model contradicts itself: pay without dilution, or dilution without pay.' },
      { h3: 'Method 1: expense as a share of revenue' },
      { p: 'The usual approach projects the expense as a percentage of revenue, starting from history and comparing with peers. The ratio should normally **drift down as a company matures**. Young companies lean on share pay because cash is scarce and staff numbers grow quickly; mature ones have slower hiring and more cash. If you hold a young company’s ratio flat for ever, or let it fall to zero, you need a reason.' },
      { p: 'To get from expense to shares, divide by the expected average share price: that is roughly how many shares the pay represents. Then add them to the opening count and take off shares repurchased.' },
      { formula: 'Closing shares = Opening shares + Shares issued to employees − Shares repurchased', name: 'Share count roll-forward', where: 'Shares issued is about the share-based expense divided by the average share price. Shares repurchased is buyback spending divided by the average share price.' },
      { worked: { title: 'Worked example: a three-year forecast for Fernhill', setup: 'Revenue last year was $2,000 million, with share-based expense of $160 million, or 8.0%. You forecast revenue growth of 15%, 12% and 10%, and an expense ratio of 8.0%, 7.5% and 7.0%. The average share price is assumed to be $50.00, $55.00 and $60.50. Buybacks are $100 million a year. The opening count is 100.0 million shares.',
        steps: [
          'Year 1 revenue `$2,000 × 1.15 = $2,300`. Expense `$2,300 × 8.0% = **$184.0**`',
          'Year 1 shares issued: `$184.0 ÷ $50.00 = 3.68`. Repurchased: `$100 ÷ $50.00 = 2.00`',
          'Year 1 closing shares: `100.00 + 3.68 − 2.00 = **101.68**`',
          'Year 2 expense: `$2,576 × 7.5% = $193.2`. Closing shares: `101.68 + 3.51 − 1.82 = **103.37**`',
          'Year 3 expense: `$2,833.6 × 7.0% = $198.4`. Closing shares: `103.37 + 3.28 − 1.65 = **105.00**`'
        ],
        answer: 'Fernhill spends $300 million on buybacks over three years and the share count still rises by 5%. None of that money shrank the company’s share base; it only slowed the growth.' } },
      { table: { caption: 'The forecast in one view (millions, except per share)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '$2,300.0', '$2,576.0', '$2,833.6'],
        ['Expense ratio', '8.0%', '7.5%', '7.0%'],
        ['Share-based expense', '$184.0', '$193.2', '$198.4'],
        ['Average share price', '$50.00', '$55.00', '$60.50'],
        ['Shares issued', '3.68', '3.51', '3.28'],
        ['Shares repurchased', '2.00', '1.82', '1.65'],
        ['Closing shares', '101.68', '103.37', '105.00']
      ] } },
      { p: 'For basic EPS use the average of the opening and closing counts: in Year 1, `(100.00 + 101.68) ÷ 2 = 100.84` million. Diluted EPS adds the treasury stock effect of awards still unvested or unexercised.' },
      { p: 'This is an approximation. The shares that vest this year were granted in earlier years, often at lower prices, so after a strong run the true number issued is **higher** than expense divided by today’s price. If employees’ tax is withheld in shares, fewer shares appear but cash leaves through financing instead. Model one or the other, not neither.' },
      { h3: 'Method 2: build it up from the awards' },
      { p: 'Companies disclose the **unrecognised compensation cost** of existing awards and the period over which it will be recognised. That is expense already locked in, whatever happens to the share price. Add the cost of the awards you expect in each future year.' },
      { worked: { title: 'Worked example: a bottom-up expense forecast', setup: 'A company has $240 million of unrecognised cost, to be expensed as $120 million, $80 million and $40 million over the next three years. It is expected to grant awards worth $200 million, $220 million and $240 million at the start of each of those years, each expensed evenly over four years. Work in millions.',
        steps: [
          'Each new grant adds a quarter of its value a year: `$200 ÷ 4 = $50`, `$220 ÷ 4 = $55` and `$240 ÷ 4 = $60`',
          'Year 1: `$120 + $50 = **$170**`',
          'Year 2: `$80 + $50 + $55 = **$185**`',
          'Year 3: `$40 + $50 + $55 + $60 = **$205**`'
        ],
        answer: 'Expense rises even though the existing awards run off, because each year’s grant stacks on the ones before. It lags the grants by years.' } },
      { p: 'Use the second method to test the first. If your percentage of revenue gives an expense below the amount already locked in, the forecast is too low.' },
      { trap: 'The share price assumption must fit the rest of the model. A forecast price below today’s issues more shares for the same expense. That makes share pay most costly to owners exactly when the shares are cheap.' },
      { key: 'Forecast the expense (as a falling share of revenue or built up from awards), convert it to shares at the expected price, then roll the count forward with buybacks.' }
    ] },

    { id: 'share-value', h: 'Share-based pay in valuation', los: [2], blocks: [
      { p: 'The cash flow statement adds share-based pay back, because it is not a cash cost. Many analysts copy that add-back into free cash flow. For valuation this is a mistake unless something else makes up for it. The pay is **a real cost to the shareholders you are valuing the company for**. They pay it by giving up part of the company.' },
      { eg: 'Suppose a company paid its staff in cash, and the staff used the cash to buy new shares from the company. Net cash movement: zero. Would you say those people worked for free? Paying in shares is the same deal with the middle step left out.' },
      { p: 'There are two separate costs, and each needs its own treatment.' },
      { list: [
        '**Future awards** pay for future work. Treat the forecast expense like a cash cost: do not add it back to free cash flow.',
        '**Awards already outstanding** are a claim that others hold on today’s value. Reflect them by dividing equity value by a diluted share count, using the treasury stock method at your estimated value per share.'
      ] },
      { worked: { title: 'Worked example: Fernhill valued with share pay treated as a cost', setup: 'For next year you forecast operating profit of $520 million after $184 million of share-based expense. Tax is 25%, and investment beyond depreciation is $90 million. The cost of capital is 10% and long-run growth is 4%. Net cash is $200 million. There are 100.0 million shares, 3.0 million RSUs, 4.0 million options at $30 and 2.0 million options at $65. Work in millions.',
        steps: [
          'Free cash flow to the firm with no add-back: `$520 × (1 − 0.25) − $90 = **$300**`',
          'Value of the firm: `$300 ÷ (0.10 − 0.04) = $5,000`. Equity value: `$5,000 + $200 = $5,200`',
          'Let P be the value per share. The options at $30 are in the money, so treat them as exercised: they bring in `4.0 × $30 = $120` and create 4.0 shares. The $65 options are out of the money, so ignore them for now',
          '`P = ($5,200 + $120) ÷ (100.0 + 3.0 + 4.0) = $5,320 ÷ 107.0 = **$49.72**`',
          'Check with the treasury stock method: extra option shares `4.0 × (1 − $30 ÷ $49.72) = 1.59`. Then `$5,200 ÷ (100.0 + 3.0 + 1.59) = $49.72`',
          'The answer is above $30 and below $65, so the right options were included'
        ],
        answer: 'Each share is worth $49.72. Adding the exercise cash to value and all the option shares to the count gives the treasury stock answer without going round in circles.' } },
      { worked: { title: 'Worked example: the same company with the expense added back', setup: 'Another analyst adds the $184 million back to free cash flow and changes nothing else.',
        steps: [
          'Free cash flow: `$300 + $184 = $484` million. Firm value: `$484 ÷ 0.06 = $8,066.7` million',
          'Value per share: `($8,066.7 + $200 + $120) ÷ 107.0 = **$78.38**`',
          'Overstatement: `$78.38 ÷ $49.72 − 1 = **57.6%**`'
        ],
        answer: 'The add-back assumes that staff will accept 8% of revenue in shares every year for ever and that those shares cost nobody anything.' } },
      { fig: { type: 'bars', title: 'Value per Fernhill share under three treatments', unit: '$', dp: 2, items: [['Expense kept as a cost, diluted shares', 49.72], ['Expense kept as a cost, basic shares only', 52.00], ['Expense added back, diluted shares', 78.38]], note: 'Ignoring existing awards is a small error here. Adding back the cost of future awards is a large one.' } },
      { p: 'Using basic shares gives `$5,200 ÷ 100.0 = $52.00`, too high because it forgets the holders of existing awards. A fine point: some of the expense you forecast belongs to the RSUs already counted, namely their unrecognised cost. Counting all 3.0 million RSUs in full is therefore slightly cautious. Using the treasury stock method for them, with unrecognised expense as proceeds, removes that small overlap.' },
      { h3: 'The other consistent route' },
      { p: 'You may add the expense back if you also forecast **every future share issue** and give the new holders their part of the value. This means dividing by the larger share count of the future rather than today’s. It is correct but fiddly, and many who start down this path forget the second half. The rule to remember is simple: count the cost once, either in the cash flow or in the share count.' },
      { h3: 'Multiples have the same problem' },
      { p: 'Companies often report **adjusted EBITDA**, which leaves out share-based expense. Last year Fernhill had EBITDA of $480 million after the expense of $160 million. With an enterprise value of $5,000 million, EV/EBITDA is `$5,000 ÷ $480 = 10.4` times. On adjusted EBITDA it is `$5,000 ÷ $640 = 7.8` times. Compare that 7.8 with a rival that pays in cash, and Fernhill looks cheap for no reason but its pay mix.' },
      { trap: '"Non-cash" does not mean "no cost". Depreciation is added back because the cash was spent earlier and capital spending is deducted separately. For share pay there is no separate deduction, unless you make one.' },
      { key: 'Leave forecast share-based expense in free cash flow as a cost, and use diluted shares for awards already granted; adding the expense back without counting future dilution overstates value.' }
    ] },

    { id: 'dc-db', h: 'Post-employment benefits: defined contribution against defined benefit', los: [0, 3], blocks: [
      { p: '**Post-employment benefits** are earned while working and paid after leaving: pensions, and in some countries health care and life insurance for retired staff. Everything in the accounting depends on one question. Who bears the risk if the money turns out not to be enough?' },
      { def: ['Defined contribution (DC) plan', 'The employer pays an agreed amount into the employee’s own account and owes nothing more. The pension will be whatever the account grows to.'] },
      { def: ['Defined benefit (DB) plan', 'The employer promises the pension itself, usually by a formula based on salary and years of service. The employer must find the money, whatever the investments do.'] },
      { fig: { type: 'sides', title: 'Two kinds of pension promise', left: ['Defined contribution', ['The payment in is fixed', 'The pension is uncertain', 'Employee bears investment and longevity risk', 'Employer’s duty ends with each payment']], right: ['Defined benefit', ['The pension is fixed by a formula', 'The payments in are uncertain', 'Employer bears investment and longevity risk', 'Employer’s duty lasts as long as the pensioner']] } },
      { eg: 'With a DC plan your employer hands you grocery money each week. With a DB plan your employer promises you dinner every night for the rest of your life, and has to worry about food prices and how long you will live.' },
      { h3: 'Accounting for a DC plan' },
      { p: 'This is as simple as salary. The contribution due for the year is the expense. A liability arises only if part of it is unpaid at year end. There is no obligation to measure and nothing to estimate.' },
      { worked: { title: 'Worked example: a DC plan', setup: 'Calder Rail, the company for the second half of this chapter, pays 8% of a payroll of £900 million into a DC plan. By year end it has paid £66 million.',
        steps: [
          'Pension expense: `£900 × 8% = **£72**` million',
          'Accrued liability: `£72 − £66 = **£6**` million',
          'Operating cash flow includes the £66 million paid'
        ],
        answer: 'The income statement shows £72 million, the balance sheet £6 million, and the story ends there.' } },
      { h3: 'What makes a DB plan hard' },
      { p: 'A DB employer owes a stream of payments that starts years from now and lasts for lives of unknown length, based on salaries not yet known. It usually sets money aside in a separate legal fund, the **pension trust**, whose investments are the **plan assets**. The company’s balance sheet shows only the net position: the obligation minus the assets.' },
      { table: { caption: 'What appears in the employer’s accounts', head: ['', 'DC plan', 'DB plan'], rows: [
        ['Expense', 'Contribution due', 'Several parts, based on estimates'],
        ['Balance sheet', 'Only unpaid contributions', 'Net pension liability or asset'],
        ['Operating cash flow', 'Contributions paid', 'Contributions paid'],
        ['Actuarial estimates', 'None', 'Many'],
        ['Risk left with employer', 'None', 'Investment, interest rate, longevity, salary']
      ] } },
      { p: 'Payments to pensioners come out of the trust, so they do not pass through the company’s cash flow statement when a plan is funded. The company’s own cash flow is its **contribution** to the trust. Some DB plans, common in parts of Europe, have no trust at all. They are **unfunded**, and the company pays pensions directly.' },
      { trap: 'Contributions to a DB plan are not the expense. The expense measures what employees earned and how the net obligation changed; contributions are how the company chooses, or is made, to finance it.' },
      { key: 'In a DC plan the contribution is the whole expense and the employee bears the risk; in a DB plan the employer owes the pension itself, so it must estimate a net obligation and carry the risk.' }
    ] },

    { id: 'unit-credit', h: 'Building up the pension obligation year by year', los: [3], blocks: [
      { p: 'How do you put a number on a promise that is half earned and thirty years away? The method, required by both frameworks for salary-linked plans, is the **projected unit credit method**. Each year of work earns one more "unit" of pension. The obligation today is the present value of the units earned so far, using the salary expected at retirement.' },
      { def: ['Pension obligation', 'The present value of the benefits employees have earned to date, including expected future salary rises. IFRS calls it the present value of the defined benefit obligation (PVDBO). US GAAP calls it the projected benefit obligation (PBO).'] },
      { p: 'US disclosures also show the **accumulated benefit obligation (ABO)**, which uses today’s salaries and ignores future rises. It is therefore the same as or smaller than the PBO. The balance sheet uses the PBO.' },
      { p: 'We will build the obligation for a single employee, Mara. Then the totals for a whole company will make sense, because they are only thousands of Maras added together.' },
      { worked: { title: 'Worked example, step 1: what will Mara be paid?', setup: 'Mara joins at a salary of £50,000 and will work for exactly five years. Pay rises 4% a year. The plan pays a yearly pension of 1.5% of final salary for each year worked. She is expected to receive it for 20 years, the first payment coming one year after she retires. The discount rate is 6%.',
        steps: [
          'Final salary, in Year 5, after four rises: `£50,000 × 1.04⁴ = £58,492.93`',
          'Pension earned by one year of work: `1.5% × £58,492.93 = £877.39` a year in retirement. This is one unit',
          'After five years: `5 × £877.39 = £4,386.97` a year (from unrounded figures)',
          'Value at retirement of 1 a year for 20 years at 6%: `(1 − 1.06^(−20)) ÷ 0.06 = 11.469921`',
          'Value at retirement of one unit: `£877.39 × 11.469921 = **£10,063.64**` (from unrounded figures)',
          'Value at retirement of all five: `5 × £10,063.64 = **£50,318.20**`'
        ],
        answer: 'By the day Mara retires, the plan must hold £50,318.20 to pay her. The question is how to spread that cost over her five years of work.' } },
      { p: 'Each year of work adds one unit, worth £10,063.64 at retirement. Its value **today** is lower, because retirement is some years off. That present value is the **current service cost**: the new pension earned by this year’s work.' },
      { formula: 'Service cost_t = Unit value at retirement ÷ (1 + r)^(N − t)', name: 'Current service cost in year t', vars: [['r', 'discount rate'], ['N', 'total years of service'], ['t', 'the year just worked']], where: 'It is measured at the end of year t, when N − t years remain to retirement.' },
      { p: 'The obligation also grows because time passes. Last year’s balance is now one year closer to being paid, so the discount unwinds at rate r. This is the **interest cost**: opening obligation times the discount rate.' },
      { worked: { title: 'Worked example, step 2: Mara’s first three years', setup: 'Use the unit value of £10,063.64 and a 6% rate.',
        steps: [
          'Year 1 service cost: `£10,063.64 ÷ 1.06⁴ = £7,971.34`. There is no opening balance, so the closing obligation is £7,971.34',
          'Year 2 interest: `£7,971.34 × 6% = £478.28`. Service cost: `£10,063.64 ÷ 1.06³ = £8,449.63`',
          'Year 2 closing: `£7,971.34 + £478.28 + £8,449.63 = **£16,899.25**`',
          'Year 3 interest: `£16,899.25 × 6% = £1,013.96`. Service cost: `£10,063.64 ÷ 1.06² = £8,956.60`',
          'Year 3 closing: `£16,899.25 + £1,013.96 + £8,956.60 = **£26,869.81**`',
          'Check Year 3 directly: three units, two years from retirement: `3 × £10,063.64 ÷ 1.06² = £26,869.81`'
        ],
        answer: 'The two routes agree. The obligation is always the units earned so far, discounted from retirement to today.' } },
      { table: { caption: 'Mara’s obligation from first day to retirement (£)', head: ['Year', 'Opening', 'Interest at 6%', 'Service cost', 'Closing'], rows: [
        ['1', '0', '0', '7,971.34', '7,971.34'],
        ['2', '7,971.34', '478.28', '8,449.63', '16,899.25'],
        ['3', '16,899.25', '1,013.96', '8,956.60', '26,869.81'],
        ['4', '26,869.81', '1,612.19', '9,494.00', '37,976.00'],
        ['5', '37,976.00', '2,278.56', '10,063.64', '50,318.20']
      ] } },
      { p: 'Two patterns are worth seeing. Service cost rises each year even though the unit is constant, because each new unit has less time to be discounted. And interest becomes a bigger part of the cost as the balance grows. Of the £50,318.20, service cost supplies £44,935.21 and interest £5,382.99.' },
      { trap: 'Use the final expected salary, not today’s, from the very first year. The method is called "projected" for that reason. Leaving out salary growth gives the ABO, not the obligation on the balance sheet.' },
      { key: 'Each year of service earns one unit of pension at projected final salary; its present value is the service cost, the unwinding of the discount is the interest cost, and together they build the obligation.' }
    ] },

    { id: 'assumptions', h: 'The actuarial assumptions and which way each one pushes', los: [3, 4], blocks: [
      { p: 'Mara’s number rested on five guesses: the discount rate, her pay rises, how long she stays, how long she lives, and the plan formula itself. Actuaries make these estimates, but management approves them. Small changes move the obligation a lot, because the payments are so far away.' },
      { list: [
        '**Discount rate.** Based on yields of high-quality corporate bonds in the same currency and with a similar maturity to the pension payments. Where no deep market in such bonds exists, IFRS uses government bond yields. It is not the return expected on plan assets.',
        '**Rate of pay growth.** Higher pay growth raises final salary and therefore every unit. It matters only for plans linked to final or average salary.',
        '**Turnover.** People who leave before their benefits vest get nothing, so higher expected turnover lowers the obligation.',
        '**Mortality.** Longer lives mean more payments. This is called **longevity risk**, and history has mostly surprised plans in the expensive direction.',
        '**Pension increases.** If pensions rise with inflation, a higher inflation assumption raises the obligation.'
      ] },
      { p: 'Now test Mara’s obligation at the end of Year 3, which was £26,869.81. Change one assumption at a time from that date and calculate again.' },
      { worked: { title: 'Worked example: a one-point fall in the discount rate', setup: 'At the end of Year 3 the discount rate falls from 6% to 5%. The unit is still £877.39 a year for 20 years. Three units are earned and two years remain.',
        steps: [
          'Annuity factor at 5%: `(1 − 1.05^(−20)) ÷ 0.05 = 12.462210`',
          'Value at retirement of three units: `3 × £877.39 × 12.462210 = £32,802.80` (from unrounded figures)',
          'Discount two years: `£32,802.80 ÷ 1.05² = **£29,753.11**`',
          'Change: `£29,753.11 ÷ £26,869.81 − 1 = **10.7%**`'
        ],
        answer: 'Not one extra day has been worked and not one pound more is promised, yet the obligation is 10.7% larger. That jump is an **actuarial loss**.' } },
      { table: { caption: 'Mara’s obligation at the end of Year 3 under other assumptions', head: ['Change made at that date', 'Obligation (£)', 'Change'], rows: [
        ['Base case', '26,869.81', ''],
        ['Discount rate 5%', '29,753.11', '10.7%'],
        ['Discount rate 7%', '24,356.16', '−9.4%'],
        ['Pay growth 5% for the last two years', '27,389.02', '1.9%'],
        ['Pension paid for 23 years, not 20', '28,822.29', '7.3%'],
        ['5% chance that she leaves with nothing', '25,526.32', '−5.0%']
      ] } },
      { p: 'The fall in the obligation when the rate rises is smaller than the rise when the rate falls. This is the same convexity you know from bonds. A pension obligation really is a long bond that the company has issued to its staff, so it has a **duration**, often somewhere between 10 and 20 years.' },
      { formula: 'Change in obligation ≈ −Duration × Obligation × Change in discount rate', name: 'Quick estimate of discount rate risk' },
      { h3: 'What a lower discount rate does to the yearly cost' },
      { p: 'Two effects pull against each other. **Service cost rises**, because each new unit is discounted less. **Interest cost** is a lower rate times a bigger obligation, so it can go either way, but for most plans the lower rate wins and interest cost falls slightly. For the plan as a whole, a lower rate always raises the obligation and usually raises total cost for a plan with many active workers.' },
      { p: 'Suppose an obligation is 1,000 with duration 15 and the rate falls from 5% to 4%. The obligation becomes about `1,000 × (1 + 15 × 0.01) = 1,150`. Interest cost goes from `1,000 × 5% = 50` to `1,150 × 4% = 46`.' },
      { table: { caption: 'Direction of effects, all else equal', head: ['Assumption', 'Obligation', 'Service cost', 'Interest cost'], rows: [
        ['Higher discount rate', 'Lower', 'Lower', 'Usually higher'],
        ['Higher pay growth', 'Higher', 'Higher', 'Higher'],
        ['Higher turnover', 'Lower', 'Lower', 'Lower'],
        ['Longer lives', 'Higher', 'Higher', 'Higher']
      ] } },
      { p: 'US GAAP adds one more assumption, the **expected return on plan assets**. It affects profit, but it has no effect on the obligation or on the funded status. We will meet it in the US cost section.' },
      { trap: 'Do not say a higher discount rate raises the obligation because "interest is higher". The rate is used to discount. Higher rate, lower present value.' },
      { key: 'A lower discount rate, faster pay growth, longer lives and lower turnover all raise the obligation; the discount rate is the most powerful because pensions behave like very long bonds.' }
    ] },

    { id: 'roll-forward', h: 'The obligation, the plan assets and the funded status', los: [3], blocks: [
      { p: 'Now scale up to a company. Calder Rail has a funded DB plan covering thousands of employees. Its notes contain two reconciliations, one for the obligation and one for the plan assets. Each starts with the opening balance, lists what changed it, and ends with the closing balance. Learn these two tables and the whole subject falls into place.' },
      { h3: 'The obligation' },
      { list: [
        '**Current service cost**: the present value of benefits earned this year.',
        '**Interest cost**: the discount unwinding on the opening obligation.',
        '**Past service cost**: the change in the obligation when the company changes the plan for work **already done**, such as raising the formula for everyone. It is negative if benefits are cut.',
        '**Actuarial gains and losses**: changes in assumptions, plus differences between what was assumed and what happened. A loss makes the obligation bigger.',
        '**Benefits paid**: these reduce the obligation, because that part of the promise has been kept.'
      ] },
      { table: { caption: 'Calder Rail: obligation this year (£ million, 5% discount rate)', head: ['Item', 'Amount'], rows: [
        ['Opening obligation', '2,000'],
        ['Current service cost', '90'],
        ['Interest cost', '100'],
        ['Past service cost', '40'],
        ['Actuarial loss', '60'],
        ['Benefits paid', '−110'],
        ['Closing obligation', '2,180']
      ] } },
      { p: 'Interest is `£2,000 × 5% = £100` million. We assume that the plan change, contributions and benefits all happen on the last day of the year, so they attract no interest. If a question says a plan change took effect on the **first** day, add the past service cost to the opening obligation before you compute interest.' },
      { h3: 'The plan assets' },
      { p: 'Assets grow with the **actual return** earned by the investments and with **employer contributions**. They shrink when benefits are paid. Benefits paid appear in both tables with the same amount, so they never change the gap between the two.' },
      { table: { caption: 'Calder Rail: plan assets this year (£ million)', head: ['Item', 'Amount'], rows: [
        ['Opening plan assets', '1,700'],
        ['Actual return', '125'],
        ['Employer contributions', '130'],
        ['Benefits paid', '−110'],
        ['Closing plan assets', '1,845']
      ] } },
      { h3: 'The balance sheet shows the difference' },
      { formula: 'Funded status = Fair value of plan assets − Pension obligation', name: 'Funded status', where: 'Negative means underfunded, and the balance sheet shows a net pension liability. Positive means overfunded, and it shows a net pension asset.' },
      { worked: { title: 'Worked example: Calder’s funded status', setup: 'Use the opening and closing balances in the two tables. Work in £ millions.',
        steps: [
          'Opening: `£1,700 − £2,000 = −£300`, a net pension liability of £300 million',
          'Closing: `£1,845 − £2,180 = **−£335**`, a net pension liability of £335 million',
          'Funded ratio at the close: `£1,845 ÷ £2,180 = **84.6%**`'
        ],
        answer: 'Calder put in £130 million and still ended the year £35 million further behind.' } },
      { p: 'IFRS and US GAAP agree on this: the balance sheet carries the funded status, whatever the income statement says. One refinement for overfunded plans under IFRS is the **asset ceiling**. A surplus can be shown as an asset only up to the present value of the benefit the company can get from it, through refunds or lower future contributions. US GAAP has no such limit.' },
      { h3: 'How sensitive is it?' },
      { p: 'Suppose Calder’s obligation has a duration of 15. A fall of half a point in the discount rate adds about `15 × 0.005 × £2,180 = £163.5` million. If the assets did not move, the deficit would grow from £335 million to £498.5 million, almost 50% more. The deficit is a small gap between two large numbers, so it is far more volatile than either.' },
      { eg: 'If you owe 2,180 and own 1,845, a 7.5% rise in what you owe does not feel like 7.5%. It lands entirely on the gap. A homeowner with a big mortgage knows the same feeling when house prices slip.' },
      { trap: 'Benefits paid do not change funded status, and in a funded plan they do not use the company’s cash. Contributions do both: they improve funded status and use cash.' },
      { key: 'Closing obligation = opening + service + interest + past service + actuarial losses − benefits; closing assets = opening + actual return + contributions − benefits; the balance sheet shows the gap.' }
    ] },

    { id: 'economic-ifrs', h: 'Total pension cost, and how IFRS splits it', los: [3], blocks: [
      { p: 'What did the plan really cost Calder this year? Start from the balance sheet, where no judgement about presentation gets in the way. The net liability rose by £35 million even though Calder paid in £130 million. So the plan must have cost the sum of the two.' },
      { formula: 'Total pension cost = Employer contributions − (Closing funded status − Opening funded status)', name: 'Total periodic pension cost, from the balance sheet' },
      { formula: 'Total pension cost = Service cost + Past service cost + Interest cost + Actuarial losses − Actual return on assets', name: 'Total periodic pension cost, from its parts', where: 'Actuarial gains are subtracted. Also called the economic pension cost.' },
      { worked: { title: 'Worked example: Calder’s total pension cost two ways', setup: 'Use the two reconciliations from the previous section. Work in £ millions.',
        steps: [
          'From the balance sheet: `£130 − (−£335 − (−£300)) = £130 + £35 = **£165**`',
          'From the parts: `£90 + £40 + £100 + £60 − £125 = **£165**`'
        ],
        answer: 'The full economic cost is £165 million. It is the same under every accounting framework. What differs is how much goes through profit and how much through **other comprehensive income (OCI)**.' } },
      { h3: 'IFRS: three parts' },
      { p: '**Part 1, service cost, goes to profit.** It includes current service cost and past service cost, both recognised at once. There is no spreading of a plan change.' },
      { p: '**Part 2, net interest, goes to profit.** Multiply the opening net liability by the discount rate. This single figure combines interest cost on the obligation with an assumed income on the assets, and both use the **same rate**. If the plan has a surplus, net interest is income.' },
      { formula: 'Net interest expense = Discount rate × (Opening obligation − Opening plan assets)', name: 'Net interest under IFRS' },
      { p: '**Part 3, remeasurements, goes to OCI.** It holds actuarial gains and losses, plus the difference between the actual return on assets and the return already assumed in net interest. Remeasurements are **never recycled** to profit later. They may only be moved within equity.' },
      { worked: { title: 'Worked example: Calder under IFRS', setup: 'Discount rate 5%, opening obligation £2,000 million, opening assets £1,700 million. Work in £ millions.',
        steps: [
          'Service cost: `£90 + £40 = £130`',
          'Net interest: `5% × (£2,000 − £1,700) = £15`. This is interest cost of £100 less assumed asset income of `£1,700 × 5% = £85`',
          'Cost in profit: `£130 + £15 = **£145**`',
          'Remeasurement of the obligation: actuarial loss of £60',
          'Remeasurement of the assets: actual return above the assumed return, `£125 − £85 = £40`, a gain',
          'Net remeasurement loss in OCI: `£60 − £40 = **£20**`',
          'Check: `£145 + £20 = £165`, the total cost'
        ],
        answer: 'Profit bears £145 million and OCI £20 million. The net liability on the balance sheet rises from £300 million by £165 million and falls by £130 million, to £335 million.' } },
      { p: 'Notice what IFRS takes out of management’s hands. It assumes that plan assets earn the discount rate, whatever they are invested in. Moving the fund from bonds to shares cannot lift reported profit. IFRS does leave open where in the income statement the parts are shown, so net interest may sit with operating costs at one company and with finance costs at another.' },
      { tip: 'The balance sheet route is the fastest way to total cost in a question, and a perfect check on the parts. If they disagree, look first for a sign error on the actuarial gain or loss.' },
      { trap: 'Under IFRS the net interest uses the discount rate on the net liability. If a question about an IFRS company gives you an "expected return on plan assets", it is a distraction.' },
      { key: 'Total cost = contributions minus the improvement in funded status; IFRS puts service cost and net interest in profit and all remeasurements in OCI, where they stay.' }
    ] },

    { id: 'usgaap-cost', h: 'Pension cost under US GAAP, line by line, with the corridor', los: [3], blocks: [
      { p: 'US GAAP reaches the same balance sheet and the same total cost. It differs in smoothing. Items that IFRS recognises at once, or leaves in OCI for good, are parked by US GAAP in accumulated OCI and fed into profit little by little. This is called **amortisation**, or recycling.' },
      { h3: 'The five lines' },
      { list: [
        '**Service cost.** Current service cost only. It goes to profit, alongside other pay costs.',
        '**Interest cost.** Opening obligation times the discount rate. Profit.',
        '**Expected return on plan assets.** Opening assets (some companies use a smoothed value) times management’s **long-run expected return**. It reduces the cost. The gap between actual and expected return goes to OCI.',
        '**Amortisation of past service cost** (US GAAP says prior service cost). The whole amount first goes to OCI, then moves to profit over the average remaining service lives of the employees affected.',
        '**Amortisation of actuarial gains and losses.** They go to OCI, then partly to profit under the **corridor** rule.'
      ] },
      { h3: 'The corridor' },
      { p: 'Actuarial gains and losses tend to cancel out over the years, so US GAAP ignores them while they are small. The accumulated net gain or loss at the **start** of the year is compared with 10% of the larger of the opening obligation and opening plan assets. Only the part beyond that band is amortised, over the average remaining service life of the employees.' },
      { formula: 'Amortisation = max(0, Net loss − 10% × max(Obligation, Plan assets)) ÷ Remaining service life', name: 'Corridor amortisation (minimum)', where: 'All balances are at the beginning of the year. The same rule applies to a net gain, which reduces the cost.' },
      { p: 'The corridor sets a minimum. A company may choose a faster method, including taking all gains and losses to profit at once, if it does so consistently.' },
      { worked: { title: 'Worked example: Calder’s amortisation this year', setup: 'Suppose Calder reports under US GAAP. At the start of the year accumulated OCI holds a net actuarial loss of £320 million and past service cost of £30 million. Remaining service life is 12 years for the plan, and 10 years for the past service cost. Work in £ millions.',
        steps: [
          'Corridor: `10% × max(£2,000, £1,700) = £200`',
          'Excess: `£320 − £200 = £120`',
          'Amortisation of the actuarial loss: `£120 ÷ 12 = **£10**`',
          'Amortisation of past service cost: `£30 ÷ 10 = **£3**`. The new £40 of past service cost arose on the last day, so its amortisation starts next year'
        ],
        answer: 'Of £350 million of old costs waiting in equity, £13 million reaches profit this year.' } },
      { worked: { title: 'Worked example: Calder’s cost under US GAAP', setup: 'The expected return on plan assets is 6%. Work in £ millions.',
        steps: [
          'Expected return: `£1,700 × 6% = £102`',
          'Cost in profit: `£90 + £100 − £102 + £3 + £10 = **£101**`',
          'OCI, new items: actuarial loss £60, return above expected `£125 − £102 = £23` (a gain), new past service cost £40. Net loss `£60 − £23 + £40 = £77`',
          'OCI, amounts moved out to profit: `£3 + £10 = £13`',
          'Net OCI loss: `£77 − £13 = **£64**`',
          'Check: `£101 + £64 = £165`, the total cost'
        ],
        answer: 'Profit bears only £101 million, against £145 million under IFRS, for the same plan in the same year.' } },
      { fig: { type: 'bars', title: 'One year of Calder’s plan, measured four ways (£ million)', unit: '', items: [['Total (economic) cost', 165], ['Cash contributions', 130], ['Cost in profit, IFRS', 145], ['Cost in profit, US GAAP', 101]], note: 'The rest of the £165 million goes through OCI: £20 million under IFRS and £64 million under US GAAP.' } },
      { worked: { title: 'Worked example: next year’s corridor test', setup: 'Update the balances to the end of the year. Work in £ millions.',
        steps: [
          'Net actuarial loss: `£320 + £60 − £23 − £10 = £347`',
          'Corridor: `10% × max(£2,180, £1,845) = £218`',
          'Excess: `£347 − £218 = £129`. Amortisation: `£129 ÷ 12 = **£10.75**`'
        ],
        answer: 'The loss is worked off slowly. If interest rates rose and created gains, the balance could fall inside the corridor and the amortisation would stop.' } },
      { h3: 'Side by side' },
      { table: { caption: 'Where each part of the cost goes', head: ['Part', 'IFRS', 'US GAAP'], rows: [
        ['Current service cost', 'Profit', 'Profit, in operating costs'],
        ['Past service cost', 'Profit, at once', 'OCI, then amortised to profit'],
        ['Interest', 'Profit, as net interest at the discount rate', 'Profit, interest cost on the obligation'],
        ['Return on assets', 'Assumed at the discount rate, inside net interest', 'Assumed at the expected return'],
        ['Return above or below the assumed one', 'OCI, never recycled', 'OCI, then amortised with actuarial items'],
        ['Actuarial gains and losses', 'OCI, never recycled', 'OCI, then amortised (corridor), or profit at once'],
        ['Presentation', 'Company’s choice, disclosed', 'Service cost in operating; the rest outside operating profit']
      ] } },
      { h3: 'The assumption with a direct line to profit' },
      { p: 'Raise the expected return from 6% to 7% and Calder’s US cost falls by `£1,700 × 1% = £17` million. The plan is no healthier: actual returns, funded status and total cost are all unchanged. The £17 million simply moves to OCI. A company with a high expected return needs an asset mix with enough risk to justify it.' },
      { trap: 'Use **opening** balances for the corridor, and the **larger** of obligation and assets. Exam tables show both opening and closing figures side by side to test exactly this.' },
      { key: 'US GAAP profit bears service cost + interest cost − expected return + amortisation of past service cost and of actuarial losses outside the 10% corridor; everything else waits in OCI.' }
    ] },

    { id: 'opeb-notes', h: 'Retiree health plans, and reading the pension note', los: [3, 4], blocks: [
      { h3: 'Other post-employment benefits' },
      { p: 'Some employers promise health care or life insurance to retired staff. These **other post-employment benefits (OPEB)** are almost always defined benefit promises, and the accounting is the same: an obligation, plan assets if there are any, service cost, interest, and actuarial items.' },
      { p: 'Three things differ. The estimates include the **growth of health care costs**, usually a high rate now that drifts down to a long-run level. Most plans are **unfunded**, because the law often does not require funding and tax rules may not favour it. So the whole obligation sits on the balance sheet, and the company’s cash cost is simply the bills it pays each year. And the company may have more freedom to change the promise than it has with a pension.' },
      { worked: { title: 'Worked example: a health cost surprise', setup: 'Calder also has an unfunded retiree health plan with an obligation of £150 million. The notes say that health costs growing one point faster each year would add 12% to it.',
        steps: [
          'Added obligation: `£150 × 12% = **£18**` million',
          'With no plan assets, funded status moves from −£150 million to −£168 million',
          'The £18 million is an actuarial loss: OCI under both frameworks, unless a US company takes such items straight to profit'
        ],
        answer: 'A one-point change in a single forecast adds £18 million of debt-like liability with no new promise made.' } },
      { h3: 'Reading the note: what to look for' },
      { p: 'The pension note gives the two reconciliations, the cost by component, the assumptions, the asset mix, sensitivities, and expected contributions and benefit payments. Compare the assumptions **with rivals in the same country and with the company’s own past**, and ask whether they fit together.' },
      { list: [
        '**Discount rate above peers.** Obligation and service cost are understated. Differences in the length of the promises can justify a little of it.',
        '**Pay growth below peers.** Again a lower obligation. Pay growth and the discount rate both contain expected inflation, so they should tell the same story.',
        '**Expected return above what the asset mix supports** (US GAAP). Profit is flattered.',
        '**Mortality tables that are out of date.** The obligation is understated, and a loss will come later.',
        '**Several assumptions changed at once, all in the helpful direction.** Treat it as a warning about reporting quality.'
      ] },
      { table: { caption: 'Two rivals with similar workforces', head: ['Assumption', 'Calder', 'Rival', 'Effect at Calder'], rows: [
        ['Discount rate', '5.0%', '4.5%', 'Lower obligation'],
        ['Pay growth', '3.0%', '3.0%', 'None'],
        ['Expected return (if US GAAP)', '6.0%', '5.5%', 'Lower cost in profit'],
        ['Share of assets in equities', '60%', '60%', 'No support for a higher return']
      ] } },
      { p: 'Here Calder is the more aggressive reporter on two counts. To compare the two fairly, put Calder on the rival’s discount rate. With a duration of 15, that adds about £163.5 million to its obligation, as we computed earlier. The sensitivity table in the note lets you do the same for a real company.' },
      { eg: 'Two neighbours describe their savings gap. One assumes very high investment returns and a short retirement, the other is cautious. Before you say who is better prepared, give them the same assumptions.' },
      { trap: 'A higher expected return never changes the obligation or the funded status. If an answer choice says it does, it is wrong.' },
      { key: 'Retiree health plans follow pension accounting but are mostly unfunded and hinge on health cost growth; when comparing companies, restate them to the same assumptions before judging anything.' }
    ] },

    { id: 'adjustments', h: 'Analyst adjustments: income statement and cash flow', los: [4], blocks: [
      { p: 'Reported numbers mix three different things inside pension cost. **Service cost** is pay for work. **Interest cost** is the price of owing money to employees. **Return on plan assets** is investment income. An analyst puts each where it belongs: operating, financing and investing.' },
      { h3: 'Step 1: rebuild the income statement' },
      { p: 'Take the whole pension charge out of operating profit, then put back only the service cost. Interest cost joins the company’s other interest expense. The **actual** return on plan assets, not the expected or assumed one, joins investment income.' },
      { worked: { title: 'Worked example: Calder’s income statement, reclassified', setup: 'Calder reports under IFRS and puts its whole £145 million pension charge in operating costs. Operating profit is £400 million and interest expense on borrowings is £80 million. Work in £ millions.',
        steps: [
          'Operating profit before any pension charge: `£400 + £145 = £545`',
          'Deduct current service cost only: `£545 − £90 = **£455**`',
          'Show the £40 of past service cost on its own line. It is a real cost of this year’s plan change, but not one that recurs',
          'Interest expense: `£80 + £100 = **£180**`',
          'Investment income: the actual return of **£125**',
          'Profit before tax: `£455 − £40 − £180 + £125 = **£360**`'
        ],
        answer: 'Operating profit is £455 million rather than £400 million. The running of the railway is healthier than reported, while its financing burden is heavier.' } },
      { table: { caption: 'Same company, same year, three income statements (£ million)', head: ['', 'IFRS as reported', 'US GAAP', 'Analyst'], rows: [
        ['Operating profit', '400', '455', '455'],
        ['Past service cost', 'in operating', 'in OCI', '−40'],
        ['Interest and other pension items', '−80', '−91', '−180'],
        ['Return on plan assets', 'in operating', 'in line above', '125'],
        ['Profit before tax', '320', '364', '360']
      ] } },
      { p: 'Under US GAAP the items other than service cost come to `£100 − £102 + £3 + £10 = £11` million, so the line shows `£80 + £11 = £91` million. The analyst’s £360 million leaves out only the £60 million actuarial loss: `£90 + £40 + £100 − £125 = £105` million is charged, out of the total of £165 million. Using the actual return makes profit more volatile, so for a forecast you would replace it with a normal return.' },
      { p: 'Ratios change too. Interest cover falls from `£400 ÷ £80 = 5.0` times to `£455 ÷ £180 = 2.5` times. Adding the net pension liability of £335 million to debt of £1,200 million, with equity of £1,500 million, lifts debt to equity from 0.80 to `(£1,200 + £335) ÷ £1,500 = 1.02`.' },
      { h3: 'Step 2: adjust the cash flow' },
      { p: 'The contribution is what Calder paid. The total pension cost of £165 million is what the plan cost. When a company pays in **less** than the total cost, it has in effect borrowed the difference from its employees. When it pays in **more**, it has repaid some of that borrowing. Borrowing and repaying are financing, not operating.' },
      { formula: 'Adjusted operating cash flow = Reported operating cash flow + (Contributions − Total pension cost) × (1 − Tax rate)', name: 'Pension adjustment to operating cash flow', where: 'The opposite amount goes to financing cash flow. Total cash flow does not change.' },
      { worked: { title: 'Worked example: Calder’s operating cash flow', setup: 'Reported operating cash flow is £600 million and the tax rate is 25%. Work in £ millions.',
        steps: [
          'Contributions less total cost: `£130 − £165 = −£35`. Calder paid too little, so it borrowed £35 before tax',
          'After tax: `−£35 × (1 − 0.25) = −£26.25`',
          'Adjusted operating cash flow: `£600 − £26.25 = **£573.75**`. Financing cash flow rises by £26.25',
          'If contributions had been £205 instead: `£205 − £165 = £40`, or `£40 × 0.75 = £30` after tax. That is a repayment of principal, so operating cash flow would be raised to `£600 + £30 = £630`'
        ],
        answer: 'A company can lift operating cash flow for years by underpaying into its plan. This adjustment takes the benefit away.' } },
      { p: 'Make the cash flow adjustment when the difference is large. For most companies in most years it is small, and the balance sheet already tells you that the liability exists.' },
      { trap: 'Get the direction right with the borrowing story. Paid less than the cost: borrowing, so take it out of operating cash flow. Paid more than the cost: repaying debt, so add it back to operating cash flow.' },
      { key: 'Keep only service cost in operating profit, move interest cost to financing and actual return to investment income, and treat the after-tax gap between contributions and total cost as borrowing or repayment.' }
    ] },

    { id: 'pension-value', h: 'Modelling and valuing a company with a pension plan', los: [4], blocks: [
      { p: 'A valuation has to answer two questions, just as it did for share-based pay. What will **future** work cost? That belongs in free cash flow. What is **already owed**? That is a claim on today’s value, like debt.' },
      { h3: 'Forecasting the plan' },
      { list: [
        '**Service cost**: grow it with payroll, as a steady percentage. If the plan is closed to new staff, let it shrink.',
        '**Net interest**: discount rate times the opening net liability (IFRS). For US GAAP, forecast interest cost and expected return separately.',
        '**Remeasurements**: forecast zero. No one can predict actuarial gains, and good and bad surprises are equally likely if the assumptions are fair.',
        '**Past service cost**: zero, unless a plan change has been announced.',
        '**Contributions**: use the company’s guidance and any funding rules that apply. This is the only line that uses cash.'
      ] },
      { worked: { title: 'Worked example: Calder’s plan next year (IFRS)', setup: 'Payroll of £900 million grows by 4%. Service cost stays at 10% of payroll. The discount rate is 5%, the opening net liability is £335 million, and management plans to contribute £145 million. Work in £ millions.',
        steps: [
          'Payroll: `£900 × 1.04 = £936`. Service cost: `£936 × 10% = **£93.6**`',
          'Net interest: `£335 × 5% = **£16.75**`',
          'Cost in profit: `£93.6 + £16.75 = **£110.35**`',
          'Closing net liability: `£335 + £110.35 − £145 = **£300.35**`',
          'Cash flow: add back the £110.35 cost and deduct the £145 paid, a net `−£34.65`, which matches the fall in the liability'
        ],
        answer: 'The three statements tie together: profit bears £110.35 million, cash £145 million, and the liability falls by £34.65 million.' } },
      { h3: 'From firm value to equity value' },
      { p: 'Deduct the net pension liability from firm value along with other debt. Future contributions to fill the gap are usually tax deductible, so its true weight on shareholders is the **after-tax** amount, provided the company will have enough taxable profit to use the deduction. Do the same with unfunded health plans.' },
      { formula: 'Equity value = Firm value − Debt + Cash − Net pension liability × (1 − Tax rate)', name: 'Equity value with an underfunded plan' },
      { worked: { title: 'Worked example: Calder’s value per share', setup: 'Your free cash flow model gives a firm value of £5,200 million. Debt is £1,200 million, cash £150 million, tax 25%, and there are 200 million shares. To keep the example simple, leave out the health plan. Work in £ millions.',
        steps: [
          'After-tax pension liability: `£335 × (1 − 0.25) = £251.25`',
          'Equity value: `£5,200 − £1,200 + £150 − £251.25 = £3,898.75`',
          'Per share: `£3,898.75 ÷ 200 = **£19.49**`',
          'If you forgot the plan: `£4,150 ÷ 200 = £20.75`'
        ],
        answer: 'The plan takes £1.26 off each share, about 6% of value.' } },
      { h3: 'Do not count it twice' },
      { p: 'The firm value must be built consistently. Free cash flow should carry **service cost** as an operating cost, and nothing else to do with pensions. If you also deduct the extra contributions that fill the deficit, or the net interest, you charge shareholders for the deficit in the cash flows **and** again when you subtract the liability. Think of those extra payments as loan repayments: they never belong in free cash flow to the firm.' },
      { fig: { type: 'flow', title: 'Where each pension item goes in a valuation', steps: [['Service cost', 'Operating cost inside free cash flow'], ['Net interest and top-up payments', 'Financing: leave out of free cash flow'], ['Net pension liability, after tax', 'Subtract with debt'], ['Equity value', 'Then divide by diluted shares']] } },
      { h3: 'Multiples' },
      { p: 'The same matching applies to EV/EBITDA. If enterprise value includes the pension liability, EBITDA must carry only service cost. If it does not, EBITDA should carry the interest too. Suppose Calder’s market value is £3,900 million and its depreciation and amortisation is £200 million.' },
      { worked: { title: 'Worked example: matching the top and bottom of EV/EBITDA', setup: 'Reported operating profit is £400 million, and £455 million with only service cost. Work in £ millions.',
        steps: [
          'Matched: enterprise value `£3,900 + £1,200 − £150 + £251.25 = £5,201.25`. EBITDA `£455 + £200 = £655`. Multiple: `£5,201.25 ÷ £655 = **7.9**` times',
          'As reported: `£4,950 ÷ (£400 + £200) = 8.3` times',
          'Mixed up: `£4,950 ÷ £655 = 7.6` times. The liability is ignored but its cost has been removed, so Calder looks cheaper than it is'
        ],
        answer: 'The first figure is the one to compare across companies with different plans.' } },
      { h3: 'Risk that the point estimate hides' },
      { p: 'Compare the **gross** obligation with the company’s value, not only the deficit. Calder’s £2,180 million obligation is 56% of its equity value. With 60% of plan assets in equities, a 20% fall in equity markets costs `£1,845 × 60% × 20% = £221.4` million, or £166 million after tax: 4.3% of equity value, and probably at a time when Calder’s own profits are weak.' },
      { p: 'Test the assumptions as well. At the rival’s 4.5% discount rate the liability becomes £498.5 million, and value per share falls to `(£4,150 − £498.5 × 0.75) ÷ 200 = £18.88`. A useful habit is to show the pension assumption as its own line in your sensitivity table. Companies with large plans may also transfer them to insurers or close them to new staff; both lower the risk, usually at a price.' },
      { eg: 'Buying a company with a pension plan is like buying a house with an elderly tenant who has the right to live there for life. You value the house, then take off what the promise will cost you, and you remember that people often live longer than expected.' },
      { trap: 'Subtract the **net** liability, not the gross obligation, because the plan assets are there to pay it. And use fair-value plan assets from the balance sheet date, not amounts from the income statement.' },
      { key: 'Service cost goes in free cash flow, the after-tax net pension liability comes off firm value like debt, and top-up contributions and interest stay out of the cash flows so nothing is counted twice.' }
    ] }
  ],
  recap: [
    'Every kind of pay is an expense of the period in which the work is done; what differs is when and how it is settled.',
    'Awards settled in shares are measured at grant-date fair value and spread over the vesting period; later share prices do not change the expense.',
    'The expense follows the number expected to vest, so forfeitures and missed non-market targets reverse it, while a missed market condition does not.',
    'Cash-settled awards are liabilities remeasured to fair value through profit until they are paid.',
    'Share-based expense leaves total equity unchanged before tax and is added back in operating cash flow; tax withholding and offsetting buybacks are its hidden cash cost, in financing.',
    'Excess tax benefits reduce income tax expense under US GAAP and go to equity under IFRS.',
    'The treasury stock method uses the exercise price plus the average unrecognised expense as assumed proceeds, and leaves out antidilutive awards.',
    'In valuation, keep forecast share-based expense as a cost and use diluted shares for awards already outstanding.',
    'A defined contribution plan costs the contribution; a defined benefit plan leaves the employer with the obligation and its risks.',
    'The pension obligation is the present value of benefits earned to date at projected salaries, built up by service cost and interest cost.',
    'The balance sheet shows funded status under both frameworks, and total pension cost is contributions minus the improvement in funded status.',
    'IFRS puts service cost and net interest in profit and never recycles remeasurements; US GAAP uses an expected return and amortises past service cost and actuarial losses beyond the 10% corridor.',
    'Analysts keep only service cost in operating profit, treat interest as financing, use the actual return as investment income, and treat a gap between contributions and total cost as borrowing or repayment.',
    'In a valuation, subtract the after-tax net pension liability and keep deficit payments out of free cash flow.'
  ],
  formulas: [
    ['Cumulative share-based expense', 'Expense to date = Fair value per award × Number expected to vest × (Service completed ÷ Vesting period)'],
    ['Assumed proceeds', 'Assumed proceeds = Number of awards × (Exercise price + Average unrecognised expense per award)'],
    ['Treasury stock method', 'Extra shares = Number of awards − Assumed proceeds ÷ Average share price'],
    ['Share count roll-forward', 'Closing shares = Opening shares + Shares issued to employees − Shares repurchased'],
    ['Service cost in year t', 'Service cost_t = Unit value at retirement ÷ (1 + r)^(N − t)'],
    ['Discount rate sensitivity', 'Change in obligation ≈ −Duration × Obligation × Change in discount rate'],
    ['Funded status', 'Funded status = Fair value of plan assets − Pension obligation'],
    ['Total cost from the balance sheet', 'Total pension cost = Employer contributions − (Closing funded status − Opening funded status)'],
    ['Total cost from its parts', 'Total pension cost = Service cost + Past service cost + Interest cost + Actuarial losses − Actual return on assets'],
    ['Net interest (IFRS)', 'Net interest expense = Discount rate × (Opening obligation − Opening plan assets)'],
    ['Corridor amortisation (US GAAP)', 'Amortisation = max(0, Net loss − 10% × max(Obligation, Plan assets)) ÷ Remaining service life'],
    ['Cash flow adjustment', 'Adjusted operating cash flow = Reported operating cash flow + (Contributions − Total pension cost) × (1 − Tax rate)'],
    ['Equity value with a pension plan', 'Equity value = Firm value − Debt + Cash − Net pension liability × (1 − Tax rate)']
  ],
  glossary: [
    ['Share-based compensation', 'Pay in the company’s own shares, or in cash linked to the share price.'],
    ['Restricted stock unit (RSU)', 'A promise to deliver a share once vesting conditions are met; no share exists before then.'],
    ['Grant date', 'The day the company and employee agree an award; fair value is fixed on this date.'],
    ['Vesting period', 'The period over which the employee earns the award by working or meeting targets.'],
    ['Forfeiture', 'Loss of an award because the employee leaves or misses a condition before it vests.'],
    ['Share appreciation right (SAR)', 'A right to receive the rise in the share price since the award, often in cash.'],
    ['Market condition', 'A vesting target based on the share price; it is built into fair value.'],
    ['Net share settlement', 'Holding back some vesting shares and paying the employee’s tax in cash.'],
    ['Excess tax benefit', 'Tax saved at settlement beyond the tax benefit already recorded on the expense.'],
    ['Treasury stock method', 'A way to count dilution by assuming that proceeds from awards are used to buy back shares.'],
    ['Antidilutive', 'Describes an award that would raise earnings per share if included, so it is left out.'],
    ['Defined contribution plan', 'A plan in which the employer’s duty ends once the agreed contribution is paid.'],
    ['Defined benefit plan', 'A plan in which the employer promises the pension itself and bears the risk of paying it.'],
    ['Projected unit credit method', 'Values a pension by treating each year of work as earning one unit of benefit at projected salary.'],
    ['Projected benefit obligation (PBO)', 'The US GAAP name for the present value of benefits earned to date, using projected salaries.'],
    ['Accumulated benefit obligation (ABO)', 'The obligation measured with current salaries, ignoring future pay rises.'],
    ['Current service cost', 'The present value of the benefits employees earned during this year.'],
    ['Past service cost', 'The change in the obligation for earlier work when the plan is changed.'],
    ['Actuarial gain or loss', 'A change in the obligation from new assumptions or from events differing from what was assumed.'],
    ['Funded status', 'Plan assets minus the obligation; negative when the plan is underfunded.'],
    ['Remeasurement', 'The IFRS name for actuarial items and asset return differences, which go to OCI for good.'],
    ['Corridor', 'The US GAAP band of 10% of the larger of obligation and assets within which net actuarial items are not amortised.'],
    ['Asset ceiling', 'The IFRS limit on how much of a plan surplus can be shown as an asset.'],
    ['Other post-employment benefits (OPEB)', 'Retirement benefits other than pensions, mainly health care, and usually unfunded.']
  ],
  checks: (() => {
    const BS = '(function(S,K,T,s,r,q){var N=function(x){var t=1/(1+0.2316419*Math.abs(x)),p=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>0?1-p:p};var a=(Math.log(S/K)+(r-q+s*s/2)*T)/(s*Math.sqrt(T)),b=a-s*Math.sqrt(T);return S*Math.exp(-q*T)*N(a)-K*Math.exp(-r*T)*N(b)})';
    const AN = '(function(r,n){var s=0;for(var i=1;i<=n;i++)s+=Math.pow(1+r,-i);return s})';
    const U = '(0.015*50000*Math.pow(1.04,4))', V = '(' + U + '*' + AN + '(0.06,20))';
    const DBO = t => '(' + t + '*' + V + '/Math.pow(1.06,' + (5 - t) + '))';
    const SH1 = '(100+2300*0.08/50-2)', SH2 = '(' + SH1 + '+2300*1.12*0.075/55-100/55)', SH3 = '(' + SH2 + '+2300*1.12*1.1*0.07/60.5-100/60.5)';
    return [
      ['3*0.9*40', '108.0'], ['3*0.9*40/3', '36.0'], ['3*0.85*40', '102.0'], ['3*0.85*40*2/3', '68.0'], ['3*0.85*40*2/3-36', '32.0'], ['2.5*40-68', '32.0'], ['2.5*40', '100.0'],
      ['0.8/1.05+0.8/1.05**2+0.8/1.05**3', '2.18'], ['40-0.8*(1-1.05**-3)/0.05', '37.82'],
      [BS + '(40,40,6,0.35,0.04,0)', '16.56'], ['2*16.56', '33.12'], ['2*16.56/4', '8.28'],
      [BS + '(40,40,6,0.45,0.04,0)', '19.54'], [BS + '(40,40,6,0.25,0.04,0)', '13.49'], [BS + '(40,40,4,0.35,0.04,0)', '13.35'], [BS + '(40,40,6,0.35,0.03,0)', '15.73'], [BS + '(40,40,6,0.35,0.04,0.02)', '13.21'],
      ['16.56-13.49', '3.07'], ['2*3.07', '6.14'], ['6.14/4', '1.5'],
      ['6+6/2+6/3+6/4', '12.5'], ['6/2+6/3+6/4', '6.5'], ['6/3+6/4', '3.5'], ['6/4', '1.5'],
      ['10/3', '3.33'], ['14*2/3', '9.33'], ['14*2/3-10/3', '6.00'], ['12-14*2/3', '2.67'],
      ['2.5*56', '140.0'], ['2.5*56*0.4', '56.0'], ['2.5*0.6', '1.5'],
      ['36*0.25', '9.0'], ['36*0.75', '27.0'], ['100*0.25', '25.0'], ['140*0.25', '35.0'], ['2.5*(56-40)*0.25', '10.0'], ['2.5*30', '75.0'], ['75*0.25', '18.75'], ['2.5*(40-30)*0.25', '6.25'],
      ['(360*0.25-10)/360*100', '22.2%'], ['360-80', '280'], ['360*0.75', '270'],
      ['300/100', '3.00'], ['4*35', '140'], ['140/50', '2.8'], ['4*(1-35/50)', '1.2'], ['3*(1-20/50)', '1.8'], ['300/(100+4*(1-35/50)+3*(1-20/50))', '2.91'], ['3-60/70', '2.14'], ['4*(1-35/70)+3*(1-20/70)', '4.14'],
      ['2000*1.15*0.08', '184.0'], ['184/50', '3.68'], [SH1, '101.68'], ['2300*1.12', '2,576.0'], ['2576*0.075', '193.2'], ['193.2/55', '3.51'], ['100/55', '1.82'], [SH2, '103.37'],
      ['2300*1.12*1.1', '2,833.6'], ['2833.6*0.07', '198.4'], ['2833.6*0.07/60.5', '3.28'], ['100/60.5', '1.65'], [SH3, '105.00'], ['(200+1.68)/2', '100.84'],
      ['120+200/4', '170'], ['80+50+220/4', '185'], ['40+50+55+240/4', '205'],
      ['520*0.75-90', '300'], ['300/0.06', '5,000'], ['(5200+120)/107', '49.72'], ['4*(1-30/(5320/107))', '1.59'], ['5200/(103+4*(1-30/49.72))', '49.72'], ['300+184', '484'], ['484/0.06', '8,066.7'], ['(484/0.06+320)/107', '78.38'], ['((484/0.06+320)/5320-1)*100', '57.6%'], ['5200/100', '52.00'], ['5000/480', '10.4'], ['5000/640', '7.8'],
      ['900*0.08', '72'], ['72-66', '6'],
      ['50000*1.04**4', '58,492.93'], [U, '877.39'], ['5*' + U, '4,386.97'], [AN + '(0.06,20)', '11.469921'], [V, '10,063.64'], ['5*' + V, '50,318.20'],
      [DBO(1), '7,971.34'], [DBO(1) + '*0.06', '478.28'], [V + '/1.06**3', '8,449.63'], [DBO(2), '16,899.25'], [DBO(2) + '*0.06', '1,013.96'], [V + '/1.06**2', '8,956.60'], [DBO(3), '26,869.81'], [DBO(3) + '*0.06', '1,612.19'], [V + '/1.06', '9,494.00'], [DBO(4), '37,976.00'], [DBO(4) + '*0.06', '2,278.56'],
      [V + '*(1+1/1.06+1/1.06**2+1/1.06**3+1/1.06**4)', '44,935.21'], ['478.28+1013.96+1612.19+2278.56', '5,382.99'],
      [AN + '(0.05,20)', '12.462210'], ['3*' + U + '*' + AN + '(0.05,20)', '32,802.80'], ['3*' + U + '*' + AN + '(0.05,20)/1.05**2', '29,753.11'], ['(3*' + U + '*' + AN + '(0.05,20)/1.05**2/' + DBO(3) + '-1)*100', '10.7%'],
      ['3*' + U + '*' + AN + '(0.07,20)/1.07**2', '24,356.16'], ['(24356.16/26869.81-1)*100', '−9.4%'], [DBO(3) + '*(1.05/1.04)**2', '27,389.02'], ['(27389.02/26869.81-1)*100', '1.9%'], ['3*' + U + '*' + AN + '(0.06,23)/1.06**2', '28,822.29'], ['(28822.29/26869.81-1)*100', '7.3%'], [DBO(3) + '*0.95', '25,526.32'],
      ['1000*1.15', '1,150'], ['1150*0.04', '46'],
      ['2000*0.05', '100'], ['2000+90+100+40+60-110', '2,180'], ['1700+125+130-110', '1,845'], ['2180-1845', '335'], ['1845/2180*100', '84.6%'], ['15*0.005*2180', '163.5'], ['335+163.5', '498.5'],
      ['130+(335-300)', '165'], ['90+40+100+60-125', '165'], ['0.05*300', '15'], ['1700*0.05', '85'], ['130+15', '145'], ['60-(125-85)', '20'],
      ['0.1*2000', '200'], ['(320-200)/12', '10'], ['1700*0.06', '102'], ['90+100-102+3+10', '101'], ['60-23+40', '77'], ['165-101', '64'], ['320+60-23-10', '347'], ['0.1*2180', '218'], ['(347-218)/12', '10.75'], ['1700*0.01', '17'],
      ['150*0.12', '18'],
      ['400+145-90', '455'], ['80+100', '180'], ['455-40-180+125', '360'], ['400-80', '320'], ['100-102+3+10', '11'], ['400+145-101-80', '364'], ['90+40+100-125', '105'], ['400/80', '5.0'], ['455/180', '2.5'], ['1200/1500', '0.80'], ['1535/1500', '1.02'],
      ['35*0.75', '26.25'], ['600-35*0.75', '573.75'], ['600+(205-165)*0.75', '630'],
      ['900*1.04*0.1', '93.6'], ['335*0.05', '16.75'], ['93.6+16.75', '110.35'], ['335+110.35-145', '300.35'], ['145-110.35', '34.65'],
      ['335*0.75', '251.25'], ['5200-1200+150-251.25', '3,898.75'], ['3898.75/200', '19.49'], ['4150/200', '20.75'], ['251.25/200', '1.26'], ['251.25/4150*100', '6%'],
      ['3900+1200-150+251.25', '5,201.25'], ['5201.25/655', '7.9'], ['4950/600', '8.3'], ['4950/655', '7.6'], ['2180/3898.75*100', '56%'], ['1845*0.6*0.2', '221.4'], ['221.4*0.75', '166'], ['221.4*0.75/3898.75*100', '4.3%'], ['(4150-498.5*0.75)/200', '18.88']
    ];
  })()
});
