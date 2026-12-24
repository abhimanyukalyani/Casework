/* Level I Financial Statement Analysis, Learning Module 12: Introduction to Financial Statement Modeling.
   Original teaching text written for this site. */
LESSON('r1-fsa-12', {
  minutes: 85,
  why: 'Everything so far in this topic looked backwards, at statements a company has already published. Investors are paid for being right about the statements it has not published yet. This chapter shows you how to build those future statements line by line, starting from sales, so that the income statement, cash flow statement and balance sheet all agree. Then it covers the judgement around the numbers: the mental habits that spoil forecasts, how competition and inflation move prices and costs, how far ahead to forecast and what to do after that. Valuation in the Equities topic starts from the output of a model like this one.',
  before: ['r1-fsa-02', 'r1-fsa-03', 'r1-fsa-04', 'r1-fsa-11'],
  outcomes: [
    'Build a sales-based pro forma company model, from revenue down to a linked income statement, cash flow statement and balance sheet',
    'Explain how behavioural biases distort analysts’ forecasts and recommend ways to correct each one',
    'Explain how a company’s competitive position, seen through Porter’s five forces, affects its prices and costs',
    'Explain how to forecast sales and costs for an industry and a company when prices are rising or falling',
    'Explain what to consider when choosing the explicit forecast horizon, and the choices an analyst makes in projecting beyond the short term'
  ],
  sections: [
    { id: 'what-is-a-model', h: 'What a pro forma model is, and the order you build it in', los: [0], blocks: [
      { p: 'Suppose a friend wants to open a second bakery and asks whether they can afford it. You would guess next year’s sales first, then flour and wages, then rent, loan interest and tax, and finally ask what the bank balance would look like. That is a financial model. An analyst does the same for a listed company, only more carefully.' },
      { def: ['Pro forma financial statements', 'Statements for periods that have not happened yet, built from stated assumptions. **Pro forma** is Latin for "as a matter of form"; here it simply means "projected".'] },
      { p: 'The model in this chapter is **sales-based**. Revenue is forecast first, and most other lines are then tied to it: cost of sales as a share of revenue, customers’ unpaid bills as a number of days of revenue, investment in equipment as whatever is needed to support the sales. Sales come first because activity drives almost everything else in a business.' },
      { p: 'An **assumption** is an input you choose, such as "volume grows 5%". A **driver** is the business quantity behind a line, such as units sold or market share. A good model keeps assumptions visible and separate from the calculations, so anyone can change one and see what happens.' },
      { fig: { type: 'flow', title: 'The order of work in a sales-based model', steps: [['1. Revenue', 'volume, price, market share'], ['2. Operating costs', 'cost of sales, selling and admin, depreciation'], ['3. Interest and tax', 'debt, cash and the tax rate give net income'], ['4. Balance sheet items', 'working capital and equipment'], ['5. Cash flow', 'cash is what is left over'], ['6. Check', 'does the balance sheet balance?']] } },
      { p: 'Why build all three statements when investors mostly quote earnings? Because a profit forecast on its own can be impossible. A company may look highly profitable and still run out of cash because customers pay slowly and factories must be built first. Linking the statements forces every sale to carry its cost in cash and assets.' },
      { h3: 'What to do before forecasting' },
      { p: 'Read the history first. Common-size statements and ratios (taught in the previous chapter, on financial analysis techniques) tell you what has been stable and what has moved. Strip out **non-recurring items**, such as a one-off lawsuit cost, because they should not be projected. Then learn the business: what it sells, to whom, against which rivals, and what management says it plans to do.' },
      { trap: 'A sales-based model does not mean every line is a fixed percentage of sales. Rent, head office pay, depreciation, interest and debt follow their own drivers. If an answer choice says all costs must move in proportion to revenue, reject it.' },
      { key: 'A sales-based pro forma model forecasts revenue first, ties the other lines to it or to their own drivers, and links all three statements so the forecast is possible as well as profitable.' }
    ] },

    { id: 'base-year', h: 'The company we will model, and what its history tells us', los: [0], blocks: [
      { p: 'Our invented company is Tamarin Cookware. It has two **segments**, which means two parts of the business reported separately. **Home** sells pans to households. **Trade** sells kitchen equipment to restaurants and hotels. All amounts are in millions of dollars unless we say otherwise. The year just finished is Year 0, the **base year**.' },
      { table: { caption: 'Tamarin’s Year 0 income statement ($ million)', head: ['Line', 'Year 0', '% of revenue'], rows: [
        ['Revenue: Home (5.0 million pans at $60)', '300.0', '60.0%'],
        ['Revenue: Trade (20% of a 1,000 market)', '200.0', '40.0%'],
        ['Total revenue', '500.0', '100.0%'],
        ['Cost of sales (excluding depreciation)', '(300.0)', '60.0%'],
        ['Gross profit', '200.0', '40.0%'],
        ['Selling, general and administrative (SG&A)', '(110.0)', '22.0%'],
        ['Depreciation', '(25.0)', '5.0%'],
        ['Operating profit (EBIT)', '65.0', '13.0%'],
        ['Net interest expense', '(8.0)', '1.6%'],
        ['Profit before tax', '57.0', '11.4%'],
        ['Tax at 25%', '(14.25)', '2.85%'],
        ['Net income', '42.75', '8.55%']
      ] } },
      { p: 'A few terms to refresh. **Cost of sales** (also called cost of goods sold, or COGS) is the direct cost of what was sold: metal, factory wages, packaging. **SG&A** covers selling, delivery, marketing and head office. **EBIT** is earnings before interest and tax. Many companies include depreciation inside cost of sales and SG&A; we show it on its own because it has its own driver.' },
      { table: { caption: 'Tamarin’s balance sheet at the end of Year 0 ($ million)', head: ['Assets', 'Amount', 'Liabilities and equity', 'Amount'], rows: [
        ['Cash', '50.0', 'Accounts payable', '45.0'],
        ['Accounts receivable', '50.0', 'Debt', '150.0'],
        ['Inventory', '60.0', 'Share capital', '80.0'],
        ['Property, plant and equipment (PP&E), net', '216.0', 'Retained earnings', '101.0'],
        ['Total', '376.0', 'Total', '376.0']
      ] } },
      { p: 'The base year must balance before you project anything. Here assets of 376 equal liabilities of 195 plus equity of 181. If your starting point is out by 1, every later year will be out by at least 1 and you will waste hours looking for the fault in the wrong place.' },
      { tip: 'Put history and forecast side by side. The first test of any forecast ratio is "how does this compare with the past, and what is my reason for the difference?"' },
      { key: 'Start from a clean, balanced base year turned into ratios: 60% cost of sales, 22% SG&A and a 13% operating margin are the anchor against which every Tamarin assumption is judged.' }
    ] },

    { id: 'revenue', h: 'Forecasting revenue: top-down, bottom-up and hybrid', los: [0], blocks: [
      { p: 'Imagine guessing next year’s takings for a cinema. You could start from the whole town’s spending on nights out and take the cinema’s slice. Or you could start inside the cinema: seats, showings, how full they are, ticket price. The first is **top-down**, the second is **bottom-up**. Analysts use both.' },
      { def: ['Top-down approach', 'Start with the economy or the industry and work down to the company. The two common versions are **growth relative to GDP** and **market growth times market share**.'] },
      { def: ['Bottom-up approach', 'Start with the company’s own pieces and add them up: price times volume, sales per store times number of stores, or revenue by product line, region or customer.'] },
      { h3: 'Growth relative to GDP' },
      { p: '**GDP** is the total value of goods and services an economy produces. **Nominal** GDP includes the effect of rising prices; **real** GDP removes it. An analyst may note that a company usually grows faster than nominal GDP and carry that link forward. Be careful how the link is stated, because "two percentage points faster" and "20% faster" are different rules.' },
      { worked: { title: 'Worked example: two ways to say "faster than GDP"', setup: 'Nominal GDP growth is forecast at 5% next year. Compare "GDP growth plus 2 percentage points" with "20% faster than GDP". Then repeat with GDP growth of 3%.',
        steps: [
          'Plus 2 points at 5%: `5% + 2% = 7%`',
          '20% faster at 5%: `5% × 1.20 = 6%`',
          'Plus 2 points at 3%: `3% + 2% = 5%`',
          '20% faster at 3%: `3% × 1.20 = 3.6%`'
        ],
        answer: 'The two rules differ, and the gap grows when the economy slows (5% against 3.6%). Read the wording of a question closely: "percentage points" is added, "percent faster" is multiplied.' } },
      { h3: 'Market growth and market share' },
      { p: 'A second top-down route forecasts the size of the company’s market and the slice it holds. **Market share** is company sales divided by total market sales. This suits a business where good industry data exist, such as restaurant equipment.' },
      { formula: 'Company revenue = Market size × Market share', name: 'Revenue from market share', where: 'Forecast the two parts separately, because they have different causes: the market follows the economy, the share follows the company’s competitive position.' },
      { h3: 'Price times volume' },
      { p: 'The simplest bottom-up route splits revenue into how many and how much each. It shows whether growth comes from selling more or charging more, which matters because the two carry very different costs.' },
      { formula: 'Revenue growth = (1 + Volume growth) × (1 + Price growth) − 1', name: 'Growth from volume and price', where: 'Adding the two rates is a quick approximation that misses the small extra from higher prices on the additional units.' },
      { worked: { title: 'Worked example: Tamarin’s Year 1 revenue', setup: 'Home (bottom-up): volume up 5% from 5.0 million pans, price up 4% from $60. Trade (top-down): the 1,000 million market grows 6.2% and Tamarin keeps its 20% share.',
        steps: [
          'Home volume: `5.0 × 1.05 = 5.25` million pans',
          'Home price: `$60 × 1.04 = $62.40`',
          'Home revenue: `5.25 × 62.40 = 327.6`',
          'Trade market: `1,000 × 1.062 = 1,062`',
          'Trade revenue: `1,062 × 20% = 212.4`',
          'Total revenue: `327.6 + 212.4 = **540.0**`',
          'Growth: `540 ÷ 500 − 1 = 8.0%`'
        ],
        answer: 'Year 1 revenue is $540 million, up 8.0%. Home grows 9.2% (`1.05 × 1.04 − 1`), not 9%, and Trade grows with its market at 6.2%.' } },
      { p: 'Using one method for Home and another for Trade is a **hybrid** approach. Hybrids are the most common in practice, and running two methods on the same number is a strong check. If the bottom-up sum implies that Tamarin takes 35% of a market where it has 20% today, one of the two forecasts is wrong or there is a story you need to be able to tell.' },
      { list: [
        '**Other bottom-up drivers**: stores times sales per store for retailers, rooms times occupancy times room rate for hotels, subscribers times fee for software, loans times interest rate for banks.',
        '**Capacity**: sales cannot exceed what factories, seats or staff can deliver, unless the capital spending forecast adds more.',
        '**New products and lost ones**: count what a new product adds after the sales it takes from old ones.',
        '**One-off sales**: leave out a single large order that will not repeat.'
      ] },
      { trap: 'A forecast built from sales per store times number of stores is bottom-up, even though it uses big totals. What makes a forecast top-down is where it starts: the economy or the industry, not the company’s own units.' },
      { key: 'Top-down starts from GDP or the market, bottom-up starts from the company’s own prices and units, a hybrid uses both; Tamarin’s Year 1 revenue comes to 540.0, up 8.0%.' }
    ] },

    { id: 'operating-costs', h: 'Forecasting costs down to operating profit', los: [0], blocks: [
      { p: 'Think of a taxi driver. Fuel rises with every kilometre. The licence fee is the same whether the car moves or not. Costs in a company divide the same way. A **variable cost** rises in step with activity; a **fixed cost** does not change with activity over the period in question. Sorting each line into these two groups is most of the work.' },
      { h3: 'Cost of sales' },
      { p: 'Cost of sales is mostly variable, so analysts usually forecast it as a percentage of revenue. It is also the largest cost for most makers and sellers of goods, so small errors matter: one percentage point on Tamarin’s 540 of sales is 5.4 of profit. Since gross margin is `100%` minus this percentage, forecasting one is forecasting the other.' },
      { formula: 'Cost of sales = Revenue × (1 − Gross margin)', name: 'Cost of sales from gross margin', where: 'Gross margin is gross profit divided by revenue.' },
      { p: 'Do not simply copy last year’s ratio. Ask what could move it. Where data allow, build the cost from its parts (metal, energy, labour) and from volumes. Compare the margin with rivals’ margins: a gap should have a reason, such as better technology, a stronger brand or a different sales channel. Check whether the company has fixed input prices in advance, a practice called **hedging**, because that delays the effect of a price jump.' },
      { p: 'For Tamarin we expect metal and factory wages to rise at about the pace of its own selling prices, so we hold cost of sales at 60% of revenue: `540 × 60% = 324.0`. A later section shows what happens when metal rises much faster.' },
      { h3: 'SG&A' },
      { p: 'SG&A is a mixture. Sales commissions, delivery and shop fees move with revenue. Head office pay, software and rent mostly do not. Some of these fixed costs still grow, with wage inflation or in steps when a new office opens. Treat the two parts separately whenever the notes let you.' },
      { tip: 'If a company does not split a cost, history gives a rough guide: the percentage change in the cost divided by the percentage change in revenue. If revenue rose 10% and the cost rose 7%, the cost behaved as if about 70% of it were variable.' },
      { p: 'In Year 0 Tamarin’s SG&A of 110 was 75 of selling and delivery cost (15% of revenue) and 35 of administration. For Year 1 we keep selling at 15% and grow administration by 4% for pay rises.' },
      { h3: 'Depreciation' },
      { p: '**Depreciation** spreads the cost of equipment over its useful life. It follows the stock of equipment, not this year’s sales. Tamarin’s depreciation was 25 on opening net PP&E of 200, which is 12.5%. We apply the same rate to Year 1’s opening balance of 216.' },
      { worked: { title: 'Worked example: Tamarin’s Year 1 operating profit', setup: 'Revenue is 540. Cost of sales is 60% of revenue, selling cost 15% of revenue, administration 35 growing 4%, depreciation 12.5% of opening PP&E of 216.',
        steps: [
          'Cost of sales: `540 × 0.60 = 324.0`, so gross profit is `540 − 324 = 216.0`',
          'Selling cost: `540 × 0.15 = 81.0`',
          'Administration: `35 × 1.04 = 36.4`',
          'SG&A: `81.0 + 36.4 = 117.4`',
          'Depreciation: `216 × 0.125 = 27.0`',
          'Operating profit: `216.0 − 117.4 − 27.0 = **71.6**`',
          'Operating margin: `71.6 ÷ 540 = 13.26%`'
        ],
        answer: 'EBIT rises from 65.0 to 71.6, which is 10.2%, on revenue growth of 8.0%.' } },
      { p: 'Why did profit grow faster than sales? Administration rose only 4% while revenue rose 8%, so fixed costs were spread over more pans. This is **operating leverage**: with fixed costs in place, a given percentage change in sales produces a larger percentage change in operating profit, in both directions. Had we lazily used 22% of revenue for all SG&A, the figure would have been 118.8 and we would have missed it.' },
      { p: 'A related idea is **economies of scale**: the average cost per unit falls as a company gets bigger. To see whether they exist in an industry, compare companies of different sizes. If the larger ones tend to have a lower cost of sales or SG&A as a percentage of revenue, scale helps, and you may let a growing company’s margin rise.' },
      { trap: 'Operating leverage comes from fixed operating costs. Interest does not create it. Interest creates financial leverage, which appears lower down, between EBIT and net income.' },
      { key: 'Forecast variable costs as a share of revenue and fixed costs from their own growth; for Tamarin that gives EBIT of 71.6 and a margin that rises to 13.26% because administration grows more slowly than sales.' }
    ] },

    { id: 'interest-tax', h: 'From operating profit to net income: interest, tax and shares', los: [0], blocks: [
      { p: 'Operating profit does not depend on how the company is financed. The lines below it do. Two households with the same salary keep different amounts if one has a large mortgage. So the next step needs three facts: how much debt, how much cash, and what tax rate.' },
      { h3: 'Interest' },
      { p: '**Interest expense** is debt times the interest rate, and **interest income** is cash times the rate earned on it. The notes to the accounts give the debt, its rates and when it falls due. Fixed-rate debt is easy to forecast. Floating-rate debt needs a view on market rates, and debt that must be replaced soon will be repriced at the new rate.' },
      { formula: 'Net interest expense = Debt × Interest rate on debt − Cash × Interest rate on cash', name: 'Net interest expense' },
      { p: 'Which balance should you use: opening, closing or average? The average is the most realistic, because debt changes during the year. But it creates a loop. Interest affects net income, net income affects cash, cash affects interest. This is called **circularity**. A spreadsheet can solve it by repeating the calculation until the numbers settle, but it makes models fragile. Using opening balances breaks the loop at a small cost in accuracy, and that is what we do here.' },
      { h3: 'Tax' },
      { list: [
        '**Statutory rate**: the rate set by law in the company’s home country.',
        '**Effective rate**: tax expense on the income statement divided by profit before tax. It is the usual choice for forecasting net income.',
        '**Cash tax rate**: tax actually paid divided by profit before tax. It is the one that matters for cash flow. The gap between it and the effective rate builds up as deferred tax, taught in the chapter on income taxes.'
      ] },
      { p: 'Take one-off items out before you project an effective rate, for example a tax refund from an old dispute. When a company earns profit in several countries, its rate is a weighted average, and it moves when the mix of profit moves.' },
      { worked: { title: 'Worked example: a tax rate that moves with the profit mix', setup: 'A company earns 70% of its profit in a country taxed at 25% and 30% in a country taxed at 15%. Next year the split is expected to be half and half.',
        steps: [
          'This year: `0.70 × 25% + 0.30 × 15% = 17.5% + 4.5% = 22.0%`',
          'Next year: `0.50 × 25% + 0.50 × 15% = 12.5% + 7.5% = 20.0%`'
        ],
        answer: 'The effective rate falls by two points although no law has changed. Growth in the low-tax country does the work.' } },
      { h3: 'Tamarin’s net income and earnings per share' },
      { worked: { title: 'Worked example: Tamarin’s Year 1 net income', setup: 'Opening debt is 150 at 6%. Opening cash is 50, earning 2%. The tax rate is 25%, all paid in cash in the year. There are 40 million shares and 40% of net income is paid as dividends.',
        steps: [
          'Interest expense: `150 × 6% = 9.0`',
          'Interest income: `50 × 2% = 1.0`',
          'Net interest: `9.0 − 1.0 = 8.0`',
          'Profit before tax: `71.6 − 8.0 = 63.6`',
          'Tax: `63.6 × 25% = 15.9`',
          'Net income: `63.6 − 15.9 = **47.7**`',
          'Earnings per share (EPS): `47.7 ÷ 40 = $1.19`',
          'Dividends: `47.7 × 40% = 19.08`, so `47.7 − 19.08 = 28.62` is retained'
        ],
        answer: 'Net income rises 11.6% from 42.75. Year 0 EPS was `42.75 ÷ 40 = $1.07`.' } },
      { p: 'Three more lines appear in some companies. Income from associates (companies it partly owns) is usually added after tax. The share of profit that belongs to outside owners of subsidiaries, **non-controlling interests**, is deducted before you reach the profit for the parent’s shareholders. And the share count itself changes with new issues, buybacks and employee share plans, so EPS can grow faster or slower than net income.' },
      { trap: 'For net income use the effective tax rate; for cash flow use the cash tax rate. The statutory rate is only a starting point and is rarely what a company with foreign operations pays.' },
      { key: 'Net income is EBIT minus net interest, times one minus the tax rate: `(71.6 − 8.0) × (1 − 0.25) = 47.7` for Tamarin; opening balances keep interest free of circularity.' }
    ] },

    { id: 'working-capital-capex', h: 'Working capital and capital investment', los: [0], blocks: [
      { p: 'If you run a market stall and customers pay you next month, but the supplier wants money today, growth hurts: every extra crate must be paid for before it brings in cash. The money tied up this way is **working capital**. For a model we use the operating part: receivables plus inventory minus payables.' },
      { h3: 'Working capital from days' },
      { p: 'The activity ratios you met in the previous chapter can be run backwards. There you had balances and found days. Here you assume the days and find the balances. Receivables and customers’ payment time are tied to revenue; inventory and payables are tied to cost of sales, because both are recorded at cost.' },
      { formula: 'Receivables = Days of sales outstanding × Revenue ÷ 365; Inventory = Days of inventory × Cost of sales ÷ 365; Payables = Days of payables × Cost of sales ÷ 365', name: 'Balances from days', where: 'We use year-end balances throughout, both to measure the days in the past and to project them.' },
      { p: 'In Year 0 Tamarin’s customers took `50 ÷ 500 × 365 = 36.5` days to pay. It held `60 ÷ 300 × 365 = 73` days of stock and took `45 ÷ 300 × 365 = 54.75` days to pay suppliers. We see no reason for any of these to change.' },
      { worked: { title: 'Worked example: Tamarin’s Year 1 working capital', setup: 'Revenue 540, cost of sales 324, days unchanged. Year 0 operating working capital was `50 + 60 − 45 = 65`.',
        steps: [
          'Receivables: `36.5 × 540 ÷ 365 = 54.0`',
          'Inventory: `73 × 324 ÷ 365 = 64.8`',
          'Payables: `54.75 × 324 ÷ 365 = 48.6`',
          'Operating working capital: `54.0 + 64.8 − 48.6 = 70.2`',
          'Increase: `70.2 − 65.0 = **5.2**`'
        ],
        answer: 'Supporting 40 of extra sales ties up another 5.2 of cash. It will be deducted in the cash flow statement.' } },
      { trap: 'An increase in receivables or inventory uses cash. An increase in payables provides cash, because the company has not paid yet. Mixing up these signs is the most common modelling slip.' },
      { h3: 'Capital spending and PP&E' },
      { p: '**Capital expenditure** (capex) is money spent on long-lived assets. Split it in your mind. **Maintenance capex** replaces what wears out and keeps today’s capacity. **Growth capex** adds capacity. Depreciation is a first guess for maintenance capex, but when equipment prices rise, replacing an old machine costs more than its depreciation, which is based on the old price.' },
      { p: 'Growth capex should follow from the sales forecast. If you project 8% more pans and the factory is already full, equipment must grow too. Management’s published investment plans are useful evidence here, though plans are not promises.' },
      { formula: 'Closing net PPE = Opening net PPE + Capex − Depreciation', name: 'PP&E roll-forward', where: 'PPE here is property, plant and equipment. Subtract the book value of anything sold as well. A roll-forward takes an opening balance, adds and subtracts the year’s changes, and arrives at the closing balance.' },
      { worked: { title: 'Worked example: Tamarin’s Year 1 PP&E', setup: 'Opening net PP&E is 216. Maintenance capex is set equal to depreciation of 27 and growth capex is 18 for a new production line.',
        steps: [
          'Capex: `27 + 18 = 45`',
          'Closing PP&E: `216 + 45 − 27 = **234**`',
          'Sense check, PP&E as a share of revenue: `234 ÷ 540 = 43.3%` against `216 ÷ 500 = 43.2%` before'
        ],
        answer: 'Equipment grows in line with sales, which is what you would expect of a factory that was already busy.' } },
      { key: 'Working capital follows revenue and cost of sales through days ratios; PP&E follows capex and depreciation; in both cases growth costs cash before it pays.' }
    ] },

    { id: 'linking', h: 'Linking the statements: cash flow and a balance sheet that ties', los: [0], blocks: [
      { p: 'You now have every piece. The cash flow statement collects them, and its last line, closing cash, goes on the balance sheet. If the balance sheet then balances without any help, the model hangs together. We use the **indirect method**: start from net income and adjust it to cash, as taught in the first cash flow chapter.' },
      { table: { caption: 'Tamarin’s Year 1 cash flow statement ($ million)', head: ['Line', 'Year 1', 'Where it comes from'], rows: [
        ['Net income', '47.70', 'income statement'],
        ['Add back depreciation', '27.00', 'income statement; not a cash cost'],
        ['Less increase in working capital', '(5.20)', 'balance sheet changes'],
        ['Cash flow from operations', '69.50', ''],
        ['Capital expenditure', '(45.00)', 'investment plan'],
        ['Debt repaid at year end', '(10.00)', 'loan agreement'],
        ['Dividends paid', '(19.08)', '40% of net income'],
        ['Change in cash', '(4.58)', ''],
        ['Opening cash', '50.00', 'last year’s balance sheet'],
        ['Closing cash', '45.42', 'to this year’s balance sheet']
      ] } },
      { p: 'Cash from operations less capex is `69.5 − 45.0 = 24.5`. That is what the business produced after investing in itself, before paying lenders back and rewarding shareholders. It did not quite cover the 29.08 of repayment and dividends, so cash fell by 4.58.' },
      { formula: 'Closing retained earnings = Opening retained earnings + Net income − Dividends', name: 'Retained earnings roll-forward' },
      { p: 'For Tamarin that is `101.0 + 47.70 − 19.08 = 129.62`. Now the balance sheet can be filled in completely.' },
      { table: { caption: 'Tamarin’s balance sheets, Year 0 and projected Year 1 ($ million)', head: ['Line', 'Year 0', 'Year 1', 'Source of the Year 1 figure'], rows: [
        ['Cash', '50.00', '45.42', 'cash flow statement'],
        ['Accounts receivable', '50.00', '54.00', '36.5 days of revenue'],
        ['Inventory', '60.00', '64.80', '73 days of cost of sales'],
        ['Net PP&E', '216.00', '234.00', 'PP&E roll-forward'],
        ['Total assets', '376.00', '398.22', ''],
        ['Accounts payable', '45.00', '48.60', '54.75 days of cost of sales'],
        ['Debt', '150.00', '140.00', '10 repaid'],
        ['Share capital', '80.00', '80.00', 'no shares issued'],
        ['Retained earnings', '101.00', '129.62', 'retained earnings roll-forward'],
        ['Total liabilities and equity', '376.00', '398.22', '']
      ] } },
      { p: 'Both sides are 398.22. This is a real test, not a formality: cash came from the cash flow statement and equity from the income statement, by separate routes, and they agree. It works because every balance sheet change was matched by an entry somewhere in the cash flow statement.' },
      { fig: { type: 'flow', title: 'How the three statements connect', steps: [['Income statement', 'net income 47.70, depreciation 27.00'], ['Cash flow statement', 'adjusts to cash; change in cash −4.58'], ['Balance sheet', 'closing cash 45.42, equity 209.62'], ['Next year', 'opening cash and debt set interest']] } },
      { h3: 'When it does not balance' },
      { p: 'The size of the gap is a clue. Suppose you added the 5.2 increase in working capital instead of subtracting it. Closing cash would be 55.82 and assets would exceed the other side by 10.4. A gap that is exactly twice a number in the model nearly always means a sign error on that number. A gap equal to a number means you left it out.' },
      { p: 'If projected cash turns negative, the model is telling you something useful: the plan needs funding. Add a short-term loan, cut the dividend or slow the investment, then see what the extra interest does to profit. Cash (or a credit line) acts as the **balancing item** in this way, but only after the statements have been linked properly.' },
      { trap: 'Never force the balance by typing a number into cash. Closing cash must come from the cash flow statement. A typed-in plug hides the error and carries it into every later year.' },
      { key: 'Closing cash comes from the cash flow statement and retained earnings from the income statement; when total assets equal total liabilities and equity, here 398.22 on each side, the statements are linked correctly.' }
    ] },

    { id: 'roll-scenarios', h: 'Rolling the model forward, sensitivity and scenarios', los: [0], blocks: [
      { p: 'One finished year is a template. Year 1’s closing balance sheet becomes Year 2’s opening one, and the same steps run again. For Years 2 and 3 we assume revenue growth of 7% and then 6%, cost of sales at 60%, selling cost at 15%, administration up 4% a year, unchanged days, capex of 8% of revenue, 10 of debt repaid each year and a 40% dividend payout.' },
      { table: { caption: 'Tamarin’s projections ($ million except EPS; calculated without rounding, shown to one decimal)', head: ['Line', 'Year 0', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '500.0', '540.0', '577.8', '612.5'],
        ['EBIT', '65.0', '71.6', '77.3', '82.4'],
        ['EBIT margin', '13.0%', '13.3%', '13.4%', '13.4%'],
        ['Net income', '42.8', '47.7', '52.4', '56.6'],
        ['EPS', '$1.07', '$1.19', '$1.31', '$1.42'],
        ['Cash from operations less capex', 'not shown', '24.5', '30.5', '34.5'],
        ['Closing cash', '50.0', '45.4', '45.0', '46.8'],
        ['Total assets', '376.0', '398.2', '423.1', '450.1']
      ] } },
      { h3: 'Does the forecast make sense?' },
      { p: 'Arithmetic that ties can still describe an impossible business. Compare the output with history, with rivals and with common sense. One strong test is **return on invested capital** (ROIC): operating profit after tax divided by the operating capital in the business. If ROIC climbs every year without a reason, you are assuming more profit from the same assets than the company has ever earned.' },
      { worked: { title: 'Worked example: testing Tamarin with ROIC', setup: 'Use operating working capital plus net PP&E at year end as invested capital, and a 25% tax rate.',
        steps: [
          'Year 0: `65.0 × (1 − 0.25) = 48.75` on capital of `65 + 216 = 281`, so `48.75 ÷ 281 = 17.3%`',
          'Year 1: `71.6 × (1 − 0.25) = 53.70` on capital of `70.2 + 234 = 304.2`, so `53.70 ÷ 304.2 = 17.7%`'
        ],
        answer: 'Returns stay close to where they were, so the forecast asks for steady performance and no miracle.' } },
      { h3: 'Sensitivity: change one input' },
      { p: '**Sensitivity analysis** changes one assumption at a time and records the effect. It tells you where to spend your research hours. Take Tamarin’s Year 1. If sales growth were one point lower (5 less revenue), EBIT would fall by the revenue lost less the variable costs saved: `5 × (1 − 0.60 − 0.15) = 1.25`. If the cost of sales ratio were one point higher, EBIT would fall by `540 × 1% = 5.4`. Getting gross margin right matters more than four times as much as getting growth right.' },
      { h3: 'Scenarios: change the whole story' },
      { p: '**Scenario analysis** changes several inputs together, in a combination that could really happen. In a weak economy, sales slow and discounting raises the cost ratio at the same time. Writing three honest stories is better than defending one number.' },
      { worked: { title: 'Worked example: three scenarios for Tamarin’s Year 1', setup: 'Downside: growth 2%, cost of sales 62%, probability 30%. Base: growth 8%, 60%, probability 50%. Upside: growth 12%, 59%, probability 20%. Selling cost stays 15% of revenue; administration 36.4, depreciation 27.0 and net interest 8.0 do not change.',
        steps: [
          'Downside revenue `500 × 1.02 = 510`; EBIT `510 × (1 − 0.62 − 0.15) − 36.4 − 27.0 = 53.9`',
          'Base EBIT, as before: `71.6`',
          'Upside revenue `500 × 1.12 = 560`; EBIT `560 × (1 − 0.59 − 0.15) − 36.4 − 27.0 = 82.2`',
          'Downside EPS: `(53.9 − 8.0) × 0.75 ÷ 40 = $0.86`',
          'Upside EPS: `(82.2 − 8.0) × 0.75 ÷ 40 = $1.39`',
          'Expected EPS, unrounded inputs: `0.30 × 0.8606 + 0.50 × 1.1925 + 0.20 × 1.3913 = **$1.13**`'
        ],
        answer: 'The probability-weighted EPS of $1.13 is below the base case of $1.19, because the bad case is both more likely and further from the middle than the good one. Quoting only the base case would hide that.' } },
      { fig: { type: 'bars', title: 'Tamarin’s Year 1 EPS in three scenarios', unit: '$', dp: 2, items: [['Downside', 0.86, 'probability 30%'], ['Base', 1.19, 'probability 50%'], ['Upside', 1.39, 'probability 20%']] } },
      { trap: 'Sensitivity analysis moves one input and holds the others still. Scenario analysis moves a set of related inputs together. Questions often describe one and offer the other’s name.' },
      { key: 'Each year’s closing balances open the next; test the output with ratios such as ROIC, use sensitivity to find the inputs that matter and scenarios to show the range.' }
    ] },

    { id: 'biases-one', h: 'Behavioural biases: overconfidence, illusion of control and conservatism', los: [1], blocks: [
      { p: 'Ask a group of drivers whether they drive better than average and far more than half will say yes. People misjudge in predictable directions, and analysts are people. A **behavioural bias** is a systematic error in judgement, one that leans the same way time after time rather than cancelling out. Because it is systematic, you can plan for it.' },
      { h3: 'Overconfidence' },
      { def: ['Overconfidence bias', 'Too much faith in one’s own ability to forecast. It shows up as ranges that are too narrow: outcomes fall outside them far more often than the analyst said they would.'] },
      { p: 'It often comes with a feeling of having done a lot of work. More research makes people surer much faster than it makes them more accurate. It is also stronger when the forecast goes against the crowd, because the analyst has invested effort in being different.' },
      { worked: { title: 'Worked example: checking an analyst’s confidence', setup: 'An analyst gave an 80% range with each of 20 past EPS forecasts, meaning "I am 80% sure the result will land in here". Results landed inside 11 times.',
        steps: [
          'Expected inside if the ranges were right: `20 × 80% = 16`',
          'Actual: `11 ÷ 20 = 55%`'
        ],
        answer: 'The analyst says 80% and delivers 55%. The ranges must be widened until about 16 in 20 results fall inside.' } },
      { p: '**Remedies.** Record every forecast with its range and compare it with the result, as above. Share forecasts and the record with colleagues, so the feedback cannot be ignored. Ask before publishing: "if I turn out to be wrong, what will have caused it?" Then use scenarios with ranges as wide as your record says they should be.' },
      { h3: 'Illusion of control' },
      { def: ['Illusion of control bias', 'The belief that one can influence or predict outcomes that are really outside one’s reach. In modelling it appears as ever more detail and ever more "expert" input, as if complexity made the future more certain.'] },
      { p: 'An analyst with 200 input rows feels in command. But each input is a guess, and a chain of guesses is weaker than any one of them. Suppose a forecast is right only if eight separate assumptions all hold and each is 80% likely and independent of the others. The chance that all eight hold is `0.80^8 = 16.8%`. Extra inputs can also be tuned until the model fits the past perfectly, which says nothing about the future.' },
      { p: '**Remedies.** Keep only the variables that matter and that can be checked against regular company disclosures or a long record of data. Let the sensitivity table from the last section decide which those are. Seek outside opinions only from people who have a view or knowledge the model lacks, and ask what they would add, not simply for more names to lean on.' },
      { eg: 'A lift passenger who presses the "close door" button five times feels more in charge. The lift is not faster. The sixth decimal place in a growth assumption does the same for an analyst.' },
      { h3: 'Conservatism' },
      { def: ['Conservatism bias', 'Being slow to change a view when new information arrives. It is also called **anchoring and adjustment**: the old forecast acts as an anchor, and the analyst moves from it by too little.'] },
      { p: 'The word has nothing to do with cautious accounting or with pessimism. An analyst with a very optimistic forecast who refuses to lower it shows conservatism bias. It is common because changing a published number is unpleasant and because rebuilding a complicated model is hard work.' },
      { p: 'Suppose Tamarin loses a large hotel customer and an honest rebuild would cut EPS from $1.20 to $0.90 at once. A conservative analyst trims to $1.10 after one quarter, $1.00 after two and $0.90 only after three. The final number is right, but readers were misled all the way there. A string of small revisions in the same direction is the fingerprint of this bias.' },
      { fig: { type: 'line', title: 'Conservatism: many small steps where one was justified', x: 'Quarters after the bad news', y: 'EPS forecast ($)', yMin: 0.8, series: [{ name: 'Biased forecast', pts: [[0, 1.20], [1, 1.10], [2, 1.00], [3, 0.90]] }, { name: 'Justified', pts: [[0, 0.90], [1, 0.90], [2, 0.90], [3, 0.90]], dash: true }] } },
      { p: '**Remedies.** Review forecasts on a fixed timetable, and after major news, with a rule that an unchanged number must be defended as fully as a changed one. Ask "if I were starting today with no earlier forecast, what would I write?" Keep the model simple enough to update quickly, since fewer variables make change easier.' },
      { trap: 'Overconfidence is about ranges that are too narrow. Illusion of control is about models that are too elaborate. Conservatism is about updates that are too small. Match the evidence in the question to one of these three pictures.' },
      { key: 'Overconfidence calls for tracked records and wider ranges, illusion of control for fewer and checkable variables, conservatism for scheduled reviews and models that are easy to update.' }
    ] },

    { id: 'biases-two', h: 'Representativeness and confirmation bias, and a routine that guards against all five', los: [1], blocks: [
      { h3: 'Representativeness' },
      { p: 'You meet a quiet person who loves poetry. Are they more likely to be a literature professor or a shop assistant? Many say professor, because the description fits. But there are vastly more shop assistants, so there are probably more poetry lovers among them too. Judging by resemblance and forgetting the numbers is **representativeness bias**.' },
      { def: ['Representativeness bias', 'Classifying something by how closely it resembles a familiar pattern, while neglecting how common that pattern is in the first place. The analyst’s most frequent form is **base-rate neglect**.'] },
      { p: 'A **base rate** is how often something happens in the whole group a case belongs to. Taking the company’s special features and story is called the **inside view**. Asking how companies of this kind usually turn out is called the **outside view**. Base-rate neglect means using only the inside view.' },
      { worked: { title: 'Worked example: the base rate behind a great story', setup: 'Out of 100 small companies that plan to grow 20% a year for five years, suppose 10 succeed. An impressive founder is found in 80% of the successes and in 30% of the failures. Tamarin’s small rival has an impressive founder. How likely is success?',
        steps: [
          'Successes with an impressive founder: `10 × 80% = 8`',
          'Failures with an impressive founder: `90 × 30% = 27`',
          'Chance of success given the founder: `8 ÷ (8 + 27) = **22.9%**`'
        ],
        answer: 'The good sign more than doubles the chance, from 10% to 22.9%, yet failure is still far more likely. The analyst who says "founder like this, sure to succeed" has forgotten the 27.' } },
      { p: '**Remedies.** Start with the outside view: gather a comparison group and record its typical growth, margins and failure rate. Then adjust for what truly sets this company apart, and write down both. A forecast that sits far outside what similar companies have achieved needs strong, specific evidence.' },
      { h3: 'Confirmation' },
      { def: ['Confirmation bias', 'Looking for, noticing and remembering evidence that supports an existing view, while ignoring or explaining away evidence against it.'] },
      { p: 'An analyst who likes a share talks mostly to the company’s own managers, who are naturally cheerful, and to investors who already own it. Each conversation feels like independent support. It is not. Management is a vital source, but it has an interest in the answer.' },
      { p: '**Remedies.** Seek out people who disagree: read a report by an analyst with a negative rating, or ask a colleague with no stake to argue the other side. Widen your sources beyond the company to customers, suppliers, competitors and industry data. Judge the evidence before you hear the conclusion someone wants you to draw.' },
      { table: { caption: 'The five biases at a glance', head: ['Bias', 'What you would see', 'Main remedy'], rows: [
        ['Overconfidence', 'Ranges too narrow; results often fall outside', 'Track results, share them, widen ranges, use scenarios'],
        ['Illusion of control', 'Huge models, too many inputs and experts', 'Keep only important variables that can be checked'],
        ['Conservatism (anchoring)', 'Small, late revisions in one direction', 'Scheduled reviews; simple, flexible models'],
        ['Representativeness', 'A vivid story, no base rate', 'Outside view first, then the inside view'],
        ['Confirmation', 'Only supportive sources quoted', 'Opposing analysts, wider sources than management']
      ] } },
      { p: 'You cannot switch biases off by knowing their names. What works is a routine: write the forecast and its range down with the reasons, name the evidence that would change your mind, set the date of the next review, and have someone else read it.' },
      { trap: 'Conservatism and confirmation both leave the forecast unchanged, for different reasons. The conservative analyst sees the new fact and moves too little. The analyst with confirmation bias avoids or dismisses the fact. Look for whether the evidence was accepted.' },
      { key: 'Representativeness is cured by base rates and the outside view, confirmation by hearing people who disagree; a written record with ranges, reasons and review dates helps with all five biases.' }
    ] },

    { id: 'porter', h: 'Competitive position: what Porter’s five forces do to prices and costs', los: [2], blocks: [
      { p: 'Two cafés sell the same coffee. One is the only café in an airport, the other is one of nine on a busy street. You do not need their accounts to know which one can raise prices. **Competitive position** means where a company stands against its rivals, suppliers and customers, and it decides how much of the price rises and cost savings in your model are believable.' },
      { p: 'Michael Porter’s **five forces** framework lists the five sources of pressure on an industry’s profit. The chapter on industry and competitive analysis teaches how to assess them in depth. Here the question is narrower: once you have judged each force, which lines of the forecast move, and in which direction?' },
      { table: { caption: 'From each force to the forecast', head: ['Force', 'When it is strong', 'Effect on prices', 'Effect on costs'], rows: [
        ['Threat of substitutes', 'Customers can meet the need another way', 'Capped: a rise sends buyers away', 'More spent on design and marketing'],
        ['Rivalry among existing firms', 'Many similar rivals, slow growth, high fixed costs', 'Pushed down by price cuts', 'Selling and marketing costs rise'],
        ['Bargaining power of suppliers', 'Few suppliers, hard to switch', 'Little direct effect', 'Input costs rise; hard to resist'],
        ['Bargaining power of buyers', 'A few large customers, easy to switch', 'Discounts, slower price rises', 'More service, longer credit to customers'],
        ['Threat of new entrants', 'Low barriers to starting up', 'Kept low to discourage entry', 'Spending to defend the position']
      ] } },
      { p: 'Four of the forces act mainly on what a company can charge. Supplier power acts mainly on what it pays. When all five are weak, companies have **pricing power**, the ability to raise prices without losing much business. When they are strong, any cost saving is soon handed to customers through lower prices, so do not let margins drift upwards in the model.' },
      { h3: 'Reading Tamarin’s two segments' },
      { p: 'Home cookware faces strong rivalry, easy entry by low-cost importers and powerful buyers, because a few supermarket chains choose what goes on the shelf. Trade is calmer: kitchens want approved equipment and service visits, switching is a nuisance, and there are few approved makers. So a forecast of Home prices up 4% needs more proof than the same forecast for Trade. Forces should be judged for each segment, since a company-wide average hides this.' },
      { worked: { title: 'Worked example: putting stronger rivalry into the model', setup: 'A rival opens a large factory. You now think Home must cut its price by 2% in Year 1 to keep its volume of 5.25 million pans, instead of raising it by 4%. Costs per pan do not change, so cost of sales stays at 324.0. Selling cost is still 15% of revenue.',
        steps: [
          'New Home price: `$60 × 0.98 = $58.80`',
          'New Home revenue: `5.25 × 58.80 = 308.7`, down `327.6 − 308.7 = 18.9`',
          'Total revenue: `308.7 + 212.4 = 521.1`',
          'Selling cost: `521.1 × 15% = 78.165`',
          'EBIT: `521.1 − 324.0 − 78.165 − 36.4 − 27.0 = **55.535**`',
          'Change in EBIT: `55.535 ÷ 71.6 − 1 = −22.4%`; margin `55.535 ÷ 521.1 = 10.7%`'
        ],
        answer: 'Revenue is only 3.5% lower than planned, yet operating profit is 22.4% lower. Price changes fall almost straight through to profit because the pans still cost the same to make.' } },
      { trap: 'After a price cut, do not recalculate cost of sales as 60% of the smaller revenue. The number of pans has not changed, so neither has their cost. The percentage rises, here to `324 ÷ 521.1 = 62.2%`.' },
      { h3: 'How the company has chosen to compete' },
      { p: 'Within any industry, a company tends to win in one of two ways. A **cost leader** produces more cheaply than rivals and can match price cuts and still earn a profit, so forecast low prices but watch that its cost ratio stays below theirs. A **differentiated** company offers something customers will pay extra for, such as design or reliability, so forecast firmer prices but higher spending on research and brand. A company with neither advantage is the most exposed to all five forces.' },
      { p: 'Forces change. A patent ends, a tariff arrives, an online channel lets newcomers in. Government rules and technology are not forces in Porter’s list, but they alter the strength of the five. So the forecast should say in which year you expect a force to strengthen, and the margin should bend from that year.' },
      { key: 'Substitutes, rivalry, buyers and entrants mainly limit prices, suppliers mainly raise costs; the stronger the forces, the harder it is to justify rising margins in a forecast.' }
    ] },

    { id: 'inflation-sales', h: 'Inflation and deflation: forecasting industry and company sales', los: [3], blocks: [
      { p: 'If everything in the shops costs 5% more next year, a shop that sells exactly the same goods will report 5% more revenue. It has not grown in any useful sense. **Inflation** is a general rise in prices; **deflation** is a general fall. When prices move, split every sales forecast into volume and price, because the two have different causes and different costs.' },
      { h3: 'The industry' },
      { p: 'For an industry, start from input costs and competition. If all producers face the same rise in a key input, and rivalry is moderate, the price rise usually reaches customers within some months. How much volume is then lost depends on the **price elasticity of demand**, the percentage change in quantity for each 1% change in price, taught in the first Economics chapter. Necessities with few substitutes lose little volume; optional purchases with many substitutes lose a lot.' },
      { p: 'Some industries live with falling prices for years, typically where technology keeps cutting production costs. There, revenue grows only if volume rises faster than price falls.' },
      { h3: 'The company within the industry' },
      { p: 'A single company cannot decide alone. If it raises prices ahead of rivals, it protects its margin per unit but may lose market share. If it waits, it gains share but earns less on each unit. If it is the market leader, others may follow. So your forecast must include a view on what rivals will do.' },
      { worked: { title: 'Worked example: industry and company sales under inflation', setup: 'An industry sells 2,000 million a year. Prices are expected to rise 5% and volume 2%. Orchard Paints has 200 million of sales, a 10% share. It plans to raise prices by only 3%, and you expect its volume to grow 4.5% as a result.',
        steps: [
          'Industry: `2,000 × 1.02 × 1.05 = 2,142`',
          'Orchard: `200 × 1.045 × 1.03 = 215.27`',
          'Orchard’s sales growth: `215.27 ÷ 200 − 1 = 7.6%`, against `2,142 ÷ 2,000 − 1 = 7.1%` for the industry',
          'New share: `215.27 ÷ 2,142 = 10.05%`'
        ],
        answer: 'Orchard’s share of sales value hardly moves, because its extra volume is offset by its lower price. Its share of units rises more. Whether this was wise depends on costs, which is the next section.' } },
      { p: 'For a company selling in several countries, forecast each region separately. Inflation differs, competitors differ, and high-inflation countries usually see their currencies weaken, so growth that looks strong in local money may vanish when converted into the reporting currency.' },
      { h3: 'Deflation: more sales, less profit' },
      { worked: { title: 'Worked example: falling prices at Quill Displays', setup: 'Quill sells screens. This year revenue is 400, variable costs 240 and fixed costs 100, so operating profit is 60. Next year prices fall 4%, volume rises 7%, variable cost per screen falls 2%, and fixed costs rise 3% with wages.',
        steps: [
          'Revenue: `400 × 1.07 × 0.96 = 410.88`, up 2.7%',
          'Variable costs: `240 × 1.07 × 0.98 = 251.66`',
          'Fixed costs: `100 × 1.03 = 103.00`',
          'Operating profit: `410.88 − 251.66 − 103.00 = **56.22**`'
        ],
        answer: 'Sales rise 2.7% and profit falls 6.3%. Prices fell faster than unit costs, and fixed costs went up while prices went down.' } },
      { trap: 'Rising revenue during inflation is not proof of rising demand. Remove the price effect before you call it growth. In deflation, watch the other side: revenue can be flat while unit volumes are strong.' },
      { key: 'Forecast volume and price separately for the industry, then ask whether the company will move its price before, with or after rivals; elasticity and competitors’ reactions decide the volume it keeps.' }
    ] },

    { id: 'inflation-costs', h: 'Inflation in costs: passing it on, or absorbing it', los: [3], blocks: [
      { p: 'A baker’s flour goes up. Does the loaf go up too, by how much, and do people still buy it? That is the question for every company under cost inflation. First work out how much its costs truly rise, then how much it can recover from customers.' },
      { h3: 'Step one: how much do costs rise?' },
      { p: 'An input matters in proportion to its share of cost. Suppose each Home pan sells for $60 and costs $36 to make: $15 of metal and $21 of everything else. If metal jumps 20%, cost per pan rises by `$15 × 20% = $3`, to $39. That is `3 ÷ 36 = 8.3%`, not 20%.' },
      { list: [
        '**Hedges and contracts** delay the effect. If half the metal was bought in advance at the old price, the first-year rise is $1.50, not $3. The rest arrives when the contracts run out, so put it in the following year.',
        '**Substitution** softens it. The company may switch to a cheaper alloy or redesign the product to use less.',
        '**Owning the supplier** changes it. A company that makes its own inputs, called vertical integration, is less exposed to their market price.',
        '**Productivity** offsets wage rises. If wages rise 6% and each worker makes 2% more, labour cost per unit rises `1.06 ÷ 1.02 − 1 = 3.9%`.',
        '**Inventory accounting** affects timing. Under first in, first out, older and cheaper stock reaches cost of sales first, so reported margins look better for a while (see the inventories chapter).'
      ] },
      { h3: 'Step two: how much is passed on?' },
      { p: '**Pass-through** is the part of a cost rise that a company recovers through higher selling prices. There are two natural targets and the exam likes to separate them. The company may try to recover the dollars, keeping gross profit per unit the same. Or it may try to keep the gross margin percentage the same, which needs a bigger price rise.' },
      { formula: 'Price to keep profit per unit = Old price + Rise in unit cost; Price to keep the margin = New unit cost ÷ (1 − Gross margin)', name: 'Two pass-through targets' },
      { worked: { title: 'Worked example: three responses to dearer metal', setup: 'Price $60, unit cost up from $36 to $39, current volume 5.0 million pans, price elasticity of demand `−1.2`. The old gross margin is 40% and total gross profit is `5.0 × 24 = 120.0` million.',
        steps: [
          'A, no price rise: profit per pan `60 − 39 = $21`, volume 5.0, total `5.0 × 21 = 105.0`',
          'B, recover the dollars: price `60 + 3 = $63`, up 5%, so volume changes `−1.2 × 5% = −6%` to 4.7; profit per pan $24; total `4.7 × 24 = 112.8`',
          'C, keep the 40% margin: price `39 ÷ 0.60 = $65`, up 8.33%, so volume changes `−1.2 × 8.33% = −10%` to 4.5; profit per pan $26; total `4.5 × 26 = 117.0`',
          'Margin in B: `24 ÷ 63 = 38.1%`; in A: `21 ÷ 60 = 35.0%`'
        ],
        answer: 'Even full pass-through leaves gross profit below the starting 120.0, because some customers leave. In this case, absorbing the cost is the worst choice.' } },
      { table: { caption: 'The three responses compared (gross profit in $ million)', head: ['Response', 'Price', 'Volume (million)', 'Gross margin', 'Gross profit'], rows: [
        ['Before the metal price rise', '$60', '5.0', '40.0%', '120.0'],
        ['A: absorb the rise', '$60', '5.0', '35.0%', '105.0'],
        ['B: recover the dollars', '$63', '4.7', '38.1%', '112.8'],
        ['C: keep the margin', '$65', '4.5', '40.0%', '117.0']
      ] } },
      { p: 'Do not read this as "always raise prices". The answer depends on elasticity. With more sensitive customers or rivals who hold their prices, response C would lose far more than 10% of volume. This is where the five forces meet inflation: a company with pricing power passes costs on quickly and in full, a company without it absorbs them.' },
      { p: 'Notice response B. Gross profit per pan is fully protected at $24, yet the gross margin falls from 40.0% to 38.1%. So a falling margin percentage in an inflationary year is not proof that the company failed to pass on its costs. The reverse is true when input costs fall and prices follow them down dollar for dollar: the margin percentage rises with no gain in profit per unit.' },
      { trap: 'Passing on a cost rise dollar for dollar lowers the gross margin percentage. To hold the percentage, price must rise by the same percentage as unit cost, here 8.33%.' },
      { p: 'Operating costs below gross profit feel inflation too, but unevenly. Pay and energy follow it quickly; rent often rises by a fixed amount in the lease; depreciation does not respond at all until old assets are replaced at new prices. That last point flatters profit in inflationary times while capex quietly rises.' },
      { key: 'Work out the cost rise from the input’s share of cost, then the pass-through from pricing power; recovering the dollars keeps unit profit but lowers the margin, and volume lost depends on elasticity.' }
    ] },

    { id: 'horizon', h: 'Choosing the explicit forecast horizon', los: [4], blocks: [
      { p: 'A weather forecaster gives you hour by hour for tomorrow, day by day for the week, and only averages for next spring. Analysts work the same way. The years you model line by line are the **explicit forecast horizon**. After that comes a simpler projection. How many years should be detailed?' },
      { list: [
        '**The investment holding period.** The horizon should cover at least the time you expect to own the share. A portfolio’s turnover, the share of its value replaced in a year, gives a rough measure: average holding period is about 1 divided by turnover.',
        '**The business cycle.** For a **cyclical** company, whose sales swing with the economy, the horizon should run long enough to include a normal middle year and not stop at a peak or a trough.',
        '**Company events.** A merger, a new factory or a restructuring takes years to show its full effect. Go far enough to see the benefits promised arrive or fail to.',
        '**The employer’s rules.** Many firms simply set a number of years that every analyst must use.'
      ] },
      { worked: { title: 'Worked example: holding period from turnover', setup: 'A fund replaces 25% of its portfolio each year.',
        steps: ['Average holding period: `1 ÷ 0.25 = 4` years'],
        answer: 'A model of at least four years fits this fund. A fund with 100% turnover holds shares for about one year, so near-term detail matters more to it.' } },
      { h3: 'Normalised, or mid-cycle, results' },
      { p: 'A cyclical company’s latest year can mislead badly. **Normalised earnings** are what the company would earn in a typical year, neither boom nor slump. The usual method takes a margin averaged over a full cycle and applies it to a mid-cycle level of sales.' },
      { worked: { title: 'Worked example: normalising a cyclical company', setup: 'Grove Machinery is at the top of its cycle: sales of 600 and an operating margin of 16%. Margins over the last five years, a full cycle, were 6%, 9%, 12%, 16% and 12%. You estimate mid-cycle sales at 540.',
        steps: [
          'Peak operating profit: `600 × 16% = 96.0`',
          'Average margin: `(6 + 9 + 12 + 16 + 12) ÷ 5 = 11%`',
          'Normalised operating profit: `540 × 11% = **59.4**`',
          'Peak against normal: `96.0 ÷ 59.4 − 1 = 61.6%`'
        ],
        answer: 'Building a long-term value on this year’s 96 would overstate the company’s ordinary earning power by more than 60%.' } },
      { p: 'Longer is not automatically better. Year 8 of a detailed model rests on the same few guesses as Year 4, with more rows. If the detail adds no information, it only feeds the illusion of control described earlier.' },
      { trap: 'The horizon is not chosen to make the valuation higher, and it need not equal the company’s life or its debt maturity. In questions, look for holding period, cyclicality, company events and employer policy.' },
      { key: 'Detail the years that cover the holding period, reach a normal mid-cycle year and allow big company changes to play out; use normalised earnings where the latest year is unusual.' }
    ] },

    { id: 'beyond-horizon', h: 'Beyond the horizon: long-term growth, terminal value and inflection points', los: [4], blocks: [
      { p: 'A share has no end date, so the forecast cannot just stop. Long-term projections often use simple trends: sales growth settling towards a sustainable rate, margins at a normal level. These are usually better guides than next year’s results, because temporary shocks fade out. But they come with three choices: how growth slows, how to value everything after the last year, and whether the past is a fair guide at all.' },
      { h3: 'Letting growth fade' },
      { p: 'No company can outgrow its economy for ever, or it would become the economy. So growth is brought down in steps towards a long-term rate close to nominal GDP growth or a little below. For Tamarin, growth was 6% in Year 3. A fade to a 3% long-term rate might run 5%, 4%, 3%, giving Year 6 revenue of `612.468 × 1.05 × 1.04 × 1.03 = 688.9`.' },
      { fig: { type: 'line', title: 'Tamarin’s sales growth fades towards a sustainable rate', x: 'Forecast year', y: 'Revenue growth (%)', yMin: 0, series: [{ name: 'Growth', pts: [[1, 8], [2, 7], [3, 6], [4, 5], [5, 4], [6, 3]] }] } },
      { h3: 'Terminal value, and why to handle it with care' },
      { def: ['Terminal value', 'The estimated value, at the end of the explicit forecast, of everything the company will earn after that date. Also called horizon value or continuing value.'] },
      { p: 'There are two common routes, both taught in the Equities chapters. The **multiple** route applies a price multiple, such as price to earnings, to the final year’s earnings. The **discounted cash flow** route treats cash flows as growing at a constant rate for ever.' },
      { formula: 'Terminal value = Cash flow in the first year after the horizon ÷ (r − g)', name: 'Terminal value with constant growth', vars: [['r', 'the return investors require each year'], ['g', 'the constant growth rate for ever, which must be below r']] },
      { worked: { title: 'Worked example: how much rests on the terminal value', setup: 'A company’s owners are forecast to receive 20, 22, 24, 26 and 28 at the ends of Years 1 to 5. The required return is 9% and long-term growth 3%. Then test growth of 4%.',
        steps: [
          'Present value of the five flows at 9%: `18.35 + 18.52 + 18.53 + 18.42 + 18.20 = 92.0`',
          'Year 6 cash flow: `28 × 1.03 = 28.84`',
          'Terminal value at Year 5: `28.84 ÷ (0.09 − 0.03) = 480.7`',
          'Its present value: `480.7 ÷ 1.09^5 = 312.4`',
          'Total value: `92.0 + 312.4 = **404.4**`, of which the terminal part is `312.4 ÷ 404.4 = 77%`',
          'With 4% growth: terminal value `28 × 1.04 ÷ (0.09 − 0.04) = 582.4`, worth `582.4 ÷ 1.09^5 = 378.5` today, total 470.5'
        ],
        answer: 'More than three quarters of the value comes from years nobody modelled in detail, and one extra point of growth adds 16% to the total. This is why the long-term assumptions deserve as much care as next year’s sales.' } },
      { list: [
        '**A historical multiple assumes the future resembles the past.** If the average price to earnings ratio of 15 was earned when growth was 8%, it is too high for a company now growing 3%. Use a multiple that fits the growth and returns after the horizon.',
        '**The final year must be a normal year.** A peak or trough in the last year is carried on for ever by either route. Normalise margins first.',
        '**Investment must match growth.** A company growing at 3% for ever needs less new capital than one growing at 6%, but it always needs some.',
        '**Growth for ever is a very strong claim.** A rate above long-run nominal GDP growth is not believable.'
      ] },
      { worked: { title: 'Worked example: making investment match long-term growth', setup: 'In Year 3 Tamarin grows 6%. Net income is 56.6. It adds 4.5 to working capital and 17.6 to net PP&E (capex less depreciation). Invested capital at the end of Year 3 is `79.6 + 268.6 = 348.2`. Suppose growth now settles at 3% and capital grows with sales.',
        steps: [
          'New investment in Year 3: `4.5 + 17.6 = 22.1`, leaving cash of `56.6 − 22.1 = 34.5`',
          'New investment needed for 3% growth: `348.2 × 3% = 10.4`',
          'Normalised cash on the same profit: `56.6 − 10.4 = 46.2`'
        ],
        answer: 'Carrying on the Year 3 cash flow of 34.5 while growing at only 3% would understate long-term cash by about a quarter. The opposite mistake, high growth with no investment, overstates it.' } },
      { h3: 'Inflection points' },
      { p: 'Trend lines assume tomorrow continues today. An **inflection point** is a moment when the future stops resembling the past: growth, margins or the rules of the industry change direction. Projecting straight through one is the largest error a long-term forecast can make.' },
      { list: [
        '**Economic disruption**: a crisis or a pandemic changes behaviour for good, not only for a year.',
        '**The stage of the business cycle**: a trend drawn through an expansion misses the turn.',
        '**Government action**: new regulation, tariffs, taxes or subsidies open or close a market.',
        '**Technology**: a better product turns a leader into a seller of things nobody needs.',
        '**Market saturation**: nearly everyone who wants the product already owns one.'
      ] },
      { worked: { title: 'Worked example: when a trend runs out of customers', setup: 'A service is used by 4 million of the 10 million households in a country, and user numbers have grown 12% a year. How long can that continue?',
        steps: [
          'After 8 years: `4 × 1.12^8 = 9.90` million',
          'After 9 years: `4 × 1.12^9 = 11.09` million, more than the 10 million that exist'
        ],
        answer: 'Within nine years the trend demands more users than there are households, so growth must slow well before then. Always test a long trend against the size of the market.' } },
      { trap: 'Terminal value formulas use the cash flow of the year after the horizon. If the question gives you the final forecast year’s cash flow, grow it by one year first.' },
      { key: 'Fade growth to a rate the economy can support, base the terminal value on a normal year with matching investment, and look for inflection points before extending any trend.' }
    ] }
  ],
  recap: [
    'A sales-based model forecasts revenue first, then operating costs, interest, tax, balance sheet items and cash, in that order.',
    'Top-down revenue starts from GDP or the market and share; bottom-up starts from the company’s prices, volumes or stores; hybrids combine them.',
    'Variable costs follow revenue, fixed costs follow their own growth, and depreciation follows the stock of equipment.',
    'Use opening balances for interest if you want to avoid circularity between interest, net income and cash.',
    'Receivables are driven by revenue; inventory and payables are driven by cost of sales; growth in working capital uses cash.',
    'Closing cash comes from the cash flow statement; if the balance sheet then balances, the statements are linked correctly.',
    'Sensitivity analysis changes one input; scenario analysis changes a consistent set of inputs together.',
    'Overconfidence gives ranges that are too narrow, illusion of control gives needless complexity, and conservatism gives updates that are too small.',
    'Representativeness neglects base rates, and confirmation bias hears only supportive evidence.',
    'Substitutes, rivalry, buyers and new entrants mainly limit prices; suppliers mainly raise costs.',
    'Under inflation or deflation, forecast volume and price separately, and allow for elasticity and rivals’ reactions.',
    'Passing on a cost rise dollar for dollar protects profit per unit but lowers the gross margin percentage.',
    'The explicit horizon depends on the holding period, the cycle, company events and the employer’s policy.',
    'Terminal value is often most of the total, so use a normal final year, modest growth, matching investment and a check for inflection points.'
  ],
  formulas: [
    ['Revenue from market share', 'Company revenue = Market size × Market share'],
    ['Revenue growth from volume and price', 'Revenue growth = (1 + Volume growth) × (1 + Price growth) − 1'],
    ['Cost of sales', 'Cost of sales = Revenue × (1 − Gross margin)'],
    ['Net interest expense', 'Net interest expense = Debt × Interest rate on debt − Cash × Interest rate on cash'],
    ['Net income', 'Net income = (EBIT − Net interest expense) × (1 − Tax rate)'],
    ['Receivables', 'Receivables = Days of sales outstanding × Revenue ÷ 365'],
    ['Inventory', 'Inventory = Days of inventory × Cost of sales ÷ 365'],
    ['Payables', 'Payables = Days of payables × Cost of sales ÷ 365'],
    ['PP&E roll-forward', 'Closing net PPE = Opening net PPE + Capex − Depreciation'],
    ['Retained earnings roll-forward', 'Closing retained earnings = Opening retained earnings + Net income − Dividends'],
    ['Price that recovers the cost in dollars', 'Price = Old price + Rise in unit cost'],
    ['Price that keeps the gross margin', 'Price = New unit cost ÷ (1 − Gross margin)'],
    ['Average holding period', 'Holding period = 1 ÷ Portfolio turnover'],
    ['Terminal value with constant growth', 'Terminal value = Cash flow in the first year after the horizon ÷ (r − g)']
  ],
  glossary: [
    ['Pro forma statements', 'Projected financial statements built from stated assumptions.'],
    ['Driver', 'The business quantity that determines a line in the model, such as units sold.'],
    ['Top-down forecast', 'A forecast that starts from the economy or industry and works down to the company.'],
    ['Bottom-up forecast', 'A forecast that starts from the company’s own units, prices, stores or products and adds them up.'],
    ['Hybrid forecast', 'A forecast that combines top-down and bottom-up methods.'],
    ['Operating leverage', 'The effect of fixed operating costs, which makes operating profit change by a larger percentage than sales.'],
    ['Economies of scale', 'A fall in average cost per unit as a company or its output grows.'],
    ['Effective tax rate', 'Income tax expense on the income statement divided by profit before tax.'],
    ['Cash tax rate', 'Tax paid in cash divided by profit before tax.'],
    ['Circularity', 'A loop in a model where interest depends on cash or debt, which depends on net income, which depends on interest.'],
    ['Maintenance capex', 'Capital spending that keeps existing capacity in working order.'],
    ['Growth capex', 'Capital spending that adds new capacity.'],
    ['Overconfidence bias', 'Too much faith in one’s own forecasts, seen in ranges that are too narrow.'],
    ['Illusion of control bias', 'The belief that more detail or more expert input makes uncertain outcomes predictable.'],
    ['Conservatism bias', 'Adjusting too little when new information arrives; also called anchoring and adjustment.'],
    ['Representativeness bias', 'Judging by resemblance to a pattern while neglecting how common the pattern is.'],
    ['Base rate', 'How often an outcome occurs in the whole group to which a case belongs.'],
    ['Confirmation bias', 'Seeking or believing only the evidence that supports an existing view.'],
    ['Pricing power', 'The ability to raise prices without losing much business.'],
    ['Pass-through', 'The part of a cost increase that a company recovers through higher selling prices.'],
    ['Explicit forecast horizon', 'The years that are modelled in detail, line by line.'],
    ['Normalised earnings', 'What a company would earn in a typical mid-cycle year.'],
    ['Terminal value', 'The value at the end of the explicit forecast of everything that comes after it.'],
    ['Inflection point', 'A moment when the future stops resembling the past, so old trends no longer hold.']
  ],
  checks: [
    ['300/500*100', '60.0%'], ['110/500*100', '22.0%'], ['500-300-110-25', '65.0'], ['65/500*100', '13.0%'], ['150*0.06-50*0.02', '8.0'], ['57*0.25', '14.25'], ['57/500*25', '2.85%'], ['57*0.75', '42.75'], ['42.75/5', '8.55%'],
    ['50+50+60+216', '376.0'], ['376-45-150-80', '101.0'], ['3*1.2', '3.6%'],
    ['5*1.05', '5.25'], ['60*1.04', '62.40'], ['5*1.05*60*1.04', '327.6'], ['1000*1.062', '1,062'], ['1062*0.2', '212.4'], ['300*1.05*1.04+200*1.062', '540.0'], ['(327.6/300-1)*100', '9.2%'],
    ['540*0.6', '324.0'], ['540*0.4', '216.0'], ['540*0.15', '81.0'], ['35*1.04', '36.4'], ['81+36.4', '117.4'], ['25/200*100', '12.5%'], ['216*0.125', '27.0'], ['540*0.25-36.4-27', '71.6'], ['71.6/540*100', '13.26%'], ['(71.6/65-1)*100', '10.2%'], ['540*0.22', '118.8'],
    ['0.7*25+0.3*15', '22.0%'], ['0.5*25+0.5*15', '20.0%'], ['71.6-8', '63.6'], ['63.6*0.25', '15.9'], ['63.6*0.75', '47.7'], ['47.7/40', '1.19'], ['42.75/40', '1.07'], ['47.7*0.4', '19.08'], ['47.7*0.6', '28.62'], ['(47.7/42.75-1)*100', '11.6%'],
    ['50/500*365', '36.5'], ['60/300*365', '73'], ['45/300*365', '54.75'], ['50/500*540', '54.0'], ['60/300*324', '64.8'], ['45/300*324', '48.6'], ['65*1.08', '70.2'], ['65*0.08', '5.2'], ['216+45-27', '234'], ['234/540*100', '43.3%'], ['216/500*100', '43.2%'],
    ['47.7+27-5.2', '69.50'], ['69.5-45', '24.5'], ['10+19.08', '29.08'], ['69.5-45-10-19.08', '−4.58'], ['50+69.5-45-29.08', '45.42'], ['101+47.7-19.08', '129.62'], ['45.42+54+64.8+234', '398.22'], ['48.6+140+80+129.62', '398.22'], ['80+129.62', '209.62'], ['45.42+2*5.2', '55.82'], ['2*5.2', '10.4'],
    ['540*1.07', '577.8'], ['540*1.07*1.06', '612.5'], ['577.8*0.25-36.4*1.04-234*0.125', '77.3'], ['612.468*0.25-36.4*1.04*1.04-(234*0.875+46.224)*0.125', '82.4'], ['(577.8*0.25-36.4*1.04-234*0.125)/577.8*100', '13.4%'],
    ['(577.8*0.25-36.4*1.04-29.25-140*0.06+45.42*0.02)*0.75', '52.4'], ['(577.8*0.25-36.4*1.04-29.25-140*0.06+45.42*0.02)*0.75/40', '1.31'],
    ['(612.468*0.25-36.4*1.0816-31.37175-130*0.06+44.96558*0.02)*0.75', '56.6'], ['(612.468*0.25-36.4*1.0816-31.37175-130*0.06+44.96558*0.02)*0.75/40', '1.42'],
    ['52.3893+29.25-0.13*(577.8-540)-0.08*577.8', '30.5'], ['56.605741+31.37175-0.13*(612.468-577.8)-0.08*612.468', '34.5'], ['45.42+30.5013-10-0.4*52.3893', '45.0'], ['44.96558+34.47321-10-0.4*56.605741', '46.8'],
    ['0.22*577.8+44.96558+234*0.875+46.224', '423.1'], ['0.22*612.468+46.796495+268.59969', '450.1'],
    ['65*0.75', '48.75'], ['65+216', '281'], ['48.75/281*100', '17.3%'], ['71.6*0.75', '53.70'], ['70.2+234', '304.2'], ['53.7/304.2*100', '17.7%'], ['5*0.25', '1.25'], ['540*0.01', '5.4'],
    ['510*0.23-63.4', '53.9'], ['560*0.26-63.4', '82.2'], ['45.9*0.75/40', '0.86'], ['45.9*0.75/40', '0.8606'], ['74.2*0.75/40', '1.39'], ['74.2*0.75/40', '1.3913'], ['47.7/40', '1.1925'], ['((0.3*53.9+0.5*71.6+0.2*82.2)-8)*0.75/40', '1.13'],
    ['20*0.8', '16'], ['11/20*100', '55%'], ['Math.pow(0.8,8)*100', '16.8%'], ['90*0.3', '27'], ['8/35*100', '22.9%'],
    ['60*0.98', '58.80'], ['5.25*58.8', '308.7'], ['327.6-308.7', '18.9'], ['308.7+212.4', '521.1'], ['521.1*0.15', '78.165'], ['71.6-18.9*0.85', '55.535'], ['-18.9*0.85/71.6*100', '−22.4%'], ['55.535/521.1*100', '10.7%'], ['18.9/540*100', '3.5%'], ['324/521.1*100', '62.2%'],
    ['2000*1.02*1.05', '2,142'], ['200*1.045*1.03', '215.27'], ['(1.045*1.03-1)*100', '7.6%'], ['(1.02*1.05-1)*100', '7.1%'], ['215.27/2142*100', '10.05%'],
    ['400*1.07*0.96', '410.88'], ['(1.07*0.96-1)*100', '2.7%'], ['240*1.07*0.98', '251.66'], ['410.88-251.664-103', '56.22'], ['(1-56.216/60)*100', '6.3%'],
    ['3/36*100', '8.3%'], ['15*0.5*0.2', '1.50'], ['(1.06/1.02-1)*100', '3.9%'], ['5*21', '105.0'], ['5*(1-0.06)*24', '112.8'], ['39/0.6', '65'], ['(65/60-1)*100', '8.33%'], ['5*(1-1.2*5/60)', '4.5'], ['4.5*26', '117.0'], ['24/63*100', '38.1%'], ['21/60*100', '35.0%'],
    ['1/0.25', '4'], ['600*0.16', '96.0'], ['(6+9+12+16+12)/5', '11%'], ['540*0.11', '59.4'], ['(96/59.4-1)*100', '61.6%'],
    ['540*1.07*1.06', '612.468'], ['612.468*1.05*1.04*1.03', '688.9'],
    ['20/1.09', '18.35'], ['22/1.09**2', '18.52'], ['24/1.09**3', '18.53'], ['26/1.09**4', '18.42'], ['28/1.09**5', '18.20'], ['20/1.09+22/1.09**2+24/1.09**3+26/1.09**4+28/1.09**5', '92.0'], ['28*1.03', '28.84'], ['28.84/0.06', '480.7'], ['28.84/0.06/1.09**5', '312.4'], ['92.0151+312.4004', '404.4'], ['312.4/404.4*100', '77%'], ['28*1.04/0.05', '582.4'], ['582.4/1.09**5', '378.5'], ['92.0151+378.52', '470.5'], ['(470.535/404.416-1)*100', '16%'],
    ['0.13*(612.468-577.8)', '4.5'], ['0.08*612.468-31.37175', '17.6'], ['0.13*612.468', '79.6'], ['250.974+48.99744-31.37175', '268.6'], ['0.13*612.468+268.59969', '348.2'], ['4.50684+17.62569', '22.1'], ['348.2205*0.03', '10.4'], ['56.6057-10.4466', '46.2'],
    ['4*1.12**8', '9.90'], ['4*1.12**9', '11.09']
  ]
});
