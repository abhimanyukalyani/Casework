/* Level I Financial Statement Analysis, Learning Module 3: Analyzing Balance Sheets.
   Original teaching text written for this site. */
LESSON('r1-fsa-03', {
  minutes: 95,
  why: 'The balance sheet is a list of what a company has and who has a claim on it, on one single day. It looks simple, yet the numbers on it are measured in different ways, some of the most valuable things a company has are missing from it, and one line, goodwill, only exists because of a past takeover. This chapter teaches you to read each part, to know how each number was measured, and then to turn the whole statement into percentages and ratios that you can compare across years and companies.',
  before: ['r1-fsa-01', 'r1-fsa-02', 'r1-quant-04'],
  outcomes: [
    'Explain how intangible assets are reported and disclosed, depending on whether they were bought, developed inside the company or acquired with another business',
    'Explain how goodwill is calculated, reported, tested for impairment and disclosed, and how accounting goodwill differs from economic goodwill',
    'Explain how financial instruments are classified, measured and disclosed, and how each choice changes profit, other comprehensive income and the balance sheet',
    'Explain how non-current liabilities, including long-term borrowings and deferred tax liabilities, are reported and disclosed',
    'Build and interpret common-size balance sheets, and calculate and interpret liquidity and solvency ratios'
  ],
  sections: [
    { id: 'elements', h: 'What a balance sheet is and the company we will follow', los: [4], blocks: [
      { p: 'Suppose you list everything you have today: a flat worth 300,000, savings of 20,000. Then you list what you owe: a home loan of 200,000. What is left, 120,000, is really yours. You have just written a personal balance sheet. It says nothing about what you earned this year. It is a photograph of one day.' },
      { p: 'A company’s **balance sheet** (also called the statement of financial position) is the same photograph. It has three elements: assets, liabilities and equity. Every item on it belongs to one of the three.' },
      { def: ['Asset', 'Something the company controls because of a past event and expects to bring it a future economic benefit, such as cash, a machine or a customer’s unpaid bill.'] },
      { def: ['Liability', 'A present obligation from a past event that the company expects to settle by giving something up, usually cash, goods or services.'] },
      { p: '**Equity** is what remains for the owners after all liabilities are taken away from all assets. It is a residual, so it is never measured by itself. Whatever measurement rule is used for assets and liabilities flows straight through into equity.' },
      { formula: 'Assets = Liabilities + Equity', name: 'The balance sheet equation', where: 'Rearranged: `Equity = Assets − Liabilities`. Equity is also called shareholders’ equity, net assets or book value.' },
      { p: 'An item goes on the balance sheet only if it meets the definition and can be measured reliably. That second test matters a great deal. A loyal workforce, a good name built up over fifty years and a clever culture are all valuable, but nobody can measure them reliably, so they are left out.' },
      { p: 'We follow one invented company all the way through. **Larkmere Instruments** makes devices that test water quality. It reports under IFRS, the international standards, and we point out where US GAAP, the American standards, would differ. In 20X2 it bought a smaller company, Fenwick Sensors, for $180 million. That one deal explains much of what follows.' },
      { table: { caption: 'Larkmere Instruments: balance sheet at 31 December ($ millions)', head: ['', '20X2', '20X1'], rows: [
        ['Cash and cash equivalents', '60', '110'],
        ['Marketable securities', '20', '40'],
        ['Trade receivables, net', '130', '90'],
        ['Inventories', '150', '100'],
        ['Other current assets', '20', '10'],
        ['**Total current assets**', '**380**', '**350**'],
        ['Property, plant and equipment, net', '420', '360'],
        ['Goodwill', '60', '0'],
        ['Other intangible assets', '90', '40'],
        ['Long-term financial assets', '50', '50'],
        ['**Total non-current assets**', '**620**', '**450**'],
        ['**Total assets**', '**1,000**', '**800**'],
        ['Trade payables', '95', '80'],
        ['Accrued expenses', '45', '40'],
        ['Deferred revenue', '30', '25'],
        ['Income tax payable', '20', '15'],
        ['Short-term borrowings and current portion of long-term debt', '60', '15'],
        ['**Total current liabilities**', '**250**', '**175**'],
        ['Long-term borrowings', '260', '180'],
        ['Deferred tax liabilities', '30', '20'],
        ['Long-term provisions', '30', '25'],
        ['**Total non-current liabilities**', '**320**', '**225**'],
        ['**Total liabilities**', '**570**', '**400**'],
        ['**Total equity**', '**430**', '**400**'],
        ['**Total liabilities and equity**', '**1,000**', '**800**']
      ] } },
      { p: 'Check the equation for 20X2: `570 + 430 = 1,000`. It always balances, because equity is defined as whatever makes it balance.' },
      { trap: 'A balance sheet that balances is not proof that it is right. If a company forgets to record both a machine and the loan that paid for it, the two sides still agree.' },
      { key: 'The balance sheet shows assets, liabilities and the leftover, equity, on one single day.' }
    ] },

    { id: 'formats', h: 'Current, non-current and liquidity-based formats', los: [4], blocks: [
      { p: 'If a friend asks whether you can pay next month’s rent, the value of your flat does not help. Your bank balance does. The same question about a company is why the balance sheet separates what turns into cash soon from what does not.' },
      { p: 'A **classified balance sheet** splits both assets and liabilities into two groups, current and non-current. The dividing line is one year, or one operating cycle if that is longer.' },
      { def: ['Operating cycle', 'The time it takes to buy or make goods, sell them and collect the cash. For a grocer it may be a few weeks. For a maker of aged whisky it can be many years.'] },
      { p: 'With that in mind, the two definitions are mirror images. One asks when an item will turn into cash, the other asks when it must be paid.' },
      { def: ['Current asset', 'Cash (unless its use is restricted), an asset held for trading, or an asset the company expects to sell, use up or turn into cash within one year or one operating cycle, whichever is longer. Everything else is non-current.'] },
      { def: ['Current liability', 'An obligation that falls due within one year, that is expected to be settled within the normal operating cycle, or whose payment the company has no right at the balance sheet date to put off for at least a year. Everything else is non-current.'] },
      { p: 'Money moves through the current items in a loop. Follow $1 of Larkmere’s cash and it passes through three lines of the balance sheet before it returns, with luck, as more than $1.' },
      { fig: { type: 'flow', title: 'The operating cycle: from cash back to cash', steps: [['Cash', 'Pays for parts and wages'], ['Inventories', 'Finished devices wait for a buyer'], ['Trade receivables', 'Sold on credit, not yet paid'], ['Cash', 'The customer pays and the cycle starts again']] } },
      { p: '**Working capital** is current assets minus current liabilities. It is the cushion a company has for its day-to-day bills. Larkmere’s was `350 − 175 = 175` in 20X1 and `380 − 250 = 130` in 20X2, so the cushion shrank even though the company grew.' },
      { formula: 'Working capital = Current assets − Current liabilities', name: 'Working capital' },
      { h3: 'The liquidity-based format' },
      { p: 'A bank is different. Its deposits, loans and bonds do not run in an operating cycle, so a current versus non-current split says little. Under IFRS, a company may drop the split and list everything in order of liquidity when that gives information that is reliable and more relevant. **Liquidity** here means closeness to cash. This is the **liquidity-based presentation**, and banks are the usual users.' },
      { table: { caption: 'Two ways to lay out a balance sheet', head: ['', 'Classified', 'Liquidity-based'], rows: [
        ['Groups', 'Current and non-current subtotals', 'No such subtotals'],
        ['Order', 'By group', 'All items, by how close they are to cash'],
        ['Typical user', 'Manufacturers, retailers, most companies', 'Banks and other financial companies'],
        ['Current ratio', 'Easy to calculate', 'Cannot be read off the page']
      ] } },
      { p: 'Within a classified balance sheet, the order of the lines is a habit, not a rule of substance. Many IFRS reporters list non-current assets first and work down towards cash. US companies usually start with cash. Read the labels, not the positions.' },
      { trap: 'The cut-off is one year or one operating cycle, whichever is **longer**. Whisky that will be sold in eight years can still be a current asset, because eight years is within that maker’s normal operating cycle.' },
      { key: 'Current means within a year or an operating cycle, whichever is longer; banks list items by liquidity instead.' }
    ] },

    { id: 'working-capital-items', h: 'The working capital items, line by line', los: [4], blocks: [
      { p: 'Each line near the top of the balance sheet has its own measurement rule. This section walks down Larkmere’s current items so that the ratios later in the chapter mean something.' },
      { h3: 'Current assets' },
      { list: [
        '**Cash and cash equivalents**: money in the bank, plus very short, very safe investments with about three months or less to run when bought, such as treasury bills. Shown at amortised cost or fair value, which are nearly the same for such short items.',
        '**Marketable securities**: shares and bonds that trade in a market and can be sold quickly. How they are measured depends on their class, which the financial instrument sections explain.',
        '**Trade receivables**: what customers owe for goods and services already delivered. Shown at **net realisable value**, the amount the company expects to collect.',
        '**Inventories**: goods for sale, and the materials to make them. IFRS shows them at the lower of cost and net realisable value. Chapter 6, Analysis of Inventories, covers them in full.',
        '**Other current assets**: small items such as prepaid expenses. If Larkmere pays a year’s insurance in advance, the unused months are an asset.'
      ] },
      { p: 'Look closer at receivables, because the net figure hides an estimate. Some customers will never pay. Accounting does not wait for them to fail. The company estimates the loss now and records it in an **allowance for doubtful accounts** (IFRS calls it a loss allowance for expected credit losses). The allowance is a **contra asset**: an account that is subtracted from an asset.' },
      { formula: 'Net receivables = Gross receivables − Allowance for doubtful accounts', name: 'Net trade receivables' },
      { worked: { title: 'Worked example: Larkmere’s receivables note', setup: 'At the end of 20X1 customers owed $94 million in total and the allowance was $4 million. During 20X2 Larkmere charged a bad debt expense of $7 million to profit and wrote off $3 million owed by customers that failed. At the end of 20X2 customers owed $138 million in total.',
        steps: [
          'The allowance rises with the expense and falls with write-offs: `4 + 7 − 3 = 8`',
          'Net receivables in 20X1: `94 − 4 = 90`',
          'Net receivables in 20X2: `138 − 8 = **130**`',
          'Allowance as a share of gross receivables, 20X1: `4 ÷ 94 = 4.26%`',
          'Allowance as a share of gross receivables, 20X2: `8 ÷ 138 = 5.80%`'
        ],
        answer: 'The $90 million and $130 million match the balance sheet. The company now expects a larger slice of its bills to go unpaid. An analyst asks why: weaker customers, looser credit terms, or bills that came with Fenwick.' } },
      { trap: 'Writing off a customer’s bill does not reduce profit or net receivables at that moment. Gross receivables and the allowance both fall by the same amount. The hit to profit came earlier, when the expense was estimated.' },
      { tip: 'If the allowance falls as a share of gross receivables while customers are not getting healthier, profit may be flattered. A smaller estimate means a smaller expense today.' },
      { h3: 'Current liabilities' },
      { list: [
        '**Trade payables**: what the company owes its suppliers for goods and services already received.',
        '**Accrued expenses**: costs already used up but not yet billed or paid, such as wages for the last week of December.',
        '**Deferred revenue** (also called unearned revenue or a contract liability): cash received from customers before the goods or services are delivered.',
        '**Income tax payable**: tax owed on past profit that is due soon.',
        '**Short-term borrowings**: overdrafts, short bank loans and commercial paper, which are short notes sold to investors.',
        '**Current portion of long-term debt**: the slice of a long loan that must be repaid within the next year.'
      ] },
      { eg: 'You pay a gym for a full year in January. The gym has your cash, but it owes you twelve months of access. On its balance sheet that is a liability. Each month it delivers a month of access, the liability shrinks and revenue appears.' },
      { p: 'Deferred revenue is therefore an unusual liability. It is settled by doing the work, not by paying cash, and a growing balance is often good news because it is future revenue already paid for. When you judge whether a company can pay its bills, remember that part of current liabilities will never need cash.' },
      { p: 'Below the current assets sits **property, plant and equipment** (PP&E): buildings, machines and other physical items used for more than one year. Under the cost model it is shown at cost minus accumulated depreciation and any impairment. IFRS also allows a revaluation model, and lets **investment property** (held to earn rent or to rise in value) be carried at cost or at fair value. Chapter 7, Analysis of Long-Term Assets, teaches all of that.' },
      { key: 'Receivables are shown net of expected bad debts, inventories at the lower of cost and net realisable value, and deferred revenue is settled with work, not cash.' }
    ] },

    { id: 'intangibles-recognition', h: 'Intangible assets: bought, built inside or acquired', los: [0], blocks: [
      { p: 'A bakery owns an oven, which you can touch. It may also own a registered brand name, which you cannot. The brand may earn more money than the oven. Assets without physical form are the hardest part of the balance sheet, because the rules depend less on what the asset is and more on **how the company got it**.' },
      { def: ['Identifiable intangible asset', 'A non-monetary asset without physical substance that can be singled out: either it can be separated from the business and sold, licensed or rented, or it comes from a contract or other legal right. Examples: patents, licences, trademarks, software, customer lists.'] },
      { p: 'Non-monetary means it is not money or a fixed amount of money to be received, so a loan you have made does not count. **Goodwill** is the great unidentifiable intangible: it cannot be separated from the business. It gets its own sections below.' },
      { h3: 'Route 1: bought on its own' },
      { p: 'This is the easy route. An intangible bought from someone else is recorded at what it cost, just like a machine: the price plus the direct costs of getting it ready for use. Early in 20X2 Larkmere bought a software licence for $12 million, so $12 million went onto the balance sheet. If several assets are bought together for one price, the price is shared out in proportion to their fair values.' },
      { def: ['Fair value', 'The price that would be received to sell an asset, or paid to transfer a liability, in an orderly transaction between market participants at the measurement date.'] },
      { h3: 'Route 2: developed inside the company' },
      { p: 'Here the rules are strict. When a company spends money building its own intangible, most of the spending goes straight to the income statement as an expense. The reason is doubt: at the time of spending, nobody knows whether it will lead to anything valuable, or how much of the cost belongs to the asset.' },
      { p: 'IFRS splits the work into two phases. **Research** is the search for new knowledge, such as testing whether an idea works at all. It is always an expense. **Development** turns findings into a plan or design for a product before it goes on sale. Development costs must be capitalised, meaning recorded as an asset, from the moment the company can show all of the following.' },
      { list: [
        '**Technical feasibility**: it can be finished.',
        '**Intention**: the company means to finish it and use it or sell it.',
        '**Ability**: it is able to use it or sell it.',
        '**Benefits**: it is clear how it will make money, for example because a market exists.',
        '**Resources**: the money, people and skills to finish it are available.',
        '**Measurement**: the costs can be tracked reliably.'
      ] },
      { p: 'US GAAP is stricter still: research and development are both expensed as they are incurred. The main exception is software. Costs of software to be sold are capitalised once technological feasibility is established, and costs of software for the company’s own use are capitalised once the project passes a set threshold.' },
      { worked: { title: 'Worked example: Larkmere’s new sensor project', setup: 'In 20X2 Larkmere spent $20 million on its own sensor: $12 million on research and then $8 million on development after all six conditions were met. The sensor will be sold for four years from the start of 20X3. Compare IFRS with US GAAP, before tax.',
        steps: [
          'IFRS, 20X2: expense the research, `12`. Capitalise the development as an asset, `8`',
          'IFRS, 20X3 to 20X6: spread the asset over its life, `8 ÷ 4 = 2` a year of expense',
          'IFRS, total expense over the five years: `12 + 4 × 2 = 20`',
          'US GAAP, 20X2: expense everything, `20`, and record no asset. Later years: nothing',
          'Difference in 20X2 pre-tax profit: `20 − 12 = **8**` higher under IFRS. In each of the next four years profit is `2` lower under IFRS'
        ],
        answer: 'The total expense is $20 million either way. Capitalising moves part of it to later years, so it lifts assets, equity and profit at first and lowers profit later.' } },
      { p: 'Some internal spending never becomes an asset under either set of rules: advertising and promotion, staff training, start-up and relocation costs, and administration. IFRS also forbids recognising internally built brands, mastheads, publishing titles and customer lists, however famous they are.' },
      { h3: 'Route 3: acquired with another business' },
      { p: 'When one company takes over another, it must record every identifiable intangible of the target at fair value, **even if the target had never recorded it**. Fenwick had built its own patents and customer relationships and, quite correctly, showed none of them. In Larkmere’s accounts they appear at fair value: patents $30 million and customer relationships $20 million. Research projects still in progress at the target are recorded as assets too.' },
      { table: { caption: 'One brand, three histories, three balance sheets', head: ['How the company got it', 'On the balance sheet?', 'At what amount?'], rows: [
        ['Bought alone', 'Yes', 'Cost'],
        ['Built inside', 'No (some development costs yes under IFRS, some software costs under US GAAP)', 'Capitalised costs only, never market value'],
        ['Acquired in a takeover', 'Yes', 'Fair value on the acquisition date']
      ] } },
      { trap: 'Two companies with equally strong brands can show very different assets. The one that grew its brand itself shows nothing. The one that bought its brand shows it in full. A higher asset total here says something about history, not quality.' },
      { key: 'Bought intangibles go on at cost, acquired ones at fair value, and internally built ones are mostly expensed.' }
    ] },

    { id: 'intangibles-later', h: 'Intangible assets after day one, and what the notes tell you', los: [0], blocks: [
      { p: 'A concert ticket is worthless the day after the concert. A family name can last for generations. Accounting asks the same question about every intangible: does it run out? The answer decides what happens next.' },
      { p: 'An intangible with a **finite life** is amortised. **Amortisation** spreads the cost over the years of use, exactly as depreciation does for a machine. The amount spread is the cost less any residual value, which for most intangibles is zero. An intangible with an **indefinite life**, meaning no foreseeable end to its benefits, is not amortised. It is tested for impairment at least once a year instead.' },
      { formula: 'Annual amortisation = (Cost − Residual value) ÷ Useful life', name: 'Straight-line amortisation', where: 'Useful life is the number of years the asset is expected to be used, or the legal life if that is shorter.' },
      { worked: { title: 'Worked example: the software licence', setup: 'Larkmere’s licence cost $12 million at the start of 20X2, lasts six years and will be worth nothing at the end.',
        steps: [
          'Annual amortisation: `(12 − 0) ÷ 6 = 2`',
          'Carrying amount at the end of 20X2: `12 − 2 = **10**`',
          'Carrying amount at the end of 20X3: `10 − 2 = 8`'
        ],
        answer: 'Each year $2 million moves from the balance sheet to the income statement. **Carrying amount** is the figure at which an item stands on the balance sheet; book value means the same.' } },
      { p: 'Finite-lived intangibles are tested for impairment only when something suggests a loss of value, such as a rival technology. An **impairment** is a write-down of an asset whose carrying amount can no longer be recovered. The loss lowers assets, profit and equity. Chapter 7, Analysis of Long-Term Assets, works through those tests step by step for PP&E and intangibles.' },
      { h3: 'Cost model or revaluation model' },
      { p: 'After the first day, both standards allow the **cost model**: cost minus accumulated amortisation and impairment. IFRS also allows a **revaluation model**, which carries the asset at fair value, but for intangibles only if an active market for that asset exists. Active markets for patents or brands are very rare, so the choice is seldom used. US GAAP allows only the cost model.' },
      { table: { caption: 'Intangible assets after recognition', head: ['', 'Finite life', 'Indefinite life'], rows: [
        ['Example', 'Patent, licence, customer list', 'Trademark that can be renewed for ever at little cost'],
        ['Amortised?', 'Yes, over the useful life', 'No'],
        ['Impairment test', 'Only when there are signs of trouble', 'At least once a year, and when there are signs'],
        ['Life reviewed?', 'Yes, regularly', 'Yes: if it is now finite, start amortising']
      ] } },
      { trap: 'Indefinite does not mean infinite. It means that no end can be foreseen today. If an end comes into view, the asset becomes finite-lived and amortisation starts from then on.' },
      { h3: 'Reading the intangible assets note' },
      { p: 'The balance sheet gives one line. The notes explain it. Under IFRS, for each class of intangible, the company gives the useful lives or amortisation rates, the method, the cost and the accumulated amortisation, and a table that walks from the opening to the closing balance. It separates internally generated assets from the rest, says why any asset has an indefinite life, and gives the research and development expensed in the year.' },
      { p: 'US GAAP asks for the gross amount and accumulated amortisation of each major class, the amortisation expense for the year, and an estimate of amortisation for each of the next five years. That last item is a gift to anyone building a forecast.' },
      { table: { caption: 'Larkmere’s note: other intangible assets, 20X2 ($ millions)', head: ['', 'Patents and licences', 'Customer relationships', 'Development', 'Total'], rows: [
        ['Opening balance', '28', '0', '12', '40'],
        ['Bought separately', '12', '0', '0', '12'],
        ['Acquired with Fenwick', '30', '20', '0', '50'],
        ['Developed internally', '0', '0', '8', '8'],
        ['Amortisation', '−12', '−4', '−4', '−20'],
        ['**Closing balance**', '**58**', '**16**', '**16**', '**90**']
      ] } },
      { worked: { title: 'Worked example: what the note says', setup: 'Use Larkmere’s note to explain why intangibles more than doubled, from $40 million to $90 million.',
        steps: [
          'Total additions: `12 + 50 + 8 = 70`',
          'Check the walk: `40 + 70 − 20 = 90`, which matches the balance sheet',
          'Share of additions that came with Fenwick: `50 ÷ 70 = **71.4%**`',
          'Share built inside: `8 ÷ 70 = 11.4%`'
        ],
        answer: 'Most of the growth was purchased with the takeover, not created by Larkmere’s own laboratories. The balance sheet line alone could not have told you that.' } },
      { tip: 'Useful life is an estimate made by management. A longer life means less amortisation and more profit now. When two rivals use very different lives for similar assets, put them on the same footing before comparing profit.' },
      { key: 'Finite-lived intangibles are amortised, indefinite-lived ones are tested for impairment every year, and the notes show where the balance came from.' }
    ] },

    { id: 'goodwill-computed', h: 'Goodwill: what it is and how it is calculated', los: [1], blocks: [
      { p: 'Someone pays 500,000 for a café whose tables, ovens and stock are worth 350,000. Why pay 150,000 extra? For the regulars, the good location, the trained staff, and perhaps because the buyer got carried away. That extra is goodwill.' },
      { def: ['Accounting goodwill', 'The amount by which the price paid for a business exceeds the fair value of the identifiable net assets acquired. It is recorded only when one business acquires another.'] },
      { formula: 'Goodwill = Purchase price − (Fair value of identifiable assets − Fair value of liabilities)', name: 'Goodwill in an acquisition', where: 'This is for a buyer that takes 100% of the target. The bracket is called the fair value of identifiable net assets.' },
      { p: 'The steps never change. Find the total price. Go through every identifiable asset and liability of the target, including intangibles the target never recorded, and put each at fair value. Whatever part of the price is still unexplained is goodwill.' },
      { table: { caption: 'Fenwick Sensors on the acquisition date ($ millions)', head: ['Item', 'Fenwick’s own books', 'Fair value'], rows: [
        ['Trade receivables', '20', '20'],
        ['Inventories', '25', '25'],
        ['Property, plant and equipment', '60', '70'],
        ['Patents', '0', '30'],
        ['Customer relationships', '0', '20'],
        ['**Identifiable assets**', '**105**', '**165**'],
        ['Liabilities', '45', '45'],
        ['**Net assets**', '**60**', '**120**']
      ] } },
      { worked: { title: 'Worked example: goodwill on Fenwick', setup: 'Larkmere pays $180 million in cash for the whole of Fenwick.',
        steps: [
          'Identifiable assets at fair value: `20 + 25 + 70 + 30 + 20 = 165`',
          'Take away liabilities: `165 − 45 = 120`',
          'Goodwill: `180 − 120 = **60**`'
        ],
        answer: 'Larkmere records $60 million of goodwill, the figure in its 20X2 balance sheet. Each of Fenwick’s other items is added to the matching line of Larkmere’s balance sheet at fair value.' } },
      { fig: { type: 'bars', title: 'What Larkmere’s $180 million bought', unit: '$', items: [['Net assets on Fenwick’s books', 60], ['Extra value of plant', 10], ['Patents', 30], ['Customer relationships', 20], ['Goodwill', 60]], note: '$ millions. The parts add to 180.' } },
      { trap: 'Do not subtract the target’s **book** value from the price. Here that gives `180 − 60 = 120`, twice the right answer, because it lumps the plant uplift, the patents and the customer relationships into goodwill.' },
      { h3: 'When the price is below fair value' },
      { p: 'Now and then a buyer pays less than the identifiable net assets are worth, usually because the seller is desperate. This is a **bargain purchase**. The buyer first checks all the fair values again. If the gap is real, it is recorded as a gain in profit at once. Negative goodwill is never shown on the balance sheet. Had Larkmere paid $110 million, the gain would have been `120 − 110 = 10`.' },
      { h3: 'Accounting goodwill versus economic goodwill' },
      { p: '**Economic goodwill** is a company’s real power to earn more than its separate assets would: reputation, know-how, loyal customers. Nobody records it, but the share price reflects it. **Accounting goodwill** is only a leftover from a past deal. The two can be far apart.' },
      { fig: { type: 'sides', title: 'Two different things share one name', left: ['Economic goodwill', ['Real ability to earn extra profit', 'Grows or fades with performance', 'Seen in the share price, not in the accounts']], right: ['Accounting goodwill', ['Price paid minus fair value of net assets', 'Exists only after an acquisition', 'Stays the same until impaired']] } },
      { p: 'A superb company that has never bought another one shows no accounting goodwill at all. A company that wildly overpaid for a poor business shows a great deal. So accounting goodwill may contain real advantages, expected cost savings from joining the two businesses, or simple overpayment, and the accounts do not say which.' },
      { key: 'Goodwill is the price paid minus the fair value, not the book value, of the identifiable net assets acquired.' }
    ] },

    { id: 'goodwill-impairment', h: 'Goodwill impairment, disclosures and how analysts treat it', los: [1], blocks: [
      { p: 'You buy a painting for 10,000 because the artist is rising fast. Two years later nobody remembers the name. The painting did not wear out, so it makes no sense to charge a little each year. But at some point you must admit it is not worth 10,000. Goodwill works like that.' },
      { p: 'Under both IFRS and US GAAP, listed companies do **not** amortise goodwill. They test it for impairment at least once a year, and sooner if something bad happens. Goodwill earns no cash by itself, so it is tested together with the part of the business it belongs to. IFRS calls that part a **cash-generating unit**. US GAAP calls it a **reporting unit**.' },
      { table: { caption: 'Two goodwill impairment tests', head: ['', 'IFRS', 'US GAAP'], rows: [
        ['Unit tested', 'Cash-generating unit (or group of them)', 'Reporting unit'],
        ['Compare carrying amount, including goodwill, with', 'Recoverable amount', 'Fair value'],
        ['Loss', 'Carrying amount − recoverable amount', 'Carrying amount − fair value'],
        ['If the loss is larger than goodwill', 'The rest reduces the unit’s other assets, in proportion', 'The loss stops at the amount of goodwill'],
        ['Reversed if value recovers?', 'Never', 'Never']
      ] } },
      { def: ['Recoverable amount', 'The higher of two figures: fair value less costs of disposal (what you would net by selling) and value in use (the present value of the cash flows from keeping it). A sensible owner would pick whichever is higher.'] },
      { worked: { title: 'Worked example: Fenwick a year later', setup: 'At the end of 20X3 the Fenwick unit has other net assets of $130 million and goodwill of $60 million. A rival has cut prices. The unit’s fair value is $150 million. Selling it would leave $148 million after costs. Its value in use is $155 million.',
        steps: [
          'Carrying amount of the unit: `130 + 60 = 190`',
          'IFRS recoverable amount: the higher of 148 and 155, which is `155`',
          'IFRS impairment loss: `190 − 155 = **35**`, so goodwill falls to `60 − 35 = 25`',
          'US GAAP impairment loss: `190 − 150 = **40**`, so goodwill falls to `60 − 40 = 20`'
        ],
        answer: 'Both losses are smaller than the goodwill of 60, so all of the loss comes off goodwill. The numbers differ only because each standard compares with a different yardstick.' } },
      { worked: { title: 'Worked example: a loss larger than the goodwill', setup: 'Same unit, carrying amount $190 million, but things are far worse. Fair value, and also the IFRS recoverable amount, is $120 million.',
        steps: [
          'Shortfall: `190 − 120 = 70`',
          'US GAAP: goodwill is only 60, so the goodwill loss stops at **60**. (The unit’s other assets have their own tests.)',
          'IFRS: the first `60` wipes out goodwill',
          'IFRS: the remaining `70 − 60 = **10**` is spread over the unit’s other non-current assets in proportion to their carrying amounts'
        ],
        answer: 'Goodwill always absorbs the loss first. It can fall to zero but never below.' } },
      { p: 'An impairment loss lowers assets, equity and profit in that year. It does **not** use any cash, because the cash went out when the deal was done. What it says is still important: management now accepts that the deal will earn less than it paid for.' },
      { trap: 'After a write-off, future returns can look better, because the same profit is divided by smaller assets and equity. Nothing in the business has improved.' },
      { h3: 'What the notes disclose' },
      { p: 'Goodwill has its own line or note. Companies show how the balance moved in the year: additions from deals, impairment, disposals, currency effects. They show how goodwill is shared among units or segments. For IFRS reporters the note also gives the main assumptions behind the recoverable amount, such as the growth rate and discount rate, and may say how small a change would cause a loss.' },
      { p: 'Read those assumptions with care. The test depends on forecasts made by the same managers who did the deal. A rosy growth rate or a low discount rate can put off an impairment for years, so a write-down often confirms bad news that the share price already reflected.' },
      { h3: 'How analysts adjust' },
      { list: [
        '**Take goodwill out of assets and equity** when comparing a company that grew by acquisition with one that grew by itself. **Tangible book value** goes further and removes other intangibles too.',
        '**Take the impairment loss out of profit** when judging ongoing earnings, since it is not a yearly cost.',
        '**Do not forget it** when judging management. Repeated write-offs are a record of overpaying.'
      ] },
      { worked: { title: 'Worked example: Larkmere’s equity without the soft items', setup: 'At the end of 20X2 equity is $430 million, goodwill $60 million and other intangibles $90 million.',
        steps: [
          'Equity without goodwill: `430 − 60 = 370`',
          'Tangible book value: `430 − 60 − 90 = **280**`',
          'Share of equity that is goodwill or other intangibles: `150 ÷ 430 = 34.9%`'
        ],
        answer: 'About a third of the owners’ stake rests on assets that are hard to sell separately. A lender would look at the 280.' } },
      { key: 'Goodwill is not amortised by listed companies; it is tested every year, written down first when value is lost, and never written back up.' }
    ] },

    { id: 'fi-classes', h: 'Financial instruments: three ways to measure them', los: [2], blocks: [
      { p: 'You lend a cousin 1,000 and plan to wait until it is repaid. You do not ask every morning what somebody would pay you for that promise. Your neighbour buys 1,000 of shares to sell next month, and checks the price daily. Same amount, different purpose. Accounting for financial assets follows that common sense: **what you plan to do with an asset decides how it is measured**.' },
      { def: ['Financial instrument', 'A contract that creates a financial asset for one party and a financial liability or an equity instrument for the other. A bond is an asset to the investor and a liability to the issuer.'] },
      { p: 'Financial assets include cash, shares, bonds, loans made, trade receivables and **derivatives**, which are contracts whose value depends on something else, such as an exchange rate. Two measurement ideas cover them all.' },
      { list: [
        '**Fair value**: what the instrument would sell for today. Updating it at each reporting date is called **marking to market**.',
        '**Amortised cost**: what was paid at the start, less repayments, plus or minus the part of any discount or premium earned so far, less an allowance for expected credit losses. It ignores market price changes.'
      ] },
      { p: 'If an asset is held at fair value, its value moves, and the gain or loss must go somewhere. There are two places. It can go through **profit or loss**, where everyone sees it in net income. Or it can go to **other comprehensive income (OCI)**, a separate list of gains and losses that bypasses net income and collects in equity. That gives three classes.' },
      { def: ['Unrealised gain or loss', 'A change in value on something still held. It becomes realised when the item is sold.'] },
      { table: { caption: 'The three classes of financial asset under IFRS', head: ['Class', 'Balance sheet', 'Unrealised gains and losses', 'Interest and dividends'], rows: [
        ['Amortised cost', 'Amortised cost', 'Not recorded (fair value is in the notes)', 'Profit or loss'],
        ['Fair value through OCI (FVOCI)', 'Fair value', 'OCI', 'Profit or loss'],
        ['Fair value through profit or loss (FVPL)', 'Fair value', 'Profit or loss', 'Profit or loss']
      ] } },
      { h3: 'How a debt investment gets its class under IFRS' },
      { p: 'Ask two questions. First, are the cash flows only repayments of principal and interest on what is still owed, on set dates? A plain bond passes. A bond that converts into shares does not. Second, what is the **business model**, the way the company manages this group of assets?' },
      { fig: { type: 'flow', title: 'Classifying a debt investment under IFRS', steps: [['Only principal and interest?', 'No: fair value through profit or loss. Yes: go on.'], ['Held only to collect the cash?', 'Yes: amortised cost. No: go on.'], ['Held to collect and also to sell?', 'Yes: fair value through OCI. No: go on.'], ['Any other purpose', 'Such as trading: fair value through profit or loss.']] } },
      { p: 'A company may also choose FVPL for a debt investment at the start if that removes a mismatch, for example when a linked liability is already at fair value. Derivatives go to FVPL, unless they are part of a hedge with its own rules.' },
      { h3: 'Shares under IFRS' },
      { p: 'Shares have no promised cash flows, so amortised cost is impossible. They are at FVPL. For shares **not** held for trading, the company may choose FVOCI on the first day, share by share. The choice can never be undone, and it has a sting: gains and losses kept in OCI never move to profit, even when the shares are sold.' },
      { h3: 'US GAAP uses different names' },
      { table: { caption: 'Matching the two sets of labels', head: ['Investment', 'IFRS', 'US GAAP'], rows: [
        ['Bond held only to collect its cash flows', 'Amortised cost', 'Held to maturity: amortised cost'],
        ['Bond that may be sold before maturity', 'FVOCI', 'Available for sale: fair value, changes in OCI'],
        ['Bond held for trading', 'FVPL', 'Trading: fair value, changes in net income'],
        ['Shares', 'FVPL, or FVOCI by choice', 'Fair value through net income; no OCI choice'],
        ['Derivatives', 'FVPL', 'Fair value through net income']
      ] } },
      { p: 'Under US GAAP the class of a bond rests on what management intends for that security, and held to maturity also needs the ability to hold on. Shares without a readily available price have a simpler option based on cost. All of this is for small stakes. When an investor has real influence over or control of the company it owns shares in, other methods apply, and Level II teaches them.' },
      { trap: '"Held to maturity" is a label for debt only. Shares never mature. And "available for sale" today, under US GAAP, also applies only to debt securities. A question that puts new share purchases in either class is testing whether you know this.' },
      { key: 'Collect the cash: amortised cost. Collect and sell: fair value through OCI. Anything else, including most shares: fair value through profit or loss.' }
    ] },

    { id: 'fi-worked', h: 'One bond, three treatments, year by year', los: [2], blocks: [
      { p: 'The best way to see the difference is to take one bond and run it through all three classes. Same cash, same market prices, three different sets of accounts.' },
      { p: 'Larkmere buys a 3-year bond. It repays $1,000 thousand at the end and pays a 5% coupon, $50 thousand, each year. The market yield is 6%, so the price is below face value. Amounts in this section are in **$ thousands**, and we ignore tax and credit losses.' },
      { worked: { title: 'Worked example: price paid and amortised cost', setup: 'Find the purchase price, then carry the bond at amortised cost for two years using the 6% yield fixed on day one.',
        steps: [
          'Price: `50 ÷ 1.06 + 50 ÷ 1.06² + 1,050 ÷ 1.06³ = **973.27**`',
          'Calculator: N is 3, I/Y is 6, PMT is 50 and FV is 1,000. Compute PV. The display shows −973.27 because it is cash paid out',
          'Year 1 interest income: `973.27 × 0.06 = 58.40`. Cash received is `50`, so the bond’s carrying amount grows by `8.40`',
          'Carrying amount, end of year 1: `973.27 + 8.40 = 981.67`',
          'Year 2 interest income: `981.67 × 0.06 = 58.90`, so the carrying amount grows by `8.90`',
          'Carrying amount, end of year 2: `981.67 + 8.90 = **990.57**`'
        ],
        answer: 'The bond was bought at a discount of 26.73 to its face value. Amortised cost walks that discount up to 1,000 by maturity and counts it as extra interest income. This is the effective interest method.' } },
      { p: 'Now add market prices. At the end of year 1 the market yield has dropped to 4%, so the bond is worth more. At the end of year 2 the yield is 5.5%. Larkmere sells the bond that day.' },
      { worked: { title: 'Worked example: fair values and the gains to report', setup: 'Discount what is left at the new market yield, then compare with amortised cost.',
        steps: [
          'Fair value, end of year 1 (two payments left): `50 ÷ 1.04 + 1,050 ÷ 1.04² = 1,018.86`',
          'Unrealised gain so far: `1,018.86 − 981.67 = **37.19**`',
          'Fair value, end of year 2 (one payment left): `1,050 ÷ 1.055 = 995.26`',
          'Unrealised gain so far: `995.26 − 990.57 = 4.69`',
          'Change during year 2: `4.69 − 37.19 = **−32.50**`'
        ],
        answer: 'The gain is measured against amortised cost, not against the price paid, because the 8.40 and 8.90 have already been counted as interest.' } },
      { fig: { type: 'line', title: 'Amortised cost climbs smoothly while fair value swings', x: 'End of year', y: '$ thousands', xTicks: [0, 1, 2], series: [{ name: 'Fair value', pts: [[0, 973.27], [1, 1018.86], [2, 995.26]] }, { name: 'Amortised cost', pts: [[0, 973.27], [1, 981.67], [2, 990.57]], dash: true }] } },
      { table: { caption: 'The same bond under the three classes ($ thousands)', head: ['', 'Amortised cost', 'FVOCI', 'FVPL'], rows: [
        ['Balance sheet, end of year 1', '981.67', '1,018.86', '1,018.86'],
        ['Profit, year 1: interest', '58.40', '58.40', '58.40'],
        ['Profit, year 1: change in fair value', '0', '0', '37.19'],
        ['**Profit, year 1**', '**58.40**', '**58.40**', '**95.59**'],
        ['OCI, year 1', '0', '37.19', '0'],
        ['Profit, year 2: interest', '58.90', '58.90', '58.90'],
        ['Profit, year 2: change in fair value', '0', '0', '−32.50'],
        ['Profit, year 2: gain on sale', '4.69', '4.69', '0'],
        ['**Profit, year 2**', '**63.59**', '**63.59**', '**26.40**'],
        ['OCI, year 2: change in fair value', '0', '−32.50', '0'],
        ['OCI, year 2: moved to profit on sale', '0', '−4.69', '0'],
        ['**Profit over both years**', '**121.99**', '**121.99**', '**121.99**']
      ] } },
      { p: 'Read the last row first. Total profit is the same, and it equals the cash: two coupons of 50 plus the sale gain over the price paid, `100 + (995.26 − 973.27) = 121.99`. **The class changes when profit appears, never how much there is in the end.**' },
      { p: 'Now the differences. FVPL gives the bumpiest profit: 95.59, then 26.40. Amortised cost gives a smooth profit but hides the 37.19 gain from the balance sheet. FVOCI shows fair value on the balance sheet and the smooth interest in profit, with the bumps parked in OCI.' },
      { p: 'When the bond is sold, the gain waiting in OCI is 4.69. It moves out of OCI and into profit. This is called **recycling** or reclassification. It is why the FVOCI column ends with the same profit as amortised cost, and why OCI over the two years adds up to zero: `37.19 − 32.50 − 4.69 = 0`.' },
      { trap: 'For a **debt** investment at FVOCI, profit each year before a sale is the same as at amortised cost. It is the balance sheet and OCI that differ. Do not put the unrealised gain in net income.' },
      { h3: 'Shares: FVPL against the FVOCI choice' },
      { worked: { title: 'Worked example: a small shareholding', setup: 'Larkmere buys shares for $400 thousand. They are worth $460 thousand after one year and are sold for $430 thousand after two. The dividend is $10 thousand each year.',
        steps: [
          'FVPL, year 1 profit: `10 + (460 − 400) = 70`',
          'FVPL, year 2 profit: `10 + (430 − 460) = −20`. Two-year profit: `70 − 20 = **50**`',
          'FVOCI choice under IFRS, profit: `10` each year, so `**20**` in total',
          'FVOCI choice, OCI: `+60` then `−30`, so `30` in total',
          'On sale the `30` stays in equity. It is not recycled into profit'
        ],
        answer: 'Equity rises by 50 either way. With the FVOCI choice, 30 of it never appears in net income.' } },
      { key: 'The class changes the timing and place of gains, not the total cash; bonds at FVOCI recycle gains into profit on sale, shares at FVOCI under IFRS never do.' }
    ] },

    { id: 'fi-disclosures', h: 'Financial liabilities, and what the notes on instruments tell you', los: [2], blocks: [
      { p: 'Most financial liabilities, such as bank loans, bonds issued and trade payables, are carried at amortised cost. Liabilities held for trading and derivatives with a negative value are carried at fair value through profit or loss. A company may also choose fair value for a liability on the day it takes it on, which IFRS allows only in certain cases, such as removing a mismatch with a linked asset.' },
      { eg: 'You have a fixed home loan at 3%. New loans now cost 6%. Your loan has become cheaper to owe, but you still owe the bank the same balance. Amortised cost shows the balance. Fair value would show the lower amount at which the loan would change hands today.' },
      { p: 'A strange effect follows when a company does carry its own debt at fair value. If its credit gets worse, its debt loses value, and that would show up as a gain. To stop bad news from flattering profit, the part caused by the company’s own credit risk normally goes to OCI.' },
      { h3: 'How fair value was found' },
      { p: 'Not all fair values deserve the same trust. A share price on an exchange is a fact. The value of a loan to a private company is an opinion from a model. So companies must sort every fair value into a **fair value hierarchy** of three levels.' },
      { table: { caption: 'The fair value hierarchy', head: ['Level', 'Where the value comes from', 'Example'], rows: [
        ['Level 1', 'Quoted prices in an active market for the identical item', 'Shares of a large listed company'],
        ['Level 2', 'Other observable inputs, such as prices of similar items or market interest rates', 'A corporate bond priced from similar bonds'],
        ['Level 3', 'Inputs that cannot be observed, so the company’s own estimates', 'A stake in a private start-up']
      ] } },
      { p: 'The notes also give the carrying amount of each class of instrument, the fair value of items held at amortised cost, how expected credit losses were estimated, and the main risks: credit risk (someone does not pay us), liquidity risk (we cannot pay on time) and market risk (prices or rates move). For Level 3 items there is a table of movements and the key assumptions.' },
      { tip: 'Two quick checks. Compare the fair value in the notes with the amortised cost on the balance sheet: a big gap is a gain or loss that has not been shown in the statements. Then look at how much of total fair value sits in Level 3.' },
      { trap: 'Level 3 does not mean riskier or worth less. It means that the number depends on the company’s own inputs. A safe loan can be Level 3 and a wildly volatile listed share is Level 1.' },
      { key: 'Most financial liabilities stay at amortised cost; the notes reveal fair values, the hierarchy level behind them and the main risks.' }
    ] },

    { id: 'non-current-liabilities', h: 'Non-current liabilities: long borrowings, deferred tax and others', los: [3], blocks: [
      { p: 'Next month’s electricity bill and a home loan with twenty years to run are both debts, but they worry you in different ways. The first is about having cash now. The second is about your whole financial position for years. Non-current liabilities are the second kind.' },
      { p: 'Larkmere has three: long-term borrowings of $260 million, deferred tax liabilities of $30 million and long-term provisions of $30 million, together $320 million. Other common ones are lease liabilities, pension obligations and deferred revenue to be earned after more than a year. Chapter 8, Topics in Long-Term Liabilities and Equity, covers leases and pensions.' },
      { h3: 'Long-term borrowings' },
      { p: 'Loans and bonds are recorded at the cash received at the start, less the direct costs of issuing them. After that they are carried at amortised cost. If a bond is issued at face value, that is easy: the carrying amount equals face value until it is repaid. If its coupon is below the market rate, investors pay less than face value, and the gap has to be worked off over its life.' },
      { worked: { title: 'Worked example: a bond issued at a discount', setup: 'Part of Larkmere’s borrowing is a 3-year bond with a face value of $100 million and a 4% annual coupon, issued when the market rate was 5%. Ignore issue costs. Find the proceeds and the amounts for each year.',
        steps: [
          'Proceeds: `4 ÷ 1.05 + 4 ÷ 1.05² + 104 ÷ 1.05³ = **97.28**`',
          'Calculator: N is 3, I/Y is 5, PMT is −4 and FV is −100. Compute PV, which shows 97.28 as cash received',
          'Year 1 interest expense: `97.28 × 0.05 = 4.86`. Cash coupon: `4.00`. The difference of `0.86` is added to the liability',
          'Carrying amount, end of year 1: `97.28 + 0.86 = 98.14`',
          'Repeat for years 2 and 3, always using the original 5%. The table shows the results'
        ],
        answer: 'Interest expense is more than the coupon every year, because the $2.72 million missing at the start is a borrowing cost too. At maturity the liability is exactly 100.' } },
      { table: { caption: 'The bond on Larkmere’s books ($ millions, rounded)', head: ['Year', 'Opening amount', 'Interest expense at 5%', 'Coupon paid', 'Closing amount'], rows: [
        ['1', '97.28', '4.86', '4.00', '98.14'],
        ['2', '98.14', '4.91', '4.00', '99.05'],
        ['3', '99.05', '4.95', '4.00', '100.00']
      ] } },
      { p: 'A bond with a coupon above the market rate is issued at a **premium**. Everything runs the other way: interest expense is below the coupon, and the carrying amount slides down to face value.' },
      { trap: 'After issue, the carrying amount does not move with market interest rates. If rates jump to 8%, Larkmere still shows 98.14 at the end of year 1. The lower market value appears only in the notes.' },
      { h3: 'When long-term debt becomes current' },
      { p: 'As time passes, the part of a loan due within the next twelve months moves up to current liabilities as the current portion. That is part of the 60 on Larkmere’s balance sheet. The move changes no cash and no total debt, yet it lowers the current ratio.' },
      { p: 'Long-term debt can also become current overnight. A **covenant** is a promise in the loan contract, such as keeping debt below a set level. If the company has broken one by the balance sheet date and the lender can demand its money back, the whole loan is normally shown as current. Under IFRS, a lender’s forgiveness that arrives after the balance sheet date comes too late to change this. US GAAP can accept one that arrives before the accounts are issued, if it lasts for more than a year.' },
      { h3: 'Deferred tax liabilities' },
      { p: 'A **deferred tax liability** is income tax that will be payable in future years because, so far, taxable profit has been smaller than the profit in the accounts, for a reason that will reverse. Suppose a machine is depreciated by 20 in the accounts but by 30 in the tax return, at a 25% tax rate. Tax paid now is lower by `(30 − 20) × 0.25 = 2.5`, and that 2.5 is the deferred tax liability. Chapter 9, Analysis of Income Taxes, teaches the topic in full.' },
      { p: 'Deferred tax is always shown as non-current, under both standards. A growing company that keeps buying machines may put off the reversal for a very long time, so some analysts treat a liability that is not expected to reverse as closer to equity than to debt.' },
      { h3: 'Provisions' },
      { p: 'A **provision** is a liability whose amount or timing is uncertain, such as product warranties or cleaning up a site. Under IFRS it is recorded when a past event has created an obligation, payment is more likely than not, and the amount can be estimated reliably. If payment is only possible, it is described in the notes as a **contingent liability** and does not appear on the balance sheet at all.' },
      { h3: 'What the notes on debt disclose' },
      { p: 'The balance sheet gives a total. The notes give the terms: each borrowing’s interest rate, currency and maturity, what assets are pledged as security, the main covenants, unused credit lines, fair value, and a schedule of when repayments fall due.' },
      { fig: { type: 'bars', title: 'When Larkmere’s $320 million of debt falls due', unit: '$', items: [['Within 1 year', 60], ['Year 2', 40], ['Year 3', 100], ['Year 4', 20], ['Year 5', 70], ['Later', 30]], note: '$ millions. The first bar is the current part; the rest add to 260.' } },
      { worked: { title: 'Worked example: reading the repayment schedule', setup: 'Use the schedule in the figure and Larkmere’s cash and marketable securities of $80 million.',
        steps: [
          'Debt after the first year: `40 + 100 + 20 + 70 + 30 = 260`, which matches the balance sheet',
          'Due within three years: `60 + 40 + 100 = 200`, which is `200 ÷ 320 = **62.5%**` of all debt',
          'Cash and securities cover the first year: `80 ÷ 60 = 1.33` times'
        ],
        answer: 'The next year is covered. The test comes in year 3, when $100 million must be repaid or borrowed again at whatever rate the market then asks. This is called refinancing risk.' } },
      { key: 'Long-term borrowings are carried at amortised cost using the rate fixed at issue, deferred tax is always non-current, and the notes show when debt falls due.' }
    ] },

    { id: 'equity', h: 'Equity: what belongs to the owners', los: [2, 4], blocks: [
      { p: 'Equity is one residual number, but the balance sheet splits it by where it came from. Owners can put money in, the business can earn and keep money, and assets can change in value without passing through profit. Each source has its own line.' },
      { list: [
        '**Share capital** (contributed capital): what owners paid for shares issued by the company. It may be split into par value and additional paid-in capital.',
        '**Preferred shares**: shares with a priority claim on dividends. They are equity if they never have to be repaid. If the company must buy them back on a fixed date, they are a liability.',
        '**Treasury shares**: the company’s own shares that it bought back. They are a deduction from equity, not an asset. They have no votes and receive no dividends.',
        '**Retained earnings**: all profits since the start that were not paid out as dividends.',
        '**Accumulated other comprehensive income (AOCI)**: the running total of OCI, such as unrealised gains on FVOCI bonds.',
        '**Noncontrolling interest**: the share of a subsidiary that belongs to outside owners, when the company controls it but owns less than 100%.'
      ] },
      { table: { caption: 'Larkmere’s statement of changes in equity, 20X2 ($ millions)', head: ['', 'Share capital', 'Retained earnings', 'AOCI', 'Treasury shares', 'Total'], rows: [
        ['Opening balance', '120', '285', '5', '−10', '400'],
        ['Net income', '0', '55', '0', '0', '55'],
        ['Dividends', '0', '−20', '0', '0', '−20'],
        ['Other comprehensive income', '0', '0', '3', '0', '3'],
        ['Shares bought back', '0', '0', '0', '−8', '−8'],
        ['**Closing balance**', '**120**', '**320**', '**8**', '**−18**', '**430**']
      ] } },
      { p: 'Follow retained earnings: `285 + 55 − 20 = 320`. Follow the total: `400 + 55 − 20 + 3 − 8 = 430`. The **statement of changes in equity** gives this walk for every company, and it is the best place to spot gains that skipped the income statement.' },
      { trap: 'Retained earnings are not a pile of cash. Larkmere’s retained earnings are 320 and its cash is 60. The profits were kept, then spent on plant, inventory and Fenwick.' },
      { trap: 'A company never records a gain or loss in profit from dealing in its own shares. Buying them back lowers assets and equity. Selling them again raises both.' },
      { key: 'Equity splits into money paid in, profits kept and value changes in AOCI, less the company’s own shares bought back.' }
    ] },

    { id: 'common-size', h: 'Common-size balance sheets', los: [4], blocks: [
      { p: 'One family spends 900 a month on food and another spends 400. Who is more careful? You cannot say until you know that the first earns 9,000 and the second 1,600. Percentages make different sizes comparable. A **common-size balance sheet** does this for companies: every line is divided by total assets.' },
      { formula: 'Common-size percentage = Balance sheet item ÷ Total assets × 100', name: 'Vertical common-size balance sheet', where: 'Liabilities and equity are also divided by total assets, so both halves add up to 100%. Parts can miss a total by 0.01 because of rounding.' },
      { table: { caption: 'Larkmere: common-size balance sheet (% of total assets)', head: ['', '20X2', '20X1'], rows: [
        ['Cash and marketable securities', '8.00', '18.75'],
        ['Trade receivables', '13.00', '11.25'],
        ['Inventories', '15.00', '12.50'],
        ['Other current assets', '2.00', '1.25'],
        ['**Total current assets**', '**38.00**', '**43.75**'],
        ['Property, plant and equipment', '42.00', '45.00'],
        ['Goodwill', '6.00', '0.00'],
        ['Other intangible assets', '9.00', '5.00'],
        ['Long-term financial assets', '5.00', '6.25'],
        ['**Total non-current assets**', '**62.00**', '**56.25**'],
        ['Current liabilities', '25.00', '21.88'],
        ['Long-term borrowings', '26.00', '22.50'],
        ['Other non-current liabilities', '6.00', '5.63'],
        ['**Total liabilities**', '**57.00**', '**50.00**'],
        ['**Total equity**', '**43.00**', '**50.00**']
      ] } },
      { p: 'The 20X1 column is each figure divided by 800. For example, cash and securities: `(110 + 40) ÷ 800 = 18.75%`. For 20X2 divide by 1,000: `(60 + 20) ÷ 1,000 = 8.00%`.' },
      { h3: 'Comparing across time' },
      { p: 'Now the story of the year stands out. Cash fell from 18.75% to 8.00% of assets. Goodwill and other intangibles rose from 5% to 15%. Equity’s share fell from 50% to 43% and long-term borrowings took its place. In one sentence: **Larkmere used its cash and new debt to buy another company.** You can see that without reading a word of the annual report.' },
      { p: 'Look also at inventories and receivables. Both rose as a share of assets, so they grew faster than total assets, which grew 25%. Some of this came with Fenwick, and it is worth taking apart.' },
      { worked: { title: 'Worked example: growth bought and growth made', setup: 'Fenwick brought $20 million of receivables and $25 million of inventories on the acquisition date. How much did each line grow in total, and without those amounts?',
        steps: [
          'Receivables, total: `130 ÷ 90 − 1 = 44.4%`',
          'Receivables, without Fenwick: `(130 − 20) ÷ 90 − 1 = **22.2%**`',
          'Inventories, total: `150 ÷ 100 − 1 = 50.0%`',
          'Inventories, without Fenwick: `(150 − 25) ÷ 100 − 1 = **25.0%**`'
        ],
        answer: 'About half of the growth was bought. The rest is Larkmere’s own, and the next step is to compare 22% and 25% with the growth of its own sales. If sales grew by much less, customers are paying more slowly and goods are sitting longer.' } },
      { h3: 'Comparing across companies' },
      { p: 'Comparing companies at one date is called **cross-sectional analysis**. Corrigan Metering is a much larger invented rival that reports in euros, with total assets of €5,400 million. In raw numbers the two cannot be compared. In percentages they can, with no currency conversion at all.' },
      { table: { caption: 'Larkmere and Corrigan at the end of 20X2 (% of total assets)', head: ['', 'Larkmere', 'Corrigan'], rows: [
        ['Cash and marketable securities', '8', '13'],
        ['Trade receivables', '13', '10'],
        ['Inventories', '15', '9'],
        ['Other current assets', '2', '2'],
        ['Property, plant and equipment', '42', '30'],
        ['Goodwill', '6', '22'],
        ['Other intangible assets', '9', '10'],
        ['Long-term financial assets', '5', '4'],
        ['Current liabilities', '25', '20'],
        ['Long-term borrowings', '26', '22'],
        ['Other non-current liabilities', '6', '8'],
        ['Equity', '43', '50']
      ] } },
      { p: 'Corrigan has 22% of its assets in goodwill, so it has grown by buying others, and a large write-down is a real possibility. Larkmere puts more into plant, receivables and inventories. Corrigan holds more cash and relies less on debt. None of this proves that one is better. It tells you which questions to ask.' },
      { trap: 'A falling percentage does not mean a falling amount. Larkmere’s PP&E went from 45% to 42% of assets, yet it grew from $360 million to $420 million. Total assets simply grew faster.' },
      { tip: 'The base is always total assets on a common-size balance sheet and revenue on a common-size income statement. Some questions show equity as a share of equity plus liabilities, which is the same base.' },
      { key: 'Divide every line by total assets, then compare the percentages across years and across companies of any size or currency.' }
    ] },

    { id: 'liquidity-ratios', h: 'Liquidity ratios: can it pay the bills that are coming?', los: [4], blocks: [
      { p: '**Liquidity** is the ability to meet short-term obligations as they fall due. Common-size statements compare each line with total assets. Ratios compare lines with each other. The three liquidity ratios share one denominator, current liabilities, and ask it a harder question each time.' },
      { formula: 'Current ratio = Current assets ÷ Current liabilities', name: 'Current ratio' },
      { formula: 'Quick ratio = (Cash + Marketable securities + Receivables) ÷ Current liabilities', name: 'Quick ratio (acid test)' },
      { formula: 'Cash ratio = (Cash + Marketable securities) ÷ Current liabilities', name: 'Cash ratio' },
      { p: 'The current ratio trusts everything. The quick ratio leaves out inventories and prepaid items, because inventory must first be sold and prepaid insurance never turns into cash. The cash ratio trusts only cash and what can be sold today.' },
      { worked: { title: 'Worked example: Larkmere’s liquidity', setup: 'Use the balance sheets at the start of the chapter.',
        steps: [
          'Current ratio, 20X2: `380 ÷ 250 = **1.52**`. In 20X1: `350 ÷ 175 = 2.00`',
          'Quick ratio, 20X2: `(60 + 20 + 130) ÷ 250 = **0.84**`. In 20X1: `(110 + 40 + 90) ÷ 175 = 1.37`',
          'Cash ratio, 20X2: `(60 + 20) ÷ 250 = **0.32**`. In 20X1: `(110 + 40) ÷ 175 = 0.86`'
        ],
        answer: 'All three fell, and the stricter the test, the harder the fall. A current ratio of 1.52 looks comfortable, but `150 ÷ 380 = 39.5%` of current assets is inventory. If customers stop buying, the 0.84 and the 0.32 matter more.' } },
      { p: 'A ratio of 0.84 is not a disaster. Cash comes in every week from new sales, and Larkmere may have an unused credit line. Also, 30 of the 250 is deferred revenue, which is settled by delivering devices. Without it, the current ratio would be `380 ÷ (250 − 30) = 1.73`.' },
      { p: 'Higher is safer for creditors, but not always better for owners. A very high ratio can mean idle cash, unpaid bills or shelves of goods nobody wants. Some supermarkets run with a current ratio below 1 and are perfectly healthy, because shoppers pay at once while suppliers wait. Compare with the same industry and the same company’s past.' },
      { h3: 'How a transaction moves the current ratio' },
      { p: 'Suppose Larkmere uses $50 million of cash to pay suppliers. Current assets and current liabilities fall by the same amount. The ratio becomes `(380 − 50) ÷ (250 − 50) = 1.65`, up from 1.52, although nothing about the business improved.' },
      { tip: 'When the ratio is above 1, taking the same amount off the top and the bottom raises it. When it is below 1, the same move lowers it. Try it with `4 ÷ 2` becoming `3 ÷ 1`, then with `2 ÷ 4` becoming `1 ÷ 3`.' },
      { trap: 'Companies can use this at year end: pay suppliers early with cash on the last day and the current ratio looks better. This is one kind of **window dressing**. The balance sheet shows one day, and the company knows which day it will be.' },
      { key: 'Current, quick and cash ratios put stricter and stricter numerators over current liabilities; compare them with peers and the past, not with a magic number.' }
    ] },

    { id: 'solvency-ratios', h: 'Solvency ratios: can it survive for the long run?', los: [4], blocks: [
      { p: '**Solvency** is the ability to meet long-term obligations. Two friends each own a flat worth 300,000. One owes 60,000 and the other owes 270,000. If prices drop by 15%, the first is fine and the second owes more than the flat is worth. Solvency ratios measure how thin the cushion of equity is.' },
      { p: 'For these ratios, **total debt** means interest-bearing borrowing, both short and long. It leaves out trade payables, deferred tax and provisions. For Larkmere it is `60 + 260 = 320` in 20X2 and `15 + 180 = 195` in 20X1.' },
      { p: 'The first two ratios set debt against the owners’ money. One counts only long-term debt, the other counts all of it.' },
      { formula: 'Long-term debt-to-equity = Long-term debt ÷ Total equity', name: 'Long-term debt-to-equity ratio' },
      { formula: 'Debt-to-equity = Total debt ÷ Total equity', name: 'Debt-to-equity ratio' },
      { p: 'The next two use total assets. The total debt ratio says what share of the assets was paid for by lenders. Financial leverage says how many dollars of assets sit on each dollar of equity.' },
      { formula: 'Total debt ratio = Total debt ÷ Total assets', name: 'Total debt ratio', where: 'Also called debt-to-assets.' },
      { formula: 'Financial leverage = Total assets ÷ Total equity', name: 'Financial leverage ratio', where: 'Here with year-end figures. Chapter 11, Financial Analysis Techniques, also uses averages for the year, as part of the DuPont analysis.' },
      { worked: { title: 'Worked example: Larkmere’s solvency', setup: 'Equity was $400 million in 20X1 and $430 million in 20X2. Total assets were $800 million and $1,000 million.',
        steps: [
          'Long-term debt-to-equity: 20X1 `180 ÷ 400 = 0.45`; 20X2 `260 ÷ 430 = **0.60**`',
          'Debt-to-equity: 20X1 `195 ÷ 400 = 0.49`; 20X2 `320 ÷ 430 = **0.74**`',
          'Total debt ratio: 20X1 `195 ÷ 800 = 24.4%`; 20X2 `320 ÷ 1,000 = **32.0%**`',
          'Financial leverage: 20X1 `800 ÷ 400 = 2.00`; 20X2 `1,000 ÷ 430 = **2.33**`'
        ],
        answer: 'Every ratio rose, so solvency weakened. Financial leverage of 2.33 means that each $1 of equity carries $2.33 of assets. The other $1.33 is owed to somebody.' } },
      { p: 'For solvency ratios **higher means riskier**, the opposite of liquidity ratios. How high is too high depends on how steady the cash flows are. A water utility with regulated prices can live with leverage that would sink a fashion brand.' },
      { table: { caption: 'Larkmere against Corrigan, end of 20X2', head: ['Ratio', 'Larkmere', 'Corrigan', 'Stronger'], rows: [
        ['Current ratio', '1.52', '1.70', 'Corrigan'],
        ['Quick ratio', '0.84', '1.15', 'Corrigan'],
        ['Cash ratio', '0.32', '0.65', 'Corrigan'],
        ['Long-term debt-to-equity', '0.60', '0.44', 'Corrigan'],
        ['Debt-to-equity', '0.74', '0.50', 'Corrigan'],
        ['Total debt ratio', '32.0%', '25.0%', 'Corrigan'],
        ['Financial leverage', '2.33', '2.00', 'Corrigan']
      ] } },
      { p: 'The Corrigan column uses total assets of €5,400 million, equity of 2,700, current liabilities of 1,080, long-term borrowings of 1,188 and total debt of 1,350. You can check each figure against its common-size percentages. For the current ratio, `34% ÷ 20% = 1.70`.' },
      { worked: { title: 'Worked example: looking through the goodwill', setup: 'Corrigan looks stronger on every line, but 22% of its assets are goodwill, `0.22 × 5,400 = 1,188`. Recalculate debt-to-equity for both companies without goodwill.',
        steps: [
          'Larkmere: `320 ÷ (430 − 60) = **0.86**`',
          'Corrigan: `1,350 ÷ (2,700 − 1,188) = **0.89**`'
        ],
        answer: 'The gap disappears. Corrigan’s lead in solvency rests on goodwill keeping its value. This is why the measurement rules from earlier in the chapter matter for ratios.' } },
      { trap: 'Read the definition in the question. Some sources use total liabilities instead of total debt. For Larkmere that would give `570 ÷ 430 = 1.33`, not 0.74. The exam states or implies interest-bearing debt unless it says otherwise.' },
      { key: 'Solvency ratios compare debt or assets with equity; higher means more financial risk, and goodwill can make equity look thicker than it is.' }
    ] },

    { id: 'limits', h: 'What the balance sheet cannot tell you', los: [0, 1, 2, 4], blocks: [
      { p: 'If Larkmere’s shares trade at a total of $900 million while its equity is $430 million, neither number is wrong. They answer different questions. **Market value** is what investors will pay for all future cash flows. **Book value** is what the accounting rules leave after liabilities. Here is why they part ways.' },
      { list: [
        '**Mixed measurement**: cash, bonds at amortised cost, shares at fair value and a factory at old cost minus depreciation are all added together. Total assets is a sum of different kinds of number.',
        '**Missing assets**: internally built brands, skills, data and customer loyalty are mostly absent.',
        '**Old values**: under the cost model, land bought thirty years ago is still at the price of thirty years ago.',
        '**One day only**: a seasonal business looks very different in January and in July, and year end may have been chosen because it is quiet.',
        '**Estimates**: bad debts, useful lives, fair values and impairment all rest on management’s judgement.',
        '**Missing obligations**: contingent liabilities and some commitments appear only in the notes.'
      ] },
      { table: { caption: 'Who measures what, on one page', head: ['Item', 'Usual measurement', 'What to check in the notes'], rows: [
        ['Trade receivables', 'Amount expected to be collected', 'Allowance as a share of gross'],
        ['Inventories', 'Lower of cost and net realisable value', 'Method and write-downs'],
        ['PP&E', 'Cost less depreciation and impairment', 'Lives, methods, any revaluation'],
        ['Bought intangibles', 'Cost less amortisation and impairment', 'Lives, additions'],
        ['Goodwill', 'Cost less impairment', 'Units, growth and discount rates'],
        ['Financial assets', 'Amortised cost or fair value, by class', 'Hierarchy level, fair value of items at cost'],
        ['Long-term borrowings', 'Amortised cost', 'Repayment dates, covenants, fair value'],
        ['Deferred tax liability', 'Temporary difference × tax rate', 'What caused it, when it reverses']
      ] } },
      { h3: 'One event, traced through everything' },
      { worked: { title: 'Worked example: a write-off tested against the ratios', setup: 'Suppose Larkmere had written off $40 million of Fenwick’s goodwill at the end of 20X2. Assume no tax effect. What happens to the ratios?',
        steps: [
          'Total assets: `1,000 − 40 = 960`. Equity: `430 − 40 = 390`. Debt is still `320`',
          'Debt-to-equity: `320 ÷ 390 = **0.82**`, up from 0.74',
          'Financial leverage: `960 ÷ 390 = **2.46**`, up from 2.33',
          'Total debt ratio: `320 ÷ 960 = 33.3%`, up from 32.0%',
          'Current ratio: goodwill is non-current, so it stays at 1.52. Cash does not change either'
        ],
        answer: 'Not one dollar left the company, yet every solvency ratio got worse. If a loan covenant capped debt-to-equity at 0.80, this accounting entry alone would break it.' } },
      { p: 'So use the balance sheet with its companions. The income statement says how profitable the assets are. The cash flow statement, taught next in chapters 4 and 5, says whether profit turns into cash. The notes say how every number was measured. And a trend over several years says more than any single date.' },
      { tip: 'For any exam question about an accounting choice, ask in this order: what happens to assets, what happens to liabilities, and so what happens to equity? Then put the new numbers into the ratio. You need no memorised list.' },
      { key: 'Book value is not market value: know how each line was measured and what is missing before trusting a ratio.' }
    ] }
  ],
  recap: [
    'Assets equal liabilities plus equity, on one single day, and equity is whatever is left over.',
    'Current means within one year or one operating cycle, whichever is longer; banks usually list items by liquidity instead.',
    'Receivables are shown net of an allowance for expected bad debts, and deferred revenue is settled by delivering, not by paying.',
    'Bought intangibles are recorded at cost, acquired ones at fair value, and internally built ones are mostly expensed.',
    'IFRS expenses research and capitalises development once six conditions are met; US GAAP expenses both, with exceptions for software.',
    'Finite-lived intangibles are amortised; indefinite-lived intangibles and goodwill are tested for impairment at least once a year.',
    'Goodwill is the purchase price minus the fair value of identifiable net assets, and an impairment of goodwill is never reversed.',
    'IFRS compares a cash-generating unit with its recoverable amount; US GAAP compares a reporting unit with its fair value and stops the loss at the amount of goodwill.',
    'Financial assets are at amortised cost, fair value through OCI or fair value through profit or loss; the class changes when and where gains appear, not the total.',
    'Gains on debt at fair value through OCI move to profit on sale; gains on shares under the IFRS OCI choice never do.',
    'Long-term borrowings are carried at amortised cost with the interest rate fixed at issue, so a discount makes interest expense larger than the coupon.',
    'A common-size balance sheet divides every line by total assets.',
    'Liquidity ratios use current liabilities as the base and higher is safer; solvency ratios compare debt or assets with equity and higher is riskier.',
    'An impairment uses no cash and does not touch the current ratio, but it lowers equity and worsens solvency ratios.'
  ],
  formulas: [
    ['Balance sheet equation', 'Assets = Liabilities + Equity'],
    ['Working capital', 'Working capital = Current assets − Current liabilities'],
    ['Net trade receivables', 'Net receivables = Gross receivables − Allowance for doubtful accounts'],
    ['Straight-line amortisation', 'Annual amortisation = (Cost − Residual value) ÷ Useful life'],
    ['Goodwill (100% acquired)', 'Goodwill = Purchase price − (Fair value of identifiable assets − Fair value of liabilities)'],
    ['Common-size percentage', 'Common-size percentage = Balance sheet item ÷ Total assets × 100'],
    ['Current ratio', 'Current ratio = Current assets ÷ Current liabilities'],
    ['Quick ratio', 'Quick ratio = (Cash + Marketable securities + Receivables) ÷ Current liabilities'],
    ['Cash ratio', 'Cash ratio = (Cash + Marketable securities) ÷ Current liabilities'],
    ['Long-term debt-to-equity', 'Long-term debt-to-equity = Long-term debt ÷ Total equity'],
    ['Debt-to-equity', 'Debt-to-equity = Total debt ÷ Total equity'],
    ['Total debt ratio', 'Total debt ratio = Total debt ÷ Total assets'],
    ['Financial leverage', 'Financial leverage = Total assets ÷ Total equity']
  ],
  glossary: [
    ['Balance sheet', 'A statement of a company’s assets, liabilities and equity at one date.'],
    ['Equity', 'What is left for the owners after liabilities are taken from assets.'],
    ['Operating cycle', 'The time from buying or making goods to collecting cash from selling them.'],
    ['Working capital', 'Current assets minus current liabilities.'],
    ['Net realisable value', 'The amount a company expects to receive from an asset after the costs of finishing and selling it; for receivables, the amount it expects to collect.'],
    ['Allowance for doubtful accounts', 'An estimate of customer bills that will not be paid, subtracted from gross receivables.'],
    ['Deferred revenue', 'Cash received before the goods or services are delivered; a liability.'],
    ['Identifiable intangible asset', 'A non-physical asset that can be separated from the business or that comes from a contract or legal right.'],
    ['Capitalise', 'To record spending as an asset instead of an expense.'],
    ['Amortisation', 'Spreading the cost of a finite-lived intangible asset over its useful life.'],
    ['Carrying amount', 'The amount at which an item is shown on the balance sheet; also called book value.'],
    ['Fair value', 'The price to sell an asset or transfer a liability in an orderly market transaction today.'],
    ['Goodwill', 'The purchase price of a business minus the fair value of its identifiable net assets.'],
    ['Economic goodwill', 'A company’s real ability to earn more than its separate assets would, whether or not it is recorded.'],
    ['Impairment', 'A write-down of an asset whose carrying amount can no longer be recovered.'],
    ['Recoverable amount', 'Under IFRS, the higher of fair value less costs of disposal and value in use.'],
    ['Amortised cost', 'The starting amount less repayments, adjusted for the part of a discount or premium already recognised, less expected credit losses on assets.'],
    ['Other comprehensive income (OCI)', 'Gains and losses that bypass net income and go straight to equity.'],
    ['Recycling', 'Moving a gain or loss from OCI into profit when the asset is sold.'],
    ['Fair value hierarchy', 'Three levels that show how observable the inputs behind a fair value are.'],
    ['Deferred tax liability', 'Income tax payable in future years because taxable profit has so far been lower than accounting profit for a reason that will reverse.'],
    ['Treasury shares', 'A company’s own shares that it has bought back; a deduction from equity.'],
    ['Common-size balance sheet', 'A balance sheet with every line shown as a percentage of total assets.'],
    ['Liquidity', 'The ability to meet short-term obligations.'],
    ['Solvency', 'The ability to meet long-term obligations.']
  ],
  checks: [
    ['60+20+130+150+20', '380'], ['110+40+90+100+10', '350'], ['420+60+90+50', '620'], ['360+0+40+50', '450'], ['380+420+60+90+50', '1,000'], ['350+360+40+50', '800'],
    ['95+45+30+20+60', '250'], ['80+40+25+15+15', '175'], ['260+30+30', '320'], ['180+20+25', '225'], ['95+45+30+20+60+260+30+30', '570'], ['175+225', '400'], ['1000-570', '430'], ['300000+20000-200000', '120,000'],
    ['350-175', '175'], ['380-250', '130'], ['4+7-3', '8'], ['138-8', '130'], ['4/94*100', '4.26%'], ['8/138*100', '5.80%'],
    ['12+4*2', '20'], ['12-12/6', '10'], ['12-2*12/6', '8'], ['28+12+30-12', '58'], ['20-4', '16'], ['12+8-4', '16'], ['58+16+16', '90'], ['12+50+8', '70'], ['40+70-20', '90'], ['50/70*100', '71.4%'], ['8/70*100', '11.4%'],
    ['20+25+60', '105'], ['20+25+70+30+20', '165'], ['165-45', '120'], ['180-(20+25+70+30+20-45)', '60'], ['60+10+30+20+60', '180'], ['180-(105-45)', '120'], ['120-110', '10'], ['500000-350000', '150,000'],
    ['130+60', '190'], ['190-Math.max(148,155)', '35'], ['60-35', '25'], ['190-150', '40'], ['60-40', '20'], ['190-120', '70'], ['70-60', '10'], ['430-60', '370'], ['430-60-90', '280'], ['150/430*100', '34.9%'],
    ['50/1.06+50/1.06**2+1050/1.06**3', '973.27'], ['(50/1.06+50/1.06**2+1050/1.06**3)*0.06', '58.40'], ['50/1.06+1050/1.06**2', '981.67'], ['(50/1.06+1050/1.06**2)*0.06', '58.90'], ['1050/1.06', '990.57'], ['1000-973.27', '26.73'],
    ['(50/1.06+50/1.06**2+1050/1.06**3)*0.06-50', '8.40'], ['(50/1.06+1050/1.06**2)*0.06-50', '8.90'],
    ['50/1.04+1050/1.04**2', '1,018.86'], ['1050/1.055', '995.26'], ['50/1.04+1050/1.04**2-(50/1.06+1050/1.06**2)', '37.19'], ['1050/1.055-1050/1.06', '4.69'], ['(1050/1.055-1050/1.06)-(50/1.04+1050/1.04**2-50/1.06-1050/1.06**2)', '−32.50'],
    ['50+1018.8609-973.2699', '95.59'], ['50+1050/1.055-(50/1.04+1050/1.04**2)', '26.40'], ['58.8999+4.6946', '63.59'], ['100+1050/1.055-(50/1.06+50/1.06**2+1050/1.06**3)', '121.99'],
    ['10+60', '70'], ['10+430-460', '−20'], ['20+430-400', '50'], ['60-30', '30'],
    ['4/1.05+4/1.05**2+104/1.05**3', '97.28'], ['(4/1.05+4/1.05**2+104/1.05**3)*0.05', '4.86'], ['4/1.05+104/1.05**2', '98.14'], ['(4/1.05+104/1.05**2)*0.05', '4.91'], ['104/1.05', '99.05'], ['104/1.05*0.05', '4.95'], ['100-(4/1.05+4/1.05**2+104/1.05**3)', '2.72'],
    ['(30-20)*0.25', '2.5'], ['40+100+20+70+30', '260'], ['60+40+100', '200'], ['200/320*100', '62.5%'], ['80/60', '1.33'],
    ['285+55-20', '320'], ['5+3', '8'], ['-10-8', '−18'], ['120+320+8-18', '430'], ['400+55-20+3-8', '430'], ['120+285+5-10', '400'],
    ['80/1000*100', '8.00'], ['150/800*100', '18.75'], ['90/800*100', '11.25'], ['100/800*100', '12.50'], ['10/800*100', '1.25'], ['350/800*100', '43.75'], ['360/800*100', '45.00'], ['50/800*100', '6.25'], ['450/800*100', '56.25'], ['175/800*100', '21.88'], ['180/800*100', '22.50'], ['45/800*100', '5.63'], ['570/1000*100', '57.00'], ['430/1000*100', '43.00'], ['250/1000*100', '25.00'], ['60/1000*100', '6.00'], ['90/1000*100', '9.00'],
    ['(1000/800-1)*100', '25%'], ['(130/90-1)*100', '44.4%'], ['(110/90-1)*100', '22.2%'], ['(150/100-1)*100', '50.0%'], ['(125/100-1)*100', '25.0%'],
    ['380/250', '1.52'], ['350/175', '2.00'], ['210/250', '0.84'], ['240/175', '1.37'], ['80/250', '0.32'], ['150/175', '0.86'], ['150/380*100', '39.5%'], ['380/220', '1.73'], ['330/200', '1.65'],
    ['180/400', '0.45'], ['260/430', '0.60'], ['195/400', '0.49'], ['320/430', '0.74'], ['195/800*100', '24.4%'], ['320/1000*100', '32.0%'], ['1000/430', '2.33'],
    ['0.34*5400/(0.20*5400)', '1.70'], ['0.23*5400/(0.20*5400)', '1.15'], ['0.13*5400/(0.20*5400)', '0.65'], ['0.22*5400/(0.5*5400)', '0.44'], ['1350/2700', '0.50'], ['1350/5400*100', '25.0%'], ['5400/2700', '2.00'], ['0.22*5400', '1,188'], ['0.2*5400', '1,080'],
    ['320/370', '0.86'], ['1350/(2700-1188)', '0.89'], ['570/430', '1.33'],
    ['320/390', '0.82'], ['960/390', '2.46'], ['320/960*100', '33.3%']
  ]
});
