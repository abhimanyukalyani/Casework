/* Level II Financial Statement Analysis, Learning Module 4: Analysis of Financial Institutions.
   Original teaching text written for this site. */
LESSON('r2-fsa-04', {
  minutes: 125,
  why: 'The ratios you learned for ordinary companies mostly fail on banks and insurers. A bank with debt of twelve times its equity is normal, its “inventory” is money, and its biggest expense may be a guess about loans that have not gone bad yet. This chapter teaches you to read a bank and an insurer from the statements up: the rules they live under, the ratios that matter, and the places where the numbers can mislead you. You will build a full bank assessment, line by line, and then do the same for two kinds of insurer.',
  before: ['r1-fsa-03', 'r1-fsa-11', 'r2-fsa-01'],
  outcomes: [
    'Describe how financial institutions differ from other companies and why their failure can spread',
    'Describe the main regulations financial institutions face, including the Basel III rules on capital, liquidity and stable funding',
    'Explain the CAMELS approach to analysing a bank, its key ratios and its limitations',
    'Analyse a bank using its financial statements, disclosures and other information',
    'Describe the factors outside CAMELS that matter when analysing a bank',
    'Describe the key ratios and other factors used to analyse property and casualty insurers and life and health insurers'
  ],
  sections: [
    { id: 'how-they-differ', h: 'What makes a financial institution different', los: [0], blocks: [
      { p: 'A furniture maker buys wood, adds work and sells tables. A bank takes in money from people who want it safe and available, and passes it on to people who want to use it for years. An insurer collects premiums now and pays claims later. In both cases the product is a **promise about money**, and that changes everything about how you analyse them.' },
      { h3: 'Five differences that matter to an analyst' },
      { list: [
        '**Systemic importance.** Firms and households need banks to pay wages, settle bills and borrow. If a furniture maker fails, its rivals gain. If a large bank fails, its rivals may fail too.',
        '**Heavy regulation.** Because failure hurts outsiders, governments tell banks and insurers how much capital and cash to hold, what they may do and what they must disclose.',
        '**Financial assets.** The balance sheet is mostly loans and securities, not plant and stock. The main risks are therefore credit, interest rate, liquidity, market and currency risk, not wear and obsolescence.',
        '**Fair value measurement.** Many of those assets are carried at current market value or something close to it, so market moves pass quickly into profit or equity.',
        '**High leverage.** Deposits and policy reserves fund most of the assets, so a small percentage loss on assets is a large percentage loss for shareholders.'
      ] },
      { eg: 'Picture a homeowner with a $100,000 house and a $93,000 mortgage. If the house loses 3% of its value, that is $3,000, or about 43% of the owner’s $7,000 stake. A bank stands in that position every day, on purpose.' },
      { p: 'Leverage also explains a pattern that surprises people at first. A good bank earns only about 1% on its assets, a figure that would be poor for a manufacturer. It reaches a respectable return on equity because each unit of equity supports ten or more units of assets.' },
      { formula: 'ROE = ROA × (Average total assets ÷ Average equity)', name: 'How leverage turns a thin margin into a decent return', vars: [['ROA', 'net income divided by average total assets'], ['ROE', 'net income divided by average equity']], where: 'A bank with an ROA of 1.0% and assets of 12 times equity has an ROE of 12.0%. The same leverage multiplies losses.' },
      { h3: 'The kinds of institution' },
      { table: { caption: 'Who is who', head: ['Type', 'What it does', 'Main risk to study'], rows: [
        ['Commercial and savings banks', 'Take deposits, make loans', 'Credit quality and deposit flight'],
        ['Investment banks', 'Underwrite, advise, trade', 'Trading losses and short-term funding'],
        ['Universal banks', 'Both of the above, often in many countries', 'All of it, plus complexity'],
        ['Cooperative and mortgage lenders', 'Serve members, or lend on property only', 'Concentration in one asset'],
        ['Property and casualty insurers', 'Cover accidents, fire, liability', 'Mispriced or under-reserved claims'],
        ['Life and health insurers', 'Cover death, illness and long life; sell savings products', 'Interest rates and policy withdrawals'],
        ['Asset managers, exchanges, payment firms', 'Earn fees with little balance sheet risk', 'Volumes and fee pressure']
      ] } },
      { p: 'The last row is there as a contrast. A fee business without deposits or policy liabilities can be analysed much like any other company. This chapter is about the institutions whose balance sheet is the business.' },
      { trap: 'Do not apply the usual tests to a bank. A current ratio has no meaning for one, debt-to-equity will always look frightening, and operating cash flow mostly shows whether deposits and trading positions grew. None of these is evidence of trouble by itself.' },
      { key: 'Financial institutions differ because they are systemically important, tightly regulated, highly leveraged, and hold financial assets whose risks and values you must judge.' }
    ] },

    { id: 'systemic-risk-regulators', h: 'Systemic risk and who writes the rules', los: [0, 1], blocks: [
      { def: ['Systemic risk', 'The risk that a failure in one part of the financial system spreads through the rest of it and damages the wider economy.'] },
      { p: 'The spreading is called **financial contagion**. It travels along three roads. Banks lend to one another, so one default creates losses at the next. They hold similar assets, so one forced sale lowers prices for all. And they depend on confidence, so trouble at one makes depositors nervous about the others.' },
      { fig: { type: 'flow', title: 'How one bank’s problem becomes everybody’s', steps: [['Losses at Bank A', 'Depositors and lenders ask for their money'], ['Bank A sells assets fast', 'Prices of those assets fall'], ['Banks B and C mark down', 'They hold the same assets and have lent to A'], ['Credit dries up', 'Every bank hoards cash and sound firms cannot borrow']] } },
      { p: 'The crisis of 2008 showed all three at once: losses on mortgage securities, a freeze in lending between banks, and a deep recession in countries that had no housing problem of their own. Regulation since then has had one main goal: make each large institution less likely to fail, and make a failure less likely to spread.' },
      { p: 'Deposit insurance attacks the confidence road. If your deposit is guaranteed up to a limit, you have no reason to queue. But it brings **moral hazard**: insured depositors stop caring how risky the bank is, so somebody else, the supervisor, has to care for them.' },
      { h3: 'The global bodies' },
      { p: 'Banks work across borders, but laws stop at them. Several international organisations therefore agree common standards. They have no power to make law. Each member country writes the standards into its own rules, sometimes stricter and sometimes later than agreed.' },
      { table: { caption: 'International standard setters', head: ['Body', 'Members', 'What it does'], rows: [
        ['Basel Committee on Banking Supervision', 'Central banks and bank supervisors', 'Sets the Basel standards for bank capital and liquidity'],
        ['Financial Stability Board (FSB)', 'Finance ministries, central banks and regulators of major economies, and international bodies', 'Watches the whole system, coordinates the others, identifies institutions too important to fail quietly'],
        ['International Association of Insurance Supervisors (IAIS)', 'Insurance supervisors', 'Sets principles for insurance supervision'],
        ['International Association of Deposit Insurers (IADI)', 'Deposit insurance agencies', 'Improves deposit insurance schemes'],
        ['International Organization of Securities Commissions (IOSCO)', 'Securities regulators', 'Protects investors, and promotes fair, efficient markets and lower systemic risk']
      ] } },
      { h3: 'National rules' },
      { p: 'Inside each country, several agencies may supervise one bank: the central bank, a deposit insurer, a banking regulator and a securities regulator. A bank operating in many countries answers to all of them. In the United States, insurers are regulated mainly by individual states, whose regulators work together through a national association. In the European Union, insurers follow a common risk-based regime called Solvency II.' },
      { p: 'For the analyst, this has two consequences. Reported regulatory ratios are not perfectly comparable across countries, because national versions differ. And the rules force banks to publish much more about risk than other companies do, which is a gift.' },
      { trap: 'If a question asks who enforces Basel III on a given bank, the answer is the national supervisor, not the Basel Committee. The Committee sets the standard; national law gives it force.' },
      { key: 'Systemic risk is failure that spreads; global bodies such as the Basel Committee set standards, and national regulators turn them into law and enforce them.' }
    ] },

    { id: 'bank-balance-sheet', h: 'Reading a bank’s balance sheet', los: [0, 3], blocks: [
      { p: 'Now meet the bank we will analyse for most of this chapter. **Harbourline Bank** is an invented mid-sized commercial bank with retail branches, a business lending arm and a small trading desk. It does not count as globally systemic. All amounts are in $ million.' },
      { table: { caption: 'Harbourline Bank: balance sheet at year end ($ million)', head: ['', '2025', '2026'], rows: [
        ['Cash and balances at the central bank', '7,200', '6,400'],
        ['Lending to other banks (interbank)', '4,000', '3,600'],
        ['Trading assets, at fair value', '3,000', '4,200'],
        ['Derivative assets', '800', '1,000'],
        ['Securities at fair value through equity (FVOCI or available for sale)', '12,000', '10,500'],
        ['Securities at amortised cost (held to maturity)', '6,000', '8,500'],
        ['Gross loans', '62,000', '70,000'],
        ['Less: allowance for loan losses', '(930)', '(980)'],
        ['Net loans', '61,070', '69,020'],
        ['Goodwill and other intangibles', '900', '900'],
        ['Deferred tax asset', '230', '280'],
        ['Property and other assets', '1,800', '1,900'],
        ['**Total assets**', '**97,000**', '**106,300**'],
        ['Retail deposits', '48,000', '49,500'],
        ['Business and financial firm deposits', '20,000', '24,000'],
        ['Short-term wholesale funding', '7,000', '10,200'],
        ['Derivative liabilities', '700', '900'],
        ['Long-term debt', '10,500', '10,800'],
        ['Subordinated debt', '1,500', '1,500'],
        ['Other liabilities', '1,500', '1,480'],
        ['Perpetual preferred shares', '600', '600'],
        ['Common equity', '7,200', '7,320'],
        ['**Total liabilities and equity**', '**97,000**', '**106,300**']
      ] } },
      { h3: 'The asset side: from most liquid to least' },
      { list: [
        '**Cash and central bank balances** earn little but meet withdrawals at once.',
        '**Interbank lending** is short and usually low risk, and also a channel for contagion.',
        '**Trading assets and derivatives** are carried at fair value with changes in profit or loss.',
        '**Investment securities** are a reserve of liquidity and a source of interest. Where the bank files them decides where their price changes show up, which we come back to under asset quality.',
        '**Loans** are the main business: 65% of Harbourline’s assets after the allowance.'
      ] },
      { def: ['Allowance for loan losses', 'A contra asset: management’s estimate of the loans on the books that will not be repaid. Gross loans less the allowance equals net loans.'] },
      { h3: 'The funding side: from most loyal to least' },
      { p: '**Retail deposits** are the best funding a bank can have. They are cheap, spread over many people and mostly insured, so they tend to stay. **Business deposits** are larger, better informed and often above the insured limit. **Wholesale funding** (commercial paper, repos, borrowing from other banks) comes from professionals who read the same reports as you do and leave at the first doubt.' },
      { p: '**Subordinated debt** is paid after depositors and senior lenders if the bank fails, so regulators let it count as a lower grade of capital. **Equity** takes the first loss.' },
      { worked: { title: 'Worked example: what the year looks like at first glance', setup: 'Compare growth in loans, in loyal funding and in common equity.',
        steps: [
          'Gross loans: `70,000 ÷ 62,000 − 1 = **12.9%**`',
          'Retail deposits: `49,500 ÷ 48,000 − 1 = **3.1%**`',
          'Short-term wholesale funding: `10,200 ÷ 7,000 − 1 = **45.7%**`',
          'Common equity: `7,320 ÷ 7,200 − 1 = **1.7%**`',
          'Share of asset growth paid for by short-term wholesale funding: `(10,200 − 7,000) ÷ (106,300 − 97,000) = 3,200 ÷ 9,300 = 34.4%`'
        ],
        answer: 'Lending grew more than seven times as fast as common equity, and a third of the growth was paid for by the least loyal lenders. Before computing any special ratio, we already know which questions to ask.' } },
      { worked: { title: 'Worked example: how much loss can shareholders absorb?', setup: 'Total equity is 7,920, made up of 7,320 of common equity and 600 of preferred shares.',
        steps: [
          'Assets to total equity: `106,300 ÷ 7,920 = 13.4` times',
          'A 1% fall in the value of assets: `1% × 106,300 = 1,063`',
          'As a share of total equity: `1,063 ÷ 7,920 = **13.4%**`'
        ],
        answer: 'Each 1% lost on assets costs 13.4% of equity. A loss of about 7.5% on assets would leave nothing.' } },
      { key: 'Read bank assets by risk and liquidity, read funding by loyalty, and compare the growth of loans with the growth of deposits and equity.' }
    ] },

    { id: 'bank-income-statement', h: 'Reading a bank’s income statement', los: [0, 3], blocks: [
      { p: 'A bank’s sales line is split in two. **Net interest income** is interest earned less interest paid; it is the bank’s gross margin. **Non-interest income** is everything else: fees, trading results, and gains on securities sold. From the total, the bank deducts operating expenses and one very special expense, the provision for loan losses.' },
      { table: { caption: 'Harbourline Bank: income statement ($ million)', head: ['', '2025', '2026'], rows: [
        ['Interest income', '4,290', '4,590'],
        ['Interest expense', '(2,046)', '(2,294)'],
        ['**Net interest income**', '**2,244**', '**2,296**'],
        ['Fees and commissions', '620', '640'],
        ['Trading income', '140', '290'],
        ['Gains on securities sold', '40', '90'],
        ['**Total revenue**', '**3,044**', '**3,316**'],
        ['Provision for loan losses', '(210)', '(170)'],
        ['Operating expenses', '(1,790)', '(1,930)'],
        ['**Profit before tax**', '**1,044**', '**1,216**'],
        ['Tax at 25%', '(261)', '(304)'],
        ['**Net income**', '**783**', '**912**'],
        ['Preferred dividends', '(36)', '(36)'],
        ['Available to common shareholders', '747', '876']
      ] } },
      { def: ['Provision for loan losses', 'The expense for the year that tops up the allowance on the balance sheet. The provision is a flow through the income statement; the allowance is the stock on the balance sheet.'] },
      { p: 'When a loan is judged uncollectable, the bank removes it. This is a **charge-off** (or write-off). It reduces gross loans and the allowance by the same amount, so net loans and profit do not move on that day. The cost was taken earlier, when the provision was booked. Money later recovered goes back into the allowance.' },
      { formula: 'Closing allowance = Opening allowance + Provision − Net charge offs', name: 'The allowance roll forward', vars: [['Net charge offs', 'loans written off during the year less recoveries on loans written off earlier']] },
      { worked: { title: 'Worked example: Harbourline’s allowance', setup: 'In 2026 the bank wrote off 165 of loans and recovered 45 on loans written off in earlier years.',
        steps: [
          'Net charge-offs: `165 − 45 = 120`',
          'Closing allowance: `930 + 170 − 120 = **980**`, which agrees with the balance sheet'
        ],
        answer: 'The provision exceeded net charge-offs by 50, so the allowance grew by 50. Whether 50 was enough, with 8,000 of new loans, is a question we answer under asset quality.' } },
      { trap: 'A charge-off does not reduce profit when the allowance already covers it. A higher provision does. Questions that ask for “the effect of a write-off on net income” are testing exactly this.' },
      { p: 'Because the provision is an estimate, it is the easiest number in the statement to lean on. Harbourline’s net income rose 16.5%, from 783 to 912. Keep the other lines in view too: the provision fell by 40, trading income more than doubled and gains on securities sold rose from 40 to 90. We will test how much of the growth is real.' },
      { key: 'Net interest income is the core; the provision is an estimate made by management; charge-offs use up the allowance and do not hit profit again.' }
    ] },

    { id: 'basel-capital', h: 'Basel III capital: tiers, risk weights and the leverage backstop', los: [1, 2], blocks: [
      { p: '**Capital** here means funding that can absorb losses while the bank carries on, or at least before depositors suffer. It is not cash in a vault. It is the part of the funding side that never has to be paid back on demand. Basel III stands on three requirements: enough **capital**, enough **liquid assets** for a sudden shock, and enough **stable funding** for the year ahead. This section covers the first.' },
      { h3: 'What counts as capital' },
      { table: { caption: 'The capital tiers, from strongest to weakest', head: ['Tier', 'What is in it', 'Why it ranks there'], rows: [
        ['Common equity Tier 1 (CET1)', 'Common shares, share premium, retained earnings and accumulated other comprehensive income, less deductions', 'Takes losses first, never repaid, dividends can stop'],
        ['Additional Tier 1 (AT1)', 'Perpetual instruments with no obligation to pay, such as non-cumulative perpetual preferred shares', 'Absorbs losses while the bank is alive, but ranks above common shares'],
        ['Tier 2', 'Subordinated debt with an original life of at least five years, and a limited amount of general loan loss allowance', 'Protects depositors only when the bank fails']
      ] } },
      { p: 'The **deductions** from CET1 are assets that would be worth little in a crisis: goodwill, most other intangibles, and deferred tax assets that depend on the bank making future profits. A bank in deep trouble cannot sell its goodwill or use its tax losses.' },
      { h3: 'Risk-weighted assets' },
      { p: 'A dollar at the central bank is safer than a dollar lent to a property developer. So capital is not compared with total assets. Each exposure is multiplied by a **risk weight**, and the sum is **risk-weighted assets (RWA)**. Off-balance-sheet promises, such as undrawn credit lines, are first multiplied by a **credit conversion factor** to turn them into a loan-like amount. Amounts for market risk and operational risk are then added.' },
      { formula: 'RWA = Σ Exposure_i × Risk weight_i + Market risk amount + Operational risk amount', name: 'Risk-weighted assets', vars: [['Exposure_i', 'carrying amount of asset class i, or an off-balance-sheet amount after conversion'], ['Risk weight_i', 'percentage set by the regulator, or by an approved internal model']] },
      { formula: 'CET1 ratio = CET1 capital ÷ RWA; Tier 1 ratio = (CET1 + AT1) ÷ RWA; Total capital ratio = (CET1 + AT1 + Tier 2) ÷ RWA', name: 'The three risk-based capital ratios', vars: [['RWA', 'risk-weighted assets']] },
      { table: { caption: 'Basel III minimums, as a percentage of RWA', head: ['Ratio', 'Minimum', 'With the 2.5% conservation buffer'], rows: [
        ['CET1', '4.5%', '7.0%'],
        ['Tier 1', '6.0%', '8.5%'],
        ['Total capital', '8.0%', '10.5%']
      ] } },
      { p: 'The **capital conservation buffer** of 2.5% must be made of CET1. A bank may dip into it, but then its freedom to pay dividends, buy back shares and pay bonuses is restricted. National regulators can add a **countercyclical buffer** in credit booms, and the largest global banks carry an extra surcharge.' },
      { worked: { title: 'Worked example: Harbourline’s risk-weighted assets, 2026', setup: 'Harbourline’s 19,000 of securities are 12,000 of government bonds, 4,000 of covered bonds and 3,000 of corporate bonds. Net loans of 69,020 are 34,000 of residential mortgages, 28,520 of business and consumer loans and 6,500 of loans for property development. It has 12,000 of undrawn credit lines. The risk weights shown are the ones its supervisor applies.',
        steps: [
          'Central bank balances and government bonds: `(6,400 + 12,000) × 0% = 0`',
          'Interbank lending: `3,600 × 20% = 720`',
          'Covered bonds: `4,000 × 20% = 800`',
          'Corporate bonds: `3,000 × 100% = 3,000`',
          'Residential mortgages: `34,000 × 35% = 11,900`',
          'Business and consumer loans: `28,520 × 100% = 28,520`',
          'Property development loans: `6,500 × 150% = 9,750`',
          'Property and other assets: `1,900 × 100% = 1,900`',
          'Derivative counterparties: `1,000 × 50% = 500`',
          'Undrawn credit lines, conversion factor 40%, weight 100%: `12,000 × 40% × 100% = 4,800`',
          'Credit risk total: `720 + 800 + 3,000 + 11,900 + 28,520 + 9,750 + 1,900 + 500 + 4,800 = 61,890`',
          'Add market risk of 2,610, which covers the trading assets, and operational risk of 6,500: `61,890 + 2,610 + 6,500 = **71,000**`'
        ],
        answer: 'Total assets of 106,300 become RWA of 71,000, or 66.8% of assets. Goodwill and the deferred tax asset carry no weight here because they are deducted from capital instead.' } },
      { p: 'Look at where the risk sits. Property development loans are 6% of assets but 14% of RWA. Mortgages are 32% of assets and only 17% of RWA. When a bank’s RWA grow faster than its assets, the mix is getting riskier.' },
      { worked: { title: 'Worked example: Harbourline’s capital ratios, 2026', setup: 'Common equity 7,320, goodwill and intangibles 900, deferred tax asset 280 (all from past losses, so fully deducted), perpetual preferred 600, subordinated debt 1,500 (all eligible as Tier 2). RWA are 71,000.',
        steps: [
          'CET1 capital: `7,320 − 900 − 280 = 6,140`',
          'CET1 ratio: `6,140 ÷ 71,000 = **8.65%**`',
          'Tier 1 capital: `6,140 + 600 = 6,740`; Tier 1 ratio: `6,740 ÷ 71,000 = **9.49%**`',
          'Total capital: `6,740 + 1,500 = 8,240`; total capital ratio: `8,240 ÷ 71,000 = **11.61%**`',
          'Headroom over the CET1 minimum plus buffer: `8.65% − 7.0% = 1.65` points, or `6,140 − 7% × 71,000 = 1,170`'
        ],
        answer: 'Harbourline passes every test, but the cushion before dividends are restricted is 1,170, about 16 months of earnings for common shareholders.' } },
      { h3: 'The leverage ratio: a check on the checker' },
      { p: 'Risk weights can be wrong. Before 2008, some assets with very low weights turned out to be very risky. Basel III therefore adds a crude backstop with no risk weights at all: Tier 1 capital divided by total exposure. The minimum is 3%, and some countries ask for more.' },
      { formula: 'Leverage ratio = Tier 1 capital ÷ Total exposure', name: 'Basel III leverage ratio', vars: [['Total exposure', 'assets on the balance sheet less amounts deducted from capital, plus add-ons for derivatives and off-balance-sheet items']] },
      { worked: { title: 'Worked example: Harbourline’s leverage ratio', setup: 'The add-on for derivatives is 900 and off-balance-sheet items convert to 4,800.',
        steps: [
          'Total assets less deductions: `106,300 − 900 − 280 = 105,120`',
          'Total exposure: `105,120 + 900 + 4,800 = 110,820`',
          'Leverage ratio: `6,740 ÷ 110,820 = **6.08%**`'
        ],
        answer: 'The bank is at twice the 3% floor. For Harbourline the risk-weighted ratios are the tighter constraint.' } },
      { trap: 'Three slips cost marks here: forgetting to deduct goodwill from common equity, putting preferred shares in CET1, and applying risk weights in the leverage ratio.' },
      { tip: 'Learn the minimums as 4.5, 6 and 8, then add 2.5 to each to get 7, 8.5 and 10.5.' },
      { key: 'Capital ratios divide loss-absorbing funding by risk-weighted assets; CET1 must be at least 4.5% of RWA, or 7.0% with the buffer, and the 3% leverage ratio guards against wrong risk weights.' }
    ] },

    { id: 'lcr', h: 'The liquidity coverage ratio: surviving 30 bad days', los: [1, 2], blocks: [
      { p: 'A bank can have plenty of capital and still die in a weekend, because capital is not cash. If depositors want their money on Friday and the loans mature in ten years, solvency does not help. The **liquidity coverage ratio (LCR)** asks one question: if a severe stress began today, does the bank hold enough easily sold assets to pay everyone who leaves over the next 30 days?' },
      { formula: 'LCR = HQLA ÷ Net cash outflows', name: 'Liquidity coverage ratio', vars: [['HQLA', 'stock of high-quality liquid assets, after haircuts'], ['Net cash outflows', 'expected outflows less capped inflows over 30 days of stress']], where: 'The minimum is 100%. In a real stress a bank is allowed to use its liquid assets and fall below 100% for a time.' },
      { h3: 'The top line: high-quality liquid assets' },
      { p: 'An asset qualifies if it can be turned into cash quickly at little or no loss, even in a crisis, and is **unencumbered**, which means not pledged to someone already.' },
      { table: { caption: 'Liquid asset levels', head: ['Level', 'Examples', 'Haircut', 'Limit'], rows: [
        ['Level 1', 'Central bank balances, top-quality government bonds', '0%', 'None'],
        ['Level 2A', 'Some lower-rated government debt, highly rated covered and corporate bonds', '15%', 'All of Level 2 at most 40% of HQLA'],
        ['Level 2B', 'Lower-rated investment grade corporate bonds, some listed shares', '50% for most', 'At most 15% of HQLA']
      ] } },
      { h3: 'The bottom line: who runs, and how fast' },
      { p: 'Each source of funding gets a **run-off rate**, the share assumed to leave within 30 days. Insured retail savers barely move. Financial firms leave entirely. Inflows count too, but only up to 75% of outflows, so that every bank must hold some liquid assets of its own.' },
      { formula: 'Net cash outflows = Outflows − min(Inflows, 75% × Outflows)', name: 'Net outflows with the inflow cap', vars: [['Inflows', 'contractual receipts due in 30 days, each at its own assumed rate']] },
      { worked: { title: 'Worked example: Harbourline’s LCR, step 1, liquid assets', setup: 'Central bank balances are 6,400. Of the 12,000 of government bonds, 5,000 are pledged in repos. The 4,000 of covered bonds are Level 2A and the 3,000 of corporate bonds are Level 2B. None of these is pledged.',
        steps: [
          'Level 1: `6,400 + (12,000 − 5,000) = 13,400`',
          'Level 2A after a 15% haircut: `4,000 × 0.85 = 3,400`',
          'Level 2B after a 50% haircut: `3,000 × 0.50 = 1,500`',
          'HQLA: `13,400 + 3,400 + 1,500 = **18,300**`',
          'Limits: Level 2 is `4,900 ÷ 18,300 = 26.8%`, under 40%; Level 2B is `1,500 ÷ 18,300 = 8.2%`, under 15%'
        ],
        answer: 'Both limits are met, so nothing is cut off and HQLA are 18,300.' } },
      { table: { caption: 'Step 2: Harbourline’s outflows over 30 days of stress ($ million)', head: ['Source', 'Balance', 'Run-off rate', 'Outflow'], rows: [
        ['Stable retail deposits (insured, long relationship)', '35,000', '5%', '1,750'],
        ['Other retail deposits', '14,500', '10%', '1,450'],
        ['Business deposits used for daily operations', '10,000', '25%', '2,500'],
        ['Other business deposits', '10,000', '40%', '4,000'],
        ['Deposits from financial firms', '4,000', '100%', '4,000'],
        ['Repos backed by government bonds', '5,000', '0%', '0'],
        ['Unsecured commercial paper due within 30 days', '3,200', '100%', '3,200'],
        ['Undrawn credit lines to companies', '12,000', '10%', '1,200'],
        ['**Total outflows**', '', '', '**18,100**']
      ] } },
      { p: 'Two lines need a word. Repos backed by top government bonds are assumed to roll over in full, because the lender already holds perfect collateral; the matching bonds were left out of the liquid assets for that reason. The other 2,000 of commercial paper falls due after day 30, so it does not appear here at all.' },
      { worked: { title: 'Worked example: Harbourline’s LCR, step 3, the ratio', setup: 'Customers are due to repay 3,000 within 30 days, of which half is assumed to be re-lent to keep them in business. Other banks are due to repay 2,600, counted in full.',
        steps: [
          'Inflows: `3,000 × 50% + 2,600 × 100% = 4,100`',
          'Cap: `75% × 18,100 = 13,575`, so all 4,100 counts',
          'Net cash outflows: `18,100 − 4,100 = 14,000`',
          'LCR: `18,300 ÷ 14,000 = **130.7%**`'
        ],
        answer: 'Harbourline could pay its assumed leavers for 30 days and still have 4,300 of liquid assets. A year ago the ratio was 150%, so the cushion is shrinking.' } },
      { p: 'Notice what drives the result. Deposits from financial firms are 5% of deposits but 22% of outflows. If Harbourline swapped that 4,000 for stable retail money, outflows would fall by 3,800 and the LCR would jump to `18,300 ÷ 10,200 = 179.4%`. Funding quality matters as much as the size of the liquid pile.' },
      { trap: 'Pledged securities do not count in HQLA, haircuts go on the assets and run-off rates on the liabilities, and inflows are capped at 75% of outflows. The exam likes to give you an inflow figure that breaks the cap.' },
      { key: 'LCR = high-quality liquid assets ÷ net cash outflows over 30 days of stress, and it must be at least 100%.' }
    ] },

    { id: 'nsfr', h: 'The net stable funding ratio: funding that lasts a year', los: [1, 2], blocks: [
      { p: 'The LCR covers a month. A bank could pass it and still fund 30-year mortgages with paper that rolls over every 90 days. The **net stable funding ratio (NSFR)** looks at the structure over a one-year horizon. It asks whether the funding likely to stay put covers the assets that cannot easily be run down.' },
      { formula: 'NSFR = ASF ÷ RSF', name: 'Net stable funding ratio', vars: [['ASF', 'available stable funding: each funding source times the share expected to stay for a year'], ['RSF', 'required stable funding: each asset times the share that needs lasting funding']], where: 'The minimum is 100%.' },
      { p: 'The factors follow common sense. On the funding side, the longer and more loyal the money, the higher the factor. On the asset side, the harder something is to sell or let run off, the higher the factor. Cash needs no stable funding at all. A building needs 100%.' },
      { table: { caption: 'Harbourline’s available stable funding ($ million)', head: ['Funding', 'Amount', 'Factor', 'ASF'], rows: [
        ['Total equity', '7,920', '100%', '7,920'],
        ['Subordinated debt', '1,500', '100%', '1,500'],
        ['Long-term debt due after one year', '9,000', '100%', '9,000'],
        ['Long-term debt due within six months', '1,800', '0%', '0'],
        ['Stable retail deposits', '35,000', '95%', '33,250'],
        ['Other retail deposits', '14,500', '90%', '13,050'],
        ['Business deposits', '20,000', '50%', '10,000'],
        ['Deposits from financial firms', '4,000', '0%', '0'],
        ['Short-term wholesale funding', '10,200', '0%', '0'],
        ['**Total**', '', '', '**74,720**']
      ] } },
      { table: { caption: 'Harbourline’s required stable funding ($ million)', head: ['Asset', 'Amount', 'Factor', 'RSF'], rows: [
        ['Central bank balances', '6,400', '0%', '0'],
        ['Government bonds', '12,000', '5%', '600'],
        ['Covered bonds', '4,000', '15%', '600'],
        ['Short interbank lending', '3,600', '15%', '540'],
        ['Corporate bonds', '3,000', '50%', '1,500'],
        ['Business loans due within a year', '14,000', '50%', '7,000'],
        ['Residential mortgages', '34,000', '65%', '22,100'],
        ['Other loans due after a year', '21,020', '85%', '17,867'],
        ['Trading assets', '4,200', '85%', '3,570'],
        ['Net derivatives, property, goodwill and other', '3,180', '100%', '3,180'],
        ['Undrawn credit lines', '12,000', '5%', '600'],
        ['**Total**', '', '', '**57,557**']
      ] } },
      { worked: { title: 'Worked example: Harbourline’s NSFR', setup: 'Use the two totals.',
        steps: [
          'NSFR: `74,720 ÷ 57,557 = **129.8%**`',
          'Surplus of stable funding: `74,720 − 57,557 = 17,163`'
        ],
        answer: 'Structural funding is comfortable, thanks to the large base of retail deposits, which supply 62% of ASF. The figure was 137% last year.' } },
      { table: { caption: 'LCR and NSFR side by side', head: ['', 'LCR', 'NSFR'], rows: [
        ['Horizon', '30 days of stress', 'One year'],
        ['Question', 'Can we pay those who leave?', 'Is long lending backed by lasting money?'],
        ['Numerator', 'Liquid assets', 'Stable funding (liabilities and equity)'],
        ['Denominator', 'Net cash outflows', 'Need for stable funding (assets)'],
        ['Fix a low ratio by', 'Holding more cash and government bonds', 'Issuing long debt, growing retail deposits, shortening assets']
      ] } },
      { eg: 'The LCR is the cash you keep for a month without a salary. The NSFR asks whether you bought your house with a 25-year mortgage or with a credit card you hope to renew every month.' },
      { trap: 'In the LCR, assets are on top. In the NSFR, funding is on top. Swapping them gives a plausible-looking wrong answer, about 77% here.' },
      { key: 'NSFR = available stable funding ÷ required stable funding over one year, at least 100%; it stops banks from funding long assets with money that can leave.' }
    ] },

    { id: 'camels-capital', h: 'The CAMELS approach, and C for capital adequacy', los: [2, 3], blocks: [
      { p: 'Bank supervisors needed a common way to examine very different banks. The answer, now used by analysts too, is **CAMELS**: six headings, each rated from 1 (best) to 5 (worst), then combined into one overall rating.' },
      { table: { caption: 'The six letters', head: ['Letter', 'Heading', 'The question it asks'], rows: [
        ['C', 'Capital adequacy', 'How much loss can the bank absorb?'],
        ['A', 'Asset quality', 'How likely are losses, and have they been admitted?'],
        ['M', 'Management', 'Do the people in charge find and control risk?'],
        ['E', 'Earnings', 'Is profit adequate, steady and real?'],
        ['L', 'Liquidity', 'Can the bank pay everyone on time?'],
        ['S', 'Sensitivity', 'What would rates, currencies and prices do to it?']
      ] } },
      { p: 'The overall rating is a judgement, not a simple average. An examiner gives more weight to the headings that matter most for that bank. An equity analyst may weight earnings more heavily, and a depositor or bondholder capital and liquidity. So two careful people can reach different overall ratings from the same facts.' },
      { h3: 'C: more than one number' },
      { p: 'You already have the ratios. The analysis is in five questions: How far is the bank above its minimum? Which way is the ratio moving, and why? How does it compare with peers? What is the capital made of? And what losses are hiding that would lower it?' },
      { table: { caption: 'Harbourline’s capital, with Castellan Bank, an invented peer', head: ['Measure', 'Harbourline 2025', 'Harbourline 2026', 'Castellan 2026'], rows: [
        ['CET1 capital', '6,070', '6,140', ''],
        ['Risk-weighted assets', '62,000', '71,000', ''],
        ['CET1 ratio', '9.79%', '8.65%', '12.40%'],
        ['Tier 1 ratio', '10.76%', '9.49%', '13.60%'],
        ['Total capital ratio', '13.18%', '11.61%', '16.20%'],
        ['Leverage ratio', '6.64%', '6.08%', '7.30%']
      ] } },
      { worked: { title: 'Worked example: why did the CET1 ratio fall?', setup: 'Trace CET1 capital from 6,070 to 6,140. In 2026 Harbourline earned 876 for common shareholders, paid 420 of common dividends, bought back 150 of shares and lost 186 through equity on securities at fair value. The deducted deferred tax asset grew by 50.',
        steps: [
          'Payout: `(420 + 150) ÷ 876 = 65.1%` of earnings',
          'Earnings kept: `876 − 420 − 150 = 306`',
          'CET1: `6,070 + 306 − 186 − 50 = 6,140`, a rise of `6,140 ÷ 6,070 − 1 = 1.2%`',
          'RWA growth: `71,000 ÷ 62,000 − 1 = 14.5%`',
          'If RWA had stayed at 62,000, the ratio would have been `6,140 ÷ 62,000 = 9.90%`'
        ],
        answer: 'The ratio fell 1.14 points because risk grew by 14.5% and capital by 1.2%. Management chose to pay out two thirds of earnings while adding the riskiest kind of loans.' } },
      { p: 'Growth in RWA of 14.5% also outran growth in assets of 9.6%, so the mix is riskier. RWA were 63.9% of assets in 2025 and are 66.8% now. The cause is easy to find: property development loans, with their 150% weight, went from 3,000 to 6,500.' },
      { p: 'Two banks with equal ratios can differ. Large banks may use their own approved models to set risk weights, and those models can be generous. If a bank’s RWA are a much lower share of assets than those of similar banks, find out why before you admire its CET1 ratio. The leverage ratio helps, because it ignores the weights.' },
      { p: 'Our verdict on C: adequate against the rules, weak against peers, and heading the wrong way. A rating of 3 is reasonable.' },
      { trap: 'Meeting the regulatory minimum is not the same as being well capitalised. The exam rewards the comparison with peers, the trend, and the reason for the trend.' },
      { key: 'CAMELS rates six areas from 1 (best) to 5 (worst); for capital, judge the headroom, trend, peers, composition and hidden losses, not only whether the minimum is met.' }
    ] },

    { id: 'asset-quality-securities', h: 'A for asset quality, part 1: securities and fair values', los: [2, 3], blocks: [
      { p: 'Asset quality asks two things: how risky are the assets, and does the balance sheet admit it? Start with the securities, because their accounting class decides which losses you can see.' },
      { table: { caption: 'Where a price change on a bond shows up', head: ['IFRS class', 'US GAAP class', 'Balance sheet', 'Unrealised gains and losses'], rows: [
        ['Amortised cost', 'Held to maturity', 'Amortised cost', 'Only in the notes'],
        ['Fair value through other comprehensive income (FVOCI)', 'Available for sale', 'Fair value', 'In equity, not in profit'],
        ['Fair value through profit or loss (FVPL)', 'Trading', 'Fair value', 'In profit']
      ] } },
      { p: 'The classification rules themselves were taught in the chapter on intercorporate investments. What matters here is the temptation. When interest rates rise, bond prices fall. A bank that files new purchases as held to maturity keeps those losses out of both profit and equity. Under most national rules they stay out of regulatory capital too.' },
      { worked: { title: 'Worked example: the loss Harbourline’s balance sheet does not show', setup: 'Harbourline moved most new purchases into the amortised cost class, which grew from 6,000 to 8,500. The notes disclose that the fair value of these bonds is 7,900. Tax is 25%.',
        steps: [
          'Unrealised loss before tax: `8,500 − 7,900 = 600`',
          'After tax: `600 × (1 − 0.25) = 450`',
          'CET1 if the loss were recognised: `6,140 − 450 = 5,690`',
          'Adjusted CET1 ratio: `5,690 ÷ 71,000 = **8.01%**`'
        ],
        answer: 'Marking the hidden bonds to market would take about 0.6 points off the CET1 ratio. The loss disappears if the bank really can hold the bonds to maturity, and becomes real the day it needs to sell them.' } },
      { p: 'That last sentence is the heart of a real failure. In March 2023 a mid-sized American bank with many large uninsured deposits sold bonds at a loss to raise cash, announced it, and was closed by regulators within days as depositors fled. Its capital ratios had looked fine, because most of the losses on its bonds appeared only in the notes. Liquidity trouble turned a disclosed loss into a realised one.' },
      { h3: 'How solid are the fair values?' },
      { p: 'Assets at fair value are sorted by how the value was found. **Level 1** uses quoted prices in active markets. **Level 2** uses other observable inputs, such as the yield on similar bonds. **Level 3** uses the bank’s own assumptions because no market input exists. More Level 3 means more trust in management.' },
      { worked: { title: 'Worked example: Harbourline’s Level 3 assets', setup: 'Assets at fair value in 2026 are trading assets 4,200, derivatives 1,000 and securities 10,500. Level 3 assets are 1,400. In 2025, fair value assets were 15,800, of which 632 were Level 3.',
        steps: [
          'Total at fair value, 2026: `4,200 + 1,000 + 10,500 = 15,700`',
          'Level 3 share, 2026: `1,400 ÷ 15,700 = **8.9%**`; in 2025: `632 ÷ 15,800 = 4.0%`',
          'Against CET1 capital: `1,400 ÷ 6,140 = 22.8%`'
        ],
        answer: 'The share valued by assumption has more than doubled. If those values were 10% too high, CET1 capital would be overstated by about 140 before tax, or 2.3%.' } },
      { p: 'Also look at the credit quality of the portfolio. Government and covered bonds carry little credit risk, while high-yield debt and structured products carry more. For a bank that makes few loans, such as an investment bank, this section matters more than the next one.' },
      { key: 'Check how securities are classified, read the notes for losses on held-to-maturity bonds, and treat a rising Level 3 share as a sign that values rest on management’s assumptions.' }
    ] },

    { id: 'asset-quality-loans', h: 'A for asset quality, part 2: loans and the allowance', los: [2, 3], blocks: [
      { p: 'Loans are the largest asset and the one you can least check from outside. The bank knows its borrowers; you see totals. So you work with three signals: loans already in trouble, losses already taken, and what has been set aside for the rest.' },
      { def: ['Nonperforming (impaired) loan', 'A loan whose borrower has stopped paying as agreed, commonly for 90 days or more, or is not expected to repay in full. US GAAP often calls it nonaccrual, because the bank stops recording interest income on it.'] },
      { h3: 'How the allowance is set' },
      { p: 'Both accounting frameworks now ask for **expected** losses, not only losses that have already happened. The building block is simple.' },
      { formula: 'Expected loss = PD × LGD × EAD', name: 'Expected credit loss', vars: [['PD', 'probability of default over the period considered'], ['LGD', 'loss given default, the share not recovered'], ['EAD', 'exposure at default']] },
      { list: [
        '**IFRS** uses three stages. Stage 1: healthy loans, with 12 months of expected losses. Stage 2: credit risk has risen significantly since the loan was made, with losses over the whole life. Stage 3: impaired, with lifetime losses, and interest recorded on the net amount.',
        '**US GAAP** takes lifetime expected losses from the first day for all loans held at amortised cost.'
      ] },
      { worked: { title: 'Worked example: what moving to Stage 2 costs', setup: 'A 200 loan has a 12-month default probability of 2%, a lifetime default probability of 9%, and a loss given default of 40%. Ignore discounting.',
        steps: [
          'Stage 1 allowance: `200 × 2% × 40% = 1.6`',
          'Stage 2 allowance: `200 × 9% × 40% = 7.2`',
          'Extra provision when the loan moves: `7.2 − 1.6 = **5.6**`'
        ],
        answer: 'Deciding that risk has “risen significantly” multiplies the cost by 4.5, though no payment has been missed. Such decisions are judgements, and a reluctant management can delay them. Under US GAAP the 7.2 would have been booked at the start.' } },
      { h3: 'The ratios' },
      { table: { caption: 'Harbourline’s loan quality ratios', head: ['Ratio', '2025', '2026', 'What it tells you'], rows: [
        ['Nonperforming loans ($ million)', '620', '980', 'Loans in trouble'],
        ['Nonperforming loans ÷ gross loans', '1.00%', '1.40%', 'Quality of the book'],
        ['Net charge-offs ÷ average gross loans', '0.22%', '0.18%', 'Losses admitted this year'],
        ['Allowance ÷ gross loans', '1.50%', '1.40%', 'Overall cushion'],
        ['Allowance ÷ nonperforming loans', '1.50', '1.00', 'Cushion against known trouble'],
        ['Allowance ÷ net charge-offs', '7.15', '8.17', 'Years of losses covered'],
        ['Provision ÷ net charge-offs', '1.62', '1.42', 'Is the cushion being topped up?']
      ] } },
      { p: 'Here is how the 2026 column is built. Allowance to nonperforming loans is `980 ÷ 980 = 1.00`. Allowance to net charge-offs is `980 ÷ 120 = 8.17`. Provision to net charge-offs is `170 ÷ 120 = 1.42`. Net charge-offs to average loans is `120 ÷ 66,000 = 0.18%`, where the average loan balance is halfway between 62,000 and 70,000.' },
      { p: 'Now read the ratios together, because they disagree. Two look better: charge-offs fell, and the allowance covers more years of them. The others look worse. Nonperforming loans rose 58%, and the cushion against them dropped from 1.50 to 1.00. When troubled loans jump while charge-offs and provisions fall, the likely story is **delay**: the losses are coming but have not been admitted.' },
      { worked: { title: 'Worked example: what if Harbourline had kept its old coverage?', setup: 'Restore the 2025 coverage of 1.50 times nonperforming loans. Tax is 25%.',
        steps: [
          'Allowance needed: `1.50 × 980 = 1,470`',
          'Extra provision: `1,470 − 980 = 490`',
          'Adjusted profit before tax: `1,216 − 490 = 726`, which is `490 ÷ 1,216 = 40.3%` lower',
          'After-tax cost: `490 × (1 − 0.25) = 367.5`',
          'CET1 ratio, with RWA unchanged: `(6,140 − 367.5) ÷ 71,000 = **8.13%**`'
        ],
        answer: 'The same loan book, judged as cautiously as last year, turns a 16.5% rise in pre-tax profit into a fall of about 30%, from 1,044 to 726.' } },
      { p: 'Coverage of 1.00 may still be fair if the new problem loans are well secured. A bank lending on homes at 50% of their value needs less allowance than one lending on credit cards. So ask what backs the loans before you conclude.' },
      { h3: 'Which way do the ratios mislead?' },
      { list: [
        '**Growth hides trouble.** New loans rarely default in their first year. They swell the denominator at once and add bad loans later, so a fast-growing bank’s nonperforming ratio looks low.',
        '**Big charge-offs flatter.** Writing off a pile of bad loans cuts the nonperforming ratio overnight without making a single borrower healthier.',
        '**Releases boost profit.** A bank with a fat allowance can book a small or negative provision and report higher earnings.',
        '**Concentration does not show.** A low ratio across a loan book that depends on one city, industry or borrower is not comfort. Read the breakdown by region, sector and size.'
      ] },
      { p: 'Harbourline’s breakdown sharpens the worry. Property development loans grew from 3,000 to 6,500, so they supplied 44% of the growth in net loans, in the most cyclical kind of lending there is. We rate asset quality 4.' },
      { trap: 'A higher allowance to net charge-offs ratio is usually read as good, but it also rises when charge-offs are simply postponed. Check it against the change in nonperforming loans.' },
      { key: 'Compare nonperforming loans, charge-offs and provisions together: trouble rising while provisions fall is the classic sign that losses are being delayed.' }
    ] },

    { id: 'management', h: 'M for management: can they find and control risk?', los: [2, 3], blocks: [
      { p: 'Management is the hardest letter to rate because there is no ratio for it. Yet nearly every bank failure starts here. The job of a bank’s managers is to take risks that pay, within limits the bank can survive, and to follow the rules. You judge them by their systems, their independence and their record.' },
      { h3: 'What good looks like' },
      { list: [
        '**Governance.** An independent board that understands banking, separate people as chair and chief executive, and board members with experience in risk.',
        '**A risk function with power.** The head of risk reports to the board as well as to the chief executive, and can stop a deal.',
        '**Clear limits.** Written limits on lending to one borrower, sector or country, and on trading positions, with reports when a limit is broken.',
        '**Honest reporting.** Clean audit opinions, stable auditors, no repeated restatements, and no large dealings with related parties.',
        '**Sensible pay.** Bonuses paid over years, in shares, and taken back if the profits turn out to be false.',
        '**A clean record with supervisors.** Few fines and few unresolved orders.'
      ] },
      { p: 'You do not see the inside of the bank, but you can see results. Unexpected trading losses, sudden jumps in bad loans, repeated fines and the departure of senior risk staff all say something about control. So does the direction of growth.' },
      { table: { caption: 'Evidence on Harbourline’s management', head: ['Fact from the annual report', 'What it suggests'], rows: [
        ['Head of risk left in May and was replaced in November', 'Weak control during the fastest lending growth'],
        ['Bonuses for lending staff depend on the volume of new loans', 'Paid for size, not for quality'],
        ['65% of earnings paid out while CET1 fell', 'Shareholder payouts put ahead of safety'],
        ['Property development limit raised twice in the year', 'Limits follow the business, not the other way round'],
        ['Loan to a property group part-owned by a director', 'Related-party risk'],
        ['Unqualified audit opinion, same auditor for six years', 'No accounting alarm']
      ] } },
      { eg: 'A limit that is raised whenever it is reached is like a speed limit that changes to match your speed. It is still printed on the sign, but it controls nothing.' },
      { p: 'One of these facts alone would prove little. Five pointing the same way, together with the numbers under C and A, support a rating of 4.' },
      { trap: 'Good recent profit is not evidence of good management. In lending, the income comes first and the losses come later, so weak underwriting looks brilliant for a year or two.' },
      { key: 'Judge management by governance, risk limits that bind, incentives and record; fast growth with loose limits is a warning even while profits rise.' }
    ] },

    { id: 'earnings', h: 'E for earnings: adequate, steady and real', los: [2, 3], blocks: [
      { p: 'A bank needs profit for the same reason a body needs food: it replaces capital used up by losses and pays for growth. The best earnings are high enough for the risk taken, come mostly from repeatable sources, and rest on fair estimates.' },
      { h3: 'The headline ratios' },
      { formula: 'NIM = Net interest income ÷ Average interest earning assets', name: 'Net interest margin', vars: [['NIM', 'net interest margin'], ['Average interest earning assets', 'loans, debt securities and interest-bearing balances, averaged over the year']] },
      { formula: 'Cost to income ratio = Operating expenses ÷ Total revenue', name: 'Efficiency ratio', where: 'Lower is better. Total revenue is net interest income plus non-interest income, before the provision.' },
      { worked: { title: 'Worked example: Harbourline’s net interest margin and spread', setup: 'Interest-earning assets are balances at the central bank, interbank lending, investment securities and gross loans. Average interest-bearing liabilities are deposits, short-term funding, long-term debt and subordinated debt.',
        steps: [
          'Earning assets, end of 2025: `7,200 + 4,000 + 12,000 + 6,000 + 62,000 = 91,200`',
          'Earning assets, end of 2026: `6,400 + 3,600 + 10,500 + 8,500 + 70,000 = 99,000`',
          'Average: `(91,200 + 99,000) ÷ 2 = 95,100`',
          'NIM: `2,296 ÷ 95,100 = **2.41%**`',
          'Yield on earning assets: `4,590 ÷ 95,100 = 4.83%`',
          'Average interest-bearing liabilities: `(87,000 + 96,000) ÷ 2 = 91,500`',
          'Cost of funds: `2,294 ÷ 91,500 = 2.51%`',
          'Interest spread: `4.83% − 2.51% = 2.32%`'
        ],
        answer: 'NIM was 2.55% in 2025, so the core margin is shrinking. It exceeds the spread because part of the earning assets is funded by equity, which costs no interest.' } },
      { p: 'Average earning assets in 2025 were 88,000, so they grew 8.1% while net interest income grew only 2.3%. The bank took on more risk and more expensive funding and got very little extra income for it. On average it paid 2.0% on deposits and 4.0% on short-term wholesale funding.' },
      { worked: { title: 'Worked example: profitability and efficiency', setup: 'Average total assets are 101,650 and average common equity is 7,260. Preferred dividends are 36.',
        steps: [
          'ROA: `912 ÷ 101,650 = **0.90%**`',
          'Return on common equity: `(912 − 36) ÷ 7,260 = **12.1%**`',
          'Cost to income: `1,930 ÷ 3,316 = **58.2%**`'
        ],
        answer: 'In 2025 these were 0.83%, 10.6% and 58.8%. Every headline ratio improved. Now we look underneath.' } },
      { h3: 'Where the income comes from' },
      { p: 'Net interest income and fees tend to repeat. Trading income swings with markets. Gains on securities sold are a choice: a bank can always sell its winners to lift a weak year and keep the losers at cost.' },
      { table: { caption: 'Harbourline’s revenue mix', head: ['Source', '2025', '2026', 'Quality'], rows: [
        ['Net interest income', '73.7%', '69.2%', 'Steady'],
        ['Fees and commissions', '20.4%', '19.3%', 'Steady'],
        ['Trading income', '4.6%', '8.7%', 'Volatile'],
        ['Gains on securities sold', '1.3%', '2.7%', 'Managed']
      ] } },
      { worked: { title: 'Worked example: underlying profit before tax', setup: 'Remove securities gains from both years, hold trading income at its 2025 level of 140, and hold the provision at its 2025 level of 210.',
        steps: [
          '2025: `1,044 − 40 = 1,004`',
          '2026, remove securities gains: `1,216 − 90 = 1,126`',
          'Remove the extra trading income: `1,126 − (290 − 140) = 976`',
          'Restore the provision: `976 − (210 − 170) = 936`',
          'Change: `936 ÷ 1,004 − 1 = **−6.8%**`'
        ],
        answer: 'Reported pre-tax profit rose 16.5%. Underlying profit fell 6.8%, and that is before asking for a larger allowance.' } },
      { fig: { type: 'bars', title: 'Harbourline’s 2026 profit before tax, reported and adjusted ($ million)', unit: '', items: [['Reported', 1216], ['Underlying', 936, 'without securities gains, extra trading income and the lower provision'], ['Loan coverage kept at 1.50', 726, 'reported profit less the extra provision of 490']], note: '2025 reported profit before tax was 1,044.' } },
      { h3: 'The estimates inside earnings' },
      { p: 'Four estimates deserve a second look in any bank: the loan loss provision, Level 3 fair values, impairment of goodwill, and the provision for lawsuits and fines. All four are judgements, and all four can be moved to smooth profit. Changes in deferred tax, too, depend on management’s own profit forecasts.' },
      { p: 'We rate earnings 3: adequate in level, poor in quality.' },
      { trap: 'Net interest margin uses earning assets as the denominator, not total assets. And the interest spread is not the margin: the margin is normally higher when interest rates are positive, because equity and other free funding help.' },
      { key: 'Judge bank earnings by margin, efficiency and return, then strip out trading swings, securities gains and provision changes to see what repeats.' }
    ] },

    { id: 'liquidity', h: 'L for liquidity: can the bank always pay?', los: [2, 3], blocks: [
      { p: 'You have already calculated the two regulatory measures. Harbourline’s LCR is 130.7% and its NSFR is 129.8%, both above 100% and both lower than a year ago. The regulatory ratios use fixed assumptions, so an analyst adds measures that show how the bank is actually funded.' },
      { h3: 'Three further checks' },
      { list: [
        '**Loans to deposits.** The share of deposits already lent out. Above 100%, lending depends on the markets.',
        '**Concentration of funding.** The share of money that comes from a few large depositors, one industry or one market. A hundred thousand savers rarely leave together. Ten companies might.',
        '**Contractual maturity mismatch.** The gap, in each time band, between what falls due to the bank and what the bank must pay.'
      ] },
      { worked: { title: 'Worked example: Harbourline’s reliance on loans and on flighty money', setup: 'Use the balance sheet. Count short-term wholesale funding and the 4,000 of deposits from financial firms as flighty. In 2025 those deposits were 2,200.',
        steps: [
          'Loans to deposits, 2025: `62,000 ÷ 68,000 = 91.2%`',
          'Loans to deposits, 2026: `70,000 ÷ 73,500 = **95.2%**`',
          'Flighty funding, 2025: `(7,000 + 2,200) ÷ 97,000 = 9.5%` of assets',
          'Flighty funding, 2026: `(10,200 + 4,000) ÷ 106,300 = **13.4%**` of assets'
        ],
        answer: 'Both trends point the same way: lending has outgrown the loyal deposit base.' } },
      { table: { caption: 'Contractual maturities at the end of 2026 ($ million)', head: ['', 'On demand or within 1 month', '1 to 12 months', 'Over 1 year'], rows: [
        ['Assets falling due', '21,000', '19,000', '66,300'],
        ['Liabilities falling due', '58,000', '22,000', '18,380'],
        ['Gap', '−37,000', '−3,000', '47,920'],
        ['Cumulative gap', '−37,000', '−40,000', '7,920']
      ] } },
      { p: 'A first-month gap of −37,000 looks terrible, but every deposit bank has one, because current accounts can be withdrawn on demand and mostly are not. What matters is the change from year to year and how much of the gap is loyal retail money. The final cumulative gap of 7,920 is total equity, which never falls due.' },
      { p: 'Finally, find out what the bank would do on a bad day: which assets could be pledged to the central bank, how large its undrawn commitments to customers are, and what share of deposits is above the insured limit. We rate Harbourline’s liquidity 2: comfortable today, though weakening.' },
      { trap: 'A high LCR says nothing about month two. Use the NSFR, the maturity table and funding concentration for the longer view.' },
      { key: 'Add loans to deposits, funding concentration and the maturity gap to the LCR and NSFR, and watch the trend in who is funding the bank.' }
    ] },

    { id: 'sensitivity', h: 'S for sensitivity: rates, trading risk and value at risk', los: [2, 3], blocks: [
      { p: 'The last letter was added to the original CAMEL after bank supervisors saw how much market moves could hurt. Sensitivity covers interest rates, exchange rates, share prices and commodity prices. For most lenders the big one is **interest rates**, and there are two ways to measure it.' },
      { h3: 'View 1: next year’s income' },
      { p: 'If rates change, assets and liabilities reset at different speeds. Those that mature or reprice within a year feel the change this year. The difference between them is the **repricing gap**.' },
      { formula: 'ΔNII ≈ (RSA − RSL) × Δr', name: 'Effect of a rate change on net interest income', vars: [['ΔNII', 'change in net interest income over the year'], ['RSA', 'rate-sensitive assets, repricing within the year'], ['RSL', 'rate-sensitive liabilities, repricing within the year'], ['Δr', 'change in interest rates, as a decimal']] },
      { worked: { title: 'Worked example: rates rise by 1%', setup: 'At Harbourline, 48,000 of assets and 56,000 of liabilities reprice within a year.',
        steps: [
          'Gap: `48,000 − 56,000 = −8,000`',
          'Change in net interest income: `−8,000 × 0.01 = **−80**`',
          'As a share of net interest income: `80 ÷ 2,296 = 3.5%`'
        ],
        answer: 'Harbourline is liability-sensitive: its funding reprices faster than its loans, so rising rates squeeze income by 3.5%.' } },
      { p: 'The sum assumes that every rate moves by the same amount. In reality, banks raise savings rates slowly when market rates rise. How much of a market move is passed to depositors is called the **deposit beta**. A low beta would make the true effect milder than −80.' },
      { h3: 'View 2: the value of the bank' },
      { p: 'A longer view asks how the present value of all assets less all liabilities would change. This is the **economic value of equity**. It uses duration, just as for a bond portfolio.' },
      { formula: 'ΔEVE ≈ −(D_A × A − D_L × L) × Δr', name: 'Effect of a rate change on economic value', vars: [['ΔEVE', 'change in the economic value of equity'], ['D_A', 'modified duration of assets'], ['D_L', 'modified duration of liabilities'], ['A', 'value of assets'], ['L', 'value of liabilities']] },
      { worked: { title: 'Worked example: the same 1% rise, seen through value', setup: 'Assets of 106,300 have a duration of 2.4. Liabilities of 98,380 have a duration of 1.4.',
        steps: [
          'Asset side: `2.4 × 106,300 = 255,120`',
          'Liability side: `1.4 × 98,380 = 137,732`',
          'Change: `−(255,120 − 137,732) × 0.01 = **−1,174**`',
          'Against Tier 1 capital: `1,174 ÷ 6,740 = 17.4%`'
        ],
        answer: 'A 1% rise would destroy value equal to 17.4% of Tier 1 capital. Supervisors look hard at any bank with exposure of this size. The income view alone, 3.5%, would have missed it.' } },
      { h3: 'Trading risk: value at risk' },
      { def: ['Value at risk (VaR)', 'The loss that should not be exceeded over a set period with a set confidence. A one-day 99% VaR of 23 means that on 99 days out of 100 the loss should be 23 or less. It says nothing about how bad the other day could be.'] },
      { table: { caption: 'Harbourline’s disclosure: one-day 99% VaR at year end ($ million)', head: ['Risk', '2025', '2026'], rows: [
        ['Interest rates', '8', '14'],
        ['Credit spreads', '4', '9'],
        ['Shares', '4', '6'],
        ['Currencies', '3', '4'],
        ['Commodities', '1', '2'],
        ['Diversification effect', '(7)', '(12)'],
        ['**Total VaR**', '**13**', '**23**']
      ] } },
      { p: 'The **diversification effect** is there because the worst day for shares is rarely the worst day for currencies. The parts add to 35, and the total is only 23. In a crisis markets tend to fall together, so do not count on that benefit when you need it most.' },
      { worked: { title: 'Worked example: reading the VaR disclosure', setup: 'Total one-day VaR is 23 and CET1 capital is 6,140. The bank reports that losses exceeded VaR on six of 250 trading days.',
        steps: [
          'Growth in VaR: `23 ÷ 13 − 1 = 76.9%`',
          'Share of CET1 capital: `23 ÷ 6,140 = 0.37%`',
          'Scaled to ten days, assuming independent days: `23 × √(10) = **72.7**`',
          'Expected breaches at 99%: `1% × 250 = 2.5` days, against six reported'
        ],
        answer: 'Trading risk is still small beside capital, but it has grown by more than three quarters, and the model was breached more than twice as often as it should be. True risk is probably higher than 23.' } },
      { p: 'When you compare banks, check that their VaR figures use the same confidence level, the same horizon and a similar history. A one-day 95% figure is always smaller than a ten-day 99% figure for the same positions. VaR built on calm years will be low just before a storm, which is why banks also publish **stressed VaR** and stress tests, and why newer capital rules lean on expected shortfall, the average loss beyond the cut-off.' },
      { p: 'We rate sensitivity 4, mainly because of the exposure of economic value to rising rates, together with the unrealised loss of 600 on held-to-maturity bonds.' },
      { trap: 'VaR covers the trading book. It does not include the interest rate risk of loans, deposits and held-to-maturity bonds, which for a lender is usually far larger.' },
      { key: 'Measure rate risk through both next year’s income and economic value, and read VaR for its growth, its breaches and its size against capital, never as the worst possible loss.' }
    ] },

    { id: 'camels-together', h: 'Putting CAMELS together, and where it stops', los: [2, 3], blocks: [
      { p: 'We now have six ratings for Harbourline. To combine them, choose weights that fit your purpose and say what they are. As a long-term shareholder in a lender, we put half the weight on capital and asset quality.' },
      { table: { caption: 'CAMELS scorecard', head: ['Heading', 'Weight', 'Harbourline', 'Castellan', 'Deciding evidence for Harbourline'], rows: [
        ['Capital', '25%', '3', '1', 'CET1 8.65% and falling; peer at 12.40%'],
        ['Asset quality', '25%', '4', '2', 'Bad loans up 58%, coverage down to 1.00'],
        ['Management', '15%', '4', '2', 'Limits raised, pay tied to loan volume'],
        ['Earnings', '15%', '3', '2', 'Underlying profit down 6.8%'],
        ['Liquidity', '10%', '2', '2', 'LCR 130.7%, NSFR 129.8%'],
        ['Sensitivity', '10%', '4', '2', '17.4% of Tier 1 lost if rates rise 1%']
      ] } },
      { worked: { title: 'Worked example: the weighted ratings', setup: 'Multiply each rating by its weight and add.',
        steps: [
          'Harbourline: `0.25 × 3 + 0.25 × 4 + 0.15 × 4 + 0.15 × 3 + 0.10 × 2 + 0.10 × 4 = **3.40**`',
          'Castellan: `0.25 × 1 + 0.25 × 2 + 0.15 × 2 + 0.15 × 2 + 0.10 × 2 + 0.10 × 2 = **1.75**`'
        ],
        answer: 'Harbourline is a below-average bank with a clear downward trend. Castellan is strong. Remember that lower is better.' } },
      { h3: 'What the reported numbers said, and what we now say' },
      { p: 'Harbourline’s return on common equity of 12.1% beats Castellan’s 11.4%. A quick screen would pick Harbourline. But part of that return comes simply from holding less capital. Let us give Harbourline the capital of its peer and see what is left.' },
      { worked: { title: 'Worked example: Harbourline’s return with peer-level capital', setup: 'Suppose Harbourline issued enough common equity to reach a CET1 ratio of 12.40% and used it to repay long-term debt costing 4.4% before tax.',
        steps: [
          'CET1 needed: `12.40% × 71,000 = 8,804`',
          'New equity: `8,804 − 6,140 = 2,664`',
          'Interest saved after tax: `2,664 × 4.4% × (1 − 0.25) = 87.9`',
          'Adjusted return: `(876 + 87.9) ÷ (7,260 + 2,664) = **9.7%**`'
        ],
        answer: 'With equal capital, Harbourline earns 9.7% against 11.4% at Castellan. The apparent advantage was leverage, not skill.' } },
      { p: 'Add the two hidden losses and the case is stronger. Restoring loan coverage (367.5) and marking the held-to-maturity bonds (450) would cut CET1 capital to `6,140 − 367.5 − 450 = 5,322.5`, a ratio of `5,322.5 ÷ 71,000 = 7.50%`. That is half a point above the level at which payouts are restricted. A share issue or a dividend cut is a real possibility, and a valuation should reflect it.' },
      { h3: 'The limitations of CAMELS' },
      { list: [
        '**It was built for supervisors.** It asks whether the bank is safe, not whether its shares are cheap.',
        '**It is subjective.** Ratings and weights are judgements, and official supervisory ratings are confidential, so you cannot check yours.',
        '**It looks backwards.** The statements describe the last year end. A bank can change in weeks.',
        '**It leaves things out.** Government support, culture, competition and other factors have no letter. The next two sections deal with them.',
        '**The letters are not independent.** Weak management causes weak assets, which cause weak earnings and then weak capital. One cause can be counted several times, or a slow chain missed.'
      ] },
      { key: 'Combine the six ratings with stated weights, adjust returns for differences in capital and hidden losses, and remember that CAMELS measures safety, not value.' }
    ] },

    { id: 'beyond-camels-bank', h: 'Beyond CAMELS: support, mission and culture', los: [4], blocks: [
      { p: 'Some of the most important facts about a bank do not fit any of the six letters. Three of them are special to banks.' },
      { h3: 'Government support' },
      { p: 'Governments prefer rescuing a large bank to living through its collapse. If depositors and lenders believe in that rescue, the bank borrows more cheaply than its own strength deserves. To judge how likely support is, ask four questions.' },
      { list: [
        '**Size.** Is the bank so large that its failure would damage the economy?',
        '**Links.** Do many other banks lend to it, or rely on it for payments or clearing?',
        '**Health of the system.** Is the rest of the banking system strong enough to absorb a failure, or would the government have to stop a chain reaction?',
        '**Ability and will.** Can the government afford a rescue, and do laws now require shareholders and bondholders to take losses first?'
      ] },
      { p: 'Support usually protects depositors and sometimes senior lenders. It rarely protects shareholders, whose stake may be diluted to almost nothing. Since 2008 many countries have introduced **bail-in** rules, which turn certain debt into equity so that taxpayers do not pay first.' },
      { h3: 'Government ownership' },
      { p: 'Some governments own banks outright or hold large stakes, either by design, to channel credit to chosen sectors, or as the leftover of a rescue. State ownership makes failure less likely. It can also mean lending for political reasons, at rates that do not cover the risk. For a minority shareholder it is a mixed blessing.' },
      { h3: 'Mission of the banking entity' },
      { p: 'Not every bank exists to maximise profit. A community lender serves one region. A cooperative serves its members. A development bank supports national projects. A lender with a narrow mission will have concentrated loans by design, because all its borrowers share the same local economy. Low returns there may be the purpose and not a failure, and the right peer group is other banks with the same mission.' },
      { h3: 'Corporate culture' },
      { p: 'Culture is how people behave when no one is checking. You cannot measure it, but it leaves traces:' },
      { list: [
        'Has the bank been fined, or restated its accounts, more than once for similar behaviour?',
        'Have there been large losses from a narrow strategy, such as heavy bets on one kind of loan or security?',
        'Does pay reward volume and short-term profit, or results that last?',
        'After a loss, did the bank change its people and controls, or only its public statements?',
        'Is it overcautious? A bank so afraid of risk that it lends little will be safe, and slowly shrink.'
      ] },
      { eg: 'At Harbourline, bonuses tied to loan volume and a limit raised twice tell you more about culture than any page of the report headed “Our values”.' },
      { trap: 'Expected government support lowers the risk for creditors. It is not a reason to call the shares safe, and it does not improve a CAMELS rating by itself.' },
      { key: 'Outside CAMELS, ask who would rescue the bank and whom that would help, what the bank is for, and what its past behaviour says about its culture.' }
    ] },

    { id: 'beyond-camels-any', h: 'Beyond CAMELS: factors that matter for any company, seen through a bank', los: [4], blocks: [
      { p: 'Other gaps in CAMELS are things you would check at any company. They take a particular form in a bank.' },
      { h3: 'Competitive environment' },
      { p: 'A bank’s position compared with its rivals shapes its behaviour. A small bank fighting larger rivals may cut its lending standards to win business. A global bank may imitate a competitor’s risky strategy rather than lose market share. Ask whether the bank has a real advantage, such as cheap local deposits, or only a willingness to accept terms that others refuse. New competitors, including payment firms and online lenders, may take the best customers first.' },
      { h3: 'Off-balance-sheet items' },
      { p: 'Some obligations are described only in the notes. The analyst’s job is to find them and ask what would happen if they came due.' },
      { table: { caption: 'Common off-balance-sheet exposures of a bank', head: ['Item', 'Why it matters'], rows: [
        ['Undrawn credit lines and guarantees', 'Customers draw them in a crisis, exactly when the bank is short of cash'],
        ['Derivatives', 'The balance sheet shows today’s net value; the notional amounts and potential losses are far larger'],
        ['Unconsolidated structured entities', 'The bank may feel obliged to support a vehicle it does not legally control'],
        ['Assets under management or custody', 'They belong to clients, so no credit loss, but they bring operational and reputation risk'],
        ['Defined benefit pension plans', 'The deficit is on the balance sheet, but the gross obligation and its assumptions are in the notes']
      ] } },
      { worked: { title: 'Worked example: Harbourline’s undrawn credit lines', setup: 'Customers may draw up to 12,000. Suppose they draw 30% in a crisis and the bank funds this by using liquid assets.',
        steps: [
          'Cash drawn: `12,000 × 30% = 3,600`',
          'Liquid assets left: `18,300 − 3,600 = 14,700`, a fall of `3,600 ÷ 18,300 = 19.7%`',
          'The LCR had assumed a drawing of 10%, or 1,200, so 2,400 of this is not covered by the assumption'
        ],
        answer: 'A promise that appears nowhere on the balance sheet could use a fifth of the bank’s liquid assets.' } },
      { h3: 'Segment information' },
      { p: 'A universal bank is several businesses under one roof. Segment notes show income, assets and sometimes capital by division and by region. Use them to see which division earns a proper return on the capital it uses, and whether growth is coming from the steady businesses or the volatile ones. Harbourline’s report shows the trading desk producing 8.7% of revenue, up from 4.6%.' },
      { h3: 'Currency exposure' },
      { p: 'A bank can meet currency risk in four ways: trading positions, foreign subsidiaries whose results are translated, loans and deposits in different currencies, and customers who borrow in a foreign currency and earn in their own. The last one is credit risk in disguise. If the home currency falls, borrowers who seemed sound suddenly owe much more. The translation methods themselves are covered in the chapter on multinational operations.' },
      { h3: 'Risk factors and Basel disclosures' },
      { p: 'The annual report has a section on risk factors. Much of it is standard legal wording, so compare it with last year’s and read what is new. Banks also publish a separate report on capital and risk under the third pillar of the Basel framework, with more detail on RWA, credit quality by grade, collateral and remuneration than the annual report gives.' },
      { tip: 'When a vignette lists facts about a bank, sort them as you read: which letter of CAMELS does each belong to, or is it a factor outside CAMELS? Questions often ask exactly that.' },
      { key: 'Complete a bank analysis with competition, off-balance-sheet commitments, segments, currency exposure and the risk disclosures, because CAMELS has no letter for them.' }
    ] },

    { id: 'pc-business', h: 'Insurers, and the property and casualty cycle', los: [0, 5], blocks: [
      { p: 'An insurer sells a promise to pay if something bad happens. It earns money in two ways: from **underwriting**, if premiums exceed claims and costs, and from **investing** the money it holds between receiving premiums and paying claims. That pool of money is called the **float**.' },
      { p: 'Insurers come in two main kinds, and you analyse them differently because their promises differ.' },
      { table: { caption: 'Two kinds of insurer', head: ['', 'Property and casualty (P&C)', 'Life and health (L&H)'], rows: [
        ['Covers', 'Cars, homes, businesses, liability', 'Death, illness, disability, old age'],
        ['Policy length', 'Short, often one year', 'Long, often decades (health cover is shorter)'],
        ['Claims', 'Lumpy and hard to predict, sometimes catastrophic', 'Steadier and closer to statistical tables'],
        ['Main judgement', 'Are loss reserves enough?', 'Are assumptions on rates, lives and withdrawals right?'],
        ['Investments', 'Shorter and more liquid', 'Longer, to match long promises']
      ] } },
      { h3: 'Words you need' },
      { list: [
        '**Premiums written** are the amounts charged on policies sold in the year. **Net** premiums written are after paying reinsurers for taking part of the risk.',
        '**Premiums earned** are the part of written premiums that belongs to the cover already provided. A policy sold on 1 October for a year is one quarter earned by 31 December.',
        '**Unearned premium reserve** is a liability for the rest: cash received for cover still owed.',
        '**Loss reserve** is a liability for claims that have happened but are not yet paid, including those not yet reported.',
        '**Loss adjustment expenses** are the costs of investigating and settling claims, such as assessors and lawyers.'
      ] },
      { formula: 'Net premiums earned = Net premiums written − Increase in unearned premium reserve', name: 'From written to earned' },
      { h3: 'The underwriting cycle' },
      { p: 'P&C insurance is highly competitive, because one car policy is much like another. When profits are good, capital flows in and insurers cut prices to win business. This is a **soft market**. In time, claims exceed premiums, losses erode capital, and the weak withdraw. Those who remain can raise prices and tighten terms. This is a **hard market**, and the profits it brings start the next round.' },
      { fig: { type: 'line', title: 'An invented industry’s combined ratio through one cycle', x: 'Year', y: 'Claims and expenses as % of premiums', yMin: 90, series: [{ name: 'Combined ratio', pts: [[1, 96], [2, 99], [3, 103], [4, 107], [5, 102], [6, 97], [7, 93], [8, 95], [9, 98]] }], marks: [{ x: 4, y: 107, label: 'Soft market losses' }, { x: 7, y: 93, label: 'Hard market profits' }], note: 'Above 100, insurers lose money on underwriting. Heavy losses in year 4 drive capital out and prices up.' } },
      { p: 'Two forces drive the cycle. Large events, such as storms, destroy capital suddenly. And claims costs are uncertain when the price is set, so optimism lasts for years before the true cost is known. A good insurer refuses business in a soft market even though its sales fall.' },
      { trap: 'Fast premium growth in a soft market is a warning, not a success. The easiest way to sell insurance is to charge too little for it.' },
      { key: 'P&C insurers earn from underwriting and from investing the float; prices move in a cycle from soft (cheap, unprofitable) to hard (dear, profitable).' }
    ] },

    { id: 'pc-ratios', h: 'Property and casualty profitability: loss, expense and combined ratios', los: [5], blocks: [
      { p: 'Three ratios carry most of the analysis. The **loss ratio** shows how well the insurer selects and prices risks. The **expense ratio** shows how efficiently it sells and runs policies. Together they make the **combined ratio**, the share of premium used up before any investment income.' },
      { formula: 'Loss ratio = (Losses incurred + Loss adjustment expenses) ÷ Net premiums earned', name: 'Loss and loss adjustment expense ratio', where: 'Losses belong with the cover provided, so the denominator is premiums earned. Lower is better.' },
      { formula: 'Expense ratio = Underwriting expenses ÷ Net premiums written', name: 'Underwriting expense ratio', where: 'Commissions and selling costs arise when policies are sold, so the denominator is premiums written. Lower is better.' },
      { formula: 'Combined ratio = Loss ratio + Expense ratio', name: 'Combined ratio', where: 'Below 100% suggests an underwriting profit; above 100%, an underwriting loss.' },
      { formula: 'Dividend ratio = Dividends to policyholders ÷ Net premiums earned; Combined ratio after dividends = Combined ratio + Dividend ratio', name: 'Policyholder dividends', where: 'Some insurers return part of the premium to policyholders after a good year. It is a cost of business, not a payment to shareholders.' },
      { p: 'Our example is **Fenwold Insurance**, an invented insurer of cars, homes and small businesses.' },
      { table: { caption: 'Fenwold Insurance, 2026 ($ million)', head: ['Item', 'Amount'], rows: [
        ['Gross premiums written', '2,650'],
        ['Less: ceded to reinsurers', '(250)'],
        ['Net premiums written', '2,400'],
        ['Less: increase in unearned premium reserve', '(150)'],
        ['**Net premiums earned**', '**2,250**'],
        ['Losses incurred', '1,395'],
        ['Loss adjustment expenses', '180'],
        ['Underwriting expenses', '696'],
        ['Dividends to policyholders', '27'],
        ['Investment income', '210'],
        ['Realised investment gains', '40']
      ] } },
      { worked: { title: 'Worked example: Fenwold’s underwriting ratios', setup: 'Use the table, and watch the denominators.',
        steps: [
          'Loss ratio: `(1,395 + 180) ÷ 2,250 = 1,575 ÷ 2,250 = **70.0%**`',
          'Expense ratio: `696 ÷ 2,400 = **29.0%**`',
          'Combined ratio: `70.0% + 29.0% = **99.0%**`',
          'Dividend ratio: `27 ÷ 2,250 = 1.2%`',
          'Combined ratio after dividends: `99.0% + 1.2% = **100.2%**`'
        ],
        answer: 'Before policyholder dividends Fenwold keeps 1 cent of each dollar of premium. After them, underwriting makes a small loss, so all profit must come from investments.' } },
      { worked: { title: 'Worked example: Fenwold’s profit for the year', setup: 'Charge all underwriting expenses in the year they arise. Tax is 25% and average equity is 1,560.',
        steps: [
          'Underwriting result: `2,250 − 1,575 − 696 − 27 = −48`',
          'Add investment income and gains: `−48 + 210 + 40 = 202`',
          'After tax: `202 × (1 − 0.25) = 151.5`',
          'Return on equity: `151.5 ÷ 1,560 = **9.7%**`'
        ],
        answer: 'Fenwold loses 48 on underwriting and earns 250 on investments. It is a modestly profitable company that depends on its portfolio.' } },
      { p: 'You may notice something odd. The combined ratio of 99.0% hints at a small underwriting profit, but 2,250 of premium less 1,575 and 696 is a loss of 21. There is no error. The two ratios have different denominators, and written premiums exceed earned premiums because Fenwold is growing. It has paid selling costs now on cover it will earn next year. Measured against earned premium, its expense ratio would be `696 ÷ 2,250 = 30.9%` and its combined ratio 100.9%.' },
      { h3: 'Reading the parts' },
      { p: 'The split matters as much as the total. Insurers that sell through agents pay more commission and have a higher expense ratio. **Direct writers**, who sell online or through their own staff, spend less per policy but carry fixed costs. A low expense ratio lets an insurer accept a higher loss ratio, which means it can charge lower prices and still profit.' },
      { trap: 'Losses go over premiums **earned**. Expenses go over premiums **written**. Using one denominator for both is the most common slip in this topic. If a question defines the expense ratio on earned premiums, follow the question.' },
      { p: 'One caution on names. These ratios come from the traditional reporting of premiums. Under the current IFRS standard for insurance contracts, the income statement shows insurance revenue and insurance service expenses instead, and companies publish combined ratios on that basis. Compare two insurers only when the definitions match.' },
      { key: 'Combined ratio = (losses + adjustment expenses) ÷ earned premiums + underwriting expenses ÷ written premiums; above 100%, profit has to come from investments.' }
    ] },

    { id: 'pc-reserves', h: 'Loss reserves: the estimate that decides everything', los: [5], blocks: [
      { p: 'A manufacturer knows its costs when it sells. An insurer finds out later. For a car dent, “later” is a few months. For a claim about a faulty medical device it may be fifteen years. In between, the cost sits on the balance sheet as an estimate: the **loss reserve**. Set it too low and today’s profit is overstated; the bill arrives in some future year.' },
      { formula: 'Closing reserve = Opening reserve + Losses incurred − Losses paid', name: 'The loss reserve roll forward', vars: [['Losses incurred', 'the expense for the year: this year’s claims plus or minus changes to earlier estimates']], where: 'Amounts here include loss adjustment expenses.' },
      { worked: { title: 'Worked example: Fenwold’s reserve movement', setup: 'Reserves opened at 3,400. Claims from accidents in 2026 were estimated at 1,665. Estimates for earlier years were cut by 90. Payments were 1,500.',
        steps: [
          'Losses incurred: `1,665 − 90 = 1,575`, the figure used in the loss ratio',
          'Closing reserve: `3,400 + 1,575 − 1,500 = **3,475**`',
          'Loss ratio for this year’s accidents only: `1,665 ÷ 2,250 = **74.0%**`',
          'Help from earlier years: `90 ÷ 2,250 = 4.0` points'
        ],
        answer: 'The reported loss ratio of 70.0% includes 4 points of good news about the past. Business written now runs at 74.0%, so the combined ratio on current business is `74.0% + 29.0% = 103.0%`.' } },
      { p: 'A change in earlier estimates is called **reserve development**. When estimates fall, development is **favourable** and adds to profit. When they rise, it is **adverse** and reduces profit. One year of either proves little. A pattern tells you about management.' },
      { table: { caption: 'Reserves held at the end of 2022, re-estimated each year ($ million)', head: ['Estimate made at the end of', 'Fenwold', 'Quarrendon'], rows: [
        ['2022 (original)', '3,050', '1,800'],
        ['2023', '2,990', '1,860'],
        ['2024', '2,960', '1,935'],
        ['2025', '2,945', '1,990'],
        ['2026', '2,940', '2,030'],
        ['Change from original', '−3.6%', '+12.8%']
      ] } },
      { p: 'Fenwold starts cautious and trims its estimate each year. **Quarrendon**, an invented rival, starts too low and has to add more every year. Its profits in 2022 were too high, and its managers either misjudge claims or prefer not to say.' },
      { worked: { title: 'Worked example: what Quarrendon’s habit is worth', setup: 'Quarrendon reports a combined ratio of 95.0% on net premiums earned of 1,150. Its current reserves are 2,200. Assume they are short by the same 12.8%.',
        steps: [
          'Likely shortfall: `2,200 × 12.8% = 281.6`',
          'As a share of a year’s premiums: `281.6 ÷ 1,150 = 24.5` points'
        ],
        answer: 'Quarrendon’s reported ratio beats Fenwold’s, 95.0% against 99.0%. But if its history repeats, it owes about a quarter of a year’s premiums that it has not yet recorded.' } },
      { h3: 'Short tail and long tail' },
      { p: 'The time between an accident and the final payment is the **tail**. Motor damage and home insurance have short tails, so errors surface within a year or two. Liability, medical and workers’ compensation insurance have long tails, with room for errors to build for years. The longer the tail, the more doubt you should attach to the reserve and to the profit.' },
      { trap: 'Favourable development raises this year’s profit but is not repeatable. Take it out to see the current accident year. But do not call it manipulation automatically: a cautious insurer produces it every year.' },
      { key: 'Losses incurred include changes to old estimates; strip out reserve development to see current pricing, and read years of development to judge whether management reserves honestly.' }
    ] },

    { id: 'pc-investments-capital', h: 'Property and casualty: investments, reinsurance, liquidity and capital', los: [5], blocks: [
      { h3: 'Investments' },
      { p: 'A P&C insurer takes big risks when it underwrites, so it should not take big risks when it invests. Claims may arrive all at once after a storm. The typical portfolio is therefore mostly high-quality bonds of short to medium maturity, with a limited amount of shares and property. The analyst checks credit quality, concentration by issuer and industry, maturity, and how much is illiquid.' },
      { p: 'Fenwold earned 210 on average invested assets of 5,000, a yield of `210 ÷ 5,000 = 4.2%`. Look at realised gains separately, since the timing of sales is a choice. Look at unrealised gains and losses in equity too, because they are part of the total return.' },
      { h3: 'Reinsurance' },
      { p: 'Insurers buy insurance of their own. Fenwold passed on, or ceded, `250 ÷ 2,650 = 9.4%` of its gross premiums. Reinsurance caps the damage from one event. It also creates a new exposure, because the reinsurer must be able to pay, perhaps in the same week that every other insurer is claiming.' },
      { worked: { title: 'Worked example: one bad storm', setup: 'A storm costs Fenwold 600 in claims. Its reinsurance pays up to 400 of losses above the first 100. Year-end equity is 1,600.',
        steps: [
          'Fenwold pays the first 100',
          'The reinsurer pays the next 400, which covers losses from 100 to 500',
          'Fenwold pays the rest: `600 − 500 = 100`',
          'Net cost: `100 + 100 = 200`, or `200 ÷ 1,600 = **12.5%**` of equity before tax'
        ],
        answer: 'Without reinsurance the cost would be 37.5% of equity. Note that cover has a ceiling: every dollar above 500 falls on Fenwold.' } },
      { h3: 'Liquidity' },
      { p: 'Because the timing of claims is uncertain, liquidity is essential. Compare cash and readily sold securities with obligations to policyholders, and use the fair value levels to judge how ready “readily” is. Fenwold holds 3,900 of cash and listed high-grade bonds. Its loss reserves are 3,475 and its unearned premiums are 1,250.' },
      { worked: { title: 'Worked example: Fenwold’s liquid cover', setup: 'Compare liquid investments with obligations to policyholders.',
        steps: [
          'Obligations: `3,475 + 1,250 = 4,725`',
          'Cover: `3,900 ÷ 4,725 = **82.5%**`'
        ],
        answer: 'Reserves are paid out over several years while new premiums keep arriving, so 82.5% in liquid form is comfortable. The remaining investments and next year’s cash flow add to it.' } },
      { h3: 'Capital' },
      { p: 'Capital absorbs the surprise that reserves did not foresee. A traditional yardstick is premiums compared with equity, which US regulators call policyholders’ surplus. More premium per unit of equity means more risk on a thinner base.' },
      { formula: 'Premium leverage = Net premiums written ÷ Equity', name: 'Net premiums to surplus', where: 'A traditional American rule of thumb regards more than 3 times as a sign of too little capital.' },
      { worked: { title: 'Worked example: Fenwold’s two kinds of leverage', setup: 'Net premiums written are 2,400, loss reserves 3,475 and year-end equity 1,600.',
        steps: [
          'Premium leverage: `2,400 ÷ 1,600 = **1.5**` times',
          'If reserves proved 5% too low: `3,475 × 5% = 173.8`',
          'Share of equity lost before tax: `173.8 ÷ 1,600 = 10.9%`'
        ],
        answer: 'Premium leverage is moderate. The reserve test is a reminder that a small error in a large estimate costs more than a year’s profit of 151.5.' } },
      { p: 'Modern rules go beyond one ratio. **Risk-based capital** systems compare available capital with a required amount built from underwriting, credit, market and other risks. The United States and the European Union (under Solvency II) each have their own version. International supervisors have worked towards a common capital standard for large global insurers, but there is still no worldwide rule applied as uniformly as Basel III is for banks.' },
      { trap: 'Do not compare a P&C insurer’s capital with an L&H insurer’s using premiums to equity. The ratio suits short policies, where one year’s premium measures the risk taken.' },
      { key: 'A sound P&C insurer pairs risky underwriting with safe, liquid investments, buys reinsurance for large events, and holds enough equity to survive a mistake in reserves.' }
    ] },

    { id: 'life-earnings', h: 'Life and health insurers: revenue, benefits and profit', los: [5], blocks: [
      { p: 'A life insurer’s promises run for decades. Some policies protect against dying early. Some, such as **annuities**, protect against living long and running out of money. Many are really savings accounts with insurance attached. Health policies pay medical bills or replace lost wages. Each product earns money in a different way, so the analysis starts with the mix.' },
      { table: { caption: 'What the insurer sells and who bears the investment risk', head: ['Product', 'How the insurer earns', 'Who bears investment risk'], rows: [
        ['Traditional life cover', 'Premiums and investment returns exceed benefits and costs', 'Insurer'],
        ['Fixed annuity or savings policy', 'Earns more on investments than it credits to the customer', 'Insurer'],
        ['Variable or unit-linked policy', 'Charges a fee on the customer’s fund', 'Customer, unless returns are guaranteed'],
        ['Health and disability', 'Premiums exceed claims and costs', 'Little investment risk']
      ] } },
      { p: 'Our example is **Brightmoor Life**, also invented. Premiums for savings products are treated as **deposits**, not as revenue, because most of the money belongs to the customer. Only the fees and the investment income appear in the income statement.' },
      { table: { caption: 'Brightmoor Life: income statement ($ million)', head: ['', '2025', '2026', '2026 mix'], rows: [
        ['Premiums', '3,350', '3,200', '50.8%'],
        ['Fees on policies', '640', '900', '14.3%'],
        ['Net investment income', '2,050', '2,100', '33.3%'],
        ['Realised gains (losses)', '(40)', '100', '1.6%'],
        ['**Total revenue**', '**6,000**', '**6,300**', '**100.0%**'],
        ['Benefits to policyholders', '(3,560)', '(3,650)', ''],
        ['Interest credited to customers’ accounts', '(910)', '(900)', ''],
        ['Commissions and other expenses', '(800)', '(820)', ''],
        ['Amortisation of acquisition costs', '(250)', '(230)', ''],
        ['**Profit before tax**', '**480**', '**700**', ''],
        ['Net income, after tax at 25%', '360', '525', '']
      ] } },
      { h3: 'Three questions about the revenue' },
      { list: [
        '**Is it diversified?** Several products and regions are safer than one.',
        '**Is it shifting?** Fees grew from 10.7% to 14.3% of revenue. Fee income is steadier for the insurer because customers carry the market risk.',
        '**Is it repeatable?** Realised gains swung from a loss of 40 to a gain of 100. That swing of 140 explains most of the 220 rise in pre-tax profit.'
      ] },
      { h3: 'Benefits, expenses and margins' },
      { p: 'Since deposits are not in revenue, the usual ratios divide by **net premiums written and deposits**, the total money customers paid in. Brightmoor took in 2,800 of deposits in 2026 on top of its 3,200 of premiums.' },
      { formula: 'Benefits ratio = Benefits to policyholders ÷ (Net premiums written + Deposits); Life expense ratio = Commissions and expenses ÷ (Net premiums written + Deposits)', name: 'Life insurer cost ratios' },
      { worked: { title: 'Worked example: Brightmoor’s ratios for 2026', setup: 'Average total assets are 58,000 and average equity is 5,250.',
        steps: [
          'Customer money received: `3,200 + 2,800 = 6,000`',
          'Benefits ratio: `3,650 ÷ 6,000 = **60.8%**`',
          'Life expense ratio: `820 ÷ 6,000 = **13.7%**`',
          'Return on assets: `525 ÷ 58,000 = 0.91%`',
          'Return on equity: `525 ÷ 5,250 = **10.0%**`',
          'Pre-tax margin: `700 ÷ 6,300 = 11.1%`'
        ],
        answer: 'Compare these over time and with insurers that sell similar products. A company selling annuities and one selling health cover will have very different ratios for perfectly good reasons.' } },
      { p: 'For health business, one more ratio is standard: the **medical loss ratio**, which is claims divided by premiums earned. If a health unit pays claims of 850 on premiums of 1,000, its ratio is 85%, leaving 15% for administration and profit. Some countries set a minimum, so that customers get enough back.' },
      { h3: 'The estimates to question' },
      { list: [
        '**Benefit liabilities** depend on assumed death and illness rates, investment returns and the share of customers who cancel. Optimistic assumptions lower the liability and raise profit now.',
        '**Deferred acquisition costs.** Commissions paid to win a long policy are held as an asset and spread over its life. Spreading them over a longer life lowers the expense now. If customers leave early, the asset has to be written down.',
        '**Accounting regime.** Under the current IFRS standard, expected profit on a group of contracts is held as a liability, the **contractual service margin**, and released as service is given. US GAAP differs, so compare insurers across the two with care.'
      ] },
      { trap: 'Growth in deposits does not show up in revenue. An insurer can be growing quickly in savings products while its premium line falls, as Brightmoor’s did.' },
      { key: 'Analyse a life insurer by its product mix, relate benefits and expenses to premiums plus deposits, and question the assumptions behind liabilities and deferred acquisition costs.' }
    ] },

    { id: 'life-risk', h: 'Life insurers: interest rates, surrender, liquidity and capital', los: [5], blocks: [
      { p: 'A bank borrows short and lends long. A life insurer has the opposite problem. Its promises are so long that it can struggle to find assets that last as long. That makes interest rates its most important risk, and both directions can hurt.' },
      { h3: 'When rates fall: the squeezed spread' },
      { p: 'On savings products, the insurer lives on the **investment spread**: the yield it earns less the rate it credits to customers. Many policies guarantee a minimum rate. When market yields fall, maturing bonds are replaced by lower-yielding ones, but the guarantee stays.' },
      { worked: { title: 'Worked example: Brightmoor’s spread', setup: 'Average investments are 50,000 and average customer account balances are 30,000. In a lasting low-rate world, yields would fall to 3.2% and the credited rate could not go below the guaranteed 2.5%.',
        steps: [
          'Yield now: `2,100 ÷ 50,000 = 4.2%`',
          'Credited rate now: `900 ÷ 30,000 = 3.0%`',
          'Spread now: `4.2% − 3.0% = 1.2%`',
          'Spread in the low-rate world: `3.2% − 2.5% = **0.7%**`',
          'Lost on customer balances: `(1.2% − 0.7%) × 30,000 = 150` a year'
        ],
        answer: 'The guarantee costs 150 a year, or 21% of current pre-tax profit, without any claim going up.' } },
      { h3: 'The balance sheet view: the duration gap' },
      { worked: { title: 'Worked example: rates fall by 1%', setup: 'Brightmoor’s investments of 50,000 have a duration of 7.0. Its policy liabilities of 45,000 have a duration of 9.0. Year-end equity is 5,400.',
        steps: [
          'Investments rise by `7.0 × 1% × 50,000 = 3,500`',
          'Liabilities rise by `9.0 × 1% × 45,000 = 4,050`',
          'Change in economic value: `3,500 − 4,050 = **−550**`, or `550 ÷ 5,400 = 10.2%` of equity'
        ],
        answer: 'Compare this with Harbourline. The bank’s assets were longer than its liabilities, so rising rates hurt. The life insurer’s liabilities are longer, so falling rates hurt.' } },
      { p: 'Managers close the gap by buying longer bonds or using swaps. When you see a life insurer with large holdings of long bonds, private loans and property, matching is the reason, along with the extra yield for giving up liquidity.' },
      { h3: 'When rates rise: surrender' },
      { p: 'So rising rates should be good news. They are, unless customers leave. A **surrender** is a customer cancelling a savings policy and taking the cash value. If banks suddenly offer 6% and the policy pays 3%, many will go. The insurer must then sell bonds just after their prices have fallen. **Surrender charges** slow this down. Policies whose charges have expired are the ones to watch.' },
      { h3: 'Liquidity' },
      { p: 'Analysts compare what the insurer could raise with what customers could demand. Each asset is cut by a haircut that reflects how hard it is to sell, and each liability is multiplied by the share that might be withdrawn. Both are done for normal and for stressed conditions.' },
      { formula: 'Liquidity ratio = Adjusted investment assets ÷ Adjusted obligations', name: 'Life insurer liquidity ratio', where: 'Assets are adjusted for haircuts, obligations for likely surrenders. Above 1 means the insurer could pay everyone expected to leave.' },
      { table: { caption: 'Brightmoor’s liquidity, normal and stressed ($ million)', head: ['', 'Balance', 'Normal factor', 'Stress factor', 'Normal', 'Stress'], rows: [
        ['Cash and short-term', '2,500', '100%', '100%', '2,500', '2,500'],
        ['Government bonds', '14,000', '98%', '95%', '13,720', '13,300'],
        ['Listed corporate bonds', '22,000', '95%', '80%', '20,900', '17,600'],
        ['Private loans and property', '9,500', '50%', '20%', '4,750', '1,900'],
        ['Shares', '2,000', '80%', '50%', '1,600', '1,000'],
        ['**Adjusted assets**', '50,000', '', '', '**43,470**', '**36,300**'],
        ['Cannot be surrendered', '15,000', '0%', '0%', '0', '0'],
        ['Surrender with a charge', '12,000', '25%', '50%', '3,000', '6,000'],
        ['Surrender with no charge', '18,000', '50%', '100%', '9,000', '18,000'],
        ['**Adjusted obligations**', '45,000', '', '', '**12,000**', '**24,000**']
      ] } },
      { worked: { title: 'Worked example: Brightmoor’s liquidity ratios', setup: 'Divide the adjusted totals.',
        steps: [
          'Normal: `43,470 ÷ 12,000 = **3.62**` times',
          'Stress: `36,300 ÷ 24,000 = **1.51**` times'
        ],
        answer: 'Even if every customer who can leave for free does so, Brightmoor could pay. The ratio more than halves in stress, mostly because obligations double.' } },
      { h3: 'Capital' },
      { p: 'Life insurers hold capital against several risks at once: investments losing value, wrong assumptions on lives and illness, interest rate mismatch, and general business failure. Regulators build a required amount from these and compare it with what is available. Brightmoor has available capital of 5,400 against a requirement of 1,800, a ratio of `5,400 ÷ 1,800 = 300%`. Compare such ratios only under the same regime, because each defines the requirement differently.' },
      { p: 'Judge the trend, the quality of the capital, and what a rate shock would do to it. Brightmoor’s loss of 550 from a 1% fall in rates would take the ratio to about `(5,400 − 550) ÷ 1,800 = 269%` if the whole loss counted.' },
      { table: { caption: 'What to check first', head: ['', 'Bank', 'P&C insurer', 'L&H insurer'], rows: [
        ['Core profit measure', 'Net interest margin', 'Combined ratio', 'Investment spread and benefits ratio'],
        ['Key estimate', 'Loan loss allowance', 'Loss reserves', 'Policy liabilities and acquisition costs'],
        ['Sudden cash need', 'Depositors run', 'A catastrophe', 'Customers surrender'],
        ['Rate move that hurts value most', 'Usually up', 'Up, moderately', 'Usually down'],
        ['Capital yardstick', 'CET1 ÷ RWA', 'Premiums to equity, risk-based ratio', 'Risk-based ratio']
      ] } },
      { trap: 'Falling rates raise the value of an insurer’s bonds, but that is not a gain if its liabilities are longer. Always look at both sides before you call a rate move good or bad.' },
      { key: 'Life insurers suffer when rates fall because guarantees and long liabilities bite, and can suffer when rates jump because customers surrender; test both against liquidity and capital.' }
    ] }
  ],
  recap: [
    'Financial institutions are systemically important, heavily regulated and highly leveraged, and their assets are mostly financial.',
    'The Basel Committee sets standards; national regulators turn them into law and enforce them.',
    'CET1 is common equity less goodwill, intangibles and certain deferred tax assets; it must be at least 4.5% of risk-weighted assets, or 7.0% with the conservation buffer.',
    'The LCR compares high-quality liquid assets with 30 days of stressed net outflows; the NSFR compares stable funding available with stable funding required over a year. Both must be at least 100%.',
    'CAMELS rates capital, asset quality, management, earnings, liquidity and sensitivity from 1 (best) to 5 (worst), with weights chosen by the analyst.',
    'Rising nonperforming loans with falling provisions and charge-offs suggest that losses are being delayed.',
    'Losses on held-to-maturity bonds appear only in the notes and become real if the bank has to sell.',
    'Strip out trading swings, securities gains and changes in provisions before you call bank earnings growth real.',
    'Rate risk has an income view (the repricing gap) and a value view (the duration gap); VaR covers only the trading book.',
    'Government support, mission, culture, competition, off-balance-sheet items, segments and currency exposure all lie outside CAMELS.',
    'A P&C insurer’s combined ratio is losses over earned premiums plus expenses over written premiums; above 100% it loses money on underwriting.',
    'Reserve development shows whether an insurer’s past profits were honest; remove it to see how current business is priced.',
    'A life insurer’s ratios use premiums plus deposits, and its main risks are interest rates, guarantees and surrenders.'
  ],
  formulas: [
    ['Return on equity and leverage', 'ROE = ROA × (Average total assets ÷ Average equity)'],
    ['Allowance roll forward', 'Closing allowance = Opening allowance + Provision − Net charge offs'],
    ['Risk-weighted assets', 'RWA = Σ Exposure_i × Risk weight_i + Market risk amount + Operational risk amount'],
    ['CET1 ratio', 'CET1 ratio = CET1 capital ÷ RWA'],
    ['Tier 1 ratio', 'Tier 1 ratio = (CET1 + AT1) ÷ RWA'],
    ['Total capital ratio', 'Total capital ratio = (CET1 + AT1 + Tier 2) ÷ RWA'],
    ['Leverage ratio', 'Leverage ratio = Tier 1 capital ÷ Total exposure'],
    ['Liquidity coverage ratio', 'LCR = HQLA ÷ Net cash outflows'],
    ['Net cash outflows', 'Net cash outflows = Outflows − min(Inflows, 75% × Outflows)'],
    ['Net stable funding ratio', 'NSFR = ASF ÷ RSF'],
    ['Expected credit loss', 'Expected loss = PD × LGD × EAD'],
    ['Net interest margin', 'NIM = Net interest income ÷ Average interest earning assets'],
    ['Cost to income ratio', 'Cost to income ratio = Operating expenses ÷ Total revenue'],
    ['Income effect of a rate change', 'ΔNII ≈ (RSA − RSL) × Δr'],
    ['Value effect of a rate change', 'ΔEVE ≈ −(D_A × A − D_L × L) × Δr'],
    ['Net premiums earned', 'Net premiums earned = Net premiums written − Increase in unearned premium reserve'],
    ['Loss ratio', 'Loss ratio = (Losses incurred + Loss adjustment expenses) ÷ Net premiums earned'],
    ['Expense ratio', 'Expense ratio = Underwriting expenses ÷ Net premiums written'],
    ['Combined ratio', 'Combined ratio = Loss ratio + Expense ratio'],
    ['Combined ratio after dividends', 'Combined ratio after dividends = Combined ratio + Dividends to policyholders ÷ Net premiums earned'],
    ['Loss reserve roll forward', 'Closing reserve = Opening reserve + Losses incurred − Losses paid'],
    ['Premium leverage', 'Premium leverage = Net premiums written ÷ Equity'],
    ['Benefits ratio (life)', 'Benefits ratio = Benefits to policyholders ÷ (Net premiums written + Deposits)'],
    ['Life expense ratio', 'Life expense ratio = Commissions and expenses ÷ (Net premiums written + Deposits)'],
    ['Liquidity ratio (life)', 'Liquidity ratio = Adjusted investment assets ÷ Adjusted obligations']
  ],
  glossary: [
    ['Systemic risk', 'The risk that failure in one part of the financial system spreads and harms the wider economy.'],
    ['Common equity Tier 1 (CET1)', 'The highest quality of bank capital: common equity less goodwill, intangibles and certain deferred tax assets.'],
    ['Additional Tier 1', 'Perpetual instruments that absorb losses while a bank is still operating, ranking above common shares.'],
    ['Tier 2 capital', 'Subordinated debt and limited general allowances that absorb losses when a bank fails.'],
    ['Risk-weighted assets', 'Exposures multiplied by weights for their risk, plus amounts for market and operational risk.'],
    ['High-quality liquid assets', 'Unpledged assets that can be sold quickly at little loss, after haircuts.'],
    ['Run-off rate', 'The share of a funding source assumed to leave within 30 days of stress.'],
    ['Available stable funding', 'Funding weighted by the share expected to remain for a year.'],
    ['CAMELS', 'A six-part rating of a bank: capital, asset quality, management, earnings, liquidity and sensitivity.'],
    ['Allowance for loan losses', 'A contra asset holding management’s estimate of loans that will not be repaid.'],
    ['Provision for loan losses', 'The yearly expense that adds to the allowance.'],
    ['Net charge-offs', 'Loans written off less recoveries on earlier write-offs.'],
    ['Nonperforming loan', 'A loan whose borrower has stopped paying as agreed or is not expected to repay in full.'],
    ['Level 3 asset', 'An asset valued with the holder’s own assumptions because no market input is available.'],
    ['Net interest margin', 'Net interest income divided by average interest-earning assets.'],
    ['Economic value of equity', 'The present value of a bank’s assets less that of its liabilities.'],
    ['Value at risk', 'The loss that should not be exceeded over a set period at a set confidence level.'],
    ['Bail-in', 'Rules that make shareholders and bondholders absorb a failing bank’s losses before taxpayers do.'],
    ['Combined ratio', 'A P&C insurer’s loss ratio plus its expense ratio.'],
    ['Soft and hard markets', 'Phases of the P&C cycle: prices are low and profits poor in a soft market, and the reverse in a hard one.'],
    ['Reserve development', 'The change over time in the estimated cost of claims from earlier years.'],
    ['Reinsurance', 'Insurance that insurers buy to pass on part of their own risk.'],
    ['Float', 'Premiums held and invested by an insurer until claims are paid.'],
    ['Surrender', 'The cancelling of a savings or life policy by a customer who takes its cash value.'],
    ['Deferred acquisition costs', 'Costs of selling insurance policies, held as an asset and expensed over the life of the policies.']
  ],
  checks: [
    ['3/7*100', '43'], ['1.0*12', '12.0'],
    ['7200+4000+3000+800+12000+6000+62000-930+900+230+1800', '97,000'], ['6400+3600+4200+1000+10500+8500+70000-980+900+280+1900', '106,300'],
    ['48000+20000+7000+700+10500+1500+1500+600+7200', '97,000'], ['49500+24000+10200+900+10800+1500+1480+600+7320', '106,300'],
    ['69020/106300*100', '65'], ['(70/62-1)*100', '12.9'], ['(49.5/48-1)*100', '3.1'], ['(10.2/7-1)*100', '45.7'], ['(732/720-1)*100', '1.7'], ['3200/9300*100', '34.4'],
    ['106300/7920', '13.4'], ['0.01*106300/7920*100', '13.4'], ['7920/106300*100', '7.5'],
    ['4290-2046', '2,244'], ['4590-2294', '2,296'], ['2244+620+140+40', '3,044'], ['2296+640+290+90', '3,316'], ['3044-210-1790', '1,044'], ['3316-170-1930', '1,216'], ['1044*0.75', '783'], ['1216*0.75', '912'], ['912-36', '876'], ['783-36', '747'], ['930+170-120', '980'], ['(912/783-1)*100', '16.5'],
    ['3600*0.2+4000*0.2+3000+34000*0.35+28520+6500*1.5+1900+1000*0.5+12000*0.4', '61,890'], ['3600*0.2+4000*0.2+3000+34000*0.35+28520+6500*1.5+1900+500+4800+2610+6500', '71,000'], ['34000+28520+6500', '69,020'], ['71000/106300*100', '66.8'], ['62000/97000*100', '63.9'],
    ['9750/71000*100', '14'], ['11900/71000*100', '17'], ['34000/106300*100', '32'],
    ['7320-900-280', '6,140'], ['7200-900-230', '6,070'], ['(7320-900-280)/71000*100', '8.65'], ['(7320-900-280+600)/71000*100', '9.49'], ['(7320-900-280+600+1500)/71000*100', '11.61'], ['6140-0.07*71000', '1,170'],
    ['6070/62000*100', '9.79'], ['6670/62000*100', '10.76'], ['8170/62000*100', '13.18'], ['106300-1180+900+4800', '110,820'], ['6740/110820*100', '6.08'],
    ['6400+7000+4000*0.85+3000*0.5', '18,300'], ['4900/18300*100', '26.8'], ['1500/18300*100', '8.2'],
    ['35000*0.05+14500*0.1+10000*0.25+10000*0.4+4000+3200+12000*0.1', '18,100'], ['0.75*18100', '13,575'], ['18300/(18100-4100)*100', '130.7'], ['18300/(18100-3800-4100)*100', '179.4'], ['4000/18100*100', '22'],
    ['7920+1500+9000+35000*0.95+14500*0.9+20000*0.5', '74,720'], ['12000*0.05+4000*0.15+3600*0.15+3000*0.5+14000*0.5+34000*0.65+21020*0.85+4200*0.85+3180+12000*0.05', '57,557'], ['14000+34000+21020', '69,020'], ['100+1900+900+280', '3,180'],
    ['74720/57557*100', '129.8'], ['74720-57557', '17,163'], ['46300/74720*100', '62'], ['57557/74720*100', '77'],
    ['570/876*100', '65.1'], ['6070+876-570-186-50', '6,140'], ['(6140/6070-1)*100', '1.2'], ['(71/62-1)*100', '14.5'], ['6140/62000*100', '9.90'], ['607000/62000-614000/71000', '1.14'], ['(106300/97000-1)*100', '9.6'],
    ['600*0.75', '450'], ['(6140-450)/71000*100', '8.01'], ['(6140-5690)/71000*100', '0.6'], ['4200+1000+10500', '15,700'], ['1400/15700*100', '8.9'], ['632/15800*100', '4.0'], ['1400/6140*100', '22.8'], ['140/6140*100', '2.3'],
    ['200*0.02*0.4', '1.6'], ['200*0.09*0.4', '7.2'], ['200*(0.09-0.02)*0.4', '5.6'], ['620/62000*100', '1.00'], ['980/70000*100', '1.40'], ['130/60000*100', '0.22'], ['120/66000*100', '0.18'], ['930/130', '7.15'], ['980/120', '8.17'], ['210/130', '1.62'], ['170/120', '1.42'], ['(980/620-1)*100', '58'],
    ['1.5*980', '1,470'], ['1216-490', '726'], ['490/1216*100', '40.3'], ['490*0.75', '367.5'], ['(6140-367.5)/71000*100', '8.13'], ['3500/7950*100', '44'],
    ['7200+4000+12000+6000+62000', '91,200'], ['6400+3600+10500+8500+70000', '99,000'], ['2296/95100*100', '2.41'], ['2244/88000*100', '2.55'], ['4590/95100*100', '4.83'], ['68000+7000+10500+1500', '87,000'], ['73500+10200+10800+1500', '96,000'], ['2294/91500*100', '2.51'], ['459000/95100-229400/91500', '2.32'], ['(95100/88000-1)*100', '8.1'], ['(2296/2244-1)*100', '2.3'],
    ['(97000+106300)/2', '101,650'], ['912/101650*100', '0.90'], ['876/7260*100', '12.1'], ['1930/3316*100', '58.2'], ['1790/3044*100', '58.8'],
    ['2244/3044*100', '73.7'], ['2296/3316*100', '69.2'], ['620/3044*100', '20.4'], ['640/3316*100', '19.3'], ['140/3044*100', '4.6'], ['290/3316*100', '8.7'], ['40/3044*100', '1.3'], ['90/3316*100', '2.7'],
    ['1216-90-150-40', '936'], ['(936/1004-1)*100', '−6.8'],
    ['62000/68000*100', '91.2'], ['70000/73500*100', '95.2'], ['9200/97000*100', '9.5'], ['14200/106300*100', '13.4'], ['21000+19000+66300', '106,300'], ['58000+22000+18380', '98,380'], ['66300-18380', '47,920'], ['47920-40000', '7,920'],
    ['(48000-56000)*0.01', '−80'], ['80/2296*100', '3.5'], ['-(2.4*106300-1.4*98380)*0.01', '−1,174'], ['(2.4*106300-1.4*98380)*0.01/6740*100', '17.4'], ['14+9+6+4+2-12', '23'], ['8+4+4+3+1-7', '13'], ['(23/13-1)*100', '76.9'], ['23/6140*100', '0.37'], ['23*Math.sqrt(10)', '72.7'],
    ['0.25*3+0.25*4+0.15*4+0.15*3+0.1*2+0.1*4', '3.40'], ['0.25*1+0.25*2+0.15*2+0.15*2+0.1*2+0.1*2', '1.75'], ['0.124*71000', '8,804'], ['0.124*71000-6140', '2,664'], ['2664*0.044*0.75', '87.9'], ['(876+2664*0.044*0.75)/(7260+2664)*100', '9.7'], ['6140-367.5-450', '5,322.5'], ['5322.5/71000*100', '7.50'],
    ['12000*0.3', '3,600'], ['18300-3600', '14,700'], ['3600/18300*100', '19.7'],
    ['2650-250-150', '2,250'], ['(1395+180)/2250*100', '70.0'], ['696/2400*100', '29.0'], ['27/2250*100', '1.2'], ['157500/2250+69600/2400+2700/2250', '100.2'], ['2250-1575-696-27', '−48'], ['(-48+250)*0.75', '151.5'], ['151.5/1560*100', '9.7'], ['696/2250*100', '30.9'], ['(1575+696)/2250*100', '100.9'],
    ['1665-90', '1,575'], ['3400+1575-1500', '3,475'], ['1665/2250*100', '74.0'], ['90/2250*100', '4.0'], ['166500/2250+29', '103.0'], ['(2940/3050-1)*100', '−3.6'], ['(2030/1800-1)*100', '12.8'], ['2200*0.128', '281.6'], ['2200*0.128/1150*100', '24.5'],
    ['210/5000*100', '4.2'], ['250/2650*100', '9.4'], ['200/1600*100', '12.5'], ['600/1600*100', '37.5'], ['3900/4725*100', '82.5'], ['2400/1600', '1.5'], ['3475*0.05', '173.8'], ['3475*0.05/1600*100', '10.9'],
    ['3350+640+2050-40', '6,000'], ['3200+900+2100+100', '6,300'], ['6000-3560-910-800-250', '480'], ['6300-3650-900-820-230', '700'], ['480*0.75', '360'], ['700*0.75', '525'], ['3200/6300*100', '50.8'], ['900/6300*100', '14.3'], ['2100/6300*100', '33.3'], ['100/6300*100', '1.6'], ['640/6000*100', '10.7'],
    ['3650/6000*100', '60.8'], ['820/6000*100', '13.7'], ['525/58000*100', '0.91'], ['525/5250*100', '10.0'], ['700/6300*100', '11.1'], ['850/1000*100', '85'],
    ['0.005*30000', '150'], ['150/700*100', '21'], ['0.01*(7*50000-9*45000)', '−550'], ['550/5400*100', '10.2'],
    ['2500+14000*0.98+22000*0.95+9500*0.5+2000*0.8', '43,470'], ['2500+14000*0.95+22000*0.8+9500*0.2+2000*0.5', '36,300'], ['43470/12000', '3.62'], ['36300/24000', '1.51'], ['5400/1800*100', '300'], ['4850/1800*100', '269']
  ]
});
