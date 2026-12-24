/* Level I Financial Statement Analysis, Learning Module 6: Analysis of Inventories.
   Original teaching text written for this site. */
LESSON('r1-fsa-06', {
  minutes: 95,
  why: 'For any company that makes or sells goods, one accounting choice decides both the biggest cost on the income statement and one of the biggest assets on the balance sheet: how it puts a price on the goods in its warehouse. Two identical shops can report different profits, tax bills and ratios only because they chose different rules. This chapter teaches those rules on one simple stock record, shows what rising and falling prices do to each of them, explains when stock must be written down, and ends with how an analyst reads the notes and ratios to judge what is really going on.',
  before: ['r1-fsa-02', 'r1-fsa-03'],
  outcomes: [
    'Describe how inventory is carried at the lower of cost and net realisable value, and what write-downs and reversals do to the financial statements and ratios',
    'Calculate and explain how rising and falling inventory costs change the financial statements and ratios of companies that use different inventory valuation methods',
    'Describe how inventories are presented and disclosed, and explain what an analyst should look for in those disclosures and in other sources of information'
  ],
  sections: [
    { id: 'cost-split', h: 'The one sum behind the whole chapter', los: [1], blocks: [
      { p: 'Picture a bicycle shop. During the year it buys bikes, and by the year end some have been sold and some are still on the shop floor. The money spent on all those bikes has to go somewhere in the accounts. The cost of the bikes that were sold becomes an expense. The cost of the bikes still on the floor stays as an asset.' },
      { def: ['Inventory', 'Goods a company holds to sell, goods it is part-way through making, and the materials it will use to make them. It is normally a current asset, because it should turn into cash within the business’s normal operating cycle.'] },
      { def: ['Cost of goods sold (COGS)', 'The cost of the goods that were sold in the period, shown as an expense. Many IFRS companies call it cost of sales. Revenue minus COGS is gross profit.'] },
      { p: 'Everything available for sale in the year came from two places: stock left over from last year, and stock bought or made this year. Every unit then ends in one of two places: sold, or still there. So the total cost is split in two, and the two parts must add back to the total.' },
      { formula: 'Opening inventory + Purchases = COGS + Closing inventory', name: 'The inventory equation', where: 'Rearranged: `COGS = Opening inventory + Purchases − Closing inventory`. The left side is called the cost of goods available for sale. For a manufacturer, read "purchases" as the cost of goods manufactured in the year.' },
      { eg: 'Start the month with $30 of coffee in the cupboard, buy $80 more, and finish with $25 left. You must have drunk `30 + 80 − 25 = 85` dollars’ worth. You never had to count the cups.' },
      { fig: { type: 'flow', title: 'Where the cost of goods goes', steps: [['Opening stock plus purchases', 'Cost of goods available for sale'], ['Split by a valuation method', 'FIFO, weighted average, LIFO or specific identification'], ['Sold: COGS', 'Expense on the income statement now'], ['Unsold: closing inventory', 'Asset now, expense in a later year']] } },
      { p: 'This sum explains why inventory matters so much. **Each extra dollar left in closing inventory is a dollar less in COGS and so a dollar more of pre-tax profit this year.** An error, an honest estimate or a deliberate choice in the closing figure goes straight to profit.' },
      { worked: { title: 'Worked example: what a miscount does over two years', setup: 'A shop has opening inventory of $10,000 and buys $60,000 of goods in each of two years. True closing inventory is $12,000 at the end of Year 1 and $12,000 at the end of Year 2. By mistake it counts $15,000 at the end of Year 1.',
        steps: [
          'Year 1, true COGS: `10,000 + 60,000 − 12,000 = 58,000`',
          'Year 1, reported COGS: `10,000 + 60,000 − 15,000 = 55,000`, so COGS is $3,000 too low and pre-tax profit $3,000 too high',
          'Year 2, true COGS: `12,000 + 60,000 − 12,000 = 60,000`',
          'Year 2, reported COGS: the wrong 15,000 is now the opening figure, so `15,000 + 60,000 − 12,000 = 63,000`, which is $3,000 too high'
        ],
        answer: 'The error reverses by itself: profit is overstated by $3,000 in Year 1 and understated by $3,000 in Year 2. Closing inventory in one year is opening inventory in the next, so inventory choices mostly move profit between years. They do not create it.' } },
      { trap: 'Closing inventory and profit move in the same direction; COGS moves the other way. Exam options often swap these. If closing inventory is overstated, COGS is understated and profit is overstated.' },
      { key: 'Cost of goods available for sale is split between COGS and closing inventory; whatever does not go to one must go to the other.' }
    ] },

    { id: 'what-costs', h: 'What counts as the cost of inventory', los: [0, 1], blocks: [
      { p: 'Before splitting the cost, we need to know what belongs in it. The principle is the same under IFRS (the standards used in most countries) and US GAAP (the standards used by US companies). Inventory cost includes **all the costs needed to bring the goods to their present place and condition**. Costs that do not do that are expensed at once.' },
      { table: { caption: 'Into inventory, or straight to expense', head: ['Part of inventory cost', 'Expensed when incurred'], rows: [
        ['Purchase price, less trade discounts and rebates', 'Abnormal waste of materials, labour or overheads'],
        ['Import duties and taxes that cannot be reclaimed', 'Storage of finished goods waiting to be sold'],
        ['Freight, insurance and handling on the way in', 'Selling and distribution costs, such as delivery to customers'],
        ['Direct labour and variable production overheads', 'General administrative costs'],
        ['A fair share of fixed production overheads', 'Fixed overheads not absorbed because output was unusually low']
      ] } },
      { p: 'Two words need care. **Normal** waste, such as the offcuts you always get when cutting cloth, is part of cost. **Abnormal** waste, such as a batch ruined by a flood, is not. Storage is expensed unless it is a necessary stage of production: cheese that must mature for a year is still being made while it sits in the cellar.' },
      { eg: 'You buy a second-hand table online to resell. The price, the van that brings it home and the varnish you put on it are its cost. The advert you place to sell it, and the delivery to the buyer, are selling costs.' },
      { def: ['Capitalise', 'To record a cost as an asset now and let it become an expense later. A capitalised inventory cost becomes an expense only when the goods are sold (or written down).'] },
      { h3: 'Fixed production overheads and normal capacity' },
      { p: 'Rent and supervisors’ pay in a factory do not change with output. They are shared out over the units the factory makes at its **normal capacity**, the output expected on average over several periods. If output falls well below normal, the cost per unit is not pushed up. The part not shared out is an expense of the period.' },
      { worked: { title: 'Worked example: sharing out factory overhead', setup: 'A frame maker has fixed production overheads of $60,000 a year and normal capacity of 10,000 frames. This year it makes and sells only 8,000.',
        steps: [
          'Overhead rate at normal capacity: `60,000 ÷ 10,000 = 6` dollars a frame',
          'Overhead included in the cost of frames made: `8,000 × 6 = 48,000`',
          'Overhead not absorbed, expensed at once: `60,000 − 48,000 = 12,000`',
          'Now suppose it had made 10,000 frames and still sold 8,000. All $60,000 is absorbed, but only `8,000 × 6 = 48,000` reaches COGS. The other $12,000 sits in the cost of the 2,000 unsold frames.'
        ],
        answer: 'Making 2,000 extra frames that nobody bought lifts this year’s pre-tax profit by $12,000, because that slice of fixed cost is parked in inventory. This is a reason to be wary when profit rises and unsold finished goods pile up at the same time.' } },
      { p: 'Putting a cost into inventory when it should have been expensed makes this year look better: higher inventory, lower expenses, higher profit. It comes back as higher COGS later. That is the pattern to look for when a company is more generous than its peers about what it capitalises.' },
      { trap: 'Freight in (from the supplier to you) is inventory cost. Freight out (from you to the customer) is a selling expense. The words differ by one syllable and so do the answers.' },
      { key: 'Cost means everything normally needed to get the goods where they are and as they are; abnormal waste, storage of finished goods, administration and selling costs are expensed.' }
    ] },

    { id: 'four-methods', h: 'Four ways to value the same stock', los: [1], blocks: [
      { p: 'If every bike cost the same, splitting the total would be trivial. The difficulty starts when the price paid changes during the year. Then you must decide which costs belong to the bikes sold and which to the bikes left. That decision is the **inventory valuation method**, also called the cost formula (IFRS) or cost flow assumption (US GAAP).' },
      { p: 'We use one invented company all the way through. **Brindle Cycles** opens on 1 January and sells one model of bike for $400. This is its stock record for Year 1, a year of rising costs.' },
      { table: { caption: 'Brindle Cycles: stock record, Year 1', head: ['Date', 'Bought', 'Unit cost', 'Total cost', 'Sold'], rows: [
        ['5 Feb', '100', '$200', '$20,000', ''],
        ['10 Apr', '', '', '', '70'],
        ['15 Jun', '120', '$220', '$26,400', ''],
        ['20 Aug', '', '', '', '90'],
        ['12 Oct', '80', '$245', '$19,600', ''],
        ['5 Dec', '', '', '', '60'],
        ['**Year**', '**300**', '', '**$66,000**', '**220**']
      ] } },
      { p: 'So 300 bikes cost $66,000 in total, 220 were sold and `300 − 220 = 80` remain. Every method below only divides that $66,000. In this section we apply each method once, at the end of the year (the periodic system). The next section shows what changes when the record is updated at every sale.' },
      { h3: 'First-in, first-out (FIFO)' },
      { p: '**FIFO** assumes the oldest units are sold first. The units left are the newest ones, so closing inventory is priced at the most recent costs.' },
      { eg: 'A shopkeeper pushes the older milk to the front of the shelf. The milk still there at closing time is from the latest delivery.' },
      { worked: { title: 'FIFO for Brindle', setup: 'Sold: 220 bikes, taken from the oldest purchases. Left: 80, the newest.',
        steps: [
          'COGS: the 100 from February and the next 120 from June make 220',
          '`100 × 200 + 120 × 220 = 20,000 + 26,400 = **46,400**`',
          'Closing inventory: the 80 from October, `80 × 245 = **19,600**`',
          'Check: `46,400 + 19,600 = 66,000`'
        ],
        answer: 'FIFO COGS is $46,400 and closing inventory is $19,600.' } },
      { h3: 'Weighted average cost' },
      { p: '**Weighted average cost** gives every unit the same cost: total cost of goods available divided by total units available. It is weighted because a big purchase counts for more than a small one.' },
      { formula: 'Average unit cost = Cost of goods available for sale ÷ Units available for sale', name: 'Weighted average cost', where: 'COGS = units sold × average unit cost. Closing inventory = units left × average unit cost.' },
      { worked: { title: 'Weighted average for Brindle', setup: 'Goods available: 300 bikes costing $66,000.',
        steps: [
          'Average unit cost: `66,000 ÷ 300 = 220`',
          'COGS: `220 × 220 = **48,400**` (220 bikes at $220 each)',
          'Closing inventory: `80 × 220 = **17,600**`',
          'Check: `48,400 + 17,600 = 66,000`'
        ],
        answer: 'Weighted average COGS is $48,400 and closing inventory is $17,600.' } },
      { trap: 'Do not take the simple average of the three prices. `(200 + 220 + 245) ÷ 3 = 221.67` ignores that 120 bikes were bought at $220 and only 80 at $245.' },
      { h3: 'Last-in, first-out (LIFO)' },
      { p: '**LIFO** assumes the newest units are sold first. The units left are the oldest, so closing inventory is priced at the earliest costs, which may be many years old. LIFO is allowed under US GAAP but **not under IFRS**.' },
      { eg: 'Think of a heap of gravel. New loads are tipped on top and shovels take from the top. The gravel at the bottom may have been there since the yard opened.' },
      { worked: { title: 'LIFO for Brindle', setup: 'Sold: 220 bikes, taken from the newest purchases backwards.',
        steps: [
          'The 80 from October, then the 120 from June, then 20 from February make 220',
          'COGS: `80 × 245 + 120 × 220 + 20 × 200 = 19,600 + 26,400 + 4,000 = **50,000**`',
          'Closing inventory: 80 bikes left from February, `80 × 200 = **16,000**`',
          'Check: `50,000 + 16,000 = 66,000`'
        ],
        answer: 'LIFO COGS is $50,000 and closing inventory is $16,000.' } },
      { h3: 'Specific identification' },
      { p: '**Specific identification** attaches to each item its own actual cost and expenses exactly that cost when it is sold. It suits goods that are not interchangeable: houses, ships, paintings, or work made for one particular customer. For ordinary interchangeable goods it is not allowed under IFRS, because managers could choose their profit by choosing which identical item to hand over.' },
      { worked: { title: 'Specific identification, if every Brindle bike carried its own tag', setup: 'The tags show the 220 bikes sold were 90 of the February bikes, 80 of the June bikes and 50 of the October bikes.',
        steps: [
          'COGS: `90 × 200 + 80 × 220 + 50 × 245 = 18,000 + 17,600 + 12,250 = **47,850**`',
          'Left: 10 February, 40 June and 30 October bikes, `10 × 200 + 40 × 220 + 30 × 245 = 2,000 + 8,800 + 7,350 = **18,150**`',
          'Check: `47,850 + 18,150 = 66,000`'
        ],
        answer: 'COGS follows the real items. Had the shop handed over different but identical bikes, profit would have changed, which is why the method is kept for goods that differ.' } },
      { table: { caption: 'One stock record, four answers (Year 1, periodic)', head: ['Method', 'COGS', 'Closing inventory', 'Allowed under'], rows: [
        ['FIFO', '$46,400', '$19,600', 'IFRS and US GAAP'],
        ['Weighted average', '$48,400', '$17,600', 'IFRS and US GAAP'],
        ['LIFO', '$50,000', '$16,000', 'US GAAP only'],
        ['Specific identification', '$47,850', '$18,150', 'Both, for goods that are not interchangeable']
      ] } },
      { trap: 'The method is about costs, not about which physical bikes leave the shop. A company may hand customers its oldest stock and still use LIFO in its accounts.' },
      { p: 'Under IFRS a company must use the same method for all inventories that are similar in nature and use. Different kinds of goods may have different methods, so a group can report a mixture. Some businesses estimate cost with a shortcut, provided it gives nearly the same answer: **standard costing** uses a planned cost per unit, and the **retail method** starts from selling prices and takes off the usual gross margin.' },
      { key: 'FIFO leaves the newest costs in inventory, LIFO leaves the oldest, weighted average blends them, and all of them split the same total.' }
    ] },

    { id: 'periodic-perpetual', h: 'Periodic and perpetual records', los: [1], blocks: [
      { p: 'There are two ways to keep the record. Under a **periodic** system you count the stock at the end of the period and work out COGS once, from the inventory equation. Under a **perpetual** system the computer updates inventory and COGS at every purchase and every sale.' },
      { eg: 'Periodic is checking your bank balance once a month and working out what you must have spent. Perpetual is a banking app that updates after every coffee.' },
      { p: 'Why should the answer differ? Under a perpetual record, a sale in April can only use costs that already existed in April. LIFO applied in April takes the newest bike **so far**, which cost $200. LIFO applied once in December looks back over the year and matches that same sale with a bike bought in October.' },
      { worked: { title: 'Perpetual LIFO for Brindle', setup: 'Take each sale from the newest layer on hand on the day.',
        steps: [
          '10 April, sell 70: only February bikes exist, `70 × 200 = 14,000`. Left: 30 at $200',
          '20 August, sell 90: the newest are the 120 bought in June, `90 × 220 = 19,800`. Left: 30 at $200 and 30 at $220',
          '5 December, sell 60: the newest are the 80 bought in October, `60 × 245 = 14,700`. Left: 30 at $200, 30 at $220 and 20 at $245',
          'COGS: `14,000 + 19,800 + 14,700 = **48,500**`',
          'Closing inventory: `30 × 200 + 30 × 220 + 20 × 245 = 6,000 + 6,600 + 4,900 = **17,500**`',
          'Check: `48,500 + 17,500 = 66,000`'
        ],
        answer: 'Perpetual LIFO gives COGS of $48,500, not the $50,000 of periodic LIFO. In a year of rising costs, the periodic version finds more of the late, expensive purchases to expense.' } },
      { worked: { title: 'Perpetual weighted average (moving average) for Brindle', setup: 'Work out a new average after every purchase. A sale uses the latest average and does not change it.',
        steps: [
          '10 April, sell 70 at $200: `70 × 200 = 14,000`. Left: 30 bikes costing $6,000',
          '15 June, buy 120 for $26,400: now 150 bikes cost `6,000 + 26,400 = 32,400`, an average of `32,400 ÷ 150 = 216`',
          '20 August, sell 90 at $216: `90 × 216 = 19,440`. Left: 60 bikes costing `60 × 216 = 12,960`',
          '12 October, buy 80 for $19,600: now 140 bikes cost `12,960 + 19,600 = 32,560`, an average of `32,560 ÷ 140 = 232.5714`',
          '5 December, sell 60: `60 × 232.5714 = 13,954.29`. Left: 80 bikes costing `80 × 232.5714 = 18,605.71`',
          'COGS: `14,000 + 19,440 + 13,954.29 = **47,394.29**`'
        ],
        answer: 'COGS is $47,394.29 against $48,400 under the periodic version, and closing inventory is $18,605.71 against $17,600.' } },
      { p: 'FIFO is the exception. The oldest bike in the shop in April is still the oldest when you look back from December. So **FIFO gives the same COGS and the same closing inventory under both systems**: $46,400 and $19,600. Specific identification also gives the same answer under both, because each item keeps its own cost.' },
      { table: { caption: 'Brindle Year 1: the system matters for two methods', head: ['Method', 'COGS, periodic', 'COGS, perpetual', 'Same?'], rows: [
        ['FIFO', '$46,400', '$46,400', 'Yes'],
        ['Weighted average', '$48,400', '$47,394.29', 'No'],
        ['LIFO', '$50,000', '$48,500', 'No']
      ] } },
      { tip: 'If a question gives FIFO and asks for the effect of switching between periodic and perpetual, the answer is no effect. No arithmetic is needed.' },
      { p: 'From here on we use the periodic figures, because the arithmetic is shorter. The direction of every effect below is the same under a perpetual record.' },
      { key: 'Perpetual records match each sale only with costs known at that date, which changes LIFO and weighted average results but never FIFO.' }
    ] },

    { id: 'rising-prices', h: 'Rising costs: profit, tax and cash', los: [1], blocks: [
      { p: 'Brindle’s supplier raised prices from $200 to $245 during the year. This is **inventory cost inflation**. Now follow each method down the income statement. Revenue is `220 × 400 = 88,000` whatever the method. Other operating costs are $10,400 and the tax rate is 25%. Assume the same method is used for tax, and that everything, tax included, is paid in cash during the year.' },
      { table: { caption: 'Brindle Year 1 under three methods (rising costs)', head: ['', 'FIFO', 'Weighted average', 'LIFO'], rows: [
        ['Revenue', '$88,000', '$88,000', '$88,000'],
        ['COGS', '46,400', '48,400', '50,000'],
        ['**Gross profit**', '**41,600**', '**39,600**', '**38,000**'],
        ['Other operating costs', '10,400', '10,400', '10,400'],
        ['Pre-tax profit', '31,200', '29,200', '27,600'],
        ['Tax at 25%', '7,800', '7,300', '6,900'],
        ['**Net income**', '**23,400**', '**21,900**', '**20,700**']
      ] } },
      { p: 'FIFO reports the most profit. It charges the old, cheap bikes against today’s selling price. LIFO reports the least, because it charges the newest and dearest bikes. Weighted average sits in between. Nothing about the business differs: same bikes, same customers, same prices.' },
      { h3: 'Now look at the cash' },
      { worked: { title: 'Worked example: cash generated in Year 1', setup: 'Brindle received $88,000 from customers, paid $66,000 for 300 bikes and paid $10,400 of other costs, all in cash.',
        steps: [
          'Cash before tax, the same for all methods: `88,000 − 66,000 − 10,400 = 11,600`',
          'FIFO, after tax of 7,800: `11,600 − 7,800 = **3,800**`',
          'Weighted average, after tax of 7,300: `11,600 − 7,300 = **4,300**`',
          'LIFO, after tax of 6,900: `11,600 − 6,900 = **4,700**`'
        ],
        answer: 'The method with the lowest profit leaves the most cash. LIFO generates $900 more than FIFO, which is the tax rate times the COGS difference: `0.25 × (50,000 − 46,400) = 900`.' } },
      { p: 'This is the key insight of the chapter. The inventory method moves **no** cash between the company and its suppliers or customers. Its only cash effect is through tax. In inflation LIFO gives higher COGS, lower taxable income, lower tax and therefore **higher operating cash flow**.' },
      { fig: { type: 'bars', title: 'Rising costs: net income and operating cash flow point opposite ways ($ thousand)', unit: 'thousand', items: [['FIFO net income', 23.4], ['Weighted average net income', 21.9], ['LIFO net income', 20.7], ['FIFO operating cash flow', 3.8], ['Weighted average operating cash flow', 4.3], ['LIFO operating cash flow', 4.7]] } },
      { p: 'That tax saving is the main reason US companies choose LIFO. US tax rules include a **LIFO conformity rule**: a company that uses LIFO for its tax return must also use it in its financial statements. It cannot show low profit to the tax office and high profit to shareholders.' },
      { trap: 'If the question tells you to ignore tax, or if tax does not follow the accounting method, the choice of method has **no** effect on cash flow. The difference in net income is then offset exactly by the difference in the inventory line inside operating cash flow.' },
      { h3: 'Which picture is closer to the truth?' },
      { p: 'Suppose bikes cost about $245 to replace at the year end. LIFO’s COGS uses recent costs, so its **income statement** is closer to today’s economics: it shows roughly what it costs to keep selling bikes. But its balance sheet holds bikes at $200. FIFO is the reverse: its **balance sheet** shows 80 bikes at the current $245, while its COGS uses old costs and flatters the margin.' },
      { fig: { type: 'sides', title: 'Which statement is closer to current costs', left: ['FIFO', ['Closing inventory: recent costs, close to replacement cost', 'COGS: old costs, out of date when prices move']], right: ['LIFO', ['Closing inventory: old costs, can be decades out of date', 'COGS: recent costs, close to replacement cost']] } },
      { tip: 'Name the method by the units that go to COGS, then remember that the balance sheet gets the opposite end. First-in to COGS means latest on the balance sheet.' },
      { key: 'When costs rise, FIFO shows the highest profit and inventory, LIFO the lowest profit, the lowest tax and the highest operating cash flow, with weighted average between them.' }
    ] },

    { id: 'ratio-effects', h: 'What rising costs do to the ratios', los: [1], blocks: [
      { p: 'A ratio is one number divided by another, so to know which way it moves you only need to know what happens to the top and to the bottom. To see all the usual ones, we need a balance sheet. Brindle began with $40,000 of cash, funded by $20,000 of owners’ equity and a $20,000 short-term bank loan that is still outstanding. Interest is included in other operating costs.' },
      { table: { caption: 'Brindle balance sheet at the end of Year 1', head: ['', 'FIFO', 'Weighted average', 'LIFO'], rows: [
        ['Cash (40,000 + cash generated)', '$43,800', '$44,300', '$44,700'],
        ['Inventory', '19,600', '17,600', '16,000'],
        ['**Total assets (all current)**', '**63,400**', '**61,900**', '**60,700**'],
        ['Bank loan (current liability)', '20,000', '20,000', '20,000'],
        ['Equity (20,000 + net income)', '43,400', '41,900', '40,700']
      ] } },
      { p: 'Check the FIFO column: liabilities and equity are `20,000 + 43,400 = 63,400`, equal to total assets. FIFO inventory is $3,600 higher than LIFO, but FIFO cash is $900 lower because of the extra tax, so assets and equity are higher by only `3,600 − 900 = 2,700`.' },
      { formula: 'Inventory turnover = COGS ÷ Average inventory; Days of inventory on hand = 365 ÷ Inventory turnover', name: 'Inventory turnover and days on hand', where: 'Turnover says how many times a year the stock is sold and replaced. Days on hand says how long an average item waits. Brindle had no opening stock, so in this first year we use closing inventory instead of an average.' },
      { worked: { title: 'Worked example: the FIFO ratios', setup: 'Use the FIFO columns of the two tables.',
        steps: [
          'Gross margin: `41,600 ÷ 88,000 = 47.27%`',
          'Net margin: `23,400 ÷ 88,000 = 26.59%`',
          'Current ratio (current assets over current liabilities): `63,400 ÷ 20,000 = 3.170`',
          'Quick ratio (the same without inventory): `43,800 ÷ 20,000 = 2.190`',
          'Inventory turnover: `46,400 ÷ 19,600 = 2.367`, and days on hand: `365 ÷ 2.367 = 154.2`',
          'Debt to equity: `20,000 ÷ 43,400 = 0.461`',
          'Return on equity, on closing equity: `23,400 ÷ 43,400 = 53.9%`'
        ],
        answer: 'The same steps with the other two columns give the comparison below.' } },
      { table: { caption: 'Ratios when costs are rising', head: ['Ratio', 'FIFO', 'Weighted average', 'LIFO', 'Higher under'], rows: [
        ['Gross margin', '47.27%', '45.00%', '43.18%', 'FIFO'],
        ['Net margin', '26.59%', '24.89%', '23.52%', 'FIFO'],
        ['Return on equity', '53.9%', '52.3%', '50.9%', 'FIFO'],
        ['Current ratio', '3.170', '3.095', '3.035', 'FIFO'],
        ['Quick ratio', '2.190', '2.215', '2.235', 'LIFO'],
        ['Inventory turnover', '2.367', '2.750', '3.125', 'LIFO'],
        ['Days of inventory', '154.2', '132.7', '116.8', 'FIFO'],
        ['Total asset turnover', '1.388', '1.422', '1.450', 'LIFO'],
        ['Debt to equity', '0.461', '0.477', '0.491', 'LIFO']
      ] } },
      { list: [
        '**Profitability** (margins, returns) looks better under FIFO, because profit is higher.',
        '**Liquidity** as measured by the current ratio looks better under FIFO, because inventory is higher. The quick ratio leaves inventory out, so only the tax cash is left and it is slightly better under LIFO.',
        '**Activity** (inventory turnover, asset turnover) looks better under LIFO. For inventory turnover the top is higher and the bottom is lower, so both push the ratio up.',
        '**Solvency** (debt to equity, debt to assets) looks safer under FIFO, because equity and assets are higher.'
      ] },
      { p: 'None of these differences is real. A LIFO company that turns its stock over 3.125 times a year is not run better than the FIFO company that shows 2.367. They are the same shop. This is why an analyst puts companies onto the same method before comparing them.' },
      { trap: 'Higher inventory turnover sounds good, and higher profit sounds good, so it is easy to assume one method wins on everything. In inflation LIFO has the **higher** turnover and the **lower** margin at the same time.' },
      { key: 'When costs rise, FIFO flatters margins, returns, the current ratio and leverage; LIFO flatters inventory turnover, days on hand and asset turnover.' }
    ] },

    { id: 'falling-prices', h: 'Falling costs: everything turns round', los: [1], blocks: [
      { p: 'Costs do not always rise. Electronics, solar panels and memory chips have often become cheaper year after year. To see **deflation**, keep Brindle’s quantities and reverse the order of the prices: 100 bikes at $245 in February, 120 at $220 in June and 80 at $200 in October.' },
      { worked: { title: 'Worked example: the three methods when costs fall', setup: 'Goods available: `100 × 245 + 120 × 220 + 80 × 200 = 24,500 + 26,400 + 16,000 = 66,900`. Sold 220, left 80.',
        steps: [
          'FIFO COGS, oldest first: `24,500 + 26,400 = **50,900**`. Closing inventory: `80 × 200 = 16,000`',
          'Weighted average: `66,900 ÷ 300 = 223` a bike. COGS: `220 × 223 = **49,060**`. Closing inventory: `80 × 223 = 17,840`',
          'LIFO COGS, newest first: `80 × 200 + 120 × 220 + 20 × 245 = 16,000 + 26,400 + 4,900 = **47,300**`. Closing inventory: `80 × 245 = 19,600`',
          'Gross profit on revenue of 88,000: FIFO `88,000 − 50,900 = 37,100`; weighted average `88,000 − 49,060 = 38,940`; LIFO `88,000 − 47,300 = 40,700`'
        ],
        answer: 'The order is reversed. LIFO now shows the lowest COGS, the highest profit and the highest inventory, and FIFO the lowest profit.' } },
      { p: 'Follow it through to tax. Pre-tax profit is `37,100 − 10,400 = 26,700` under FIFO and `40,700 − 10,400 = 30,300` under LIFO. Tax at 25% is $6,675 under FIFO and $7,575 under LIFO. So when costs fall it is **FIFO** that pays $900 less tax and keeps more cash. Weighted average is once more in the middle.' },
      { table: { caption: 'The direction table to know by heart: FIFO compared with LIFO', head: ['Item', 'Costs rising', 'Costs falling'], rows: [
        ['COGS', 'FIFO lower', 'FIFO higher'],
        ['Gross profit, net income, margins', 'FIFO higher', 'FIFO lower'],
        ['Closing inventory', 'FIFO higher', 'FIFO lower'],
        ['Tax paid', 'FIFO higher', 'FIFO lower'],
        ['Operating cash flow', 'FIFO lower', 'FIFO higher'],
        ['Current ratio', 'FIFO higher', 'FIFO lower'],
        ['Inventory turnover', 'FIFO lower', 'FIFO higher'],
        ['Debt to equity', 'FIFO lower', 'FIFO higher']
      ] } },
      { tip: 'You need only one line. FIFO closing inventory follows the latest price. Prices up: FIFO inventory high, so COGS low, so profit high. Every other row follows, and falling prices flip them all.' },
      { p: 'These directions assume that stock levels are **stable or growing**. If a company runs its stock down, old layers of cost can surface and the usual order can break. We come to that case in the section on LIFO liquidation. If prices do not change at all, every method gives the same answer.' },
      { p: 'Size matters as well as direction. The gap between methods is larger when costs change faster and when stock moves slowly, because the old and new costs are then further apart. A supermarket that sells its stock every three weeks shows almost no difference between FIFO and weighted average. A wine merchant holding bottles for years can show a great deal.' },
      { trap: 'Read which price is changing. These rules depend on the cost the company **pays** for inventory, not on its selling prices and not on general inflation. A chip maker can face falling component costs in a year when consumer prices rise.' },
      { key: 'When costs fall, all the comparisons reverse: LIFO shows higher profit, inventory and tax, and FIFO shows higher COGS and operating cash flow.' }
    ] },

    { id: 'lifo-reserve', h: 'The LIFO reserve: turning a LIFO company into a FIFO one', los: [1, 2], blocks: [
      { p: 'An analyst comparing a US company on LIFO with a competitor on FIFO has a problem: the ratios in the last two sections are not comparable. The 2027 outcomes speak only of comparing companies that use different methods, and this is the tool that lets you do it. US companies on LIFO disclose the difference between the two inventory figures, usually in the inventory note.' },
      { def: ['LIFO reserve', 'Inventory measured under FIFO minus inventory measured under LIFO, on the same date. It is a disclosed difference. It is not a pot of cash or money set aside.'] },
      { formula: 'LIFO reserve = FIFO inventory − LIFO inventory', name: 'LIFO reserve' },
      { p: 'At the end of Year 1 Brindle’s LIFO reserve is `19,600 − 16,000 = 3,600`. Now watch a second year. In Year 2 it buys 200 bikes at $260 each, a total of $52,000, and sells 200, so it again ends with 80.' },
      { worked: { title: 'Worked example: Brindle in Year 2 under both methods', setup: 'Opening stock is 80 bikes: $19,600 under FIFO (at $245) and $16,000 under LIFO (at $200). Bought: 200 at $260.',
        steps: [
          'FIFO COGS: the 80 opening bikes, then 120 new ones, `80 × 245 + 120 × 260 = 19,600 + 31,200 = 50,800`',
          'FIFO closing inventory: `80 × 260 = 20,800`',
          'LIFO COGS: all 200 are the new ones, `200 × 260 = 52,000`',
          'LIFO closing inventory: still the 80 bikes at $200, `80 × 200 = 16,000`',
          'LIFO reserve at the end of Year 2: `20,800 − 16,000 = 4,800`, up by `4,800 − 3,600 = 1,200` in the year',
          'COGS difference: `52,000 − 50,800 = 1,200`, exactly the increase in the reserve'
        ],
        answer: 'The change in the reserve during the year is the difference in COGS for that year. The reserve itself is the total of all those differences since the company began.' } },
      { p: 'That match is no accident. The two methods have the same purchases. If FIFO’s closing inventory grew by $1,200 more than LIFO’s, then by the inventory equation FIFO’s COGS must be $1,200 smaller.' },
      { formula: 'FIFO inventory = LIFO inventory + LIFO reserve; FIFO COGS = LIFO COGS − (Closing LIFO reserve − Opening LIFO reserve)', name: 'Converting from LIFO to FIFO', where: 'If the reserve fell in the year, the bracket is negative and FIFO COGS is higher than LIFO COGS.' },
      { h3: 'The other lines that change' },
      { list: [
        '**Pre-tax profit** rises by the increase in the reserve: $1,200 for Brindle in Year 2.',
        '**Net income** rises by the increase in the reserve after tax: `1,200 × (1 − 0.25) = 900`.',
        '**Retained earnings** (part of equity) rise by the whole closing reserve after tax: `4,800 × (1 − 0.25) = 3,600`. All the past differences have built up there.',
        '**Cash or taxes payable** take the tax on the whole reserve: `4,800 × 0.25 = 1,200`. The FIFO company would have paid that much more tax over the years.'
      ] },
      { p: 'The balance sheet still balances: inventory up by 4,800, cash down by 1,200 and equity up by 3,600. Some analysts show the 1,200 as a deferred tax liability instead of less cash, meaning tax that would fall due one day. Either way equity goes up by the after-tax amount.' },
      { trap: 'Balance sheet lines use the **closing reserve**. Income statement lines use the **change** in the reserve. Mixing the two is the commonest error in LIFO questions, and the wrong answer is always among the options.' },
      { h3: 'Why it changes your view of a company' },
      { worked: { title: 'Worked example: comparing a LIFO company with a FIFO company', setup: 'Corran Supply (US, LIFO) has revenue of 1,000, COGS of 700, inventory of 100 at the start and 110 at the end, and a LIFO reserve of 40 at the start and 55 at the end. Delby Trade (IFRS, FIFO) has revenue of 800, COGS of 552 and average inventory of 120. All in $ million.',
        steps: [
          'Corran as reported, turnover: `700 ÷ ((100 + 110) ÷ 2) = 700 ÷ 105 = 6.67` times, or `365 × 105 ÷ 700 = 54.75` days. Gross margin: `300 ÷ 1,000 = 30.0%`',
          'Delby, turnover: `552 ÷ 120 = 4.60` times, or `365 × 120 ÷ 552 = 79.35` days. Gross margin: `248 ÷ 800 = 31.0%`',
          'Convert Corran’s COGS: `700 − (55 − 40) = 685`',
          'Convert Corran’s inventory: opening `100 + 40 = 140`, closing `110 + 55 = 165`, average `152.5`',
          'Corran on FIFO, turnover: `685 ÷ 152.5 = 4.49` times, or `365 ÷ 4.49 = 81.3` days. Gross margin: `315 ÷ 1,000 = 31.5%`'
        ],
        answer: 'As reported, Corran seems to turn its stock far faster than Delby at a slightly lower margin. On the same method the speed advantage vanishes and the margins are almost level. The apparent difference was the accounting.' } },
      { p: 'A rising reserve tells you that costs are rising, or that stock is growing, or both. A falling reserve tells you that costs are falling or that old layers of stock have been sold. Which of those it is matters a great deal, as the next section shows.' },
      { tip: 'FIFO inventory is always the LIFO figure **plus** the reserve. If a question gives a reserve, add it to inventory first, then deal with COGS using the change.' },
      { key: 'Add the LIFO reserve to LIFO inventory and subtract its increase from LIFO COGS, and a LIFO company can be compared with a FIFO one.' }
    ] },

    { id: 'lifo-liquidation', h: 'LIFO liquidation: profit from old costs', los: [1, 2], blocks: [
      { p: 'Under LIFO, old costs lie at the bottom of the heap untouched as long as the company buys at least as many units as it sells. If it sells more than it buys, it digs into the old layers. Those old, low costs go into COGS against today’s selling prices, and profit jumps. This is a **LIFO liquidation**.' },
      { eg: 'You have lived for years off each month’s shopping and never touched the tins at the back of the cupboard, bought long ago for very little. One month you shop less and eat the tins. Your spending on food looks wonderfully low, but only until the cupboard is empty.' },
      { worked: { title: 'Worked example: Brindle runs down its stock in Year 3', setup: 'Brindle opens Year 3 with 80 bikes at $200 under LIFO. It buys only 140 bikes, at $270, and sells 200 at $440 each. In Year 2 it sold 200 at $430.',
        steps: [
          'Closing stock: `80 + 140 − 200 = 20` bikes, so 60 of the old bikes have been used up',
          'LIFO COGS: `140 × 270 + 60 × 200 = 37,800 + 12,000 = **49,800**`',
          'COGS if it had bought all 200 this year: `200 × 270 = 54,000`',
          'Extra profit from the liquidation: `54,000 − 49,800 = **4,200**`, which is also `60 × (270 − 200)`',
          'Reported gross margin: `(88,000 − 49,800) ÷ 88,000 = 38,200 ÷ 88,000 = 43.4%`',
          'Gross margin without the liquidation: `(88,000 − 54,000) ÷ 88,000 = 34,000 ÷ 88,000 = 38.6%`',
          'Year 2 gross margin: `(86,000 − 52,000) ÷ 86,000 = 34,000 ÷ 86,000 = 39.5%`'
        ],
        answer: 'The reported margin rises from 39.5% to 43.4% and looks like a success. Take out the old layers and it fell from 39.5% to 38.6%: costs grew faster than prices. The $4,200 cannot be repeated, because only 20 of the old bikes are left.' } },
      { fig: { type: 'bars', title: 'Brindle’s LIFO gross margin, with and without the liquidation', unit: '%', dp: 1, items: [['Year 2, reported', 39.5], ['Year 3, reported', 43.4], ['Year 3, without the liquidation', 38.6]] } },
      { p: 'The LIFO reserve shows what happened. FIFO closing inventory is `20 × 270 = 5,400` and LIFO closing inventory is `20 × 200 = 4,000`, so the reserve has dropped from 4,800 to 1,400, a fall of 3,400. Converting: `49,800 − (1,400 − 4,800) = 53,200`. That is FIFO COGS, and you can check it directly: `80 × 260 + 120 × 270 = 20,800 + 32,400 = 53,200`. On FIFO, gross margin is `34,800 ÷ 88,000 = 39.5%`, with no sudden jump.' },
      { p: 'So this is the case where LIFO profit is **higher** than FIFO profit although costs are rising. Tax is higher too, because the low old costs mean more taxable income. The tax that LIFO put off for years now falls due.' },
      { list: [
        '**Why it happens honestly:** a strike or shortage stops deliveries, a product is being dropped, or the company learns to run with less stock.',
        '**Why it can happen on purpose:** managers can hold back purchases near the year end to pull old costs into COGS and lift profit.',
        '**What an analyst does:** takes the effect out of profit, because it will not recur. US companies disclose the income effect of a liquidation when it is material, and a sharp fall in the LIFO reserve or in inventory units is the clue.'
      ] },
      { trap: 'A falling LIFO reserve has two possible causes. If costs fell, there is nothing to remove. If old layers were sold, the extra profit is not sustainable. Check whether the quantity of stock dropped.' },
      { key: 'When a LIFO company sells more than it buys, old low costs reach COGS and lift profit once; analysts strip that profit out.' }
    ] },

    { id: 'nrv', h: 'Lower of cost and net realisable value', los: [0], blocks: [
      { p: 'So far inventory has been carried at cost. But goods can lose value: fashions change, phones are replaced by newer ones, food goes off. An asset should not be shown at more than the money it will bring in. So at each reporting date inventory is measured at the **lower of cost and net realisable value**.' },
      { eg: 'You paid $50 for concert tickets to resell. Then the headline act cancels and nobody will pay more than $30. Telling a friend you own "$50 of tickets" would be fooling yourself.' },
      { formula: 'NRV = Estimated selling price − Estimated costs of completion − Estimated selling costs', name: 'Net realisable value (NRV)', where: 'Selling price is the one expected in the ordinary course of business. Costs of completion apply when the item is unfinished or needs work before it can be sold.' },
      { p: 'If NRV is **below** cost, inventory is reduced to NRV and the loss is an expense now, not later when the goods are sold. If NRV is **above** cost, nothing happens: the gain waits until a sale. The rule is cautious on purpose. It recognises expected losses early and expected profits only when earned.' },
      { p: 'Move forward a year. Brindle now sells three products and uses FIFO. At the year end it checks each of them.' },
      { worked: { title: 'Worked example: testing three products', setup: 'City bikes: 20 units, cost $270, selling price $420, selling costs $20. Older e-bikes: 10 units, cost $900, selling price $850, need a new battery at $60 before sale, selling costs $40. Children’s bikes: 30 units, cost $110, selling price $125, selling costs $20.',
        steps: [
          'City bike NRV: `420 − 20 = 400`, above the cost of 270, so keep cost',
          'E-bike NRV: `850 − 60 − 40 = 750`, below the cost of 900. Write down `900 − 750 = 150` each, `10 × 150 = 1,500`',
          'Children’s bike NRV: `125 − 20 = 105`, below the cost of 110. Write down 5 each, `30 × 5 = 150`',
          'Total write-down: `1,500 + 150 = **1,650**`',
          'Cost before: `20 × 270 + 10 × 900 + 30 × 110 = 5,400 + 9,000 + 3,300 = 17,700`',
          'Carrying amount after: `17,700 − 1,650 = **16,050**`'
        ],
        answer: 'Inventory goes on the balance sheet at $16,050 and $1,650 is charged to this year’s income statement. The children’s bikes sell for more than cost, yet they still need a write-down, because it costs $20 to sell each one.' } },
      { table: { caption: 'Brindle’s three products: the lower figure wins, item by item', head: ['Product', 'Total cost', 'Total NRV', 'Carried at'], rows: [
        ['City bikes', '$5,400', '$8,000', '$5,400'],
        ['Older e-bikes', '$9,000', '$7,500', '$7,500'],
        ['Children’s bikes', '$3,300', '$3,150', '$3,150'],
        ['**Total**', '**$17,700**', '**$18,650**', '**$16,050**']
      ] } },
      { p: 'Look at the bottom row. Total NRV of $18,650 is above total cost of $17,700. If the test were done on the whole pile at once, the city bikes’ unearned profit would hide the losses on the other two and there would be no write-down at all. This is why IFRS normally requires the test **item by item**, or by group of similar or related items when they cannot sensibly be separated. US GAAP lets a company apply it by item, by category or to the total, as long as it is consistent.' },
      { trap: 'Selling price is not NRV. Always take off the costs to finish and the costs to sell. If an option equals cost minus selling price, it is there to catch people who stopped one step early.' },
      { h3: 'Materials and work in progress' },
      { p: 'Raw materials are not written down just because their market price fell. If the finished product will still sell for at least its full cost, the material’s cost will be recovered. When the finished product will sell at a loss, the material is written down too, and its replacement cost may be the best guide to its NRV.' },
      { key: 'Carry inventory at the lower of cost and NRV, where NRV is the selling price less the costs to finish and to sell, and book any shortfall as an expense at once.' }
    ] },

    { id: 'write-down-effects', h: 'What a write-down does to the statements and ratios', los: [0], blocks: [
      { def: ['Inventory write-down', 'A reduction of the carrying amount of inventory from cost to a lower net realisable value (or market value), charged as an expense in the period it is recognised.'] },
      { p: 'On the income statement the charge usually goes into COGS. If it is large, it may be shown on a line of its own. On the balance sheet inventory falls, either directly or through a **valuation allowance**: a separate account that is deducted from the cost of inventory, so that original cost can still be seen in the records. No cash moves when the write-down is made, so in the indirect cash flow statement it is a non-cash charge that has no effect on cash from operations before tax.' },
      { worked: { title: 'Worked example: a $30 million write-down', setup: 'Orrin Audio, in $ million. Before: revenue 500, COGS 320, other operating costs 100. Inventory 80, other current assets (cash and receivables) 120, non-current assets 200. Current liabilities 100, long-term debt 150, equity 150. At the year end some of its speakers are found to have an NRV 30 below their cost. Ignore tax and use closing balances.',
        steps: [
          'COGS: `320 + 30 = 350`. Gross profit: `500 − 350 = 150`, down from 180',
          'Operating profit: `150 − 100 = 50`, down from 80',
          'Inventory: `80 − 30 = 50`. Current assets: `50 + 120 = 170`. Total assets: `170 + 200 = 370`, down from 400',
          'Equity: `150 − 30 = 120`. Liabilities stay at 250',
          'Current ratio: before `200 ÷ 100 = 2.00`, after `170 ÷ 100 = 1.70`',
          'Inventory turnover: before `320 ÷ 80 = 4.00`, after `350 ÷ 50 = 7.00`',
          'Total liabilities to equity: before `250 ÷ 150 = 1.67`, after `250 ÷ 120 = 2.08`'
        ],
        answer: 'Profit, assets and equity all fall by 30. Most ratios get worse, but the activity ratios appear to get better.' } },
      { table: { caption: 'Orrin Audio: ratios before and after the write-down', head: ['Ratio', 'Before', 'After', 'Looks'], rows: [
        ['Gross margin', '36.0%', '30.0%', 'Worse'],
        ['Operating margin', '16.0%', '10.0%', 'Worse'],
        ['Current ratio', '2.00', '1.70', 'Worse'],
        ['Quick ratio', '1.20', '1.20', 'No change'],
        ['Total liabilities to equity', '1.67', '2.08', 'Worse'],
        ['Inventory turnover', '4.00', '7.00', 'Better'],
        ['Days of inventory', '91.25', '52.14', 'Better'],
        ['Total asset turnover', '1.25', '1.35', 'Better']
      ] } },
      { trap: 'An improvement in inventory turnover caused by a write-down is not efficiency. The goods did not sell faster: some of them turned out to be worth less. Always look for a write-down before you praise a jump in turnover.' },
      { h3: 'The year after' },
      { p: 'The effect goes on. If those speakers are sold next year, their cost in COGS is 30 lower than it would have been. So next year’s gross margin is **higher**. The total loss is the same over the two years. Only its timing has moved forward.' },
      { p: 'This gives managers a temptation. In a year that is already bad, a new chief executive may write down far more than needed (often called taking a "big bath") and enjoy fatter margins when the goods are sold. In a good year the temptation is the opposite: to put off a write-down that is due. The estimate rests on future selling prices, and that is judgement.' },
      { p: 'Companies that use LIFO are less likely to need a write-down when costs have been rising, because their inventory is already carried at old, low costs. FIFO companies carry recent costs, so a sudden drop in prices bites them sooner.' },
      { key: 'A write-down lowers profit, assets and equity now, hurts margin, liquidity and leverage ratios, flatters turnover ratios, and raises margin later when the goods are sold.' }
    ] },

    { id: 'reversals-gaap', h: 'Reversals, and how IFRS and US GAAP differ', los: [0], blocks: [
      { p: 'What if the price recovers before the goods are sold? Here the two sets of standards part ways, and the exam likes the difference.' },
      { list: [
        '**IFRS:** the write-down is **reversed**. The gain is limited to the amount of the original write-down, so inventory can never go above its original cost. It is recorded in the income statement as a reduction in COGS.',
        '**US GAAP:** a reversal is **not allowed**. The written-down figure becomes the new cost. The recovery shows up only as a higher profit when the goods are sold.'
      ] },
      { worked: { title: 'Worked example: the e-bikes recover', setup: 'Brindle’s 10 e-bikes cost $900 each and were written down to $750 in Year A. In Year B none are sold and NRV rises to $950 each. In Year C all 10 are sold for $950 each after all costs.',
        steps: [
          'Year A, both standards: a loss of `10 × (900 − 750) = 1,500`',
          'Year B, IFRS: NRV of 950 is above cost, so go back only to 900. Gain: `10 × (900 − 750) = 1,500`',
          'Year B, US GAAP: nothing is recorded. The bikes stay at 750 each',
          'Year C, IFRS: profit on sale `10 × (950 − 900) = 500`',
          'Year C, US GAAP: profit on sale `10 × (950 − 750) = 2,000`',
          'Totals: IFRS `−1,500 + 1,500 + 500 = 500`; US GAAP `−1,500 + 0 + 2,000 = 500`'
        ],
        answer: 'Both report $500 over the three years, which is the true profit: `10 × (950 − 900) = 500`. Only the years differ. In Year B the IFRS company shows higher profit, inventory and equity; in Year C the US GAAP company shows the higher margin.' } },
      { table: { caption: 'Profit from the ten e-bikes, year by year', head: ['', 'Year A', 'Year B', 'Year C', 'Total'], rows: [
        ['IFRS', '−$1,500', '+$1,500', '+$500', '$500'],
        ['US GAAP', '−$1,500', '$0', '+$2,000', '$500']
      ] } },
      { p: 'If NRV had recovered only to $820, the IFRS gain would have been `10 × (820 − 750) = 700`. The bikes are always held at the lower of original cost and **current** NRV.' },
      { h3: 'The older US test for LIFO and retail-method companies' },
      { p: 'US companies that use FIFO or weighted average apply lower of cost and NRV, much like IFRS. US companies that use **LIFO or the retail method** apply an older rule, **lower of cost or market**. "Market" here means the current replacement cost, kept between a ceiling and a floor.' },
      { formula: 'Ceiling = NRV; Floor = NRV − Normal profit margin', name: 'Limits on market value (US GAAP, LIFO and retail method)', where: 'Market is the replacement cost if it lies between the floor and the ceiling. Above the ceiling, use the ceiling. Below the floor, use the floor. In short, market is the middle one of the three figures.' },
      { worked: { title: 'Worked example: lower of cost or market', setup: 'An item costs $100 under LIFO. NRV is $95 and the normal profit margin is $15. Replacement cost is $88.',
        steps: [
          'Ceiling: 95. Floor: `95 − 15 = 80`',
          'Replacement cost of 88 lies between 80 and 95, so market is 88',
          'Lower of cost (100) or market (88) is 88: write down `100 − 88 = 12`',
          'If replacement cost were 98 instead, market would be the ceiling of 95 and the write-down 5',
          'If replacement cost were 75, market would be the floor of 80 and the write-down 20'
        ],
        answer: 'The ceiling stops the company carrying goods above what they will bring in. The floor stops it writing off so much now that it books an unusually large profit when they sell.' } },
      { h3: 'Inventories that may be carried above cost' },
      { p: 'There is a small exception. Producers and dealers of commodities, such as harvested crops, minerals and precious metals, may by long-standing industry practice carry stock at net realisable value, or at fair value less costs to sell for commodity traders. These goods have active markets with a price for every day, so the value is reliable and sale is nearly certain. Changes in value, **up as well as down**, go through profit or loss.' },
      { eg: 'A gold dealer bought bars for $5.0 million. At the year end they are worth $5.4 million after costs to sell. It shows inventory of $5.4 million and a gain of $0.4 million, although nothing has been sold. Brindle could never do that with bikes.' },
      { table: { caption: 'Inventory measurement under the two sets of standards', head: ['Question', 'IFRS', 'US GAAP'], rows: [
        ['LIFO allowed?', 'No', 'Yes'],
        ['Normal measurement', 'Lower of cost and NRV', 'Lower of cost and NRV (FIFO, weighted average); lower of cost or market (LIFO, retail method)'],
        ['Unit of the test', 'Usually each item, or similar items together', 'Item, category or total, used consistently'],
        ['Reverse a write-down?', 'Yes, up to the original write-down', 'No'],
        ['Commodity producers and dealers', 'May carry above cost', 'May carry above cost']
      ] } },
      { trap: 'Under IFRS the reversal is capped at the original **write-down**, not at the new NRV. If an option carries ordinary goods above their original cost, it is wrong.' },
      { key: 'IFRS reverses a write-down up to original cost and US GAAP never does, so the same recovery reaches profit in different years.' }
    ] },

    { id: 'presentation', h: 'Where inventory appears and what the notes must say', los: [2], blocks: [
      { p: 'On the face of the balance sheet inventory is usually one number among current assets. On the income statement COGS is one line. All the detail that lets you use those numbers is in the notes. An analyst who skips them is comparing figures without knowing how they were made.' },
      { h3: 'Three stages of stock' },
      { p: 'A retailer’s goods are ready to sell when they arrive, so it has a single class, merchandise. A manufacturer reports three: **raw materials** (inputs not yet used), **work in progress** (goods part-way through production) and **finished goods** (ready to sell). The split is in the notes, and it is often more useful than the total.' },
      { table: { caption: 'What the notes disclose about inventory', head: ['Disclosure', 'What it tells you'], rows: [
        ['Accounting policy, including the valuation method', 'Whether two companies can be compared as reported'],
        ['Carrying amount in total and by class', 'Where in the production chain stock is building up'],
        ['Inventory carried at fair value less costs to sell', 'How much includes gains not yet realised'],
        ['Inventory expensed in the period (COGS)', 'The cost to use in turnover and margin ratios'],
        ['Write-downs recognised in the period', 'How much of COGS is lost value and not goods sold'],
        ['Reversals and the reason for them (IFRS)', 'How much profit came from a changed estimate'],
        ['Inventory pledged as security for loans', 'Stock that lenders have first claim on'],
        ['LIFO reserve and income from LIFO liquidation (US)', 'How to convert to FIFO, and what profit to remove']
      ] } },
      { p: 'IFRS and US GAAP ask for broadly the same things. The differences follow from what each allows: US GAAP has no reversals to disclose, and IFRS has no LIFO figures. US GAAP also asks for significant estimates that apply to inventories.' },
      { h3: 'Two layouts of the income statement' },
      { p: 'Under IFRS a company may present costs by function (cost of sales, selling, administration) or by nature (materials, staff costs, depreciation). In the by-nature layout there is no COGS line. You will see "raw materials used" and a line called **changes in inventories of finished goods and work in progress**. If those stocks grew, the line is a credit that reduces total expenses, because some of the year’s costs belong to goods not yet sold.' },
      { eg: 'A company spends 100 on materials and wages and its finished goods grow by 8. By nature it shows costs of 100 and a credit of 8. The net 92 is the production cost of what was sold.' },
      { h3: 'Changing the method' },
      { p: 'A company cannot hop between methods to suit its profit. Under IFRS a change must give information that is reliable and more relevant. US GAAP asks for a similar case and requires the company to explain why the new method is preferable. In both, a change is normally applied **retrospectively**: earlier years shown in the report are restated as if the new method had always been used, so that the trend stays fair.' },
      { p: 'There is one common exception. When a US company changes **to** LIFO, rebuilding decades of old layers is usually impossible. So it applies LIFO from now on, and the opening inventory at the date of change becomes the first layer. Earlier years stay on the old method, which breaks the trend at that point.' },
      { trap: 'A change of inventory **method** is a change of accounting policy, applied retrospectively. A new view of **NRV** is a change of estimate, applied in the current year and onwards. They sound alike, but the treatment differs.' },
      { key: 'The balance sheet gives one inventory number; the notes give the method, the stages, the write-downs and reversals, and what is pledged, which is what makes the number usable.' }
    ] },

    { id: 'read-the-classes', h: 'Reading the clues: stages of stock and outside evidence', los: [2], blocks: [
      { p: 'The three classes of stock are a small forecast by management. A factory buys more raw materials when it expects more orders. Finished goods pile up when customers buy less than expected. So watch **which class** is growing and compare it with sales.' },
      { table: { caption: 'What a change in each class often means', head: ['Pattern', 'Likely message', 'What to check'], rows: [
        ['Raw materials and work in progress rising faster than sales', 'Management expects higher demand', 'Order book, management comments, or stocking up before a price rise'],
        ['Finished goods rising faster than sales, raw materials falling', 'Demand is weaker than planned and production is being cut', 'Discounts, new competing products, write-down risk'],
        ['All classes falling with steady sales', 'Tighter stock control, or trouble getting supplies', 'Lost sales, late deliveries, change of supplier'],
        ['Finished goods rising together with a new store or product launch', 'Stocking up before sales begin', 'Whether sales follow in the next quarters']
      ] } },
      { p: 'These are leads and not verdicts. A toy maker’s finished goods soar every autumn before the holiday season, and that is healthy. Compare with the **same quarter last year**, never with the quarter before, when a business is seasonal.' },
      { h3: 'Finished goods growth against sales growth' },
      { formula: 'Growth gap = Finished goods growth − Sales growth', name: 'A simple warning gauge', where: 'This is an analyst’s rule of thumb, not an official ratio. A large positive gap that lasts for several periods points to goods that may not sell at full price.' },
      { p: 'A large gap raises two separate worries. The first is a future write-down, which will hurt profit. The second is that this year’s profit is already flattered, because making more than you sell leaves fixed factory costs in inventory, as we saw with the frame maker.' },
      { h3: 'Look outside the accounts' },
      { p: 'Accounts are a photograph of one past date. Other sources tell you what is happening to the goods.' },
      { list: [
        '**The company’s own words:** the management commentary, earnings calls and quarterly reports often mention slow lines, discounts and stock clearance.',
        '**Competitors and suppliers:** if a rival writes down the same kind of product, ask why this company has not. A supplier reporting weak orders says the same from the other side.',
        '**Industry data and prices:** sales figures for the sector, commodity prices and prices of competing products.',
        '**What you can see for yourself:** discounts in shops and online, new models that make the old ones look dated, and how long a product has been on offer.'
      ] },
      { p: 'Expect the highest risk of write-downs where products age quickly (electronics, fashion), can spoil (food, some medicines) or depend on a volatile commodity price. Expect it to be low for goods with steady demand and long life, such as basic building materials.' },
      { trap: 'A rise in inventory is not bad in itself. It is a warning only when it outruns sales without a good reason. Compare growth rates, not amounts.' },
      { key: 'Growing raw materials often signal expected demand; growing finished goods with flat sales signal weak demand and a possible write-down, to be checked against outside evidence.' }
    ] },

    { id: 'ratios-together', h: 'Turnover, days and margin read together', los: [2], blocks: [
      { p: 'Three ratios describe how a company manages its stock. The Financial Analysis Techniques chapter covers the whole ratio family. Here we need only these three and what they say as a group.' },
      { table: { caption: 'The three inventory ratios', head: ['Ratio', 'Formula', 'What it says'], rows: [
        ['Inventory turnover', '`COGS ÷ Average inventory`', 'How many times the stock was sold and replaced in the year'],
        ['Days of inventory on hand', '`365 ÷ Inventory turnover`', 'How long the average item waits before it is sold'],
        ['Gross profit margin', '`Gross profit ÷ Revenue`', 'How much of each dollar of sales is left after the cost of the goods']
      ] } },
      { worked: { title: 'Worked example: Brindle in Year 2, on FIFO', setup: 'COGS $50,800, revenue $86,000, inventory $19,600 at the start and $20,800 at the end.',
        steps: [
          'Average inventory: `(19,600 + 20,800) ÷ 2 = 20,200`',
          'Turnover: `50,800 ÷ 20,200 = 2.515` times',
          'Days on hand: `365 ÷ 2.515 = 145.1` days',
          'Gross margin: `(86,000 − 50,800) ÷ 86,000 = 40.9%`'
        ],
        answer: 'An average bike waits about 145 days, nearly five months, before it is sold, and each $100 of sales leaves about $41 after the cost of the bike.' } },
      { p: 'Inventory turnover divides by an **average** because COGS is built up over a year while inventory is a figure for one day. Use COGS on top, not revenue. Revenue includes the profit margin, so it would overstate how fast the goods move.' },
      { h3: 'High turnover can be good or bad' },
      { p: 'High turnover may mean tight management and popular goods. It may also mean the shelves are too bare and customers leave with nothing, or that a write-down has shrunk the inventory. **To tell them apart, compare sales growth with the industry’s.** Low turnover may mean slow, ageing goods, or a deliberate build-up before a launch or an expected price rise.' },
      { table: { caption: 'Same ratio, different story', head: ['Turnover against peers', 'Other evidence', 'Likely reading'], rows: [
        ['High', 'Sales growth at or above the industry, no write-down', 'Efficient stock management'],
        ['High', 'Sales growth below the industry', 'Too little stock, sales being lost'],
        ['High', 'A large write-down in the notes', 'Not efficiency: value was lost'],
        ['Low', 'Sales flat and margin falling', 'Slow goods, discounting, more write-downs to come'],
        ['Low', 'Raw materials rising and a full order book', 'Preparing for growth']
      ] } },
      { h3: 'Turnover and margin usually trade off' },
      { p: 'A supermarket earns a thin margin on goods that move in days. A jeweller earns a wide margin on goods that wait for months. Both can be fine businesses. Comparing a company with a different kind of business therefore tells you nothing. What does tell you something is a company moving **away from** its own past or its close peers. When both the margin and the turnover fall together, the company is cutting prices and still failing to shift its goods.' },
      { eg: 'A market stall sells 100 apples a day at a profit of 5 cents each. An art gallery sells one painting a month at a profit of $2,000. Asking which has the better turnover misses the point. Asking why the stall now sells 60 apples a day, and at a profit of 3 cents, does not.' },
      { h3: 'Put companies on the same footing first' },
      { list: [
        '**Same method:** convert LIFO to FIFO with the reserve. FIFO and weighted average cannot be converted exactly from the notes, so treat small gaps between such companies with caution.',
        '**Same timing:** companies with different year ends may hold stock at different points of the season. Averaging quarterly figures helps.',
        '**Same content of cost:** one company may put warehousing and freight into COGS while another shows them as selling costs. That changes gross margin without any real difference.',
        '**Same standards:** remember that an IFRS company may have reversed a write-down that a US company could not.'
      ] },
      { trap: 'Days of inventory moves **opposite** to turnover. "Turnover rose" and "days fell" are the same fact. An option that says both rose is wrong.' },
      { key: 'Turnover, days and gross margin mean little alone; read them together, over time and against close peers, with sales growth and write-downs beside them.' }
    ] },

    { id: 'case', h: 'Case: is Tarn Appliances in trouble?', los: [0, 1, 2], blocks: [
      { p: 'Now use everything on one company. **Tarn Appliances** makes kitchen machines, reports under IFRS and uses FIFO. Management calls Year 3 "a year of consolidation, with inventory well positioned for future growth". Our job is to see whether the numbers agree.' },
      { table: { caption: 'Tarn Appliances, extracts ($ million). Inventory at the start of Year 1 was 130', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '900', '945', '955'],
        ['COGS', '585', '605', '640'],
        ['Raw materials', '40', '42', '40'],
        ['Work in progress', '30', '32', '27'],
        ['Finished goods', '70', '91', '148'],
        ['**Total inventory**', '**140**', '**165**', '**215**'],
        ['Write-downs included in COGS', '0', '0', '12'],
        ['Industry sales growth', '4%', '4%', '5%'],
        ['Close peers’ days of inventory', '82', '83', '83']
      ] } },
      { worked: { title: 'Step 1: the three ratios', setup: 'Average inventory uses the opening and closing totals of each year.',
        steps: [
          'Year 1: average `(130 + 140) ÷ 2 = 135`, turnover `585 ÷ 135 = 4.33`, days `365 ÷ 4.33 = 84.2`, gross margin `315 ÷ 900 = 35.0%`',
          'Year 2: average `(140 + 165) ÷ 2 = 152.5`, turnover `605 ÷ 152.5 = 3.97`, days `365 ÷ 3.97 = 92.0`, gross margin `340 ÷ 945 = 36.0%`',
          'Year 3: average `(165 + 215) ÷ 2 = 190`, turnover `640 ÷ 190 = 3.37`, days `365 ÷ 3.37 = 108.4`, gross margin `315 ÷ 955 = 33.0%`'
        ],
        answer: 'An average machine waits 24 days longer than two years ago, while close peers have stayed at about 83 days. The margin first rose and then fell. (Days are worked from the unrounded turnover.)' } },
      { fig: { type: 'line', title: 'Tarn’s days of inventory pull away from its peers', x: 'Year', y: 'Days of inventory on hand', series: [{ name: 'Tarn', pts: [[1, 84.2], [2, 92.0], [3, 108.4]] }, { name: 'Close peers', pts: [[1, 82], [2, 83], [3, 83]], dash: true }] } },
      { worked: { title: 'Step 2: which stock is growing?', setup: 'Compare finished goods with sales in Year 3.',
        steps: [
          'Finished goods growth: `148 ÷ 91 − 1 = 62.6%`',
          'Sales growth: `955 ÷ 945 − 1 = 1.1%`, against 5% for the industry',
          'Raw materials went from 42 to 40 and work in progress from 32 to 27, so both fell'
        ],
        answer: 'Unsold machines are piling up, the factory is buying and starting less, and Tarn is losing ground to rivals. A company preparing for growth would be stocking raw materials. The pattern contradicts "well positioned for future growth".' } },
      { worked: { title: 'Step 3: what does the write-down explain?', setup: 'COGS of 640 includes a 12 write-down.',
        steps: [
          'COGS without it: `640 − 12 = 628`',
          'Gross margin without it: `(955 − 628) ÷ 955 = 327 ÷ 955 = 34.2%`',
          'So of the fall from 36.0% to 33.0%, about 1.3 points is the write-down and about 1.7 points is something else'
        ],
        answer: 'The write-down explains less than half of the drop. The rest suggests price cuts or higher unit costs. The margin is under pressure even before any loss of value.' } },
      { worked: { title: 'Step 4: is the write-down big enough?', setup: 'Estimate how much stock Tarn would need if it still held 84.2 days’ worth.',
        steps: [
          'COGS a day, without the write-down: `628 ÷ 365 = 1.7205`',
          'Stock for 84.2 days: `1.7205 × 84.2 = 144.9`',
          'Excess stock: `215 − 144.9 = 70.1`',
          'If the excess had to be cleared at an NRV 25% below its carrying amount, the further write-down would be `0.25 × 70.1 = 17.5`'
        ],
        answer: 'A further charge of about 17.5 is plausible, on top of the 12 already taken. The 25% is our assumption, and an analyst would try several. The point is the size of the risk, which management has not mentioned.' } },
      { p: 'Look back at Year 2 with this in mind. The margin rose to 36.0% in the same year that finished goods jumped by `91 ÷ 70 − 1 = 30.0%` on sales growth of 5%. Part of that better margin may only have been fixed factory cost parked in unsold machines. The warning was there a year early for anyone who read the note.' },
      { fig: { type: 'flow', title: 'The analyst’s route through an inventory note', steps: [['Method', 'Same as peers? If not, convert or adjust'], ['Ratios', 'Turnover, days and margin over time and against peers'], ['Classes', 'Which stage is growing, and faster than sales?'], ['Write-downs', 'Strip out, then ask whether they are enough'], ['Outside evidence', 'Prices, rivals, new models, management’s words'], ['Forecast', 'Adjust next year’s margin, profit and cash']] } },
      { p: 'The conclusion for a forecast: assume a lower gross margin next year, allow for a further write-down, and expect weaker operating cash flow, because cash has gone into machines nobody has bought. If Tarn later sells written-down goods, or reverses the charge, do not mistake the better margin for a recovery. And remember the limits of the evidence. If Tarn showed a signed order from a large retailer for delivery next month, the same numbers would tell a different story.' },
      { tip: 'When a short exam case gives you inventory data, check in this order: method, then growth against sales, then write-downs. Most questions turn on one of those three.' },
      { key: 'Tarn’s slower turnover, falling margin and swelling finished goods point to weak demand and a write-down that is probably too small, whatever management says.' }
    ] }
  ],
  recap: [
    'Opening inventory plus purchases equals COGS plus closing inventory, so any change to closing inventory changes profit by the same amount before tax.',
    'Inventory cost includes purchase, conversion and other costs needed to bring goods to their place and condition; abnormal waste, finished goods storage, administration and selling costs are expensed.',
    'FIFO puts the oldest costs in COGS, LIFO the newest and weighted average a blend; specific identification is for goods that are not interchangeable.',
    'FIFO gives the same answer under periodic and perpetual records; LIFO and weighted average do not.',
    'When costs rise, FIFO shows lower COGS and higher profit, inventory and tax; LIFO shows lower tax and so higher operating cash flow.',
    'When costs rise, FIFO has the better margins, current ratio and debt to equity, and LIFO the higher inventory turnover; when costs fall, all of this reverses.',
    'The inventory method affects cash only through tax.',
    'FIFO inventory is LIFO inventory plus the LIFO reserve; FIFO COGS is LIFO COGS minus the increase in the reserve.',
    'A LIFO liquidation brings old low costs into COGS and lifts profit once, so analysts remove it.',
    'Inventory is carried at the lower of cost and NRV, where NRV is selling price less costs to complete and costs to sell.',
    'A write-down cuts profit, assets and equity, worsens margin, current ratio and leverage, but raises inventory turnover without any real improvement.',
    'IFRS allows a write-down to be reversed up to its original amount; US GAAP does not; LIFO is allowed only under US GAAP.',
    'Finished goods growing much faster than sales point to weak demand and possible write-downs; growing raw materials often point to expected demand.',
    'Read turnover, days on hand and gross margin together, against peers on the same method, with sales growth and write-downs beside them.'
  ],
  formulas: [
    ['Inventory equation', 'COGS = Opening inventory + Purchases − Closing inventory'],
    ['Weighted average unit cost', 'Average unit cost = Cost of goods available for sale ÷ Units available for sale'],
    ['Net realisable value', 'NRV = Estimated selling price − Estimated costs of completion − Estimated selling costs'],
    ['LIFO reserve', 'LIFO reserve = FIFO inventory − LIFO inventory'],
    ['FIFO inventory from LIFO', 'FIFO inventory = LIFO inventory + LIFO reserve'],
    ['FIFO COGS from LIFO', 'FIFO COGS = LIFO COGS − (Closing LIFO reserve − Opening LIFO reserve)'],
    ['Market limits (US GAAP, LIFO and retail method)', 'Ceiling = NRV; Floor = NRV − Normal profit margin'],
    ['Inventory turnover', 'Inventory turnover = COGS ÷ Average inventory'],
    ['Days of inventory on hand', 'Days of inventory on hand = 365 ÷ Inventory turnover'],
    ['Gross profit margin', 'Gross profit margin = Gross profit ÷ Revenue'],
    ['Growth gap (rule of thumb)', 'Growth gap = Finished goods growth − Sales growth']
  ],
  glossary: [
    ['Inventory', 'Goods held for sale, goods being made and the materials to make them.'],
    ['Cost of goods sold (COGS)', 'The cost of the goods sold in the period, also called cost of sales.'],
    ['Cost of goods available for sale', 'Opening inventory plus purchases (or goods manufactured) in the period.'],
    ['Capitalise', 'Record a cost as an asset now and expense it later.'],
    ['Normal capacity', 'The output a factory expects on average, used to share out fixed production overheads.'],
    ['FIFO', 'First-in, first-out: the oldest costs go to COGS and the newest stay in inventory.'],
    ['LIFO', 'Last-in, first-out: the newest costs go to COGS and the oldest stay in inventory; US GAAP only.'],
    ['Weighted average cost', 'Every unit carries the same cost: total cost divided by total units.'],
    ['Specific identification', 'Each item keeps its own actual cost; used for goods that are not interchangeable.'],
    ['Periodic system', 'COGS is worked out once at the end of the period from a stock count.'],
    ['Perpetual system', 'Inventory and COGS are updated at every purchase and sale.'],
    ['Inventory cost inflation', 'A rise over time in the unit cost a company pays for its inventory; a fall is deflation.'],
    ['LIFO conformity rule', 'US tax rule that a company using LIFO for tax must also use it in its financial statements.'],
    ['LIFO reserve', 'FIFO inventory minus LIFO inventory on the same date.'],
    ['LIFO liquidation', 'Selling more than is bought, so old LIFO layers reach COGS.'],
    ['Net realisable value (NRV)', 'Expected selling price less the costs to finish and to sell.'],
    ['Write-down', 'Reducing inventory below cost to NRV or market, with the loss expensed at once.'],
    ['Reversal', 'Undoing a write-down when NRV recovers; allowed under IFRS up to the original write-down.'],
    ['Valuation allowance', 'A separate account deducted from inventory cost to show the write-down.'],
    ['Lower of cost or market', 'The US test for LIFO and retail-method inventory, using replacement cost between a ceiling and a floor.'],
    ['Work in progress', 'Goods that have entered production and are not yet finished.'],
    ['Inventory turnover', 'COGS divided by average inventory: how many times stock is replaced in a year.'],
    ['Days of inventory on hand', 'How long an average item waits before it is sold: 365 divided by turnover.']
  ],
  checks: [
    ['30+80-25', '85'], ['10000+60000-12000', '58,000'], ['10000+60000-15000', '55,000'], ['12000+60000-12000', '60,000'], ['15000+60000-12000', '63,000'],
    ['60000/10000', '6'], ['60000*0.8', '48,000'], ['60000*0.2', '12,000'],
    ['100*200+120*220+80*245', '66,000'], ['66000-80*245', '46,400'], ['80*245', '19,600'], ['66000/300', '220'], ['66000*220/300', '48,400'], ['66000*80/300', '17,600'],
    ['(200+220+245)/3', '221.67'], ['66000-80*200', '50,000'], ['80*200', '16,000'], ['66000-(10*200+40*220+30*245)', '47,850'], ['66000-47850', '18,150'],
    ['70*200+90*220+60*245', '48,500'], ['66000-48500', '17,500'], ['(30*200+26400)/150', '216'], ['90*216', '19,440'], ['60*216', '12,960'], ['(60*216+19600)/140', '232.5714'],
    ['60*(60*216+19600)/140', '13,954.29'], ['80*(60*216+19600)/140', '18,605.71'], ['66000-80*(60*216+19600)/140', '47,394.29'],
    ['220*400', '88,000'], ['88000-46400', '41,600'], ['88000-48400', '39,600'], ['88000-50000', '38,000'], ['88000-46400-10400', '31,200'], ['88000-48400-10400', '29,200'], ['88000-50000-10400', '27,600'],
    ['31200*0.25', '7,800'], ['29200*0.25', '7,300'], ['27600*0.25', '6,900'], ['31200*0.75', '23,400'], ['29200*0.75', '21,900'], ['27600*0.75', '20,700'],
    ['88000-66000-10400', '11,600'], ['23400-19600', '3,800'], ['21900-17600', '4,300'], ['20700-16000', '4,700'], ['0.25*(50000-46400)', '900'],
    ['40000+3800', '43,800'], ['40000+4300', '44,300'], ['40000+4700', '44,700'], ['43800+19600', '63,400'], ['44300+17600', '61,900'], ['44700+16000', '60,700'], ['63400-20000', '43,400'], ['61900-20000', '41,900'], ['60700-20000', '40,700'], ['63400-60700', '2,700'],
    ['100*41600/88000', '47.27'], ['100*39600/88000', '45.00'], ['100*38000/88000', '43.18'], ['100*23400/88000', '26.59'], ['100*21900/88000', '24.89'], ['100*20700/88000', '23.52'],
    ['100*23400/43400', '53.9'], ['100*21900/41900', '52.3'], ['100*20700/40700', '50.9'], ['63400/20000', '3.170'], ['61900/20000', '3.095'], ['60700/20000', '3.035'],
    ['43800/20000', '2.190'], ['44300/20000', '2.215'], ['44700/20000', '2.235'], ['46400/19600', '2.367'], ['48400/17600', '2.750'], ['50000/16000', '3.125'],
    ['365*19600/46400', '154.2'], ['365*17600/48400', '132.7'], ['365*16000/50000', '116.8'], ['88000/63400', '1.388'], ['88000/61900', '1.422'], ['88000/60700', '1.450'],
    ['20000/43400', '0.461'], ['20000/41900', '0.477'], ['20000/40700', '0.491'],
    ['100*245+120*220+80*200', '66,900'], ['66900-80*200', '50,900'], ['66900/300', '223'], ['220*223', '49,060'], ['80*223', '17,840'], ['66900-80*245', '47,300'], ['88000-50900', '37,100'], ['88000-49060', '38,940'], ['88000-47300', '40,700'],
    ['37100-10400', '26,700'], ['40700-10400', '30,300'], ['26700*0.25', '6,675'], ['30300*0.25', '7,575'],
    ['19600-16000', '3,600'], ['200*260', '52,000'], ['19600+52000-80*260', '50,800'], ['80*260', '20,800'], ['80*260-80*200', '4,800'], ['52000-50800', '1,200'], ['1200*0.75', '900'], ['4800*0.75', '3,600'],
    ['700/105', '6.67'], ['365*105/700', '54.75'], ['552/120', '4.60'], ['365*120/552', '79.35'], ['100*(800-552)/800', '31.0'], ['700-15', '685'], ['(140+165)/2', '152.5'], ['685/152.5', '4.49'], ['365*152.5/685', '81.3'], ['100*(1000-685)/1000', '31.5'],
    ['16000+140*270-20*200', '49,800'], ['200*270', '54,000'], ['60*(270-200)', '4,200'], ['200*440', '88,000'], ['88000-49800', '38,200'], ['100*38200/88000', '43.4'], ['100*(440-270)/440', '38.6'], ['200*430', '86,000'], ['100*(430-260)/430', '39.5'],
    ['20*270', '5,400'], ['20*270-20*200', '1,400'], ['4800-1400', '3,400'], ['20800+140*270-20*270', '53,200'], ['88000-53200', '34,800'], ['100*34800/88000', '39.5'],
    ['420-20', '400'], ['850-60-40', '750'], ['125-20', '105'], ['10*150+30*5', '1,650'], ['20*270+10*900+30*110', '17,700'], ['20*270+10*750+30*105', '16,050'], ['20*400+10*750+30*105', '18,650'],
    ['320+30', '350'], ['100*150/500', '30.0'], ['100*180/500', '36.0'], ['100*80/500', '16.0'], ['100*50/500', '10.0'], ['170/100', '1.70'], ['350/50', '7.00'], ['320/80', '4.00'], ['250/150', '1.67'], ['250/120', '2.08'], ['120/100', '1.20'], ['365/4', '91.25'], ['365/7', '52.14'], ['500/400', '1.25'], ['500/370', '1.35'],
    ['10*(900-750)', '1,500'], ['10*(950-750)', '2,000'], ['10*(950-900)', '500'], ['10*(820-750)', '700'], ['95-15', '80'], ['100-88', '12'],
    ['(19600+20800)/2', '20,200'], ['50800/20200', '2.515'], ['365*20200/50800', '145.1'], ['100*(86000-50800)/86000', '40.9'],
    ['585/135', '4.33'], ['365*135/585', '84.2'], ['100*(900-585)/900', '35.0'], ['605/152.5', '3.97'], ['365*152.5/605', '92.0'], ['100*(945-605)/945', '36.0'], ['640/190', '3.37'], ['365*190/640', '108.4'], ['100*(955-640)/955', '33.0'],
    ['100*(148/91-1)', '62.6'], ['100*(955/945-1)', '1.1'], ['100*(955-628)/955', '34.2'], ['100*12/955', '1.3'], ['100*(340/945-327/955)', '1.7'], ['628/365', '1.7205'], ['628/365*84.2', '144.9'], ['215-628/365*84.2', '70.1'], ['0.25*(215-628/365*84.2)', '17.5'], ['100*(91/70-1)', '30.0']
  ]
});
