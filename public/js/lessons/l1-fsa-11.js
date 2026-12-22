/* Level I Financial Statement Analysis, Learning Module 11: Financial Analysis Techniques.
   Original teaching text written for this site. */
LESSON('r1-fsa-11', {
  minutes: 100,
  why: 'The earlier chapters taught you how the financial statements are built. This one teaches you how to question them. You take one invented company, turn its statements into percentages and ratios, find out what is getting better and what is getting worse, and then break its return on equity into parts to see what is really driving it. You finish by using the same ratios to forecast next year. These tools come back in equity, fixed income and every later level.',
  before: ['r1-fsa-02', 'r1-fsa-03', 'r1-fsa-05'],
  outcomes: [
    'Describe the main tools of financial analysis (ratios, common-size statements, graphs and regression), what each is good for and where each can mislead',
    'Calculate and interpret activity, liquidity, solvency and profitability ratios',
    'Describe how ratios relate to one another and evaluate a company by reading them together',
    'Break return on equity into its parts with DuPont analysis, and explain how a change in each part changes the return',
    'Describe the ratios that matter in particular industries and what they are used for',
    'Describe how ratios, common-size data, sensitivity analysis, scenarios and simulation are used to model and forecast earnings'
  ],
  sections: [
    { id: 'what-ratios-do', h: 'What a ratio does, and what it cannot do', los: [0], blocks: [
      { p: 'Two friends each spent $600 on rent last month. Is that a lot? You cannot say until you know what they earn. If one earns $1,500 and the other $6,000, the first spends 40% of income on rent and the second 10%. The raw number told you almost nothing. The comparison told you who is under strain.' },
      { p: 'Financial analysis works the same way. A **financial ratio** divides one number from the statements by another, so that the result has a meaning the two numbers do not have alone. Profit of $100 million is neither good nor bad. Profit of $100 million on $1,200 million of sales, when it used to be higher, is a finding.' },
      { def: ['Financial ratio', 'One financial quantity divided by another, chosen so that the result says something about the company’s activity, liquidity, solvency, profitability or value.'] },
      { h3: 'Where ratios fit in an analysis' },
      { p: 'An analyst starts with a question, not with a calculator. "Can this company repay a five-year loan?" needs different ratios from "Will profit grow faster than sales?" The question tells you which numbers to collect, the numbers become ratios, and the ratios then have to be explained.' },
      { fig: { type: 'flow', title: 'From a question to a conclusion', steps: [['Question', 'What decision is this for?'], ['Collect', 'Statements, notes, industry data'], ['Process', 'Adjust, common-size, ratios, graphs'], ['Interpret', 'Why did it change? Will it last?'], ['Conclude', 'Report, then update later']] } },
      { p: 'A ratio is a signal, not an answer. A falling profit margin tells you something happened. It does not tell you whether prices were cut, costs rose, or the company moved into a different business. The analyst’s real work is the "why" that comes after the number.' },
      { h3: 'What a ratio must be compared with' },
      { list: [
        '**The company’s own past.** This is trend analysis (also called time-series analysis). Is the ratio improving or getting worse?',
        '**Other companies.** This is cross-sectional analysis: comparing several companies, or one company with its industry, at the same point in time.',
        '**Its own goals and promises.** Has management met the targets it announced? Is it inside the limits its lenders set?',
        '**The economy.** In a recession, a small fall in margin may be a good result. In a boom it may be a poor one.'
      ] },
      { h3: 'The limits of ratio analysis' },
      { p: 'Exam questions like to ask which statement is a limitation. Learn the reasons, and the list looks after itself.' },
      { list: [
        '**Mixed businesses.** A group that owns supermarkets and an insurance company has no natural industry average. Its group ratios blend things that should not be blended. Segment data helps, and we reach it later.',
        '**Different accounting choices.** One company uses FIFO for inventory and its rival uses LIFO. One stretches depreciation over twenty years and the other over ten. Their ratios differ even if their businesses are identical, so adjust first.',
        '**Ratios can disagree.** One ratio may say a company is safe while another says it is not. You need several, read together.',
        '**Judgement is needed.** There is no single right value for a ratio. A sensible range depends on the industry, the strategy and the moment.',
        '**Balance sheets are snapshots.** A shop that closes its books just after its busy season shows little inventory and plenty of cash. A few weeks earlier it looked very different.',
        '**Definitions vary.** Two data providers can publish two different "debt to equity" figures for one company. Check how each was built before comparing.'
      ] },
      { trap: 'A high ratio is not automatically a good one, and a low one is not automatically bad. "Higher inventory turnover is always better" is false: it can mean the shelves are empty and sales are being lost.' },
      { key: 'A ratio gives a number its context, but it only becomes a finding when it is compared with something and explained.' }
    ] },

    { id: 'brindle', h: 'Meet the company: Brindle Cookware’s statements', los: [0, 1], blocks: [
      { p: 'One invented company will carry us through the chapter. **Brindle Cookware** buys pots, pans and knives from factories. It sells them through its own shops and, in larger volumes, to other retailers. All amounts are in $ millions. In Year 2 management announced a "growth year". Let us see what kind of growth it was.' },
      { table: { caption: 'Brindle Cookware: income statement ($ millions)', head: ['Line', 'Year 1', 'Year 2'], rows: [
        ['Revenue', '1,000', '1,200'],
        ['Cost of goods sold (COGS)', '600', '744'],
        ['Gross profit', '400', '456'],
        ['Selling, general and administrative (SG&A)', '224', '258'],
        ['Depreciation', '40', '50'],
        ['Operating profit (EBIT)', '136', '148'],
        ['Interest expense', '8', '18'],
        ['Profit before tax (EBT)', '128', '130'],
        ['Income tax', '32', '30'],
        ['Net income', '96', '100']
      ] } },
      { p: '**EBIT** is earnings before interest and tax, and we treat it as the same thing as operating profit because Brindle has no other income. **EBT** is earnings before tax. **EBITDA** adds depreciation and amortisation back to EBIT: `136 + 40 = 176` in Year 1 and `148 + 50 = 198` in Year 2.' },
      { table: { caption: 'Brindle Cookware: balance sheets at year end ($ millions)', head: ['Line', 'Year 0', 'Year 1', 'Year 2'], rows: [
        ['Cash', '50', '60', '30'],
        ['Short-term marketable investments', '20', '20', '10'],
        ['Trade receivables', '90', '110', '190'],
        ['Inventory', '110', '130', '230'],
        ['Total current assets', '270', '320', '460'],
        ['Property, plant and equipment, net', '370', '400', '540'],
        ['Intangible assets', '40', '40', '40'],
        ['Total assets', '680', '760', '1,040'],
        ['Trade payables', '60', '64', '116'],
        ['Accrued expenses', '30', '36', '44'],
        ['Short-term debt', '10', '20', '100'],
        ['Total current liabilities', '100', '120', '260'],
        ['Long-term debt', '120', '160', '320'],
        ['Other long-term liabilities', '20', '20', '20'],
        ['Total equity', '440', '460', '440'],
        ['Total liabilities and equity', '680', '760', '1,040']
      ] } },
      { p: 'Equity moved like this in Year 2: it opened at 460, net income added 100, dividends took out 40 and share buybacks took out 80, which leaves 440. Year 0 is there because many ratios need an opening balance as well as a closing one.' },
      { h3: 'Averages: the rule behind most ratios' },
      { p: 'The income statement covers a whole year, like a film. The balance sheet shows one day, like a photograph. When a ratio puts a film number over a photograph number, one photograph may not be typical of the year. So we use the **average** of the opening and closing balances.' },
      { formula: 'Average balance = (Opening balance + Closing balance) ÷ 2', name: 'Average balance for a mixed ratio', where: 'Use it when one side of the ratio comes from the income statement and the other from the balance sheet.' },
      { table: { caption: 'Brindle’s average balances, used all chapter ($ millions)', head: ['Average of', 'Year 1', 'Year 2'], rows: [
        ['Receivables', '100', '150'],
        ['Inventory', '120', '180'],
        ['Trade payables', '62', '90'],
        ['Net fixed assets', '385', '470'],
        ['Total assets', '720', '900'],
        ['Total equity', '450', '450']
      ] } },
      { tip: 'Both parts from the balance sheet (current ratio, debt to equity)? Use the year-end figures. One part from each statement (turnover, return on assets, return on equity)? Use the average. If a question gives only one balance sheet, use that figure.' },
      { trap: 'When a question gives you two balance sheets and asks for a turnover or a return, the answer using only the closing balance will be one of the wrong options. Look for the average first.' },
      { key: 'Use year-end figures when both numbers come from the balance sheet, and average balances when an income statement number meets a balance sheet number.' }
    ] },

    { id: 'common-size', h: 'Common-size statements: vertical and horizontal', los: [0, 2], blocks: [
      { p: 'A corner shop and a supermarket chain cannot be compared in dollars. They can be compared in cents: of each dollar of sales, how many cents go on stock, on wages, on rent? That is the idea of a **common-size statement**. Every line becomes a percentage of one chosen line, so size drops out.' },
      { h3: 'Vertical common-size: one statement, one base' },
      { p: 'In **vertical common-size analysis** every line of the income statement is divided by revenue, and every line of the balance sheet is divided by total assets. You read down the page to see the make-up of the statement, then across to see how the make-up has changed.' },
      { formula: 'Common-size income statement line = Line item ÷ Revenue; Common-size balance sheet line = Line item ÷ Total assets', name: 'Vertical common-size percentages', where: 'Multiply by 100 to show each as a percentage.' },
      { table: { caption: 'Brindle and a larger rival, Halden Home: each line as a percentage of revenue', head: ['Line', 'Brindle Year 1', 'Brindle Year 2', 'Halden Year 2'], rows: [
        ['Revenue', '100.0%', '100.0%', '100.0%'],
        ['COGS', '60.0%', '62.0%', '63.0%'],
        ['Gross profit', '40.0%', '38.0%', '37.0%'],
        ['SG&A', '22.4%', '21.5%', '20.5%'],
        ['Depreciation', '4.0%', '4.2%', '4.0%'],
        ['EBIT', '13.6%', '12.3%', '12.5%'],
        ['Interest', '0.8%', '1.5%', '0.5%'],
        ['Tax', '3.2%', '2.5%', '3.0%'],
        ['Net income', '9.6%', '8.3%', '9.0%']
      ] } },
      { p: 'Brindle’s profit rose from 96 to 100, which sounds fine. The percentages tell a different story. Each dollar of sales used to leave 9.6 cents of profit and now leaves 8.3 cents. The biggest cause is COGS, which climbed from 60 to 62 cents. SG&A helped a little, falling from 22.4 to 21.5 cents, and interest nearly doubled its share.' },
      { p: 'Halden Home has revenue of $6,000 million, five times Brindle’s, yet the two sit side by side without trouble. This is common-size used for **cross-sectional analysis**. Brindle used to earn more per dollar of sales than Halden and now earns less.' },
      { table: { caption: 'Brindle’s balance sheet as a percentage of total assets', head: ['Line', 'Year 1', 'Year 2'], rows: [
        ['Cash and short-term investments', '10.5%', '3.8%'],
        ['Trade receivables', '14.5%', '18.3%'],
        ['Inventory', '17.1%', '22.1%'],
        ['Property, plant and equipment', '52.6%', '51.9%'],
        ['Intangible assets', '5.3%', '3.8%'],
        ['Current liabilities', '15.8%', '25.0%'],
        ['Long-term debt', '21.1%', '30.8%'],
        ['Other long-term liabilities', '2.6%', '1.9%'],
        ['Equity', '60.5%', '42.3%']
      ] } },
      { p: 'The balance sheet has changed its character. Cash has turned into receivables and inventory. Equity used to fund 60.5% of the assets and now funds 42.3%, with debt and suppliers filling the gap.' },
      { h3: 'Horizontal common-size: one line followed through time' },
      { p: 'In **horizontal common-size analysis** you pick a base year, set every line to 100 in that year, and express later years against it. It answers a different question: which lines are growing faster than others?' },
      { formula: 'Horizontal index = Amount this year ÷ Amount in the base year × 100', name: 'Horizontal common-size index' },
      { worked: { title: 'Worked example: horizontal analysis of Brindle, Year 1 = 100', setup: 'Compare the growth of revenue with the growth of the balance sheet lines that serve it.',
        steps: [
          'Revenue: `1,200 ÷ 1,000 × 100 = **120.0**`, growth of 20%',
          'Receivables: `190 ÷ 110 × 100 = **172.7**`, growth of 72.7%',
          'Inventory: `230 ÷ 130 × 100 = **176.9**`, growth of 76.9%',
          'Total assets: `1,040 ÷ 760 × 100 = **136.8**`, growth of 36.8%',
          'Total debt (short plus long term): `420 ÷ 180 × 100 = **233.3**`, growth of 133.3%',
          'Equity: `440 ÷ 460 × 100 = **95.7**`, a fall of 4.3%'
        ],
        answer: 'Sales grew by a fifth, while the money customers owe and the goods on the shelves both grew by about three quarters. That mismatch is the most important clue in the whole set.' } },
      { p: 'Receivables growing much faster than revenue can mean that customers are being given longer to pay, that they are struggling to pay, or that sales were recorded too early. Inventory growing much faster than sales can mean goods that are not selling. The previous chapter on reporting quality treats both as warning signs.' },
      { trap: 'Vertical common-size on the balance sheet uses **total assets**, not equity and not revenue. Horizontal common-size uses the **same line in the base year**. Exam options swap these bases.' },
      { key: 'Vertical common-size divides by revenue or total assets to show make-up; horizontal common-size divides by a base year to show relative growth.' }
    ] },

    { id: 'graphs-regression', h: 'Graphs and regression: seeing the pattern', los: [0], blocks: [
      { p: 'A table of forty numbers hides a trend that one picture shows in a second. Graphs do not add information. They make comparisons quick, and they show changes in direction that are easy to miss in columns.' },
      { list: [
        '**Line graphs** suit a change through time, such as revenue over ten years. The slope shows how fast something moves.',
        '**Pie charts** suit the make-up of a total at one date, such as the share of sales by product.',
        '**Stacked column graphs** show a total and its make-up through several periods at once, such as total assets split into cash, receivables, inventory and property each year.'
      ] },
      { p: 'Here is the clue from the last section as a picture. Brindle’s revenue in Year 0 was 920, which is `920 ÷ 1,000 × 100 = 92.0` on the Year 1 base.' },
      { fig: { type: 'line', title: 'Brindle’s receivables and inventory ran away from its sales (Year 1 = 100)', x: 'Year', y: 'Index, Year 1 = 100', series: [
        { name: 'Revenue', pts: [[0, 92], [1, 100], [2, 120]] },
        { name: 'Receivables', pts: [[0, 81.8], [1, 100], [2, 172.7]] },
        { name: 'Inventory', pts: [[0, 84.6], [1, 100], [2, 176.9]], dash: true }
      ], note: 'The three lines moved together until Year 1. The gap that opens in Year 2 is what needs an explanation.' } },
      { trap: 'Always check the vertical axis. An axis that starts at 95 instead of zero makes a 2% change look dramatic. On a stacked column graph, only the bottom layer has a flat base, so changes in the upper layers are harder to judge.' },
      { h3: 'Regression' },
      { p: '**Regression** estimates the average relationship between two things from past data. An analyst might find that a retailer’s sales growth has tended to move with growth in the whole economy. The estimated line can then turn an economic forecast into a sales forecast. The Quantitative Methods chapter on simple linear regression teaches the method. Here you only need what it is used for.' },
      { worked: { title: 'Worked example: using a regression line', setup: 'Past data for Brindle give: sales growth is `2.0% + 3.2 × G`, where `G` is growth in GDP, the total output of the economy. Economists expect GDP to grow 2.5% next year.',
        steps: [
          'Effect of the economy: `3.2 × 2.5% = 8.0%`',
          'Add the constant: `2.0% + 8.0% = **10.0%**`'
        ],
        answer: 'The relationship points to sales growth of about 10%. We will use this figure when we forecast Year 3.' } },
      { p: 'Regression can also flag trouble. If sales normally track the economy closely and one year they do not, something unusual is happening and deserves a look. The usual warnings apply: a past relationship can break, and two things can move together without one causing the other.' },
      { key: 'Graphs make comparisons and turning points visible; regression measures a past relationship so that it can support a forecast.' }
    ] },

    { id: 'activity', h: 'Activity ratios: how fast working capital turns', los: [1], blocks: [
      { p: 'Picture two fruit stalls that each keep $100 of fruit on the table. One sells its table once a week, the other every day. The second makes seven times the sales from the same $100. **Activity ratios** (also called asset utilisation or operating efficiency ratios) measure this: how much business a company gets from the assets it holds.' },
      { p: 'Most of them come in pairs. A **turnover** says how many times a year something is used up and replaced. The matching **number of days** says how long one round takes. They hold the same information, because days are the length of the year divided by the turnover.' },
      { formula: 'Number of days = Days in the period ÷ Turnover', name: 'From turnover to days', where: 'This chapter uses 365 days. If the figures cover one quarter, use the days in the quarter.' },
      { h3: 'Inventory' },
      { formula: 'Inventory turnover = COGS ÷ Average inventory; DOH = 365 ÷ Inventory turnover', name: 'Inventory turnover and days of inventory on hand', vars: [['COGS', 'cost of goods sold for the year'], ['DOH', 'days of inventory on hand: how long goods sit before being sold']], where: 'COGS goes on top, not revenue, because inventory is recorded at cost. Cost must be compared with cost.' },
      { h3: 'Receivables' },
      { p: 'When a customer buys on credit, the amount owed is a **receivable**. The matching pair of ratios tells you how long customers take to pay.' },
      { formula: 'Receivables turnover = Revenue ÷ Average receivables; DSO = 365 ÷ Receivables turnover', name: 'Receivables turnover and days of sales outstanding', vars: [['DSO', 'days of sales outstanding: how long customers take to pay']], where: 'Ideally use credit sales only. Companies rarely disclose them, so total revenue is normally used.' },
      { h3: 'Payables' },
      { p: 'On the other side, the company itself owes its suppliers. These are **trade payables**. Here the top of the ratio is **purchases**: what was bought in the year. The statements rarely show purchases, but you can work them out. Goods sold came either from new purchases or from running down stock.' },
      { formula: 'Purchases = COGS + Closing inventory − Opening inventory', name: 'Purchases from the statements' },
      { formula: 'Payables turnover = Purchases ÷ Average trade payables; Days of payables = 365 ÷ Payables turnover', name: 'Payables turnover and number of days of payables', where: 'Days of payables says how long the company takes to pay its suppliers. If purchases cannot be found, COGS is used as a stand-in.' },
      { worked: { title: 'Worked example: Brindle’s Year 1 activity ratios', setup: 'COGS 600, revenue 1,000, average inventory 120, average receivables 100, average payables 62, inventory up from 110 to 130.',
        steps: [
          'Inventory turnover: `600 ÷ 120 = 5.00` times. DOH: `365 ÷ 5.00 = **73.0**` days',
          'Receivables turnover: `1,000 ÷ 100 = 10.00` times. DSO: `365 ÷ 10.00 = **36.5**` days',
          'Purchases: `600 + 130 − 110 = 620`',
          'Payables turnover: `620 ÷ 62 = 10.00` times. Days of payables: `365 ÷ 10.00 = **36.5**` days'
        ],
        answer: 'In Year 1 a pan sat for 73.0 days before it was sold, the customer paid 36.5 days later, and Brindle paid its own suppliers after 36.5 days.' } },
      { worked: { title: 'Worked example: the same ratios in Year 2', setup: 'COGS 744, revenue 1,200, average inventory 180, average receivables 150, average payables 90, inventory up from 130 to 230.',
        steps: [
          'Inventory turnover: `744 ÷ 180 = 4.13` times. DOH: `365 ÷ (744 ÷ 180) = **88.3**` days',
          'Receivables turnover: `1,200 ÷ 150 = 8.00` times. DSO: `365 ÷ 8.00 = **45.6**` days',
          'Purchases: `744 + 230 − 130 = 844`',
          'Payables turnover: `844 ÷ 90 = 9.38` times. Days of payables: `365 ÷ (844 ÷ 90) = **38.9**` days'
        ],
        answer: 'Goods sit about 15 days longer and customers take about 9 days longer to pay. Brindle now waits only about 2 days longer before paying its suppliers.' } },
      { h3: 'Reading them' },
      { table: { caption: 'Two stories behind the same number', head: ['Ratio', 'The good story', 'The bad story', 'How to tell'], rows: [
        ['High inventory turnover (low DOH)', 'Tight stock control', 'Too little stock, lost sales', 'Is sales growth at or above the industry’s?'],
        ['Low inventory turnover (high DOH)', 'Stocking up for a known order', 'Slow or out-of-date goods', 'Read the notes for write-downs'],
        ['High receivables turnover (low DSO)', 'Quick, efficient collection', 'Credit terms too strict, customers lost', 'Compare sales growth with rivals'],
        ['Low receivables turnover (high DSO)', 'A deliberate offer of longer credit', 'Customers cannot pay', 'Compare DSO with the terms offered'],
        ['High days of payables', 'Generous supplier terms', 'Trouble paying on time', 'Is there cash in hand? Do ratios agree?']
      ] } },
      { p: 'DSO means most when set against the company’s own **credit terms**. If Brindle asks customers to pay within 30 days, a DSO of 45.6 says the typical customer pays about two weeks late. If the terms are 60 days, the same 45.6 is healthy.' },
      { p: 'There is one more thing hidden in Year 2. The average receivables figure blends a normal opening balance with a swollen closing one. Using only the closing figure, DSO is `190 ÷ 1,200 × 365 = 57.8` days. The average is the standard method, and it is what the exam wants. A careful analyst still looks at the year-end figure, because it shows where things are heading.' },
      { trap: 'Match the top to the bottom: inventory with COGS, receivables with revenue, payables with purchases. A wrong option will nearly always be built by putting revenue over inventory.' },
      { key: 'Turnover counts the rounds in a year and days measure one round; use COGS for inventory, revenue for receivables and purchases for payables.' }
    ] },

    { id: 'asset-turnover', h: 'Activity ratios for the bigger assets', los: [1], blocks: [
      { p: 'The same question can be asked of larger pools of assets: how many dollars of revenue does each dollar invested produce in a year? Revenue goes on top each time.' },
      { formula: 'Working capital turnover = Revenue ÷ Average working capital; Fixed asset turnover = Revenue ÷ Average net fixed assets; Total asset turnover = Revenue ÷ Average total assets', name: 'Turnover of working capital, fixed assets and total assets', where: '**Working capital** is current assets minus current liabilities. Net fixed assets are property, plant and equipment after depreciation.' },
      { worked: { title: 'Worked example: Brindle’s wider turnover ratios', setup: 'Working capital was `270 − 100 = 170` at Year 0, `320 − 120 = 200` at Year 1 and `460 − 260 = 200` at Year 2.',
        steps: [
          'Working capital turnover, Year 1: `1,000 ÷ ((170 + 200) ÷ 2) = 1,000 ÷ 185 = **5.41**`',
          'Working capital turnover, Year 2: `1,200 ÷ 200 = **6.00**`',
          'Fixed asset turnover, Year 1: `1,000 ÷ 385 = **2.60**`',
          'Fixed asset turnover, Year 2: `1,200 ÷ 470 = **2.55**`',
          'Total asset turnover, Year 1: `1,000 ÷ 720 = **1.39**`',
          'Total asset turnover, Year 2: `1,200 ÷ 900 = **1.33**`'
        ],
        answer: 'In Year 2 each dollar of assets brought in $1.33 of sales, down from $1.39. Assets grew faster than the sales they were bought to support.' } },
      { p: 'Look closely at working capital turnover. It improved, from 5.41 to 6.00, while the ratios for inventory and receivables got worse. The reason is not efficiency. Brindle took on 80 more of short-term debt, which raised current liabilities and held working capital down. A ratio can improve for a bad reason.' },
      { trap: 'If working capital is close to zero or negative, working capital turnover becomes huge or negative and means nothing. Say so and move on. Do not interpret it.' },
      { p: '**Fixed asset turnover** falls when a company has just built new capacity, because the sales come later. It also rises quietly as assets get old, because depreciation shrinks the bottom of the ratio. So an old, run-down factory can look more "efficient" than a new one. Compare companies with assets of similar age.' },
      { eg: 'A software firm that rents a small office may turn its fixed assets over 20 times a year. An electricity company with dams and power lines may manage 0.4 times. Neither is badly run. The ratio describes the kind of business first and the skill of its managers second.' },
      { key: 'Fixed and total asset turnover show the revenue earned per dollar of assets; low readings may mean waste, a business that needs many assets, or new capacity not yet in use.' }
    ] },

    { id: 'liquidity', h: 'Liquidity ratios and the cash conversion cycle', los: [1], blocks: [
      { p: 'You may own a house worth a fortune and still be unable to pay this month’s electricity bill. The house is not cash and cannot become cash by Friday. **Liquidity** is the ability to meet short-term obligations with cash, or with assets that turn into cash soon.' },
      { p: 'Three ratios put current assets over current liabilities. They differ only in how strict they are about which assets count.' },
      { formula: 'Current ratio = Current assets ÷ Current liabilities; Quick ratio = (Cash + Short-term marketable investments + Receivables) ÷ Current liabilities; Cash ratio = (Cash + Short-term marketable investments) ÷ Current liabilities', name: 'Current, quick and cash ratios', where: 'The quick ratio is also called the acid test. It leaves out inventory and prepaid expenses. The cash ratio leaves out receivables too.' },
      { worked: { title: 'Worked example: Brindle’s liquidity at each year end', setup: 'Year 1: cash 60, short-term investments 20, receivables 110, inventory 130, current liabilities 120. Year 2: 30, 10, 190, 230 and 260.',
        steps: [
          'Current ratio: Year 1 `320 ÷ 120 = **2.67**`; Year 2 `460 ÷ 260 = **1.77**`',
          'Quick ratio: Year 1 `(60 + 20 + 110) ÷ 120 = **1.58**`; Year 2 `(30 + 10 + 190) ÷ 260 = **0.88**`',
          'Cash ratio: Year 1 `(60 + 20) ÷ 120 = **0.67**`; Year 2 `(30 + 10) ÷ 260 = **0.15**`'
        ],
        answer: 'All three fell. In Year 2 Brindle has only 88 cents of quick assets for each dollar due within a year, so it depends on selling inventory or renewing its short-term loans.' } },
      { p: 'The gap between the ratios is informative. A comfortable current ratio with a weak quick ratio tells you the comfort is made of inventory. For Brindle, whose inventory is moving more slowly than before, that is weak comfort.' },
      { h3: 'The defensive interval ratio' },
      { p: 'Imagine that no more money came in from tomorrow. How many days could the company pay its bills from what it has? That is the **defensive interval ratio**.' },
      { formula: 'Defensive interval = (Cash + Short-term marketable investments + Receivables) ÷ Daily cash expenditures', name: 'Defensive interval ratio', where: 'Daily cash expenditures are the year’s cash costs divided by 365. Leave out depreciation, because no cash leaves the company.' },
      { worked: { title: 'Worked example: Brindle’s defensive interval', setup: 'Cash costs are COGS, SG&A, interest and tax. Depreciation is already on its own line, so it is simply left out.',
        steps: [
          'Year 1 cash costs: `600 + 224 + 8 + 32 = 864`, or `864 ÷ 365 = 2.367` a day',
          'Year 1 interval: `190 ÷ 2.367 = **80.3**` days',
          'Year 2 cash costs: `744 + 258 + 18 + 30 = 1,050`, or `1,050 ÷ 365 = 2.877` a day',
          'Year 2 interval: `230 ÷ 2.877 = **80.0**` days (79.95 before rounding)'
        ],
        answer: 'The interval has hardly moved, although the quick ratio collapsed. The reason is that most of the 230 is now receivables, not cash, and this ratio ignores the loans that fall due. Ratios can disagree, which is why you never rely on one.' } },
      { h3: 'The cash conversion cycle' },
      { p: 'Follow one frying pan. Brindle receives it from the factory. It sits on a shelf. A retailer buys it on credit. Later the retailer pays. Meanwhile Brindle has to pay the factory. The **cash conversion cycle** is the time between paying for the pan and being paid for it: the days Brindle must fund out of its own or its lenders’ pocket.' },
      { formula: 'Cash conversion cycle = DOH + DSO − Days of payables', name: 'Cash conversion cycle (net operating cycle)', where: 'DOH plus DSO alone is the operating cycle: from receiving goods to receiving cash.' },
      { worked: { title: 'Worked example: Brindle’s cash conversion cycle', setup: 'Use the days from the activity section.',
        steps: [
          'Year 1: `73.0 + 36.5 − 36.5 = **73.0**` days',
          'Year 2: `88.3 + 45.6 − 38.9 = **95.0**` days'
        ],
        answer: 'Brindle’s money is tied up for 22 days longer than a year ago.' } },
      { fig: { type: 'bars', title: 'What stretched the cycle: Year 2 against Year 1', unit: 'days', dp: 1, items: [['Longer in inventory', 15.3, 'adds to the cycle'], ['Slower to be paid', 9.1, 'adds to the cycle'], ['Slower to pay suppliers', -2.4, 'shortens the cycle']], note: 'Together: 15.3 + 9.1 − 2.4 = 22.0 more days to fund.' } },
      { p: 'What does that cost? Had Brindle kept Year 1’s speed, its Year 2 sales would have needed average inventory of `744 ÷ 5.00 = 148.8` and average receivables of `1,200 ÷ 10.00 = 120`. It actually carried 180 and 150. The slowdown tied up `(180 − 148.8) + (150 − 120) = 61.2` million of extra money, most of it borrowed.' },
      { p: 'A shorter cycle is generally better, because it needs less funding. It can even be negative. A supermarket sells its milk within days, is paid at the till, and pays the farmer a month later, so its suppliers fund the business.' },
      { trap: 'Days of payables is **subtracted**. Taking longer to pay suppliers shortens the cycle. Also, a shorter cycle bought by paying suppliers late may signal distress, not efficiency.' },
      { key: 'Current, quick and cash ratios get stricter in turn; the cash conversion cycle is DOH plus DSO minus days of payables, the days of business the company must fund itself.' }
    ] },

    { id: 'solvency', h: 'Solvency ratios: can it carry its debt for years?', los: [1], blocks: [
      { p: 'Liquidity asks about this month’s bills. **Solvency** asks about the mortgage: can the company meet its long-term obligations, both the interest each year and the principal when it falls due? Two sets of ratios answer it. One looks at the balance sheet and asks how much debt there is. The other looks at the income statement and asks how easily profit covers its cost.' },
      { def: ['Total debt', 'In these ratios, interest-bearing debt: short-term plus long-term borrowings. Trade payables and accrued expenses are liabilities but not debt. Many analysts also add lease liabilities.'] },
      { h3: 'How much debt: leverage ratios' },
      { formula: 'Debt to assets = Total debt ÷ Total assets; Debt to capital = Total debt ÷ (Total debt + Total equity); Debt to equity = Total debt ÷ Total equity; Financial leverage = Average total assets ÷ Average total equity; Debt to EBITDA = Total debt ÷ EBITDA', name: 'Leverage ratios', where: 'For all five, a higher number means more leverage and weaker solvency.' },
      { worked: { title: 'Worked example: Brindle’s leverage', setup: 'Total debt is `20 + 160 = 180` at Year 1 and `100 + 320 = 420` at Year 2.',
        steps: [
          'Debt to assets: `180 ÷ 760 = **23.7%**`, then `420 ÷ 1,040 = **40.4%**`',
          'Debt to capital: `180 ÷ (180 + 460) = **28.1%**`, then `420 ÷ (420 + 440) = **48.8%**`',
          'Debt to equity: `180 ÷ 460 = **0.39**`, then `420 ÷ 440 = **0.95**`',
          'Financial leverage: `720 ÷ 450 = **1.60**`, then `900 ÷ 450 = **2.00**`',
          'Debt to EBITDA: `180 ÷ 176 = **1.02**`, then `420 ÷ 198 = **2.12**`'
        ],
        answer: 'Debt has more than doubled. It would now take about two years of EBITDA, with nothing else paid, to clear it, against one year before.' } },
      { p: '**Financial leverage** is the odd one out. It has no debt in it, only assets over equity. A reading of 2.00 says that each dollar of owners’ money supports two dollars of assets, and the other dollar came from lenders, suppliers and other claims. It also uses averages, because it is built to fit into the DuPont analysis we meet soon.' },
      { tip: 'Debt to capital and debt to equity carry the same information. If debt to equity is 0.95, debt to capital is `0.95 ÷ 1.95`, about 49%. A debt to equity ratio of 1 means debt is 50% of capital.' },
      { h3: 'How easily it is paid: coverage ratios' },
      { formula: 'Interest coverage = EBIT ÷ Interest payments; Fixed charge coverage = (EBIT + Lease payments) ÷ (Interest payments + Lease payments)', name: 'Coverage ratios', where: 'EBIT is used because interest is paid before tax. Lease payments are added back on top because they had already been deducted in reaching EBIT.' },
      { worked: { title: 'Worked example: Brindle’s coverage', setup: 'SG&A includes lease payments of 20 in Year 1 and 24 in Year 2.',
        steps: [
          'Interest coverage: `136 ÷ 8 = **17.0**` times, then `148 ÷ 18 = **8.2**` times',
          'Fixed charge coverage: `(136 + 20) ÷ (8 + 20) = **5.57**` times, then `(148 + 24) ÷ (18 + 24) = **4.10**` times'
        ],
        answer: 'Operating profit still covers interest 8.2 times, which is comfortable, but half as comfortable as before. Including leases makes the picture tighter in both years.' } },
      { p: 'Higher coverage means stronger solvency, the opposite direction from the leverage ratios. How much is enough depends on how steady the business is. A water company can live safely with low coverage because its income hardly moves. A builder of luxury yachts cannot.' },
      { p: 'Lease accounting needs care. Under IFRS a company that rents assets treats nearly all leases like borrowing: it shows depreciation and interest instead of rent. Under US GAAP an operating lease still produces one single lease cost inside operating expenses. So EBIT, EBITDA and interest coverage can differ between two companies only because of the rule book.' },
      { trap: 'Read the direction. "Solvency improved" means debt ratios went **down** or coverage ratios went **up**. Exam options often give a true number with the wrong direction attached.' },
      { key: 'Leverage ratios say how much debt there is and coverage ratios say how easily profit pays for it; lower leverage and higher coverage mean stronger solvency.' }
    ] },

    { id: 'profitability', h: 'Profitability ratios: return on sales and return on investment', los: [1], blocks: [
      { p: 'There are two ways to ask whether a business is profitable. The first: how much of each dollar of **sales** is kept? The second: how much is earned on each dollar **invested**? A diamond dealer keeps a lot of each sale and makes few of them. A grocer keeps very little and sells all day. Both can give their owners the same return.' },
      { h3: 'Return on sales: the margins' },
      { p: 'Each margin takes a profit line from the income statement and divides it by revenue. They work down the page, letting in more costs each time.' },
      { formula: 'Gross margin = Gross profit ÷ Revenue; Operating margin = Operating profit ÷ Revenue; Pretax margin = EBT ÷ Revenue; Net margin = Net income ÷ Revenue', name: 'The four profit margins' },
      { table: { caption: 'Brindle’s margins', head: ['Margin', 'Year 1', 'Year 2', 'What it adds'], rows: [
        ['Gross', '40.0%', '38.0%', 'Prices against the cost of the goods'],
        ['Operating', '13.6%', '12.3%', 'Shops, staff, marketing, depreciation'],
        ['Pretax', '12.8%', '10.8%', 'The cost of borrowing'],
        ['Net', '9.6%', '8.3%', 'Tax']
      ] } },
      { p: 'Comparing margins tells you where a problem begins. If gross margin falls, look at prices, product mix and input costs. If gross margin holds and operating margin falls, look at overheads. If operating margin holds and pretax margin falls, look at borrowing. Brindle has problems at the first level and the third.' },
      { h3: 'Return on investment: the returns' },
      { formula: 'Operating ROA = Operating profit ÷ Average total assets; ROA = Net income ÷ Average total assets; Return on total capital = EBIT ÷ Average total debt and equity; ROE = Net income ÷ Average total equity', name: 'Returns on assets, capital and equity', vars: [['ROA', 'return on assets'], ['ROE', 'return on equity']] },
      { worked: { title: 'Worked example: Brindle’s returns', setup: 'Debt plus equity was `130 + 440 = 570`, `180 + 460 = 640` and `420 + 440 = 860` at the three year ends, so the averages are 605 and 750.',
        steps: [
          'Operating ROA: `136 ÷ 720 = **18.9%**`, then `148 ÷ 900 = **16.4%**`',
          'ROA: `96 ÷ 720 = **13.3%**`, then `100 ÷ 900 = **11.1%**`',
          'Return on total capital: `136 ÷ 605 = **22.5%**`, then `148 ÷ 750 = **19.7%**`',
          'ROE: `96 ÷ 450 = **21.3%**`, then `100 ÷ 450 = **22.2%**`'
        ],
        answer: 'Every return fell except one. ROE rose. How can shareholders earn more when everything beneath them earns less? The DuPont sections answer that.' } },
      { p: 'Plain ROA has a small flaw. Net income is measured after interest, so it belongs only to shareholders, while total assets were funded by lenders as well. Operating ROA and return on total capital repair this by using a profit measured before interest. Some analysts instead add after-tax interest back to net income: `(Net income + Interest × (1 − Tax rate)) ÷ Average total assets`.' },
      { p: 'A close relative is **return on invested capital (ROIC)**, which puts operating profit after tax over the debt and equity invested. For Year 2 the tax rate is `30 ÷ 130 = 23.1%`, so after-tax operating profit is `148 × (1 − 30 ÷ 130) = 113.8` and ROIC is `113.8 ÷ 750 = 15.2%`. In Year 1 it was `136 × (1 − 32 ÷ 128) ÷ 605 = 16.9%`. It can be compared with the cost of raising that capital, an idea from the Corporate Issuers chapters.' },
      { h3: 'Return on common equity' },
      { p: 'Some companies also issue **preference shares**, whose fixed dividend is paid before ordinary shareholders get anything. To see what ordinary (common) shareholders earn, take that dividend out of the top and the preference capital out of the bottom.' },
      { formula: 'Return on common equity = (Net income − Preferred dividends) ÷ Average common equity', name: 'Return on common equity' },
      { eg: 'A company earns 100, pays 10 of preference dividends, and has average equity of 450, of which 90 is preference capital. ROE is `100 ÷ 450 = 22.2%`. Return on common equity is `(100 − 10) ÷ (450 − 90) = 25.0%`.' },
      { trap: 'Before you trust a margin, look for one-off items. A gain from selling a building lifts net margin this year and will not come back. Analysts strip such items out before judging a trend.' },
      { key: 'Margins compare profit with sales and show where along the income statement a problem starts; returns compare profit with the money invested.' }
    ] },

    { id: 'relationships', h: 'How ratios are linked, and how one transaction moves many', los: [2], blocks: [
      { p: 'A doctor does not diagnose from temperature alone. A fever with a cough means one thing and a fever with a rash another. Ratios work the same way: each reading narrows down the meaning of the others.' },
      { h3: 'Pairs worth reading together' },
      { table: { caption: 'What combinations suggest', head: ['You see', 'With', 'It suggests'], rows: [
        ['High current ratio', 'High DOH and DSO', 'Current assets are stuck, not strong'],
        ['Rising inventory turnover', 'Sales growing slower than the industry', 'Too little stock, lost sales'],
        ['Rising DSO', 'Rising revenue', 'Sales may be bought with easy credit'],
        ['Longer days of payables', 'Falling cash ratio', 'Suppliers are being paid late'],
        ['Rising ROE', 'Falling ROA', 'Leverage is doing the lifting'],
        ['Stable gross margin', 'Falling operating margin', 'Overheads are growing too fast']
      ] } },
      { h3: 'Growth rates that should move together' },
      { p: 'Some of the best checks are simple comparisons of growth. Revenue growing faster than assets suggests assets are being used better. Operating profit growing faster than revenue means margins are widening. Net income growing faster than operating profit means the gain came from lower interest, lower tax or a one-off item, not from operations.' },
      { worked: { title: 'Worked example: four growth rates for Brindle', setup: 'Compare Year 2 with Year 1.',
        steps: [
          'Revenue: `1,200 ÷ 1,000 − 1 = **20.0%**`',
          'Total assets: `1,040 ÷ 760 − 1 = **36.8%**`',
          'Operating profit: `148 ÷ 136 − 1 = **8.8%**`',
          'Net income: `100 ÷ 96 − 1 = **4.2%**`'
        ],
        answer: 'Each step loses speed. Assets grew fastest, then revenue, then operating profit, then net income. This was growth that cost more than it brought in.' } },
      { h3: 'What a single transaction does to a ratio' },
      { p: 'Many exam questions describe one transaction and ask which way a ratio moves. Start from how fractions behave. If you take the **same amount** off the top and the bottom, a ratio above 1 rises and a ratio below 1 falls. If you add the same amount to both, the opposite happens: the ratio is pulled towards 1.' },
      { worked: { title: 'Worked example: Brindle collects receivables and repays a loan', setup: 'At the end of Year 2 Brindle collects 100 of its receivables and uses the cash to repay its 100 of short-term debt. Before: current assets 460, quick assets 230, current liabilities 260.',
        steps: [
          'Collecting swaps one current asset (receivables) for another (cash). No ratio in this example changes yet, except the cash ratio, which rises',
          'Repaying takes 100 off current assets, quick assets and current liabilities',
          'Current ratio: from `460 ÷ 260 = 1.77` to `360 ÷ 160 = **2.25**`. It was above 1, so it rises',
          'Quick ratio: from `230 ÷ 260 = 0.88` to `130 ÷ 160 = **0.81**`. It was below 1, so it falls'
        ],
        answer: 'One repayment made one liquidity ratio look better and another look worse. Nothing strange happened. It is only arithmetic, and it shows how a company can dress up its current ratio just before the year end.' } },
      { table: { caption: 'Common transactions and their effect', head: ['Transaction', 'Current ratio', 'Quick ratio', 'Debt to equity'], rows: [
        ['Buy inventory for cash', 'No change', 'Falls', 'No change'],
        ['Buy inventory on credit', 'Falls if above 1', 'Falls', 'No change (payables are not debt)'],
        ['Issue long-term debt, keep the cash', 'Rises', 'Rises', 'Rises'],
        ['Buy back shares with cash', 'Falls', 'Falls', 'Rises'],
        ['Buy equipment for cash', 'Falls', 'Falls', 'No change'],
        ['Write down inventory', 'Falls', 'No change', 'Rises, because equity falls']
      ] } },
      { tip: 'When you are unsure, make up small numbers. Set current assets to 200 and current liabilities to 100, apply the transaction, and look at the new ratio. It takes ten seconds and beats guessing.' },
      { key: 'Read ratios in groups, compare growth rates that should move together, and remember that equal cuts to top and bottom raise a ratio above 1 and lower a ratio below 1.' }
    ] },

    { id: 'dupont-three', h: 'DuPont analysis: three reasons a return is high', los: [3], blocks: [
      { p: 'Suppose two shopkeepers both earn 20% a year on their own money. The first sells expensive watches at a fat margin. The second sells vegetables at a thin margin but clears the shop daily. A third earns 20% as well, mostly because a bank lent three quarters of the money. The returns match and the risks do not. **DuPont analysis** takes ROE apart to show which story you are looking at.' },
      { p: 'Start with the definition and multiply by total assets over total assets, which is just 1 and changes nothing.' },
      { formula: 'ROE = Net income ÷ Average equity = (Net income ÷ Average total assets) × (Average total assets ÷ Average equity)', name: 'Two-part DuPont: ROE = ROA × financial leverage' },
      { p: 'Now split ROA the same way, multiplying by revenue over revenue. ROA becomes net margin times total asset turnover, and we have three parts.' },
      { formula: 'ROE = (Net income ÷ Revenue) × (Revenue ÷ Average total assets) × (Average total assets ÷ Average equity)', name: 'Three-part DuPont: net margin × asset turnover × leverage', where: 'Revenue cancels and total assets cancel, so what is left is net income over equity. If the parts do not multiply back to ROE, there is a slip in one of them.' },
      { list: [
        '**Net margin** asks about profitability: how much of each sales dollar is kept?',
        '**Total asset turnover** asks about efficiency: how many sales dollars does each asset dollar produce?',
        '**Financial leverage** asks about solvency: how many asset dollars does each dollar of equity support?'
      ] },
      { worked: { title: 'Worked example: Brindle’s three-part DuPont', setup: 'Use the averages: assets 720 then 900, equity 450 in both years.',
        steps: [
          'Year 1 parts: `96 ÷ 1,000 = 9.60%`; `1,000 ÷ 720 = 1.3889`; `720 ÷ 450 = 1.6000`',
          'Year 1 ROE: `9.60% × 1.3889 × 1.6000 = **21.33%**`',
          'Year 2 parts: `100 ÷ 1,200 = 8.33%`; `1,200 ÷ 900 = 1.3333`; `900 ÷ 450 = 2.0000`',
          'Year 2 ROE: `8.33% × 1.3333 × 2.0000 = **22.22%**`',
          'Now test the leverage. Year 2 with Year 1’s leverage: `8.33% × 1.3333 × 1.6000 = **17.78%**`'
        ],
        answer: 'The rise in ROE came entirely from leverage. On the old mix of funding, ROE would have dropped from 21.33% to 17.78%. The business got worse and the borrowing covered it up.' } },
      { p: 'This is the answer to the puzzle in the profitability section. Brindle borrowed 240 more and spent 120 on dividends and buybacks, so equity did not grow while assets did. The same equity now stands under a larger pile of assets.' },
      { h3: 'When does leverage help?' },
      { p: 'Borrowing lifts ROE only while the assets earn more than the borrowing costs. When they earn less, it pushes ROE down, and by just as much force. Take two companies with assets of 1,000 and ignore tax. Alder has no debt. Birch has debt of 500 at 6%, so it pays 30 of interest.' },
      { table: { caption: 'Leverage works in both directions', head: ['', 'EBIT', 'Alder ROE (no debt)', 'Birch ROE (half debt)'], rows: [
        ['Good year', '100', '10.0%', '14.0%'],
        ['Break-even point', '60', '6.0%', '6.0%'],
        ['Bad year', '40', '4.0%', '2.0%']
      ] } },
      { p: 'Check the good year for Birch: `(100 − 30) ÷ 500 = 14.0%`. In the bad year, `(40 − 30) ÷ 500 = 2.0%`. The two are equal when the return on assets is 6%, exactly the cost of the debt. Brindle earned 19.7% on capital before tax and borrows at about 6%, so leverage is helping today. It has also made tomorrow’s ROE more fragile.' },
      { trap: 'Leverage here is total assets divided by equity, not debt divided by equity. If a question gives you debt to equity and there are no other liabilities, leverage is one plus debt to equity.' },
      { key: 'ROE is net margin times total asset turnover times financial leverage; a rise that comes only from leverage is a change in risk, not an improvement in the business.' }
    ] },

    { id: 'dupont-five', h: 'Five-part DuPont, and explaining a change', los: [3], blocks: [
      { p: 'Net margin is itself a bundle. It mixes how well the business is run with how much it borrows and how much tax it pays. The five-part version unpacks it by walking down the bottom of the income statement: from EBIT, to EBT, to net income.' },
      { formula: 'ROE = (Net income ÷ EBT) × (EBT ÷ EBIT) × (EBIT ÷ Revenue) × (Revenue ÷ Average total assets) × (Average total assets ÷ Average equity)', name: 'Five-part DuPont' },
      { table: { caption: 'The five parts', head: ['Part', 'Name', 'Reads as'], rows: [
        ['Net income ÷ EBT', 'Tax burden', 'Share of pretax profit kept after tax: 1 minus the tax rate'],
        ['EBT ÷ EBIT', 'Interest burden', 'Share of operating profit kept after interest'],
        ['EBIT ÷ Revenue', 'EBIT margin', 'Operating profit per sales dollar'],
        ['Revenue ÷ Average assets', 'Asset turnover', 'Sales per asset dollar'],
        ['Average assets ÷ Average equity', 'Leverage', 'Assets per equity dollar']
      ] } },
      { trap: 'The names mislead. A **higher** tax burden or interest burden ratio is **good** for ROE, because it is the share that is kept. If tax rates go up, the tax burden ratio goes down. A company with no debt has an interest burden of exactly 1.' },
      { worked: { title: 'Worked example: Brindle’s five-part DuPont', setup: 'Take each figure from the income statement and the average balances.',
        steps: [
          'Tax burden: `96 ÷ 128 = 0.7500`, then `100 ÷ 130 = 0.7692`',
          'Interest burden: `128 ÷ 136 = 0.9412`, then `130 ÷ 148 = 0.8784`',
          'EBIT margin: `136 ÷ 1,000 = 13.60%`, then `148 ÷ 1,200 = 12.33%`',
          'Asset turnover: 1.3889, then 1.3333. Leverage: 1.6000, then 2.0000',
          'Year 1: `0.7500 × 0.9412 × 13.60% × 1.3889 × 1.6000 = **21.33%**`',
          'Year 2: `0.7692 × 0.8784 × 12.33% × 1.3333 × 2.0000 = **22.22%**`'
        ],
        answer: 'Three parts got worse: interest burden, EBIT margin and turnover. Two got better: the tax burden, because the tax rate fell from 25.0% to 23.1%, and leverage.' } },
      { h3: 'How much did each part contribute?' },
      { p: 'Change one part at a time. Begin with Year 1’s ROE. Swap in Year 2’s tax burden and see where ROE lands. Keep it, swap in the interest burden, and so on. Each jump is the effect of one part.' },
      { worked: { title: 'Worked example: walking from 21.33% to 22.22%', setup: 'Multiply the running ROE by the new value of each part over its old value.',
        steps: [
          'Tax burden: `21.33% × (0.7692 ÷ 0.7500) = 21.88%`, an effect of **+0.55** points',
          'Interest burden: `21.88% × (0.8784 ÷ 0.9412) = 20.42%`, an effect of **−1.46** points',
          'EBIT margin: `20.42% × (12.33 ÷ 13.60) = 18.52%`, an effect of **−1.90** points',
          'Asset turnover: `18.52% × (1.3333 ÷ 1.3889) = 17.78%`, an effect of **−0.74** points',
          'Leverage: `17.78% × (2.0000 ÷ 1.6000) = 22.22%`, an effect of **+4.44** points'
        ],
        answer: 'Total: about `+0.89` points. The operating parts (margin and turnover) cost 2.64 points together. Borrowing gave 4.44 points through leverage and took 1.46 back as interest. (Effects are worked out before rounding.)' } },
      { fig: { type: 'bars', title: 'What moved Brindle’s ROE from 21.33% to 22.22%', unit: 'points', dp: 2, items: [['Tax burden', 0.55, 'lower tax rate'], ['Interest burden', -1.46, 'more interest'], ['EBIT margin', -1.90, 'lower gross margin'], ['Asset turnover', -0.74, 'assets outgrew sales'], ['Leverage', 4.44, 'more debt, same equity']], note: 'The split depends a little on the order in which the parts are changed. The signs and the message do not.' } },
      { p: 'Notice that new debt appears twice. It raises leverage, which lifts ROE, and it lowers the interest burden, which cuts it. That is why a company cannot raise ROE for ever by borrowing. At some point the interest eats the gain.' },
      { h3: 'What ROE cannot tell you' },
      { p: 'A very high ROE can come from very low equity, left behind by years of losses or by large buybacks. If equity is negative, ROE has no meaning at all. So look at the size of the bottom of the ratio before admiring the result.' },
      { tip: 'The exam often leaves out a direct figure. Net margin equals tax burden times interest burden times EBIT margin, and ROA equals net margin times asset turnover. If you are given any all-but-one of the parts, divide to find the missing one.' },
      { key: 'The five-part version splits net margin into tax burden, interest burden and EBIT margin, so you can separate what operations did from what tax and financing did.' }
    ] },

    { id: 'evaluate', h: 'Evaluating a company: putting the picture together', los: [2, 1], blocks: [
      { p: 'You now have more than twenty numbers. The skill is to turn them into a short, honest story. Work through the categories in order, compare with the past and with a rival, look for the links, and only then conclude.' },
      { table: { caption: 'Brindle’s scorecard, with Halden Home as the comparison', head: ['Ratio', 'Brindle Year 1', 'Brindle Year 2', 'Halden Year 2'], rows: [
        ['DOH (days)', '73.0', '88.3', '70.0'],
        ['DSO (days)', '36.5', '45.6', '35.0'],
        ['Days of payables', '36.5', '38.9', '40.0'],
        ['Cash conversion cycle (days)', '73.0', '95.0', '65.0'],
        ['Current ratio', '2.67', '1.77', '2.00'],
        ['Quick ratio', '1.58', '0.88', '1.10'],
        ['Debt to equity', '0.39', '0.95', '0.20'],
        ['Interest coverage (times)', '17.0', '8.2', '25.0'],
        ['Operating margin', '13.6%', '12.3%', '12.5%'],
        ['Total asset turnover', '1.39', '1.33', '1.50'],
        ['Financial leverage', '1.60', '2.00', '1.50'],
        ['ROE', '21.3%', '22.2%', '20.3%']
      ] } },
      { p: 'If you looked only at the last row, you would choose Brindle. Its ROE is higher than Halden’s and rising. Halden’s ROE is `9.0% × 1.50 × 1.50 = 20.3%`. Give Brindle Halden’s leverage and its ROE would be `8.33% × 1.3333 × 1.50 = 16.7%`. On the operations alone, Halden is ahead.' },
      { h3: 'How an analyst would write it up' },
      { list: [
        '**Activity:** worse. Inventory and receivables both take longer to turn into cash, and both are slower than Halden’s.',
        '**Liquidity:** much weaker. The quick ratio has dropped below 1, and 100 of loans fall due within a year against 40 of cash and investments.',
        '**Solvency:** weaker but not in danger. Debt to equity more than doubled, yet profit still covers interest 8.2 times.',
        '**Profitability:** margins and return on assets fell. ROE rose only because of leverage.',
        '**The likely explanation:** Brindle chased volume. It cut prices or accepted lower-margin orders, gave customers longer to pay, stocked up, and paid for all of it with debt while still buying back shares.'
      ] },
      { p: 'The write-up should end with what you would check next. For Brindle: the ageing of receivables, any inventory write-downs, the terms of the loans that fall due, and which part of the business the new sales came from. The segment data will help with that last one.' },
      { p: 'One more warning about size of evidence. Two years are a thin trend, and one rival is a thin industry. In practice an analyst would take five or more years and several peers, and would adjust for accounting differences before comparing.' },
      { eg: 'It is like a used car. The dashboard shows a high top speed (ROE), but you also check the oil, the tyres and the service history. One good reading does not cancel three bad ones, and it may even be caused by them.' },
      { trap: 'If a question describes one ratio improving while the others worsen, the best answer usually names the link between them, such as "ROE rose because leverage rose", and not "the company improved".' },
      { key: 'Evaluate by category, against the past and against peers, then find the one explanation that fits all the ratios and say what you would check next.' }
    ] },

    { id: 'industry-ratios', h: 'Ratios made for particular industries', los: [4], blocks: [
      { p: 'You would not judge a swimmer by a sprint time. Some businesses have features that the standard ratios miss, so each industry has developed its own measures. They serve two purposes: they describe what really drives that business, and in regulated industries they are what the regulator watches.' },
      { table: { caption: 'Industry-specific ratios to recognise', head: ['Industry', 'Ratio', 'How it is built', 'What it tells you'], rows: [
        ['Any, for business risk', 'Coefficient of variation of revenue, operating profit or net income', 'Standard deviation ÷ mean', 'How unsteady results are; higher means riskier'],
        ['Retail', 'Same-store (like-for-like) sales growth', 'Growth at shops open in both periods', 'Growth without the help of new shops'],
        ['Retail', 'Sales per square metre', 'Revenue ÷ selling space', 'How productive the shops are'],
        ['Service and consulting', 'Revenue or net income per employee', 'Revenue or net income ÷ employees', 'How productive the people are'],
        ['Hotels', 'Average daily rate', 'Room revenue ÷ rooms sold', 'Price per room actually sold'],
        ['Hotels', 'Occupancy rate', 'Rooms sold ÷ rooms available', 'How full the hotel is'],
        ['Hotels', 'Revenue per available room (RevPAR)', 'Room revenue ÷ rooms available', 'Price and fullness in one figure'],
        ['Subscriptions, telecoms', 'Average revenue per user (ARPU)', 'Revenue ÷ average users', 'What each customer is worth'],
        ['Subscriptions, telecoms', 'Churn rate', 'Customers lost ÷ customers at the start', 'How fast customers leave'],
        ['Banks', 'Net interest margin', 'Net interest income ÷ interest-earning assets', 'Profit from lending against funding'],
        ['Banks', 'Capital adequacy ratios', 'Capital ÷ risk-weighted assets', 'Cushion against losses, set by regulators'],
        ['Banks', 'Liquid asset and reserve ratios', 'Liquid assets or reserves ÷ deposits or outflows', 'Ability to meet withdrawals'],
        ['Banks and dealers', 'Value at risk (VaR)', 'A loss level that is exceeded only rarely over a set period', 'Size of possible trading losses']
      ] } },
      { h3: 'Same-store sales: growth you can trust' },
      { p: 'A shop chain can always raise total sales by opening more shops. The better question is whether each existing shop sells more than it did. **Same-store sales growth** counts only shops that were open throughout both periods.' },
      { worked: { title: 'Worked example: Brindle’s shops', setup: 'Sales through Brindle’s own shops rose from 480 to 500. A shop opened during Year 2 contributed 14 of the 500. No shop closed.',
        steps: [
          'Total growth: `500 ÷ 480 − 1 = **4.2%**`',
          'Sales from shops open in both years: `500 − 14 = 486`',
          'Same-store growth: `486 ÷ 480 − 1 = **1.25%**`'
        ],
        answer: 'Most of the growth came from the new shop. If shop prices rose by 2%, the existing shops actually sold fewer items.' } },
      { h3: 'Hotels: price and fullness together' },
      { eg: 'A hotel charges an average of $120 and fills 75% of its rooms. RevPAR is `120 × 75% = $90`. Its neighbour charges $150 but fills only 55%, giving `150 × 55% = $82.50`. The cheaper hotel earns more from each room it owns. Price alone or occupancy alone would have misled you.' },
      { h3: 'Banks: a different kind of balance sheet' },
      { p: 'For a bank, borrowing and lending are the business itself, so inventory turnover and the current ratio mean nothing. The key figure is the gap between what it earns on loans and what it pays on deposits. Suppose interest income is 90, interest expense is 40 and average interest-earning assets are 2,000. Net interest margin is `(90 − 40) ÷ 2,000 = 2.5%`. Regulators also require banks to hold enough capital and enough liquid assets.' },
      { h3: 'Business risk: the coefficient of variation' },
      { p: 'The **coefficient of variation** divides the standard deviation of a figure by its average, so that a large steady company and a small unsteady one can be compared. The two measures come from the Quantitative Methods chapters.' },
      { worked: { title: 'Worked example: which operating profit is steadier?', setup: 'Over five years, company A earned 9, 10, 11, 10, 10 and company B earned 10, 12, 8, 14, 6. Both average 10.',
        steps: [
          'A: squared gaps from 10 are `1 + 0 + 1 + 0 + 0 = 2`. Divide by `5 − 1` and take the root: `√(2 ÷ 4) = 0.71`',
          'A’s coefficient of variation: `0.71 ÷ 10 = **0.07**`',
          'B: squared gaps are `0 + 4 + 4 + 16 + 16 = 40`. Then `√(40 ÷ 4) = 3.16`',
          'B’s coefficient of variation: `3.16 ÷ 10 = **0.32**`'
        ],
        answer: 'Same average profit, very different risk. B’s results swing more than four times as much, so B can safely carry less debt.' } },
      { trap: 'RevPAR divides by rooms **available**. The average daily rate divides by rooms **sold**. An empty room lowers RevPAR and does not touch the average daily rate.' },
      { key: 'Industry ratios measure what the standard set misses: like-for-like growth in shops, RevPAR in hotels, revenue per user in telecoms, margin and capital in banks.' }
    ] },

    { id: 'segments', h: 'Segment analysis: finding where the problem lives', los: [2, 0], blocks: [
      { p: 'A family’s total electricity bill has doubled. The total does not tell you which appliance did it. You need readings room by room. Company totals have the same weakness, and **segment** data is the fix.' },
      { def: ['Operating segment', 'A part of a company that earns revenue and incurs costs, has its own financial information, and has its results reviewed regularly by top management when it decides where to put resources.'] },
      { p: 'IFRS and US GAAP have similar rules. A segment must be reported separately if it makes up 10% or more of the combined revenue, profit or assets of the segments. More segments must be added until those reported cover at least 75% of the company’s external revenue. Companies also disclose revenue by product, by region, and from any single customer that provides 10% or more.' },
      { formula: 'Segment margin = Segment profit ÷ Segment revenue; Segment turnover = Segment revenue ÷ Segment assets; Segment ROA = Segment profit ÷ Segment assets; Segment debt ratio = Segment liabilities ÷ Segment assets', name: 'Segment ratios', where: 'Segment assets are often disclosed at year end only, so year-end figures are commonly used. The debt ratio needs segment liabilities, which not every company reports.' },
      { table: { caption: 'Brindle’s two segments ($ millions, assets at year end)', head: ['', 'Shops Year 1', 'Shops Year 2', 'Wholesale Year 1', 'Wholesale Year 2'], rows: [
        ['Revenue', '480', '500', '520', '700'],
        ['Segment profit', '82', '90', '64', '70'],
        ['Segment assets', '340', '360', '340', '640'],
        ['Segment margin', '17.1%', '18.0%', '12.3%', '10.0%'],
        ['Segment turnover', '1.41', '1.39', '1.53', '1.09'],
        ['Segment ROA', '24.1%', '25.0%', '18.8%', '10.9%']
      ] } },
      { p: 'Segment profits add up to group EBIT after costs that belong to no segment. In Year 2 that is `90 + 70 − 12 = 148`, where 12 is head office cost. In Year 1 it was `82 + 64 − 10 = 136`. Segment assets plus head office cash and investments give the group’s total: `360 + 640 + 40 = 1,040`.' },
      { worked: { title: 'Worked example: what did the wholesale expansion earn?', setup: 'Look at the change in the wholesale segment from Year 1 to Year 2.',
        steps: [
          'Extra revenue: `700 − 520 = 180`, growth of `180 ÷ 520 = 34.6%`',
          'Extra assets: `640 − 340 = 300`',
          'Extra profit: `70 − 64 = 6`',
          'Profit on the new money: `6 ÷ 300 = **2.0%**`'
        ],
        answer: 'Brindle put 300 more into wholesale and earned 6 more, a 2.0% return on money it borrows at about 6%. The shops are healthy. The whole story of Year 2 sits in wholesale.' } },
      { p: 'The group ratios showed that something was wrong. The segments show where. An analyst would now ask whether the new wholesale customers will become more profitable with time, or whether Brindle simply bought sales at a poor price.' },
      { trap: 'A falling group margin does not prove that any segment’s margin fell. If a low-margin segment grows faster than a high-margin one, the group’s average falls even when both margins are unchanged. This is called a mix effect. At Brindle, both things happened.' },
      { key: 'Segment margin, turnover and return on assets show which part of the company drives the group result, and whether new money is going where returns are high.' }
    ] },

    { id: 'equity-credit', h: 'How shareholders and lenders use the same ratios', los: [2, 0], blocks: [
      { p: 'A shareholder and a lender look at the same company and worry about different things. The shareholder gets whatever is left over, so growth matters. The lender gets back a fixed sum at best, so the question is what happens on a bad day.' },
      { fig: { type: 'sides', title: 'Two readers of the same statements', left: ['Equity analyst', ['Can earnings per share grow?', 'Is the return on equity lasting, or borrowed?', 'How much profit is paid out, and how much is kept?', 'What price does the market put on it?']], right: ['Credit analyst', ['Can interest and principal be paid on time?', 'How large is the cushion in a bad year?', 'How steady is the cash flow?', 'What would be left for lenders if it failed?']] } },
      { h3: 'Equity uses' },
      { p: '**Valuation ratios** compare a share’s price with something per share: earnings (P/E), cash flow (P/CF), sales (P/S) or book value (P/BV). The Equity chapters teach how to use them. **Per-share figures** come next. Brindle’s average number of shares fell from 50 million to 48 million because of the buyback, so earnings per share went from `96 ÷ 50 = $1.92` to `100 ÷ 48 = $2.08`. That is growth of 8.5%, although net income grew only 4.2%.' },
      { p: 'Dividend ratios show how profit is shared out. The **payout ratio** is dividends over net income. The **retention rate** is the rest. Keep profit in the business, earn the same ROE on it, and equity and earnings can grow at the pace below with no new shares issued and leverage unchanged.' },
      { formula: 'Payout ratio = Dividends ÷ Net income; b = 1 − Payout ratio; g = b × ROE', name: 'Payout, retention and sustainable growth', vars: [['b', 'retention rate: the share of profit kept in the business'], ['g', 'sustainable growth rate']] },
      { worked: { title: 'Worked example: Brindle’s sustainable growth rate', setup: 'Year 2: dividends 40, net income 100, ROE 22.22%.',
        steps: [
          'Payout ratio: `40 ÷ 100 = 40%`, so `b = 1 − 0.40 = 0.60`',
          'Sustainable growth: `0.60 × 22.22% = **13.3%**`',
          'With Year 1’s leverage, ROE would be 17.78%, and growth `0.60 × 17.78% = **10.7%**`'
        ],
        answer: 'Sales grew 20% in Year 2, well above 13.3%. Growth faster than the sustainable rate has to be paid for with new shares or more leverage. Brindle used leverage.' } },
      { h3: 'Credit uses' },
      { p: '**Credit analysis** judges whether a borrower will pay in full and on time. Rating agencies and banks lean on coverage (EBIT or EBITDA over interest), leverage (debt to EBITDA, debt to capital) and cash flow against debt. They also look at size, spread of business and the steadiness of margins. The Fixed Income chapters build on this.' },
      { p: 'Cash flow deserves a line here. The change in balance sheet items turns Year 2’s net income into cash from operations of only `100 + 50 − 80 − 100 + 52 + 8 = 30`: net income, plus depreciation, minus the rises in receivables and inventory, plus the rises in payables and accrued expenses. Against debt of 420 that is `30 ÷ 420 = 7.1%`. In Year 1 it was `106 ÷ 180 = 58.9%`. A lender would notice this before anything else.' },
      { p: 'Ratios also appear inside loan agreements. A **covenant** is a promise to the lender, often written as a ratio, such as "debt to EBITDA must stay below 3.0". Brindle’s stands at 2.12, up from 1.02. An analyst tracks the distance to the limit, because crossing it can give the lender the right to demand its money back.' },
      { trap: 'The same event can please one side and worry the other. A debt-funded buyback raises EPS and ROE, which equity holders may like, and weakens leverage and coverage, which lenders do not.' },
      { key: 'Equity users look for lasting growth in returns per share; credit users look for the size and steadiness of the cushion that protects their payments.' }
    ] },

    { id: 'forecasting', h: 'From ratios to a forecast', los: [5], blocks: [
      { p: 'If you know that a friend always spends about a third of their pay on rent, you can guess next year’s rent from next year’s pay. Common-size percentages and ratios do the same job for a company. They turn one good forecast, usually of sales, into a whole income statement and balance sheet.' },
      { p: 'The order is: forecast **revenue** first, apply expected **margins or cost percentages**, use **turnover ratios** for the working capital that those sales will need, then add interest and tax. The next chapter builds a full model. Here you see why ratios are its raw material.' },
      { fig: { type: 'flow', title: 'How ratios drive a forecast', steps: [['Revenue', 'Growth from trend, industry or regression'], ['Operating costs', 'Percentages of revenue'], ['Assets needed', 'Turnover ratios and days'], ['Interest and tax', 'Debt × rate, then tax rate'], ['Net income and ratios', 'Check that they look sensible']] } },
      { worked: { title: 'Worked example: Brindle’s Year 3 base case', setup: 'Assumptions: revenue growth 10% (from the regression), gross margin 38.0%, SG&A 21.5% of revenue, depreciation 54, interest at 6% on the closing debt of 420, tax rate 25%.',
        steps: [
          'Revenue: `1,200 × 1.10 = 1,320`',
          'Gross profit: `1,320 × 38.0% = 501.6`',
          'SG&A: `1,320 × 21.5% = 283.8`',
          'EBIT: `501.6 − 283.8 − 54 = 163.8`',
          'Interest: `420 × 6% = 25.2`, so EBT is `163.8 − 25.2 = 138.6`',
          'Tax: `138.6 × 25% = 34.65`, so net income is `138.6 − 34.65 = **103.95**`',
          'Average receivables needed, if customers still pay in 45.6 days (turnover 8.00): `1,320 ÷ 8.00 = 165`'
        ],
        answer: 'Sales grow 10% and net income grows only about 4%, because a full year of interest on the new debt absorbs much of the gain. EBIT covers interest `163.8 ÷ 25.2 = 6.5` times.' } },
      { p: 'Each assumption needs a reason. Last year’s percentage is only a starting point. Remove one-off items before using history, and ask whether the past will repeat: a new rival, a price rise or a change in product mix can all make an old margin wrong.' },
      { trap: 'Not every cost moves with sales. Depreciation, rent and head office pay are largely **fixed** in the short run. Forecasting them as a percentage of revenue makes profit look too low when sales jump and too high when sales slump.' },
      { h3: 'One number is not enough' },
      { p: 'A single forecast is almost certainly wrong. What users need is a range and a sense of what matters most. Three techniques provide it, and the exam asks you to tell them apart.' },
      { list: [
        '**Sensitivity analysis** ("what if") changes one or two inputs at a time and records how the result moves. It shows which assumption matters most.',
        '**Scenario analysis** changes many inputs together to describe a consistent story, such as a recession in which growth, margins and collections all worsen at once.',
        '**Simulation** gives each input a range of possible values with probabilities, then lets a computer draw values again and again. The result is a whole distribution of outcomes instead of a few points.'
      ] },
      { table: { caption: 'Sensitivity of Year 3 net income to two assumptions ($ millions)', head: ['Revenue growth', 'Gross margin 37%', 'Gross margin 38%', 'Gross margin 39%'], rows: [
        ['5%', '87.1', '96.5', '106.0'],
        ['10%', '94.1', '104.0', '113.9'],
        ['15%', '101.0', '111.4', '121.7']
      ] } },
      { p: 'Read the middle row and the middle column. One point of gross margin is worth `1,320 × 1% × (1 − 25%) = 9.9` million of net income. Five points of growth are worth only about 7.4 million. So one point of margin matters more than five points of growth, and an analyst’s time is best spent on prices and product costs.' },
      { fig: { type: 'line', title: 'Year 3 net income under three growth rates', x: 'Gross margin (%)', y: 'Net income ($ millions)', series: [
        { name: '15% growth', pts: [[37, 101.0], [38, 111.4], [39, 121.7]] },
        { name: '10% growth', pts: [[37, 94.1], [38, 104.0], [39, 113.9]] },
        { name: '5% growth', pts: [[37, 87.1], [38, 96.5], [39, 106.0]], dash: true }
      ], note: 'Steep lines mean margin matters a great deal; the gaps between them show what growth is worth.' } },
      { worked: { title: 'Worked example: a downside scenario', setup: 'A weak economy: no sales growth, gross margin 36%, and everything else as in the base case.',
        steps: [
          'Revenue stays at 1,200. Gross profit: `1,200 × 36% = 432`',
          'SG&A: `1,200 × 21.5% = 258`. EBIT: `432 − 258 − 54 = 120`',
          'EBT: `120 − 25.2 = 94.8`. Net income: `94.8 × (1 − 25%) = **71.1**`',
          'Interest coverage: `120 ÷ 25.2 = **4.8**` times'
        ],
        answer: 'Net income falls 29% from Year 2’s 100, but interest is still covered 4.8 times. A lender would find that reassuring. A shareholder would not.' } },
      { tip: 'One or two inputs moved at a time: sensitivity. A story with all inputs set together: scenario. Thousands of random draws and a distribution: simulation.' },
      { key: 'Ratios and common-size percentages turn a sales forecast into forecast statements; sensitivity, scenario and simulation analysis then turn one forecast into a range.' }
    ] }
  ],
  recap: [
    'A ratio becomes useful when it is compared with the past, with peers or with a target, and then explained.',
    'Vertical common-size divides by revenue or total assets; horizontal common-size divides by the same line in a base year.',
    'When an income statement figure meets a balance sheet figure, use the average balance.',
    'Activity: inventory pairs with COGS, receivables with revenue, payables with purchases; days are 365 divided by turnover.',
    'Liquidity: the current, quick and cash ratios get stricter in turn, and the cash conversion cycle is DOH plus DSO minus days of payables.',
    'Solvency: lower debt ratios and higher coverage ratios are stronger.',
    'Profitability: margins measure profit per dollar of sales and returns measure profit per dollar invested.',
    'Equal cuts to the top and bottom raise a ratio above 1 and lower a ratio below 1.',
    'Three-part DuPont: ROE is net margin times asset turnover times leverage. Five-part DuPont splits net margin into tax burden, interest burden and EBIT margin.',
    'Leverage lifts ROE only while assets earn more than the debt costs, and it magnifies bad years too.',
    'Industry ratios such as same-store sales, RevPAR and net interest margin capture what the standard set misses.',
    'Segment ratios show which part of the company causes the group’s result.',
    'Forecasts start with revenue, apply margins and turnover ratios, and should be shown as a range through sensitivity, scenario or simulation analysis.'
  ],
  formulas: [
    ['Average balance', 'Average balance = (Opening balance + Closing balance) ÷ 2'],
    ['Common-size lines', 'Common-size income statement line = Line item ÷ Revenue; Common-size balance sheet line = Line item ÷ Total assets'],
    ['Horizontal index', 'Horizontal index = Amount this year ÷ Amount in the base year × 100'],
    ['Inventory', 'Inventory turnover = COGS ÷ Average inventory; DOH = 365 ÷ Inventory turnover'],
    ['Receivables', 'Receivables turnover = Revenue ÷ Average receivables; DSO = 365 ÷ Receivables turnover'],
    ['Purchases', 'Purchases = COGS + Closing inventory − Opening inventory'],
    ['Payables', 'Payables turnover = Purchases ÷ Average trade payables; Days of payables = 365 ÷ Payables turnover'],
    ['Wider turnover ratios', 'Working capital turnover = Revenue ÷ Average working capital; Fixed asset turnover = Revenue ÷ Average net fixed assets; Total asset turnover = Revenue ÷ Average total assets'],
    ['Liquidity ratios', 'Current ratio = Current assets ÷ Current liabilities; Quick ratio = (Cash + Short-term marketable investments + Receivables) ÷ Current liabilities; Cash ratio = (Cash + Short-term marketable investments) ÷ Current liabilities'],
    ['Defensive interval', 'Defensive interval = (Cash + Short-term marketable investments + Receivables) ÷ Daily cash expenditures'],
    ['Cash conversion cycle', 'Cash conversion cycle = DOH + DSO − Days of payables'],
    ['Leverage ratios', 'Debt to assets = Total debt ÷ Total assets; Debt to capital = Total debt ÷ (Total debt + Total equity); Debt to equity = Total debt ÷ Total equity; Financial leverage = Average total assets ÷ Average total equity; Debt to EBITDA = Total debt ÷ EBITDA'],
    ['Coverage ratios', 'Interest coverage = EBIT ÷ Interest payments; Fixed charge coverage = (EBIT + Lease payments) ÷ (Interest payments + Lease payments)'],
    ['Margins', 'Gross margin = Gross profit ÷ Revenue; Operating margin = Operating profit ÷ Revenue; Pretax margin = EBT ÷ Revenue; Net margin = Net income ÷ Revenue'],
    ['Returns', 'Operating ROA = Operating profit ÷ Average total assets; ROA = Net income ÷ Average total assets; Return on total capital = EBIT ÷ Average total debt and equity; ROE = Net income ÷ Average total equity'],
    ['Return on common equity', 'Return on common equity = (Net income − Preferred dividends) ÷ Average common equity'],
    ['Three-part DuPont', 'ROE = (Net income ÷ Revenue) × (Revenue ÷ Average total assets) × (Average total assets ÷ Average equity)'],
    ['Five-part DuPont', 'ROE = (Net income ÷ EBT) × (EBT ÷ EBIT) × (EBIT ÷ Revenue) × (Revenue ÷ Average total assets) × (Average total assets ÷ Average equity)'],
    ['Segment ratios', 'Segment margin = Segment profit ÷ Segment revenue; Segment turnover = Segment revenue ÷ Segment assets; Segment ROA = Segment profit ÷ Segment assets; Segment debt ratio = Segment liabilities ÷ Segment assets'],
    ['Sustainable growth', 'Payout ratio = Dividends ÷ Net income; b = 1 − Payout ratio; g = b × ROE']
  ],
  glossary: [
    ['Activity ratio', 'A ratio that measures how efficiently a company uses its assets, such as inventory turnover.'],
    ['Cash conversion cycle', 'The days between paying suppliers and collecting from customers: DOH plus DSO minus days of payables.'],
    ['Common-size statement', 'A statement in which every line is shown as a percentage of one base, so that companies of different size can be compared.'],
    ['Covenant', 'A promise in a loan agreement, often a limit on a ratio, that protects the lender.'],
    ['Cross-sectional analysis', 'Comparing several companies, or a company and its industry, at one point in time.'],
    ['Defensive interval ratio', 'The number of days a company could pay its cash costs from its quick assets alone.'],
    ['DOH', 'Days of inventory on hand: how long goods are held, on average, before being sold.'],
    ['DSO', 'Days of sales outstanding: how long customers take, on average, to pay.'],
    ['DuPont analysis', 'Breaking return on equity into parts that multiply back to it.'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation.'],
    ['Financial leverage', 'Average total assets divided by average total equity.'],
    ['Fixed charge coverage', 'EBIT plus lease payments, divided by interest plus lease payments.'],
    ['Interest burden', 'EBT divided by EBIT: the share of operating profit kept after interest.'],
    ['Liquidity', 'The ability to meet short-term obligations.'],
    ['Quick assets', 'Cash, short-term marketable investments and receivables.'],
    ['RevPAR', 'Revenue per available room: a hotel’s room revenue divided by all the rooms it could have sold.'],
    ['Same-store sales growth', 'Sales growth at shops that were open throughout both periods.'],
    ['Scenario analysis', 'Changing many assumptions together to describe one consistent future.'],
    ['Sensitivity analysis', 'Changing one or two assumptions at a time to see how much the result moves.'],
    ['Simulation', 'Drawing inputs at random many times from set ranges to build a distribution of results.'],
    ['Solvency', 'The ability to meet long-term obligations, both interest and principal.'],
    ['Sustainable growth rate', 'The growth a company can fund from retained profit with leverage unchanged: retention rate times ROE.'],
    ['Tax burden', 'Net income divided by EBT: the share of pretax profit kept after tax.'],
    ['Working capital', 'Current assets minus current liabilities.']
  ],
  checks: [
    ['136+40', '176'], ['148+50', '198'], ['460+100-40-80', '440'], ['1200-744-258-50', '148'], ['148-18-30', '100'],
    ['(90+110)/2', '100'], ['(110+190)/2', '150'], ['(110+130)/2', '120'], ['(130+230)/2', '180'], ['(60+64)/2', '62'], ['(64+116)/2', '90'],
    ['(370+400)/2', '385'], ['(400+540)/2', '470'], ['(680+760)/2', '720'], ['(760+1040)/2', '900'], ['(440+460)/2', '450'],
    ['100*744/1200', '62.0'], ['100*456/1200', '38.0'], ['100*224/1000', '22.4'], ['100*258/1200', '21.5'], ['100*50/1200', '4.2'], ['100*148/1200', '12.3'], ['100*18/1200', '1.5'], ['100*30/1200', '2.5'], ['100*100/1200', '8.3'],
    ['37-20.5-4', '12.5'], ['12.5-0.5-3', '9.0'],
    ['100*80/760', '10.5'], ['100*40/1040', '3.8'], ['100*110/760', '14.5'], ['100*190/1040', '18.3'], ['100*130/760', '17.1'], ['100*230/1040', '22.1'], ['100*400/760', '52.6'], ['100*540/1040', '51.9'], ['100*40/760', '5.3'], ['100*120/760', '15.8'], ['100*260/1040', '25.0'], ['100*160/760', '21.1'], ['100*320/1040', '30.8'], ['100*20/760', '2.6'], ['100*20/1040', '1.9'], ['100*460/760', '60.5'], ['100*440/1040', '42.3'],
    ['190/110*100', '172.7'], ['230/130*100', '176.9'], ['1040/760*100', '136.8'], ['(100+320)/(20+160)*100', '233.3'], ['440/460*100', '95.7'], ['(1-440/460)*100', '4.3'],
    ['920/1000*100', '92.0'], ['90/110*100', '81.8'], ['110/130*100', '84.6'], ['3.2*2.5', '8.0'], ['2+3.2*2.5', '10.0'],
    ['600/((110+130)/2)', '5.00'], ['365/(600/120)', '73.0'], ['1000/100', '10.00'], ['365*100/1000', '36.5'], ['600+130-110', '620'], ['365*62/620', '36.5'],
    ['744/180', '4.13'], ['365*180/744', '88.3'], ['1200/150', '8.00'], ['365*150/1200', '45.6'], ['744+230-130', '844'], ['844/90', '9.38'], ['365*90/844', '38.9'], ['190/1200*365', '57.8'],
    ['1000/185', '5.41'], ['1200/200', '6.00'], ['1000/385', '2.60'], ['1200/470', '2.55'], ['1000/720', '1.39'], ['1200/900', '1.33'],
    ['320/120', '2.67'], ['460/260', '1.77'], ['190/120', '1.58'], ['230/260', '0.88'], ['80/120', '0.67'], ['40/260', '0.15'],
    ['600+224+8+32', '864'], ['864/365', '2.367'], ['190/(864/365)', '80.3'], ['744+258+18+30', '1,050'], ['1050/365', '2.877'], ['230*365/1050', '79.95'],
    ['365*180/744+365*150/1200-365*90/844', '95.0'], ['365*180/744-73', '15.3'], ['365*150/1200-36.5', '9.1'], ['365*90/844-36.5', '2.4'], ['744/5', '148.8'], ['180-744/5+150-1200/10', '61.2'],
    ['100*180/760', '23.7'], ['100*420/1040', '40.4'], ['100*180/640', '28.1'], ['100*420/860', '48.8'], ['180/460', '0.39'], ['420/440', '0.95'], ['720/450', '1.60'], ['900/450', '2.00'], ['180/176', '1.02'], ['420/198', '2.12'],
    ['136/8', '17.0'], ['148/18', '8.2'], ['156/28', '5.57'], ['172/42', '4.10'],
    ['100*128/1000', '12.8'], ['100*130/1200', '10.8'], ['100*136/720', '18.9'], ['100*148/900', '16.4'], ['100*96/720', '13.3'], ['100*100/900', '11.1'], ['(570+640)/2', '605'], ['(640+860)/2', '750'], ['100*136/605', '22.5'], ['100*148/750', '19.7'], ['100*96/450', '21.3'], ['100*100/450', '22.2'],
    ['100*30/130', '23.1'], ['148*100/130', '113.8'], ['100*148*(100/130)/750', '15.2'], ['100*136*0.75/605', '16.9'], ['100*90/360', '25.0'],
    ['100*(148/136-1)', '8.8'], ['100*(100/96-1)', '4.2'], ['100*(1040/760-1)', '36.8'], ['360/160', '2.25'], ['130/160', '0.81'],
    ['1000/720', '1.3889'], ['1200/900', '1.3333'], ['100*96/450', '21.33'], ['100*100/450', '22.22'], ['100*(100/1200)*(1200/900)*1.6', '17.78'], ['420-180', '240'], ['100*70/500', '14.0'], ['100*10/500', '2.0'],
    ['96/128', '0.7500'], ['100/130', '0.7692'], ['128/136', '0.9412'], ['130/148', '0.8784'], ['100*148/1200', '12.33'],
    ['100*(96/450)*(100/130)/(96/128)', '21.88'], ['100*(96/450)*(100/130)/(96/128)*(130/148)/(128/136)', '20.42'], ['100*(100/1200)*(1000/720)*1.6', '18.52'],
    ['100*(96/450)*((100/130)/(96/128)-1)', '0.55'], ['100*(96/450)*(100/130)/(96/128)*(1-(130/148)/(128/136))', '1.46'], ['100*(96/450)*(100/130)/(96/128)*(130/148)/(128/136)-100*(100/1200)*(1000/720)*1.6', '1.90'], ['100*(100/1200)*1.6*(1000/720-1200/900)', '0.74'], ['100*(100/900)*(2-1.6)', '4.44'], ['100*(100/450-96/450)', '0.89'],
    ['100*(96/450)*(100/130)/(96/128)*(130/148)/(128/136)-100*(100/900)*1.6', '2.64'],
    ['70+35-40', '65.0'], ['9*1.5*1.5', '20.3'], ['100*(100/900)*1.5', '16.7'], ['12.5/0.5', '25.0'],
    ['100*(500/480-1)', '4.2'], ['100*(486/480-1)', '1.25'], ['120*0.75', '90'], ['150*0.55', '82.50'], ['100*(90-40)/2000', '2.5'], ['Math.sqrt(2/4)', '0.71'], ['Math.sqrt(2/4)/10', '0.07'], ['Math.sqrt(10)', '3.16'], ['Math.sqrt(10)/10', '0.32'],
    ['100*82/480', '17.1'], ['100*90/500', '18.0'], ['100*64/520', '12.3'], ['100*70/700', '10.0'], ['480/340', '1.41'], ['500/360', '1.39'], ['520/340', '1.53'], ['700/640', '1.09'], ['100*82/340', '24.1'], ['100*90/360', '25.0'], ['100*64/340', '18.8'], ['100*70/640', '10.9'], ['100*180/520', '34.6'], ['100*6/300', '2.0'], ['360+640+40', '1,040'],
    ['96/50', '1.92'], ['100/48', '2.08'], ['100*((100/48)/(96/50)-1)', '8.5'], ['0.6*100*100/450', '13.3'], ['0.6*100*(100/900)*1.6', '10.7'], ['100+50-80-100+52+8', '30'], ['100*30/420', '7.1'], ['96+40-20-20+4+6', '106'], ['100*106/180', '58.9'],
    ['1200*1.1', '1,320'], ['1320*0.38', '501.6'], ['1320*0.215', '283.8'], ['1320*(0.38-0.215)-54', '163.8'], ['420*0.06', '25.2'], ['1320*0.165-54-25.2', '138.6'], ['138.6*0.25', '34.65'], ['(1320*0.165-79.2)*0.75', '103.95'], ['1320/8', '165'], ['163.8/25.2', '6.5'],
    ['(1260*0.155-79.2)*0.75', '87.1'], ['(1260*0.165-79.2)*0.75', '96.5'], ['(1260*0.175-79.2)*0.75', '106.0'], ['(1320*0.155-79.2)*0.75+1e-9', '94.1'], ['(1320*0.175-79.2)*0.75+1e-9', '113.9'], ['(1380*0.155-79.2)*0.75', '101.0'], ['(1380*0.165-79.2)*0.75', '111.4'], ['(1380*0.175-79.2)*0.75', '121.7'],
    ['1320*0.01*0.75', '9.9'], ['60*0.165*0.75', '7.4'], ['1200*0.36-258-54', '120'], ['(120-25.2)*0.75', '71.1'], ['120/25.2', '4.8']
  ]
});
