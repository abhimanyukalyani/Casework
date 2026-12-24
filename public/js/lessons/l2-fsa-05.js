/* Level II Financial Statement Analysis, Learning Module 5: Evaluating Quality of Financial Reports.
   Original teaching text written for this site. */
LESSON('r2-fsa-05', {
  minutes: 110,
  why: 'Every valuation starts from reported numbers, so before you trust a forecast you must know how far you can trust the reports behind it. This chapter gives you a method: what high quality means, how it goes wrong, which ratios and models raise the alarm, and how to judge earnings, cash flow and the balance sheet one after another. One invented company, Marlow Instruments, runs through the chapter, and by the end you will have taken a very good-looking year apart. The next chapter uses these skills inside a full analysis.',
  before: ['r1-fsa-10', 'r1-fsa-07', 'r1-fsa-04', 'r2-fsa-01'],
  outcomes: [
    'Use a conceptual framework to assess the quality of a company’s financial reports',
    'Explain the problems that can lower the quality of financial reports',
    'Describe the steps for evaluating the quality of financial reports',
    'Evaluate the quality of a company’s financial reports, including with quantitative models',
    'Describe the indicators of earnings quality',
    'Describe what sustainable, or persistent, earnings are',
    'Explain mean reversion in earnings and how the size of accruals changes its speed',
    'Evaluate the earnings quality of a company',
    'Evaluate the cash flow quality of a company',
    'Describe the indicators of balance sheet quality',
    'Evaluate the balance sheet quality of a company',
    'Describe the indicators of cash flow quality',
    'Describe where to find information about a company’s risk'
  ],
  sections: [
    { id: 'framework', h: 'Two questions behind every set of accounts', los: [0], blocks: [
      { p: 'Think of a weather report. One question is whether the report is accurate. Another is whether the weather is any good. An honest report of a storm is a good report of bad weather. Company accounts work the same way, and mixing up the two questions is the commonest mistake in this topic.' },
      { def: ['Financial reporting quality', 'How useful the reports are for making decisions. High-quality reports are relevant, complete, neutral and free from error, so they show the economic reality of the period and the position at its end.'] },
      { def: ['Results quality (earnings quality)', 'How good the results themselves are. High-quality earnings give an adequate return on the capital invested and come from activities the company can probably keep up.'] },
      { p: 'The term **earnings quality** is often used loosely to cover the results, the cash flow and the balance sheet together. Whatever the label, the framework is two questions asked in order. First, do the reports follow the accounting rules and are they useful for decisions? Second, are the earnings adequate and sustainable?' },
      { table: { caption: 'How the two questions combine', head: ['', 'Low reporting quality', 'High reporting quality'], rows: [
        ['High results quality', 'Good results, but you cannot see them clearly, so you cannot be confident they are good', 'The best case: earnings you can trust and can expect to continue, which supports a higher value'],
        ['Low results quality', 'The worst case: weak results hidden behind weak reporting', 'Poor or one-off results, honestly reported. You can still analyse the company properly']
      ] } },
      { p: 'Reporting quality comes first for a reason. If the reports are poor, you cannot judge the results at all, because the evidence you would use is the thing in doubt. Good reporting makes the second question answerable. It does not make the answer favourable.' },
      { eg: 'A shipping firm sells its head office and reports the gain on its own line, clearly labelled as a one-time sale. Reporting quality is high. Earnings quality for that year is low, because the building can only be sold once.' },
      { p: 'Why does this matter for value? Higher-quality earnings are worth more. They last longer, so each unit of them supports more future cash flow, and they are more certain, so investors ask for a lower return. Low quality in either sense should lead you to cut the forecast, raise the required return, or both.' },
      { trap: 'If a vignette says that results fell sharply because of a one-off event that the notes explain fully, do not mark down the reporting quality. The reporting is good. It is the results that are weak.' },
      { key: 'Ask first whether the reports are compliant and useful, and only then whether the earnings are adequate and sustainable.' }
    ] },

    { id: 'spectrum', h: 'The quality spectrum, from trustworthy to fictitious', los: [0], blocks: [
      { p: 'Quality is not a yes or no. Put the two questions together and you get a scale that runs from the best reports to outright invention. GAAP here means whichever accounting standards the company must follow, IFRS or US GAAP.' },
      { fig: { type: 'flow', title: 'The quality spectrum, best at the start', steps: [
        ['1. Compliant and useful, high-quality earnings', 'Adequate and sustainable'],
        ['2. Compliant and useful, low-quality earnings', 'Inadequate or not sustainable'],
        ['3. Compliant, but biased choices', 'Useful information is distorted'],
        ['4. Compliant, but earnings are managed', 'Real activity or estimates bent to hit a number'],
        ['5. Non-compliant accounting', 'The rules are broken'],
        ['6. Fictitious transactions', 'The events never happened']
      ] } },
      { p: 'At level 1 both questions get a yes. At level 2 the reports are fine but the return is too low or cannot last. From level 3 onwards the reports themselves are the problem.' },
      { h3: 'Levels 3 and 4: inside the rules, yet misleading' },
      { p: '**Biased choices** keep to the rules but lean one way. **Aggressive** choices raise reported performance now: long asset lives, small bad debt allowances, early revenue. **Conservative** choices lower it now, which often raises it later. Bias also covers presentation, such as pushing a flattering home-made profit measure while hiding the official one.' },
      { p: '**Earnings management** goes a step further. It can be done with estimates, called accounting or accrual earnings management. It can also be done with real decisions, such as cancelling research or training so that this quarter’s profit meets a target. The second kind is hard to spot, because the accounting records a genuine event correctly.' },
      { h3: 'Levels 5 and 6: outside the rules' },
      { p: 'At level 5 a real event is recorded wrongly, for example ordinary repairs booked as an asset. At level 6 there is no event at all: invented customers, false invoices, cash that does not exist. Ratios built on such accounts mean nothing, so the right response is to stay away, not to adjust.' },
      { eg: 'Three builders use the same crane, which really lasts 10 years. One depreciates it over 10 years, which is neutral. One uses 14 years, which can be argued but is aggressive. The third records a crane it never bought. Same rule book, three places on the spectrum.' },
      { trap: 'Conservative is not the same as high quality. A provision that is too large hides profit today and lets managers release it in a bad year. Neutral reporting is the aim, and a bias in either direction lowers quality.' },
      { key: 'Quality falls in steps: sound and sustainable, sound but unsustainable, biased, managed, non-compliant, fictitious.' }
    ] },

    { id: 'amount-timing', h: 'Problem type 1: the wrong amount or the wrong period', los: [1], blocks: [
      { p: 'Reporting problems fall into two families. The first is about **measurement and timing**: an item is recorded at the wrong amount or in the wrong period. The second, in the next section, is about **classification**: the amount is right but it sits in the wrong place.' },
      { p: 'Double entry is your best friend here. If profit is too high, something on the balance sheet must be wrong as well: an asset is too high or a liability is too low. So every income statement trick leaves a mark on the balance sheet, and that is where you look for it.' },
      { table: { caption: 'Common amount and timing problems and the mark each one leaves', head: ['What is done', 'Effect on profit now', 'Mark on the balance sheet', 'What you may notice'], rows: [
        ['Revenue booked early or invented', 'Too high', 'Receivables or contract assets too high', 'Receivables grow faster than sales'],
        ['Running costs capitalised', 'Too high', 'Fixed or intangible assets too high', 'Assets grow faster than sales; margins beat peers'],
        ['Depreciation, bad debts or write-downs too small', 'Too high', 'Assets too high', 'Long lives, falling allowances, slow stock'],
        ['Expenses or provisions left out', 'Too high', 'Liabilities too low', 'Accruals fall while activity rises'],
        ['Provisions too large, revenue held back', 'Too low now, too high later', 'Liabilities too high', 'Large charges, later “releases” to profit']
      ] } },
      { h3: 'Timing tricks reverse' },
      { p: 'Moving profit between years does not create any. What is borrowed from next year has to be paid back next year, and the hole must be filled with something larger if the trend is to survive.' },
      { worked: { title: 'Worked example: the treadmill of early revenue', setup: 'A company truly earns a profit of 40 each year ($ millions). In year 1 it books 10 of year 2’s sales early. Those sales cost 6 to supply, so they carry a profit of 4.',
        steps: [
          'Year 1 reported profit: `40 + 4 = 44`',
          'Year 2 has lost those sales, so with no further tricks: `40 − 4 = 36`',
          'Reported change in year 2: `36 ÷ 44 − 1 = **−18.2%**`, although the true business did not change',
          'To report 44 again, year 2 must fill its own hole of 4 and add another 4, so it needs early profit of `44 − 36 = 8`',
          'At a profit of 4 for each 10 of sales, that takes `8 ÷ 4 × 10 = **20**` of year 3’s sales'
        ],
        answer: 'The first year needed 10 of early sales. Standing still in the second needs 20. This is why small timing tricks so often grow into large ones, and why a sudden collapse can follow years of smooth growth.' } },
      { worked: { title: 'Worked example: a cookie jar', setup: 'Another company truly earns 40 in both years. In year 1 it books a provision that is 10 larger than needed. In year 2 it finds the 10 is “no longer required” and releases it.',
        steps: [
          'Year 1 reported profit: `40 − 10 = 30`',
          'Year 2 reported profit: `40 + 10 = 50`',
          'Reported growth: `50 ÷ 30 − 1 = **66.7%**`'
        ],
        answer: 'Two identical years look like a strong recovery. This is common when a new chief executive takes over: the bad year is blamed on the old team and the good year goes to the new one. It is often called big bath accounting.' } },
      { tip: 'When you are given a trick, write the double entry first. “Profit too high, so which asset is too high or which liability is too low?” The answer tells you which ratio will move.' },
      { key: 'Wrong amounts and wrong timing always leave a mark on the balance sheet, and timing gains reverse in later periods.' }
    ] },

    { id: 'classification', h: 'Problem type 2: the right amount in the wrong place', los: [1], blocks: [
      { p: 'Analysts do not treat all lines equally. Operating profit gets a high multiple and a one-off gain gets none. Operating cash flow is praised and borrowing is not. So managers can gain a lot by moving an item from one line to another, even when total profit and total cash do not change at all.' },
      { list: [
        '**Income statement.** Ordinary costs are labelled “special” or “non-recurring”, which lifts core profit. One-off gains go the other way and are tucked into revenue or operating income.',
        '**Balance sheet.** Overdue receivables are moved to long-term assets, or sold or transferred to a related company, so that days sales outstanding looks healthy. Slow stock is moved out of current inventory.',
        '**Cash flow statement.** Operating payments are shown as investing, or money borrowed is shown as operating receipts. Total cash is right but operating cash flow is flattered.',
        '**Revenue shown gross instead of net.** An agent that arranges a sale should report only its commission. Showing the whole ticket price leaves profit the same and makes the company look far bigger.'
      ] },
      { worked: { title: 'Worked example: shifting costs into “special items”', setup: 'Dunmore Paper has sales of 500 and ordinary operating costs of 440 ($ millions). It labels 15 of those ordinary costs “restructuring” and shows them below its core operating profit.',
        steps: [
          'True core operating profit: `500 − 440 = 60`, a margin of `60 ÷ 500 = 12.0%`',
          'Costs left above the line: `440 − 15 = 425`',
          'Core operating profit as presented: `500 − 425 = 75`, a margin of `75 ÷ 500 = 15.0%`',
          'Profit after special items: `75 − 15 = 60`, exactly as before',
          'If an analyst values core operating profit at 10 times, the label adds `15 × 10 = **$150**` million of apparent value'
        ],
        answer: 'Nothing was hidden in total, and an auditor checking the final profit would find it correct. The harm is done to anyone who forecasts from the core line.' } },
      { p: 'The clues are patterns over time. Special charges that appear nearly every year are not special. If core margins rise in just the years when special charges are large, costs are probably being moved. For receivables, look for a new line called long-term or “other” receivables that appears when current receivables fall.' },
      { eg: 'A student moves a pizza bill from “food” to “emergency repairs”. The bank balance is the same, but the food budget now looks wonderfully under control. You would only notice by reading the repairs list.' },
      { trap: 'Classification problems do not change net income, so a test that compares only net income across years or companies will miss them. Look at the subtotals.' },
      { key: 'Misclassification leaves the totals right and the subtotals wrong, so read what sits inside core profit, current assets and operating cash flow.' }
    ] },

    { id: 'acquisitions', h: 'Quality problems that arrive with mergers and acquisitions', los: [1], blocks: [
      { p: 'The accounting for business combinations was taught in the first module of this subject. Here the question is different: how does buying companies make the reports harder to trust? A company with slowing growth or weak cash flow has two reasons to buy others. It gains their numbers, and it gains a fog in which years are no longer comparable.' },
      { h3: 'Bought operating cash flow' },
      { p: 'The price of a target is an investing outflow. The target’s receivables and inventory come with it. When the acquirer later collects those receivables, the cash is an operating inflow. So the cost of the working capital is in one section and its recovery is in another, more admired, section.' },
      { worked: { title: 'Worked example: operating cash flow that was paid for', setup: 'Averil Group’s own business produces operating cash flow of 50 ($ millions). It buys a target for 140 in cash. The target brings receivables of 30, inventory of 20 and payables of 10. Over the next year Averil lets that working capital run down to 15.',
        steps: [
          'Working capital acquired: `30 + 20 − 10 = 40`',
          'Cash released by running it down: `40 − 15 = 25`',
          'Reported operating cash flow: `50 + 25 = **75**`',
          'Share that came from the acquired working capital: `25 ÷ 75 = 33.3%`'
        ],
        answer: 'Operating cash flow looks 50% better than the 50 the business earns. The 25 was bought as part of the 140, and it cannot be repeated unless Averil keeps buying companies.' } },
      { h3: 'Bought growth' },
      { worked: { title: 'Worked example: separating organic growth', setup: 'Averil’s sales rise from 500 to 620. The notes say the target contributed 90 since the purchase date.',
        steps: [
          'Reported growth: `620 ÷ 500 − 1 = **24%**`',
          'Sales without the target: `620 − 90 = 530`',
          'Organic growth: `530 ÷ 500 − 1 = **6%**`'
        ],
        answer: 'The existing business grew 6%, not 24%. **Organic growth** is growth without acquisitions, and it is the figure to forecast from.' } },
      { h3: 'Other things to watch' },
      { list: [
        '**Goodwill instead of amortising assets.** Goodwill is tested for impairment and, in listed companies’ consolidated accounts, not amortised. Placing less of the price in customer lists or technology and more in goodwill lowers future amortisation and lifts future profit.',
        '**Over-large provisions at the purchase date.** Extra liabilities recorded for the target raise goodwill, not expense. Released later, they flow into profit.',
        '**Results held back before the deal.** The target delays sales or speeds up costs just before closing, so the combined company starts with a flattering burst. This is sometimes called spring-loading.',
        '**Shares used as payment.** When a company plans to pay in shares, a higher share price buys more. That is a motive to flatter earnings before the offer.',
        '**Broken comparisons.** Ratios before and after the deal describe different companies. Look for pro forma figures that show both years as if already combined.'
      ] },
      { trap: 'The purchase price of a business never passes through operating cash flow. Do not call a serial acquirer’s strong operating cash flow high quality until you have set the acquisition spending beside it.' },
      { key: 'Acquisitions can buy growth, operating cash flow and future profit releases, so separate organic results from acquired ones.' }
    ] },

    { id: 'economic-reality', h: 'When following the rules still misses economic reality', los: [1], blocks: [
      { p: 'Sometimes nobody has done anything wrong and the reports still mislead. The standards force a single treatment on messy events, and that treatment may put a cost in one year when, in truth, it belongs to many. An analyst is free to correct this. The company is not.' },
      { h3: 'Costs that really belong to other years' },
      { p: 'An **impairment** charge says that an asset is worth less than its carrying amount. Often the asset has been losing value for years, so past depreciation was too low and past profit too high. A **restructuring** charge can be the same, or it can be a cost whose benefit comes later. **Revisions of estimates**, such as a warranty provision topped up in one go, repair past under-charging in the current year.' },
      { worked: { title: 'Worked example: spreading an impairment back over the years that caused it', setup: 'A machine costs 300 and is depreciated over 10 years, so 30 a year. Profit before this depreciation is a steady 100. At the end of year 5, after charging that year’s depreciation, the company also books an impairment of 90.',
        steps: [
          'Reported profit, years 1 to 4: `100 − 30 = 70` each year',
          'Reported profit, year 5: `100 − 30 − 90 = −20`',
          'Total cost of using the machine over the five years: `5 × 30 + 90 = 240`',
          'Economic cost for each year: `240 ÷ 5 = 48`',
          'Adjusted profit for every year: `100 − 48 = **52**`',
          'Check the totals: `4 × 70 − 20 = 260` and `5 × 52 = 260`'
        ],
        answer: 'The reported story is four fine years and one disaster. The economic story is five years at 52. If you forecast from 70 you repeat the old error, and if you forecast from −20 you make a new one.' } },
      { p: 'Do not simply cross such charges out as “non-recurring”. Ask what they say about past earnings and about the right level of cost in the future.' },
      { h3: 'Things the statements leave out or place elsewhere' },
      { list: [
        '**Home-grown intangibles.** Brands, data and most research are expensed as incurred, so a firm that depends on them shows low assets and a high return on assets.',
        '**Other comprehensive income (OCI).** Some real gains and losses, such as certain changes in the value of securities, pensions and foreign operations, bypass net income. Check whether they are large and whether they always point the same way.',
        '**Structures built around a rule.** A contract can be written so that a commitment escapes the balance sheet. The balance sheet section of this chapter shows how to add it back.',
        '**Off-market terms with related parties.** A sale to the owner’s other company may be recorded correctly at a price no stranger would pay.'
      ] },
      { eg: 'You skip the dentist for five years and then pay one large bill. Your bank statement shows four cheap years and one expensive one. The honest view is that your teeth cost something every year.' },
      { trap: 'An impairment improves later years. The asset base is smaller, so depreciation falls and return on assets rises, with no change in the business. Strip this out before you praise a “turnaround”.' },
      { key: 'Compliant accounts can still put costs in the wrong years or leave resources out, so restate them to match when value was really gained or lost.' }
    ] },

    { id: 'steps', h: 'Seven steps for evaluating a set of reports', los: [2, 3], blocks: [
      { p: 'Hunting at random through an annual report is slow. The following order takes you from context, to comparison, to tests. It is a guide, not a ritual, so go back to an earlier step whenever a later one surprises you.' },
      { fig: { type: 'flow', title: 'The order of work', steps: [
        ['1. Know the business', 'Industry, economics, what drives profit'],
        ['2. Know the managers', 'Pay, insider sales, related parties, pressure'],
        ['3. Find the key accounting areas', 'Where judgement moves profit most'],
        ['4. Compare', 'Over time and with peers'],
        ['5. Check for warning signs', 'Receivables, stock, cash against profit'],
        ['6. Look inside the group', 'Shifting between segments or countries'],
        ['7. Use quantitative tools', 'Models that estimate the odds']
      ] } },
      { list: [
        '**Know the business and industry.** Decide in advance what revenue, margins and cash flow should look like. A construction firm with long contracts normally has large contract assets. A supermarket does not.',
        '**Know the managers.** Motive comes from bonuses, share options, debt covenants and planned share sales. Opportunity comes from weak boards and controls. Read the notes on related parties.',
        '**Find the key accounting areas.** These are the policies and estimates where a small change moves profit a lot: revenue recognition, capitalisation, useful lives, allowances.',
        '**Compare.** Set statements and ratios against past years and against close competitors. Adjust for policy differences first, or you are comparing rule books.',
        '**Check warning signs.** Growth in receivables or inventory ahead of sales, operating cash flow behind profit, rising capitalised costs, gains hidden in revenue.',
        '**Look inside the group.** A company in many segments or countries can move sales or costs to the part that investors value most.',
        '**Use quantitative tools.** A model does not prove anything, but it tells you where to dig.'
      ] },
      { worked: { title: 'Worked example: step 6, costs moved between segments', setup: 'A group’s star segment has sales of 150 and a reported operating profit of 27 ($ millions). Over the same year “unallocated corporate costs” rose from 10 to 24, with no explanation. Suppose the rise belongs to the star segment.',
        steps: [
          'Reported segment margin: `27 ÷ 150 = 18.0%`',
          'Unexplained rise in corporate costs: `24 − 10 = 14`',
          'Adjusted segment profit: `27 − 14 = 13`',
          'Adjusted segment margin: `13 ÷ 150 = **8.7%**`'
        ],
        answer: 'Group profit is the same either way. The part of the group that investors pay most for may be half as profitable as it looks.' } },
      { h3: 'Meet Marlow Instruments' },
      { p: 'We now apply the steps to one company. Marlow Instruments makes laboratory equipment. Its peers grow sales by 6% to 8% a year. Marlow’s managers receive a bonus if operating profit grows by 15%, and its bank loan has a limit on debt. Both facts are motives. Year 2 looks excellent: sales up 20% and net income up 22.2%.' },
      { table: { caption: 'Marlow Instruments: income statement and cash flow ($ millions)', head: ['', 'Year 1', 'Year 2'], rows: [
        ['Sales', '800', '960'],
        ['Cost of goods sold', '480', '590'],
        ['Gross profit', '320', '370'],
        ['Selling, general and administrative costs (SG&A)', '160', '182'],
        ['Depreciation', '40', '40'],
        ['Operating profit (EBIT)', '120', '148'],
        ['Interest', '12', '16'],
        ['Income tax', '27', '33'],
        ['Net income', '81', '99'],
        ['Cash flow from operations (CFO)', '104', '67'],
        ['Cash flow from investing (CFI)', '−63', '−118']
      ] } },
      { table: { caption: 'Marlow Instruments: balance sheet at year end ($ millions)', head: ['', 'Year 1', 'Year 2'], rows: [
        ['Cash', '60', '50'],
        ['Receivables', '120', '192'],
        ['Inventory', '100', '140'],
        ['Total current assets', '280', '382'],
        ['Property, plant and equipment (PPE), net', '400', '440'],
        ['Capitalised development costs', '40', '78'],
        ['Total assets', '720', '900'],
        ['Payables', '90', '128'],
        ['Accrued expenses', '30', '32'],
        ['Short-term debt', '20', '40'],
        ['Long-term debt', '180', '231'],
        ['Total liabilities', '320', '431'],
        ['Share capital', '150', '150'],
        ['Retained earnings', '250', '319']
      ] } },
      { p: 'Look at growth rates first. Sales rose 20%. Receivables rose `192 ÷ 120 − 1 = 60%`, inventory rose 40% and capitalised development costs rose 95%. Operating cash flow fell from 104 to 67 while net income rose from 81 to 99. Four warning signs in a minute of reading. The rest of the chapter finds out what they are worth.' },
      { key: 'Work from the business and its managers, through key policies and comparisons, to warning signs, segments and models.' }
    ] },

    { id: 'm-score', h: 'The Beneish M-score, one variable at a time', los: [2, 3], blocks: [
      { p: 'The **Beneish model** turns warning signs into one number. Messod Beneish compared companies known to have manipulated earnings with similar ones that had not, and used a statistical method called probit to weight eight ratios. The output is the **M-score**. A probit score is read on the standard normal curve, so it converts directly to a probability.' },
      { formula: 'M = −4.84 + 0.920 × DSR + 0.528 × GMI + 0.404 × AQI + 0.892 × SGI + 0.115 × DEPI − 0.172 × SGAI + 4.670 × Accruals − 0.327 × LEVI', name: 'Beneish M-score', vars: [['DSR', 'days sales receivable index'], ['GMI', 'gross margin index'], ['AQI', 'asset quality index'], ['SGI', 'sales growth index'], ['DEPI', 'depreciation index'], ['SGAI', 'SG&A index'], ['Accruals', '(income before extraordinary items − CFO) ÷ total assets'], ['LEVI', 'leverage index']], where: 'An index compares year t with year t−1, so 1 means “no change”. A higher, less negative, M-score means a higher estimated probability of manipulation.' },
      { table: { caption: 'What each variable measures and why it is there', head: ['Variable', 'How it is built', 'What a high value suggests'], rows: [
        ['DSR', '(Receivables ÷ sales) this year, over the same last year', 'Sales booked early, or terms loosened to win them'],
        ['GMI', 'Gross margin last year, over this year. The order is reversed', 'Margins are falling, which gives a motive'],
        ['AQI', '1 − (PPE + current assets) ÷ total assets this year, over last year', 'More “other” assets, perhaps costs being capitalised'],
        ['SGI', 'Sales this year, over last year', 'Fast growth, which brings pressure to keep it up'],
        ['DEPI', 'Depreciation rate last year, over this year. Rate = depreciation ÷ (depreciation + PPE)', 'Assets are being depreciated more slowly'],
        ['SGAI', '(SG&A ÷ sales) this year, over last year', 'Overheads are less efficient, a possible motive'],
        ['Accruals', '(Income − CFO) ÷ total assets this year. Not an index', 'Profit is not turning into cash'],
        ['LEVI', '(Debt ÷ assets) this year, over last year', 'More debt, so covenants may be a motive']
      ] } },
      { p: 'It helps to sort the eight into two groups. DSR, AQI, DEPI and Accruals pick up **the effects of manipulation** on the accounts. GMI, SGI, SGAI and LEVI pick up **conditions that make manipulation tempting**.' },
      { trap: 'GMI and DEPI are last year over this year. The other indices are this year over last year. The reversal is deliberate: it makes a worsening margin or a slower depreciation rate give a number above 1.' },
      { worked: { title: 'Worked example: Marlow’s eight variables for year 2', setup: 'Use the statements in the previous section. Debt is short-term plus long-term debt: 200 in year 1 and 271 in year 2.',
        steps: [
          'DSR: receivables to sales were `120 ÷ 800 = 0.15` and are now `192 ÷ 960 = 0.20`, so `0.20 ÷ 0.15 = 1.3333`',
          'GMI: gross margin was `320 ÷ 800 = 0.40` and is now `370 ÷ 960 = 0.385417`, so `0.40 ÷ 0.385417 = 1.0378`',
          'AQI: “other” assets were `1 − (400 + 280) ÷ 720 = 0.055556` and are now `1 − (440 + 382) ÷ 900 = 0.086667`, so `0.086667 ÷ 0.055556 = 1.5600`',
          'SGI: `960 ÷ 800 = 1.2000`',
          'DEPI: the rate was `40 ÷ (40 + 400) = 0.090909` and is now `40 ÷ (40 + 440) = 0.083333`, so `0.090909 ÷ 0.083333 = 1.0909`',
          'SGAI: `182 ÷ 960 = 0.189583` against `160 ÷ 800 = 0.20`, so `0.189583 ÷ 0.20 = 0.9479`',
          'Accruals: `(99 − 67) ÷ 900 = 0.0356`',
          'LEVI: `271 ÷ 900 = 0.301111` against `200 ÷ 720 = 0.277778`, so `0.301111 ÷ 0.277778 = 1.0840`'
        ],
        answer: 'Two variables stand out: receivables to sales is up by a third, and the share of “other” assets is up by 56%.' } },
      { worked: { title: 'Worked example: Marlow’s M-score', setup: 'Multiply each variable by its coefficient and add the constant.',
        steps: [
          'DSR: `0.920 × 1.3333 = 1.2267`',
          'GMI: `0.528 × 1.0378 = 0.5480`',
          'AQI: `0.404 × 1.5600 = 0.6302`',
          'SGI: `0.892 × 1.2000 = 1.0704`',
          'DEPI: `0.115 × 1.0909 = 0.1255`',
          'SGAI: `−0.172 × 0.9479 = −0.1630`',
          'Accruals: `4.670 × 0.0356 = 0.1660`, using the unrounded 0.035556',
          'LEVI: `−0.327 × 1.0840 = −0.3545`',
          'Total: `−4.84 + 1.2267 + 0.5480 + 0.6302 + 1.0704 + 0.1255 − 0.1630 + 0.1660 − 0.3545 = **−1.59**`'
        ],
        answer: 'Marlow’s M-score is −1.59. The usual cut-off is −1.78. Since −1.59 is higher (less negative), the model flags Marlow as a possible manipulator.' } },
      { h3: 'Reading the score as a probability' },
      { p: 'The probability of manipulation is the area to the left of M under the standard normal curve, written `N(M)`. For Marlow, `N(−1.59)` is about 5.6%. At the cut-off, `N(−1.78)` is about 3.8%. So the model does not say Marlow is probably cheating. It says the chance is above the level at which an investor should start to dig.' },
      { fig: { type: 'line', title: 'A higher M-score means a higher estimated probability of manipulation', x: 'M-score', y: 'Probability (%)', series: [{ name: 'N(M)', pts: [[-3, 0.13], [-2.48, 0.66], [-2, 2.28], [-1.78, 3.75], [-1.5, 6.68], [-1, 15.87]] }], marks: [{ x: -1.78, y: 3.75, label: 'Cut-off −1.78: 3.8%' }], note: 'Scores to the right of the cut-off are flagged.' } },
      { trap: 'Negative numbers trip people up. −1.59 is higher than −1.78, so it is flagged. −2.60 is lower, so it is not.' },
      { h3: 'What pushed the score up' },
      { p: 'Imagine a company in which nothing changes and profit equals operating cash flow. All seven indices are 1 and Accruals is 0. Its score is `−4.84 + 0.920 + 0.528 + 0.404 + 0.892 + 0.115 − 0.172 − 0.327 = −2.48`, a probability of about 0.7%. That is a handy baseline. Marlow sits 0.89 above it, and we can see which variables put it there.' },
      { fig: { type: 'bars', title: 'What moves Marlow from the steady-company score of −2.48 up to −1.59', dp: 2, items: [['Receivables (DSR)', 0.31, '`0.920 × 0.3333`'], ['Asset quality (AQI)', 0.23, '`0.404 × 0.56`'], ['Sales growth (SGI)', 0.18, '`0.892 × 0.20`'], ['Accruals', 0.17, '`4.670 × 0.0356`'], ['Gross margin (GMI)', 0.02], ['Depreciation (DEPI)', 0.01], ['SG&A (SGAI)', 0.01], ['Leverage (LEVI)', -0.03]] } },
      { p: 'Now the score is useful. It points to receivables first, capitalised costs second and accruals too. Those are the places to open the notes.' },
      { key: 'The M-score weighs eight signs of manipulation; above −1.78 is a flag, and the variables that drove it tell you where to look.' }
    ] },

    { id: 'z-score', h: 'The limits of the M-score, the Altman Z-score and other models', los: [2, 3], blocks: [
      { h3: 'Why −1.78, and what the errors cost' },
      { p: 'A cut-off at a 3.8% probability looks harsh, because most flagged companies are innocent. It is set low on purpose. Holding a manipulator can cost a large part of the investment when the truth comes out. Avoiding an honest company costs only a missed opportunity. When the first mistake costs far more than the second, you accept many false alarms to catch more real cases.' },
      { list: [
        '**Associations, not causes.** The model finds companies that look like past manipulators. An honest firm that is growing fast can score badly.',
        '**It reads only accounting numbers.** Manipulation that leaves no trace in these eight ratios goes unseen.',
        '**It wears out.** Managers know the model. Some now manage the ratios too, and studies have found its predictive power has weakened over time.',
        '**Not all variables carry equal evidence.** DEPI, SGAI and LEVI were not statistically significant in the original study, and SGAI and LEVI have a negative sign, the opposite of the story behind them.',
        '**Definitions vary.** Data services build leverage and accruals in slightly different ways, so check which version you are reading. Banks and insurers need different tools.'
      ] },
      { trap: 'Never write “the M-score proves manipulation”. It estimates a probability and tells you where to look.' },
      { h3: 'The Altman Z-score: a different question' },
      { p: 'The **Altman model** estimates the risk of bankruptcy, not manipulation. The two are linked, because a company near failure has a strong motive to flatter its accounts. Edward Altman combined five ratios, each a view of financial strength.' },
      { formula: 'Z = 1.2 × (NWC ÷ TA) + 1.4 × (RE ÷ TA) + 3.3 × (EBIT ÷ TA) + 0.6 × (MVE ÷ TL) + 1.0 × (Sales ÷ TA)', name: 'Altman Z-score', vars: [['NWC', 'net working capital: current assets − current liabilities'], ['RE', 'retained earnings'], ['TA', 'total assets'], ['EBIT', 'operating profit'], ['MVE', 'market value of equity'], ['TL', 'book value of total liabilities']], where: 'Higher is safer. Below 1.81 signals a high risk of bankruptcy, above 3.00 a low risk, and in between the model gives no clear answer.' },
      { p: 'The five terms measure, in order, short-term liquidity, profits built up over the company’s life, current profitability, the cushion of market value over debts, and how hard the assets work.' },
      { worked: { title: 'Worked example: Marlow’s Z-score', setup: 'Year 2 current liabilities are payables 128, accrued expenses 32 and short-term debt 40. The market value of the equity is 1,293.',
        steps: [
          'Net working capital: `382 − (128 + 32 + 40) = 182`',
          'Liquidity term: `1.2 × 182 ÷ 900 = 0.2427`',
          'Retained earnings term: `1.4 × 319 ÷ 900 = 0.4962`',
          'EBIT term: `3.3 × 148 ÷ 900 = 0.5427`',
          'Market value term: `0.6 × 1,293 ÷ 431 = 1.8000`',
          'Sales term: `1.0 × 960 ÷ 900 = 1.0667`',
          'Total: `0.2427 + 0.4962 + 0.5427 + 1.8000 + 1.0667 = **4.15**`'
        ],
        answer: 'At 4.15 Marlow is well above 3.00, so there is no sign of approaching bankruptcy. It can still be manipulating its accounts. Different models answer different questions.' } },
      { worked: { title: 'Worked example: a company in the danger zone', setup: 'Tarn Foods has total assets of 500, net working capital of −20, retained earnings of 15, EBIT of 20, sales of 550, liabilities of 420 and equity with a market value of 90 ($ millions).',
        steps: [
          'Liquidity: `1.2 × (−20) ÷ 500 = −0.048`',
          'Retained earnings: `1.4 × 15 ÷ 500 = 0.042`',
          'EBIT: `3.3 × 20 ÷ 500 = 0.132`',
          'Market value: `0.6 × 90 ÷ 420 = 0.1286`',
          'Sales: `550 ÷ 500 = 1.100`',
          'Total: `−0.048 + 0.042 + 0.132 + 0.1286 + 1.100 = **1.35**`'
        ],
        answer: 'At 1.35 Tarn is below 1.81: high bankruptcy risk. Nearly all of its score comes from sales. It has little profit, little history and little market value to protect its lenders.' } },
      { p: 'The Z-score has limits of its own. It is a single snapshot, so it ignores the direction of travel. It uses mostly accounting values that assume the company will carry on, and those values can be manipulated. The original weights came from listed manufacturers, so other industries need adapted versions. Later models add market data and follow companies over several years.' },
      { h3: 'Other models' },
      { p: 'Other tools split accruals into a normal part and an unexplained part, as we do in the accruals section, or feed hundreds of data items to machine-learning methods. Some combine manipulation, bankruptcy and governance measures in one screen. All share the same limits: they learn from past cases that were caught, and they give odds, not verdicts.' },
      { tip: 'The two scores run in opposite directions. **M: more is worse** (M for manipulation). **Z: more is safer**, with 1.81 and 3.00 as the gates.' },
      { key: 'The M-score estimates manipulation risk and the Z-score bankruptcy risk; both are screens built on past cases, so use them to direct work, not replace it.' }
    ] },

    { id: 'recurring', h: 'Earnings quality indicator 1: do the earnings recur?', los: [4, 5, 7], blocks: [
      { p: 'High-quality earnings meet two tests. They are **adequate**: they give at least the return investors require on the capital. And they are **sustainable**: they come from activities likely to continue. A company that earns 4% on capital that costs 9% has low-quality earnings, however honestly and steadily it earns them.' },
      { def: ['Sustainable (persistent) earnings', 'Earnings that are expected to recur in future periods, because they come from the normal, continuing operations of the business.'] },
      { p: 'The first job is to separate what recurs from what does not. Gains on asset sales, lawsuit settlements, one-off tax credits, results of discontinued operations and storm damage are the usual non-recurring items. The label the company gives them is a claim, not evidence. Test it against the past.' },
      { worked: { title: 'Worked example: finding Brackwell’s recurring profit', setup: 'Brackwell Foods presents “core operating profit” of 75 for year 5 ($ millions). The notes show that 75 includes a gain of 12 on the sale of land. It excludes “exceptional” reorganisation costs, which over years 1 to 5 were 18, 22, 0, 25 and 20.',
        steps: [
          'Remove the land gain, because Brackwell is not in the business of selling land: `75 − 12 = 63`',
          'Count the exceptional costs: they appear in 4 years out of 5, so they are a normal cost of this business',
          'Average them over the five years: `(18 + 22 + 0 + 25 + 20) ÷ 5 = 17`',
          'Recurring operating profit: `63 − 17 = **46**`',
          'Gap to the headline: `46 ÷ 75 − 1 = **−38.7%**`'
        ],
        answer: 'A forecast should start from 46, not 75. The gain comes out because it will not recur, and the average exceptional cost goes in because it will.' } },
      { p: 'Notice that the average is used, not this year’s 20. The aim is a normal year. Also notice that pro forma or “adjusted” profit measures almost always leave out more costs than gains. Reconcile them to the official figure each time.' },
      { eg: 'Someone tells you their monthly budget balances “except for one-off expenses”. Last month it was a wedding, before that a phone, before that car repairs. The items never repeat, but the category never misses a month.' },
      { trap: 'Excluding a charge because the company calls it non-recurring, when the table in the vignette shows it in most years. Look for the pattern before you normalise.' },
      { key: 'Start a forecast from recurring earnings: remove true one-offs, and put back “special” costs that keep coming back.' }
    ] },

    { id: 'accruals', h: 'Earnings quality indicator 2: accruals and the accruals ratios', los: [4, 7], blocks: [
      { p: 'Every profit figure has two parts. One part arrived in cash. The rest, **accruals**, exists because accounting records sales and costs when they happen, not when cash moves. The cash part is hard to argue with. The accruals part depends on estimates: will this customer pay, will this stock sell, how long will this asset last?' },
      { formula: 'Earnings = Cash component + Accruals component', name: 'The two parts of earnings' },
      { p: 'Accruals are normal and useful. A growing company must have some. But estimates can be wrong or bent, so the larger the accruals part, the lower the quality of earnings on average. To measure it, we look at the change in the net operating assets on the balance sheet. That works because every accrual ends up in a net operating asset.' },
      { formula: 'NOA_t = (Total assets_t − Cash_t) − (Total liabilities_t − Total debt_t)', name: 'Net operating assets', vars: [['NOA_t', 'net operating assets at the end of year t'], ['Cash_t', 'cash and short-term investments'], ['Total debt_t', 'short-term plus long-term borrowing']], where: 'Cash and debt are left out because they are financing items, not operating ones.' },
      { formula: 'Accruals_BS = NOA_t − NOA_(t−1); Ratio_BS = (NOA_t − NOA_(t−1)) ÷ ((NOA_t + NOA_(t−1)) ÷ 2)', name: 'Balance sheet accruals and their ratio', vars: [['Accruals_BS', 'aggregate accruals measured from the balance sheet'], ['Ratio_BS', 'the accruals scaled by average net operating assets']], where: 'Dividing by average NOA lets you compare years and companies of different size.' },
      { formula: 'Accruals_CF = NI − (CFO + CFI); Ratio_CF = (NI − CFO − CFI) ÷ ((NOA_t + NOA_(t−1)) ÷ 2)', name: 'Cash flow accruals and their ratio', vars: [['NI', 'net income'], ['CFO', 'cash flow from operations'], ['CFI', 'cash flow from investing, usually a negative number']], where: 'The denominator is the same average NOA.' },
      { p: 'Why does investing cash flow count? Because this is the broad measure of accruals. Spending on long-lived assets, including capitalised costs, is money that left without passing through profit yet. Including it catches costs that were moved to the balance sheet, which a comparison of net income with CFO alone can miss.' },
      { worked: { title: 'Worked example: Marlow’s balance sheet accruals ratio, year 2', setup: 'Use Marlow’s balance sheet. Total debt is 200 in year 1 and 271 in year 2.',
        steps: [
          'Year 1 net operating assets: `(720 − 60) − (320 − 200) = 660 − 120 = 540`',
          'Year 2 net operating assets: `(900 − 50) − (431 − 271) = 850 − 160 = 690`',
          'Aggregate accruals: `690 − 540 = 150`',
          'Average net operating assets: `(540 + 690) ÷ 2 = 615`',
          'Balance sheet accruals ratio: `150 ÷ 615 = **24.4%**`'
        ],
        answer: 'Net operating assets grew by 150 while net income was 99. Accruals were larger than the whole of net income.' } },
      { worked: { title: 'Worked example: Marlow’s cash flow accruals ratio, year 2', setup: 'Net income is 99, CFO is 67 and CFI is −118.',
        steps: [
          'Add the two cash flows: `67 + (−118) = −51`',
          'Aggregate accruals: `99 − (−51) = 150`',
          'Cash flow accruals ratio: `150 ÷ 615 = **24.4%**`'
        ],
        answer: 'The two methods agree. Marlow reported 99 of profit in a year when operations and investment together used 51 of cash.' } },
      { p: 'They agree here because nothing else changed net operating assets. In practice they often differ. Buying a company with shares, currency translation, revaluations and items that bypass net income all change the balance sheet with no matching line in CFO or CFI. When acquisitions are large, the cash flow version is usually the cleaner one.' },
      { h3: 'Is 24.4% high?' },
      { p: 'A ratio needs a comparison. At the start of year 1 Marlow’s net operating assets were 500. So the year 1 ratio is `(540 − 500) ÷ ((500 + 540) ÷ 2) = 40 ÷ 520 = 7.7%`. Its peers average about 8%. Marlow has gone from ordinary to three times the peer level in a single year.' },
      { fig: { type: 'bars', title: 'Marlow’s accruals ratio against its own past and its peers', unit: '%', items: [['Peer average', 8], ['Marlow, year 1', 7.7], ['Marlow, year 2', 24.4]] } },
      { trap: 'CFI is usually negative, so subtracting it adds to accruals. Writing `99 − 67 − 118` instead of `99 − 67 + 118` is the slip the exam waits for.' },
      { h3: 'Normal and discretionary accruals' },
      { p: 'Part of the accruals follows naturally from the business: more sales mean more receivables, more machines mean more depreciation. These are **nondiscretionary**, or normal, accruals. What is left after removing them is **discretionary**, and that is where management’s choices show. Researchers estimate the normal part with a regression across companies in the industry. The residual is the suspect part.' },
      { worked: { title: 'Worked example: estimating discretionary accruals', setup: 'Suppose a regression on Marlow’s industry gives this rule, with everything divided by opening total assets A: normal accruals = 0.004 + 0.09 × (change in sales) − 0.05 × PPE. The coefficients are invented for this example. This method uses the narrower accruals, net income less CFO. Opening assets are 720.',
        steps: [
          'Actual accruals: `(99 − 67) ÷ 720 = 0.0444`',
          'Change in sales: `(960 − 800) ÷ 720 = 0.2222`',
          'PPE: `440 ÷ 720 = 0.6111`',
          'Normal accruals: `0.004 + 0.09 × 0.2222 − 0.05 × 0.6111 = −0.0066`',
          'Discretionary accruals: `0.0444 − (−0.0066) = **0.0510**` of opening assets',
          'In money: `0.0510 × 720 = 36.7`, or about $37 million'
        ],
        answer: 'Normal accruals are slightly negative, because depreciation cuts profit without using cash. Marlow’s are clearly positive. About $37 million of its profit is not explained by growth or by its machines.' } },
      { key: 'Accruals are the change in net operating assets, or net income less CFO less CFI; a high ratio against peers and history means lower-quality earnings.' }
    ] },

    { id: 'persistence', h: 'Persistence, mean reversion and the part accruals play', los: [5, 6], blocks: [
      { p: 'How much of this year’s earnings will still be there next year? A simple regression across companies answers it. Earnings here are scaled by assets, so they are a rate of return.' },
      { formula: 'Earnings_(t+1) = α + β₁ × Earnings_t + ε', name: 'Earnings persistence', vars: [['α', 'intercept'], ['β₁', 'persistence coefficient'], ['ε', 'the part that cannot be predicted']], where: 'The closer the coefficient is to 1, the more of today’s earnings carries over. The closer to 0, the less today tells you about tomorrow.' },
      { p: 'Now split earnings into the two parts from the last section and let each have its own coefficient.' },
      { formula: 'Earnings_(t+1) = α + β₁ × Cash flow_t + β₂ × Accruals_t + ε', name: 'Persistence of the cash and accruals parts', vars: [['β₁', 'persistence of the cash part'], ['β₂', 'persistence of the accruals part']], where: 'Studies generally find that `β₁` is larger than `β₂`: the cash part lasts longer.' },
      { p: 'The reason is what you would expect. Accruals rest on estimates, and when an estimate proves wrong the correction hits later profit. Accruals also reverse by design: revenue booked early is missing later. Cash that has been received does not come back to be corrected.' },
      { worked: { title: 'Worked example: same return today, different forecasts', setup: 'Two companies both earn 14% on assets. Aldine’s 14% is 13% cash and 1% accruals. Birch’s is 6% cash and 8% accruals. Suppose the industry regression gives an intercept of 1.5%, a cash coefficient of 0.85 and an accruals coefficient of 0.65.',
        steps: [
          'Aldine: `1.5% + 0.85 × 13% + 0.65 × 1% = 1.5% + 11.05% + 0.65% = **13.2%**`',
          'Birch: `1.5% + 0.85 × 6% + 0.65 × 8% = 1.5% + 5.1% + 5.2% = **11.8%**`'
        ],
        answer: 'Equal earnings today, but Birch is expected to earn 1.4 percentage points less next year. The mix of earnings carries information that the total does not.' } },
      { h3: 'Mean reversion' },
      { def: ['Mean reversion in earnings', 'The tendency of very high or very low earnings to move back towards a normal level over time.'] },
      { p: 'Unusually high returns attract competitors, who push prices and margins down. Unusually low returns lead to cuts, new managers or exit, which push returns up. So extremes seldom last. This is true even with perfectly honest accounts. Do not extend a record year in a straight line, and do not assume a terrible year is permanent.' },
      { p: 'Accruals change the **speed**. When a large part of the extreme earnings is accruals, the lower persistence means a faster return to normal. Put simply, high earnings supported by accruals fade sooner than high earnings supported by cash.' },
      { worked: { title: 'Worked example: two speeds of fading', setup: 'Two companies earn 14% on assets, and the normal level for both is 10%. For the cash-backed company the coefficient is 0.80, with an intercept of 2%. For the accrual-heavy company the coefficient is 0.60, with an intercept of 4%.',
        steps: [
          'Check the normal level, where earnings stop changing: `2% ÷ (1 − 0.80) = 10%` and `4% ÷ (1 − 0.60) = 10%`',
          'Cash-backed, year 1: `2% + 0.80 × 14% = 13.2%`. Year 2: `2% + 0.80 × 13.2% = 12.56%`',
          'Accrual-heavy, year 1: `4% + 0.60 × 14% = 12.4%`. Year 2: `4% + 0.60 × 12.4% = 11.44%`',
          'Excess left after two years: `12.56% − 10% = 2.56%` against `11.44% − 10% = 1.44%`'
        ],
        answer: 'Both started 4 points above normal. After two years the cash-backed firm keeps 64% of its excess and the accrual-heavy firm keeps 36%.' } },
      { fig: { type: 'line', title: 'High earnings fade towards normal, faster when they rest on accruals', x: 'Years from now', y: 'Return on assets (%)', series: [{ name: 'Cash-backed', pts: [[0, 14], [1, 13.2], [2, 12.56], [3, 12.05], [4, 11.64], [5, 11.31]] }, { name: 'Accrual-heavy', pts: [[0, 14], [1, 12.4], [2, 11.44], [3, 10.86], [4, 10.52], [5, 10.31]] }, { name: 'Normal level', dash: true, pts: [[0, 10], [5, 10]] }] } },
      { trap: 'A low coefficient means low persistence and fast mean reversion. Do not read “coefficient of 0.60” as “falls by 60%”. It means 60% of the gap to normal is still there next year.' },
      { key: 'Earnings drift back to normal; the cash part persists more than the accruals part, so accrual-heavy earnings revert faster.' }
    ] },

    { id: 'benchmarks', h: 'Earnings quality indicator 3: beating targets, and outside evidence', los: [4], blocks: [
      { h3: 'Always just enough' },
      { p: 'Many companies are judged against a benchmark: the analysts’ consensus, last year’s figure, or simply zero. Beating it once is good news. Beating it by a hair, quarter after quarter, is suspicious, because real businesses are not that smooth. Studies of large samples find more tiny beats and fewer tiny misses than chance would give.' },
      { worked: { title: 'Worked example: how small a nudge is enough', setup: 'Marlow has 50 million shares and a 25% tax rate. Its earnings per share were $1.98 against a consensus of $1.97. Its receivables are $192 million.',
        steps: [
          'Net income behind one cent: `50 × $0.01 = $0.50` million',
          'Pre-tax profit needed: `0.50 ÷ (1 − 0.25) = $0.667` million',
          'As a share of receivables: `0.667 ÷ 192 = **0.35%**`'
        ],
        answer: 'Lowering the bad debt allowance by about a third of 1% of receivables turns a match into a beat. A change that small is easy to argue for and easy to overlook. That is why the pattern tells you more than any single quarter.' } },
      { eg: 'A cyclist who claims to finish every ride one second ahead of their target time, in rain, wind and heat, is probably choosing when to stop the watch.' },
      { p: 'Treat a run of small beats as a reason to look further, not as proof. A well-managed company with steady contracts may be predictable, and firms also guide analysts to a number they can reach.' },
      { h3: 'External indicators' },
      { p: 'Some evidence comes from outside the ratios. **Enforcement action** by a securities regulator and **restatements** of earlier accounts are the clearest signs of poor earnings quality. They are also late: by then the share price has usually fallen. So they are better for judging a management team’s record than for early warning.' },
      { table: { caption: 'Indicators of earnings quality side by side', head: ['Indicator', 'What good looks like', 'Main weakness'], rows: [
        ['Recurring earnings', 'Few special items, honestly labelled', 'Needs judgement about what recurs'],
        ['Persistence and accruals', 'Low accruals ratio; profit turns into cash', 'Growth raises accruals for innocent reasons'],
        ['Beating benchmarks', 'A natural mix of beats and misses', 'Suggestive only'],
        ['Regulators and restatements', 'A clean record', 'Arrives too late']
      ] } },
      { trap: 'A steady earnings line is not proof of quality. Smoothness can be a product of the business or of the accounting. Compare it with the smoothness of operating cash flow.' },
      { key: 'Repeated tiny beats are a soft early sign and regulators’ actions a hard late one; neither replaces reading the accounts.' }
    ] },

    { id: 'revenue-cases', h: 'Evaluating revenue recognition: three cases', los: [3, 7], blocks: [
      { p: 'Revenue is the largest number on the income statement and the most common place for manipulation. The basic rule under both IFRS and US GAAP is that revenue is recorded when control of the goods or services passes to the customer, at the amount the seller expects to receive. The questions are always the same. Has control passed? Will the customer really pay, and keep the goods?' },
      { p: 'Your main tools are the links between revenue and three balance sheet items: receivables, inventory and contract liabilities (also called deferred revenue, cash received before the sale is earned).' },
      { formula: 'DSO = Receivables ÷ Revenue × Days in the period', name: 'Days sales outstanding (DSO)', vars: [['DSO', 'average days customers take to pay']], where: 'Use the days that match the revenue: 365 for a year, about 90 for a quarter.' },
      { h3: 'Case 1: Marlow, receivables ahead of sales' },
      { worked: { title: 'Worked example: how much revenue might be early?', setup: 'Marlow’s receivables rose from 120 to 192 while sales rose from 800 to 960. Its peers’ DSO is steady at 56 days.',
        steps: [
          'Year 1 DSO: `120 ÷ 800 × 365 = 54.8` days, in line with peers',
          'Year 2 DSO: `192 ÷ 960 × 365 = 73.0` days',
          'Receivables if customers still paid as before: `960 × 0.15 = 144`',
          'Excess receivables: `192 − 144 = 48`',
          'Profit in that excess, at Marlow’s gross margin: `48 × 370 ÷ 960 = **18.5**`'
        ],
        answer: 'Up to $48 million of sales, 5% of the total, may have been pulled forward or made on loose terms, carrying about $18.5 million of profit. This is an upper estimate. Some of the rise could be one large customer that pays late.' } },
      { h3: 'Case 2: Solway Devices, channel stuffing' },
      { p: '**Channel stuffing** means pushing more goods into distributors than they can sell, usually just before a period ends, with discounts, long credit or a quiet right to return. Quarterly data shows it far better than annual data.' },
      { table: { caption: 'Solway Devices by quarter ($ millions)', head: ['', 'Q1', 'Q2', 'Q3', 'Q4', 'Next Q1'], rows: [
        ['Revenue', '100', '102', '104', '134', '78'],
        ['Receivables at quarter end', '50', '51', '53', '92', '55'],
        ['DSO, 90-day quarter', '45.0', '45.0', '45.9', '61.8', '63.5']
      ] } },
      { worked: { title: 'Worked example: reading Solway’s fourth quarter', setup: 'Management calls the fourth quarter “record demand”.',
        steps: [
          'Revenue growth on the quarter: `134 ÷ 104 − 1 = 28.8%`',
          'Receivables growth on the quarter: `92 ÷ 53 − 1 = 73.6%`',
          'DSO: `92 ÷ 134 × 90 = 61.8` days, against 45.9 the quarter before',
          'Average the record quarter with the one that followed: `(134 + 78) ÷ 2 = **106**`'
        ],
        answer: 'The average of 106 sits exactly on the old trend of 100, 102, 104. Demand never changed. About 28 of sales moved from one quarter into another.' } },
      { h3: 'Case 3: Corvane Software, falling contract liabilities' },
      { p: 'A subscription company bills customers in advance. The bill goes to contract liabilities and becomes revenue month by month. So revenue tells you about last year’s selling, and **billings** tell you about this year’s.' },
      { formula: 'Billings = Revenue + (Contract liabilities_end − Contract liabilities_start)', name: 'Billings', where: 'A rising liability means more was billed than was recorded as revenue. A falling one means revenue is running down the store.' },
      { worked: { title: 'Worked example: revenue up, billings flat', setup: 'Corvane’s revenue was 240 last year and 270 this year. Contract liabilities were 80, then 90, then 72 at the three year ends.',
        steps: [
          'Revenue growth: `270 ÷ 240 − 1 = 12.5%`',
          'Billings last year: `240 + (90 − 80) = 250`',
          'Billings this year: `270 + (72 − 90) = 252`',
          'Billings growth: `252 ÷ 250 − 1 = **0.8%**`'
        ],
        answer: 'Revenue looks healthy at 12.5% but new business has almost stopped. Either customers are leaving, or Corvane has started to recognise revenue sooner. Both mean next year’s revenue growth cannot match this year’s.' } },
      { h3: 'Other revenue warning signs' },
      { list: [
        '**Bill-and-hold sales.** The customer is billed but the goods stay with the seller. This is allowed only under strict conditions: a real reason for the arrangement, goods set aside as the customer’s, ready to go, and not available to anyone else.',
        '**Barter.** Two companies swap services at values they choose. Revenue appears without cash.',
        '**Several promises in one contract.** A machine, training and five years of service must share the price. Giving too much to the machine brings revenue forward.',
        '**Long contracts.** Under percentage-of-completion methods, low cost estimates raise the share completed. Watch unbilled receivables.',
        '**Changes in policy, terms or rebates** that happen in a year when targets were at risk.'
      ] },
      { trap: 'Rising receivables alone prove nothing. The signal is receivables growing faster than revenue, with DSO rising against the company’s own history and against peers.' },
      { key: 'Test revenue against receivables, inventory and contract liabilities; genuine sales bring matching cash, and pulled-forward sales leave a gap afterwards.' }
    ] },

    { id: 'capitalisation-cases', h: 'Evaluating expense capitalisation, and other late expenses', los: [3, 7], blocks: [
      { p: 'To **expense** a cost is to charge it to profit now. To **capitalise** it is to record it as an asset and charge it to profit over later years. Capitalising is right when the spending brings benefits for years. It is wrong for the ordinary cost of keeping going. Because the choice depends on judgement, it is an easy way to move costs into the future.' },
      { p: 'One wrong choice improves four numbers at once. Operating profit rises. Operating cash flow rises, because the payment moves to investing. Assets rise. EBITDA rises most, because even the later amortisation is left out of it.' },
      { worked: { title: 'Worked example: Fennmark Broadband’s maintenance costs', setup: 'Fennmark has revenue of 1,000 a year, cash operating costs of 800, depreciation of 100, and genuine capital spending of 150 ($ millions). Opening net PPE is 500. This year it starts to capitalise 60 of ordinary maintenance, amortised over 6 years with a full year in the first year. Ignore interest and tax.',
        steps: [
          'Correct operating profit: `1,000 − 800 − 100 = 100`, a 10% margin',
          'Reported operating costs: `800 − 60 = 740`',
          'Reported depreciation and amortisation: `100 + 60 ÷ 6 = 110`',
          'Reported operating profit: `1,000 − 740 − 110 = **150**`, a 15% margin',
          'Operating cash flow: correct `1,000 − 800 = 200`, reported `1,000 − 740 = 260`',
          'Investing cash flow: correct −150, reported `−(150 + 60) = −210`',
          'Free cash flow both ways: `200 − 150 = 50` and `260 − 210 = 50`'
        ],
        answer: 'Profit is 50% too high and operating cash flow is 30% too high, but the cash left after investment is 50 in both cases. Free cash flow sees through this trick. EBIT, EBITDA and operating cash flow do not.' } },
      { table: { caption: 'How Fennmark’s ratios give it away', head: ['Ratio', 'Correct', 'Reported', 'Signal'], rows: [
        ['Cash operating costs ÷ revenue', '80%', '74%', 'Costs drop with no reason given'],
        ['Capital spending ÷ depreciation', '1.50', '1.91', 'Heavy investment, yet revenue is flat'],
        ['Closing net PPE', '550', '600', 'Assets grow, sales do not'],
        ['Revenue ÷ closing net PPE', '1.82', '1.67', 'Assets seem to work less hard']
      ] } },
      { p: 'The arithmetic behind the table: spending over depreciation is `150 ÷ 100` against `210 ÷ 110`. Closing PPE is `500 + 150 − 100 = 550` against `500 + 210 − 110 = 600`. The reported set shows a company that suddenly costs less to run and suddenly needs more assets. Together those two facts are the signature of wrongly capitalised costs.' },
      { h3: 'The benefit fades' },
      { p: 'If Fennmark keeps capitalising 60 a year, amortisation climbs by 10 each year. In year 2 reported profit is `1,000 − 740 − 100 − 20 = 140`. By year 6 amortisation is 60, which cancels the 60 kept out of costs, and profit is back to the true 100. The false asset is still there, at `50 + 40 + 30 + 20 + 10 = 150`. To hold profit up, the company must capitalise more each year.' },
      { h3: 'Back to Marlow' },
      { p: 'Marlow capitalised 10 of development costs in year 1 and 38 in year 2, with no amortisation yet because the products are not on sale. Its closest peers expense theirs. On the peers’ basis, year 2 operating profit falls by 38, from 148 to 110. Under IFRS, development costs must be capitalised once strict tests are met, so this may be allowed. It is still a difference you must adjust for before you compare.' },
      { h3: 'Other ways to delay an expense' },
      { list: [
        '**Useful lives and residual values.** Raising either cuts depreciation. Compare the average life (gross PPE ÷ annual depreciation) with peers.',
        '**Bad debt allowance.** Compare the allowance with gross receivables. It should rise, not fall, when customers pay more slowly.',
        '**Inventory.** Slow stock should be written down. Marlow’s days of inventory rose from `100 ÷ 480 × 365 = 76.0` to `140 ÷ 590 × 365 = 86.6`. Making more than is sold also parks fixed factory costs in inventory.',
        '**Provisions and accrued costs.** Warranty and return provisions should follow sales.'
      ] },
      { worked: { title: 'Worked example: an allowance moving the wrong way', setup: 'A company’s gross receivables rise from 60 to 80. Its allowance for bad debts falls from 3.0 to 2.4 ($ millions).',
        steps: [
          'Last year’s rate: `3.0 ÷ 60 = 5%`',
          'This year’s rate: `2.4 ÷ 80 = 3%`',
          'Allowance at last year’s rate: `80 × 5% = 4.0`',
          'Expense left out: `4.0 − 2.4 = **1.6**`'
        ],
        answer: 'Pre-tax profit is 1.6 higher than it would be under last year’s judgement. Unless customers have become safer, treat the 1.6 as low-quality profit.' } },
      { trap: 'Wrongly capitalising a cost raises operating cash flow. Many candidates remember that it raises profit and forget that it also moves the payment from operating to investing. It does not change free cash flow.' },
      { key: 'Wrong capitalisation lifts profit, EBITDA and operating cash flow but not free cash flow; look for falling cost ratios together with growing assets.' }
    ] },

    { id: 'cash-flow-indicators', h: 'What high-quality cash flow looks like', los: [11], blocks: [
      { p: 'Cash is harder to bend than profit, because it can be checked with a bank. That is why comparing profit with cash is so useful. But harder is not impossible. Managers choose when to pay, whether to sell receivables and where to show an item. So operating cash flow needs its own quality check.' },
      { p: 'As with earnings, there are two questions. Is the cash flow itself good? And is it reported in a way that shows the reality?' },
      { list: [
        '**Positive operating cash flow** that comes from sustainable sources, meaning customers rather than one-time events.',
        '**Enough of it** to pay for capital spending, dividends and debt repayment.',
        '**Low volatility** compared with others in the same industry.',
        '**Close to profit over time**, so that earnings turn into cash.'
      ] },
      { p: 'Age matters. A start-up normally has negative operating cash flow, pays for equipment, and lives on new capital. That is not a sign of trickery. A mature company with the same pattern is living on borrowed money. If the borrowing or new shares only cover operating losses, the quality is low.' },
      { fig: { type: 'sides', title: 'Negative operating cash flow means different things at different ages', left: ['Young company', ['Building stock and winning customers', 'Investing ahead of sales', 'Funded by owners or venture capital', 'Expected, if there is a path to positive']], right: ['Mature company', ['Business should fund itself', 'Investment should be steady', 'Funded by new debt', 'A serious warning']] } },
      { h3: 'Compare like with like' },
      { p: 'Net income is after interest and tax. Operating profit is before. So for a cleaner test, add interest and tax paid back to operating cash flow to get **cash generated from operations**, and compare it with operating profit.' },
      { formula: 'Cash generated from operations = CFO + Interest paid + Tax paid', name: 'Cash generated from operations', where: 'Divide it by operating profit. Above 1 is normal, because depreciation uses no cash. This form applies when interest is included in CFO.' },
      { worked: { title: 'Worked example: Marlow’s profit against its cash', setup: 'Assume interest and tax were paid in full each year, inside operating cash flow.',
        steps: [
          'Year 1: `104 + 12 + 27 = 143`, and `143 ÷ 120 = 1.19`',
          'Year 2: `67 + 16 + 33 = 116`, and `116 ÷ 148 = 0.78`',
          'The simpler ratio, CFO to net income: `104 ÷ 81 = 1.28` and then `67 ÷ 99 = 0.68`'
        ],
        answer: 'In year 1 each dollar of operating profit brought in $1.19 of cash. In year 2 it brought in $0.78. Both versions say that profit has stopped turning into cash.' } },
      { eg: 'A freelancer boasts of invoices worth 10,000 a month. If the bank account gets 10,000 a month, all is well. If the invoices grow and the bank balance does not, ask who the clients are.' },
      { trap: 'Do not call cash flow high quality merely because it is large and positive. Ask where it came from. Running down inventory or delaying suppliers produces cash once.' },
      { key: 'High-quality cash flow is positive, comes from customers, covers investment and payouts, is steady, and keeps pace with profit.' }
    ] },

    { id: 'cash-flow-evaluation', h: 'Evaluating cash flow: stretching, selling and reclassifying', los: [8, 11], blocks: [
      { p: 'There are three ways to make operating cash flow look better than it is. Change the timing of payments and receipts. Bring in money that is really borrowing. Or move items between sections of the statement.' },
      { h3: 'Stretching payables' },
      { p: 'Paying suppliers later keeps cash in the bank at the year end, and the rise in payables adds to operating cash flow. It can only be done once, because next year starts with the bills still owed. It can also cost discounts and goodwill.' },
      { formula: 'DPO = Payables ÷ Cost of goods sold × 365', name: 'Days payables outstanding (DPO)', vars: [['DPO', 'average days the company takes to pay suppliers']] },
      { worked: { title: 'Worked example: Marlow’s stretched payables', setup: 'Payables rose from 90 to 128. Cost of goods sold rose from 480 to 590.',
        steps: [
          'Year 1 DPO: `90 ÷ 480 × 365 = 68.4` days',
          'Year 2 DPO: `128 ÷ 590 × 365 = 79.2` days',
          'Payables at the old pace: `590 × 90 ÷ 480 = 110.6`',
          'Cash kept by paying later: `128 − 110.6 = **17.4**`'
        ],
        answer: 'About $17.4 million of year 2’s operating cash flow came from making suppliers wait about 11 more days. It is not a repeatable source.' } },
      { p: 'A relative of this is **supplier finance**, where a bank pays the supplier early and the company pays the bank later. The amount stays in payables although it behaves like a bank loan. Accounting rules now ask for disclosure of such programmes, so check the notes.' },
      { h3: 'Selling receivables' },
      { p: 'A company can sell its receivables to a bank, often called **factoring**. If the sale meets the rules, receivables fall and the cash is shown as operating. In substance it is close to borrowing against customers’ bills, especially if the company must make good any that are not paid. It also makes DSO look better.' },
      { worked: { title: 'Worked example: the note that changes Marlow’s story', setup: 'Marlow’s notes say that just before the end of year 2 it sold 25 of receivables to a bank for cash. It had never done so before.',
        steps: [
          'Receivables without the sale: `192 + 25 = 217`',
          'DSO without the sale: `217 ÷ 960 × 365 = **82.5**` days, not 73.0',
          'Operating cash flow without the sale: `67 − 25 = 42`'
        ],
        answer: 'The collection problem is worse than it seemed, and more than a third of the year’s operating cash flow came from a bank rather than from customers.' } },
      { h3: 'Classification games' },
      { list: [
        '**Capitalised costs** move payments from operating to investing, as at Fennmark.',
        '**Securities.** Buying short-term securities can be shown as operating or investing depending on how they are labelled. A change of label changes operating cash flow.',
        '**Interest and dividends.** US GAAP puts interest paid, interest received and dividends received in operating, and dividends paid in financing. IFRS has long allowed a choice. Newer IFRS presentation rules, for years starting from 2027, remove most of that choice. Put companies on one basis before you compare.',
        '**Leases.** Under IFRS, repaying the lease liability is financing. Under US GAAP, payments on operating leases stay in operating. The same lease gives an IFRS company higher operating cash flow.',
        '**Cutting useful spending.** Lower research, repairs or training raises cash flow now and weakens the business later.'
      ] },
      { worked: { title: 'Worked example: Marlow’s sustainable operating cash flow', setup: 'Start from the reported figure and remove what is borrowed, one-time or placed elsewhere.',
        steps: [
          'Reported operating cash flow: `67`',
          'Less cash from selling receivables: `67 − 25 = 42`',
          'Less cash from stretching payables: `42 − 17.4 = 24.6`',
          'Less development costs that peers expense: `24.6 − 38 = **−13.4**`'
        ],
        answer: 'On a sustainable, peer-comparable basis, Marlow’s operations used about $13.4 million of cash in its “best ever” year. It also spent 80 on equipment and paid 30 in dividends. New debt filled the gap.' } },
      { fig: { type: 'bars', title: 'Marlow’s operating cash flow shrinks at every step ($ millions)', dp: 1, items: [['As reported', 67], ['Without receivables sold', 42], ['Without stretched payables', 24.6], ['With development costs expensed', -13.4]] } },
      { p: 'The equipment figure comes from the balance sheet: net PPE rose by 40 after depreciation of 40, so spending was 80. With development costs of 38, that gives the investing outflow of 118.' },
      { trap: 'Higher payables raise operating cash flow and higher receivables lower it. If a question says “DPO rose and DSO fell”, both boosted cash this year and neither can go on for ever.' },
      { key: 'Strip out receivable sales, stretched payables and moved items; what remains is the operating cash flow you can forecast.' }
    ] },

    { id: 'balance-sheet', h: 'Balance sheet quality: complete, unbiased and clear', los: [9, 10], blocks: [
      { p: 'Balance sheet quality also has two sides. The position can be strong or weak, which you judge with leverage and liquidity ratios. The reporting can be good or poor, and for that there are three tests: is it complete, is the measurement unbiased, and is it clearly presented?' },
      { h3: 'Test 1: completeness' },
      { p: 'A balance sheet is incomplete when obligations are left off it. Look for purchase commitments that must be paid whether or not the goods are needed, short-term or variable leases, guarantees, and debt held by partly owned companies. Under the **equity method**, an investor shows its share of the net assets on one line, so the other company’s assets and debts are out of sight.' },
      { worked: { title: 'Worked example: Kestrel Shipping’s hidden leverage', setup: 'Kestrel has assets of 900, debt of 400, other liabilities of 100 and equity of 400 ($ millions). Its assets include 75 for a 50% share in a joint venture. The venture has assets of 600, debt of 450 and equity of 150. Kestrel must also pay 20 a year for 5 years for terminal space, used or not. Its borrowing rate is 6%.',
        steps: [
          'Reported debt to equity: `400 ÷ 400 = 1.00`',
          'Kestrel’s half of the venture’s debt: `0.5 × 450 = 225`',
          'Present value of the terminal payments: `20 × (1 − 1.06^(−5)) ÷ 0.06 = 84.2`',
          'Adjusted debt: `400 + 225 + 84.2 = 709.2`',
          'Adjusted debt to equity: `709.2 ÷ 400 = **1.77**`',
          'Adjusted assets, to match: `900 − 75 + 0.5 × 600 + 84.2 = 1,209.2`'
        ],
        answer: 'The obligations behind this business are 77% larger than the reported debt. Equity does not change, because half of the venture’s net assets, 75, was already in it.' } },
      { p: 'The equity method flatters margins too. Kestrel’s income includes its share of the venture’s profit, but its sales include none of the venture’s sales. Say Kestrel earns 50 on sales of 500, a 10% margin, and 10 of the 50 comes from the venture, whose sales are 200. With half of those sales included, the margin is `50 ÷ (500 + 100) = 8.3%`.' },
      { h3: 'Test 2: unbiased measurement' },
      { p: 'Some balance sheet values are facts, such as cash. Many are estimates, and the more judgement they need, the more room for bias. These deserve the closest look:' },
      { list: [
        '**Goodwill and intangibles**, where an impairment can be put off with hopeful forecasts.',
        '**Inventory and receivables**, where write-downs and allowances can be too small.',
        '**Deferred tax assets**, which are worth something only if there will be future taxable profit to use them.',
        '**Investments valued with models** rather than market prices (level 3 fair values).',
        '**Pension obligations**, which shrink when the discount rate chosen is high.',
        '**Provisions and legal claims**, which may be too small or described only in a note.'
      ] },
      { worked: { title: 'Worked example: the market disagrees with the goodwill', setup: 'Ostrel Media reports equity of 600, including goodwill of 350, and debt of 400 ($ millions). Its shares have been worth 380 in total for over a year. No impairment has been booked.',
        steps: [
          'Book equity above market value: `600 − 380 = 220`',
          'Reported debt to equity: `400 ÷ 600 = 0.67`',
          'If goodwill were written down by 220, to 130: equity is `600 − 220 = 380`',
          'Debt to equity after the write-down: `400 ÷ 380 = **1.05**`'
        ],
        answer: 'A price-to-book ratio below 1 for a long time suggests that investors do not believe the asset values. The market has already made the write-down that management has not. A write-down uses no cash, but it can break a loan covenant.' } },
      { h3: 'Test 3: clear presentation' },
      { p: 'Companies have some freedom in how they group items. Clear reports split out what matters and give a note that ties back to each figure. Be wary when lines that were once separate are merged, when “other assets” or “other liabilities” grow large, or when peers show an item that this company does not mention.' },
      { h3: 'Marlow’s balance sheet on the three tests' },
      { p: '**Complete?** No: the receivables sold may return, so 25 should be treated as debt. **Unbiased?** Doubtful: slower-paying customers, slower stock and 78 of development costs that depend on unproven products. **Clear?** Partly: the receivable sale appears only in a note.' },
      { eg: 'A friend asks for a loan and shows you their savings account. Complete means they also mention the credit card. Unbiased means the car is valued at what it would fetch, not what they paid. Clear means they do not write “misc. 5,000”.' },
      { trap: 'With proportionate adjustments, add the investor’s share of the venture’s assets and debts and take out the single investment line. Adding the assets without removing the 75 counts it twice.' },
      { key: 'Test a balance sheet for completeness, unbiased measurement and clear presentation, then restate leverage with what was missing.' }
    ] },

    { id: 'risk-sources', h: 'Where to find information about risk', los: [12], blocks: [
      { p: 'Quality work and risk work use the same documents. The aim here is to know what each source is good for, how far to trust it, and when it reaches you.' },
      { h3: 'The financial statements themselves' },
      { p: 'Ratios of leverage, coverage and liquidity show financial risk, and the ups and downs of sales, margins and cash flow show operating risk. Compare them with any covenant limits, because a company close to a limit has a reason to flatter its figures.' },
      { worked: { title: 'Worked example: how close is Marlow to its loan covenant?', setup: 'Marlow’s loan agreement limits debt to 1.75 times EBITDA. EBITDA is operating profit plus depreciation.',
        steps: [
          'Reported EBITDA: `148 + 40 = 188`',
          'Reported debt to EBITDA: `271 ÷ 188 = 1.44`, inside the limit',
          'Adjusted debt, with the receivables sold: `271 + 25 = 296`',
          'Adjusted EBITDA, with development costs expensed: `188 − 38 = 150`',
          'Adjusted debt to EBITDA: `296 ÷ 150 = **1.97**`'
        ],
        answer: 'On adjusted figures Marlow would be over the 1.75 limit. The two accounting choices keep it inside, which gives you both a motive and a risk to report.' } },
      { h3: 'The auditor' },
      { p: 'The **auditor’s opinion** says whether the statements are fairly presented under the standards. An unqualified, or clean, opinion is the normal case. Anything else needs attention: a qualified or adverse opinion, a disclaimer, or a paragraph doubting that the company can continue as a **going concern**.' },
      { p: 'Audit reports of many listed companies also describe the matters that needed the most judgement, called key or critical audit matters. They are a ready-made list of key accounting areas.' },
      { p: 'Know the limits. The auditor works on past figures, tests samples, relies partly on what managers provide, and gives reasonable assurance, not a guarantee. An opinion rarely gives early warning. **Changes of auditor** may tell you more, above all if there was a disagreement, or if the new firm is small for the size of the client. Reports on internal control weaknesses are also useful.' },
      { h3: 'The notes' },
      { p: 'The notes hold the detail that ratios need: accounting policies and estimates, debt maturities, leases, contingent liabilities, pension assumptions, segments and large customers. For financial instruments, both sets of standards ask companies to describe credit, liquidity and market risk, often with sensitivity tables. Compare this year’s wording with last year’s. New sentences are there for a reason.' },
      { h3: 'Management’s commentary' },
      { p: 'The **management discussion and analysis (MD&A)**, or management commentary, explains results, trends, liquidity, critical estimates and the main risks. It gives you management’s view, and it should agree with the numbers. Its limits are that it is written by the people being judged, and that long lists of generic risks can hide the one that matters.' },
      { h3: 'Other required filings' },
      { p: 'Regulators require announcements between annual reports. In the United States these go to the SEC, and other markets have similar systems. Look for notices of late filing, statements that earlier accounts should no longer be relied on, changes of auditor, the sudden exit of a finance director, large share sales by insiders, and correspondence in which the regulator questions the accounting.' },
      { h3: 'The financial press and others' },
      { p: 'Journalists, short sellers and former employees have uncovered problems before auditors or regulators did. Treat such reports as leads. Check who is speaking and what they gain, separate original investigation from repeated rumours, and go back to the filings to confirm. A short seller profits if the price falls, which does not make them wrong, but does mean you must verify.' },
      { table: { caption: 'Sources of risk information compared', head: ['Source', 'Best for', 'Main limit'], rows: [
        ['Financial statements', 'Leverage, coverage, volatility', 'Only as good as the reporting'],
        ['Auditor’s report', 'Going concern, key judgements', 'Backward-looking, seldom early'],
        ['Notes', 'Obligations, assumptions, exposures', 'Long and technical'],
        ['MD&A', 'Trends and management’s view of risk', 'Not neutral; can be generic'],
        ['Regulatory filings', 'Timely events: late filing, resignations', 'You must monitor them'],
        ['Financial press', 'Early leads', 'Must be verified']
      ] } },
      { eg: 'Buying a used car, you check the dashboard (statements), the inspection certificate (auditor), the service history (notes), the seller’s story (MD&A), the official ownership and accident records (filings), and what the neighbour says (press). No single one is enough.' },
      { trap: 'A clean audit opinion says nothing about whether the company is a good investment or whether earnings will last. It covers fair presentation only.' },
      { key: 'Risk information is spread over statements, auditor, notes, MD&A, filings and press; know what each does well and confirm one with another.' }
    ] },

    { id: 'verdict', h: 'Putting it together: a verdict on Marlow', los: [3, 7, 8, 10], blocks: [
      { p: 'A good evaluation ends with a judgement and adjusted numbers, not a list of worries. Here we gather what the tests found, restate the year, and place Marlow on the spectrum.' },
      { h3: 'First, rerun the model with what we now know' },
      { p: 'The receivable sale changed the inputs. Undo it by adding 25 to receivables, to total assets and to debt, and by taking 25 out of operating cash flow. Receivables become 217, total assets 925, debt 296 and CFO 42.' },
      { worked: { title: 'Worked example: Marlow’s adjusted M-score', setup: 'Only the variables that use receivables, total assets, debt or CFO change. GMI, SGI, DEPI and SGAI contribute the same as before: 0.5480, 1.0704, 0.1255 and −0.1630.',
        steps: [
          'DSR: `(217 ÷ 960) ÷ 0.15 = 1.5069`, times 0.920 gives `1.3864`',
          'AQI: other assets are still 78, so `(78 ÷ 925) ÷ 0.055556 = 1.5178`, times 0.404 gives `0.6132`',
          'Accruals: `(99 − 42) ÷ 925 = 0.0616`, times 4.670 gives `0.2878`',
          'LEVI: `(296 ÷ 925) ÷ 0.277778 = 1.1520`, times −0.327 gives `−0.3767`',
          'Total: `−4.84 + 1.3864 + 0.5480 + 0.6132 + 1.0704 + 0.1255 − 0.1630 + 0.2878 − 0.3767 = **−1.35**`'
        ],
        answer: 'The score rises from −1.59 to −1.35, and the estimated probability from about 5.6% to about 8.9%. The receivable sale had been hiding part of the signal, which shows why you read the notes before you trust a screen.' } },
      { p: 'The accruals ratio moves the same way. Year 2 net operating assets become `(925 − 50) − (456 − 296) = 715`, where 456 is total liabilities with the 25 added. Accruals are `715 − 540 = 175`, average net operating assets are 627.5, and the ratio is `175 ÷ 627.5 = 27.9%`.' },
      { h3: 'Then restate operating profit' },
      { worked: { title: 'Worked example: Marlow’s operating profit on a cautious basis', setup: 'Treat development costs as expenses in both years, as peers do, and remove the profit on receivables above the old 15% of sales, now measured from the true 217.',
        steps: [
          'Year 1: `120 − 10 = 110`',
          'Year 2 after development costs: `148 − 38 = 110`',
          'Excess receivables: `217 − 144 = 73`',
          'Gross profit in the excess: `73 × 370 ÷ 960 = 28.1`',
          'Year 2 adjusted operating profit: `110 − 28.1 = **81.9**`',
          'Growth: reported `148 ÷ 120 − 1 = 23.3%`, adjusted `81.9 ÷ 110 − 1 = **−25.5%**`'
        ],
        answer: 'The reported rise of 23.3% becomes a fall of about 25%. The last step assumes that all the excess receivables were early sales, so it is the cautious end. The likely truth lies between 81.9 and 110. Even at the top of that range, profit did not grow at all.' } },
      { table: { caption: 'Marlow, year 2: the story as told and as tested', head: ['Measure', 'Reported', 'Adjusted'], rows: [
        ['Operating profit growth', '23.3%', 'Between 0% and −25.5%'],
        ['Operating cash flow', '67', '−13.4'],
        ['DSO', '73.0 days', '82.5 days'],
        ['Accruals ratio', '24.4%', '27.9%'],
        ['M-score', '−1.59', '−1.35'],
        ['Debt to EBITDA (limit 1.75)', '1.44', '1.97']
      ] } },
      { h3: 'The verdict' },
      { list: [
        '**Reporting quality: low.** Nothing shown so far breaks a rule. Yet the choices all lean the same way and help with a bonus that needs 15% growth and a covenant. That places Marlow at the biased or managed level of the spectrum, unless evidence of false sales moves it lower.',
        '**Earnings quality: low.** Accruals exceed net income, so persistence should be weak and reversion to normal fast.',
        '**Cash flow quality: low.** It depends on a bank, on patient suppliers and on where costs are shown.',
        '**Balance sheet quality: weak.** Leverage is understated and three asset values are in doubt.'
      ] },
      { p: 'What do you do with the verdict? Forecast from adjusted profit, not reported profit. Raise the required return for the extra uncertainty, or decline to value the company until questions are answered. The questions for management are now specific. Who are the slow-paying customers? What are the terms of the receivable sale? When will the development projects earn revenue?' },
      { tip: 'In a vignette, sort each clue into revenue, expenses, cash flow or balance sheet as you read. Then ask which direction each one pushes. Several clues pushing the same way, with a motive present, is the answer the question is building towards.' },
      { trap: 'Do not jump to fraud. The evidence supports “low quality, needs investigation”. An answer that claims proof is nearly always too strong.' },
      { key: 'End with adjusted numbers, a place on the spectrum and the questions still open; several biases in one direction plus a motive mean low quality.' }
    ] }
  ],
  recap: [
    'Reporting quality asks whether reports are compliant and useful; earnings quality asks whether results are adequate and sustainable, and you need the first to judge the second.',
    'The spectrum runs from sound, sustainable reports through biased and managed accounts to non-compliant and fictitious ones.',
    'Problems are either wrong amount or timing, which marks the balance sheet and later reverses, or wrong classification, which distorts subtotals but not totals.',
    'Acquisitions can buy growth and operating cash flow, so separate organic results from acquired ones.',
    'Impairments and restructuring charges often belong to other years, so spread them before judging the trend.',
    'The M-score is a probability screen: above −1.78 (less negative) is a flag, and its drivers show where to look.',
    'The Altman Z-score measures bankruptcy risk: below 1.81 is danger, above 3.00 is safer.',
    'Special charges that come back most years are recurring costs, whatever they are called.',
    'Accruals are the change in net operating assets, or net income − CFO − CFI, and are scaled by average net operating assets.',
    'The cash part of earnings persists more than the accruals part, so accrual-heavy earnings revert to normal faster.',
    'Receivables growing faster than sales, falling contract liabilities and a slump after a record quarter all point to revenue booked early.',
    'Wrong capitalisation raises profit, EBITDA and operating cash flow but leaves free cash flow unchanged.',
    'Remove receivable sales, stretched payables and reclassified items before you trust operating cash flow.',
    'Judge a balance sheet on completeness, unbiased measurement and clear presentation, and gather risk information from several sources that confirm one another.'
  ],
  formulas: [
    ['Beneish M-score', 'M = −4.84 + 0.920 × DSR + 0.528 × GMI + 0.404 × AQI + 0.892 × SGI + 0.115 × DEPI − 0.172 × SGAI + 4.670 × Accruals − 0.327 × LEVI'],
    ['Days sales receivable index', 'DSR = (Receivables_t ÷ Sales_t) ÷ (Receivables_(t−1) ÷ Sales_(t−1))'],
    ['Gross margin index', 'GMI = Gross margin_(t−1) ÷ Gross margin_t'],
    ['Asset quality index', 'AQI = (1 − (PPE_t + CA_t) ÷ TA_t) ÷ (1 − (PPE_(t−1) + CA_(t−1)) ÷ TA_(t−1))'],
    ['Sales growth index', 'SGI = Sales_t ÷ Sales_(t−1)'],
    ['Depreciation index', 'DEPI = Depreciation rate_(t−1) ÷ Depreciation rate_t; Depreciation rate = Depreciation ÷ (Depreciation + PPE)'],
    ['SG&A index', 'SGAI = (SGA_t ÷ Sales_t) ÷ (SGA_(t−1) ÷ Sales_(t−1))'],
    ['Accruals in the M-score', 'Accruals = (Income before extraordinary items − CFO) ÷ Total assets'],
    ['Leverage index', 'LEVI = (Debt_t ÷ Assets_t) ÷ (Debt_(t−1) ÷ Assets_(t−1))'],
    ['Altman Z-score', 'Z = 1.2 × (NWC ÷ TA) + 1.4 × (RE ÷ TA) + 3.3 × (EBIT ÷ TA) + 0.6 × (MVE ÷ TL) + 1.0 × (Sales ÷ TA)'],
    ['Net operating assets', 'NOA_t = (Total assets_t − Cash_t) − (Total liabilities_t − Total debt_t)'],
    ['Balance sheet accruals ratio', 'Ratio_BS = (NOA_t − NOA_(t−1)) ÷ ((NOA_t + NOA_(t−1)) ÷ 2)'],
    ['Cash flow accruals ratio', 'Ratio_CF = (NI − CFO − CFI) ÷ ((NOA_t + NOA_(t−1)) ÷ 2)'],
    ['Earnings persistence', 'Earnings_(t+1) = α + β₁ × Cash flow_t + β₂ × Accruals_t + ε'],
    ['Days sales outstanding', 'DSO = Receivables ÷ Revenue × Days in the period'],
    ['Days payables outstanding', 'DPO = Payables ÷ Cost of goods sold × 365'],
    ['Billings', 'Billings = Revenue + (Contract liabilities_end − Contract liabilities_start)'],
    ['Cash generated from operations', 'Cash generated from operations = CFO + Interest paid + Tax paid']
  ],
  glossary: [
    ['Financial reporting quality', 'How relevant, complete, neutral and error-free the reports are, and so how useful for decisions.'],
    ['Earnings quality', 'Whether earnings are adequate and sustainable; often used loosely for all results.'],
    ['Aggressive accounting', 'Choices that raise reported performance now, often at the expense of later periods.'],
    ['Conservative accounting', 'Choices that lower reported performance now and often raise it later.'],
    ['Earnings management', 'Using estimates or real decisions to bring reported earnings to a chosen level.'],
    ['Big bath', 'Taking very large charges in one bad year so that later years look better.'],
    ['Classification shifting', 'Moving ordinary costs into a special line so that core profit looks higher.'],
    ['Organic growth', 'Growth that does not come from acquisitions.'],
    ['Beneish M-score', 'A probit model of eight ratios that estimates the probability of earnings manipulation.'],
    ['Altman Z-score', 'A model of five ratios that estimates bankruptcy risk; higher is safer.'],
    ['Accruals', 'The part of earnings that has not been matched by cash.'],
    ['Net operating assets', 'Operating assets less operating liabilities, leaving out cash and debt.'],
    ['Discretionary accruals', 'Accruals not explained by normal business activity, which may reflect management choices.'],
    ['Persistence', 'How much of this period’s earnings carries over to the next.'],
    ['Mean reversion', 'The tendency of unusually high or low earnings to move back towards normal.'],
    ['Channel stuffing', 'Pushing more goods to distributors than they can sell in order to book revenue early.'],
    ['Bill-and-hold', 'A sale that is billed while the seller still holds the goods.'],
    ['Contract liability', 'Cash received or due for goods or services not yet delivered; also called deferred revenue.'],
    ['Factoring', 'Selling receivables to a bank or finance company for cash.'],
    ['Restatement', 'Correcting and reissuing earlier financial statements.'],
    ['Going concern', 'The assumption that a company will continue to operate for the foreseeable future.'],
    ['Key or critical audit matters', 'The areas that needed the most judgement in the audit, described in the auditor’s report.']
  ],
  checks: [
    ['36/44*100-100', '−18.2'], ['(44-(40-4))/4*10', '20'], ['50/30*100-100', '66.7'],
    ['60/500*100', '12.0'], ['(500-(440-15))/500*100', '15.0'], ['15*10', '150'],
    ['50+(30+20-10)-15', '75'], ['25/75*100', '33.3'], ['620/500*100-100', '24'], ['(620-90)/500*100-100', '6'],
    ['(5*30+90)/5', '48'], ['(4*70+(100-30-90))/5', '52'],
    ['27/150*100', '18.0'], ['(27-(24-10))/150*100', '8.7'],
    ['800-480-160-40', '120'], ['960-590-182-40', '148'], ['(120-12)*0.75', '81'], ['(148-16)*0.75', '99'], ['(99/81-1)*100', '22.2'],
    ['60+120+100+400+40', '720'], ['50+192+140+440+78', '900'], ['90+30+20+180', '320'], ['128+32+40+231', '431'], ['900-431-150', '319'], ['250+99-30', '319'],
    ['99+40-(192-120)-(140-100)+(128-90)+(32-30)', '67'], ['-((440-400+40)+(78-40))', '−118'], ['(192/120-1)*100', '60'],
    ['(192/960)/(120/800)', '1.3333'], ['(320/800)/(370/960)', '1.0378'], ['1-(400+280)/720', '0.055556'], ['1-(440+382)/900', '0.086667'], ['(78/900)/(40/720)', '1.5600'],
    ['(40/440)/(40/480)', '1.0909'], ['(182/960)/(160/800)', '0.9479'], ['(99-67)/900', '0.0356'], ['271/900', '0.301111'], ['200/720', '0.277778'], ['(271/900)/(200/720)', '1.0840'],
    ['0.92*4/3', '1.2267'], ['0.528*0.4/(370/960)', '0.5480'], ['0.404*1.56', '0.6302'], ['0.892*1.2', '1.0704'], ['0.115*12/11', '0.1255'], ['-0.172*182/192', '−0.1630'], ['4.67*32/900', '0.1660'], ['-0.327*1.084', '−0.3545'],
    ['-4.84+0.92*4/3+0.528*0.4/(370/960)+0.404*1.56+0.892*1.2+0.115*12/11-0.172*182/192+4.67*32/900-0.327*1.084', '−1.59'],
    ['-4.84+0.92+0.528+0.404+0.892+0.115-0.172-0.327', '−2.48'],
    ['(x=>{const t=1/(1+0.2316419*-x),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);return d*t*(0.31938153+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))})(-1.590726)*100', '5.6'], ['(x=>{const t=1/(1+0.2316419*-x),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);return d*t*(0.31938153+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))})(-1.78)*100', '3.8'], ['(x=>{const t=1/(1+0.2316419*-x),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);return d*t*(0.31938153+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))})(-2.48)*100', '0.7'], ['(x=>{const t=1/(1+0.2316419*-x),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);return d*t*(0.31938153+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))})(-1.348544)*100', '8.9'],
    ['-1.590726+2.48', '0.89'], ['0.92/3', '0.31'], ['0.404*0.56', '0.23'],
    ['382-200', '182'], ['1.2*182/900', '0.2427'], ['1.4*319/900', '0.4962'], ['3.3*148/900', '0.5427'], ['0.6*1293/431', '1.8000'], ['960/900', '1.0667'],
    ['1.2*182/900+1.4*319/900+3.3*148/900+0.6*1293/431+960/900', '4.15'],
    ['0.6*90/420', '0.1286'], ['1.2*-20/500+1.4*15/500+3.3*20/500+0.6*90/420+550/500', '1.35'],
    ['(18+22+0+25+20)/5', '17'], ['75-12-17', '46'], ['46/75*100-100', '−38.7'],
    ['(720-60)-(320-200)', '540'], ['(900-50)-(431-271)', '690'], ['(690-540)/((540+690)/2)*100', '24.4'], ['99-(67-118)', '150'], ['40/((500+540)/2)*100', '7.7'],
    ['(99-67)/720', '0.0444'], ['160/720', '0.2222'], ['440/720', '0.6111'], ['0.004+0.09*160/720-0.05*440/720', '−0.0066'], ['32/720-(0.004+0.09*160/720-0.05*440/720)', '0.0510'], ['32-720*0.004-0.09*160+0.05*440', '36.7'],
    ['1.5+0.85*13+0.65*1', '13.2'], ['1.5+0.85*6+0.65*8', '11.8'], ['2+0.8*(2+0.8*14)', '12.56'], ['4+0.6*14', '12.4'], ['4+0.6*(4+0.6*14)', '11.44'], ['0.8*0.8*100', '64'], ['0.6*0.6*100', '36'],
    ['50*0.01/0.75', '0.667'], ['50*0.01/0.75/192*100', '0.35'],
    ['120/800*365', '54.8'], ['192/960*365', '73.0'], ['960*0.15', '144'], ['48*(1-590/960)', '18.5'],
    ['53/104*90', '45.9'], ['92/134*90', '61.8'], ['55/78*90', '63.5'], ['134/104*100-100', '28.8'], ['92/53*100-100', '73.6'], ['(134+78)/2', '106'],
    ['270/240*100-100', '12.5'], ['270+72-90', '252'], ['252/250*100-100', '0.8'],
    ['1000-740-110', '150'], ['260-210', '50'], ['210/110', '1.91'], ['1000/550', '1.82'], ['1000/600', '1.67'], ['500+210-110', '600'], ['1000-740-100-20', '140'],
    ['100/480*365', '76.0'], ['140/590*365', '86.6'], ['80*0.05-2.4', '1.6'],
    ['(104+12+27)/120', '1.19'], ['(67+16+33)/148', '0.78'], ['104/81', '1.28'], ['67/99', '0.68'],
    ['90/480*365', '68.4'], ['128/590*365', '79.2'], ['590*90/480', '110.6'], ['128-590*90/480', '17.4'], ['217/960*365', '82.5'], ['67-25-(128-590*90/480)', '24.6'], ['67-25-(128-590*90/480)-38', '−13.4'],
    ['20/1.06+20/1.06**2+20/1.06**3+20/1.06**4+20/1.06**5', '84.2'], ['400+225+20*(1-Math.pow(1.06,-5))/0.06', '709.2'], ['(625+20*(1-Math.pow(1.06,-5))/0.06)/400', '1.77'], ['900-75+300+20*(1-Math.pow(1.06,-5))/0.06', '1,209.2'], ['50/600*100', '8.3'],
    ['400/600', '0.67'], ['400/380', '1.05'],
    ['271/188', '1.44'], ['296/150', '1.97'],
    ['(217/960)/0.15', '1.5069'], ['0.92*(217/960)/0.15', '1.3864'], ['(78/925)/(40/720)', '1.5178'], ['0.404*(78/925)/(40/720)', '0.6132'], ['(99-42)/925', '0.0616'], ['4.67*57/925', '0.2878'], ['(296/925)/(200/720)', '1.1520'], ['-0.327*(296/925)/(200/720)', '−0.3767'],
    ['-4.84+0.92*(217/960)/0.15+0.528*0.4/(370/960)+0.404*(78/925)/(40/720)+0.892*1.2+0.115*12/11-0.172*182/192+4.67*57/925-0.327*1.152', '−1.35'],
    ['(925-50)-(456-296)', '715'], ['175/((540+715)/2)*100', '27.9'], ['73*370/960', '28.1'], ['110-73*370/960', '81.9'], ['(148/120-1)*100', '23.3'], ['81.9/110*100-100', '−25.5']
  ]
});
