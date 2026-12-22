/* Level I Financial Statement Analysis, Learning Module 9: Analysis of Income Taxes.
   Original teaching text written for this site. */
LESSON('r1-fsa-09', {
  minutes: 90,
  why: 'A company can report a tax charge of 115 and owe the tax office only 100 for the same year, and both numbers can be right. The gap comes from two sets of rules: one for reporting profit to investors, one for collecting tax. This chapter teaches you to explain that gap, to build the deferred tax balances it creates, and to use the tax note to judge how much of a company’s profit and debt is what it seems. Tax is often the largest single charge against profit, so a good forecast of the tax rate is a good part of a good forecast of earnings.',
  before: ['r1-fsa-02', 'r1-fsa-03', 'r1-fsa-07'],
  outcomes: [
    'Compare accounting profit, taxable income, taxes payable and income tax expense, and tell temporary differences from permanent ones',
    'Explain how deferred tax liabilities and deferred tax assets arise, and what decides whether an analyst treats them as debt, as equity or as neither',
    'Calculate, interpret and compare a company’s statutory, effective and cash tax rates',
    'Analyse the notes on deferred tax and the effective tax rate reconciliation, and explain what they mean for the financial statements and ratios'
  ],
  sections: [
    { id: 'two-sets-of-rules', h: 'Two sets of rules for one business', los: [0], blocks: [
      { p: 'Imagine a freelance photographer who buys a camera for 3,000. In their own budget they spread the cost over three years, because the camera will last that long. The tax office, wanting to encourage small businesses, lets them deduct the full 3,000 this year. The photographer now has two honest answers to "what did you earn this year?" One is for understanding the business. The other is for working out the tax bill.' },
      { p: 'Companies live with this all the time. **Financial reporting** follows accounting standards (IFRS or US GAAP), which try to show investors how the business performed. The **tax return** follows the tax law of each country, which tries to raise money for the government and to reward or discourage certain behaviour. The two sets of rules disagree about when to count income and costs, and sometimes about whether to count them at all.' },
      { p: 'So there are two profits, and two tax figures that go with them. Exam questions swap these names around, so learn the pairs now.' },
      { list: [
        '**Accounting profit.** Profit before tax as reported on the income statement, measured under IFRS or US GAAP. Also called pre-tax income, income before tax or earnings before tax.',
        '**Taxable income.** Profit as measured by the tax law and declared on the tax return. IFRS calls it taxable profit. A loss on this measure is a tax loss.',
        '**Taxes payable.** The tax owed to the tax authority for the year: taxable income multiplied by the tax rate. It is also called current tax expense. The part not yet paid at year end sits on the balance sheet as a current liability, usually named income tax payable.',
        '**Income tax expense.** The tax charge shown on the income statement. It is taxes payable for the year plus or minus deferred tax, so it matches the accounting profit rather than the tax return.'
      ] },
      { table: { caption: 'The four numbers and where each one lives', head: ['Number', 'Rules used', 'Where you find it'], rows: [
        ['Accounting profit', 'IFRS or US GAAP', 'Income statement, above the tax line'],
        ['Income tax expense', 'IFRS or US GAAP', 'Income statement, the tax line'],
        ['Taxable income', 'Tax law', 'The tax return, which investors do not see'],
        ['Taxes payable', 'Tax law', 'The tax note (as current tax); any unpaid part is on the balance sheet']
      ] } },
      { p: 'One more number matters: **cash taxes paid**, the money that actually left the bank this year. It differs from taxes payable because companies pay in instalments and settle the rest after the year ends. You find it in the cash flow statement or its notes.' },
      { trap: 'Taxable income is not on the income statement. If a question gives you "income before tax" from the financial statements, that is accounting profit, and multiplying it by the tax rate does not give taxes payable unless the two sets of rules happen to agree.' },
      { key: 'Accounting profit pairs with income tax expense; taxable income pairs with taxes payable. The first pair follows accounting standards, the second follows tax law.' }
    ] },

    { id: 'one-year-four-numbers', h: 'One company, one year, all four numbers', los: [0], blocks: [
      { p: 'Our running company is Elmcroft Ovens, an invented maker of bakery ovens. All its amounts are in thousands of dollars and its tax rate is 25%. In year 1 it earns 1,000 before two items on which the accounting rules and the tax rules disagree.' },
      { list: [
        '**A machine.** On the first day of year 1 Elmcroft pays 1,200 for a machine. In its accounts it spreads the cost evenly over 4 years, so depreciation is `1,200 ÷ 4 = 300` a year. The tax law lets it deduct faster: 600 in year 1, 360 in year 2, 240 in year 3 and nothing in year 4.',
        '**A warranty.** The ovens sold in year 1 carry a repair promise. Elmcroft expects repairs of 240 and records that cost in year 1, the year of the sale. The tax law allows a deduction only when repairs are paid for: 0 in year 1, 160 in year 2 and 80 in year 3.'
      ] },
      { p: '**Depreciation** means spreading the cost of a long-lived asset over the years that use it. You meet the methods in the chapter on long-term assets. Here you only need to see that the total deducted is 1,200 under both sets of rules. Only the timing differs.' },
      { table: { caption: 'Elmcroft Ovens, year 1 ($ thousand)', head: ['Line', 'Accounts', 'Tax return'], rows: [
        ['Profit before the two items', '1,000', '1,000'],
        ['Depreciation of the machine', '−300', '−600'],
        ['Warranty cost', '−240', '0'],
        ['Profit', '460 (accounting profit)', '400 (taxable income)'],
        ['Tax at 25%', '115 (tax expense)', '100 (taxes payable)']
      ] } },
      { worked: { title: 'Worked example: from accounting profit to income tax expense', setup: 'Work out Elmcroft’s four numbers for year 1 and its profit after tax.',
        steps: [
          'Accounting profit: `1,000 − 300 − 240 = 460`',
          'Taxable income: `1,000 − 600 − 0 = 400`',
          'Taxes payable: `400 × 25% = 100`. This is what the tax office wants for year 1',
          'Income tax expense: `460 × 25% = 115`. Every difference here is one of timing, so the full 25% will be paid on the 460 sooner or later',
          'Deferred tax: `115 − 100 = 15`. This is tax on year 1’s accounting profit that will be paid in later years',
          'Net income: `460 − 115 = **345**`'
        ],
        answer: 'Investors see a tax charge of 115. The tax office is owed 100. The missing 15 has not been forgiven, only postponed, so it goes on the balance sheet as deferred tax.' } },
      { p: 'Why not simply show the 100 as the expense? Because it would mislead. The tax return got its big machine deduction early, so later tax bills will be larger. If the accounts showed only 100 this year, profit after tax would look too good now and too poor later. Charging 115 matches the tax to the profit that caused it.' },
      { formula: 'Income tax expense = Taxes payable + Change in DTL − Change in DTA', name: 'The central equation of this chapter', vars: [['DTL', 'deferred tax liability: tax postponed to later years'], ['DTA', 'deferred tax asset: tax paid early, or a tax saving still to come'], ['Taxes payable', 'current tax: taxable income times the tax rate']], where: 'Each change is the closing balance minus the opening balance.' },
      { p: 'Read the equation in words. The year’s tax cost is what you owe now, plus any extra you have pushed into the future, less any tax you have in effect prepaid. For Elmcroft the machine creates a deferred tax liability of 75 and the warranty a deferred tax asset of 60, so the expense is `100 + 75 − 60 = 115`. The next sections show where the 75 and the 60 come from.' },
      { tip: 'Signs are easy to mix up under pressure. Remember: a **rise in a liability adds** to the expense, a **rise in an asset takes away** from it. A fall does the opposite.' },
      { key: 'Income tax expense = taxes payable + change in DTL − change in DTA. For Elmcroft in year 1: `100 + 75 − 60 = 115`.' }
    ] },

    { id: 'temporary-permanent', h: 'Temporary and permanent differences', los: [0], blocks: [
      { p: 'Suppose two friends split a holiday bill. One pays the hotel now and the other will pay for the return flights later. Over the whole trip they are even: that is a timing gap. Now suppose one of them also buys a souvenir that the other will never share. That gap never closes. Differences between accounting profit and taxable income come in the same two kinds.' },
      { def: ['Temporary difference', 'A gap between the accounting amount and the tax amount of an asset or liability that will reverse in later years. The same total is counted under both sets of rules, but in different years. It creates deferred tax.'] },
      { def: ['Permanent difference', 'An item that counts under one set of rules and never counts under the other. It will not reverse, so it creates no deferred tax. It shows up as a gap between the effective and the statutory tax rate.'] },
      { p: 'Common **temporary** differences are faster depreciation for tax, warranty and restructuring costs that are deductible only when paid, customer payments taxed on receipt but earned later, and bad debt allowances that the tax law ignores until a customer actually fails.' },
      { p: 'Common **permanent** differences depend on the country, but typical ones are fines and penalties that may never be deducted, some entertainment costs, interest on certain government bonds that is never taxed, and an impairment of goodwill that the tax law does not recognise. Tax credits, which cut the tax bill directly, have the same permanent effect on the tax charge.' },
      { fig: { type: 'sides', title: 'Will the gap close by itself?', left: ['Temporary: yes', ['Counted in both sets of books', 'In different years', 'Creates a DTL or a DTA', 'Moves the cash tax bill between years']], right: ['Permanent: never', ['Counted in one set of books only', 'No reversal in any year', 'No deferred tax at all', 'Pushes the effective rate away from the statutory rate']] } },
      { worked: { title: 'Worked example: adding a fine that can never be deducted', setup: 'Suppose Elmcroft had also paid a safety fine of 40 in year 1, and the tax law never allows fines as a deduction. What changes?',
        steps: [
          'Accounting profit falls by the fine: `460 − 40 = 420`',
          'Taxable income does not change, because the tax return ignores the fine: 400',
          'Taxes payable stay at `400 × 25% = 100`',
          'The temporary differences are the same as before, so deferred tax is still `75 − 60 = 15`',
          'Income tax expense stays at `100 + 15 = 115`',
          'Tax expense as a share of accounting profit: `115 ÷ 420 = **27.38%**`'
        ],
        answer: 'The fine saves no tax now or later. The tax charge is still 115, but it is spread over a smaller profit, so the company’s effective rate rises from 25% to 27.38%.' } },
      { p: 'Notice what this did to the shortcut from the last section. Multiplying accounting profit by the tax rate gives `420 × 25% = 105`, which is wrong. The shortcut works only when every difference is temporary. When there is a permanent difference, remove it from accounting profit first: `(420 + 40) × 25% = 115`.' },
      { trap: 'Permanent does not mean "large" or "happens every year". Elmcroft may be fined once in its history and the difference is still permanent, because it never reverses. Equally, a temporary difference may take 30 years to reverse and is still temporary.' },
      { p: 'Temporary differences come in two directions. A **taxable temporary difference** will add to taxable income in the future, so it creates a deferred tax liability. A **deductible temporary difference** will reduce taxable income in the future, so it creates a deferred tax asset. The names describe what happens later, not what is happening now.' },
      { key: 'Temporary differences reverse and create deferred tax; permanent differences never reverse, create no deferred tax, and change the effective tax rate.' }
    ] },

    { id: 'tax-base-assets', h: 'The tax base of an asset', los: [1], blocks: [
      { p: 'Accountants do not usually track deferred tax by comparing two income statements. They compare two balance sheets: the one investors see, and a shadow one kept under tax rules. The figure an item has on the investors’ balance sheet is its **carrying amount** (book value). The figure it has under tax rules is its **tax base**.' },
      { def: ['Tax base of an asset', 'The amount that can still be deducted for tax in future as the asset is used up or sold. If the money the asset will bring in will not be taxed, the tax base equals the carrying amount.'] },
      { eg: 'Think of the tax base as the number of unused vouchers in your drawer. Each deduction you take uses one up. A machine that cost 1,200 starts with 1,200 of vouchers. After claiming 600 in year 1, 600 of vouchers remain, whatever the accounts say the machine is worth.' },
      { p: 'Now the logic of deferred tax. A balance sheet says that an asset will bring in at least its carrying amount. That income will be taxed, except for the part covered by future deductions. If the carrying amount is higher than the tax base, there is more income to tax than there are deductions left, so extra tax is coming: a liability. If the tax base is higher, there are spare deductions: an asset.' },
      { formula: 'Deferred tax balance = (Carrying amount − Tax base) × Tax rate', name: 'Deferred tax on one item', vars: [['Carrying amount', 'the item’s value on the balance sheet'], ['Tax base', 'the item’s value under tax rules'], ['Tax rate', 'the rate expected to apply when the difference reverses']], where: 'For an asset, a positive answer is a DTL and a negative answer is a DTA. For a liability it is the other way round.' },
      { h3: 'Item by item' },
      { p: 'Here are the assets you are most likely to meet. All amounts are for the end of year 1 with a 25% tax rate. Work out the tax base first by asking one question: how much of this can still be deducted later?' },
      { list: [
        '**Machine.** Cost 1,200, less accounting depreciation of 300, gives a carrying amount of 900. Less tax depreciation of 600 gives a tax base of 600. The gap of 300 is a taxable temporary difference.',
        '**Development costs.** A company has spent 200 on developing a product and put it on the balance sheet as an asset, but the tax law let it deduct the 200 at once. Nothing is left to deduct, so the tax base is 0.',
        '**Interest receivable.** Interest of 40 has been earned and recorded, but this tax law taxes interest only when the cash arrives. The 40 will be taxed later with nothing to set against it, so the tax base is 0.',
        '**Trade receivables.** Customers owe 500, and the company has set aside an allowance of 30 for bad debts, so the carrying amount is 470. The tax law ignores the allowance until a customer actually fails, so the tax base is still 500.',
        '**Inventory.** Goods that cost 150 have been written down to 130. The tax law accepts the loss only when they are sold, so the tax base is still 150.',
        '**Interest due on a tax-free bond.** The 12 receivable will never be taxed. Its tax base equals its carrying amount of 12, so there is no difference and no deferred tax. This is how a permanent difference looks on the balance sheet.'
      ] },
      { table: { caption: 'Tax base of common assets at a 25% tax rate', head: ['Asset', 'Carrying amount', 'Tax base', 'Difference', 'Deferred tax'], rows: [
        ['Machine', '900', '600', '300', 'DTL 75.0'],
        ['Development costs', '200', '0', '200', 'DTL 50.0'],
        ['Interest receivable (taxed on cash)', '40', '0', '40', 'DTL 10.0'],
        ['Trade receivables after allowance', '470', '500', '−30', 'DTA 7.5'],
        ['Inventory after write-down', '130', '150', '−20', 'DTA 5.0'],
        ['Interest due on a tax-free bond', '12', '12', '0', 'None']
      ] } },
      { trap: 'The tax base is not the market value and not what the asset would sell for. It is only the count of deductions still available under the tax law.' },
      { key: 'For an asset, the tax base is what can still be deducted. Carrying amount above tax base means a DTL; carrying amount below tax base means a DTA.' }
    ] },

    { id: 'tax-base-liabilities', h: 'The tax base of a liability', los: [1], blocks: [
      { p: 'A liability is something the company owes: a repair it has promised, a service it still has to deliver, a loan. Settling it will use up money. The tax question is whether that settlement will bring a deduction, or whether income already taxed will not be taxed again.' },
      { def: ['Tax base of a liability', 'Its carrying amount minus any amount that will be deductible for tax in future when it is settled. For revenue received in advance, it is the carrying amount minus the part that will not be taxed in future because it has been taxed already.'] },
      { p: 'Take Elmcroft’s warranty. At the end of year 1 the balance sheet shows a warranty liability of 240, because the repairs are owed. All 240 will be deductible when the repairs are paid for. So the tax base is `240 − 240 = 0`. In the tax world, this liability does not exist yet.' },
      { list: [
        '**Warranty provision, 240.** Deductible only when paid. Tax base `240 − 240 = 0`. A deductible temporary difference of 240.',
        '**Revenue received in advance, 300, taxed on receipt.** The customer has paid for next year’s service and the tax law taxed the cash at once. None of the 300 will be taxed when it is earned, so the tax base is `300 − 300 = 0`. Tax has been paid early.',
        '**Revenue received in advance, 300, taxed when earned.** If the tax law instead waits, as the accounts do, nothing has been taxed yet. The tax base is `300 − 0 = 300` and there is no difference.',
        '**Staff bonus owed, 90.** Deductible when paid. Tax base 0, so a deductible temporary difference of 90.',
        '**Fine owed, 40.** Never deductible. Tax base `40 − 0 = 40`, equal to the carrying amount. No deferred tax: a permanent difference again.',
        '**Bank loan, 800.** Repaying the amount borrowed is not a deduction. Tax base 800, so no difference.'
      ] },
      { table: { caption: 'Tax base of common liabilities at a 25% tax rate', head: ['Liability', 'Carrying amount', 'Tax base', 'Difference', 'Deferred tax'], rows: [
        ['Warranty provision', '240', '0', '240', 'DTA 60.0'],
        ['Revenue in advance, taxed on receipt', '300', '0', '300', 'DTA 75.0'],
        ['Revenue in advance, taxed when earned', '300', '300', '0', 'None'],
        ['Staff bonus owed', '90', '0', '90', 'DTA 22.5'],
        ['Fine owed', '40', '40', '0', 'None'],
        ['Bank loan', '800', '800', '0', 'None']
      ] } },
      { h3: 'One map for assets and liabilities' },
      { p: 'The direction flips between assets and liabilities, and you do not need to memorise it blindly. An asset on the books that is bigger than its tax base means more taxed income ahead, which is bad news: a liability. A liability on the books that is bigger than its tax base means more deductions ahead, or less income to tax, which is good news: an asset.' },
      { table: { caption: 'Which way does the deferred tax go?', head: ['Item', 'Carrying amount above tax base', 'Carrying amount below tax base'], rows: [
        ['Asset', 'DTL', 'DTA'],
        ['Liability', 'DTA', 'DTL']
      ] } },
      { tip: 'Ask what the accounts have done to profit so far. If accounting profit to date is **higher** than taxable income to date, tax has been postponed: DTL. If accounting profit to date is **lower**, tax has been paid early: DTA. This test gives the same answer as the map and needs no memory.' },
      { key: 'For a liability, tax base = carrying amount − amounts deductible in future. A liability on the books with a tax base of zero, like a warranty, gives a DTA.' }
    ] },

    { id: 'dtl-machine', h: 'A deferred tax liability from birth to death', los: [0, 1], blocks: [
      { p: 'Now follow the machine through all four years, on its own. Leave the warranty out for a moment, so profit before depreciation is 1,000 every year. Watching one balance rise and then fall to zero is the best way to understand deferred tax.' },
      { p: 'First the two versions of taxable profit. The accounts deduct 300 a year, so accounting profit is 700 every year. The tax return deducts 600, 360, 240 and then nothing.' },
      { table: { caption: 'Step 1: the tax bill each year ($ thousand)', head: ['Line', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Total'], rows: [
        ['Accounting profit', '700', '700', '700', '700', '2,800'],
        ['Tax depreciation', '600', '360', '240', '0', '1,200'],
        ['Taxable income', '400', '640', '760', '1,000', '2,800'],
        ['Taxes payable at 25%', '100', '160', '190', '250', '700']
      ] } },
      { p: 'Both rows of profit add up to 2,800 and the total tax is 700 either way. The faster deduction has not cut the company’s lifetime tax by a single dollar. It has only moved the bills towards the end.' },
      { p: 'Next the balance sheet route. At each year end take the carrying amount, take the tax base, and multiply the gap by 25%.' },
      { table: { caption: 'Step 2: the deferred tax liability at each year end ($ thousand)', head: ['Line', 'Year 1', 'Year 2', 'Year 3', 'Year 4'], rows: [
        ['Carrying amount', '900', '600', '300', '0'],
        ['Tax base', '600', '240', '0', '0'],
        ['Taxable temporary difference', '300', '360', '300', '0'],
        ['DTL at 25%', '75', '90', '75', '0'],
        ['Change in DTL', '+75', '+15', '−15', '−75']
      ] } },
      { worked: { title: 'Worked example: income tax expense, year by year', setup: 'Use income tax expense = taxes payable + change in DTL.',
        steps: [
          'Year 1: tax base is `1,200 − 600 = 600`, carrying amount is `1,200 − 300 = 900`, so the DTL is `(900 − 600) × 25% = 75`. Expense: `100 + 75 = 175`',
          'Year 2: tax base is `600 − 360 = 240`, carrying amount is 600, so the DTL is `(600 − 240) × 25% = 90`. It rose by 15. Expense: `160 + 15 = 175`',
          'Year 3: tax base is `240 − 240 = 0`, carrying amount is 300, so the DTL is `300 × 25% = 75`. It fell by 15. Expense: `190 − 15 = 175`',
          'Year 4: both are zero, so the DTL is 0. It fell by 75. Expense: `250 − 75 = **175**`',
          'Check against the accounts: `700 × 25% = 175` every year'
        ],
        answer: 'Steady profit of 700 now shows a steady tax charge of 175. The DTL absorbs the swings in the tax bill: it is filled in years 1 and 2, when tax is postponed, and drained in years 3 and 4, when the postponed tax is paid.' } },
      { fig: { type: 'line', title: 'The tax bill climbs while the tax expense stays level', x: 'Year', y: '$ thousand', yMin: 0, series: [{ name: 'Income tax expense', pts: [[1, 175], [2, 175], [3, 175], [4, 175]] }, { name: 'Taxes payable', pts: [[1, 100], [2, 160], [3, 190], [4, 250]] }, { name: 'DTL at year end', dash: true, pts: [[1, 75], [2, 90], [3, 75], [4, 0]] }] } },
      { p: 'When does the difference **reverse**? Not at the end of year 1, even though the tax deduction is about to slow down. The DTL keeps rising until accounting depreciation overtakes tax depreciation. In year 2 tax still deducts more (360 against 300). In year 3 the accounts deduct more (300 against 240), so year 3 is the first year of reversal.' },
      { h3: 'If tax is only delayed, why does anyone care?' },
      { p: 'Because money later is cheaper than money now. A DTL works like an interest-free loan from the government. With a discount rate of 8% you can measure what it is worth.' },
      { worked: { title: 'Worked example: what the delay is worth', setup: 'Compare the present value of tax bills of 175 a year with the actual bills of 100, 160, 190 and 250. Assume each is paid at year end and the discount rate is 8%.',
        steps: [
          'Level payments: `N = 4`, I/Y = 8, `PMT = 175`, `FV = 0`, then compute `PV`. The answer is 579.62',
          'Actual payments: `100 ÷ 1.08 = 92.59`, `160 ÷ 1.08² = 137.17`, `190 ÷ 1.08³ = 150.83` and `250 ÷ 1.08⁴ = 183.76`',
          'Add them: `92.59 + 137.17 + 150.83 + 183.76 = 564.35`',
          'Saving: `579.62 − 564.35 = **15.27**`'
        ],
        answer: 'The total tax is 700 in both cases, but paying it later is worth about 15.27 thousand dollars today. That is why governments use fast tax depreciation to encourage investment.' } },
      { trap: 'A DTL is not a bill that the tax office has sent, and it is not overdue tax. If the company closed its tax account today, it would owe only the taxes payable. The DTL records tax on profit that investors have already been shown and the tax return has not caught up with.' },
      { key: 'Faster tax depreciation makes the carrying amount exceed the tax base, which builds a DTL. The DTL falls, and the tax bill exceeds the tax expense, once accounting depreciation is the larger one.' }
    ] },

    { id: 'dta-warranty', h: 'Deferred tax assets: a warranty and money received in advance', los: [0, 1], blocks: [
      { p: 'A deferred tax asset is the mirror image. The accounts have recorded a cost that the tax law has not accepted yet, or the tax law has taxed income that the accounts have not recorded yet. Either way the company has paid tax "too early" from the accounts’ point of view, and will get the benefit back later.' },
      { p: 'Follow Elmcroft’s warranty by itself. Leave the machine out, so profit before the warranty is 1,000 a year. The accounts charge 240 in year 1. The tax return deducts the repairs when paid: 160 in year 2 and 80 in year 3.' },
      { table: { caption: 'The warranty on its own ($ thousand, tax rate 25%)', head: ['Line', 'Year 1', 'Year 2', 'Year 3', 'Total'], rows: [
        ['Accounting profit', '760', '1,000', '1,000', '2,760'],
        ['Taxable income', '1,000', '840', '920', '2,760'],
        ['Taxes payable', '250', '210', '230', '690'],
        ['Warranty liability, carrying amount', '240', '80', '0', ''],
        ['Warranty liability, tax base', '0', '0', '0', ''],
        ['DTA at 25%', '60', '20', '0', ''],
        ['Change in DTA', '+60', '−40', '−20', ''],
        ['Income tax expense', '190', '250', '250', '690']
      ] } },
      { worked: { title: 'Worked example: reading the warranty table line by line', setup: 'Use income tax expense = taxes payable − change in DTA.',
        steps: [
          'Year 1: the tax return ignores the 240, so taxes payable are `1,000 × 25% = 250`. The DTA is `240 × 25% = 60`. Expense: `250 − 60 = 190`, which is 25% of 760',
          'Year 2: repairs of 160 are paid, so taxable income is `1,000 − 160 = 840` and taxes payable are 210. The liability left is `240 − 160 = 80`, so the DTA is `80 × 25% = 20`. It fell by 40. Expense: `210 + 40 = 250`',
          'Year 3: the last 80 is paid, taxable income is `1,000 − 80 = 920` and taxes payable are 230. The DTA falls by 20 to zero. Expense: `230 + 20 = **250**`'
        ],
        answer: 'In year 1 the tax bill (250) is larger than the tax expense (190). The extra 60 comes back as smaller tax bills in years 2 and 3.' } },
      { h3: 'Money received in advance' },
      { p: 'Now suppose that at the end of year 1 a customer pays Elmcroft 300 for a service contract covering year 2, and that this country taxes the cash when it arrives. The accounts treat the 300 as a liability, because the service is still owed. They record the income in year 2.' },
      { worked: { title: 'Worked example: a prepaid service contract on its own', setup: 'The only item is the 300 received at the end of year 1 and earned in year 2. The tax rate is 25%.',
        steps: [
          'Year 1 tax return: taxable income of 300, so taxes payable are `300 × 25% = 75`',
          'Year 1 accounts: no income yet, so the tax expense should be 0',
          'Balance sheet: the liability has a carrying amount of 300 and a tax base of 0, so the DTA is `300 × 25% = 75`. Expense: `75 − 75 = 0`',
          'Year 2 tax return: nothing left to tax, so taxes payable are 0',
          'Year 2 accounts: income of 300. The liability is gone, so the DTA falls by 75 to zero. Expense: `0 + 75 = **75**`'
        ],
        answer: 'The tax was paid in year 1 but charged in year 2, next to the income it belongs to. The DTA carried it across the year end, exactly like a prepaid expense.' } },
      { h3: 'Machine and warranty together' },
      { p: 'Put the two original items back together and the pieces add up. This is the full Elmcroft story, leaving out the service contract and the fine.' },
      { table: { caption: 'Elmcroft with both items ($ thousand)', head: ['Line', 'Year 1', 'Year 2', 'Year 3', 'Year 4'], rows: [
        ['Accounting profit', '460', '700', '700', '700'],
        ['Taxable income', '400', '480', '680', '1,000'],
        ['Taxes payable', '100', '120', '170', '250'],
        ['Change in DTL', '+75', '+15', '−15', '−75'],
        ['Change in DTA', '+60', '−40', '−20', '0'],
        ['Income tax expense', '115', '175', '175', '175']
      ] } },
      { p: 'Check year 2 by hand. Taxable income is `1,000 − 360 − 160 = 480`, so taxes payable are 120. The DTL rises by 15 and the DTA falls by 40. Expense: `120 + 15 + 40 = 175`, which is 25% of 700.' },
      { trap: 'A fall in a DTA **raises** the income tax expense. Candidates see "asset falls, change is −40" and subtract 40. The equation subtracts the change, and subtracting −40 adds 40.' },
      { key: 'Costs booked before they are deductible, and income taxed before it is booked, create DTAs. The tax is paid first and charged to profit later.' }
    ] },

    { id: 'tax-losses', h: 'Tax losses carried forward', los: [1], blocks: [
      { p: 'A shop that loses money this year does not normally get a cheque from the tax office. Instead, many countries let it remember the loss and set it against profits in later years. That memory has value, because it will make future tax bills smaller. So it is an asset.' },
      { def: ['Tax loss carryforward', 'A tax loss from the past that the law allows a company to deduct from future taxable income. Also called a net operating loss (NOL) carryforward in the United States. It creates a DTA equal to the unused loss multiplied by the tax rate.'] },
      { p: 'The rules differ by country. Some let losses last for ever, others make them expire after a number of years, and some let a company cover only part of each year’s profit with old losses. The notes to the accounts give the amounts and expiry dates. Unused **tax credits** can be carried forward in the same way, but a credit cuts the tax bill itself, so its DTA is the full amount of the credit, not multiplied by the tax rate.' },
      { p: 'Meet Pellow Ferries, an invented boat operator with a 25% tax rate. Amounts are again in thousands of dollars. A storm season gives it a loss of 800 in year 1. It then earns 300 in year 2 and 700 in year 3. Assume accounting profit and taxable income are the same before using the loss, and losses may be used without limit.' },
      { worked: { title: 'Worked example: using up a tax loss', setup: 'Find taxes payable, the DTA and the income tax expense for Pellow in each of the three years.',
        steps: [
          'Year 1: no tax is due. The unused loss is 800, so the DTA is `800 × 25% = 200`. Expense: `0 − 200 = −200`, a tax benefit. The loss after tax is `−800 + 200 = −600`',
          'Year 2: the profit of 300 is fully covered by the old loss, so taxes payable are 0. The unused loss is `800 − 300 = 500` and the DTA is `500 × 25% = 125`. It fell by 75. Expense: `0 + 75 = 75`',
          'Year 3: the last 500 of loss covers part of the 700. Taxable income is `700 − 500 = 200` and taxes payable are `200 × 25% = 50`. The DTA falls by 125 to zero. Expense: `50 + 125 = **175**`'
        ],
        answer: 'The charge is 25% of accounting profit in every year (−200, 75 and 175), although cash tax is 0, 0 and 50. Over three years Pellow earned 200 in total and paid tax of 50, which is 25%.' } },
      { p: 'Look at year 2 from an investor’s chair. Pellow reports a normal tax charge of 75 but pays nothing. Its cash flow looks better than its earnings suggest. That advantage lasts only while there are losses left to use, so you must not project a zero tax bill beyond year 2.' },
      { trap: 'The DTA is the tax saved, not the loss itself. A tax loss carryforward of 800 at 25% gives a DTA of 200. Questions offer 800 as a wrong option.' },
      { key: 'An unused tax loss creates a DTA of loss × tax rate. Using it lowers cash tax, lowers the DTA and leaves a normal tax expense.' }
    ] },

    { id: 'valuation-allowance', h: 'Will the deferred tax asset ever be used?', los: [1, 3], blocks: [
      { p: 'A gift card for a shop that may close next month is worth less than its face value. A deferred tax asset is the same. It saves tax only if the company has enough taxable income in future to use the deductions, and in time. A company with a long history of losses may never have it.' },
      { p: 'A deferred tax **liability** carries no such doubt, so this test applies only to assets. Both sets of standards refuse to let a company show a DTA it is unlikely to use, but they get there by different routes.' },
      { list: [
        '**IFRS** recognises a DTA only to the extent that it is **probable** that taxable profit will be available to use it. The doubtful part is never put on the balance sheet. The balance is looked at again at every reporting date and can be moved down or up.',
        '**US GAAP** first records the DTA in full, then deducts a **valuation allowance** for the part that will more likely than not go unused. "More likely than not" means a chance of more than 50%. The net amount is what counts on the balance sheet.'
      ] },
      { def: ['Valuation allowance', 'A US GAAP contra account (an account that is deducted from another) that reduces gross deferred tax assets to the amount expected to be used. Raising it adds to income tax expense; lowering it reduces income tax expense.'] },
      { p: 'What evidence decides it? Good signs are firm orders, a history of profits with one unusual loss, existing DTLs that will reverse in the same period and country and so create taxable income, and assets that could be sold at a gain. Bad signs are losses several years in a row, losses about to expire, and a business in decline.' },
      { worked: { title: 'Worked example: Pellow under US GAAP with a valuation allowance', setup: 'At the end of year 1 Pellow’s managers think that 60 of the 200 DTA will more likely than not go unused. In year 2 business recovers and they remove the whole allowance. Trace the effect.',
        steps: [
          'Year 1: gross DTA 200, less allowance 60, gives a net DTA of 140. Tax benefit: 140 instead of 200',
          'Year 1 loss after tax: `−800 + 140 = −660`, against `−600` without the allowance',
          'Year 2: 300 of the loss is used, so the gross DTA falls by 75 to 125',
          'Year 2: the allowance goes from 60 to 0, which reduces expense by 60',
          'Net DTA goes from 140 to 125, a fall of 15. Expense: `0 + 15 = 15`, the same as `75 − 60`',
          'Year 2 net income: `300 − 15 = 285`. The tax charge is only `15 ÷ 300 = **5.0%**` of pre-tax profit'
        ],
        answer: 'The allowance made year 1 look worse by 60 and year 2 look better by 60. No cash moved in either case. An analyst would expect the tax rate to go back to about 25% in year 3.' } },
      { p: 'This is why analysts watch the allowance closely. It rests on management’s own forecast. A management team that wants a better profit this year can become more optimistic and release some of it. A team having a bad year anyway can raise it, and release it later to flatter the recovery.' },
      { table: { caption: 'What a rise in the valuation allowance does', head: ['Item', 'Direction', 'Why'], rows: [
        ['Income tax expense', 'Up', 'The DTA is worth less'],
        ['Net income', 'Down', 'Higher tax charge'],
        ['Total assets', 'Down', 'Lower net DTA'],
        ['Equity', 'Down', 'Lower profit kept'],
        ['Debt-to-equity', 'Up', 'Same debt, less equity'],
        ['Cash flow', 'No change', 'An accounting estimate only']
      ] } },
      { p: 'With numbers: suppose Pellow has debt of 1,400 and had equity of 2,000 before the bad year. With no allowance, equity becomes `2,000 − 600 = 1,400` and debt-to-equity is `1,400 ÷ 1,400 = 1.000`. With the allowance, equity becomes `2,000 − 660 = 1,340` and the ratio is `1,400 ÷ 1,340 = 1.045`.' },
      { tip: 'Treat the allowance as a message. A rising allowance says that management doubts future profits. A falling one says that they expect better, but check that sales and orders say so too.' },
      { trap: 'IFRS companies do not report a valuation allowance. For them, look in the tax note for losses and other deductible differences on which **no deferred tax asset was recognised**. It is the same information under another name.' },
      { key: 'IFRS recognises only DTAs that are probable to be used; US GAAP records all and deducts a valuation allowance. A bigger allowance raises tax expense and cuts profit, assets and equity, with no effect on cash.' }
    ] },

    { id: 'rate-change', h: 'When the tax rate changes', los: [1, 3], blocks: [
      { p: 'Suppose you owe a friend in another country 90 units of their currency. If that currency falls in value tomorrow, your debt shrinks although you have paid nothing. A deferred tax balance behaves the same way when the government changes the tax rate. The temporary difference is the same, but the tax on it is not.' },
      { p: 'Deferred tax is measured at the rate expected to apply **when the difference reverses**, not at today’s rate by habit. Under US GAAP the new rate must be **enacted**, which means it is law. Under IFRS it may be enacted or **substantively enacted**, which means the law is all but complete. A politician’s promise counts under neither.' },
      { p: 'When the new law arrives, the company remeasures all its DTLs and DTAs at once. The whole adjustment normally goes through income tax expense in that period, even though the tax will be paid years later.' },
      { worked: { title: 'Worked example: a cut from 25% to 20%', setup: 'At the end of year 2 Elmcroft has a taxable temporary difference of 360 on the machine and a deductible temporary difference of 80 on the warranty. A new law cuts the rate to 20% from year 3. Pre-tax profit in year 2 was 700 and the tax expense before this change was 175.',
        steps: [
          'DTL at the old rate: `360 × 25% = 90`. At the new rate: `360 × 20% = 72`. It falls by 18, which is a gain',
          'DTA at the old rate: `80 × 25% = 20`. At the new rate: `80 × 20% = 16`. It falls by 4, which is a loss',
          'Net gain: `18 − 4 = 14`',
          'Income tax expense: `175 − 14 = 161`',
          'Net income: `700 − 161 = 539`, against `700 − 175 = 525` without the change',
          'Tax expense as a share of pre-tax profit: `161 ÷ 700 = **23.0%**`'
        ],
        answer: 'Taxes payable for year 2 do not move: the year’s tax is still at 25%. Only the deferred balances are remeasured. The 14 is a one-off that an analyst would strip out of year 2 profit.' } },
      { p: 'Run it the other way as a check. If the rate rose to 30%, the DTL would be `360 × 30% = 108` (up 18) and the DTA `80 × 30% = 24` (up 4). Tax expense would rise by 14 to 189.' },
      { table: { caption: 'Effect of a new tax rate on tax expense in the year the law passes', head: ['Company has', 'Rate falls', 'Rate rises'], rows: [
        ['Net DTL (DTL above DTA)', 'Expense falls, profit and equity rise', 'Expense rises, profit and equity fall'],
        ['Net DTA (DTA above DTL)', 'Expense rises, profit and equity fall', 'Expense falls, profit and equity rise']
      ] } },
      { h3: 'When only later years get the new rate' },
      { p: 'A law sometimes sets a rate for a date further ahead. Then you match each reversal to its own rate. Suppose instead that the 20% rate starts only in year 4. The machine’s difference of 360 reverses by 60 in year 3 (to 300) and by 300 in year 4. The DTL is `60 × 25% + 300 × 20% = 15 + 60 = 75`.' },
      { trap: 'A tax cut is good news for later cash flows, yet a company with a large net DTA reports a **lower** profit in the year of the cut, because its future deductions save less tax. Read which balance is larger before you answer.' },
      { key: 'New deferred tax balance = temporary difference × new rate. The change goes through tax expense at once: a rate cut helps a net DTL company and hurts a net DTA company.' }
    ] },

    { id: 'three-rates', h: 'Statutory, effective and cash tax rates', los: [2], blocks: [
      { p: 'Ask a shopkeeper what tax they pay and you could get three answers: the rate in the law, the rate in the accounts, or the share of profit that really left the bank. Analysts use all three and the exam asks you to keep them apart.' },
      { def: ['Statutory tax rate', 'The rate set by law on company profits in the country where the company is based. It is a fact about the country, not about the company’s results.'] },
      { formula: 'Effective tax rate = Income tax expense ÷ Pre-tax income', name: 'Effective tax rate (ETR)', vars: [['Income tax expense', 'current plus deferred tax, from the income statement'], ['Pre-tax income', 'accounting profit before tax']] },
      { formula: 'Cash tax rate = Cash taxes paid ÷ Pre-tax income', name: 'Cash tax rate', vars: [['Cash taxes paid', 'tax actually paid in the year, from the cash flow statement or its notes'], ['Pre-tax income', 'accounting profit before tax, the same denominator as the ETR']] },
      { p: 'If a question gives you the pieces but not the cash paid, work back from the expense. Remove the deferred part, which is not cash. Then remove any tax that is owed but still unpaid.' },
      { formula: 'Cash taxes paid = Income tax expense − Change in DTL + Change in DTA − Change in income tax payable', name: 'Finding cash taxes paid', vars: [['Change in DTL', 'rise in tax postponed to later years, which is not paid now'], ['Change in DTA', 'rise in tax paid early, which is paid now'], ['Change in income tax payable', 'rise in tax owed but not yet paid']] },
      { p: 'For the rest of the chapter we use a larger company. Vantry Group is an invented industrial group, based in a country with a statutory rate of 25%. Its amounts are in millions of dollars.' },
      { worked: { title: 'Worked example: Vantry’s three tax rates', setup: 'Vantry reports pre-tax income of 1,000 and income tax expense of 200. The tax note splits the expense into current tax of 176 and deferred tax of 24, meaning that the net DTL rose by 24. Income tax payable rose by 16 over the year.',
        steps: [
          'Statutory rate: 25%, from the law',
          'Effective rate: `200 ÷ 1,000 = 20.0%`',
          'Remove the deferred part: `200 − 24 = 176`. This is current tax, or taxes payable for the year',
          'Remove the part still owed: `176 − 16 = 160` paid in cash',
          'Cash rate: `160 ÷ 1,000 = **16.0%**`'
        ],
        answer: 'The law says 25%, the accounts say 20% and the bank account says 16%. Each gap has its own cause, and the causes are the useful part.' } },
      { fig: { type: 'bars', title: 'Vantry’s three tax rates for the same year', unit: '%', items: [['Statutory', 25, 'set by law'], ['Effective', 20, 'tax expense of 200 on 1,000'], ['Cash', 16, 'tax paid of 160 on 1,000']] } },
      { h3: 'What drives each gap' },
      { list: [
        '**Statutory to effective.** Profits earned in countries with other rates, permanent differences, tax credits, changes in the valuation allowance and changes in tax rates.',
        '**Effective to cash.** Temporary differences (the change in deferred tax), use of old tax losses, and the timing of payments to the tax office.'
      ] },
      { p: 'Read those two lines again, because they hold the main idea. An ordinary temporary difference does **not** change the effective rate. It lowers current tax and raises deferred tax by the same amount, so total expense stays put. Elmcroft’s machine cut its tax bill sharply in year 1, and its effective rate was still 25%.' },
      { trap: 'A question says that a company uses fast tax depreciation and asks what happens to its effective tax rate. The answer is nothing, if the tax rate is constant. The cash tax rate falls.' },
      { h3: 'What each rate is for' },
      { p: 'Use the **effective rate** when you forecast earnings, because it links pre-tax profit to net income. Use the **cash rate** when you forecast cash flow, because it shows what is really paid. A cash rate far below the effective rate for several years needs a question: is the company still investing heavily, or is a large bill on its way?' },
      { p: 'Be careful when profit is close to zero or negative. A tax expense of 9 on profit of 10 gives an effective rate of 90%, which says more about the tiny denominator than about tax. In a loss year with a tax benefit both numbers are negative: Pellow’s year 1 rate is `(−200) ÷ (−800) = 25%`.' },
      { key: 'Effective rate = tax expense ÷ pre-tax income; cash rate = cash tax paid ÷ pre-tax income. Temporary differences move the cash rate; permanent items, foreign rates and credits move the effective rate.' }
    ] },

    { id: 'reconciliation', h: 'The effective tax rate reconciliation', los: [2, 3], blocks: [
      { p: 'If your restaurant bill is not what you expected from the menu, you read it line by line: a service charge here, a discount there. Companies must publish the same kind of bill for tax. The **effective tax rate reconciliation** starts with the tax expected at the statutory rate and lists every item that leads to the tax actually charged. It can be shown in money, in percentages of pre-tax income, or both.' },
      { p: 'Vantry earns 600 at home (taxed at 25%), 300 in country B (15%) and 100 in country C (30%). During the year it also wrote down goodwill by 80, which its tax law never allows as a deduction. It made a gain of 72 on selling a subsidiary, which is tax-free. It earned a research credit of 12 and released 15 of its valuation allowance.' },
      { p: 'Two terms before the arithmetic. **Goodwill** is the extra a buyer pays for a business above the fair value of its separate assets and liabilities. A **subsidiary** is a company controlled by another. The goodwill loss and the gain are both inside the home profit of 600.' },
      { worked: { title: 'Worked example: building Vantry’s reconciliation', setup: 'Explain why the tax expense is 200 and not 250.',
        steps: [
          'Expected tax at the home rate: `1,000 × 25% = 250`',
          'Country B is taxed 10 points lower: `300 × (15% − 25%) = −30`',
          'Country C is taxed 5 points higher: `100 × (30% − 25%) = 5`',
          'Goodwill write-down that cannot be deducted: `80 × 25% = 20`, an increase',
          'Tax-free gain: `72 × 25% = 18`, a decrease',
          'Research credit: 12, a decrease. A credit cuts tax directly, so it is not multiplied by the rate',
          'Valuation allowance released: 15, a decrease',
          'Total: `250 − 30 + 5 + 20 − 18 − 12 − 15 = **200**`'
        ],
        answer: 'The seven lines explain the full gap of 50 between expected and reported tax, so the effective rate is 20.0% instead of 25.0%.' } },
      { table: { caption: 'Vantry’s rate reconciliation as it would appear in the notes', head: ['Item', '$ million', '% of pre-tax income', 'Likely to continue?'], rows: [
        ['Tax at the statutory rate', '250', '25.0', 'Yes'],
        ['Lower rate in country B', '−30', '−3.0', 'Yes, while the profit mix holds'],
        ['Higher rate in country C', '5', '0.5', 'Yes, while the profit mix holds'],
        ['Goodwill write-down', '20', '2.0', 'No'],
        ['Tax-free gain on sale', '−18', '−1.8', 'No'],
        ['Research credit', '−12', '−1.2', 'Usually, while the law allows'],
        ['Valuation allowance released', '−15', '−1.5', 'No'],
        ['Income tax expense', '200', '20.0', '']
      ] } },
      { h3: 'From the reported rate to a rate you can forecast with' },
      { p: 'A single year’s effective rate is a poor guide to the next one, because it mixes lasting items with one-offs. The job is to sort them, as in the last column. Then adjust **both** tax and pre-tax income for each one-off.' },
      { worked: { title: 'Worked example: Vantry’s underlying tax rate', setup: 'Remove the goodwill write-down, the tax-free gain and the allowance release from the year’s figures.',
        steps: [
          'Pre-tax income: add back the write-down and take out the gain: `1,000 + 80 − 72 = 1,008`',
          'Tax: the write-down and the gain had no tax effect, so nothing changes for them',
          'Tax: the allowance release cut the expense by 15, so add it back: `200 + 15 = 215`',
          'Underlying rate: `215 ÷ 1,008 = **21.33%**`',
          'Cross-check by country: home profit is `600 + 80 − 72 = 608`, so tax is `608 × 25% + 300 × 15% + 100 × 30% − 12 = 152 + 45 + 30 − 12 = 215`'
        ],
        answer: 'About 21.3% is a fairer starting point for next year than the reported 20.0%.' } },
      { p: 'The profit mix can move the rate by itself. Suppose next year Vantry earns 620 at home, 380 in country B and 100 in country C, with the same credit of 12. Tax is `620 × 25% + 380 × 15% + 100 × 30% − 12 = 155 + 57 + 30 − 12 = 230` on pre-tax income of 1,100, a rate of 20.91%. More profit in the low-tax country lowers the group’s rate although no law changed.' },
      { list: [
        '**Low-tax countries.** Ask how safe the low rate is. Special deals and tax holidays end, and many countries now apply a minimum tax to large international groups.',
        '**Large "other" lines.** They hide things. Ask for detail or compare with earlier years.',
        '**A rate that always lands near the forecast.** It can be a sign that the allowance is used to smooth earnings.',
        '**Long forecasts.** Many analysts move the rate slowly towards the statutory rates of the countries where the profit is earned, because special benefits rarely last for ever.'
      ] },
      { trap: 'Ordinary temporary differences such as faster tax depreciation do not appear in the reconciliation. It explains the tax **expense**, and they do not change it. If an option lists depreciation as the reason that the effective rate is below the statutory rate, it is wrong.' },
      { key: 'The reconciliation walks from statutory tax to reported tax. Sort its lines into lasting and one-off, adjust tax and pre-tax income for the one-offs, and forecast with the underlying rate.' }
    ] },

    { id: 'presentation', h: 'Where tax appears: recognition and presentation rules', los: [1, 3], blocks: [
      { p: 'You now know how each number is built. This section says where to look for it, and which rules decide what is shown.' },
      { list: [
        '**Income statement.** One line, income tax expense. The note splits it into current and deferred tax.',
        '**Balance sheet, current section.** Income tax payable (or receivable, if the company has overpaid). This is the ordinary bill, due soon.',
        '**Balance sheet, non-current section.** Deferred tax assets and deferred tax liabilities. Both IFRS and US GAAP class all of them as non-current, even if some will reverse next year.',
        '**Cash flow statement.** Under the indirect method, the deferred part of the expense is added back to net income, because no cash was paid. Cash taxes paid are shown or disclosed.',
        '**Notes.** The breakdown of deferred tax by cause, the losses carried forward and their expiry, and the rate reconciliation.'
      ] },
      { p: 'A company may show one **net** figure for DTAs and DTLs only when they belong together. Broadly, they must be due to the same tax authority and the company must be able to settle them against each other. A DTA in Brazil cannot be netted against a DTL in Japan. That is why many groups show both an asset and a liability on the same balance sheet.' },
      { h3: 'Tax follows the item' },
      { p: 'Not every gain goes through the income statement. Some go straight to equity or to **other comprehensive income** (OCI), a separate list of gains and losses that are kept out of net income. The deferred tax on such an item goes to the same place. It never touches income tax expense.' },
      { worked: { title: 'Worked example: a revalued piece of land', setup: 'An IFRS company with a 25% tax rate uses the revaluation model. Land bought for 500 is now carried at 700. The tax base stays at 500.',
        steps: [
          'Gain before tax: `700 − 500 = 200`, recorded in OCI and held in equity as a revaluation surplus',
          'Taxable temporary difference: `700 − 500 = 200`',
          'DTL: `200 × 25% = 50`',
          'The 50 is taken from the surplus, so equity rises by `200 − 50 = **150**`'
        ],
        answer: 'Assets rise by 200, the DTL by 50 and equity by 150. Net income and income tax expense do not move at all. So the change in the balance sheet DTL can be larger than the deferred tax in the income statement.' } },
      { h3: 'Differences that create no deferred tax' },
      { p: 'Two exceptions are worth knowing. First, no DTL is recorded on goodwill when it first arises in a takeover. Recording one would only make goodwill bigger, which would call for more deferred tax, and so on.' },
      { p: 'Second, a parent that controls when its subsidiaries pay dividends may leave out deferred tax on their kept profits, if it does not expect to bring that money home in the foreseeable future. The notes should mention such amounts, and an analyst can treat them as a possible future bill.' },
      { table: { caption: 'Deferred tax under IFRS and US GAAP', head: ['Point', 'IFRS', 'US GAAP'], rows: [
        ['Recording a DTA', 'Only the part that is probable to be used', 'In full, then reduced by a valuation allowance'],
        ['Tax rate used', 'Enacted or substantively enacted', 'Enacted only'],
        ['Upward revaluation of property', 'Allowed; deferred tax goes to equity', 'Not allowed, so the question does not arise'],
        ['Position on the balance sheet', 'Non-current', 'Non-current'],
        ['Discounting to present value', 'Not allowed', 'Not allowed'],
        ['Starting point of the reconciliation', 'Home rate, or a weighted average of the rates that apply', 'Home (federal) statutory rate']
      ] } },
      { p: 'The last row matters when you compare companies. If an IFRS company starts its reconciliation from a weighted average rate, the effect of low-tax countries is already in the first line and will not show as a separate item. Read the first line before you compare the rest.' },
      { trap: 'Deferred tax is **not discounted**, even when it will reverse in 20 years. The balance sheet figure can therefore overstate what the obligation is worth today. The exam likes to test this, and the last section uses it.' },
      { key: 'Deferred tax is non-current, undiscounted, and netted only within the same tax authority. Tax on an item goes wherever the item goes: to profit, or to equity.' }
    ] },

    { id: 'reading-the-note', h: 'Reading the deferred tax note', los: [3], blocks: [
      { p: 'The deferred tax note is one of the most informative pages in an annual report, because it compares the company’s accounting choices with what the tax law thinks. Here is Vantry’s, in millions of dollars. Assume a 25% rate on every line.' },
      { table: { caption: 'Vantry Group: deferred tax balances', head: ['Item', 'Last year', 'This year', 'Change'], rows: [
        ['DTL: property, plant and equipment', '240', '272', '+32'],
        ['DTL: development costs', '60', '48', '−12'],
        ['Total DTL', '300', '320', '+20'],
        ['DTA: warranties and other provisions', '40', '45', '+5'],
        ['DTA: tax losses carried forward', '90', '66', '−24'],
        ['Less: valuation allowance', '−35', '−20', '+15'],
        ['Net DTA', '95', '91', '−4'],
        ['Net DTL (total DTL less net DTA)', '205', '229', '+24']
      ] } },
      { worked: { title: 'Worked example: tying the note to the statements', setup: 'Show how the balances explain the year’s tax expense of 200, and read what each line says.',
        steps: [
          'Deferred tax expense: change in DTL minus change in net DTA is `20 − (−4) = 24`',
          'Income tax expense: current tax 176 plus deferred tax 24 is `176 + 24 = 200`, which agrees with the income statement',
          'Temporary difference on plant: divide the DTL by the rate: `272 ÷ 25% = 1,088`. The plant has been written down 1,088 further for tax than in the accounts',
          'Tax losses left: `66 ÷ 25% = 264`. This much future profit can still be earned tax-free',
          'Losses used this year: `24 ÷ 25% = 96` of taxable income was covered by old losses, which saved 24 of cash tax'
        ],
        answer: 'Dividing a deferred tax balance by the tax rate gives you the temporary difference behind it. That turns a tax note into information about the business.' } },
      { p: 'Now read it line by line, as an analyst would.' },
      { list: [
        '**Plant DTL up 32.** Vantry is still investing. New equipment gets its large early deductions, so the liability grows. It also hints that accounting depreciation is slower than tax depreciation. If the DTL is large next to those of similar companies, check whether the accounts use very long useful lives, which flatters profit.',
        '**Development DTL down 12.** Capitalised costs are being written off faster than new ones are added. Either projects are maturing or spending has slowed.',
        '**Provisions DTA up 5.** The company expects to pay more later for warranties and similar promises. The extra provision is `5 ÷ 25% = 20`. Costs are booked now and cash goes out later.',
        '**Losses DTA down 24.** Old losses are being used, so cash tax is low for now. At this year’s pace, about 96 a year, the remaining 264 lasts a little under three years. After that, cash tax rises.',
        '**Allowance down 15.** Management is more hopeful. This added 15 to net income without any sale being made.'
      ] },
      { h3: 'What the disclosures mean for the statements and ratios' },
      { p: 'Net income was `1,000 − 200 = 800`. Without the allowance release it would have been 785, so the net profit margin and earnings per share were helped by an estimate. On the cash side, deferred tax of 24 and the rise in tax payable of 16 mean that operating cash flow was 40 higher than if the whole expense had been paid. The tax payable is due soon, and the deferred part will be paid when investment slows.' },
      { tip: 'A quick quality check over several years: if the DTL on plant grows much faster than the plant itself, or the allowance falls while the business is weak, spend more time on that company’s accounting choices. The chapter on financial reporting quality takes this further.' },
      { trap: 'A falling DTA does not always mean bad news. It can fall because losses were used up by profits (good), because the allowance rose (bad), or because the tax rate was cut (one-off). The note tells you which.' },
      { key: 'Balance ÷ tax rate = the temporary difference. Change in DTL − change in net DTA = deferred tax expense. Ask of each line: why did it move, and will the cash follow?' }
    ] },

    { id: 'debt-or-equity', h: 'Is a deferred tax liability really debt?', los: [1, 3], blocks: [
      { p: 'If a friend lent you money with no interest and let you roll it over every year for as long as you stayed in business, would you count it as a debt? Many would say hardly. A deferred tax liability of a growing company looks a lot like that loan, and analysts must decide how to treat it before they calculate ratios.' },
      { p: 'Look at Elmcroft’s machine once more. One machine gives a DTL of 75, 90, 75 and 0 over four years. Now suppose that Elmcroft buys one such machine at the start of **every** year. In year 2 it has a one-year-old machine (75) and a two-year-old one (90), so the DTL is `75 + 90 = 165`. In year 3 it is `75 + 90 + 75 = 240`.' },
      { p: 'From year 4 the oldest machine adds nothing and a new one takes its place, so the total stays at 240. Each old difference reverses on time, but a new one replaces it. The total is never paid down, unless the company stops investing. If the last purchase is in year 4, the DTL drops to 165 in year 5, 75 in year 6 and 0 in year 7.' },
      { fig: { type: 'line', title: 'Elmcroft’s DTL with a new machine every year, and if buying stops', x: 'Year', y: 'DTL at year end ($ thousand)', yMin: 0, xTicks: [1, 2, 3, 4, 5, 6, 7], series: [{ name: 'Keeps buying', pts: [[1, 75], [2, 165], [3, 240], [4, 240], [5, 240], [6, 240], [7, 240]] }, { name: 'Stops after year 4', dash: true, pts: [[4, 240], [5, 165], [6, 75], [7, 0]] }] } },
      { p: 'And if machine prices rise, or the company buys more of them, the total keeps growing. So the question for the analyst is not "is it called a liability?" but "is cash likely to leave the company because of it, and when?"' },
      { table: { caption: 'Three ways to treat a DTL in analysis', head: ['Your judgement', 'Treat the DTL as', 'In a debt-to-equity ratio'], rows: [
        ['It will reverse and the tax will be paid', 'Debt', 'Add it to debt, ideally at present value'],
        ['It is not expected to reverse, because the company keeps growing or investing', 'Equity', 'Add it to equity, leave it out of debt'],
        ['Amount or timing of payment is too uncertain', 'Neither', 'Leave it out of both']
      ] } },
      { worked: { title: 'Worked example: one balance sheet, three ratios', setup: 'Vantry has interest-bearing debt of 2,000, a total DTL of 320 and equity of 5,000. Calculate debt-to-equity under each view, and return on equity with net income of 800.',
        steps: [
          'Leave the DTL out: `2,000 ÷ 5,000 = 0.400`',
          'Treat it as debt: `(2,000 + 320) ÷ 5,000 = 2,320 ÷ 5,000 = 0.464`',
          'Treat it as equity: `2,000 ÷ (5,000 + 320) = 2,000 ÷ 5,320 = **0.376**`',
          'Return on equity as reported: `800 ÷ 5,000 = 16.0%`. With the DTL in equity: `800 ÷ 5,320 = 15.04%`'
        ],
        answer: 'The same company looks more or less risky depending on one judgement. For Vantry, whose plant DTL is still growing, the equity view is reasonable for that part. The development DTL of 48 is already reversing, so it is closer to debt.' } },
      { trap: 'If a ratio uses **total liabilities**, the reported figure already contains the DTL. To treat it as equity you must take it out of liabilities and add it to equity. Vantry’s total liabilities are 3,520, so the ratio goes from `3,520 ÷ 5,000 = 0.704` to `3,200 ÷ 5,320 = 0.602`.' },
      { h3: 'Present value and deferred tax assets' },
      { p: 'When you treat a DTL as debt, remember that the balance sheet amount is not discounted. If the whole 320 were due in 8 years and the discount rate were 6%, it would be worth `320 ÷ 1.06⁸ = 200.77` today. On a calculator: `N = 8`, I/Y = 6, `PMT = 0`, `FV = 320`, compute `PV`. The reported 320 overstates the economic burden.' },
      { p: 'Apply the same honesty to DTAs. A DTA that will be used soon is worth close to its stated amount. One that depends on hopeful forecasts or on losses that expire is worth less, and a cautious analyst removes it from assets and equity. If you doubted all of Vantry’s net DTA of 91, equity would fall to `5,000 − 91 = 4,909` and debt-to-equity would be `2,000 ÷ 4,909 = 0.407`.' },
      { fig: { type: 'flow', title: 'Deciding what to do with a DTL', steps: [['Find the cause', 'Read the deferred tax note'], ['Ask if it reverses', 'Is the balance growing, flat or falling?'], ['Date the payment', 'Soon, far away or never?'], ['Adjust the ratios', 'Debt, equity or neither'], ['Do the same for peers', 'One treatment for all companies compared']] } },
      { p: 'The last step is easy to forget. A steel maker that owns a lot of equipment will have a far larger DTL than a consultancy, and a US company shows its doubtful DTAs differently from an IFRS one. Whatever view you take, apply it to every company in the comparison.' },
      { tip: 'Exam wording decides the answer. "Expected to reverse, resulting in tax payments" means liability. "Not expected to reverse" or "expected to keep growing" means equity. "Uncertain" means exclude it from both.' },
      { key: 'Treat a DTL as debt if it will reverse in cash, as equity if it will not, and as neither if you cannot tell. Then use the same treatment for every company you compare.' }
    ] }
  ],
  recap: [
    'Accounting profit follows accounting standards and pairs with income tax expense; taxable income follows tax law and pairs with taxes payable.',
    'Income tax expense = taxes payable + change in DTL − change in DTA.',
    'Temporary differences reverse and create deferred tax; permanent differences never reverse and change the effective tax rate instead.',
    'The tax base of an asset is what can still be deducted; the tax base of a liability is its carrying amount less what will be deductible later.',
    'An asset carried above its tax base gives a DTL; a liability carried above its tax base gives a DTA.',
    'Faster tax depreciation creates a DTL that rises while tax depreciation is larger and reverses when accounting depreciation is larger.',
    'Warranties, revenue taxed on receipt and unused tax losses create DTAs, which are worth something only if there is enough future taxable income.',
    'US GAAP shows doubtful DTAs through a valuation allowance; IFRS does not recognise them. Raising the allowance cuts profit, assets and equity but not cash.',
    'A new tax rate remeasures all deferred tax at once through tax expense: a cut helps a company with a net DTL and hurts one with a net DTA.',
    'The effective rate is tax expense ÷ pre-tax income; the cash rate is cash tax paid ÷ pre-tax income. Temporary differences move only the cash rate.',
    'The rate reconciliation shows why the effective rate differs from the statutory rate; forecast with a rate that leaves out one-off items.',
    'Deferred tax is non-current, is never discounted, and is netted only when the same tax authority is involved.',
    'In ratios, treat a DTL as debt if it will be paid, as equity if it will not reverse, and leave it out if it is too uncertain.'
  ],
  formulas: [
    ['Taxes payable (current tax)', 'Taxes payable = Taxable income × Tax rate'],
    ['Income tax expense', 'Income tax expense = Taxes payable + Change in DTL − Change in DTA'],
    ['Deferred tax balance', 'Deferred tax balance = (Carrying amount − Tax base) × Tax rate'],
    ['DTA from a tax loss', 'DTA = Unused tax loss × Tax rate'],
    ['Net deferred tax asset (US GAAP)', 'Net DTA = Gross DTA − Valuation allowance'],
    ['Effective tax rate', 'Effective tax rate = Income tax expense ÷ Pre-tax income'],
    ['Cash tax rate', 'Cash tax rate = Cash taxes paid ÷ Pre-tax income'],
    ['Cash taxes paid', 'Cash taxes paid = Income tax expense − Change in DTL + Change in DTA − Change in income tax payable'],
    ['Temporary difference behind a balance', 'Temporary difference = Deferred tax balance ÷ Tax rate']
  ],
  glossary: [
    ['Accounting profit', 'Profit before tax measured under IFRS or US GAAP.'],
    ['Taxable income', 'Profit measured under tax law, used to work out the tax bill.'],
    ['Taxes payable', 'Tax owed for the year on taxable income, also called current tax.'],
    ['Income tax expense', 'The tax charge on the income statement: current tax plus or minus deferred tax.'],
    ['Deferred tax liability (DTL)', 'Tax on profit already reported that will be paid in later years.'],
    ['Deferred tax asset (DTA)', 'A future tax saving from costs not yet deducted, income already taxed, or unused tax losses.'],
    ['Carrying amount', 'The value of an asset or liability on the balance sheet.'],
    ['Tax base', 'The value of an asset or liability under tax rules.'],
    ['Temporary difference', 'A gap between carrying amount and tax base that will reverse.'],
    ['Taxable temporary difference', 'One that adds to future taxable income and so creates a DTL.'],
    ['Deductible temporary difference', 'One that reduces future taxable income and so creates a DTA.'],
    ['Permanent difference', 'Income or cost that counts under one set of rules and never under the other.'],
    ['Reversal', 'The later years in which a temporary difference shrinks back towards zero.'],
    ['Tax loss carryforward', 'A past tax loss that can be deducted from future taxable income.'],
    ['Tax credit', 'An amount taken straight off the tax bill, not off taxable income.'],
    ['Valuation allowance', 'A US GAAP deduction from DTAs for the part that is not expected to be used.'],
    ['Substantively enacted', 'An IFRS term for a law that is all but final, so its tax rate can be used.'],
    ['Statutory tax rate', 'The company tax rate set by law.'],
    ['Effective tax rate', 'Income tax expense as a share of pre-tax income.'],
    ['Cash tax rate', 'Tax paid in cash as a share of pre-tax income.'],
    ['Rate reconciliation', 'The note that explains, item by item, why the effective rate differs from the statutory rate.'],
    ['Goodwill', 'The extra paid for a business above the fair value of its separate net assets.']
  ],
  checks: [
    ['1200/4', '300'], ['1000-300-240', '460'], ['1000-600', '400'], ['400*0.25', '100'], ['460*0.25', '115'], ['460*0.25-400*0.25', '15'], ['460*0.75', '345'],
    ['(400*0.25+(900-600)*0.25-240*0.25)/420*100', '27.38%'], ['420*0.25', '105'],
    ['(900-600)*0.25', '75.0'], ['200*0.25', '50.0'], ['40*0.25', '10.0'], ['30*0.25', '7.5'], ['20*0.25', '5.0'], ['240*0.25', '60.0'], ['90*0.25', '22.5'],
    ['[600,360,240,0].reduce((s,d)=>s+(1000-d)*0.25,0)', '700'], ['(1000-360)', '640'], ['(1000-360)*0.25', '160'], ['(1000-240)*0.25', '190'], ['1000*0.25', '250'],
    ['(1200-600-(1200-600-360))*0.25', '90'], ['(1000-360)*0.25+((600-240)-(900-600))*0.25', '175'], ['(1000-240)*0.25+(300-(600-240))*0.25', '175'],
    ['175*(1-Math.pow(1.08,-4))/0.08', '579.62'], ['100/1.08', '92.59'], ['160/1.08**2', '137.17'], ['190/1.08**3', '150.83'], ['250/1.08**4', '183.76'],
    ['100/1.08+160/1.08**2+190/1.08**3+250/1.08**4', '564.35'], ['175*(1-Math.pow(1.08,-4))/0.08-(100/1.08+160/1.08**2+190/1.08**3+250/1.08**4)', '15.27'],
    ['(1000-160)*0.25', '210'], ['(1000-80)*0.25', '230'], ['760*0.25', '190'], ['(1000-160)*0.25-(80-240)*0.25', '250'], ['2760*0.25', '690'],
    ['1000-360-160', '480'], ['480*0.25', '120'], ['1000-240-80', '680'], ['680*0.25', '170'], ['480*0.25+15+40', '175'],
    ['800*0.25', '200'], ['(800-300)*0.25', '125'], ['(700-500)*0.25', '50'], ['(700-500)*0.25+500*0.25', '175'],
    ['-800+200-60', '−660'], ['(140-(800-300)*0.25)', '15'], ['300-15', '285'], ['15/300*100', '5.0%'], ['1400/1400', '1.000'], ['1400/1340', '1.045'],
    ['360*0.20', '72'], ['80*0.20', '16'], ['(360-80)*0.05', '14'], ['175-(360-80)*0.05', '161'], ['700-161', '539'], ['700*0.75', '525'], ['(175-(360-80)*0.05)/700*100', '23.0%'],
    ['360*0.30', '108'], ['80*0.30', '24'], ['175+(360-80)*0.05', '189'], ['60*0.25+300*0.20', '75'],
    ['200/1000*100', '20.0%'], ['200-24-16', '160'], ['(200-24-16)/1000*100', '16.0%'],
    ['600*0.25-0+300*0.15+100*0.30+80*0.25-72*0.25-12-15', '200'], ['300*(0.15-0.25)', '−30'], ['100*0.05', '5'], ['80*0.25', '20'], ['72*0.25', '18'],
    ['1000+80-72', '1,008'], ['(608*0.25+300*0.15+100*0.30-12)/1008*100', '21.33%'], ['620*0.25+380*0.15+100*0.30-12', '230'], ['(620*0.25+380*0.15+100*0.30-12)/(620+380+100)*100', '20.91%'],
    ['(700-500)*0.75', '150'], ['240+60', '300'], ['272+48', '320'], ['40+90-35', '95'], ['45+66-20', '91'], ['300-95', '205'], ['320-91', '229'], ['229-205', '24'],
    ['272/0.25', '1,088'], ['66/0.25', '264'], ['24/0.25', '96'], ['5/0.25', '20'], ['1000-215', '785'], ['24+16', '40'],
    ['75+90', '165'], ['75+90+75', '240'], ['2000/5000', '0.400'], ['2320/5000', '0.464'], ['2000/5320', '0.376'], ['800/5000*100', '16.0%'], ['800/5320*100', '15.04%'],
    ['3520/5000', '0.704'], ['(3520-320)/(5000+320)', '0.602'], ['320/1.06**8', '200.77'], ['2000/(5000-91)', '0.407']
  ]
});
