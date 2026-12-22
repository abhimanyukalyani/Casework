/* Level I Equity Investments, Learning Module 7: Relative Value Equity Valuation Approaches.
   Original teaching text written for this site. */
LESSON('r1-equity-07', {
  minutes: 90,
  why: 'Most quick opinions about shares are stated as a multiple: "it trades on 15 times earnings, its rivals are on 17". This chapter teaches you to read that sentence, check it and act on it. You learn to work out the common price multiples and enterprise value multiples from one set of accounts, to choose the right one for a company, to pick fair peers, and to turn a multiple into a value per share in two ways: from peers and from the company’s own fundamentals. Forecasting, company analysis and research reports all use these tools later in the topic.',
  before: ['r1-equity-05', 'r1-equity-06', 'r1-fsa-02', 'r1-fsa-11'],
  outcomes: [
    'Explain how multiples are used to value a share under the method of comparables and under the method based on forecasted fundamentals',
    'Calculate and interpret price multiples and enterprise value multiples, and describe when each one is suitable',
    'Select a potential peer group using industry classification or the key drivers of return',
    'Describe how trailing, current and projected multiples are used to estimate the value of equity'
  ],
  parts: [
    { from: 'why-multiples', h: 'Turn a price into a number you can compare', why: 'A share price alone says nothing about cheap or dear, so the first job is to scale it by earnings, book value, sales or cash flow.' },
    { from: 'enterprise-value', h: 'Look at the whole business', why: 'Price multiples see only the shareholders’ slice, so next you build a measure that covers lenders too.' },
    { from: 'timing', h: 'Get the bottom number right', why: 'You can now calculate every multiple, but each one is only as good as the earnings or EBITDA underneath it.' },
    { from: 'peer-group', h: 'Value the share against its peers', why: 'With clean multiples in hand, you can choose fair peers, average their multiples and turn them into a value per share.' },
    { from: 'justified-pe', h: 'Value it from fundamentals, then conclude', why: 'Peers can all be mispriced together, so the last part asks what multiple the company deserves and weighs up all the evidence.' }
  ],
  sections: [
    { id: 'why-multiples', h: 'What relative value means, and the two ways to use a multiple', q: 'How can you tell whether a share is cheap or expensive?',
      link: 'We start with the problem that multiples solve, because every ratio in the chapter exists to answer this one question.',
      los: [0], blocks: [
      { h3: 'A price on its own says nothing' },
      { p: 'Suppose one flat costs $300,000 and another costs $450,000. Which is better value? You cannot say until you know their size. If the first has 60 square metres and the second has 100, the first costs $5,000 a square metre and the second $4,500. The dearer flat is the better bargain, at least on size.' },
      { p: 'Shares work the same way. A share at $200 is not more expensive than a share at $20 in any useful sense, because a company can cut itself into any number of shares. To compare them you divide the price by something the share gives you: profit, assets, sales or cash. The result is a **multiple**.' },
      { def: ['Multiple', 'A ratio with a value on top (a share price, or the value of the whole business) and a measure of what the company produces or owns underneath (such as earnings, book value, sales or EBITDA). It says how many dollars investors pay for each dollar of that measure.'] },
      { eg: 'A small shop that earns $50,000 a year is for sale at $400,000. The buyer pays 8 dollars for each dollar of yearly profit, so the shop is priced at 8 times earnings. If similar shops in the area sell for about 10 times, this one looks cheap, or it has a problem the others do not have.' },
      { h3: 'Relative value rests on one simple rule' },
      { p: 'The rule is the **law of one price**: two things that are the same should sell for the same price. If two companies had identical profits, growth and risk, investors would have no reason to pay more for one than for the other. No two companies are identical, so in practice we say that similar companies should trade on similar multiples.' },
      { def: ['Relative valuation', 'Judging the value of a share by comparing its multiple with a benchmark, such as the multiples of similar companies, an index, or the share’s own past. It tells you whether a share is cheap or dear **compared with something else**.'] },
      { h3: 'Two methods, one ratio' },
      { p: 'There are two ways to decide what a multiple should be. The **method of comparables** looks sideways, at what the market pays for similar companies today. The **method based on forecasted fundamentals** looks inwards: it forecasts the company’s own growth, profits and risk and works out the multiple these deserve. That deserved figure is called a **justified multiple**.' },
      { fig: { type: 'sides', title: 'Two ways to decide what multiple is fair', left: ['Method of comparables', ['Ask: what do investors pay for similar companies?', 'Source: market prices of peers today', 'Answer: cheap or dear compared with peers']], right: ['Forecasted fundamentals', ['Ask: what do this company’s cash flows deserve?', 'Source: forecasts of growth, payout and risk', 'Answer: cheap or dear compared with intrinsic value']] } },
      { p: 'The difference matters when a whole industry is in fashion. If all software shares are overpriced, the method of comparables will call the least overpriced one "cheap". Only the fundamentals method can say that the whole group is too expensive.' },
      { trap: 'Undervalued by the method of comparables means undervalued **relative to the peers**. It does not mean the share is worth more than its price in an absolute sense, nor that it will rise. If the peers fall, a relatively cheap share can fall with them.' },
      { key: 'A multiple scales price by what the company produces; you judge it either against similar companies (comparables) or against the multiple its own forecast growth, payout and risk deserve (fundamentals).' }
    ] },

    { id: 'price-earnings', h: 'The price to earnings ratio, worked out for one company', q: 'How many dollars do investors pay for each dollar of profit?',
      link: 'You know what a multiple is. The most quoted one divides price by profit, so we meet our company and work that one out first.',
      los: [1, 3], blocks: [
      { h3: 'Meet Tansy Outdoor' },
      { p: 'Our invented company for the whole chapter is **Tansy Outdoor**, which makes outdoor clothing and camping equipment. It has just published its results for the year that ended, which we call Year 0. Its shares trade at $36.00 and there are 50 million of them.' },
      { table: { caption: 'Tansy Outdoor, Year 0 ($ million unless stated)', head: ['Item', 'Amount', 'What it is'], rows: [
        ['Revenue', '1,200', 'Sales for the year'],
        ['EBITDA', '210', 'Earnings before interest, tax, depreciation and amortisation'],
        ['Depreciation and amortisation', '(50)', 'Yearly cost of using up long-lived assets'],
        ['EBIT', '160', 'Operating profit: earnings before interest and tax'],
        ['Interest', '(20)', 'Cost of debt'],
        ['Tax at 25%', '(35)', '25% of the 140 profit before tax'],
        ['Net income', '105', 'Profit after tax'],
        ['Preferred dividends', '(3)', 'Paid before common shareholders get anything'],
        ['Profit owed to non-controlling interests', '(2)', 'Outside owners’ slice of one subsidiary'],
        ['Net income to common shareholders', '100', 'What the common shares earn'],
        ['Cash flow from operations (CFO)', '160', 'Cash the business generated'],
        ['Capital expenditure', '(70)', 'Cash spent on equipment and buildings'],
        ['Common shareholders’ equity', '600', 'Book value belonging to common shares']
      ] } },
      { h3: 'From profit to earnings per share' },
      { p: 'The common shareholders own $100 million of profit between 50 million shares, so **earnings per share (EPS)** is $2.00. Preferred dividends and the outside owners’ slice come off first, because the share price belongs to common shareholders only and the profit under it must be theirs too.' },
      { h3: 'From EPS to the P/E ratio' },
      { p: 'The **price to earnings ratio (P/E)** divides the share price by EPS. When EPS is what the company has already earned over the last four quarters, the ratio is a **trailing P/E**. When it is the EPS expected over the next year, it is a **forward P/E** (also called leading or prospective P/E). Analysts expect Tansy to earn $2.40 a share in Year 1.' },
      { formula: 'Trailing P/E = P₀ ÷ E₀; Forward P/E = P₀ ÷ E₁', name: 'Trailing and forward P/E', vars: [['P₀', 'share price today'], ['E₀', 'EPS over the last four quarters'], ['E₁', 'EPS expected over the next year']] },
      { worked: { title: 'Worked example: Tansy’s two P/E ratios', setup: 'Price $36.00, net income to common shareholders $100 million, 50 million shares, expected Year 1 EPS of $2.40.',
        steps: [
          'Trailing EPS: `100 ÷ 50 = $2.00`',
          'Trailing P/E: `36.00 ÷ 2.00 = **18.0**`',
          'Forward P/E: `36.00 ÷ 2.40 = **15.0**`',
          'Cross-check with totals: market value of all shares `36.00 × 50 = 1,800`, and `1,800 ÷ 100 = 18.0`'
        ],
        answer: 'Investors pay $18 for each $1 Tansy earned last year, or $15 for each $1 it is expected to earn next year. Per share or in total, the ratio is the same.' } },
      { h3: 'How to read the number' },
      { p: 'A P/E of 18 does not mean you wait 18 years for your money, because profits change and are not all paid out. It is a price tag. It is high when investors expect fast growth, see low risk, or think this year’s profit is unusually low. It is low when they expect slow growth, see high risk, or think this year’s profit is unusually high. Section by section, this chapter teaches you to tell those stories apart.' },
      { p: 'Because Tansy’s profit is growing, its forward EPS is above its trailing EPS and its forward P/E is below its trailing P/E. That is a general rule: **growing earnings make the forward P/E the lower of the two**, and shrinking earnings make it the higher.' },
      { trap: 'Use EPS after preferred dividends, and use **diluted** EPS when the company has options or convertible securities that could create new shares. Basic EPS ignores those shares, so it overstates each share’s profit and makes the P/E look lower than it is. Tansy has no such securities, so its basic and diluted EPS are the same.' },
      { key: 'P/E is price divided by EPS: 18.0 on Tansy’s past earnings (trailing), 15.0 on its expected earnings (forward); the gap between the two shows expected growth.' }
    ] },

    { id: 'other-price-multiples', h: 'Price to book, price to sales and price to cash flow', q: 'What else can you divide the price by, and what does each ratio tell you?',
      link: 'P/E uses profit, but profit is only one line in the accounts. The same price can be set against three others, and each shows something P/E hides.',
      los: [1], blocks: [
      { h3: 'Price to book: paying for net assets' },
      { p: 'If a shop owns stock, shelves and cash worth $200,000 and owes $80,000, its accounts show $120,000 belonging to the owner. That is its **book value**: assets minus liabilities, as recorded in the balance sheet. The **price to book ratio (P/B)** divides price by book value per share.' },
      { formula: 'BVPS = (Total equity − Preferred equity − Non-controlling interests) ÷ Common shares; Price to book = Price ÷ BVPS', name: 'Book value per share and price to book', vars: [['BVPS', 'book value of common equity per share']], where: 'Take out whatever belongs to somebody other than the common shareholders.' },
      { p: 'Tansy’s balance sheet shows total equity of $680 million. Of that, $50 million belongs to preferred shareholders and $30 million to non-controlling interests, which leaves the $600 million in the table. A P/B above 1 says that investors think the company is worth more than the recorded cost of its net assets, usually because it earns a good return on them.' },
      { h3: 'Price to sales: paying for revenue' },
      { p: 'The **price to sales ratio (P/S)** divides price by revenue per share. Sales are always positive, even in a loss-making year, and are harder to massage than profit. But sales are not profit: a dollar of sales at a jeweller leaves far more for the owner than a dollar of sales at a supermarket.' },
      { h3: 'Price to cash flow: paying for cash' },
      { p: 'The **price to cash flow ratio (P/CF)** divides price by cash flow per share. "Cash flow" has several meanings, so always say which one you use. A rough version is net income plus depreciation and amortisation. A better one is cash flow from operations (CFO), which also counts changes in inventory and customers’ unpaid bills. The strictest is free cash flow to equity, which takes off capital expenditure and allows for borrowing as well.' },
      { formula: 'Price to sales = Price ÷ Sales per share; Price to cash flow = Price ÷ Cash flow per share', name: 'Price to sales and price to cash flow' },
      { worked: { title: 'Worked example: three more ratios for Tansy', setup: 'Price $36.00, 50 million shares. Book equity 600, revenue 1,200, CFO 160, capital expenditure 70 and net income to common 100, all in $ million.',
        steps: [
          'Book value per share: `600 ÷ 50 = $12.00`, so P/B is `36.00 ÷ 12.00 = **3.0**`',
          'Sales per share: `1,200 ÷ 50 = $24.00`, so P/S is `36.00 ÷ 24.00 = **1.5**`',
          'CFO per share: `160 ÷ 50 = $3.20`, so P/CF is `36.00 ÷ 3.20 = **11.25**`',
          'With the rough cash flow: `(100 + 50) ÷ 50 = $3.00` a share, so the ratio is `36.00 ÷ 3.00 = 12.0`',
          'After capital expenditure (Tansy’s borrowing did not change in the year): `(160 − 70) ÷ 50 = $1.80` a share, so the ratio is `36.00 ÷ 1.80 = 20.0`'
        ],
        answer: 'One company, one price, and three different "price to cash flow" ratios: 11.25, 12.0 and 20.0. Comparing one company’s 12.0 with another’s 20.0 is meaningless if the definitions differ.' } },
      { h3: 'The ratios are linked' },
      { p: 'These are not separate opinions about Tansy. P/B equals P/E times return on equity (ROE), and P/S equals P/E times net profit margin. Tansy’s ROE is `100 ÷ 600 = 16.67%` and its margin is `100 ÷ 1,200 = 8.33%`.' },
      { formula: 'Price to book = Price to earnings × ROE; Price to sales = Price to earnings × Net profit margin', name: 'How the price multiples connect', vars: [['ROE', 'EPS ÷ BVPS'], ['Net profit margin', 'EPS ÷ sales per share']], where: 'Tansy: `18.0 × 16.67% = 3.0` and `18.0 × 8.33% = 1.5`. The earnings, book value and sales must be for the same period.' },
      { p: 'This tells you what drives each one. A company deserves a high P/B only if it earns a high ROE, and a high P/S only if it has a high margin. Two shops can have the same P/S and be very different bargains.' },
      { trap: 'A low P/B or P/S is not proof of a bargain. A bank on a P/B of 0.5 may own loans that will not be repaid, and a retailer on a P/S of 0.1 may make almost no profit on its sales. Check ROE before trusting P/B, and margin before trusting P/S.' },
      { key: 'P/B prices net assets, P/S prices revenue and P/CF prices cash; P/B only means something next to ROE, P/S next to margin, and P/CF next to a stated definition of cash flow.' }
    ] },

    { id: 'choosing-price-multiples', h: 'Which price multiple suits which company', q: 'When does one price multiple work better than another?',
      link: 'You can now calculate four ratios for the same share. They will not always agree, so you need to know which to trust for a given kind of company.',
      los: [1], blocks: [
      { h3: 'Match the ratio to what creates the value' },
      { p: 'Ask what a buyer would really be paying for. With a stable consumer brand it is steady profit, so P/E fits. With a bank it is a balance sheet full of loans and securities recorded close to market value, so P/B fits. With a young company that has customers but no profit yet, sales may be the only positive number available, so P/S is used, with care.' },
      { table: { caption: 'Price multiples compared', head: ['Multiple', 'Strengths', 'Weaknesses', 'Often used for'], rows: [
        ['P/E', 'Earnings are a main driver of value; widely quoted and forecast', 'Useless if EPS is negative or tiny; bends with accounting choices, one-off items and debt', 'Mature, profitable companies'],
        ['P/B', 'Book value is usually positive and steadier than EPS', 'Misses brands, software and skills built in-house; assets at old cost; distorted by buybacks', 'Banks, insurers, companies that may be closed down'],
        ['P/S', 'Sales are positive even in a loss; harder to manipulate; steadier in a cycle', 'Ignores costs, so says nothing about profit; revenue recognition still matters', 'Start-ups, loss-making and cyclical companies'],
        ['P/CF', 'Harder to manipulate than earnings; helps when earnings quality is in doubt', 'Many definitions; CFO ignores the cost of replacing equipment', 'Companies whose depreciation policies differ']
      ] } },
      { h3: 'When earnings are negative: turn the ratio upside down' },
      { p: 'A negative P/E has no meaning. Worse, if you rank shares by P/E, a loss-maker lands among the "cheapest". The fix is the **earnings yield**, which is EPS divided by price. Ranked by earnings yield, the order makes sense from best to worst, even through zero.' },
      { table: { caption: 'Three shares priced at $20: P/E misranks the loss-maker, earnings yield does not', head: ['EPS', 'P/E', 'Earnings yield'], rows: [
        ['$2.00', '10.0', '10.0%'],
        ['$0.20', '100.0', '1.0%'],
        ['−$1.00', '−20.0 (not meaningful)', '−5.0%']
      ] } },
      { p: 'Going down the table the profit gets worse, and the earnings yield falls each time: 10%, 1%, −5%. The P/E goes 10, 100, −20, which would put the worst company at the "cheap" end. Tansy’s trailing earnings yield is `2.00 ÷ 36.00 = 5.56%`. Income investors do the same with dividends: Tansy paid $0.80 a share, so its **dividend yield** is `0.80 ÷ 36.00 = 2.22%`.' },
      { h3: 'What book value leaves out' },
      { p: 'Accounting rules mostly do not record a brand or know-how that a company builds itself, but they do record one it buys. So a company that grew by itself shows a small book value and a high P/B, while a rival that grew by buying others carries **goodwill** (the extra paid above the fair value of net assets bought) and shows a lower P/B.' },
      { p: 'Some analysts take goodwill and other intangible assets out to get tangible book value. Tansy has $100 million of goodwill, so its price to tangible book is `36.00 ÷ ((600 − 100) ÷ 50) = 3.6`.' },
      { tip: 'Exam clue words: "loss-making start-up" points to P/S, "bank" or "financial assets" to P/B, "in liquidation" to P/B, "doubts about earnings quality" to P/CF, and "different amounts of debt" to an enterprise value multiple, which comes next.' },
      { key: 'Choose the multiple whose bottom number best captures how the company creates value and is positive, reliable and comparable; when earnings are negative, use earnings yield to rank or P/S to value.' }
    ] },

    { id: 'enterprise-value', h: 'Enterprise value: the price of the whole business', q: 'What would it really cost to buy the entire company, debts and all?',
      link: 'Every ratio so far used the share price, so it saw only the owners’ slice. Lenders also have a claim on the business, and leaving them out can mislead you, so we now add them in.',
      los: [1], blocks: [
      { h3: 'Buying a house with a mortgage inside it' },
      { p: 'Imagine a house held in a small company. The company’s shares are offered to you for $100,000, but the company still owes a $250,000 mortgage and has $10,000 in its bank account. You pay $100,000 for the shares, you take on the $250,000 debt, and you get the $10,000. The house really costs you $340,000. That total is its **enterprise value**.' },
      { def: ['Enterprise value (EV)', 'The market value of the operating business as a whole: the value of every claim on it (common shares, preferred shares, debt and outside owners’ stakes in subsidiaries) minus cash and short-term investments. It is roughly what a buyer of the whole company would have to pay, net of the cash that comes with it.'] },
      { h3: 'Building it line by line' },
      { list: [
        '**Common equity**: share price times number of shares, called **market capitalisation**. It is already a market value.',
        '**Add debt**: loans, bonds and commercial paper, both short-term and long-term. Use market value if the debt trades; book value is the usual stand-in. Unpaid supplier bills are not debt here; they are part of day-to-day working capital.',
        '**Add preferred shares**: their holders are paid before common shareholders, much like lenders.',
        '**Add non-controlling interests** (also called minority interests): outsiders own part of a subsidiary, yet the group’s accounts include all of its sales and EBITDA. If the bottom of the ratio has 100% of the subsidiary, the top must too.',
        '**Subtract cash and short-term investments**: a buyer gets them at once and could use them to repay debt. They are also not part of the operating business, and the interest they earn is not in EBITDA.'
      ] },
      { formula: 'EV = Common equity + Debt + Preferred equity + Non-controlling interests − Cash and short-term investments', name: 'Enterprise value', where: 'Use market values where they exist.' },
      { worked: { title: 'Worked example: Tansy’s enterprise value', setup: 'Tansy has 50 million shares at $36.00, short-term loans of 60, long-term bonds of 340, preferred shares worth 50, non-controlling interests of 30, and cash and short-term investments of 75. Amounts in $ million.',
        steps: [
          'Common equity: `36.00 × 50 = 1,800`',
          'Debt: `60 + 340 = 400`',
          'Add the claims: `1,800 + 400 + 50 + 30 = 2,280`',
          'Subtract cash: `2,280 − 75 = **2,205**`'
        ],
        answer: 'Tansy’s whole business is priced at $2,205 million. Shareholders’ $1,800 million is a little over four fifths of it.' } },
      { fig: { type: 'bars', title: 'From market capitalisation to enterprise value, $ million', unit: '', items: [['Common equity', 1800], ['Add debt', 400], ['Add preferred', 50], ['Add outside owners', 30], ['Less cash', -75], ['Enterprise value', 2205]] } },
      { h3: 'Two refinements to recognise' },
      { p: 'If the company owns a minority stake in another firm, an **associate**, whose profits are not in its EBITDA, analysts subtract the value of that stake from EV, so that top and bottom cover the same business. And some treat lease obligations as debt. Either choice is fine if you treat every company in the comparison alike.' },
      { trap: 'Cash is **subtracted**, not added. Wrong options often add cash, forget short-term debt, or leave out preferred shares. A company with more cash than debt has an enterprise value below its market capitalisation, and that is not an error.' },
      { key: 'Enterprise value is market capitalisation plus debt, preferred shares and non-controlling interests, minus cash and short-term investments: $2,205 million for Tansy.' }
    ] },

    { id: 'ev-multiples', h: 'EV/EBITDA and its relatives, and when they beat P/E', q: 'How do you compare companies that borrow very different amounts?',
      link: 'You have a price for the whole business. It needs a profit figure that belongs to the whole business too, and that pairing solves the debt problem.',
      los: [1], blocks: [
      { h3: 'The top and bottom must belong to the same people' },
      { p: 'Enterprise value belongs to lenders and owners together, so the number under it must be earned for both of them: a profit measured **before** interest is paid. EBITDA, EBIT and sales qualify. EPS does not, because interest has already been taken out and what is left is for shareholders only.' },
      { table: { caption: 'Which measure goes with which value', head: ['Value on top', 'Belongs to', 'Goes with'], rows: [
        ['Share price or market capitalisation', 'Common shareholders', 'EPS or net income, book equity, cash flow after interest'],
        ['Enterprise value', 'Lenders and all owners', 'EBITDA, EBIT, sales']
      ] } },
      { p: 'P/S breaks this rule, strictly speaking: sales serve lenders too. That is why EV/Sales is the cleaner ratio when companies in the comparison carry very different amounts of debt.' },
      { h3: 'The main enterprise value multiple' },
      { p: 'The most used pairing is EV with **EBITDA**. It asks how many dollars a buyer of the whole business pays for each dollar of yearly operating profit, before the bill for worn-out equipment, interest and tax.' },
      { formula: 'EV to EBITDA = Enterprise value ÷ EBITDA', name: 'EV to EBITDA', vars: [['EBITDA', 'operating profit (EBIT) plus depreciation and amortisation']], where: 'EV/EBIT and EV/Sales are built the same way.' },
      { worked: { title: 'Worked example: Tansy’s enterprise value multiples', setup: 'EV is 2,205. EBITDA is 210, EBIT is 160 and sales are 1,200, all in $ million.',
        steps: [
          'EV/EBITDA: `2,205 ÷ 210 = **10.5**`',
          'EV/EBIT: `2,205 ÷ 160 = **13.8**`',
          'EV/Sales: `2,205 ÷ 1,200 = **1.84**`'
        ],
        answer: 'A buyer of the whole company pays $10.50 for each $1 of yearly EBITDA. EV/EBIT is always the higher of the first two, because EBIT is EBITDA minus depreciation and amortisation.' } },
      { h3: 'Why debt distorts P/E' },
      { p: 'Take two companies with the same factory, the same customers and the same operating profit. One has no debt. The other has borrowed. As businesses they are worth the same (we ignore the small tax benefit of debt here). Watch what P/E and EV/EBITDA say about them.' },
      { worked: { title: 'Worked example: same business, different debt', setup: 'Each business is worth 900 and has EBITDA of 100 and depreciation of 20. Plain Co has no debt. Geared Co has debt of 400 at 5% interest. Tax is 25%, neither holds cash, and amounts are in $ million.',
        steps: [
          'EBIT for both: `100 − 20 = 80`',
          'Plain Co net income: `80 × (1 − 0.25) = 60`. Its equity is worth 900, so P/E is `900 ÷ 60 = **15.0**`',
          'Geared Co interest: `400 × 5% = 20`, so profit before tax is `80 − 20 = 60` and net income is `60 × (1 − 0.25) = 45`',
          'Geared Co equity: `900 − 400 = 500`, so P/E is `500 ÷ 45 = **11.1**`',
          'EV/EBITDA for both: `900 ÷ 100 = **9.0**`'
        ],
        answer: 'P/E says Geared Co is about a quarter cheaper. It is not: its shares are riskier because lenders are paid first. EV/EBITDA sees through the financing and gives the same answer for the same business.' } },
      { p: 'In this example debt lowered the P/E. For a company on a very high P/E, extra debt can raise it instead. The safe statement is that a different level of debt changes the P/E for reasons that have nothing to do with how good the business is.' },
      { h3: 'When EV/EBITDA is the better choice' },
      { list: [
        '**Different debt levels**: EBITDA is measured before interest, and EV includes the debt.',
        '**Different depreciation**: companies with heavy equipment, or with different depreciation policies, are easier to compare before depreciation.',
        '**Negative net income**: EBITDA is often positive when EPS is not.',
        '**Takeovers**: a buyer pays for the whole company and may refinance its debt anyway.'
      ] },
      { h3: 'Its weak points' },
      { p: 'EBITDA is not cash. It ignores the money needed to replace worn-out equipment, the money tied up in inventory and unpaid customer bills, and tax. Suppose two companies each have EBITDA of $100 million, but one must spend $20 million a year on equipment and the other $80 million. The first has 80 left and the second 20. They should not trade on the same EV/EBITDA. EV/EBIT helps here, because depreciation is a rough guide to replacement spending.' },
      { trap: 'Never mix the levels. P/EBITDA (share price over a profit that lenders also claim) and EV/net income (whole business over the shareholders’ profit) both pair a value with somebody else’s earnings. Also, if EBITDA itself is negative, EV/EBITDA is as meaningless as a negative P/E: use EV/Sales.' },
      { key: 'EV multiples pair the value of the whole business with profit before interest, so they compare companies with different debt fairly; EV/EBITDA ignores capital spending, so check that too.' }
    ] },

    { id: 'timing', h: 'Trailing, current and projected multiples', q: 'Last year’s profit, this year’s or next year’s: which one should sit under the price?',
      link: 'You have the full set of ratios, all on Year 0 figures apart from one forward P/E. Now see how much the answer moves when you change the period, and which period to pick.',
      los: [3], blocks: [
      { h3: 'Three periods, three questions' },
      { p: 'Judging a cricketer on last season, this season so far, or what you expect next season can give three different answers. So it is with profit. A **trailing** multiple uses the last four reported quarters. A **current** multiple uses the financial year now running, part reported and part estimated. A **projected** (forward) multiple uses a future year that is all forecast.' },
      { p: 'The names are not fully standard. Some writers say "current P/E" when they mean today’s price over the latest reported earnings. So on the exam, and at work, ignore the label and look at which earnings the source describes.' },
      { h3: 'Trailing means the last four quarters, not the last annual report' },
      { p: 'Move forward three months. Tansy reports the first quarter of Year 1 and its share price is now $37.80. The annual report for Year 0 is no longer the latest twelve months. To update, drop the oldest quarter and add the newest. The result is called **trailing twelve months (TTM)** earnings, or last twelve months (LTM).' },
      { table: { caption: 'Tansy’s EPS by quarter', head: ['Quarter', 'EPS', 'In Year 0?', 'In the new trailing twelve months?'], rows: [
        ['Year 0, Q1', '$0.40', 'Yes', 'No, dropped'],
        ['Year 0, Q2', '$0.45', 'Yes', 'Yes'],
        ['Year 0, Q3', '$0.50', 'Yes', 'Yes'],
        ['Year 0, Q4', '$0.65', 'Yes', 'Yes'],
        ['Year 1, Q1', '$0.50', 'No', 'Yes, added']
      ] } },
      { worked: { title: 'Worked example: Tansy’s three P/E ratios three months later', setup: 'Price $37.80. Analysts still expect EPS of $2.40 for Year 1 (now part reported) and $2.70 for Year 2.',
        steps: [
          'Trailing EPS: `2.00 − 0.40 + 0.50 = $2.10`, so trailing P/E is `37.80 ÷ 2.10 = **18.0**`',
          'Current-year P/E: `37.80 ÷ 2.40 = **15.75**`',
          'Projected P/E on Year 2: `37.80 ÷ 2.70 = **14.0**`',
          'Next twelve months: three quarters of Year 1 and one of Year 2, so EPS is about `0.75 × 2.40 + 0.25 × 2.70 = $2.475` and the P/E is `37.80 ÷ 2.475 = 15.3`'
        ],
        answer: 'The same share on the same day is on 18.0, 15.75, 15.3 or 14.0 times earnings. None is wrong. The mistake is to compare one company’s 14.0 with another’s 18.0 without noticing the periods.' } },
      { fig: { type: 'bars', title: 'One price, $37.80, over four different earnings figures', unit: '', items: [['Trailing', 18, 'EPS $2.10'], ['Current year', 15.75, 'EPS $2.40'], ['Next twelve months', 15.3, 'EPS $2.475'], ['Projected Year 2', 14, 'EPS $2.70']] } },
      { trap: 'Do not annualise one quarter of a seasonal business. Tansy earns most in the fourth quarter. Four times its fourth quarter would be `4 × 0.65 = $2.60`, well above the $2.00 it earned in the year.' },
      { h3: 'Which period to use' },
      { list: [
        '**Projected multiples** fit the idea of value best, because buyers pay for future profits. Use them when the business is changing or last year was unusual. Their weakness is that forecasts can be wrong, and analysts’ forecasts often lean to the hopeful side.',
        '**Trailing multiples** rest on published figures that nobody has to guess. Use them when forecasts are missing or not to be trusted. Their weakness is that the past may not repeat.',
        '**Current-year multiples** sit in between and are common in brokers’ reports. Their weakness is that the mix of fact and estimate shifts through the year.'
      ] },
      { h3: 'Turning a multiple into a value: keep the periods matched' },
      { formula: 'Estimated value per share = Benchmark multiple × Company’s own figure for the same period', name: 'Value from a price multiple' },
      { p: 'If the benchmark is a forward P/E, multiply it by forward EPS. Go back to the first date, when Tansy’s price was $36.00, and suppose the benchmark is a forward P/E of 16.5. The value is `16.5 × 2.40 = $39.60`. Put the forward multiple on trailing EPS by mistake and you get `16.5 × 2.00 = $33.00`. One slip turns a cheap share into a dear one.' },
      { h3: 'When financial years end in different months' },
      { p: 'If one company’s year ends in December and a peer’s in June, their "Year 1" figures cover different periods. Analysts line them up, which is called **calendarisation**. Say the peer is expected to earn $3.00 in the year to June of Year 1 and $3.40 in the year to June of Year 2. Calendar Year 1 is half of each: `0.5 × 3.00 + 0.5 × 3.40 = $3.20`.' },
      { key: 'Trailing uses the last four quarters, current the year in progress, projected a future year; whichever you choose, the benchmark multiple and the company’s own figure must cover the same period.' }
    ] },

    { id: 'clean-numbers', h: 'Cleaning the earnings: one-offs, cycles and accounting choices', q: 'Is the profit under the price a normal one?',
      link: 'You have picked the right period. But the profit of any one period can be unusually high, unusually low or measured differently from a rival’s, so it needs cleaning before it is compared.',
      los: [1, 3], blocks: [
      { h3: 'Take out items that will not repeat' },
      { p: 'If you sell your old car in March, your bank balance looks wonderful that month, but nobody would call it your salary. Companies have such items too: a factory sale, a legal settlement, a fire. **Underlying earnings** (or normalised, core or adjusted earnings) leave them out, because a multiple is meant to be applied to profit that continues.' },
      { worked: { title: 'Worked example: a fire in Tansy’s warehouse', setup: 'The Year 0 figures we have used all along are underlying ones. Tansy’s published accounts also contained a loss of $16 million before tax from a warehouse fire. Tax is 25% and there are 50 million shares.',
        steps: [
          'Loss after tax: `16 × (1 − 0.25) = 12` ($ million)',
          'Loss per share: `12 ÷ 50 = $0.24`',
          'Published EPS: `2.00 − 0.24 = $1.76`',
          'P/E on published EPS: `36.00 ÷ 1.76 = **20.5**`, against 18.0 on underlying EPS'
        ],
        answer: 'The published figure makes Tansy look dearer than it is. Add the after-tax loss back and the P/E returns to 18.0.' } },
      { trap: 'Adjust EPS by the amount **after tax**, but adjust EBITDA and EBIT by the amount **before tax**, since those two are measured before tax. Tansy’s published EBITDA was `210 − 16 = 194`. And be wary of a company that has "one-off" costs every single year: they are part of the business.' },
      { h3: 'Cyclical companies: high P/E at the bottom, low P/E at the top' },
      { p: 'Steel, cars, chemicals and airlines rise and fall with the economy. In a bad year their EPS collapses, but the share price falls less, because investors expect better times. So the P/E shoots up exactly when business is worst. In a boom EPS soars, the price rises less, and the P/E looks temptingly low just before profits turn down.' },
      { table: { caption: 'Dunmore Steel over one full cycle', head: ['Year', 'EPS', 'Share price', 'P/E'], rows: [
        ['1 (slump)', '$1.00', '$24', '24.0'],
        ['2', '$3.00', '$33', '11.0'],
        ['3 (boom)', '$5.00', '$40', '8.0'],
        ['4', '$4.00', '$36', '9.0'],
        ['5', '$2.00', '$28', '14.0']
      ] } },
      { fig: { type: 'line', title: 'Dunmore Steel: P/E is highest when earnings are lowest', x: 'Year of the cycle', y: 'EPS in dollars, P/E in times', series: [{ name: 'P/E', pts: [[1, 24], [2, 11], [3, 8], [4, 9], [5, 14]] }, { name: 'EPS', pts: [[1, 1], [2, 3], [3, 5], [4, 4], [5, 2]] }] } },
      { p: 'The cure is to use a mid-cycle profit, called **normalised EPS**. There are two common ways. One averages EPS over a full cycle. The other averages ROE over the cycle and multiplies it by today’s book value per share. The second is better if the company has grown, because old EPS figures come from a smaller company.' },
      { formula: 'Normalised EPS = Average EPS over a cycle; Normalised EPS = Average ROE × Current BVPS', name: 'Two ways to normalise earnings' },
      { worked: { title: 'Worked example: Dunmore’s normalised P/E in the boom', setup: 'It is year 3, the price is $40, and years 1 to 5 above stand for a typical cycle. Average ROE over the cycle is 12% and book value per share is now $30.',
        steps: [
          'Average EPS: `(1 + 3 + 5 + 4 + 2) ÷ 5 = $3.00`, so normalised P/E is `40 ÷ 3.00 = **13.3**`',
          'Average ROE method: `12% × 30 = $3.60`, so normalised P/E is `40 ÷ 3.60 = **11.1**`'
        ],
        answer: 'Dunmore is on a normal 11 to 13 times, not the bargain 8 times that boom-year earnings suggest.' } },
      { h3: 'Accounting choices that change the ratio but not the business' },
      { p: 'Two identical delivery firms each buy vans for $100 million. One writes them off over 5 years and the other over 10. The vans, the customers and the cash are the same, but the profits are not.' },
      { worked: { title: 'Worked example: two depreciation policies', setup: 'Each firm has EBITDA of 60, no debt, no cash, a 25% tax rate and shares worth 450 in total ($ million).',
        steps: [
          '5-year firm: depreciation `100 ÷ 5 = 20`, net income `(60 − 20) × 0.75 = 30`, P/E `450 ÷ 30 = **15.0**`',
          '10-year firm: depreciation `100 ÷ 10 = 10`, net income `(60 − 10) × 0.75 = 37.5`, P/E `450 ÷ 37.5 = **12.0**`',
          'EV/EBITDA for both: `450 ÷ 60 = **7.5**`'
        ],
        answer: 'The slower write-off makes the second firm look cheaper on P/E. EV/EBITDA shows they are priced the same.' } },
      { p: 'Other differences reach EBITDA too, so EV/EBITDA is not a cure for everything. The main ones to know are these.' },
      { list: [
        '**Inventory method**: when costs are rising, LIFO (allowed under US GAAP, not under IFRS) reports higher cost of sales and lower profit than FIFO.',
        '**Leases**: IFRS and US GAAP treat some leases differently, so rent-like costs can sit above EBITDA at one company and below it at another.',
        '**Capitalising costs**: a company that records development spending as an asset reports higher EBITDA than one that expenses it at once.'
      ] },
      { tip: 'For any cyclical company, reverse your instinct: a very low trailing P/E is a warning that earnings may be at their peak, and a very high one may mean they are at the bottom.' },
      { key: 'Before you use a multiple, remove one-off items, use mid-cycle earnings for cyclical companies, and put peers on the same accounting footing.' }
    ] },

    { id: 'peer-group', h: 'Choosing a fair peer group', q: 'Which companies are similar enough to compare with?',
      link: 'The company’s own numbers are now clean. The method of comparables also needs a benchmark, and a benchmark is only as good as the companies you put in it.',
      los: [2], blocks: [
      { h3: 'What makes a good peer' },
      { p: 'To price a two-bedroom flat you look at other two-bedroom flats in the same area, not at a farmhouse. For a company the "area" is its industry, and the "bedrooms" are the things that decide what its profits are worth: how fast they grow, how much return they bring in, and how risky they are.' },
      { def: ['Peer group', 'A set of companies similar enough in business and in their drivers of return that investors should be willing to pay similar multiples for them.'] },
      { h3: 'Route 1: start from industry classification' },
      { p: 'Index and data companies sort listed firms into sectors, industries and smaller sub-industries, mainly by where most of their revenue comes from. Picking everyone in the same sub-industry is quick, objective and repeatable. Its weakness is that one label can cover very different businesses, and a company with several divisions gets only one label. The chapter on industry and competitive analysis covers these systems in full.' },
      { h3: 'Route 2: start from the key drivers of return' },
      { p: 'The second route asks which companies react to the same forces: the same customers, costs, growth, margins, return on equity, debt and size. Two firms with different labels may be better peers than two with the same label. A maker of hiking boots and a maker of tents may sit in different industries, but both depend on how many people go walking.' },
      { p: 'In practice you use both: classification gives a long list, and the drivers cut it down and sometimes add a name. Analysts also look at the rivals a company names in its annual report, and at which shares tend to move together.' },
      { fig: { type: 'flow', title: 'From a long list to a peer group', steps: [['1. Long list', 'same sub-industry label'], ['2. Business check', 'same products, customers and regions?'], ['3. Driver check', 'similar growth, margins, ROE, debt and size?'], ['4. Add', 'close matches with another label'], ['5. Record', 'write down why each one is in or out']] } },
      { h3: 'Tansy’s peers' },
      { p: 'The label "clothing and accessories makers" gives six candidates, and a search by drivers adds a seventh, Marrick Gear, which is classed as leisure equipment. Tansy itself has sales of $1,200 million, expected EPS growth of about 14% a year for the next three years, an EBITDA margin of 17.5% and an ROE of 16.7%.' },
      { table: { caption: 'Candidates for Tansy’s peer group', head: ['Company', 'Business', 'Sales ($m)', 'EPS growth', 'EBITDA margin', 'ROE', 'Decision'], rows: [
        ['Alder Trail', 'Outdoor clothing', '1,500', '12%', '16%', '15%', 'In'],
        ['Birchline', 'Hiking boots and clothing', '2,000', '15%', '19%', '18%', 'In'],
        ['Ridgeway', 'Climbing gear and clothing', '1,300', '14%', '17.5%', '16%', 'In'],
        ['Northfell Sports', 'Ski and outdoor clothing', '1,100', '13%', '10%', '4%', 'In, but watch: a factory flood hurt profits'],
        ['Marrick Gear', 'Tents and rucksacks', '900', '13%', '18%', '17%', 'In: other label, same customers'],
        ['Maison Orvel', 'Luxury handbags', '1,800', '10%', '38%', '30%', 'Out: brand and margins of another kind'],
        ['Pennythread', 'Budget clothing sold in its own shops', '9,000', '3%', '8%', '12%', 'Out: slow growth, thin margins, far larger']
      ] } },
      { p: 'Maison Orvel and Pennythread have the right label and the wrong business. Investors pay a high multiple for the first because of its margins and a low multiple for the second because of its growth. Putting either in would move the benchmark for reasons that do not apply to Tansy.' },
      { h3: 'How many, and how pure?' },
      { p: 'There is a trade-off. Three near-perfect peers give a benchmark that one odd price can wreck. Twenty loose ones give a steady average of things that do not resemble your company. Five to ten is common. If nothing fits, use a wider group and adjust the multiple with judgement, or lean on the fundamentals method.' },
      { trap: 'Choosing peers **after** looking at their multiples is a way of fooling yourself: you can get any answer you like. Choose on business and drivers first, write down the reason, then look up the prices.' },
      { key: 'Build the peer group from industry classification, then keep, drop or add names by their drivers of return: business mix, growth, margins, ROE, debt, risk and size.' }
    ] },

    { id: 'averaging', h: 'Turning many multiples into one benchmark', q: 'With five peers and five different multiples, which single number do you use?',
      link: 'You have five peers for Tansy. They do not trade on one multiple but on five, and one of them is very odd, so the next step is a sensible average.',
      los: [0, 1], blocks: [
      { h3: 'The peers’ multiples' },
      { p: 'Here are the multiples of the five peers, collected on the same day and defined in the same way as Tansy’s: forward P/E on next year’s EPS, everything else on Year 0 figures.' },
      { table: { caption: 'Peer multiples', head: ['Company', 'Forward P/E', 'EV/EBITDA', 'P/CF', 'P/B', 'P/S'], rows: [
        ['Alder Trail', '14.0', '9.5', '10.5', '2.4', '1.2'],
        ['Birchline', '16.5', '11.0', '12.0', '3.4', '1.7'],
        ['Ridgeway', '15.5', '10.0', '11.5', '2.8', '1.4'],
        ['Marrick Gear', '17.0', '11.5', '12.5', '3.3', '1.6'],
        ['Northfell Sports', '42.0', '14.0', '13.0', '1.9', '1.1'],
        ['Tansy, for comparison', '15.0', '10.5', '11.25', '3.0', '1.5']
      ] } },
      { h3: 'Spot the outlier and ask why' },
      { p: 'An **outlier** is a value far from the rest. Northfell’s forward P/E of 42 is one. Nobody thinks Northfell is three times as good as Alder Trail. Its factory flooded, so its profit is very low for now, and an ordinary price over a very low profit gives a huge ratio. This is a common feature of P/E: it has no upper limit, so odd values are nearly always on the high side.' },
      { fig: { type: 'bars', title: 'Forward P/E: four peers agree and one does not', unit: '', dp: 1, items: [['Alder Trail', 14], ['Ridgeway', 15.5], ['Birchline', 16.5], ['Marrick Gear', 17], ['Northfell', 42, 'profit is very low after a flood']] } },
      { h3: 'Mean, median and harmonic mean' },
      { p: 'If nine people in a room earn $40,000 and a film star walks in, the average income leaps, but the middle person still earns $40,000. The **mean** adds everything up and divides, so one extreme value drags it. The **median** is the middle value when they are lined up in order, so an extreme value barely moves it.' },
      { p: 'The **harmonic mean** averages the upside-down ratios (the earnings yields) and turns the result back over. Because a huge P/E is a tiny yield, high outliers have little effect. It always comes out at or below the ordinary mean.' },
      { worked: { title: 'Worked example: three averages of the peers’ forward P/E', setup: 'The five values in order are 14.0, 15.5, 16.5, 17.0 and 42.0.',
        steps: [
          'Mean: `(14.0 + 15.5 + 16.5 + 17.0 + 42.0) ÷ 5 = 105.0 ÷ 5 = **21.0**`',
          'Median: the third of five values, **16.5**',
          'Harmonic mean, step one: turn each P/E over and add: `1 ÷ 14.0 + 1 ÷ 15.5 + 1 ÷ 16.5 + 1 ÷ 17.0 + 1 ÷ 42.0 = 0.27918`',
          'Harmonic mean, step two: `5 ÷ 0.27918 = **17.9**`',
          'Mean without Northfell: `(14.0 + 15.5 + 16.5 + 17.0) ÷ 4 = 63.0 ÷ 4 = **15.75**`',
          'Median without Northfell: with four values, average the middle two: `(15.5 + 16.5) ÷ 2 = **16.0**`'
        ],
        answer: 'The simple mean of 21.0 is above four of the five peers, so it describes nobody. The median, with or without Northfell, says about 16.' } },
      { p: 'What does the choice do to the value? Multiply by Tansy’s expected EPS of $2.40. The mean gives `21.0 × 2.40 = $50.40`. The median gives `16.5 × 2.40 = $39.60`. The same peers and the same company, and one careless average adds more than $10 a share.' },
      { h3: 'What to do with an outlier' },
      { p: 'First find the cause. If the earnings are temporarily squashed, normalise them, or leave out that one ratio. If the company has truly changed, it may no longer be a peer. If you cannot tell, use the median, and show the answer with and without the odd value. Do not quietly delete it because it spoils your conclusion.' },
      { trap: 'Exam data often include a negative P/E or a very high one. Leave a negative P/E out of a mean, because it is not a low multiple but a meaningless one, and expect the **median** to be the recommended average when a set contains extreme values.' },
      { key: 'Use the median (or the harmonic mean) when peers’ multiples include extreme values; the simple mean is pulled up by any peer whose earnings are unusually low.' }
    ] },

    { id: 'comparables-value', h: 'From peer multiples to a value per share', q: 'What do the peers say one Tansy share is worth?',
      link: 'You have a fair benchmark for each ratio. Now multiply each one by Tansy’s own figures, and see what five different angles say about the price.',
      los: [0, 1, 3], blocks: [
      { h3: 'Price multiples: one multiplication' },
      { p: 'If flats in the street sell for $5,000 a square metre and yours has 80, it is worth about $400,000. Do the same with shares: peer multiple times the company’s own per-share figure. We use the median of all five peers for every ratio.' },
      { h3: 'Enterprise value multiples: walk back to the shares' },
      { p: 'EV/EBITDA takes more steps, because multiplying it by EBITDA gives the value of the **whole business**. To reach the common shares, take off every other claim and add back the cash. It is the enterprise value sum in reverse.' },
      { formula: 'Equity value = EV − Debt − Preferred equity − Non-controlling interests + Cash; Value per share = Equity value ÷ Common shares', name: 'From enterprise value back to one share' },
      { worked: { title: 'Worked example: Tansy valued on the peers’ EV/EBITDA', setup: 'The peers’ median EV/EBITDA is 11.0. Tansy’s EBITDA is 210, debt 400, preferred shares 50, non-controlling interests 30, cash 75 (all $ million), with 50 million shares.',
        steps: [
          'Value of the business: `11.0 × 210 = 2,310`',
          'Take off the other claims: `2,310 − 400 − 50 − 30 = 1,830`',
          'Add back cash: `1,830 + 75 = 1,905`',
          'Per share: `1,905 ÷ 50 = **$38.10**`'
        ],
        answer: 'On the peers’ EV/EBITDA a Tansy share is worth $38.10, about 6% more than its $36.00 price.' } },
      { trap: 'Two classic wrong options: stopping at the enterprise value and dividing it by the number of shares, and **subtracting** cash on the way back. On the way from EV to equity, debt comes off and cash goes on.' },
      { h3: 'All five angles together' },
      { table: { caption: 'Tansy’s value per share from the peers’ median multiples', head: ['Multiple', 'Median of peers', 'Tansy’s own figure', 'Value per share', 'Value leaving Northfell out'], rows: [
        ['Forward P/E', '16.5', 'EPS $2.40', '$39.60', '$38.40'],
        ['EV/EBITDA', '11.0', 'EBITDA $210m', '$38.10', '$36.00'],
        ['P/CF', '12.0', 'CFO $3.20', '$38.40', '$37.60'],
        ['P/B', '2.8', 'BVPS $12.00', '$33.60', '$36.60'],
        ['P/S', '1.4', 'Sales $24.00', '$33.60', '$36.00']
      ] } },
      { p: 'The last column repeats the work with the four healthy peers. For example, their median EV/EBITDA is `(10.0 + 11.0) ÷ 2 = 10.5`, which is exactly Tansy’s own, so the value is today’s price. Notice how Northfell bends the results. Its weak profit makes its P/E and EV/EBITDA high, and its low ROE makes its P/B and P/S low. Leave it out and the five answers draw together, between $36.00 and $38.40, with a mean of $36.92.' },
      { h3: 'Different is not the same as mispriced' },
      { p: 'Tansy’s forward P/E of 15.0 is `15.0 ÷ 16.5 − 1 = −9.1%` against the median, so it trades at a **discount** of 9.1% to its peers. Before you call that a bargain, ask whether it is deserved. A company should trade above its peers (at a **premium**) if it grows faster, earns a higher ROE or is less risky, and below them if the opposite holds.' },
      { p: 'Compare the drivers. Tansy’s growth of about 14% and ROE of 16.7% are in line with or slightly above the healthy peers’. Nothing here calls for a discount. That supports "slightly cheap", though the gap is small once Northfell is set aside.' },
      { h3: 'One quick adjustment for growth' },
      { p: 'The **PEG ratio** divides the P/E by the expected growth rate in percent. Tansy’s is `15.0 ÷ 14 = 1.07` and Birchline’s is `16.5 ÷ 15 = 1.10`. A lower PEG means you pay less for each point of growth. Treat it as a rough screen only: it ignores risk, it ignores how long the growth lasts, and value does not rise in a straight line with growth.' },
      { h3: 'Other benchmarks: the past and the market' },
      { p: 'You can also compare a share with its own history or with an index. Tansy’s trailing P/E over the last five years was 16.5, 19.0, 17.5, 20.0 and 17.0, an average of `90.0 ÷ 5 = 18.0`, which is where it stands today. So it is not cheap against its own past. This test assumes that the business, its debt and interest rates are much as they were, and often they are not.' },
      { key: 'Peer multiple times the company’s own figure gives a value; EV multiples need the extra walk from business to shares; then ask whether growth, ROE and risk justify any gap before calling it a mispricing.' }
    ] },

    { id: 'justified-pe', h: 'The justified P/E: what multiple does the company deserve?', q: 'Why should a share be worth 15 times earnings and not 10 or 20?',
      link: 'Peers told you what the market pays, not whether the market is right. To answer that you need the reasons behind a multiple, and one short piece of algebra gives them.',
      los: [0, 1], blocks: [
      { h3: 'A multiple is a cash flow valuation in disguise' },
      { p: 'Think of two flats that each bring in $12,000 of rent a year. In one the rent rises every year and the tenant always pays. In the other the rent is stuck and the tenant is often late. You would pay a higher multiple of rent for the first. Growth, risk and the share of rent you get to keep decide the multiple. The same three things decide a P/E.' },
      { h3: 'Deriving it, line by line' },
      { p: 'Start from the constant growth dividend model of the previous chapter, on discounted cash flow and growth models. It says a share is worth next year’s dividend divided by the gap between the return investors require and the rate at which dividends grow.' },
      { list: [
        'The model: `V₀ = D₁ ÷ (r − g)`, where `D₁` is next year’s dividend, r the required return and g the constant growth rate.',
        'The dividend is a share of earnings. Call that share the **payout ratio**, p. Then `D₁ = p × E₁`.',
        'Put that in: `V₀ = (p × E₁) ÷ (r − g)`.',
        'Divide both sides by `E₁`. It cancels on the right, and what is left is a P/E.'
      ] },
      { formula: 'Justified forward P/E = V₀ ÷ E₁ = p ÷ (r − g)', name: 'Justified forward P/E', vars: [['V₀', 'intrinsic value of the share today'], ['E₁', 'EPS expected next year'], ['p', 'dividend payout ratio'], ['r', 'required return on equity'], ['g', 'constant growth rate of earnings and dividends']], where: 'It only works when r is greater than g and growth is steady for ever.' },
      { p: 'For the trailing version, use `E₁ = E₀ × (1 + g)`. The same value is then spread over the smaller `E₀`, so the ratio is larger by one year of growth.' },
      { formula: 'Justified trailing P/E = V₀ ÷ E₀ = p × (1 + g) ÷ (r − g)', tex: '\\text{Justified trailing P/E} = \\frac{V_0}{E_0} = \\frac{p\\,(1+g)}{r-g}', name: 'Justified trailing P/E', vars: [['E₀', 'EPS of the last twelve months']], where: 'It equals the justified forward P/E times (1 + g).' },
      { worked: { title: 'Worked example: Corvane Water', setup: 'Corvane is a mature water company, a good fit for constant growth. It earned $3.00 a share last year, pays out 60% of earnings and grows at 4% a year. Investors require 8%. The share trades at $52.00.',
        steps: [
          'Justified forward P/E: `0.60 ÷ (0.08 − 0.04) = 0.60 ÷ 0.04 = **15.0**`',
          'Justified trailing P/E: `15.0 × 1.04 = **15.6**`',
          'Value from the trailing ratio: `15.6 × 3.00 = **$46.80**`',
          'Same value from the forward ratio: `E₁ = 3.00 × 1.04 = $3.12`, and `15.0 × 3.12 = $46.80`',
          'Check with the dividend model: `D₁ = 0.60 × 3.12 = $1.872`, and `1.872 ÷ 0.04 = $46.80`',
          'What the market pays: `52.00 ÷ 3.12 = **16.7**` times forward earnings'
        ],
        answer: 'The actual forward P/E of 16.7 is above the justified 15.0, so Corvane looks **overvalued** on these inputs. The share price of $52.00 is above the value of $46.80 for exactly the same reason.' } },
      { tip: 'Direction rule: actual multiple **above** justified means overvalued, and **below** means undervalued. It works for every multiple with a positive number underneath.' },
      { h3: 'What pushes the multiple up or down' },
      { table: { caption: 'Justified forward P/E with a 60% payout', head: ['Required return', 'Growth 3%', 'Growth 4%', 'Growth 5%'], rows: [
        ['7%', '15.0', '20.0', '30.0'],
        ['8%', '12.0', '15.0', '20.0'],
        ['9%', '10.0', '12.0', '15.0']
      ] } },
      { fig: { type: 'line', title: 'Justified forward P/E rises faster and faster as growth nears the required return', x: 'Growth rate (%)', y: 'Justified P/E (r = 8%, payout 60%)', series: [{ name: 'Justified P/E', pts: [[0, 7.5], [1, 8.57], [2, 10], [3, 12], [4, 15], [5, 20], [6, 30]] }], marks: [{ x: 4, y: 15, label: 'Corvane, 15.0' }] } },
      { p: 'Read along a row: higher growth, higher P/E. Read down a column: higher required return (more risk, or higher interest rates), lower P/E. Near the corner where growth is close to the required return, one point of either changes the answer enormously. That is the weakness of this method: small errors in r and g become large errors in value.' },
      { h3: 'The payout puzzle' },
      { p: 'The formula seems to say that a higher payout always raises the P/E. But a dollar paid out is a dollar not reinvested, so growth falls too. Growth comes from profit kept in the business: `g = (1 − p) × ROE`. Corvane keeps 40% and earns an ROE of 10%, so `g = 0.40 × 10% = 4%`.' },
      { worked: { title: 'Worked example: should Corvane pay out less?', setup: 'Compare a payout of 60% with a payout of 40%, with a required return of 8%. Try an ROE of 10%, then an ROE of 8%.',
        steps: [
          'ROE 10%, payout 60%: growth 4%, P/E `0.60 ÷ (0.08 − 0.04) = 15.0`',
          'ROE 10%, payout 40%: growth `0.60 × 10% = 6%`, P/E `0.40 ÷ (0.08 − 0.06) = **20.0**`',
          'ROE 8%, payout 60%: growth `0.40 × 8% = 3.2%`, P/E `0.60 ÷ (0.08 − 0.032) = **12.5**`',
          'ROE 8%, payout 40%: growth `0.60 × 8% = 4.8%`, P/E `0.40 ÷ (0.08 − 0.048) = **12.5**`'
        ],
        answer: 'Keeping more profit raises the P/E only when the company earns more on it (ROE) than investors require. When ROE equals the required return, growth adds nothing.' } },
      { trap: 'Two slips cost marks here. Do not multiply by `(1 + g)` for the **forward** P/E, only for the trailing one. And do not divide the payout by r alone: the bottom of the fraction is `r − g`.' },
      { key: 'The justified forward P/E is `p ÷ (r − g)`: it rises with growth and falls with the required return, and paying out less helps only if ROE is above the required return.' }
    ] },

    { id: 'fundamentals-method', h: 'The fundamentals method for any multiple and a growing company', q: 'What if the company is still growing fast, or you want a multiple other than P/E?',
      link: 'Constant growth suited a water company, but Tansy is growing by about 14% a year and cannot do so for ever. The same idea still works once you forecast the fast years one by one.',
      los: [0, 1, 3], blocks: [
      { h3: 'The general recipe' },
      { p: 'A justified multiple is simply an estimate of value divided by the figure you care about. Any discounted cash flow model can supply the value on top, and any figure from the accounts can go underneath.' },
      { formula: 'Justified multiple = Intrinsic value from forecasts ÷ Company’s own figure', name: 'The method based on forecasted fundamentals', where: 'For an enterprise value multiple, the top is the value of the whole business from discounted free cash flow to the firm.' },
      { h3: 'Justified P/B and P/S from the justified P/E' },
      { p: 'The links between the ratios hold for justified ones too. Corvane’s ROE is 10%, measured as next year’s earnings over today’s book value. Its justified P/B is therefore `15.0 × 10% = 1.5`. If its profit margin next year is 12%, its justified price to next year’s sales is `15.0 × 12% = 1.8`.' },
      { formula: 'Justified P/B = (ROE − g) ÷ (r − g)', name: 'Justified P/B with constant growth', vars: [['ROE', 'return on equity the company can sustain'], ['r', 'required return on equity'], ['g', 'constant growth rate']], where: 'It is the justified forward P/E times ROE, because payout times ROE equals ROE − g. Corvane: `(0.10 − 0.04) ÷ (0.08 − 0.04) = 1.5`.' },
      { p: 'Look at what this says. If ROE equals the required return, the justified P/B is exactly 1: a company that earns only what investors require is worth its book value. A P/B above 1 has to be earned by an ROE above the required return.' },
      { h3: 'Tansy: fast growth first, then steady growth' },
      { p: 'Here are our forecasts for Tansy. EPS will be $2.40, $2.70 and $3.00 in the next three years, with 40% paid out as dividends. After that Tansy becomes an ordinary mature company: growth of 5% a year, a payout of 60% and an ROE of 12.5% (check: `0.40 × 12.5% = 5%`). Investors require 9%.' },
      { p: 'The plan has two steps. First find the price a buyer should pay at the end of Year 3, using a **projected multiple**. Then discount that price and the three dividends to today.' },
      { worked: { title: 'Worked example: valuing Tansy with a projected multiple', setup: 'Dividends are 40% of EPS: `0.40 × 2.40 = $0.96`, `0.40 × 2.70 = $1.08` and `0.40 × 3.00 = $1.20`. The required return is 9%.',
        steps: [
          'Justified forward P/E at the end of Year 3: `0.60 ÷ (0.09 − 0.05) = **15.0**`',
          'Year 4 EPS: `3.00 × 1.05 = $3.15`',
          'Price at the end of Year 3: `15.0 × 3.15 = **$47.25**`',
          'Discount Year 1: `0.96 ÷ 1.09 = 0.8807`',
          'Discount Year 2: `1.08 ÷ 1.09^2 = 0.9090`',
          'Discount Year 3, the dividend and the price together: `(1.20 + 47.25) ÷ 1.09^3 = 48.45 ÷ 1.295029 = 37.4123`',
          'Value today: `0.8807 + 0.9090 + 37.4123 = **$39.20**`'
        ],
        answer: 'Our forecasts make Tansy worth $39.20, against a price of $36.00. More than nine tenths of the value comes from the price at the end of Year 3, so that one multiple does most of the work.' } },
      { fig: { type: 'timeline', title: 'The cash a buyer of one Tansy share expects, in dollars', from: 0, to: 3, unit: 'Year', flows: [[1, '+0.96', 'dividend'], [2, '+1.08', 'dividend'], [3, '+48.45', 'with sale']] } },
      { tip: 'On the BA II Plus use the cash flow keys: press CF, set CF0 = 0, C01 = 0.96, C02 = 1.08 and C03 = 48.45. Press NPV, enter 9 for I, press the down arrow and then CPT. The screen shows 39.20.' },
      { h3: 'Turning the value into Tansy’s justified multiples' },
      { p: 'Divide the value by EPS. The justified trailing P/E is `39.20 ÷ 2.00 = 19.6` and the justified forward P/E is `39.20 ÷ 2.40 = 16.3`. The market’s 18.0 and 15.0 are both below these. The value is `39.20 ÷ 36.00 − 1 = 8.9%` above the price, so Tansy looks modestly undervalued.' },
      { p: 'You could also take the Year 3 multiple from the market, by asking what mature companies in the industry trade on today. That mixes the two methods and is very common in practice. Be sure to match the periods: a trailing multiple goes with Year 3 EPS, a forward one with Year 4 EPS.' },
      { h3: 'How sure are we?' },
      { p: 'Change one assumption. If growth after Year 3 is 4% and not 5%, the forward P/E at that point is `0.60 ÷ 0.05 = 12.0`, Year 4 EPS is $3.12 and the price is $37.44. Discounting as before gives a value of $31.63 today, which is below the market price. One point of long-run growth flips the conclusion. Always show the range.' },
      { trap: 'A price reached by multiplying Year 3 or Year 4 earnings is a price **at the end of Year 3**. Exam answers often include it as if it were today’s value. It still has to be discounted for three years, and the dividends on the way added.' },
      { key: 'Any forecast of value divided by the company’s own figure gives a justified multiple; for a growing company, apply a projected multiple at the end of the fast years and discount it, with the dividends, to today.' }
    ] },

    { id: 'conclusion', h: 'Putting it together: a conclusion, a cross-check and the limits', q: 'With several different values on the table, what do you conclude?',
      link: 'You now have values from peers, from the share’s own history and from fundamentals. The last job is the one an analyst is paid for: weigh them and say something useful.',
      los: [0, 1, 2, 3], blocks: [
      { h3: 'A cross-check from the assets' },
      { p: 'The third family of models, **asset-based valuation**, was introduced two chapters ago. It asks what the assets would fetch today after paying the debts. It is the close relative of P/B, except that book values are updated to market values first.' },
      { p: 'Tansy’s book equity is $600 million. Goodwill of $100 million could not be sold on its own, so take it out. Its land is worth $60 million more than its recorded cost, so add that. Adjusted net assets are `600 − 100 + 60 = 560`, which is `560 ÷ 50 = $11.20` a share.' },
      { p: 'That is under a third of the share price. It does not mean Tansy is overpriced. It means that most of its value lies in its brand, designs and customers, which are not in the balance sheet. For a property or investment company, or one that is failing, the asset figure would carry far more weight. For Tansy it is only a distant floor.' },
      { h3: 'All the evidence' },
      { table: { caption: 'What one Tansy share might be worth (price $36.00)', head: ['Approach', 'Value', 'How much weight?'], rows: [
        ['Peers, all five, median multiples', '$33.60 to $39.60', 'Some: bent by one damaged peer'],
        ['Peers, four healthy ones', '$36.00 to $38.40', 'High: close matches, clean numbers'],
        ['Own history: 18.0 times EPS of $2.00', '$36.00', 'Low: the past may not repeat'],
        ['Forecasted fundamentals', '$39.20', 'High, but $31.63 if long-run growth is one point lower'],
        ['Adjusted net assets', '$11.20', 'Very low: brands are not recorded']
      ] } },
      { fig: { type: 'bars', title: 'Tansy: value per share by approach, in dollars, against a price of $36.00', unit: '', dp: 2, items: [['Own history', 36], ['Healthy peers, low', 36], ['Healthy peers, mean', 36.92], ['Healthy peers, high', 38.4], ['Fundamentals', 39.2], ['Net assets', 11.2]] } },
      { h3: 'Writing the conclusion' },
      { p: 'A good conclusion has a value, a reason and a warning. For example: "Tansy is worth about $37 to $39 a share, 3% to 8% above its price. It trades at a small discount to close peers although its growth and ROE match theirs, and our own forecasts give $39.20. The margin is thin: one point less of long-run growth would remove it. We rate the share as fairly valued to slightly undervalued."' },
      { p: 'Notice what the conclusion does not do. It does not average every number, $11.20 included. It does not pretend to be exact to the cent. It explains **why** methods disagree, because the disagreement is information: here it pointed to a flooded factory and to a brand that the balance sheet does not show.' },
      { h3: 'The two methods compared' },
      { table: { caption: 'Comparables and forecasted fundamentals: strengths and weaknesses', head: ['Method', 'Strengths', 'Weaknesses'], rows: [
        ['Comparables', 'Simple and quick; uses real market prices; easy to explain; few assumptions to state', 'Silent on whether the whole group is mispriced; no two companies are the same; depends on the peers chosen and on like accounting'],
        ['Forecasted fundamentals', 'Ties the multiple to growth, risk and payout; can say a whole industry is overpriced', 'Very sensitive to the required return and growth; needs forecasts; the constant growth form fails if growth is above the required return']
      ] } },
      { h3: 'Multiples in general: for and against' },
      { list: [
        '**For**: they need little data, everyone understands them, they reflect what investors pay today, and they are easy to track over time.',
        '**Against**: they hide their assumptions. "15 times" is a view about growth and risk, even if nobody says so.',
        '**Against**: they rest on one year’s figure, which may be unusual, and on accounting that differs between companies and countries.',
        '**Against**: they can disagree. A share can look cheap on P/E and dear on P/B at the same time, usually because its ROE is high.'
      ] },
      { trap: 'If a question says a share is cheap on P/E but dear on EV/EBITDA, look for debt first. A lot of borrowing can shrink the P/E and does nothing to EV/EBITDA.' },
      { tip: 'A five-step checklist for any multiple question: which value is on top (shares or whole business), which period is underneath, is the figure normal, who are the peers and what average is used, and does the company deserve a premium or a discount?' },
      { key: 'Weigh several approaches by how well each suits the company, explain why they differ, and state a range with its main risk: here about $37 to $39 against a price of $36.00.' }
    ] }
  ],
  recap: [
    'A multiple divides a value by something the company produces or owns, so that shares with different prices can be compared.',
    'The method of comparables asks what the market pays for similar companies; the forecasted fundamentals method asks what growth, payout and risk deserve.',
    'Trailing P/E uses the last four quarters of EPS and forward P/E uses next year’s expected EPS; growing earnings make the forward ratio lower.',
    'P/B only means something next to ROE, P/S next to profit margin, and P/CF next to a stated definition of cash flow.',
    'When EPS is negative, P/E is meaningless: rank by earnings yield, or value with sales.',
    'Enterprise value is market capitalisation plus debt, preferred shares and non-controlling interests, minus cash and short-term investments.',
    'EV multiples pair the whole business with profit before interest, so they compare companies with different debt fairly, but EV/EBITDA ignores capital spending.',
    'The benchmark multiple and the company’s own figure must cover the same period: forward with forward, trailing with trailing.',
    'Remove one-off items, use mid-cycle earnings for cyclical companies, and watch for differences in accounting.',
    'Choose peers by industry classification and by drivers of return before looking at their multiples.',
    'Use the median or the harmonic mean when a peer group contains extreme multiples.',
    'To go from an EV multiple to a share value, take off debt, preferred shares and non-controlling interests, add back cash, then divide by the number of shares.',
    'The justified forward P/E is the payout ratio divided by the required return minus growth; an actual multiple above it signals overvaluation.',
    'A projected multiple gives a price at a future date, which must be discounted to today together with the dividends on the way.'
  ],
  formulas: [
    ['Trailing and forward P/E', 'Trailing P/E = P₀ ÷ E₀; Forward P/E = P₀ ÷ E₁'],
    ['Book value per share', 'BVPS = (Total equity − Preferred equity − Non-controlling interests) ÷ Common shares'],
    ['Price to book, sales and cash flow', 'Price to book = Price ÷ BVPS; Price to sales = Price ÷ Sales per share; Price to cash flow = Price ÷ Cash flow per share'],
    ['Links between price multiples', 'Price to book = Price to earnings × ROE; Price to sales = Price to earnings × Net profit margin'],
    ['Earnings yield', 'Earnings yield = EPS ÷ Price'],
    ['Enterprise value', 'EV = Common equity + Debt + Preferred equity + Non-controlling interests − Cash and short-term investments'],
    ['EV to EBITDA', 'EV to EBITDA = Enterprise value ÷ EBITDA'],
    ['Value from a price multiple', 'Value per share = Benchmark multiple × Company’s own figure per share'],
    ['From EV back to equity', 'Equity value = EV − Debt − Preferred equity − Non-controlling interests + Cash'],
    ['Normalised EPS, two ways', 'Normalised EPS = Average EPS over a cycle; Normalised EPS = Average ROE × Current BVPS'],
    ['Justified forward P/E', 'Justified forward P/E = p ÷ (r − g)'],
    ['Justified trailing P/E', 'Justified trailing P/E = (p × (1 + g)) ÷ (r − g)'],
    ['Sustainable growth', 'g = (1 − p) × ROE'],
    ['Justified P/B', 'Justified P/B = (ROE − g) ÷ (r − g)'],
    ['PEG ratio', 'PEG = Price to earnings ÷ Growth rate in percent']
  ],
  glossary: [
    ['Multiple', 'A ratio of value to something the company produces or owns, such as earnings, book value, sales or EBITDA.'],
    ['Relative valuation', 'Judging a share by comparing its multiple with that of peers, an index or its own past.'],
    ['Law of one price', 'The principle that identical things should sell for the same price.'],
    ['Method of comparables', 'Valuing a share with the multiples that investors pay for similar companies.'],
    ['Method based on forecasted fundamentals', 'Valuing a share with the multiple that its forecast growth, payout, returns and risk deserve.'],
    ['Justified multiple', 'The multiple implied by an estimate of intrinsic value.'],
    ['Trailing P/E', 'Price divided by EPS over the last four reported quarters.'],
    ['Forward P/E', 'Price divided by the EPS expected over the next year; also called leading or prospective P/E.'],
    ['Trailing twelve months', 'The last four reported quarters, updated each quarter; also called last twelve months.'],
    ['Book value per share', 'Common shareholders’ equity in the balance sheet divided by the number of common shares.'],
    ['Earnings yield', 'EPS divided by price: the P/E upside down.'],
    ['Enterprise value', 'The value of the whole operating business: all claims on it minus cash and short-term investments.'],
    ['Market capitalisation', 'Share price times the number of shares outstanding.'],
    ['Non-controlling interest', 'The stake that outside owners hold in a subsidiary; also called minority interest.'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation.'],
    ['Underlying earnings', 'Earnings without items that are not expected to repeat; also called core or adjusted earnings.'],
    ['Normalised EPS', 'An estimate of EPS in the middle of the business cycle.'],
    ['Peer group', 'Companies similar enough in business and return drivers to be compared on multiples.'],
    ['Outlier', 'A value far from the rest of the set.'],
    ['Harmonic mean', 'The reciprocal of the average of the reciprocals; it is little affected by very high multiples.'],
    ['Payout ratio', 'The share of earnings paid out as dividends.'],
    ['PEG ratio', 'P/E divided by the expected growth rate in percent.']
  ],
  checks: [
    ['((3/2)**(1/3)-1)*100', '14'], ['300000/60', '5,000'], ['450000/100', '4,500'],
    ['(160-20)*0.25', '35'], ['(160-20)*(1-0.25)', '105'], ['36/(100/50)', '18.0'], ['36/2.4', '15.0'], ['36*50', '1,800'],
    ['36/(600/50)', '3.0'], ['36/(1200/50)', '1.5'], ['36/(160/50)', '11.25'], ['36/((100+50)/50)', '12.0'], ['36/((160-70)/50)', '20.0'],
    ['100/600*100', '16.67'], ['100/1200*100', '8.33'], ['680-50-30', '600'],
    ['2/36*100', '5.56'], ['0.8/36*100', '2.22'], ['36*50/(600-100)', '3.6'],
    ['100000+250000-10000', '340,000'], ['36*50+60+340+50+30', '2,280'], ['36*50+60+340+50+30-75', '2,205'],
    ['2205/210', '10.5'], ['2205/160', '13.8'], ['2205/1200', '1.84'],
    ['900/((100-20)*0.75)', '15.0'], ['500/((80-400*0.05)*0.75)', '11.1'], ['900/100', '9.0'],
    ['0.45+0.5+0.65+0.5', '2.10'], ['0.4+0.45+0.5+0.65', '2.00'], ['37.8/2.1', '18.0'], ['37.8/2.4', '15.75'], ['37.8/2.7', '14.0'],
    ['(3*2.4+2.7)/4', '2.475'], ['37.8/2.475', '15.3'], ['4*0.65', '2.60'], ['16.5*2.4', '39.60'], ['16.5*2', '33.00'], ['(3+3.4)/2', '3.20'],
    ['16*0.75/50', '0.24'], ['2-16*0.75/50', '1.76'], ['36/(2-0.24)', '20.5'], ['210-16', '194'],
    ['24/1', '24.0'], ['33/3', '11.0'], ['40/5', '8.0'], ['36/4', '9.0'], ['28/2', '14.0'], ['40/((1+3+5+4+2)/5)', '13.3'], ['0.12*30', '3.60'], ['40/(0.12*30)', '11.1'],
    ['450/((60-20)*0.75)', '15.0'], ['450/((60-10)*0.75)', '12.0'], ['450/60', '7.5'], ['210/1200*100', '17.5'],
    ['(14+15.5+16.5+17+42)/5', '21.0'], ['1/14+1/15.5+1/16.5+1/17+1/42', '0.27918'], ['5/(1/14+1/15.5+1/16.5+1/17+1/42)', '17.9'], ['(14+15.5+16.5+17)/4', '15.75'], ['21*2.4', '50.40'],
    ['(11*210-400-50-30+75)/50', '38.10'], ['11*210', '2,310'], ['12*3.2', '38.40'], ['2.8*12', '33.60'], ['1.4*24', '33.60'],
    ['(15.5+16.5)/2*2.4', '38.40'], ['((10+11)/2*210-405)/50', '36.00'], ['(11.5+12)/2*3.2', '37.60'], ['(2.8+3.3)/2*12', '36.60'], ['(1.4+1.6)/2*24', '36.00'],
    ['(38.4+36+37.6+36.6+36)/5', '36.92'], ['(1-15/16.5)*100', '9.1'], ['15/14', '1.07'], ['16.5/15', '1.10'], ['(16.5+19+17.5+20+17)/5', '18.0'],
    ['0.6/(0.08-0.04)', '15.0'], ['0.6*1.04/0.04', '15.6'], ['0.6*3*1.04/(0.08-0.04)', '46.80'], ['3*1.04', '3.12'], ['0.6*3.12', '1.872'], ['52/3.12', '16.7'],
    ['0.6/(0.07-0.05)', '30.0'], ['0.6/(0.09-0.03)', '10.0'], ['0.6/(0.09-0.04)', '12.0'], ['0.6/(0.08-0.01)', '8.57'],
    ['0.4/(0.08-0.6*0.1)', '20.0'], ['0.6/(0.08-0.4*0.08)', '12.5'], ['0.4/(0.08-0.6*0.08)', '12.5'],
    ['(0.6*3.12/0.04)/(3.12/0.10)', '1.5'], ['(0.10-0.04)/(0.08-0.04)', '1.5'], ['15*0.12', '1.8'],
    ['0.6/(0.09-0.05)*3*1.05', '47.25'], ['0.96/1.09', '0.8807'], ['1.08/1.09**2', '0.9090'], ['48.45/1.09**3', '37.4123'], ['1.09**3', '1.295029'],
    ['0.96/1.09+1.08/1.09**2+(1.2+47.25)/1.09**3', '39.20'], ['39.202/2', '19.6'], ['39.202/2.4', '16.3'], ['(39.202/36-1)*100', '8.9'],
    ['0.6*3*1.04/0.05', '37.44'], ['0.96/1.09+1.08/1.09**2+(1.2+37.44)/1.09**3', '31.63'],
    ['(600-100+60)/50', '11.20'], ['(37/36-1)*100', '3'], ['(39/36-1)*100', '8']
  ]
});
