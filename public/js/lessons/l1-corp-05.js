/* Level I Corporate Finance, Learning Module 5: Capital Investments and Capital Allocation.
   Original teaching text written for this site. */
LESSON('r1-corp-05', {
  minutes: 85,
  why: 'A company is worth what its projects are worth. Every factory, shop, warehouse and software system began as a decision to spend money today in the hope of more money later, and those decisions are very hard to undo. This chapter teaches you how companies choose: what kinds of project there are, which cash flows count, how to calculate net present value, the internal rate of return and return on invested capital, where each one misleads, which mistakes managers make, and why the right to change your mind later has a value of its own.',
  before: ['r1-quant-04', 'r1-corp-04'],
  outcomes: [
    'Describe the types of capital investment a company makes, from keeping the business running to entering new lines',
    'Describe the capital allocation process, calculate net present value, internal rate of return and return on invested capital, and contrast how each is used in capital allocation',
    'Describe the principles of capital allocation and the common pitfalls, both analytical errors and behavioural biases',
    'Describe the types of real options that matter for capital investments'
  ],
  sections: [
    { id: 'types', h: 'What capital investments are, and the main types', los: [0], blocks: [
      { p: 'You buy a coffee and it is gone in ten minutes. You buy a car and it serves you for ten years. Companies split their spending in the same way. Wages, flour and electricity are used up quickly. An oven, a delivery fleet or a new factory keeps working for years.' },
      { def: ['Capital investment', 'Spending today on something expected to bring benefits for longer than one year. It is also called capital expenditure, or capex. It creates a long-term asset, and the decision is usually costly to reverse.'] },
      { def: ['Capital allocation', 'The process a company uses to decide which capital investments to make, and more broadly where to send its money: into its own projects, into buying other businesses, or back to lenders and shareholders.'] },
      { p: 'We follow one invented company through the chapter. **Harrowby Bakeries** is a listed company with 40 million shares. It sells fresh bread to supermarkets. Its managers have a list of possible projects and not enough time, people or money to do them all.' },
      { p: 'Projects fall into two families. **Business maintenance** keeps today’s business alive and legal. **Business growth** makes the business bigger or different. Each family has two types, and the risk generally rises as you go down the table.' },
      { table: { caption: 'Four types of capital investment', head: ['Type', 'Purpose', 'Harrowby example', 'Typical risk'], rows: [
        ['Going concern (maintenance)', 'Replace worn-out assets, keep output and costs where they are', 'Swap a 15-year-old oven for a similar new one', 'Low: the product, customers and costs are known'],
        ['Regulatory or compliance (maintenance)', 'Meet rules set by governments or other outside bodies', 'Filters that bring factory emissions within new limits', 'The spending is known, the benefit is being allowed to operate'],
        ['Expansion (growth)', 'More of the existing business: capacity, regions, products', 'A second bread plant to serve a new region', 'Medium: demand must be forecast'],
        ['New lines and other projects (growth)', 'Enter a new business, technology or model, often by buying a company', 'Selling meal kits direct to homes', 'High: little experience to forecast from']
      ] } },
      { h3: 'Going concern projects' },
      { p: 'A **going concern** is a business expected to carry on operating. These projects keep it that way: replacing machines, refreshing computer systems, resurfacing the car park. Some also lower costs, because the new oven uses less gas than the old one. They are the easiest to analyse since the business already has years of data.' },
      { p: 'Managers often pay for such assets with **match funding**: finance that lasts about as long as the asset. A 10-year oven is paid for with 10-year borrowing. If the oven were funded with a 1-year loan, Harrowby would have to renew the loan nine times and could be caught out when rates jump or lenders disappear. If it were funded with a 30-year loan, the company would still be paying interest long after the oven had been scrapped.' },
      { tip: 'Analysts outside the company rarely see how much capex is maintenance. A common rough guide is **depreciation**, the yearly charge that spreads an asset’s cost over its life. If Harrowby’s capex is $26 million and its depreciation is $20 million, about $20 million may be keeping things going and about $6 million may be growth. Treat it as a hint only: depreciation is based on old purchase prices and on accounting lives.' },
      { h3: 'Regulatory and compliance projects' },
      { p: 'These are required by someone else: a government, a safety body, sometimes an industry group. Judged alone they may earn nothing, so on paper they look like bad projects. The right comparison is not "do it or save the money" but "do it, or stop that activity". Harrowby spends on the filters if the factory with filters is still worth more than closing the factory.' },
      { p: 'Rules also help some companies. Costly standards are easier for a large established firm to bear than for a newcomer, so they can act as a **barrier to entry**. And if every competitor faces the same cost, part of it may be passed on to customers in higher prices.' },
      { h3: 'Expansion and new business projects' },
      { p: 'Expansion projects build on what the company knows. New lines take it somewhere it has not been, sometimes with no past sales to forecast from. Both usually need more money, more time and a wider range of outcomes. In exchange, this is where most of the value a company creates, or destroys, comes from.' },
      { trap: 'Classify by purpose, not by the asset. A new oven that replaces a worn-out one is a going concern project. The same oven bought to raise output is an expansion project. And do not assume that every project must earn a return by itself: compliance spending is often done simply because the business must have it to operate.' },
      { key: 'Maintenance projects (going concern and regulatory) keep the business running; growth projects (expansion and new lines) enlarge or change it, with more uncertainty.' }
    ] },

    { id: 'process', h: 'The capital allocation process, step by step', los: [1], blocks: [
      { p: 'Think about a family planning a house extension. Someone has the idea. They get quotes and work out whether it is worth it. They decide whether it comes before the new car. Later they compare the bill with the quote. Companies do the same in four steps.' },
      { fig: { type: 'flow', title: 'The four steps of capital allocation', steps: [['1. Idea generation', 'Collect good ideas from anywhere'], ['2. Investment analysis', 'Forecast cash flows and value them'], ['3. Planning and priorities', 'Fit projects together and choose'], ['4. Monitoring', 'Compare results with the forecast']] } },
      { list: [
        '**Idea generation.** Ideas come from the factory floor, sales teams, customers, managers and outside advisers. This is the most important step, because no amount of analysis can rescue a company that has only poor ideas to choose from.',
        '**Investment analysis.** For each idea, gather the facts and forecast the amount, timing and uncertainty of its cash flows. Then judge it with measures such as net present value and the internal rate of return. Most of this chapter lives here.',
        '**Planning and prioritisation.** A project that looks good alone may clash with another, depend on another, or come at a bad time. Managers put the profitable projects in order and fit them to the company’s strategy, staff and money.',
        '**Monitoring and post-investment review.** After the money is spent, compare actual sales, costs and cash flows with the forecast, and explain the differences.'
      ] },
      { h3: 'Why look back at finished projects?' },
      { p: 'A **post-investment review** (or post-audit) has three uses. It shows up forecasting habits: if every sales forecast has been 20% too high, the next one should be challenged. It improves operations, since a manager who knows the result will be checked works harder to deliver it. And it produces ideas, by showing where the company does better than expected and should do more.' },
      { h3: 'Projects that depend on each other' },
      { p: 'The planning step needs three words that the exam uses often.' },
      { list: [
        '**Independent projects** do not affect each other’s cash flows. Harrowby can accept both, one or neither.',
        '**Mutually exclusive projects** compete for the same place. If Harrowby has one plot of land, it can build plant A or plant B, never both. Here you must rank them, not just accept or reject.',
        '**Sequenced projects** open the door to one another. A small pilot kitchen today makes a full meal-kit factory possible in two years.'
      ] },
      { p: 'Money may also be limited. In **capital rationing** a company has more good projects than funds and must choose the combination that adds the most value in total. With unlimited access to funds, it would simply accept every project that adds value.' },
      { trap: 'If a question asks which step comes first or matters most, the answer is idea generation. If it asks where forecasting bias is discovered, it is the monitoring step, not the analysis step.' },
      { key: 'Capital allocation runs from ideas, to analysis, to planning, to monitoring; the last step feeds lessons back into the first.' }
    ] },

    { id: 'principles', h: 'Which cash flows count: the principles', los: [2], blocks: [
      { p: 'Suppose you wonder whether to drive a taxi at weekends. You would not count the price you paid for your car three years ago, because that money is gone either way. You would count the extra fuel, the tax on your fares and the weekend job you would give up. Project analysis is this common sense, written as rules.' },
      { h3: 'Rule 1: use cash flows, not accounting profit' },
      { p: 'Value comes from money you can spend. Accounting profit is different because it includes items that are not cash in that year. The main one is depreciation. When Harrowby pays $10 million for a machine, all the cash leaves at once, but profit is charged $2 million a year for five years. The project’s cash flow shows the $10 million on the day it is paid.' },
      { h3: 'Rule 2: use after-tax cash flows' },
      { p: 'Tax is a payment like any other, so shareholders only benefit from what is left. This brings depreciation back in through a side door. It is not a cash cost, but tax rules usually let it reduce taxable profit, so it reduces the tax bill. We therefore subtract depreciation to work out the tax, then add it back because no cash was paid.' },
      { h3: 'Rule 3: use incremental cash flows' },
      { def: ['Incremental cash flow', 'The company’s cash flow with the project minus its cash flow without the project. Only amounts that change because of the decision belong in the analysis.'] },
      { p: 'Four special cases follow from this one idea.' },
      { list: [
        '**Sunk costs: leave out.** A sunk cost has already been paid or committed and cannot be recovered. It is the same with or without the project. Harrowby spent $350,000 last year on market research for frozen pastries. That is gone whatever it decides now.',
        '**Opportunity costs: include.** An opportunity cost is what you give up by using something you already own. The project will use an empty warehouse that could be rented out for $300,000 a year. Using it costs the company that rent, even though no invoice arrives.',
        '**Externalities: include.** An externality is an effect of the project on something outside it. It can be good (visitors to the new factory shop also buy bread) or bad.',
        '**Cannibalisation: include.** This is the most common negative externality: the new product takes sales from the company’s own existing products. If frozen pastries reduce Harrowby’s profit on fresh pastries, the lost amount is a cost of the project.'
      ] },
      { eg: 'Cannibalisation has a twist. If a rival would have launched frozen pastries anyway and taken those fresh sales, Harrowby would lose them with or without its own project. Then the loss is not incremental and is not charged. The question is always "compared with what would happen otherwise?"' },
      { h3: 'Rule 4: leave financing costs out of the cash flows' },
      { p: 'Interest and dividends are real payments, so leaving them out feels wrong. But they are already counted. The discount rate is the return that lenders and shareholders require. When we discount at 10%, we are charging the project 10% a year for the money it uses. Subtracting interest from the cash flows as well would charge for the same money twice.' },
      { h3: 'Rule 5: timing matters' },
      { p: 'A dollar next year is worth less than a dollar today, so every cash flow must be placed at the date it occurs. The usual exam convention is that the first spending happens today, at time 0, and each later cash flow arrives at the end of its year.' },
      { table: { caption: 'In or out of the project’s cash flows?', head: ['Item', 'Treatment', 'Reason'], rows: [
        ['Market study already paid for', 'Out', 'Sunk cost'],
        ['Rent given up on own warehouse', 'In, as a cost', 'Opportunity cost'],
        ['Fresh pastry profit lost to frozen', 'In, as a cost', 'Cannibalisation'],
        ['Extra stock and unpaid customer bills', 'In: out at the start, back at the end', 'Cash tied up by the project'],
        ['Interest on the project loan', 'Out', 'Already in the discount rate'],
        ['Share of head office costs that will not change', 'Out', 'Not incremental'],
        ['Tax saved by depreciation', 'In, as a benefit', 'It changes the tax paid']
      ] } },
      { trap: 'Three classic wrong options: adding a sunk cost to the initial outlay, treating an owned asset as "free", and subtracting interest from the cash flows. Watch too for "allocated overhead": it counts only if the total overhead really rises because of the project.' },
      { key: 'Count after-tax, incremental cash flows at the dates they happen; include opportunity costs and effects on other products, and leave out sunk costs and financing costs.' }
    ] },

    { id: 'building-flows', h: 'Building one project’s cash flows from scratch', los: [2], blocks: [
      { p: 'Now apply the rules. Harrowby is considering a **frozen pastry line** with a five-year life. All amounts from here are in thousands of dollars unless we say otherwise, so 11,000 means $11 million. The tax rate is 25% and investors require 10% a year for a project of this risk.' },
      { table: { caption: 'The facts the project team collected ($ thousand)', head: ['Fact', 'Amount'], rows: [
        ['Equipment and installation, paid today', '10,000'],
        ['Extra working capital needed today, released at the end of year 5', '1,000'],
        ['New sales each year', '9,000'],
        ['Cash operating costs each year', '5,000'],
        ['Profit lost on fresh pastries each year, before tax', '500'],
        ['Rent given up on the warehouse each year, before tax', '300'],
        ['Expected sale price of the equipment after year 5, before tax', '800'],
        ['Market study, paid last year', '350'],
        ['Yearly interest if the project is funded with a loan', '400']
      ] } },
      { p: '**Working capital** here means the stock on the shelves and the bills customers have not yet paid, less what the company owes its own suppliers. The project ties up 1,000 on day one and gets it back when the line closes. The working capital chapter covers how it is managed.' },
      { worked: { title: 'Worked example: the initial outlay', setup: 'What does Harrowby spend at time 0?',
        steps: [
          'Equipment and installation: 10,000',
          'Extra working capital: 1,000',
          'Market study: 0, because the 350 is a sunk cost',
          'Initial outlay: `10,000 + 1,000 = **11,000**`'
        ],
        answer: 'The cash flow at time 0 is −11,000. The minus sign means money leaving the company.' } },
      { worked: { title: 'Worked example: the yearly after-tax cash flow', setup: 'The equipment is depreciated in equal amounts over five years down to zero, for tax as well as in the accounts. This is called **straight-line depreciation**.',
        steps: [
          'Depreciation: `10,000 ÷ 5 = 2,000` a year',
          'Profit before tax from the project: `9,000 − 5,000 − 500 − 300 − 2,000 = 1,200`',
          'Tax at 25%: `1,200 × 0.25 = 300`',
          'After-tax operating profit: `1,200 − 300 = 900`',
          'Add back depreciation, which was not paid in cash: `900 + 2,000 = **2,900**`',
          'Interest of 400 does not appear, because the 10% required return already covers the cost of finance'
        ],
        answer: 'The project adds 2,900 of cash each year, although it adds only 900 of accounting profit.' } },
      { formula: 'Yearly cash flow = (S − C − D) × (1 − T) + D', name: 'After-tax operating cash flow', vars: [['S', 'extra sales in the year'], ['C', 'extra cash costs, including opportunity costs and lost sales profit'], ['D', 'extra depreciation'], ['T', 'tax rate']], where: 'The same thing rearranged is `(S − C) × (1 − T) + D × T`. The last term is the tax saved by depreciation.' },
      { p: 'Check with the second version. Sales less all cash-type costs are `9,000 − 5,800 = 3,200`. After tax that is `3,200 × 0.75 = 2,400`. Depreciation saves tax of `2,000 × 0.25 = 500`. Together, `2,400 + 500 = 2,900`, the same answer.' },
      { worked: { title: 'Worked example: the extra cash at the end', setup: 'At the end of year 5 Harrowby sells the equipment for 800 and runs down the stock.',
        steps: [
          'For tax, the equipment has been written down to zero, so all 800 is taxable gain',
          'Tax: `800 × 0.25 = 200`',
          'After-tax sale proceeds: `800 − 200 = 600`',
          'Working capital released: 1,000, with no tax because it is only the return of money put in',
          'Extra cash at the end: `600 + 1,000 = 1,600`',
          'Total year 5 cash flow: `2,900 + 1,600 = **4,500**`'
        ],
        answer: 'The last year has the normal operating cash flow plus the one-off amounts from closing down.' } },
      { fig: { type: 'timeline', title: 'The frozen pastry line: after-tax incremental cash flows ($ thousand)', from: 0, to: 5, unit: 'Year', flows: [[0, '−11,000'], [1, '+2,900'], [2, '+2,900'], [3, '+2,900'], [4, '+2,900'], [5, '+4,500']] } },
      { tip: 'At Level I most questions give you the cash flows ready-made. Knowing where they come from still earns marks, because concept questions ask which item belongs in them.' },
      { key: 'Outlay, then yearly after-tax cash flows with depreciation added back, then one-off closing amounts: here −11,000, four years of 2,900 and a final 4,500.' }
    ] },

    { id: 'npv', h: 'Net present value: how much richer the project makes you', los: [1], blocks: [
      { p: 'A friend offers you $110 in a year if you hand over $100 today. If you could earn 10% elsewhere at the same risk, the offer leaves you no better off. If the friend offers $121, it is worth $110 to you today, so you gain $10 the moment you accept. That $10 is the net present value.' },
      { def: ['Net present value (NPV)', 'The present value of all a project’s cash flows, money out included, discounted at the return investors require. It is the value the project adds today.'] },
      { formula: 'NPV = Σ_(t=0)^n CF_t ÷ (1 + r)^t', name: 'Net present value', vars: [['CF_t', 'after-tax cash flow at time t; negative when money goes out'], ['r', 'required rate of return per period'], ['n', 'last period of the project']], where: 'The tall S-shaped symbol means add up over every period from 0 to n. At `t = 0` the cash flow is divided by 1, so today’s spending is not discounted.' },
      { p: 'The **required rate of return** is what investors could earn on other investments of the same risk. It is also called the opportunity cost of capital, the discount rate or the hurdle rate. How a company estimates it is the job of the next chapter, on capital structure. Two points matter here: it depends on the risk of the project, not of the company as a whole, and it must be given for the same period as the cash flows.' },
      { worked: { title: 'Worked example: NPV of the frozen pastry line at 10%', setup: 'Cash flows: −11,000 today, 2,900 at the end of years 1 to 4, and 4,500 at the end of year 5.',
        steps: [
          'Year 0: `−11,000`',
          'Year 1: `2,900 ÷ 1.10 = 2,636.36`',
          'Year 2: `2,900 ÷ 1.10² = 2,396.69`',
          'Year 3: `2,900 ÷ 1.10³ = 2,178.81`',
          'Year 4: `2,900 ÷ 1.10⁴ = 1,980.74`',
          'Year 5: `4,500 ÷ 1.10⁵ = 2,794.15`',
          'Present value of the money coming in, keeping all decimals: 11,986.76',
          '`NPV = 11,986.76 − 11,000 = **986.76**`'
        ],
        answer: 'The project is worth about $987,000 more than it costs. Investors get their 10% a year and this amount on top.' } },
      { tip: 'BA II Plus style, cash flow keys: press CF and clear the old work. Enter −11,000 for CF0, 2,900 for C01 with a frequency F01 of 4 (the amount repeats four times), and 4,500 for C02 with F02 of 1. Press NPV, enter 10 for I, move down and press CPT: 986.76.' },
      { tip: 'You can also use the five money keys here, because year 5 is a normal 2,900 plus an extra 1,600. Enter 5 for N, 10 for I/Y, 2,900 for PMT and 1,600 for FV, then CPT PV: −11,986.76. The minus sign only says that you would pay this amount. Then subtract the 11,000 outlay.' },
      { h3: 'The decision rule' },
      { list: [
        '**NPV above zero:** accept. The project adds value.',
        '**NPV below zero:** reject. It returns less than investors could earn elsewhere.',
        '**NPV of exactly zero:** neither gain nor loss. Investors earn exactly the required return, so the company can be indifferent.',
        '**Mutually exclusive projects:** choose the one with the highest positive NPV.'
      ] },
      { p: 'A zero NPV does not mean that nobody earns anything. It means that they earn the required return and no more. A negative NPV does not have to mean a cash loss either. A project that turns 100 into 105 in a year makes money, but at a 10% required return its NPV is `105 ÷ 1.10 − 100 = −4.55`.' },
      { h3: 'NPV and the share price' },
      { p: 'NPVs are amounts of money today, so they add up. A company’s value rises by the NPV of a new project. For Harrowby that is $986,760 spread over 40 million shares, or `986,760 ÷ 40,000,000 = $0.0247` a share, about two and a half cents.' },
      { p: 'The price moves only by what is new. If investors had already guessed that Harrowby would launch frozen pastries, much of the gain is in the price before the announcement. A project with a positive NPV can even be followed by a lower share price, if investors had hoped for something better.' },
      { trap: 'Spreadsheet NPV functions usually treat the first amount in the list as arriving one period from now. If you put the time 0 outlay inside the function, everything is discounted one year too many. Discount years 1 to n with the function, then add the year 0 amount separately.' },
      { key: 'NPV discounts every cash flow at the required return and adds them up; accept if it is positive, because that is the value added today in money.' }
    ] },

    { id: 'irr', h: 'The internal rate of return', los: [1], blocks: [
      { p: 'If you lend a friend $100 and get back $108 a year later, nobody needs to tell you a discount rate. You can say at once that you earned 8%. The internal rate of return answers the same question for a project with many cash flows: what yearly rate is this money earning while it is tied up?' },
      { def: ['Internal rate of return (IRR)', 'The discount rate that makes a project’s NPV exactly zero. It is the project’s break-even cost of money.'] },
      { formula: '0 = Σ_(t=0)^n CF_t ÷ (1 + IRR)^t', name: 'Internal rate of return', vars: [['CF_t', 'after-tax cash flow at time t'], ['IRR', 'the rate that solves the equation']], where: 'With more than two or three cash flows there is no neat formula. A calculator finds it by trial and improvement.' },
      { worked: { title: 'Worked example: finding the IRR by trial', setup: 'Use the pastry line again: −11,000, then 2,900 four times, then 4,500.',
        steps: [
          'At 10% the NPV is 986.76. It is positive, so the IRR must be higher than 10%',
          'Try 13%: NPV is 68.39, still slightly positive',
          'Try 14%: NPV is −213.08, now negative. The IRR lies between 13% and 14%',
          'From 13% to 14% the NPV falls by `68.39 + 213.08 = 281.47`',
          'We need it to fall by 68.39 from the 13% level: `68.39 ÷ 281.47 = 0.24` of the way',
          '`IRR ≈ 13% + 0.24% = **13.24%**`'
        ],
        answer: 'The project earns about 13.24% a year on the money still tied up in it, against the 10% investors require.' } },
      { tip: 'BA II Plus style: with the cash flows still stored, press IRR then CPT: 13.24. Or with the five money keys: enter 5 for N, −11,000 for PV, 2,900 for PMT and 1,600 for FV, then CPT I/Y: 13.24. If you see an error message, you probably forgot the minus sign on the outlay.' },
      { h3: 'What the IRR really says' },
      { p: 'The table shows the project as if it were a loan that pays 13.24% a year. Each year the money still invested earns 13.24%, and the cash that arrives pays off part of the balance. After the last payment nothing is left. This is what "a return of 13.24%" means: it is earned on the shrinking amount still in the project, not on the full 11,000 for five years.' },
      { table: { caption: 'The project as a loan earning 13.24% ($ thousand, IRR unrounded)', head: ['Year', 'Invested at start', 'Return at 13.24%', 'Cash received', 'Invested at end'], rows: [
        ['1', '11,000.00', '1,456.31', '2,900', '9,556.31'],
        ['2', '9,556.31', '1,265.18', '2,900', '7,921.49'],
        ['3', '7,921.49', '1,048.74', '2,900', '6,070.24'],
        ['4', '6,070.24', '803.65', '2,900', '3,973.89'],
        ['5', '3,973.89', '526.11', '4,500', '0.00']
      ] } },
      { h3: 'The decision rule' },
      { p: 'Compare the IRR with the required return, often called the **hurdle rate** in this setting. If the IRR is higher, accept. If it is lower, reject. For Harrowby, 13.24% beats 10%, so accept. NPV gave the same answer.' },
      { p: 'For one independent project with normal cash flows, the two rules always agree. **Conventional cash flows** go out first and come in afterwards, so the signs change only once: minus, then plus, plus, plus. For such a project a higher discount rate always means a lower NPV. If the NPV is above zero at 10%, the rate that brings it down to zero must be above 10%.' },
      { trap: 'The IRR does not use the required return at all in its calculation. A question that changes the cost of capital from 10% to 12% changes the NPV but leaves the IRR at 13.24%. Only the comparison changes.' },
      { key: 'IRR is the discount rate that makes NPV zero; accept when it is above the required return, which for a single conventional project gives the same answer as NPV.' }
    ] },

    { id: 'profile', h: 'The NPV profile: both measures in one picture', los: [1], blocks: [
      { p: 'You can see everything so far in one drawing. Work out the NPV at several discount rates, then plot NPV upwards and the discount rate across. The curve is called the **NPV profile**.' },
      { table: { caption: 'NPV of the pastry line at different discount rates ($ thousand)', head: ['Discount rate', 'NPV'], rows: [
        ['0%', '5,100.00'], ['5%', '2,809.12'], ['10%', '986.76'], ['15%', '−483.27'], ['20%', '−1,684.22']
      ] } },
      { fig: { type: 'line', title: 'NPV profile of the frozen pastry line', x: 'Discount rate (%)', y: 'NPV ($ thousand)', series: [{ name: 'NPV', pts: [[0, 5100], [5, 2809.12], [10, 986.76], [15, -483.27], [20, -1684.22]] }], marks: [{ x: 13.24, y: 0, label: 'IRR 13.24%' }], note: 'The curve crosses zero at the IRR. At the 10% required return it stands at 986.76.' } },
      { p: 'Read three things from it. At 0% nothing is discounted, so the NPV is just the cash in minus the cash out: `4 × 2,900 + 4,500 − 11,000 = 5,100`. The curve slopes down, because a higher rate shrinks the later inflows but not the outlay paid today. And it cuts the horizontal axis at the IRR.' },
      { p: 'The gap between the required return and the IRR is a **margin of safety**. Harrowby’s estimate of 10% could be wrong by about 3.24 percentage points before the project stops adding value. That is useful, and it is something the NPV alone does not tell you.' },
      { p: 'The curve also bends: it is steeper on the left than on the right. Projects whose cash arrives late have steeper profiles, because late cash is hit hardest by a higher rate. Keep that in mind for the ranking section.' },
      { key: 'The NPV profile falls as the discount rate rises and crosses zero at the IRR; the crossing point lies to the right of the required return for a project worth accepting.' }
    ] },

    { id: 'irr-breaks', h: 'When the IRR breaks: several answers or none', los: [1], blocks: [
      { p: 'Some projects cost money at both ends. A quarry must be cleaned up when it closes. A power station has to be taken apart. Then the cash flows change sign more than once: minus, plus, minus. These are **non-conventional cash flows**, and the IRR can misbehave.' },
      { h3: 'More than one IRR' },
      { p: 'Harrowby looks at a short clay-pit project linked to its oven bricks. It costs 1,000 today, brings in 2,500 after one year and needs 1,540 of clean-up after two years.' },
      { worked: { title: 'Worked example: one project, two IRRs', setup: 'Cash flows: −1,000, +2,500, −1,540. Find every rate that gives an NPV of zero.',
        steps: [
          'Write x for `1 + IRR` and set the NPV to zero: `−1,000 + 2,500 ÷ x − 1,540 ÷ x² = 0`',
          'Test 10%, so x is 1.10: `2,500 ÷ 1.10 = 2,272.73` and `1,540 ÷ 1.10² = 1,272.73`',
          'NPV at 10%: `−1,000 + 2,272.73 − 1,272.73 = 0`, so 10% is an IRR',
          'Test 40%, so x is 1.40: `2,500 ÷ 1.40 = 1,785.71` and `1,540 ÷ 1.40² = 785.71`',
          'NPV at 40%: `−1,000 + 1,785.71 − 785.71 = 0`, so 40% is an IRR as well',
          'In between, at 20%: `−1,000 + 2,083.33 − 1,069.44 = **13.89**`, which is positive'
        ],
        answer: 'Two IRRs, 10% and 40%, and neither is "the" return. The project adds value only when the required return lies between them.' } },
      { fig: { type: 'line', title: 'An NPV profile that crosses zero twice', x: 'Discount rate (%)', y: 'NPV', series: [{ name: 'NPV', pts: [[0, -40], [5, -15.87], [10, 0], [15, 9.45], [20, 13.89], [25, 14.4], [30, 11.83], [35, 6.86], [40, 0], [45, -8.32], [50, -17.78]] }], marks: [{ x: 10, y: 0, label: 'IRR 10%' }, { x: 40, y: 0, label: 'IRR 40%' }], xTicks: [0, 10, 20, 30, 40, 50], note: 'Cash flows of −1,000, +2,500 and −1,540.' } },
      { p: 'The usual rule fails badly here. At a required return of 5%, both IRRs are above 5%, so "accept if the IRR is higher" says yes. But the NPV at 5% is −15.87, so the project destroys value. The clean-up cost at the end is large, and a low discount rate barely shrinks it.' },
      { p: 'How many IRRs can there be? At most as many as the number of times the signs change. One change of sign gives one IRR. Two changes give up to two.' },
      { h3: 'No IRR at all' },
      { p: 'Now take cash flows of +1,000, −3,000 and +2,500. At 0% the NPV is 500. At 10% it is 338.84. At 50% it is 111.11. At every rate it stays above zero, so the curve never touches the axis and no real IRR exists. A calculator shows an error. The NPV has no trouble: at 10% the project adds 338.84, so accept it.' },
      { trap: 'If a question shows cash flows whose signs change more than once, expect the answer to be about multiple IRRs or none, and choose NPV as the measure to rely on. A single minus followed by pluses can never have this problem.' },
      { key: 'Cash flows that change sign more than once can have several IRRs or none; use NPV, which always gives one clear answer at the required return.' }
    ] },

    { id: 'ranking', h: 'When NPV and IRR rank projects differently', los: [1], blocks: [
      { p: 'Would you rather earn 100% on $1 or 20% on $1,000? The first has the better percentage. The second buys more dinners. That is the whole conflict between IRR and NPV in one line: IRR is a percentage, NPV is an amount of money.' },
      { p: 'For independent projects there is nothing to rank, so no conflict arises. With **mutually exclusive** projects only one can be chosen, and the two measures may point to different ones. There are two causes: different size and different timing.' },
      { h3: 'Cause 1: different scale' },
      { worked: { title: 'Worked example: small oven or large oven', setup: 'Harrowby has room for one new oven. Both options last a year and the required return is 10%. Small: −1,000 then +1,300. Large: −10,000 then +12,000.',
        steps: [
          'Small, IRR: `1,300 ÷ 1,000 − 1 = 30%`. NPV: `1,300 ÷ 1.10 − 1,000 = 181.82`',
          'Large, IRR: `12,000 ÷ 10,000 − 1 = 20%`. NPV: `12,000 ÷ 1.10 − 10,000 = 909.09`',
          'IRR prefers small and NPV prefers large. Look at the extra step from small to large',
          'Extra outlay: `10,000 − 1,000 = 9,000`. Extra inflow: `12,000 − 1,300 = 10,700`',
          'IRR on the extra money: `10,700 ÷ 9,000 − 1 = **18.89%**`, above 10%',
          'NPV of the extra money: `909.09 − 181.82 = 727.27`'
        ],
        answer: 'Choose the large oven. The extra 9,000 earns 18.89% when investors need only 10%, so stopping at the small oven would leave 727.27 of value behind.' } },
      { h3: 'Cause 2: different timing' },
      { p: 'Projects of the same size can still clash if one pays early and the other pays late. Compare two pastry recipes that each cost 1,000 and last three years.' },
      { table: { caption: 'Two mutually exclusive projects of the same size', head: ['', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'NPV at 10%', 'IRR'], rows: [
        ['Early', '−1,000', '800', '400', '100', '132.98', '20.20%'],
        ['Late', '−1,000', '100', '300', '1,100', '165.29', '16.61%']
      ] } },
      { p: 'IRR prefers Early at 20.20%. NPV prefers Late, by `165.29 − 132.98 = 32.31`. The picture shows why. Late brings in more money in total, so it starts higher. But its cash is far away, so its curve falls faster.' },
      { fig: { type: 'line', title: 'The ranking flips at the crossover rate', x: 'Discount rate (%)', y: 'NPV', series: [{ name: 'Early', pts: [[0, 300], [5, 211.1], [10, 132.98], [15, 63.86], [20, 2.31], [25, -52.8]] }, { name: 'Late', dash: true, pts: [[0, 500], [5, 317.57], [10, 165.29], [15, 37.07], [20, -71.76], [25, -164.8]] }], marks: [{ x: 12.59, y: 96.2, label: 'Crossover 12.59%' }], note: 'Left of the crossover Late has the higher NPV. Right of it Early does.' } },
      { def: ['Crossover rate', 'The discount rate at which two projects have the same NPV. It is the IRR of the difference between their cash flows.'] },
      { p: 'To find it, subtract one project from the other: Late minus Early is 0, −700, −100, +1,000. The IRR of that stream is 12.59%. With a required return below 12.59%, NPV ranks Late first and disagrees with IRR. Above it, both prefer Early.' },
      { h3: 'Why timing matters: the reinvestment assumption' },
      { p: 'Early hands back most of its money in year 1. What is that cash worth later? It depends on what it earns next. Ranking by IRR quietly assumes that cash paid out along the way can be **reinvested at the IRR itself**. NPV assumes it is reinvested at the **required return**.' },
      { worked: { title: 'Worked example: following the reinvested cash', setup: 'Put every inflow to work until the end of year 3 at 10%, the rate the market really offers.',
        steps: [
          'Early: `800 × 1.10² + 400 × 1.10 + 100 = 968 + 440 + 100 = 1,508`',
          'Late: `100 × 1.10² + 300 × 1.10 + 1,100 = 121 + 330 + 1,100 = 1,551`',
          'Late ends with more money: `1,551 − 1,508 = 43`',
          'In today’s money that is `43 ÷ 1.10³ = 32.31`, exactly the gap between the NPVs',
          'For Early truly to earn 20.20% on the full 1,000 for three years, it would have to end with `1,000 × 1.2020³ = 1,736.7`'
        ],
        answer: 'Reaching that total would need new projects that also earn 20.20%. The required return is the realistic rate, because it is what investors can earn elsewhere at the same risk.' } },
      { h3: 'So which one wins?' },
      { p: '**When they conflict, follow NPV.** It measures what owners care about, the increase in wealth in money. It uses the required return, which is a realistic rate for reinvested cash. And it always gives a single answer.' },
      { trap: 'Two wordings to watch. "Independent projects" means accept every project with a positive NPV, even if one has a lower IRR than the other. "Mutually exclusive projects" means take only the highest NPV, even when its IRR is lower. Do not add the two up or choose by IRR.' },
      { key: 'Differences in size or in timing can make IRR and NPV rank mutually exclusive projects differently; choose the higher NPV, because it measures value added in money.' }
    ] },

    { id: 'roic', h: 'Return on invested capital: judging the whole company', los: [1], blocks: [
      { p: 'You are an investor, not a Harrowby manager. You never see the forecasts for the pastry line or the oven. What you do see is the annual report. Return on invested capital lets you ask, from published accounts, whether all the projects together earn enough.' },
      { def: ['Return on invested capital (ROIC)', 'After-tax operating profit divided by the average long-term money that investors have put into the business. Companies define it in slightly different ways, so check the notes. A close relative, return on capital employed, usually takes profit before tax.'] },
      { formula: 'ROIC = NOPAT ÷ Average invested capital', name: 'Return on invested capital', vars: [['NOPAT', 'net operating profit after tax: operating profit × (1 − tax rate), before any interest'], ['Average invested capital', 'the average of the opening and closing totals of long-term liabilities and equity']], where: 'Invested capital can be found from the other side of the balance sheet too: total assets minus current liabilities gives the same total.' },
      { p: 'The two halves must match. The bottom includes money from lenders and from shareholders, so the top must be profit that belongs to both: profit before interest. If you used net income, you would remove the lenders’ share from the top while leaving their money in the bottom.' },
      { worked: { title: 'Worked example: Harrowby’s ROIC', setup: 'In $ million: sales 450, operating profit 42, tax rate 25%. Long-term liabilities plus equity were 200 at the start of the year and 220 at the end.',
        steps: [
          'After-tax operating profit: `42 × (1 − 0.25) = 31.5`',
          'Average invested capital: `(200 + 220) ÷ 2 = 210`',
          '`ROIC = 31.5 ÷ 210 = **15.0%**`'
        ],
        answer: 'Each $100 of long-term capital in the business produced $15 of after-tax operating profit in the year.' } },
      { h3: 'What to compare it with' },
      { p: 'Compare ROIC with the return investors require on the company as a whole, its cost of capital. With 15.0% earned and 10% required, Harrowby is adding value: about `(15.0% − 10%) × 210 = 10.5` million dollars in the year. A company with an ROIC below its cost of capital can report a profit and still be making its owners poorer.' },
      { h3: 'Splitting it into margin and turnover' },
      { formula: 'ROIC = (NOPAT ÷ Sales) × (Sales ÷ Average invested capital)', name: 'ROIC split in two', where: 'The first part is the after-tax operating margin. The second is capital turnover: sales made per dollar of capital.' },
      { p: 'For Harrowby: `31.5 ÷ 450 = 7.0%` of margin, and `450 ÷ 210 = 2.143` of turnover. Multiply: `0.07 × 2.143 = 0.150`. A luxury brand may reach the same 15% with a fat margin and slow turnover, and a supermarket with a thin margin and fast turnover. The split tells you what to ask about when ROIC changes.' },
      { h3: 'Watch the trend and the new money' },
      { worked: { title: 'Worked example: a good average hiding poor new projects', setup: 'Suppose average invested capital grows next year from 210 to 260 and after-tax operating profit grows from 31.5 to 35.0.',
        steps: [
          'New ROIC: `35.0 ÷ 260 = 13.46%`, still well above 10%',
          'Extra profit: `35.0 − 31.5 = 3.5`',
          'Extra capital: `260 − 210 = 50`',
          'Return on the new money: `3.5 ÷ 50 = **7.0%**`'
        ],
        answer: 'The company looks healthy on average, but the latest 50 million earns only 7.0%, less than the 10% required. A falling ROIC is the clue. The new projects may be young, so ask before you judge.' } },
      { key: 'ROIC is after-tax operating profit over average long-term capital; above the cost of capital the company is adding value, and it can be calculated from public accounts.' }
    ] },

    { id: 'comparing', h: 'Limits of ROIC, and the three measures side by side', los: [1], blocks: [
      { p: 'ROIC is handy, but it is built from accounting numbers. To see what that does, calculate it for one project whose true worth we already know: the pastry line, with its NPV of 986.76 and IRR of 13.24%.' },
      { worked: { title: 'Worked example: the pastry line’s ROIC, year by year', setup: 'After-tax operating profit is 900 every year. Capital starts at 11,000 and falls by 2,000 a year as the equipment is depreciated. The one-off sale at the end is left out.',
        steps: [
          'Year 1: average capital `(11,000 + 9,000) ÷ 2 = 10,000`, so `ROIC = 900 ÷ 10,000 = 9.0%`',
          'Year 2: average capital 8,000, so `ROIC = 900 ÷ 8,000 = 11.25%`',
          'Year 3: average capital 6,000, so `ROIC = 900 ÷ 6,000 = 15.0%`',
          'Year 4: average capital 4,000, so `ROIC = 900 ÷ 4,000 = 22.5%`',
          'Year 5: average capital 2,000, so `ROIC = 900 ÷ 2,000 = 45.0%`'
        ],
        answer: 'Nothing about the business changed. Only the accounting value of the oven did. In year 1 a sound project looks like a failure, and in year 5 it looks like a miracle.' } },
      { fig: { type: 'bars', title: 'One steady project, five different ROICs', unit: '%', dp: 2, items: [['Year 1', 9, 'below the 10% required'], ['Year 2', 11.25], ['Year 3', 15], ['Year 4', 22.5], ['Year 5', 45, 'the capital base is nearly gone']] } },
      { h3: 'The limits of ROIC' },
      { list: [
        '**It uses accounting profit, not cash.** Choices about depreciation, write-downs and what counts as an asset all move it. A company with old, heavily depreciated plants can show a high ROIC that new plants would never match.',
        '**It looks backwards.** It describes last year. NPV and IRR are about the future.',
        '**It blends everything.** Strong and weak businesses are averaged into one number, so a good division can hide a bad one.',
        '**It jumps around.** One unusual year, or a big project that has not started selling yet, can push it far from normal. Look at several years.',
        '**It ignores size and time value.** A high percentage on a tiny base may add little, and profit in year 5 counts the same as profit in year 1.'
      ] },
      { table: { caption: 'NPV, IRR and ROIC compared', head: ['', 'NPV', 'IRR', 'ROIC'], rows: [
        ['Unit', 'Money today', '% a year', '% for one year'],
        ['Built from', 'Forecast cash flows', 'Forecast cash flows', 'Reported accounts'],
        ['Usually applied to', 'One project', 'One project', 'A whole company or division'],
        ['Who can calculate it', 'Mostly managers', 'Mostly managers', 'Anyone with the accounts'],
        ['Accept or approve if', 'Above zero', 'Above the required return', 'Above the cost of capital'],
        ['Time value of money', 'Yes', 'Yes', 'No'],
        ['Main weakness', 'Does not show return per dollar; needs a required return', 'Multiple or no answers; can rank wrongly', 'Accounting based and backward-looking']
      ] } },
      { p: 'They are partners rather than rivals. Managers should choose projects with NPV, and may quote the IRR because a percentage and its margin of safety are easy to explain. Outside analysts, who cannot see the project forecasts, use ROIC to judge whether those choices have worked. If management promises high IRRs year after year while ROIC keeps sliding, ask why.' },
      { trap: 'Do not call ROIC a cash flow measure or a way to choose between two projects. And remember which measures need a discount rate to be calculated: NPV does, while IRR and ROIC do not. They are only compared with one afterwards.' },
      { key: 'Use NPV to choose projects, IRR as a supporting percentage, and ROIC to judge from outside whether the company’s investments as a whole have paid off.' }
    ] },

    { id: 'analytical-errors', h: 'Common pitfalls 1: errors in the analysis', los: [2], blocks: [
      { p: 'Weighing scales that read two kilos light do not lie on purpose, but every decision based on them is wrong. Some capital allocation mistakes are of this kind: errors in the numbers. Four come up most.' },
      { h3: 'Breaking the cash flow rules' },
      { p: 'The principles from earlier can look like small print. Watch how far the NPV of the pastry line, truly 986.76, moves when one of them is broken.' },
      { worked: { title: 'Worked example: forgetting the hidden costs', setup: 'A keen product manager leaves out the 500 of lost fresh pastry profit and the 300 of rent given up.',
        steps: [
          'Costs missed each year before tax: `500 + 300 = 800`',
          'After tax: `800 × 0.75 = 600` a year',
          'The present value of 600 a year for five years at 10% is 2,274.47 (enter 5 for N, 10 for I/Y and 600 for PMT, then CPT PV and ignore the sign)',
          'The NPV is overstated by that amount: `986.76 + 2,274.47 = **3,261.23**`'
        ],
        answer: 'The reported NPV would be more than three times the true one. For a weaker project, this slip would turn a rejection into an approval.' } },
      { worked: { title: 'Worked example: charging for finance twice', setup: 'An accountant subtracts the 400 of yearly loan interest, after a 25% tax saving, and still discounts at 10%.',
        steps: [
          'After-tax interest: `400 × 0.75 = 300` a year',
          'Present value of 300 a year for five years at 10%: 1,137.24',
          'NPV as reported: `986.76 − 1,137.24 = **−150.48**`'
        ],
        answer: 'A good project is rejected because the cost of money was charged once in the cash flows and again in the discount rate.' } },
      { p: 'Notice the direction of each error. Missing a cost makes a project look too good. Double counting makes it look too bad. Exam questions often ask only for the direction, so think about whether the slip raises or lowers the cash flows.' },
      { h3: 'Mixing real and nominal numbers' },
      { p: '**Inflation** is the general rise in prices. **Nominal** cash flows are the actual money amounts expected, with price rises included. **Real** cash flows are stated in today’s prices, with inflation taken out. Discount rates come in the same two kinds, and required returns seen in markets are normally nominal.' },
      { p: 'The rule is to match them: nominal cash flows with a nominal rate, or real cash flows with a real rate. Done properly, both give the same NPV. The usual slip is to forecast in today’s prices, forget inflation, and discount at a nominal rate.' },
      { formula: '1 + r_real = (1 + r_nominal) ÷ (1 + inflation)', name: 'Real required return', vars: [['r_real', 'required return after inflation'], ['r_nominal', 'required return in money terms']] },
      { worked: { title: 'Worked example: the cost of a mismatch', setup: 'A mixing machine costs 2,600 and saves 1,000 a year for three years in today’s prices. Inflation is 4% a year, and the nominal required return is 10%.',
        steps: [
          'Nominal savings: `1,000 × 1.04 = 1,040.00`, then `1,000 × 1.04² = 1,081.60`, then `1,000 × 1.04³ = 1,124.86`',
          'Discount at the nominal 10%: `945.45 + 893.88 + 845.13 = 2,684.47` (keeping all decimals)',
          'Correct NPV: `2,684.47 − 2,600 = **84.47**`',
          'Check in real terms: the real rate is `1.10 ÷ 1.04 − 1 = 5.77%`, and 1,000 a year for three years at the unrounded real rate is again 2,684.47',
          'Mismatch: real savings of 1,000 discounted at the nominal 10% are worth 2,486.85, so `NPV = 2,486.85 − 2,600 = **−113.15**`'
        ],
        answer: 'The mismatch rejects a good machine. Real cash flows with a nominal rate take inflation out twice, so NPV comes out too low.' } },
      { h3: 'Forecasting errors' },
      { p: 'Forecasts can be wrong because of simple mistakes, such as costs left out, or because they were built inside the company with no outside view. Teams often use one overhead rate or one required return for every project, even though a new business line is riskier than a replacement oven. Good practice is to compare with outside data and to give each project a rate that fits its own risk.' },
      { p: 'Forecasters also forget that rivals react. If frozen pastries turn out to be very profitable, other bakeries will launch them, and prices will fall. A forecast that keeps an exceptional profit going for ever is usually wrong.' },
      { h3: 'Treating the company’s own cash as free' },
      { p: 'A company that has to ask lenders or shareholders for money must justify each request. Money already in the bank gets less thought, and some managers act as though it costs nothing. It does have a cost. It belongs to the shareholders, who could have received it as a dividend and invested it at the required return. Internal cash must meet the same hurdle as outside money.' },
      { trap: 'Work out the direction. Real cash flows with a nominal rate make NPV **too low**, because the rate is too high for them. Nominal cash flows with a real rate make NPV **too high**, because the rate is too low.' },
      { key: 'Count each cash flow once, match real with real and nominal with nominal, forecast with an outside view, and charge the company’s own cash the full required return.' }
    ] },

    { id: 'behavioural-errors', h: 'Common pitfalls 2: behaviour and bias', los: [2], blocks: [
      { p: 'The other group of mistakes comes from people. The arithmetic is right, but habit, pride or pay pushes the decision the wrong way. Here are the ones to recognise from a short story in an exam question.' },
      { h3: 'Inertia' },
      { p: '**Inertia** means doing what was done last time. The capital budget for next year is set at last year’s figure plus a little, whether or not good projects exist. The warning sign for an analyst is spending that hardly changes from year to year while the returns on it fall. Budgets should follow opportunities, not the calendar.' },
      { h3: 'Refusing to stop: the sunk cost trap' },
      { p: 'Closely related is carrying on because so much has already been spent. The money spent is gone. Only the future counts.' },
      { worked: { title: 'Worked example: carry on or sell?', setup: 'Suppose that a year after launch the pastry line disappoints. The team now expects 1,900 a year for the four remaining years, plus the 1,600 of closing cash at the end. Another bakery offers 6,500 today for the whole line, including the working capital, after tax.',
        steps: [
          'Value of carrying on, on the calculator: enter 4 for N, 10 for I/Y, 1,900 for PMT and 1,600 for FV, then CPT PV gives 7,115.57 (ignore the minus sign)',
          'Value of stopping: 6,500',
          'Carry on, because 7,115.57 is more than 6,500',
          'An offer of 8,000 would change the answer to sell'
        ],
        answer: 'The original 11,000 outlay does not appear anywhere, and neither does the accounting value of the machine. Both decisions compare only future cash.' } },
      { h3: 'Chasing accounting measures such as earnings per share' },
      { p: 'Managers’ bonuses are often tied to **earnings per share (EPS)**, the profit for each share, or to accounting returns. That can tempt them to accept projects that lift the measure and destroy value, or to turn down good projects that hurt it for the first year or two.' },
      { worked: { title: 'Worked example: EPS up, value down', setup: 'In $ million: Harrowby earns 28 of net income and has 40 million shares. It holds 50 of spare cash that earns 2% a year after tax. It could spend the 50 on a chain of cafés that would add 3 of after-tax profit and cash flow a year for ever. Investors require 10%.',
        steps: [
          'EPS now: `28 ÷ 40 = $0.70`',
          'Interest lost on the cash: `50 × 0.02 = 1`',
          'New net income: `28 + 3 − 1 = 30`, so `EPS = 30 ÷ 40 = $0.75`, which is higher',
          'Value of 3 a year for ever at 10%: `3 ÷ 0.10 = 30`',
          '`NPV = 30 − 50 = **−20**`, or `−20 ÷ 40 = −$0.50` a share'
        ],
        answer: 'EPS rises because the cafés earn 6% on the money and the bank paid only 2%. But shareholders could earn 10% elsewhere at the same risk, so the plan costs them $20 million.' } },
      { h3: 'Pet projects' },
      { p: 'A **pet project** is one that a powerful manager wants for personal reasons. It may skip the normal checks or arrive with suspiciously cheerful forecasts. A chief executive’s dream of a flagship café in the capital is a common pattern. The cure is to put every project through the same process and to have someone independent challenge the numbers.' },
      { h3: 'Not looking at alternatives' },
      { p: 'Two shortcuts belong here. The first is analysing one idea and stopping when it looks good enough, without asking whether another is better. The second is relying on a single forecast. The future may be a boom, a normal year or a recession, and a project should be tested in each: that is **scenario analysis**. A project that is fine on average but ruinous in a recession deserves a second look.' },
      { table: { caption: 'Matching the story to the pitfall', head: ['What the question describes', 'Pitfall'], rows: [
        ['Capex rises 3% every year whatever the opportunities', 'Inertia'],
        ['"We have spent too much to stop now"', 'Sunk cost trap'],
        ['"We used our own cash, so there was no cost of finance"', 'Ignoring the cost of internal funds'],
        ['Project approved because it lifts EPS in year 1', 'Basing decisions on accounting measures'],
        ['The founder’s favourite idea skips the review', 'Pet project'],
        ['Forecast in today’s prices, discounted at a market rate', 'Inflation treated inconsistently'],
        ['One base case, no recession case', 'Ignoring alternative outcomes']
      ] } },
      { tip: 'Sort by cause. If the calculation is wrong (inflation, forecasts, internal funds), it is an analytical error, often called a cognitive error. If a person’s habits or motives are the cause (inertia, EPS, pet projects), it is a behavioural bias.' },
      { key: 'Inertia, sunk costs, accounting targets, pet projects and tunnel vision lead sensible people to projects with a negative NPV; the cure is one process, applied to all, with independent challenge.' }
    ] },

    { id: 'real-options', h: 'Real options: the value of being able to change your mind', los: [3], blocks: [
      { p: 'You find a flat you like. The owner says you may rent it for a year and then decide whether to stay. That is better than a ten-year contract at the same rent, even if you expect to stay. The freedom to leave is worth something. Projects contain the same kind of freedom.' },
      { def: ['Real option', 'A right, but not an obligation, for a manager to take some action in the future that changes the value of a capital investment.'] },
      { p: 'The word "real" separates it from a **financial option**, a traded contract that gives the right to buy or sell a share or other asset at a fixed price. The logic is the same. You use an option only when it helps you, so extra uncertainty is not only a threat. Good news can be exploited, while bad news can be cut short.' },
      { p: 'A plain NPV misses this. It takes one set of expected cash flows and assumes that managers sit on their hands whatever happens. Real options add back the decisions that sensible managers would make along the way.' },
      { list: [
        '**Timing options.** The right to delay an investment until more is known. Harrowby could wait a year to see whether shoppers take to frozen pastries before building the line. Sequenced projects are timing options too: the pilot lets the company decide later on the full plant.',
        '**Sizing options.** The right to change the scale after starting. An **abandonment option** lets the company stop and sell up if results are poor. A **growth option**, or expansion option, lets it invest more if results are good.',
        '**Flexibility options.** The right to change how the project is run without changing its size. **Price-setting flexibility** lets the company raise prices when demand is high instead of adding capacity. **Production flexibility** lets it use overtime, extra shifts, other ingredients or another fuel.',
        '**Fundamental options.** The whole investment is itself an option, because its payoff depends on the price of something else. An oil field, a mine or a drug research programme is worth developing only if the oil price, the metal price or the test result turns out well enough.'
      ] },
      { table: { caption: 'Spotting the option in a question', head: ['Clue', 'Type'], rows: [
        ['Wait, delay, pilot first, decide after the results', 'Timing'],
        ['Shut down early, sell the site, cancel', 'Sizing: abandonment'],
        ['Extra land, space for a second line, right to scale up', 'Sizing: growth'],
        ['Charge more at peak times', 'Flexibility: price-setting'],
        ['Overtime, a third shift, switch between gas and electricity', 'Flexibility: production'],
        ['Pays only if the price of copper rises', 'Fundamental']
      ] } },
      { trap: 'Sizing and flexibility options are easy to confuse. Building a second production line when demand is strong is a growth option, because capacity changes. Running the existing line at night is production flexibility, because it does not. And an option is a right: if the contract **obliges** the company to expand, there is no option.' },
      { key: 'Real options are rights to act later: to wait (timing), to grow or quit (sizing), to run things differently (flexibility), or to invest only if a price moves the right way (fundamental).' }
    ] },

    { id: 'valuing-options', h: 'Putting real options into the numbers', los: [3], blocks: [
      { p: 'There are four ways to deal with an option, from the simplest to the most demanding. Start at the top and stop when the decision is clear.' },
      { list: [
        '**1. Find the NPV without the option.** If it is already positive, the project is worth doing, and the option can only make it better. There may be no need for more work.',
        '**2. Add the option value.** If the plain NPV is negative or close to zero, estimate what the option is worth and subtract what it costs to have it.',
        '**3. Draw a decision tree.** Lay out what may happen, what managers would do in each case, and discount back. The examples below do this.',
        '**4. Use an option pricing model.** The tools built for financial options can be applied, though real assets are not traded and the inputs are hard to find. At Level I you only need to know that this approach exists.'
      ] },
      { formula: 'Project NPV = NPV without the option + Option value − Option cost', name: 'NPV with a real option', where: 'The option cost is anything paid to have the choice, such as buying extra land now or a more adaptable machine.' },
      { h3: 'An abandonment option' },
      { worked: { title: 'Worked example: the right to sell up', setup: 'A gluten-free line costs 1,000 today. With probability 60% it goes well: it pays 500 in year 1 and is then worth 900. With probability 40% it goes badly: it pays 100 in year 1 and is then worth 200. The required return is 10%. A rival has promised to buy the line for 650 at the end of year 1 if Harrowby wants to sell.',
        steps: [
          'Total at year 1 if it goes well: `500 + 900 = 1,400`. If badly, keeping it: `100 + 200 = 300`',
          'Without the option, expected amount: `0.6 × 1,400 + 0.4 × 300 = 960`',
          'NPV without the option: `960 ÷ 1.10 − 1,000 = −127.27`, so reject',
          'With the option: if it goes well, keep it, since 900 beats 650. If badly, sell, since 650 beats 200',
          'Bad case total is now `100 + 650 = 750`, so the expected amount is `0.6 × 1,400 + 0.4 × 750 = 1,140`',
          'NPV with the option: `1,140 ÷ 1.10 − 1,000 = **36.36**`, so accept',
          'Option value: `36.36 + 127.27 = 163.64` (from unrounded figures)'
        ],
        answer: 'The right to sell turns a rejection into an approval. Check: it gains 450 in the bad case, so it is worth `0.4 × 450 ÷ 1.10 = 163.64`.' } },
      { h3: 'A timing option' },
      { worked: { title: 'Worked example: invest now or wait a year', setup: 'A vegan bakery site costs 100 (in $ thousand) whenever it is started, and pays once, a year after it starts. The payment is 160 if the trend lasts and 80 if it fades, each with probability 50%. In a year Harrowby will know which. The required return is 10%.',
        steps: [
          'Invest now. Expected payment: `0.5 × 160 + 0.5 × 80 = 120`. NPV: `120 ÷ 1.10 − 100 = 9.09`',
          'Wait, and the trend lasts. At year 1 the project is worth `160 ÷ 1.10 − 100 = 45.45`, so invest',
          'Wait, and the trend fades. At year 1 it is worth `80 ÷ 1.10 − 100 = −27.27`, so walk away with 0',
          'Expected value at year 1: `0.5 × 45.45 + 0.5 × 0 = 22.73`',
          'Value today of waiting: `22.73 ÷ 1.10 = **20.66**`',
          'The timing option is worth `20.66 − 9.09 = 11.57`'
        ],
        answer: 'Investing now has a positive NPV, yet waiting is better. These are mutually exclusive choices, so take the higher NPV. Waiting has costs in real life, such as a rival arriving first, and they would reduce the gain.' } },
      { h3: 'A growth option and what it costs' },
      { p: 'A meal-kit pilot has an NPV of −2.0 million dollars. There is a 40% chance that it succeeds. If so, Harrowby can invest 20 million in two years in a full kitchen worth 32 million at that date. If not, it stops. The chance to go on is worth `0.4 × (32 − 20) ÷ 1.10² = 3.97` million today. The larger site needed to allow for it costs 0.5 million extra now.' },
      { p: 'Put them together: `−2.0 + 3.97 − 0.5 = 1.47` million. The pilot loses money by itself and is still worth doing, because of the door it opens. But be strict: "strategic value" with no probability, payoff or cost attached is a favourite hiding place for pet projects.' },
      { h3: 'Flexibility and fundamental options' },
      { p: '**Flexibility.** An oven that runs on gas or electricity costs 300 more than a gas-only one. In any year there is a 40% chance that electricity is cheaper by 240 after tax. The expected saving is `0.4 × 240 = 96` a year. Over five years at 10% that is worth 363.92, so the flexibility adds `363.92 − 300 = 63.92`.' },
      { p: '**Fundamental.** A salt deposit holds 100 thousand tonnes and costs $60 a tonne to dig out. In a year the price will be $80 or $45, equally likely. If the owner **had** to dig in both cases, the expected gain would be only `62.50 − 60 = $2.50` a tonne. With the right to leave it in the ground, the gain is $20 half the time and nothing otherwise, an average of $10 a tonne, or 1,000 (in $ thousand) at year 1. At 10% that is worth 909.09 today.' },
      { trap: 'Never subtract the bad outcome in full when the manager has the right to walk away. The bad branch is worth the better of "carry on" and "stop", which can be zero but is not the full loss. Having a choice can never lower a project’s value, before counting what the choice costs.' },
      { key: 'Work out the NPV without the option, add what the right to choose is worth and subtract its cost; in a decision tree, let each branch take the better action.' }
    ] }
  ],
  recap: [
    'Capital investments bring benefits for more than a year. Going concern and regulatory projects maintain the business; expansion and new-line projects grow it.',
    'The process is idea generation, investment analysis, planning and prioritisation, then monitoring and post-investment review.',
    'Use after-tax, incremental cash flows at the time they occur. Include opportunity costs, cannibalisation and working capital; leave out sunk costs and financing costs.',
    'NPV is the present value of all cash flows at the required return. Positive means value is added; for mutually exclusive projects take the highest.',
    'IRR is the discount rate that makes NPV zero. Accept when it is above the required return. It does not depend on the required return.',
    'For one independent project with conventional cash flows, NPV and IRR always agree.',
    'Cash flows that change sign more than once may have several IRRs or none. NPV still works.',
    'Differences in scale or timing can make NPV and IRR rank mutually exclusive projects differently. Follow NPV.',
    'IRR ranking assumes reinvestment at the IRR; NPV assumes reinvestment at the required return, which is more realistic.',
    'ROIC is after-tax operating profit over average long-term liabilities and equity. It is compared with the cost of capital and can be worked out by outsiders.',
    'ROIC uses accounting numbers, looks backwards and averages all projects together.',
    'Analytical errors include mismatched inflation, poor forecasts and treating internal cash as free. Behavioural ones include inertia, accounting targets, pet projects and ignoring alternatives.',
    'Real options are timing, sizing (abandonment and growth), flexibility (price-setting and production) and fundamental options.',
    'Project NPV with an option is the NPV without it, plus the option value, minus the option cost.'
  ],
  formulas: [
    ['After-tax operating cash flow', '(S − C − D) × (1 − T) + D'],
    ['Net present value', 'NPV = Σ_(t=0)^n CF_t ÷ (1 + r)^t'],
    ['Internal rate of return', '0 = Σ_(t=0)^n CF_t ÷ (1 + IRR)^t'],
    ['Return on invested capital', 'ROIC = NOPAT ÷ Average invested capital'],
    ['ROIC split in two', 'ROIC = (NOPAT ÷ Sales) × (Sales ÷ Average invested capital)'],
    ['Real required return', '1 + r_real = (1 + r_nominal) ÷ (1 + inflation)'],
    ['NPV with a real option', 'Project NPV = NPV without the option + Option value − Option cost']
  ],
  glossary: [
    ['Capital investment (capex)', 'Spending today on something expected to bring benefits for more than one year.'],
    ['Capital allocation', 'The process of deciding which investments a company makes with its money.'],
    ['Going concern project', 'Spending that keeps the present business running, such as replacing worn-out machines.'],
    ['Match funding', 'Paying for an asset with finance that lasts about as long as the asset.'],
    ['Incremental cash flow', 'Cash flow with the project minus cash flow without it.'],
    ['Sunk cost', 'A cost already paid or committed that cannot be recovered; ignored in the decision.'],
    ['Opportunity cost', 'What is given up by using a resource for this project instead of its best alternative.'],
    ['Externality', 'An effect of a project on something outside it, good or bad.'],
    ['Cannibalisation', 'Sales a new product takes from the company’s own existing products.'],
    ['Required rate of return', 'What investors could earn elsewhere at the same risk; the discount rate or hurdle rate.'],
    ['Net present value (NPV)', 'The value today of all project cash flows, including the outlay.'],
    ['Internal rate of return (IRR)', 'The discount rate at which NPV is zero.'],
    ['NPV profile', 'A graph of a project’s NPV at different discount rates.'],
    ['Conventional cash flows', 'Cash flows whose sign changes once: money out first, money in afterwards.'],
    ['Independent projects', 'Projects whose cash flows do not affect one another, so each is judged by itself.'],
    ['Mutually exclusive projects', 'Projects of which only one can be chosen.'],
    ['Crossover rate', 'The discount rate at which two projects have the same NPV.'],
    ['Capital rationing', 'Having more good projects than money to fund them.'],
    ['NOPAT', 'Net operating profit after tax: operating profit less tax, before interest.'],
    ['Return on invested capital (ROIC)', 'After-tax operating profit divided by average long-term liabilities and equity.'],
    ['Inertia', 'Setting this year’s capital budget from last year’s instead of from the opportunities.'],
    ['Pet project', 'A project favoured by a powerful manager that escapes normal checks.'],
    ['Real option', 'A right, not an obligation, to take a future action that changes a project’s value.'],
    ['Abandonment option', 'The right to stop a project and recover what it can be sold for.'],
    ['Fundamental option', 'A project that is itself an option because its payoff depends on an outside price or result.']
  ],
  checks: [
    ['26-20', '6'],
    ['(9000-5000-500-300-2000)', '1,200'], ['1200*0.75', '900'], ['(9000-5800)*0.75+2000*0.25', '2,900'], ['800*0.75+1000', '1,600'], ['2900+600+1000', '4,500'],
    ['2900/1.1', '2,636.36'], ['2900/1.1**2', '2,396.69'], ['2900/1.1**3', '2,178.81'], ['2900/1.1**4', '1,980.74'], ['4500/1.1**5', '2,794.15'],
    ['2900*(1-1.1**-5)/0.1+1600/1.1**5', '11,986.76'], ['2900*(1-1.1**-5)/0.1+1600/1.1**5-11000', '986.76'],
    ['105/1.1-100', '−4.55'], ['(2900*(1-1.1**-5)/0.1+1600/1.1**5-11000)*1000/40e6', '0.0247'],
    ['600*(1-1.1**-5)/0.1', '2,274.47'], ['3500*(1-1.1**-5)/0.1+1600/1.1**5-11000', '3,261.23'],
    ['300*(1-1.1**-5)/0.1', '1,137.24'], ['2600*(1-1.1**-5)/0.1+1600/1.1**5-11000', '−150.48'],
    ['2900*(1-1.13**-5)/0.13+1600/1.13**5-11000', '68.39'], ['2900*(1-1.14**-5)/0.14+1600/1.14**5-11000', '−213.08'],
    ['68.39+213.08', '281.47'], ['68.39/281.47', '0.24'],
    ['(()=>{let l=0,h=1;for(let i=0;i<99;i++){const m=(l+h)/2;2900*(1-(1+m)**-5)/m+1600/(1+m)**5>11000?l=m:h=m}return l*100})()', '13.24'],
    ['11000*0.1323921120', '1,456.31'], ['11000*1.1323921120-2900', '9,556.31'], ['9556.3132*0.1323921120', '1,265.18'], ['9556.3132*1.1323921120-2900', '7,921.49'], ['7921.4937*0.132392112', '1,048.74'], ['7921.4937*1.132392112-2900', '6,070.24'], ['6070.237*0.132392112', '803.65'], ['6070.237*1.132392112-2900', '3,973.89'], ['4500-4500/1.132392112', '526.11'],
    ['4*2900+4500-11000', '5,100'], ['2900*(1-1.05**-5)/0.05+1600/1.05**5-11000', '2,809.12'], ['2900*(1-1.15**-5)/0.15+1600/1.15**5-11000', '−483.27'], ['2900*(1-1.2**-5)/0.2+1600/1.2**5-11000', '−1,684.22'], ['13.24-10', '3.24'],
    ['2500/1.1', '2,272.73'], ['1540/1.21', '1,272.73'], ['2500/1.4', '1,785.71'], ['1540/1.96', '785.71'], ['2500/1.2', '2,083.33'], ['1540/1.44', '1,069.44'], ['-1000+2500/1.2-1540/1.44', '13.89'], ['-1000+2500/1.05-1540/1.05**2', '−15.87'],
    ['1000-3000+2500', '500'], ['1000-3000/1.1+2500/1.21', '338.84'], ['1000-3000/1.5+2500/2.25', '111.11'],
    ['1300/1.1-1000', '181.82'], ['12000/1.1-10000', '909.09'], ['(10700/9000-1)*100', '18.89'], ['10700/1.1-9000', '727.27'],
    ['800/1.1+400/1.21+100/1.331-1000', '132.98'], ['100/1.1+300/1.21+1100/1.331-1000', '165.29'],
    ['(()=>{let l=0,h=1;for(let i=0;i<99;i++){const m=(l+h)/2,x=1+m;800/x+400/x**2+100/x**3>1000?l=m:h=m}return l*100})()', '20.20'],
    ['(()=>{let l=0,h=1;for(let i=0;i<99;i++){const m=(l+h)/2,x=1+m;100/x+300/x**2+1100/x**3>1000?l=m:h=m}return l*100})()', '16.61'],
    ['(()=>{let l=0,h=1;for(let i=0;i<99;i++){const m=(l+h)/2,x=1+m;1000/x**3-100/x**2-700/x>0?l=m:h=m}return l*100})()', '12.59'],
    ['800*1.21+400*1.1+100', '1,508'], ['100*1.21+300*1.1+1100', '1,551'], ['43/1.331', '32.31'], ['1000*1.202**3', '1,736.7'],
    ['42*0.75', '31.5'], ['31.5/210*100', '15.0'], ['(0.15-0.1)*210', '10.5'], ['31.5/450*100', '7.0'], ['450/210', '2.143'], ['0.07*450/210', '0.150'], ['35/260*100', '13.46'], ['3.5/50*100', '7.0'],
    ['900/10000*100', '9.0'], ['900/8000*100', '11.25'], ['900/6000*100', '15.0'], ['900/4000*100', '22.5'], ['900/2000*100', '45.0'],
    ['1000*1.04**2', '1,081.60'], ['1000*1.04**3', '1,124.86'], ['1040/1.1', '945.45'], ['1000*(1.04/1.1)**2', '893.88'], ['1000*(1.04/1.1)**3', '845.13'],
    ['1000*(1-(1.1/1.04)**-3)/(1.1/1.04-1)', '2,684.47'], ['1000*(1-(1.1/1.04)**-3)/(1.1/1.04-1)-2600', '84.47'], ['(1.1/1.04-1)*100', '5.77'], ['1000*(1-1.1**-3)/0.1', '2,486.85'], ['1000*(1-1.1**-3)/0.1-2600', '−113.15'],
    ['1900*(1-1.1**-4)/0.1+1600/1.1**4', '7,115.57'],
    ['28/40', '0.70'], ['30/40', '0.75'], ['3/0.1-50', '−20'], ['20/40', '0.50'],
    ['0.6*1400+0.4*300', '960'], ['960/1.1-1000', '−127.27'], ['0.6*1400+0.4*750', '1,140'], ['1140/1.1-1000', '36.36'], ['0.4*450/1.1', '163.64'],
    ['120/1.1-100', '9.09'], ['160/1.1-100', '45.45'], ['80/1.1-100', '−27.27'], ['0.5*(160/1.1-100)', '22.73'], ['0.5*(160/1.1-100)/1.1', '20.66'], ['0.5*(160/1.1-100)/1.1-(120/1.1-100)', '11.57'],
    ['0.4*12/1.21', '3.97'], ['-2+0.4*12/1.21-0.5', '1.47'],
    ['0.4*240*(1-1.1**-5)/0.1', '363.92'], ['0.4*240*(1-1.1**-5)/0.1-300', '63.92'], ['0.5*80+0.5*45', '62.50'], ['0.5*20*100/1.1', '909.09']
  ]
});
