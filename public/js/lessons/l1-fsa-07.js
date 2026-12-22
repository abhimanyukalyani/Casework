/* Level I Financial Statement Analysis, Learning Module 7: Analysis of Long-Term Assets.
   Original teaching text written for this site. */
LESSON('r1-fsa-07', {
  minutes: 95,
  why: 'Factories, machines, patents and brands are bought once and used for years, so accountants must decide how much of their cost lands in each year. Those decisions move profit, equity and almost every ratio without moving the cash from the business at all. This chapter follows an asset from the day it is acquired to the day it leaves the books, shows where IFRS and US GAAP part company, and then teaches you to read the notes and work out how old a company’s assets really are.',
  before: ['r1-fsa-02', 'r1-fsa-03'],
  outcomes: [
    'Compare how intangible assets are reported when they are purchased, developed inside the company, or acquired in a business combination',
    'Explain and evaluate how impairment and derecognition of property, plant and equipment and of intangible assets change the financial statements and ratios',
    'Analyse and interpret the disclosures companies give about property, plant and equipment and intangible assets'
  ],
  sections: [
    { id: 'life-of-an-asset', h: 'The life of a long-term asset, and what goes into its cost', los: [1, 2], blocks: [
      { p: 'You buy a van for your business and expect to drive it for five years. It would be odd to say the whole price was a cost of the first month. The van will help you earn money for five years, so its cost should be spread over those years. That one idea sits under everything in this chapter.' },
      { p: 'A **long-term asset** (also called a non-current or long-lived asset) is something a company controls and expects to benefit from for more than one year. **Property, plant and equipment (PPE)** is the kind you can touch: land, buildings, machines, vehicles. **Intangible assets** have no physical form: patents, licences, brands, software.' },
      { fig: { type: 'flow', title: 'The four stages in the life of a long-term asset', steps: [['Acquire', 'Record it at cost, or expense it'], ['Use', 'Spread the cost: depreciation or amortisation'], ['Impair', 'Write it down if it is worth less than the books say'], ['Leave', 'Sell, scrap or exchange it: derecognition']] } },
      { def: ['Carrying amount', 'The figure at which an asset sits on the balance sheet, also called net book value. For an asset held at cost it is the original cost, minus the depreciation charged so far, minus any impairment losses.'] },
      { p: 'The official outcomes for this module begin with intangible assets, impairment and disclosures. They assume you are already at ease with cost, depreciation and revaluation. Nothing later makes sense without them, so we build that groundwork first, quickly but completely.' },
      { h3: 'Cost on day one' },
      { p: 'We follow Larkfield Bakeries, an invented company that bakes bread for supermarkets. **All amounts in this chapter are in thousands of dollars** unless stated. Larkfield buys a new oven line. The rule under both IFRS and US GAAP is that cost includes the purchase price and everything needed to get the asset to its place and ready to work as management intends.' },
      { table: { caption: 'What goes into the cost of an asset, and what does not', head: ['Part of the asset’s cost', 'Expensed straight away'], rows: [
        ['Price paid, after trade discounts', 'Training staff to use it'],
        ['Delivery and handling', 'General and administrative overheads'],
        ['Site preparation and installation', 'Advertising and opening events'],
        ['Testing that it works', 'Losses while demand builds up'],
        ['Present value of a duty to dismantle it and clean up later', 'Routine repairs and maintenance']
      ] } },
      { worked: { title: 'Worked example: the cost of Larkfield’s oven line', setup: 'List price 460 with a trade discount of 10. Delivery 8, installation 26, testing 10. Larkfield must one day remove the line, and the present value of that duty is 6. It also spends 7 training staff and 4 on a launch party.',
        steps: [
          'Price after the discount: `460 − 10 = 450`',
          'Add the costs of getting it ready: `450 + 8 + 26 + 10 = 494`',
          'Add the present value of the dismantling duty: `494 + 6 = **500**`',
          'Training and the party do not make the oven ready to work, so `7 + 4 = **11**` is expensed this year'
        ],
        answer: 'The oven line goes on the balance sheet at 500. The other 11 goes through the income statement at once.' } },
      { p: 'Putting a cost on the balance sheet is called **capitalising** it. Charging it to profit at once is **expensing** it. Later spending follows the same logic: money that extends the asset’s life or raises what it can do is capitalised, while money that only keeps it running is expensed. The full comparison of the two choices, including interest capitalised during construction, is in the chapter on analysing income statements.' },
      { trap: 'Staff training is the classic wrong option in a "which cost is included?" question. It feels necessary, but it prepares the people, not the machine. Under both sets of standards treat it as an expense.' },
      { key: 'Cost is everything needed to get the asset in place and ready to work; it then sits on the balance sheet as a carrying amount that shrinks as the asset is used.' }
    ] },

    { id: 'depreciation-methods', h: 'Three ways to spread the cost over the asset’s life', los: [1, 2], blocks: [
      { p: '**Depreciation** is the process of spreading an asset’s cost over the years it is used. It does not measure the fall in market price, and it does not set cash aside to buy a replacement. It is an allocation: this year’s share of a cost already paid.' },
      { list: [
        '**Useful life** is how long the company expects to use the asset, not how long the asset could physically last.',
        '**Residual value** (or salvage value) is what the company expects to get for the asset at the end of that life.',
        '**Depreciable amount** is cost minus residual value: the total that will ever be charged as depreciation.',
        '**Accumulated depreciation** is the running total charged so far. Cost minus accumulated depreciation is the carrying amount.'
      ] },
      { p: 'Larkfield’s oven line cost 500. Larkfield expects to use it for 5 years and then sell it for 50, so the depreciable amount is `500 − 50 = 450`. Land is the exception to all this: it does not wear out, so it is not depreciated.' },
      { h3: 'Straight line' },
      { p: 'The simplest pattern charges the same amount every year. It suits assets that give the same service each year, such as a building.' },
      { formula: 'Depreciation = (Cost − Residual value) ÷ Useful life', name: 'Straight-line depreciation', vars: [['Useful life', 'expected years of use']] },
      { p: 'For the oven line: `450 ÷ 5 = **90**` a year. The carrying amount falls 500, 410, 320, 230, 140, 50.' },
      { h3: 'Accelerated: double-declining balance' },
      { p: 'Some assets do most of their good work when new. An **accelerated method** charges more in the early years and less later. The common one is the **double-declining balance** method. Take the straight-line rate, double it, and apply it to the carrying amount at the start of each year.' },
      { formula: 'Depreciation = (2 ÷ Useful life) × Carrying amount at start of year', name: 'Double-declining balance depreciation', vars: [['2 ÷ Useful life', 'twice the straight-line rate']], where: 'Ignore residual value in the formula, but stop once the carrying amount has fallen to residual value.' },
      { worked: { title: 'Worked example: double-declining balance on the oven line', setup: 'Cost 500, residual value 50, life 5 years.',
        steps: [
          'Rate: `2 ÷ 5 = 40%`',
          'Year 1: `0.40 × 500 = 200`. Carrying amount `500 − 200 = 300`',
          'Year 2: `0.40 × 300 = 120`. Carrying amount 180',
          'Year 3: `0.40 × 180 = 72`. Carrying amount 108',
          'Year 4: `0.40 × 108 = 43.2`. Carrying amount 64.8',
          'Year 5: the formula gives `0.40 × 64.8 = 25.92`, which would take the asset to 38.88, below its residual value of 50. So charge only `64.8 − 50 = **14.8**`'
        ],
        answer: 'Total depreciation is still 450. Only the timing has changed: 71% of it falls in the first two years.' } },
      { trap: 'Two slips on this method. First, subtracting residual value before applying the rate: do not, the rate goes on the full carrying amount. Second, letting the last year run below residual value.' },
      { h3: 'Units of production' },
      { p: 'If an asset wears out with use and not with time, charge by use. The **units-of-production** method finds the cost per unit of output, then multiplies by each year’s output. A mine, an aircraft engine or a printing press might use it.' },
      { formula: 'Depreciation = ((Cost − Residual value) ÷ Total expected output) × Output this year', name: 'Units-of-production depreciation', vars: [['Total expected output', 'units over the whole life']] },
      { worked: { title: 'Worked example: units of production on the oven line', setup: 'Larkfield expects 9,000 thousand loaves over the life: 2,400, then 2,200, 1,800, 1,400 and 1,200 thousand.',
        steps: [
          'Rate per loaf: `450 ÷ 9000 = 0.05`, which is 5 cents a loaf',
          'Year 1: `0.05 × 2400 = 120`',
          'Year 2: `0.05 × 2200 = 110`',
          'Years 3 to 5: 90, 70 and 60',
          'Total: `120 + 110 + 90 + 70 + 60 = **450**`'
        ],
        answer: 'The charge follows the bread. In a quiet year depreciation falls with output, so it behaves like a variable cost.' } },
      { table: { caption: 'One oven line, three methods (thousands of dollars)', head: ['Year', 'Straight line', 'Double declining', 'Units of production'], rows: [
        ['1', '90', '200', '120'], ['2', '90', '120', '110'], ['3', '90', '72', '90'], ['4', '90', '43.2', '70'], ['5', '90', '14.8', '60'], ['Total', '450', '450', '450']
      ] } },
      { fig: { type: 'line', title: 'All three methods travel from 500 to 50, by different routes', x: 'End of year', y: 'Carrying amount (thousands of dollars)', yMin: 0, series: [
        { name: 'Straight line', pts: [[0, 500], [1, 410], [2, 320], [3, 230], [4, 140], [5, 50]] },
        { name: 'Double declining', pts: [[0, 500], [1, 300], [2, 180], [3, 108], [4, 64.8], [5, 50]] },
        { name: 'Units of output', pts: [[0, 500], [1, 380], [2, 270], [3, 180], [4, 110], [5, 50]], dash: true }
      ] } },
      { key: 'Every method charges the same total, cost minus residual value; the method only decides which years carry it.' }
    ] },

    { id: 'method-effects', h: 'What the choice does to profit and ratios', los: [1, 2], blocks: [
      { p: 'Two bakeries buy the same oven on the same day and sell the same bread. One uses straight line, the other double-declining balance. Nothing about the businesses differs, yet their reports do. An analyst has to see through that.' },
      { worked: { title: 'Worked example: same business, two methods', setup: 'Larkfield’s oven division has sales of 1,000 a year and operating profit before depreciation of 240 a year. Its other assets stay at 600. Compare year 1 and year 5. Ignore interest and tax.',
        steps: [
          'Year 1 operating profit, straight line: `240 − 90 = **150**`, a margin of `150 ÷ 1000 = 15.0%`',
          'Year 1 operating profit, double declining: `240 − 200 = **40**`, a margin of `40 ÷ 1000 = 4.0%`',
          'Year 1 closing assets: `600 + 410 = 1010` against `600 + 300 = 900`',
          'Year 1 asset turnover (sales over closing assets): `1000 ÷ 1010 = 0.990` against `1000 ÷ 900 = 1.111`',
          'Year 5 operating profit: `240 − 90 = 150` against `240 − 14.8 = **225.2**`, so margins of 15.0% and 22.5%',
          'Five-year total: `5 × 240 − 450 = **750**` for both'
        ],
        answer: 'The accelerated user looks weak at first and strong later. Over the whole life the profits are identical.' } },
      { table: { caption: 'Accelerated compared with straight line', head: ['Item', 'Early years', 'Later years'], rows: [
        ['Depreciation expense', 'Higher', 'Lower'],
        ['Operating and net profit, margins', 'Lower', 'Higher'],
        ['Carrying amount, total assets, equity', 'Lower', 'Lower, until the gap closes at the end'],
        ['Fixed asset turnover', 'Higher', 'Higher, until the gap closes'],
        ['Return on assets', 'Usually lower', 'Higher'],
        ['Debt to equity', 'Higher', 'Higher, until the gap closes'],
        ['Total cash flow', 'No change', 'No change']
      ] } },
      { p: 'Why is cash unchanged? The oven was paid for on day one. Depreciation is a later book entry, which is why the cash flow statement adds it back to profit under the indirect method. A tax authority normally has its own depreciation rules, so the method in the published accounts does not usually change the tax bill either. The gap between the two creates deferred tax, which has its own chapter.' },
      { eg: 'You pay 60 for a year’s gym membership in January. You can tell yourself it costs 5 a month, or 20 in each of the three months when you really go. The story changes. Your bank balance does not.' },
      { p: 'Depreciation also has more than one home on the income statement. The charge on the oven belongs to production, so it goes first into the cost of the bread and reaches the income statement in cost of sales. The charge on office computers sits in administrative expenses. Read the notes to find the total.' },
      { trap: 'Questions like to say that accelerated depreciation "reduces cash flow". It does not. It lowers profit and raises the add-back by the same amount. Only a difference in tax actually paid could move cash.' },
      { key: 'Faster depreciation means lower profit, assets and equity early and higher profit later; total profit and pre-tax cash flow do not change.' }
    ] },

    { id: 'components-and-estimates', h: 'Components, and changing your mind about the estimates', los: [1, 2], blocks: [
      { p: 'A house is not one thing that wears out all at once. The walls last many decades, the roof a couple, the boiler maybe ten or fifteen years. If you charged the whole house over 40 years, you would still be "paying" for a boiler that was scrapped long ago.' },
      { p: '**Component depreciation** treats each significant part with its own life as a separate asset. IFRS requires it when a part’s cost is significant compared with the whole. US GAAP allows it, but companies there seldom use it.' },
      { worked: { title: 'Worked example: Larkfield’s bakery building', setup: 'The building cost 2,000: structure 1,400 (40 years), roof 200 (20 years), heating and cooling 400 (10 years). No residual values. Straight line.',
        steps: [
          'Structure: `1400 ÷ 40 = 35`',
          'Roof: `200 ÷ 20 = 10`',
          'Heating and cooling: `400 ÷ 10 = 40`',
          'Component total: `35 + 10 + 40 = **85**` a year',
          'As one asset over 40 years: `2000 ÷ 40 = **50**` a year'
        ],
        answer: 'Components lift the yearly charge from 50 to 85 in the early years. When the heating is replaced in year 10, its carrying amount is already zero and the new system is capitalised as a new asset.' } },
      { h3: 'Estimates change' },
      { p: 'Useful life and residual value are guesses. IFRS asks companies to review them, and the method, at least once a year. Under both sets of standards a revision is a **change in accounting estimate**: past years are left alone, and the remaining carrying amount is spread over the new remaining life. This is called **prospective** treatment.' },
      { formula: 'New depreciation = (Carrying amount now − New residual value) ÷ Remaining life', name: 'Depreciation after a change in estimate', vars: [['Remaining life', 'years left from today, on the new estimate']] },
      { worked: { title: 'Worked example: the oven lasts longer than planned', setup: 'After two years of straight-line depreciation the oven line is carried at 320. Larkfield now expects 5 more years of use, not 3, and a residual value of 20.',
        steps: [
          'Amount still to be charged: `320 − 20 = 300`',
          'Spread over 5 years: `300 ÷ 5 = **60**`',
          'The old charge was 90, so operating profit rises by `90 − 60 = **30**` a year with no change in the business'
        ],
        answer: 'Profit has improved because of an estimate, not because more bread was sold.' } },
      { p: 'This is where judgement can turn into flattery. Longer lives and higher residual values lower the yearly charge and lift profit today, at the cost of a loss on disposal or an impairment later. Compare a company’s lives with those of its rivals. If one airline writes its planes off over 20 years and another uses 30 for the same model, their margins are not comparable until you adjust.' },
      { trap: 'After a change in estimate, divide by the remaining life, not the new total life. Here that is 5 years, even though the oven will have been used for 7 in all. And start from today’s carrying amount, not the original cost.' },
      { key: 'Split an asset into parts with different lives, and when an estimate changes, spread what is left over the years that are left.' }
    ] },

    { id: 'revaluation-and-property', h: 'Cost model, revaluation model and investment property', los: [1, 2], blocks: [
      { p: 'Your parents bought a flat decades ago for a tenth of what it would fetch today. Which number belongs on their balance sheet? The **cost model** says the old price, less depreciation. The **revaluation model** says today’s fair value. US GAAP allows only the cost model for PPE and intangibles. IFRS lets the company choose, class by class.' },
      { p: '**Fair value** is the price an asset would sell for in an orderly deal between market participants. A company that picks the revaluation model must apply it to the whole class (all land, or all buildings), not just the pieces that have gone up, and must keep the values up to date. For intangible assets it is allowed only where an active market exists, which is rare.' },
      { h3: 'Where the gain or loss goes' },
      { p: 'An increase does not normally count as profit, because nobody has paid it. It goes to **other comprehensive income (OCI)** and builds up in equity as a **revaluation surplus**. A decrease goes to profit or loss. The twist is that each one first undoes the other. A fall uses up any earlier surplus on that asset first, and a rise first reverses any earlier loss taken to profit.' },
      { worked: { title: 'Worked example: a plot of land over three years', setup: 'Larkfield (reporting under IFRS) buys land for 800. Its fair value is 900, then 740, then 830 at the next three year ends. Land is not depreciated.',
        steps: [
          'Year 1: up `900 − 800 = 100`. All of it goes to OCI. Surplus 100',
          'Year 2: down `900 − 740 = 160`. The first 100 cancels the surplus through OCI. The other `160 − 100 = **60**` is a loss in profit or loss',
          'Year 3: up `830 − 740 = 90`. The first 60 reverses the earlier loss, so it is a gain in profit or loss. The other `90 − 60 = **30**` goes to OCI'
        ],
        answer: 'At the end the land stands at 830, which is 30 above cost, and the surplus is 30. Profit or loss has taken nothing on balance: −60, then +60.' } },
      { tip: 'Picture a line at the carrying amount the asset would have under the cost model (800 here). Movements above the line go to OCI. Movements below it go to profit or loss.' },
      { h3: 'Revaluing something that is depreciated' },
      { worked: { title: 'Worked example: a warehouse is revalued upwards', setup: 'Cost 1,000, life 20 years, no residual value. After 5 years the carrying amount is 750. It is revalued to 900. Before this, Larkfield’s debt is 2,000, its equity 1,500 and its yearly net income 180. Ignore tax.',
        steps: [
          'Surplus to OCI: `900 − 750 = 150`, so equity becomes `1500 + 150 = 1650`',
          'New depreciation: `900 ÷ 15 = 60` a year, up from `1000 ÷ 20 = 50`',
          'Next year’s net income: `180 − 10 = 170`',
          'Debt to equity: from `2000 ÷ 1500 = 1.33` to `2000 ÷ 1650 = **1.21**`',
          'Return on equity (on opening equity): from `180 ÷ 1500 = 12.0%` to `170 ÷ 1650 = **10.3%**`'
        ],
        answer: 'An upward revaluation makes the balance sheet look safer and the business look less profitable, both at once.' } },
      { p: 'When a revalued asset is sold, the surplus left in equity moves straight to retained earnings. It never passes through the income statement. Companies under borrowing pressure sometimes revalue to improve debt ratios, so ask why it was done, and whether an independent valuer did it.' },
      { h3: 'Investment property' },
      { p: 'IFRS has a separate class for **investment property**: land or buildings held to earn rent, to rise in value, or both. The bakery is not one, because Larkfield uses it. An old mill rented to offices is. The company chooses the cost model or the **fair value model** and applies it to all its investment property. US GAAP has no such general class, so companies there mostly use cost.' },
      { worked: { title: 'Worked example: the rented mill', setup: 'The mill cost 1,200 with a 30-year life and earns net rent of 90 a year. Fair value is 1,260 after year 1 and 1,230 after year 2.',
        steps: [
          'Cost model: depreciation `1200 ÷ 30 = 40`, so profit is `90 − 40 = **50**` in each year. Fair value is still disclosed in the notes',
          'Fair value model, year 1: no depreciation, gain `1260 − 1200 = 60`, so profit is `90 + 60 = **150**`',
          'Fair value model, year 2: loss `1260 − 1230 = 30`, so profit is `90 − 30 = **60**`'
        ],
        answer: 'The fair value model puts every rise and fall into profit, so earnings swing with the property market.' } },
      { trap: 'Do not mix up two fair value routes. Under the revaluation model for PPE, a rise goes to OCI and the asset is still depreciated. Under the fair value model for investment property, a rise goes to profit or loss and there is no depreciation.' },
      { key: 'Under IFRS a revaluation rise goes to OCI and a fall to profit, each first undoing the other; investment property at fair value sends both to profit; US GAAP stays with cost.' }
    ] },

    { id: 'purchased-intangibles', h: 'Intangible assets, and the ones a company buys', los: [0], blocks: [
      { p: 'A well-loved brand name can be worth more than every factory a company owns, yet you cannot trip over it. Intangible assets are hard to account for because their value is hard to prove. So the rules turn on evidence, and the best evidence is that someone paid for them.' },
      { def: ['Identifiable intangible asset', 'A non-monetary asset with no physical substance that can be separated from the business and sold, licensed or rented, or that comes from a contract or a legal right. The company must control it and expect future benefits from it.'] },
      { p: 'Patents, copyrights, franchises, licences, customer lists and trademarks can all pass that test. A loyal workforce does not, because staff may leave. **Goodwill** does not either: it cannot be separated from the business as a whole. It appears only when one company buys another, as we will see.' },
      { h3: 'Finite or indefinite life' },
      { p: 'An intangible asset with a **finite life** is spread over that life. The word changes from depreciation to **amortisation**, but the arithmetic is the same, usually straight line with no residual value. The life is the shorter of the legal life and the period in which the company expects to benefit.' },
      { p: 'An asset has an **indefinite life** when there is no foreseeable end to the cash it will bring in. A trademark that can be renewed cheaply for ever is the usual example. Such an asset is not amortised. It is tested for impairment at least once a year instead. Indefinite does not mean infinite: the company reviews the judgement each period, and amortisation begins if an end comes into view.' },
      { h3: 'The first route: buying it' },
      { p: 'An intangible bought on its own is treated just like a machine: record it at cost, including legal fees and other costs of getting it ready to use. IFRS and US GAAP agree. The cash paid is an investing outflow.' },
      { worked: { title: 'Worked example: a purchased licence', setup: 'Larkfield pays 230 for the licence to bake a popular low-salt loaf, plus 10 in legal fees. The licence lasts 12 years, but Larkfield expects the loaf to sell for only 8.',
        steps: [
          'Cost: `230 + 10 = 240`',
          'Life: the shorter of 12 and 8, so 8 years',
          'Amortisation: `240 ÷ 8 = **30**` a year',
          'Carrying amount after 3 years: `240 − 3 × 30 = **150**`'
        ],
        answer: 'The licence costs profit 30 a year for eight years. The cash outflow of 240 was all in year 1, in investing.' } },
      { p: 'Sometimes several assets come for one price. If they are not a whole business, share the price between them **in proportion to their fair values**.' },
      { worked: { title: 'Worked example: one price, three intangibles', setup: 'Larkfield pays 900 for a patent (fair value 400), a customer list (100) and a trademark (500).',
        steps: [
          'Total fair value: `400 + 100 + 500 = 1000`, so each asset is recorded at `900 ÷ 1000 = 90%` of its fair value',
          'Patent: `0.9 × 400 = **360**`',
          'Customer list: `0.9 × 100 = **90**`',
          'Trademark: `0.9 × 500 = **450**`'
        ],
        answer: 'The three figures add to 900. The split matters: the patent and the list will be amortised, while a trademark with an indefinite life will not. A buyer who puts more on the trademark reports higher profit each year.' } },
      { key: 'A purchased intangible goes on the balance sheet at cost; it is amortised if its life is finite and only tested for impairment if its life is indefinite.' }
    ] },

    { id: 'internal-intangibles', h: 'Intangibles developed inside the company', los: [0], blocks: [
      { p: 'Think of a student writing a novel. For months it is only notes and dead ends. Later there is a finished draft and a signed publishing deal. When did the student come to own something valuable? The second route has to answer that kind of question, and IFRS and US GAAP answer it differently.' },
      { p: 'The starting point is caution. As a rule, the cost of building intangible assets inside the company is **expensed as incurred**. Money spent building a brand, a customer list or a reputation is always expensed under both sets of standards. That is why some of the most famous brands in the world do not appear on their owners’ balance sheets at all.' },
      { h3: 'IFRS: research is expensed, development may be an asset' },
      { p: '**Research** is the search for new knowledge. **Development** is turning that knowledge into a plan or design for a new product or process, before production starts. Under IFRS all research is expensed. Development costs must be capitalised from the point at which the company can show **all** of these:' },
      { list: [
        'it is technically feasible to finish the asset',
        'the company intends to finish it, and to use or sell it',
        'it is able to use or sell it',
        'the asset will probably bring future benefits, for instance because a market for it exists',
        'there are enough technical, financial and other resources to finish',
        'the spending on it can be measured reliably'
      ] },
      { p: 'If the company cannot tell the research stage from the development stage, it treats everything as research. Costs already expensed are never brought back on to the balance sheet later.' },
      { h3: 'US GAAP: expense both, with an exception for software' },
      { p: 'US GAAP expenses research **and** development costs as incurred. Software is the main exception. For software to be sold to customers, costs are capitalised once **technological feasibility** is established. For software for the company’s own use, they are capitalised once management has committed to the project and completion is probable. Before those points the costs are expensed.' },
      { worked: { title: 'Worked example: Larkfield’s slow-rise yeast', setup: 'Year 1: research of 120. Year 2: development of 80 before the IFRS conditions are met, 200 after, and launch advertising of 30. The product then sells for 4 years, from year 3.',
        steps: [
          'IFRS, year 1 expense: **120**',
          'IFRS, year 2 expense: `80 + 30 = **110**`, and an asset of **200** appears',
          'IFRS, years 3 to 6: amortisation of `200 ÷ 4 = **50**` a year',
          'US GAAP, year 1 expense: **120**',
          'US GAAP, year 2 expense: `80 + 200 + 30 = **310**`, and no asset',
          'US GAAP, years 3 to 6: nothing left to charge',
          'Total charged: `120 + 110 + 4 × 50 = 430` under IFRS and `120 + 310 = 430` under US GAAP'
        ],
        answer: 'The same 430 is charged in the end. IFRS moves 200 of it out of year 2 and into the selling years.' } },
      { table: { caption: 'The yeast project: total expense by year (thousands of dollars)', head: ['Year', 'IFRS', 'US GAAP'], rows: [
        ['1', '120', '120'], ['2', '110', '310'], ['3 to 6, each year', '50', '0'], ['Total', '430', '430']
      ] } },
      { p: 'The cash flow statement moves too. Development costs that are capitalised are an **investing** outflow. Costs that are expensed are an **operating** outflow. So in year 2 the IFRS version shows operating cash flow 200 higher than the US GAAP version, although total cash is the same.' },
      { trap: 'Watch for "a company reporting under US GAAP capitalises development costs once the project is feasible". That is the IFRS rule. Under US GAAP it is true only of software.' },
      { tip: 'Shorthand for IFRS: R is for research and for "run it through profit". D is for development and "depends on the conditions".' },
      { key: 'Internally built intangibles are mostly expensed; IFRS capitalises development costs that meet every condition, while US GAAP expenses R&D apart from certain software costs.' }
    ] },

    { id: 'business-combination', h: 'Intangibles acquired with a whole business, and the three routes compared', los: [0], blocks: [
      { p: 'You buy a corner café for 300. The tables, the coffee machine and the lease might be worth 180. Why pay more? Because of its name, its regulars, its recipes, and something harder to name. The third route has to break that price into pieces.' },
      { p: 'When one company takes control of another it is a **business combination**. Both IFRS and US GAAP use the **acquisition method**. The buyer records every identifiable asset and liability it takes on at **fair value**, on the day it takes control. Whatever is left of the price is goodwill.' },
      { p: 'Here is the surprising part. The buyer records identifiable intangibles even if they never appeared on the target’s own balance sheet. The target expensed its brand-building over the years, so its books show nothing. The buyer has now paid for that brand, so it becomes an asset.' },
      { formula: 'Goodwill = Purchase price − Fair value of identifiable net assets', name: 'Goodwill on buying a whole business', vars: [['Identifiable net assets', 'identifiable assets, including intangibles, minus liabilities']] },
      { worked: { title: 'Worked example: Larkfield buys Pell and Rowe', setup: 'Larkfield pays 1,500 in cash for all of Pell and Rowe, a cake maker. Its books show tangible assets of 600 and liabilities of 300. At fair value the tangible assets are worth 700 and the liabilities 300. Valuers also find a brand (450), customer relationships (150) and a research project in progress (80), none of them on Pell and Rowe’s books. Ignore tax.',
        steps: [
          'Pell and Rowe’s own net assets in its books: `600 − 300 = 300`',
          'Identifiable assets at fair value: `700 + 450 + 150 + 80 = 1380`',
          'Identifiable net assets: `1380 − 300 = 1080`',
          'Goodwill: `1500 − 1080 = **420**`'
        ],
        answer: 'Larkfield’s balance sheet gains 680 of identifiable intangibles and 420 of goodwill. All of this value was there the day before, but no balance sheet showed it.' } },
      { fig: { type: 'bars', title: 'Where the 1,500 paid for Pell and Rowe goes', unit: '', items: [['Tangible assets less liabilities', 400, '700 − 300'], ['Brand', 450, 'indefinite life: not amortised'], ['Customer relationships', 150, '10-year life: 15 a year'], ['Research in progress', 80, 'not amortised until finished'], ['Goodwill', 420, 'not amortised, tested yearly']] } },
      { p: 'What happens next differs by piece. Customer relationships with a 10-year life are amortised at `150 ÷ 10 = 15` a year. The brand, if its life is indefinite, is only tested for impairment. The research project is treated as an indefinite-life asset until it is finished or dropped. Goodwill is not amortised by listed companies under either set of standards, but it is tested every year. The balance sheet chapter covers goodwill in more depth.' },
      { p: 'Notice the research project. Had Larkfield done that research itself, it would have been expensed. Bought as part of a business, it is an asset under both sets of standards. The fees paid to bankers and lawyers for the deal are expensed, unlike the legal fees on a licence bought alone.' },
      { h3: 'The three routes side by side' },
      { table: { caption: 'How the route decides the reporting', head: ['', 'Purchased', 'Developed inside', 'Business combination'], rows: [
        ['On the balance sheet?', 'Yes', 'Mostly no. IFRS: qualifying development. US GAAP: certain software', 'Yes, even if the target never recorded it'],
        ['Amount', 'Cost (share by fair value if several)', 'Costs from the date the conditions are met', 'Fair value on the acquisition date'],
        ['Later expense', 'Amortised if finite', 'Usually all expensed at the start', 'Amortised if finite; goodwill never'],
        ['Cash flow statement', 'Investing', 'Operating if expensed, investing if capitalised', 'Investing, net of cash acquired']
      ] } },
      { worked: { title: 'Worked example: buyer against builder', setup: 'Two rival bakeries end up with equal patents. Buyer pays 400 for one. Builder spends 400 creating its own and expenses it (US GAAP). Each has sales of 1,000, other cash costs of 600 and other assets of 800. The patent lasts 4 years from year 1. Ignore tax.',
        steps: [
          'Buyer, every year: `1000 − 600 − 400 ÷ 4 = **300**` operating profit',
          'Builder, year 1: `1000 − 600 − 400 = **0**`',
          'Builder, years 2 to 4: `1000 − 600 = **400**` a year',
          'Total over 4 years: `4 × 300 = 1200` and `0 + 3 × 400 = 1200`',
          'Year 1 operating cash flow: Buyer `1000 − 600 = 400`, Builder 0. The 400 spent shows as investing for Buyer and operating for Builder',
          'Year 2 closing assets: Buyer `800 + 200 = 1000`, Builder 800',
          'Year 2 return on assets: Buyer `300 ÷ 1000 = 30%`, Builder `400 ÷ 800 = **50%**`'
        ],
        answer: 'From year 2 Builder looks far more profitable. It is not. Its patent is simply missing from its assets and its amortisation is missing from its costs.' } },
      { p: 'So a company that grows by buying others carries large intangibles and goodwill, and shows heavier assets, more amortisation and lower returns on assets. A company that grows from within shows lower profit while it invests, and higher returns afterwards. Before comparing the two, ask which route each took. Some analysts remove amortisation of acquired intangibles from both, or capitalise the home-grown R&D, to put them on the same footing.' },
      { trap: 'If a question says a target has "an internally developed brand not recognised on its balance sheet", the buyer still recognises it, at fair value, separately from goodwill. The wrong option says it is left out or simply part of goodwill.' },
      { key: 'The same patent or brand is an asset if bought, mostly an expense if home-grown, and an asset at fair value if it arrives with a whole business; compare companies only after asking which route they took.' }
    ] },

    { id: 'impairment-ifrs', h: 'Impairment under IFRS: recoverable amount and reversals', los: [1], blocks: [
      { p: 'You paid 900 for a phone last year and tell yourself it is still "worth" 600. Then you drop it down the stairs. Nobody would pay 600 and you will not get 600 of use out of it. Your private books need correcting now, not little by little. That correction is an **impairment loss**.' },
      { p: 'Depreciation spreads a cost in a planned way. **Impairment** is unplanned: the carrying amount is more than the company can get back from the asset. It is recorded at once, in profit or loss, and the asset is written down.' },
      { h3: 'When to test' },
      { p: 'A company does not test every machine every year. At each reporting date it looks for signs of trouble, and tests only if it finds one. Signs include physical damage, a sharp fall in market price, a new rival technology, falling demand, a change in the law, or higher interest rates. Two groups are tested every year whatever happens: goodwill, and intangibles with an indefinite life.' },
      { h3: 'How to measure it' },
      { p: 'With any asset you have two choices: sell it, or keep using it. A sensible owner picks the better one. IFRS builds the test on that thought.' },
      { def: ['Recoverable amount', 'The higher of two figures. **Fair value less costs of disposal** is what you would clear by selling. **Value in use** is the present value of the cash flows you expect from keeping the asset, including what you get for it at the end.'] },
      { formula: 'Impairment loss = Carrying amount − Recoverable amount; Recoverable amount = max(Fair value less costs of disposal, Value in use)', name: 'Impairment loss under IFRS', where: 'If the recoverable amount is higher than the carrying amount there is no loss.' },
      { p: 'The example for this section and the next is Larkfield’s packing machine. It cost 1,000, has a 10-year life, no residual value, and straight-line depreciation of 100 a year. After 4 years the accumulated depreciation is 400 and the carrying amount is 600, with 6 years left. Then a big customer leaves.' },
      { worked: { title: 'Worked example: the packing machine under IFRS', setup: 'Larkfield now expects the machine to bring in 110 a year for 6 years. A suitable discount rate is 10%. The machine could be sold for 470, with selling costs of 20.',
        steps: [
          'Fair value less costs of disposal: `470 − 20 = 450`',
          'Value in use is the present value of 110 a year for 6 years at 10%. On the BA II Plus: 6 then N, 10 then I/Y, 110 then PMT, 0 then FV, and last CPT PV. The size of the answer is 479.08',
          'The same by formula: `110 × (1 − 1.10^(−6)) ÷ 0.10 = 110 × 4.355261 = 479.08`',
          'Recoverable amount: the higher of 450 and 479.08, so 479.08',
          'Impairment loss: `600 − 479.08 = **120.92**`'
        ],
        answer: 'The machine is written down to 479.08 and a loss of 120.92 goes through profit or loss.' } },
      { p: 'After the write-down the new carrying amount is spread over the remaining life: `479.08 ÷ 6 = 79.85` a year, down from 100. The loss today buys lower depreciation tomorrow.' },
      { h3: 'Reversals' },
      { p: 'If things improve, IFRS lets the company write the asset back up, but not without limit. The new carrying amount may not be higher than it would have been **if the impairment had never happened**, after normal depreciation. The gain goes to profit or loss. Impairment of goodwill can never be reversed.' },
      { worked: { title: 'Worked example: a reversal two years later', setup: 'Two years on, a new customer arrives and the recoverable amount is 430.',
        steps: [
          'Carrying amount now: `479.08 − 2 × 79.85 = 319.39` (using unrounded depreciation)',
          'Carrying amount if there had been no impairment: `600 − 2 × 100 = 400`',
          'Ceiling: the lower of the recoverable amount, 430, and 400. So the machine goes back up to 400',
          'Reversal gain: `400 − 319.39 = **80.61**`'
        ],
        answer: 'The gain is 80.61, not the 110.61 that would take the machine to 430.' } },
      { fig: { type: 'line', title: 'The reversal stops at the line the asset would have followed', x: 'Years since purchase', y: 'Carrying amount (thousands of dollars)', yMin: 0, xTicks: [3, 4, 5, 6, 7, 8, 9, 10], series: [
        { name: 'Never impaired', dash: true, pts: [[3, 700], [4, 600], [5, 500], [6, 400], [7, 300], [8, 200], [9, 100], [10, 0]] },
        { name: 'Impaired, then reversed', pts: [[3, 700], [4, 600], [4, 479.08], [5, 399.23], [6, 319.39], [6, 400], [7, 300], [8, 200], [9, 100], [10, 0]] }
      ] } },
      { trap: 'The recoverable amount is the **higher** of the two figures. A tempting wrong option uses the lower one and overstates the loss: `600 − 450 = 150` here.' },
      { key: 'IFRS writes an asset down to the higher of what it would clear in a sale and what it is worth in use, and allows a later reversal up to the never-impaired carrying amount.' }
    ] },

    { id: 'impairment-us-gaap', h: 'The same asset under US GAAP: two steps and no way back', los: [1], blocks: [
      { p: 'US GAAP asks a gentler question first. Will the cash this asset brings in at least add up to its carrying amount? If yes, stop: there is no impairment, even if the asset is worth less today. Only if the answer is no does it measure a loss.' },
      { p: 'The rules here are for long-lived assets **held for use**: PPE, and intangibles with a finite life. As under IFRS, the company tests when events suggest a problem, not every year.' },
      { list: [
        '**Step 1, recoverability.** Compare the carrying amount with the total of expected future cash flows, **undiscounted**. If the carrying amount is higher, the asset is impaired.',
        '**Step 2, measurement.** The loss is the carrying amount minus **fair value**. If there is no market price, fair value can be estimated from discounted cash flows.'
      ] },
      { formula: 'Impairment loss = Carrying amount − Fair value', name: 'Impairment loss under US GAAP (held for use)', where: 'Measured only if the carrying amount is more than the undiscounted future cash flows. Selling costs are not deducted.' },
      { worked: { title: 'Worked example: the packing machine under US GAAP', setup: 'Carrying amount 600, expected cash of 110 a year for 6 years, fair value 470. IFRS gave a loss of 120.92.',
        steps: [
          'Step 1: undiscounted cash flows are `6 × 110 = 660`',
          '660 is more than 600, so the carrying amount is recoverable. Stop here',
          'Impairment loss: **0**'
        ],
        answer: 'The same machine in the same trouble gives a loss of 120.92 under IFRS and nothing under US GAAP.' } },
      { p: 'Now make the news worse, so that both sets of standards record a loss.' },
      { worked: { title: 'Worked example: a deeper fall, both standards', setup: 'Expected cash is only 90 a year for 6 years, still discounted at 10%. Fair value is 380 and selling costs would be 15. The carrying amount is 600.',
        steps: [
          'US GAAP step 1: `6 × 90 = 540`, below 600, so the asset is impaired',
          'US GAAP step 2: `600 − 380 = **220**`',
          'IFRS value in use: `90 × 4.355261 = 391.97`',
          'IFRS fair value less costs of disposal: `380 − 15 = 365`',
          'IFRS recoverable amount: the higher, 391.97. Loss `600 − 391.97 = **208.03**`',
          'Later yearly depreciation: `380 ÷ 6 = 63.33` under US GAAP and `391.97 ÷ 6 = 65.33` under IFRS'
        ],
        answer: 'Both record a loss, but not the same one, because the yardsticks differ: fair value on one side, recoverable amount on the other.' } },
      { fig: { type: 'sides', title: 'Two tests for one machine', left: ['IFRS', ['One step', 'Compare with recoverable amount', 'Uses discounted cash flows or net sale value', 'Reversal allowed, up to a ceiling']], right: ['US GAAP, held for use', ['Two steps', 'First compare with undiscounted cash flows', 'Then measure against fair value', 'No reversal']] } },
      { p: 'Undiscounted cash flows are always larger than discounted ones when rates are positive, so the first US step is easy to pass. Losses therefore tend to come later under US GAAP, and to be larger when they come. They also stay: a US GAAP company **cannot reverse** an impairment of an asset held for use, whatever happens next.' },
      { p: 'Often a single machine earns no cash by itself: an oven without a packing line sells no bread. The test is then done on the smallest group of assets that brings in its own, largely independent, cash. IFRS calls it a **cash-generating unit** and US GAAP an **asset group**.' },
      { trap: 'Three slips the options are built from: discounting the cash flows in step 1; measuring the US loss as carrying amount minus undiscounted cash flows (`600 − 540 = 60`); and deducting selling costs from fair value for an asset held for use under US GAAP.' },
      { key: 'US GAAP first asks whether undiscounted cash flows cover the carrying amount, then writes down to fair value if they do not, and never reverses the loss on an asset held for use.' }
    ] },

    { id: 'special-impairments', h: 'Held for sale, indefinite-life intangibles and goodwill', los: [1], blocks: [
      { p: 'The two tests so far cover assets the company is still using and that wear out. Three other cases have their own rules.' },
      { h3: 'Assets held for sale' },
      { p: 'Once management has committed to selling an asset, it is ready to be sold as it stands, and a sale is highly likely (normally within a year), the asset is moved to a separate class: **held for sale**. Two things change. Depreciation stops, because the asset will no longer be used up. And it is carried at the **lower of carrying amount and fair value less costs to sell**. Both sets of standards agree.' },
      { worked: { title: 'Worked example: a slicing line put up for sale', setup: 'Carrying amount 300. Fair value 270, selling costs 12. At the next reporting date, still unsold, fair value less costs to sell has risen to 320.',
        steps: [
          'Fair value less costs to sell: `270 − 12 = 258`',
          'Loss on moving to held for sale: `300 − 258 = **42**`',
          'Later rise: `320 − 258 = 62`, but the gain is limited to the loss already taken: **42**',
          'Carrying amount returns to `258 + 42 = 300`, and no higher'
        ],
        answer: 'Held for sale is the one case where US GAAP also allows a write-down on PPE to be reversed, up to the earlier loss.' } },
      { h3: 'Intangibles with an indefinite life' },
      { p: 'These are never amortised, so nothing chips away at the carrying amount. The annual test is their only check. IFRS uses the same recoverable amount as before. US GAAP skips the undiscounted step, since cash flows with no end date would add up to an endless sum, and compares the carrying amount with fair value directly.' },
      { worked: { title: 'Worked example: a trademark', setup: 'Carrying amount 450. Fair value 410, selling costs 10, value in use 425.',
        steps: [
          'IFRS recoverable amount: the higher of `410 − 10 = 400` and 425, so 425',
          'IFRS loss: `450 − 425 = **25**`',
          'US GAAP loss: `450 − 410 = **40**`'
        ],
        answer: 'Same trademark, same day, different losses.' } },
      { h3: 'Goodwill' },
      { p: 'Goodwill produces no cash of its own, so it is tested with the part of the business it belongs to, every year. If that part is worth less than its carrying amount, goodwill takes the hit first. IFRS then spreads any further loss over the other assets of the unit in proportion to their carrying amounts. Under US GAAP the goodwill loss is capped at the goodwill itself. Neither allows a reversal.' },
      { worked: { title: 'Worked example: the Pell and Rowe goodwill', setup: 'The cake business is carried at 1,900, including goodwill of 420. Sales disappoint. Take its recoverable amount under IFRS, and its fair value under US GAAP, as 1,650. Then repeat with 1,400.',
        steps: [
          'At 1,650 the loss is `1900 − 1650 = 250`. All of it comes off goodwill, leaving `420 − 250 = **170**`, under both',
          'At 1,400 the shortfall is `1900 − 1400 = 500`',
          'IFRS: goodwill falls by 420 to zero, and the other `500 − 420 = **80**` is shared among the unit’s other assets',
          'US GAAP: the goodwill loss stops at **420**'
        ],
        answer: 'A goodwill write-down says in public that the buyer paid too much, or that the plan did not work.' } },
      { table: { caption: 'Which test for which asset', head: ['Asset', 'When tested', 'IFRS compares with', 'US GAAP compares with', 'Reversal?'], rows: [
        ['PPE and finite-life intangibles', 'On signs of trouble', 'Recoverable amount', 'Undiscounted cash flows, then fair value', 'IFRS yes, US no'],
        ['Indefinite-life intangibles', 'At least yearly', 'Recoverable amount', 'Fair value', 'IFRS yes, US no'],
        ['Goodwill', 'At least yearly', 'Recoverable amount of the unit', 'Fair value of the reporting unit', 'No under both'],
        ['Held for sale', 'On reclassifying and after', 'Fair value less costs to sell', 'Fair value less costs to sell', 'Yes, up to earlier losses']
      ] } },
      { trap: 'An asset held for sale is not depreciated. If a question gives a sale date a few months after the asset was reclassified, do not charge depreciation for those months.' },
      { key: 'Held for sale means no depreciation and the lower of carrying amount and net sale value; indefinite-life intangibles and goodwill are tested every year because nothing else reduces them.' }
    ] },

    { id: 'impairment-ratios', h: 'What an impairment does to the statements and ratios', los: [1], blocks: [
      { p: 'An impairment is bad news today that makes tomorrow look better. The best way to believe that is to follow the numbers for two years.' },
      { p: 'Suppose the packing machine loss of 220 under US GAAP hits a small company, Tolland Packers. It has sales of 2,000, operating profit of 240 before the loss, interest of 40, total assets of 2,000, debt of 600 and equity of 1,000. We ignore tax, and assume it pays all normal profit out as dividends, so only the loss changes the balance sheet.' },
      { worked: { title: 'Worked example: the year of the loss', setup: 'Compare the figures without and with the impairment of 220.',
        steps: [
          'Operating profit: `240 − 220 = 20`, so the margin falls from `240 ÷ 2000 = 12.0%` to `20 ÷ 2000 = **1.0%**`',
          'Net income: from `240 − 40 = 200` to `20 − 40 = **−20**`',
          'Total assets: `2000 − 220 = 1780`',
          'Equity: `1000 − 220 = 780`',
          'Debt to equity: from `600 ÷ 1000 = 0.60` to `600 ÷ 780 = **0.77**`',
          'Operating cash flow: no change. Net income is 220 lower and the add-back for the loss is 220 higher'
        ],
        answer: 'Profit collapses and the company looks more indebted, but not one dollar has left the bank.' } },
      { worked: { title: 'Worked example: the year after', setup: 'Trade is exactly the same. The machine’s depreciation falls from 100 to 63.33. Use the assets and equity at the start of the year.',
        steps: [
          'Operating profit: `240 + 100 − 63.33 = 276.67`, a margin of `276.67 ÷ 2000 = **13.8%**` against 12.0%',
          'Net income: `276.67 − 40 = 236.67` against 200',
          'Asset turnover: `2000 ÷ 1780 = **1.12**` against `2000 ÷ 2000 = 1.00`',
          'Return on equity: `236.67 ÷ 780 = **30.3%**` against `200 ÷ 1000 = 20.0%`'
        ],
        answer: 'Every profit and efficiency ratio has improved, with no improvement in the business.' } },
      { fig: { type: 'bars', title: 'Tolland’s operating margin around the impairment', unit: '%', dp: 1, items: [['Without the loss', 12.0], ['Year of the loss', 1.0], ['Year after the loss', 13.8, 'same trade, less depreciation']] } },
      { table: { caption: 'Direction of the effects of an impairment loss', head: ['Item', 'Year of the loss', 'Later years'], rows: [
        ['Operating and net profit, margins', 'Down', 'Up (lower depreciation)'],
        ['Total assets and equity', 'Down', 'Still lower, gap closing'],
        ['Asset turnover', 'Up', 'Up'],
        ['Return on assets and on equity', 'Down', 'Up'],
        ['Debt to equity, debt to assets', 'Up', 'Still higher, gap closing'],
        ['Operating cash flow', 'No change', 'No change']
      ] } },
      { p: 'How should you treat the loss in an analysis? Look at it from two sides. For forecasting, it is not a cash cost and will not repeat in the same form, so many analysts take it out of "normal" profit. But do not forget it. It says that past depreciation was too low, so past profits were too high, or that managers paid too much. A company with "one-off" impairments every few years does not have one-off impairments.' },
      { p: 'Timing deserves suspicion. New managers sometimes take a very large write-down in their first year, blame their predecessors, and then enjoy years of lower depreciation. This is called **taking a big bath**. The opposite also happens: delaying a write-down everyone can see coming.' },
      { p: 'Impairments depend on management’s own forecasts, so read the assumptions in the notes. A market value of equity far below its book value is a hint that a write-down is overdue.' },
      { eg: 'It is like resetting a fitness tracker to a poor starting weight. The reset looks awful for a day, and every day after that shows progress.' },
      { trap: 'An impairment loss has no effect on operating cash flow. It also usually has no effect on the tax bill in that year, because tax authorities commonly allow the loss only when the asset is sold or scrapped.' },
      { key: 'An impairment cuts profit, assets and equity now, leaves cash alone, and flatters margins, turnover and returns in later years.' }
    ] },

    { id: 'derecognition', h: 'Derecognition: selling, scrapping and exchanging', los: [1], blocks: [
      { p: '**Derecognition** means taking an asset off the balance sheet. It happens when the asset is sold, or when no more benefits are expected from it. The cost and its accumulated depreciation both go, and any difference between what came in and what went out is a gain or loss.' },
      { h3: 'Sale' },
      { formula: 'Gain or loss on sale = Sale proceeds − Carrying amount', name: 'Gain or loss on disposal', where: 'Proceeds are after selling costs. A positive answer is a gain and a negative one is a loss. First bring depreciation up to the date of sale.' },
      { worked: { title: 'Worked example: selling a fleet of vans', setup: 'Larkfield’s vans cost 240 and have accumulated depreciation of 180. Find the result if they are sold for 75, and if they are sold for 48.',
        steps: [
          'Carrying amount: `240 − 180 = 60`',
          'Sold for 75: `75 − 60 = **15**` gain',
          'Sold for 48: `48 − 60 = **−12**`, a loss of 12'
        ],
        answer: 'A gain means Larkfield depreciated the vans faster than they lost value. A loss means it depreciated them too slowly.' } },
      { p: 'The gain appears in the income statement on its own line or inside other income, not in sales. The cash appears under investing activities, at the **whole proceeds** of 75, not the gain of 15. Because net income already contains the gain, the indirect method subtracts the 15 from operating cash flow so that it is not counted twice. A loss is added back.' },
      { p: 'If a revalued asset is sold, only the difference from its latest carrying amount goes to profit. Any revaluation surplus moves directly from one part of equity (the surplus) to another (retained earnings).' },
      { h3: 'Abandonment' },
      { p: 'An asset that is scrapped brings in nothing, so the loss is the whole carrying amount, plus any cost of taking it away. An old mixer cost 90 and has accumulated depreciation of 78. Larkfield pays 2 to have it removed. The loss is `90 − 78 + 2 = **14**`. If the asset is already fully depreciated, there is no carrying amount left to lose.' },
      { p: 'While a company plans to go on using an asset before abandoning it, the asset stays classed as held for use. It does not become held for sale, because there is no sale. Its remaining life is cut to the date it will stop, so depreciation speeds up.' },
      { h3: 'Exchange' },
      { p: 'Sometimes one asset is swapped for another, perhaps with some cash. Treat it as a sale and a purchase at the same moment. The new asset is recorded at the **fair value of what was given up**, or at the fair value of what was received if that is clearer. The gain or loss is the fair value of the old asset minus its carrying amount.' },
      { worked: { title: 'Worked example: trading in a truck', setup: 'Larkfield gives up an old truck (carrying amount 60, fair value 70) and 30 of cash for a new truck.',
        steps: [
          'New truck recorded at `70 + 30 = **100**`',
          'Old carrying amount removed: 60. Cash paid out: 30',
          'Gain: `70 − 60 = **10**`',
          'Check that both sides agree: assets given up of `60 + 30 = 90`, plus the gain of 10, equal the new asset of 100'
        ],
        answer: 'The new truck comes on at 100 and profit includes a gain of 10.' } },
      { p: 'If the swap does not really change the company’s future cash flows (it **lacks commercial substance**), or if no fair value can be measured reliably, no gain is recorded. The new asset simply takes over the old carrying amount plus the cash paid: `60 + 30 = 90` here.' },
      { h3: 'Handing assets to shareholders' },
      { p: 'A company may also give a whole division to its own shareholders as a separate company, a **spin-off**. The assets leave the parent’s balance sheet. Under US GAAP they leave at carrying amount, so there is no gain or loss. The parent ends with fewer assets and less equity, and its past results for the division are shown as discontinued operations, which the income statement chapter covers.' },
      { h3: 'Effects on ratios' },
      { table: { caption: 'What each exit does (thousands of dollars)', head: ['Event', 'Profit', 'Total assets', 'Investing cash flow'], rows: [
        ['Vans (60) sold for 75', '+15', '+15', '+75'],
        ['Vans (60) sold for 48', '−12', '−12', '+48'],
        ['Mixer (12) scrapped, removal costs 2', '−14', '−14', 'None from a sale'],
        ['Truck (60) and cash 30 swapped for a truck worth 100', '+10', '+10', '−30']
      ] } },
      { p: 'Gains on disposal are not a sign of a good business. A company short of profit can sell an old building that has sat at a low carrying amount for decades and book a big gain. Take such gains out when you judge margins, and ask whether the company is selling assets it will miss.' },
      { trap: 'The cash flow statement shows proceeds, the income statement shows the gain. An option that puts 15 in investing activities, or leaves the gain inside operating cash flow, is wrong.' },
      { key: 'On leaving, an asset produces a gain or loss equal to what was received minus its carrying amount; the proceeds are investing cash and the gain is removed from operating cash.' }
    ] },

    { id: 'disclosures', h: 'Reading the notes on long-term assets', los: [2], blocks: [
      { p: 'The balance sheet gives you one number for PPE. That is like being told a family owns "vehicles, 40". The notes tell you whether it is one new car or five old vans. For each class of asset you learn what it cost, how much has been written off, what was bought and what was sold.' },
      { table: { caption: 'What the notes must tell you', head: ['Topic', 'IFRS', 'US GAAP'], rows: [
        ['PPE', 'By class: measurement basis, depreciation method, useful lives or rates, gross amount and accumulated depreciation at the start and end, and a full reconciliation between the two', 'Depreciation expense for the year, balances of major classes, accumulated depreciation, and a general description of the methods'],
        ['PPE, other', 'Assets pledged as security and commitments to buy PPE; for revalued assets, the date, whether a valuer was independent, the surplus, and what the cost model would have shown', 'Revaluation does not arise'],
        ['Intangibles', 'By class: finite or indefinite life, lives or rates, method, gross amount and accumulated amortisation, reconciliation; reasons for any indefinite life', 'Gross amount and accumulated amortisation by major class, amortisation expense, and **estimated amortisation for each of the next five years**'],
        ['Impairment', 'Losses and any reversals by class, where they sit in the income statement, the events behind them, and how the recoverable amount was found', 'Description of the asset, the facts behind the loss, how fair value was found, the amount and where it is reported']
      ] } },
      { p: 'The IFRS **reconciliation** is the most useful table for an analyst. It walks from the opening to the closing balance, one cause at a time. Here is Larkfield’s, for assets held at cost.' },
      { table: { caption: 'Larkfield’s PPE note (thousands of dollars)', head: ['', 'Land', 'Buildings', 'Equipment', 'Depreciable total'], rows: [
        ['Gross cost, opening', '600', '1,900', '3,100', '5,000'],
        ['Additions', '0', '100', '800', '900'],
        ['Disposals', '0', '0', '−400', '−400'],
        ['**Gross cost, closing**', '600', '2,000', '3,500', '5,500'],
        ['Accumulated depreciation, opening', '0', '450', '1,550', '2,000'],
        ['Depreciation for the year', '0', '50', '450', '500'],
        ['Disposals', '0', '0', '−300', '−300'],
        ['**Accumulated depreciation, closing**', '0', '500', '1,700', '2,200'],
        ['**Net carrying amount, closing**', '600', '1,500', '1,800', '3,300']
      ] } },
      { h3: 'Getting missing numbers out of the note' },
      { p: 'Companies do not always say what they were paid for the assets they sold. With the note and the reported gain you can work it out. If the disposals line is missing too, find it as the balancing figure.' },
      { formula: 'Gross cost closing = Gross cost opening + Additions − Cost of disposals; Accumulated depreciation closing = Opening + Expense − Amount on disposals', name: 'The two roll-forwards', where: 'Any one missing item in a line can be found from the others.' },
      { worked: { title: 'Worked example: what did Larkfield receive for the equipment it sold?', setup: 'Use the depreciable totals. Larkfield reports a gain on sale of equipment of 35. Suppose the disposals lines were not shown.',
        steps: [
          'Cost of what was sold: `5000 + 900 − 5500 = 400`',
          'Accumulated depreciation on it: `2000 + 500 − 2200 = 300`',
          'Carrying amount sold: `400 − 300 = 100`',
          'Proceeds: `100 + 35 = **135**`'
        ],
        answer: 'Larkfield received 135, which should appear under investing activities, with the gain of 35 subtracted in the operating section.' } },
      { h3: 'What else to look for' },
      { list: [
        '**Amortisation to come.** Suppose finite-life intangibles have a carrying amount of 360 and the note expects amortisation of 60, 60, 55, 40 and 40. You can put those straight into a forecast. They total 255, so 105 is left for later years.',
        '**A change in lives or methods.** It moves profit with no change in the business. Work out how much.',
        '**Indefinite lives.** Ask whether the reasons are convincing. A brand called indefinite escapes amortisation.',
        '**The impairment assumptions.** Growth and discount rates used for value in use. Rosy growth or a low rate can hide a loss.',
        '**Pledged assets.** Property already promised to one lender is not there for the others.',
        '**The amount of intangibles and goodwill.** If they are a large share of assets, equity depends on judgements that can be written off in an afternoon.'
      ] },
      { trap: 'The five-year forecast of amortisation is a US GAAP disclosure. The opening-to-closing reconciliation, for every class, is the IFRS one.' },
      { key: 'The notes turn one balance sheet number into a story of what was bought, used up, sold and written down, and a missing number can usually be found as the balancing figure.' }
    ] },

    { id: 'asset-age', h: 'How old are the assets? Age, life and what is left', los: [2], blocks: [
      { p: 'If a friend sells you a taxi business, your first question is how old the cars are. Old cars mean a large bill soon. The notes let you ask the same question of any company, with three simple ratios.' },
      { p: 'The logic is quick if you think of straight-line depreciation with no residual value. Each year writes off one year’s worth. So the accumulated depreciation divided by one year’s depreciation counts the years gone. The net amount divided by one year’s depreciation counts the years to go.' },
      { formula: 'Average age = Accumulated depreciation ÷ Annual depreciation expense; Average remaining life = Net PPE ÷ Annual depreciation expense; Average total life = Gross PPE ÷ Annual depreciation expense', name: 'Average age, remaining life and total life', vars: [['Gross PPE', 'original cost of depreciable assets, without land'], ['Net PPE', 'gross PPE minus accumulated depreciation']], where: 'Age plus remaining life equals total life, because accumulated depreciation plus net PPE equals gross PPE.' },
      { worked: { title: 'Worked example: Larkfield’s depreciable assets', setup: 'From the note: gross 5,500, accumulated depreciation 2,200, net 3,300, depreciation for the year 500. Land is left out.',
        steps: [
          'Average age: `2200 ÷ 500 = **4.4**` years',
          'Average remaining life: `3300 ÷ 500 = **6.6**` years',
          'Average total life: `5500 ÷ 500 = **11.0**` years',
          'Check: `4.4 + 6.6 = 11.0`'
        ],
        answer: 'On average the assets are 40% of the way through their lives.' } },
      { h3: 'Averages can hide a mix' },
      { worked: { title: 'Worked example: buildings and equipment apart', setup: 'Buildings: gross 2,000, accumulated 500, net 1,500, expense 50. Equipment: gross 3,500, accumulated 1,700, net 1,800, expense 450.',
        steps: [
          'Buildings: age `500 ÷ 50 = 10.0` years, remaining `1500 ÷ 50 = 30.0` years',
          'Equipment: age `1700 ÷ 450 = 3.8` years, remaining `1800 ÷ 450 = **4.0**` years'
        ],
        answer: 'The overall 6.6 years describes nothing Larkfield owns. The useful fact is that the equipment has about four years left, so heavy spending is not far away.' } },
      { h3: 'Comparing with a rival' },
      { p: 'Now set Larkfield beside Dunmore Loaf, an invented competitor whose depreciable assets are carried at gross 4,800 with accumulated depreciation of 3,600 and yearly depreciation of 400. **Capital expenditure (capex)** is the money spent in the year on new long-term assets.' },
      { formula: 'Capex to depreciation = Capital expenditure ÷ Depreciation expense; Fixed asset turnover = Revenue ÷ Net PPE', name: 'Two companion ratios', where: 'Turnover is often computed on average net PPE. Here we use the year-end figure to keep the sums short.' },
      { table: { caption: 'Two bakeries (thousands of dollars)', head: ['', 'Larkfield', 'Dunmore Loaf'], rows: [
        ['Revenue', '6,600', '4,200'], ['Gross depreciable PPE', '5,500', '4,800'], ['Accumulated depreciation', '2,200', '3,600'], ['Net depreciable PPE', '3,300', '1,200'], ['Depreciation expense', '500', '400'], ['Capital expenditure', '900', '260']
      ] } },
      { worked: { title: 'Worked example: who really uses assets better?', setup: 'Use the table above.',
        steps: [
          'Dunmore’s average age: `3600 ÷ 400 = **9.0**` years. Remaining life: `1200 ÷ 400 = **3.0**` years. Total life: 12.0 years',
          'Share of life used: Larkfield `2200 ÷ 5500 = 40%`, Dunmore `3600 ÷ 4800 = 75%`',
          'Capex to depreciation: Larkfield `900 ÷ 500 = 1.80`, Dunmore `260 ÷ 400 = **0.65**`',
          'Fixed asset turnover on net PPE: Larkfield `6600 ÷ 3300 = 2.00`, Dunmore `4200 ÷ 1200 = **3.50**`',
          'Turnover on gross PPE: Larkfield `6600 ÷ 5500 = 1.20`, Dunmore `4200 ÷ 4800 = 0.88`'
        ],
        answer: 'Dunmore’s 3.50 looks brilliant, but only because its assets are old and nearly written off. Measured on original cost, Larkfield gets more sales from each dollar. Dunmore is also replacing less than it uses up and faces a large bill within about three years.' } },
      { fig: { type: 'bars', title: 'Average age and remaining life, in years', unit: 'years', dp: 1, items: [['Larkfield: age', 4.4], ['Larkfield: remaining', 6.6], ['Dunmore: age', 9.0], ['Dunmore: remaining', 3.0]] } },
      { p: 'Capex to depreciation near 1 suggests the company is roughly replacing what it wears out. Well above 1 suggests growth or renewal. Below 1 for years suggests the company is running its assets down, which lifts free cash flow today at the expense of tomorrow. When prices are rising, even a ratio of 1 may not be enough, because replacements cost more than the originals did.' },
      { h3: 'When the ratios mislead' },
      { list: [
        '**Method.** They assume straight line. Accelerated depreciation makes assets look older early on.',
        '**Residual value.** The formulas ignore it. If residual values are large, total life and remaining life come out too long.',
        '**Land.** Take it out of gross and net PPE. Leaving Larkfield’s 600 in would turn a total life of 11.0 into `6100 ÷ 500 = 12.2`.',
        '**Acquisitions.** Assets bought with another company come in at fair value with no accumulated depreciation, so old plant looks new.',
        '**Impairment and revaluation.** Both break the link between gross cost, accumulated depreciation and time.',
        '**Fully depreciated assets** still in use add to gross cost and accumulated depreciation but not to the expense, so they push the age up.'
      ] },
      { trap: 'Match the top line to the question. Age uses **accumulated** depreciation, remaining life uses **net** PPE, total life uses **gross** PPE. All three are divided by one year’s expense, not by accumulated depreciation.' },
      { tip: 'If a question gives only two of the three, use age + remaining = total to find the third.' },
      { key: 'Divide accumulated, net or gross PPE by one year’s depreciation to get age, remaining life or total life; old assets flatter turnover and warn of spending to come.' }
    ] },

    { id: 'standards-summary', h: 'IFRS and US GAAP in one place, and how to use it', los: [0, 1, 2], blocks: [
      { p: 'Most exam questions on this module come down to one of two things: which standard is being used, or which direction a number moves. This last section gathers both.' },
      { table: { caption: 'Where the two sets of standards differ', head: ['Topic', 'IFRS', 'US GAAP'], rows: [
        ['PPE after purchase', 'Cost or revaluation model', 'Cost only'],
        ['Component depreciation', 'Required for significant parts', 'Allowed, seldom used'],
        ['Investment property', 'Cost or fair value model', 'No general class; cost'],
        ['Research', 'Expensed', 'Expensed'],
        ['Development', 'Capitalised once all conditions are met', 'Expensed, apart from certain software costs'],
        ['Intangibles acquired with a business', 'Fair value', 'Fair value'],
        ['Impairment test, assets in use', 'One step: recoverable amount', 'Two steps: undiscounted cash flows, then fair value'],
        ['Reversal, assets in use', 'Allowed up to a ceiling, not for goodwill', 'Not allowed'],
        ['Key disclosure', 'Reconciliation of opening and closing balances by class', 'Amortisation expected in each of the next five years']
      ] } },
      { p: 'When you compare an IFRS company with a US GAAP one, run through that table. A revalued IFRS balance sheet will show more equity and a lower return on it. An IFRS drug or car maker with capitalised development costs will show higher operating cash flow and more assets than a US rival with identical spending. An IFRS company may show a loss this year that a US rival has not had to report.' },
      { h3: 'A working order for the analyst' },
      { list: [
        '**Start with the policies.** Methods, lives, cost or revaluation. Compare with close rivals.',
        '**Ask how the intangibles got there.** Bought, built or acquired. Missing home-grown brands are as important as recorded ones.',
        '**Read the reconciliation.** Additions, disposals, impairments. Find the balancing figures.',
        '**Compute age, remaining life and capex to depreciation** for each class.',
        '**Clean the profit.** Set aside gains on disposal and impairment losses, but keep a record of how often they come back.',
        '**Check cash.** Depreciation, amortisation, impairment and gains are all non-cash. Purchases and sale proceeds sit in investing.'
      ] },
      { eg: 'A surveyor does the same for a house: what was it built from, what has been replaced, how old is the roof, and is the fresh paint covering a crack?' },
      { tip: 'Under exam pressure, underline "IFRS" or "US GAAP" in the question before anything else. If it says neither, the answer is normally the same under both.' },
      { key: 'Find out which standard, which route and which stage of life an asset is in; the direction of every ratio then follows.' }
    ] }
  ],
  recap: [
    'An asset’s cost is everything needed to put it in place and ready to work, but not training, overheads or advertising.',
    'Straight line, double declining and units of production all charge cost minus residual value in total; faster methods lower profit, assets and equity early and raise profit later.',
    'IFRS requires separate depreciation of significant components, and a change in estimate is spread over the remaining life only.',
    'Under the IFRS revaluation model, rises go to OCI and falls to profit, each first undoing the other; US GAAP keeps PPE and intangibles at cost.',
    'A purchased intangible is recorded at cost; an intangible acquired with a business at fair value, even if the target never recorded it.',
    'Home-grown intangibles are mostly expensed; IFRS capitalises development costs once every condition is met, and US GAAP does so only for certain software.',
    'Finite-life intangibles are amortised; indefinite-life intangibles and goodwill are tested for impairment at least yearly.',
    'IFRS impairment compares carrying amount with the higher of fair value less costs of disposal and value in use, and allows reversal up to the never-impaired amount, except for goodwill.',
    'US GAAP first compares carrying amount with undiscounted cash flows, then writes down to fair value, with no reversal for assets held for use.',
    'Assets held for sale are not depreciated and are carried at the lower of carrying amount and fair value less costs to sell.',
    'An impairment lowers profit, assets and equity now and lifts margins, turnover and returns later, with no effect on operating cash flow.',
    'The gain or loss on disposal is proceeds minus carrying amount; the proceeds are investing cash and the gain is taken out of operating cash.',
    'Average age is accumulated depreciation, remaining life is net PPE and total life is gross PPE, each divided by a year’s depreciation, with land left out.'
  ],
  formulas: [
    ['Straight-line depreciation', '(Cost − Residual value) ÷ Useful life'],
    ['Double-declining balance', '(2 ÷ Useful life) × Carrying amount at start of year'],
    ['Units of production', '((Cost − Residual value) ÷ Total expected output) × Output this year'],
    ['After a change in estimate', '(Carrying amount now − New residual value) ÷ Remaining life'],
    ['Goodwill', 'Purchase price − Fair value of identifiable net assets'],
    ['IFRS impairment loss', 'Carrying amount − max(Fair value less costs of disposal, Value in use)'],
    ['US GAAP impairment loss (after step 1 fails)', 'Carrying amount − Fair value'],
    ['Gain or loss on disposal', 'Sale proceeds − Carrying amount'],
    ['Average age', 'Accumulated depreciation ÷ Annual depreciation expense'],
    ['Average remaining life', 'Net PPE ÷ Annual depreciation expense'],
    ['Average total life', 'Gross PPE ÷ Annual depreciation expense'],
    ['Capex to depreciation', 'Capital expenditure ÷ Depreciation expense'],
    ['Fixed asset turnover', 'Revenue ÷ Net PPE']
  ],
  glossary: [
    ['Property, plant and equipment (PPE)', 'Physical long-term assets used in the business, such as land, buildings and machines.'],
    ['Intangible asset', 'A long-term asset with no physical form, such as a patent, licence or trademark.'],
    ['Capitalise', 'To record a cost as an asset on the balance sheet and spread it over later years.'],
    ['Carrying amount', 'The figure at which an asset stands on the balance sheet, after depreciation and impairment.'],
    ['Residual value', 'What the company expects to receive for an asset at the end of its useful life.'],
    ['Amortisation', 'Spreading the cost of a finite-life intangible asset over its useful life.'],
    ['Component depreciation', 'Depreciating significant parts of an asset separately over their own lives.'],
    ['Revaluation model', 'An IFRS option to carry a class of assets at fair value, less later depreciation.'],
    ['Revaluation surplus', 'The part of equity that collects upward revaluations recorded in other comprehensive income.'],
    ['Investment property', 'Under IFRS, land or buildings held for rent or growth in value and not for the company’s own use.'],
    ['Indefinite life', 'A life with no foreseeable end; the asset is not amortised but is tested for impairment every year.'],
    ['Development costs', 'Spending on turning research into a new product or process before production starts.'],
    ['Business combination', 'A deal in which one company gains control of another business.'],
    ['Goodwill', 'The part of the price of a business not explained by the fair value of its identifiable net assets.'],
    ['Impairment loss', 'A write-down taken when an asset’s carrying amount is more than can be recovered from it.'],
    ['Recoverable amount', 'Under IFRS, the higher of fair value less costs of disposal and value in use.'],
    ['Value in use', 'The present value of the cash flows expected from keeping and using an asset.'],
    ['Recoverability test', 'The first US GAAP step: comparing the carrying amount with undiscounted future cash flows.'],
    ['Cash-generating unit', 'Under IFRS, the smallest group of assets that brings in largely independent cash.'],
    ['Held for sale', 'A class for assets that will very likely be sold soon; they are no longer depreciated.'],
    ['Derecognition', 'Removing an asset from the balance sheet because it is sold, scrapped, exchanged or distributed.'],
    ['Average age of assets', 'Accumulated depreciation divided by one year’s depreciation expense.']
  ],
  checks: [
    ['460-10+8+26+10+6', '500'], ['7+4', '11'],
    ['(500-50)/5', '90'], ['500*0.6**3', '108'], ['500*0.6**4', '64.8'], ['0.4*500*0.6**3', '43.2'], ['500*0.6**4-50', '14.8'], ['0.4*500*0.6**4', '25.92'], ['500*0.6**5', '38.88'], ['(200+120)/450*100', '71'],
    ['450/9000', '0.05'], ['450/9000*2400', '120'], ['450/9000*2200', '110'], ['450/9000*(2400+2200+1800+1400+1200)', '450'],
    ['240-450/5', '150'], ['240-200', '40'], ['1000/(600+410)', '0.990'], ['1000/(600+300)', '1.111'], ['240-(500*0.6**4-50)', '225.2'], ['(240-14.8)/1000*100', '22.5'], ['5*240-450', '750'],
    ['1400/40+200/20+400/10', '85'], ['2000/40', '50'], ['(320-20)/5', '60'], ['90-(500-2*90-20)/5', '30'],
    ['(900-740)-(900-800)', '60'], ['(830-740)-60', '30'], ['830-800', '30'], ['2000/1500', '1.33'], ['2000/(1500+900-1000*15/20)', '1.21'], ['180/1500*100', '12.0'], ['(180-(900/15-1000/20))/1650*100', '10.3'],
    ['90-1200/30', '50'], ['90+1260-1200', '150'], ['90+1230-1260', '60'],
    ['(230+10)/8', '30'], ['240*5/8', '150'], ['900*400/1000', '360'], ['900*100/1000', '90'], ['900*500/1000', '450'],
    ['120+80+30+200', '430'], ['80+200+30', '310'], ['200/4', '50'],
    ['700+450+150+80', '1380'], ['1500-(700+450+150+80-300)', '420'], ['450+150+80', '680'], ['150/10', '15'],
    ['1000-600-100', '300'], ['(1000-600)*4-400', '1200'], ['300/(800+400-200)*100', '30'], ['400/800*100', '50'],
    ['(1-1.1**-6)/0.1', '4.355261'], ['[1,2,3,4,5,6].reduce((s,t)=>s+110/1.1**t,0)', '479.08'], ['600-110*(1-1.1**-6)/0.1', '120.92'], ['110*(1-1.1**-6)/0.6', '79.85'], ['110*(1-1.1**-6)/0.1*4/6', '319.39'], ['400-110*(1-1.1**-6)/0.1*4/6', '80.61'], ['430-110*(1-1.1**-6)/0.1*4/6', '110.61'], ['600-(470-20)', '150'],
    ['6*110', '660'], ['6*90', '540'], ['600-380', '220'], ['[1,2,3,4,5,6].reduce((s,t)=>s+90/1.1**t,0)', '391.97'], ['600-90*(1-1.1**-6)/0.1', '208.03'], ['380/6', '63.33'], ['90*(1-1.1**-6)/0.6', '65.33'],
    ['300-(270-12)', '42'], ['320-258', '62'], ['450-Math.max(400,425)', '25'], ['450-410', '40'], ['420-(1900-1650)', '170'], ['1900-1400-420', '80'],
    ['(240-220)/2000*100', '1.0'], ['240/2000*100', '12.0'], ['240-220-40', '−20'], ['600/1000', '0.60'], ['600/(1000-220)', '0.77'], ['240+100-380/6', '276.67'], ['(240+100-380/6)/2000*100', '13.8'], ['240+100-380/6-40', '236.67'], ['2000/1780', '1.12'], ['(240+100-380/6-40)/780*100', '30.3'], ['200/1000*100', '20.0'],
    ['75-(240-180)', '15'], ['48-(240-180)', '−12'], ['90-78+2', '14'], ['70+30', '100'], ['70-60', '10'], ['60+30', '90'],
    ['5000+900-5500', '400'], ['2000+500-2200', '300'], ['(5000+900-5500)-(2000+500-2200)+35', '135'], ['60+60+55+40+40', '255'], ['360-255', '105'], ['1900+3100', '5,000'], ['2000+3500', '5,500'], ['1500+1800', '3,300'],
    ['2200/500', '4.4'], ['3300/500', '6.6'], ['5500/500', '11.0'], ['2200/5500*100', '40'], ['500/50', '10.0'], ['1500/50', '30.0'], ['1700/450', '3.8'], ['1800/450', '4.0'],
    ['3600/400', '9.0'], ['1200/400', '3.0'], ['4800/400', '12.0'], ['3600/4800*100', '75'], ['900/500', '1.80'], ['260/400', '0.65'], ['6600/3300', '2.00'], ['4200/1200', '3.50'], ['6600/5500', '1.20'], ['4200/4800', '0.88'], ['(5500+600)/500', '12.2']
  ]
});
