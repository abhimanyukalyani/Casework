/* Level I Financial Statement Analysis, Learning Module 10: Financial Reporting Quality.
   Original teaching text written for this site. */
LESSON('r1-fsa-10', {
  minutes: 90,
  why: 'Every ratio, forecast and valuation you will ever make starts from numbers that somebody else prepared, and that person often gains when the numbers look good. This chapter teaches you to ask whether the numbers can be trusted before you use them. You learn how reports range from sound to invented, why managers bend them, who tries to stop it, which accounting choices do the bending, and how to read the clues. The next chapter, on ratios, and the Level II chapter on evaluating reports both build on it.',
  before: ['r1-fsa-02', 'r1-fsa-04', 'r1-fsa-07'],
  outcomes: [
    'Distinguish the quality of financial reporting from the quality of the results reported, covering earnings, cash flow and balance sheet items',
    'Describe the spectrum along which financial reporting quality can be placed, from sound to fictitious',
    'Explain how conservative accounting differs from aggressive accounting, and what each does to profit over time',
    'Describe what motivates managers to issue low-quality reports, and the conditions that make low-quality or fraudulent reports more likely',
    'Describe the mechanisms that discipline reporting quality (markets, regulators, auditors, private contracts) and where each falls short',
    'Describe presentation choices, including non-GAAP measures, that can sway an analyst’s opinion',
    'Describe accounting choices and estimates that can be used to manage earnings, cash flow and balance sheet items',
    'Describe accounting warning signs and ways to detect manipulated information in financial reports'
  ],
  sections: [
    { id: 'two-qualities', h: 'Two different questions: are the reports good, and are the results good?', los: [0], blocks: [
      { p: 'A school report can be honest and show poor marks. It can also show splendid marks that a pupil altered on the way home. So there are two separate questions about any report. Can I believe it? And if I can, is the news good? Company accounts need the same two questions, in that order.' },
      { def: ['Financial reporting quality', 'How well the reports themselves inform the reader. High-quality reports are relevant, complete, neutral and free from error, so they show the economic reality of the company and help users make decisions.'] },
      { def: ['Quality of reported results (earnings quality)', 'How good the performance itself is. High-quality earnings come from activities the company can probably keep up, and they give an adequate return on the money invested.'] },
      { p: 'Look at the second definition closely. It has two tests. **Sustainable** means that the profit is likely to be repeated: selling bikes to customers is, selling the head office is not. **Adequate** means that the return at least covers what investors require for the risk, a figure called the **cost of capital**. A steady 2% return, when investors require 9%, is sustainable but not adequate, so it is still low quality.' },
      { h3: 'How the two fit together' },
      { table: { caption: 'Reporting quality and earnings quality side by side', head: ['', 'Reporting quality high', 'Reporting quality low'], rows: [
        ['Earnings quality high', 'Best case. You can trust the numbers, and they show sustainable, adequate profit', 'You cannot tell. Poor reports stop you from judging the results'],
        ['Earnings quality low', 'Honest bad news. You can trust the numbers, and they show weak or one-time profit', 'You cannot tell. Poor reports often hide poor results']
      ] } },
      { p: 'The right-hand column is the important one. Good reporting comes first because, without it, nobody outside the company can judge the earnings at all. So high-quality reporting is a **necessary condition** for assessing results. It is not a guarantee that the results are good.' },
      { eg: 'Two cafés each report a profit of 50. The first earned it by selling coffee. The second sold coffee at break-even and made 50 by selling its espresso machines, and it says so clearly in its accounts. Both reports are high quality. Only the first café’s earnings are.' },
      { h3: 'Quality is not only about earnings' },
      { list: [
        '**Cash flow quality.** Good results mean operating cash that is positive, comes from customers and can continue. Good reporting means that the cash is shown in the right section and that its sources are explained.',
        '**Balance sheet quality.** Good results mean a sensible level of debt and enough liquid assets. Good reporting means that all the obligations are there, that assets are not carried above what they are worth, and that the notes explain how values were set.'
      ] },
      { trap: 'Wrong answers often treat the two as one. “The company reported a loss, so its reporting quality is low” is false. “Its reports are high quality, so its earnings are sustainable” is false too. A clear, honest report of a disaster has high reporting quality and low earnings quality.' },
      { key: 'Reporting quality asks whether the report can be believed; earnings quality asks whether the profit is sustainable and adequate, and low reporting quality stops you from answering the second question.' }
    ] },

    { id: 'spectrum', h: 'The quality spectrum, from sound to fictitious', los: [1, 0], blocks: [
      { p: 'Few companies are perfectly honest or completely fake. Most sit somewhere between. It helps to picture a line that starts at the best reports and slides, one step at a time, to outright invention. In what follows **GAAP** means generally accepted accounting principles, used here for whichever rule book applies, whether US GAAP or IFRS.' },
      { fig: { type: 'flow', title: 'The spectrum of financial reporting quality, best to worst', steps: [
        ['1. Sound in both', 'Within GAAP, useful, earnings sustainable and adequate'],
        ['2. Sound report, weak earnings', 'Within GAAP and useful, earnings not sustainable or not adequate'],
        ['3. Biased choices', 'Within GAAP, but leaning one way'],
        ['4. Earnings management', 'Within GAAP, but chosen to hit a result'],
        ['5. Non-compliant', 'Breaks GAAP'],
        ['6. Fictitious', 'Records events that never happened']
      ] } },
      { p: 'Two dividing lines matter. Between levels 2 and 3 the reports stop being neutral. Between levels 4 and 5 they stop following the accounting rules. Levels 3 and 4 are the uncomfortable middle: everything follows the rules, yet the reader is misled.' },
      { table: { caption: 'One invented example for each level', head: ['Level', 'Example', 'Why it sits there'], rows: [
        ['1. Sound in both', 'A water-filter maker earns 14% on capital from repeat orders, needs 9%, and explains its estimates in clear notes', 'Neutral, complete, sustainable and adequate'],
        ['2. Sound report, weak earnings', 'A furniture chain’s profit doubles because it sold a warehouse. It shows the gain on its own line and says it will not recur', 'The report is good; the earnings are not sustainable'],
        ['3. Biased choices', 'A van-hire firm depreciates vans over 9 years when rivals use 6, and mentions this only in a short note', 'Allowed estimate, but it leans towards higher profit'],
        ['4. Earnings management', 'In December the finance chief finds profit just short of the forecast, so the bad-debt estimate is cut by exactly the gap', 'Allowed estimate, picked to reach a target'],
        ['5. Non-compliant', 'A telecoms firm records its ordinary network running costs as assets', 'The rules require an expense'],
        ['6. Fictitious', 'A software firm invoices customers that do not exist', 'No event took place at all']
      ] } },
      { h3: 'Level 2: honest reports of poor earnings' },
      { p: 'Level 2 is still good reporting. The trouble lies in the business, not in the accounts. Earnings land here in either of two ways: they are not sustainable, like a one-time gain, or they are too small for the capital used, however steady they are.' },
      { h3: 'Level 3: biased choices' },
      { p: 'Accounting needs judgement. How long will a machine last? How many customers will not pay? A **biased** choice is one that leans away from the most faithful answer. The bias may flatter profit, or it may understate it. Bias can also be in presentation: placing good news in the headline and bad news in note 27 is bias, even when every figure is right.' },
      { h3: 'Level 4: earnings management' },
      { def: ['Earnings management', 'Deliberate choices, within the rules, made to produce a wanted earnings figure instead of to describe what happened.'] },
      { p: 'It comes in two forms. **Accounting choices** change only the record, such as a lower warranty estimate. **Real actions** change the business itself, such as cancelling staff training or delaying repairs in the last month so that this year’s expense is lower. Real actions are fully within the accounting rules and may still harm the company.' },
      { p: 'What separates level 3 from level 4 is **intent**. From outside, you can rarely prove intent, so the two levels blur. For an analyst this matters less than it seems. In either case the reported figure must be adjusted before it is used.' },
      { h3: 'Levels 5 and 6: outside the rules' },
      { p: 'At level 5 a real event took place but was recorded in a way that the rules forbid. At level 6 the event itself is invented. Well-known cases show both. The US telecoms company WorldCom, whose fraud came out in 2002, had recorded ordinary network costs as long-lived assets. In January 2009 the chairman of the Indian technology firm Satyam admitted that most of the cash shown on its balance sheet did not exist.' },
      { trap: '“Complies with GAAP” does not mean “high quality”. Levels 1 to 4 all comply. The exam likes a statement such as “the reports are within GAAP, so they are free from bias”, which is false.' },
      { tip: 'To place a case, ask in order. Did it happen? If not, level 6. Do the rules allow the treatment? If not, level 5. Was it chosen to hit a number? Level 4. Does it lean one way? Level 3. Are the earnings unsustainable or too low? Level 2. Otherwise, level 1.' },
      { key: 'Quality slides from sound, to sound with weak earnings, to biased, to managed, to non-compliant, to fictitious; the first four levels all follow the rules.' }
    ] },

    { id: 'conservative-aggressive', h: 'Conservative and aggressive accounting, year by year', los: [2], blocks: [
      { p: 'Suppose two friends open identical food stalls and spend the same cash. One says, “The stall will be scrap in no time, so I will treat it as nearly worthless already.” The other says, “It will be worth plenty for years.” After one season their profits look different, although their tills hold the same cash. That is the difference between conservative and aggressive accounting.' },
      { def: ['Aggressive accounting', 'Choices that increase reported profit or improve the reported financial position in the **current** period, by recording income sooner or costs later. Later periods usually pay for it.'] },
      { def: ['Conservative accounting', 'Choices that decrease reported profit or weaken the reported financial position in the **current** period, by recording costs sooner or income later. Later periods usually look better as a result.'] },
      { p: 'The key word is **current**. Over the whole life of an asset or a sale, total profit equals total cash in minus total cash out. No choice changes that total. Choices only move profit between years. So what is taken early is missing later.' },
      { worked: { title: 'Worked example: one stall, three sets of books', setup: 'A stall costs 90 and works for 3 years, after which it is scrapped for nothing. Each year brings cash sales of 100 and cash costs of 40, so profit before depreciation is 60 a year. Three owners choose different depreciation. Ignore tax.',
        steps: [
          'Neutral: spread 90 evenly, `90 ÷ 3 = 30` a year. Profit each year: `60 − 30 = 30`',
          'Conservative: charge 50, then 25, then 15. Profits: `60 − 50 = 10`, `60 − 25 = 35`, `60 − 15 = 45`',
          'Aggressive: claim the stall can be sold for 30 at the end, so charge `(90 − 30) ÷ 3 = 20` a year. Profit in years 1 and 2: `60 − 20 = 40`',
          'Aggressive, year 3: the stall turns out to be worth nothing, so the remaining 30 is a loss: `60 − 20 − 30 = 10`',
          'Add up each set: `30 + 30 + 30 = 90`, `10 + 35 + 45 = 90` and `40 + 40 + 10 = 90`'
        ],
        answer: 'All three report a total of 90, and all three have the same cash. The aggressive owner looks best at first and then collapses. The conservative owner looks worst at first and then shows impressive “growth” that is only accounting.' } },
      { fig: { type: 'line', title: 'Same stall, same cash, three profit paths', x: 'Year', y: 'Reported profit', yMin: 0, series: [
        { name: 'Conservative', pts: [[1, 10], [2, 35], [3, 45]] }, { name: 'Neutral', pts: [[1, 30], [2, 30], [3, 30]], dash: true }, { name: 'Aggressive', pts: [[1, 40], [2, 40], [3, 10]] }] } },
      { table: { caption: 'Which way each choice leans', head: ['Item', 'Aggressive choice', 'Conservative choice'], rows: [
        ['Revenue', 'Record it early', 'Wait until it is certain'],
        ['Development spending, where rules leave judgement', 'Capitalise (record as an asset)', 'Expense at once'],
        ['Useful life and salvage value', 'Longer life, higher salvage value', 'Shorter life, lower salvage value'],
        ['Depreciation pattern', 'Straight line', 'Accelerated (more in early years)'],
        ['Bad debts and warranties', 'Low estimate', 'High estimate'],
        ['Falls in asset value', 'Delay the write-down', 'Write down promptly']
      ] } },
      { p: 'Aggressive accounting also leaves the balance sheet looking stronger: assets are higher, or liabilities are lower, and equity is higher. That is worth remembering, because profit that was booked too early has to sit somewhere until it is unwound. It sits in receivables, inventory, long-lived assets, or liabilities that are too small.' },
      { trap: 'Do not read “conservative” as “lower profit every year”. It is lower **now**. Conservative books show higher profit later. A question may give you a rising profit trend and ask what could explain it: past conservative choices are a possible answer.' },
      { tip: 'For any choice, ask one thing: does it raise this year’s profit compared with a neutral one? If yes, it is aggressive. If it lowers it, it is conservative.' },
      { key: 'Aggressive choices raise profit now and lower it later, conservative choices do the reverse, and total profit over the life of the item is the same.' }
    ] },

    { id: 'conservatism-bias', h: 'Is conservative better? Cookie jars and big baths', los: [2, 6], blocks: [
      { p: 'It is tempting to think that conservative means good. A cautious manager sounds trustworthy. But the aim of reporting is a **neutral** picture. A weighing scale that always reads 5 kilos too low is as wrong as one that reads 5 kilos too high.' },
      { h3: 'Why conservatism exists' },
      { p: 'In accounting, **conservatism** traditionally means asking for stronger proof before recording good news than before recording bad news. Losses go in when they are probable; gains wait until they are nearly sure. Some rules still work this way. Inventory is written down when its value falls below cost, but it is not written up above cost. Research spending is expensed at once, because the benefit is uncertain.' },
      { list: [
        '**Managers know more than outsiders** and usually want to look good. A lean towards caution offsets that.',
        '**Lenders** are protected, because profit that is overstated could be paid out as dividends before the loan is repaid.',
        '**Lawsuits and regulators.** Companies are sued far more often for overstating profit than for understating it.',
        '**Tax.** Where tax follows the books, lower profit today means tax is paid later.'
      ] },
      { p: 'Still, the frameworks behind both US GAAP and IFRS ask for neutrality. Caution when a figure is uncertain is fine. Deliberately understating profit is not, because the hidden amount can be released later, when it suits management.' },
      { h3: 'Cookie jar reserves' },
      { p: 'A **reserve** (or provision) here is a liability recorded for a cost expected in the future, such as warranty repairs. A **cookie jar reserve** is one made too large in a good year on purpose, so that the extra can be put back into profit in a bad year.' },
      { worked: { title: 'Worked example: smoothing three years into a straight line', setup: 'A company’s true profits are 60, 40 and 50. Management wants to look steady. It overstates a warranty reserve by 10 in year 1 and releases it in year 2.',
        steps: [
          'Year 1: an extra expense of 10 is charged, `60 − 10 = 50`',
          'Year 2: the 10 is no longer “needed”, so it reduces expense, `40 + 10 = 50`',
          'Year 3: nothing is moved, so profit is 50',
          'True change from year 1 to year 2: `40 ÷ 60 − 1 = −33.3%`. Reported change: `50 ÷ 50 − 1 = 0%`'
        ],
        answer: 'Total profit is 150 either way. But readers see a calm business and miss a fall of a third in year 2. This is called **earnings smoothing**. It began with a conservative choice.' } },
      { h3: 'Taking a big bath' },
      { p: 'When a year is already bad, or when a new chief executive arrives, there is a pull to pack in every loss that can be found. One more write-down hardly hurts a year that is lost anyway, and the blame falls on the past. This is a **big bath**. Later years then carry lower costs and look like a recovery.' },
      { worked: { title: 'Worked example: the benefit of a big bath', setup: 'A company is heading for a loss of 5. The new chief executive writes off an extra 40 of equipment that still had 4 useful years.',
        steps: [
          'Reported loss this year: `−5 − 40 = −45`',
          'Depreciation avoided in each later year: `40 ÷ 4 = 10`',
          'If true profit next year is 12, reported profit is `12 + 10 = 22`'
        ],
        answer: 'Next year’s profit looks 83.3% better than the truth (`22 ÷ 12 − 1`). The new chief executive takes the credit for an accounting entry.' } },
      { eg: 'Smoothing is like eating less than you admit on Monday so that you can hide a feast on Friday. The weekly total is right. The diary is not.' },
      { trap: 'An overstated reserve is **conservative** when it is created and **aggressive** when it is released. If a question describes a release of a reserve that boosts this year’s profit, do not call it conservative.' },
      { key: 'Neutral reporting is the goal: excess caution also creates bias, because hidden profit can be released later through cookie jar reserves or after a big bath.' }
    ] },

    { id: 'motivations', h: 'Why managers bend the numbers', los: [3], blocks: [
      { p: 'Nobody shades a number for fun. Behind most low-quality reports is a line that management badly wants to be on the right side of. Find the line, and you know where to look.' },
      { list: [
        '**Masking poor performance.** Lost customers, higher costs or a failed product can be hidden for a while, in the hope that next year is better.',
        '**Meeting or beating a benchmark.** The usual ones are analysts’ forecasts, management’s own guidance and last year’s profit. Missing by a penny can hurt the share price more than the penny deserves.',
        '**Pay.** Bonuses and share awards often depend on profit or on the share price.',
        '**Careers.** Managers who report success get promoted, stay in post and find better jobs.',
        '**Reputation with customers, suppliers and investors.** A company that looks strong wins trust and cheaper funding, especially just before it issues shares or bonds.',
        '**Avoiding a covenant breach.** A **covenant** is a condition in a loan agreement, for example that debt may not exceed 3 times EBITDA. Breaking it can let the lender demand its money back.'
      ] },
      { p: 'The covenant motive deserves a note. It tends to matter most for smaller, less profitable companies with a lot of debt. Large profitable companies are usually far from their limits, so for them benchmarks and pay are the more common pull.' },
      { p: 'Motives can also push the numbers **down**. A company under attack for charging too much, or asking the government for protection from imports, may prefer to look poor. So may a manager who has already earned the maximum bonus this year and would rather save profit for next year.' },
      { worked: { title: 'Worked example: how little it takes to beat a forecast', setup: 'Analysts expect earnings per share (EPS, profit per ordinary share) of $0.50. The company has 100 million shares. Its true net income is $49.2 million. Tax is 20%.',
        steps: [
          'True EPS: `49.2 ÷ 100 = $0.492`, which rounds to $0.49, a miss',
          'Net income needed for $0.50: `0.50 × 100 = 50.0` million',
          'Shortfall after tax: `50.0 − 49.2 = 0.8` million',
          'Before tax, that is `0.8 ÷ (1 − 0.20) = **1.0**` million'
        ],
        answer: 'Trimming one estimate by $1.0 million turns a miss into a hit. Since EPS is rounded to the nearest cent, even 49.5 million would do. A single bad-debt or warranty estimate could provide it, and few readers would notice.' } },
      { worked: { title: 'Worked example: stepping back inside a covenant', setup: 'A loan limits debt to 3.0 times EBITDA (earnings before interest, tax, depreciation and amortisation). Debt is 150. True EBITDA is 49.',
        steps: [
          'True ratio: `150 ÷ 49 = 3.06`, a breach',
          'Record 2 of running costs as an asset instead of an expense: EBITDA becomes `49 + 2 = 51`',
          'Reported ratio: `150 ÷ 51 = 2.94`, inside the limit'
        ],
        answer: 'A small reclassification changes the lender’s legal position. That is why you should always compare reported ratios with covenant limits.' } },
      { tip: 'Start any quality review by listing the targets: forecast, last year’s profit, bonus trigger, covenant limit. A company that lands just on the safe side of one again and again deserves a closer look.' },
      { key: 'The main motives are hiding poor performance, beating benchmarks, pay, career, reputation and avoiding covenant breaches, and each points to a number that management cares about.' }
    ] },

    { id: 'conditions', h: 'Opportunity, motivation and rationalisation', los: [3], blocks: [
      { p: 'Plenty of people are short of money and never steal. Something else must be present. Picture an unlocked shop with nobody at the till: the pressure to take cash may exist, but there must also be a chance, and the person must be able to tell themselves that it is all right. Research on fraud finds the same three ingredients.' },
      { table: { caption: 'Three conditions for low-quality or fraudulent reporting', head: ['Condition', 'What it means', 'What to look for in a company'], rows: [
        ['Motivation', 'A pressure or incentive to misreport', 'Bonus tied to profit, tight covenant, bold public targets, planned share issue'],
        ['Opportunity', 'A chance to do it without being stopped', 'Weak internal controls, a passive board, accounting rules that leave wide choice, light penalties'],
        ['Rationalisation', 'A story that makes it feel acceptable', '“It is only until next quarter”, “Everybody does it”, “We are protecting jobs”']
      ] } },
      { h3: 'What creates opportunity' },
      { list: [
        '**Poor internal controls.** **Internal controls** are the checks that keep records right, such as having one person approve a payment and a different person make it.',
        '**An ineffective board.** The board of directors should challenge management. It cannot if it is full of friends of the chief executive, or if its audit committee has little accounting knowledge.',
        '**Room in the standards.** Many estimates have a wide range of acceptable answers, and new kinds of transaction may have no clear rule.',
        '**Small consequences.** If the penalty is light, or being caught is unlikely, the risk seems worth it.'
      ] },
      { p: 'Rationalisation is the hardest to see from outside, since it is in someone’s head. It often starts small. A finance chief borrows a little from next quarter, sure that sales will recover. They do not, so next quarter needs a bigger adjustment to cover both gaps. Many large frauds began this way.' },
      { eg: 'A runner cuts one corner to keep a training streak alive. Next week the streak is longer, so there is more to lose, and two corners feel no worse than one.' },
      { trap: 'Sort the clues into the right box. “Weak board oversight” is **opportunity**, not motivation. “Bonus depends on profit” is **motivation**. “Management says that the rule makes no sense for this industry” is **rationalisation**.' },
      { key: 'Low-quality reporting becomes likely when motivation, opportunity and rationalisation come together; opportunity is the one that good controls and a strong board can remove.' }
    ] },

    { id: 'markets-regulators', h: 'What keeps reports honest: markets and regulators', los: [4], blocks: [
      { p: 'If misreporting can pay, why are most accounts broadly reliable? Because several forces push back: the market itself, regulators, auditors, and the contracts a company signs. Each helps. None is complete.' },
      { h3: 'Markets' },
      { p: 'Companies compete for investors’ money. The less investors can trust the reports, the more return they demand for the risk, so poor reporting raises a company’s cost of capital. A company with a name for clear, honest reports should pay less for its money. That is a real incentive to report well.' },
      { p: 'The limit is conflict of interest. The gain from a cheaper cost of capital goes to the company over many years. The bonus for this year’s profit goes to the manager now. When the two clash, the manager may choose the bonus. Markets also react only once the truth is known.' },
      { h3: 'Market regulators' },
      { p: 'A **market regulator** is a public body that sets and enforces rules for companies that sell securities to the public. Examples are the Securities and Exchange Commission (SEC) in the US, the Financial Conduct Authority in the UK and the Securities and Exchange Board of India.' },
      { p: 'The European Securities and Markets Authority coordinates national regulators in the European Union. Most national regulators belong to the International Organization of Securities Commissions (IOSCO), which sets common principles but does not itself police companies.' },
      { table: { caption: 'Typical tools of a market regulator', head: ['Tool', 'What it does'], rows: [
        ['Registration', 'A company must register securities, with a full information document, before selling them to the public'],
        ['Disclosure', 'Regular reports are required, with the financial statements and notes'],
        ['Audit', 'The statements must carry an independent auditor’s opinion'],
        ['Management commentary', 'Management must explain results, risks and trends in words'],
        ['Responsibility statement', 'Named executives must confirm that the reports are fairly presented, which makes them personally accountable'],
        ['Review of filings', 'The regulator reads selected reports and asks questions'],
        ['Enforcement', 'Fines, bans from serving as a director, suspended trading and, through the courts, criminal cases']
      ] } },
      { h3: 'Where regulation falls short' },
      { list: [
        '**Resources are limited.** Regulators review a sample, not every line of every report.',
        '**It mostly works after the event.** By the time a penalty arrives, investors have usually lost money.',
        '**Strength varies by country.** The same rule means less where it is seldom enforced.',
        '**Rules are not neutrality.** A regulator can punish a breach of the rules more easily than a biased but permitted estimate.'
      ] },
      { eg: 'Speed cameras slow most drivers. They do not catch everyone, they send the fine after the danger has passed, and they say nothing about a driver who is legal but careless.' },
      { trap: 'IOSCO is a standard-setting association of regulators. It is not a regulator with power over companies. Accounting standards come from the IASB (IFRS) and the FASB (US GAAP), not from the regulators, who enforce them.' },
      { key: 'Markets reward trusted reports with cheaper capital and regulators require disclosure, audits and accountability, but conflicts of interest, limited resources and late enforcement leave gaps.' }
    ] },

    { id: 'auditors-contracts', h: 'What keeps reports honest: auditors and private contracts', los: [4], blocks: [
      { p: 'An **audit** is an independent examination of the financial statements by an outside firm. It ends in an opinion on whether they are fairly presented under the accounting standards. The chapter that introduced financial statement analysis covers the audit report in full, so here is only the short version.' },
      { table: { caption: 'The four kinds of audit opinion', head: ['Opinion', 'Meaning'], rows: [
        ['Unqualified (clean, unmodified)', 'Fairly presented in all material respects'],
        ['Qualified', 'Fairly presented **except for** a stated matter'],
        ['Adverse', 'Not fairly presented'],
        ['Disclaimer', 'The auditor could not form an opinion']
      ] } },
      { p: 'For larger listed companies in the US, the auditor also gives an opinion on **internal control over financial reporting**. That matters because weak controls are the opportunity described two sections ago. Many audit reports now also describe the matters that needed the hardest judgement (called key or critical audit matters). They are a free guide to where the estimates are.' },
      { h3: 'What a clean opinion does not tell you' },
      { list: [
        '**The company prepares the information.** The auditor checks what management provides. If managers and others work together to hide something, it may not be found.',
        '**Auditors sample.** They test some transactions, not all of them.',
        '**The purpose is not to hunt for fraud.** An audit is planned to give reasonable assurance that there is no material misstatement. **Reasonable** is a high level, not certainty.',
        '**The company pays the auditor.** An audit firm that wants to keep the client, or that also sells it other services, may be slower to object. An audit committee, and rules on independence, reduce this conflict but do not remove it.',
        '**Clean is not neutral.** Biased choices within the rules can pass with a clean opinion.'
      ] },
      { h3: 'Private contracts' },
      { p: 'Contracts make other people care about the numbers. A bank that sets a covenant on debt to EBITDA has a reason to read the accounts closely, and may state in the contract how EBITDA must be calculated. An investor who buys a large stake may ask for its own checks. A pay contract may include a **clawback**, which lets the company take back a bonus that was paid on figures later found to be wrong.' },
      { p: 'But look again at the covenant example. The same contract that makes the lender watchful also gives the borrower a reason to bend the figures. Contracts discipline reporting and tempt it at the same time.' },
      { table: { caption: 'Four disciplining forces and their weak points', head: ['Force', 'How it helps', 'Main limitation'], rows: [
        ['Markets', 'Better reports, cheaper capital', 'Managers’ own interests may differ'],
        ['Regulators', 'Rules, reviews and penalties', 'Limited resources, act late, uneven by country'],
        ['Auditors', 'Independent opinion', 'Sampling, reliance on management, paid by the company'],
        ['Private contracts', 'Lenders and investors monitor', 'Contract terms create new motives to misreport']
      ] } },
      { trap: '“The auditor gave an unqualified opinion, so there is no fraud” is false. So is “an unqualified opinion means the earnings are high quality”. The opinion covers fair presentation, with reasonable assurance, and nothing about whether profit will last.' },
      { key: 'Auditors and contracts add independent eyes, but auditors sample, rely on management and are paid by the client, and contracts can create the very motive to misreport.' }
    ] },

    { id: 'non-gaap', h: 'Presentation choices and non-GAAP measures', los: [5], blocks: [
      { p: 'An estate agent’s photo of a small room is not a lie. It is taken from the best corner, with a wide lens. Companies can do the same with numbers: every figure is true, yet the reader leaves with the wrong idea. This works outside the audited statements most of all, in press releases, slides and results calls.' },
      { def: ['Non-GAAP measure', 'A figure for performance, position or cash flow that leaves out or adds items compared with the measure defined by accounting standards. Under IFRS it is often called an alternative or non-IFRS measure. “Adjusted earnings” and “adjusted EBITDA” are typical names.'] },
      { p: 'Such measures can be useful. Leaving out a genuine one-time cost gives a better guide to next year. The trouble is that management chooses what to leave out, and it seldom leaves out good news.' },
      { p: 'The rest of the chapter follows one invented company, **Pennard Cycles**, which makes electric bikes, sells them through shops and reports under IFRS. All its figures are in $ millions. Here is how its press releases built the headline figure.' },
      { table: { caption: 'Pennard’s “adjusted EBITDA” ($ millions)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Operating profit (IFRS)', '40', '56', '88'],
        ['Add depreciation and amortisation', '20', '19', '18'],
        ['Add restructuring', '6', '7', '9'],
        ['Add share-based pay', '4', '6', '8'],
        ['Add “dealer network investment”', '0', '4', '7'],
        ['Adjusted EBITDA (headline)', '70', '92', '130']
      ] } },
      { worked: { title: 'Worked example: reading Pennard’s headline', setup: 'The year 3 headline says “Record adjusted EBITDA of $130 million”. Operating cash flow (CFO) that year was 33.',
        steps: [
          'Rebuild it: `88 + 18 + 9 + 8 + 7 = 130`',
          'Plain EBITDA, without the extra items: `88 + 18 = 106`',
          'Extra items added back: `130 − 106 = 24`, which is `24 ÷ 88 = 27.3%` of operating profit',
          'With the year 1 definition (no dealer item): `130 − 7 = 123`. The definition itself has grown',
          'Restructuring appeared in all three years, `6 + 7 + 9 = 22` in total, so it is a normal cost of this business'
        ],
        answer: 'The headline is almost four times operating cash flow (`130 ÷ 33 = 3.9`). None of the arithmetic is wrong. The choice of what to add back is what persuades.' } },
      { h3: 'What to check in any adjusted figure' },
      { list: [
        '**Is it reconciled?** There should be a table from the adjusted figure back to the nearest one defined by the standards.',
        '**Are the excluded costs truly unusual?** A “one-time” cost that comes back every year is an operating cost.',
        '**Is it even-handed?** Excluding losses but keeping one-time gains is a bias.',
        '**Has the definition changed?** Compare the wording year by year. Rivals may also use the same name for a different sum.',
        '**What does EBITDA hide?** It ignores spending on equipment, so a company that must replace machines often will look better than it is.',
        '**Which figure comes first?** An adjusted profit in the headline with the reported loss far below is a choice.'
      ] },
      { h3: 'What the rules require' },
      { p: 'In the US, SEC rules say that when a company uses a non-GAAP measure in a filing it must show the most directly comparable GAAP measure with equal or greater prominence, and reconcile the two. It must also explain why the measure is useful. An item cannot be called non-recurring if a similar one occurred within the past two years or is likely to recur within two years.' },
      { p: 'Under IFRS, regulators in many countries give similar guidance. A newer standard, IFRS 18, applies to years beginning in 2027 or later. It requires companies to explain and reconcile the performance measures that management uses in public, in one note to the audited statements.' },
      { h3: 'Other presentation choices' },
      { list: [
        '**Emphasis.** Stressing revenue growth when profit fell, or users when revenue fell.',
        '**Charts.** An axis that starts at 90 and not at 0 turns a rise from 95 to 100 into a cliff.',
        '**Comparison period.** Measuring growth from an unusually weak year.',
        '**Grouping.** Hiding a one-time gain inside “other income”, or merging a weak division into a strong one.',
        '**Placement.** Showing an ordinary cost below operating profit so that operating profit looks better.'
      ] },
      { trap: 'Non-GAAP does not mean illegal or false. The right exam answer is usually that the measure must be reconciled, and that an analyst should judge each adjustment. The wrong one says that non-GAAP measures are prohibited.' },
      { key: 'Non-GAAP figures can inform or mislead: go to the reconciliation, ask whether each excluded cost truly will not recur, and check that the definition has not grown.' }
    ] },

    { id: 'revenue-estimates', h: 'Accounting choices 1: revenue and what customers will not pay', los: [6], blocks: [
      { p: 'Now to the choices inside the statements. To feel their size, take Pennard’s first year, an ordinary and honest one, as a base. For each choice we ask: what if management had leaned on it? These are “what if” cases, one at a time, before tax.' },
      { table: { caption: 'Pennard in year 1, the base for the small examples ($ millions)', head: ['Item', 'Amount'], rows: [
        ['Revenue', '400'], ['Cost of goods sold', '260'], ['Operating profit', '40'], ['Net income', '28'], ['Operating cash flow', '41'], ['Receivables: gross 52 less allowance 2', '50'], ['Inventory', '52'], ['Payables', '40']
      ] } },
      { h3: 'When does the sale happen?' },
      { p: 'Revenue is recognised when control of the goods passes to the customer (the income statement chapter teaches the five steps). For goods in transit, the shipping terms decide. If control passes at the seller’s door, a bike on a lorry on 31 December is already sold. If it passes on arrival, the bike is still inventory. By changing terms, or just by hurrying lorries out, a company can move sales into this year.' },
      { worked: { title: 'Worked example: bikes on lorries at the year end', setup: 'Bikes with a sales value of 8 and a cost of 5.2 are in transit on the last day. Under Pennard’s delivery terms they are not yet sold. What if the terms were switched to dispatch?',
        steps: [
          'Revenue rises by 8 and cost of goods sold by 5.2, so profit rises by `8 − 5.2 = 2.8`',
          'Operating profit: `40 + 2.8 = 42.8`, up `2.8 ÷ 40 = 7.0%`',
          'Receivables rise by 8, and inventory falls by 5.2',
          'Operating cash flow does not change: nobody has paid yet'
        ],
        answer: 'One day’s loading lifts the year’s profit by 7%. The clue left behind is higher receivables with no extra cash.' } },
      { h3: 'Pushing goods at customers' },
      { list: [
        '**Channel stuffing** means getting distributors to take more goods than they can sell soon, with discounts or easy payment terms. Sales come forward from next period. If the distributor may return goods, revenue should be recorded only for the part that is not expected to come back.',
        '**Bill-and-hold** means invoicing goods that stay in the seller’s own warehouse. It is allowed only under strict conditions: the customer must have a real reason to ask for it, and the goods must be set apart, ready, and not usable for another order. Otherwise it is a sale in name only.'
      ] },
      { worked: { title: 'Worked example: channel stuffing borrows from the future', setup: 'Shops really need 100 of bikes each quarter. In the last quarter of the year, a deep discount persuades them to take 130.',
        steps: [
          'Reported last quarter: 130, which is 30% above the true level',
          'First quarter of next year: shops already hold 30, so they order `100 − 30 = 70`',
          'To show no fall, the company must now push another 60: 30 to fill the hole and 30 to repeat the trick'
        ],
        answer: 'The two quarters together are still 200. The hole gets deeper each time, which is why channel stuffing tends to end suddenly.' } },
      { h3: 'Long contracts: the estimate decides the revenue' },
      { p: 'When work is done over several years, revenue is often recognised by progress: cost so far as a share of total expected cost. The total is a guess, and a lower guess brings profit forward.' },
      { worked: { title: 'Worked example: one estimate, 14 more profit', setup: 'A builder has a contract worth 200. It has spent 80. An honest estimate of total cost is 160. A hopeful one is 140.',
        steps: [
          'Honest: progress `80 ÷ 160 = 50%`, revenue `0.50 × 200 = 100`, profit `100 − 80 = 20`',
          'Hopeful: progress `80 ÷ 140 = 57.1%`, revenue `(80 ÷ 140) × 200 = 114.3`, profit `114.3 − 80 = 34.3`',
          'Extra profit now: `34.3 − 20 = **14.3**`'
        ],
        answer: 'If the cost does turn out to be 160, the extra 14.3 is reversed later. The contract’s total profit is 40 either way.' } },
      { h3: 'Customers who will not pay, and goods that will break' },
      { p: 'The **allowance for doubtful accounts** (also called expected credit losses) is management’s estimate of receivables that will never be collected. A **warranty provision** is its estimate of repairs it will owe on goods already sold. Both are charged against this year’s profit. Both are guesses.' },
      { worked: { title: 'Worked example: two small estimates', setup: 'Pennard’s allowance is 2 on gross receivables of 52. Its warranty charge is 2.0% of revenue. What if it trimmed the allowance to 1 and the charge to 1.5%?',
        steps: [
          'Allowance: profit rises by `2 − 1 = 1`, and net receivables rise to 51',
          'Warranty charge before: `0.020 × 400 = 8`. After: `0.015 × 400 = 6`. Profit rises by 2',
          'Together: `40 + 1 + 2 = 43`, up `3 ÷ 40 = 7.5%`'
        ],
        answer: 'Assets are 1 higher and liabilities 2 lower. Cash is unchanged. If the bikes break as often as before, a later year pays.' } },
      { trap: 'Early revenue raises profit and receivables, **not** operating cash flow. If an option says that recognising revenue early increases operating cash flow, it is wrong.' },
      { key: 'Revenue can be brought forward by terms, pressure on distributors or progress estimates, and lower allowances or provisions add profit without a single extra sale; none of them brings in cash.' }
    ] },

    { id: 'asset-choices', h: 'Accounting choices 2: inventory, long-lived assets, goodwill and tax', los: [6], blocks: [
      { p: 'When a company spends money, the cost goes to one of two places: the income statement now, or the balance sheet to be charged later. Most choices in this section are about how long a cost can be parked on the balance sheet. Earlier chapters teach the methods themselves. Here we look only at what each choice can shift.' },
      { h3: 'Inventory' },
      { p: 'Cost of goods sold depends on the **cost flow assumption**. With rising prices, first-in first-out (FIFO) charges the older, cheaper units, so it reports higher profit and higher inventory than weighted average cost. Last-in first-out (LIFO), allowed under US GAAP but not IFRS, charges the newest and reports the lowest profit.' },
      { worked: { title: 'Worked example: FIFO against weighted average', setup: 'A shop starts with 100 helmets that cost $10 each and buys 100 more at $12. It sells 100 for $20 each.',
        steps: [
          'FIFO cost of goods sold: `100 × 10 = 1,000`. Gross profit: `2,000 − 1,000 = 1,000`',
          'Average cost: `(1,000 + 1,200) ÷ 200 = 11`. Cost of goods sold: `100 × 11 = 1,100`. Gross profit: `2,000 − 1,100 = 900`',
          'Ending inventory: `100 × 12 = 1,200` under FIFO and `100 × 11 = 1,100` under average cost'
        ],
        answer: 'FIFO shows 100 more profit and 100 more inventory. The shop paid its supplier the same either way.' } },
      { p: 'Two more inventory levers need no change of method. First, management decides when stock has lost value. If Pennard held old models worth 5 less than cost and said nothing, profit would be 5 too high. Second, fixed factory costs are spread over the units produced. With fixed costs of 600, making 100 bikes puts 6 in each; making 120 puts 5 in each. If only 100 are sold, 100 of fixed cost stays in inventory and out of this year’s expenses.' },
      { h3: 'Depreciation: life, salvage value and method' },
      { worked: { title: 'Worked example: stretching the life of the tooling', setup: 'Pennard’s frame tooling cost 48 and has no salvage value. It is depreciated over 8 years, straight line. What if management chose differently?',
        steps: [
          'Base: `48 ÷ 8 = 6` a year',
          'Life of 12 years: `48 ÷ 12 = 4` a year, so profit rises by 2',
          'Life of 8 years but a salvage value of 12: `(48 − 12) ÷ 8 = 4.5`, so profit rises by 1.5',
          'Double declining balance, an accelerated method: `48 × 2 ÷ 8 = 12` in the first year, so profit falls by 6'
        ],
        answer: 'A longer life or a higher salvage value is aggressive. An accelerated pattern is conservative. The tooling and the cash are the same in all four.' } },
      { h3: 'Capitalise or expense' },
      { p: 'IFRS requires development costs to be recorded as an asset once certain conditions are met, such as technical feasibility and an intention to finish. Whether they are met is a judgement. US GAAP expenses most such spending, with exceptions such as some software. Either way, judgement about what counts leaves room.' },
      { worked: { title: 'Worked example: 10 of motor development', setup: 'Pennard spends 10 on a new motor. It could expense it, or capitalise it and amortise it over 5 years, starting this year.',
        steps: [
          'Expensed: this year’s cost is 10',
          'Capitalised: this year’s cost is `10 ÷ 5 = 2`, so profit is `10 − 2 = 8` higher',
          'Each of the next 4 years carries 2 more expense: `4 × 2 = 8`, which gives back the gain',
          'Operating cash flow is 10 higher this year, because the spending now appears as an investing outflow. Total cash flow is unchanged'
        ],
        answer: 'This is the choice that lifts profit, assets **and** operating cash flow together. That makes it the most tempting of all.' } },
      { fig: { type: 'bars', title: 'Capitalising 10 of spending: change in profit in each year', items: [['Year 1', 8, 'cost kept off the income statement'], ['Year 2', -2], ['Year 3', -2], ['Year 4', -2], ['Year 5', -2]] } },
      { h3: 'Goodwill, acquired assets and impairment' },
      { p: 'When one company buys another, the price is split among the assets acquired, and the rest is **goodwill**. Customer lists and technology are amortised; goodwill is not, for listed companies. So assigning less to them raises later profit. If 40 is assigned to a customer list with a 10-year life, amortisation is 4 a year. If only 20 is assigned, it is 2.' },
      { p: 'Goodwill is tested for **impairment**, a write-down when its value has fallen. The test relies on management’s forecasts of future cash flow. Hopeful forecasts delay the loss. So a buyer whose acquired business is plainly shrinking, but which reports no impairment, deserves a question.' },
      { h3: 'Deferred tax assets' },
      { p: 'A **deferred tax asset** is a future tax saving, often from past losses. It is worth something only if there will be profit to use it against. Under US GAAP a **valuation allowance** reduces it when that is doubtful; under IFRS only the amount that is probable to be used is recorded. If a company decides that 3 more is usable, tax expense falls by 3 and net income rises by 3, with no change in operating profit or in the tax paid.' },
      { table: { caption: 'Summary: what each aggressive choice does this year', head: ['Choice', 'Profit', 'Operating cash flow', 'Balance sheet'], rows: [
        ['Recognise revenue early', 'Up', 'No change', 'Receivables up, inventory down'],
        ['Cut bad-debt allowance', 'Up', 'No change', 'Receivables up'],
        ['Cut warranty provision', 'Up', 'No change', 'Liabilities down'],
        ['Delay inventory write-down', 'Up', 'No change', 'Inventory too high'],
        ['Longer life or higher salvage value', 'Up', 'No change', 'Fixed assets up'],
        ['Capitalise an expense', 'Up', 'Up', 'Assets up'],
        ['Delay impairment', 'Up', 'No change', 'Goodwill or assets too high'],
        ['Cut deferred tax valuation allowance', 'Up (tax line)', 'No change', 'Deferred tax asset up']
      ] } },
      { tip: 'The table ignores any effect on tax paid. That is the usual exam assumption unless the question says that the tax return uses the same choice.' },
      { trap: 'Among these choices only capitalising changes operating cash flow. Depreciation is a non-cash charge, so a longer life never raises operating cash flow (before tax effects).' },
      { key: 'Longer lives, higher salvage values, capitalised costs, late write-downs and generous asset values all move cost from this year to later years, and leave assets that look too large.' }
    ] },

    { id: 'cash-flow-choices', h: 'Stretching cash flow and tidying the balance sheet', los: [6, 0], blocks: [
      { p: 'Analysts trust cash more than profit, because an estimate cannot create cash in the bank. Managers know this. So operating cash flow, often shortened to CFO, gets attention too. It cannot easily be invented, but its timing and its label can be changed.' },
      { h3: 'Stretching payables' },
      { p: 'If you put off paying your electricity bill from 30 December to 5 January, your bank balance on 31 December looks better. You are not richer. Companies can do the same with suppliers. **Payables** (amounts owed to suppliers) rise, and a rise in payables adds to operating cash flow.' },
      { worked: { title: 'Worked example: paying 10 a week late', setup: 'Pennard’s year 1 operating cash flow is 41 and its payables are 40. Suppose it had held back payments of 10 until January, and that the next year’s cash flow would otherwise also be 41.',
        steps: [
          'Year 1: payables `40 + 10 = 50`, and cash flow `41 + 10 = 51`',
          'Year 2, if suppliers are paid on time again: `41 − 10 = 31`',
          'Year 2, if the same 10 is held back again: `41 − 10 + 10 = 41`, so no further gain',
          'To show another rise of 10, it must hold back 20 in year 2'
        ],
        answer: 'Delay gives one lift. Keeping the lift means staying late for ever, and a second lift means being later still. Suppliers may answer with higher prices or stop delivering.' } },
      { h3: 'Changing the label' },
      { p: 'The cash flow statement has three sections: operating, investing and financing. Readers care most about operating. So moving an outflow from operating to another section, or an inflow into it, improves the picture without changing total cash.' },
      { list: [
        '**Capitalising costs** moves payments from operating to investing, as with the motor.',
        '**Capitalised interest.** Interest added to the cost of an asset under construction usually appears in investing, not operating.',
        '**Interest and dividends.** US GAAP puts interest paid, interest received and dividends received in operating, and dividends paid in financing. IFRS has long let companies choose. Its newer rules, for years beginning in 2027 or later, remove most of that choice. Put two companies on the same basis before you compare them.',
        '**Selling receivables to a bank.** The cash arrives early and usually counts as operating, although it works much like a loan.'
      ] },
      { worked: { title: 'Worked example: the interest label under the older IFRS choice', setup: 'Two companies each collect 50 from operations before interest and pay interest of 6. One shows interest in operating, the other in financing.',
        steps: [
          'First company: operating cash flow `50 − 6 = 44`',
          'Second company: operating cash flow 50, with 6 in financing',
          'Difference: `50 ÷ 44 − 1 = 13.6%`'
        ],
        answer: 'The second looks 13.6% better at producing cash. The two are identical.' } },
      { h3: 'Balance sheet items' },
      { p: 'The balance sheet can flatter in two ways: assets shown for too much, or obligations missing. The first is the mirror of the profit choices above, since a cost that has not reached the income statement is sitting in an asset. The second covers provisions that are too small and promises described only in the notes, such as guarantees or purchase commitments. Read the notes on commitments and contingencies for these.' },
      { p: 'Timing matters here as well. A company can repay a loan on 30 December and borrow it again on 3 January, so that debt looks low on the one day that is reported. If interest expense looks large compared with the debt shown, average debt during the year was probably higher.' },
      { eg: 'Shoving clothes under the bed before a visitor arrives makes the room look tidy at the moment of inspection. The visitor who opens the wardrobe, or here the notes, learns more.' },
      { trap: 'Stretching payables raises operating cash flow but does **not** change profit. Early revenue raises profit but does not change operating cash flow. Questions swap the two.' },
      { key: 'Operating cash flow can be lifted once by paying suppliers later, or by labelling payments as investing or financing; neither makes the company produce more cash.' }
    ] },

    { id: 'warning-signs', h: 'Warning signs and how to look for them', los: [7], blocks: [
      { p: 'A doctor does not diagnose from a cough. A cough is a reason to listen to the chest. Accounting **warning signs** (often called red flags) work the same way. One sign has many innocent causes. Several signs that point the same way, together with a motive, are a reason to dig, adjust or walk away.' },
      { p: 'The method has one simple base: **the three statements are tied together**. Profit that is booked but not earned has to sit somewhere. If sales are pulled forward, they sit in receivables. If costs are parked, they sit in inventory or long-lived assets. So compare each profit line with the asset where a trick would leave its mark, over several years and against rivals.' },
      { h3: 'Three measures of days' },
      { p: 'Three ratios do most of this work. Each turns a balance into a number of days. The next chapter treats them fully, often with average balances; here we use year-end balances, because we are looking for something odd at the year end.' },
      { formula: 'DSO = Receivables ÷ Revenue × 365', name: 'Days sales outstanding', vars: [['DSO', 'average days customers take to pay']] },
      { formula: 'DOH = Inventory ÷ Cost of goods sold × 365', name: 'Days of inventory on hand', vars: [['DOH', 'average days goods wait before they are sold']] },
      { formula: 'DPO = Payables ÷ Cost of goods sold × 365', name: 'Days payables outstanding', vars: [['DPO', 'average days the company takes to pay suppliers']] },
      { formula: 'CFO to net income = Operating cash flow ÷ Net income', name: 'Operating cash flow to net income', where: 'Below 1 for several years, or falling year after year, means that profit is not turning into cash.' },
      { table: { caption: 'Where to look, and what each sign may mean', head: ['Area', 'Warning sign', 'What it may mean'], rows: [
        ['Revenue', 'Growing much faster than rivals or the industry', 'Sales pulled forward, or invented'],
        ['Revenue', 'DSO rising year after year', 'Loose terms, early recognition, or customers who cannot pay'],
        ['Revenue', 'A changed recognition policy, bill-and-hold, barter (sales swapped for goods)', 'Room to choose the timing'],
        ['Revenue', 'Total asset turnover (revenue ÷ total assets) falling, above all after acquisitions', 'Growth is being bought, or assets are overstated'],
        ['Revenue', 'A one-time or non-operating gain counted as revenue', 'Weak core sales hidden'],
        ['Inventory', 'DOH rising', 'Goods are not selling; a write-down may be overdue'],
        ['Inventory', 'Under LIFO, inventory quantities falling', 'Old low costs reach profit (LIFO liquidation), which cannot last'],
        ['Long-lived assets', 'Longer lives, or more capitalised cost, than rivals', 'Costs parked on the balance sheet'],
        ['Cash flow', 'Operating cash flow below net income, or the ratio falling', 'Aggressive revenue or parked cost'],
        ['Margins', 'Gross or operating margin out of line with rivals', 'Costs left out, or an unusual sales mix'],
        ['One-time items', 'Restructuring or write-downs in many years', 'Ordinary costs dressed as special'],
        ['Timing', 'A last quarter that is unusually strong or weak without a seasonal reason', 'Year-end adjustments']
      ] } },
      { h3: 'Signs outside the numbers' },
      { list: [
        '**Related-party transactions.** Sales to, or purchases from, businesses controlled by managers or their families may not be at a market price.',
        '**A push to please.** Management that talks mainly about beating forecasts, or gives very bold guidance.',
        '**Dominant management and a weak board**, above all when pay leans heavily on short-term profit.',
        '**People leaving.** A finance chief or auditor who goes suddenly.',
        '**Thin disclosure.** Notes that are vague, or that stop giving a figure they used to give.',
        '**Growth by many acquisitions.** Each deal resets the numbers and makes comparison hard.'
      ] },
      { h3: 'A working method' },
      { fig: { type: 'flow', title: 'Five steps for checking a set of reports', steps: [
        ['Know the business', 'How it earns, and who its rivals are'],
        ['Find the motives', 'Forecasts, bonuses, covenants, share issues'],
        ['Read the policies', 'Notes on revenue, lives and capitalising, and any change'],
        ['Trace the numbers', 'Profit against receivables, inventory, assets and cash'],
        ['Adjust and judge', 'Put figures on a fair basis, then decide how far to trust them']
      ] } },
      { p: 'Always look for the innocent reason as well. A young company with fast growth has rising receivables and weak cash flow quite naturally. Rising inventory may be stock for a new shop. The test is whether the company explains it, whether rivals show the same, and whether next year proves it.' },
      { trap: 'A warning sign is not proof of manipulation. The best option is usually the careful one: it “warrants further analysis”. Beware of an option that jumps straight to fraud.' },
      { tip: 'Pair them up. Revenue with receivables. Cost of goods sold with inventory and payables. Operating expenses with long-lived assets. Net income with operating cash flow.' },
      { key: 'Because the statements are tied together, borrowed profit leaves a mark in receivables, inventory, long-lived assets or weak operating cash flow; look for several marks, a motive, and an explanation.' }
    ] },

    { id: 'case-clues', h: 'Case: reading Pennard Cycles, part 1, the clues', los: [7, 3], blocks: [
      { p: 'Pennard’s press release for year 3 speaks of “another record year”. Its share price has doubled. You are the analyst. Your job is to decide how far to trust the $88 million of operating profit.' },
      { table: { caption: 'Pennard Cycles, three years ($ millions)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '400', '460', '552'],
        ['Cost of goods sold', '260', '294', '342'],
        ['Other operating costs', '80', '91', '104'],
        ['Depreciation and amortisation', '20', '19', '18'],
        ['Operating profit', '40', '56', '88'],
        ['Interest', '5', '6', '8'],
        ['Tax at 20%', '7', '10', '16'],
        ['Net income', '28', '40', '64'],
        ['Operating cash flow', '41', '32', '33'],
        ['Cash', '30', '30', '30'],
        ['Receivables', '50', '70', '110'],
        ['Inventory', '52', '71', '108'],
        ['Property, plant and equipment', '150', '165', '185'],
        ['Capitalised development', '10', '25', '48'],
        ['Total assets', '292', '361', '481'],
        ['Payables', '40', '52', '80'],
        ['Debt', '100', '125', '163'],
        ['Equity', '152', '184', '238']
      ] } },
      { h3: 'Steps 1 and 2: the business and the motives' },
      { p: 'The market for electric bikes is maturing. Rivals grew revenue by about 6% in year 3. Rivals’ customers pay in about 47 days. From the annual report you learn that the chief executive’s bonus starts only if operating profit grows by 25% a year, that a bank loan limits debt to 2.25 times EBITDA, and that the company plans to sell new shares next spring. That is three motives.' },
      { h3: 'Step 3: the policies' },
      { list: [
        '**Revenue.** From year 3 it is recognised when bikes leave the factory. Before, it was when they reached the shop. The note adds that dispatches in the last week of year 3 that had not yet arrived came to 30.',
        '**Tooling.** The useful life was raised in year 3 from 8 to 12 years, “to reflect experience”. This cut the year’s depreciation by 7. Rivals use 8.',
        '**Development.** In year 3 it capitalised 26 and amortised 3. In year 1 it had capitalised 4 and amortised 1. Rivals expense nearly all such spending.',
        '**Bad debts.** Gross receivables were 73 in year 2 with an allowance of 3, and 112 in year 3 with an allowance of 2.',
        '**Related party.** Sales of 14 went to a chain of shops owned by the chief executive’s brother.',
        '**People.** The finance chief left two months before the year end. The audit opinion is unqualified.'
      ] },
      { h3: 'Step 4: trace the numbers' },
      { worked: { title: 'Worked example: Pennard’s growth and days', setup: 'Use year-end balances. Year 3 is shown in full; the other years are worked in the same way.',
        steps: [
          'Revenue growth in year 3: `552 ÷ 460 − 1 = 20.0%`, against 6% for rivals',
          'Receivables growth: `110 ÷ 70 − 1 = 57.1%`, nearly three times as fast as revenue',
          'DSO: `110 ÷ 552 × 365 = **72.7**` days',
          'DOH: `108 ÷ 342 × 365 = **115.3**` days',
          'DPO: `80 ÷ 342 × 365 = **85.4**` days',
          'Operating cash flow to net income: `33 ÷ 64 = **0.52**`',
          'Gross margin (gross profit ÷ revenue): `(552 − 342) ÷ 552 = 38.0%`',
          'Total asset turnover: `552 ÷ 481 = 1.15`'
        ],
        answer: 'Revenue and margin look splendid. Everything that should support them, from customers’ payments to stock to cash, moved the wrong way.' } },
      { table: { caption: 'Pennard’s ratios over three years', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['DSO (days)', '45.6', '55.5', '72.7'],
        ['DOH (days)', '73.0', '88.1', '115.3'],
        ['DPO (days)', '56.2', '64.6', '85.4'],
        ['Operating cash flow ÷ net income', '1.46', '0.80', '0.52'],
        ['Gross margin', '35.0%', '36.1%', '38.0%'],
        ['Total asset turnover', '1.37', '1.27', '1.15'],
        ['Last quarter’s share of revenue', '26%', '29%', '37%']
      ] } },
      { fig: { type: 'line', title: 'Pennard’s profit climbs while its cash does not', x: 'Year', y: '$ millions', yMin: 0, series: [
        { name: 'Net income', pts: [[1, 28], [2, 40], [3, 64]] }, { name: 'Operating cash flow', pts: [[1, 41], [2, 32], [3, 33]] }] } },
      { p: 'Read the table as a story. Customers take 27 more days to pay than two years ago. Bikes sit 42 days longer in the warehouse, yet revenue is said to be booming. Suppliers wait 29 more days for their money, and even with that help, cash covers only about half of the profit. More than a third of the year’s sales came in the last quarter, though bikes sell best in spring and summer.' },
      { p: 'Notice the odd pair: margins rose while inventory piled up. A company with too much stock normally has to cut prices, and its margin falls. When the two move together, ask whether some inventory should have been written down.' },
      { key: 'At Pennard receivables, inventory and capitalised costs all grew faster than sales while cash fell behind profit, and there were three motives and several changes of policy: enough to adjust the figures.' }
    ] },

    { id: 'case-verdict', h: 'Case: reading Pennard Cycles, part 2, the adjustments and the verdict', los: [7, 6, 0, 1], blocks: [
      { p: 'Clues tell you where to look. The last step puts numbers on them. The aim is not a perfect figure, which only the company could give. It is a fair one: what would operating profit be if Pennard had kept its old policies and treated development as its rivals do?' },
      { worked: { title: 'Worked example: adjusting year 3 operating profit', setup: 'Four items can be measured from the notes. Use the year 3 gross margin of 38.0% for the revenue item.',
        steps: [
          'Sales not yet delivered: remove revenue of 30 and its cost, so profit falls by `30 × 0.380 = 11.4`',
          'Tooling life back to 8 years: depreciation rises by 7',
          'Development expensed as rivals do: capitalised less amortised, `26 − 3 = 23`',
          'Bad debts: the old allowance was `3 ÷ 73`, about 4% of gross receivables. Delivered receivables are `112 − 30 = 82`, and 4% of that is 3.3. The allowance held is 2, so add `3.3 − 2 = 1.3`',
          'Total adjustments: `11.4 + 7 + 23 + 1.3 = 42.7`',
          'Adjusted operating profit: `88 − 42.7 = **45.3**`'
        ],
        answer: 'Almost half of the reported operating profit (`42.7 ÷ 88 = 48.5%`) came from accounting choices.' } },
      { fig: { type: 'bars', title: 'Pennard’s year 3 operating profit, one adjustment at a time ($ millions)', dp: 1, items: [['As reported', 88], ['Undelivered sales removed', 76.6], ['Old tooling life', 69.6], ['Development expensed', 46.6], ['Fair allowance', 45.3]] } },
      { worked: { title: 'Worked example: what happens to growth', setup: 'Put year 1 on the same basis. Only development needs changing there: it capitalised 4 and amortised 1.',
        steps: [
          'Adjusted year 1: `40 − (4 − 1) = 37`',
          'Reported growth over two years: `88 ÷ 40 − 1 = 120%`',
          'Adjusted growth over two years: `45.3 ÷ 37 − 1 = **22.4%**`, or about 10.6% a year'
        ],
        answer: 'Pennard is a growing business, but it grows about 11% a year, not 48%. On this basis the bonus target of 25% a year was not met.' } },
      { p: 'The yearly rates come from the square root, because growth compounds over two years: `(88 ÷ 40)^(1/2) − 1 = 48.3%` and `(45.3 ÷ 37)^(1/2) − 1 = 10.6%`.' },
      { worked: { title: 'Worked example: what happens to the covenant and to cash', setup: 'The bank allows debt of up to 2.25 times EBITDA. Debt is 163.',
        steps: [
          'Reported EBITDA: `88 + 18 = 106`, so debt to EBITDA is `163 ÷ 106 = 1.54`. Comfortable',
          'Adjusted EBITDA: remove the undelivered profit, all 26 of capitalised development and the allowance gap, `106 − 11.4 − 26 − 1.3 = 67.3`',
          'The tooling change does not matter here, because EBITDA is measured before depreciation',
          'Adjusted ratio: `163 ÷ 67.3 = **2.42**`. Above the limit',
          'Operating cash flow without capitalised development: `33 − 26 = 7`',
          'Payables at the year 2 pace: `52 ÷ 294 × 342 = 60.5`, so later payment added `80 − 60.5 = 19.5`',
          'Operating cash flow without either: `7 − 19.5 = **−12.5**`'
        ],
        answer: 'On a fair basis the bank’s limit would be broken, and the business used cash in its record year. That explains why debt rose by 38.' } },
      { h3: 'The items you cannot measure' },
      { p: 'Two clues have no number yet. Inventory may need a write-down. The sales of 14 to the brother’s shops may not be real demand. You do not guess at them in the figures. You list them as questions: how old is the stock, what have those shops sold on to riders, have they paid, and why did the finance chief leave?' },
      { h3: 'The verdict' },
      { table: { caption: 'Pennard judged with the tools of this chapter', head: ['Question', 'Answer'], rows: [
        ['Reporting quality', 'Low. Four choices all lean the same way, and the headline measure keeps growing'],
        ['Place on the spectrum', 'Level 3 or 4: biased choices, probably managed, given the targets. Nothing here proves a breach of the standards'],
        ['Aggressive or conservative', 'Aggressive: income early, costs late'],
        ['Conditions', 'Motive: bonus, covenant, share issue. Opportunity: wide estimates, finance chief gone. Rationalisation: “to reflect experience”'],
        ['Discipline', 'The clean audit opinion did not flag it, as the choices are within the rules'],
        ['Earnings quality', 'On adjusted figures, modest growth and weak cash. The reported figure cannot be used for a forecast']
      ] } },
      { p: 'What do you do with this? Forecast from 45.3, not 88. Value the shares on that basis. Demand a higher return for the doubt. And write the report in careful words: “the choices increase reported profit and warrant further analysis”, not “the company is committing fraud”.' },
      { eg: 'A used-car buyer who finds fresh paint over a dent does not need to prove who hit what. The buyer lowers the offer, and checks the engine twice.' },
      { trap: 'When you undo capitalised development, the **profit** adjustment is net of amortisation (23), but the **EBITDA** and **operating cash flow** adjustments are the full amount capitalised (26). EBITDA never bore the amortisation, and cash never saw it.' },
      { key: 'Turn clues into adjustments, put every year on the same basis, list what you cannot measure, and judge the reports before the results: here 88 of reported operating profit was worth about 45.' }
    ] }
  ],
  recap: [
    'Reporting quality asks whether the reports can be trusted; earnings quality asks whether results are sustainable and adequate, and you need the first to judge the second.',
    'The spectrum runs from sound reports, through sound reports of weak earnings, biased choices and earnings management, to non-compliant and then fictitious reports; the first four are all within GAAP.',
    'Aggressive accounting raises current profit and lowers later profit; conservative accounting does the opposite; the total over time does not change.',
    'The aim is neutrality: cookie jar reserves and big baths begin as conservative choices and flatter later years.',
    'Managers are pushed by weak results, benchmarks, pay, careers, reputation and covenants.',
    'Low-quality reporting needs motivation, opportunity and rationalisation; weak controls and a passive board supply the opportunity.',
    'Markets, regulators, auditors and private contracts all discipline reporting, and each has limits; a clean audit opinion is reasonable assurance, not a promise of no fraud.',
    'Non-GAAP measures are allowed but must be reconciled; watch for “one-time” costs that recur and definitions that grow.',
    'Early revenue, low allowances, long lives and late write-downs raise profit but not operating cash flow; capitalising an expense raises both.',
    'Paying suppliers later lifts operating cash flow once and does not change profit.',
    'Because the statements are linked, look for rising DSO and DOH, growing capitalised costs, and operating cash flow that falls behind net income.',
    'A warning sign is a reason to look further, not proof; look for several signs, a motive and an explanation, then adjust the figures.'
  ],
  formulas: [
    ['Days sales outstanding', 'DSO = Receivables ÷ Revenue × 365'],
    ['Days of inventory on hand', 'DOH = Inventory ÷ Cost of goods sold × 365'],
    ['Days payables outstanding', 'DPO = Payables ÷ Cost of goods sold × 365'],
    ['Operating cash flow to net income', 'CFO to net income = Operating cash flow ÷ Net income'],
    ['Straight-line depreciation', 'Depreciation = (Cost − Salvage value) ÷ Useful life']
  ],
  glossary: [
    ['Financial reporting quality', 'How relevant, complete, neutral and error-free a company’s reports are'],
    ['Earnings quality', 'How sustainable and how adequate the reported profit is'],
    ['GAAP', 'Generally accepted accounting principles; used here for whichever rule book applies'],
    ['Earnings management', 'Deliberate choices within the rules, made to reach a wanted profit figure'],
    ['Aggressive accounting', 'Choices that raise current profit or strengthen the current balance sheet'],
    ['Conservative accounting', 'Choices that lower current profit or weaken the current balance sheet'],
    ['Cookie jar reserve', 'A provision made too large in a good year so that it can be released in a bad one'],
    ['Big bath', 'Packing extra losses into an already bad year so that later years look better'],
    ['Earnings smoothing', 'Moving profit between years to hide ups and downs'],
    ['Covenant', 'A condition in a loan agreement, often a limit on a financial ratio'],
    ['Rationalisation', 'The story people tell themselves to justify misreporting'],
    ['Internal controls', 'Checks inside a company that keep its records accurate and its assets safe'],
    ['IOSCO', 'The international association of securities regulators, which sets common principles'],
    ['Unqualified opinion', 'An auditor’s opinion that the statements are fairly presented in all material respects'],
    ['Clawback', 'A contract term that lets a company take back pay based on figures later found wrong'],
    ['Non-GAAP measure', 'A figure that adds or leaves out items compared with the one the standards define'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation'],
    ['Channel stuffing', 'Pushing distributors to take more goods than they can soon sell, to bring sales forward'],
    ['Bill-and-hold', 'Invoicing a customer for goods that stay in the seller’s warehouse'],
    ['Stretching payables', 'Paying suppliers later to lift operating cash flow for a time'],
    ['Related-party transaction', 'A deal with a person or business that has a close connection to the company or its managers'],
    ['Warning sign (red flag)', 'A pattern that calls for further analysis, without proving manipulation']
  ],
  checks: [
    ['90/3', '30'], ['60-50', '10'], ['60-25', '35'], ['60-15', '45'], ['(90-30)/3', '20'], ['60-20-(90-3*20)', '10'], ['(60-50)+(60-25)+(60-15)', '90'],
    ['(40/60-1)*100', '−33.3'], ['60+40+50', '150'], ['-5-40', '−45'], ['12+40/4', '22'], ['((12+40/4)/12-1)*100', '83.3'],
    ['49.2/100', '0.492'], ['0.5*100-49.2', '0.8'], ['(0.5*100-49.2)/(1-0.2)', '1.0'], ['0.495*100', '49.5'], ['150/49', '3.06'], ['150/51', '2.94'],
    ['40+20+6+4', '70'], ['56+19+7+6+4', '92'], ['88+18+9+8+7', '130'], ['(9+8+7)/88*100', '27.3'], ['88+18+9+8', '123'], ['6+7+9', '22'], ['130/33', '3.9'],
    ['40+8-5.2', '42.8'], ['(8-5.2)/40*100', '7.0'], ['100-(130-100)', '70'], ['80/140*100', '57.1'], ['80/140*200', '114.3'], ['80/140*200-80', '34.3'], ['(80/140-80/160)*200', '14.3'],
    ['400*0.02', '8'], ['400*0.015', '6'], ['(1+2)/40*100', '7.5'],
    ['(100*10+100*12)/200', '11'], ['2000-100*11', '900'], ['600/120', '5'], ['20*600/120', '100'], ['48/12', '4'], ['(48-12)/8', '4.5'], ['48*2/8', '12'], ['10-10/5', '8'],
    ['41+10', '51'], ['41-10', '31'], ['(50/44-1)*100', '13.6'],
    ['400-260-80-20', '40'], ['460-294-91-19', '56'], ['552-342-104-18', '88'], ['(88-8)*0.8', '64'], ['(56-6)*0.8', '40'], ['(40-5)*0.8', '28'],
    ['40+19-(70-50)-(71-52)+(52-40)', '32'], ['64+18-(110-70)-(108-71)+(80-52)', '33'],
    ['30+50+52+150+10', '292'], ['40+100+152', '292'], ['30+70+71+165+25', '361'], ['52+125+184', '361'], ['30+110+108+185+48', '481'], ['80+163+238', '481'],
    ['(552/460-1)*100', '20.0'], ['(110/70-1)*100', '57.1'], ['110/552*365', '72.7'], ['70/460*365', '55.5'], ['50/400*365', '45.6'],
    ['108/342*365', '115.3'], ['71/294*365', '88.1'], ['52/260*365', '73.0'], ['80/342*365', '85.4'], ['52/294*365', '64.6'], ['40/260*365', '56.2'],
    ['33/64', '0.52'], ['32/40', '0.80'], ['41/28', '1.46'], ['210/552*100', '38.0'], ['166/460*100', '36.1'], ['140/400*100', '35.0'], ['552/481', '1.15'], ['460/361', '1.27'], ['400/292', '1.37'],
    ['110/552*365-50/400*365', '27'], ['108/342*365-52/260*365', '42'], ['80/342*365-40/260*365', '29'],
    ['30*210/552', '11.4'], ['3/73*100', '4'], ['0.04*(112-30)', '3.3'], ['30*210/552+7+23+0.04*82-2', '42.7'], ['88-(30*210/552+7+23+0.04*82-2)', '45.3'], ['42.7/88*100', '48.5'],
    ['88-11.4', '76.6'], ['88-11.4-7', '69.6'], ['88-11.4-7-23', '46.6'], ['(45.3/37-1)*100', '22.4'], ['(88/40-1)*100', '120'], ['(Math.sqrt(88/40)-1)*100', '48.3'], ['(Math.sqrt(45.3/37)-1)*100', '10.6'],
    ['163/106', '1.54'], ['88+18-11.4-26-1.3', '67.3'], ['163/67.3', '2.42'], ['52/294*342', '60.5'], ['80-52/294*342', '19.5'], ['33-26-(80-52/294*342)', '−12.5'], ['163-125', '38']
  ]
});
