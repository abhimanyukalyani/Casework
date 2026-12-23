/* Level I Corporate Finance, Learning Module 4: Working Capital and Liquidity.
   Original teaching text written for this site. */
LESSON('r1-corp-04', {
  minutes: 90,
  why: 'A company can report a healthy profit and still be unable to pay its staff on Friday. This chapter explains how that happens and how managers prevent it. You learn to measure how long cash is locked up in stock and unpaid invoices, what it costs to free it, how to judge whether a company can meet its bills, and how it chooses between holding cash, borrowing short and borrowing long. Analysts use the same tools to compare companies and to spot trouble early.',
  before: ['r1-corp-01', 'r1-quant-01'],
  outcomes: [
    'Explain the cash conversion cycle, calculate it from its three parts, and compare the cycles of different companies',
    'Explain liquidity, where it comes from and what weakens it, and compare how liquid different companies are',
    'Describe what companies want from working capital and liquidity management, and compare the methods they use, including how much to hold, how to fund it and what each source of short-term money costs'
  ],
  sections: [
    { id: 'profit-not-cash', h: 'Why a profitable company can run out of cash', los: [0], blocks: [
      { p: 'Priya sells birthday cakes. On 1 June she spends $60 on flour, butter and boxes. On 10 June she sells the cakes to a café for $100, and the café says it will pay at the end of July. She has made a profit of $40. She also has no money to buy ingredients for the next order. Nothing has gone wrong with her business. Her cash is simply stuck, first in ingredients and then in the café’s promise to pay.' },
      { p: 'Companies live with the same gap every day. They pay for goods and wages first and collect from customers later. The money that fills the gap is called **working capital**, and running it well means keeping the gap funded without tying up more money than needed.' },
      { p: 'Two labels from the balance sheet come up on every page of this chapter. The balance sheet is the list of what a company owns (assets) and owes (liabilities) on one date.' },
      { list: [
        '**Current assets** should turn into cash, or be used up, within a year (or within one operating cycle, if that is longer). The main ones are cash, marketable securities, receivables and inventory.',
        '**Current liabilities** must be paid within the same time. The main ones are payables, unpaid (accrued) expenses, short-term loans and the part of long-term debt that falls due this year.'
      ] },
      { table: { caption: 'The everyday items of working capital', head: ['Item', 'Plain meaning', 'Priya’s version'], rows: [
        ['Inventory', 'Goods and materials not yet sold', 'Flour in the cupboard'],
        ['Accounts receivable', 'Sales made on credit and not yet collected', 'The café’s unpaid bill'],
        ['Accounts payable', 'Purchases on credit not yet paid for', 'Eggs she will pay for next week'],
        ['Marketable securities', 'Safe short-term investments that sell fast', 'Savings she can withdraw at once']
      ] } },
      { p: 'When a supplier lets you pay later, you are using **trade credit**. It is a loan in the form of goods. The same invoice is a receivable in the seller’s books and a payable in the buyer’s books.' },
      { h3: 'Our company for the chapter' },
      { p: '**Larkhill Kettles** is an invented company that makes kettles and sells them to shops. Last year it sold goods for $73.0 million. The **cost of goods sold (COGS)**, meaning the materials and factory work in the kettles it sold, was $43.8 million. After other running costs, interest and tax, it earned **net income** (profit after every cost) of $4.5 million.' },
      { table: { caption: 'Larkhill Kettles, last year ($ million)', head: ['Income statement', 'Amount', 'Working capital item', 'Average in the year'], rows: [
        ['Sales, all on credit', '73.0', 'Inventory', '10.8'],
        ['Cost of goods sold', '43.8', 'Receivables', '12.0'],
        ['Other running costs', '22.0', 'Payables', '3.6'],
        ['Interest', '1.2', '', ''],
        ['Tax', '1.5', '', ''],
        ['Net income', '4.5', '', '']
      ] } },
      { worked: { title: 'Worked example: growth that eats more than the profit', setup: 'Larkhill has cash tied up in inventory and receivables, less what suppliers are lending it. Suppose sales grow by 25% next year and these items grow in step.',
        steps: [
          'Money tied up now: `10.8 + 12.0 − 3.6 = 19.2`, so $19.2 million',
          'A 25% rise in that amount: `19.2 × 0.25 = **4.8**`, so $4.8 million',
          'Compare with last year’s whole net income of $4.5 million'
        ],
        answer: 'Growing by a quarter would soak up $4.8 million of cash, more than a full year of profit. This is why fast-growing, profitable companies so often need to borrow.' } },
      { trap: 'Profit and cash are different things. Sales are recorded when goods are delivered, not when the customer pays. A rising profit with rising receivables may bring in no extra cash at all.' },
      { key: 'Working capital is the money locked between paying for goods and being paid for them; it grows with sales, so growth uses cash.' }
    ] },

    { id: 'ccc-parts', h: 'The cash conversion cycle and its three parts', los: [0], blocks: [
      { p: 'How long was Priya’s cash stuck? You would count the days the ingredients sat with her, add the days the café took to pay, and take off any days her own suppliers let her wait. Companies do the same sum with averages. The result is the **cash conversion cycle**.' },
      { def: ['Cash conversion cycle (CCC)', 'The number of days between a company paying cash to its suppliers and receiving cash from its customers. It is the time each dollar spends locked up in operations.'] },
      { h3: 'Part 1: days of inventory on hand' },
      { p: '**Days of inventory on hand (DOH)** is how long goods sit in the company before they are sold. Divide the inventory by the cost of the goods sold in one day. Inventory is recorded at cost, so we compare it with cost and not with sales.' },
      { formula: 'DOH = Average inventory ÷ (COGS ÷ 365)', name: 'Days of inventory on hand', vars: [['DOH', 'days of inventory on hand'], ['COGS', 'cost of goods sold for the year']] },
      { eg: 'Your fridge holds 12 eggs and the family eats 3 a day. You have `12 ÷ 3 = 4` days of eggs on hand. Every formula in this section is that sum: the pile divided by the daily flow.' },
      { h3: 'Part 2: days of sales outstanding' },
      { p: '**Days of sales outstanding (DSO)** is how long customers take to pay. Divide receivables by one day of sales. Receivables are recorded at selling prices, so here we use sales. If the company also sells for cash, use credit sales only where you are given them.' },
      { formula: 'DSO = Average receivables ÷ (Sales ÷ 365)', name: 'Days of sales outstanding', vars: [['DSO', 'days of sales outstanding']] },
      { h3: 'Part 3: days of payables outstanding' },
      { p: '**Days of payables outstanding (DPO)** is how long the company takes to pay its own suppliers. Payables are bills for things bought, recorded at cost, so we use COGS for the daily flow.' },
      { formula: 'DPO = Average payables ÷ (COGS ÷ 365)', name: 'Days of payables outstanding', vars: [['DPO', 'days of payables outstanding']] },
      { h3: 'Putting the parts together' },
      { formula: 'CCC = DOH + DSO − DPO', name: 'Cash conversion cycle', vars: [['CCC', 'cash conversion cycle, in days']], where: 'DOH and DSO lock cash up, so they are added. DPO is time when the supplier is funding you, so it is taken off.' },
      { p: 'The first two parts together, `DOH + DSO`, are called the **operating cycle**: the time from receiving the goods to collecting the cash. The cash conversion cycle is the operating cycle less the days that suppliers fund.' },
      { worked: { title: 'Worked example: Larkhill’s cash conversion cycle', setup: 'Use average inventory of $10.8 million, receivables of $12.0 million and payables of $3.6 million, with sales of $73.0 million and COGS of $43.8 million.',
        steps: [
          'Cost of goods sold per day: `43.8 ÷ 365 = 0.12`, so $0.12 million a day',
          'Sales per day: `73.0 ÷ 365 = 0.20`, so $0.20 million a day',
          'Days of inventory: `10.8 ÷ 0.12 = 90` days',
          'Days of sales outstanding: `12.0 ÷ 0.20 = 60` days',
          'Days of payables: `3.6 ÷ 0.12 = 30` days',
          'Operating cycle: `90 + 60 = 150` days',
          'Cash conversion cycle: `90 + 60 − 30 = **120**` days'
        ],
        answer: 'A dollar Larkhill pays to a supplier comes back from a customer about 120 days, or four months, later.' } },
      { fig: { type: 'timeline', title: 'One batch of kettles: cash goes out at month 1 and comes back at month 5', from: 0, to: 5, unit: 'Month', flows: [[1, '−60', 'supplier'], [5, '+100', 'customer']], note: 'Months of 30 days. Materials arrive today, the kettles are sold on credit at month 3 (day 90), and no cash moves on either of those dates. The four months between the arrows are the 120-day cycle.' } },
      { p: 'Read the timeline as a story. Materials arrive on day 0. Larkhill pays the supplier 30 days later. The kettles are sold on day 90, and the shop pays 60 days after that, on day 150. Cash is out from day 30 to day 150, which is 120 days.' },
      { trap: 'DPO is subtracted, not added. The other common slip is dividing inventory by sales. Inventory and payables go with COGS; only receivables go with sales.' },
      { tip: 'A quick way to keep the signs straight: stock and customers hold your cash, so plus; suppliers lend you theirs, so minus.' },
      { key: '`CCC = DOH + DSO − DPO`: days in stock, plus days waiting for customers, less days your suppliers wait for you.' }
    ] },

    { id: 'ccc-care', h: 'Turnover, averages and other fine print', los: [0], blocks: [
      { h3: 'From turnover to days' },
      { p: 'Exam questions often give **turnover** ratios instead of days. Turnover counts how many times a year the pile is used up and replaced. It is the same information turned upside down. If you empty and refill the fridge 4 times a year, each fill lasts about 91 days.' },
      { formula: 'Days = 365 ÷ Turnover', name: 'Turning a turnover ratio into days', vars: [['Turnover', 'yearly flow divided by the average balance, such as COGS ÷ average inventory']] },
      { worked: { title: 'Worked example: Larkhill’s days from turnover', setup: 'Find each turnover, then turn it into days.',
        steps: [
          'Inventory turnover: `43.8 ÷ 10.8 = 4.0556` times, so `365 ÷ 4.0556 = 90` days',
          'Receivables turnover: `73.0 ÷ 12.0 = 6.0833` times, so `365 ÷ 6.0833 = 60` days',
          'Payables turnover: `43.8 ÷ 3.6 = 12.1667` times, so `365 ÷ 12.1667 = 30` days'
        ],
        answer: 'The days match the direct method. High turnover means few days, and the other way round.' } },
      { h3: 'Average or closing balance' },
      { p: 'Sales and COGS build up over a year, but a balance sheet shows one day. The average of the opening and closing balances stands for the whole year better than the closing balance alone. Larkhill’s inventory opened the year at $10.2 million and closed at $11.4 million, so the average is `(10.2 + 11.4) ÷ 2 = 10.8`, or $10.8 million.' },
      { h3: 'COGS or purchases for payables' },
      { p: 'Payables come from what the company bought, not from what it sold. So a stricter DPO divides by **purchases**. You can work purchases out from the inventory account: what you sold plus any increase in what is left on the shelf.' },
      { formula: 'Purchases = COGS + Closing inventory − Opening inventory', name: 'Purchases for the year' },
      { worked: { title: 'Worked example: DPO using purchases', setup: 'Larkhill’s COGS is $43.8 million and inventory rose from $10.2 million to $11.4 million.',
        steps: [
          'Purchases: `43.8 + 11.4 − 10.2 = 45.0`, so $45.0 million',
          'Purchases per day: `45.0 ÷ 365 = 0.123288`',
          'DPO: `3.6 ÷ 0.123288 = **29.2**` days'
        ],
        answer: 'The answer is 29.2 days rather than 30, a small gap because inventory rose only a little. Use purchases if the question gives them or gives both inventory balances and asks for them; otherwise COGS is the usual choice.' } },
      { h3: 'What can fool you' },
      { list: [
        '**The date chosen.** A company whose busy season ends just before its year end shows low stock on the balance sheet. The rest of the year may look very different.',
        '**Tidying up for the photograph.** Managers can chase customers hard in the last week, sell receivables or delay orders to make the closing balances look lean. This is called window dressing. Averages of the four quarter ends help to see through it.',
        '**A mixture of businesses.** One figure for a group that runs shops and a bank tells you about neither.',
        '**A 360-day year.** Some textbooks and lenders use 360 days. Follow the question; use 365 if it says nothing.'
      ] },
      { trap: 'If you use 365 days for one part of the cycle, use 365 for all three. Mixing 360 and 365 gives a number that means nothing.' },
      { key: 'Days and turnover are the same fact turned upside down; use average balances, match each balance to the right flow, and distrust a single year-end snapshot.' }
    ] },

    { id: 'compare-ccc', h: 'Comparing the cycles of different companies', los: [0], blocks: [
      { p: 'A fishmonger holds stock for a day. A whisky maker holds it for years. Neither is badly run. So a cycle is only long or short compared with companies in the same line of business, or with the same company in earlier years.' },
      { p: 'Meet two more invented kettle sellers. **Quickpot** sells other makers’ kettles online: customers pay by card before the parcel leaves. **Bramwell** builds large boilers for hotels to order: each takes months to make and the hotels pay slowly.' },
      { table: { caption: 'Three companies, three cycles ($ million, average balances)', head: ['', 'Larkhill', 'Quickpot', 'Bramwell'], rows: [
        ['Sales', '73.0', '146.0', '36.5'],
        ['COGS', '43.8', '109.5', '21.9'],
        ['Inventory', '10.8', '9.0', '9.0'],
        ['Receivables', '12.0', '1.2', '7.5'],
        ['Payables', '3.6', '18.0', '2.7'],
        ['DOH (days)', '90', '30', '150'],
        ['DSO (days)', '60', '3', '75'],
        ['DPO (days)', '30', '60', '45'],
        ['CCC (days)', '120', '−27', '180']
      ] } },
      { worked: { title: 'Worked example: Quickpot’s negative cycle', setup: 'Work out Quickpot’s column.',
        steps: [
          'COGS per day: `109.5 ÷ 365 = 0.30`; sales per day: `146.0 ÷ 365 = 0.40`',
          'DOH: `9.0 ÷ 0.30 = 30` days',
          'DSO: `1.2 ÷ 0.40 = 3` days, the time card companies take to pass the money on',
          'DPO: `18.0 ÷ 0.30 = 60` days',
          'CCC: `30 + 3 − 60 = **−27**` days'
        ],
        answer: 'Quickpot collects from customers 27 days before it pays its suppliers. Its suppliers fund the business.' } },
      { p: 'Bramwell’s column works the same way: `9.0 ÷ 0.06 = 150`, `7.5 ÷ 0.10 = 75` and `2.7 ÷ 0.06 = 45`, so the cycle is `150 + 75 − 45 = 180` days.' },
      { fig: { type: 'bars', title: 'Cash conversion cycle in days', unit: 'days', items: [['Quickpot', -27, 'paid before it pays'], ['Larkhill', 120, 'four months out of pocket'], ['Bramwell', 180, 'six months out of pocket']] } },
      { h3: 'What a negative cycle does and does not mean' },
      { p: 'A **negative cash conversion cycle** is common where customers pay at once and suppliers wait: supermarkets, online sellers, and businesses that take subscriptions or deposits in advance. Growth then brings cash in. Quickpot’s operating working capital is `9.0 + 1.2 − 18.0 = −7.8`, so suppliers are lending it a net $7.8 million, and more sales mean a bigger loan.' },
      { p: 'The same effect works in reverse. If Quickpot’s sales fell by 20% and the balances fell in step, it would have to hand back `7.8 × 0.20 = 1.56`, or $1.56 million of cash, just when trade is weak. A negative cycle is a strength while sales hold up. It is not free money for ever.' },
      { h3: 'Reading a change over time' },
      { list: [
        '**DOH rising:** slower sales, goods going out of date, or a deliberate build-up before a launch.',
        '**DSO rising:** customers in difficulty, easier credit offered to win sales, or a shift towards slower-paying customers.',
        '**DPO rising:** better terms won from suppliers, or a company short of cash and paying late. The number is the same; the reasons are opposite.',
        '**DPO falling:** suppliers may have become nervous and cut their credit.'
      ] },
      { trap: 'A shorter cycle is not automatically better news. If it shortened because DPO jumped, check whether the company negotiated longer terms or is simply not paying its bills.' },
      { key: 'Compare cycles within an industry and over time, and always look at which of the three parts explains the difference.' }
    ] },

    { id: 'shorten-ccc', h: 'Shortening the cycle, and what each way costs', los: [0, 2], blocks: [
      { h3: 'What one day is worth' },
      { p: 'Larkhill starts a new batch of kettles every day, so at any moment about 120 days of batches have been paid for and not yet collected. You can put a price on one day of each part. One day of inventory is one day of COGS, $0.12 million. One day of receivables is one day of sales, $0.20 million. One day of payables is $0.12 million of supplier funding.' },
      { worked: { title: 'Worked example: checking the money tied up', setup: 'Rebuild Larkhill’s operating working capital from the days.',
        steps: [
          'Inventory: `90 × 0.12 = 10.8`',
          'Receivables: `60 × 0.20 = 12.0`',
          'Payables: `30 × 0.12 = 3.6`',
          'Tied up: `10.8 + 12.0 − 3.6 = 19.2`, so $19.2 million',
          'If that money costs 8% a year: `19.2 × 0.08 = **1.536**`, so $1.536 million a year'
        ],
        answer: 'Funding the 120-day cycle costs Larkhill about $1.5 million a year. A day saved on receivables frees more cash than a day saved on inventory, because selling prices are higher than costs.' } },
      { trap: 'Do not multiply the whole cycle by daily sales to get the money tied up. `120 × 0.20 = 24.0` overstates it, because inventory and payables run on cost and not on selling price.' },
      { h3: 'Three levers' },
      { p: 'You could free up cash at home by keeping no food in the house. You would also run out of milk at midnight. Every way of shortening the cycle has a cost like that, and the skill is to stop where the cost of the next day saved is more than the cash is worth.' },
      { table: { caption: 'Three levers and their price', head: ['Lever', 'How it is done', 'What it can cost'], rows: [
        ['Cut inventory days', 'Better forecasts, smaller and more frequent orders, share sales data with suppliers, drop slow lines', 'Empty shelves and lost sales, a stopped factory, lost bulk discounts, more deliveries'],
        ['Cut receivable days', 'Check credit first, invoice at once, chase late payers, shorten terms, give a discount for early payment, sell the invoices', 'Customers leave for easier terms, the discount itself, collection staff, factoring fees'],
        ['Raise payable days', 'Agree longer terms, pay on the due date and not before, use supplier finance', 'Lost early-payment discounts, higher prices, slower or no deliveries, damaged trust']
      ] } },
      { worked: { title: 'Worked example: the cash released by Larkhill’s plan', setup: 'Larkhill aims to cut DOH from 90 to 75, cut DSO from 60 to 50 and raise DPO from 30 to 40, with sales and COGS unchanged. Its bank charges 8% a year.',
        steps: [
          'Inventory: `15 × 0.12 = 1.8`, so $1.8 million released',
          'Receivables: `10 × 0.20 = 2.0`, so $2.0 million released',
          'Payables: `10 × 0.12 = 1.2`, so $1.2 million more supplier funding',
          'Total released: `1.8 + 2.0 + 1.2 = **5.0**`, so $5.0 million',
          'New cycle: `75 + 50 − 40 = 85` days, down 35',
          'Yearly interest saved: `5.0 × 0.08 = 0.40`, so $0.40 million before tax'
        ],
        answer: 'The $5.0 million arrives once. The $0.40 million saving comes every year for as long as the shorter cycle lasts.' } },
      { trap: 'Releasing working capital gives a one-off boost to operating cash flow. Do not project that boost into every future year. A company cannot cut its inventory by 15 days every year.' },
      { h3: 'When tighter credit is a bad idea' },
      { worked: { title: 'Worked example: losing customers to save ten days', setup: 'Larkhill shortens its terms so that customers pay in 50 days, and 2% of sales leave for a rival with easier terms. Assume all of its COGS falls when sales fall, so each lost dollar of sales loses 40 cents of **gross profit** (sales less COGS). Ignore the small savings in inventory and payables.',
        steps: [
          'Lost sales: `73.0 × 0.02 = 1.46`, so $1.46 million',
          'Lost gross profit: `1.46 × 0.40 = 0.584`, so $0.584 million a year',
          'New sales per day: `73.0 × 0.98 ÷ 365 = 0.196`',
          'New receivables: `50 × 0.196 = 9.8`, so `12.0 − 9.8 = 2.2` is released',
          'Interest saved: `2.2 × 0.08 = 0.176`, so $0.176 million a year',
          'Net effect: `0.176 − 0.584 = **−0.408**`, a loss of $0.408 million a year'
        ],
        answer: 'The cycle is ten days shorter and the company is worse off. Credit terms are part of the product, and customers notice them.' } },
      { h3: 'When an early-payment discount is worth giving' },
      { p: 'Instead of forcing customers to pay sooner, a seller can reward them. Terms of "1/10, net 60" mean: take 1% off if you pay within 10 days, or pay the full amount by day 60. The next section shows how to turn those terms into an interest rate. Here we count dollars.' },
      { worked: { title: 'Worked example: offering 1/10, net 60', setup: 'All of Larkhill’s customers pay on day 60 today. It expects half of its sales to move to the discount and be paid on day 10, with the other half still paid on day 60. Sales volume does not change.',
        steps: [
          'New average collection time: `0.5 × 10 + 0.5 × 60 = 35` days',
          'Cash released: `(60 − 35) × 0.20 = 5.0`, so $5.0 million',
          'Interest saved: `5.0 × 0.08 = 0.40`, so $0.40 million a year',
          'Cost of the discount: `73.0 × 0.5 × 0.01 = 0.365`, so $0.365 million a year',
          'Net gain: `0.40 − 0.365 = **0.035**`, so $0.035 million a year'
        ],
        answer: 'The discount just about pays for itself. At 2% the discount would cost $0.73 million to save $0.40 million, and Larkhill should not offer it unless it is short of other funding.' } },
      { p: 'Longer payables can also be arranged through a bank. In **supply chain finance** (also called reverse factoring), a bank pays the supplier early and the company pays the bank later. Everyone may gain, because the bank charges a rate based on the big buyer’s credit. But it can hide what is really bank borrowing inside payables, so analysts read the notes to the accounts for it.' },
      { key: 'Shortening the cycle releases cash once and saves financing cost every year, but each lever can lose sales, discounts or goodwill worth more than the saving.' }
    ] },

    { id: 'trade-credit', h: 'What trade credit really costs', los: [2], blocks: [
      { p: 'A shop sells you a $100 lamp and says: "$98 if you pay by the 10th, $100 if you pay by the 30th." It sounds like a small discount. Look at it the other way. You owe $98. For the right to keep that $98 for 20 more days, you pay $2. That is a loan, and we can work out its interest rate.' },
      { def: ['Terms of 2/10, net 30', 'Take 2% off if you pay within 10 days of the invoice. Otherwise the full (net) amount is due by day 30. The first number is the discount in percent, the second the last discount day, the third the due date.'] },
      { fig: { type: 'sides', title: 'Two ways to pay a $100 invoice on terms of 2/10, net 30', left: ['Take the discount', ['Pay $98 on day 10', 'The first 10 days of credit are free']], right: ['Give up the discount', ['Pay $100 on day 30', 'Keep $98 for 20 extra days, for $2']] } },
      { h3: 'Deriving the rate, line by line' },
      { list: [
        '**What you borrow:** the discounted price, 98. That is what you would have paid on day 10.',
        '**What the loan costs:** the discount you give up, 2.',
        '**How long it lasts:** from the last discount day to the due date, `30 − 10 = 20` days.',
        '**Rate for the loan period:** `2 ÷ 98 = 0.020408`, or 2.0408% for 20 days.',
        '**Loan periods in a year:** `365 ÷ 20 = 18.25`.',
        '**Compound it for a year:** `(1 + 0.020408)^18.25 − 1`.'
      ] },
      { p: 'Compounding is the same idea as in the chapter on returns: if you keep rolling the 20-day loan over all year, you pay interest on interest. The yearly rate with compounding is the **effective annual rate (EAR)**.' },
      { formula: 'EAR = (1 + d ÷ (1 − d))^(365 ÷ (N − D)) − 1', name: 'Effective annual cost of giving up a discount', vars: [['d', 'discount as a decimal, such as 0.02'], ['N', 'day the full amount is due (the net day)'], ['D', 'last day of the discount period']], where: 'The bracket is the growth of the amount owed over one loan period. The power is the number of such periods in a year.' },
      { worked: { title: 'Worked example: 2/10, net 30', setup: 'Larkhill’s steel supplier offers 2/10, net 30. What does it cost to pay on day 30?',
        steps: [
          'Rate for the period: `0.02 ÷ (1 − 0.02) = 0.020408`',
          'Length: `30 − 10 = 20` days, so the power is `365 ÷ 20 = 18.25`',
          '`1.020408^18.25 = 1.4459`',
          'Subtract 1: `EAR = **44.6%**`'
        ],
        answer: 'Giving up a 2% discount to keep the money for 20 days is like borrowing at 44.6% a year.' } },
      { tip: 'On the calculator: work out `2 ÷ 98`, add 1, press the `y^x` key, enter 18.25, press equals and subtract 1. Or use the money keys: `N = 20 ÷ 365 = 0.054795`, `PV = 98`, `PMT = 0`, `FV = −100`, then CPT I/Y gives 44.59.' },
      { p: 'Without compounding the rate is `0.020408 × 18.25 = 0.3724`, or 37.2%. That is a simple annual rate. It is fine for a rough check, but use the compounded rate unless the question asks for a simple one.' },
      { h3: 'Compared with a bank loan' },
      { p: 'Larkhill’s bank lends at 8% a year, charged as simple interest for the days used. Over 20 days that is `0.08 × 20 ÷ 365 = 0.4384%`. Compounded in the same way, `1.004384^18.25 − 1` is 8.3% a year. So a loan at 8.3% can replace one at 44.6%.' },
      { worked: { title: 'Worked example: borrow from the bank to take the discount', setup: 'Larkhill receives a $500,000 invoice on 2/10, net 30 and has no spare cash until day 30.',
        steps: [
          'Discounted price: `500,000 × 0.98 = 490,000`',
          'Borrow $490,000 on day 10 and pay the supplier',
          'Interest for 20 days: `490,000 × 0.08 × 20 ÷ 365 = 2,148`',
          'Repay on day 30: `490,000 + 2,148 = 492,148`',
          'Compared with paying the supplier $500,000 on day 30: `500,000 − 492,148 = **7,852**` saved'
        ],
        answer: 'Borrowing to pay early saves $7,852 on one invoice. The rule: take the discount whenever its annual cost is above your cost of borrowing.' } },
      { h3: 'How the terms change the answer' },
      { table: { caption: 'Cost of giving up the discount under different terms', head: ['Terms', 'Rate for the period', 'Extra days', 'EAR', 'Against a bank at 8.3%'], rows: [
        ['1/10, net 30', '1.0101%', '20', '20.1%', 'Take the discount'],
        ['2/10, net 30', '2.0408%', '20', '44.6%', 'Take the discount'],
        ['3/10, net 45', '3.0928%', '35', '37.4%', 'Take the discount'],
        ['2/10, net 60', '2.0408%', '50', '15.9%', 'Take the discount'],
        ['1/10, net 60', '1.0101%', '50', '7.6%', 'Skip it and pay on day 60']
      ] } },
      { p: 'Two patterns stand out. A bigger discount makes waiting dearer. A longer gap between the two dates makes it cheaper, because the same discount buys more days. On 1/10, net 60 the supplier is lending at 7.6%, less than the bank, so Larkhill should keep the supplier’s money.' },
      { p: 'If a buyer skips the discount and then pays late, on day 40, the extra days are 30 and the cost falls to `1.020408^(365 ÷ 30) − 1`, or 27.9%. Paying late, known as **stretching payables**, looks cheaper on paper. The formula leaves out late fees, a poorer credit record and a supplier who serves you last.' },
      { p: 'There is a link back to the cycle here. A company that starts taking discounts pays suppliers sooner, so its DPO falls and its cash conversion cycle gets longer. It is still better off when the discount beats its borrowing cost. The shortest cycle is not the goal; the lowest overall cost is.' },
      { trap: 'Three slips to avoid. The base is 98, not 100. The days are the gap between the two dates (20), not the full 30. And if you give up the discount, pay on the last day: paying on day 15 costs the full price for only 5 more days of credit.' },
      { key: 'Giving up 2/10, net 30 costs 44.6% a year: rate for the period `d ÷ (1 − d)`, compounded over the days between the discount date and the due date.' }
    ] },

    { id: 'net-working-capital', h: 'Total and net working capital', los: [0, 1], blocks: [
      { p: 'If you wanted to know whether a friend could pay this month’s bills, you would count the money in the bank and compare it with the bills. If you wanted to know how much money their corner shop needs to keep running, you would look at the stock and the unpaid tabs and ignore the bank account. Working capital has two versions for the same reason.' },
      { def: ['Total working capital', 'All current assets less all current liabilities. It asks: after paying everything due within a year, how much would be left?'] },
      { def: ['Net working capital', 'Current assets without cash and marketable securities, less current liabilities without short-term and current debt. It asks: how much money do day-to-day operations need?'] },
      { formula: 'Total working capital = Current assets − Current liabilities', name: 'Total working capital' },
      { formula: 'Net working capital = (Current assets − Cash − Marketable securities) − (Current liabilities − Short-term debt − Current part of long-term debt)', name: 'Net working capital' },
      { p: 'Cash and debt are left out of the second version because they are financing choices. Two shops with the same stock, customers and suppliers need the same operating money, even if one keeps a pile of cash and the other has a bank loan.' },
      { table: { caption: 'Current items at year end ($ million)', head: ['', 'Larkhill', 'Quickpot', 'Bramwell'], rows: [
        ['Cash', '2.2', '16.0', '0.6'],
        ['Marketable securities', '1.0', '8.0', '0.0'],
        ['Receivables', '12.4', '1.4', '7.8'],
        ['Inventory', '11.4', '9.6', '9.5'],
        ['Prepaid expenses', '0.6', '0.5', '0.3'],
        ['**Current assets**', '27.6', '35.5', '18.2'],
        ['Payables', '3.8', '19.0', '2.8'],
        ['Accrued expenses', '2.0', '6.0', '1.2'],
        ['Customer deposits', '0.0', '3.4', '0.0'],
        ['Short-term bank loans', '8.0', '0.0', '4.0'],
        ['Current part of long-term debt', '1.2', '0.0', '1.1'],
        ['**Current liabilities**', '15.0', '28.4', '9.1']
      ] } },
      { p: '**Prepaid expenses** are bills paid early, such as next year’s insurance. **Accrued expenses** are the opposite: costs already used but not yet paid, such as wages earned this week. These are closing balances, so they differ a little from the averages used for the cycle.' },
      { worked: { title: 'Worked example: both versions for Larkhill', setup: 'Use the first column of the table.',
        steps: [
          'Total working capital: `27.6 − 15.0 = **12.6**`, so $12.6 million',
          'Operating current assets: `27.6 − 2.2 − 1.0 = 24.4`',
          'Operating current liabilities: `15.0 − 8.0 − 1.2 = 5.8`',
          'Net working capital: `24.4 − 5.8 = **18.6**`, so $18.6 million'
        ],
        answer: 'Operations need $18.6 million. Total working capital is smaller because Larkhill has funded part of that need with $9.2 million of short-term debt and holds only $3.2 million of cash and securities.' } },
      { h3: 'Working capital compared with sales' },
      { p: 'A bigger company has bigger balances, so divide by sales before you compare. Net working capital to sales tells you how many cents of operating money each dollar of sales needs.' },
      { formula: 'Net working capital to sales = Net working capital ÷ Sales', name: 'Working capital intensity' },
      { table: { caption: 'Net working capital as a share of sales', head: ['', 'Net working capital ($ million)', 'Sales ($ million)', 'Share of sales'], rows: [
        ['Larkhill', '`24.4 − 5.8 = 18.6`', '73.0', '25.5%'],
        ['Quickpot', '`11.5 − 28.4 = −16.9`', '146.0', '−11.6%'],
        ['Bramwell', '`17.6 − 4.0 = 13.6`', '36.5', '37.3%']
      ] } },
      { p: 'The order is the same as for the cash conversion cycle: Quickpot needs the least and Bramwell the most. That makes sense, since both measures look at the same operating items, one in days and one in money. For each extra $1 of sales, expect Larkhill to need about 25 cents and Bramwell about 37 cents of extra funding.' },
      { trap: 'Read the question for which version it wants. "Net working capital" in many everyday sources means plain current assets less current liabilities. In this module it leaves out cash, marketable securities and short-term debt.' },
      { key: 'Total working capital compares everything current; net working capital strips out cash and debt to show what operations need.' }
    ] },

    { id: 'liquidity-sources', h: 'Liquidity and where it comes from', los: [1], blocks: [
      { p: 'Your car needs a $900 repair today. With $900 in the bank it is a dull afternoon. If you must sell your laptop by tonight for half its value, it is a bad one. If you own a flat but have no cash and no credit card, you are wealthy and stuck. The first person is liquid; the last is not.' },
      { def: ['Liquidity', 'A company’s ability to meet its short-term obligations, using assets that turn into cash quickly and at close to their full value, and credit it can count on.'] },
      { p: 'An asset is liquid if it can be sold **fast** and **without a big loss**. Both parts matter. Do not confuse this with **solvency**, which asks whether a company’s total assets are worth more than its total debts and whether it can carry its debt in the long run. A solvent company can still fail to pay a bill on Friday.' },
      { h3: 'Primary sources: the normal ones' },
      { p: '**Primary sources of liquidity** are the ones a company uses in the ordinary run of business. Using them changes nothing about how the company operates.' },
      { list: [
        '**Cash and marketable securities on hand.** Money in the bank and safe investments that can be sold within days.',
        '**Cash flow from the business.** Money from customers as sales are collected. For a healthy company this is the main source.',
        '**Borrowing.** Trade credit from suppliers, bank lines of credit, and short-term notes sold to investors.'
      ] },
      { h3: 'Secondary sources: the ones that hurt' },
      { p: '**Secondary sources of liquidity** are used when the primary ones are not enough. They change the company’s operations, ownership or financial structure, and they usually tell the outside world that something is wrong.' },
      { list: [
        '**Cutting or suspending dividends** and share buybacks.',
        '**Delaying or reducing capital spending**, which saves cash today and may cost growth tomorrow.',
        '**Issuing new shares**, often at a poor price, which dilutes existing owners.',
        '**Renegotiating contracts** with lenders, landlords, suppliers or staff.',
        '**Selling assets**, from spare buildings to whole divisions.',
        '**Filing for bankruptcy protection** and reorganising while a court holds creditors back.'
      ] },
      { fig: { type: 'flow', title: 'Roughly the order in which a company under pressure looks for cash', steps: [['Own cash', 'cash in the bank, then marketable securities'], ['Normal credit', 'trade credit and bank lines already agreed'], ['Holding back', 'dividends, buybacks and new projects put on hold'], ['Renegotiating', 'new terms with lenders and suppliers, or new shares'], ['Selling and restructuring', 'assets sold, bankruptcy protection as the last step']] } },
      { h3: 'What it costs to turn assets into cash' },
      { p: 'The **cost of liquidity** is the value you lose by selling in a hurry: the gap between what the asset is worth and what you get, including fees. Cash costs nothing to use. Unusual, bulky or half-finished things cost a lot.' },
      { table: { caption: 'If Larkhill had to sell within weeks ($ million)', head: ['Asset', 'Fair value', 'Loss on a quick sale', 'Cash received'], rows: [
        ['Marketable securities', '1.0', '1%', '0.990'],
        ['Receivables', '12.4', '4%', '11.904'],
        ['Inventory', '11.4', '35%', '7.410'],
        ['Spare warehouse', '6.0', '15%', '5.100'],
        ['All four', '30.8', '17.5%', '25.404']
      ] } },
      { worked: { title: 'Worked example: raising $12.0 million the cheapest way', setup: 'Larkhill needs $12.0 million fast. It sells the assets with the smallest losses first.',
        steps: [
          'Sell all the securities: cash of `1.0 × 0.99 = 0.990`, at a cost of `0.010`',
          'Still needed: `12.0 − 0.990 = 11.010`',
          'Each dollar of receivables brings 96 cents, so sell `11.010 ÷ 0.96 = 11.469` of them',
          'Cost on the receivables: `11.469 − 11.010 = 0.459`',
          'Total cost: `0.010 + 0.459 = **0.469**`, or `0.469 ÷ 12.0 = 3.9%` of the cash raised'
        ],
        answer: 'Raising $12.0 million costs about $0.47 million. If the receivables were already pledged to a bank, Larkhill would have to sell stock and the warehouse, worth `11.4 + 6.0 = 17.4`, for `7.410 + 5.100 = 12.510`. That gives up `17.4 − 12.510 = 4.890`, about ten times as much. What you hold decides what a crisis costs.' } },
      { trap: 'Trade credit, bank lines and marketable securities are primary sources. Cutting a dividend and selling a factory are secondary. The test is whether using the source is business as usual or changes the company.' },
      { key: 'Primary sources (cash, operating cash flow, normal borrowing) carry on business as usual; secondary sources change the company and cost more.' }
    ] },

    { id: 'drags-pulls', h: 'What weakens liquidity: drags and pulls', los: [1], blocks: [
      { p: 'Think of a bath with the tap running and the plug half out. The level falls if the tap slows down, and it falls if the water drains faster. Liquidity falls in the same two ways.' },
      { def: ['Drag on liquidity', 'Something that delays or reduces cash coming in, such as customers who pay late or stock that will not sell.'] },
      { def: ['Pull on liquidity', 'Something that speeds up cash going out or shuts off credit, such as a supplier who now wants payment in 10 days.'] },
      { fig: { type: 'sides', title: 'Drags slow the cash in; pulls hurry the cash out', left: ['Drags', ['Receivables that customers do not pay on time', 'Inventory that is out of date or slow to sell', 'Tight credit: lenders charge more, so cash is harder to replace']], right: ['Pulls', ['Paying suppliers before the due date', 'Suppliers cutting credit limits or shortening terms', 'Banks reducing or cancelling lines of credit', 'Low cash balances that leave no cushion for a surprise']] } },
      { h3: 'How to spot a drag' },
      { p: 'Look for a rising DSO, more customers written off, a rising DOH, or inventory marked down in value. The clearest tool is an **ageing schedule**, which sorts receivables by how long ago the sale was made.' },
      { table: { caption: 'Ageing of Larkhill’s closing receivables (terms: net 60)', head: ['Days since the sale', 'Amount ($ million)', 'Share'], rows: [
        ['0 to 30', '5.8', '46.8%'],
        ['31 to 60', '4.6', '37.1%'],
        ['61 to 90', '1.3', '10.5%'],
        ['Over 90', '0.7', '5.6%'],
        ['Total', '12.4', '100.0%']
      ] } },
      { p: 'The bottom two groups are overdue: `1.3 + 0.7 = 2.0`, so $2.0 million, or `2.0 ÷ 12.4 = 16.1%` of the total. An average such as DSO would not show you this. A company can have a steady DSO because most customers pay early while a few have stopped paying altogether.' },
      { h3: 'How to spot a pull' },
      { p: 'Look for a falling DPO that the company did not choose, bank lines that are nearly used up or close to expiry, or lending rules that are close to being broken. Pulls tend to arrive together. When suppliers hear that a customer is struggling, each one asks for cash first, and the rush itself can finish the company off.' },
      { eg: 'A rumour says a restaurant is in trouble. The butcher asks for cash on delivery, the wine merchant halves the credit limit, and the bank freezes the overdraft, all in one week. Sales have not changed, but the restaurant suddenly needs thousands in cash.' },
      { trap: 'Sort each item by which side of the tap it is on. Obsolete stock is a drag, because cash that should come in does not. A supplier shortening terms is a pull, because cash goes out sooner.' },
      { key: 'A drag slows cash coming in; a pull speeds cash going out or removes credit.' }
    ] },

    { id: 'liquidity-ratios', h: 'Liquidity ratios, worked and compared', los: [1], blocks: [
      { p: 'Three ratios ask the same question more and more strictly: how much do you have for each dollar due within a year? They differ in what they let you count.' },
      { formula: 'Current ratio = Current assets ÷ Current liabilities', name: 'Current ratio', where: 'Counts everything current, including inventory.' },
      { formula: 'Quick ratio = (Cash + Marketable securities + Receivables) ÷ Current liabilities', name: 'Quick ratio (acid test)', where: 'Leaves out inventory and prepaid expenses. Stock may take months to sell, and a paid insurance bill will never turn back into cash.' },
      { formula: 'Cash ratio = (Cash + Marketable securities) ÷ Current liabilities', name: 'Cash ratio', where: 'Counts only what is already cash or almost cash.' },
      { worked: { title: 'Worked example: Larkhill’s three ratios', setup: 'Current assets are 27.6: cash 2.2, securities 1.0, receivables 12.4, inventory 11.4 and prepaid 0.6. Current liabilities are 15.0.',
        steps: [
          'Current ratio: `27.6 ÷ 15.0 = **1.84**`',
          'Quick ratio: `(2.2 + 1.0 + 12.4) ÷ 15.0 = 15.6 ÷ 15.0 = **1.04**`',
          'Cash ratio: `(2.2 + 1.0) ÷ 15.0 = 3.2 ÷ 15.0 = **0.21**`'
        ],
        answer: 'For each dollar due within a year Larkhill has $1.84 of current assets, but only 21 cents of it is ready to spend today.' } },
      { table: { caption: 'Liquidity compared', head: ['', 'Larkhill', 'Quickpot', 'Bramwell'], rows: [
        ['Current ratio', '1.84', '1.25', '2.00'],
        ['Quick ratio', '1.04', '0.89', '0.92'],
        ['Cash ratio', '0.21', '0.85', '0.07'],
        ['Cash conversion cycle (days)', '120', '−27', '180']
      ] } },
      { p: 'For Quickpot: `35.5 ÷ 28.4 = 1.25`, then `(16.0 + 8.0 + 1.4) ÷ 28.4 = 0.89`, then `24.0 ÷ 28.4 = 0.85`. For Bramwell: `18.2 ÷ 9.1 = 2.00`, then `(0.6 + 7.8) ÷ 9.1 = 0.92`, then `0.6 ÷ 9.1 = 0.07`.' },
      { p: 'By the current ratio, Bramwell looks safest and Quickpot weakest. By the cash ratio the order is exactly reversed. The current ratio flatters Bramwell because about half its current assets are boilers in stock, many of them unfinished. Quickpot has little stock and few receivables, collects before it pays, and holds $24.0 million of cash and securities. On this evidence Quickpot is the most liquid of the three and Bramwell the one to worry about.' },
      { p: 'Notice the link with the cycle. A long cash conversion cycle fills the balance sheet with inventory and receivables, and those raise the current ratio. So a high current ratio can be a sign of slow-moving stock and not of strength. When the current ratio is high but the quick ratio is low, look at the inventory.' },
      { h3: 'How single transactions move the ratios' },
      { p: 'Each row below starts again from Larkhill’s year-end figures. Working through them once makes this kind of exam question easy.' },
      { table: { caption: 'Effect of one transaction of the size shown on Larkhill’s ratios', head: ['Transaction', 'Current', 'Quick', 'Cash'], rows: [
        ['Starting point', '1.84', '1.04', '0.21'],
        ['Repay $2.0 million of bank loan with cash', '1.97', '1.05', '0.09'],
        ['Collect $2.0 million from customers', '1.84', '1.04', '0.35'],
        ['Buy $2.0 million of stock on credit', '1.74', '0.92', '0.19'],
        ['Borrow $2.0 million short-term, keep the cash', '1.74', '1.04', '0.31'],
        ['Borrow $5.0 million long-term, keep the cash', '2.17', '1.37', '0.55']
      ] } },
      { p: 'Take the first change. Current assets become `27.6 − 2.0 = 25.6` and current liabilities `15.0 − 2.0 = 13.0`, so the current ratio is `25.6 ÷ 13.0 = 1.97`. It went up although the company now holds less cash. Taking the same amount off the top and bottom of a fraction raises it when it is above 1 and lowers it when it is below 1.' },
      { tip: 'Collecting a receivable swaps one current asset for another, so the current and quick ratios stay put and only the cash ratio moves.' },
      { h3: 'What the ratios leave out' },
      { list: [
        '**Unused bank lines.** A company with a large agreed credit line may keep little cash on purpose. The line is in the notes, not in the ratio.',
        '**Timing.** Everything due within a year counts the same, whether it is due tomorrow or in eleven months.',
        '**Quality.** An overdue receivable and a fresh one count the same.',
        '**The date.** Year-end balances can be tidied up, as we saw with the cycle.'
      ] },
      { p: 'A related measure, the defensive interval, asks how many days the company could keep paying its bills with no new cash. It is taught with the full set of ratios in the Financial Analysis Techniques chapter.' },
      { trap: 'Quick ratio means current assets without inventory and without prepaid expenses. If you just subtract inventory from current assets, prepaid items stay in and the answer comes out too high: here `(27.6 − 11.4) ÷ 15.0 = 1.08` instead of 1.04.' },
      { key: 'Read the current, quick and cash ratios together: the gap between them shows how much of the apparent safety is really stock and unpaid invoices.' }
    ] },

    { id: 'policies', h: 'How much to hold: conservative, moderate and aggressive', los: [2], blocks: [
      { p: 'Some people keep three months of wages in the bank. Others run down to the last $20 before payday and have more to invest. Companies choose a place on the same line. The **objective** of working capital and liquidity management is to have enough to run smoothly and pay every bill on time, at the lowest total cost.' },
      { p: 'Being short is costly: missed bills, lost sales, forced sales of assets, even failure. Holding too much is costly as well. Idle cash earns little, stock needs storage and goes out of date, and investors’ money is parked where it does not earn what they expect.' },
      { table: { caption: 'Three working capital policies', head: ['', 'Conservative', 'Moderate', 'Aggressive'], rows: [
        ['Current assets', 'High for the level of sales', 'In between', 'Low for the level of sales'],
        ['Funded mostly by', 'Long-term debt and equity', 'A mix matched to need', 'Short-term debt and payables'],
        ['Main benefit', 'Safe and flexible', 'Balance', 'Low funding cost, high return on equity'],
        ['Main danger', 'Idle money, lower return', 'Some of each', 'Loans not renewed, rates jump, stock runs out'],
        ['Suits', 'Uneven cash flow, weak access to credit', 'Most companies', 'Steady cash flow, strong access to credit']
      ] } },
      { p: 'A policy therefore has two halves: how much to hold in current assets, and how to pay for them. A company can be cautious in one half and bold in the other. We put numbers on companies that make the same choice in both.' },
      { h3: 'The three policies in numbers' },
      { p: 'Suppose Larkhill sets its plan for next year from scratch. Fixed assets (factory and machines) are $34.0 million and shareholders have put in $30.0 million under every policy. Payables and accruals are $6.0 million. **Operating profit** (EBIT, profit before interest and tax) is $7.2 million. Short-term debt costs 6%, long-term debt costs 8%, and the tax rate is 25%. We judge the result by **return on equity (ROE)**: net income divided by the shareholders’ money.' },
      { table: { caption: 'Larkhill’s plan under each policy ($ million)', head: ['', 'Conservative', 'Moderate', 'Aggressive'], rows: [
        ['Current assets', '32.0', '26.0', '20.0'],
        ['Fixed assets', '34.0', '34.0', '34.0'],
        ['**Total to fund**', '66.0', '60.0', '54.0'],
        ['Payables and accruals', '6.0', '6.0', '6.0'],
        ['Short-term debt', '2.0', '8.0', '14.0'],
        ['Long-term debt', '28.0', '16.0', '4.0'],
        ['Equity', '30.0', '30.0', '30.0'],
        ['Current ratio', '4.00', '1.86', '1.00'],
        ['Interest', '2.36', '1.76', '1.16'],
        ['Net income', '3.63', '4.08', '4.53'],
        ['Return on equity', '12.1%', '13.6%', '15.1%']
      ] } },
      { worked: { title: 'Worked example: the aggressive column', setup: 'Short-term debt is $14.0 million at 6% and long-term debt is $4.0 million at 8%.',
        steps: [
          'Interest: `14.0 × 0.06 + 4.0 × 0.08 = 0.84 + 0.32 = 1.16`',
          'Profit before tax: `7.2 − 1.16 = 6.04`',
          'Net income after 25% tax: `6.04 × 0.75 = 4.53`',
          'Return on equity: `4.53 ÷ 30.0 = **15.1%**`',
          'Current ratio: `20.0 ÷ (6.0 + 14.0) = **1.00**`'
        ],
        answer: 'The aggressive plan earns the most for shareholders, for two reasons: there is less to fund, and more of the funding is cheap short-term debt.' } },
      { p: 'Check the other two in the same way. Conservative interest is `2.0 × 0.06 + 28.0 × 0.08 = 2.36`, so net income is `(7.2 − 2.36) × 0.75 = 3.63`. Moderate interest is `8.0 × 0.06 + 16.0 × 0.08 = 1.76`, so net income is `(7.2 − 1.76) × 0.75 = 4.08`.' },
      { h3: 'The same policies in a bad year' },
      { p: 'Now let short-term rates jump from 6% to 10%. Long-term debt was fixed at 8% and does not change. The thin stocks of the aggressive plan also run out in the busy season, and its operating profit falls by $1.5 million to $5.7 million.' },
      { table: { caption: 'Return on equity in a normal and a bad year', head: ['', 'Interest, bad year ($ million)', 'Net income, bad year ($ million)', 'ROE normal', 'ROE bad'], rows: [
        ['Conservative', '2.44', '3.57', '12.1%', '11.9%'],
        ['Moderate', '2.08', '3.84', '13.6%', '12.8%'],
        ['Aggressive', '1.72', '2.99', '15.1%', '10.0%']
      ] } },
      { p: 'The aggressive line is `(5.7 − 14.0 × 0.10 − 4.0 × 0.08) × 0.75 = 2.985`, and `2.985 ÷ 30.0 = 9.95%`. The order has turned over: the best plan of the normal year is the worst of the bad one, while the conservative return barely moved. And this assumes the bank renews the $14.0 million loan. If it does not, the question is no longer about returns.' },
      { trap: 'Aggressive means low current assets and more short-term funding. Candidates sometimes read it as "aggressively safe". A high current ratio points to a conservative policy.' },
      { key: 'Conservative policies hold more and fund it long-term, buying safety with return; aggressive policies hold less and fund it short-term, buying return with risk.' }
    ] },

    { id: 'matching', h: 'Permanent and seasonal needs: matching the funding', los: [2], blocks: [
      { p: 'An ice cream shop always has some tubs in the freezer, even in winter, and many more in July. The winter tubs are a need that never goes away. The July tubs are a visitor. It makes sense to pay for them in different ways.' },
      { def: ['Permanent current assets', 'The lowest level of inventory, receivables and cash that the company needs all year round. Each item turns over, but the level never goes away.'] },
      { def: ['Variable (seasonal) current assets', 'The extra inventory and receivables that build up in busy months and then turn back into cash.'] },
      { p: 'Larkhill builds stock from summer for the winter kettle season. The table shows the money its working capital is expected to tie up each month next year, after payables.' },
      { table: { caption: 'Larkhill’s expected working capital need ($ million)', head: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], rows: [
        ['16', '15', '14', '14', '15', '17', '20', '23', '25', '26', '24', '19']
      ] } },
      { p: 'The permanent need is the lowest month, $14 million. The seasonal need is whatever is above it, up to `26 − 14 = 12`, or $12 million in October.' },
      { list: [
        '**Moderate (matching):** long-term funds cover the permanent $14 million, and short-term loans cover the seasonal part. Loans are repaid from the winter collections.',
        '**Conservative:** long-term funds cover the permanent part and much of the seasonal part, here $22 million. In quiet months there is spare cash to invest.',
        '**Aggressive:** short-term loans pay for the seasonal part and also for some of the permanent part. Here long-term funds cover only $10 million.'
      ] },
      { fig: { type: 'line', title: 'Long-term funding set against the monthly need', x: 'Month of the year', y: 'Money tied up in working capital, $ million', xTicks: [1, 4, 7, 10, 12], yMin: 0, series: [{ name: 'Working capital need', pts: [[1, 16], [2, 15], [3, 14], [4, 14], [5, 15], [6, 17], [7, 20], [8, 23], [9, 25], [10, 26], [11, 24], [12, 19]] }, { name: 'Conservative: 22', pts: [[1, 22], [12, 22]], dash: true }, { name: 'Aggressive: 10', pts: [[1, 10], [12, 10]], dash: true }], note: 'The moderate policy sets long-term funding at the lowest point of the curve, 14. Wherever the need is above a funding line, the gap is borrowed short-term.' } },
      { table: { caption: 'Short-term borrowing under each policy ($ million)', head: ['', 'Long-term funds', 'Borrowed in October', 'Position in March'], rows: [
        ['Conservative', '22', '4', '8 spare, invested'],
        ['Moderate', '14', '12', 'No loan, nothing spare'],
        ['Aggressive', '10', '16', 'Still owes 4']
      ] } },
      { worked: { title: 'Worked example: the average seasonal loan', setup: 'Under the moderate policy the loan each month is the need less 14. Find the average over the year.',
        steps: [
          'Monthly loans from January: 2, 1, 0, 0, 1, 3, 6, 9, 11, 12, 10, 5',
          'Add them: `2 + 1 + 0 + 0 + 1 + 3 + 6 + 9 + 11 + 12 + 10 + 5 = 60`',
          'Divide by 12: `60 ÷ 12 = **5.0**`, so $5.0 million on average'
        ],
        answer: 'Larkhill borrows $5.0 million on average but $12.0 million at the peak. Any credit it arranges must be sized for the peak, not the average.' } },
      { h3: 'Rollover and interest rate risk' },
      { p: 'The aggressive company has a short-term loan even in its quietest month. That loan must be **rolled over**, meaning replaced by a new one each time it ends, for ever. It faces **rollover risk**, the chance that no lender will renew, and the risk that the new rate is higher.' },
      { p: 'Why take that risk? Short-term rates are usually below long-term rates, short loans can be repaid when they are not needed, and they come with fewer restrictions. The saving is not guaranteed. At times short-term rates rise above long-term ones, and then the aggressive policy costs more and is riskier.' },
      { trap: '"Permanent current assets" sounds like a contradiction. Every kettle is sold within months, but a new one takes its place, so the money is needed permanently and is best funded with long-term money.' },
      { key: 'Match the length of the funding to the length of the need: long-term money for the permanent level, short-term loans for the seasonal bump.' }
    ] },

    { id: 'funding-choices', h: 'The menu of short-term funding', los: [2], blocks: [
      { p: 'You might cover a gap before payday with an overdraft, a credit card, a loan against your car or a favour from a friend. Each has a price, conditions and a limit. Companies have a similar menu. The Fixed-Income Markets for Corporate Issuers chapter looks at these from the lender’s side; here we look from the company’s.' },
      { h3: 'Bank lines of credit' },
      { list: [
        '**Uncommitted line:** the bank says it will probably lend up to a limit but may refuse at any time. There is usually no fee for the unused part. It is the least reliable type.',
        '**Committed line:** a formal promise to lend up to a limit for a set time, often just under a year. The company pays a **commitment fee** for the promise. It can count on the money, though it must be renewed.',
        '**Revolving credit agreement (revolver):** a committed line that lasts several years. The company borrows, repays and borrows again. It is the most reliable type and comes with **covenants**, which are rules in the loan contract such as a limit on total debt.'
      ] },
      { h3: 'Loans backed by assets' },
      { p: 'A weaker company can offer **collateral**, assets the lender may take if the loan is not repaid. In a **secured (asset-based) loan** the lender advances a percentage of the receivables and inventory. The percentage is lower for inventory, because it is harder to sell.' },
      { worked: { title: 'Worked example: how much Larkhill could borrow against its assets', setup: 'A lender will advance 80% of receivables and 50% of inventory. Year-end balances are $12.4 million and $11.4 million.',
        steps: [
          'Against receivables: `12.4 × 0.80 = 9.92`',
          'Against inventory: `11.4 × 0.50 = 5.70`',
          'Limit: `9.92 + 5.70 = **15.62**`, so $15.62 million'
        ],
        answer: 'The limit moves with the balances, so it is highest in the busy season when the need is highest. That makes this kind of loan a good fit for a seasonal business.' } },
      { p: '**Factoring** goes a step further: the company sells its receivables to a factor for less than their face amount. The factor usually takes over collecting the money and, if the sale is **without recourse**, the loss if a customer does not pay. In a sale **with recourse** the company must make up that loss, so it is really closer to a loan.' },
      { h3: 'Borrowing from the market and others' },
      { list: [
        '**Commercial paper:** unsecured notes sold to investors, usually for less than a year and often for a few weeks. It is cheap and only large, highly rated companies can use it. Issuers normally keep a **backup line** at a bank in case new notes cannot be sold.',
        '**Trade credit:** automatic and flexible, free inside the discount period and often very dear after it.',
        '**Non-bank and online lenders:** quick and willing to lend to small companies, usually at high rates.'
      ] },
      { table: { caption: 'Who uses what', head: ['Source', 'Typical user', 'Reliability', 'Cost'], rows: [
        ['Uncommitted line', 'Companies with good bank relations', 'Low', 'Low'],
        ['Committed line', 'Most companies', 'High until it expires', 'Moderate, plus a fee'],
        ['Revolver', 'Medium and large companies', 'High for years', 'Moderate, plus a fee and covenants'],
        ['Secured loan', 'Weaker credit, good assets', 'Moves with the assets', 'Higher, plus monitoring costs'],
        ['Factoring', 'Smaller companies, slow customers', 'Moves with sales', 'High, but includes collection'],
        ['Commercial paper', 'Large, highly rated companies', 'Can vanish in a crisis', 'Low'],
        ['Trade credit', 'Everyone', 'Good until suppliers worry', 'Free, then very high']
      ] } },
      { trap: 'An uncommitted line is a source of funding but not one to rely on. If a question asks which line gives the most dependable liquidity, choose the revolver, then the committed line.' },
      { key: 'Reliability costs money: committed lines and revolvers charge fees for a promise, while cheap sources such as uncommitted lines and commercial paper may not be there in a crisis.' }
    ] },

    { id: 'effective-cost', h: 'The effective cost of short-term borrowing', los: [2], blocks: [
      { p: 'A cash machine offers you $100 for "only $3". The rate that matters is not on the screen: it is $3 on the $100 in your hand, for however long you keep it. Business loans hide costs in the same way, in fees, in interest taken off at the start, and in cash you must leave with the bank.' },
      { formula: 'Effective cost = (Interest + Fees) ÷ Cash you can use × (365 ÷ Days)', name: 'Yearly cost of short-term funding', vars: [['Cash you can use', 'money received, after anything held back'], ['Days', 'length of the loan']], where: 'For a loan of one year the last term is 1. This version does not compound; use the power form to get an EAR.' },
      { p: 'Larkhill needs $5.0 million on average, with a peak of $12.0 million. We price each offer it receives.' },
      { worked: { title: 'Worked example: a committed line with a fee', setup: 'The limit is $14.0 million, which is the $12.0 million peak plus $2.0 million for surprises. The rate on money drawn is 6.5%. The fee is 0.25% on the unused part. The average amount drawn is $5.0 million over the year.',
        steps: [
          'Interest: `5.0 × 0.065 = 0.3250`',
          'Unused part: `14.0 − 5.0 = 9.0`, so the fee is `9.0 × 0.0025 = 0.0225`',
          'Total cost: `0.3250 + 0.0225 = 0.3475`',
          'Effective cost: `0.3475 ÷ 5.0 = **6.95%**`'
        ],
        answer: 'The promise of money at any time adds 0.45 percentage points to the 6.5% rate.' } },
      { worked: { title: 'Worked example: interest taken off at the start', setup: 'Another bank offers a one-year loan of $5.0 million at 6.4%, with the interest deducted on day one. This is a **discount loan**.',
        steps: [
          'Interest: `5.0 × 0.064 = 0.32`',
          'Cash received: `5.0 − 0.32 = 4.68`',
          'Effective cost: `0.32 ÷ 4.68 = **6.84%**`',
          'To have the full $5.0 million to use, Larkhill would have to borrow `5.0 ÷ (1 − 0.064) = 5.342`'
        ],
        answer: 'You pay interest on money you never receive, so the true rate is above the 6.4% quoted.' } },
      { worked: { title: 'Worked example: a balance the bank makes you keep', setup: 'A third bank quotes 6.0% on a one-year loan of $5.0 million but requires 15% of the loan to stay in an account that earns nothing. This is a **compensating balance**.',
        steps: [
          'Interest: `5.0 × 0.060 = 0.30`',
          'Cash you can use: `5.0 × (1 − 0.15) = 4.25`',
          'Effective cost: `0.30 ÷ 4.25 = **7.06%**`'
        ],
        answer: 'The lowest quoted rate of the three turns out to be the dearest, at 7.06%. If Larkhill would have kept that $0.75 million in the account anyway, the true cost is just 6.0%.' } },
      { worked: { title: 'Worked example: commercial paper for a large issuer', setup: 'Larkhill is too small for this market, but a large, highly rated company sells $20.0 million of 3-month notes at a discount rate of 5.2% a year. The dealer charges $0.005 million and the backup line costs $0.010 million for the quarter. Treat 3 months as a quarter of a year.',
        steps: [
          'Interest: `20.0 × 0.052 × 0.25 = 0.260`',
          'Cash received from investors: `20.0 − 0.260 = 19.740`',
          'All costs: `0.260 + 0.005 + 0.010 = 0.275`',
          'Cost for the quarter: `0.275 ÷ 19.740 = 1.3931%`',
          'For a year, without compounding: `1.3931% × 4 = **5.57%**`'
        ],
        answer: 'Commercial paper is cheaper than the bank, even after paying for a backup line. That is the reward for a strong credit rating.' } },
      { worked: { title: 'Worked example: selling invoices to a factor', setup: 'A factor offers to buy $5.0 million of Larkhill’s invoices, due in 60 days, for 97.5% of their face amount. Because the factor collects the money and takes the risk of non-payment, Larkhill would save $0.045 million on collection and bad debts.',
        steps: [
          'Cash received: `5.0 × 0.975 = 4.875`, so the fee is `0.125`',
          'Cost for 60 days: `0.125 ÷ 4.875 = 2.5641%`',
          'Compounded for a year: `1.025641^(365 ÷ 60) − 1 = **16.7%**`',
          'After the savings the net cost is `0.125 − 0.045 = 0.080`, and `0.080 ÷ 4.875 = 1.6410%`',
          'Compounded for a year: `1.016410^(365 ÷ 60) − 1 = **10.4%**`'
        ],
        answer: 'Factoring looks dear at 16.7%, but part of that pays for a collection service and insurance. Compare the net 10.4% with other funding.' } },
      { fig: { type: 'bars', title: 'Yearly cost of the choices we have priced', unit: '%', items: [['Commercial paper', 5.57, 'large issuers only'], ['Discount loan', 6.84, 'quoted at 6.4%'], ['Committed line', 6.95, 'quoted at 6.5%'], ['Compensating balance', 7.06, 'quoted at 6.0%'], ['Factoring, after savings', 10.4], ['Trade credit, 2/10 net 30', 44.6, 'giving up the discount']], note: 'The last two rates include compounding, because those deals run for 60 and 20 days. The three bank offers last a full year, so it makes no difference to them.' } },
      { trap: 'Divide by the cash you can use, not by the face amount of the loan. The bank with the lowest quote (6.0%) was the most expensive of the three. Also check that the rates you compare all compound, or all do not.' },
      { key: 'Effective cost is everything you pay divided by the money you can actually use, turned into a yearly rate.' }
    ] },

    { id: 'choosing', h: 'How a company picks, and how an analyst reads the choice', los: [1, 2], blocks: [
      { p: 'The cheapest offer in the last section does not win automatically. A one-year loan of a fixed $5.0 million is too small in October and too big in March. Larkhill has to fit cost to size, timing and certainty.' },
      { h3: 'What a short-term funding plan should achieve' },
      { list: [
        '**Enough capacity:** able to cover the peak need, with some to spare.',
        '**More than one source:** not dependent on a single bank or market that could close.',
        '**A fair rate:** compared on effective cost, with fees and restrictions counted.',
        '**The right length:** loans that end when the seasonal cash comes in.',
        '**Flexibility:** able to repay early when cash arrives and to borrow more if a surprise hits.'
      ] },
      { h3: 'What limits the choice' },
      { list: [
        '**Size and credit quality.** Large, strong companies can sell commercial paper. Small ones rely on banks, trade credit, secured loans and factors.',
        '**Assets.** Good receivables and stock can back a loan. A software company has little to pledge.',
        '**Law and regulation.** Some industries, such as banks and utilities, face rules on how they may borrow.',
        '**Cash flow pattern.** The less predictable the cash, the more a committed line is worth paying for.'
      ] },
      { worked: { title: 'Worked example: the price of a very safe plan', setup: 'Compare the $14.0 million committed line with a long-term loan of $12.0 million kept all year at 8%, where spare cash earns 3%. The average need is $5.0 million.',
        steps: [
          'Interest on the long-term loan: `12.0 × 0.08 = 0.96`',
          'Average spare cash: `12.0 − 5.0 = 7.0`, which earns `7.0 × 0.03 = 0.21`',
          'Net cost of the long-term plan: `0.96 − 0.21 = 0.75`',
          'Cost of the committed line: `0.3475`',
          'Difference: `0.75 − 0.3475 = **0.4025**`, so about $0.40 million a year'
        ],
        answer: 'The long-term loan removes the risk of a bank saying no, at a price of about $0.40 million a year. Larkhill, with steady seasons and a committed line, does not need to pay it. A company with wild cash flows might.' } },
      { h3: 'The methods managers use day to day' },
      { list: [
        '**Cash forecasting:** a month-by-month (or daily) plan like the one in the section on matching. It shows the peak early enough to arrange credit.',
        '**A target cash balance:** enough for normal swings plus a cushion, larger when cash flows are uncertain or credit is hard to get.',
        '**Investing the surplus:** marketable securities that are safe, easy to sell and due before the cash is needed. Safety and access come first and yield last.',
        '**Pooling cash:** bringing balances from many bank accounts or countries together, so that one unit’s surplus covers another’s gap.',
        '**Watching the cycle:** monthly tracking of inventory, receivables and payables days.'
      ] },
      { p: 'The best time to arrange credit is when you do not need it. Banks compete to lend to a company with good numbers and step back from one that is already short.' },
      { h3: 'Reading the three companies together' },
      { table: { caption: 'Working capital and liquidity in one view', head: ['', 'Larkhill', 'Quickpot', 'Bramwell'], rows: [
        ['Cash conversion cycle', '120 days', '−27 days', '180 days'],
        ['Net working capital to sales', '25.5%', '−11.6%', '37.3%'],
        ['Current ratio', '1.84', '1.25', '2.00'],
        ['Cash ratio', '0.21', '0.85', '0.07'],
        ['What to check', 'Size and expiry of bank lines before October', 'What happens if sales fall', 'Slow stock, slow payers, loans due soon']
      ] } },
      { p: 'Put the evidence in order. First ask what the business model needs (the cycle and net working capital). Then ask how well that need is covered (the ratios, cash and unused lines). Then ask what could go wrong (drags, pulls and loans that need renewing). Bramwell scores badly on all three: a six-month cycle, almost no cash, and `4.0 + 1.1 = 5.1`, or $5.1 million, of debt due within a year.' },
      { p: 'Warning signs that build over several periods matter more than one weak number: DSO and DOH rising together, payables stretched, short-term debt growing faster than sales, credit lines nearly full, and cash that only looks healthy at year end.' },
      { trap: 'The cheapest source is not always the best one. If a question stresses that a company cannot afford to lose access to funds, reliability (a committed line or longer-term money) beats a slightly lower rate.' },
      { key: 'Pick funding that covers the peak, comes from more than one place, ends when the cash arrives, and only then costs the least.' }
    ] }
  ],
  recap: [
    'Working capital fills the gap between paying for goods and being paid for them, and it grows with sales.',
    'The cash conversion cycle is days of inventory plus days of sales outstanding less days of payables.',
    'Inventory and payables are measured against cost of goods sold; receivables are measured against sales.',
    'A negative cycle means suppliers and customers fund the business, which helps while sales grow and hurts when they shrink.',
    'Shortening the cycle releases cash once and saves interest every year, but it can cost sales, discounts and goodwill.',
    'Giving up terms of 2/10, net 30 costs 44.6% a year, so borrow from the bank and take the discount when the bank is cheaper.',
    'Total working capital counts all current items; net working capital leaves out cash, securities and short-term debt.',
    'Primary sources of liquidity are cash, operating cash flow and normal borrowing; secondary sources change the company.',
    'Drags slow cash coming in and pulls hurry cash going out.',
    'The current, quick and cash ratios should be read together, because a high current ratio can just mean slow stock.',
    'Conservative policies trade return for safety and aggressive policies trade safety for return.',
    'Fund permanent current assets with long-term money and seasonal ones with short-term loans.',
    'Effective cost is all interest and fees divided by the cash you can use, turned into a yearly rate.',
    'A good funding plan covers the peak need from several dependable sources at a fair cost.'
  ],
  formulas: [
    ['Days of inventory on hand', 'DOH = Average inventory ÷ (COGS ÷ 365)'],
    ['Days of sales outstanding', 'DSO = Average receivables ÷ (Sales ÷ 365)'],
    ['Days of payables outstanding', 'DPO = Average payables ÷ (COGS ÷ 365)'],
    ['Cash conversion cycle', 'CCC = DOH + DSO − DPO'],
    ['Days from turnover', 'Days = 365 ÷ Turnover'],
    ['Purchases', 'Purchases = COGS + Closing inventory − Opening inventory'],
    ['Cost of giving up a trade discount', 'EAR = (1 + d ÷ (1 − d))^(365 ÷ (N − D)) − 1'],
    ['Total working capital', 'Total working capital = Current assets − Current liabilities'],
    ['Net working capital', 'Net working capital = (Current assets − Cash − Marketable securities) − (Current liabilities − Short-term debt − Current part of long-term debt)'],
    ['Working capital intensity', 'Net working capital to sales = Net working capital ÷ Sales'],
    ['Current ratio', 'Current ratio = Current assets ÷ Current liabilities'],
    ['Quick ratio', 'Quick ratio = (Cash + Marketable securities + Receivables) ÷ Current liabilities'],
    ['Cash ratio', 'Cash ratio = (Cash + Marketable securities) ÷ Current liabilities'],
    ['Yearly cost of short-term funding', 'Effective cost = (Interest + Fees) ÷ Cash you can use × (365 ÷ Days)']
  ],
  glossary: [
    ['Working capital', 'Money tied up in the day-to-day gap between paying suppliers and collecting from customers.'],
    ['Cash conversion cycle', 'Days between paying cash to suppliers and collecting cash from customers.'],
    ['Operating cycle', 'Days from receiving goods to collecting cash for them: DOH plus DSO.'],
    ['Trade credit', 'Permission from a supplier to pay some time after the goods arrive.'],
    ['2/10, net 30', 'Terms giving 2% off for payment within 10 days, with the full amount due by day 30.'],
    ['Effective annual rate', 'The yearly cost or return with compounding included.'],
    ['Stretching payables', 'Paying suppliers later than the agreed date.'],
    ['Supply chain finance', 'A bank pays the supplier early and the buyer pays the bank later.'],
    ['Total working capital', 'Current assets less current liabilities.'],
    ['Net working capital', 'Operating current assets less operating current liabilities, leaving out cash, securities and debt.'],
    ['Liquidity', 'Ability to pay short-term obligations quickly and without heavy losses on assets.'],
    ['Primary sources of liquidity', 'Cash on hand, cash flow from the business and normal borrowing.'],
    ['Secondary sources of liquidity', 'Steps that change the company, such as cutting dividends, selling assets or bankruptcy protection.'],
    ['Drag on liquidity', 'Something that delays or reduces cash coming in.'],
    ['Pull on liquidity', 'Something that speeds up cash going out or removes credit.'],
    ['Ageing schedule', 'A table of receivables sorted by how long ago the sale was made.'],
    ['Permanent current assets', 'The level of current assets a company needs all year round.'],
    ['Rollover risk', 'The chance that a loan cannot be replaced when it falls due.'],
    ['Committed line of credit', 'A bank’s formal promise to lend up to a limit, for a fee.'],
    ['Revolver', 'A committed line lasting several years that can be drawn, repaid and drawn again.'],
    ['Factoring', 'Selling receivables to a specialist for less than their face amount.'],
    ['Commercial paper', 'Unsecured short-term notes sold to investors by large, strong companies.'],
    ['Compensating balance', 'Part of a loan that must stay in an account at the lending bank.'],
    ['Covenant', 'A rule in a loan contract that the borrower must keep to.']
  ],
  checks: [
    ['10.8+12-3.6', '19.2'], ['(10.8+12-3.6)*0.25', '4.8'], ['73-43.8-22-1.2-1.5', '4.5'],
    ['43.8/365', '0.12'], ['73/365', '0.20'], ['10.8/43.8*365', '90'], ['12/73*365', '60'], ['3.6/43.8*365', '30'],
    ['10.8/43.8*365+12/73*365-3.6/43.8*365', '120'], ['10.8/43.8*365+12/73*365', '150'],
    ['43.8/10.8', '4.0556'], ['73/12', '6.0833'], ['43.8/3.6', '12.1667'], ['365/4', '91'],
    ['(10.2+11.4)/2', '10.8'], ['43.8+11.4-10.2', '45.0'], ['45/365', '0.123288'], ['3.6/45*365', '29.2'],
    ['19.2*0.08', '1.536'], ['120*0.2', '24.0'],
    ['109.5/365', '0.30'], ['146/365', '0.40'], ['9/109.5*365', '30'], ['1.2/146*365', '3'], ['18/109.5*365', '60'], ['30+3-60', '−27'],
    ['21.9/365', '0.06'], ['36.5/365', '0.10'], ['9/21.9*365', '150'], ['7.5/36.5*365', '75'], ['2.7/21.9*365', '45'], ['9/21.9*365+7.5/36.5*365-2.7/21.9*365', '180'],
    ['9+1.2-18', '−7.8'], ['7.8*0.2', '1.56'],
    ['15*43.8/365', '1.8'], ['10*73/365', '2.0'], ['10*43.8/365', '1.2'], ['25*0.2', '5.0'], ['75+50-40', '85'], ['5*0.08', '0.40'],
    ['73*0.02', '1.46'], ['73*0.02*(1-43.8/73)', '0.584'], ['73*0.98/365', '0.196'], ['73*0.98/365*50', '9.8'], ['12-73*0.98/365*50', '2.2'], ['(12-73*0.98/365*50)*0.08', '0.176'], ['(12-73*0.98/365*50)*0.08-73*0.02*0.4', '−0.408'],
    ['0.5*10+0.5*60', '35'], ['73*0.5*0.01', '0.365'], ['(60-35)*0.2*0.08-73*0.5*0.01', '0.035'], ['73*0.5*0.02', '0.73'],
    ['0.02/0.98', '0.020408'], ['365/20', '18.25'], ['Math.pow(100/98,365/20)', '1.4459'], ['100*(Math.pow(100/98,365/20)-1)', '44.6%'], ['100*(Math.pow(100/98,365/20)-1)', '44.59'], ['20/365', '0.054795'],
    ['2/98*365/20', '0.3724'], ['100*2/98*365/20', '37.2%'], ['100*0.08*20/365', '0.4384%'], ['1+0.08*20/365', '1.004384'], ['100*(Math.pow(1+0.08*20/365,18.25)-1)', '8.3%'],
    ['500000*0.98', '490,000'], ['490000*0.08*20/365', '2,148'], ['490000*(1+0.08*20/365)', '492,148'], ['500000-490000*(1+0.08*20/365)', '7,852'],
    ['100/99', '1.0101'], ['100*(Math.pow(100/99,365/20)-1)', '20.1%'], ['300/97', '3.0928%'], ['100*(Math.pow(100/97,365/35)-1)', '37.4%'], ['100*(Math.pow(100/98,365/50)-1)', '15.9%'], ['100*(Math.pow(100/99,365/50)-1)', '7.6%'], ['100*(Math.pow(100/98,365/30)-1)', '27.9%'],
    ['2.2+1+12.4+11.4+0.6', '27.6'], ['16+8+1.4+9.6+0.5', '35.5'], ['0.6+7.8+9.5+0.3', '18.2'], ['3.8+2+8+1.2', '15.0'], ['19+6+3.4', '28.4'], ['2.8+1.2+4+1.1', '9.1'],
    ['27.6-15', '12.6'], ['12.4+11.4+0.6', '24.4'], ['3.8+2', '5.8'], ['12.4+11.4+0.6-3.8-2', '18.6'], ['1.4+9.6+0.5-19-6-3.4', '−16.9'], ['7.8+9.5+0.3-2.8-1.2', '13.6'],
    ['100*18.6/73', '25.5%'], ['-100*16.9/146', '−11.6%'], ['100*13.6/36.5', '37.3%'],
    ['1*0.99', '0.990'], ['12.4*0.96', '11.904'], ['11.4*0.65', '7.410'], ['6*0.85', '5.100'], ['1+12.4+11.4+6', '30.8'], ['0.99+11.904+7.41+5.1', '25.404'], ['100*(1-25.404/30.8)', '17.5%'],
    ['12-0.99', '11.010'], ['11.01/0.96', '11.469'], ['11.01/0.96-11.01', '0.459'], ['0.01+11.01/0.96-11.01', '0.469'], ['100*(0.01+11.01/0.96-11.01)/12', '3.9%'], ['11.4*0.65+6*0.85', '12.510'], ['17.4-12.51', '4.890'],
    ['100*5.8/12.4', '46.8%'], ['100*4.6/12.4', '37.1%'], ['100*1.3/12.4', '10.5%'], ['100*0.7/12.4', '5.6%'], ['100*2/12.4', '16.1%'], ['5.8+4.6+1.3+0.7', '12.4'],
    ['27.6/15', '1.84'], ['15.6/15', '1.04'], ['3.2/15', '0.21'], ['35.5/28.4', '1.25'], ['25.4/28.4', '0.89'], ['24/28.4', '0.85'], ['18.2/9.1', '2.00'], ['8.4/9.1', '0.92'], ['0.6/9.1', '0.07'],
    ['25.6/13', '1.97'], ['13.6/13', '1.05'], ['1.2/13', '0.09'], ['5.2/15', '0.35'], ['29.6/17', '1.74'], ['15.6/17', '0.92'], ['3.2/17', '0.19'], ['17.6/17', '1.04'], ['5.2/17', '0.31'], ['32.6/15', '2.17'], ['20.6/15', '1.37'], ['8.2/15', '0.55'], ['(27.6-11.4)/15', '1.08'],
    ['6+2+28+30', '66.0'], ['6+8+16+30', '60.0'], ['6+14+4+30', '54.0'], ['32/8', '4.00'], ['26/14', '1.86'], ['20/20', '1.00'],
    ['2*0.06+28*0.08', '2.36'], ['8*0.06+16*0.08', '1.76'], ['14*0.06+4*0.08', '1.16'], ['(7.2-2.36)*0.75', '3.63'], ['(7.2-1.76)*0.75', '4.08'], ['(7.2-1.16)*0.75', '4.53'], ['100*3.63/30', '12.1%'], ['100*4.08/30', '13.6%'], ['100*4.53/30', '15.1%'],
    ['2*0.1+28*0.08', '2.44'], ['8*0.1+16*0.08', '2.08'], ['14*0.1+4*0.08', '1.72'], ['(7.2-2.44)*0.75', '3.57'], ['(7.2-2.08)*0.75', '3.84'], ['(5.7-1.72)*0.75', '2.985'], ['100*3.57/30', '11.9%'], ['100*3.84/30', '12.8%'], ['100*(5.7-1.72)*0.75/30', '9.95%'],
    ['Math.min(16,15,14,14,15,17,20,23,25,26,24,19)', '14'], ['26-14', '12'], ['[16,15,14,14,15,17,20,23,25,26,24,19].reduce((a,b)=>a+b-14,0)', '60'], ['60/12', '5.0'], ['26-22', '4'], ['26-10', '16'], ['22-14', '8'],
    ['12.4*0.8', '9.92'], ['11.4*0.5', '5.70'], ['12.4*0.8+11.4*0.5', '15.62'],
    ['9*0.0025', '0.0225'], ['5*0.065+9*0.0025', '0.3475'], ['100*(5*0.065+9*0.0025)/5', '6.95%'],
    ['100*0.064/0.936', '6.84%'], ['5/0.936', '5.342'], ['5*0.85', '4.25'], ['100*0.06/0.85', '7.06%'],
    ['20*0.052/4', '0.260'], ['20-0.26', '19.740'], ['100*0.275/19.74', '1.3931%'], ['400*0.275/19.74', '5.57%'],
    ['5*0.975', '4.875'], ['100*0.125/4.875', '2.5641%'], ['100*(Math.pow(5/4.875,365/60)-1)', '16.7%'], ['100*0.08/4.875', '1.6410%'], ['100*(Math.pow(1+0.08/4.875,365/60)-1)', '10.4%'],
    ['12*0.08', '0.96'], ['7*0.03', '0.21'], ['12*0.08-7*0.03', '0.75'], ['0.75-0.3475', '0.4025'], ['4+1.1', '5.1']
  ]
});
