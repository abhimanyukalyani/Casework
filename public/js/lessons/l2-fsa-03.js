/* Level II Financial Statement Analysis, Learning Module 3: Multinational Operations.
   Original teaching text written for this site. */
LESSON('r2-fsa-03', {
  minutes: 105,
  why: 'A company that sells, buys or owns businesses abroad earns money in many currencies but reports in one. This chapter shows how the foreign numbers become part of the group’s statements, why the same subsidiary can produce a gain under one method and a loss under another, and how to separate real business performance from exchange rate noise. It is one of the most heavily calculated areas of Level II financial reporting, and the logic is short once you see it.',
  before: ['r1-fsa-02', 'r1-fsa-03', 'r1-fsa-09', 'r1-econ-08', 'r2-fsa-01'],
  outcomes: [
    'Distinguish between the presentation (reporting) currency, the functional currency and the local currency',
    'Describe foreign currency transaction exposure, and how transaction gains and losses are accounted for and disclosed',
    'Analyse how exchange rate changes affect the translated sales of a subsidiary and of its parent',
    'Compare the current rate method with the temporal method, evaluate what each does to the parent’s balance sheet and income statement, and decide which one applies in a given situation',
    'Calculate the translation effects and translate a subsidiary’s balance sheet and income statement into the parent’s presentation currency',
    'Analyse how the current rate and temporal methods change financial statements and ratios',
    'Analyse how the alternative treatments of subsidiaries in hyperinflationary economies affect financial statements and ratios',
    'Describe how operating in several countries affects a company’s effective tax rate',
    'Explain how the components of a change in sales bear on whether sales growth can last',
    'Analyse how currency movements could affect financial results, given the countries where a company operates'
  ],
  sections: [
    { id: 'three-currencies', h: 'Three currencies: local, functional and presentation', los: [0], blocks: [
      { p: 'Accounts are kept in money, so a company must first decide which money. A group that operates in one country has no choice to make. A group with a factory abroad has up to three currencies in play at once, and almost every rule in this chapter depends on telling them apart.' },
      { def: ['Local currency', 'The currency of the country where a business unit is located. It is a fact of geography.'] },
      { def: ['Functional currency', 'The currency of the primary economic environment in which the unit operates: normally the one in which it mainly earns and spends cash. It is a judgement about economics.'] },
      { p: 'The third is about the reader. Each set of statements is shown in one currency, whatever currencies the business used on the way there.' },
      { def: ['Presentation currency', 'The currency in which the financial statements are shown. US GAAP calls it the reporting currency. It is a choice about communication, and is usually the parent’s own functional currency.'] },
      { p: 'A **foreign currency** is any currency other than the unit’s functional currency. That is a surprising definition at first. It means that for a unit in Japan whose functional currency is the US dollar, the yen is the foreign currency.' },
      { eg: 'Think of someone who lives in one country, is paid and shops in the currency of a neighbouring country, and sends a yearly summary to family in a third. Where they live gives the local currency, how they earn and spend gives the functional currency, and the family’s money is the presentation currency.' },
      { p: 'Our running example is **Halden**, an invented US maker of water pumps. Halden’s functional currency is the US dollar and it presents its accounts in dollars. It owns **Velmora**, a pump distributor in the invented country of Veldania, whose currency is the veld (VEL).' },
      { table: { caption: 'The three currencies for units of the Halden group', head: ['Unit', 'Local currency', 'Functional currency', 'Group presentation currency'], rows: [
        ['Halden (parent, United States)', 'Dollar', 'Dollar', 'Dollar'],
        ['Velmora: buys, sells and borrows in Veldania', 'Veld', 'Veld', 'Dollar'],
        ['Assembly plant in Mexico: parts from Halden, all output sold to Halden in dollars', 'Peso', 'Dollar', 'Dollar'],
        ['Sales office in Veldania run from Germany, billing in euros', 'Veld', 'Euro', 'Dollar']
      ] } },
      { p: 'Notice that the functional currency can equal the local currency, equal the presentation currency, or equal neither. These three cases lead to three different accounting routes, which we build up over the next few sections.' },
      { h3: 'Two different problems' },
      { p: 'Currency enters the accounts in two ways. First, a unit may do a deal in a foreign currency, such as buying parts priced in euros. That is a **foreign currency transaction**. Second, a whole set of statements kept in one currency may have to be turned into another so that the group can add everything up. That is **translation** of foreign currency financial statements. The rules, and the place where gains and losses land, are different.' },
      { trap: 'Do not assume that the local currency is the functional currency. The exam gives you facts about where a unit sells, buys and borrows because it wants you to decide the functional currency from those facts.' },
      { key: 'Local currency is where the unit is, functional currency is where it economically lives, and presentation currency is what the reader sees.' }
    ] },

    { id: 'transactions-same-period', h: 'Foreign currency transactions settled within one period', los: [1], blocks: [
      { p: 'Suppose a US company sells goods today for euros and lets the customer pay in two months. Its functional currency is the dollar, but it is owed euros. Until the euros arrive and are changed into dollars, it does not know how many dollars it will get. This is **transaction exposure**: the risk that the exchange rate moves between the date of a deal and the date the cash changes hands.' },
      { p: 'There are two ways to think about the deal. A one-transaction view would wait and treat the sale and the currency move as a single event. A **two-transaction view** splits them: the sale is one event, and the decision to grant credit in a foreign currency is another. Both IFRS and US GAAP require the two-transaction view.' },
      { list: [
        '**On the transaction date**, record the sale or purchase at that day’s spot exchange rate. That fixes the revenue or the cost of the goods for good.',
        '**On the settlement date**, compare the cash received or paid, at that day’s spot rate, with the amount first recorded. The difference is a foreign currency transaction gain or loss, and it goes to profit or loss.'
      ] },
      { worked: { title: 'Worked example: an export sale settled in the same year', setup: 'On 15 October Halden sells pumps to a German customer for €400,000, payable on 15 December. The spot rate is $1.08 per euro on 15 October and $1.11 on 15 December. Halden’s year ends on 31 December.',
        steps: [
          'On 15 October record sales and a receivable: `400,000 × 1.08 = $432,000`',
          'On 15 December the euros arrive and are worth `400,000 × 1.11 = $444,000`',
          'Transaction gain: `$444,000 − $432,000 = **$12,000**`',
          'Check from the rate move: `400,000 × (1.11 − 1.08) = $12,000`'
        ],
        answer: 'Sales stay at $432,000. The extra $12,000 is a currency gain, reported in this year’s income statement. It came from holding a euro asset while the euro rose, not from selling more pumps.' } },
      { h3: 'Which way does the exposure run?' },
      { p: 'You never need to memorise the direction as a list. Ask one question: is the company holding a foreign currency asset or a foreign currency liability? Holding an asset in a currency that rises is good news. Owing a liability in a currency that rises is bad news.' },
      { table: { caption: 'Transaction exposure: who gains when the foreign currency moves', head: ['Deal', 'What the company holds', 'Foreign currency strengthens', 'Foreign currency weakens'], rows: [
        ['Export sale on credit', 'Receivable (asset)', 'Gain', 'Loss'],
        ['Import purchase on credit', 'Payable (liability)', 'Loss', 'Gain'],
        ['Lending in the foreign currency', 'Loan asset', 'Gain', 'Loss'],
        ['Borrowing in the foreign currency', 'Debt (liability)', 'Loss', 'Gain']
      ] } },
      { eg: 'If you owe a friend 100 euros after a trip and the euro jumps before you pay, the dinner did not get any better, yet paying for it costs you more at home. That extra cost is your transaction loss.' },
      { trap: 'Read the quote before you decide. "The dollar strengthened" and "the euro weakened" say the same thing. With a rate quoted as dollars per euro, a fall in the number means the euro weakened, which hurts a holder of euro receivables.' },
      { key: 'The deal is recorded at the spot rate on its own date; any change in value of the foreign currency asset or liability up to settlement is a separate gain or loss in profit.' }
    ] },

    { id: 'transactions-across-year-end', h: 'Transactions still open at the balance sheet date, and where the gains go', los: [1], blocks: [
      { p: 'What if the year ends before the cash moves? The balance sheet must show the receivable or payable at what it is worth on that day, so the amount is restated at the closing spot rate. The change since the transaction date is a gain or loss of this year, even though it is **unrealised**: no cash has moved. In the next year, only the further change from the closing rate to the settlement rate is recorded.' },
      { worked: { title: 'Worked example: an import that crosses the year end', setup: 'On 1 November Halden buys motors for €500,000, payable on 31 January. The spot rate is $1.10 per euro on 1 November, $1.14 on 31 December and $1.12 on 31 January.',
        steps: [
          '1 November: inventory and a payable are recorded at `500,000 × 1.10 = $550,000`',
          '31 December: the payable is restated to `500,000 × 1.14 = $570,000`',
          'Loss in the first year: `$570,000 − $550,000 = **$20,000**`, unrealised but reported in profit',
          '31 January: Halden pays `500,000 × 1.12 = $560,000`',
          'Gain in the second year: `$570,000 − $560,000 = **$10,000**`',
          'Total over the life of the deal: `−$20,000 + $10,000 = −$10,000`, which matches `500,000 × (1.10 − 1.12) = −$10,000`'
        ],
        answer: 'The cost of the motors stays at $550,000 throughout. The first year shows a $20,000 loss and the second a $10,000 gain, although in cash terms Halden simply paid $10,000 more than it first expected.' } },
      { fig: { type: 'flow', title: 'The life of Halden’s euro payable', steps: [['1 November: $550,000', 'Recorded at 1.10'], ['31 December: $570,000', 'Restated at 1.14, loss of $20,000 this year'], ['31 January: $560,000', 'Paid at 1.12, gain of $10,000 next year']] } },
      { p: 'Only **monetary items** are restated this way: cash, and amounts to be received or paid in a fixed number of currency units. The motors are not. They were bought for a known number of dollars on 1 November, and that is their cost.' },
      { h3: 'Where the gain or loss is reported' },
      { p: 'Both sets of standards send transaction gains and losses to profit or loss. Neither says which line. One company puts them in operating costs, another in other income or finance costs below operating profit. Two companies with the same business and the same currency loss can therefore show different operating margins.' },
      { worked: { title: 'Worked example: the same loss in two places', setup: 'Two rivals each have sales of $10,000, operating costs of $9,200 before currency items, and a foreign currency transaction loss of $150 (all in thousands). Aldmere includes the loss in operating costs. Brackley shows it below operating profit.',
        steps: [
          'Aldmere operating profit: `10,000 − 9,200 − 150 = $650`, a margin of `650 ÷ 10,000 = **6.5%**`',
          'Brackley operating profit: `10,000 − 9,200 = $800`, a margin of `800 ÷ 10,000 = **8.0%**`',
          'Brackley after the currency loss: `800 − 150 = $650`, the same as Aldmere'
        ],
        answer: 'The businesses are identical. To compare them, move the loss to the same place in both sets of accounts, using the notes to find it.' } },
      { list: [
        '**What the notes must tell you.** Companies disclose the total exchange difference included in profit or loss for the period. Many also say which line holds it, but not all do.',
        '**Unrealised items can reverse.** A gain at year end on an open balance is not cash and may be undone before settlement.',
        '**Hedges matter.** If a company has a forward contract against the exposure, the gain or loss on the contract offsets the transaction loss or gain. Look at both together.',
        '**A few items skip profit.** On consolidation, exchange differences on a long-term intercompany loan that is in substance part of the parent’s net investment in a foreign unit go to other comprehensive income (OCI).'
      ] },
      { tip: 'For an open balance, always split the gain or loss by period: transaction date to year end belongs to this year, year end to settlement belongs to next year. The two pieces must add to the total from transaction date to settlement.' },
      { key: 'Open foreign currency receivables and payables are restated at the closing rate and the change hits profit now; the line it sits on is a company choice, so check before comparing margins.' }
    ] },

    { id: 'choosing-functional', h: 'Choosing the functional currency', los: [0, 3], blocks: [
      { p: 'We now leave single deals and turn to a whole foreign subsidiary. The first decision is its functional currency, because that decides which translation method applies. Management makes the judgement, guided by indicators that look at how the unit really earns and spends money.' },
      { h3: 'The main indicators' },
      { list: [
        '**Sales prices.** Which currency mainly influences the unit’s selling prices? Look also at which country’s competition and regulation set those prices.',
        '**Costs.** Which currency mainly influences labour, materials and other operating costs?',
        '**Financing.** In which currency does the unit raise debt and equity?',
        '**Cash kept.** In which currency does it usually hold the cash from its operations?'
      ] },
      { p: 'Under IFRS the first two are the primary indicators and the last two give supporting evidence. When the unit is a foreign operation, further questions test whether it is really an extension of the parent.' },
      { table: { caption: 'Does the unit stand alone or act as an arm of the parent?', head: ['Question', 'Points to its own currency', 'Points to the parent’s currency'], rows: [
        ['How independent is it?', 'Runs its own business', 'Sells the parent’s goods or makes parts for it'],
        ['Transactions with the parent', 'Few', 'A large share'],
        ['Where do its cash flows matter?', 'Mostly within the unit', 'Directly affect the parent’s cash and are readily sent to it'],
        ['Can it service its debts?', 'From its own cash flows', 'Only with money from the parent']
      ] } },
      { p: 'US GAAP lists similar economic factors: cash flows, sales prices, sales market, expenses, financing and intercompany transactions. When the signs conflict, management uses judgement to pick the currency that best represents the underlying economics. IFRS says to give the primary indicators priority.' },
      { eg: 'A coffee shop chain in Veldania that buys local milk, pays local staff and charges local prices lives in velds, even if its owner is in Chicago. A workshop that receives kits from Chicago, assembles them and ships everything back for dollars lives in dollars, even though its workers are paid in velds.' },
      { worked: { title: 'Worked example: weighing the evidence for Velmora', setup: 'Velmora buys 85% of its goods from Veldanian makers, sells only to Veldanian customers at prices set by local rivals, borrows from a Veldanian bank, and pays Halden one dividend a year.',
        steps: [
          'Sales prices are driven by local competition: this points to the veld',
          'Costs are mostly local: veld',
          'Financing and cash held are local: veld',
          'Dealings with the parent are few and it runs itself: veld'
        ],
        answer: 'All the signs agree, so Velmora’s functional currency is the veld. If instead it bought its pumps from Halden, priced them off a dollar list and sent its cash home every week, the answer would be the dollar.' } },
      { p: 'The choice is not meant to change from year to year. It is revised only when the facts change, and the notes must say so. That matters to an analyst: a change moves the whole subsidiary from one translation method to the other, and with it the place where currency gains and losses are reported. Two similar companies can also make different judgements in good faith.' },
      { trap: 'Ownership does not decide the functional currency, and neither does the currency in which the unit keeps its books. A wholly owned unit that keeps its ledger in velds still has a dollar functional currency if it lives in dollars.' },
      { key: 'Functional currency follows the economics of prices, costs, financing and dependence on the parent, and it decides the translation method.' }
    ] },

    { id: 'method-choice', h: 'Two methods and the exchange rates they use', los: [3], blocks: [
      { p: 'Three exchange rates do all the work in translation. The **closing (current) rate** is the spot rate on the balance sheet date. The **average rate** is the average for the period, used in place of the rate on each day’s sales and costs. A **historical rate** is the spot rate on the date a particular item first arose, such as the day a machine was bought.' },
      { h3: 'The idea behind the current rate method' },
      { p: 'If a unit lives in its own currency, the parent owns a net investment in a separate foreign business. The most faithful picture is to keep that business’s own proportions and simply re-express it. So all assets and all liabilities are translated at the closing rate. This is the **current rate method**. Changes in the value of the investment are not yet profit: they sit in equity until the unit is sold.' },
      { h3: 'The idea behind the temporal method' },
      { p: 'If a unit is really an arm of the parent, the group’s accounts should look as if the parent had done every deal itself, in its own currency, on the day it happened. A machine bought two years ago would have cost the parent a known number of dollars back then, so it keeps that historical rate. Amounts owed or owing are worth the closing rate today, exactly like Halden’s euro payable.' },
      { p: 'This is the **temporal method**. Its gain or loss goes to profit, just as transaction gains do.' },
      { table: { caption: 'Which rate for which item', head: ['Item', 'Current rate method', 'Temporal method'], rows: [
        ['Cash, receivables, payables, debt (monetary)', 'Closing', 'Closing'],
        ['Non-monetary assets carried at current value, such as inventory written down to market', 'Closing', 'Closing'],
        ['Inventory at cost, prepaid expenses', 'Closing', 'Historical'],
        ['Property, plant and equipment (PP&E), intangibles, goodwill', 'Closing', 'Historical'],
        ['Deferred revenue', 'Closing', 'Historical'],
        ['Share capital', 'Historical', 'Historical'],
        ['Sales, selling and administrative costs, interest, tax', 'Average', 'Average'],
        ['Cost of goods sold', 'Average', 'Historical (when the goods were bought)'],
        ['Depreciation and amortisation', 'Average', 'Historical (when the asset was bought)'],
        ['Dividends', 'Declaration date', 'Declaration date'],
        ['Currency gain or loss', 'Translation adjustment in OCI, held in equity', 'Remeasurement gain or loss in net income']
      ] } },
      { tip: 'Under the current rate method, remember one exception on the balance sheet: share capital is historical. Under the temporal method, remember that monetary items are closing, non-monetary items at cost are historical, and each expense follows its asset.' },
      { h3: 'Which method applies' },
      { fig: { type: 'flow', title: 'From the unit’s own books to the group’s accounts', steps: [['Books in local currency', 'Decide the functional currency first'], ['Not yet in the functional currency?', 'Remeasure: temporal method, gain or loss in net income'], ['Now in the functional currency', 'If that is the presentation currency, stop here'], ['Presentation currency differs?', 'Translate: current rate method, adjustment in OCI']] } },
      { list: [
        '**Functional currency is the local currency.** The books are already in it. Use the current rate method to reach the presentation currency. This is Velmora.',
        '**Functional currency is the parent’s presentation currency.** Use the temporal method and you are finished. This is the Mexican assembly plant.',
        '**Functional currency is a third currency.** Do both, in order: temporal from local to functional, then current rate from functional to presentation. This is the sales office billing in euros.'
      ] },
      { worked: { title: 'Worked example: the third-currency case for one asset', setup: 'The Veldanian sales office has a euro functional currency. It bought land for VEL 1,000 when a veld was worth €0.46. At year end a veld is worth €0.36 and a euro is worth $1.14.',
        steps: [
          'Step 1, temporal: land is non-monetary, so use the historical rate: `1,000 × 0.46 = 460` euros',
          'Step 2, current rate: translate the euro figure at the closing rate: `460 × 1.14 = **$524.40**`'
        ],
        answer: 'The veld’s own fall to €0.36 does not touch the land, because its cost is fixed in euros. The euro’s closing rate does.' } },
      { p: 'US GAAP uses the names remeasurement (temporal) and translation (current rate). IFRS does not use the names of the two methods, but its rules for bringing items into the functional currency and then into the presentation currency give the same procedures. One case works differently under the two standards: a unit in a hyperinflationary economy, which has its own sections later.' },
      { key: 'Local currency functional: current rate method, adjustment in equity. Parent’s currency functional: temporal method, gain or loss in net income.' }
    ] },

    { id: 'meet-velmora', h: 'Velmora’s year in velds, before any translation', los: [4], blocks: [
      { p: 'To compare the methods fairly we need one subsidiary and one set of exchange rates, used twice. Here is Velmora’s first year. All its amounts are in thousands of velds, and its translated amounts will be in thousands of dollars.' },
      { table: { caption: 'Velmora’s balance sheets (VEL thousand)', head: ['Item', 'Start of the year', 'End of the year'], rows: [
        ['Cash', '200', '220'],
        ['Receivables', '0', '300'],
        ['Inventory (at cost)', '300', '400'],
        ['Equipment, net', '1,000', '900'],
        ['**Total assets**', '**1,500**', '**1,820**'],
        ['Payables', '100', '240'],
        ['Long-term debt', '600', '600'],
        ['Share capital', '800', '800'],
        ['Retained earnings', '0', '180'],
        ['**Total liabilities and equity**', '**1,500**', '**1,820**']
      ] } },
      { table: { caption: 'Velmora’s income statement for the year (VEL thousand)', head: ['Item', 'Amount'], rows: [
        ['Sales', '2,000'],
        ['Cost of goods sold', '(1,200)'],
        ['Selling and administrative costs', '(300)'],
        ['Depreciation', '(100)'],
        ['Interest', '(60)'],
        ['Profit before tax', '340'],
        ['Tax', '(100)'],
        ['**Net income**', '**240**'],
        ['Dividends declared and paid', '(60)'],
        ['Added to retained earnings', '180']
      ] } },
      { p: 'Two more facts matter for the temporal method. Velmora uses first in, first out (FIFO) for inventory, so the goods left at year end are the most recent purchases. And purchases during the year must have been `1,200 + 400 − 300 = 1,300`, because cost of goods sold is opening inventory plus purchases less closing inventory. They were spread evenly over the year.' },
      { table: { caption: 'Dollars per veld', head: ['Rate', 'Dollars per VEL', 'Used for'], rows: [
        ['Start of the year', '0.50', 'Share capital, equipment and opening inventory, all acquired that day'],
        ['Average for the year', '0.45', 'Sales, costs and purchases spread over the year'],
        ['When closing inventory was bought', '0.42', 'Closing inventory (temporal method)'],
        ['When the dividend was declared', '0.41', 'Dividends'],
        ['End of the year', '0.40', 'Closing balance sheet items']
      ] } },
      { fig: { type: 'line', title: 'The veld loses a fifth of its value during the year', x: 'Month', y: 'Dollars per veld', yMin: 0.36, xTicks: [0, 6, 10, 12], series: [{ name: 'Dollars per veld', pts: [[0, 0.5], [6, 0.45], [10, 0.42], [11, 0.41], [12, 0.4]] }], marks: [{ x: 6, y: 0.45, label: 'Average 0.45' }] } },
      { p: 'The veld weakened: each one buys fewer dollars at the end than at the start, a change of `0.40 ÷ 0.50 − 1 = −20%`. Keep that in mind. For a parent that owns a foreign business, a weaker foreign currency sounds like bad news. Under one of the two methods it will produce a gain.' },
      { key: 'Before translating, write down the local statements, the retained earnings link and a table of rates by date; everything after that is multiplication and one balancing figure.' }
    ] },

    { id: 'current-rate-method', h: 'The current rate method, line by line', los: [3, 4], blocks: [
      { p: 'Take the facts as given: Velmora’s functional currency is the veld, so the current rate method applies. Work in this order: **income statement, then retained earnings, then balance sheet, then the balancing figure**. The balancing figure is the cumulative translation adjustment.' },
      { h3: 'Step 1: the income statement at the average rate' },
      { table: { caption: 'Income statement, current rate method', head: ['Item', 'VEL thousand', 'Rate', '$ thousand'], rows: [
        ['Sales', '2,000', '0.45', '900.0'],
        ['Cost of goods sold', '(1,200)', '0.45', '(540.0)'],
        ['Selling and administrative costs', '(300)', '0.45', '(135.0)'],
        ['Depreciation', '(100)', '0.45', '(45.0)'],
        ['Interest', '(60)', '0.45', '(27.0)'],
        ['Profit before tax', '340', '0.45', '153.0'],
        ['Tax', '(100)', '0.45', '(45.0)'],
        ['**Net income**', '**240**', '**0.45**', '**108.0**']
      ] } },
      { p: 'Every line uses one rate, so net income is just `240 × 0.45 = $108.0`. On the exam, if only net income is asked for, you do not need the rest.' },
      { h3: 'Step 2: retained earnings' },
      { worked: { title: 'Worked example: closing retained earnings in dollars', setup: 'Opening retained earnings are zero because Velmora is new. The dividend of VEL 60 was declared when the rate was 0.41.',
        steps: [
          'Opening retained earnings: `$0`',
          'Add translated net income: `240 × 0.45 = $108.0`',
          'Subtract the dividend at its declaration date rate: `60 × 0.41 = $24.6`',
          'Closing retained earnings: `0 + 108.0 − 24.6 = **$83.4**`'
        ],
        answer: 'Retained earnings are $83.4 thousand. They are never translated at a single rate: they are built from dollar pieces, each with its own date.' } },
      { h3: 'Step 3: the balance sheet, and the balancing figure' },
      { table: { caption: 'Closing balance sheet, current rate method', head: ['Item', 'VEL thousand', 'Rate', '$ thousand'], rows: [
        ['Cash', '220', '0.40', '88.0'],
        ['Receivables', '300', '0.40', '120.0'],
        ['Inventory', '400', '0.40', '160.0'],
        ['Equipment, net', '900', '0.40', '360.0'],
        ['**Total assets**', '**1,820**', '', '**728.0**'],
        ['Payables', '240', '0.40', '96.0'],
        ['Long-term debt', '600', '0.40', '240.0'],
        ['Share capital', '800', '0.50', '400.0'],
        ['Retained earnings', '180', 'from step 2', '83.4'],
        ['Cumulative translation adjustment', '0', 'balancing figure', '(91.4)'],
        ['**Total liabilities and equity**', '**1,820**', '', '**728.0**']
      ] } },
      { def: ['Cumulative translation adjustment (CTA)', 'The running total, held in a separate part of equity, of the gains and losses that arise because the net assets are translated at the closing rate while the pieces of equity are translated at older rates. Each year’s change goes through other comprehensive income.'] },
      { worked: { title: 'Worked example: finding the balancing figure', setup: 'Total assets are $728.0. Payables and debt are $96.0 and $240.0 (all in thousands).',
        steps: [
          'Net assets in dollars: `728.0 − 96.0 − 240.0 = $392.0`. Check: `980 × 0.40 = $392.0`',
          'Equity explained so far, share capital plus retained earnings: `400.0 + 83.4 = $483.4`',
          'Cumulative translation adjustment: `392.0 − 483.4 = **−$91.4**`'
        ],
        answer: 'There is a cumulative translation loss of $91.4 thousand, shown in equity. Net income of $108.0 thousand does not feel it.' } },
      { h3: 'Reconciling: where the loss of 91.4 comes from' },
      { p: 'A balancing figure should make you uneasy until you can explain it. The loss has three parts: the fall in value of the net assets held at the start, the fall from average to closing rate on the net income earned, and a small offset for the dividend, which left before the currency finished falling.' },
      { worked: { title: 'Worked example: proving the translation adjustment', setup: 'Net assets were VEL 800 at the start. Net income added 240 and dividends removed 60.',
        steps: [
          'Opening net assets, from 0.50 to 0.40: `800 × (0.40 − 0.50) = −$80.0`',
          'Net income, from average to closing: `240 × (0.40 − 0.45) = −$12.0`',
          'Dividends, from declaration to closing: `−60 × (0.40 − 0.41) = +$0.6`',
          'Total: `−80.0 − 12.0 + 0.6 = **−$91.4**`'
        ],
        answer: 'The proof matches the balancing figure exactly. Velmora had positive net assets in a currency that fell, so the parent has a translation loss.' } },
      { trap: 'Do not translate closing retained earnings or share capital at the closing rate. If you do both, the balance sheet will balance with no adjustment at all and you will report a CTA of zero.' },
      { key: 'Current rate method: income statement at average, all assets and liabilities at closing, capital at historical, and the CTA in equity makes it balance.' }
    ] },

    { id: 'temporal-method', h: 'The temporal method, line by line', los: [3, 4], blocks: [
      { p: 'Now change one assumption: Velmora is an arm of Halden and its functional currency is the dollar. The local books are identical, and so are the exchange rates. Only the method changes. This time the order is reversed: **balance sheet first, then retained earnings as the balancing figure, then net income, and last the remeasurement gain or loss**.' },
      { h3: 'Step 1: the balance sheet' },
      { table: { caption: 'Closing balance sheet, temporal method', head: ['Item', 'VEL thousand', 'Rate', '$ thousand'], rows: [
        ['Cash', '220', '0.40 closing', '88.0'],
        ['Receivables', '300', '0.40 closing', '120.0'],
        ['Inventory', '400', '0.42 when bought', '168.0'],
        ['Equipment, net', '900', '0.50 when bought', '450.0'],
        ['**Total assets**', '**1,820**', '', '**826.0**'],
        ['Payables', '240', '0.40 closing', '96.0'],
        ['Long-term debt', '600', '0.40 closing', '240.0'],
        ['Share capital', '800', '0.50', '400.0'],
        ['Retained earnings', '180', 'balancing figure', '90.0'],
        ['**Total liabilities and equity**', '**1,820**', '', '**826.0**']
      ] } },
      { p: 'Retained earnings are what is left: `826.0 − 96.0 − 240.0 − 400.0 = $90.0`. There is no CTA line, because under this method the whole currency effect runs through net income and so is already inside retained earnings.' },
      { h3: 'Step 2: net income from retained earnings' },
      { p: 'Turn the retained earnings link around. Closing equals opening plus net income less dividends, so net income is `90.0 − 0 + 24.6 = $114.6`. We now know the bottom line before we have translated a single line of the income statement.' },
      { h3: 'Step 3: cost of goods sold' },
      { p: 'Cost of goods sold needs care, because the goods sold were bought at different dates. Translate each piece of the inventory calculation at its own rate.' },
      { worked: { title: 'Worked example: cost of goods sold under the temporal method', setup: 'Opening inventory of VEL 300 was bought at 0.50, purchases of VEL 1,300 were spread over the year at an average of 0.45, and closing inventory of VEL 400 was bought at 0.42.',
        steps: [
          'Opening inventory: `300 × 0.50 = $150.0`',
          'Add purchases: `1,300 × 0.45 = $585.0`',
          'Less closing inventory: `400 × 0.42 = $168.0`',
          'Cost of goods sold: `150.0 + 585.0 − 168.0 = **$567.0**`'
        ],
        answer: 'This is higher than the $540.0 under the current rate method. On average the goods sold were bought earlier, when each veld cost more dollars.' } },
      { h3: 'Step 4: the income statement and the remeasurement gain' },
      { table: { caption: 'Income statement, temporal method', head: ['Item', 'VEL thousand', 'Rate', '$ thousand'], rows: [
        ['Sales', '2,000', '0.45 average', '900.0'],
        ['Cost of goods sold', '(1,200)', 'built up above', '(567.0)'],
        ['Selling and administrative costs', '(300)', '0.45 average', '(135.0)'],
        ['Depreciation', '(100)', '0.50 when bought', '(50.0)'],
        ['Interest', '(60)', '0.45 average', '(27.0)'],
        ['Tax', '(100)', '0.45 average', '(45.0)'],
        ['Income before the remeasurement gain', '240', '', '76.0'],
        ['Remeasurement gain', '0', 'balancing figure', '38.6'],
        ['**Net income**', '**240**', '', '**114.6**']
      ] } },
      { p: 'Income before the currency item is `900 − 567 − 135 − 50 − 27 − 45 = $76.0`. Net income has to be $114.6. The gap, `114.6 − 76.0 = **$38.6**`, is a **remeasurement gain**, and it sits inside net income.' },
      { h3: 'Reconciling: where the gain of 38.6 comes from' },
      { p: 'Under this method only items at closing rates create a gain or loss. For Velmora those are the monetary items: cash and receivables on one side, payables and debt on the other. It owed more than it held, so it had a **net monetary liability**, in a currency that fell. Owing a falling currency is good news.' },
      { worked: { title: 'Worked example: proving the remeasurement gain', setup: 'Opening net monetary items were a net liability: `200 − 100 − 600 = −500`. During the year sales brought in VEL 2,000 of monetary items, while purchases (1,300), selling and administrative costs (300), interest (60) and tax (100) used them up. Dividends used 60.',
        steps: [
          'Net flow at average rates: `2,000 − 1,300 − 300 − 60 − 100 = +240`',
          'Closing net monetary items: `−500 + 240 − 60 = −320`. Check from the balance sheet: `220 + 300 − 240 − 600 = −320`',
          'Opening balance, from 0.50 to 0.40: `−500 × (0.40 − 0.50) = +$50.0`',
          'Net flow, from average to closing: `240 × (0.40 − 0.45) = −$12.0`',
          'Dividends, from declaration to closing: `−60 × (0.40 − 0.41) = +$0.6`',
          'Total: `50.0 − 12.0 + 0.6 = **+$38.6**`'
        ],
        answer: 'The gain is fully explained by a net monetary liability in a weakening currency. Depreciation plays no part in the proof, because it moves no monetary item.' } },
      { p: 'The net flow of 240 happens to equal net income here. That is a coincidence of these numbers. Depreciation lowers profit but uses no monetary items, and the inventory build uses monetary items but does not lower profit. Both are 100 this year, so they cancel out.' },
      { h3: 'How the inventory method matters' },
      { list: [
        '**FIFO** leaves the newest goods in inventory, so inventory carries recent rates and cost of goods sold carries older ones.',
        '**LIFO** (last in, first out, allowed only under US GAAP) does the opposite: inventory carries old rates and cost of goods sold carries recent ones.',
        '**Weighted average cost** falls between the two, with both figures near the average rate at which the goods were bought.'
      ] },
      { trap: 'A gain under the temporal method is not a sign that the subsidiary did well. Before the currency item, Velmora earned only $76.0 thousand in dollars. About a third of its $114.6 thousand of net income came from owing velds.' },
      { key: 'Temporal method: monetary items at closing, cost-based items at historical, retained earnings as the balancing figure, and the remeasurement gain or loss inside net income.' }
    ] },

    { id: 'exposure', h: 'Balance sheet exposure: why the same year gave a loss and a gain', los: [3, 4], blocks: [
      { p: 'The same subsidiary, the same year and the same fall in the veld gave a loss of $91.4 thousand under one method and a gain of $38.6 thousand under the other. Neither is an error. Each method exposes a different part of the balance sheet to the closing rate.' },
      { def: ['Balance sheet (translation) exposure', 'The net amount of items translated at the closing rate. Items at the closing rate change in value when the rate moves; items at historical rates do not.'] },
      { formula: 'Exposure_CR = Total assets − Total liabilities', name: 'Exposure under the current rate method', where: 'This is net assets, which is almost always positive, so the unit has a **net asset exposure**.' },
      { formula: 'Exposure_T = Monetary assets − Monetary liabilities', name: 'Exposure under the temporal method', where: 'Add any non-monetary items carried at current value. The result is often negative, because many companies carry debt: a **net liability exposure**.' },
      { fig: { type: 'bars', title: 'The exposed amount at the start of the year (VEL thousand)', unit: '', items: [['Current rate method', 800, 'net assets: a net asset exposure'], ['Temporal method', -500, 'net monetary items: a net liability exposure']], note: 'When the veld fell, the first lost dollars and the second gained them.' } },
      { table: { caption: 'Who gains and who loses', head: ['Exposure', 'Foreign currency strengthens', 'Foreign currency weakens'], rows: [
        ['Net asset exposure', 'Gain', 'Loss'],
        ['Net liability exposure', 'Loss', 'Gain']
      ] } },
      { eg: 'It is the receivable and payable rule again, at the scale of a whole company. Holding more of a currency than you owe makes you hope it rises. Owing more than you hold makes you hope it falls.' },
      { h3: 'How a group can manage the exposure' },
      { p: 'Under the temporal method management can shrink the exposure by balancing monetary assets with monetary liabilities, because only monetary items count. Velmora has a net monetary liability, so repaying veld debt with money from the parent, or holding more of that money as veld cash, would bring it nearer to zero.' },
      { p: 'Under the current rate method the exposure is the whole of net assets, so it exists as long as the unit has equity. Funding the unit with more local debt and less equity reduces it. A parent can also hedge its **net investment**, for example with a loan in the foreign currency or a forward contract. If the hedge meets the accounting tests, its gain or loss goes to OCI and offsets the CTA.' },
      { table: { caption: 'Velmora in dollars, side by side ($ thousand)', head: ['Item', 'Current rate', 'Temporal'], rows: [
        ['Sales', '900.0', '900.0'],
        ['Cost of goods sold', '(540.0)', '(567.0)'],
        ['Depreciation', '(45.0)', '(50.0)'],
        ['Currency gain in net income', 'none', '38.6'],
        ['**Net income**', '**108.0**', '**114.6**'],
        ['Total assets', '728.0', '826.0'],
        ['Total liabilities', '336.0', '336.0'],
        ['Total equity', '392.0', '490.0'],
        ['of which CTA', '(91.4)', 'none']
      ] } },
      { p: 'Look at total equity: 490.0 against 392.0. The gap of 98.0 comes only from the non-monetary assets. Inventory is `168 − 160 = 8` higher and equipment `450 − 360 = 90` higher under the temporal method, because their older rates were higher.' },
      { trap: 'Inventory and equipment at cost are not exposed under the temporal method, however large they are. In a question that asks for temporal exposure, strike out the non-monetary items at cost first and work with what remains.' },
      { key: 'Exposure is whatever sits at the closing rate: net assets under the current rate method, net monetary items under the temporal method.' }
    ] },

    { id: 'second-year', h: 'The second year: carrying balances forward, disposal and cash flows', los: [4], blocks: [
      { p: 'Exam vignettes often start in the middle of a unit’s life. The rule to hold on to is that dollar equity balances are carried forward, not recalculated. This year’s opening retained earnings in dollars are last year’s closing retained earnings in dollars. The same goes for the CTA.' },
      { worked: { title: 'Worked example: Velmora’s second year under the current rate method', setup: 'In the second year the veld recovers from 0.40 to 0.46, with an average of 0.44. Velmora earns VEL 300 and declares a dividend of VEL 100 when the rate is 0.45. Net assets were VEL 980 at the start.',
        steps: [
          'Closing net assets in velds: `980 + 300 − 100 = 1,180`',
          'In dollars at the closing rate: `1,180 × 0.46 = $542.8`',
          'Net income: `300 × 0.44 = $132.0`; dividend: `100 × 0.45 = $45.0`',
          'Closing retained earnings: `83.4 + 132.0 − 45.0 = $170.4`',
          'Closing CTA: `542.8 − 400.0 − 170.4 = **−$27.6**`',
          'Change in the CTA this year: `−27.6 − (−91.4) = **+$63.8**`'
        ],
        answer: 'The balance is still a loss of $27.6 thousand, but the year itself brought a translation gain of $63.8 thousand, which is what appears in this year’s other comprehensive income.' } },
      { p: 'The direct proof uses the same three pieces as before: `980 × (0.46 − 0.40) = 58.8` on opening net assets, `300 × (0.46 − 0.44) = 6.0` on net income, and `−100 × (0.46 − 0.45) = −1.0` on the dividend. Together they make `58.8 + 6.0 − 1.0 = 63.8`.' },
      { trap: 'Read whether a question asks for the cumulative translation adjustment (a balance in equity, here −27.6) or the translation adjustment for the year (a change through OCI, here +63.8). They can even have opposite signs.' },
      { p: 'Under the temporal method the second year follows the same pattern as the first. Opening retained earnings are the $90.0 thousand carried forward, closing retained earnings are the balancing figure, and the remeasurement gain or loss again belongs to that year’s net income alone. Equipment bought in the first year keeps its 0.50 rate for the rest of its life.' },
      { h3: 'Selling the subsidiary' },
      { p: 'Under the current rate method the CTA waits in equity while the parent holds the unit. When the unit is sold, the balance is taken out of equity and moved into the income statement as part of the gain or loss on disposal. This is called **reclassification**, or recycling.' },
      { worked: { title: 'Worked example: disposal at the end of the second year', setup: 'Halden sells Velmora for $600.0 thousand on the last day of the second year.',
        steps: [
          'Gain over carrying value: `600.0 − 542.8 = $57.2`',
          'Reclassify the cumulative translation loss: `−$27.6`',
          'Gain reported in net income: `57.2 − 27.6 = **$29.6**`'
        ],
        answer: 'A large accumulated translation loss is a hidden charge that lands in profit on the day of sale. Analysts watch for it when a group plans to leave a country.' } },
      { h3: 'The cash flow statement' },
      { p: 'Cash flows are translated at the rates when they happened, with the average for the year as the usual stand-in. The opening and closing cash balances use their own spot rates, so the pieces do not add up on their own. A separate line, the **effect of exchange rate changes on cash**, closes the gap.' },
      { worked: { title: 'Worked example: Velmora’s first-year cash in dollars', setup: 'Operating cash flow was VEL 80: net income 240 plus depreciation 100, less the rise in receivables 300 and in inventory 100, plus the rise in payables 140. Dividends used VEL 60. Cash went from VEL 200 to VEL 220.',
        steps: [
          'Opening cash: `200 × 0.50 = $100.0`; closing cash: `220 × 0.40 = $88.0`',
          'Operating cash flow: `80 × 0.45 = $36.0`; dividends: `60 × 0.41 = $24.6`',
          'Effect of exchange rates: `88.0 − 100.0 − 36.0 + 24.6 = **−$23.4**`'
        ],
        answer: 'Cash rose in velds and fell in dollars. The −$23.4 thousand is shown on its own line and is not an operating, investing or financing flow.' } },
      { p: 'This also explains a common puzzle: the changes in receivables, inventory and payables on a group’s cash flow statement do not match the differences between its two balance sheets. Part of each difference is currency translation, which is not a cash flow.' },
      { key: 'Dollar retained earnings and the CTA roll forward from last year’s closing figures, and the CTA reaches net income only when the unit is sold.' }
    ] },

    { id: 'translated-sales', h: 'What exchange rates do to translated sales and profit', los: [2, 3, 5], blocks: [
      { p: 'Sales are translated at the average rate under both methods. So when the foreign currency weakens against the parent’s, a subsidiary’s sales shrink in the parent’s accounts even if it sells exactly the same goods to the same customers at the same prices. The parent’s consolidated sales, which are its own sales plus those of its units, shrink by the same amount.' },
      { formula: 'Sales_P = Sales_L × Average rate', name: 'Translated sales', vars: [['Sales_P', 'sales in the parent’s presentation currency'], ['Sales_L', 'sales in the subsidiary’s currency'], ['Average rate', 'parent’s currency per unit of local currency']] },
      { formula: '1 + g_P = (1 + g_L) × (1 + g_FX)', name: 'Growth in translated sales', vars: [['g_P', 'growth in the parent’s currency'], ['g_L', 'growth in the local currency'], ['g_FX', 'percentage change in the average value of the local currency']] },
      { h3: 'When the subsidiary’s own sales move too' },
      { p: 'Translation is only half the story. If a subsidiary sells some goods at prices fixed in dollars or euros, a weaker local currency raises those sales in local money before translation. The two effects work against each other, so you need to know where the unit’s customers are and in which currency they are billed.' },
      { worked: { title: 'Worked example: translation alone, and translation with exports', setup: 'A Veldanian unit has sales of VEL 2,000 when the average rate is 0.50. The average rate falls to 0.45 with nothing else changing. Compare a unit that sells only at home with one that makes a quarter of its sales at fixed dollar prices.',
        steps: [
          'Home seller before: `2,000 × 0.50 = $1,000`; after: `2,000 × 0.45 = $900`, a fall of **10%**',
          'Exporter, home sales after: `1,500 × 0.45 = $675`',
          'Exporter, dollar sales: `500 × 0.50 = $250` before and still $250 after, which is `250 ÷ 0.45 = 555.56` in velds',
          'Exporter in velds: `1,500 + 555.56 = 2,055.56`, a rise of `2,055.56 ÷ 2,000 − 1 = **2.78%**`',
          'Exporter in dollars: `675 + 250 = $925`, a fall of `925 ÷ 1,000 − 1 = **−7.5%**`'
        ],
        answer: 'The exporter’s own accounts show growth while the parent’s show a decline. Only the part of sales earned in velds is hit by translation.' } },
      { h3: 'From sales down to profit' },
      { p: 'Under the current rate method every income line moves by the same percentage, so net income falls in step with sales. Under the temporal method cost of goods sold and depreciation stay at older rates. When the local currency weakens, sales drop at once while those costs do not, and profit before the currency item is squeezed. When it strengthens, the reverse happens.' },
      { p: 'To see this, run Velmora’s first year again with the veld rising instead of falling: average 0.55, closing inventory bought at 0.58, dividend declared at 0.59 and closing 0.60.' },
      { table: { caption: 'Velmora’s first year if the veld falls to 0.40 or rises to 0.60 ($ thousand)', head: ['Item', 'Current rate, veld falls', 'Temporal, veld falls', 'Current rate, veld rises', 'Temporal, veld rises'], rows: [
        ['Sales', '900.0', '900.0', '1,100.0', '1,100.0'],
        ['Cost of goods sold', '540.0', '567.0', '660.0', '633.0'],
        ['Operating profit', '180.0', '148.0', '220.0', '252.0'],
        ['Currency item in net income', 'none', '38.6 gain', 'none', '38.6 loss'],
        ['Net income', '108.0', '114.6', '132.0', '125.4'],
        ['Translation adjustment in OCI', '91.4 loss', 'none', '91.4 gain', 'none'],
        ['Total assets', '728.0', '826.0', '1,092.0', '994.0'],
        ['Total equity', '392.0', '490.0', '588.0', '490.0']
      ] } },
      { p: 'Read across the rows. Operating profit swings from 180 to 220 under the current rate method but from 148 to 252 under the temporal method, because older rates on costs make margins jump. The remeasurement item then pulls net income back the other way, since Velmora has a net monetary liability.' },
      { table: { caption: 'Effect of a stronger local currency on the parent’s statements (a weaker one does the opposite)', head: ['Item', 'Current rate method', 'Temporal, net monetary liability', 'Temporal, net monetary asset'], rows: [
        ['Sales', 'Higher', 'Higher', 'Higher'],
        ['Net income', 'Higher', 'Costs lag, but loss included', 'Costs lag and gain included'],
        ['Total assets', 'Higher', 'Higher, but by less', 'Higher, but by less'],
        ['Total liabilities', 'Higher', 'Higher', 'Higher'],
        ['Currency gain or loss', 'Gain in OCI', 'Loss in net income', 'Gain in net income']
      ] } },
      { trap: 'A weaker foreign currency lowers translated sales under both methods. The choice of method never changes sales, because both use the average rate.' },
      { key: 'Translated sales growth combines local growth with the change in the average rate; the temporal method then makes margins swing because some costs stay at old rates.' }
    ] },

    { id: 'ratios', h: 'Which ratios change and which stay the same', los: [5], blocks: [
      { p: 'An analyst wants to know whether a subsidiary’s ratios in dollars still describe the subsidiary. The answer follows from the rates used. If the top and the bottom of a ratio are multiplied by the same rate, the rate cancels and the ratio is unchanged.' },
      { h3: 'Under the current rate method' },
      { list: [
        '**Pure balance sheet ratios are unchanged.** Assets and liabilities all use the closing rate, so the current ratio, debt to assets and debt to equity match the local ones.',
        '**Pure income statement ratios are unchanged.** Everything uses the average rate, so gross, operating and net margins and interest cover match the local ones.',
        '**Mixed ratios change.** Turnover ratios and returns on assets or equity set an average rate item against a closing rate item.'
      ] },
      { p: 'Debt to equity is safe only because total equity, including the CTA, is net assets at the closing rate. If someone leaves the CTA out of equity, the ratio changes.' },
      { formula: 'Mixed ratio_P = Mixed ratio_L × (Average rate ÷ Closing rate)', name: 'Mixed ratios under the current rate method', vars: [['Mixed ratio_P', 'ratio in the parent’s currency, using closing balances'], ['Mixed ratio_L', 'the same ratio in the local currency']], where: 'It applies when an income item is divided by a closing balance sheet item.' },
      { worked: { title: 'Worked example: Velmora’s mixed ratios', setup: 'The average rate is 0.45 and the closing rate is 0.40.',
        steps: [
          'Scaling factor: `0.45 ÷ 0.40 = 1.125`',
          'Receivables turnover in velds: `2,000 ÷ 300 = 6.67`; in dollars: `900 ÷ 120 = **7.50**`, which is 1.125 times as high',
          'Return on assets in velds: `240 ÷ 1,820 = 13.2%`; in dollars: `108 ÷ 728 = **14.8%**`',
          'Return on equity in velds: `240 ÷ 980 = 24.5%`; in dollars: `108 ÷ 392 = **27.6%**`'
        ],
        answer: 'The veld fell, so the balance sheet shrank by more than the income statement and Velmora looks more efficient in dollars than it really is. A rising currency does the reverse.' } },
      { h3: 'Under the temporal method' },
      { p: 'Here different lines use different rates, so nearly every ratio can change. The exceptions are ratios built only from items at one rate. A quick ratio made of cash, receivables and payables is unchanged, as all three use the closing rate.' },
      { table: { caption: 'Velmora’s ratios three ways (veld falls; closing balances)', head: ['Ratio', 'In velds', 'Current rate', 'Temporal'], rows: [
        ['Current ratio', '3.83', '3.83', '3.92'],
        ['Debt to assets', '33.0%', '33.0%', '29.1%'],
        ['Debt to equity', '61.2%', '61.2%', '49.0%'],
        ['Gross margin', '40.0%', '40.0%', '37.0%'],
        ['Operating margin', '20.0%', '20.0%', '16.4%'],
        ['Net margin', '12.0%', '12.0%', '12.7%'],
        ['Interest cover', '6.67', '6.67', '5.48'],
        ['Receivables turnover', '6.67', '7.50', '7.50'],
        ['Fixed asset turnover', '2.22', '2.50', '2.00'],
        ['Return on assets', '13.2%', '14.8%', '13.9%'],
        ['Return on equity', '24.5%', '27.6%', '23.4%']
      ] } },
      { p: 'You can predict the temporal differences without a calculator. The veld fell, so historical rates are higher than closing and average rates. Inventory and equipment look larger, which raises the current ratio and lowers debt to assets and fixed asset turnover. Cost of goods sold and depreciation look larger, which lowers gross margin, operating margin and interest cover.' },
      { p: 'Net margin is the one that needs a calculation, because the remeasurement gain pushes against the higher costs. Here the gain wins: 12.7% against 12.0%.' },
      { tip: 'To choose which method gives a higher ratio, ask two things: did the local currency rise or fall, and does the line carry a historical rate? With a falling currency, a historical rate makes the item bigger. With a rising currency, it makes it smaller.' },
      { trap: 'Do not say that the current rate method "preserves all ratios". It preserves ratios that stay within one statement. Any ratio that mixes the income statement with the balance sheet is distorted by the gap between the average and closing rates.' },
      { key: 'Current rate method: within-statement ratios are preserved and mixed ratios scale by average over closing; temporal method: assume a ratio changes unless every item in it uses the same rate.' }
    ] },

    { id: 'hyperinflation-ifrs', h: 'Hyperinflation: the problem, and restatement under IFRS', los: [6], blocks: [
      { p: 'When prices in a country double every year, its currency usually collapses at a similar pace. Apply the current rate method there and something absurd happens. Land that cost millions is translated at a tiny closing rate and seems to vanish from the group’s accounts, although it is still there and still worth roughly as much. This is the **disappearing plant problem**.' },
      { def: ['Hyperinflationary economy', 'One in which money loses its value so fast that ordinary accounts mislead. The usual numerical guide under both sets of standards is cumulative inflation of about 100% or more over three years. IFRS also looks at behaviour, such as people keeping their savings or quoting prices in a stable foreign currency.'] },
      { worked: { title: 'Worked example: how much inflation a year is that?', setup: 'Find the steady annual rate that doubles prices in three years.',
        steps: [
          'Solve `(1 + i)^3 = 2`',
          '`i = 2^(1/3) − 1 = **26.0%**` a year'
        ],
        answer: 'Inflation of about 26% a year, kept up for three years, meets the guide. It does not take the thousands of per cent seen in the most famous cases.' } },
      { p: 'IFRS and US GAAP solve the problem in different ways. **IFRS** first restates the local accounts for inflation and then translates everything at the closing rate. **US GAAP** drops the local currency altogether and uses the temporal method with the parent’s currency.' },
      { h3: 'IFRS step by step' },
      { list: [
        '**Monetary items** (cash, receivables, payables, debt) are not restated. They are already stated in end-of-year money.',
        '**Non-monetary items** at cost, and their depreciation, are multiplied by the change in a general price index since they were acquired.',
        '**Contributed capital** is restated from the start of the period, or from the date it was put in if later.',
        '**Income statement items** are multiplied by the change in the index since they were recorded, usually from the average for the year.',
        '**The purchasing power gain or loss** on net monetary items goes to net income.',
        '**Then translate** every figure, including income and equity, at the closing rate.'
      ] },
      { p: 'Our example is **Quillo**, a Halden unit in the invented country of Karvelia, whose currency is the karv (KRV). Quillo starts the year with cash of KRV 500, land of KRV 2,000 bought that day, a loan of KRV 1,500 and capital of KRV 1,000 (thousands). It earns revenue of 1,000 and pays costs of 600, all in cash. The price index is 100 at the start, 160 on average and 200 at the end.' },
      { formula: 'Restated amount = Original amount × (Index_end ÷ Index_date)', name: 'Restating for inflation', vars: [['Index_end', 'price index at the balance sheet date'], ['Index_date', 'price index when the item arose']] },
      { table: { caption: 'Quillo at the end of the year, restated for inflation (KRV thousand)', head: ['Item', 'Before', 'Factor', 'Restated'], rows: [
        ['Cash', '900', 'none', '900'],
        ['Land', '2,000', '`200 ÷ 100`', '4,000'],
        ['**Total assets**', '**2,900**', '', '**4,900**'],
        ['Loan', '1,500', 'none', '1,500'],
        ['Capital', '1,000', '`200 ÷ 100`', '2,000'],
        ['Retained earnings', '400', 'balancing figure', '1,400'],
        ['Revenue', '1,000', '`200 ÷ 160`', '1,250'],
        ['Costs', '(600)', '`200 ÷ 160`', '(750)'],
        ['Purchasing power gain', '0', 'balancing figure', '900'],
        ['**Net income**', '**400**', '', '**1,400**']
      ] } },
      { worked: { title: 'Worked example: proving the purchasing power gain', setup: 'Quillo began with net monetary items of `500 − 1,500 = −1,000`, a net liability, and took in net cash of `1,000 − 600 = 400` during the year.',
        steps: [
          'Gain on owing 1,000 while prices doubled: `1,000 × (200 ÷ 100 − 1) = 1,000`',
          'Loss on the net cash received at average prices and held to year end: `400 × (200 ÷ 160 − 1) = 100`',
          'Net purchasing power gain: `1,000 − 100 = **900**`',
          'Restated net income: `1,250 − 750 + 900 = 1,400`, equal to closing retained earnings, since the opening balance was zero and there were no dividends'
        ],
        answer: 'Inflation wiped out half the real value of the loan. That is a gain for the borrower and it is reported in net income.' } },
      { eg: 'Lend a neighbour the price of a bicycle, and be repaid the same number of notes when that sum buys only a wheel. You lost purchasing power, and your neighbour gained it. Holding cash is like being the lender.' },
      { p: 'Last step: translate everything at the closing rate. Suppose the karv went from $0.20 to $0.10. Land becomes `4,000 × 0.10 = $400`, revenue `1,250 × 0.10 = $125` and net income `1,400 × 0.10 = $140`. The land was worth `2,000 × 0.20 = $400` on the day it was bought, so it has not disappeared.' },
      { trap: 'After restatement under IFRS, the income statement is translated at the closing rate, not the average rate. The amounts have already been lifted to end-of-year money, so the closing rate is the one that matches.' },
      { key: 'IFRS: restate non-monetary items, equity and income for inflation, put the purchasing power gain or loss in net income, then translate everything at the closing rate.' }
    ] },

    { id: 'hyperinflation-usgaap', h: 'Hyperinflation under US GAAP, and how the two answers compare', los: [6], blocks: [
      { p: 'US GAAP does not restate for inflation. It says that a currency losing value so quickly cannot serve as a functional currency. The unit is treated as if its functional currency were the parent’s reporting currency, which means the **temporal method**. Land keeps the dollar rate of the day it was bought, so it cannot disappear, and the remeasurement gain or loss goes to net income.' },
      { worked: { title: 'Worked example: Quillo under US GAAP', setup: 'The karv is worth $0.20 at the start of the year, $0.125 on average and $0.10 at the end.',
        steps: [
          'Balance sheet: cash `900 × 0.10 = $90`, land `2,000 × 0.20 = $400`, loan `1,500 × 0.10 = $150`, capital `1,000 × 0.20 = $200`',
          'Retained earnings: `90 + 400 − 150 − 200 = $140`, so net income is $140',
          'Revenue less costs: `400 × 0.125 = $50`',
          'Remeasurement gain: `140 − 50 = **$90**`',
          'Proof: `−1,000 × (0.10 − 0.20) + 400 × (0.10 − 0.125) = 100 − 10 = $90`'
        ],
        answer: 'Net income is $140, the same as under IFRS, and the $90 remeasurement gain equals the IFRS purchasing power gain of KRV 900 at 0.10.' } },
      { table: { caption: 'Quillo at year end under three treatments ($ thousand)', head: ['Item', 'Current rate, no restatement', 'IFRS: restate, then translate', 'US GAAP: temporal'], rows: [
        ['Cash', '90', '90', '90'],
        ['Land', '200', '400', '400'],
        ['**Total assets**', '**290**', '**490**', '**490**'],
        ['Loan', '150', '150', '150'],
        ['Total equity', '140', '340', '340'],
        ['Net income', '50', '140', '140'],
        ['Adjustment in OCI', '(110)', 'none', 'none']
      ] } },
      { p: 'The first column shows what the special rules prevent: half the land has gone and a loss of $110 sits in OCI. The other two columns agree. That is not luck. In this example the karv lost half its value exactly as prices doubled, and the average rate moved in line with the average index: `0.20 × 100 ÷ 160 = 0.125`. When the exchange rate tracks inflation, adjusting for prices and using historical exchange rates come to the same thing.' },
      { h3: 'When the exchange rate does not follow inflation' },
      { p: 'Now keep prices doubling but let the karv fall only to 0.12, with an average of 0.14. The methods part company.' },
      { worked: { title: 'Worked example: Quillo when the currency falls by less than inflation', setup: 'Restated karv figures are unchanged, since they depend only on the index.',
        steps: [
          'IFRS: land `4,000 × 0.12 = $480`, cash `900 × 0.12 = $108`, loan `1,500 × 0.12 = $180`, so equity is `480 + 108 − 180 = $408`',
          'IFRS net income: `1,400 × 0.12 = **$168**`',
          'US GAAP: land `2,000 × 0.20 = $400`, cash $108, loan $180, so equity is `400 + 108 − 180 = $328`',
          'US GAAP net income: `328 − 200 = **$128**`, made up of `400 × 0.14 = $56` of trading profit and a remeasurement gain of `−1,000 × (0.12 − 0.20) + 400 × (0.12 − 0.14) = $72`',
          'Loan to equity: IFRS `180 ÷ 408 = 44.1%`, US GAAP `180 ÷ 328 = 54.9%`'
        ],
        answer: 'Local prices rose faster than the currency fell, so the IFRS version reports more assets, more income and lower gearing. US GAAP holds the land at its original $400 whatever happens to local prices.' } },
      { p: 'In the IFRS version equity started at $200, net income added $168 and equity ended at $408. The other $40 is the restatement of opening equity by more than the currency fell, `2,000 × 0.12 − 200 = $40`, and it is recorded outside profit. With matched exchange rate and inflation, it was zero.' },
      { h3: 'What an analyst does with this' },
      { list: [
        '**Look at net monetary items first.** Under both approaches, a unit with net monetary liabilities reports a gain in net income, and one with net monetary assets reports a loss.',
        '**Treat those gains as low quality.** They come from inflation, not from trading, and bring in no cash.',
        '**Check which standard is used** before comparing asset turnover, gearing or returns between groups with units in the same country.',
        '**Watch for the status to change.** When an economy enters or leaves the hyperinflationary group, the accounting switches and trends break.'
      ] },
      { trap: 'Under US GAAP a subsidiary in a highly inflationary economy moves to the temporal method even if everything about its business says that the local currency is its functional currency. The inflation test overrides the usual indicators.' },
      { key: 'IFRS restates and translates at closing, US GAAP uses the temporal method; they agree when the currency falls in line with inflation and differ when it does not.' }
    ] },

    { id: 'both-methods', h: 'Groups that use both methods, and comparing companies', los: [3, 5], blocks: [
      { p: 'A large group may own dozens of foreign units. Some have the local currency as functional currency and some have the parent’s. So the same consolidated accounts can hold translation adjustments in equity and remeasurement gains or losses in net income, both at once, and even from units in the same country.' },
      { worked: { title: 'Worked example: two units, one currency, two results', setup: 'A group owns two units in Veldania. Unit A has a veld functional currency and net assets of VEL 800. Unit B has a dollar functional currency and a net monetary liability of VEL 300. The veld falls from 0.50 to 0.40. Ignore other activity.',
        steps: [
          'Unit A, current rate method: `800 × (0.40 − 0.50) = −$80`, recorded in OCI',
          'Unit B, temporal method: `−300 × (0.40 − 0.50) = +$30`, recorded in net income'
        ],
        answer: 'Net income shows a $30 currency gain. A reader who stops there would think that the weaker veld helped the group, when the statement of comprehensive income shows a loss of $80 as well.' } },
      { h3: 'Making companies comparable' },
      { p: 'Two rivals can judge the functional currency of similar units differently. One then reports currency effects in net income and the other keeps them out. The analyst cannot redo the translation from outside, but the disclosures support two simple adjustments.' },
      { list: [
        '**Take currency out of both.** Remove remeasurement and transaction gains and losses from net income to compare trading results.',
        '**Put currency into both.** Add the year’s change in the CTA to the net income of companies that use the current rate method. This gives an all-inclusive profit, close in spirit to clean-surplus accounting, in which every change in equity other than dealings with owners passes through profit.'
      ] },
      { worked: { title: 'Worked example: two rivals on a common footing', setup: 'Ferrant uses the current rate method: net income $120 million, change in CTA −$30 million. Gessen uses the temporal method: net income $95 million, after a remeasurement loss of $15 million. Ignore tax on these items.',
        steps: [
          'As reported: Ferrant $120, Gessen $95, so Ferrant looks well ahead',
          'Currency out of both: Ferrant $120, Gessen `95 + 15 = **$110**`',
          'Currency into both: Ferrant `120 − 30 = **$90**`, Gessen $95'
        ],
        answer: 'Ferrant’s lead shrinks from $25 to $10 million once currency is removed from both, and Gessen moves ahead once it is included in both. Part of the reported gap was only a matter of where currency losses are shown.' } },
      { p: 'Neither adjustment is complete. Gessen’s cost of goods sold and depreciation still carry historical rates and Ferrant’s do not. Yet both adjustments use figures that companies must publish, and they remove the largest distortion.' },
      { h3: 'Where to find the information' },
      { list: [
        '**The accounting policies note** states how foreign operations are translated, and often which units use which functional currency.',
        '**The statement of comprehensive income** shows the translation adjustment for the year.',
        '**The statement of changes in equity** shows the opening and closing balance of the CTA.',
        '**A note or the management discussion** gives the total currency gain or loss in net income. It usually combines transaction and remeasurement items, so the two often cannot be told apart.'
      ] },
      { trap: 'A small currency item in net income does not mean small currency risk. The larger effect may be building up in equity, out of sight of earnings per share.' },
      { key: 'Compare like with like: strip currency items out of every company’s income, or add the change in the CTA to the income of those that keep it in equity.' }
    ] },

    { id: 'effective-tax', h: 'Foreign earnings and the effective tax rate', los: [7], blocks: [
      { p: 'Each country taxes profits at its own rate. A group’s tax bill is therefore a blend, and the blend shifts when profits move between countries even if no tax law changes.' },
      { def: ['Statutory tax rate', 'The rate set by law in one country, applied to taxable profit there.'] },
      { def: ['Effective tax rate', 'Tax expense in the income statement divided by profit before tax. For a group, it reflects the mix of countries where profit is earned.'] },
      { formula: 'ETR = Tax expense ÷ Profit before tax', name: 'Effective tax rate', vars: [['ETR', 'effective tax rate']] },
      { worked: { title: 'Worked example: the mix moves the rate', setup: 'Halden earns profit before tax of $1,000 thousand. In the first year $600 is earned at home (taxed at 25%), $300 in a low-tax country (12%) and $100 in a high-tax country (32%). In the second year the total is the same, but the low-tax country earns $200 and the high-tax country $200.',
        steps: [
          'First-year tax: `600 × 0.25 + 300 × 0.12 + 100 × 0.32 = 150 + 36 + 32 = $218`',
          'First-year rate: `218 ÷ 1,000 = **21.8%**`',
          'Second-year tax: `600 × 0.25 + 200 × 0.12 + 200 × 0.32 = 150 + 24 + 64 = $238`',
          'Second-year rate: `238 ÷ 1,000 = **23.8%**`'
        ],
        answer: 'Net income falls by $20 thousand with no change in total pre-tax profit or in any tax law. The cause is where the profit was earned.' } },
      { h3: 'Reading the tax reconciliation' },
      { p: 'Companies publish a note that walks from the tax expected at a statutory rate to the tax charged. Usually the starting point is the parent’s home rate, and one line shows the effect of foreign rates. IFRS also lets a group start from a weighted average of the rates in its countries, in which case the country mix is already in the starting point.' },
      { table: { caption: 'Halden’s tax reconciliation ($ thousand)', head: ['Line', 'First year', 'Second year'], rows: [
        ['Tax at the home rate of 25%', '250', '250'],
        ['Effect of the low-tax country', '(39)', '(26)'],
        ['Effect of the high-tax country', '7', '14'],
        ['**Tax expense**', '**218**', '**238**'],
        ['**Effective rate**', '**21.8%**', '**23.8%**']
      ] } },
      { p: 'Each foreign line is profit in that country times the gap between its rate and the home rate. In the first year the low-tax country gives `300 × (0.12 − 0.25) = −39` and the high-tax country gives `100 × (0.32 − 0.25) = +7`. A negative line for foreign rates tells you that on average the group’s foreign profits are taxed more lightly than at home.' },
      { h3: 'Other reasons that a multinational’s rate moves' },
      { list: [
        '**Transfer prices.** The prices at which group units sell to each other decide which country’s unit earns the profit. Tax authorities check that they match what unrelated parties would charge.',
        '**Tax on bringing profits home.** Dividends from a subsidiary may bear withholding tax or home country tax, sometimes softened by exemptions or credits.',
        '**Holidays and rate changes.** A temporary tax break can end, and a new law can revalue deferred tax balances in a single year.',
        '**Minimum tax rules.** Many countries have agreed a minimum rate of 15% on large multinationals’ profits in each country. Where it applies, it limits the benefit of low-tax locations.',
        '**Losses.** Losses in a country where no tax benefit can be recognised raise the group’s rate, because the loss lowers profit but not tax.'
      ] },
      { h3: 'A link back to the translation method' },
      { p: 'Remeasurement gains and losses are in net income but are often not taxed, so they too shift the rate. For Velmora, tax was VEL 100 on profit of VEL 340, or 29.4%. Under the current rate method the rate is the same, `45 ÷ 153 = 29.4%`. Under the temporal method pre-tax profit includes the untaxed gain of 38.6, so it is `45 ÷ (114.6 + 45) = 28.2%`.' },
      { tip: 'When you forecast tax, ask what share of future profit growth will come from low-tax and high-tax countries. Applying last year’s effective rate to a business whose growth is all in high-tax countries understates tax.' },
      { trap: 'A change in effective tax rate is not evidence of better or worse tax management on its own. Check the reconciliation for a change in country mix or a one-off item first.' },
      { key: 'A multinational’s effective tax rate is a profit-weighted blend of country rates, so a change in the mix of profits moves it even when no law changes.' }
    ] },

    { id: 'sales-growth', h: 'Splitting sales growth: volume, price, acquisitions and currency', los: [2, 8], blocks: [
      { p: 'Reported sales growth is a headline that mixes four things of very different quality. Before you forecast from it, take it apart.' },
      { list: [
        '**Volume and mix:** more units sold, or a shift towards dearer products. This is usually the most sustainable, since it reflects demand.',
        '**Price:** higher prices for the same goods. It lasts only as long as customers accept it and rivals follow, and in a high-inflation country it may be no real growth at all.',
        '**Acquisitions and disposals:** sales bought or sold with a business. This adds to the total once and then drops out of the growth rate.',
        '**Currency:** the effect of translating at a different average rate. It is outside management’s control and is not a growth trend that you can extend.'
      ] },
      { def: ['Organic sales growth', 'Growth from volume, mix and price in businesses owned in both periods, leaving out acquisitions, disposals and currency effects.'] },
      { worked: { title: 'Worked example: Velmora’s second-year sales', setup: 'Sales rose from VEL 2,000 to VEL 2,400. Units sold rose 5%. The average rate went from 0.45 to 0.44. Inflation in Veldania was about 14%.',
        steps: [
          'Reported: `2,000 × 0.45 = $900` to `2,400 × 0.44 = $1,056`, growth of `1,056 ÷ 900 − 1 = **17.33%**`',
          'Local growth: `2,400 ÷ 2,000 − 1 = 20.00%`',
          'Constant currency sales, this year’s velds at last year’s rate: `2,400 × 0.45 = $1,080`',
          'Currency effect: `1,056 − 1,080 = −$24`, or `−24 ÷ 900 = −2.67%` of last year’s sales',
          'Price effect inside local growth: `1.20 ÷ 1.05 − 1 = **14.29%**`',
          'Real price change: `1.1429 ÷ 1.14 − 1 = 0.25%`'
        ],
        answer: 'Local growth of 20% sounds strong, but only the 5% volume gain is real. Prices simply kept up with inflation. If inflation cools, so will growth.' } },
      { def: ['Constant currency growth', 'Growth measured with the same exchange rates in both periods, most often last year’s average rates. Companies publish it by choice, it is not defined by accounting standards, and methods differ.'] },
      { h3: 'Doing it for a whole group' },
      { p: 'Many companies publish a table by region like the next one. The percentages are based on last year’s sales in dollars, so the pieces can be added up.' },
      { table: { caption: 'Halden group: sources of sales growth (percentage of last year’s sales)', head: ['Region', 'Last year ($m)', 'Volume', 'Price', 'Acquired', 'Currency', 'Reported', 'This year ($m)'], rows: [
        ['United States', '600', '1%', '3%', '0%', '0%', '4%', '624'],
        ['Europe', '250', '−2%', '2%', '6%', '8%', '14%', '285'],
        ['Emerging markets', '150', '3%', '12%', '0%', '−9%', '6%', '159'],
        ['**Group**', '**1,000**', '**0.55%**', '**4.10%**', '**1.50%**', '**0.65%**', '**6.80%**', '**1,068**']
      ] } },
      { worked: { title: 'Worked example: building the group row', setup: 'Turn each percentage into dollars using last year’s sales, add up, and divide by 1,000.',
        steps: [
          'Volume: `600 × 0.01 − 250 × 0.02 + 150 × 0.03 = 6 − 5 + 4.5 = $5.5m`, or 0.55%',
          'Price: `600 × 0.03 + 250 × 0.02 + 150 × 0.12 = 18 + 5 + 18 = $41m`, or 4.10%',
          'Acquired: `250 × 0.06 = $15m`, or 1.50%',
          'Currency: `250 × 0.08 − 150 × 0.09 = 20 − 13.5 = $6.5m`, or 0.65%',
          'Reported: `5.5 + 41 + 15 + 6.5 = $68m`, or 6.80%; organic: `0.55% + 4.10% = **4.65%**`'
        ],
        answer: 'Organic growth is 4.65%, and nearly all of it is price. Volume is barely growing.' } },
      { fig: { type: 'bars', title: 'What is behind the group’s 6.80% sales growth', unit: '%', dp: 2, items: [['Volume', 0.55, 'most sustainable'], ['Price', 4.1, 'depends on customers and inflation'], ['Acquisitions', 1.5, 'drops out after a year'], ['Currency', 0.65, 'no trend to extend']] } },
      { p: 'Look at Europe. It has the best reported growth, 14%, yet organic growth is zero and volume is falling. All of its growth came from a purchase and a stronger euro. Emerging markets have the weakest currency and the best volume. A reader of the reported column alone would rank the regions wrongly.' },
      { p: 'For a forecast, start from organic growth by region and ask how much of the price part can last. Add acquisitions only when a deal is known, and add currency only as a separate, clearly stated assumption.' },
      { trap: 'Do not dismiss the currency effect altogether. The dollars are real, and they pay real dividends. The point is that a currency gain this year gives no reason to expect another next year.' },
      { key: 'Organic growth is volume, mix and price; acquisitions and currency lift reported sales without improving the underlying growth rate.' }
    ] },

    { id: 'currency-risk', h: 'Judging currency risk from geography, costs and disclosures', los: [2, 9], blocks: [
      { p: 'The final step is to look forward. Given where a company sells, produces and borrows, what would a currency move do to its results? Start with a map of sales and costs by currency. The segment note and the management discussion usually give at least sales by region.' },
      { h3: 'Sales exposure is not profit exposure' },
      { p: 'What matters for profit is the **net** amount in each currency: revenue less costs. When both are in the same foreign currency, a currency move scales profit up or down in proportion. When revenue is foreign and costs are at home, the whole change in revenue falls on profit.' },
      { worked: { title: 'Worked example: same sales, very different risk', setup: 'Two units each have sales of €300 million at $1.10 per euro. Unit A has costs of €250 million. Unit B has costs of $275 million. The euro falls 10%, to $0.99.',
        steps: [
          'Before, unit A: `(300 − 250) × 1.10 = $55m`. Before, unit B: `300 × 1.10 − 275 = $55m`',
          'Sales after, both units: `300 × 0.99 = $297m`, down 10% from $330m',
          'After, unit A: `(300 − 250) × 0.99 = $49.5m`, a fall of **10%**',
          'After, unit B: `297 − 275 = $22m`, a fall of `22 ÷ 55 − 1 = **−60%**`'
        ],
        answer: 'Producing where you sell is a natural hedge. The exporter with home costs has six times the profit sensitivity on the same sales.' } },
      { eg: 'If your pay and your rent are in the same foreign currency, a fall in it shrinks what you can send home, but you still pay the rent. If your pay is foreign and your rent is at home, a fall can leave you unable to pay it.' },
      { h3: 'What companies disclose' },
      { list: [
        '**Narrative.** Which currencies matter most, and how last year’s moves affected sales and profit.',
        '**Transaction and translation amounts.** Gains and losses in net income, and the change in the CTA.',
        '**Hedging.** The size and purpose of forwards, options and foreign currency debt, and whether hedge accounting is used.',
        '**Sensitivity.** The effect on profit or on the value of financial instruments of a stated move in exchange rates, such as 10%. IFRS requires a sensitivity analysis for market risk on financial instruments. Companies registered with the US regulator give market risk information as a table, a sensitivity analysis or a value at risk figure.'
      ] },
      { worked: { title: 'Worked example: a sensitivity table for Halden', setup: 'Halden’s operating profit is $200 million: $120 million from the United States, $55 million from Europe and $25 million from Veldania. European costs are in euros and Veldanian costs are in velds. Each currency falls 10% against the dollar.',
        steps: [
          'Euro alone: `55 × (−0.10) = −$5.5m`, or `−5.5 ÷ 200 = −2.75%` of operating profit',
          'Veld alone: `25 × (−0.10) = −$2.5m`, or `−2.5 ÷ 200 = −1.25%`',
          'Both together: `−5.5 − 2.5 = −$8.0m`, or `−8.0 ÷ 200 = **−4.0%**`'
        ],
        answer: 'A tenth off both currencies costs Halden 4% of operating profit if volumes and prices do not react. If European costs were in dollars, the euro line would be far larger.' } },
      { table: { caption: 'Reading a sensitivity disclosure with care', head: ['Question', 'Why it matters'], rows: [
        ['What is measured: sales, profit or instrument values?', 'A figure for financial instruments leaves out future sales'],
        ['Is it before or after hedges?', 'Hedges expire, and the exposure then returns'],
        ['Do all currencies move together?', 'Opposite moves may offset, and a crisis may not be a 10% move'],
        ['Which way is the 10% taken?', 'The two versions give slightly different numbers'],
        ['Do volumes and prices stay fixed?', 'In practice customers and rivals respond']
      ] } },
      { p: 'The fourth point is easy to miss. If the euro falls 10% from $1.10, it goes to $0.99. If the dollar strengthens 10%, a dollar buys 10% more euros, and the euro goes to `1.10 ÷ 1.10 = $1.00`, a fall of 9.1%. Use the version that the question states.' },
      { h3: 'Building currency into a forecast' },
      { worked: { title: 'Worked example: Velmora’s third-year sales', setup: 'Velmora’s translated sales were $1,056 thousand. You expect local sales to grow 12% and the average value of the veld to fall 15%.',
        steps: [
          'Combined growth factor: `1.12 × (1 − 0.15) = 0.952`',
          'Forecast sales: `1,056 × 0.952 = **$1,005.3**` thousand',
          'Growth in dollars: `0.952 − 1 = **−4.8%**`'
        ],
        answer: 'Double-digit local growth turns into a fall in dollars. Adding `12% − 15% = −3%` would understate it, because the two changes multiply.' } },
      { p: 'Then ask what the parent can do about it. Large companies hedge known transactions for a year or two, but few hedge the translation of many years of foreign profit. So a lasting currency change reaches earnings in the end, and hedging mainly buys time to adjust prices and costs.' },
      { trap: 'A high share of foreign sales does not by itself mean high currency risk in profit. Match sales with costs and debt in each currency before you decide.' },
      { key: 'Exposure to a currency is net revenue in that currency, not sales; use geography, cost location, hedges and stated sensitivities together to judge the effect on profit.' }
    ] }
  ],
  recap: [
    'The local currency is where the unit is, the functional currency is the one of its main economic environment, and the presentation currency is the one the reader sees.',
    'A foreign currency deal is recorded at its own date’s spot rate; open receivables and payables are restated at the closing rate, and the change goes to profit, on a line that the company chooses.',
    'Importers owing a foreign currency lose when it strengthens; exporters owed a foreign currency gain.',
    'If the functional currency is the local currency, use the current rate method; if it is the parent’s presentation currency, use the temporal method.',
    'Current rate method: assets and liabilities at closing, income at average, share capital at historical, and the balancing figure (the CTA) in equity.',
    'Temporal method: monetary items at closing, cost-based non-monetary items and their expenses at historical, and the remeasurement gain or loss in net income.',
    'Exposure is net assets under the current rate method and net monetary items under the temporal method, so the same currency move can give a loss under one and a gain under the other.',
    'Dollar retained earnings and the CTA are carried forward from last year; the CTA moves to net income only when the unit is sold.',
    'The current rate method keeps ratios that stay within one statement; ratios that mix the two statements scale by average rate over closing rate. The temporal method can change almost any ratio.',
    'In hyperinflation, IFRS restates the accounts for the price index and translates at closing; US GAAP uses the temporal method. They agree when the currency falls in line with inflation.',
    'To compare companies, take currency items out of net income for all of them, or add the change in the CTA to those that keep it in equity.',
    'The effective tax rate of a multinational depends on where profits are earned, and the tax reconciliation shows how much.',
    'Organic growth (volume, mix and price) is the base for a forecast; growth from acquisitions and currency is not a trend.',
    'Currency risk to profit depends on net revenue in each currency, so production where you sell is a natural hedge.'
  ],
  formulas: [
    ['Exposure, current rate method', 'Exposure_CR = Total assets − Total liabilities'],
    ['Exposure, temporal method', 'Exposure_T = Monetary assets − Monetary liabilities'],
    ['Translated sales', 'Sales_P = Sales_L × Average rate'],
    ['Growth in translated sales', '1 + g_P = (1 + g_L) × (1 + g_FX)'],
    ['Mixed ratios, current rate method', 'Mixed ratio_P = Mixed ratio_L × (Average rate ÷ Closing rate)'],
    ['Restating for inflation', 'Restated amount = Original amount × (Index_end ÷ Index_date)'],
    ['Effective tax rate', 'ETR = Tax expense ÷ Profit before tax']
  ],
  glossary: [
    ['Local currency', 'The currency of the country where a unit is located.'],
    ['Functional currency', 'The currency of the primary economic environment in which a unit operates.'],
    ['Presentation currency', 'The currency in which financial statements are shown; called the reporting currency under US GAAP.'],
    ['Transaction exposure', 'The risk that the exchange rate moves between the date of a foreign currency deal and the date it is settled.'],
    ['Current rate method', 'Translation of all assets and liabilities at the closing rate and of income at the average rate, with the adjustment in equity.'],
    ['Temporal method', 'Remeasurement of monetary items at the closing rate and cost-based items at historical rates, with the gain or loss in net income.'],
    ['Closing rate', 'The spot exchange rate on the balance sheet date, also called the current rate.'],
    ['Historical rate', 'The spot exchange rate on the date when an item first arose.'],
    ['Monetary item', 'Cash, or an amount to be received or paid in a fixed number of currency units.'],
    ['Cumulative translation adjustment', 'The running total in equity of gains and losses from translating net assets under the current rate method.'],
    ['Remeasurement gain or loss', 'The currency gain or loss in net income that arises under the temporal method.'],
    ['Balance sheet exposure', 'The net amount of items translated at the closing rate, and so exposed to currency moves.'],
    ['Net investment hedge', 'A hedge of a parent’s stake in a foreign unit, whose gain or loss goes to OCI when the accounting tests are met.'],
    ['Hyperinflationary economy', 'An economy where money loses value very fast; the usual guide is about 100% cumulative inflation in three years.'],
    ['Purchasing power gain or loss', 'The gain from owing, or the loss from holding, monetary items while prices rise.'],
    ['Effective tax rate', 'Tax expense divided by profit before tax.'],
    ['Organic growth', 'Sales growth from volume, mix and price, leaving out acquisitions, disposals and currency.'],
    ['Constant currency growth', 'Growth measured with the same exchange rates in both periods.'],
    ['Natural hedge', 'Matching revenue with costs or debt in the same currency so that currency moves partly cancel.']
  ],
  checks: [
    ['400000*1.08', '432,000'], ['400000*1.11', '444,000'], ['400000*(1.11-1.08)', '12,000'],
    ['500000*1.10', '550,000'], ['500000*1.14', '570,000'], ['500000*1.12', '560,000'], ['500000*(1.14-1.10)', '20,000'], ['500000*(1.14-1.12)', '10,000'],
    ['(10000-9200-150)/10000*100', '6.5%'], ['(10000-9200)/10000*100', '8.0%'],
    ['1000*0.46*1.14', '524.40'],
    ['200+300+1000', '1,500'], ['100+600+800', '1,500'], ['220+300+400+900', '1,820'], ['240+600+800+180', '1,820'],
    ['2000-1200-300-100-60', '340'], ['1200+400-300', '1,300'], ['(0.4/0.5-1)*100', '−20%'],
    ['2000*0.45', '900.0'], ['1200*0.45', '540.0'], ['300*0.45', '135.0'], ['100*0.45', '45.0'], ['60*0.45', '27.0'], ['340*0.45', '153.0'], ['240*0.45', '108.0'],
    ['60*0.41', '24.6'], ['240*0.45-60*0.41', '83.4'], ['1820*0.4', '728.0'], ['220*0.4', '88.0'], ['300*0.4', '120.0'], ['400*0.4', '160.0'], ['900*0.4', '360.0'], ['240*0.4', '96.0'], ['600*0.4', '240.0'],
    ['980*0.4', '392.0'], ['400+83.4', '483.4'], ['980*0.4-800*0.5-(240*0.45-60*0.41)', '−91.4'], ['800*(0.4-0.5)', '−80.0'], ['240*(0.45-0.4)', '12.0'], ['-60*(0.4-0.41)', '0.6'], ['800*(0.4-0.5)+240*(0.4-0.45)-60*(0.4-0.41)', '−91.4'],
    ['400*0.42', '168.0'], ['900*0.5', '450.0'], ['(220+300)*0.4+400*0.42+900*0.5', '826.0'], ['(220+300-240-600)*0.4+400*0.42+900*0.5-800*0.5', '90.0'], ['90+24.6', '114.6'],
    ['300*0.5+1300*0.45-400*0.42', '567.0'], ['1300*0.45', '585.0'], ['900-567-135-50-27-45', '76.0'], ['114.6-76', '38.6'], ['200-100-600', '−500'], ['2000-1300-300-60-100', '240'], ['220+300-240-600', '−320'], ['-500*(0.4-0.5)+240*(0.4-0.45)-60*(0.4-0.41)', '38.6'],
    ['(240+600)*0.4', '336.0'], ['826-336', '490.0'], ['400*0.42-400*0.40', '8'], ['900*0.5-900*0.4', '90'], ['490-392', '98.0'],
    ['980+300-100', '1,180'], ['1180*0.46', '542.8'], ['300*0.44', '132.0'], ['100*0.45', '45.0'], ['83.4+132-45', '170.4'], ['1180*0.46-400-170.4', '−27.6'], ['980*0.06+300*0.02-100*0.01', '63.8'], ['980*0.06', '58.8'],
    ['600-542.8', '57.2'], ['600-542.8-27.6', '29.6'], ['240+100-300-100+140', '80'], ['200*0.5', '100.0'], ['80*0.45', '36.0'], ['-(200*(0.4-0.5)+80*(0.4-0.45)-60*(0.4-0.41))', '23.4'],
    ['250/0.45', '555.56'], ['1500+250/0.45', '2,055.56'], ['((1500+250/0.45)/2000-1)*100', '2.78%'], ['1500*0.45', '675'], ['1500*0.45+250', '925'], ['((1500*0.45+250)/1000-1)*100', '−7.5%'],
    ['2000*0.55', '1,100.0'], ['1200*0.55', '660.0'], ['300*0.5+1300*0.55-400*0.58', '633.0'], ['400*0.55', '220.0'], ['400*0.45', '180.0'], ['900-567-135-50', '148.0'], ['1100-633-300*0.55-50', '252.0'], ['240*0.55', '132.0'],
    ['(220+300-240-600)*0.6+400*0.58+900*0.5-400', '90.0'], ['90+60*0.59', '125.4'], ['-(-500*(0.6-0.5)+240*(0.6-0.55)-60*(0.6-0.59))', '38.6'], ['800*(0.6-0.5)+240*(0.6-0.55)-60*(0.6-0.59)', '91.4'], ['1820*0.6', '1,092.0'], ['520*0.6+400*0.58+450', '994.0'], ['980*0.6', '588.0'],
    ['0.45/0.40', '1.125'], ['920/240', '3.83'], ['376/96', '3.92'], ['600/1820*100', '33.0%'], ['240/826*100', '29.1%'], ['600/980*100', '61.2%'], ['240/490*100', '49.0%'], ['800/2000*100', '40.0%'], ['333/900*100', '37.0%'], ['400/2000*100', '20.0%'], ['148/900*100', '16.4%'], ['240/2000*100', '12.0%'], ['114.6/900*100', '12.7%'], ['400/60', '6.67'], ['148/27', '5.48'], ['2000/300', '6.67'], ['900/120', '7.50'], ['2000/900', '2.22'], ['900/360', '2.50'], ['900/450', '2.00'], ['240/1820*100', '13.2%'], ['108/728*100', '14.8%'], ['114.6/826*100', '13.9%'], ['240/980*100', '24.5%'], ['108/392*100', '27.6%'], ['114.6/490*100', '23.4%'],
    ['(Math.pow(2,1/3)-1)*100', '26.0%'], ['2000*200/100', '4,000'], ['900+4000', '4,900'], ['4900-1500-2000', '1,400'], ['1000*200/160', '1,250'], ['600*200/160', '750'], ['1400-1250+750', '900'], ['1000*(200/100-1)-400*(200/160-1)', '900'], ['4000*0.1', '400'], ['1250*0.1', '125'], ['1400*0.1', '140'],
    ['900*0.1+2000*0.2-1500*0.1-1000*0.2', '140'], ['400*0.125', '50'], ['-1000*(0.1-0.2)+400*(0.1-0.125)', '90'], ['2900*0.1', '290'], ['490-150', '340'], ['-(1000*(0.1-0.2)+400*(0.1-0.125))', '110'], ['0.2*100/160', '0.125'],
    ['4000*0.12', '480'], ['900*0.12', '108'], ['1500*0.12', '180'], ['480+108-180', '408'], ['1400*0.12', '168'], ['400+108-180', '328'], ['328-200', '128'], ['400*0.14', '56'], ['-1000*(0.12-0.2)+400*(0.12-0.14)', '72'], ['180/408*100', '44.1%'], ['180/328*100', '54.9%'], ['408-200-168', '40'],
    ['800*(0.4-0.5)', '−80'], ['-300*(0.4-0.5)', '30'], ['95+15', '110'], ['120-30', '90'],
    ['600*0.25+300*0.12+100*0.32', '218'], ['600*0.25+200*0.12+200*0.32', '238'], ['218/10', '21.8%'], ['238/10', '23.8%'], ['300*(0.12-0.25)', '−39'], ['100*(0.32-0.25)', '7'], ['200*(0.25-0.12)', '26'], ['200*(0.32-0.25)', '14'], ['100/340*100', '29.4%'], ['45/153*100', '29.4%'], ['45/(114.6+45)*100', '28.2%'],
    ['2400*0.44', '1,056'], ['(2400*0.44/900-1)*100', '17.33%'], ['2400*0.45', '1,080'], ['1056-1080', '−24'], ['-24/900*100', '−2.67%'], ['(1.2/1.05-1)*100', '14.29%'], ['(1.2/1.05/1.14-1)*100', '0.25%'],
    ['(600*0.01-250*0.02+150*0.03)/10', '0.55%'], ['(600*0.03+250*0.02+150*0.12)/10', '4.10%'], ['250*0.06/10', '1.50%'], ['(250*0.08-150*0.09)/10', '0.65%'], ['(624+285+159-1000)/10', '6.80%'], ['600*1.04+250*1.14+150*1.06', '1,068'], ['0.55+4.1', '4.65%'],
    ['50*1.1', '55'], ['300*0.99', '297'], ['50*0.99', '49.5'], ['300*0.99-275', '22'], ['(22/55-1)*100', '−60%'], ['-5.5/200*100', '−2.75%'], ['-2.5/200*100', '−1.25%'], ['-8/200*100', '−4.0%'], ['(1-1/1.1)*100', '9.1%'], ['1.12*0.85', '0.952'], ['2400*0.44*1.12*0.85', '1,005.3'], ['(1.12*0.85-1)*100', '−4.8%']
  ]
});
