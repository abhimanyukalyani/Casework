/* Level II Equities, Learning Module 3: Free Cash Flow Valuation.
   Original teaching text written for this site. */
LESSON('r2-equity-03', {
  minutes: 95,
  why: 'A share is worth the cash its company can give to owners, whether or not the company pays that cash out today. This chapter teaches you to find that cash in a set of financial statements, forecast it, discount it and turn it into a value per share. It is the method most analysts use in practice, and the exam tests it in long vignettes where one wrong adjustment spoils the answer. Residual income and private company valuation, later in this topic, build directly on it.',
  before: ['r1-fsa-05', 'r1-equity-06', 'r2-corp-03', 'r2-equity-02'],
  outcomes: [
    'Compare the FCFF and FCFE approaches to valuation and say when each one is the better tool',
    'Explain the ownership (control) perspective that sits inside the FCFE approach',
    'Explain which adjustments turn net income, EBIT, EBITDA and cash flow from operations into FCFF and FCFE, and why each is needed',
    'Calculate FCFF and FCFE from any of those starting points',
    'Describe ways to forecast FCFF and FCFE',
    'Explain how dividends, share repurchases, share issues and changes in leverage affect future FCFF and FCFE',
    'Compare the FCFE model with dividend discount models',
    'Judge how well net income and EBITDA stand in for cash flow in valuation',
    'Explain how sensitivity analysis is used in FCFF and FCFE valuations',
    'Explain the single-stage, two-stage and three-stage FCFF and FCFE models and justify a choice between them from a company’s characteristics',
    'Estimate a company’s value with the appropriate free cash flow model',
    'Describe ways to calculate the terminal value in a multistage model',
    'Decide whether a stock is overvalued, fairly valued or undervalued from a free cash flow valuation'
  ],
  sections: [
    { id: 'two-cash-flows', h: 'Two cash flows, two discount rates', los: [0], blocks: [
      { p: 'A business collects cash from customers and pays suppliers, staff and the tax office. It then spends on machines and stock so that it can keep going and grow. Whatever is left is **free cash flow**: cash that can leave the company without hurting its plans. Free cash flow valuation says that the company is worth the present value of all the free cash flow still to come.' },
      { p: 'There are two versions, because there are two groups to ask about. All the providers of capital together (lenders and shareholders) share one pool of cash. The common shareholders get what remains after the lenders have been dealt with.' },
      { def: ['Free cash flow to the firm (FCFF)', 'Cash available to all suppliers of capital after operating costs and taxes have been paid and the needed investment in working capital and fixed capital has been made.'] },
      { def: ['Free cash flow to equity (FCFE)', 'Cash available to common shareholders after operating costs, taxes, working and fixed capital investment, and all payments to and receipts from lenders and preferred shareholders.'] },
      { p: 'The two are linked by the order of payment. Lenders are paid before shareholders. So FCFE is FCFF after the lenders have had their interest, plus any new money they lend and less any debt they are repaid.' },
      { eg: 'Picture a flat you rent out. Rent less repairs, tax and a new boiler is the cash the property itself makes: that is FCFF. Take off the mortgage payment, add any extra you borrowed against the flat this year, and you have what lands in your own pocket: that is FCFE.' },
      { p: 'Each cash flow needs the discount rate of the people who receive it. FCFF belongs to everyone, so it is discounted at the **weighted average cost of capital (WACC)**, the blend of the after-tax cost of debt, the cost of preferred stock and the cost of equity. FCFE belongs to shareholders alone, so it is discounted at the **required return on equity**, `r`.' },
      { formula: 'Firm value = FCFF_1 ÷ (1 + WACC) + FCFF_2 ÷ (1 + WACC)^2 + FCFF_3 ÷ (1 + WACC)^3 + ...; Equity value = Firm value − Market value of debt', name: 'The FCFF route', vars: [['FCFF_t', 'free cash flow to the firm in year t'], ['WACC', 'weighted average cost of capital, using target weights at market value']], where: 'If there is preferred stock, subtract its market value too.' },
      { formula: 'Equity value = FCFE_1 ÷ (1 + r) + FCFE_2 ÷ (1 + r)^2 + FCFE_3 ÷ (1 + r)^3 + ...', name: 'The FCFE route', vars: [['FCFE_t', 'free cash flow to equity in year t'], ['r', 'required return on equity']], where: 'Nothing is subtracted for debt: lenders have already been paid inside FCFE.' },
      { fig: { type: 'sides', title: 'Same company, two routes to the value of the shares', left: ['FCFF route', ['Cash for lenders and shareholders', 'Discount at WACC to get firm value', 'Subtract the market value of debt', 'Divide by shares']], right: ['FCFE route', ['Cash for shareholders only', 'Discount at the required return on equity', 'This is already equity value', 'Divide by shares']] } },
      { trap: 'Mixing the pairs is the classic error: FCFF discounted at the cost of equity, FCFE discounted at WACC, or debt subtracted after discounting FCFE. Say the pair aloud first: firm with WACC, equity with `r`.' },
      { h3: 'When to use which' },
      { p: 'In theory both routes give the same share value if every input is consistent, and later in this chapter you will see them agree. In practice one is usually easier to forecast. If the company’s **capital structure is stable**, FCFE is the more direct route, because it lands on equity value in one step.' },
      { p: 'If the company is **highly levered, has negative FCFE, or is changing its leverage**, FCFF is the better choice. Borrowing and repaying make FCFE jump about, while FCFF ignores them. A change in leverage also moves the required return on equity a lot, but moves WACC much less, because the cheaper debt and the dearer equity pull in opposite directions.' },
      { table: { caption: 'Choosing between FCFF and FCFE', head: ['Situation', 'Better choice', 'Reason'], rows: [
        ['Debt ratio steady', 'FCFE', 'Direct, and borrowing can be forecast as a fixed share of investment'],
        ['Leverage falling after a buyout', 'FCFF', 'FCFE is distorted by repayments'],
        ['FCFE negative, FCFF positive', 'FCFF', 'Growth formulas need a positive starting cash flow'],
        ['Leverage about to change, `r` hard to pin down', 'FCFF', 'WACC reacts less than `r`']
      ] } },
      { key: 'FCFF goes to all capital providers and is discounted at WACC, then debt comes off; FCFE goes to common shareholders and is discounted at the required return on equity.' }
    ] },

    { id: 'ownership', h: 'The owner’s point of view, and how FCFE differs from dividends', los: [1, 6], blocks: [
      { p: 'You met the dividend discount model (DDM) in the previous chapter. It values what shareholders **receive**. The FCFE model values what they **could** receive. The difference between the two is a decision made by the board, and that is where the ownership perspective comes in.' },
      { p: 'A small shareholder cannot make the board pay out more. For that person the dividend is the only cash in sight, so a DDM fits a **minority perspective**. Someone who controls the company, or might buy it, can change the dividend at will. For that person the whole of FCFE counts, so the FCFE model carries a **control perspective**.' },
      { p: 'Free cash flow still makes sense for ordinary investors in many cases. A listed company can be taken over, and the market price then reflects what a buyer would pay for all its cash. And cash that is kept today, if it is put to good use, comes back as larger dividends later.' },
      { h3: 'When free cash flow is the better tool' },
      { list: [
        '**No dividends.** The company does not pay any, so a DDM has nothing to discount until far in the future.',
        '**Dividends far from capacity.** The company pays, but much more or much less than its FCFE.',
        '**Cash flow tracks profit.** Free cash flow lines up with profitability over a forecast period the analyst can handle.',
        '**Control matters.** The investor is a buyer of the whole company, or expects one to appear.'
      ] },
      { p: 'The two models give the same value when dividends equal FCFE every year. They also agree if cash that is held back is invested to earn exactly the required return. They part company when retained cash is wasted, when it earns more than required, or when a change of control would release it.' },
      { table: { caption: 'FCFE model against the dividend discount model', head: ['', 'DDM', 'FCFE model'], rows: [
        ['Cash flow', 'Dividends paid', 'Cash that could be paid'],
        ['Who sets it', 'The board, by policy', 'Operations, investment and borrowing'],
        ['Perspective', 'Minority shareholder', 'Controlling owner'],
        ['Discount rate', 'Required return on equity', 'Required return on equity'],
        ['Fits best', 'Steady payer whose dividend follows earnings', 'Non-payer, odd payout, or takeover candidate']
      ] } },
      { eg: 'Two brothers own identical bakeries. One takes all the spare cash home each month; the other leaves it in the till. Judged by what is taken home, the second bakery looks nearly worthless. Judged by what could be taken home, they are the same.' },
      { trap: 'Do not say that the FCFE model uses a different discount rate from the DDM. Both use the required return on equity. The cash flow and the perspective differ, not the rate.' },
      { key: 'A DDM values cash actually paid (minority view); FCFE values cash that could be paid (control view), so it suits non-payers, odd payouts and takeover targets.' }
    ] },

    { id: 'statements', h: 'FCFF from net income: Kestrel Pumps', los: [2, 3], blocks: [
      { p: 'Most of this chapter uses one invented company, **Kestrel Pumps**, which makes industrial water pumps. All its figures are in $ millions, it follows US GAAP, its tax rate is 25%, and it has 80 million shares. Here are its accounts.' },
      { table: { caption: 'Kestrel Pumps: income statement, this year ($ millions)', head: ['Line', 'Amount'], rows: [
        ['Revenue (last year 960)', '1,000'], ['Cash operating costs', '(750)'], ['**EBITDA**', '**250**'], ['Depreciation', '(60)'], ['**EBIT**', '**190**'], ['Interest expense', '(30)'], ['Profit before tax', '160'], ['Tax at 25%', '(40)'], ['**Net income**', '**120**']
      ] } },
      { table: { caption: 'Kestrel Pumps: balance sheets ($ millions)', head: ['Item', 'Last year', 'This year', 'Change'], rows: [
        ['Cash', '50', '62', '+12'],
        ['Accounts receivable', '120', '132', '+12'],
        ['Inventory', '100', '110', '+10'],
        ['Net property, plant and equipment', '700', '740', '+40'],
        ['**Total assets**', '**970**', '**1,044**', '**+74**'],
        ['Accounts payable', '80', '85', '+5'],
        ['Accrued liabilities', '20', '22', '+2'],
        ['Notes payable (short-term debt)', '60', '65', '+5'],
        ['Long-term debt', '420', '435', '+15'],
        ['Shareholders’ equity', '390', '437', '+47'],
        ['**Total liabilities and equity**', '**970**', '**1,044**', '**+74**']
      ] } },
      { table: { caption: 'Kestrel Pumps: cash flow statement, this year ($ millions)', head: ['Line', 'Amount'], rows: [
        ['Net income', '120'], ['Depreciation', '60'], ['Increase in receivables', '(12)'], ['Increase in inventory', '(10)'], ['Increase in payables', '5'], ['Increase in accrued liabilities', '2'], ['**Cash flow from operations**', '**165**'],
        ['Purchase of equipment', '(100)'], ['**Cash flow from investing**', '**(100)**'],
        ['Net new borrowing', '20'], ['Dividends', '(48)'], ['Share repurchases', '(25)'], ['**Cash flow from financing**', '**(53)**'], ['**Change in cash**', '**12**']
      ] } },
      { p: 'The statements tie together. Cash flow of `165 − 100 − 53 = 12` matches the rise in cash. Equity rose by `120 − 48 − 25 = 47`. Net equipment rose by `100 − 60 = 40`. Whenever an exam gives you full statements, these links tell you where each number comes from.' },
      { h3: 'Why net income is not yet free cash flow' },
      { p: 'Net income is an accounting profit for shareholders. To turn it into cash for everyone who funds the firm, four repairs are needed.' },
      { list: [
        '**Add back noncash charges (NCC).** Depreciation cut profit but no cash left this year.',
        '**Add back after-tax interest.** Interest is a payment to lenders, and lenders are among the people FCFF is for. So it must not be deducted.',
        '**Subtract investment in fixed capital (FCInv).** Cash went on equipment but the income statement never showed it.',
        '**Subtract investment in working capital (WCInv).** Cash is tied up in unpaid customer bills and in stock.'
      ] },
      { formula: 'FCFF = NI + NCC + Int × (1 − Tax rate) − FCInv − WCInv', name: 'FCFF from net income', vars: [['NI', 'net income available to common shareholders'], ['NCC', 'net noncash charges'], ['Int', 'interest expense'], ['FCInv', 'investment in fixed capital: purchases less sale proceeds'], ['WCInv', 'investment in working capital']], where: 'If the company has preferred dividends, add them back too. A later section shows how.' },
      { p: 'Why only the **after-tax** part of the interest? Without the 30 of interest, Kestrel would have paid `30 × 25% = 7.5` more tax. So net income would be higher by only `30 − 7.5 = 22.5`. The tax saving from debt is not lost: it is already counted in WACC, which uses the after-tax cost of debt. Putting it in the cash flow as well would count it twice.' },
      { h3: 'Working capital: what is in and what is out' },
      { p: 'For valuation, working capital means **operating** items only. Leave out cash and short-term investments, because cash is what we are trying to measure. Leave out notes payable and the current part of long-term debt, because they are financing and appear in net borrowing.' },
      { formula: 'WCInv = Increase in (Current assets − Cash) − Increase in (Current liabilities − Short-term debt)', name: 'Investment in working capital', where: 'A positive figure uses cash. A negative figure releases cash.' },
      { worked: { title: 'Worked example: Kestrel’s FCFF from net income', setup: 'Use the statements above.', steps: [
        'Noncash charges: depreciation, `NCC = 60`',
        'After-tax interest: `30 × (1 − 0.25) = 22.5`',
        'Fixed capital: equipment bought and nothing sold, `FCInv = 100`',
        'Working capital: assets rose by `12 + 10 = 22`, operating liabilities rose by `5 + 2 = 7`, so `WCInv = 22 − 7 = 15`',
        '`FCFF = 120 + 60 + 22.5 − 100 − 15 = **87.5**`'
      ], answer: 'Kestrel’s operations produced $87.5 million this year that could go to lenders and shareholders together.' } },
      { p: 'If the cash flow statement is missing, fixed capital spending can be found from the balance sheet. With no asset sales, purchases equal the rise in net equipment plus depreciation: `740 − 700 + 60 = 100`. The depreciation is added because it had pulled the balance down.' },
      { trap: 'The change in cash (12) and the change in notes payable (5) are not part of WCInv. An exam table often lists total current assets and total current liabilities to tempt you into using them whole.' },
      { key: 'FCFF from net income: add noncash charges and after-tax interest, then subtract fixed and working capital investment, leaving cash and short-term debt out of working capital.' }
    ] },

    { id: 'fcff-other-starts', h: 'FCFF from EBIT, EBITDA and cash flow from operations', los: [2, 3], blocks: [
      { p: 'An exam question may hand you EBIT, EBITDA or cash flow from operations (CFO) in place of net income. Each formula is the same journey joined at a different station. For each one, ask what has already been taken off, and what has not.' },
      { h3: 'Starting from CFO' },
      { p: 'CFO already has noncash charges added back and working capital taken off. Under US GAAP it has also been reduced by interest. So only two repairs remain: put back after-tax interest and take off fixed capital.' },
      { formula: 'FCFF = CFO + Int × (1 − Tax rate) − FCInv', name: 'FCFF from cash flow from operations', where: 'This is for interest that was deducted in CFO, as US GAAP requires.' },
      { h3: 'Starting from EBIT' },
      { p: 'EBIT is before interest, so there is no interest to add back. But it is also before tax. Take tax off the whole of EBIT, as if the company had no debt. The result, `EBIT × (1 − Tax rate)`, is often called **net operating profit after tax (NOPAT)**.' },
      { formula: 'FCFF = EBIT × (1 − Tax rate) + Dep − FCInv − WCInv', name: 'FCFF from EBIT', vars: [['Dep', 'depreciation and amortisation'], ['EBIT', 'earnings before interest and taxes']], where: 'This version assumes that depreciation is the only noncash charge. Add any others.' },
      { h3: 'Starting from EBITDA' },
      { p: 'EBITDA is before depreciation as well. Taxing all of EBITDA would charge too much tax, because depreciation is deductible. So we add back the tax that depreciation saves, `Dep × Tax rate`. This is the **depreciation tax shield**.' },
      { formula: 'FCFF = EBITDA × (1 − Tax rate) + Dep × (Tax rate) − FCInv − WCInv', name: 'FCFF from EBITDA', where: 'Swap EBITDA for EBIT + Dep and this becomes the EBIT formula.' },
      { worked: { title: 'Worked example: Kestrel’s FCFF from three more starting points', setup: 'CFO is 165, EBIT is 190, EBITDA is 250. The other figures are as before.', steps: [
        'From CFO: `165 + 30 × 0.75 − 100 = 165 + 22.5 − 100 = **87.5**`',
        'From EBIT: `190 × 0.75 + 60 − 100 − 15 = 142.5 + 60 − 115 = **87.5**`',
        'From EBITDA: `250 × 0.75 + 60 × 0.25 − 100 − 15 = 187.5 + 15 − 115 = **87.5**`'
      ], answer: 'All four routes give 87.5. If yours do not, one adjustment has been missed or made twice.' } },
      { table: { caption: 'What each starting point still needs to become FCFF', head: ['Start', 'Noncash charges', 'Interest', 'Tax', 'WCInv', 'FCInv'], rows: [
        ['Net income', 'Add all', 'Add after tax', 'Done', 'Subtract', 'Subtract'],
        ['EBIT', 'Add all', 'None', 'Tax all of EBIT', 'Subtract', 'Subtract'],
        ['EBITDA', 'Add Dep × tax rate, others in full', 'None', 'Tax all of EBITDA', 'Subtract', 'Subtract'],
        ['CFO', 'Done', 'Add after tax', 'Done', 'Done', 'Subtract']
      ] } },
      { trap: 'From EBITDA, add back only depreciation times the tax rate, not the whole of depreciation. EBITDA never had depreciation taken off, so adding all 60 would overstate Kestrel’s FCFF by 45.' },
      { tip: 'Fixed capital investment is subtracted in every formula. Working capital is subtracted in every one except CFO. If you can rebuild the table from logic, you need not memorise four formulas.' },
      { key: 'Every starting point reaches the same FCFF; the only question is which of noncash charges, interest, tax, working capital and fixed capital it already includes.' }
    ] },

    { id: 'fcfe', h: 'FCFE, and checking it against where the cash went', los: [2, 3], blocks: [
      { p: 'To get from the firm’s cash to the shareholders’ cash, deal with the lenders. They take interest, which costs the firm the after-tax amount. They also put money in when the firm borrows and take it out when the firm repays. The net of the last two is **net borrowing**.' },
      { formula: 'FCFE = FCFF − Int × (1 − Tax rate) + Net borrowing', name: 'FCFE from FCFF', vars: [['Net borrowing', 'new debt issued less debt repaid, short-term and long-term together']] },
      { p: 'Net borrowing includes notes payable. Kestrel’s notes rose by 5 and its long-term debt by 15, so net borrowing is `5 + 15 = 20`. Accounts payable is not in there: it is supplier credit, and it sits in working capital.' },
      { formula: 'FCFE = NI + NCC − FCInv − WCInv + Net borrowing; FCFE = CFO − FCInv + Net borrowing', name: 'FCFE from net income and from CFO', where: 'Interest does not appear. Net income and CFO have already paid it, which is right, because shareholders come after lenders.' },
      { worked: { title: 'Worked example: Kestrel’s FCFE by three routes', setup: 'FCFF is 87.5, net borrowing is 20.', steps: [
        'From FCFF: `87.5 − 22.5 + 20 = **85.0**`',
        'From net income: `120 + 60 − 100 − 15 + 20 = **85.0**`',
        'From CFO: `165 − 100 + 20 = **85.0**`'
      ], answer: 'Shareholders could have taken $85.0 million out of Kestrel this year.' } },
      { p: 'You can also start from EBIT or EBITDA. Find FCFF first, then take off after-tax interest and add net borrowing. For Kestrel: `190 × 0.75 + 60 − 115 = 87.5`, then `87.5 − 22.5 + 20 = 85.0`.' },
      { fig: { type: 'flow', title: 'From net income to FCFF to FCFE at Kestrel ($ millions)', steps: [['Net income', '120.0'], ['Add noncash charges', '+60.0'], ['Add after-tax interest', '+22.5'], ['Less investment', '−115.0'], ['FCFF', '87.5'], ['Pay lenders, add borrowing', '−22.5 and +20.0'], ['FCFE', '85.0']] } },
      { h3: 'The other side: uses of free cash flow' },
      { p: 'So far we have looked at **sources**: where the cash came from. It must also have gone somewhere. FCFE can only be paid to shareholders or left in the bank. Adding up the uses is a free check on your work.' },
      { formula: 'FCFE = Dividends + Share repurchases − Share issues + Increase in cash', name: 'Uses of FCFE' },
      { worked: { title: 'Worked example: checking Kestrel through its uses of cash', setup: 'Dividends 48, repurchases 25, no share issues, cash up 12.', steps: [
        'Uses of FCFE: `48 + 25 + 12 = **85.0**`, which matches',
        'Uses of FCFF add what went to lenders: `22.5 − 20 + 85.0 = **87.5**`, which matches'
      ], answer: 'Kestrel had 85.0 to give, paid out 73 and let 12 build up in the bank.' } },
      { eg: 'It is like your own month. Salary less bills tells you what you could spend. What you spent plus the rise in your bank balance must come to the same figure.' },
      { trap: 'A question may ask for FCFE and give you interest expense from CFO or net income. Do not subtract it again. Interest is only taken off when you start from FCFF, EBIT or EBITDA.' },
      { key: 'FCFE is FCFF less after-tax interest plus net borrowing, and it must equal dividends plus net repurchases plus the rise in cash.' }
    ] },

    { id: 'target-debt', h: 'The target debt ratio shortcut for FCFE', los: [3, 4], blocks: [
      { p: 'Forecasting net borrowing line by line is painful. Many companies, though, aim to keep a steady mix of debt and equity. If so, each new dollar of investment is paid for with a fixed share of debt. That share is the **target debt ratio (DR)**.' },
      { p: 'What needs new money? Depreciation, added back as cash, pays for replacing worn-out equipment. So new funding is needed for the fixed capital spending **above** depreciation, plus the working capital investment. Lenders supply `DR` of that total.' },
      { formula: 'Net borrowing = DR × (FCInv − Dep) + DR × WCInv', name: 'Net borrowing at a target debt ratio', vars: [['DR', 'target share of debt in financing new investment'], ['FCInv − Dep', 'net new fixed capital, above replacement']] },
      { p: 'Put this into the net income formula, with depreciation as the only noncash charge, and borrowing disappears. Shareholders simply pay for the `1 − DR` share of the net investment.' },
      { formula: 'FCFE = NI − (1 − DR) × (FCInv − Dep) − (1 − DR) × WCInv', name: 'FCFE with a target debt ratio', where: 'Net income, less the equity-funded part of net fixed capital and working capital investment.' },
      { worked: { title: 'Worked example: Kestrel with a 40% target debt ratio', setup: 'Net income 120, FCInv 100, depreciation 60, WCInv 15.', steps: [
        'Net new fixed capital: `100 − 60 = 40`',
        'Equity-funded share: `1 − 0.40 = 0.60`',
        '`FCFE = 120 − 0.60 × 40 − 0.60 × 15 = 120 − 24 − 9 = **87.0**`',
        'Cross-check: borrowing at target is `0.40 × (40 + 15) = 22`, and `120 + 60 − 100 − 15 + 22 = 87.0`'
      ], answer: 'At target, FCFE would be 87.0. The actual figure was 85.0, because Kestrel borrowed 20 this year, not 22.' } },
      { p: 'The actual borrowing was `20 ÷ 55 = 36.4%` of net investment. For a past year, use the real net borrowing. For a forecast, use the target ratio, since one year’s borrowing is a noisy guide to the next.' },
      { trap: 'In this formula depreciation is not added back separately. It is already inside `FCInv − Dep`. Adding it again is a common slip, and one wrong option will be built on it.' },
      { key: 'With a steady debt mix, FCFE is net income less the equity-funded share, `1 − DR`, of net fixed capital and working capital investment.' }
    ] },

    { id: 'awkward-items', h: 'Noncash items, deferred tax, asset sales and preferred stock', los: [2, 3], blocks: [
      { p: 'Kestrel is tidy: depreciation is its only noncash item. Real statements hold more. The rule is the same for every item: if it changed net income but moved no operating cash, reverse it. Losses and expenses are added back; gains are subtracted.' },
      { table: { caption: 'Common noncash items and what to do with them, starting from net income', head: ['Item', 'Adjustment', 'Why'], rows: [
        ['Depreciation and amortisation', 'Add', 'Expense without cash'],
        ['Impairment or write-down', 'Add', 'Expense without cash'],
        ['Restructuring charge not yet paid', 'Add', 'Expense now, cash later'],
        ['Reversal of a restructuring provision', 'Subtract', 'Income without cash'],
        ['Loss on sale of an asset', 'Add', 'Sale proceeds are counted in FCInv'],
        ['Gain on sale of an asset', 'Subtract', 'Sale proceeds are counted in FCInv'],
        ['Amortisation of a bond discount', 'Add', 'Interest expense above the cash coupon'],
        ['Amortisation of a bond premium', 'Subtract', 'Interest expense below the cash coupon'],
        ['Rise in a deferred tax liability', 'Add, if it will last', 'Tax expense above the tax paid'],
        ['Rise in a deferred tax asset', 'Subtract, if it will last', 'Tax paid above the tax expense']
      ] } },
      { h3: 'Three items that need judgement' },
      { p: '**Deferred tax.** When a deferred tax liability grows, the company paid less tax than it reported, so cash was higher than profit. For a growing company whose liability keeps rising year after year, add the increase back. But if the liability is expected to reverse soon, the saving is only a loan from the tax office. Then leave it out of the forecasts, because it will flow back out.' },
      { p: '**Restructuring.** A provision booked today is added back, but the cash for redundancies will go out in later years. Those payments belong in your forecasts. Do not treat the add-back as a gift.' },
      { p: '**Share-based pay.** Paying staff in shares uses no cash, so the expense is added back in CFO. It is still a real cost to owners, who end up with a smaller slice. If you add it back, count the dilution by using more shares, or treat the buybacks that offset it as a cost. A company with heavy share pay will look too rich in cash if you do neither.' },
      { h3: 'Sales of long-lived assets' },
      { p: 'Fixed capital investment is **net** of sale proceeds. The whole proceeds go into FCInv, so any gain or loss in net income must come out, or part of the cash would be counted twice.' },
      { formula: 'FCInv = Purchases of fixed assets − Proceeds from sales of fixed assets', name: 'Fixed capital investment, net of sales', where: 'From the balance sheet: `FCInv = Ending net PPE − Beginning net PPE + Dep − Gain on sale`, adding any impairment charge, since that also cut net PPE without cash.' },
      { h3: 'Preferred stock' },
      { p: 'Preferred shareholders supply capital, so FCFF is theirs too. If you start from net income **available to common**, add preferred dividends back in full. No tax adjustment is needed, because preferred dividends are not tax deductible. In WACC, preferred stock then gets its own weight and cost. For FCFE, preferred dividends come off, and money from newly issued preferred shares goes on.' },
      { formula: 'FCFF = NI to common + NCC + Int × (1 − Tax rate) + Preferred dividends − FCInv − WCInv', name: 'FCFF when there is preferred stock' },
      { formula: 'FCFE = FCFF − Int × (1 − Tax rate) + Net borrowing − Preferred dividends + Net new preferred stock', name: 'FCFE when there is preferred stock' },
      { worked: { title: 'Worked example: Orrin Foods, with everything at once', setup: 'Orrin (in $ millions, tax rate 25%) reports: depreciation 110, EBIT 230 after a 30 impairment and a 10 gain on sale, interest 30, tax expense 50 of which 8 is a rise in a deferred tax liability that will last, net income 150, preferred dividends 14. It bought equipment for 170 and sold some for 45. Working capital rose by 18. Net borrowing was 25. No preferred shares were issued.', steps: [
        'Net income check: `(230 − 30) × 0.75 = 150`. Available to common: `150 − 14 = 136`',
        'Noncash charges: `110 + 30 − 10 + 8 = 138`',
        'Fixed capital: `170 − 45 = 125`',
        'From net income to common: `FCFF = 136 + 138 + 30 × 0.75 + 14 − 125 − 18 = **167.5**`',
        'From EBIT: `230 × 0.75 + 138 − 125 − 18 = 172.5 − 5 = **167.5**`',
        'From EBITDA of `230 + 110 = 340`: `340 × 0.75 + 110 × 0.25 + (30 − 10 + 8) − 125 − 18 = **167.5**`',
        'CFO is `150 + 138 − 18 = 270`, so `270 + 22.5 − 125 = **167.5**`',
        '`FCFE = 167.5 − 22.5 + 25 − 14 = **156.0**`'
      ], answer: 'Four routes, one FCFF of 167.5. Common shareholders could have received 156.0.' } },
      { p: 'Look at the EBIT route again. Had you used the short formula with depreciation as the only noncash charge, you would have found `172.5 + 110 − 143 = 139.5` and missed 28 of cash. When a vignette lists odd items, they are there to be used.' },
      { p: 'Check Orrin’s fixed capital from its balance sheet. Net PPE went from 900 to 895. So `895 − 900 + 110 − 10 + 30 = 125`, the same as purchases less proceeds.' },
      { trap: 'Do not multiply preferred dividends by `1 − Tax rate`. Interest gets the tax adjustment; preferred dividends do not.' },
      { key: 'Reverse every noncash gain and charge, take sale proceeds through FCInv, add lasting deferred tax, and treat preferred shareholders as another group of capital providers.' }
    ] },

    { id: 'ifrs-gaap', h: 'IFRS and US GAAP: where interest sits in the cash flow statement', los: [2, 3], blocks: [
      { p: 'FCFF does not depend on accounting labels, but CFO does. If interest was never taken off CFO, adding it back would be wrong. So before you use a CFO formula, find out where the company put its interest.' },
      { table: { caption: 'Where cash flows are classified', head: ['Cash flow', 'US GAAP', 'IFRS (traditional choice)'], rows: [
        ['Interest paid', 'Operating', 'Operating or financing'],
        ['Interest received', 'Operating', 'Operating or investing'],
        ['Dividends received', 'Operating', 'Operating or investing'],
        ['Dividends paid', 'Financing', 'Operating or financing']
      ] } },
      { p: 'IFRS 18, which applies to financial years starting on or after 1 January 2027, removes most of this choice. Most non-financial companies will then show interest and dividends paid in financing, and interest and dividends received in investing. Older statements, and the companies in exam vignettes, can use either treatment, so read the statement.' },
      { p: 'If interest paid is in **financing**, CFO is higher by the full, pre-tax interest. But the tax saved by that interest still sits in CFO, because tax paid is an operating item. To reach FCFF, there is no interest to add; there is only the tax saving to take off.' },
      { formula: 'FCFF = CFO − Int × (Tax rate) − FCInv; FCFE = CFO − Int − FCInv + Net borrowing', name: 'When interest paid is classified as financing', vars: [['CFO', 'cash flow from operations before any interest payment']] },
      { worked: { title: 'Worked example: Kestrel’s accounts redrawn with interest in financing', setup: 'Everything is the same, but the 30 of interest moves to financing.', steps: [
        'New CFO: `165 + 30 = 195`',
        '`FCFF = 195 − 30 × 0.25 − 100 = 195 − 7.5 − 100 = **87.5**`',
        '`FCFE = 195 − 30 − 100 + 20 = **85.0**`',
        'The mistake: using the US GAAP formula would give `195 + 22.5 − 100 = 117.5`, too high by the whole 30 of interest'
      ], answer: 'Free cash flow is unchanged, as it must be: moving a line does not create cash.' } },
      { p: 'Dividends need the same care. If an IFRS company deducts dividends paid within CFO, add them back before you start. They are a use of free cash flow, not a cost. For Kestrel, CFO would show `165 − 48 = 117`, and adding 48 gets you back to 165.' },
      { tip: 'The formulas that start from net income, EBIT or EBITDA are not affected by the classification at all. If you are unsure where interest went, use one of them.' },
      { key: 'US GAAP deducts interest in CFO, so add it back after tax; if an IFRS company puts interest in financing, subtract only the interest tax saving from CFO.' }
    ] },

    { id: 'payouts-leverage', h: 'Dividends, buybacks, share issues and leverage', los: [5], blocks: [
      { p: 'Which decisions change free cash flow, and which only decide who gets it? Free cash flow is measured **before** payments to shareholders. So dividends, share repurchases and share issues are uses of the cash, not causes of it.' },
      { p: 'If Kestrel had paid a dividend of 60, not 48, its FCFF would still be 87.5 and its FCFE 85.0. The rise in cash would have been 0, not 12. If it had cancelled the 25 of buybacks, cash would have risen by 37. The total to be split never moved.' },
      { p: 'A share issue brings money in from shareholders. It does not add to FCFE, because it is not cash that the business made for them. It appears in the uses formula with a minus sign.' },
      { h3: 'Debt is different for FCFE' },
      { p: 'Borrowing leaves FCFF alone, since FCFF is measured before any dealings with lenders. But it changes FCFE, and in two opposite steps. In the year the debt is raised, FCFE goes **up** by the amount borrowed. In every later year FCFE goes **down** by the after-tax interest, and down again when the debt is repaid.' },
      { worked: { title: 'Worked example: Kestrel borrows 100 to buy back shares', setup: 'At the end of this year Kestrel borrows an extra 100 at 6% and spends it on its own shares.', steps: [
        'FCFF this year: no change, 87.5',
        'FCFE this year: `85 + 100 = **185.0**`',
        'Uses of FCFE: `48 + (25 + 100) + 12 = 185`, so the extra went straight to shareholders',
        'FCFE next year is lower by the new after-tax interest: `100 × 6% × 0.75 = **4.5**`'
      ], answer: 'This year’s FCFE more than doubled, yet the business is no better. Growing 185.0 forward would badly overvalue the shares.' } },
      { table: { caption: 'Effect of financial decisions on free cash flow', head: ['Decision', 'FCFF', 'FCFE this year', 'FCFE in later years'], rows: [
        ['Pay a dividend', 'None', 'None', 'None'],
        ['Repurchase shares', 'None', 'None', 'None in total, higher per share'],
        ['Issue shares', 'None', 'None', 'None in total, lower per share'],
        ['Borrow more', 'None', 'Up by the amount borrowed', 'Down by after-tax interest'],
        ['Repay debt', 'None', 'Down by the amount repaid', 'Up by after-tax interest saved']
      ] } },
      { p: 'These are first-round effects. A payout so large that the company must give up good projects would cut future free cash flow. More debt also raises the risk of the shares, so `r` rises, and past some point the cost of possible distress harms the business itself. The change in value from leverage comes from those things and from tax, not from the one-off jump in FCFE.' },
      { trap: 'If a vignette says FCFE rose sharply because of a debt issue, do not use that year as the base for a growth model. Replace actual net borrowing with a sustainable amount first.' },
      { key: 'Dividends, buybacks and share issues do not change FCFF or FCFE; new debt lifts FCFE now and lowers it later, and leaves FCFF as it was.' }
    ] },

    { id: 'poor-proxies', h: 'Why net income and EBITDA are poor stand-ins for cash flow', los: [7], blocks: [
      { p: 'It is tempting to skip the adjustments and simply treat net income as FCFE, or EBITDA as FCFF. Both shortcuts leave out real cash flows, and the error is often large.' },
      { p: '**Net income** compared with FCFE misses four things: noncash charges, fixed capital investment, working capital investment and net borrowing. It would equal FCFE only if these happened to cancel out. For Kestrel, net income of 120 overstates FCFE of 85 by 41%.' },
      { p: '**EBITDA** compared with FCFF is worse. It is **before tax**, so it includes money that belongs to the government. It ignores the effect of depreciation on that tax. And it ignores both kinds of investment, as if machines never wore out. For Kestrel, EBITDA of 250 is nearly three times FCFF of 87.5.' },
      { fig: { type: 'bars', title: 'Kestrel this year: profit measures against real free cash flow ($ millions)', items: [['EBITDA', 250], ['EBIT', 190], ['Net income', 120], ['FCFF', 87.5], ['FCFE', 85]], dp: 1 } },
      { worked: { title: 'Worked example: same EBITDA, very different cash', setup: 'Swiftline Systems also has EBITDA of 250, depreciation of 60, a 25% tax rate and net income of 120. But it needs only 65 of fixed capital a year and no extra working capital. A colleague values both firms at 8 times EBITDA.', steps: [
        'Value at 8 times EBITDA, both firms: `8 × 250 = 2,000`',
        'Swiftline’s FCFF: `250 × 0.75 + 60 × 0.25 − 65 − 0 = **137.5**`',
        'Kestrel’s FCFF: 87.5',
        'FCFF as a share of the 2,000: Swiftline `137.5 ÷ 2,000 = 6.9%`, Kestrel `87.5 ÷ 2,000 = 4.4%`'
      ], answer: 'With the same EBITDA and the same net income, Swiftline makes 57% more cash. Profit measures cannot see the difference; free cash flow can.' } },
      { p: 'Profit measures still have a use. EBITDA in a multiple lets you compare similar companies quickly, as the next chapter shows. The point here is narrower: do not **discount** EBITDA or net income as if it were cash you could take home.' },
      { trap: 'A favourite statement on the exam is that EBITDA is a good proxy for FCFF because it adds back depreciation. It is false. Depreciation matters through the tax it saves, and EBITDA ignores tax, fixed capital and working capital.' },
      { key: 'Net income ignores noncash charges, investment and borrowing; EBITDA also ignores tax. Neither should be discounted in place of free cash flow.' }
    ] },

    { id: 'forecasting', h: 'Forecasting FCFF and FCFE', los: [4], blocks: [
      { p: 'Value depends on future cash flow, so today’s FCFF is only a starting point. There are two main ways to look ahead: grow the total, or forecast the parts.' },
      { h3: 'Method 1: apply a growth rate to today’s free cash flow' },
      { p: 'Take this year’s free cash flow and grow it at a constant rate, often one from the company’s history. It is quick. It is fair only if the past will repeat: if margins, tax, and the investment needed for each dollar of growth all stay as they were. For Kestrel at 6%, FCFF next year would be `87.5 × 1.06 = 92.75`.' },
      { p: 'Do not carry one growth rate over to another cash flow. FCFF, FCFE, net income and dividends grow at different rates whenever margins, leverage or payout change. A company that has been adding debt can show fast FCFE growth on flat FCFF.' },
      { h3: 'Method 2: forecast the components from sales' },
      { p: 'The better way starts with sales, because sales drive nearly everything else. It takes four assumptions: sales growth, the EBIT margin after tax, and how much fixed and working capital each extra dollar of sales needs.' },
      { formula: 'FCFF = Sales × EBIT margin × (1 − Tax rate) − (FCInv − Dep) − WCInv', name: 'Sales-driven FCFF', where: '`FCInv − Dep` and `WCInv` are each forecast as a fraction of the **increase** in sales.' },
      { p: 'Look at the shape of this. Profit depends on the **level** of sales, but net investment depends on the **change** in sales. Depreciation does not appear alone, because it is assumed to be spent on replacement. So in a year with no growth, net investment is zero and FCFF equals after-tax EBIT.' },
      { p: 'Kestrel’s ratios come from its statements. The EBIT margin is `190 ÷ 1,000 = 19%`. Sales rose by 40 (from 960), net fixed capital investment was 40 and working capital investment was 15. So each extra dollar of sales needed `40 ÷ 40 = 1.00` of fixed capital and `15 ÷ 40 = 0.375` of working capital. In real work, average several years, since one year can be odd.' },
      { worked: { title: 'Worked example: Kestrel’s FCFF next year with 6% sales growth', setup: 'Sales 1,000, EBIT margin 19%, tax 25%, investment of 1.00 and 0.375 per extra dollar of sales.', steps: [
        'Sales: `1,000 × 1.06 = 1,060`, an increase of 60',
        'EBIT: `1,060 × 19% = 201.4`. After tax: `201.4 × 0.75 = 151.05`',
        'Net fixed capital: `1.00 × 60 = 60`. Working capital: `0.375 × 60 = 22.5`',
        '`FCFF = 151.05 − 60 − 22.5 = **68.55**`'
      ], answer: 'FCFF falls from 87.5 to 68.55 even though the company grows. Growing faster than this year’s 4.2% takes more investment, which method 1 would have missed.' } },
      { fig: { type: 'line', title: 'Faster sales growth lowers Kestrel’s FCFF next year', x: 'Sales growth next year (%)', y: 'FCFF next year ($ millions)', yMin: 0, xTicks: [0, 2, 4, 6, 8, 10], series: [{ name: 'FCFF', pts: [[0, 142.5], [2, 117.85], [4, 93.2], [6, 68.55], [8, 43.9], [10, 19.25]] }], note: 'Each extra point of growth earns a little more after-tax profit but needs far more investment first.' } },
      { eg: 'A café that opens a second branch has less cash this year than one that stays put. Low free cash flow in a growing company is often a sign of investment, not of failure.' },
      { h3: 'The same idea for FCFE' },
      { p: 'For FCFE, forecast net income (often as a margin on sales) and use the target debt ratio for the funding of the net investment.' },
      { worked: { title: 'Worked example: Kestrel’s FCFE next year', setup: 'Use the 6% growth forecast. Debt of 500 costs 6%, so interest is 30. The target debt ratio is 40%.', steps: [
        'Net income: `(201.4 − 30) × 0.75 = 128.55`',
        'Net investment: `60 + 22.5 = 82.5`. Shareholders fund `0.60 × 82.5 = 49.5`',
        '`FCFE = 128.55 − 49.5 = **79.05**`',
        'Cross-check from FCFF: borrowing is `0.40 × 82.5 = 33`, and `68.55 − 22.5 + 33 = 79.05`'
      ], answer: 'FCFE is above FCFF next year because lenders put in more (33) than they take out after tax (22.5).' } },
      { trap: 'Investment ratios are applied to the increase in sales, not to total sales. Using `1.00 × 1,060` as fixed capital spending is a slip the vignette invites by listing the ratio next to the sales figure.' },
      { key: 'Growing last year’s total assumes nothing changes; forecasting from sales, margins and investment per extra dollar of sales shows that growth must be paid for.' }
    ] },

    { id: 'single-stage', h: 'The single-stage model', los: [9, 10], blocks: [
      { p: 'If free cash flow will grow at one constant rate for ever, the long sum of present values collapses to one fraction. You know it from the Gordon growth model; only the cash flow has changed.' },
      { formula: 'Firm value = FCFF_1 ÷ (WACC − g) = (FCFF_0 × (1 + g)) ÷ (WACC − g)', name: 'Single-stage FCFF model', vars: [['FCFF_0', 'FCFF this year'], ['FCFF_1', 'FCFF next year'], ['g', 'constant growth rate of FCFF, below WACC']] },
      { formula: 'Equity value = FCFE_1 ÷ (r − g) = (FCFE_0 × (1 + g)) ÷ (r − g)', name: 'Single-stage FCFE model', vars: [['FCFE_0', 'FCFE this year'], ['r', 'required return on equity'], ['g', 'constant growth rate of FCFE, below r']] },
      { p: 'The model suits a **mature company**: stable margins, stable leverage, growth no faster than the economy it sells into. A growth rate above long-run nominal growth in the economy cannot last, because the company would end up larger than the country.' },
      { worked: { title: 'Worked example: Kestrel by single-stage FCFF', setup: 'FCFF this year is 87.5. WACC is 9%, long-run growth 4%, the market value of debt is 500 and there are 80 million shares.', steps: [
        'Next year’s FCFF: `87.5 × 1.04 = 91.0`',
        'Firm value: `91.0 ÷ (0.09 − 0.04) = 1,820`',
        'Equity value: `1,820 − 500 = 1,320`',
        'Per share: `1,320 ÷ 80 = **$16.50**`'
      ], answer: 'On this simple view a Kestrel share is worth $16.50.' } },
      { worked: { title: 'Worked example: Kestrel by single-stage FCFE', setup: 'FCFE this year is 85.0, the required return on equity is 10.7%, growth is 4%.', steps: [
        'Next year’s FCFE: `85.0 × 1.04 = 88.4`',
        'Equity value: `88.4 ÷ (0.107 − 0.04) = 1,319.4`',
        'Per share: `1,319.4 ÷ 80 = **$16.49**`'
      ], answer: 'One cent away from the FCFF answer. No debt was subtracted.' } },
      { p: 'The two agree because the inputs fit together. At these values debt is `500 ÷ 1,820 = 27.5%` of the firm and equity 72.5%. With debt at 6% before tax, or 4.5% after, `WACC = 0.725 × 10.7% + 0.275 × 4.5% = 9.0%`. Net borrowing of 20 on opening debt of 480 also grows debt at 4.2%, close to the 4% growth in value. If your two answers are far apart, one of these links is broken.' },
      { p: 'What would a dividend model say? Kestrel’s dividend is `48 ÷ 80 = $0.60` a share, and `0.60 × 1.04 ÷ 0.067 = $9.31`. That is far lower, because the dividend is only 48 of the 85.0 that could be paid. The rest went on buybacks and into the bank, and the DDM did not see it.' },
      { h3: 'High inflation: use real cash flow with a real rate' },
      { p: 'In a country with high and unstable inflation, nominal growth and discount rates are hard to forecast. It is easier to work in **real** terms: real growth, and a required return without inflation in it. The formula keeps its shape.' },
      { formula: 'Equity value = (FCFE_0 × (1 + g_real)) ÷ (r_real − g_real)', name: 'Single-stage model in real terms', vars: [['g_real', 'growth after removing inflation'], ['r_real', 'required return after removing inflation, with a country risk premium if needed']] },
      { worked: { title: 'Worked example: a cement maker in a high-inflation country', setup: 'FCFE this year is 600 million in local currency. Real growth is 2% and the real required return is 8%. Inflation is 12%.', steps: [
        'Real terms: `600 × 1.02 ÷ (0.08 − 0.02) = **10,200**`',
        'Nominal required return: `1.08 × 1.12 − 1 = 20.96%`. Nominal growth: `1.02 × 1.12 − 1 = 14.24%`',
        'Nominal terms: `600 × 1.1424 ÷ (0.2096 − 0.1424) = 10,200`'
      ], answer: 'Both give 10,200 million. What you must never do is mix a real rate with nominal cash flow.' } },
      { trap: 'Check whether you were given this year’s cash flow or next year’s. If the vignette says "FCFF is expected to be 91 next year", do not multiply by `1 + g` again.' },
      { key: 'The single-stage model divides next year’s free cash flow by the discount rate less growth; it fits only a mature company with growth at or below that of the economy.' }
    ] },

    { id: 'nonoperating', h: 'Nonoperating assets and the step from firm to share', los: [10], blocks: [
      { p: 'FCFF measures cash from **operations**. Some companies also own things the operations do not need: spare cash, shares in other firms, empty land. Their value is not in the forecast, so it must be added on its own.' },
      { formula: 'Firm value = Value of operating assets + Value of nonoperating assets', name: 'Firm value with nonoperating assets', where: 'Value of operating assets is the present value of FCFF.' },
      { list: [
        '**Excess cash and marketable securities.** Use market value. Keep back the cash the business needs to run day to day.',
        '**Stakes in other companies.** Use market value, or your own estimate if the stake is not listed.',
        '**Idle land or surplus buildings.** Use what they would sell for, after tax.',
        '**Pension plan.** A surplus can be added; an underfunded plan is like debt, so subtract the shortfall.'
      ] },
      { worked: { title: 'Worked example: Kestrel’s spare cash and spare land', setup: 'Kestrel has 62 of cash, of which operations need 20. It also owns an unused site worth 28 after tax. Its single-stage operating value is 1,820.', steps: [
        'Excess cash: `62 − 20 = 42`',
        'Nonoperating assets: `42 + 28 = 70`',
        'Firm value: `1,820 + 70 = 1,890`',
        'Equity: `1,890 − 500 = 1,390`. Per share: `1,390 ÷ 80 = **$17.38**`'
      ], answer: 'The spare assets add `70 ÷ 80 = $0.875`, or about 88 cents, a share.' } },
      { p: 'Be consistent. If you add excess cash separately, the interest it earns must not be in your FCFF or FCFE as well. The same holds for dividends received from a stake you value on its own.' },
      { p: 'The order never changes: value of operations, plus nonoperating assets, less debt at market value, less preferred stock, divided by shares. If staff hold many options, use a diluted share count.' },
      { trap: 'Debt comes off at **market** value. If only book value is given, use it and note that you did so, but when a vignette gives both, the book figure is there as bait.' },
      { key: 'Present value of FCFF covers operations only; add excess cash and other spare assets, then subtract debt and preferred stock before dividing by shares.' }
    ] },

    { id: 'two-stage', h: 'Two-stage models: three ways to fill the first stage', los: [9, 10], blocks: [
      { p: 'Few companies grow at one rate for ever. A **two-stage model** forecasts free cash flow year by year for a first stage of n years, then assumes stable growth after that. The value of everything after year n is squeezed into one number at year n, the **terminal value (TV)**.' },
      { formula: 'Firm value = Σ_(t=1)^n FCFF_t ÷ (1 + WACC)^t + TV_n ÷ (1 + WACC)^n; TV_n = FCFF_(n+1) ÷ (WACC − g)', name: 'Two-stage FCFF model', vars: [['n', 'last year of the first stage'], ['TV_n', 'value at year n of all later cash flows'], ['g', 'stable growth rate after year n']], where: 'For the FCFE version, use FCFE and `r`; the answer is equity value.' },
      { h3: 'Version 1: free cash flow itself grows at a fixed rate' },
      { p: 'The simplest first stage has free cash flow growing at one high rate, then dropping to the stable rate.' },
      { worked: { title: 'Worked example: Ardent Robotics, FCFF growing 12% for four years, then 4%', setup: 'FCFF this year is $120 million. WACC is 9%. Debt is worth 640 and there are 100 million shares. Figures here and below are shown rounded but carried forward unrounded.', steps: [
        'FCFF for years 1 to 4: `120 × 1.12 = 134.40`, then `150.53`, `168.59` and `188.82`',
        'Present values at 9%: `123.30`, `126.70`, `130.18` and `133.77`. Sum: `513.95`',
        'Year 5 FCFF: `188.82 × 1.04 = 196.38`',
        'Terminal value at year 4: `196.38 ÷ (0.09 − 0.04) = 3,927.5`',
        'Present value of it: `3,927.5 ÷ 1.09⁴ = 2,782.3`',
        'Firm value: `513.95 + 2,782.3 = 3,296.3`',
        'Per share: `(3,296.3 − 640) ÷ 100 = **$26.56**`'
      ], answer: 'Of the firm value, 84% sits in the terminal value. That is normal, and it is why the stable growth rate deserves so much care.' } },
      { fig: { type: 'timeline', title: 'Ardent’s cash flows: four forecasts and one terminal value ($ millions)', from: 0, to: 4, unit: 'Year', flows: [[1, '134.4', 'FCFF'], [2, '150.5', 'FCFF'], [3, '168.6', 'FCFF'], [4, '4,116.3', 'FCFF + TV']], note: 'Year 4 holds that year’s cash flow of 188.8 plus the terminal value (TV) of 3,927.5.' } },
      { trap: 'The terminal value stands at year n, not year `n + 1`. It uses the year `n + 1` cash flow, but it is discounted n years. For Ardent that is four years, not five.' },
      { h3: 'Version 2: constant sales growth, with a net income margin' },
      { p: 'Here the first-stage growth rate belongs to **sales**. Net income is a fixed margin on sales, and FCFE comes from the target debt ratio formula. When growth drops in stage two, investment drops too, so FCFE jumps. You must rebuild FCFE for the first stable year.' },
      { worked: { title: 'Worked example: Nerissa Medical, FCFE driven by a net income margin', setup: 'Sales are $400 million and grow 15% a year for three years, then 5% for ever. The net income margin is 12%. Each extra dollar of sales needs 0.50 of net fixed capital and 0.20 of working capital. The debt ratio is 30%, `r` is 11%, and there are 30 million shares.', steps: [
        'Shareholders fund `0.70 × (0.50 + 0.20) = 0.49` of each extra dollar of sales',
        'Year 1: sales 460, net income `460 × 12% = 55.20`, equity funding `0.49 × 60 = 29.40`, FCFE `25.80`',
        'Year 2: sales 529, net income 63.48, equity funding `0.49 × 69 = 33.81`, FCFE `29.67`',
        'Year 3: sales 608.35, net income 73.00, equity funding `0.49 × 79.35 = 38.88`, FCFE `34.12`',
        'Year 4, growth 5%: sales 638.77, net income 76.65, equity funding `0.49 × 30.418 = 14.90`, FCFE `**61.75**` (61.7475 before rounding)',
        'Terminal value at year 3: `61.7475 ÷ (0.11 − 0.05) = 1,029.13`',
        'Present values: `25.80 ÷ 1.11 = 23.24`; `29.67 ÷ 1.11² = 24.08`; `(34.12 + 1,029.13) ÷ 1.11³ = 777.44`',
        'Equity value: `23.24 + 24.08 + 777.44 = 824.76`. Per share: `824.76 ÷ 30 = **$27.49**`'
      ], answer: 'FCFE jumps from 34.12 to 61.75 in year 4, although sales grow only 5%, because the company stops paying for rapid expansion.' } },
      { trap: 'If you simply grew year 3 FCFE by 5%, you would get 35.83, a terminal value of 597.1 and only $16.96 a share, 38% too low. When growth changes, recompute investment in the first year of the new stage.' },
      { h3: 'Version 3: growth that falls through the first stage' },
      { p: 'Growth seldom drops off a cliff. New rivals arrive and markets fill up, so a slide from high to stable growth is often more realistic. The method is the same, with a different growth rate each year. A table keeps it tidy.' },
      { table: { caption: 'Corvane Software: FCFF with declining growth ($ millions; EBIT margin 20%, tax 25%, investment 0.70 per extra dollar of sales, WACC 10%)', head: ['', 'Now', 'Year 1', 'Year 2', 'Year 3', 'Year 4'], rows: [
        ['Sales growth', '', '13%', '10%', '7%', '4%'],
        ['Sales', '800.0', '904.0', '994.4', '1,064.0', '1,106.6'],
        ['EBIT', '', '180.80', '198.88', '212.80', '221.31'],
        ['EBIT after tax', '', '135.60', '149.16', '159.60', '165.99'],
        ['Increase in sales', '', '104.0', '90.4', '69.6', '42.6'],
        ['Net investment (0.60 fixed, 0.10 working)', '', '72.80', '63.28', '48.73', '29.79'],
        ['**FCFF**', '', '**62.80**', '**85.88**', '**110.88**', '**136.19**'],
        ['Present value at 10%', '', '57.09', '70.98', '83.30', '93.02']
      ] } },
      { worked: { title: 'Worked example: finishing Corvane', setup: 'Growth stays at 4% after year 4. Debt is worth 150 and there are 60 million shares. Unrounded figures are carried forward.', steps: [
        'Sum of the four present values: `57.09 + 70.98 + 83.30 + 93.02 = 304.39`',
        'Terminal value at year 4: `136.19 × 1.04 ÷ (0.10 − 0.04) = 2,360.7`',
        'Present value: `2,360.7 ÷ 1.10⁴ = 1,612.4`',
        'Firm value: `304.39 + 1,612.4 = 1,916.8`',
        'Per share: `(1,916.8 − 150) ÷ 60 = **$29.45**`'
      ], answer: 'Year 4 already grows at the stable 4%, so its FCFF can simply be grown by 4%. No rebuild is needed.' } },
      { p: 'Vignettes sometimes give everything **per share**: earnings per share, net fixed capital investment per share, working capital investment per share. Nothing changes. Use the target debt ratio formula on per share figures and you get FCFE per share, and then value per share directly.' },
      { key: 'Forecast stage one year by year, by growing the cash flow or by building it from sales, then value everything after it at year n; rebuild investment whenever the growth rate changes.' }
    ] },

    { id: 'terminal-value', h: 'Terminal value: growth formula or multiple', los: [11], blocks: [
      { p: 'The terminal value usually makes up most of the answer. There are two common ways to find it, and using one to check the other is good practice.' },
      { list: [
        '**Constant growth formula.** Next year’s free cash flow divided by the discount rate less the stable growth rate, as in the last section.',
        '**Multiple of a fundamental.** A price or enterprise value multiple applied to the forecast year n figure, such as a P/E applied to earnings or an EV/EBITDA applied to EBITDA.'
      ] },
      { formula: 'TV_n = Justified trailing multiple × Fundamental_n; TV_n = Justified leading multiple × Fundamental_(n+1)', name: 'Terminal value from a multiple', vars: [['Fundamental', 'the figure the multiple is based on, such as earnings or EBITDA']], where: 'A trailing multiple goes with year n; a leading multiple goes with year `n + 1`.' },
      { worked: { title: 'Worked example: Nerissa’s terminal value from a P/E', setup: 'Mature medical device makers trade at 14 times trailing earnings. Nerissa’s year 3 net income is forecast at 73.00.', steps: [
        'Terminal value at year 3: `14 × 73.00 = **1,022**`',
        'The growth formula gave 1,029.1, which is a trailing P/E of `1,029.1 ÷ 73.00 = 14.1`',
        'Value with the multiple: `23.24 + 24.08 + (34.12 + 1,022) ÷ 1.11³ = 819.6`, or `819.6 ÷ 30 = **$27.32**` a share'
      ], answer: 'The two methods are 17 cents apart, which supports both. A big gap would tell you to look again at the growth rate or at the multiple.' } },
      { p: 'Match the multiple with the claim. P/E is a multiple of **equity** value, so it gives a terminal value for an FCFE model. EV/EBITDA is a multiple of **firm** value, so it belongs in an FCFF model, and debt still has to come off at the end.' },
      { p: 'Also match the multiple with the date. At year n the company will be mature. Using today’s multiple for a fast grower assumes that investors at year n will pay up for growth that has already happened.' },
      { h3: 'When the discount rate changes between stages' },
      { p: 'A young company is riskier than the mature one it becomes, so a vignette may give a higher rate for stage one. Use the stable rate inside the terminal value formula. Then bring that value back to today at the first-stage rate, since those are the years it travels through.' },
      { worked: { title: 'Worked example: two discount rates', setup: 'FCFE will be 10, 12 and 14 in years 1 to 3, then grow at 4%. The required return is 13% for three years and 10% after that.', steps: [
        'Terminal value at the stable rate: `14 × 1.04 ÷ (0.10 − 0.04) = 242.67`',
        'Discount all of it at 13%: `10 ÷ 1.13 = 8.85`; `12 ÷ 1.13² = 9.40`; `(14 + 242.67) ÷ 1.13³ = 177.88`',
        'Equity value: `8.85 + 9.40 + 177.88 = **196.13**`'
      ], answer: 'The 10% applies only to cash flows after year 3. Bringing the terminal value back at 10% would overstate its present value, 182.3 against 168.2.' } },
      { eg: 'The terminal value is like the resale price in a plan to buy a house, live in it for five years and sell. You can work out what the next owner should pay from its future rents, or look at what similar houses sell for. Sensible people do both.' },
      { trap: 'A P/E terminal value inside an FCFF model mixes equity value with firm value. Watch for this pairing in the answer choices.' },
      { key: 'Find terminal value with the growth formula or a mature-company multiple matched to the right claim and year, and discount it for n years.' }
    ] },

    { id: 'three-stage', h: 'Three-stage models', los: [9, 10], blocks: [
      { p: 'A **three-stage model** adds a middle phase. Growth is high at first, then fades over several years, then settles. It suits a company in the early, rapid part of its life, where you can see both a boom and a slow landing ahead.' },
      { list: [
        '**Stage 1, growth.** High growth at a steady rate, often with low or negative free cash flow because investment is heavy.',
        '**Stage 2, transition.** Growth falls towards the stable rate, often by the same amount each year. Investment needs ease and margins may narrow.',
        '**Stage 3, mature.** Stable growth for ever, valued with the constant growth formula.'
      ] },
      { worked: { title: 'Worked example: Zephyr Storage by three-stage FCFE', setup: 'FCFE this year is $50 million. It grows 20% a year for three years, then 16%, 12% and 8%, then 4% for ever. The required return is 11% and there are 40 million shares.', steps: [
        'Stage 1 FCFE: `50 × 1.20 = 60.00`, then `72.00` and `86.40`',
        'Stage 2 FCFE: `86.40 × 1.16 = 100.22`, `100.22 × 1.12 = 112.25`, `112.25 × 1.08 = 121.23`',
        'Present values at 11%: `54.05 + 58.44 + 63.17 + 66.02 + 66.62 + 64.82 = 373.12`',
        'Terminal value at year 6: `121.23 × 1.04 ÷ (0.11 − 0.04) = 1,801.1`',
        'Present value: `1,801.1 ÷ 1.11⁶ = 962.97`',
        'Equity value: `373.12 + 962.97 = 1,336.1`. Per share: `1,336.1 ÷ 40 = **$33.40**`'
      ], answer: 'Six forecast years, one terminal value, and no debt to subtract because this is FCFE.' } },
      { fig: { type: 'line', title: 'Growth paths behind the three models', x: 'Year', y: 'Growth in free cash flow (%)', yMin: 0, xTicks: [1, 2, 3, 4, 5, 6, 7, 8], series: [
        { name: 'Single-stage (4%)', pts: [[1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4]], dash: true },
        { name: 'Two-stage (Ardent)', pts: [[1, 12], [2, 12], [3, 12], [4, 12], [5, 4], [6, 4], [7, 4], [8, 4]] },
        { name: 'Three-stage (Zephyr)', pts: [[1, 20], [2, 20], [3, 20], [4, 16], [5, 12], [6, 8], [7, 4], [8, 4]] }
      ] } },
      { p: 'The middle stage matters. If Zephyr’s growth fell from 20% straight to 4% after year 3, the terminal value at year 3 would be `86.40 × 1.04 ÷ 0.07 = 1,283.7`, and the value would be `175.67 + 1,283.7 ÷ 1.11³ = 1,114.3`. That is 17% less. Skipping the fade is a quiet way to undervalue a growing company.' },
      { p: 'A three-stage model can also be built from sales, as we did for Corvane, with growth, margins and investment ratios all changing by stage. That is more work and more believable. The H-model from the previous chapter is a shortcut for a straight-line fade, and it works with free cash flow as it does with dividends.' },
      { trap: 'Count the years with care. Stage 2 lasting three years after a three-year stage 1 ends at year 6, so the terminal value is discounted six years.' },
      { key: 'A three-stage model has high growth, a fade and a stable phase; list each year’s cash flow, value the stable phase at the end of the fade, and discount everything back.' }
    ] },

    { id: 'kestrel-full', h: 'Kestrel again: a full valuation and its weak spots', los: [8, 10, 12], blocks: [
      { p: 'The single-stage model gave Kestrel a value of $16.50 before spare assets. Now do it properly. Sales grow 6%, 5% and 4%, then 4% for ever. The margin and the investment ratios stay as they were.' },
      { table: { caption: 'Kestrel Pumps: FCFF forecast ($ millions, rounded for display)', head: ['', 'Year 1', 'Year 2', 'Year 3', 'Year 4 (stable)'], rows: [
        ['Sales growth', '6%', '5%', '4%', '4%'],
        ['Sales', '1,060.0', '1,113.0', '1,157.5', '1,203.8'],
        ['EBIT after tax', '151.05', '158.60', '164.95', '171.54'],
        ['Net fixed capital investment', '60.00', '53.00', '44.52', '46.30'],
        ['Working capital investment', '22.50', '19.88', '16.70', '17.36'],
        ['**FCFF**', '**68.55**', '**85.73**', '**103.73**', '**107.88**']
      ] } },
      { worked: { title: 'Worked example: Kestrel’s value per share', setup: 'WACC 9%, nonoperating assets 70, debt 500, 80 million shares.', steps: [
        'Present values of years 1 to 3: `62.89 + 72.16 + 80.10 = 215.14`, using unrounded figures',
        'Terminal value at year 3: `107.88 ÷ (0.09 − 0.04) = 2,157.6`. Present value: `2,157.6 ÷ 1.09³ = 1,666.1`',
        'Operating value: `215.14 + 1,666.1 = 1,881.2`',
        'Equity: `1,881.2 + 70 − 500 = 1,451.2`',
        'Per share: `1,451.2 ÷ 80 = **$18.14**`'
      ], answer: 'Of the $18.14, `70 ÷ 80 = $0.875` comes from spare cash and land and the rest from pumps.' } },
      { h3: 'Sensitivity analysis: which inputs matter?' },
      { p: 'A single figure looks more certain than it is. **Sensitivity analysis** changes one or two inputs at a time and records what happens to the value. It answers two questions: how wide is the honest range, and which assumption deserves the most research?' },
      { p: 'Errors come from two places. The first is the **base-year cash flow**: if this year’s FCFF was unusual, every later year is wrong by the same proportion. The second is the **forecast**: growth, margins, investment needs and the discount rate.' },
      { table: { caption: 'Single-stage value per share for Kestrel (FCFF of 87.5, before spare assets)', head: ['WACC', '`g = 3.5%`', '`g = 4.0%`', '`g = 4.5%`'], rows: [
        ['8.5%', '$16.39', '$19.03', '$22.32'],
        ['9.0%', '$14.33', '**$16.50**', '$19.15'],
        ['9.5%', '$12.62', '$14.43', '$16.61']
      ] } },
      { p: 'Half a point on WACC and half a point on growth take the value from $12.62 to $22.32. The formula divides by `WACC − g`, only 5%, so small changes in either input move the answer a lot. The closer the two are, the less you should trust the result.' },
      { p: 'Now repeat the test on the full forecast, changing one input at a time from the base of $18.14.' },
      { table: { caption: 'Full model: value per share when one input changes (spreads from unrounded values)', head: ['Input and change', 'Low value', 'High value', 'Spread'], rows: [
        ['WACC, 9.5% or 8.5%', '$15.96', '$20.80', '$4.84'],
        ['EBIT margin, 18% or 20%', '$16.13', '$20.15', '$4.01'],
        ['Fixed capital per extra dollar of sales, 1.10 or 0.90', '$17.08', '$19.20', '$2.12'],
        ['Stable growth after year 3, 3.5% or 4.5%', '$17.50', '$18.92', '$1.43'],
        ['Growth in years 1 to 3, one point lower or higher', '$17.93', '$18.35', '$0.42']
      ] } },
      { fig: { type: 'bars', title: 'Spread in Kestrel’s value per share from each input', unit: '$', dp: 2, items: [['WACC, half a point either way', 4.84], ['EBIT margin, one point either way', 4.01], ['Fixed capital per dollar of growth', 2.12], ['Stable growth, half a point either way', 1.43], ['Growth in years 1 to 3', 0.42]] } },
      { p: 'Compare stable growth in the two tables. In the simple model, half a point either way moves the value by $4.82. In the full model it moves it by only $1.43. The simple model treats growth as free. The full model charges for it: each extra dollar of sales earns `0.19 × 0.75 = 0.1425` a year after tax and costs 1.375, a return of 10.4%. With WACC at 9%, extra growth adds only a little value.' },
      { tip: 'If a vignette asks which input the value is **most sensitive** to, compare the spread between the high and low values, not the highest single value.' },
      { h3: 'The verdict' },
      { p: 'Compare the estimate with the price. If value is above price, the share looks **undervalued**; if below, **overvalued**; if close, **fairly valued**. Kestrel trades at $14.80, so the estimate is `18.14 ÷ 14.80 − 1 = 22.6%` higher. It looks undervalued.' },
      { p: 'How firm is that? Every single change in the table still leaves the value above $14.80. But two bad surprises together, a margin of 18% and a WACC of 9.5%, give $14.14, which is below the price. You can also turn the question round: with everything else at base, the price is right if the margin is 17.3% instead of 19%. Then ask whether you have reason to know better than the market.' },
      { trap: 'Do not call a share mispriced because of a difference of a few per cent. If the price lies inside the range that small, reasonable changes in inputs produce, the fair conclusion is fairly valued.' },
      { key: 'Test the value against WACC, growth, margins and investment needs; call a share undervalued only if the gap to the price survives reasonable changes.' }
    ] },

    { id: 'choosing', h: 'Choosing the right model, and a word on ESG', los: [0, 9, 12], blocks: [
      { p: 'Exam questions often ask for a choice with a reason. Take three decisions in order: which cash flow, how many stages, and how to end the forecast.' },
      { fig: { type: 'flow', title: 'Three decisions that lead to a model', steps: [['Dividends or free cash flow?', 'Free cash flow if payout is absent or odd, or control matters'], ['FCFF or FCFE?', 'FCFE if leverage is steady, otherwise FCFF'], ['How many stages?', 'As many as the growth story needs'], ['Which terminal value?', 'Growth formula, checked with a multiple']] } },
      { table: { caption: 'Matching the number of stages to the company', head: ['Company', 'Model', 'Reason'], rows: [
        ['Water utility growing with the economy', 'Single-stage', 'Growth already at its long-run rate'],
        ['Maker with a patent that ends in five years', 'Two-stage, sudden drop', 'High growth with a known end date'],
        ['Good business facing new rivals', 'Two-stage, declining growth', 'Growth fades step by step from today'],
        ['Young company in a new industry', 'Three-stage', 'Years of fast growth, then a fade, then maturity'],
        ['Cyclical maker at the bottom of a slump', 'Two-stage or three-stage from normal levels', 'This year’s cash flow is no base for growth']
      ] } },
      { p: 'Negative free cash flow today is not a bar to the method. A young firm that invests more than it earns has negative cash flow for some years. Forecast far enough ahead to reach positive, stable cash flow, and use FCFF if FCFE stays negative for longer. What you cannot do is put a negative starting figure into a constant growth formula.' },
      { h3: 'ESG considerations' },
      { p: 'Environmental, social and governance matters enter a free cash flow model through the same doors as everything else: sales, margins, investment, asset lives, or the discount rate. Put a specific cost with a date into the **cash flows**. Use the **discount rate** only for a risk you cannot pin down, such as weak governance. The ESG chapter in corporate finance works through a longer case.' },
      { worked: { title: 'Worked example: a clean-water rule at Kestrel', setup: 'New rules require Kestrel to spend 30 on treatment equipment in each of the next two years. Running it costs 2.25 after tax in year 1, growing 4% a year. Ignore the tax relief from depreciating the equipment, to keep it simple.', steps: [
        'Present value of the equipment: `30 ÷ 1.09 + 30 ÷ 1.09² = 52.8`',
        'Present value of running costs: `2.25 ÷ (0.09 − 0.04) = 45.0`',
        'Total per share: `(52.8 + 45.0) ÷ 80 = $1.22`',
        'Adjusted value: `18.14 − 1.22 = **$16.92**`'
      ], answer: 'Kestrel still looks undervalued at $14.80, but the cushion is more than a third smaller.' } },
      { trap: 'Count a risk once. If the cost of a carbon or water rule is already in the cash flows, raising WACC for the same rule penalises the company twice.' },
      { key: 'Choose the cash flow from payout and leverage, the stages from the growth story, and put ESG costs in the cash flows once.' }
    ] }
  ],
  recap: [
    'FCFF is cash for all capital providers and is discounted at WACC; FCFE is cash for common shareholders and is discounted at the required return on equity.',
    'Prefer FCFE when leverage is stable; prefer FCFF when leverage is changing or FCFE is negative.',
    'FCFE takes a control perspective, because it values cash that could be paid; a DDM takes a minority perspective, because it values cash that is paid.',
    'From net income, add noncash charges and after-tax interest and subtract fixed and working capital investment to reach FCFF.',
    'From EBITDA, add only the depreciation tax shield, not all of depreciation.',
    'FCFE is FCFF less after-tax interest plus net borrowing, less preferred dividends if there are any.',
    'Working capital investment leaves out cash and short-term debt; fixed capital investment is net of sale proceeds.',
    'If interest paid is classified in financing, CFO never bore it, so subtract only the interest tax saving to reach FCFF.',
    'Dividends, buybacks and share issues change neither FCFF nor FCFE; new debt raises FCFE today and lowers it later.',
    'Net income and EBITDA leave out investment, and EBITDA leaves out tax, so neither should be discounted as cash flow.',
    'Forecast from sales, and tie net investment to the increase in sales, because growth has to be paid for.',
    'The terminal value sits at year n and is discounted n years; rebuild investment in the first stable year if growth has changed.',
    'Match equity multiples such as P/E with FCFE, and firm multiples such as EV/EBITDA with FCFF.',
    'Judge a share undervalued only if value exceeds price by more than reasonable changes in WACC, growth and margins can explain.'
  ],
  formulas: [
    ['FCFF from net income', 'FCFF = NI + NCC + Int × (1 − Tax rate) − FCInv − WCInv'],
    ['FCFF from CFO (interest in operating)', 'FCFF = CFO + Int × (1 − Tax rate) − FCInv'],
    ['FCFF from CFO (interest in financing)', 'FCFF = CFO − Int × (Tax rate) − FCInv'],
    ['FCFF from EBIT', 'FCFF = EBIT × (1 − Tax rate) + Dep − FCInv − WCInv'],
    ['FCFF from EBITDA', 'FCFF = EBITDA × (1 − Tax rate) + Dep × (Tax rate) − FCInv − WCInv'],
    ['FCFF with preferred stock', 'FCFF = NI to common + NCC + Int × (1 − Tax rate) + Preferred dividends − FCInv − WCInv'],
    ['FCFE from FCFF', 'FCFE = FCFF − Int × (1 − Tax rate) + Net borrowing'],
    ['FCFE from net income', 'FCFE = NI + NCC − FCInv − WCInv + Net borrowing'],
    ['FCFE from CFO', 'FCFE = CFO − FCInv + Net borrowing'],
    ['FCFE with preferred stock', 'FCFE = FCFF − Int × (1 − Tax rate) + Net borrowing − Preferred dividends + Net new preferred stock'],
    ['FCFE with a target debt ratio', 'FCFE = NI − (1 − DR) × (FCInv − Dep) − (1 − DR) × WCInv'],
    ['Uses of FCFE', 'FCFE = Dividends + Share repurchases − Share issues + Increase in cash'],
    ['Sales-driven FCFF', 'FCFF = Sales × EBIT margin × (1 − Tax rate) − (FCInv − Dep) − WCInv'],
    ['Single-stage FCFF', 'Firm value = FCFF_1 ÷ (WACC − g)'],
    ['Single-stage FCFE', 'Equity value = FCFE_1 ÷ (r − g)'],
    ['Single-stage in real terms', 'Equity value = (FCFE_0 × (1 + g_real)) ÷ (r_real − g_real)'],
    ['Two-stage FCFF', 'Firm value = Σ_(t=1)^n FCFF_t ÷ (1 + WACC)^t + TV_n ÷ (1 + WACC)^n; TV_n = FCFF_(n+1) ÷ (WACC − g)'],
    ['Nonoperating assets', 'Firm value = Value of operating assets + Value of nonoperating assets'],
    ['Firm to equity', 'Equity value = Firm value − Market value of debt']
  ],
  glossary: [
    ['Free cash flow to the firm (FCFF)', 'Cash left for all capital providers after operating costs, taxes and investment.'],
    ['Free cash flow to equity (FCFE)', 'Cash left for common shareholders after lenders and preferred shareholders have been dealt with.'],
    ['Noncash charges (NCC)', 'Net expenses that lowered profit without using cash, such as depreciation.'],
    ['Investment in fixed capital (FCInv)', 'Purchases of long-lived assets less proceeds from selling them.'],
    ['Investment in working capital (WCInv)', 'The rise in operating current assets less the rise in operating current liabilities, leaving out cash and short-term debt.'],
    ['Net borrowing', 'New debt issued less debt repaid.'],
    ['NOPAT', 'Net operating profit after tax: EBIT taxed as if there were no debt.'],
    ['Depreciation tax shield', 'The tax saved because depreciation is deductible: depreciation times the tax rate.'],
    ['Target debt ratio (DR)', 'The share of new investment that the company plans to fund with debt.'],
    ['Control perspective', 'Valuing shares as someone who can decide how the company’s cash is used.'],
    ['Minority perspective', 'Valuing shares as someone who takes the dividend policy as given.'],
    ['Sales-driven forecast', 'A forecast in which profit, fixed capital and working capital are all tied to sales.'],
    ['Stable growth rate', 'A growth rate that a company can keep up for ever, no higher than long-run growth in its economy.'],
    ['Terminal value', 'The value at the end of the forecast period of all later cash flows.'],
    ['Transition stage', 'The years in which growth fades from a high rate to the stable rate.'],
    ['Nonoperating assets', 'Assets the business does not need for its operations, such as excess cash, valued on their own.'],
    ['Sensitivity analysis', 'Changing one or two inputs at a time to see how far the value moves.']
  ],
  checks: [
    ['750+250', '1,000'], ['250-60', '190'], ['(190-30)*.75', '120'], ['120+60-12-10+5+2', '165'], ['165-100-53', '12'], ['390+120-48-25', '437'], ['62+132+110+740', '1,044'],
    ['85+22+65+435+437', '1,044'], ['740-700+60', '100'], ['30*.25', '7.5'], ['30*.75', '22.5'], ['12+10-5-2', '15'], ['120+60+22.5-100-15', '87.5'], ['190*.75', '142.5'], ['250*.75', '187.5'],
    ['60*.25', '15'], ['60*.75', '45'], ['48+25-0+12', '85.0'], ['65-60+435-420', '20'], ['48+25', '73'], ['120-.6*40-.6*15', '87.0'], ['.4*55', '22'], ['20/55*100', '36.4'], ['(230-30)*.75', '150'],
    ['150-14', '136'], ['110+30-10+8', '138'], ['170-45', '125'], ['150+138+22.5-125-18', '167.5'], ['230*.75', '172.5'], ['340*.75+110*.25+28-143', '167.5'], ['150+138-18', '270'],
    ['270-125+25-14', '156.0'], ['172.5+110-143', '139.5'], ['895-900+110-10+30', '125'], ['900+170-110-35-30', '895'], ['165+30', '195'], ['195+22.5-100', '117.5'], ['165-48', '117'], ['12+25', '37'],
    ['85+100', '185.0'], ['100*.06*.75', '4.5'], ['(120/85-1)*100', '41'], ['250*.75+15-65', '137.5'], ['137.5/2000*100', '6.9'], ['87.5/2000*100', '4.4'], ['(137.5/87.5-1)*100', '57'],
    ['87.5*1.06', '92.75'], ['190/1000*100', '19'], ['15/40', '0.375'], ['1060*.19', '201.4'], ['1060*.19*.75', '151.05'], ['1060*.1425-82.5', '68.55'], ['(1000/960-1)*100', '4.2'],
    ['1000*.1425', '142.5'], ['1020*.1425-27.5', '117.85'], ['1040*.1425-55', '93.2'], ['1080*.1425-110', '43.9'], ['1100*.1425-137.5', '19.25'], ['(201.4-30)*.75', '128.55'], ['.6*82.5', '49.5'],
    ['128.55-49.5', '79.05'], ['.4*82.5', '33'], ['87.5*1.04', '91.0'], ['91/.05', '1,820'], ['(91/.05-500)/80', '16.50'], ['85*1.04', '88.4'], ['85*1.04/.067', '1,319.4'],
    ['85*1.04/.067/80', '16.49'], ['500/1820*100', '27.5'], ['1320/1820*10.7+500/1820*4.5', '9.0'], ['48/80', '0.60'], ['48/80*1.04/.067', '9.31'], ['600*1.02/.06', '10,200'],
    ['(1.08*1.12-1)*100', '20.96'], ['(1.02*1.12-1)*100', '14.24'], ['600*1.02*1.12/(1.08*1.12-1.02*1.12)', '10,200'], ['(91/.05+42+28-500)/80', '17.38'], ['70/80', '0.875'], ['120*1.12', '134.40'],
    ['120*1.12**2', '150.53'], ['120*1.12**3', '168.59'], ['120*1.12**4', '188.82'], ['120*1.12/1.09', '123.30'], ['120*(1.12/1.09)**2', '126.70'], ['120*(1.12/1.09)**3', '130.18'],
    ['120*(1.12/1.09)**4', '133.77'], ['[1,2,3,4].reduce((s,t)=>s+120*(1.12/1.09)**t,0)', '513.95'], ['120*1.12**4*1.04', '196.38'], ['120*1.12**4*1.04/.05', '3,927.5'],
    ['120*1.12**4*20.8/1.09**4', '2,782.3'], ['[1,2,3,4].reduce((s,t)=>s+120*(1.12/1.09)**t,0)+120*1.12**4*20.8/1.09**4', '3,296.3'],
    ['([1,2,3,4].reduce((s,t)=>s+120*(1.12/1.09)**t,0)+120*1.12**4*20.8/1.09**4-640)/100', '26.56'], ['2782.343/3296.292*100', '84'], ['.7*.7', '0.49'], ['460*.12', '55.20'], ['.49*60', '29.40'],
    ['460*.12-.49*60', '25.80'], ['529*.12', '63.48'], ['.49*69', '33.81'], ['529*.12-.49*69', '29.67'], ['400*1.15**3', '608.35'], ['608.35*.12', '73.00'], ['.49*79.35', '38.88'],
    ['608.35*.12-.49*79.35', '34.12'], ['608.35*1.05', '638.77'], ['608.35*1.05*.12', '76.65'], ['.49*608.35*.05', '14.90'], ['608.35*(1.05*.12-.49*.05)', '61.75'],
    ['608.35*(1.05*.12-.49*.05)/.06', '1,029.13'], ['25.8/1.11', '23.24'], ['29.67/1.11**2', '24.08'], ['(608.35*.12-.49*79.35+608.35*(1.05*.12-.49*.05)/.06)/1.11**3', '777.44'],
    ['(()=>{let s=400,p=0;for(let t=1;t<=3;t++){const n=s*1.15;p+=(n*.12-.49*(n-s))/1.11**t;s=n}return p+(s*1.05*.12-.49*s*.05)/.06/1.11**3})()', '824.76'],
    ['(()=>{let s=400,p=0;for(let t=1;t<=3;t++){const n=s*1.15;p+=(n*.12-.49*(n-s))/1.11**t;s=n}return p+(s*1.05*.12-.49*s*.05)/.06/1.11**3})()/30', '27.49'], ['34.1205*1.05', '35.83'],
    ['34.1205*1.05/.06', '597.1'], ['(25.8/1.11+29.67/1.11**2+(34.1205+34.1205*17.5)/1.11**3)/30', '16.96'], ['(1-16.96/27.49)*100', '38'], ['800*1.13', '904.0'], ['800*1.13*1.1', '994.4'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).s', '1,064.0'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).s', '1,106.6'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(1).s*.2', '180.80'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(2).s*.2', '198.88'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).s*.2', '212.80'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).s*.2', '221.31'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).s*.15', '159.60'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).s*.15', '165.99'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).d', '69.6'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).d', '42.6'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).d*.7', '48.73'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).d*.7', '29.79'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(1).f', '62.80'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(2).f', '85.88'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).f', '110.88'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).f', '136.19'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(1).f/1.1', '57.09'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(2).f/1.1**2', '70.98'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).f/1.1**3', '83.30'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).f/1.1**4', '93.02'],
    ['62.8/1.1+85.88/1.1**2+(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(3).f/1.1**3+(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).f/1.1**4', '304.39'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).f*1.04/.06', '2,360.7'],
    ['(y=>{let s=800,r;[.13,.10,.07,.04].slice(0,y).forEach(g=>{const n=s*(1+g);r={s:n,d:n-s,f:n*.15-.7*(n-s)};s=n});return r})(4).f*1.04/.06/1.1**4', '1,612.4'], ['304.3903+1612.3756', '1,916.8'],
    ['(304.3903+1612.3756-150)/60', '29.45'], ['14*73.002', '1,022'], ['1029.1254/73.002', '14.1'], ['25.8/1.11+29.67/1.11**2+(34.1205+14*73.002)/1.11**3', '819.6'],
    ['(25.8/1.11+29.67/1.11**2+(34.1205+14*73.002)/1.11**3)/30', '27.32'], ['14*1.04/.06', '242.67'], ['10/1.13', '8.85'], ['12/1.13**2', '9.40'], ['(14+14*1.04/.06)/1.13**3', '177.88'],
    ['10/1.13+12/1.13**2+(14+14*1.04/.06)/1.13**3', '196.13'], ['14*1.04/.06/1.1**3', '182.3'], ['14*1.04/.06/1.13**3', '168.2'], ['50*1.2**2', '72.00'], ['50*1.2**3', '86.40'],
    ['86.4*1.16', '100.22'], ['86.4*1.16*1.12', '112.25'], ['86.4*1.16*1.12*1.08', '121.23'], ['60/1.11', '54.05'], ['72/1.11**2', '58.44'], ['86.4/1.11**3', '63.17'], ['86.4*1.16/1.11**4', '66.02'],
    ['86.4*1.16*1.12/1.11**5', '66.62'], ['86.4*1.16*1.12*1.08/1.11**6', '64.82'], ['(()=>{let f=50,p=0;[.2,.2,.2,.16,.12,.08].forEach((g,i)=>{f*=1+g;p+=f/1.11**(i+1)});return p})()', '373.12'],
    ['86.4*1.16*1.12*1.08*1.04/.07', '1,801.1'], ['86.4*1.16*1.12*1.08*1.04/.07/1.11**6', '962.97'],
    ['(()=>{let f=50,p=0;[.2,.2,.2,.16,.12,.08].forEach((g,i)=>{f*=1+g;p+=f/1.11**(i+1)});return p})()+86.4*1.16*1.12*1.08*1.04/.07/1.11**6', '1,336.1'],
    ['((()=>{let f=50,p=0;[.2,.2,.2,.16,.12,.08].forEach((g,i)=>{f*=1+g;p+=f/1.11**(i+1)});return p})()+86.4*1.16*1.12*1.08*1.04/.07/1.11**6)/40', '33.40'], ['86.4*1.04/.07', '1,283.7'],
    ['60/1.11+72/1.11**2+86.4/1.11**3', '175.67'], ['60/1.11+72/1.11**2+(86.4+86.4*1.04/.07)/1.11**3', '1,114.3'], ['(1-1114.265/1336.083)*100', '17'], ['1000*1.06*1.05', '1,113.0'],
    ['1000*1.06*1.05*1.04', '1,157.5'], ['1157.52*1.04', '1,203.8'], ['1113*.1425', '158.60'], ['1157.52*.1425', '164.95'], ['1157.52*1.04*.1425', '171.54'], ['1157.52*.04', '46.30'],
    ['1157.52*.04*.375', '17.36'], ['53*.375', '19.88'], ['1113*.04', '44.52'], ['1113*.04*.375', '16.70'], ['1113*.1425-53*1.375', '85.73'], ['1157.52*.1425-44.52*1.375', '103.73'],
    ['1157.52*(1.04*.1425-.04*1.375)', '107.88'], ['68.55/1.09', '62.89'], ['(1113*.1425-53*1.375)/1.09**2', '72.16'], ['(1157.52*.1425-44.52*1.375)/1.09**3', '80.10'],
    ['68.55/1.09+(1113*.1425-53*1.375)/1.09**2+(1157.52*.1425-44.52*1.375)/1.09**3', '215.14'], ['1157.52*(1.04*.1425-.04*1.375)/.05', '2,157.6'],
    ['1157.52*(1.04*.1425-.04*1.375)/.05/1.09**3', '1,666.1'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})*80+430', '1,881.2'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})*80', '1,451.2'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})', '18.14'],
    ['(87.5*(1+0.035)/(0.085-0.035)-500)/80', '16.39'], ['(87.5*(1+0.04)/(0.085-0.04)-500)/80', '19.03'], ['(87.5*(1+0.045)/(0.085-0.045)-500)/80', '22.32'],
    ['(87.5*(1+0.035)/(0.09-0.035)-500)/80', '14.33'], ['(87.5*(1+0.045)/(0.09-0.045)-500)/80', '19.15'], ['(87.5*(1+0.035)/(0.095-0.035)-500)/80', '12.62'],
    ['(87.5*(1+0.04)/(0.095-0.04)-500)/80', '14.43'], ['(87.5*(1+0.045)/(0.095-0.045)-500)/80', '16.61'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({w:.095})', '15.96'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({w:.085})', '20.80'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.18})', '16.13'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.20})', '20.15'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({i:1.475})', '17.08'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({i:1.275})', '19.20'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({T:.035})', '17.50'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({T:.045})', '18.92'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({g:[.05,.04,.03]})', '17.93'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({g:[.07,.06,.05]})', '18.35'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({w:.085})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({w:.095})', '4.84'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.2})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.18})', '4.01'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({i:1.275})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({i:1.475})', '2.12'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({T:.045})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({T:.035})', '1.43'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({g:[.07,.06,.05]})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({g:[.05,.04,.03]})', '0.42'],
    ['(87.5*1.045/.045-87.5*1.035/.055)/80', '4.82'], ['.1425/1.375*100', '10.4'], ['(18.14/14.8-1)*100', '22.6'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.18,w:.095})', '14.14'],
    ['19-((o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})-14.8)/(((o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})-(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({m:.18})))', '17.3'],
    ['30/1.09+30/1.09**2', '52.8'], ['2.25/.05', '45.0'], ['(30/1.09+30/1.09**2+45)/80', '1.22'],
    ['(o=>{o=Object.assign({g:[.06,.05,.04],m:.19,i:1.375,w:.09,T:.04},o);let s=1000,p=0;o.g.forEach((x,j)=>{const n=s*(1+x);p+=(n*o.m*.75-o.i*(n-s))/(1+o.w)**(j+1);s=n});const n=s*(1+o.T);return (p+(n*o.m*.75-o.i*(n-s))/(o.w-o.T)/(1+o.w)**3-430)/80})({})-(30/1.09+30/1.09**2+45)/80', '16.92'],
    ['48+25-20', '53']
  ]
});
