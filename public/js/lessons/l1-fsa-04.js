/* Level I Financial Statement Analysis, Learning Module 4: Analyzing Statements of Cash Flows I.
   Original teaching text written for this site. */
LESSON('r1-fsa-04', {
  minutes: 80,
  why: 'A company can report a healthy profit and still be unable to pay its staff on Friday. The cash flow statement is where you see that coming. This chapter teaches you to build one from scratch: how it ties the income statement to the balance sheet, how to reach operating cash flow by two different routes, how to handle asset sales, borrowing and dividends, and what changes between IFRS and US GAAP. The next chapter uses the finished statement for analysis, free cash flow and ratios.',
  before: ['r1-fsa-01', 'r1-fsa-02', 'r1-fsa-03'],
  outcomes: [
    'Describe how the cash flow statement links to the income statement and to the opening and closing balance sheets',
    'Describe the steps for preparing a cash flow statement by the direct method and by the indirect method, and work out each cash flow from income statement and balance sheet data',
    'Convert operating cash flow from the indirect format to the direct format',
    'Contrast cash flow statements prepared under IFRS and under US GAAP'
  ],
  sections: [
    { id: 'profit-is-not-cash', h: 'Why profit is not cash', los: [0], blocks: [
      { p: 'Ines opens a small workshop that sews and sells tents. In her first month she sells tents for $1,000, but the buyers are clubs who pay on 30-day terms, so only $300 has arrived by month end. She buys $600 of fabric for cash and uses $400 of it. She also pays $1,200 cash for a sewing machine that should last 60 months.' },
      { p: 'Did she have a good month? Her income statement says yes. It uses **accrual accounting**, which records revenue when it is earned and expenses when they are used up, whenever the cash moves. So it shows revenue of $1,000, fabric used of $400, and one month’s share of the machine, `1,200 ÷ 60 = 20`. That share is **depreciation**: the cost of a long-lived asset spread over the periods that use it.' },
      { p: 'Her bank account says no. It shows $300 in, $600 out for fabric and $1,200 out for the machine.' },
      { table: { caption: 'Ines’s first month, seen two ways ($)', head: ['Item', 'Profit', 'Cash', 'Cash minus profit'], rows: [
        ['Sales', '1,000', '300', '−700'],
        ['Fabric', '−400', '−600', '−200'],
        ['Machine', '−20', '−1,200', '−1,180'],
        ['Total', '580', '−1,500', '−2,080']
      ] } },
      { p: 'Both totals are correct. They answer different questions. Profit asks whether the month’s trading created value. Cash asks whether the bank balance went up or down. A profit of $580 and a cash drop of $1,500 can sit side by side without any trick or mistake.' },
      { fig: { type: 'bars', title: 'One month, one business: profit is positive while cash falls ($)', unit: '', dp: 0, items: [['Profit for the month', 580], ['Change in cash', -1500]], note: 'The gap is uncollected sales, unused fabric and a machine that will serve for 60 months.' } },
      { p: 'Every gap between profit and cash comes from timing or from the kind of item. It helps to see the whole list at once, because the rest of the chapter is about undoing each one.' },
      { list: [
        '**Cash comes after revenue.** You sell on credit and wait. The amount owed to you is **accounts receivable**.',
        '**Cash comes before revenue.** A customer pays a deposit for goods you have not delivered. You owe the goods, so you record a liability called **unearned revenue**.',
        '**Cash goes out before the expense.** You buy stock you have not sold yet (**inventory**), or pay next quarter’s insurance now (**prepaid expense**).',
        '**Cash goes out after the expense.** You have used the goods or the work but not paid. Suppliers’ bills are **accounts payable**; other amounts, such as wages owed, are **accrued liabilities**.',
        '**The expense never needs cash this period.** Depreciation is the main example. The cash left when the asset was bought.',
        '**Cash moves with no revenue or expense at all.** Buying the machine, borrowing from a bank, issuing shares, repaying a loan and paying dividends all move cash without touching profit in the same way.'
      ] },
      { eg: 'You earn your salary a little every day you work, but the bank account sees it once a month. By the 20th you have earned two thirds of it and received none. Over a year the two totals nearly match. On any one day they can disagree badly.' },
      { p: 'This matters to an investor because wages, suppliers, lenders and shareholders are all paid in cash. A fast-growing company that sells on credit and stocks up for tomorrow can be profitable every year and still run out of money.' },
      { trap: 'A question may say “net income rose, so cash must have risen”. That never follows. The reverse does not follow either: a company making losses can build up cash by borrowing or by selling its assets.' },
      { key: 'Profit records value earned and used up; cash records money moving. The gap between them is timing, non-cash items, and cash movements that never pass through profit.' }
    ] },

    { id: 'three-activities', h: 'The three activities: operating, investing and financing', los: [0, 3], blocks: [
      { p: 'Imagine sorting your own bank statement into three piles. The first pile is daily life: salary in, food and rent out. The second is things that last: buying or selling a car. The third is money between you and those who fund you: a loan received, a loan repaid. A **cash flow statement** sorts a company’s bank movements in the same way, for one period.' },
      { def: ['Operating activities (CFO)', 'The day-to-day business that produces net income: cash from selling goods and services, and cash paid to suppliers, staff and the tax authority. CFO stands for cash flow from operating activities.'] },
      { def: ['Investing activities (CFI)', 'Buying and selling long-term assets and most investments: property, plant and equipment, software and other intangibles, other companies’ shares and bonds, and loans made to others.'] },
      { def: ['Financing activities (CFF)', 'Raising money from, and returning money to, the people who fund the company: issuing or buying back its own shares, borrowing, repaying what was borrowed, and paying dividends.'] },
      { formula: 'Change in cash = CFO + CFI + CFF', name: 'The cash flow statement in one line', vars: [['CFO', 'net cash flow from operating activities'], ['CFI', 'net cash flow from investing activities'], ['CFF', 'net cash flow from financing activities']], where: 'Each term can be positive (net money in) or negative (net money out). A company with foreign operations has one more line, the effect of exchange rates on the cash it holds.' },
      { p: '“Cash” here means **cash and cash equivalents**. A cash equivalent is a very short-term, highly liquid investment that can be turned into a known amount of cash with almost no risk of a change in value. The usual guide is a maturity of about three months or less when bought, such as a short-dated Treasury bill. Moving money from the bank account into such a bill is not a cash flow at all: it is still cash.' },
      { table: { caption: 'Where the common cash flows go', head: ['Activity', 'Cash in', 'Cash out'], rows: [
        ['Operating', 'Cash sales; collections from credit customers; deposits from customers', 'Payments to suppliers and staff; other running costs; income tax'],
        ['Investing', 'Sale of equipment, land or intangibles; sale of shares or bonds of other companies; principal repaid on loans made to others', 'Purchase of the same things; loans made to others'],
        ['Financing', 'Issue of own shares; issue of bonds; bank borrowing', 'Buying back own shares; repaying principal; dividends paid to shareholders']
      ] } },
      { p: 'Interest and dividends are missing from the simple version of that table, except for dividends paid. The two sets of accounting rules, **IFRS** (used in most countries) and **US GAAP** (used by US companies), treat them differently. We give that its own section near the end. Until then we use the US GAAP placement, because it has only one answer: interest paid, interest received and dividends received are operating, and dividends paid are financing.' },
      { trap: 'Look at whose security it is. Buying shares in another company is investing. Buying back your own shares is financing. The words “purchase of shares” alone do not tell you which.' },
      { key: 'Operating is running the business, investing is buying and selling long-term assets and investments, financing is dealing with the providers of capital. The three add up to the change in cash.' }
    ] },

    { id: 'awkward-items', h: 'Classifying the items that catch people out', los: [0], blocks: [
      { p: 'Most items sort themselves. A few do not, and those are the ones an exam question will use. One question settles nearly all of them: **what was the cash for?** Not what the item is called, nor whether it appears in current or non-current assets.' },
      { table: { caption: 'Less obvious items and where they belong (US GAAP placement for interest and dividends)', head: ['Cash flow', 'Activity', 'Reason'], rows: [
        ['Principal repaid on a bank loan', 'Financing', 'It returns capital to a lender'],
        ['Interest paid on that same loan', 'Operating', 'US GAAP treats interest as a running cost that passes through net income'],
        ['Bank loan due in six months', 'Financing', 'It is borrowing, even though it is a current liability'],
        ['Purchase of six-month government bills', 'Investing', 'Too long to be a cash equivalent'],
        ['Securities held for quick resale by a dealer', 'Operating', 'Trading them is the daily business'],
        ['Sale of a delivery van', 'Investing', 'A long-term asset, whether sold at a gain or a loss'],
        ['Sale of a van by a company that deals in vans', 'Operating', 'For a dealer, vans are inventory'],
        ['Loan made to another company', 'Investing', 'Here the company is the lender, not the borrower'],
        ['Refund of income tax', 'Operating', 'Tax flows are operating by default'],
        ['Dividend paid to shareholders', 'Financing', 'A return to the providers of capital']
      ] } },
      { p: 'The two bank loan rows deserve a second look. A single monthly payment to a bank often contains both principal and interest. The statement splits it: the principal part is financing and, under US GAAP, the interest part is operating. If a loan payment of $5,000 includes $800 of interest, then `5,000 − 800 = 4,200` is financing.' },
      { eg: 'A bakery’s oven is a long-term asset, so selling the old one is investing. An oven maker’s oven is stock, so selling one is operating. The object is identical. The business is not.' },
      { p: 'Notice also that the balance sheet label “current” does not decide anything. Accounts payable to suppliers is a current liability and its changes are operating. A short-term bank loan is also a current liability, but its changes are financing. The same split applies to current assets: receivables and inventories are operating, while short-term investments that are not cash equivalents are investing.' },
      { trap: 'When you add up “changes in working capital” for operating cash flow, leave out four current items: cash itself, short-term investments, short-term borrowings (often called notes payable to banks) and dividends payable. They sit in the current part of the balance sheet but are not operating items.' },
      { key: 'Ask what the cash was for. Current or non-current does not decide it: short-term borrowing is financing, and short-term investments are investing.' }
    ] },

    { id: 'non-cash', h: 'Non-cash investing and financing transactions', los: [0, 1], blocks: [
      { p: 'Suppose you swap your car for your neighbour’s motorbike. You have sold a long-term asset and bought another, and your bank account has not moved. A bank statement would show nothing. The cash flow statement works the same way: **if no cash moved, the item is not on the statement.**' },
      { p: 'Large deals can happen with no cash, though, and a reader would want to know. So both IFRS and US GAAP require significant **non-cash investing and financing transactions** to be disclosed, in a note or a separate schedule outside the three sections.' },
      { list: [
        '**Buying an asset by taking on debt from the seller**, for example land bought with a note payable.',
        '**Buying an asset or a company by issuing shares** to the seller.',
        '**Swapping one long-term asset for another** with no money added.',
        '**Converting bonds into ordinary shares.** Debt falls and equity rises, but nobody pays anybody.',
        '**Starting a lease.** An asset and a liability appear together on day one. Cash moves only later, with the lease payments.'
      ] },
      { p: 'Many deals are part cash and part non-cash. Only the cash part goes on the statement.' },
      { worked: { title: 'Worked example: land bought with a little cash and a large note', setup: 'Orrin Farms buys land worth $400,000. It pays $100,000 in cash and gives the seller a 5-year note for the remaining $300,000. How does this appear?',
        steps: [
          'Balance sheet, assets: land rises by 400,000 and cash falls by 100,000',
          'Balance sheet, liabilities: notes payable rises by `400,000 − 100,000 = 300,000`, so both sides rise by 300,000',
          'Cash flow statement, investing: outflow of 100,000 only',
          'Cash flow statement, financing: nothing, because no lender handed over any cash',
          'Notes: disclose that land was acquired by issuing a note of 300,000'
        ],
        answer: 'Investing cash flow is −$100,000. Showing −$400,000 in investing and +$300,000 in financing would give the same change in cash, but it would report two cash flows that never happened. When Orrin later repays the note, those principal payments will be financing outflows.' } },
      { p: 'This matters when you rebuild a statement from balance sheets. If land rose by $400,000, you might assume $400,000 of cash was spent. Before you do, read the question for words such as “in exchange for”, “by issuing” or “converted”, and take the non-cash part out.' },
      { trap: 'Share dividends (extra shares handed to existing shareholders instead of cash) and share splits do not appear on the cash flow statement either. Only cash dividends do.' },
      { key: 'No cash, no line on the statement. Significant non-cash deals are disclosed separately, and a mixed deal shows only its cash part.' }
    ] },

    { id: 'statement-links', h: 'How the cash flow statement links to the other two statements', los: [0], blocks: [
      { p: 'A balance sheet is a photograph on one date. An income statement and a cash flow statement are films of what happened between two photographs. If the films are complete, they must explain every difference between the first photograph and the second.' },
      { p: 'The most direct link is cash itself. The change in cash on the cash flow statement must equal the difference between the cash line on the two balance sheets.' },
      { formula: 'Closing cash = Opening cash + CFO + CFI + CFF', name: 'The link to the balance sheet', vars: [['Opening cash', 'cash and cash equivalents on last period’s balance sheet'], ['Closing cash', 'cash and cash equivalents on this period’s balance sheet']] },
      { p: 'The second link is profit. Net income raises retained earnings, and dividends lower it. **Retained earnings** is the running total of all past profit that was kept in the business and not paid out.' },
      { formula: 'Closing retained earnings = Opening retained earnings + Net income − Dividends declared', name: 'The link from the income statement', vars: [['Dividends declared', 'dividends the board has committed to pay for the period, whether or not paid yet']] },
      { p: 'The third link explains why a cash flow statement can be built from the other two at all. Start from the balance sheet equation, assets equal liabilities plus equity, and split assets into cash and everything else. Then look at changes over the year.' },
      { worked: { title: 'Why the change in cash is hidden in the other balance sheet lines', setup: 'Use Δ to mean “change in”. Let `A` be all assets other than cash, `L` be liabilities and `E` be equity.',
        steps: [
          'The balance sheet always balances: `Cash + A = L + E`',
          'It balances at both dates, so the changes balance too: `ΔCash + ΔA = ΔL + ΔE`',
          'Move the other assets across: `ΔCash = ΔL + ΔE − ΔA`'
        ],
        answer: 'Cash goes up when a liability or equity goes up, and down when another asset goes up. If you explain the change in every line other than cash, you have explained the change in cash.' } },
      { p: 'Read that last line slowly, because every sign in the rest of the chapter comes from it. If receivables rise, customers are holding your money, so cash is lower. If payables rise, you are holding your suppliers’ money, so cash is higher.' },
      { tip: 'Signs in one line: asset up, cash down; liability up, cash up. Falls work the other way round.' },
      { h3: 'Which line feeds which section' },
      { table: { caption: 'The balance sheet lines behind each section', head: ['Balance sheet area', 'Section it mostly feeds', 'Income statement items that go with it'], rows: [
        ['Receivables, unearned revenue', 'Operating', 'Revenue'],
        ['Inventory, accounts payable', 'Operating', 'Cost of goods sold'],
        ['Prepaid expenses, wages, interest and tax payable', 'Operating', 'The matching expenses'],
        ['Property, plant, equipment, intangibles, investments', 'Investing', 'Depreciation, amortisation, gains and losses on sale'],
        ['Loans, bonds, share capital', 'Financing', 'None directly'],
        ['Retained earnings', 'Net income feeds operating; dividends feed financing', 'Net income']
      ] } },
      { fig: { type: 'flow', title: 'How the statements join up over one year', steps: [['Opening balance sheet', 'Cash and every other balance on day one'], ['Income statement', 'Net income for the year, added to retained earnings'], ['Cash flow statement', 'Turns net income and balance changes into cash'], ['Closing balance sheet', 'Cash must match the bottom of the cash flow statement']] } },
      { key: 'Because the balance sheet always balances, the change in cash equals the change in liabilities plus equity minus the change in other assets. That is why two balance sheets and an income statement are enough to build a cash flow statement.' }
    ] },

    { id: 'tansley-statements', h: 'Our running company, and the roll-forward tool', los: [0, 1], blocks: [
      { p: 'For the rest of the chapter we work with one invented company, Tansley Outdoor, which makes and sells camping gear. Here is everything we are given. All amounts are in thousands of dollars.' },
      { table: { caption: 'Tansley Outdoor, income statement for the year ($ thousand)', head: ['Line', 'Amount'], rows: [
        ['Revenue', '8,400'],
        ['Cost of goods sold (no depreciation included)', '−4,900'],
        ['Wages', '−1,250'],
        ['Depreciation', '−380'],
        ['Other operating expenses', '−690'],
        ['Operating profit', '1,180'],
        ['Gain on sale of equipment', '60'],
        ['Interest expense', '−140'],
        ['Profit before tax', '1,100'],
        ['Income tax expense', '−275'],
        ['Net income', '825']
      ] } },
      { table: { caption: 'Tansley Outdoor, balance sheets ($ thousand)', head: ['Line', 'Opening', 'Closing', 'Change'], rows: [
        ['Cash', '310', '827', '+517'],
        ['Accounts receivable', '720', '840', '+120'],
        ['Inventory', '980', '930', '−50'],
        ['Prepaid operating expenses', '90', '110', '+20'],
        ['Equipment, at cost', '3,600', '4,000', '+400'],
        ['Accumulated depreciation', '−1,400', '−1,440', '−40'],
        ['Total assets', '4,300', '5,267', '+967'],
        ['Accounts payable', '610', '680', '+70'],
        ['Wages payable', '85', '75', '−10'],
        ['Interest payable', '30', '42', '+12'],
        ['Income tax payable', '65', '50', '−15'],
        ['Deferred tax liability', '140', '160', '+20'],
        ['Long-term debt', '1,500', '1,700', '+200'],
        ['Share capital', '1,000', '1,150', '+150'],
        ['Retained earnings', '870', '1,410', '+540'],
        ['Total liabilities and equity', '4,300', '5,267', '+967']
      ] } },
      { p: 'We are also told three facts from the notes. Equipment that had cost 500, with accumulated depreciation of 340, was sold for cash. New borrowing during the year was 500. Dividends were paid in the same year they were declared.' },
      { p: 'Two terms may be new. **Accumulated depreciation** is the total depreciation charged so far on assets still owned; it is subtracted from cost to give the **carrying amount** (also called net book value). A **deferred tax liability** is tax already counted as an expense but not due until a later year. The chapter Analysis of Income Taxes explains where it comes from; here it is simply one more liability.' },
      { h3: 'The tool: rolling a balance forward' },
      { p: 'You know how much a tank held in the morning and in the evening, and how much was poured in. You can work out how much leaked. Accountants call this a **roll-forward** (or a T-account), and it finds almost every missing cash flow in this chapter.' },
      { formula: 'Closing balance = Opening balance + Increases − Decreases', name: 'The roll-forward', where: 'Know any three of the four and you can solve for the fourth.' },
      { worked: { title: 'Worked example: cash collected from Tansley’s customers', setup: 'Receivables go up when Tansley sells on credit and down when customers pay. Treat all sales as credit sales; the answer is the same if some were for cash. Find the cash collected.',
        steps: [
          'Write the roll-forward: `Closing receivables = Opening receivables + Revenue − Cash collected`',
          'Fill in what is known: `840 = 720 + 8,400 − Cash collected`',
          'Rearrange: `Cash collected = 720 + 8,400 − 840 = **8,280**`'
        ],
        answer: 'Tansley collected 8,280, which is 120 less than its revenue. The missing 120 is exactly the rise in receivables: it is still in customers’ pockets.' } },
      { tip: 'If you forget a cash flow formula in the exam, draw the roll-forward for that one account. Ten seconds of writing replaces a page of memorised signs.' },
      { key: 'Opening balance plus increases minus decreases equals closing balance. Fill in three numbers and the fourth, often a cash flow, falls out.' }
    ] },

    { id: 'two-formats', h: 'Direct and indirect: two routes to the same operating cash flow', los: [1, 3], blocks: [
      { p: 'You want to know how much cash you saved last month. One way is to list every amount that came in and went out. Another is to start from your payslip and budget, and correct for whatever has not been paid yet. Both must give the same answer. A company has the same two choices for its operating section.' },
      { def: ['Direct method', 'Lists the actual operating cash receipts and payments by type: cash from customers, cash paid to suppliers, to staff, for interest, for tax. It is an income statement rewritten in cash.'] },
      { def: ['Indirect method', 'Starts from net income and adjusts it, line by line, until only operating cash flow is left. It is a reconciliation between profit and cash.'] },
      { fig: { type: 'sides', title: 'The two formats for the operating section', left: ['Direct method', ['Starts with cash from customers', 'Subtracts each kind of cash payment', 'Shows what the cash was spent on', 'Shows no depreciation, gains or losses']], right: ['Indirect method', ['Starts with net income', 'Adds back non-cash charges, removes gains', 'Adjusts for changes in working capital', 'Shows why profit and cash differ']] } },
      { p: 'Three facts settle most exam questions about the two formats.' },
      { list: [
        '**The total is the same.** Operating cash flow does not depend on the method. If yours differ, there is an arithmetic slip.',
        '**Only the operating section changes.** Investing and financing look the same under both methods.',
        '**Both IFRS and US GAAP allow either method and encourage the direct one.** In practice most companies use the indirect method. Under US GAAP, a company that presents the direct method must also provide the reconciliation from net income to operating cash flow, which is the indirect method in all but name.'
      ] },
      { p: 'Each format has its supporters. The direct method shows gross receipts and payments, which helps you judge what is behind the total and forecast it. The indirect method is easier to prepare from the accounts and points to the reasons profit and cash have parted, such as customers paying more slowly. It also suits a forecaster who predicts net income first and then adjusts it.' },
      { trap: 'Depreciation appears on an indirect statement but never on a direct one. A direct statement lists cash received and cash paid, and depreciation is neither.' },
      { h3: 'The steps, whichever method you use' },
      { fig: { type: 'flow', title: 'Preparing a cash flow statement', steps: [['1. Changes', 'Compare the two balance sheets, line by line'], ['2. Operating', 'Direct or indirect, using income statement and working capital'], ['3. Investing', 'Roll forward long-term assets'], ['4. Financing', 'Roll forward debt, shares and retained earnings'], ['5. Check', 'Total must equal the change in cash']] } },
      { key: 'Direct lists cash receipts and payments; indirect adjusts net income. The operating total is identical, and investing and financing do not change.' }
    ] },

    { id: 'direct-customers-suppliers', h: 'Direct method, part 1: customers and suppliers', los: [1], blocks: [
      { p: 'The direct method takes the income statement one line at a time and asks: how much cash went with this line? For each line you start with the revenue or expense and correct it for the balance sheet accounts that belong to it.' },
      { h3: 'Cash received from customers' },
      { p: 'We already found this with a roll-forward. The general version adds one more account. If customers pay deposits in advance, unearned revenue rises, and that cash has come in even though the revenue has not been recorded.' },
      { formula: 'Cash from customers = Revenue − ΔReceivables + ΔUnearned revenue', name: 'Cash received from customers', vars: [['ΔReceivables', 'closing minus opening accounts receivable'], ['ΔUnearned revenue', 'closing minus opening unearned revenue']], where: 'Δ is always closing minus opening. A fall is a negative Δ, so subtracting it adds.' },
      { worked: { title: 'Worked example: Tansley’s receipts from customers', setup: 'Revenue is 8,400. Receivables rose from 720 to 840. There is no unearned revenue.',
        steps: [
          'Change in receivables: `840 − 720 = 120`',
          'Cash from customers: `8,400 − 120 = **8,280**`'
        ],
        answer: 'Same answer as the roll-forward. Customers paid 120 less than they were billed.' } },
      { h3: 'Cash paid to suppliers' },
      { p: 'This one takes two steps, because two things stand between the goods you sold and the cash you paid. First, you may have bought more or fewer goods than you sold; the difference sits in inventory. Second, you may have paid for more or fewer goods than you bought; the difference sits in accounts payable.' },
      { fig: { type: 'flow', title: 'From goods sold to cash paid', steps: [['Cost of goods sold: 4,900', 'What left the shelves'], ['Inventory fell by 50', 'Some came from old stock'], ['Purchases: 4,850', 'What was bought this year'], ['Payables rose by 70', 'Some is not paid for yet'], ['Cash paid: 4,780', 'What left the bank']] } },
      { formula: 'Purchases = Cost of goods sold + ΔInventory; Cash paid to suppliers = Purchases − ΔPayables', name: 'Cash paid to suppliers', vars: [['ΔInventory', 'closing minus opening inventory'], ['ΔPayables', 'closing minus opening accounts payable']] },
      { worked: { title: 'Worked example: Tansley’s payments to suppliers', setup: 'Cost of goods sold is 4,900. Inventory fell from 980 to 930. Accounts payable rose from 610 to 680.',
        steps: [
          'Roll inventory forward: `930 = 980 + Purchases − 4,900`',
          'Purchases: `4,900 + 930 − 980 = 4,850`. Tansley sold 50 more than it bought, by running stock down',
          'Roll payables forward: `680 = 610 + 4,850 − Cash paid`',
          'Cash paid: `4,850 + 610 − 680 = **4,780**`'
        ],
        answer: 'Tansley paid suppliers 4,780, which is 120 less than cost of goods sold: 50 from using old stock and 70 from paying later.' } },
      { eg: 'Your food bill works the same way. If you ate $100 of food this week but $20 of it was already in the freezer, you bought $80. If $30 of that went on your credit card, only $50 of cash left your wallet.' },
      { trap: 'Do not mix up purchases and payments. A question that asks for “purchases” stops after the inventory step. A question that asks for “cash paid to suppliers” needs the payables step too.' },
      { p: 'One more warning. Some companies include depreciation in cost of goods sold, because factory machines help to make the goods. No cash is paid for it, so take that depreciation out of cost of goods sold before you start. Tansley shows depreciation on its own line, so there is nothing to remove.' },
      { key: 'Customers: revenue minus the rise in receivables. Suppliers: cost of goods sold plus the rise in inventory gives purchases; minus the rise in payables gives cash paid.' }
    ] },

    { id: 'direct-other-lines', h: 'Direct method, part 2: wages, other costs, interest and tax', los: [1], blocks: [
      { p: 'The remaining expenses follow one pattern. Start with the expense. If you paid in advance, a prepaid asset rises and more cash went out. If you have not paid yet, a payable rises and less cash went out.' },
      { formula: 'Cash paid = Expense + ΔPrepaid asset − ΔRelated payable', name: 'Cash paid for any expense', vars: [['ΔPrepaid asset', 'change in amounts paid in advance for this expense'], ['ΔRelated payable', 'change in amounts owed for this expense']] },
      { worked: { title: 'Worked example: Tansley’s other operating payments', setup: 'Wages 1,250, wages payable 85 to 75. Other operating expenses 690, prepaid 90 to 110. Interest expense 140, interest payable 30 to 42. Tax expense 275, tax payable 65 to 50, deferred tax liability 140 to 160.',
        steps: [
          'Staff: wages payable fell by 10, so Tansley paid this year’s wages and 10 of last year’s: `1,250 + 10 = **1,260**`',
          'Other operating expenses: prepaid rose by 20, so an extra 20 was paid for next year: `690 + 20 = **710**`',
          'Interest: interest payable rose by 12, so 12 of the expense is not paid yet: `140 − 12 = **128**`',
          'Tax, step 1: deferred tax liability rose by 20, so 20 of the expense is not due until later: `275 − 20 = 255`',
          'Tax, step 2: tax payable fell by 15, so 15 of last year’s bill was also paid: `255 + 15 = **270**`'
        ],
        answer: 'Each payment is the expense, corrected for what is owed or prepaid. For tax there are two liabilities to correct for, and both follow the same rule.' } },
      { h3: 'The finished direct operating section' },
      { table: { caption: 'Tansley Outdoor, operating cash flow, direct method ($ thousand)', head: ['Line', 'Expense or revenue', 'Adjustment', 'Cash flow'], rows: [
        ['Cash received from customers', '8,400', '−120', '8,280'],
        ['Cash paid to suppliers', '−4,900', '+120', '−4,780'],
        ['Cash paid to staff', '−1,250', '−10', '−1,260'],
        ['Cash paid for other operating expenses', '−690', '−20', '−710'],
        ['Interest paid', '−140', '+12', '−128'],
        ['Income tax paid', '−275', '+5', '−270'],
        ['Net cash flow from operating activities', '', '', '1,132']
      ] } },
      { p: 'Add the last column: `8,280 − 4,780 − 1,260 − 710 − 128 − 270 = 1,132`. Tansley’s daily business brought in $1,132 thousand of cash, against a net income of $825 thousand.' },
      { p: 'Two income statement lines are missing from the table: depreciation of 380 and the gain on sale of 60. That is deliberate. Depreciation involved no payment. The gain is part of the money received for the old equipment, and that money belongs in the investing section.' },
      { trap: 'Watch falls in payables. A fall means the company paid down what it owed, so cash paid is higher than the expense. Candidates often subtract the change without noticing its sign.' },
      { tip: 'A sense check for any payment line: if the amount owed went up, the cash paid must be smaller than the expense. If the amount owed went down, it must be larger.' },
      { key: 'Cash paid equals the expense, plus any rise in prepaid amounts, minus any rise in what is owed. Depreciation and gains never appear in the direct method.' }
    ] },

    { id: 'indirect-rules', h: 'The indirect method: three kinds of adjustment', los: [1], blocks: [
      { p: 'The indirect method starts at the bottom of the income statement and works back to cash. Net income already contains many of the right cash flows. So we only fix what is wrong with it, and there are three kinds of fix.' },
      { h3: 'Fix 1: add back expenses that used no cash' },
      { p: 'Depreciation was subtracted on the way to net income, but nobody was paid. Adding it back cancels the subtraction. The same logic covers every other charge that took no cash, and it runs in reverse for income that brought in no cash.' },
      { table: { caption: 'Common non-cash items in net income', head: ['Item', 'Adjustment', 'Why'], rows: [
        ['Depreciation, amortisation, depletion', 'Add', 'Cost spread over time; the cash left earlier'],
        ['Impairment or write-down of an asset', 'Add', 'A fall in recorded value, not a payment'],
        ['Share-based pay', 'Add', 'Staff received shares or options, not cash'],
        ['Rise in deferred tax liability', 'Add', 'Tax expense not due yet'],
        ['Amortisation of a bond discount', 'Add', 'Interest expense is above the coupon paid'],
        ['Amortisation of a bond premium', 'Subtract', 'Interest expense is below the coupon paid'],
        ['Share of an associate’s profit beyond dividends received', 'Subtract', 'Income recorded, but no cash arrived']
      ] } },
      { p: 'An **associate** is a company in which the holder has significant influence, usually through a stake of roughly 20% to 50%. The holder records its share of the associate’s profit as income, even when the associate pays nothing out. That is why the last row is subtracted.' },
      { trap: 'Depreciation is not a source of cash. Adding it back only undoes an earlier subtraction. Raise depreciation by 100, ignoring tax, and net income falls by 100 while the add-back rises by 100. Operating cash flow stays where it was.' },
      { h3: 'Fix 2: take out gains and losses that belong elsewhere' },
      { p: 'When equipment is sold, all the cash received goes in the investing section. The gain or loss is already inside net income. Leave a gain there and you count part of the sale money twice. So **subtract gains and add back losses**. The same goes for a gain or loss on repaying debt early, because that cash belongs in financing.' },
      { eg: 'You sell your old bike for $90, though your own books valued it at $70. The bank account shows one receipt of $90. If you also list “gain $20” among your day-to-day income, your records say you received $110.' },
      { h3: 'Fix 3: adjust for changes in operating working capital' },
      { p: 'Here **working capital** means the operating current assets and current liabilities, such as receivables, inventory, prepaid expenses, payables and accrued liabilities. Revenue and expenses are recorded on the accrual basis; these changes turn them into cash.' },
      { table: { caption: 'Working capital signs in the indirect method', head: ['Change in the year', 'Adjustment to net income', 'In plain words'], rows: [
        ['Operating asset rises', 'Subtract', 'More money tied up in customers or stock'],
        ['Operating asset falls', 'Add', 'Money released'],
        ['Operating liability rises', 'Add', 'Bills not paid yet'],
        ['Operating liability falls', 'Subtract', 'Old bills paid off']
      ] } },
      { formula: 'CFO = Net income + Non-cash charges − Gains + Losses − ΔOperating assets + ΔOperating liabilities', name: 'Operating cash flow, indirect method', vars: [['ΔOperating assets', 'rise in receivables, inventory and prepaid expenses'], ['ΔOperating liabilities', 'rise in payables and accrued liabilities, unearned revenue and tax payable']] },
      { trap: 'Use the changes, not the balances. Receivables of 840 at year end is not an adjustment. The rise of 120 is.' },
      { key: 'Start with net income; add back non-cash charges; subtract gains and add losses; subtract rises in operating assets and add rises in operating liabilities.' }
    ] },

    { id: 'indirect-build', h: 'Building Tansley’s operating cash flow by the indirect method', los: [1], blocks: [
      { p: 'Now we apply the three fixes to the same statements we used for the direct method. If both methods are right, we must land on 1,132 again.' },
      { worked: { title: 'Worked example: from net income to operating cash flow', setup: 'Use Tansley’s income statement and balance sheet changes ($ thousand).',
        steps: [
          'Start with net income: `825`',
          'Fix 1, add depreciation: `825 + 380 = 1,205`',
          'Fix 1, add the rise in deferred tax liability: `1,205 + 20 = 1,225`',
          'Fix 2, subtract the gain on sale of equipment: `1,225 − 60 = 1,165`',
          'Fix 3, receivables rose by 120, so subtract: `1,165 − 120 = 1,045`',
          'Fix 3, inventory fell by 50, so add: `1,045 + 50 = 1,095`',
          'Fix 3, prepaid expenses rose by 20, so subtract: `1,095 − 20 = 1,075`',
          'Fix 3, accounts payable rose by 70, so add: `1,075 + 70 = 1,145`',
          'Fix 3, wages payable fell by 10, so subtract: `1,145 − 10 = 1,135`',
          'Fix 3, interest payable rose by 12, so add: `1,135 + 12 = 1,147`',
          'Fix 3, tax payable fell by 15, so subtract: `1,147 − 15 = **1,132**`'
        ],
        answer: 'Operating cash flow is $1,132 thousand, exactly the direct method’s total. The working capital lines add up to `−33`, so they took a little cash away. The main reason cash beats profit here is the depreciation add-back.' } },
      { p: 'Laid out as a company would publish it, the section looks like this.' },
      { table: { caption: 'Tansley Outdoor, operating cash flow, indirect method ($ thousand)', head: ['Line', 'Amount'], rows: [
        ['Net income', '825'],
        ['Depreciation', '380'],
        ['Increase in deferred tax liability', '20'],
        ['Gain on sale of equipment', '−60'],
        ['Increase in accounts receivable', '−120'],
        ['Decrease in inventory', '50'],
        ['Increase in prepaid expenses', '−20'],
        ['Increase in accounts payable', '70'],
        ['Decrease in wages payable', '−10'],
        ['Increase in interest payable', '12'],
        ['Decrease in income tax payable', '−15'],
        ['Net cash flow from operating activities', '1,132']
      ] } },
      { p: 'Notice what is not in the list. The rise in long-term debt, the rise in share capital and the dividend are missing because they are financing. The rise in equipment is missing because it is investing. The indirect method uses the operating lines and nothing else.' },
      { fig: { type: 'bars', title: 'What turns Tansley’s profit of 825 into operating cash of 1,132 ($ thousand)', unit: '', dp: 0, items: [['Net income', 825], ['Depreciation', 380], ['Deferred tax', 20], ['Gain removed', -60], ['Working capital', -33], ['Operating cash flow', 1132]] } },
      { p: 'Why must the two methods agree? The direct method corrects each income statement line for its own balance sheet accounts and then adds up. The indirect method adds up the income statement first, which gives net income, and then makes the same corrections in one list. It is the same sum in a different order.' },
      { trap: 'A question may list a rise in short-term bank borrowing among the current liabilities. Do not add it in the operating section. It is a financing inflow.' },
      { key: 'For the same company, direct and indirect give the same operating cash flow, because they make the same corrections in a different order.' }
    ] },

    { id: 'investing-section', h: 'The investing section, including asset sales with gains and losses', los: [1], blocks: [
      { p: 'Tansley’s equipment account rose by 400. That single number hides two events: new equipment came in and old equipment went out. The investing section must show both, purchases and sale proceeds, on separate lines. We take the sale first.' },
      { h3: 'Cash from selling an asset' },
      { p: 'An asset’s **carrying amount** is its cost minus its accumulated depreciation. If you sell it for more than that, the extra is a gain. If you sell for less, the shortfall is a loss.' },
      { formula: 'Sale proceeds = Cost − Accumulated depreciation + Gain on sale', name: 'Cash received from selling an asset', vars: [['Cost − Accumulated depreciation', 'carrying amount of the asset sold'], ['Gain on sale', 'from the income statement; use a minus sign for a loss']] },
      { worked: { title: 'Worked example: Tansley’s equipment sale', setup: 'The equipment sold had cost 500, with accumulated depreciation of 340. The income statement shows a gain of 60.',
        steps: [
          'Carrying amount: `500 − 340 = 160`',
          'Proceeds: `160 + 60 = **220**`'
        ],
        answer: 'Tansley received 220 in cash. The whole 220 is an investing inflow. That is why the gain of 60 was removed from operating cash flow: it is already inside the 220.' } },
      { worked: { title: 'Worked example: the same idea with a loss', setup: 'A courier firm sells a van that cost $80,000, with accumulated depreciation of $50,000, and reports a loss of $8,000.',
        steps: [
          'Carrying amount: `80,000 − 50,000 = 30,000`',
          'Proceeds: `30,000 − 8,000 = **22,000**`'
        ],
        answer: 'Investing shows an inflow of $22,000. A loss does not mean cash went out. In the indirect operating section, the $8,000 loss is added back.' } },
      { h3: 'Cash spent on new assets' },
      { p: 'Roll the equipment account forward **at cost**. It rises with purchases and falls by the original cost of whatever was sold.' },
      { worked: { title: 'Worked example: Tansley’s equipment purchases', setup: 'Equipment at cost went from 3,600 to 4,000. Equipment that had cost 500 was sold. No equipment was acquired without cash.',
        steps: [
          'Roll-forward at cost: `4,000 = 3,600 + Purchases − 500`',
          'Purchases: `4,000 − 3,600 + 500 = **900**`',
          'Check with accumulated depreciation: `1,400 + 380 − 340 = 1,440`, which matches the closing balance sheet'
        ],
        answer: 'Tansley spent 900 on new equipment, not 400. The balance sheet change of 400 was purchases of 900 less the 500 cost of what was sold.' } },
      { p: 'Sometimes you are given only the net figure, after depreciation. Then depreciation must join the roll-forward, and the asset sold leaves at its carrying amount.' },
      { formula: 'Purchases = Closing net PPE − Opening net PPE + Depreciation + Carrying amount sold', name: 'Capital spending from net balances', vars: [['Net PPE', 'property, plant and equipment after accumulated depreciation'], ['Carrying amount sold', 'cost less accumulated depreciation of the assets sold']] },
      { p: 'For Tansley, net equipment went from `3,600 − 1,400 = 2,200` to `4,000 − 1,440 = 2,560`. So purchases are `2,560 − 2,200 + 380 + 160 = 900`, the same answer.' },
      { p: 'The investing section is now complete: `220 − 900 = −680`. A negative number here is not bad news in itself. A company that is growing, or simply replacing what wears out, spends more on assets than it receives from selling them.' },
      { trap: 'Two wrong answers appear again and again: using the gain (60) as the cash inflow, and using the change in the asset account (400) as the purchase. The inflow is the full proceeds. The purchase needs the cost of the asset sold added back.' },
      { key: 'Sale proceeds equal carrying amount plus gain or minus loss, and all of it is investing. Purchases come from rolling the asset account forward, with the asset sold added back.' }
    ] },

    { id: 'financing-section', h: 'The financing section and the finished statement', los: [1, 0], blocks: [
      { p: 'Financing cash flows come from three places on the balance sheet: debt, share capital and retained earnings. Roll each one forward. As with investing, inflows and outflows are shown on separate lines, not netted into one figure.' },
      { worked: { title: 'Worked example: Tansley’s financing flows', setup: 'Long-term debt went from 1,500 to 1,700 with new borrowing of 500. Share capital went from 1,000 to 1,150. Retained earnings went from 870 to 1,410, and net income was 825.',
        steps: [
          'Debt: `1,700 = 1,500 + 500 − Repaid`, so repayments were `1,500 + 500 − 1,700 = **300**`',
          'Shares: `1,150 − 1,000 = **150**` of cash raised, as no shares were bought back',
          'Retained earnings: `1,410 = 870 + 825 − Dividends`, so dividends declared were `870 + 825 − 1,410 = **285**`',
          'Dividends were paid in the same year, so dividends paid are also 285',
          'Total: `500 − 300 + 150 − 285 = **65**`'
        ],
        answer: 'Financing brought in a net 65. The dividend was never given to us directly. It was hiding in retained earnings, which is a favourite exam device.' } },
      { h3: 'When dividends declared and paid differ' },
      { p: 'A board often declares a dividend in December and pays it in January. At year end the amount sits in **dividends payable**, a liability. Only cash paid counts, so one more correction is needed.' },
      { formula: 'Dividends declared = Net income − ΔRetained earnings; Dividends paid = Dividends declared − ΔDividends payable', name: 'From retained earnings to dividends paid', vars: [['ΔRetained earnings', 'closing minus opening retained earnings'], ['ΔDividends payable', 'closing minus opening dividends payable']] },
      { worked: { title: 'Worked example: declared but not all paid', setup: 'Quillon Glass earns net income of $500,000. Retained earnings rise from $2,000,000 to $2,280,000. Dividends payable rise from $30,000 to $45,000.',
        steps: [
          'Rise in retained earnings: `2,280,000 − 2,000,000 = 280,000`',
          'Dividends declared: `500,000 − 280,000 = 220,000`',
          'Rise in dividends payable: `45,000 − 30,000 = 15,000`',
          'Dividends paid: `220,000 − 15,000 = **205,000**`'
        ],
        answer: 'The financing outflow is $205,000. The other $15,000 has been promised and will leave the bank next year.' } },
      { h3: 'Putting the three sections together' },
      { table: { caption: 'Tansley Outdoor, cash flow statement in summary ($ thousand)', head: ['Line', 'Amount'], rows: [
        ['Net cash flow from operating activities', '1,132'],
        ['Purchase of equipment', '−900'],
        ['Proceeds from sale of equipment', '220'],
        ['Net cash flow from investing activities', '−680'],
        ['New long-term borrowing', '500'],
        ['Repayment of long-term debt', '−300'],
        ['Issue of shares', '150'],
        ['Dividends paid', '−285'],
        ['Net cash flow from financing activities', '65'],
        ['Change in cash', '517'],
        ['Opening cash', '310'],
        ['Closing cash', '827']
      ] } },
      { p: 'Test it: `1,132 − 680 + 65 = 517`, and `310 + 517 = 827`, which is the cash on the closing balance sheet. Every balance sheet line has been used once, so the statement is complete.' },
      { fig: { type: 'bars', title: 'Where Tansley’s extra 517 of cash came from ($ thousand)', unit: '', dp: 0, items: [['Operating', 1132], ['Investing', -680], ['Financing', 65], ['Change in cash', 517]] } },
      { trap: 'Interest is not in this financing section. Under US GAAP, repaying the loan is financing but paying the interest on it is operating. Under IFRS the interest may be moved, as the IFRS section below shows.' },
      { key: 'Roll forward debt, shares and retained earnings to find financing flows. When the three sections add up to the change in cash on the balance sheet, the statement is complete.' }
    ] },

    { id: 'indirect-to-direct', h: 'Converting an indirect statement to the direct format', los: [2], blocks: [
      { p: 'Most companies publish the indirect format. You may still want to know how much cash came from customers or went to suppliers. You can rebuild it from the income statement and the published adjustments, in three steps.' },
      { fig: { type: 'flow', title: 'Three steps from indirect to direct', steps: [['1. Open up net income', 'Total revenue and gains, less total expenses'], ['2. Remove non-cash and non-operating items', 'Drop depreciation, gains and losses'], ['3. Convert accruals to cash', 'Match each working capital change to its line']] } },
      { p: 'Step 1 is needed because net income is a single number, and a direct statement needs its parts. Step 2 uses the same items as Fix 1 and Fix 2 of the indirect method, but now you leave them out instead of adding them back. Step 3 takes each working capital change and hands it to the revenue or expense it belongs to.' },
      { worked: { title: 'Worked example: Tansley, step by step', setup: 'Start from Tansley’s income statement and its indirect operating section ($ thousand).',
        steps: [
          'Step 1. Total revenue and gains: `8,400 + 60 = 8,460`',
          'Total expenses: `4,900 + 1,250 + 380 + 690 + 140 + 275 = 7,635`',
          'Check: `8,460 − 7,635 = 825`, which is net income',
          'Step 2. Drop the gain of 60: revenue is `8,460 − 60 = 8,400`',
          'Drop depreciation of 380: expenses are `7,635 − 380 = 7,255`',
          'Step 3. Give each remaining adjustment to its own line, as in the table below'
        ],
        answer: 'After step 2 every remaining line is a real operating revenue or expense. Step 3 only moves it from “earned or used” to “received or paid”.' } },
      { table: { caption: 'Step 3: matching each adjustment to its line ($ thousand)', head: ['Income statement line', 'After step 2', 'Adjustments taken from the indirect statement', 'Direct cash flow'], rows: [
        ['Revenue', '8,400', 'Receivables −120', '8,280'],
        ['Cost of goods sold', '−4,900', 'Inventory +50, payables +70', '−4,780'],
        ['Wages', '−1,250', 'Wages payable −10', '−1,260'],
        ['Other operating expenses', '−690', 'Prepaid −20', '−710'],
        ['Interest expense', '−140', 'Interest payable +12', '−128'],
        ['Tax expense', '−275', 'Deferred tax +20, tax payable −15', '−270'],
        ['Total', '1,145', '−13', '1,132']
      ] } },
      { p: 'The signs carry straight across. An adjustment that adds to net income in the indirect statement makes the matching cash flow more positive, or less negative. Payables of `+70` make the payment to suppliers 70 smaller.' },
      { h3: 'A second company, with a loss and customer deposits' },
      { p: 'Brackley Press prints books. Its income statement shows revenue 2,000, cost of goods sold 1,120, salaries 360, depreciation 130, other operating expenses 140, loss on sale of a press 25, interest 45 and tax 45. Net income is 135. All figures are in thousands of dollars.' },
      { table: { caption: 'Brackley Press, indirect operating section ($ thousand)', head: ['Line', 'Amount'], rows: [
        ['Net income', '135'],
        ['Depreciation', '130'],
        ['Loss on sale of press', '25'],
        ['Increase in receivables', '−60'],
        ['Increase in inventory', '−35'],
        ['Decrease in prepaid expenses', '10'],
        ['Decrease in accounts payable', '−20'],
        ['Increase in unearned revenue', '30'],
        ['Increase in salaries payable', '5'],
        ['Decrease in tax payable', '−8'],
        ['Net cash flow from operating activities', '212']
      ] } },
      { worked: { title: 'Worked example: Brackley’s direct operating section', setup: 'Convert the table above to the direct format.',
        steps: [
          'Step 1, check net income: `2,000 − 1,120 − 360 − 130 − 140 − 25 − 45 − 45 = 135`',
          'Step 2, leave out depreciation of 130 and the loss of 25',
          'Customers: receivables and unearned revenue both belong here: `2,000 − 60 + 30 = 1,970`',
          'Suppliers: `1,120 + 35 + 20 = 1,175` paid. More stock was bought and old bills were paid down',
          'Staff: `360 − 5 = 355` paid',
          'Other operating expenses: `140 − 10 = 130` paid, because part had been prepaid last year',
          'Interest: 45 paid, as there is no interest payable adjustment',
          'Tax: `45 + 8 = 53` paid',
          'Total: `1,970 − 1,175 − 355 − 130 − 45 − 53 = **212**`'
        ],
        answer: 'The total matches the indirect statement. The direct view adds something new: Brackley paid suppliers 1,175 against a cost of goods sold of 1,120, so stock and supplier bills are using up cash.' } },
      { trap: 'In step 2 you drop depreciation. You do not subtract it and you do not add it. A direct statement with a depreciation line in it is wrong, however neatly the total works out.' },
      { key: 'Open up net income, drop the non-cash and non-operating items, then give each working capital change to its own revenue or expense line. The total must not change.' }
    ] },

    { id: 'ifrs-us-gaap', h: 'IFRS versus US GAAP: interest, dividends, tax and format', los: [3], blocks: [
      { p: 'Two photographers can shoot the same street and crop the picture differently. IFRS and US GAAP look at the same cash movements and the same change in cash. What differs is which section a few items land in, and how much choice the company gets.' },
      { p: 'Think about interest paid. You can argue that it is a cost of running the business, because it lowers net income. You can also argue that it is a cost of funding, because it goes to lenders. US GAAP picks the first answer for everybody. IFRS has traditionally accepted both and let the company choose, then asked it to stay consistent from year to year.' },
      { table: { caption: 'Classification under the two sets of rules, as tested', head: ['Item', 'US GAAP', 'IFRS'], rows: [
        ['Interest paid', 'Operating', 'Operating or financing'],
        ['Interest received', 'Operating', 'Operating or investing'],
        ['Dividends received', 'Operating', 'Operating or investing'],
        ['Dividends paid', 'Financing', 'Operating or financing'],
        ['Income tax', 'Operating', 'Operating, unless a part can be tied to an investing or financing item'],
        ['Bank overdraft', 'Financing', 'May count as part of cash and cash equivalents if repayable on demand and part of daily cash management'],
        ['Format of operating section', 'Direct (encouraged) or indirect; the reconciliation from net income is always required', 'Direct (encouraged) or indirect'],
        ['Disclosure', 'If the indirect method is used, interest paid and tax paid must be disclosed', 'Interest, dividends and tax flows shown separately']
      ] } },
      { tip: 'Memory aid for US GAAP: if it passes through net income, it is operating. Interest paid, interest received, dividends received and tax all do. Dividends paid do not, so they are financing.' },
      { tip: 'Memory aid for IFRS: anything **received** may be operating or investing. Anything **paid** to those who fund the company may be operating or financing.' },
      { p: 'A **bank overdraft** is a negative balance on a bank account: the bank lets you spend more than you have. Because some businesses dip in and out of one every week, IFRS lets it be netted against cash in the case shown. US GAAP treats it as borrowing.' },
      { worked: { title: 'Worked example: Tansley under IFRS', setup: 'Under US GAAP, Tansley shows operating 1,132, investing −680 and financing 65. Interest paid is 128 and dividends paid are 285. Restate it for two IFRS choices.',
        steps: [
          'Choice A, interest paid moves to financing. Operating: `1,132 + 128 = **1,260**`',
          'Financing: `65 − 128 = −63`. Total: `1,260 − 680 − 63 = 517`',
          'Choice B, interest stays in operating but dividends paid move there too. Operating: `1,132 − 285 = **847**`',
          'Financing: `65 + 285 = 350`. Total: `847 − 680 + 350 = 517`'
        ],
        answer: 'Operating cash flow is anywhere from 847 to 1,260 for the same company in the same year. The change in cash is 517 every time. Moving an outflow out of a section makes that section larger.' } },
      { p: 'The next example has interest and dividends received as well, so all four items are in play. Halden Foods reports under US GAAP. Its operating cash flow of 600 includes interest paid of 90, interest received of 40 and dividends received of 25. It paid dividends of 110. Investing is −350 and financing is −180. Figures are in millions of dollars.' },
      { table: { caption: 'Halden Foods under different classifications ($ million)', head: ['Version', 'Operating', 'Investing', 'Financing', 'Change in cash'], rows: [
        ['US GAAP', '600', '−350', '−180', '70'],
        ['IFRS, highest operating cash flow', '690', '−350', '−270', '70'],
        ['IFRS, lowest operating cash flow', '425', '−285', '−70', '70']
      ] } },
      { worked: { title: 'Worked example: where Halden’s two IFRS figures come from', setup: 'Move each item to the section that raises, then lowers, operating cash flow.',
        steps: [
          'Highest: move interest paid out to financing. Operating `600 + 90 = 690`; financing `−180 − 90 = −270`. Leave both receipts in operating',
          'Lowest: move interest and dividends received out to investing. Operating falls by `40 + 25 = 65`; investing becomes `−350 + 65 = −285`',
          'Lowest, continued: bring dividends paid into operating. Operating is `600 − 65 − 110 = 425`; financing becomes `−180 + 110 = −70`'
        ],
        answer: 'Before you compare a US GAAP company with an IFRS company, put interest and dividends in the same place for both. Otherwise you may be comparing accounting choices and not businesses.' } },
      { h3: 'A change to know about' },
      { p: 'The rules for IFRS companies are being tightened. A newer IFRS standard on how statements are presented, IFRS 18, applies to financial years starting on or after 1 January 2027 and removes most of this freedom for ordinary companies: interest and dividends paid go to financing, and interest and dividends received go to investing.' },
      { p: 'Companies such as banks, whose main business is lending or investing, follow special rules. For exam questions about the choice IFRS allows, use the table above unless the question tells you otherwise.' },
      { trap: 'Classification moves cash between sections. It never changes total cash. If a question asks what happens to the change in cash when interest paid is reclassified under IFRS, the answer is nothing.' },
      { key: 'US GAAP fixes the place: interest paid and received and dividends received are operating, dividends paid are financing. IFRS has allowed a choice: receipts in operating or investing, payments in operating or financing.' }
    ] },

    { id: 'exam-method', h: 'Finding any missing cash flow quickly', los: [1, 2], blocks: [
      { p: 'A typical exam question hands you a few lines from the income statement and balance sheet and asks for one cash flow. You will rarely need the whole statement. This section gathers the routes in one place, so you can go straight to the account that holds the answer.' },
      { table: { caption: 'Which account to roll forward', head: ['Asked for', 'Start with', 'Correct for'], rows: [
        ['Cash from customers', 'Revenue', 'Receivables, unearned revenue'],
        ['Purchases', 'Cost of goods sold', 'Inventory'],
        ['Cash paid to suppliers', 'Cost of goods sold', 'Inventory, then accounts payable'],
        ['Cash paid to staff', 'Wages expense', 'Wages payable'],
        ['Interest paid', 'Interest expense', 'Interest payable, bond discount or premium'],
        ['Tax paid', 'Tax expense', 'Tax payable, deferred tax'],
        ['Capital spending', 'Change in asset at cost', 'Cost of assets sold, non-cash purchases'],
        ['Sale proceeds', 'Carrying amount of asset sold', 'Gain or loss'],
        ['Dividends paid', 'Net income less change in retained earnings', 'Dividends payable']
      ] } },
      { p: 'The same roll-forward runs in any direction. A question may give you the cash and ask for the revenue. Put the known numbers in and solve for the gap.' },
      { worked: { title: 'Worked example: working backwards to revenue', setup: 'A software firm collected $930,000 from customers. Receivables fell from $140,000 to $115,000. Unearned revenue rose from $60,000 to $95,000. Find revenue.',
        steps: [
          'Write the formula: `Cash from customers = Revenue − ΔReceivables + ΔUnearned revenue`',
          'Change in receivables: `115,000 − 140,000 = −25,000`',
          'Change in unearned revenue: `95,000 − 60,000 = 35,000`',
          'Fill in: `930,000 = Revenue + 25,000 + 35,000`',
          'Revenue: `930,000 − 25,000 − 35,000 = **870,000**`'
        ],
        answer: 'Cash beat revenue by $60,000: $25,000 was old bills being settled and $35,000 was payment for work still to be done.' } },
      { worked: { title: 'Worked example: interest paid on a bond sold at a discount', setup: 'A company’s interest expense is $52,000. That includes $4,000 of discount amortisation. Interest payable rose by $3,000. Find interest paid. (A bond sells at a discount when its price is below face value; that discount becomes extra interest expense over its life, with no cash paid until the end.)',
        steps: [
          'Remove the non-cash part: `52,000 − 4,000 = 48,000`',
          'Remove the part still owed: `48,000 − 3,000 = **45,000**`'
        ],
        answer: 'Cash interest paid was $45,000, against an expense of $52,000.' } },
      { p: 'In multiple choice questions, the wrong options are usually built from one slip each: a sign reversed, a step left out, or the gain used in place of the proceeds. So before you pick, run a direction check. Did receivables rise? Then cash collected must be below revenue. That often rules out one option, sometimes two, with no arithmetic.' },
      { list: [
        '**“Cash flow from operations” under the indirect method**: scan first for gains, losses and depreciation, then for working capital, and ignore debt, shares and dividends.',
        '**“Most likely classified as”**: look for the words IFRS or US GAAP before you answer anything about interest or dividends.',
        '**“Which is not reported on the cash flow statement”**: look for the deal with no cash, such as a bond conversion or land bought by issuing shares.',
        '**“Is most likely to increase operating cash flow”**: collecting faster, holding less stock and paying suppliers later all do. A higher depreciation charge does not, apart from any tax it saves.'
      ] },
      { tip: 'On your calculator, key the indirect list as one chain of additions and subtractions, starting from net income, and press equals once at the end. Then do it a second time. Sign slips show up at once when the two totals differ.' },
      { key: 'Name the account, roll it forward, and check the direction: if an asset grew, cash is worse than the income statement suggests; if a liability grew, it is better.' }
    ] }
  ],
  recap: [
    'Net income follows accrual accounting, so it differs from cash because of timing, non-cash items and cash flows that never touch profit.',
    'The cash flow statement sorts cash into operating, investing and financing activities, and the three add up to the change in cash.',
    'Classify by purpose, not by balance sheet label: short-term borrowing is financing even though it is a current liability.',
    'Non-cash investing and financing deals are left off the statement and disclosed separately.',
    'Because the balance sheet balances, a rise in a non-cash asset lowers cash, and a rise in a liability or equity raises it.',
    'Direct method: cash from customers is revenue minus the rise in receivables plus the rise in unearned revenue.',
    'Direct method: cash paid to suppliers is cost of goods sold plus the rise in inventory minus the rise in payables.',
    'Indirect method: net income, plus non-cash charges, minus gains, plus losses, minus rises in operating assets, plus rises in operating liabilities.',
    'Both methods give the same operating cash flow, and the investing and financing sections do not change.',
    'Proceeds from an asset sale equal carrying amount plus gain or minus loss, and the full amount is investing.',
    'Dividends declared are net income minus the change in retained earnings; subtract the rise in dividends payable to get dividends paid.',
    'To convert indirect to direct, open up net income, drop non-cash and non-operating items, then match each working capital change to its line.',
    'US GAAP puts interest paid, interest received and dividends received in operating, and dividends paid in financing.',
    'IFRS has allowed interest and dividends received in operating or investing, and interest and dividends paid in operating or financing; total cash is never affected.'
  ],
  formulas: [
    ['Change in cash', 'Change in cash = CFO + CFI + CFF'],
    ['Why it works', 'ΔCash = ΔL + ΔE − ΔA'],
    ['Roll-forward', 'Closing balance = Opening balance + Increases − Decreases'],
    ['Retained earnings', 'Closing retained earnings = Opening retained earnings + Net income − Dividends declared'],
    ['Cash from customers', 'Cash from customers = Revenue − ΔReceivables + ΔUnearned revenue'],
    ['Purchases', 'Purchases = Cost of goods sold + ΔInventory'],
    ['Cash paid to suppliers', 'Cash paid to suppliers = Purchases − ΔPayables'],
    ['Cash paid for any expense', 'Cash paid = Expense + ΔPrepaid asset − ΔRelated payable'],
    ['Operating cash flow, indirect', 'CFO = Net income + Non-cash charges − Gains + Losses − ΔOperating assets + ΔOperating liabilities'],
    ['Sale proceeds', 'Sale proceeds = Cost − Accumulated depreciation + Gain on sale'],
    ['Purchases of PPE from net balances', 'Purchases = Closing net PPE − Opening net PPE + Depreciation + Carrying amount sold'],
    ['Dividends declared', 'Dividends declared = Net income − ΔRetained earnings'],
    ['Dividends paid', 'Dividends paid = Dividends declared − ΔDividends payable']
  ],
  glossary: [
    ['Accrual accounting', 'Recording revenue when earned and expenses when incurred, whenever the cash moves.'],
    ['Cash equivalent', 'A very short-term, highly liquid investment with almost no risk of a change in value, usually with three months or less to maturity when bought.'],
    ['Operating activities', 'The day-to-day business activities that produce net income.'],
    ['Investing activities', 'Buying and selling long-term assets and investments that are not cash equivalents.'],
    ['Financing activities', 'Raising capital from, and returning capital to, shareholders and lenders.'],
    ['Direct method', 'An operating section that lists cash receipts and cash payments by type.'],
    ['Indirect method', 'An operating section that starts from net income and adjusts it to operating cash flow.'],
    ['Accounts receivable', 'Amounts customers owe for goods or services already delivered.'],
    ['Accounts payable', 'Amounts owed to suppliers for goods or services already received.'],
    ['Accrued liabilities', 'Expenses already incurred but not yet paid, such as wages or interest owed.'],
    ['Unearned revenue', 'Cash received from customers before the goods or services are delivered; a liability.'],
    ['Prepaid expense', 'A cost paid in advance and recorded as an asset until it is used up.'],
    ['Depreciation', 'The cost of a long-lived asset spread over the periods that use it; a non-cash expense.'],
    ['Accumulated depreciation', 'Total depreciation charged to date on assets still owned.'],
    ['Carrying amount', 'An asset’s cost less its accumulated depreciation and any write-downs; also called net book value.'],
    ['Deferred tax liability', 'Tax already recognised as an expense but not payable until a later period.'],
    ['Working capital (operating)', 'Operating current assets less operating current liabilities, leaving out cash and short-term borrowing.'],
    ['Roll-forward', 'Working from an opening balance to a closing balance through the increases and decreases, often to find a missing figure.'],
    ['Non-cash transaction', 'An investing or financing deal in which no cash changes hands, disclosed outside the main statement.'],
    ['Dividends payable', 'Dividends declared but not yet paid to shareholders.'],
    ['Bank overdraft', 'A negative bank balance that the bank allows; borrowing under US GAAP, sometimes part of cash under IFRS.']
  ],
  checks: [
    ['1000-400-1200/60', '580'], ['300-600-1200', '−1,500'], ['(300-600-1200)-(1000-400-20)', '−2,080'], ['300-1000', '−700'], ['-1200+20', '−1,180'],
    ['5000-800', '4,200'], ['400000-100000', '300,000'],
    ['8400-4900-1250-380-690', '1,180'], ['8400-4900-1250-380-690+60-140', '1,100'], ['1100-275', '825'],
    ['310+720+980+90+3600-1400', '4,300'], ['610+85+30+65+140+1500+1000+870', '4,300'],
    ['827+840+930+110+4000-1440', '5,267'], ['680+75+42+50+160+1700+1150+1410', '5,267'], ['5267-4300', '967'], ['827-310', '517'], ['1410-870', '540'],
    ['720+8400-840', '8,280'], ['4900+930-980', '4,850'], ['4900+(930-980)-(680-610)', '4,780'], ['1250-(75-85)', '1,260'], ['690+(110-90)', '710'], ['140-(42-30)', '128'], ['275-20', '255'], ['275-(160-140)-(50-65)', '270'],
    ['8280-4780-1260-710-128-270', '1,132'], ['825+380+20-60-120+50-20+70-10+12-15', '1,132'], ['-120+50-20+70-10+12-15', '−33'], ['825+380', '1,205'], ['825+380+20', '1,225'], ['825+380+20-60', '1,165'],
    ['1165-120', '1,045'], ['1045+50', '1,095'], ['1095-20', '1,075'], ['1075+70', '1,145'], ['1145-10', '1,135'], ['1135+12', '1,147'],
    ['500-340', '160'], ['500-340+60', '220'], ['80000-50000', '30,000'], ['80000-50000-8000', '22,000'], ['4000-3600+500', '900'], ['1400+380-340', '1,440'], ['3600-1400', '2,200'], ['4000-1440', '2,560'], ['2560-2200+380+160', '900'], ['220-900', '−680'],
    ['1500+500-1700', '300'], ['1150-1000', '150'], ['870+825-1410', '285'], ['500-300+150-285', '65'], ['1132-680+65', '517'], ['310+517', '827'],
    ['500000-(2280000-2000000)', '220,000'], ['500000-280000-(45000-30000)', '205,000'],
    ['8400+60', '8,460'], ['4900+1250+380+690+140+275', '7,635'], ['7635-380', '7,255'], ['8400-7255', '1,145'], ['1132-1145', '−13'],
    ['2000-1120-360-130-140-25-45-45', '135'], ['135+130+25-60-35+10-20+30+5-8', '212'], ['2000-60+30', '1,970'], ['1120+35+20', '1,175'], ['360-5', '355'], ['140-10', '130'], ['45+8', '53'], ['1970-1175-355-130-45-53', '212'],
    ['1132+128', '1,260'], ['65-128', '−63'], ['1260-680-63', '517'], ['1132-285', '847'], ['65+285', '350'], ['847-680+350', '517'],
    ['600-350-180', '70'], ['600+90', '690'], ['-180-90', '−270'], ['690-350-270', '70'], ['-350+40+25', '−285'], ['600-40-25-110', '425'], ['-180+110', '−70'], ['425-285-70', '70'],
    ['930000+(115000-140000)-(95000-60000)', '870,000'], ['930000-870000', '60,000'], ['52000-4000', '48,000'], ['52000-4000-3000', '45,000']
  ]
});
