/* Level I Financial Statement Analysis: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-fsa-01',
    walk: { intro: "An analyst checks a company before buying its bonds.", steps: ["Purpose: will the company repay? So focus on cash flow and debt.", "Collect: the statements, notes, audit report and management commentary.", "Process: adjust for one-offs, compute coverage and leverage ratios.", "Interpret and report: can cash flow cover interest and repayments, even in a bad year?"] },
    struggle: 'Knowing where to look: the numbers are only part of the story, and the notes, the audit report and management’s commentary often matter more.',
    flow: 'Companies report what happened in a set of statements. Standards decide how they report it; auditors check it; and analysts work through it in a set order, from the question they want answered to the recommendation they make.',
    ideas: [
      { h: 'The main statements and what each answers',
        p: 'The balance sheet shows what the company owns and owes at a date. The income statement shows revenue and expenses over a period. The cash flow statement shows where cash came from and went. The statement of changes in equity shows how owners’ equity moved.',
        eg: 'Your household’s balance sheet lists your flat, savings and home loan today; your income statement is a year of salary and spending; your cash flow statement shows the actual money in and out of your bank account.',
        trap: 'Profit and cash are not the same: a sale on credit is income now but cash later.' },
      { h: 'The notes and management commentary carry the detail',
        p: 'Notes explain accounting choices, estimates, segment results, contingencies and commitments. Management’s commentary (MD&A) discusses results, trends, risks and plans. Much of the important information sits here, not in the statements themselves.',
        eg: 'A note may reveal that most of a company’s profit came from selling one building, which the income statement shows as a single line.',
        trap: 'Management commentary is not audited in the same way as the statements.' },
      { h: 'The audit report: what the auditor says',
        p: 'An independent auditor gives an opinion on whether the statements are fairly presented. An unqualified (clean) opinion is the normal result; a qualified opinion flags an exception; an adverse opinion says the statements are not fairly presented; a disclaimer means the auditor couldn’t form an opinion. Key audit matters highlight the riskiest areas.',
        eg: 'A clean opinion is like a car passing its inspection; it doesn’t mean the car is the best on the road.',
        trap: 'An audit gives reasonable, not absolute, assurance and is not designed to find every fraud.' },
      { h: 'Standards and the analysis process',
        p: 'IFRS and US GAAP set reporting rules, enforced by regulators. An analysis follows steps: set the purpose and context, collect data, process it (adjust, compute ratios), analyse and interpret, report conclusions, and follow up.',
        eg: 'A lender deciding on a loan focuses on cash flow and debt; an equity analyst focuses on growth and returns. Same statements, different questions.',
        trap: 'Start from the question you need answered; it decides which data and ratios matter.' }
    ],
    case: {
      title: 'Reading an annual report before a loan decision',
      intro: '<p>A bank is deciding whether to lend to a furniture maker. The company’s income statement shows a profit up 20%. The notes reveal a large guarantee of a supplier’s debt. The auditor’s report is qualified because it couldn’t verify inventory at one warehouse. Management’s commentary says demand will keep growing.</p>',
      qa: [
        { q: 'What is the bank’s purpose, and what does it decide to focus on?', a: '<p>To judge whether the loan will be repaid, so it focuses on <strong>cash flow, debt and liquidity</strong> more than on profit growth.</p>' },
        { q: 'Why does the guarantee in the notes matter?', a: '<p>If the supplier fails, the company may have to repay the supplier’s debt: a <strong>contingent liability</strong> not shown on the balance sheet.</p>' },
        { q: 'What does the qualified opinion tell the bank?', a: '<p>The statements are fair <strong>except</strong> for inventory at one site, which the auditor couldn’t verify. Inventory may be overstated, so profit and assets may be too.</p>' },
        { q: 'How much weight should the bank give management’s view of demand?', a: '<p>Some, but with caution: it is a forecast from the people who benefit from the loan, and it is not audited like the statements.</p>' }
      ]
    },
    questions: [
      { stem: 'An auditor states the financial statements are fairly presented except for the valuation of one asset. This is:',
        options: [
          { text: 'a qualified opinion', correct: true },
          { text: 'an adverse opinion', tag: 'formula', why: 'An adverse opinion says the statements as a whole are not fairly presented.' },
          { text: 'a disclaimer of opinion', tag: 'formula', why: 'A disclaimer means the auditor could not form any opinion.' }
        ],
        explain: '“Except for” language marks a qualified opinion.' },
      { stem: 'Where would an analyst most likely find details of a company’s accounting estimates and contingent liabilities?',
        options: [
          { text: 'In the notes to the financial statements', correct: true },
          { text: 'On the face of the income statement', tag: 'misread', why: 'The income statement shows totals, not the detail behind estimates.' },
          { text: 'In the auditor’s fee schedule', tag: 'misread', why: 'Fees say nothing about estimates or contingencies.' }
        ],
        explain: 'The notes explain policies, estimates, contingencies and commitments.' },
      { stem: 'Which statement shows a company’s financial position at a single date?',
        options: [
          { text: 'The balance sheet', correct: true },
          { text: 'The income statement', tag: 'misread', why: 'The income statement covers a period, not a single date.' },
          { text: 'The cash flow statement', tag: 'misread', why: 'The cash flow statement covers a period.' }
        ],
        explain: 'The balance sheet is a snapshot of assets, liabilities and equity at a date.' },
      { stem: 'The first step in a financial statement analysis is to:',
        options: [
          { text: 'set the purpose and context of the analysis', correct: true },
          { text: 'calculate as many ratios as possible', tag: 'formula', why: 'Ratios come after you know what question you are answering.' },
          { text: 'write the recommendation', tag: 'formula', why: 'The recommendation comes at the end.' }
        ],
        explain: 'The purpose decides which data to gather and what to analyse.' }
    ],
    cards: [
      ['Four main financial statements', 'Balance sheet, income statement, cash flow statement, statement of changes in equity.'],
      ['Four types of audit opinion', 'Unqualified (clean), qualified (“except for”), adverse (not fair), disclaimer (no opinion).'],
      ['What the notes contain', 'Accounting policies, estimates, segment data, contingencies and commitments.'],
      ['Steps of a financial analysis', 'Purpose and context, collect data, process, analyse and interpret, report, follow up.'],
      ['What an audit provides', 'Reasonable, not absolute, assurance that the statements are fairly presented.']
    ]
  });

  Rd({
    id: 'r1-fsa-02',
    walk: { intro: "Net income 300, preference dividends 20, 140 ordinary shares on average, and 10 options with an exercise price of 30 (average share price 40).", steps: ["Basic EPS: (300 − 20) ÷ 140 = <b>2.00</b>.", "Option proceeds: 10 × 30 = 300, which buys back 300 ÷ 40 = 7.5 shares.", "Net new shares: 10 − 7.5 = 2.5.", "Diluted EPS: 280 ÷ (140 + 2.5) = <b>1.96</b>."] },
    struggle: 'Diluted EPS: which securities to include, the treasury stock method, and remembering to drop anything that would raise EPS.',
    flow: 'Revenue is recognised when control of goods or services passes; expenses are matched to it. Non-recurring items are shown apart so you can see the ongoing business. Profit per share is then worked out twice: basic, and diluted as if every security that would cut EPS were turned into shares.',
    ideas: [
      { h: 'Revenue: recognise it when control passes',
        p: 'Under IFRS 15 and its US equivalent, revenue follows five steps: identify the contract, identify the performance obligations, set the price, allocate the price to each obligation, and recognise revenue as each obligation is satisfied.',
        eg: 'A phone sold with a two-year service plan: the phone’s share of the price is revenue on delivery; the service share is spread over two years.',
        trap: 'Cash received in advance is a liability (unearned revenue), not revenue.' },
      { h: 'Expenses and the items set apart',
        p: 'Expenses are matched to the revenue they help earn, or to the period they relate to. Discontinued operations are shown separately, net of tax. Unusual or infrequent items stay in continuing operations but are often shown on their own line, so analysts can judge what will recur.',
        eg: 'A restaurant chain that sells its bakery division reports that division’s results as discontinued operations.',
        trap: 'Repeated “one-off” charges year after year are a warning sign that they are really ongoing costs.' },
      { h: 'Basic EPS',
        p: 'Basic EPS = (net income − preferred dividends) ÷ weighted average number of ordinary shares outstanding. Weight shares by the part of the year they were outstanding; restate for stock splits and stock dividends as if they had always happened.',
        eg: 'Net income ₹1,000 lakh, preferred dividends ₹100 lakh, 450 lakh shares on average: basic EPS = ₹2.00.',
        trap: 'Forgetting to subtract preferred dividends, which belong to preference shareholders.' },
      { h: 'Diluted EPS',
        p: 'Assume every dilutive security turns into ordinary shares. Convertible preference shares: add back their dividends and add the shares. Convertible bonds: add back after-tax interest and add the shares. Options and warrants (treasury stock method): the exercise money buys back shares at the average market price; only the net new shares are added.',
        eg: '40 options at ₹20 with an average price of ₹25: exercise brings ₹800, which buys back 32 shares, so net new shares = 8.',
        trap: 'Leave out any security that would raise EPS (antidilutive). Options are dilutive only when the exercise price is below the average market price.' },
      { h: 'Comprehensive income',
        p: 'Some gains and losses bypass the income statement and go to other comprehensive income (OCI), such as currency translation and some pension remeasurements. Total comprehensive income = net income + OCI.',
        eg: 'A company with a foreign subsidiary may show a large currency loss in OCI that never touches net income.',
        trap: 'Ignoring OCI can hide real changes in shareholders’ wealth.' }
    ],
    case: {
      title: 'Basic and diluted EPS for Narmada Textiles',
      intro: '<p style="margin-top:0">Narmada Textiles earned net income of <strong>₹1,000 lakh</strong> and paid <strong>₹100 lakh</strong> of preference dividends. On average <strong>450 lakh</strong> ordinary shares were outstanding. It also has <strong>40 lakh</strong> options with an exercise price of ₹20 (average share price ₹25), and convertible bonds with after-tax interest of <strong>₹45 lakh</strong> that convert into <strong>30 lakh</strong> shares. Give EPS to two decimals.</p>',
      steps: [
        { ask: 'Basic EPS (₹)?', ans: 2, tol: 0.005, dp: 2, wrong: [{ v: 2.22, tol: 0.005, msg: 'Subtract the preference dividends first: (1,000 − 100) ÷ 450.' }], hint: '(Net income − preference dividends) ÷ weighted average shares.', show: '900 ÷ 450' },
        { ask: 'Net new shares from the options (lakh)?', ans: 8, tol: 0.01, dp: 0, wrong: [{ v: 40, tol: 0.01, msg: 'The exercise money buys back shares. Net new shares = 40 − (40 × 20 ÷ 25).' }, { v: 32, tol: 0.01, msg: 'That is the number bought back. Net new shares = 40 − 32.' }], hint: 'Proceeds ₹800 lakh buy back shares at ₹25.', show: '40 − 800 ÷ 25' },
        { ask: 'Diluted EPS including both options and convertible bonds (₹)?', ans: 1.94, tol: 0.005, dp: 2, wrong: [{ v: 1.97, tol: 0.005, msg: 'Include both: add 45 to earnings, and 8 + 30 to shares.' }, { v: 1.84, tol: 0.005, msg: 'Add back the after-tax bond interest of 45 to the numerator.' }], hint: '(900 + 45) ÷ (450 + 8 + 30).', show: '945 ÷ 488' }
      ],
      done: 'Both securities are dilutive: the bonds alone give 945 ÷ 480 = ₹1.97, below the basic ₹2.00, so they stay in.'
    },
    questions: [
      { stem: 'A company earns net income of 500 and pays preferred dividends of 50. The weighted average number of ordinary shares is 300. Basic EPS is:',
        options: [
          { text: '1.50', correct: true },
          { text: '1.67', tag: 'formula', why: 'Subtract the preferred dividends before dividing: (500 − 50) ÷ 300.' },
          { text: '1.83', tag: 'sign', why: 'Preferred dividends are taken off, not added.' }
        ],
        explain: '(500 − 50) ÷ 300 = 1.50.' },
      { stem: 'A company has 100 options outstanding with an exercise price of 10. The average share price is 20. Under the treasury stock method, net new shares are:',
        options: [
          { text: '50', correct: true },
          { text: '100', tag: 'formula', why: 'The exercise money buys back shares: 100 × 10 ÷ 20 = 50 bought back.' },
          { text: '0', tag: 'sign', why: 'The options are in the money (10 < 20), so they are dilutive.' }
        ],
        explain: 'Proceeds 1,000 buy back 50 shares at 20; 100 − 50 = 50 net new shares.' },
      { stem: 'A software company receives a full year’s subscription fee in advance. At receipt, it should record:',
        options: [
          { text: 'a liability for unearned revenue', correct: true },
          { text: 'revenue for the full year', tag: 'formula', why: 'Revenue is recognised as the service is delivered, over the year.' },
          { text: 'nothing until the year ends', tag: 'formula', why: 'The cash is received, so a liability is recorded now.' }
        ],
        explain: 'Cash received before the service is delivered is unearned revenue, a liability.' },
      { stem: 'A convertible bond would increase EPS if converted. In diluted EPS it should be:',
        options: [
          { text: 'left out, because it is antidilutive', correct: true },
          { text: 'included, because all convertibles are counted', tag: 'formula', why: 'Only dilutive securities are included in diluted EPS.' },
          { text: 'included only in basic EPS', tag: 'formula', why: 'Basic EPS never includes potential shares.' }
        ],
        explain: 'Diluted EPS shows the worst case, so antidilutive securities are excluded.' }
    ],
    cards: [
      ['Five steps of revenue recognition', 'Contract, performance obligations, price, allocate the price, recognise as each obligation is met.'],
      ['Basic EPS', '(Net income − preferred dividends) ÷ weighted average ordinary shares.'],
      ['Treasury stock method', 'Exercise proceeds buy back shares at the average market price; add only the net new shares.'],
      ['Convertible bonds in diluted EPS', 'Add back after-tax interest to earnings and add the conversion shares.'],
      ['Antidilutive securities', 'Would raise EPS if converted, so they are left out of diluted EPS.'],
      ['Discontinued operations', 'Shown separately, net of tax, below income from continuing operations.']
    ]
  });

  Rd({
    id: 'r1-fsa-03',
    walk: { intro: "Current assets 240 (cash 40, receivables 80, inventory 120), current liabilities 160.", steps: ["Current ratio: 240 ÷ 160 = <b>1.5</b>.", "Quick assets leave out inventory: 40 + 80 = 120.", "Quick ratio: 120 ÷ 160 = <b>0.75</b>."], end: "Without selling stock, the company could cover only three-quarters of its short-term bills." },
    struggle: 'Different items are measured on different bases (cost, fair value, amortised cost), which makes the balance sheet harder to read than it looks.',
    flow: 'Sort what a company owns and owes by how soon it turns into cash. Then note how each item is measured. Finally, put the balance sheet on a common-size basis and compute a few ratios to compare companies of different sizes.',
    ideas: [
      { h: 'Current vs non-current',
        p: 'Current assets turn into cash within a year or the operating cycle (cash, receivables, inventory); current liabilities are due within that time (payables, short-term debt). Everything else is non-current. Working capital = current assets − current liabilities.',
        eg: 'Your salary due at month-end and the groceries in your kitchen are current; your flat is non-current.',
        trap: 'The current part of a long-term loan (due next year) is a current liability.' },
      { h: 'How items are measured',
        p: 'Some items are at historical cost (most property and equipment, less depreciation), some at fair value (many investments and derivatives), some at amortised cost (most loans and bonds held to collect), and inventory at the lower of cost and net realisable value.',
        eg: 'A factory bought for ₹10 crore 20 years ago may sit on the books at ₹3 crore after depreciation, even if it would sell for ₹30 crore today.',
        trap: 'Book values of old assets can be far from what they are worth today.' },
      { h: 'Intangibles and goodwill',
        p: 'Bought intangibles (patents, licences) are recorded and usually amortised over their useful lives. Goodwill arises when a company pays more for an acquisition than the fair value of its net identifiable assets; it is not amortised but is tested for impairment. Most internally created intangibles, such as a home-grown brand, are not recorded.',
        eg: 'A company that buys a rival for ₹500 crore when its net assets are worth ₹350 crore records ₹150 crore of goodwill.',
        trap: 'Goodwill is never amortised under IFRS or US GAAP for public companies; it is written down only if impaired.' },
      { h: 'Common-size balance sheets and ratios',
        p: 'A common-size balance sheet shows each item as a percentage of total assets, so companies of any size can be compared. Liquidity ratios include the current ratio (current assets ÷ current liabilities) and the quick ratio ((cash + short-term investments + receivables) ÷ current liabilities). Solvency ratios include debt-to-equity.',
        eg: 'Two shops, one with ₹1 crore of assets and one with ₹100 crore, can be compared if both show inventory as a percentage of assets.',
        trap: 'The quick ratio leaves out inventory, which may be slow to turn into cash.' }
    ],
    case: {
      title: 'Liquidity at a garment exporter',
      intro: '<p style="margin-top:0">A garment exporter’s balance sheet (₹ lakh): cash <strong>50</strong>, short-term investments <strong>30</strong>, receivables <strong>100</strong>, inventory <strong>120</strong>; total current assets <strong>300</strong>. Current liabilities <strong>200</strong>. Total assets <strong>1,000</strong>. Total debt <strong>250</strong>, equity <strong>500</strong>. Give ratios to two decimals.</p>',
      steps: [
        { ask: 'Current ratio?', ans: 1.5, tol: 0.005, dp: 2, hint: 'Current assets ÷ current liabilities.', show: '300 ÷ 200' },
        { ask: 'Quick ratio?', ans: 0.9, tol: 0.005, dp: 2, wrong: [{ v: 1.5, tol: 0.005, msg: 'The quick ratio leaves out inventory: (50 + 30 + 100) ÷ 200.' }], hint: '(Cash + short-term investments + receivables) ÷ current liabilities.', show: '180 ÷ 200' },
        { ask: 'Inventory as a percentage of total assets (common size)?', unit: ' %', ans: 12, tol: 0.01, dp: 2, wrong: [{ v: 40, tol: 0.01, msg: 'Common size divides by total assets (1,000), not current assets.' }], hint: 'Inventory ÷ total assets.', show: '120 ÷ 1,000' },
        { ask: 'Debt-to-equity ratio?', ans: 0.5, tol: 0.005, dp: 2, hint: 'Total debt ÷ total equity.', show: '250 ÷ 500' }
      ],
      done: 'The exporter can cover current liabilities 1.5 times, but only 0.9 times without selling inventory, so it depends on selling stock to pay its bills.'
    },
    questions: [
      { stem: 'A company has current assets of 450 and current liabilities of 300. Its current ratio is:',
        options: [
          { text: '1.5', correct: true },
          { text: '0.67', tag: 'formula', why: 'This divides the wrong way round.' },
          { text: '150', tag: 'formula', why: 'That is working capital, not the current ratio.' }
        ],
        explain: '450 ÷ 300 = 1.5.' },
      { stem: 'Cash 60, receivables 90, inventory 300, current liabilities 300. The quick ratio is:',
        options: [
          { text: '0.5', correct: true },
          { text: '1.5', tag: 'formula', why: 'This includes inventory. The quick ratio excludes it.' },
          { text: '0.2', tag: 'input', why: 'This leaves out the receivables, which count as quick assets.' }
        ],
        explain: '(60 + 90) ÷ 300 = 0.5.' },
      { stem: 'Under IFRS, goodwill from an acquisition is:',
        options: [
          { text: 'not amortised, but tested for impairment', correct: true },
          { text: 'amortised over 10 years', tag: 'formula', why: 'Goodwill is not amortised under IFRS; it is tested for impairment.' },
          { text: 'expensed immediately', tag: 'formula', why: 'Goodwill is recorded as an asset.' }
        ],
        explain: 'Goodwill stays on the balance sheet until impaired.' },
      { stem: 'Which is classified as a current liability?',
        options: [
          { text: 'The part of a long-term loan due within the next year', correct: true },
          { text: 'A bond due in five years', tag: 'misread', why: 'Debt due beyond a year is non-current.' },
          { text: 'Deferred tax liabilities', tag: 'misread', why: 'Deferred tax is classified as non-current.' }
        ],
        explain: 'Any amount due within a year is current, even if it belongs to a long-term loan.' }
    ],
    cards: [
      ['Current ratio', 'Current assets ÷ current liabilities.'],
      ['Quick ratio', '(Cash + short-term investments + receivables) ÷ current liabilities; leaves out inventory.'],
      ['Goodwill', 'Price paid over fair value of net identifiable assets; not amortised, tested for impairment.'],
      ['Common-size balance sheet', 'Every item as a percentage of total assets.'],
      ['Measurement bases on the balance sheet', 'Historical cost, fair value, amortised cost, lower of cost and net realisable value (inventory).']
    ]
  });

  Rd({
    id: 'r1-fsa-05',
    walk: { intro: "CFO 100 (after interest), interest paid 20 at a 30% tax rate, capital spending 40, net new borrowing 10.", steps: ["After-tax interest: 20 × (1 − 0.30) = 14.", "FCFF: 100 + 14 − 40 = <b>74</b>.", "FCFE: 100 − 40 + 10 = <b>70</b>."] },
    struggle: 'Free cash flow comes in two kinds, and the adjustments (after-tax interest, net borrowing) go in opposite directions for each.',
    flow: 'Start from operating cash flow. Take off what the company must reinvest to get free cash flow to the firm (for all investors). Adjust for what lenders take or give to get free cash flow to equity (for shareholders). Then use cash-flow ratios to judge quality and coverage.',
    ideas: [
      { h: 'Direct method: cash actually received and paid',
        p: 'The direct method lists cash collected from customers and paid to suppliers and staff. Cash from customers = revenue − increase in receivables (or + decrease). Cash paid to suppliers = cost of sales + increase in inventory − increase in payables.',
        eg: 'You sold ₹1,000 of goods but customers still owe ₹40 more than at the start of the year, so you collected ₹960.',
        trap: 'An increase in receivables means less cash than revenue.' },
      { h: 'Free cash flow to the firm (FCFF)',
        p: 'FCFF is the cash available to all capital providers after the business has invested what it needs. From operating cash flow: FCFF = CFO + interest paid × (1 − tax rate) − investment in fixed capital.',
        eg: 'CFO 400, interest 50 at a 25% tax rate, capital spending 150: FCFF = 400 + 37.5 − 150 = 287.5.',
        trap: 'Interest is added back after tax, because CFO (under US GAAP) already deducted it and FCFF belongs to lenders too.' },
      { h: 'Free cash flow to equity (FCFE)',
        p: 'FCFE is the cash available to shareholders after lenders are paid. FCFE = CFO − investment in fixed capital + net borrowing (new debt − repayments).',
        eg: 'CFO 400, capital spending 150, new borrowing 30: FCFE = 280.',
        trap: 'Net borrowing is added for FCFE (new debt gives shareholders cash) but plays no part in FCFF.' },
      { h: 'Cash flow ratios',
        p: 'Performance: cash-flow-to-revenue, cash return on assets, and cash-to-income (CFO ÷ operating profit), which tests earnings quality. Coverage: debt coverage (CFO ÷ total debt), interest coverage, reinvestment (CFO ÷ capital spending), and dividend payment ratios.',
        eg: 'CFO of 400 against net income of 320 gives a cash-to-income ratio of 1.25: earnings are well backed by cash.',
        trap: 'Profit that rises while operating cash flow falls is a warning sign about earnings quality.' }
    ],
    case: {
      title: 'Free cash flow at Tapi Ceramics',
      intro: '<p style="margin-top:0">Tapi Ceramics (₹ crore): operating cash flow <strong>400</strong> (after interest), interest paid <strong>50</strong>, tax rate <strong>25%</strong>, capital spending <strong>150</strong>, new borrowing <strong>30</strong>, net income <strong>320</strong>, total debt <strong>1,000</strong>.</p>',
      steps: [
        { ask: 'FCFF?', ans: 287.5, tol: 0.06, dp: 1, wrong: [{ v: 300, tol: 0.06, msg: 'Add back interest after tax: 50 × (1 − 0.25) = 37.5, not 50.' }, { v: 250, tol: 0.06, msg: 'Add back after-tax interest, because FCFF belongs to lenders too.' }], hint: 'CFO + interest × (1 − t) − capital spending.', show: '400 + 37.5 − 150' },
        { ask: 'FCFE?', ans: 280, tol: 0.06, dp: 1, wrong: [{ v: 220, tol: 0.06, msg: 'New borrowing adds to FCFE: + 30.' }, { v: 317.5, tol: 0.06, msg: 'FCFE doesn’t add back interest; start from CFO, which is already after interest.' }], hint: 'CFO − capital spending + net borrowing.', show: '400 − 150 + 30' },
        { ask: 'Debt coverage ratio (CFO ÷ total debt)?', ans: 0.4, tol: 0.005, dp: 2, hint: 'CFO ÷ total debt.', show: '400 ÷ 1,000' },
        { ask: 'Cash-to-income ratio (CFO ÷ net income)?', ans: 1.25, tol: 0.005, dp: 2, hint: 'CFO ÷ net income.', show: '400 ÷ 320' }
      ],
      done: 'Tapi generates more cash than profit (1.25×), a sign of good earnings quality, and could repay its debt from about two and a half years of operating cash flow.'
    },
    questions: [
      { stem: 'CFO is 250, interest paid is 40, the tax rate is 30% and capital spending is 100. FCFF is:',
        options: [
          { text: '178', correct: true },
          { text: '190', tag: 'formula', why: 'This adds back the full interest. Use interest × (1 − 0.30) = 28.' },
          { text: '150', tag: 'formula', why: 'This forgets to add back after-tax interest.' }
        ],
        explain: '250 + 40 × 0.7 − 100 = 178.' },
      { stem: 'CFO is 250, capital spending is 100 and the company repays 20 of debt (no new borrowing). FCFE is:',
        options: [
          { text: '130', correct: true },
          { text: '170', tag: 'sign', why: 'Repaying debt uses cash, so it is subtracted.' },
          { text: '150', tag: 'formula', why: 'This leaves out the debt repayment.' }
        ],
        explain: '250 − 100 − 20 = 130.' },
      { stem: 'Revenue is 800 and accounts receivable rose by 30. Cash collected from customers is:',
        options: [
          { text: '770', correct: true },
          { text: '830', tag: 'sign', why: 'Higher receivables mean customers paid less than they bought; subtract the increase.' },
          { text: '800', tag: 'formula', why: 'Revenue and cash differ when receivables change.' }
        ],
        explain: '800 − 30 = 770.' },
      { stem: 'Net income rises for three years while operating cash flow falls. This most likely suggests:',
        options: [
          { text: 'weakening earnings quality', correct: true },
          { text: 'improving liquidity', tag: 'sign', why: 'Falling operating cash flow weakens liquidity.' },
          { text: 'conservative accounting', tag: 'sign', why: 'Profits running ahead of cash point to aggressive, not conservative, accounting.' }
        ],
        explain: 'Profit not backed by cash can signal aggressive revenue recognition or capitalisation.' }
    ],
    cards: [
      ['FCFF from CFO', 'CFO + interest × (1 − tax rate) − investment in fixed capital.'],
      ['FCFE from CFO', 'CFO − investment in fixed capital + net borrowing.'],
      ['Cash collected from customers', 'Revenue − increase in receivables.'],
      ['Cash-to-income ratio', 'CFO ÷ operating profit (or net income): tests whether earnings are backed by cash.'],
      ['Debt coverage ratio', 'CFO ÷ total debt.']
    ]
  });

  Rd({
    id: 'r1-fsa-08',
    walk: { intro: "A two-year lease at ₹100 a year, paid at each year-end, discounted at 10%.", steps: ["Liability: 100 ÷ 1.10 + 100 ÷ 1.10² = 90.91 + 82.64 = <b>173.55</b>.", "Year-1 interest: 10% × 173.55 = 17.36.", "End of year 1: 173.55 + 17.36 − 100 = <b>90.91</b>.", "Year-1 depreciation: 173.55 ÷ 2 = 86.78, so total expense 104.14, above the 100 paid."] },
    struggle: 'Leases put an asset and a debt on the balance sheet, and the expense pattern differs from simply paying rent.',
    flow: 'Long-term obligations come in several forms: bonds, leases and pensions. Each one is measured at the present value of what must be paid, and each changes how indebted the company looks. Equity is what remains for owners.',
    ideas: [
      { h: 'Leases for the lessee: a right-of-use asset and a liability',
        p: 'Under IFRS 16, a lessee records almost every lease as a right-of-use asset and a lease liability, both equal to the present value of the lease payments. Each year the asset is depreciated and the liability accrues interest and is reduced by payments.',
        eg: 'Renting a shop for five years at ₹100 lakh a year, at an 8% rate, puts about ₹399 lakh of asset and liability on the balance sheet on day one.',
        trap: 'Under IFRS the lessee’s total expense (depreciation + interest) is higher in early years and falls over time.' },
      { h: 'US GAAP operating leases look different on the income statement',
        p: 'US GAAP also puts leases on the balance sheet, but for operating leases the lessee shows a single, straight-line lease cost each year. Finance leases are treated like IFRS leases: depreciation plus interest.',
        eg: 'The same shop lease under US GAAP as an operating lease shows ₹100 lakh of lease cost each year.',
        trap: 'Total expense over the lease’s life is the same; only the timing and the lines differ.' },
      { h: 'Pensions: the funded status',
        p: 'A defined contribution plan costs the company only its contributions. A defined benefit plan promises a pension, so the company carries the risk. Its funded status = plan assets − defined benefit obligation; a negative number is a net pension liability on the balance sheet.',
        eg: 'A plan with ₹900 crore of assets and a ₹1,000 crore obligation has a ₹100 crore deficit, which is shown as a liability.',
        trap: 'Defined contribution plans put the investment risk on employees; defined benefit plans put it on the company.' },
      { h: 'Equity and what changes it',
        p: 'Equity includes share capital, retained earnings, other comprehensive income and treasury shares (shares bought back, which reduce equity). Leases and pension deficits raise liabilities and so raise leverage ratios.',
        eg: 'An airline that leases its planes once looked lightly indebted; putting leases on the balance sheet made its debt look much higher.',
        trap: 'Share buybacks reduce equity, which can raise debt-to-equity even if debt doesn’t change.' }
    ],
    case: {
      title: 'A five-year shop lease',
      intro: '<p style="margin-top:0">A retailer leases a shop for five years, paying <strong>₹100 lakh</strong> at the end of each year. The rate used is <strong>8%</strong>. It reports under IFRS and depreciates the right-of-use asset straight-line. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Initial lease liability (₹ lakh)?', ans: 399.27, tol: 0.06, dp: 2, wrong: [{ v: 500, tol: 0.06, msg: 'Discount the payments at 8%; the liability is their present value.' }], hint: 'Present value of 5 payments of 100 at 8%.', show: '100 × (1 − 1.08⁻⁵) ÷ 0.08' },
        { ask: 'Interest expense in year 1?', ans: 31.94, tol: 0.06, dp: 2, hint: '8% × the opening liability.', show: '0.08 × 399.27' },
        { ask: 'Lease liability at the end of year 1?', ans: 331.21, tol: 0.06, dp: 2, wrong: [{ v: 299.27, tol: 0.06, msg: 'Add the year’s interest before taking off the payment.' }], hint: 'Opening liability + interest − payment.', show: '399.27 + 31.94 − 100' },
        { ask: 'Depreciation of the right-of-use asset each year?', ans: 79.85, tol: 0.06, dp: 2, hint: 'Asset ÷ 5 years.', show: '399.27 ÷ 5' }
      ],
      done: 'In year 1 the retailer expenses 79.85 + 31.94 = 111.79, more than the 100 it pays. The expense falls each year as interest shrinks.'
    },
    questions: [
      { stem: 'A lessee will pay 200 at the end of each of the next 3 years. The discount rate is 6%. The initial lease liability is closest to:',
        options: [
          { text: '534.60', correct: true },
          { text: '600.00', tag: 'formula', why: 'This adds the payments without discounting them.' },
          { text: '504.34', tag: 'misread', why: 'This treats payments as made a year later than stated. Payments at the ends of years 1, 2 and 3 are discounted for 1, 2 and 3 years.' }
        ],
        explain: '200 ÷ 1.06 + 200 ÷ 1.06² + 200 ÷ 1.06³ = 534.60.' },
      { stem: 'A defined benefit plan has assets of 700 and an obligation of 800. The balance sheet shows:',
        options: [
          { text: 'a net pension liability of 100', correct: true },
          { text: 'a net pension asset of 100', tag: 'sign', why: 'The obligation exceeds the assets, so it is a deficit.' },
          { text: 'nothing, because pensions are off balance sheet', tag: 'formula', why: 'The funded status is reported on the balance sheet.' }
        ],
        explain: 'Funded status = 700 − 800 = −100, a net liability.' },
      { stem: 'Under IFRS 16, a lessee’s total lease expense over the life of a lease is:',
        options: [
          { text: 'higher in early years and lower in later years', correct: true },
          { text: 'the same every year', tag: 'formula', why: 'That is a US GAAP operating lease. Under IFRS, interest falls as the liability shrinks.' },
          { text: 'lower in early years and higher in later years', tag: 'sign', why: 'Interest is highest at the start, when the liability is largest.' }
        ],
        explain: 'Straight-line depreciation plus falling interest gives a front-loaded expense.' },
      { stem: 'In which pension plan does the company bear the investment risk?',
        options: [
          { text: 'A defined benefit plan', correct: true },
          { text: 'A defined contribution plan', tag: 'sign', why: 'In a defined contribution plan the employee bears the risk.' },
          { text: 'Neither; the plan trustees bear it', tag: 'formula', why: 'Trustees manage the plan, but the sponsor must make up any shortfall in a defined benefit plan.' }
        ],
        explain: 'The company has promised a benefit, so any shortfall is its problem.' }
    ],
    cards: [
      ['IFRS 16 lessee: initial measurement', 'Right-of-use asset and lease liability at the present value of lease payments.'],
      ['IFRS lessee expense pattern', 'Depreciation + interest: higher early, lower later.'],
      ['US GAAP operating lease on the income statement', 'A single straight-line lease cost each year.'],
      ['Pension funded status', 'Plan assets − defined benefit obligation; negative = net liability.'],
      ['Who bears the risk: DB vs DC', 'Defined benefit: the company. Defined contribution: the employee.']
    ]
  });

  Rd({
    id: 'r1-fsa-10',
    walk: { intro: "Testing a company’s earnings quality in four checks.", steps: ["Compare profit with operating cash flow over several years.", "Compare growth in receivables and inventory with growth in sales.", "Look for changes in estimates or policies that lift profit (longer useful lives, more capitalised costs).", "Read the notes for related-party deals and repeated “one-off” charges."] },
    struggle: 'Telling legitimate choices apart from aggressive ones, when both follow the rules on paper.',
    flow: 'Reports range from high quality to outright fraud. Managers face incentives and opportunities to bend results; investors spot the bending through warning signs in revenue, expenses, the balance sheet and cash flow.',
    ideas: [
      { h: 'Two separate ideas: reporting quality and earnings quality',
        p: 'Reporting quality is whether the reports give a faithful picture. Earnings quality is whether the earnings are sustainable and adequate. A company can report honestly that it had a poor, one-off year: high reporting quality, low earnings quality.',
        eg: 'A shop that truthfully reports a profit made only from selling its land has high-quality reporting of low-quality earnings.',
        trap: 'Both matter: honest reports of unsustainable profits still mislead if you extrapolate them.' },
      { h: 'The spectrum from conservative to fraudulent',
        p: 'From best to worst: compliant and useful with sustainable earnings; compliant but with low-quality earnings; compliant but biased (aggressive or conservative choices); departures from accounting rules; and fictitious transactions (fraud).',
        eg: 'Choosing a long useful life to cut depreciation is a biased but legal choice. Booking sales that never happened is fraud.',
        trap: 'Conservative bias can also mislead, for example by building “cookie-jar” reserves to release in bad years.' },
      { h: 'Why and how managers bend results',
        p: 'Motivations: meeting forecasts, bonuses, debt covenants, share price. Conditions: opportunity (weak controls or boards), motivation, and rationalisation (the fraud triangle). Methods include recognising revenue early, capitalising costs that should be expenses, and choosing flattering estimates.',
        eg: 'A sales team pushes extra stock onto distributors at quarter-end (channel stuffing) to hit a target.',
        trap: 'Weak governance and a culture of hitting numbers at any cost make manipulation more likely.' },
      { h: 'Warning signs',
        p: 'Revenue growing much faster than peers or than cash collected; receivables or inventory growing faster than sales; rising capitalised costs; profit rising while operating cash flow falls; frequent “one-off” charges; changes of auditor or accounting policy; large related-party deals.',
        eg: 'Receivables doubling while sales rise 10% suggests customers aren’t paying, or some sales aren’t real.',
        trap: 'One sign alone proves nothing; look for several pointing the same way.' }
    ],
    case: {
      title: 'A fast-growing equipment maker',
      intro: '<p>An equipment maker reports revenue up 35% while peers grew 8%. Receivables rose 70% and days sales outstanding jumped from 45 to 75. Operating cash flow fell. It extended the useful lives of its machines from 8 to 15 years, and capitalised software costs it used to expense. The CFO’s bonus depends on hitting earnings targets.</p>',
      qa: [
        { q: 'Which signs point to aggressive revenue recognition?', a: '<p>Revenue far above peers, receivables growing twice as fast as revenue, and DSO jumping from 45 to 75 days, while operating cash flow falls.</p>' },
        { q: 'How do the depreciation and software choices flatter profit?', a: '<p>Longer useful lives <strong>cut depreciation</strong>; capitalising software moves costs to the balance sheet, <strong>cutting expenses</strong> now. Both lift profit without any change in the business.</p>' },
        { q: 'Where on the quality spectrum might this sit?', a: '<p>At least <strong>compliant but aggressive</strong>; if the sales aren’t real or the lives are unjustified, it could be a departure from the rules.</p>' },
        { q: 'Which part of the fraud triangle does the bonus represent?', a: '<p><strong>Motivation</strong> (pressure): the CFO gains personally from hitting the targets.</p>' }
      ]
    },
    questions: [
      { stem: 'Which of the following most likely signals aggressive revenue recognition?',
        options: [
          { text: 'Receivables growing much faster than revenue', correct: true },
          { text: 'Operating cash flow growing faster than net income', tag: 'sign', why: 'Cash running ahead of profit is a sign of good earnings quality.' },
          { text: 'Revenue growth in line with peers', tag: 'sign', why: 'Growth in line with peers is not a warning sign.' }
        ],
        explain: 'If customers owe more and more relative to sales, some sales may be early or not real.' },
      { stem: 'Extending the useful lives of equipment, with no change in how it is used, most likely:',
        options: [
          { text: 'raises reported profit', correct: true },
          { text: 'lowers reported profit', tag: 'sign', why: 'Longer lives mean lower yearly depreciation, so profit rises.' },
          { text: 'raises operating cash flow', tag: 'formula', why: 'Depreciation is not a cash item; cash flow doesn’t change.' }
        ],
        explain: 'Lower depreciation expense lifts profit without any extra cash.' },
      { stem: 'The three parts of the fraud triangle are:',
        options: [
          { text: 'motivation, opportunity and rationalisation', correct: true },
          { text: 'revenue, expenses and assets', tag: 'misread', why: 'Those are areas where manipulation shows up, not the conditions that allow it.' },
          { text: 'auditors, regulators and boards', tag: 'misread', why: 'These are checks on fraud, not its conditions.' }
        ],
        explain: 'Fraud is likelier when people have a reason, a chance and a way to justify it to themselves.' },
      { stem: 'A company truthfully reports that most of this year’s profit came from a one-off asset sale. Its reports show:',
        options: [
          { text: 'high reporting quality but low earnings quality', correct: true },
          { text: 'low reporting quality and low earnings quality', tag: 'formula', why: 'The report is honest, so reporting quality is high.' },
          { text: 'high reporting quality and high earnings quality', tag: 'formula', why: 'One-off gains aren’t sustainable, so earnings quality is low.' }
        ],
        explain: 'Honest reporting of profit that won’t recur.' }
    ],
    cards: [
      ['Reporting quality vs earnings quality', 'Reporting: does it faithfully show what happened? Earnings: are the profits sustainable and adequate?'],
      ['The quality spectrum, best to worst', 'Sustainable and useful; compliant but low-quality earnings; biased choices; departures from the rules; fictitious transactions.'],
      ['Fraud triangle', 'Motivation, opportunity, rationalisation.'],
      ['Warning signs of aggressive accounting', 'Receivables or inventory outgrowing sales, profit up with cash flow down, more capitalised costs, repeated one-off charges, auditor changes.'],
      ['Cookie-jar reserves', 'Over-provisioning in good years to release into profit in bad years: conservative bias that still misleads.']
    ]
  });

  Rd({
    id: 'r1-fsa-11',
    walk: { intro: "Net margin 10%, asset turnover 1.2, assets twice equity.", steps: ["Return on assets: 10% × 1.2 = 12%.", "Financial leverage: 2.", "ROE: 12% × 2 = <b>24%</b>."], end: "Half of this ROE comes from borrowing; the business itself earns 12% on its assets." },
    struggle: 'So many ratios. The way through is to group them by the question they answer, then use DuPont to see what really drives return on equity.',
    flow: 'Ratios answer four questions: how efficiently assets are used (activity), whether bills can be paid (liquidity), whether debt is manageable (solvency), and how profitable the business is. DuPont ties several of them together to explain return on equity.',
    ideas: [
      { h: 'Activity ratios: how hard assets work',
        p: 'Receivables turnover = revenue ÷ average receivables; days sales outstanding = 365 ÷ that. Inventory turnover = cost of sales ÷ average inventory; days of inventory = 365 ÷ that. Payables turnover works the same way with purchases.',
        eg: 'A grocer turns its stock over every week; a jeweller might take months. High inventory turnover is normal for groceries.',
        trap: 'Inventory turnover uses cost of sales, not revenue.' },
      { h: 'Liquidity and solvency ratios',
        p: 'Liquidity: current, quick and cash ratios, and the cash conversion cycle. Solvency: debt-to-equity, debt-to-assets, financial leverage (average assets ÷ average equity), and interest coverage (EBIT ÷ interest).',
        eg: 'A company earning EBIT of 200 with interest of 40 covers its interest five times.',
        trap: 'High coverage today can fall fast if profits are volatile; look at the trend too.' },
      { h: 'Profitability ratios',
        p: 'Margins (gross, operating, net) compare profit with revenue. Return on assets and return on equity compare profit with what was invested.',
        eg: 'A supermarket may earn a 2% net margin but turn its assets over three times a year; a luxury brand earns a 20% margin but turns assets slowly.',
        trap: 'A high margin with very low turnover can give a lower return than a thin margin with high turnover.' },
      { h: 'DuPont: three levers behind ROE',
        p: 'ROE = net margin × asset turnover × financial leverage = (net income ÷ revenue) × (revenue ÷ assets) × (assets ÷ equity). It shows whether ROE comes from profitability, efficiency or borrowing.',
        eg: 'Two companies both earn 30% ROE. One does it with high margins; the other with heavy borrowing. The second is riskier.',
        trap: 'Rising ROE driven only by more leverage is not a sign of a better business.' }
    ],
    case: {
      title: 'Taking apart ROE at Kaveri Tools',
      intro: '<p style="margin-top:0">Kaveri Tools (₹ crore): revenue <strong>1,500</strong>, cost of sales <strong>900</strong>, net income <strong>120</strong>, average total assets <strong>1,000</strong>, average equity <strong>400</strong>, average receivables <strong>125</strong>, average inventory <strong>150</strong>, EBIT <strong>200</strong>, interest <strong>40</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Net profit margin?', unit: ' %', ans: 8, tol: 0.01, dp: 2, hint: 'Net income ÷ revenue.', show: '120 ÷ 1,500' },
        { ask: 'Asset turnover?', ans: 1.5, tol: 0.005, dp: 2, hint: 'Revenue ÷ average assets.', show: '1,500 ÷ 1,000' },
        { ask: 'Financial leverage (assets ÷ equity)?', ans: 2.5, tol: 0.005, dp: 2, hint: 'Average assets ÷ average equity.', show: '1,000 ÷ 400' },
        { ask: 'ROE from DuPont?', unit: ' %', ans: 30, tol: 0.01, dp: 2, wrong: [{ v: 12, tol: 0.01, msg: 'That is return on assets (8% × 1.5). Multiply by leverage too.' }], hint: 'Margin × turnover × leverage.', show: '8% × 1.5 × 2.5' },
        { ask: 'Days of inventory on hand (365-day year)?', ans: 60.83, tol: 0.01, dp: 2, wrong: [{ v: 36.5, tol: 0.01, msg: 'Inventory turnover uses cost of sales (900), not revenue.' }], hint: 'Inventory turnover = 900 ÷ 150 = 6; days = 365 ÷ 6.', show: '365 ÷ 6' }
      ],
      done: 'Kaveri’s 30% ROE rests on an 8% margin, 1.5 asset turns and 2.5× leverage. Without borrowing, the same business would earn 12% on its assets.'
    },
    questions: [
      { stem: 'A company has a net margin of 5%, asset turnover of 2.0 and financial leverage of 3.0. Its ROE is:',
        options: [
          { text: '30%', correct: true },
          { text: '10%', tag: 'formula', why: 'That is return on assets. Multiply by leverage as well.' },
          { text: '15%', tag: 'formula', why: 'This leaves out asset turnover.' }
        ],
        explain: '5% × 2.0 × 3.0 = 30%.' },
      { stem: 'A company’s receivables turnover is 8. Its days sales outstanding (365-day year) is closest to:',
        options: [
          { text: '45.6 days', correct: true },
          { text: '8.0 days', tag: 'formula', why: 'That is the turnover itself. Divide 365 by it.' },
          { text: '2,920 days', tag: 'formula', why: 'This multiplies instead of dividing.' }
        ],
        explain: '365 ÷ 8 = 45.6 days.' },
      { stem: 'EBIT is 300 and interest expense is 60. The interest coverage ratio is:',
        options: [
          { text: '5.0', correct: true },
          { text: '0.2', tag: 'formula', why: 'This divides the wrong way round.' },
          { text: '240', tag: 'formula', why: 'This subtracts; coverage is a ratio.' }
        ],
        explain: '300 ÷ 60 = 5.0.' },
      { stem: 'ROE rose from 12% to 18% while net margin and asset turnover were unchanged. The rise most likely came from:',
        options: [
          { text: 'higher financial leverage', correct: true },
          { text: 'better cost control', tag: 'formula', why: 'Better cost control would raise the net margin, which was unchanged.' },
          { text: 'faster inventory turnover', tag: 'formula', why: 'That would raise asset turnover, which was unchanged.' }
        ],
        explain: 'With the other two DuPont factors flat, only leverage can explain the change.' }
    ],
    cards: [
      ['Three-step DuPont', 'ROE = net margin × asset turnover × financial leverage.'],
      ['Days sales outstanding', '365 ÷ receivables turnover (revenue ÷ average receivables).'],
      ['Days of inventory on hand', '365 ÷ inventory turnover (cost of sales ÷ average inventory).'],
      ['Interest coverage', 'EBIT ÷ interest expense.'],
      ['Four groups of ratios', 'Activity, liquidity, solvency, profitability.']
    ]
  });

  Rd({
    id: 'r1-fsa-12',
    walk: { intro: "Revenue 200, growing 10%. Cost of sales 60% of revenue, fixed costs 50, no debt, tax 25%.", steps: ["Revenue: 200 × 1.10 = 220.", "Gross profit: 40% × 220 = 88.", "EBIT: 88 − 50 = 38.", "Net income: 38 × 0.75 = <b>28.5</b>."] },
    struggle: 'Forecasting needs judgment at every line: what drives revenue, which costs are fixed, and how working capital follows sales.',
    flow: 'Start with revenue, the line everything else hangs on. Forecast costs as fixed amounts or as percentages of revenue. Work down to net income, then forecast the balance sheet items that move with sales, and check the result makes sense.',
    ideas: [
      { h: 'Revenue first, from its drivers',
        p: 'Forecast revenue from what drives it: volume × price, number of stores × sales per store, market size × share, or a simple growth rate. Use history, the company’s guidance and the industry outlook.',
        eg: 'A coffee chain’s revenue = number of cafés × sales per café. Opening 20 new cafés drives growth more than a small price rise.',
        trap: 'A growth rate copied from the past ignores what is changing now.' },
      { h: 'Costs: fixed, variable or mixed',
        p: 'Some costs move with revenue (materials, sales commissions); others are fixed in the short run (rent, head-office salaries). Forecasting gross margin as a percentage and overheads as fixed plus variable parts shows operating leverage.',
        eg: 'Rent stays the same whether the café sells 100 or 200 coffees a day; milk and cups grow with sales.',
        trap: 'Treating all costs as a percentage of revenue hides operating leverage.' },
      { h: 'Working capital follows sales',
        p: 'Forecast receivables, inventory and payables using days: receivables = revenue × days sales outstanding ÷ 365, and so on. Growth ties up cash in working capital.',
        eg: 'If customers take 45 days to pay and revenue grows to ₹1,080 crore, receivables will be about ₹133 crore.',
        trap: 'A fast-growing company can be profitable and still run short of cash because working capital grows.' },
      { h: 'Check the model with scenarios',
        p: 'Test the forecast against history, peers and common sense. Build scenarios (base, upside, downside) and sensitivity to the key drivers, so you know which assumptions matter most.',
        eg: 'If a 1% change in gross margin moves profit by 15%, margin is the assumption to research hardest.',
        trap: 'A precise-looking model is not more accurate; its output is only as good as its drivers.' }
    ],
    case: {
      title: 'Next year for Godavari Appliances',
      intro: '<p style="margin-top:0">Godavari Appliances had revenue of <strong>₹1,000 crore</strong>. You forecast <strong>8%</strong> growth, a gross margin of <strong>40%</strong>, selling and admin costs of <strong>₹150 crore fixed plus 10% of revenue</strong>, interest of <strong>₹20 crore</strong> and a <strong>25%</strong> tax rate. Customers take <strong>45 days</strong> to pay. Give answers to one decimal.</p>',
      steps: [
        { ask: 'Forecast revenue (₹ crore)?', ans: 1080, tol: 0.06, dp: 1, hint: '1,000 × 1.08.', show: '1,000 × 1.08' },
        { ask: 'Gross profit?', ans: 432, tol: 0.06, dp: 1, hint: '40% of revenue.', show: '0.40 × 1,080' },
        { ask: 'EBIT (gross profit − selling and admin)?', ans: 174, tol: 0.06, dp: 1, wrong: [{ v: 282, tol: 0.06, msg: 'Include the variable part of selling and admin: 150 + 0.10 × 1,080 = 258.' }], hint: 'Selling and admin = 150 + 108 = 258.', show: '432 − 258' },
        { ask: 'Net income?', ans: 115.5, tol: 0.06, dp: 1, wrong: [{ v: 130.5, tol: 0.06, msg: 'Take off interest before tax: (174 − 20) × 0.75.' }], hint: '(EBIT − interest) × (1 − tax).', show: '154 × 0.75' },
        { ask: 'Forecast receivables (365-day year)?', ans: 133.2, tol: 0.06, dp: 1, hint: 'Revenue × 45 ÷ 365.', show: '1,080 × 45 ÷ 365' }
      ],
      done: 'Godavari earns ₹115.5 crore but must also fund about ₹133 crore of receivables; if they were ₹123 crore last year, growth ties up about ₹10 crore more cash.'
    },
    questions: [
      { stem: 'Revenue of 500 is forecast to grow 6%. Next year’s revenue is:',
        options: [
          { text: '530', correct: true },
          { text: '506', tag: 'input', why: 'This adds 6 rather than 6%.' },
          { text: '471.7', tag: 'sign', why: 'This divides by 1.06 instead of multiplying.' }
        ],
        explain: '500 × 1.06 = 530.' },
      { stem: 'Forecast revenue is 730 and days sales outstanding is 36.5. Forecast receivables are:',
        options: [
          { text: '73', correct: true },
          { text: '20', tag: 'formula', why: 'This divides revenue by DSO. Multiply revenue by DSO and divide by 365.' },
          { text: '26,645', tag: 'formula', why: 'Divide by 365 as well.' }
        ],
        explain: '730 × 36.5 ÷ 365 = 73.' },
      { stem: 'Forecasting every cost as a fixed percentage of revenue most likely:',
        options: [
          { text: 'understates the effect of operating leverage', correct: true },
          { text: 'overstates the effect of operating leverage', tag: 'sign', why: 'With all costs variable, profit moves only in proportion to revenue, so leverage is understated.' },
          { text: 'has no effect on the forecast', tag: 'formula', why: 'It changes how profit responds to revenue.' }
        ],
        explain: 'Fixed costs make profit swing more than revenue; ignoring them removes that effect.' },
      { stem: 'The best first step in building a forecast model is usually to:',
        options: [
          { text: 'forecast revenue from its drivers', correct: true },
          { text: 'forecast the tax rate', tag: 'formula', why: 'Tax comes near the end, after revenue and costs.' },
          { text: 'forecast the dividend', tag: 'formula', why: 'Dividends depend on earnings, which depend on revenue.' }
        ],
        explain: 'Most other lines depend on revenue.' }
    ],
    cards: [
      ['First line to forecast', 'Revenue, from its drivers (volume × price, stores × sales per store, market × share).'],
      ['Forecasting receivables', 'Revenue × days sales outstanding ÷ 365.'],
      ['Why split fixed and variable costs', 'To capture operating leverage: profit swings more than revenue.'],
      ['Why growth can strain cash', 'Working capital (receivables and inventory) grows with sales and ties up cash.'],
      ['Scenario and sensitivity analysis', 'Test base, upside and downside cases and find which drivers matter most.']
    ]
  });
})();
