/* Level I Economics, Learning Module 3: Fiscal Policy.
   Original teaching text written for this site. */
LESSON('r1-econ-03', {
  minutes: 85,
  why: 'Every government taxes and spends, and the gap between the two moves output, jobs, interest rates and the supply of government bonds. This chapter shows how fiscal policy works, what it can and cannot do, and how to tell whether a budget is really pushing the economy up or holding it back. You need it for the monetary policy chapter that follows, and later whenever you judge a country’s growth, its bond yields or its ability to repay.',
  before: ['r1-econ-02'],
  outcomes: [
    'Compare fiscal policy with monetary policy: who runs each, with which tools and to what end',
    'Describe the roles and objectives of fiscal policy, and set out the arguments for and against worrying about the size of the national debt relative to GDP',
    'Describe the tools of fiscal policy (types of spending and types of tax) with their advantages and disadvantages, including how the fiscal multiplier sizes their effect',
    'Explain how fiscal policy is put into practice, why that is difficult, and how to judge whether a policy is expansionary or contractionary'
  ],
  sections: [
    { id: 'fiscal-and-monetary', h: 'Fiscal policy and monetary policy: two sets of levers', los: [0], blocks: [
      { p: 'Picture a family in a hard year. It can change what it earns and spends, or it can get cheaper terms on what it borrows. A country has the same two kinds of lever. One is the government’s own budget: what it takes in tax and what it spends. The other is the price and availability of money and credit.' },
      { def: ['Fiscal policy', 'The government’s decisions about taxation and spending, used to influence the economy.'] },
      { def: ['Monetary policy', 'The central bank’s actions that influence the quantity of money and credit in the economy, mostly by steering short-term interest rates.'] },
      { p: 'A **central bank** is the bank of the government and of the commercial banks; it issues the currency and sets the policy interest rate. In many countries it is kept at arm’s length from politicians. Fiscal policy, by contrast, is decided by elected governments and passed by a parliament or congress, so it is political from start to finish.' },
      { table: { caption: 'Fiscal and monetary policy compared', head: ['Question', 'Fiscal policy', 'Monetary policy'], rows: [
        ['Who decides?', 'The government and legislature', 'The central bank'],
        ['Main tools', 'Spending, transfers, taxes', 'Policy interest rate, open market operations, reserve requirements'],
        ['First effect on demand', 'Direct: the state buys more, or leaves households and firms with more to spend', 'Indirect: cheaper or dearer borrowing changes what households and firms choose to do'],
        ['Speed of decision', 'Often slow: a budget must be drafted, debated and passed', 'Fast: a committee can act on the day it meets'],
        ['Can it target?', 'Yes: a region, an industry, an income group', 'Hardly: interest rates reach everybody'],
        ['Other aims', 'Sharing income, steering resources between sectors', 'Mainly stable prices, and often employment and financial stability']
      ] } },
      { p: 'The two share an overall goal: an economy in which output grows steadily and prices rise slowly and predictably. Both also work mainly through **aggregate demand**, the total planned spending on a country’s output. And both carry the same labels. A policy that raises demand is called **expansionary** (or loose, or easy); a policy that lowers it is **contractionary** (or tight).' },
      { eg: 'A government that cancels a planned rise in income tax is using fiscal policy. A central bank that cuts its policy rate by a quarter of a point is using monetary policy. Both would like shoppers to spend more, but only the first changes the state’s own budget.' },
      { trap: 'Look at who acts and what they change, not at the word "money". Selling government bonds to pay for a road is fiscal policy (financing a deficit). A central bank buying government bonds in the market is monetary policy, even though the bonds are the government’s.' },
      { key: 'Fiscal policy is the government’s use of taxes and spending; monetary policy is the central bank’s control of money and credit; both aim for stable growth and stable prices.' }
    ] },

    { id: 'objectives', h: 'What fiscal policy is for, and how it reaches demand', los: [1, 0], blocks: [
      { p: 'Governments do not tax and spend only to manage the business cycle. Fiscal policy has three broad jobs, and one budget usually tries to do all of them at once.' },
      { list: [
        '**Managing the level of activity.** Raising or lowering aggregate demand so that output stays near its potential, with neither high unemployment nor high inflation.',
        '**Redistributing income and wealth.** Taxing some households more heavily and paying benefits to others.',
        '**Allocating resources between sectors and people.** Moving money towards activities that markets would supply too little of, such as defence, basic research, public health or roads.'
      ] },
      { p: 'The first job gets most of the exam attention. Start from the four parts of aggregate demand.' },
      { formula: 'AD = C + I + G + (X − M)', name: 'Aggregate demand', vars: [['C', 'spending by households (consumption)'], ['I', 'spending by firms on plant, equipment, buildings and stocks (investment)'], ['G', 'government purchases of goods and services'], ['X − M', 'net exports: exports less imports']] },
      { p: 'Fiscal policy can push on several of these. It changes `G` directly. It changes `C` through **disposable income**, the income households have left after tax and after adding any benefits received. It changes `I` through taxes on company profits.' },
      { table: { caption: 'How budget measures reach aggregate demand', head: ['Measure', 'Chain of events', 'Part of demand that rises'], rows: [
        ['Cut in personal income tax', 'Disposable income rises, so households buy more', '`C`'],
        ['Cut in sales tax', 'Shop prices fall, so the same pay buys more', '`C`'],
        ['Cut in company profit tax', 'Firms keep more of each project’s profit, so more projects are worth doing', '`I`'],
        ['New spending on roads, schools or hospitals', 'The state buys materials and labour', '`G`, then `C` as wages are spent'],
        ['Subsidy to firms that hire and train', 'Employment and later productivity rise', '`C` and `I`']
      ] } },
      { p: 'Turn every measure round and you have contractionary policy: higher taxes or lower spending cool demand. That is the usual prescription when the economy is running above its potential and inflation is rising.' },
      { eg: 'An economy is like a car on a hilly road. Expansionary policy presses the accelerator when the hill (weak private spending) slows it down. Contractionary policy touches the brake on the way down. The driver’s problem, as we will see, is that the pedals respond only after a long delay.' },
      { h3: 'Not everyone agrees that it works' },
      { p: '**Keynesian** economists argue that fiscal policy has powerful effects on demand and output when there is spare capacity: idle workers and machines can be put to work without pushing up prices much. **Monetarists** argue that fiscal changes have only a temporary effect on demand, and that money is the better tool for influencing it. Monetarists do not claim that the government budget is unimportant, only that it is a poor instrument for steering the cycle.' },
      { p: 'Even believers agree on one limit. When the economy is already at full employment, extra demand mostly raises prices rather than output. Lasting growth then has to come from the supply side: more workers, more capital, better technology. Fiscal policy can help there too, for instance through infrastructure or lower tax on work and investment, but slowly.' },
      { trap: 'If a question says that output is well below potential, expect expansionary fiscal policy to raise output. If it says that the economy is at full employment, expect mainly higher inflation.' },
      { key: 'Fiscal policy manages demand, shares income and allocates resources; it reaches demand through `G` directly and through `C` and `I` by changing what households and firms keep.' }
    ] },

    { id: 'the-budget', h: 'The government budget: surplus, deficit and debt', los: [1], blocks: [
      { p: 'A government budget is a year’s money in and money out. If tax and other revenue is more than spending, there is a **budget surplus**. If spending is more than revenue, there is a **budget deficit**. If they match, the budget is balanced.' },
      { formula: 'Budget balance = T − G − B − Interest', name: 'Government budget balance', vars: [['T', 'tax revenue'], ['G', 'government purchases: current and capital spending on goods and services'], ['B', 'transfer payments, such as pensions and unemployment benefit'], ['Interest', 'interest paid on government debt']], where: 'A positive answer is a surplus and a negative answer is a deficit.' },
      { p: 'Our example all chapter is an invented country, Norvale, whose currency is the crown. All its amounts are in billions of crowns. Its **potential GDP**, the output it can sustain without rising inflation, is 1,000. In a normal year it produces exactly that.' },
      { table: { caption: 'Norvale’s budget in a normal year (billions of crowns, GDP = 1,000)', head: ['Item', 'Amount', 'Share of GDP'], rows: [
        ['Tax revenue', '300', '30.0%'],
        ['Current spending (wages, medicines, running costs)', '186', '18.6%'],
        ['Capital spending (roads, buildings)', '40', '4.0%'],
        ['Transfer payments', '50', '5.0%'],
        ['Interest on government debt', '24', '2.4%'],
        ['Budget balance', '0', '0.0%']
      ] } },
      { p: 'Check it. Government purchases are `186 + 40 = 226`. So the balance is `300 − 226 − 50 − 24 = **0**`. Norvale’s budget is balanced in a normal year.' },
      { p: 'Leave the interest out and you get the **primary balance**: `300 − 226 − 50 = **24**`, a primary surplus of 2.4% of GDP. It shows whether today’s taxes cover today’s programmes, before the bill for past borrowing. We need it when we look at how debt grows.' },
      { h3: 'Deficit is a flow, debt is a stock' },
      { p: 'When the government runs a deficit it must borrow the difference, usually by selling bonds. All the borrowing not yet repaid is the **national debt** (or government debt). Each deficit adds to the debt; each surplus allows some to be paid off. Norvale owes 600 and pays 4% on it, which is where the interest bill of `600 × 4% = **24**` comes from.' },
      { eg: 'The deficit is the water flowing into a bath this year. The debt is the water already in it. Turning the tap down (a smaller deficit) does not lower the level; it only makes the level rise more slowly.' },
      { p: 'A deficit normally means that the state is putting more into the flow of spending than it takes out, which supports demand. A surplus normally does the opposite. That link is only a first guess, because the balance also moves by itself when the economy moves. The next section shows how.' },
      { trap: '"The deficit fell, so the debt fell" is wrong. While there is any deficit at all, the amount of debt is still going up. Only a surplus brings the amount down.' },
      { key: 'Budget balance = revenue less purchases, transfers and interest; a deficit is this year’s borrowing, and the debt is the total still owed.' }
    ] },

    { id: 'automatic-stabilisers', h: 'Automatic stabilisers and discretionary policy', los: [1, 3], blocks: [
      { p: 'Suppose nobody in government lifts a finger. Unemployment rises, so more people claim benefits. Pay and profits fall, so less income tax and profit tax come in. The government is now spending more and collecting less, and it did so without passing a single law.' },
      { def: ['Automatic stabiliser', 'A feature of the tax and benefit system that raises the deficit in a downturn and lowers it in an upturn without any new decision, and so softens the swing in demand.'] },
      { def: ['Discretionary fiscal policy', 'A deliberate change in spending or taxes made by the government to influence the economy, such as a new road programme or a cut in tax rates.'] },
      { p: 'The main automatic stabilisers are income taxes (particularly **progressive** ones, whose rates rise with income), taxes on profits and on spending, unemployment benefit and other income-tested support. A tax charged as a flat amount per person is not one, because it brings in the same whether times are good or bad.' },
      { h3: 'Norvale in a recession' },
      { p: 'In Norvale, each fall of 100 in GDP costs the government 20 of tax and adds 5 to unemployment benefit. Now firms lose confidence and cut their investment by 16. We will prove later in the chapter that this leads GDP to fall by 40 in total, from 1,000 to 960.' },
      { worked: { title: 'Worked example: the budget moves by itself', setup: 'GDP falls from 1,000 to 960. Purchases stay at 226 and interest at 24. No law is changed. Find the new budget balance.',
        steps: [
          'Tax falls by 20 per 100 of lost GDP: `40 × 0.20 = 8`, so tax is `300 − 8 = 292`',
          'Benefits rise by 5 per 100 of lost GDP: `40 × 0.05 = 2`, so transfers are `50 + 2 = 52`',
          'Balance: `292 − 226 − 52 − 24 = **−10**`',
          'As a share of the new GDP: `10 ÷ 960 = 1.04%`'
        ],
        answer: 'A balanced budget has become a deficit of 10, about 1.04% of GDP, although the government decided nothing.' } },
      { p: 'Why is this helpful? The private sector’s income before tax fell by 40, but its disposable income fell by only `40 − 8 − 2 = **30**`. The budget absorbed the other 10. Households cut their spending by less than they otherwise would, so the recession is shallower. The same system works in reverse in a boom: tax takes a bigger bite and benefits shrink, which cools demand.' },
      { table: { caption: 'Two kinds of fiscal response', head: ['', 'Automatic stabilisers', 'Discretionary policy'], rows: [
        ['Needs a new law or decision?', 'No', 'Yes'],
        ['Timing', 'Starts as soon as incomes change', 'Slow: must be noticed, passed and carried out'],
        ['Size', 'Limited: softens the cycle, does not cancel it', 'Can be as large as the government chooses'],
        ['When the economy recovers', 'Reverses by itself', 'Has to be reversed by another decision'],
        ['Examples', 'Income tax, unemployment benefit', 'A road programme, a cut in tax rates']
      ] } },
      { trap: 'Extending unemployment benefit from 6 to 12 months is discretionary, because the rules changed. More people claiming under the old rules is automatic. The same programme can appear under either label, so read what changed.' },
      { key: 'Automatic stabilisers move the budget towards deficit in a slump and towards surplus in a boom with no new decision; discretionary policy is a deliberate change.' }
    ] },

    { id: 'debt-ratio', h: 'The debt ratio and what moves it', los: [1], blocks: [
      { p: 'Is a loan of 50,000 large? It depends on the borrower’s income. The same is true of a country, so national debt is nearly always compared with **GDP**, the income from which taxes are raised.' },
      { formula: 'Debt ratio = Government debt ÷ GDP', name: 'Debt to GDP ratio', where: 'For Norvale: `600 ÷ 1,000 = 60%`. Notice that debt is a stock at a date and GDP is a flow over a year.' },
      { p: 'The ratio has a top and a bottom, so there are only two ways for it to rise: the debt grows, or GDP fails to keep up. The debt grows for two reasons. Interest is added, and the government may run a primary deficit (spending before interest above revenue). Let us turn that sentence into a formula, one line at a time.' },
      { list: [
        '**Line 1.** Debt next year is debt now, plus interest on it, plus next year’s primary deficit: `D₁ = D₀ × (1 + i) + PD₁`.',
        '**Line 2.** GDP next year is GDP now, grown at rate g: `Y₁ = Y₀ × (1 + g)`.',
        '**Line 3.** Divide the first line by the second. Write d for the debt ratio and p for the primary deficit as a share of GDP.'
      ] },
      { formula: 'd₁ = d₀ × (1 + i) ÷ (1 + g) + p₁', name: 'How the debt ratio moves', vars: [['d₀, d₁', 'debt ratio at the end of this year and next year'], ['i', 'average interest rate on the government’s debt'], ['g', 'growth rate of GDP'], ['p₁', 'primary deficit next year as a share of next year’s GDP (negative for a primary surplus)']], where: 'Use i and g both in nominal terms or both in real terms, never mixed.' },
      { p: 'Look at the fraction. The interest rate pushes the ratio up and growth pushes it down. If the primary budget is balanced (`p₁ = 0`), everything depends on which is larger.' },
      { table: { caption: 'Debt ratio with a balanced primary budget', head: ['Case', 'Debt ratio'], rows: [
        ['Interest rate above growth rate', 'Rises'],
        ['Interest rate equal to growth rate', 'Stays the same'],
        ['Interest rate below growth rate', 'Falls']
      ] } },
      { worked: { title: 'Worked example: one year, two growth rates', setup: 'Norvale starts with debt of 600 and GDP of 1,000. It pays 4% and runs a balanced primary budget. Find next year’s debt ratio if nominal GDP grows by 5%, and if it grows by 2%.',
        steps: [
          'Debt next year in both cases: `600 × 1.04 = 624`',
          'Growth of 5%: GDP is `1,000 × 1.05 = 1,050`, so the ratio is `624 ÷ 1,050 = **59.43%**`',
          'Growth of 2%: GDP is `1,000 × 1.02 = 1,020`, so the ratio is `624 ÷ 1,020 = **61.18%**`'
        ],
        answer: 'The debt rose by 24 in both cases. The ratio fell with fast growth (5% is above 4%) and rose with slow growth (2% is below 4%).' } },
      { h3: 'Nominal or real?' },
      { p: 'A **nominal** rate includes inflation; a **real** rate has it taken out. Inflation raises nominal GDP, and it is also built into the nominal interest rate, so it cancels from the fraction. That is why the rule is often stated in real terms: if the **real interest rate** on government debt is above the **real growth rate** of the economy, the debt ratio rises, other things equal.' },
      { p: 'The cancelling fails when inflation is a surprise. If Norvale’s debt has a fixed 4% rate and inflation unexpectedly lifts nominal growth from 5% to 7%, the ratio becomes `624 ÷ 1,070 = **58.32%**` rather than 59.43%. Lenders are repaid in money that buys less, and the government gains at their expense.' },
      { trap: 'The amount of debt can rise while the debt ratio falls. In the 5% growth case, debt went up from 600 to 624 and the ratio went down from 60% to 59.43%. Check which of the two the question asks about.' },
      { key: 'With a balanced primary budget the debt ratio rises when the interest rate is above the growth rate and falls when it is below; a primary deficit adds to it directly.' }
    ] },

    { id: 'debt-paths', h: 'The debt ratio over several years', los: [1], blocks: [
      { p: 'One year’s change looks small. Repeat it and small differences grow, just as they do with compound interest. We run Norvale forward for five years in three cases. The interest rate is 4% in all of them.' },
      { list: [
        '**Case A:** growth 5%, primary budget balanced.',
        '**Case B:** growth 2%, primary budget balanced.',
        '**Case C:** growth 2%, primary deficit of 2% of GDP every year.'
      ] },
      { worked: { title: 'Worked example: two years of case B and case C', setup: 'Start from a ratio of 60%. With i of 4% and g of 2%, the yearly factor is `1.04 ÷ 1.02 = 1.019608`.',
        steps: [
          'Case B, year 1: `60% × 1.019608 = 61.18%`',
          'Case B, year 2: `60% × 1.019608² = 62.38%`',
          'Case C, year 1: `61.18% + 2% = 63.18%`',
          'Case C, year 2: grow last year’s ratio, then add the new deficit: `63.18% × 1.019608 + 2% = 66.42%`'
        ],
        answer: 'After two years, case C is already 4 points above case B. The deficits add about 2 points a year, and last year’s addition is itself growing.' } },
      { table: { caption: 'Norvale’s debt to GDP ratio in three cases', head: ['Year', 'A: growth 5%', 'B: growth 2%', 'C: growth 2%, deficit 2%'], rows: [
        ['0', '60.00%', '60.00%', '60.00%'],
        ['1', '59.43%', '61.18%', '63.18%'],
        ['2', '58.86%', '62.38%', '66.42%'],
        ['3', '58.30%', '63.60%', '69.72%'],
        ['4', '57.75%', '64.85%', '73.08%'],
        ['5', '57.20%', '66.12%', '76.52%']
      ] } },
      { fig: { type: 'line', title: 'Growth, interest and deficits decide where the debt ratio goes', x: 'Year', y: 'Debt to GDP (%)', series: [
        { name: 'A: growth 5%', pts: [[0, 60], [1, 59.43], [2, 58.86], [3, 58.30], [4, 57.75], [5, 57.20]] },
        { name: 'B: growth 2%', pts: [[0, 60], [1, 61.18], [2, 62.38], [3, 63.60], [4, 64.85], [5, 66.12]] },
        { name: 'C: 2%, with deficits', pts: [[0, 60], [1, 63.18], [2, 66.42], [3, 69.72], [4, 73.08], [5, 76.52]] }
      ], note: 'The interest rate is 4% in every case.' } },
      { tip: 'On a BA II Plus, case B is a future value. Enter 5 as N, 1.9608 as I/Y, −60 as PV and 0 as PMT, then compute FV: it shows 66.12. For case C, change PMT to −2 and compute FV again: 76.52. The rate 1.9608 is the yearly factor `1.019608` less 1, as a percentage.' },
      { h3: 'What would it take to hold the ratio steady?' },
      { p: 'If the interest rate is above the growth rate, the country has to run a **primary surplus** just to stand still. Set `d₁ = d₀` in the formula and solve for the surplus.' },
      { list: [
        'Start: `d₀ = d₀ × (1 + i) ÷ (1 + g) − s`, where s is the primary surplus as a share of GDP.',
        'Move s to the left: `s = d₀ × (1 + i) ÷ (1 + g) − d₀`.',
        'Take out `d₀` and put the rest over `1 + g`: `s = d₀ × (i − g) ÷ (1 + g)`.'
      ] },
      { formula: 's = d₀ × (i − g) ÷ (1 + g)', name: 'Primary surplus that keeps the debt ratio steady', vars: [['s', 'primary surplus needed, as a share of GDP'], ['d₀', 'debt ratio now'], ['i − g', 'interest rate less growth rate']] },
      { p: 'For Norvale with growth of 2%: `0.60 × 0.02 ÷ 1.02 = **1.18%**` of GDP. In crowns, next year’s GDP is 1,020, so the surplus is 12. Check: debt becomes `624 − 12 = 612`, and `612 ÷ 1,020 = 60%`. If instead the interest rate is below the growth rate, s is negative: the country can run a small primary deficit for ever and the ratio stays put.' },
      { eg: 'A person whose pay rises faster than the interest on their loan finds it lighter every year, even if they never pay down the balance. A person whose pay is flat finds the same loan heavier and heavier. Growth does for a country what pay rises do for a borrower.' },
      { p: 'This is also why slumps damage public finances twice. Growth falls, so the bottom of the ratio shrinks or stalls, and automatic stabilisers push up the deficit, so the top grows faster.' },
      { key: 'Small gaps between the interest rate and the growth rate compound; when the rate is above growth, a primary surplus of `d₀ × (i − g) ÷ (1 + g)` is needed just to hold the ratio steady.' }
    ] },

    { id: 'private-offsets', h: 'Crowding out and Ricardian equivalence', los: [1, 3], blocks: [
      { p: 'Before we weigh up whether debt matters, we need two ideas about how the private sector reacts when the government borrows. Both say that part of the boost from a deficit may be cancelled, but for different reasons.' },
      { h3: 'Crowding out: government borrowing pushes private borrowers aside' },
      { eg: 'There are ten seats on a bus. If the government takes four, some passengers must wait. When savings are scarce, government bonds compete with company loans for the same lenders in much the same way.' },
      { def: ['Crowding out', 'A fall in private investment caused by government borrowing, because the extra demand for funds raises interest rates and makes private projects less worthwhile.'] },
      { p: 'The chain is: larger deficit, more government bonds for sale, higher interest rates, fewer private projects worth financing, lower `I`. If private investment falls by as much as government spending rises, crowding out is complete and demand does not change at all. If it falls by less, crowding out is partial.' },
      { worked: { title: 'Worked example: partial crowding out in Norvale', setup: 'Norvale raises public works by 16, paid for by borrowing. In Norvale each extra 1 of demand from outside the household sector ends up raising GDP by 2.5 (derived later in the chapter). Higher interest rates cut private investment by 4.',
        steps: [
          'With no crowding out, GDP rises by `16 × 2.5 = 40`',
          'With crowding out, the net push to demand is only `16 − 4 = 12`',
          'GDP rises by `12 × 2.5 = **30**`'
        ],
        answer: 'Crowding out took away a quarter of the effect. If investment had fallen by the full 16, GDP would not have moved.' } },
      { p: 'Crowding out is strongest when the economy is near full employment, because savings, workers and materials are all in use already. In a deep recession it is weak: savings lie idle, firms do not want to borrow and interest rates are low.' },
      { h3: 'Ricardian equivalence: households save the tax cut' },
      { p: 'Now suppose that the government cuts taxes and borrows to cover the gap. A thoughtful household might reason: "This is not a gift. The government will have to raise taxes later to repay the loan with interest." It saves the whole tax cut to be ready for that day. Its spending does not change, so neither does demand.' },
      { def: ['Ricardian equivalence', 'The proposition that it makes no difference to demand whether the government pays for its spending by taxing now or by borrowing, because households save an amount equal to the extra debt in order to meet the future taxes.'] },
      { worked: { title: 'Worked example: a tax cut that does nothing', setup: 'Norvale cuts taxes by 16 this year, borrows 16 for one year at 4%, and will raise taxes next year to repay. Households can also save at 4%.',
        steps: [
          'Extra tax next year: `16 × 1.04 = **16.64**`',
          'If households save the whole 16 at 4%, they have `16 × 1.04 = 16.64` next year, exactly enough',
          'Government saving falls by 16 and private saving rises by 16, so total national saving does not change',
          'Consumption does not change either, so the effect on demand is 0'
        ],
        answer: 'Under full Ricardian equivalence, private saving rises one for one with the deficit, and a tax cut paid for by borrowing has no effect on demand.' } },
      { p: 'The idea holds fully only under strong conditions. In practice at least some of them usually fail, so most economists expect a partial effect: some of a tax cut is saved and some is spent.' },
      { list: [
        '**Households look ahead** and understand that today’s borrowing means tomorrow’s taxes.',
        '**They care about future taxpayers**, including their children, even if the bill arrives after their own lifetime.',
        '**They can borrow freely** at the same rate as the government. A household that is short of cash will spend a tax cut at once.',
        '**Taxes are lump sums** that do not change how much people work or save.'
      ] },
      { trap: 'Keep the two apart. In crowding out, interest rates rise and private investment falls. In Ricardian equivalence, private saving rises and interest rates need not change at all, because the extra saving buys the extra bonds.' },
      { key: 'Crowding out cancels stimulus through higher interest rates and lower private investment; Ricardian equivalence cancels it through higher private saving.' }
    ] },

    { id: 'does-debt-matter', h: 'Does the size of the national debt matter?', los: [1], blocks: [
      { p: 'Two sensible people can look at Norvale’s 60% debt ratio and disagree. The exam wants you to know the arguments on each side and to recognise which side an argument belongs to.' },
      { h3: 'Why a high debt ratio may be a problem' },
      { list: [
        '**Higher taxes later.** Interest has to be paid, and higher tax rates weaken the reward for work, saving and starting a business. Long-run growth may suffer.',
        '**Loss of confidence.** If lenders begin to doubt that they will be repaid, they demand higher rates, which makes the debt harder to carry. In the extreme, the government leans on the central bank to print money to pay its bills, and that can end in very high inflation.',
        '**Crowding out.** Heavy government borrowing may raise interest rates and squeeze private investment, leaving a smaller stock of productive capital.',
        '**Less room to act.** A government with a high debt has less scope to borrow in the next recession or disaster.'
      ] },
      { h3: 'Why the worry may be exaggerated' },
      { list: [
        '**It may be owed to the country’s own people.** Interest is then paid by some citizens to others, so it does not make the country as a whole poorer. This argument fails for debt owed to foreigners.',
        '**It may have paid for something useful.** Borrowing for ports, roads or schools can raise future output, and future tax revenue with it.',
        '**Tax reform may be needed anyway.** Fixing a deficit can be the occasion for removing distortions from a badly designed tax system.',
        '**Private saving may offset it.** If Ricardian equivalence holds, households save enough to meet the future taxes, and there is no net effect.',
        '**There may be idle resources.** With high unemployment, government spending does not draw workers and capital away from other uses. It puts to work what would have stood idle.'
      ] },
      { fig: { type: 'sides', title: 'The debate on national debt in one view', left: ['Reasons to worry', ['Higher future taxes weaken incentives', 'Lenders may lose confidence; risk of printing money', 'Private investment is crowded out']], right: ['Reasons not to worry too much', ['Owed to the country’s own citizens', 'Paid for useful public capital', 'Offset by private saving', 'Used idle workers and machines']] } },
      { eg: 'Japan’s gross government debt has been more than twice its yearly output for many years, yet its borrowing costs stayed very low for much of that time. Most of the debt is held at home and is in the country’s own currency. Other countries have run into trouble at far lower ratios. No single number marks the point of danger.' },
      { p: 'So analysts look past the headline ratio. Who holds the debt? In which currency? How soon must it be repaid? Is the interest rate above or below the growth rate? A useful second measure is interest as a share of GDP. Norvale pays `24 ÷ 1,000 = 2.4%`. If the rate on all its debt rose from 4% to 7%, it would pay `600 × 7% = 42`, or 4.2% of GDP, with the debt ratio unchanged at first.' },
      { trap: '"The debt is owed to foreigners" is an argument for concern, not against it. Interest then leaves the country, and foreign lenders may stop lending more quickly.' },
      { key: 'Debt worries centre on future taxes, lost confidence and crowding out; the counter-arguments are domestic holders, useful capital, offsetting saving and idle resources.' }
    ] },

    { id: 'spending-tools', h: 'Spending tools: transfers, current spending and capital spending', los: [2], blocks: [
      { p: 'A government can give money to people, pay to run services, or build things. Those are the three kinds of spending, and they behave differently.' },
      { def: ['Transfer payments', 'Payments made through the benefit system for which nothing is supplied in return, such as state pensions, unemployment benefit and family support.'] },
      { def: ['Current government spending', 'Regular purchases of goods and services: the pay of teachers and nurses, medicines, defence running costs.'] },
      { def: ['Capital expenditure', 'Spending on long-lived assets such as roads, hospitals, schools and power networks. It adds to the country’s stock of capital.'] },
      { p: 'Transfers have a special place in national accounts. They are **not** part of `G` in the demand equation, because the government buys nothing with them. They change demand only when the people who receive them spend the money. They then show up in `C`. Current and capital spending are both part of `G`.' },
      { h3: 'What each kind is for' },
      { list: [
        '**Transfers** protect a minimum standard of living and reduce inequality. Those tied to unemployment or low income are also automatic stabilisers.',
        '**Current spending** keeps services running. It also shapes the skills and health of the workforce, and so its productivity.',
        '**Capital spending** raises the economy’s ability to produce for years to come, as well as adding to demand while the work is being done.'
      ] },
      { p: 'Why should a government provide these at all? Some goods, such as national defence, protect everybody at once and cannot be withheld from someone who does not pay, so private firms would supply too little. Others, such as basic education or research, bring benefits to people beyond the buyer. Governments also spend to support key industries, to reduce poverty and to steady the economy.' },
      { table: { caption: 'Advantages and disadvantages of the spending tools', head: ['Tool', 'Advantages', 'Disadvantages'], rows: [
        ['Transfers', 'Reach poorer households, who tend to spend most of what they get; partly automatic', 'Part is saved; hard to take back; may weaken the incentive to work'],
        ['Current spending', 'Direct effect on demand; can start in existing services', 'Slow to change in size; wages and staffing are hard to cut later'],
        ['Capital spending', 'Direct effect on demand and lasting gain in capacity', 'Slow to plan and build; may arrive after the slump is over']
      ] } },
      { eg: 'Norvale wants to lift demand this winter. Raising the state pension can be done as soon as the payment system is updated, but some pensioners will save the increase. A new railway puts every crown into demand, but the land has to be bought and the plans drawn first. The first train may run after two more elections.' },
      { trap: 'If asked which item is not included in government spending in GDP, choose the transfer payment: a pension or an unemployment cheque. A nurse’s salary and a new bridge both count.' },
      { key: 'Transfers give income and are not part of `G`; current spending runs services; capital spending builds capacity but is slow to arrive.' }
    ] },

    { id: 'taxes', h: 'Taxes: direct, indirect and what makes a good one', los: [2], blocks: [
      { p: 'Taxes raise the money, but they also change behaviour and share out the burden. The first split to know is who the tax is charged on.' },
      { def: ['Direct tax', 'A tax levied on the income, wealth or profits of a person or company: income tax, tax on company profits, social insurance contributions, property tax, tax on capital gains or inheritance.'] },
      { def: ['Indirect tax', 'A tax on spending on goods and services, collected through the seller: sales tax, value added tax, and excise duties on items such as fuel, alcohol and tobacco.'] },
      { p: 'Governments use taxes for three purposes: to raise revenue, to change the distribution of income (tax the rich at higher rates, pay benefits to the poor) and to influence behaviour (make cigarettes and pollution dearer).' },
      { h3: 'Progressive, proportional, regressive' },
      { p: 'A tax is **progressive** if it takes a larger share of a high income than of a low one, **proportional** if it takes the same share, and **regressive** if it takes a smaller share. The share is the **average tax rate**: total tax divided by income. The **marginal tax rate** is the rate on the next crown earned.' },
      { worked: { title: 'Worked example: average and marginal rates', setup: 'Norvale charges no tax on the first 20,000 crowns of yearly income, 20% on the next 30,000 and 40% on anything above 50,000. Compare incomes of 30,000 and 70,000.',
        steps: [
          'Income of 30,000: tax is `10,000 × 20% = 2,000`, so the average rate is `2,000 ÷ 30,000 = **6.67%**`',
          'Income of 70,000: tax is `30,000 × 20% + 20,000 × 40% = 6,000 + 8,000 = 14,000`',
          'The average rate is `14,000 ÷ 70,000 = **20.0%**`, although the marginal rate is 40%'
        ],
        answer: 'The average rate rises with income, so the tax is progressive. A person’s average rate is below their marginal rate whenever earlier slices were taxed more lightly.' } },
      { p: 'Taxes on spending tend to be regressive, because poorer households spend more of their income. Suppose the tax is 10% of what is spent. A household that earns 20,000 and spends it all pays 2,000, which is 10% of its income. A household that earns 100,000 and spends 50,000 pays 5,000, which is only 5% of its income.' },
      { h3: 'Four desirable features of a tax system' },
      { list: [
        '**Simplicity.** Taxpayers can understand it and work out what they owe, and it is cheap to collect and hard to avoid.',
        '**Efficiency.** It interferes as little as possible with people’s choices about working, saving, investing and buying. Narrow taxes with many exemptions tend to distort more than broad ones with low rates.',
        '**Fairness.** People in the same position pay the same (**horizontal equity**), and people who are better off pay more (**vertical equity**).',
        '**Revenue sufficiency.** It raises enough to pay for what the government does.'
      ] },
      { p: 'These aims pull against each other. A special relief for each hard case may be fair, but it makes the system complicated. High rates on high incomes serve vertical equity, but may weaken the reward for work and enterprise. What counts as fair, especially vertical equity, is a matter of political debate.' },
      { eg: 'Two neighbours each earn 60,000, one from a job and one from renting out flats. If the job is taxed more heavily, horizontal equity fails. If the neighbour across the road earns 200,000 and pays the same number of crowns as they do, vertical equity fails.' },
      { trap: 'Do not mix up the two kinds of equity. Horizontal: same income, same tax. Vertical: higher income, higher tax.' },
      { key: 'Direct taxes fall on income, wealth and profits; indirect taxes fall on spending; a good tax system is simple, efficient, fair and raises enough.' }
    ] },

    { id: 'choosing-tools', h: 'Choosing between the tools: speed, power and side effects', los: [2, 3], blocks: [
      { p: 'A finance minister who wants to move demand has a full toolbox. The best tool depends on how quickly it can be used, how much of it reaches spending and what else it does. Three comparisons come up again and again.' },
      { list: [
        '**Speed.** Indirect taxes can often be changed almost at once: a duty on fuel can rise at midnight. Direct taxes are harder to change without notice, because payrolls and tax years have to adjust. Capital projects are slowest.',
        '**Power.** Government purchases add to demand crown for crown in the first round. Tax cuts and transfers are weaker, because part is saved. The next sections put numbers on this.',
        '**Expectations.** Direct taxes and benefits cannot be changed overnight, but the announcement alone can move behaviour. A household told that its income tax will fall next year may start spending now.'
      ] },
      { table: { caption: 'The tools side by side', head: ['Tool', 'Main strengths', 'Main weaknesses'], rows: [
        ['Indirect taxes', 'Quick to change; raise revenue at little cost; can discourage harmful goods', 'Tend to be regressive; a rise pushes up prices'],
        ['Direct taxes', 'Can be progressive; act as automatic stabilisers; announcements shape expectations', 'Slow to change; may discourage work, saving and investment'],
        ['Transfers', 'Support the poorest; partly automatic', 'Slow to redesign; politically hard to cut; part is saved'],
        ['Current spending', 'Strong first-round effect', 'Hard to turn on and off'],
        ['Capital spending', 'Strong first-round effect; adds to future capacity', 'Slowest to start; formulating and building take years']
      ] } },
      { worked: { title: 'Worked example: what a fuel duty does', setup: 'Norvale adds a duty of 0.50 crowns a litre. Drivers used 2,000 million litres a year at the old price and cut their use by 10%.',
        steps: [
          'New use: `2,000 × (1 − 0.10) = 1,800` million litres',
          'Revenue: `1,800 × 0.50 = **900**` million crowns, not the 1,000 million that the old use would suggest'
        ],
        answer: 'The duty raises money and cuts driving, but the two aims conflict: the better it discourages the activity, the less it raises.' } },
      { trap: 'If a question asks which tool can take effect most quickly, the usual answer is indirect taxes. If it asks which takes longest, it is capital spending.' },
      { key: 'Indirect taxes are the quickest tool, purchases are the most powerful per crown, and capital spending is the slowest but adds to capacity.' }
    ] },

    { id: 'multiplier', h: 'The fiscal multiplier, round by round', los: [2], blocks: [
      { p: 'The government pays a builder 100. The builder pays some tax, saves a little and spends the rest at a restaurant. The restaurant owner now has more income, pays tax, saves a little and spends the rest. One payment has become many incomes. The total rise in output is larger than the first payment, and the number that links them is the multiplier.' },
      { def: ['Fiscal multiplier', 'The change in equilibrium output (GDP) caused by a change of 1 in government spending. If it is 2.5, an extra 16 of spending raises GDP by 40.'] },
      { p: 'Two habits decide how big it is. The **marginal propensity to consume** (MPC) is the part of each extra crown of disposable income that households spend. The **marginal propensity to save** (MPS) is the part they save, so `MPC + MPS = 1`. The **net tax rate** t is the part of each extra crown of GDP that goes to the government, as higher tax and lower benefits. In Norvale, MPC is 0.8, MPS is 0.2 and t is `0.20 + 0.05 = 0.25`, the figures we used for the recession.' },
      { h3: 'Following the money' },
      { p: 'The government spends an extra 16 on public works. Follow each round. Of the income received, 25% goes to net tax. Of the 75% that is left, 80% is spent and 20% saved. The spending becomes income for someone else, and the next round starts.' },
      { table: { caption: 'An extra 16 of government spending, round by round (billions of crowns)', head: ['Round', 'New income', 'Net tax (25%)', 'Disposable income', 'Spent (80%)', 'Saved (20%)', 'Total rise so far'], rows: [
        ['1', '16.000', '4.000', '12.000', '9.600', '2.400', '16.000'],
        ['2', '9.600', '2.400', '7.200', '5.760', '1.440', '25.600'],
        ['3', '5.760', '1.440', '4.320', '3.456', '0.864', '31.360'],
        ['4', '3.456', '0.864', '2.592', '2.074', '0.518', '34.816'],
        ['5', '2.074', '0.518', '1.555', '1.244', '0.311', '36.890'],
        ['All rounds', '40.000', '10.000', '30.000', '24.000', '6.000', '40.000']
      ] } },
      { p: 'Each round is `0.75 × 0.8 = 0.6` times the one before. The rounds shrink because tax and saving leak out each time. Economists call these **leakages**. The process ends when the leakages add up to the first injection: `10 + 6 = 16`.' },
      { fig: { type: 'line', title: 'GDP builds up towards 40 as the rounds go on', x: 'Round', y: 'Total rise in GDP (billions of crowns)', yMin: 0, series: [{ name: 'Total rise so far', pts: [[1, 16], [2, 25.6], [3, 31.36], [4, 34.816], [5, 36.89]] }, { name: 'Final total', dash: true, pts: [[1, 40], [2, 40], [3, 40], [4, 40], [5, 40]] }], note: 'After five rounds about 92% of the effect has arrived.' } },
      { h3: 'The formula, derived' },
      { p: 'Adding up endless rounds by hand is tiring, so we use algebra. Write `ΔY` for the total rise in GDP and `ΔG` for the extra government spending. Write c for the MPC.' },
      { list: [
        '**Line 1.** The rise in GDP is the extra government spending plus the extra household spending: `ΔY = ΔG + ΔC`.',
        '**Line 2.** Households spend c of the rise in disposable income, which is the rise in GDP less net tax: `ΔC = c × (1 − t) × ΔY`.',
        '**Line 3.** Put line 2 into line 1: `ΔY = ΔG + c × (1 − t) × ΔY`.',
        '**Line 4.** Collect the `ΔY` terms on the left: `ΔY × [1 − c × (1 − t)] = ΔG`.',
        '**Line 5.** Divide both sides by the square bracket. What multiplies `ΔG` is the multiplier.'
      ] },
      { formula: 'Multiplier = 1 ÷ (1 − c × (1 − t))', name: 'Fiscal multiplier', vars: [['c', 'marginal propensity to consume out of disposable income'], ['t', 'net tax rate: the share of extra GDP that goes to the government'], ['1 − t', 'share of extra GDP left as disposable income']], where: 'Total effect on GDP = multiplier × change in government spending.' },
      { worked: { title: 'Worked example: Norvale’s multiplier', setup: 'c is 0.8 and t is 0.25. In the recession, private investment fell by 16. Find the fall in GDP, and the extra government spending that would undo it.',
        steps: [
          'Share of each round that is spent again: `0.8 × (1 − 0.25) = 0.8 × 0.75 = 0.6`',
          'Multiplier: `1 ÷ (1 − 0.6) = 1 ÷ 0.4 = **2.5**`',
          'Fall in GDP from the lost investment: `16 × 2.5 = **40**`, which is the drop from 1,000 to 960 we used earlier',
          'Extra government spending needed to bring back 40 of GDP: `40 ÷ 2.5 = **16**`'
        ],
        answer: 'The multiplier works for any change in independent spending, in both directions. It made the slump bigger than the shock, and it makes the cure smaller than the slump.' } },
      { trap: 'The commonest slip is to forget the tax and use `1 ÷ (1 − 0.8) = 5`. That is right only when t is 0. If the question gives a tax rate, take it off first.' },
      { h3: 'What makes the multiplier larger or smaller' },
      { table: { caption: 'The multiplier for different habits', head: ['MPC (c)', 'Net tax rate (t)', '`c × (1 − t)`', 'Multiplier'], rows: [
        ['0.8', '0', '0.80', '5.00'],
        ['0.8', '0.20', '0.64', '2.78'],
        ['0.8', '0.25', '0.60', '2.50'],
        ['0.8', '0.40', '0.48', '1.92'],
        ['0.9', '0.25', '0.675', '3.08'],
        ['0.6', '0.25', '0.45', '1.82']
      ] } },
      { p: 'People who spend more of each extra crown make the multiplier larger. Higher tax rates make it smaller. This is the automatic stabiliser again, seen from the other side: without its 25% net tax rate, Norvale’s recession would have been `16 × 5 = 80` deep instead of 40.' },
      { p: 'Real multipliers are usually well below the simple formula. Part of the spending goes on imports, which is one more leakage. Interest rates may rise and crowd out investment. Prices may rise if there is little spare capacity. Treat the formula as the upper end of the story, and use it when a question gives you the MPC and the tax rate.' },
      { key: 'The fiscal multiplier is `1 ÷ (1 − c × (1 − t))`: larger when people spend more of their income, smaller when tax, saving or imports leak more away.' }
    ] },

    { id: 'tax-multiplier', h: 'Tax changes and the balanced budget multiplier', los: [2], blocks: [
      { p: 'Give a builder a contract for 16 and the whole 16 is spent on output at once. Give taxpayers a cut of 16 and they first decide how much to keep. With an MPC of 0.8 they save 3.2 and spend 12.8. The same money from the budget starts a smaller chain.' },
      { p: 'After that first step the rounds are the same as before. So take the first-round spending and multiply it by 2.5. This is for a **lump-sum** tax change: a fixed amount that does not depend on income, so t itself is unchanged.' },
      { formula: 'Tax multiplier = −c ÷ (1 − c × (1 − t))', name: 'Lump-sum tax multiplier', vars: [['c', 'marginal propensity to consume'], ['t', 'net tax rate']], where: 'The minus sign says that a tax rise lowers GDP and a tax cut raises it. A change in transfer payments has the same size of effect with a plus sign.' },
      { worked: { title: 'Worked example: public works or a tax cut?', setup: 'Compare 16 of public works with a lump-sum tax cut of 16 in Norvale. Then find the tax cut that would raise GDP by the full 40.',
        steps: [
          'Public works: `16 × 2.5 = 40`',
          'Tax multiplier: `−0.8 ÷ 0.4 = **−2.0**`',
          'Tax cut of 16: `(−16) × (−2.0) = **32**`. The same answer by steps: first-round spending is `16 × 0.8 = 12.8`, and `12.8 × 2.5 = 32`',
          'Tax cut needed for 40: `40 ÷ 2.0 = **20**`'
        ],
        answer: 'Public works do more per crown because all of the first round is spent. To match them, the tax cut has to be a quarter larger.' } },
      { p: 'The choice still depends on more than size. The tax cut can be in people’s pockets sooner, and it lets households choose what to buy. Aim it at poorer households, who spend more of each crown, and the gap to public works narrows.' },
      { h3: 'Spending more and taxing more by the same amount' },
      { p: 'Suppose the government spends 16 more and raises lump-sum taxes by 16 to pay for it. It looks as if the two should cancel. They do not, and we already have the numbers to see why.' },
      { worked: { title: 'Worked example: the balanced budget multiplier', setup: 'Norvale raises government purchases by 16 and lump-sum taxes by 16. Find the change in GDP.',
        steps: [
          'Effect of the spending: `16 × 2.5 = +40`',
          'Effect of the tax: `16 × (−2.0) = −32`',
          'Net effect: `40 − 32 = **+8**`',
          'As a multiplier: `8 ÷ 16 = 2.5 − 2.0 = **0.5**`'
        ],
        answer: 'GDP rises by 8 although the plan adds the same to spending and to taxes. Balanced does not mean neutral.' } },
      { p: 'The reason is in the first round. The government spends all of the 16. The taxpayers would have spent only 12.8 of it and saved 3.2. Moving the money from them to the government puts that extra 3.2 of spending into the economy, and `3.2 × 2.5 = 8`.' },
      { formula: 'Balanced budget multiplier = (1 − c) ÷ (1 − c × (1 − t))', name: 'Balanced budget multiplier', vars: [['1 − c', 'the part of the tax that households would have saved'], ['c', 'marginal propensity to consume'], ['t', 'net tax rate']], where: 'It is the spending multiplier plus the (negative) tax multiplier. For Norvale: `0.2 ÷ 0.4 = 0.5`. With no income-related tax (`t = 0`) it is exactly 1.' },
      { table: { caption: 'Three uses of 16 billion crowns', head: ['Policy', 'Multiplier', 'Change in GDP'], rows: [
        ['Purchases up by 16', '2.5', '+40'],
        ['Lump-sum taxes down by 16, or transfers up by 16', '2.0', '+32'],
        ['Purchases up by 16 and lump-sum taxes up by 16', '0.5', '+8']
      ] } },
      { fig: { type: 'bars', title: 'The same 16 has very different effects on GDP', unit: 'bn', items: [['Purchases up', 40], ['Tax cut or transfers', 32], ['Purchases and taxes both up', 8]] } },
      { trap: 'Raising spending and taxes by equal amounts is **expansionary**, not neutral. Cutting both equally is contractionary.' },
      { key: 'Tax cuts and transfers work through households that save part, so their multiplier is smaller than that of purchases; equal rises in purchases and taxes still raise GDP.' }
    ] },

    { id: 'implementation', h: 'Putting policy into practice: lags and other difficulties', los: [3], blocks: [
      { p: 'You feel ill on Monday, see the doctor on Thursday, start the pills on Friday and feel better a week later. By then you might have recovered anyway. **Discretionary** fiscal policy has the same problem, with quarters in place of days.' },
      { def: ['Recognition lag', 'The time it takes to realise that the economy has changed, because data arrive late and are revised.'] },
      { def: ['Action lag', 'The time between seeing the need and putting the policy into law and into operation: drafting, debating, voting, arranging contracts.'] },
      { def: ['Impact lag', 'The time between the policy starting and its effects showing in output and jobs, as spending passes from hand to hand.'] },
      { fig: { type: 'flow', title: 'Norvale’s three lags add up to six quarters', steps: [['Recession begins', 'Quarter 0'], ['Recognition lag', 'Two quarters until the data are clear'], ['Action lag', 'Two quarters until the law is passed'], ['Impact lag', 'Two quarters until demand rises']] } },
      { p: 'Follow the figures through. If each lag is two quarters, the boost arrives `2 + 2 + 2 = **6**` quarters after the recession began, a year and a half later. Many recessions are over by then. The extra demand then lands on an economy that is already growing, and pushes it into overheating. Policy meant to smooth the cycle ends up making it larger.' },
      { fig: { type: 'line', title: 'A late boost turns a mild boom into a large one', x: 'Quarters since the recession began', y: 'Output relative to potential (%)', xTicks: [0, 2, 4, 6, 8, 10], series: [
        { name: 'No new policy', pts: [[0, 0], [1, -2], [2, -4], [3, -3], [4, -2], [5, -1], [6, 0], [7, 1], [8, 1], [9, 1], [10, 0]] },
        { name: 'Boost arrives late', dash: true, pts: [[0, 0], [1, -2], [2, -4], [3, -3], [4, -2], [5, -1], [6, 1], [7, 3], [8, 3], [9, 2], [10, 0]] }
      ], note: 'Invented path. Without the policy, output would have peaked 1% above potential. The late boost lifts the peak to 3%.' } },
      { p: 'Lags differ by policy. Fiscal policy usually has a long action lag, because laws must pass, but a fairly short impact lag once purchases start. Monetary policy is the other way round: a central bank can act in an afternoon, but interest rates may take a year or more to work through to spending. Automatic stabilisers have no recognition lag and no action lag at all. That is their great advantage.' },
      { h3: 'The other difficulties' },
      { list: [
        '**Uncertain forecasts.** Policy is set for an economy that will exist months from now. Economists do not know exactly where output is heading, nor where potential output lies.',
        '**Private reactions.** Households may save a tax cut because they are worried or because they expect later taxes. Firms may postpone investment, or be crowded out.',
        '**Two problems at once.** If unemployment and inflation are both high, more demand worsens inflation and less demand worsens unemployment. One lever cannot serve both.',
        '**No real slack.** Unemployment may be high because workers lack the skills or live in the wrong place for the vacancies. More demand then raises wages and prices instead of jobs.',
        '**Unknown size.** The multiplier is an estimate. A package may turn out too small or too large.',
        '**Politics.** Spending rises and tax cuts are popular; reversing them is not. Stimulus meant to be temporary often stays, and budgets drift towards deficit.'
      ] },
      { eg: 'Norvale’s leaders see output 40 below potential and order 16 of public works. If the true multiplier is 1.5 and not 2.5, GDP rises by only `16 × 1.5 = 24` and a gap of 16 remains. If meanwhile private investment recovers by itself, the same works push GDP above 1,000 and prices start to climb.' },
      { trap: 'Data that arrive late are the recognition lag. A parliament that argues is the action lag. Building work that takes time to raise spending is the impact lag. The story in the question tells you which one it is.' },
      { key: 'Recognition, action and impact lags can make discretionary policy arrive after it was needed, and uncertainty, private reactions and politics add to the difficulty.' }
    ] },

    { id: 'judging-stance', h: 'Is the policy expansionary or contractionary? The structural balance', los: [3], blocks: [
      { p: 'You hear that the deficit has risen. Is the government stimulating the economy? Not necessarily. In Norvale’s recession the deficit went from 0 to 10 while the government did nothing. The deficit had not pushed the economy; the economy had pushed the deficit.' },
      { p: 'To see the policy itself, remove the effect of the cycle. Ask what the balance would be, with today’s tax rules and spending plans, if output were at its potential.' },
      { def: ['Structural (cyclically adjusted) budget balance', 'The budget balance that current tax and spending rules would produce if the economy were at full employment, that is, at potential GDP.'] },
      { def: ['Cyclical balance', 'The rest of the actual balance: the part created by automatic stabilisers because output is above or below potential.'] },
      { formula: 'Structural balance = Actual balance − t × (GDP − Potential GDP)', name: 'Structural budget balance', vars: [['Actual balance', 'surplus (+) or deficit (−) recorded this year'], ['t', 'net tax rate: how far the balance moves per 1 of GDP'], ['GDP − Potential GDP', 'the output gap, negative in a recession']], where: 'The part `t × (GDP − Potential GDP)` is the cyclical balance.' },
      { worked: { title: 'Worked example: Norvale before and after the public works', setup: 'Potential GDP is 1,000 and t is 0.25. Budget 1 is the normal year, with a balance of 0. Budget 2: recession, no action; GDP is 960 and the actual balance is −10. Budget 3: the government adds 16 of purchases and GDP returns to 1,000. Find the structural balance of budgets 2 and 3.',
        steps: [
          'Budget 2, cyclical part: `0.25 × (960 − 1,000) = −10`',
          'Budget 2, structural balance: `−10 − (−10) = **0**`. Nothing has changed in policy',
          'Budget 3, tax and transfers are back at 300 and 50. Purchases are `226 + 16 = 242`, so the actual balance is `300 − 242 − 50 − 24 = −16`',
          'Budget 3, cyclical part: `0.25 × (1,000 − 1,000) = 0`, so the structural balance is `**−16**`'
        ],
        answer: 'The structural balance moved from 0 to −16, which is 1.6% of potential GDP. That is the true size of the stimulus. The actual deficit rose by only 6, from 10 to 16, because the recovery brought in 10 of net tax.' } },
      { p: 'So the rule is to look at the **change in the structural balance**. If it moves towards deficit, policy is expansionary. If it moves towards surplus, policy is contractionary. The actual balance can mislead in both directions, as two more budgets show.' },
      { worked: { title: 'Worked example: a surplus that hides stimulus, and a deficit that hides austerity', setup: 'Budget 4: a private boom takes GDP to 1,040 while the government raises purchases by 6, from 226 to 232. Budget 5: in the recession, the government panics about the deficit and cuts purchases by 10, to 216; the multiplier takes GDP down a further 25, to 935.',
        steps: [
          'Budget 4: tax is `300 + 40 × 0.20 = 308` and transfers are `50 − 40 × 0.05 = 48`',
          'Budget 4, actual balance: `308 − 232 − 48 − 24 = **+4**`. Cyclical part: `0.25 × 40 = +10`. Structural: `4 − 10 = **−6**`',
          'Budget 5: tax is `300 − 65 × 0.20 = 287` and transfers are `50 + 65 × 0.05 = 53.25`',
          'Budget 5, actual balance: `287 − 216 − 53.25 − 24 = **−6.25**`. Cyclical part: `0.25 × (−65) = −16.25`. Structural: `−6.25 + 16.25 = **+10**`'
        ],
        answer: 'Budget 4 shows a surplus, yet policy is expansionary. Budget 5 shows a deficit, yet policy is contractionary. The cut of 10 improved the actual balance by only 3.75, because the deeper slump cost tax.' } },
      { table: { caption: 'Five budgets for the same country (billions of crowns, potential GDP 1,000)', head: ['Budget', 'GDP', 'Actual balance', 'Cyclical part', 'Structural balance', 'Policy compared with 1'], rows: [
        ['1: normal year', '1,000', '0', '0', '0', 'Starting point'],
        ['2: recession, no action', '960', '−10', '−10', '0', 'Neutral'],
        ['3: recession, works of 16', '1,000', '−16', '0', '−16', 'Expansionary'],
        ['4: boom, purchases up 6', '1,040', '+4', '+10', '−6', 'Expansionary'],
        ['5: recession, purchases cut 10', '935', '−6.25', '−16.25', '+10', 'Contractionary']
      ] } },
      { eg: 'Judging a swimmer by their speed over the river bank is unfair if you ignore the current. The structural balance takes away the current (the cycle) and shows how hard the swimmer (the government) is really working.' },
      { h3: 'Limits of the measure' },
      { list: [
        '**Potential GDP cannot be observed.** It is estimated and revised, sometimes by a lot, so the structural balance is an estimate too.',
        '**Money can flow with delays.** Capital projects approved this year may be paid for over several years.',
        '**Inflation distorts interest costs.** With 3% inflation, the real value of Norvale’s debt falls by `600 × 3% = 18` in a year. Of the 24 of interest paid, only `24 − 18 = 6` is a real cost. The rest makes up for the shrinking value of the debt, so in inflationary times the recorded deficit overstates the real one.',
        '**Equal changes may have unequal effects.** We saw that purchases move demand more than tax cuts of the same size, and the structural balance does not tell them apart.'
      ] },
      { trap: 'A deficit is not proof of expansionary policy, and a rising deficit is not either. If the question says that output fell and no laws changed, the larger deficit is cyclical and policy is neutral.' },
      { key: 'Judge policy by the change in the structural balance: a move towards deficit is expansionary, a move towards surplus is contractionary, whatever the actual balance says.' }
    ] },

    { id: 'with-monetary-policy', h: 'Fiscal policy in the company of monetary policy', los: [0, 3], blocks: [
      { p: 'A government rarely acts alone. The central bank is watching the same economy, and it may help, stay out of the way or push back. The effect of a budget depends on which of these it does.' },
      { p: 'Take Norvale’s 16 of public works. If the central bank keeps interest rates steady, crowding out is small and GDP can rise by something close to 40. If the central bank fears inflation and raises rates, investment falls and much of the boost is lost. If it creates money to buy the government’s bonds, demand rises further, with more risk of inflation.' },
      { table: { caption: 'Four mixes of policy in brief', head: ['Fiscal policy', 'Monetary policy', 'Likely result'], rows: [
        ['Easy', 'Tight', 'Higher interest rates; the government’s share of output grows and private spending is squeezed'],
        ['Tight', 'Easy', 'Lower interest rates; the private sector’s share of output grows'],
        ['Easy', 'Easy', 'Strong rise in demand; inflation if there is little slack'],
        ['Tight', 'Tight', 'Weak demand, with high interest rates and lower output']
      ] } },
      { p: 'This is only a preview. The next chapter, Monetary Policy, explains how a central bank moves rates and works through these combinations. For this chapter, be able to say that the same budget can have a strong or a weak effect, depending on what the central bank does.' },
      { eg: 'Two people steer a rowing boat, one on each oar. If both pull forward, it moves fast. If one pulls forward and the other back, there is plenty of effort but little speed, and the boat turns: private and public spending change places.' },
      { h3: 'Reading a budget announcement: a short routine' },
      { list: [
        '**What changed?** Separate new decisions from automatic movements.',
        '**Which way does the structural balance move?** That gives the direction and the size.',
        '**Which tool?** Purchases have a larger multiplier than tax cuts and transfers; indirect taxes work soonest; capital spending arrives last.',
        '**How much slack is there?** With idle resources, output rises. At full employment, prices and interest rates do.',
        '**What happens to the debt ratio?** Compare the interest rate with the growth rate, and look at the primary balance.',
        '**What will the central bank do?** Its reaction can support the budget or cancel it.'
      ] },
      { trap: 'Easy fiscal with tight monetary policy means **higher** interest rates: the government borrows more while the central bank restricts money. Tight fiscal with easy monetary policy means lower ones.' },
      { key: 'The effect of a budget depends on the central bank’s response: tight money weakens a fiscal boost and raises interest rates, while easy money strengthens it.' }
    ] }
  ],
  recap: [
    'Fiscal policy is the government’s use of taxes and spending; monetary policy is the central bank’s influence over money and credit.',
    'Fiscal policy aims to steady output and prices, to redistribute income and wealth, and to steer resources between sectors.',
    'A deficit is a year’s borrowing; the debt is the total still owed, usually judged as a share of GDP.',
    'Automatic stabilisers widen the deficit in a slump and narrow it in a boom without any new decision.',
    'With a balanced primary budget, the debt ratio rises if the interest rate is above the growth rate and falls if it is below.',
    'Worries about debt: higher future taxes, lost confidence and crowding out. Counter-arguments: domestic holders, useful capital, offsetting saving, idle resources.',
    'Crowding out works through higher interest rates and lower investment; Ricardian equivalence works through higher private saving.',
    'Transfers are not part of government purchases in GDP; current and capital spending are.',
    'Good taxes are simple, efficient, fair (horizontally and vertically) and raise enough revenue.',
    'Indirect taxes are the quickest tool to change and capital spending is the slowest.',
    'The fiscal multiplier is larger when the MPC is high and smaller when the tax rate is high.',
    'Tax cuts and transfers have a smaller multiplier than purchases, and equal rises in purchases and taxes still raise GDP.',
    'Recognition, action and impact lags can make discretionary policy arrive too late and enlarge the cycle.',
    'Judge the stance by the change in the structural (cyclically adjusted) balance, not by the actual deficit.'
  ],
  formulas: [
    ['Aggregate demand', 'AD = C + I + G + (X − M)'],
    ['Budget balance', 'Budget balance = T − G − B − Interest'],
    ['Primary balance', 'Primary balance = T − G − B'],
    ['Debt ratio', 'Debt ratio = Government debt ÷ GDP'],
    ['Debt ratio next year', 'd₁ = d₀ × (1 + i) ÷ (1 + g) + p₁'],
    ['Primary surplus that holds the debt ratio steady', 's = d₀ × (i − g) ÷ (1 + g)'],
    ['Average tax rate', 'Average tax rate = Total tax ÷ Income'],
    ['Fiscal multiplier', 'Multiplier = 1 ÷ (1 − c × (1 − t))'],
    ['Lump-sum tax multiplier', 'Tax multiplier = −c ÷ (1 − c × (1 − t))'],
    ['Balanced budget multiplier', 'Balanced budget multiplier = (1 − c) ÷ (1 − c × (1 − t))'],
    ['Structural budget balance', 'Structural balance = Actual balance − t × (GDP − Potential GDP)']
  ],
  glossary: [
    ['Fiscal policy', 'Government decisions about taxes and spending, used to influence the economy.'],
    ['Monetary policy', 'Central bank actions that influence the quantity and price of money and credit.'],
    ['Aggregate demand', 'Total planned spending on a country’s output by households, firms, government and foreigners.'],
    ['Potential GDP', 'The output an economy can sustain at full employment without rising inflation.'],
    ['Budget deficit', 'The amount by which government spending exceeds revenue in a year.'],
    ['Primary balance', 'The budget balance before interest on government debt.'],
    ['National debt', 'The total government borrowing that has not been repaid.'],
    ['Automatic stabiliser', 'A tax or benefit that softens the business cycle without any new decision.'],
    ['Discretionary fiscal policy', 'A deliberate change in taxes or spending to influence the economy.'],
    ['Crowding out', 'A fall in private investment because government borrowing raises interest rates.'],
    ['Ricardian equivalence', 'The idea that households save an amount equal to a rise in government borrowing, so that borrowing has the same effect as taxing.'],
    ['Transfer payment', 'A benefit paid without anything supplied in return; not part of government purchases.'],
    ['Capital expenditure', 'Government spending on long-lived assets such as roads, schools and hospitals.'],
    ['Direct tax', 'A tax on income, wealth or profits.'],
    ['Indirect tax', 'A tax on spending on goods and services.'],
    ['Progressive tax', 'A tax that takes a larger share of a higher income.'],
    ['Horizontal equity', 'People in the same position pay the same tax.'],
    ['Vertical equity', 'People who are better off pay more tax.'],
    ['Marginal propensity to consume', 'The share of an extra unit of disposable income that households spend.'],
    ['Fiscal multiplier', 'The change in GDP for each unit of change in government spending.'],
    ['Balanced budget multiplier', 'The change in GDP for each unit by which spending and taxes both rise.'],
    ['Recognition lag', 'The time before policymakers realise that the economy has changed.'],
    ['Action lag', 'The time needed to decide on a policy and put it into operation.'],
    ['Impact lag', 'The time before a policy affects output and jobs.'],
    ['Structural budget balance', 'The balance that today’s rules would give if output were at its potential.']
  ],
  checks: [
    ['300-186-40-50-24', '0'], ['186+40', '226'], ['300-226-50', '24'], ['600*0.04', '24'],
    ['1000-16/(1-0.8*0.75)', '960'], ['100+0.2*960', '292'], ['50+0.05*(1000-960)', '52'], ['(100+0.2*960)-226-(50+0.05*40)-24', '−10'], ['10/960*100', '1.04'], ['40*0.75', '30'],
    ['600/1000*100', '60'], ['600*1.04', '624'], ['60*1.04/1.05', '59.43'], ['60*1.04/1.02', '61.18'], ['60*1.04/1.07', '58.32'], ['1.04/1.02', '1.019608'],
    ['60*Math.pow(1.04/1.05,2)', '58.86'], ['60*Math.pow(1.04/1.05,3)', '58.30'], ['60*Math.pow(1.04/1.05,4)', '57.75'], ['60*Math.pow(1.04/1.05,5)', '57.20'],
    ['60*Math.pow(1.04/1.02,2)', '62.38'], ['60*Math.pow(1.04/1.02,3)', '63.60'], ['60*Math.pow(1.04/1.02,4)', '64.85'], ['60*Math.pow(1.04/1.02,5)', '66.12'],
    ['60*1.04/1.02+2', '63.18'],
    ['(()=>{const q=1.04/1.02;return 60*q**2+2*(q**2-1)/(q-1)})()', '66.42'], ['(()=>{const q=1.04/1.02;return 60*q**3+2*(q**3-1)/(q-1)})()', '69.72'], ['(()=>{const q=1.04/1.02;return 60*q**4+2*(q**4-1)/(q-1)})()', '73.08'], ['(()=>{const q=1.04/1.02;return 60*q**5+2*(q**5-1)/(q-1)})()', '76.52'],
    ['(1.04/1.02-1)*100', '1.9608'], ['60*0.02/1.02', '1.18'], ['600*1.04-0.6*0.02/1.02*1020', '612'], ['1020*0.6', '612'],
    ['12/0.4', '30'], ['16*1.04', '16.64'], ['24/1000*100', '2.4'], ['600*0.07', '42'], ['42/1000*100', '4.2'],
    ['(30000-20000)*0.2/30000*100', '6.67'], ['30000*0.2+20000*0.4', '14,000'], ['14000/70000*100', '20.0'], ['20000*0.1', '2,000'], ['50000*0.1/100000*100', '5'], ['2000*0.9*0.5', '900'],
    ['16*0.6', '9.600'], ['16*0.6**2', '5.760'], ['16*0.6**3', '3.456'], ['16*0.6**4', '2.074'], ['16*0.6**5', '1.244'], ['16*0.6**3*0.25', '0.864'], ['16*0.6**3*0.75', '2.592'], ['16*0.6**3*0.75*0.2', '0.518'], ['16*0.6**4*0.75', '1.555'], ['16*0.6**4*0.75*0.2', '0.311'],
    ['40*(1-0.6**2)', '25.600'], ['40*(1-0.6**3)', '31.360'], ['40*(1-0.6**4)', '34.816'], ['40*(1-0.6**5)', '36.890'], ['(1-0.6**5)*100', '92'], ['40*0.25', '10.000'], ['40*0.75*0.2', '6.000'], ['40*0.75*0.8', '24.000'],
    ['1/(1-0.8*0.75)', '2.5'], ['1/(1-0.8)', '5'], ['1/(1-0.64)', '2.78'], ['1/(1-0.48)', '1.92'], ['1/(1-0.675)', '3.08'], ['1/(1-0.45)', '1.82'], ['16/(1-0.8)', '80'],
    ['-0.8/(1-0.8*0.75)', '−2.0'], ['16*0.8', '12.8'], ['16*0.8/0.4', '32'], ['40/2', '20'], ['16*0.2/0.4', '8'], ['0.2/0.4', '0.5'], ['16*1.5', '24'],
    ['300-242-50-24', '−16'], ['(100+0.2*1040)-232-(50-0.05*40)-24', '4'], ['4-0.25*40', '−6'], ['1000-(16+10)*2.5', '935'], ['300-65*0.2', '287'], ['50+65*0.05', '53.25'], ['287-216-53.25-24', '−6.25'], ['0.25*(935-1000)', '−16.25'], ['-6.25+16.25', '10'], ['-6.25+10', '3.75'],
    ['600*0.03', '18'], ['24-600*0.03', '6']
  ]
});
