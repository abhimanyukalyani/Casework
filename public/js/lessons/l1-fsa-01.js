/* Level I Financial Statement Analysis, Learning Module 1: Introduction to Financial Statement Analysis.
   Original teaching text written for this site. */
LESSON('r1-fsa-01', {
  minutes: 90,
  why: 'Before you can judge a company you need to know what its reports say, who checked them, and what to do with them in what order. This chapter gives you the map: why analysts read financial statements, a six-step method for doing it, how the statements fit together, and where the useful details hide outside them. The rest of Financial Statement Analysis takes one statement or one topic at a time, and each of those chapters assumes you can place it on this map.',
  before: [],
  outcomes: [
    'Describe the six steps of the financial statement analysis framework, with the inputs and outputs of each',
    'Describe the roles of financial statement analysis and the decisions it supports',
    'Describe why regulatory filings, the notes and supplementary information, management’s commentary and the audit report matter to an analyst',
    'Describe what different financial reporting systems mean for analysis, and why analysts must keep up with changes in reporting standards',
    'Describe the information sources analysts use besides annual and interim financial reports'
  ],
  sections: [
    { id: 'role', h: 'What financial statement analysis is for, and who does it', los: [1], blocks: [
      { p: 'Suppose a friend asks you to put money into her café. You would not decide on the taste of the coffee alone. You would ask what the café earns, what it owns, what it owes and whether cash is coming in. Companies answer the same questions for outsiders by publishing **financial statements**, and working through those answers is the subject of this whole topic area.' },
      { p: 'Two jobs are easy to mix up. **Financial reporting** is done by the company: it records what happened and publishes it under a set of rules. **Financial statement analysis** is done by the reader: it takes those reports, adds other information, and turns them into a decision.' },
      { def: ['Financial statement analysis', 'Using a company’s financial reports, together with other relevant information, to judge its past, present and likely future performance and financial position, so that an economic decision can be made.'] },
      { p: '**Performance** means how well the company did over a period: did it make a profit, and did it generate cash? **Financial position** means how things stand on one date: what the company owns and what it owes. A company can score well on one and badly on the other. A fast-growing shop may be profitable and still be unable to pay its suppliers next month.' },
      { eg: 'Think of a runner’s watch. Performance is the distance and pace of this morning’s run. Position is the runner’s weight, resting pulse and injuries today. You need both to guess how the next race will go, and the next race is what you care about.' },
      { p: 'Notice the word "future". Reports describe the past, but nobody can invest in the past. The past matters because it is the best evidence we have about profits, cash and risks still to come. Judging risk is as much a part of the job as judging profit.' },
      { h3: 'The decisions it supports' },
      { list: [
        '**Buying or selling shares.** An investor in shares (equity) estimates what the company is worth and compares that with the share price.',
        '**Lending.** A bank or bond investor decides whether to lend, how much, at what interest rate and with what safeguards in the contract.',
        '**Rating credit.** A credit rating agency gives an opinion on how likely a borrower is to pay its debts on time.',
        '**Buying a whole company.** An acquirer works out a price for a takeover or merger, and a venture capital or private equity firm does the same for a stake in a private company.',
        '**Checking on an existing holding.** A lender tests whether the borrower still meets the terms of the loan, and a shareholder judges how well management is doing.',
        '**Trading with the company.** A supplier decides whether to let it buy on credit, and a large customer checks that it will still be there in five years.'
      ] },
      { h3: 'The same report, two different readers' },
      { p: 'The decision shapes what you look for. A **shareholder** owns part of the business. If it does very well the shareholder gains without limit, and if it fails the shareholder is paid last. A **lender** is promised fixed interest and the return of the loan, and gets no more than that however well the company does. So a lender’s upside is capped, while the downside is losing the loan.' },
      { fig: { type: 'sides', title: 'One set of statements, two sets of questions', left: ['Equity analyst', ['How fast can profit and cash grow?', 'What is the business worth per share?', 'Is the share price above or below that?', 'Upside is open, so growth matters most']], right: ['Credit analyst', ['Is there enough cash to pay interest?', 'How much other debt is there, and when is it due?', 'What could be sold if things go wrong?', 'Upside is capped, so safety matters most']] } },
      { p: 'Neither reader ignores the other’s questions. A shareholder is wiped out if the company cannot pay its lenders, and a lender is safer when the business is growing. The difference is one of emphasis, and it decides which numbers get the most time.' },
      { trap: 'Statements are written for investors, lenders and other creditors as a group, who cannot demand private information. They are not tailored to one user, and they do not state what the company is worth. An answer that says the purpose of financial reports is "to show the value of the company" or "to help management run the business" is wrong. Estimating value is the analyst’s job.' },
      { key: 'Companies do financial reporting; analysts do financial statement analysis, which turns reports and other information into a judgement about performance, position and risk for a particular decision.' }
    ] },

    { id: 'statements', h: 'The statements in one page', los: [1, 2], blocks: [
      { p: 'A full annual set normally has four statements plus the notes. Some names vary. The balance sheet is also called the statement of financial position. The income statement is also called the statement of profit or loss, the statement of operations or the P&L. Learn both, because exam questions switch between them.' },
      { table: { caption: 'What each statement tells you', head: ['Statement', 'Question it answers', 'Covers'], rows: [
        ['Balance sheet', 'What does the company own and owe?', 'One date'],
        ['Income statement', 'Did it make a profit?', 'A period'],
        ['Statement of changes in equity', 'Why did the owners’ share change?', 'A period'],
        ['Cash flow statement', 'Where did cash come from and go?', 'A period'],
        ['Notes', 'How were the numbers worked out, and what is behind them?', 'Both']
      ] } },
      { eg: 'A balance sheet is a photograph. The other three are films. A photograph taken on 31 December cannot show you what happened in June, and a film of the year tells you how one photograph turned into the next.' },
      { h3: 'The five building blocks' },
      { list: [
        '**Assets**: things of value the company controls, such as cash, beans in the storeroom, a delivery van, or money customers owe it.',
        '**Liabilities**: what the company owes to others, such as unpaid supplier bills and bank loans.',
        '**Equity**: what is left for the owners after the liabilities are taken away from the assets.',
        '**Income**: increases in equity from doing business, mainly **revenue**, the amount earned by selling goods or services.',
        '**Expenses**: decreases in equity from doing business, such as the cost of goods sold, wages, rent and interest.'
      ] },
      { p: 'The first three are tied together by one equation that is always true. Everything a company has was paid for by somebody: either by people it owes, or by its owners.' },
      { formula: 'Assets = Liabilities + Equity', name: 'The accounting equation', where: 'Rearranged, `Equity = Assets − Liabilities`. That is why equity is also called net assets or the residual interest.' },
      { eg: 'You own a flat worth 200,000 and owe 150,000 on the mortgage. Your asset is 200,000, your liability is 150,000 and your equity is 50,000. Every business follows the same line.' },
      { p: 'The income statement sums up the last two blocks. **Net income** (also called profit, net profit or earnings) is what remains of income after all expenses, including tax.' },
      { formula: 'Net income = Income − Expenses', name: 'Net income' },
      { h3: 'Profit is not cash' },
      { p: 'Companies use **accrual accounting**. Revenue is recorded when it is earned, that is, when the goods or services have been delivered, whether or not the customer has paid. Expenses are recorded when they are incurred, whether or not the bill has been paid. This gives a fairer picture of a period’s trading, but it means that profit and the change in cash are nearly always different numbers. That is exactly why a separate cash flow statement exists.' },
      { p: 'The **cash flow statement** sorts every cash movement into three groups. **Operating** cash flows come from the day-to-day business. **Investing** cash flows come from buying and selling long-term assets such as machines. **Financing** cash flows are dealings with the people who fund the company: owners and lenders.' },
      { p: 'There is one more wrinkle. A few gains and losses bypass net income and are reported as **other comprehensive income (OCI)**, for example some currency translation effects. Net income plus OCI is **comprehensive income**. It may be shown as one continuous statement or as two statements in a row. The chapters on income statements and balance sheets take this further, and our small company has none.' },
      { trap: 'A balance sheet is "as at" a date and an income statement is "for the year ended" a date. If an answer choice has a balance sheet showing performance over a period, reject it.' },
      { key: 'The balance sheet is a snapshot that obeys assets = liabilities + equity; the income, equity and cash flow statements explain how one snapshot became the next.' }
    ] },

    { id: 'build', h: 'A company from nothing: ten transactions', los: [1], blocks: [
      { p: 'The quickest way to see how statements work is to build a set. Copperleaf Coffee is an invented company that roasts coffee beans and sells them. We follow its whole first year, one event at a time, with every amount in thousands of dollars. After each event the accounting equation must still balance.' },
      { h3: 'Raising money and getting ready' },
      { list: [
        '**1. The owners put in 100 of cash for shares.** Cash rises 100 and equity rises 100.',
        '**2. The company borrows 60 from a bank at 5% a year.** Cash rises 60 and a liability, the loan, rises 60.',
        '**3. It pays 80 for a roasting machine.** Cash falls 80 and equipment rises 80. One asset became another, so nothing else moves.',
        '**4. It buys 90 of raw beans on credit.** Inventory (goods held for sale) rises 90. A liability called accounts payable, the unpaid supplier bills, rises 90.'
      ] },
      { p: 'Four events in, there has been no profit or loss at all. Raising money is not income, because the owners and the bank have a claim on it. Buying a machine or beans is not yet an expense, because the company still has something of value.' },
      { h3: 'Trading' },
      { list: [
        '**5. It sells coffee for 150.** Customers pay 120 now and owe 30, which is recorded as accounts receivable. Revenue is the full 150, so equity rises 150. The beans in those sales had cost 75, so inventory falls 75 and an expense, cost of goods sold, cuts equity by 75.',
        '**6. It pays suppliers 70 of the 90 it owes.** Cash falls 70 and accounts payable falls 70. This is not an expense: the cost of beans is counted when they are sold, not when the bill is paid.',
        '**7. It pays 42 for wages and rent.** Cash falls 42 and expenses cut equity by 42.'
      ] },
      { h3: 'Year end' },
      { list: [
        '**8. It records depreciation of 10.** The machine will last 8 years and be worth nothing at the end, so one eighth of its cost, `80 ÷ 8 = 10`, is charged against each year. Equipment falls 10 and an expense cuts equity by 10. No cash moves.',
        '**9. It pays the bank interest** of `60 × 5% = 3`. Cash falls 3 and an expense cuts equity by 3.',
        '**10. It works out income tax and pays a dividend.** Profit before tax is 20 and the tax rate is 25%, so tax expense is 5. It will be paid next year, so a liability called tax payable rises 5. The company also pays its owners a **dividend** of 4 in cash, which cuts equity by 4 but is not an expense.'
      ] },
      { def: ['Depreciation', 'The spreading of a long-lived asset’s cost over the years it is used. It is an expense with no cash payment in the year it is charged, because the cash went out when the asset was bought.'] },
      { eg: 'If you buy a 600 laptop for a three-year degree, saying that it cost you 600 in the first year and nothing afterwards would be misleading. 200 a year tells the story better. Depreciation does that for a machine.' },
      { h3: 'Every event on one grid' },
      { table: { caption: 'Copperleaf’s first year ($ thousands)', head: ['Event', 'Cash', 'Receivables', 'Inventory', 'Equipment', 'Liabilities', 'Equity'], rows: [
        ['1 Shares', '100', '', '', '', '', '100'],
        ['2 Loan', '60', '', '', '', '60', ''],
        ['3 Machine', '−80', '', '', '80', '', ''],
        ['4 Beans on credit', '', '', '90', '', '90', ''],
        ['5 Sales', '120', '30', '', '', '', '150'],
        ['5 Cost of those sales', '', '', '−75', '', '', '−75'],
        ['6 Pay suppliers', '−70', '', '', '', '−70', ''],
        ['7 Wages and rent', '−42', '', '', '', '', '−42'],
        ['8 Depreciation', '', '', '', '−10', '', '−10'],
        ['9 Interest', '−3', '', '', '', '', '−3'],
        ['10 Tax', '', '', '', '', '5', '−5'],
        ['10 Dividend', '−4', '', '', '', '', '−4'],
        ['**Year end**', '**81**', '**30**', '**15**', '**70**', '**85**', '**111**']
      ] } },
      { p: 'Check the last row. Assets are `81 + 30 + 15 + 70 = 196`. Liabilities plus equity are `85 + 111 = 196`. The two sides agree because each single event kept them equal. This habit of recording two sides to every event is called **double-entry bookkeeping**.' },
      { tip: 'For any "what does this transaction do?" question, find the two sides first. Then ask whether equity moved because of trading. If it did, the income statement is involved. If not, it is only a balance sheet swap.' },
      { trap: 'Three payments here are not expenses: paying for the machine, paying the supplier bill and paying the dividend. And one expense, depreciation, is not a payment. Questions are built on exactly these mismatches.' },
      { key: 'Every event has two sides, so the accounting equation holds after each one; only trading events reach profit, and cash can move at a quite different time.' }
    ] },

    { id: 'links', h: 'How the statements link', los: [1], blocks: [
      { p: 'Now we turn the grid into statements. Nothing new is added. Each statement takes one column, or one group of rows, and tells its story.' },
      { table: { caption: 'Copperleaf: income statement for Year 1 ($ thousands)', head: ['Line', 'Amount'], rows: [
        ['Revenue', '150'],
        ['Cost of goods sold', '−75'],
        ['Gross profit', '75'],
        ['Wages and rent', '−42'],
        ['Depreciation', '−10'],
        ['Operating profit', '23'],
        ['Interest expense', '−3'],
        ['Profit before tax', '20'],
        ['Income tax at 25%', '−5'],
        ['**Net income**', '**15**']
      ] } },
      { p: 'The layers have names you will meet constantly. **Gross profit** is revenue less the cost of the goods sold. **Operating profit** takes off the other costs of running the business, and is close to what analysts call EBIT, earnings before interest and tax. Net income is what is left for the owners after the lender and the tax authority.' },
      { h3: 'Link 1: profit flows into equity' },
      { p: 'Net income belongs to the owners. The company can pay some of it out as a dividend and keep the rest. The part kept, added up over all the years since the company began, is **retained earnings**, a line within equity.' },
      { formula: 'Ending retained earnings = Beginning retained earnings + Net income − Dividends', name: 'How profit reaches the balance sheet' },
      { p: 'Copperleaf started with none, so ending retained earnings are `0 + 15 − 4 = 11`. Add the 100 the owners paid in and total equity is `100 + 11 = 111`. The **statement of changes in equity** is the page that shows this movement line by line.' },
      { h3: 'Link 2: the cash flow statement explains the cash line' },
      { p: 'Sort the cash column of the grid into the three groups. Operating: 120 from customers, 70 to suppliers, 42 for wages and rent, and 3 of interest. Investing: 80 for the machine. Financing: 100 from owners, 60 from the bank, and 4 of dividends.' },
      { worked: { title: 'Worked example: Copperleaf’s cash flow statement', setup: 'Find the three subtotals and show that they explain the cash balance ($ thousands). Interest paid is treated as operating here.',
        steps: [
          'Operating: `120 − 70 − 42 − 3 = **5**`',
          'Investing: `**−80**`',
          'Financing: `100 + 60 − 4 = **156**`',
          'Change in cash: `5 − 80 + 156 = 81`',
          'Opening cash was 0, so closing cash is `0 + 81 = **81**`, the same as the balance sheet'
        ],
        answer: 'Nearly all the cash in the bank came from owners and the lender. The business itself produced only 5.' } },
      { fig: { type: 'bars', title: 'Where Copperleaf’s 81 of cash came from', items: [['Operating', 5], ['Investing', -80], ['Financing', 156], ['Change in cash', 81]], note: 'Thousands of dollars. The first three add up to the last.' } },
      { formula: 'Ending cash = Beginning cash + Operating cash flow + Investing cash flow + Financing cash flow', name: 'How cash flow reaches the balance sheet' },
      { h3: 'Link 3: why profit was 15 and operating cash was 5' },
      { p: 'You can walk from net income to operating cash flow by undoing the places where accrual accounting and cash part company. This walk is worth learning now because it shows all the statements at work together. The chapter Analyzing Statements of Cash Flows I builds it into a full method.' },
      { worked: { title: 'Worked example: from net income to operating cash flow', setup: 'Start from net income of 15 ($ thousands).',
        steps: [
          'Add back depreciation, an expense that used no cash: `15 + 10 = 25`',
          'Take off the 30 of sales that customers have not paid for: `25 − 30 = −5`',
          'Take off the 15 of beans that are still in the storeroom: `−5 − 15 = −20`',
          'Add the 20 of supplier bills not yet paid: `−20 + 20 = 0`',
          'Add the 5 of tax not yet paid: `0 + 5 = **5**`'
        ],
        answer: 'The profit is real, but much of it is sitting in unpaid customer bills and unsold beans. An analyst wants to know whether that is normal growth or a warning.' } },
      { table: { caption: 'Copperleaf: balance sheet at the end of Year 1 ($ thousands)', head: ['Assets', 'Amount', 'Liabilities and equity', 'Amount'], rows: [
        ['Cash', '81', 'Accounts payable', '20'],
        ['Accounts receivable', '30', 'Tax payable', '5'],
        ['Inventory', '15', 'Bank loan', '60'],
        ['Equipment (80 less 10)', '70', 'Share capital', '100'],
        ['', '', 'Retained earnings', '11'],
        ['**Total assets**', '**196**', '**Total liabilities and equity**', '**196**']
      ] } },
      { tip: 'Follow one mistake through the statements to test yourself. If depreciation were left out, profit before tax would be too high by 10, tax too high by 2.5, net income and equity too high by 7.5, equipment too high by 10 and tax payable too high by 2.5. Cash would not change, because no cash was involved.' },
      { trap: 'The dividend never appears on the income statement. It is a sharing-out of profit, not a cost of earning it. Look for it in the statement of changes in equity and in financing cash flows.' },
      { key: 'Net income less dividends feeds retained earnings, the three cash flow groups explain the change in cash, and differences between profit and cash show up as receivables, inventory, payables and depreciation.' }
    ] },

    { id: 'framework', h: 'The six-step framework', los: [0], blocks: [
      { p: 'Annual reports can run to hundreds of pages. Reading one from the front with no plan wastes days and misses the point. The curriculum gives a six-step framework that works for any question, from "should we lend to this firm?" to "why did margins fall?".' },
      { fig: { type: 'flow', title: 'The financial statement analysis framework', steps: [['1 Purpose', 'State the question and context'], ['2 Collect', 'Gather the data'], ['3 Process', 'Adjust, compute, forecast'], ['4 Interpret', 'Say what it means'], ['5 Conclude', 'Recommend and communicate'], ['6 Follow up', 'Update as facts change']] } },
      { eg: 'A doctor does the same. Why has the patient come? Take the history and order tests. Run the tests. Read the results against the symptoms. Explain the diagnosis and prescribe. Book a check-up in six weeks. Testing before asking what is wrong would be odd, and so would never checking whether the treatment worked.' },
      { h3: 'What goes in and what comes out' },
      { table: { caption: 'Inputs and outputs of each step', head: ['Step', 'What you work from', 'What you produce'], rows: [
        ['1. State the purpose and context', 'The job, the client’s needs, the firm’s guidelines', 'A clear question, the form of the final product, a timetable and a budget'],
        ['2. Collect data', 'Financial statements, other data, talks with management, suppliers and customers, site visits', 'Organised statements, data tables, notes of answers received'],
        ['3. Process data', 'The data from step 2', 'Adjusted statements, common-size statements, ratios, charts, forecasts'],
        ['4. Analyse and interpret', 'The data and the processed results', 'Answers: what the numbers mean for the question'],
        ['5. Develop and communicate conclusions', 'The results, earlier reports, rules on what a report must contain', 'A report or presentation with a recommendation'],
        ['6. Follow up', 'New information as it arrives', 'Updated reports and recommendations']
      ] } },
      { h3: 'Step 1 deserves the most thought' },
      { p: 'Sometimes the purpose is set for you: a credit team may use one fixed format for every loan. Often it is not, and then you have to decide what matters. Useful questions are: Who is asking, and what will they decide? What level of detail do they need? How long do I have? Which data and tools can I use? A sharp question cuts the later steps down to size.' },
      { h3: 'Step 3 and step 4 are different things' },
      { p: 'Step 3 changes the form of the data. You might adjust a figure so that two companies are comparable, or restate every line as a percentage of revenue (a **common-size** income statement), or calculate a **ratio**, which is one figure divided by another. Forecasts belong here too. Step 4 asks what the output means. "Receivables were 78 and rose 39%" is processing. "The company is letting customers pay later to keep sales growing" is interpretation.' },
      { trap: 'Exam questions describe an activity and ask which step it is. Calculating ratios, preparing charts and making adjustments are step 3, processing. Deciding what the ratios imply is step 4. Talking to management or visiting a factory is step 2, collecting. Writing the recommendation is step 5.' },
      { h3: 'Steps 5 and 6' },
      { p: 'A conclusion is only useful if it answers the question from step 1 in a form the reader can use. The report should separate facts from opinions and state the main risks and limits of the work. The Ethics topic turns those points into professional duties. Then the work continues: if you recommended a share, or lent the money, each new report is a chance to test whether your reasoning still holds.' },
      { p: 'The steps are listed in order, but real work loops. Processing may show that a number is missing and send you back to collect it. Follow-up often starts a new round from the top.' },
      { tip: 'A memory line for the order: "Please Collect Proof, Interpret, Conclude, Follow up". Purpose, collect, process, interpret, conclude, follow up.' },
      { key: 'Purpose, collect, process, interpret, conclude, follow up: calculations and forecasts are step 3, and saying what they mean is step 4.' }
    ] },

    { id: 'case', h: 'The framework at work: a case from start to finish', los: [0, 1], blocks: [
      { p: 'Ten years have passed. Copperleaf Coffee has grown into Copperleaf Group, a listed company, which means its shares trade on a stock exchange. Asha Menon works for a pension fund. We follow her through the six steps, with amounts now in millions of dollars.' },
      { h3: 'Step 1: purpose and context' },
      { p: 'The fund’s investment committee meets in two weeks. It wants to know whether to buy Copperleaf’s shares at the current price of $16.80 and will read at most two pages. Asha writes her question down: "Is Copperleaf’s growth good enough, and sound enough, to justify the price?" This is an equity question, so she cares about growth, the quality of the profit and value.' },
      { h3: 'Step 2: collect data' },
      { p: 'She downloads three annual reports with their notes, the transcripts of recent results calls, and reports from four similar roasters. She adds trade figures for the coffee market and calls two café owners who buy from Copperleaf. These are the figures she needs first.' },
      { table: { caption: 'Copperleaf Group: collected data ($ millions)', head: ['Item', 'Year 8', 'Year 9', 'Year 10'], rows: [
        ['Revenue', '400', '460', '529'],
        ['Operating profit', '48.0', '50.6', '52.9'],
        ['Net income', '30', '31', '32'],
        ['Operating cash flow', '36', '27', '15'],
        ['Accounts receivable, year end', '40', '56', '78']
      ] } },
      { h3: 'Step 3: process data' },
      { p: 'Raw figures hide patterns, so she turns them into growth rates and ratios. Three are enough here. The **operating margin** is operating profit divided by revenue. **Cash conversion** is operating cash flow divided by net income. **Days of receivables** says how many days of sales customers still owe at year end. The chapter Financial Analysis Techniques covers the full set of ratios.' },
      { formula: 'Days of receivables = 365 × Receivables ÷ Revenue', name: 'Days of receivables (using the year-end balance)' },
      { worked: { title: 'Worked example: processing the Year 10 figures', setup: 'Use the table above. Year 8 and Year 9 are done in the same way.',
        steps: [
          'Revenue growth: `529 ÷ 460 − 1 = **15.0%**`',
          'Operating margin: `52.9 ÷ 529 = **10.0%**`',
          'Cash conversion: `15 ÷ 32 = **0.47**`',
          'Days of receivables: `365 × 78 ÷ 529 = **53.8**` days'
        ],
        answer: 'These are results of processing. They do not yet say whether the shares are worth buying.' } },
      { table: { caption: 'Copperleaf Group: processed data', head: ['Measure', 'Year 8', 'Year 9', 'Year 10'], rows: [
        ['Revenue growth', 'n/a', '15.0%', '15.0%'],
        ['Operating margin', '12.0%', '11.0%', '10.0%'],
        ['Net income growth', 'n/a', '3.3%', '3.2%'],
        ['Cash conversion', '1.20', '0.87', '0.47'],
        ['Days of receivables', '36.5', '44.4', '53.8']
      ] } },
      { fig: { type: 'line', title: 'Profit creeps up while operating cash flow falls away', x: 'Year', y: '$ millions', yMin: 0, series: [{ name: 'Net income', pts: [[8, 30], [9, 31], [10, 32]] }, { name: 'Operating cash flow', pts: [[8, 36], [9, 27], [10, 15]] }] } },
      { p: 'She also makes a simple forecast. If revenue grows 15% again and the margin slips one more point to 9%, Year 11 revenue is `529 × 1.15 = 608.35` and operating profit is `608.35 × 9% = 54.8`. That is only 3.5% more profit from 15% more sales. Forecasting is still step 3, because it is a calculation.' },
      { h3: 'Step 4: analyse and interpret' },
      { p: 'Now she asks why. Sales grow 15% a year, yet profit grows about 3%, so each extra dollar of sales earns less. Customers are also taking longer to pay. A note to the accounts gives the reason: in Year 9 the company began offering distributors 60 days to pay instead of 30. How much cash does that tie up?' },
      { worked: { title: 'Worked example: how much cash slower customers are holding', setup: 'Suppose customers had still paid as quickly as in Year 8, in 36.5 days.',
        steps: [
          'Receivables would be `529 × 36.5 ÷ 365 = 52.9`',
          'Actual receivables are 78',
          'Extra cash tied up: `78 − 52.9 = **25.1**`'
        ],
        answer: 'About $25 million of reported sales has not yet turned into cash because of easier terms. The growth has been partly bought, with lower prices and later payment.' } },
      { p: 'Is that worth the price? Net income is $32 million and there are 40 million shares, so **earnings per share** are `32 ÷ 40 = $0.80`. The **price-to-earnings ratio** is the price divided by that: `16.80 ÷ 0.80 = 21`. Similar roasters trade at about 16 times earnings, with profit growing at a similar rate and better cash conversion. At 16 times, Copperleaf would be worth `16 × 0.80 = $12.80` a share.' },
      { h3: 'Step 5: conclude and communicate' },
      { p: 'Asha recommends not buying at $16.80. Her two pages open with that answer. They then give the evidence (falling margin, slower customers, a price above that of peers), keep facts apart from her own opinions, and name what could prove her wrong: the new distributors might settle in and start paying faster.' },
      { h3: 'Step 6: follow up' },
      { p: 'She lists what she will check in the next half-year report: days of receivables, the operating margin and cash conversion. If days fall back towards 40 while sales keep growing, her main worry has gone and she will reopen the question. A "no" needs follow-up just as much as a "yes".' },
      { trap: 'Do not stop at "revenue rose 15%". A number becomes analysis only when it is compared with something, such as its own past, similar companies or expectations, and tied back to the purpose in step 1.' },
      { key: 'A good analysis runs from one clear question to one clear answer: here, sales growth looked strong until receivables, cash and margins were read together.' }
    ] },

    { id: 'who-sets-rules', h: 'Who writes the rules and who enforces them', los: [2, 3], blocks: [
      { p: 'Copperleaf cannot report whatever it likes. Reports are useful only if readers can trust them and compare them, so there are rules. Two different kinds of body stand behind those rules, and the exam likes to test which is which.' },
      { eg: 'In football, one body writes the laws of the game and referees enforce them on the pitch. A referee cannot invent a new offside rule in the middle of a match, and the rule-writers do not hand out red cards.' },
      { h3: 'Standard setters write the accounting rules' },
      { list: [
        '**The International Accounting Standards Board (IASB)** writes **International Financial Reporting Standards (IFRS)**. It is an independent private body overseen by the IFRS Foundation. More than 140 jurisdictions require IFRS for most or all of their listed companies.',
        '**The Financial Accounting Standards Board (FASB)** writes **US GAAP**, the generally accepted accounting principles used by US companies. It too is an independent private body.'
      ] },
      { p: 'Standard setters are usually private, not-for-profit bodies. They research a problem, publish proposals, take comments from companies, auditors and investors, and then issue a standard. By themselves they have no power to make anybody follow it.' },
      { h3: 'Regulators give the rules force' },
      { p: 'A **regulator** is a public body with legal powers. It recognises a set of standards, requires companies that raise money from the public to report under them, reviews what they file, and can punish those that break the rules.' },
      { list: [
        '**The Securities and Exchange Commission (SEC)** regulates US securities markets. It accepts the FASB’s standards as US GAAP and oversees company filings.',
        '**In the European Union** each country has its own securities regulator, and the **European Securities and Markets Authority (ESMA)** works to keep their approach consistent. EU listed groups report under IFRS as adopted by the EU.',
        '**Elsewhere** the pattern is similar. India, for example, has the Securities and Exchange Board of India (SEBI), and its larger companies use Indian Accounting Standards, which are based on IFRS with some differences.'
      ] },
      { def: ['International Organization of Securities Commissions (IOSCO)', 'A worldwide association of securities regulators. It is not itself a regulator and cannot fine a company. It sets common principles and helps its members work together across borders.'] },
      { p: 'IOSCO’s principles rest on three objectives: **protecting investors**, making markets **fair, efficient and transparent**, and **reducing systemic risk**, which is the danger that one failure spreads through the whole financial system. One of its principles is that companies should disclose financial results, risks and other information that matters to investors fully, accurately and on time.' },
      { table: { caption: 'Standard setters and regulators', head: ['', 'Standard setter', 'Regulator'], rows: [
        ['Main job', 'Writes reporting standards', 'Requires and enforces them'],
        ['Usual form', 'Private, independent body', 'Public body with legal powers'],
        ['Examples', 'IASB, FASB', 'SEC, national regulators in the EU, SEBI'],
        ['Can fine a company?', 'No', 'Yes, where the law allows it']
      ] } },
      { trap: 'Three wrong statements that sound right: "The IASB enforces IFRS", "IOSCO regulates global markets" and "The FASB is part of the SEC". Setters write, regulators enforce, and IOSCO coordinates regulators.' },
      { key: 'The IASB and FASB write standards but cannot enforce them; regulators such as the SEC give standards legal force; IOSCO brings regulators together.' }
    ] },
    { id: 'filings', h: 'Regulatory filings: what must be published, and when', los: [2], blocks: [
      { p: 'A company that sells shares or bonds to the public must file set documents with its regulator, at set times, and the public can read them. These are **regulatory filings**. For an analyst they are the first place to look: they are free, they follow a fixed layout, and the people who sign them can be held legally responsible for what they say.' },
      { p: 'The logic is the same in most countries. There is a document when securities are first sold, then a full report every year, shorter reports during the year, and a prompt notice when something important happens in between.' },
      { table: { caption: 'Main US filings with the SEC', head: ['Filing', 'What it is', 'Why an analyst wants it'], rows: [
        ['Registration statement (such as Form S-1)', 'Filed before new securities are sold to the public', 'Risks, use of the money raised, audited statements of a company with little history'],
        ['Form 10-K', 'Annual report', 'Business, risks, management’s discussion, audited statements and notes'],
        ['Form 10-Q', 'Quarterly report for each of the first three quarters', 'Newer figures, but unaudited'],
        ['Form 8-K', 'Current report of a major event', 'Acquisitions, change of auditor, departure of a top executive'],
        ['Proxy statement (DEF 14A)', 'Sent to shareholders before a vote', 'Directors, executive pay, conflicts of interest'],
        ['Forms 3, 4 and 5', 'Shareholdings of insiders and large holders', 'Whether directors and officers are buying or selling'],
        ['Form 144', 'Notice of a planned sale of restricted shares or shares held by affiliates', 'Possible selling by people close to the company'],
        ['Forms 20-F and 6-K', 'Annual report, and other reports, from many non-US companies', 'The foreign company’s versions of the 10-K and of interim news']
      ] } },
      { eg: 'Compare it with a passport office. Everyone fills in the same boxes in the same order, so an officer who has read a thousand forms finds what matters in seconds. After you have read ten 10-Ks, you will know where to turn in the eleventh.' },
      { p: 'US filings are held in a free public database called EDGAR. The 10-K is not the same thing as the glossy **annual report to shareholders**. The glossy version may leave things out and add pictures and a cheerful letter. When both exist, work from the filing.' },
      { h3: 'Interim reports' },
      { p: 'An **interim report** covers part of a year: a quarter or a half. How often one is required depends on the country and the stock exchange, and regulators review this from time to time, so check the rule for the market you follow. IFRS itself does not say how often a company must publish.' },
      { list: [
        '**Condensed.** Interim statements are shorter and the notes mostly cover what has changed since the last annual report, so read the two together.',
        '**Usually unaudited.** The auditor may carry out a **review**, which is a lighter check than an audit and gives less assurance.',
        '**Seasonal.** A chocolate maker’s December quarter cannot be compared with its March quarter. Compare it with the December quarter of the year before.'
      ] },
      { p: 'The rules behind these filings mostly grew out of scandals. In the United States the main laws date from 1933 (selling new securities) and 1934 (trading and continuing reports). The Sarbanes-Oxley Act of 2002 then tightened matters after several large frauds: it requires management to report on the company’s controls over its financial reporting, limits the other services an auditor may sell to the client it audits, and created a body to oversee auditors of public companies.' },
      { trap: 'A filing accepted by a regulator is not a filing approved by it. The regulator checks that required information is there and may ask questions. It does not promise that the figures are right or that the shares are a good investment.' },
      { key: 'Filings give a fixed, legally backed flow of information: a registration statement at issue, an audited annual report, usually unaudited interim reports, and prompt notice of major events.' }
    ] },

    { id: 'notes', h: 'The notes: where the numbers are explained', los: [2], blocks: [
      { p: 'The four statements fit on a few pages. The **notes** (also called footnotes) often run to fifty or more. They are not an optional extra. They are a required part of the financial statements, and in an annual report they are audited along with them.' },
      { eg: 'A restaurant menu says "fish of the day, 24". The waiter tells you which fish, how it is cooked and that there are nuts in the sauce. The statements are the menu. The notes are the waiter, and the nuts can matter a great deal.' },
      { h3: 'What the notes contain' },
      { list: [
        '**Basis of preparation.** Which standards were used, the currency, which subsidiaries are included.',
        '**Accounting policies.** The methods chosen where the rules allow a choice, for example how inventory is costed or how quickly machines are depreciated.',
        '**Estimates and judgements.** Where management had to make an assumption, such as how many customers will not pay.',
        '**Breakdowns.** What lies behind a single line: types of revenue, ages of receivables, when each debt falls due.',
        '**Items not on the balance sheet.** Commitments to buy in the future, and **contingent liabilities**, possible obligations such as a lawsuit whose outcome is not known.',
        '**Related party transactions.** Dealings with directors, major owners or companies they control, which may not be on normal terms.',
        '**Events after the reporting date.** Something important that happened after year end but before the report was issued, such as a factory fire.'
      ] },
      { p: 'Every company must make choices and estimates. The notes let you see them, and that is what makes two companies comparable.' },
      { worked: { title: 'Worked example: one assumption hidden in a note', setup: 'Copperleaf and a rival each own $240 million of similar roasting machines with no value left at the end. Copperleaf’s note says it depreciates them over 12 years. The rival’s note says 8 years.',
        steps: [
          'Copperleaf’s yearly depreciation: `240 ÷ 12 = **20**`',
          'The rival’s yearly depreciation: `240 ÷ 8 = **30**`',
          'Difference in profit before tax: `30 − 20 = **10**` a year in Copperleaf’s favour',
          'As a share of Copperleaf’s operating profit of 52.9: `10 ÷ 52.9 = **18.9%**`'
        ],
        answer: 'Nearly a fifth of Copperleaf’s operating profit depends on a longer assumed life. The income statement alone would never show it. An analyst would put both firms on the same life before comparing margins.' } },
      { h3: 'Supplementary information' },
      { p: 'Some reports add **supplementary schedules** outside the statements and notes. An oil company, for example, gives data on its reserves in the ground, and many companies give summaries covering several years. These are useful, but check whether the auditor has covered them. Some are marked "unaudited".' },
      { tip: 'A good reading order for a new company: audit report first, to see whether there is a problem. Then the accounting policies, then the statements with the matching note open beside each large line, then management’s commentary.' },
      { trap: 'Do not say the notes are "unaudited" or "outside the financial statements". In the annual report they are part of the audited statements. It is management’s commentary, and some supplementary schedules, that sit outside.' },
      { key: 'The notes are an audited part of the annual statements and disclose the policies, estimates and off-balance-sheet items you need in order to compare one company with another.' }
    ] },

    { id: 'segments', h: 'Segment reporting: looking inside the group', los: [2], blocks: [
      { p: 'A large company is often several businesses under one roof, each with its own growth, risk and profit margin. A single total hides that. Both IFRS and US GAAP therefore ask listed companies to publish a note that splits the business up. For many analysts it is the most useful note of all.' },
      { eg: 'A family says it "spends 4,000 a month". That tells you little until you hear that 2,500 is rent, 1,000 is food and 500 is a car nobody drives.' },
      { def: ['Operating segment', 'A part of a company that earns revenue and incurs expenses, has its own separate financial information, and whose results are regularly reviewed by the company’s chief operating decision maker (the top person or group that allocates resources).'] },
      { p: 'The idea is to show outsiders the business through management’s eyes. The company reports the segments it really uses to run itself, not a set invented for the report. That is helpful, but it means that two competitors may divide themselves up in different ways.' },
      { h3: 'Which segments must be shown separately' },
      { p: 'To avoid a report with sixty tiny segments, there are size tests. A segment is **reportable** if it passes **any one** of these three.' },
      { list: [
        '**Revenue test.** Its revenue, including sales to other segments, is 10% or more of the combined revenue of all segments, including those internal sales.',
        '**Profit test.** The size of its profit or loss, ignoring the sign, is 10% or more of the larger of two totals: the combined profit of all segments that made a profit, and the combined loss of all that made a loss.',
        '**Asset test.** Its assets are 10% or more of the combined assets of all segments.'
      ] },
      { p: 'There is then an overall check. The reportable segments together must cover at least **75% of the company’s revenue from outside customers**. If they do not, more segments must be added until they do. Whatever is left goes into a column called "all other segments".' },
      { table: { caption: 'Copperleaf Group’s segments, Year 10 ($ millions)', head: ['Segment', 'Outside revenue', 'Internal revenue', 'Profit', 'Assets'], rows: [
        ['Coffee packs', '269', '21', '45', '190'],
        ['Cafés', '180', '0', '6', '170'],
        ['Machines', '50', '0', '−4', '30'],
        ['Licensing', '30', '0', '8', '10'],
        ['**Total**', '**529**', '**21**', '**55**', '**400**']
      ] } },
      { worked: { title: 'Worked example: which Copperleaf segments are reportable?', setup: 'Apply each 10% test in turn.',
        steps: [
          'Revenue test. Combined revenue: `529 + 21 = 550`, so the line is `550 × 10% = 55`. Coffee packs (`269 + 21 = 290`) and cafés (180) pass. Machines (50) and licensing (30) do not',
          'Profit test. Total of the profits: `45 + 6 + 8 = 59`. Total of the losses: 4. The larger is 59, so the line is `59 × 10% = 5.9`. Coffee packs (45), cafés (6) and licensing (8) pass. Machines (a loss of 4) does not',
          'Asset test. The line is `400 × 10% = 40`. Coffee packs (190) and cafés (170) pass. Machines (30) and licensing (10) do not',
          'One pass is enough, so coffee packs, cafés and licensing are reportable. Machines failed all three',
          '75% check on outside revenue: `(269 + 180 + 30) ÷ 529 = **90.5%**`, above 75%, so nothing need be added'
        ],
        answer: 'Three segments are shown separately and machines appears under "all other segments". Licensing is small in revenue but earns its place through profit.' } },
      { p: 'Now read the note as an analyst. Coffee packs earn `45 ÷ 290 = 15.5%` of their revenue, licensing `8 ÷ 30 = 26.7%`, and cafés only `6 ÷ 180 = 3.3%`. So where is the 15% growth coming from? If it is mostly cafés, that would explain why Copperleaf’s overall margin has been falling. The next question for management is now obvious.' },
      { fig: { type: 'bars', title: 'Same group, very different margins by segment', unit: '%', dp: 1, items: [['Licensing', 26.7], ['Coffee packs', 15.5], ['Cafés', 3.3], ['Machines', -8]], note: 'Segment profit as a share of segment revenue, Year 10. Machines: −4 on 50 is −8.0%.' } },
      { p: 'Segment profits must be **reconciled** to the company’s own figures. The segments total 55.0. After 2.1 of head office costs that belong to no segment, we reach the 52.9 of operating profit in the income statement.' },
      { h3: 'Information about the whole company' },
      { p: 'The same note gives revenue by product or service and by geography (home country against foreign countries, with any important country shown), and tells you about reliance on **major customers**. If one outside customer provides 10% or more of revenue, the company must say so and give the amount, although it need not name the customer. Copperleaf discloses one supermarket chain at $85 million, which is `85 ÷ 529 = 16.1%` of revenue. Losing it would hurt.' },
      { trap: 'Watch the base for each test. The 10% revenue test includes sales between segments. The 75% check uses outside revenue only. And the profit test compares sizes, so a segment with a big enough loss is reportable.' },
      { key: 'A segment is reportable if it reaches 10% of combined revenue, of profit or loss, or of assets, and reportable segments must cover at least 75% of outside revenue; the note shows where growth, margin and risk really sit.' }
    ] },

    { id: 'commentary', h: 'Management’s commentary: the story behind the figures', los: [2], blocks: [
      { p: 'Numbers say what happened. They rarely say why. In most listed companies’ annual reports management adds a written explanation, called **management commentary** or, in the United States, **management’s discussion and analysis (MD&A)**. Other names include management report, operating and financial review, and strategic report.' },
      { p: 'US rules require an MD&A in the 10-K. Among other things it must discuss the results of operations, **liquidity** (the ability to pay what falls due soon), **capital resources** (planned large spending and how it will be funded), and trends or uncertainties that management knows about and expects to matter. It must also explain the **critical accounting estimates**, those that involve the most judgement and could change the results a lot.' },
      { p: 'Under IFRS, commentary is not part of the required financial statements. The IASB has issued guidance on how to write a good one, but it is not binding, so what is compulsory depends on local law. Good commentary usually covers these points.' },
      { list: [
        '**The business model**: how the company makes its money.',
        '**Strategy**: what management is trying to achieve and how.',
        '**Resources and relationships**: the people, brands, suppliers and funding it depends on.',
        '**Risks**: what could go wrong, and what is being done about it.',
        '**Performance, position and prospects**: what drove the results, and what is likely to change.'
      ] },
      { h3: 'Reading it with open eyes' },
      { p: 'Nobody knows the business better than management, and nobody has a stronger reason to make it look good. Both are true, so read the commentary for information and test it against the numbers.' },
      { eg: 'A job applicant’s covering letter is worth reading, because it tells you things a list of exam grades cannot. You still check it against the grades.' },
      { table: { caption: 'Testing Copperleaf’s commentary against its statements', head: ['Management says', 'The figures show', 'What the analyst does'], rows: [
        ['"Another year of strong 15% growth"', 'Revenue up 15.0%, net income up 3.2%', 'Agree on sales, then ask about margins'],
        ['"Our customers remain loyal"', 'Days of receivables up from 36.5 to 53.8', 'Ask how much growth came from longer payment terms'],
        ['"We are well funded"', 'Operating cash flow down from 36 to 15', 'Read the note on when debts fall due']
      ] } },
      { p: 'Also look at what is missing. If last year’s report promised 200 new cafés and this year’s never mentions the target, that silence tells you something. Comparing the text with last year’s is a quick way to find changes in tone, new risks and dropped goals.' },
      { trap: 'Management commentary is generally **not audited**. The auditor reads it to see whether it conflicts with the audited statements, but gives no opinion on it. An option saying that the auditor confirms management’s forecasts is wrong.' },
      { key: 'Management commentary explains causes, risks and plans that the statements cannot, but it is unaudited and written by an interested party, so check each claim against the figures.' }
    ] },

    { id: 'audit', h: 'The audit report: how far can you trust the numbers?', los: [2], blocks: [
      { p: 'Management prepares the statements, and management is judged by them. That is an obvious conflict of interest. An **audit** is the answer: an independent accounting firm examines the statements and gives its professional opinion on them.' },
      { p: 'Audits follow auditing standards. **International Standards on Auditing (ISAs)** are used in many countries. Audits of US public companies follow the standards of the **Public Company Accounting Oversight Board (PCAOB)**, the body created by the 2002 law mentioned earlier. The auditor should be independent of the company. Its appointment is normally overseen by the **audit committee**, a group of directors who are not part of management, and is often put to a shareholder vote.' },
      { h3: 'What an audit does and does not promise' },
      { p: 'Auditors cannot check every one of a million transactions. They test samples, check that systems work, count inventory and write to banks. So the opinion offers **reasonable assurance**, a high but not absolute level of comfort, that the statements are free of **material** misstatement, whether from error or fraud.' },
      { def: ['Material', 'Large enough, or important enough in nature, that leaving it out or getting it wrong could change a reader’s decision.'] },
      { eg: 'A vehicle inspection tells you that the brakes and lights met the standard on the day. It does not say that the car is worth its price, that it will never break down, or that every screw was checked. An audit is the same.' },
      { h3: 'The four kinds of opinion' },
      { p: 'An auditor who is satisfied gives a clean opinion. Otherwise there are two possible problems. Either the statements are wrong in some material way, or the auditor could not get enough evidence to tell. How bad the problem is decides the rest. **Pervasive** means that it affects the statements so widely that they cannot be relied on as a whole.' },
      { list: [
        '**Unqualified opinion** (also called unmodified or clean). The statements are fairly presented, in all material respects, under the reporting standards used. This is by far the most common.',
        '**Qualified opinion.** The statements are fairly presented **except for** a stated matter that is material but limited in reach.',
        '**Adverse opinion.** The statements are materially misstated and the effect is pervasive. They are **not** fairly presented.',
        '**Disclaimer of opinion.** The auditor could not get enough evidence, the possible effect is pervasive, and so **no opinion** is given.'
      ] },
      { table: { caption: 'How the auditor chooses when something is wrong', head: ['The problem', 'Material but limited', 'Material and pervasive'], rows: [
        ['The statements are misstated', 'Qualified', 'Adverse'],
        ['Not enough evidence to judge', 'Qualified', 'Disclaimer']
      ] } },
      { table: { caption: 'Four cases at Copperleaf’s competitors', head: ['What the auditor found', 'Opinion'], rows: [
        ['Statements follow the standards in all material respects', 'Unqualified'],
        ['One warehouse’s inventory is overvalued, and management will not correct it. The rest is sound', 'Qualified'],
        ['A large loss-making subsidiary was left out, which distorts nearly every line', 'Adverse'],
        ['A fire destroyed most of the records, and there is no other way to check them', 'Disclaimer']
      ] } },
      { h3: 'What else is in the report' },
      { list: [
        '**The opinion**, now usually placed first, followed by the **basis for opinion**, which says how the audit was done.',
        '**Key audit matters** (or **critical audit matters** in the United States). For listed companies, the areas that needed the hardest judgement and how the auditor dealt with them. They do not weaken a clean opinion, but they show an analyst where the soft numbers are.',
        '**Going concern.** Statements normally assume that the company will keep operating for the foreseeable future. If there is serious doubt, the report says so in a separate paragraph. This is a major warning, and it can appear alongside a clean opinion.',
        '**Emphasis of matter.** A paragraph that points to something already properly disclosed because it is important to readers. The opinion itself is unchanged.',
        '**Responsibilities.** Management is responsible for preparing the statements and for internal control. The auditor is responsible for the opinion.'
      ] },
      { p: '**Internal control** means the company’s own checks that keep its records right, such as having one person approve payments and another make them. In the United States, management must report on how well these controls work, and for larger public companies the auditor also gives its own opinion on them. A **material weakness** in controls means that a material error could slip through, even if none has been found.' },
      { p: 'What should an analyst do with all this? Read the opinion first. Treat anything other than unqualified as a serious flag, and read the reason. Then use the key audit matters as a reading list. Also notice a sudden change of auditor and ask why it happened. The chapter Financial Reporting Quality goes further into warning signs.' },
      { trap: 'A clean opinion does not say that the company is healthy, well run or a good investment, and it is no guarantee against fraud. A company heading for bankruptcy can receive an unqualified opinion if its statements describe its troubles honestly.' },
      { tip: 'Ask two questions in order. Is it wrong, or can the auditor not tell? Is it contained, or everywhere? "Wrong and everywhere" is adverse. "Can’t tell and everywhere" is a disclaimer. "Contained", either way, is qualified.' },
      { key: 'An audit gives reasonable, not absolute, assurance: unqualified is clean, qualified means "except for", adverse means not fairly presented, and a disclaimer means no opinion could be formed.' }
    ] },

    { id: 'ifrs-gaap', h: 'IFRS and US GAAP: the differences that matter first', los: [3], blocks: [
      { p: 'Two companies can do identical things in a year and still report different profits, because they report under different rules. An analyst who compares across borders meets this every week. IFRS and US GAAP have moved much closer over the years, and in some areas, such as revenue, they are now almost the same. The remaining differences still matter.' },
      { eg: 'Two cooks weigh the same bag of flour. One says 2.2 and the other says 1.0. Neither is wrong: one uses pounds and the other kilograms. Comparing the raw numbers would be a mistake, and so would accusing one cook of cheating.' },
      { table: { caption: 'Some main differences in outline', head: ['Area', 'IFRS', 'US GAAP'], rows: [
        ['Inventory: last in, first out (LIFO)', 'Not allowed', 'Allowed'],
        ['Inventory written down, then value recovers', 'Write-down is reversed, up to the original amount', 'Reversal generally not allowed'],
        ['Property, plant and equipment', 'Cost, or a revalued amount if chosen', 'Cost only'],
        ['Reversing an impairment (a past write-down) of assets in use', 'Allowed if value recovers, but never for goodwill', 'Not allowed'],
        ['Development costs of a new product', 'Recorded as an asset once strict conditions are met', 'Generally an expense, with exceptions such as some software'],
        ['Leases, for the company renting', 'One main method for nearly all leases', 'Two types, finance and operating'],
        ['Interest paid in the cash flow statement', 'Older rules allowed operating or financing; newer rules narrow this', 'Operating']
      ] } },
      { p: 'You do not need to master these rows now. Each one is taught in its own chapter: inventories, long-term assets, leases and cash flows. What you need here is the habit of asking "which rules?" before comparing any two figures.' },
      { h3: 'One set of events, two reported profits' },
      { p: 'Take two invented companies that did exactly the same things this year. Bramble reports under IFRS and Juniper under US GAAP. Each had revenue of 500 and operating profit of 60 before counting 12 spent on a new capsule machine. Of that 12, 4 was early **research** and 8 was later **development** that meets the IFRS conditions. Sales of the machine start next year.' },
      { worked: { title: 'Worked example: same spending, different profit ($ millions)', setup: 'Work out operating profit, margin and operating cash flow effects for each company. Ignore tax.',
        steps: [
          'Bramble (IFRS) expenses the research and records the development as an asset: `60 − 4 = **56**`',
          'Bramble’s margin: `56 ÷ 500 = **11.2%**`',
          'Juniper (US GAAP) expenses all of it: `60 − 12 = **48**`',
          'Juniper’s margin: `48 ÷ 500 = **9.6%**`',
          'Both paid out 12 in cash. Bramble shows 8 of it as investing, while Juniper shows all 12 as operating, so Bramble’s operating cash flow is higher by 8',
          'To compare them, put them on one basis. Expense Bramble’s 8 too: `56 − 8 = **48**`, a margin of 9.6%'
        ],
        answer: 'The whole gap comes from the rules. After one adjustment, the two companies are the same, as they should be.' } },
      { p: 'The gap also turns round later. Next year Bramble starts to charge its development asset as an expense, a process called **amortisation**, which is depreciation for an asset you cannot touch. Over 4 years that is `8 ÷ 4 = 2` a year. Juniper has nothing left to charge. Over the whole life of the project both report the same total cost: only the timing differs.' },
      { trap: 'Do not assume that IFRS always gives higher profit than US GAAP. The direction depends on the item and the year. In year one Bramble looks better by 8, and in each of the next four years it looks worse by 2.' },
      { key: 'Identical companies can report different figures under IFRS and US GAAP, so find out which rules were used and put both on one basis before you compare.' }
    ] },

    { id: 'systems-and-change', h: 'Working across systems, and keeping up with new standards', los: [3], blocks: [
      { h3: 'What to do when the rules differ' },
      { p: 'You will rarely be able to convert a whole report from one system to the other, and you rarely need to. Aim for figures that are good enough for the decision.' },
      { list: [
        '**Identify** the standards used. The basis of preparation note and the audit report both say.',
        '**Look for differences that matter** for this industry. LIFO matters for a metals dealer, development costs for a drug or car maker, revaluation for a property owner.',
        '**Adjust** when the notes give the data, as we did with Bramble.',
        '**Say so** when they do not. If you cannot adjust, tell the reader which way the comparison is likely to be tilted.',
        '**Be careful with ratios.** A difference in one line feeds into every ratio built on it: margin, return on assets, debt to equity.'
      ] },
      { p: 'In the past, a foreign company listed in the United States had to publish a **reconciliation**, a table that walked its profit and equity from its own rules to US GAAP. Since 2007 the SEC has not required one from foreign companies that use IFRS as issued by the IASB. So the analyst has to do more of the thinking. Foreign companies filing under other national rules must still reconcile.' },
      { p: 'Two reports that both say "IFRS" may still differ. Some countries adopt the standards with changes or delays, IFRS allows choices, and estimates vary. Read the policies even when the label matches.' },
      { h3: 'Why changes in standards deserve attention' },
      { p: 'Standards change because business changes and because old rules turn out to have gaps. When a rule changes, reported numbers can jump overnight although nothing about the business has changed. An analyst who misses it will see a trend that is not there.' },
      { p: 'Leases are the classic case. A shop chain that rented all its stores used to show most of its rent commitments only in the notes. New rules that took effect around 2019 brought most leases on to the balance sheet, as an asset (the right to use the shop) and a liability (the rent still to be paid).' },
      { worked: { title: 'Worked example: a jump in debt that nobody borrowed', setup: 'A chain has bank debt of 100 and equity of 200 ($ millions). A new rule adds 60 of lease liabilities, with an asset of 60 beside them, so equity stays the same.',
        steps: [
          'Debt to equity before: `100 ÷ 200 = **0.50**`',
          'Debt to equity after: `(100 + 60) ÷ 200 = **0.80**`'
        ],
        answer: 'The ratio rises by more than half. The company owes no more rent than it did the day before. What changed is where the obligation is shown.' } },
      { p: 'The jump can still have real effects. A loan contract might say that debt to equity must stay below 0.75. Unless the contract allows for rule changes, a new standard could break it. So ask two questions about any new standard: what will it do to the numbers, and will the new numbers change anybody’s behaviour?' },
      { p: 'A current example is IFRS 18, a new IFRS standard on the presentation of the income statement, which applies to years beginning on or after 1 January 2027. It sorts income and expenses into set categories, requires defined subtotals including operating profit, and asks for a note on certain performance measures that management invents for itself. Net income does not change, but a company’s reported "operating profit" may, because until now IFRS had no definition of it.' },
      { h3: 'How to keep up' },
      { list: [
        '**The standard setters.** The IASB and FASB publish their work plans, proposals and new standards on their websites. A proposal gives years of warning.',
        '**The company’s own notes.** Companies disclose new standards that have been issued but not yet applied, with the effect they expect. A company may say that the standard does not apply, that the effect will not be material, that it will be material (often with figures), or that it is still being assessed.',
        '**Regulators and professional bodies.** Regulators publish what they are looking for in their reviews. CFA Institute sends the investor’s view to standard setters.',
        '**New products and transactions.** Business can move faster than the rules. If a company does something for which there is no clear standard, find out what the deal is really for, work out how it should affect the statements, and compare that with what the company did.'
      ] },
      { tip: 'In the year a new standard is adopted, check whether the prior year was **restated**, which means worked out again under the new rule. If it was, the two years are comparable. If not, part of the change is only the rule.' },
      { trap: '"Still being assessed" is not the same as "no effect". Treat it as an open question to raise with the company, especially when the start date is close.' },
      { key: 'Find the reporting system, adjust for the differences that matter, and track new standards early, because a rule change can move ratios, and even break loan terms, with no change in the business.' }
    ] },

    { id: 'other-sources', h: 'Information beyond the financial reports', los: [4], blocks: [
      { p: 'Annual and interim reports are the base, but they have limits. They look back, they arrive weeks after the period ends, and they describe one company with no view of its rivals. To judge the future you need more. It helps to sort the other sources by who made them, because that tells you how far to trust them and who else has seen them.' },
      { table: { caption: 'Four groups of other sources', head: ['Group', 'Examples', 'Strength', 'Weakness'], rows: [
        ['The company itself', 'Results calls, investor days, presentations, press releases, website', 'Current and specific', 'Wants to look good; mostly unaudited'],
        ['Free outside sources', 'Government statistics, central banks, industry bodies, news, social media', 'Broad and free', 'Quality varies; may be old or general'],
        ['Paid outside sources', 'Data platforms, brokers’ and rating agencies’ reports, industry researchers', 'Organised and comparable', 'Costs money; many others have it too'],
        ['Your own research', 'Surveys, store visits, product tests, talks with suppliers and experts', 'Few others have it; fits your question', 'Slow and costly; small samples']
      ] } },
      { eg: 'Before buying a used car you read the seller’s advert (the company), look up typical faults for the model online (free outside sources), pay for a history check (paid outside source), and take it for a drive yourself (your own research). Each tells you something the others cannot.' },
      { h3: 'From the company' },
      { p: 'Listed companies normally hold an **earnings call** when results come out. Managers present the figures and then answer analysts’ questions. The answers are often more useful than the presentation, since they are less rehearsed. Many companies also publish slides, hold investor days and offer **guidance**, which is management’s own forecast for the period ahead. Analysts can also contact the **investor relations** team, whose job is to deal with investors.' },
      { p: 'Press releases need care. They often lead with **non-GAAP measures** (called alternative performance measures in many countries), such as "adjusted earnings", which leave out costs that management considers unusual. Find the table that ties these back to the official figures, and look at what was removed.' },
      { h3: 'From outside' },
      { p: 'Outside sources supply context. For Copperleaf, Asha might use official statistics on household spending, a coffee trade body’s import data, world coffee bean prices, the annual reports of rivals, and a data platform that lines up the ratios of thirty food companies. Suppliers’ and customers’ reports are easy to forget: a supermarket’s remarks on its own coffee sales tell you something about Copperleaf’s.' },
      { h3: 'Your own' },
      { p: 'When the question is specific, you may have to find the answer yourself. Asha’s two phone calls to café owners were a small piece of **primary research**. She could go further: visit twenty cafés on a weekday morning, compare shelf prices in supermarkets, or pay for a survey of office managers. Such work is slow and the samples are small, so treat the result as a clue and not as proof.' },
      { h3: 'Weighing a source' },
      { list: [
        '**Who made it, and what do they gain?** A broker may want the company’s business. A trade body speaks for its members.',
        '**When was it made?** A market report from three years ago may describe a different industry.',
        '**Can it be checked?** A figure that agrees with audited statements deserves more weight than one that nobody can trace.',
        '**Am I allowed to use it?** Information that is both important and not public may not be traded on, wherever it came from. The Ethics topic explains the rule in full.'
      ] },
      { p: 'None of these sources replaces the financial statements. They work together. The statements tell you that receivables rose, the notes tell you that terms were extended, the earnings call tells you why, and a talk with a distributor tells you whether it is working.' },
      { trap: 'Read the question wording closely. Interim reports, the proxy statement and the notes are regulated company reports. Earnings calls, press releases, investor presentations, industry data and channel checks are the "other sources". And an earnings call transcript is a company source, even if you download it from a paid data platform.' },
      { key: 'Company communications, free outside data, paid outside data and your own research add timeliness and context to the financial reports, but weigh each by who made it, when, and whether it can be checked.' }
    ] }
  ],
  recap: [
    'Companies do financial reporting; analysts use the reports and other information to make a decision, and that is financial statement analysis.',
    'Equity analysts focus on growth and value because their upside is open; credit analysts focus on the ability to pay because theirs is capped.',
    'The balance sheet is a snapshot at one date; the income statement, statement of changes in equity and cash flow statement each cover a period.',
    'Assets always equal liabilities plus equity, because every transaction has two sides.',
    'Net income less dividends feeds retained earnings, and operating, investing and financing cash flows add up to the change in cash.',
    'Profit differs from operating cash flow because of items such as depreciation, receivables, inventory and payables.',
    'The six steps are purpose, collect, process, interpret, conclude and follow up; ratios and forecasts are processing, and their meaning is interpretation.',
    'The IASB and FASB write standards; regulators such as the SEC enforce them; IOSCO coordinates regulators but is not one.',
    'Annual filings are audited, interim ones usually are not, and acceptance by a regulator is not approval of the figures or the investment.',
    'The notes are an audited part of the annual statements, while management commentary is generally unaudited.',
    'A segment is reportable if it passes any one of three 10% tests, and reportable segments must cover at least 75% of outside revenue.',
    'Audit opinions are unqualified, qualified, adverse or a disclaimer, and even a clean one gives only reasonable assurance and no view on the investment.',
    'Differences between IFRS and US GAAP can create gaps between identical companies, so adjust before comparing.',
    'New standards can move reported figures and ratios with no change in the business, so watch them before they take effect.'
  ],
  formulas: [
    ['The accounting equation', 'Assets = Liabilities + Equity'],
    ['Net income', 'Net income = Income − Expenses'],
    ['Retained earnings', 'Ending retained earnings = Beginning retained earnings + Net income − Dividends'],
    ['Cash', 'Ending cash = Beginning cash + Operating cash flow + Investing cash flow + Financing cash flow'],
    ['Days of receivables (year-end balance)', 'Days of receivables = 365 × Receivables ÷ Revenue'],
    ['Cash conversion', 'Cash conversion = Operating cash flow ÷ Net income'],
    ['Operating margin', 'Operating margin = Operating profit ÷ Revenue']
  ],
  glossary: [
    ['Accounts payable', 'Unpaid bills owed to suppliers.'],
    ['Accounts receivable', 'Amounts customers owe for goods or services already delivered.'],
    ['Accrual accounting', 'Recording income when it is earned and expenses when they are incurred, whatever the date of the cash.'],
    ['Adverse opinion', 'An audit opinion that the statements are materially and pervasively misstated.'],
    ['Common-size statement', 'A statement with each line shown as a percentage of one total, such as revenue.'],
    ['Contingent liability', 'A possible obligation that depends on an uncertain future event, such as the result of a lawsuit.'],
    ['Depreciation', 'The spreading of a long-lived asset’s cost over the years it is used.'],
    ['Disclaimer of opinion', 'A statement that the auditor could not obtain enough evidence to give an opinion.'],
    ['Going concern', 'The assumption that a company will keep operating for the foreseeable future.'],
    ['Interim report', 'A report covering part of a year, usually condensed and unaudited.'],
    ['IOSCO', 'The worldwide association of securities regulators, which sets principles but does not regulate companies itself.'],
    ['Key audit matters', 'The areas of a listed company’s audit that needed the most judgement, described in the audit report.'],
    ['Management commentary (MD&A)', 'Management’s written explanation of results, position, risks and prospects, generally unaudited.'],
    ['Material', 'Important enough that an error or omission could change a reader’s decision.'],
    ['Other comprehensive income', 'Certain gains and losses that change equity but are reported outside net income.'],
    ['Primary research', 'Information an analyst gathers first hand, such as surveys and site visits.'],
    ['Qualified opinion', 'An audit opinion that the statements are fair except for a stated, limited matter.'],
    ['Reasonable assurance', 'The high but not absolute level of comfort that an audit gives.'],
    ['Reportable segment', 'A part of a company large enough to be shown separately in the segment note.'],
    ['Retained earnings', 'All past profits less losses and dividends since the company began.'],
    ['Standard setter', 'A body, usually private, that writes accounting rules, such as the IASB or FASB.'],
    ['Unqualified opinion', 'A clean audit opinion: the statements are fairly presented in all material respects.']
  ],
  checks: [
    ['100+60-80+120-70-42-3-4', '81'], ['90-75', '15'], ['80-80/8', '70'], ['60+(90-70)+5', '85'], ['100+(150-75-42-10-3-5-4)', '111'],
    ['81+30+15+70', '196'], ['60*0.05', '3'], ['(150-75-42-10-3)*0.25', '5'], ['(150-75-42-10-3)*0.75', '15'], ['150-75-42-10', '23'],
    ['120-70-42-3', '5'], ['15+10-30-15+20+5', '5'], ['100+60-4', '156'], ['10*0.25', '2.5'], ['10*0.75', '7.5'],
    ['(529/460-1)*100', '15.0%'], ['(460/400-1)*100', '15.0%'], ['48/400*100', '12.0%'], ['50.6/460*100', '11.0%'], ['52.9/529*100', '10.0%'],
    ['(31/30-1)*100', '3.3%'], ['(32/31-1)*100', '3.2%'], ['36/30', '1.20'], ['27/31', '0.87'], ['15/32', '0.47'],
    ['365*40/400', '36.5'], ['365*56/460', '44.4'], ['365*78/529', '53.8'], ['(78/56-1)*100', '39%'],
    ['529*1.15', '608.35'], ['529*1.15*0.09', '54.8'], ['(529*1.15*0.09/52.9-1)*100', '3.5%'],
    ['529*40/400', '52.9'], ['78-529*40/400', '25.1'], ['32/40', '0.80'], ['16.80/(32/40)', '21'], ['16*32/40', '12.80'],
    ['240/12', '20'], ['240/8', '30'], ['(240/8-240/12)/52.9*100', '18.9%'],
    ['269+180+50+30', '529'], ['(269+21+180+50+30)*0.1', '55'], ['(45+6+8)*0.1', '5.9'], ['(190+170+30+10)*0.1', '40'], ['(529-50)/529*100', '90.5%'],
    ['45/290*100', '15.5%'], ['8/30*100', '26.7%'], ['6/180*100', '3.3%'], ['45+6-4+8-52.9', '2.1'], ['85/529*100', '16.1%'], ['4/50*100', '8.0%'],
    ['(60-4)/500*100', '11.2%'], ['(60-12)/500*100', '9.6%'], ['8/4', '2'], ['100/200', '0.50'], ['160/200', '0.80']
  ]
});
