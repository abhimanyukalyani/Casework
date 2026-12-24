/* Level II Economics, Learning Module 2: Economic Growth.
   Original teaching text written for this site. */
LESSON('r2-econ-02', {
  minutes: 120,
  why: 'Company profits, tax revenues, real interest rates and living standards all rest on how fast an economy can grow over decades. This chapter teaches you to take a growth rate apart, forecast it from capital, labour and technology, and judge whether it can last. You then use the forecast the way an investor does: to set expectations for share prices, bond yields and credit quality, and to decide whether a poorer country is likely to catch up with a richer one.',
  before: ['r1-econ-02', 'r1-econ-06'],
  outcomes: [
    'Compare the factors that help and hold back economic growth in developed and developing economies',
    'Describe how the long-run rate of share price appreciation relates to the sustainable growth rate of the economy',
    'Explain why potential GDP and its growth rate matter to equity investors and to fixed income investors',
    'Contrast capital deepening with technological progress and explain what each does to labour productivity and to growth',
    'Forecast potential GDP growth using growth accounting relationships',
    'Explain how natural resources affect growth and evaluate the claim that limited resources must limit growth',
    'Explain how demographics, immigration and labour force participation affect the rate and sustainability of growth',
    'Explain how investment in physical capital, human capital and technology affects growth',
    'Compare the classical, neoclassical and endogenous theories of growth',
    'Explain and evaluate the convergence hypotheses',
    'Describe the economic case for government incentives to private investment in technology and knowledge',
    'Describe the expected effects of removing trade barriers on capital investment and profits, employment and wages, and growth'
  ],
  sections: [
    { id: 'what-growth-is', h: 'What growth is and why small differences matter', los: [0], blocks: [
      { p: '**Economic growth** is the increase over time in the quantity of goods and services an economy produces. We measure it with **real GDP**, which strips out price changes. If output is the same but prices rise 5%, nominal GDP rises 5% and real GDP does not move at all. Nobody has more to consume.' },
      { p: 'Two versions of the number answer two different questions. The growth of total real GDP tells you how fast the whole market is expanding, which matters for company sales and tax revenue. The growth of **real GDP per capita** (GDP divided by population) tells you how fast the average person’s standard of living is improving.' },
      { formula: 'Growth of GDP per capita = (1 + g_Y) ÷ (1 + g_N) − 1', name: 'Per capita growth', vars: [['g_Y', 'growth rate of real GDP'], ['g_N', 'growth rate of the population']], where: 'For small rates this is close to `g_Y − g_N`. The exam usually accepts the simple subtraction.' },
      { p: 'We follow two invented countries all the way through. **Ostvale** is a rich, developed economy with slow population growth. **Merantia** is a developing economy that is investing heavily. Here are their current facts. Later sections explain where each growth rate comes from.' },
      { table: { caption: 'The two running economies', head: ['', 'Ostvale (developed)', 'Merantia (developing)'], rows: [
        ['Real GDP growth', '2.03%', '5.02%'],
        ['Population growth', '0.2%', '1.0%'],
        ['Real GDP per capita (common prices)', '$48,000', '$9,600'],
        ['Share of income saved and invested', '22%', '29%']
      ] } },
      { worked: { title: 'Worked example: per capita growth in both countries', setup: 'Use the GDP and population growth rates in the table.',
        steps: [
          'Ostvale: `1.0203 ÷ 1.002 − 1 = **1.83%**`',
          'Merantia: `1.0502 ÷ 1.01 − 1 = **3.98%**`',
          'The quick version gives almost the same: `2.03% − 0.2% = 1.83%` and `5.02% − 1.0% = 4.02%`'
        ],
        answer: 'Total output grows by 2.99 points more in Merantia, but the gap for the average person is smaller, because Merantia’s output is shared among a faster growing population.' } },
      { h3: 'Growth compounds' },
      { p: 'A difference of one or two points a year sounds trivial. Over a working lifetime it separates rich countries from poor ones, because each year’s growth is earned on top of all the growth before it. Take four economies that all start with income of $10,000 per person and let each grow at its own steady rate for 50 years.' },
      { fig: { type: 'bars', title: 'Income per person after 50 years, starting from $10,000', unit: '$', items: [['Growing 1% a year', 16446], ['Growing 2% a year', 26916], ['Growing 4% a year', 71067], ['Growing 7% a year', 294570]], note: 'Doubling the growth rate far more than doubles the gain.' } },
      { tip: 'The **rule of 70**: years to double is about 70 divided by the growth rate in percent. At 2% it takes `70 ÷ 2 = 35` years. At 4% it takes `70 ÷ 4 = 17.5` years.' },
      { h3: 'Comparing countries fairly: purchasing power parity' },
      { p: 'To compare living standards you must put incomes into one currency, and the choice of exchange rate matters a great deal. Market exchange rates mostly reflect traded goods and capital flows. Haircuts, rents and bus rides are not traded, and they are usually much cheaper in poorer countries. So market rates tend to understate what people in a developing country can really buy.' },
      { p: 'Economists use **purchasing power parity (PPP)** exchange rates instead, which are the rates at which the same basket of goods costs the same in both countries.' },
      { worked: { title: 'Worked example: market rate against PPP rate', setup: 'Average income in Merantia is 240,000 crowns. The market exchange rate is 50 crowns to the dollar. A basket costing $1 in Ostvale’s prices costs 25 crowns in Merantia.',
        steps: [
          'At the market rate: `240,000 ÷ 50 = $4,800`',
          'At the PPP rate: `240,000 ÷ 25 = **$9,600**`',
          'Relative to Ostvale at PPP: `9,600 ÷ 48,000 = 20%`'
        ],
        answer: 'Merantia’s income per person is one fifth of Ostvale’s in real purchasing power. The market rate would have made it look like one tenth.' } },
      { trap: 'A question may give total GDP growth and ask about living standards. Subtract population growth first. A country with 3% GDP growth and 3% population growth has no improvement in income per person.' },
      { key: 'Real GDP growth measures how the economy expands; real GDP per capita, compared across countries at PPP, measures living standards, and small lasting differences compound into huge ones.' }
    ] },

    { id: 'help-and-hinder', h: 'Developed and developing economies: what helps and what holds back', los: [0], blocks: [
      { p: 'Economies are often sorted into developed, emerging and developing groups. The line is drawn mainly on income per person, but the groups also differ in how they grow. Developed economies have a large stock of capital, skilled workers and strong institutions, so they grow steadily and slowly. Developing economies have less of each. That means they can grow very fast, yet many do not.' },
      { p: 'The history of the last seventy years contains both outcomes. Several East Asian economies went from poor to rich within two generations. Other countries that started at a similar level barely moved. The difference is not explained by one cause. The list below is what separates them, and it is the list the exam expects you to apply to a short country description.' },
      { h3: 'Factor 1: saving and investment' },
      { p: 'Growth needs capital: machines, roads, power stations, software. Capital comes from investment, and investment is paid for by saving, either at home or borrowed from abroad. Countries that invest a higher share of GDP tend to grow faster and to have higher income per person.' },
      { fig: { type: 'flow', title: 'The low-income trap', steps: [['Low income', 'Most income goes on food and shelter'], ['Low saving', 'Little is left to put aside'], ['Low investment', 'Workers have few tools and poor roads'], ['Slow growth', 'Income stays low and the circle repeats']], note: 'Foreign investment, foreign borrowing or aid can break the circle by paying for capital that domestic saving cannot.' } },
      { h3: 'Factor 2: financial markets and intermediaries' },
      { p: 'Saving helps only if it reaches good projects. Banks and capital markets do three jobs. They channel savings to the uses with the best risk-adjusted return. They create instruments that let savers spread risk and get their money back when they need it. And they pool small savings so that very large projects can be funded.' },
      { p: 'A better financial system therefore raises growth even if the saving rate does not change. There is a limit: a financial sector that lowers credit standards and piles up leverage can create a boom followed by a crisis, which is bad for growth.' },
      { h3: 'Factor 3: political stability, the rule of law and property rights' },
      { p: 'Nobody builds a factory that may be seized, or invents a product that may be copied freely the next day. **Property rights** are the legal protection of what people own, including ideas (patents, copyrights). Clear rights, honest courts and stable government encourage saving, investment and innovation. War, corruption and sudden changes in the rules do the opposite, because they add risk to every long-term decision.' },
      { h3: 'Factor 4: education and health' },
      { p: 'Healthy, educated workers produce more and can use new technology. The right kind of education depends on where the country is. A developing economy that mostly adopts technology invented elsewhere gains most from good primary and secondary schooling. A developed economy that must invent its own technology gains most from university education and research skills.' },
      { h3: 'Factor 5: tax and regulation' },
      { p: 'Heavy regulation, slow licensing and high costs to start or close a business keep out new firms, and new firms are a main source of productivity growth. Limited, sensible regulation helps entrepreneurs. Tax systems matter in a similar way: they change the reward for work, saving and risk-taking.' },
      { h3: 'Factor 6: free trade and capital flows' },
      { p: 'Openness gives a country cheaper goods, bigger markets to sell to, new technology and foreign capital. Foreign capital comes in two forms. **Foreign direct investment (FDI)** is when a foreign company builds or buys an operation. **Portfolio investment** is when foreigners buy shares and bonds. Either one lets a country invest more than it saves.' },
      { eg: 'A small town with one bank, one bad road and one closed factory needs all the pieces at once. A new road alone does not help if nobody can borrow to open a shop. That is why growth reforms work best as a package, and why a single favourable fact in an exam vignette does not settle the matter.' },
      { table: { caption: 'Reading a country description', head: ['Factor', 'Favours growth', 'Limits growth'], rows: [
        ['Saving and investment', 'High, or topped up by FDI', 'Low, and closed to foreign capital'],
        ['Financial system', 'Deep markets, sound banks', 'Few lenders, credit by connection'],
        ['Institutions', 'Secure property rights, fair courts', 'Corruption, conflict, seizure of assets'],
        ['Education and health', 'Broad schooling, good public health', 'Low literacy, disease, skilled workers leave'],
        ['Regulation and tax', 'Easy to start and close firms', 'Slow licences, protected incumbents'],
        ['Trade and capital', 'Open to goods, capital and ideas', 'High tariffs, capital controls']
      ] } },
      { trap: 'Do not say that developing economies always grow faster. Low capital gives them the *room* to grow faster. Whether they do depends on the factors above. The section on convergence turns this into a precise statement.' },
      { key: 'Saving and investment, finance, secure institutions, education and health, sensible tax and regulation, and openness favour growth; developing economies are usually held back by gaps in several of them at once.' }
    ] },

    { id: 'equity-investors', h: 'Why growth matters to equity investors', los: [1, 2], blocks: [
      { p: '**Potential GDP** is the largest output an economy can sustain without pushing inflation up. It is a speed limit set by the supply of capital, labour and technology. Actual GDP can run above or below it for a while, but over long periods it follows it. For an investor with a long horizon, the growth rate of potential GDP is the anchor for everything that depends on national income, company profits included.' },
      { h3: 'Splitting the value of the stock market into three pieces' },
      { p: 'Take the total value of all shares, P. Multiply and divide by GDP and by total earnings E. Nothing changes, but the result is three pieces we can reason about one at a time.' },
      { formula: 'P = GDP × (E ÷ GDP) × (P ÷ E)', name: 'The stock market as a claim on GDP', vars: [['P', 'aggregate value of shares'], ['E', 'aggregate company earnings'], ['E ÷ GDP', 'the share of national income that goes to profits'], ['P ÷ E', 'the price-to-earnings multiple']] },
      { p: 'When three things are multiplied, their growth rates add (exactly for continuously compounded rates, closely for small annual rates). That gives the version to remember.' },
      { formula: '%ΔP ≈ %ΔGDP + %Δ(E ÷ GDP) + %Δ(P ÷ E)', name: 'Sources of share price growth', vars: [['%ΔP', 'growth rate of aggregate share value'], ['%ΔGDP', 'growth rate of GDP (nominal, if P is nominal)'], ['%Δ(E ÷ GDP)', 'growth of the profit share'], ['%Δ(P ÷ E)', 'growth of the multiple']], where: 'Match real with real or nominal with nominal: nominal share prices go with nominal GDP.' },
      { worked: { title: 'Worked example: a strong decade in Ostvale', setup: 'Over ten years nominal GDP grew 4% a year. The profit share rose from 8% to 10% of GDP. The market multiple rose from 15 to 18.',
        steps: [
          'Annual growth of the profit share: `(10 ÷ 8)^(1/10) − 1 = 2.26%`',
          'Annual growth of the multiple: `(18 ÷ 15)^(1/10) − 1 = 1.84%`',
          'Add the three: `4.00% + 2.26% + 1.84% = 8.10%`',
          'The exact compound rate: `(1.04^10 × 1.25 × 1.20)^(1/10) − 1 = **8.30%**`'
        ],
        answer: 'Share values grew at about twice the pace of the economy. Half of that growth came from two ratios that were rising, not from the economy itself.' } },
      { fig: { type: 'bars', title: 'Where the decade’s share price growth came from', unit: '%', dp: 2, items: [['Nominal GDP growth', 4, 'can go on'], ['Rising profit share', 2.26, 'cannot go on for ever'], ['Rising multiple', 1.84, 'cannot go on for ever']] } },
      { h3: 'Why only GDP growth lasts' },
      { p: 'The profit share cannot rise for ever. If it did, profits would swallow all national income and wages would fall to nothing; long before that, workers, voters and competitors would react. It also cannot fall for ever, because firms with no profit stop investing. So the ratio moves in cycles around a fairly stable level.' },
      { p: 'The multiple is bounded too. Investors will not pay an endlessly rising price for one unit of earnings unless they accept an endlessly falling return. So over a very long horizon both ratio terms average out near zero, and share value grows at the rate of GDP.' },
      { worked: { title: 'Worked example: the same ratio changes over 75 years', setup: 'Let the profit share go from 8% to 10% and the multiple from 15 to 18, but over 75 years instead of 10. Nominal GDP again grows 4% a year.',
        steps: [
          'Profit share: `(10 ÷ 8)^(1/75) − 1 = 0.30%` a year',
          'Multiple: `(18 ÷ 15)^(1/75) − 1 = 0.24%` a year',
          'Total: `4.00% + 0.30% + 0.24% = **4.54%**` a year'
        ],
        answer: 'The same ratio changes now add only about half a point. The longer the horizon, the more GDP growth dominates. This is why potential GDP growth is the right anchor for long-run price appreciation.' } },
      { h3: 'From the whole market to one share: dilution' },
      { p: 'GDP growth is shared by every business in the economy, but you own today’s listed shares. Two things drive a wedge between growth of GDP and growth of earnings **per share**. Listed companies issue new shares (or buy them back). And part of the economy’s growth goes to new and private firms that are not in the index at all, an effect often called **relative dynamism**.' },
      { formula: 'E(R) = dy + Δ(P ÷ E) + i + g − ΔS', name: 'Expected equity return built from growth', vars: [['dy', 'dividend yield'], ['Δ(P ÷ E)', 'expected repricing, zero in the long run'], ['i', 'expected inflation'], ['g', 'real GDP growth'], ['ΔS', 'dilution: net share issuance plus relative dynamism']], where: 'Net buybacks make `ΔS` smaller. Growth captured by unlisted firms makes it larger.' },
      { table: { caption: 'Same formula, two countries', head: ['Component', 'Ostvale', 'Merantia'], rows: [
        ['Dividend yield', '2.50%', '2.00%'],
        ['Repricing', '0.00%', '0.00%'],
        ['Inflation', '2.00%', '4.00%'],
        ['Real GDP growth', '2.03%', '5.02%'],
        ['Dilution', '−1.00%', '−4.00%'],
        ['Expected return', '5.53%', '7.02%'],
        ['Less inflation: real return', '3.53%', '3.02%']
      ] } },
      { p: 'Look at the bottom line. Merantia’s economy grows almost 3 points faster, yet its shares are expected to earn a *lower* real return. Its listed firms keep issuing shares, and much of the growth happens in new businesses that index investors do not own. This is why fast growing countries have not reliably delivered better share returns.' },
      { h3: 'Growth and the multiple' },
      { p: 'Growth also enters valuation directly. With a constant growth model, a fair multiple is the payout ratio divided by required return less growth. If analysts cut their estimate of potential growth, the fair multiple falls even if this year’s profit is unchanged.' },
      { worked: { title: 'Worked example: a lower speed limit', setup: 'Payout ratio 50%, required return 8%, long-run nominal growth 4%. Growth is then revised down to 3.5% with everything else the same.',
        steps: [
          'Before: `0.50 ÷ (0.08 − 0.04) = **12.50**`',
          'After: `0.50 ÷ (0.08 − 0.035) = **11.11**`',
          'Change: `11.11 ÷ 12.50 − 1 = −11.1%`'
        ],
        answer: 'A cut of half a point in long-run growth takes about 11% off fair value. In practice lower growth also tends to lower real interest rates, which offsets part of the fall.' } },
      { trap: 'If a question says shares have outpaced GDP for a decade and asks whether that can continue, the answer is no in the long run: it needed a rising profit share or a rising multiple, and both are bounded.' },
      { key: 'Share price growth is GDP growth plus growth of the profit share plus growth of the multiple; the last two cannot trend for ever, so potential GDP growth sets the long-run rate, less any dilution for the owner of today’s shares.' }
    ] },

    { id: 'fixed-income-investors', h: 'Why growth matters to fixed income investors', los: [2], blocks: [
      { p: 'A bond investor does not share in growth, but growth still moves everything the bond investor cares about: the level of real interest rates, the outlook for inflation and central bank policy, and the ability of borrowers to repay.' },
      { h3: 'Link 1: potential growth and real interest rates' },
      { p: 'A real interest rate is the reward for giving up consumption today. If an economy is growing quickly, people expect to be richer later. They would rather borrow against that future income than save, so it takes a higher real rate to persuade them to save enough. On the other side, fast growth goes with plenty of profitable projects, so firms want to borrow more. Both push the real rate up.' },
      { p: 'So, other things equal, **higher potential growth means higher real interest rates and higher expected real returns on assets generally**. A bond’s nominal yield adds expected inflation on top. When economists lower their estimates of potential growth in ageing economies, falling real yields are the natural counterpart.' },
      { eg: 'A medical student who expects a good salary in six years is happy to borrow now and hard to persuade to save. A person near retirement is the reverse. A fast growing economy behaves like the student: many borrowers, few savers, and so a higher price for money.' },
      { h3: 'Link 2: the output gap, inflation and policy' },
      { def: ['Output gap', 'Actual GDP less potential GDP, as a percentage of potential GDP. A positive gap means the economy is running above its sustainable level; a negative gap means there is slack.'] },
      { formula: 'Output gap = (Y_actual − Y_potential) ÷ Y_potential', name: 'Output gap', vars: [['Y_actual', 'actual real GDP'], ['Y_potential', 'potential real GDP']] },
      { worked: { title: 'Worked example: Ostvale’s output gap', setup: 'Actual real GDP is 1,034.2 billion. Potential real GDP is 1,024.0 billion.',
        steps: [
          'Difference: `1,034.2 − 1,024.0 = 10.2`',
          'Divide by potential: `10.2 ÷ 1,024.0 = **1.0%**`'
        ],
        answer: 'The economy is 1.0% above its sustainable level. Labour and capacity are stretched, so inflation is likely to rise and the central bank is likely to tighten policy.' } },
      { p: 'A positive gap points towards higher inflation, higher short-term rates and falling bond prices. A negative gap points towards lower inflation, easier policy and rising bond prices. The estimate of potential GDP does the work here. If the central bank thinks potential is 1,024 and it is really 1,040, it sees a positive gap where there is slack, and it will tighten when it should not.' },
      { h3: 'Link 3: credit quality' },
      { p: 'A faster growing economy makes debts easier to carry. Company revenue and household income rise, so defaults fall. For governments the effect is direct: tax receipts grow with GDP, and the debt is measured against a larger economy. Rating agencies look at potential growth for that reason.' },
      { formula: 'd_1 = d_0 × (1 + r) ÷ (1 + g) + pd', name: 'How a government debt ratio moves', vars: [['d_0, d_1', 'debt as a share of GDP this year and next'], ['r', 'nominal interest rate on the debt'], ['g', 'nominal GDP growth'], ['pd', 'primary deficit as a share of GDP (the deficit before interest)']], where: 'Debt grows with interest, GDP grows with g, and new borrowing is added on top.' },
      { worked: { title: 'Worked example: one point of growth and the debt ratio', setup: 'Debt is 90% of GDP, the interest rate on it is 3.5%, and the primary deficit is 1% of GDP. Compare nominal growth of 4% with nominal growth of 3%.',
        steps: [
          'Growth of 4%: `90 × 1.035 ÷ 1.04 + 1 = 89.57 + 1 = **90.57%**`',
          'Growth of 3%: `90 × 1.035 ÷ 1.03 + 1 = 90.44 + 1 = **91.44%**`',
          'Difference after one year: `91.44 − 90.57 = 0.87` points of GDP'
        ],
        answer: 'With growth above the interest rate, the old debt shrinks relative to GDP on its own. With growth below it, the ratio climbs even before new borrowing. Repeated each year, that is the difference between a stable credit and a deteriorating one.' } },
      { p: 'Potential GDP also helps to judge budgets. In a recession tax receipts fall and benefit payments rise, so the deficit widens by itself. Economists therefore estimate a **structural (cyclically adjusted) deficit**: what the deficit would be if GDP were at potential. A large structural deficit is a lasting problem. A large deficit caused by a negative output gap should fade as the economy recovers.' },
      { trap: 'Higher growth is good for the credit side of a bond (narrower spreads) but tends to raise the real yield side (lower prices). A question about a default-free government bond and one about a risky corporate bond can have opposite answers.' },
      { key: 'Higher potential growth means higher real rates and better credit quality; actual GDP compared with potential GDP signals inflation pressure and the direction of monetary policy.' }
    ] },

    { id: 'production-function', h: 'The production function: how inputs become output', los: [3, 4], blocks: [
      { p: 'To forecast growth we need a model of where output comes from. A **production function** is a recipe: it says how much output an economy gets from given amounts of capital and labour, at a given level of technology.' },
      { formula: 'Y = A × F(K, L)', name: 'The general production function', vars: [['Y', 'real output (GDP)'], ['K', 'capital: machines, buildings, infrastructure, software'], ['L', 'labour: workers or total hours'], ['A', 'total factor productivity, a scale factor for technology and efficiency']] },
      { p: '**Total factor productivity (TFP)** is the part people find slippery. It is not a thing you can count. It captures everything that lets the *same* capital and labour produce *more*: better methods, better management, new inventions, better use of resources. If A rises 1%, output rises 1% with no extra machine and no extra worker.' },
      { p: 'The specific recipe used throughout growth analysis, and on the exam, is the **Cobb-Douglas production function**.' },
      { formula: 'Y = A × K^α × L^(1−α)', name: 'The Cobb-Douglas production function', vars: [['α', 'the weight on capital, between 0 and 1; also capital’s share of income'], ['1 − α', 'the weight on labour; also labour’s share of income']] },
      { h3: 'What the exponents mean' },
      { p: 'The exponent is a sensitivity. A 1% rise in capital raises output by about α per cent; a 1% rise in labour raises it by about `1 − α` per cent. If markets are competitive, each input is paid what it adds, and then α is also the share of national income paid to capital (profits, interest, rent), with the rest paid to labour.' },
      { p: 'That second fact is very useful, because income shares can be read from the national accounts. In Ostvale GDP is 1,024 billion and total pay to employees is 717 billion, so labour’s share is `717 ÷ 1,024 = 0.70` and α is 0.30. In many developed economies α is close to 0.3. In Merantia we use 0.40.' },
      { h3: 'Property 1: constant returns to scale' },
      { p: 'If you double every input, output doubles. Build a second identical country beside the first, and you have twice the output. In the formula this works because the exponents add to one.' },
      { worked: { title: 'Worked example: Ostvale’s output, then everything doubled', setup: '`A = 18.5`, `K = 3,000` (billion), `L = 10` (million workers), `α = 0.30`.',
        steps: [
          'Capital term: `3,000^0.30 = 11.0443`',
          'Labour term: `10^0.70 = 5.0119`',
          'Output: `18.5 × 11.0443 × 5.0119 = **1,024.0**` billion',
          'Double both inputs: `18.5 × 6,000^0.30 × 20^0.70 = **2,048.0**` billion'
        ],
        answer: 'Twice the inputs give exactly twice the output: constant returns to scale.' } },
      { h3: 'Property 2: diminishing marginal productivity' },
      { p: 'Now hold labour still and add only capital. The first computer transforms an office worker’s output. The second helps a bit. The fifth gathers dust. Each extra unit of one input, with the other fixed, adds less than the one before. This is **diminishing marginal productivity**, and it follows from α being less than 1.' },
      { worked: { title: 'Worked example: 10% more of one input at a time', setup: 'Start from output of 1,024.0 billion.',
        steps: [
          '10% more capital only: `1.10^0.30 = 1.0290`, so output rises **2.90%** to 1,053.7 billion',
          '10% more labour only: `1.10^0.70 = 1.0690`, so output rises **6.90%** to 1,094.7 billion',
          '10% more of both: `1.0290 × 1.0690 = 1.10`, so output rises exactly 10%'
        ],
        answer: 'The simple rule (α times the percentage change) gives 3% and 7%, which is very close. Notice that labour counts for more than twice as much as capital.' } },
      { h3: 'The marginal product of capital' },
      { formula: 'MPK = ΔY ÷ ΔK = α × Y ÷ K', name: 'Marginal product of capital', vars: [['MPK', 'extra output from one more unit of capital'], ['Y ÷ K', 'output per unit of capital']], where: 'In a competitive economy firms invest until MPK equals the rental price of capital, r, so `r × K ÷ Y = α`: capital’s share of income.' },
      { p: 'For Ostvale `MPK = 0.30 × 1,024 ÷ 3,000 = 0.1024`: one more unit of capital adds about 0.10 of output a year. The formula shows what drives it. MPK falls when capital grows faster than output, because `Y ÷ K` falls. Hold on to this; it is the engine of the neoclassical theory later.' },
      { trap: 'Constant returns to scale and diminishing marginal productivity do not contradict each other. The first changes *all* inputs together. The second changes *one* and holds the other fixed.' },
      { key: 'In `Y = A × K^α × L^(1−α)`, all inputs together have constant returns, each alone has diminishing returns, α is capital’s share of income, and A lifts output from the same inputs.' }
    ] },

    { id: 'deepening-vs-technology', h: 'Output per worker: capital deepening or better technology', los: [3], blocks: [
      { p: 'Living standards depend on output per worker, not on total output. Divide the Cobb-Douglas function by L. Because returns to scale are constant, the labour term disappears and only capital *per worker* is left.' },
      { formula: 'y = Y ÷ L = A × (K ÷ L)^α = A × k^α', name: 'Output per worker (labour productivity)', vars: [['y', 'output per worker'], ['k', 'capital per worker, `K ÷ L`']] },
      { p: 'There are only two ways to raise output per worker. Give each worker more capital, or raise A. The two look similar in one year’s growth figure, but they behave very differently over time.' },
      { def: ['Capital deepening', 'An increase in the capital-to-labour ratio, k. It happens when capital grows faster than labour. It is a movement *along* the production function.'] },
      { def: ['Technological progress', 'An increase in total factor productivity, A. Output rises at every level of k. It is an upward *shift* of the whole production function.'] },
      { p: 'Here are Ostvale’s numbers. Capital per worker is $300,000 today, which gives output per worker of $102,402. The table adds $100,000 of capital per worker at a time, and shows what a 10% better technology would do at each level.' },
      { table: { caption: 'Output per worker in Ostvale, $ thousand (`α = 0.30`)', head: ['Capital per worker', 'Output, `A = 18.5`', 'Gain from the last 100', 'Output, `A = 20.35`'], rows: [
        ['100', '73.65', '', '81.01'],
        ['200', '90.67', '17.02', '99.74'],
        ['300', '102.40', '11.73', '112.64'],
        ['400', '111.63', '9.23', '122.80'],
        ['500', '119.36', '7.73', '131.30']
      ] } },
      { fig: { type: 'line', title: 'Capital deepening moves along a curve; technology lifts the curve', x: 'Capital per worker ($ thousand)', y: 'Output per worker ($ thousand)', yMin: 60, series: [{ name: 'Better technology', pts: [[100, 81.01], [200, 99.74], [300, 112.64], [400, 122.8], [500, 131.3]] }, { name: 'Today’s technology', pts: [[100, 73.65], [200, 90.67], [300, 102.4], [400, 111.63], [500, 119.36]] }], marks: [{ x: 300, y: 102.4, label: 'Ostvale today', below: true }], note: 'Both curves flatten as capital per worker rises: that is diminishing marginal productivity.' } },
      { p: 'Read down the third column. The same $100,000 of new capital adds $17,020, then $11,730, then $9,230, then $7,730. Capital deepening works, but each step buys less. An economy that relies on it alone slows down.' },
      { p: 'Now read across. Better technology adds 10% at every row, however much capital there already is, and there is no built-in limit to how often it can happen. **This is why sustained growth in output per worker has to come from technological progress**, at least in the standard model.' },
      { worked: { title: 'Worked example: two routes to the same extra output', setup: 'Ostvale wants to raise output per worker by 10%, from 102.40 to 112.64. How much extra capital per worker would do it with no change in technology?',
        steps: [
          'We need `k^0.30` to rise by a factor of 1.10',
          'So k must rise by `1.10^(1/0.30) = 1.3740`',
          'New capital per worker: `300 × 1.3740 = **412.2**` thousand dollars'
        ],
        answer: 'It takes 37% more capital per worker to match a 10% improvement in technology. And the next 10% would need another 37% on top of that larger base.' } },
      { h3: 'Rich and poor on the same picture' },
      { p: 'A developing country sits on the steep left part of the curve, so capital deepening still pays well there. A developed country sits on the flat right part, so it has to depend on technology. One line of this kind explains much of the difference between the two groups. The gain from capital deepening continues while the marginal product of capital exceeds its cost; when the two are equal, adding more capital per worker stops paying.' },
      { eg: 'Think of learning a language. More hours with the same textbook help a lot at first and less each month. A much better method raises what you learn from every hour. Capital deepening is more hours; technological progress is the better method.' },
      { tip: 'Vignette clue words. "Investment boom", "more machines per worker", "capital-labour ratio rises" mean capital deepening: movement along the curve. "New processes", "R&D", "innovation", "same inputs, more output" mean TFP: a shift of the curve.' },
      { key: 'Output per worker rises through capital deepening, which has diminishing returns, or through TFP, which does not; only the second can sustain growth in the standard model.' }
    ] },

    { id: 'growth-accounting', h: 'Growth accounting: splitting growth into its sources', los: [3, 4], blocks: [
      { p: 'The production function speaks in levels. Investors care about growth rates. Turning one into the other gives the most used formula in this chapter, first worked out by Robert Solow and usually called the **growth accounting equation**.' },
      { p: 'The steps are short. Output is a product of three terms: A, `K^α` and `L^(1−α)`. The growth rate of a product is the sum of the growth rates of its parts. And the growth rate of something raised to a power is the power times its growth rate. Put those two facts together and you have it.' },
      { formula: 'ΔY ÷ Y = ΔA ÷ A + α × (ΔK ÷ K) + (1 − α) × (ΔL ÷ L)', name: 'The growth accounting equation', vars: [['ΔY ÷ Y', 'growth rate of output'], ['ΔA ÷ A', 'growth rate of total factor productivity'], ['ΔK ÷ K', 'growth rate of capital'], ['ΔL ÷ L', 'growth rate of labour'], ['α', 'capital’s share of income']] },
      { p: 'In words: growth is technology, plus capital growth times its weight, plus labour growth times its weight. Notice that TFP has a weight of one. A point of TFP growth is worth a full point of GDP growth, while a point of capital growth is worth only α of a point.' },
      { worked: { title: 'Worked example: where Ostvale’s growth comes from', setup: 'TFP grows 1.0%, capital 2.5% and labour 0.4% a year. `α = 0.30`.',
        steps: [
          'Technology: `1.0%`',
          'Capital: `0.30 × 2.5% = 0.75%`',
          'Labour: `0.70 × 0.4% = 0.28%`',
          'Total: `1.00% + 0.75% + 0.28% = **2.03%**`'
        ],
        answer: 'Half of the growth of this rich country comes from technology, more than a third from capital, and very little from labour.' } },
      { worked: { title: 'Worked example: where Merantia’s growth comes from', setup: 'TFP grows 1.5%, capital 7.0% and labour 1.2% a year. `α = 0.40`.',
        steps: [
          'Technology: `1.5%`',
          'Capital: `0.40 × 7.0% = 2.80%`',
          'Labour: `0.60 × 1.2% = 0.72%`',
          'Total: `1.50% + 2.80% + 0.72% = **5.02%**`'
        ],
        answer: 'More than half of the growth comes from piling up capital. That is typical of a country in the middle of an investment boom, and it is a warning: this is the source with diminishing returns.' } },
      { h3: 'Finding TFP: the Solow residual' },
      { p: 'Statistical offices publish data on output, capital, hours worked and income shares. Nobody can publish TFP, because it cannot be observed. It is worked out backwards: whatever growth is left after counting capital and labour must be TFP. That leftover is the **Solow residual**.' },
      { formula: 'ΔA ÷ A = ΔY ÷ Y − α × (ΔK ÷ K) − (1 − α) × (ΔL ÷ L)', name: 'The Solow residual', where: 'The growth accounting equation, rearranged for TFP growth.' },
      { worked: { title: 'Worked example: TFP growth from the historical record', setup: 'Over fifteen years an economy’s output grew 3.1% a year, capital 4.0% and labour 0.9%. Labour’s share of income was 65%.',
        steps: [
          'Labour’s share is `1 − α = 0.65`, so `α = 0.35`',
          'Capital’s contribution: `0.35 × 4.0% = 1.40%`',
          'Labour’s contribution: `0.65 × 0.9% = 0.585%`',
          'What is left: `3.1% − 1.40% − 0.585% = **1.115%**`'
        ],
        answer: 'TFP grew about 1.1% a year, a little over a third of total growth.' } },
      { p: 'Because it is a leftover, the residual also collects every measurement error. If the capital stock is understated, TFP looks too high. If workers became better educated and the data only count heads, that improvement lands in TFP too. Treat a single year’s residual with suspicion and look at long averages.' },
      { h3: 'What growth accounting is for' },
      { list: [
        '**Explaining the past.** How much of the growth came from capital, labour and technology.',
        '**Estimating TFP.** It is the only practical way to measure technological progress.',
        '**Forecasting potential GDP.** Put trend growth rates of the inputs into the same equation. The next section does this.'
      ] },
      { trap: 'Questions often give *labour’s* share, not capital’s. Check which share belongs to which growth rate before you multiply. If the question says "output elasticity of capital", that is α.' },
      { key: 'Output growth = TFP growth + α × capital growth + (1 − α) × labour growth; TFP growth is the part left over.' }
    ] },

    { id: 'forecasting', h: 'The labour productivity equation and forecasting potential GDP', los: [3, 4], blocks: [
      { p: 'There is a second way to write the same equation. Instead of asking about total capital, it asks about capital *per worker*, and it groups the terms into growth in output per worker and growth in the number of workers.' },
      { p: 'Start from the growth accounting equation. Split capital growth into two parts: growth of labour, and growth of capital over and above labour, which is the growth of k. The labour terms then add up to exactly one times labour growth, and what remains is this.' },
      { formula: 'Δy ÷ y = ΔA ÷ A + α × (Δk ÷ k)', name: 'Growth of labour productivity', vars: [['Δy ÷ y', 'growth of output per worker'], ['Δk ÷ k', 'growth of capital per worker: capital growth less labour growth'], ['α × (Δk ÷ k)', 'the contribution of capital deepening']] },
      { formula: 'ΔY ÷ Y = Δy ÷ y + ΔL ÷ L', name: 'The labour productivity growth accounting equation', where: 'Growth in potential GDP = long-term growth of labour productivity + long-term growth of the labour force.' },
      { p: 'This version is popular with forecasters for a practical reason. It needs no estimate of the capital stock, which is hard to measure, and no separate estimate of TFP, which cannot be observed. Output per hour and the labour force are both published. The price of that simplicity is that capital deepening and TFP are mixed together, so you cannot see whether productivity growth is the lasting kind.' },
      { worked: { title: 'Worked example: both countries by the second route', setup: 'Use the same inputs as before and check that the answers agree.',
        steps: [
          'Ostvale capital per worker: `2.5% − 0.4% = 2.1%`; deepening adds `0.30 × 2.1% = 0.63%`',
          'Ostvale labour productivity: `1.0% + 0.63% = **1.63%**`; add labour growth: `1.63% + 0.4% = 2.03%`',
          'Merantia capital per worker: `7.0% − 1.2% = 5.8%`; deepening adds `0.40 × 5.8% = 2.32%`',
          'Merantia labour productivity: `1.5% + 2.32% = **3.82%**`; add labour growth: `3.82% + 1.2% = 5.02%`'
        ],
        answer: 'The two routes give identical forecasts of 2.03% and 5.02%. They are the same equation arranged differently.' } },
      { fig: { type: 'bars', title: 'Merantia’s 5.02% growth, sorted the second way', unit: '%', dp: 2, items: [['TFP growth', 1.5, 'lasting source'], ['Capital deepening', 2.32, 'fades as capital per worker rises'], ['Labour force growth', 1.2, 'raises total GDP, not output per worker']] } },
      { trap: 'Do not mix the two versions. If you use *total* capital growth, labour’s weight is `1 − α`. If you use capital *per worker*, labour growth has a weight of one. Using 5.8% in the first equation, or 7.0% in the second, is a standard wrong answer.' },
      { h3: 'A full forecast, step by step' },
      { p: 'The exam likes a vignette with a table of past growth rates and a paragraph on how the future will differ. The method never changes. Decide the trend rate for each input, apply the weights, add up, and then use the result.' },
      { worked: { title: 'Worked example: Ostvale’s potential GDP over the next decade', setup: 'An analyst starts from the current rates and makes two changes. A shrinking working-age population will take labour growth from 0.4% to −0.1%. New digital tools will take TFP growth from 1.0% to 1.2%. Capital growth stays at 2.5% and `α = 0.30`.',
        steps: [
          'TFP: `1.20%`',
          'Capital: `0.30 × 2.5% = 0.75%`',
          'Labour: `0.70 × (−0.1%) = −0.07%`',
          'Potential growth: `1.20% + 0.75% − 0.07% = **1.88%**`',
          'Labour productivity growth: `1.88% − (−0.1%) = **1.98%**`'
        ],
        answer: 'Total growth slows from 2.03% to 1.88%, but output per worker speeds up from 1.63% to 1.98%. Ageing hurts the size of the economy more than it hurts the income of each worker.' } },
      { worked: { title: 'Worked example: from a growth rate to a level and to nominal growth', setup: 'Potential GDP is 1,024.0 billion today. Use the 2.03% growth rate for five years. Expected inflation is 2%.',
        steps: [
          'Growth factor over five years: `1.0203^5 = 1.1057`',
          'Potential GDP in five years: `1,024.0 × 1.0203^5 = **1,132.2**` billion in today’s prices',
          'Nominal growth rate: `1.0203 × 1.02 − 1 = **4.07%**` a year'
        ],
        answer: 'Real potential output rises about 10.6% in five years. The nominal rate, 4.07%, is the one to compare with nominal profits, tax receipts and share prices.' } },
      { h3: 'Three habits that keep forecasts sensible' },
      { list: [
        '**Use trend rates, not last year’s.** Capital and TFP growth swing with the business cycle. Average across a full cycle.',
        '**Check that the parts are consistent.** Capital cannot outgrow output for ever. If a forecast has capital growing 7% and output 5% for thirty years, the capital-output ratio explodes.',
        '**Say which part will fade.** Growth from capital deepening and from a rising participation rate runs out. Growth from TFP does not have to.'
      ] },
      { tip: 'When a question says "which change adds most to potential growth", multiply each change by its weight. One extra point of TFP adds 1.0; one extra point of labour adds 0.7; one extra point of capital adds 0.3 (when `α = 0.30`).' },
      { key: 'Potential GDP growth = TFP growth + α × growth of capital per worker + labour growth, which is the same thing as labour productivity growth plus labour force growth.' }
    ] },

    { id: 'natural-resources', h: 'Natural resources: helpful, not essential', los: [5], blocks: [
      { p: 'The production function had capital, labour and technology. Land, oil, forests and water were left out. This section and the next three go through the real-world inputs one by one, starting with nature.' },
      { list: [
        '**Renewable resources** can be replaced if used with care: forests, fish, fresh water, wind and sunlight.',
        '**Non-renewable resources** are used up: oil, gas, coal, metal ores.'
      ] },
      { h3: 'Owning resources is not the same as having access to them' },
      { p: 'It seems obvious that a country needs resources to grow rich. The record says otherwise. Japan, South Korea and Singapore became rich with very little of their own oil or ore. They bought what they needed with the income from what they made. Several countries with vast oil or mineral wealth have grown slowly for decades. What an economy needs is **access** through trade, not **ownership**.' },
      { h3: 'Why plenty can be a problem' },
      { p: 'The pattern of resource-rich countries growing slowly has a name, the **resource curse**. Two mechanisms explain it. The first is about institutions: when wealth comes out of the ground, people compete to control it instead of building businesses, and the state has less need for a broad, healthy economy to tax.' },
      { p: 'The second mechanism works through the exchange rate and is called **Dutch disease**, after the experience of the Netherlands when large gas fields were developed. It is a favourite exam item because it is a chain of cause and effect.' },
      { fig: { type: 'flow', title: 'Dutch disease, step by step', steps: [['Resource exports boom', 'Foreigners need the local currency to pay'], ['The currency appreciates', 'All exports become dearer abroad'], ['Manufacturing loses sales', 'Factories close or move overseas'], ['Growth slows', 'The sector where productivity rises fastest has shrunk']] } },
      { eg: 'Picture a town where a gold mine opens. Wages and rents double. The furniture workshop that used to sell to the whole region can no longer pay its staff, and shuts. When the gold runs out, the town has neither gold nor furniture makers.' },
      { p: 'The curse is a tendency, not a law. A country can save resource income in a fund, invest it abroad to hold the currency down, and spend steadily on education and roads. Several resource exporters with strong institutions have done well.' },
      { h3: 'Will limited resources stop growth?' },
      { p: 'The argument sounds strong: the planet is finite, so growth must end. Economists make three replies. When something becomes scarce its price rises, which encourages people to use less, find more and switch to substitutes. Technology keeps cutting the amount of energy and material needed for a unit of output. And a growing share of output is services and ideas, which use few materials.' },
      { p: 'The honest qualification is about land and the environment. Land is fixed, and some resources, such as clean air, have no market price, so nothing signals their scarcity unless policy creates a price. The usual conclusion is that resources are unlikely to put a hard limit on growth in the foreseeable future, though the cost of using them can slow it.' },
      { trap: 'If a vignette says a country has "abundant natural resources" and asks whether this ensures strong growth, the answer is no. Look for the currency effect on manufacturing and for the quality of institutions.' },
      { key: 'Access to resources matters, ownership does not have to; a resource boom can even slow growth through a strong currency and weak institutions, and prices plus technology make a hard resource limit unlikely.' }
    ] },

    { id: 'labour-supply', h: 'Labour supply: population, participation, immigration and hours', los: [6, 4], blocks: [
      { p: 'The L in the production function is best thought of as **total hours worked**. That number is a chain: how many people are of working age, what share of them take part in the labour market, and how many hours each one works.' },
      { formula: 'Total hours = Working-age population × Participation rate × Average hours per worker', name: 'What makes up labour input', where: 'For growth rates, add the growth of each piece. (Small movements in unemployment are ignored in long-run work.)' },
      { h3: 'Population growth and its age mix' },
      { p: 'Population growth depends on birth rates, death rates and migration. Fertility is far lower in rich countries than in poor ones, and it has been falling almost everywhere. A growing population raises the growth rate of **total** GDP. It does not by itself raise output **per person**, since there are more people to share it.' },
      { p: 'The age mix matters as much as the total. When a country’s birth rate falls, there is a period with many workers and few children, and income per person gets a lift. Later those workers retire, and a smaller group has to support a larger older one. Many developed economies, and some developing ones, are now in that second phase.' },
      { formula: 'GDP ÷ Population = (GDP ÷ Workers) × (Workers ÷ Population)', name: 'Why the age mix affects income per person' },
      { worked: { title: 'Worked example: ageing in Ostvale', setup: 'Output per worker is $102,400. There are 10 million workers in a population of 21.33 million. Suppose retirement cuts the share who work to 45% while output per worker stays the same.',
        steps: [
          'Share who work today: `10 ÷ 21.33 = 46.88%`',
          'Income per person today: `102,400 × 0.4688 = **$48,000**` (rounded to the nearest hundred)',
          'After ageing: `102,400 × 0.45 = **$46,080**`',
          'Change: `46,080 ÷ 48,000 − 1 = −4.0%`'
        ],
        answer: 'Each worker is just as productive, yet income per person falls 4%, only because fewer people are working.' } },
      { h3: 'Labour force participation' },
      { def: ['Labour force participation rate', 'The share of the working-age population that is either working or looking for work.'] },
      { p: 'Participation can lift growth for years: more women entering paid work, later retirement, better childcare. It raises both total output and output per person. But a rate cannot pass 100%, and in practice it stops well below that. So a rising participation rate is a **temporary** source of growth. When it levels off, that contribution goes to zero.' },
      { eg: 'If a family of four goes from one earner to two, household income jumps. It cannot keep jumping by sending the same two people to work again. That is the difference between a one-off step up and a lasting growth rate.' },
      { h3: 'Immigration' },
      { p: 'Immigration is the most direct way for a country with a low birth rate to keep its labour force growing. Many migrants are of working age, so participation rises as well. If they bring skills, labour quality improves too. The effect on *total* GDP growth is clearly positive. The effect on output *per person* depends on their skills and on whether capital investment keeps up.' },
      { h3: 'Average hours worked' },
      { p: 'Average hours per worker have drifted down in most developed countries over the long run. Higher income leads people to choose more leisure, part-time work has spread, and labour laws and taxes play a part. A slow fall in hours takes a little off growth each year.' },
      { worked: { title: 'Worked example: building labour growth from its parts', setup: 'Ostvale’s working-age population grows 0.1% from births and 0.3% from immigration. Participation went from 70.0% to 70.7% over five years. Average hours fall 0.2% a year.',
        steps: [
          'Working-age population: `0.1% + 0.3% = 0.4%`',
          'Participation: `(70.7 ÷ 70.0)^(1/5) − 1 = 0.2%` a year',
          'Hours: `−0.2%`',
          'Labour input: `0.4% + 0.2% − 0.2% = **0.4%**`'
        ],
        answer: 'This is the 0.4% used in the forecast. Without immigration and rising participation it would be `0.1% − 0.2% = −0.1%`, the figure in the ageing forecast.' } },
      { p: 'Working back through the growth equation, the fall from 0.4% to −0.1% costs `0.70 × 0.5% = 0.35` points of potential growth a year. That is how to price a demographic change: find the change in labour growth and multiply by labour’s share.' },
      { trap: 'The participation *rate* rising from 70.0% to 70.7% is a 0.7 percentage point change, but a 1.0% increase in the number of workers over the period. Growth accounting needs the growth rate, so divide, do not subtract.' },
      { key: 'Labour input grows with working-age population, immigration, participation and hours; population growth raises total GDP but not GDP per person, and participation gains are temporary.' }
    ] },

    { id: 'human-physical-capital', h: 'Human capital and physical capital', los: [7], blocks: [
      { p: 'Two countries can have the same hours of labour and very different output, because the workers know different things and use different tools. This section takes quality of labour first, then the tools.' },
      { h3: 'Human capital' },
      { def: ['Human capital', 'The knowledge, skills and health that people build up through education, training and experience.'] },
      { p: 'Better human capital raises labour productivity in the way that a rise in quality raises the output of each hour. Some studies treat it as a separate input. In simple growth accounting, where L counts only hours, it shows up inside TFP.' },
      { p: 'Education also has a **spillover**, or externality. A trained person raises the productivity of the people around them, invents things others can use, and helps new technology spread. Because society gains more than the student does, individuals left alone will buy too little education. This is one reason governments pay for it.' },
      { h3: 'Physical capital: three kinds' },
      { p: 'The capital stock grows when gross investment is larger than depreciation. Countries that invest a larger share of GDP tend to have more capital per worker and higher income. Yet the *type* of capital matters as well as the amount.' },
      { formula: 'ΔK ÷ K = s × (Y ÷ K) − δ', name: 'Growth of the capital stock', vars: [['s', 'share of output invested (equal to the saving rate in a closed economy)'], ['Y ÷ K', 'output per unit of capital'], ['δ', 'depreciation rate']], where: 'Investment is `s × Y`; divide by K for the rate, then take off what wears out.' },
      { worked: { title: 'Worked example: capital growth in each country', setup: 'Depreciation is 5% in both. In Ostvale 22% of output is invested and `Y ÷ K = 0.3409`. In Merantia 29% is invested and `Y ÷ K = 0.4138`.',
        steps: [
          'Ostvale: `0.22 × 0.3409 − 0.05 = 0.0250`, or **2.5%**',
          'Merantia: `0.29 × 0.4138 − 0.05 = 0.0700`, or **7.0%**'
        ],
        answer: 'These are the capital growth rates used in the forecasts. Merantia’s capital grows faster for two reasons: it invests more, and each unit of its scarce capital produces more output to invest from.' } },
      { table: { caption: 'Three kinds of physical capital', head: ['Kind', 'Examples', 'Effect on growth'], rows: [
        ['ICT capital', 'Computers, software, networks', 'Capital deepening, plus spillovers: networks grow more useful as more people join, and other industries reorganise around them, which raises TFP'],
        ['Non-ICT capital', 'Machines, vehicles, factories', 'Mainly capital deepening, so diminishing returns apply'],
        ['Public infrastructure', 'Roads, ports, power, water', 'Raises the return on private capital; gains spread widely, so markets supply too little']
      ] } },
      { p: 'ICT stands for information, computers and telecommunications technology. Its special feature is the **network externality**. One telephone is useless, two are useful, a billion are a marketplace. Falling computer prices led to heavy investment, which shows up first as capital deepening. The larger benefit came later, as firms learned to work differently, and that shows up as TFP growth.' },
      { p: 'Infrastructure is similar in one respect: its full benefit goes far beyond its direct users. A new port helps the farmer, the truck driver, the exporter and the bank that lends to them. That is why public investment can be worth making even when tolls would never repay it, and also why badly chosen public projects can waste a great deal.' },
      { eg: 'A delivery van is non-ICT capital: a second van helps the shop less than the first. The road is infrastructure: it helps every shop in town. The ordering app is ICT capital: it gets better for each shop as more customers use it.' },
      { table: { caption: 'Ostvale’s 1.63% labour productivity growth in finer detail', head: ['Source', 'Points a year', 'Type'], rows: [
        ['ICT capital per worker', '0.28', 'Capital deepening'],
        ['Non-ICT capital per worker', '0.35', 'Capital deepening'],
        ['Labour quality (education, skills)', '0.20', 'Counted in the 1.0% TFP'],
        ['Remaining TFP', '0.80', 'Counted in the 1.0% TFP'],
        ['Total', '1.63', '']
      ] } },
      { p: 'The table shows how published growth studies are laid out. Add the first two rows for capital deepening (`0.28 + 0.35 = 0.63`). Add the next two for TFP in the simple version (`0.20 + 0.80 = 1.00`). A more detailed study would report labour quality on its own line and a smaller TFP figure. Always check what a table includes before comparing two countries.' },
      { trap: 'More investment does not always mean higher long-run growth. In the standard model extra non-ICT capital runs into diminishing returns. The strongest case for a lasting effect is for ICT capital, human capital and research, because of their spillovers.' },
      { key: 'Human capital raises the quality of labour, physical capital deepens it, and the kinds with spillovers (education, ICT, infrastructure) do more for growth than their own returns suggest.' }
    ] },

    { id: 'technology-and-incentives', h: 'Technology, R&D and the case for government incentives', los: [7, 10], blocks: [
      { p: 'Technology is the most important input of all, since it lets an economy escape diminishing returns. It includes **product** innovations (a new vaccine), **process** innovations (a cheaper way to make steel) and better **organisation** (just-in-time delivery). It arrives through research and development (R&D), through new machines that carry new ideas inside them, and through people who learn.' },
      { p: 'Rich and poor countries get technology in different ways. Developed economies are at the frontier, so they must pay for discovery, and they spend a larger share of GDP on R&D. Developing economies can **imitate or import** what already exists, which is cheaper and faster. That is one reason their TFP can grow faster than the leaders’. As they approach the frontier, copying runs out and they have to start inventing.' },
      { h3: 'Levels and growth rates of productivity' },
      { p: 'Keep two comparisons apart. The *level* of labour productivity depends on the level of capital per worker, human capital and technology a country has built up, so rich countries have high levels. The *growth rate* depends on how fast those things are improving, so a poor country can have the higher growth rate. An analyst judging today’s income looks at the level. One judging the next decade looks at the growth rate and what is feeding it.' },
      { h3: 'Why markets supply too little research' },
      { p: 'Knowledge has a strange property. It is **non-rival**: one firm using an idea does not stop another from using it. A machine wears out and can be in only one factory; a formula can be used by everyone at once for ever. That is wonderful for society and awkward for the inventor, because others can copy the idea without paying.' },
      { p: 'So the **social return** on research (the gain to everyone) is larger than the **private return** (the gain to the firm that pays). A firm compares its cost with its private return only. Projects that would make society better off do not get done. This gap is called a **positive externality**, and it is the economic reason for governments to step in.' },
      { worked: { title: 'Worked example: a research project that should happen but does not', setup: 'A battery firm in Ostvale can run a project that costs 100 million. The present value of its own future profits from it is 92 million. Other firms and consumers would gain a further 30 million in present value.',
        steps: [
          'Value to the firm: `92 − 100 = **−8**` million, so the firm says no',
          'Value to society: `92 + 30 − 100 = **22**` million, so the project is worth doing',
          'Smallest subsidy that makes the firm willing: `100 − 92 = 8` million',
          'A patent could work too: if it lets the firm capture 13 million of the 30, its profits are worth `92 + 13 = 105` million and it goes ahead unaided'
        ],
        answer: 'An incentive of 8 million unlocks a net gain to society of 22 million. That is the whole argument for supporting private R&D.' } },
      { h3: 'What governments can do' },
      { table: { caption: 'Policies that close the gap between private and social returns', head: ['Policy', 'How it helps', 'What can go wrong'], rows: [
        ['Subsidies and tax credits for R&D', 'Lower the private cost', 'Pays for work firms would have done anyway'],
        ['Patents and copyright', 'Raise the private return', 'Temporary monopoly: high prices, slower spread'],
        ['Publicly funded basic research', 'Covers work with no near-term product', 'Hard to judge what to fund'],
        ['Support for education and training', 'Builds people who create and use technology', 'Slow to pay off; graduates may leave'],
        ['Competition and openness', 'Pressure to innovate; access to foreign ideas', 'Weak firms are hurt']
      ] } },
      { p: 'Patents deserve a second look, because they involve a trade-off. Strong protection encourages invention, and it also delays the moment when everyone can use the invention. The best length is long enough to reward the inventor and no longer. A country that mostly copies may gain from weak protection for a time, but it then attracts less foreign investment and struggles to become an inventor.' },
      { trap: 'The justification for incentives is the *externality*, not that research is risky or expensive. Many private projects are risky and expensive. If the firm could keep all the benefits, no subsidy would be needed.' },
      { key: 'Technology drives lasting growth, but because ideas are easy to share, firms capture only part of their value and invest too little; subsidies, patents, public research and education narrow the gap.' }
    ] },

    { id: 'classical-theory', h: 'Classical theory: Malthus and the population trap', los: [8], blocks: [
      { p: 'You can now measure growth and list its sources. A **theory** of growth goes further: it says how the sources affect one another, and therefore where growth is heading. There are three to know: classical, neoclassical and endogenous. They differ in what they assume about diminishing returns and about where technology comes from.' },
      { p: 'The oldest is the classical theory, tied to Thomas Malthus, who wrote at the end of the eighteenth century. It rests on two assumptions. Land is fixed, so adding labour to it has strongly diminishing returns. And population responds to income: when people earn more than they need to survive, more children live and the population grows.' },
      { fig: { type: 'flow', title: 'The classical chain: progress is eaten by population', steps: [['Technology improves', 'Output per person rises above subsistence'], ['Population grows', 'More births, fewer deaths'], ['More workers on fixed land', 'Each adds less than the last'], ['Income falls back', 'Growth in income per person stops at subsistence']] } },
      { p: 'The **subsistence level** is the income just enough to keep people alive and the population steady. In this theory, income per person always returns to it. Better technology ends up supporting *more* people, not *richer* people. The long-run growth rate of income per person is zero.' },
      { eg: 'Think of a pond with a fixed amount of food. Add a better feeding method and the fish grow in number until each one has as little to eat as before. The pond holds more fish, and none of them is fatter.' },
      { h3: 'Why the prediction failed' },
      { list: [
        '**Population did not behave as assumed.** As countries became richer, families chose to have fewer children, not more. The link between income and population growth broke and then reversed.',
        '**Technology moved faster than diminishing returns.** Improvements in farming, energy and transport raised output per worker far more quickly than crowding on the land lowered it.'
      ] },
      { p: 'The theory describes the world before industry quite well, when living standards hardly changed for centuries. It is a poor guide to modern economies. On the exam it is the theory with *population growth caused by income* and *no lasting growth in income per person*.' },
      { trap: 'Do not confuse the reasons. Classical theory stops growth because **labour** runs into diminishing returns on fixed **land**. Neoclassical theory slows growth because **capital** runs into diminishing returns against **labour**.' },
      { key: 'Classical theory says any gain in income per person triggers population growth that takes it away, so income returns to subsistence; falling birth rates and rapid technology proved it wrong for modern economies.' }
    ] },

    { id: 'neoclassical-steady-state', h: 'Neoclassical theory: finding the steady state', los: [8], blocks: [
      { p: 'The neoclassical model, also called the **Solow model**, is built directly on the Cobb-Douglas function. It is the standard model, and the one with numbers on the exam. Three things are taken as given from outside: the saving rate s, labour growth n, and TFP growth θ. The model then works out where capital and output end up.' },
      { h3: 'The idea in words' },
      { p: 'Each year an economy saves part of its output and invests it. Each year some capital wears out, and new workers arrive who need tools. If investment is more than enough for both, capital per worker rises. But capital has diminishing returns, so each extra unit yields less output, and so less saving, while the bill for wear and tear keeps growing. Sooner or later the two match.' },
      { eg: 'Fill a bath with the plug half open. The more water in the bath, the faster it drains. The level rises until the drain takes out exactly what the tap puts in. The tap is saving, the drain is depreciation plus equipping new workers, and the level at which it settles is the steady state.' },
      { def: ['Steady state (balanced growth path)', 'The position in which the output-to-capital ratio is constant, so capital and output grow at the same rate. Capital per worker and output per worker then grow at the same steady rate.'] },
      { h3: 'Step 1: the growth rate in the steady state' },
      { p: 'From growth accounting, growth of output per worker is `θ + α × (growth of k)`. In the steady state output per worker and capital per worker grow at one common rate. Call it g. Then `g = θ + α × g`. Take the α term to the left, `g × (1 − α) = θ`, and divide.' },
      { formula: 'Δy ÷ y = Δk ÷ k = θ ÷ (1 − α)', name: 'Steady-state growth of output per worker', vars: [['θ', 'growth rate of total factor productivity'], ['1 − α', 'labour’s share of income']] },
      { formula: 'ΔY ÷ Y = θ ÷ (1 − α) + n', name: 'Steady-state growth of total output', vars: [['n', 'growth rate of the labour force']] },
      { p: 'Look at what is missing from both formulas: the saving rate. **In the steady state, growth does not depend on how much a country saves or invests.** It depends only on technology and labour. This is the most tested result in the chapter.' },
      { p: 'Why divide by `1 − α` and not simply use θ? Because technology also pulls capital along. When TFP rises 1%, output rises 1%, saving rises with it, more capital is built, and that adds a bit more output. The division counts that echo.' },
      { h3: 'Step 2: the output-to-capital ratio in the steady state' },
      { p: 'Capital grows at `s × (Y ÷ K) − δ`. In the steady state it must grow at the same rate as output, `θ ÷ (1 − α) + n`. Set the two equal and solve for `Y ÷ K`. The answer is given its own symbol, Ψ.' },
      { formula: 'Ψ = Y ÷ K = (1 ÷ s) × (θ ÷ (1 − α) + δ + n)', name: 'Steady-state output-to-capital ratio', vars: [['Ψ', 'output per unit of capital in the steady state'], ['s', 'saving rate, as a decimal'], ['δ', 'depreciation rate']], where: 'Turn it upside down for the capital-to-output ratio: `K ÷ Y = 1 ÷ Ψ`.' },
      { worked: { title: 'Worked example: Ostvale’s steady state', setup: '`θ = 1.0%`, `α = 0.30`, `n = 0.4%`, `δ = 5%`, `s = 22%`.',
        steps: [
          'Growth of output per worker: `1.0% ÷ 0.70 = **1.43%**`',
          'Growth of total output: `1.43% + 0.4% = **1.83%**`',
          'Required growth of capital before depreciation: `0.014286 + 0.05 + 0.004 = 0.068286`',
          'Output-to-capital ratio: `Ψ = 0.068286 ÷ 0.22 = **0.3104**`',
          'Capital-to-output ratio: `1 ÷ 0.3104 = **3.22**`'
        ],
        answer: 'In the long run Ostvale holds about 3.2 years’ worth of output as capital, and grows 1.83% a year.' } },
      { worked: { title: 'Worked example: Merantia’s steady state', setup: '`θ = 1.5%`, `α = 0.40`, `n = 1.2%`, `δ = 5%`, `s = 29%`.',
        steps: [
          'Growth of output per worker: `1.5% ÷ 0.60 = **2.50%**`',
          'Growth of total output: `2.50% + 1.2% = **3.70%**`',
          'Output-to-capital ratio: `Ψ = (0.025 + 0.05 + 0.012) ÷ 0.29 = 0.087 ÷ 0.29 = **0.30**`',
          'Capital-to-output ratio: `1 ÷ 0.30 = **3.33**`'
        ],
        answer: 'Merantia is growing 5.02% now, but its own steady state is 3.70%. More than a point of today’s growth is temporary.' } },
      { h3: 'What happens to the return on capital' },
      { p: 'Since `MPK = α × Y ÷ K`, a constant output-to-capital ratio means a constant marginal product. In Ostvale it settles at `0.30 × 0.3104 = 9.31%`, or `9.31% − 5% = 4.31%` after depreciation. So capital per worker can go on rising for ever without its return falling, because technology keeps lifting the curve at the same time. Real interest rates also settle down, which fits long-run experience quite well.' },
      { trap: 'Two standard slips: using `θ` alone as the steady-state growth rate of output per worker (divide by `1 − α`), and dividing by α. Labour’s share goes in the denominator.' },
      { key: 'In the steady state output per worker grows at `θ ÷ (1 − α)` and total output at `θ ÷ (1 − α) + n`; the saving rate sets the capital-to-output ratio and the level of income, not the growth rate.' }
    ] },

    { id: 'neoclassical-transition', h: 'Neoclassical theory: getting to the steady state and changing the saving rate', los: [8, 3], blocks: [
      { p: 'Economies are often not in the steady state. A country that has little capital, or that has just begun to save more, is on the way to it. During the journey growth differs from the steady-state rate, and the model tells you by how much.' },
      { formula: 'Δk ÷ k = θ ÷ (1 − α) + s × (Y ÷ K − Ψ)', name: 'Growth of capital per worker on the way to the steady state', vars: [['Y ÷ K', 'today’s output-to-capital ratio'], ['Ψ', 'the steady-state ratio']] },
      { formula: 'Δy ÷ y = θ ÷ (1 − α) + α × s × (Y ÷ K − Ψ)', name: 'Growth of output per worker on the way to the steady state', where: 'The first term is lasting growth. The second is the temporary part, and it shrinks to zero.' },
      { p: 'The bracket is the distance from the steady state. If capital is scarce, output per unit of capital is high, the bracket is positive and growth is above its long-run rate. As capital builds up, `Y ÷ K` falls towards Ψ and the bonus melts away. If a country has too much capital for its saving rate, the bracket is negative and it grows more slowly than its long-run rate for a time.' },
      { worked: { title: 'Worked example: explaining Merantia’s current growth', setup: 'Merantia’s output-to-capital ratio is 0.4138 today and `Ψ = 0.30`. `s = 29%`, `α = 0.40`, and the steady-state rate is 2.50%.',
        steps: [
          'Distance: `0.4138 − 0.30 = 0.1138`',
          'Bonus growth of capital per worker: `0.29 × 0.1138 = 3.30%`, so capital per worker grows `2.50% + 3.30% = **5.80%**`',
          'Bonus growth of output per worker: `0.40 × 3.30% = 1.32%`, so output per worker grows `2.50% + 1.32% = **3.82%**`',
          'Add labour growth: `3.82% + 1.2% = 5.02%`'
        ],
        answer: 'These are exactly the numbers from growth accounting. The theory adds something the accounting could not: 1.32 points of the growth will fade.' } },
      { h3: 'What a higher saving rate does' },
      { p: 'Suppose Ostvale, sitting in its steady state, raises its saving rate from 22% to 25% for good. Investment jumps, capital per worker starts to rise faster, and growth goes up. But the extra capital meets diminishing returns. Output per unit of capital falls until the new, higher investment is only just enough to maintain the larger stock. Growth is then back where it started.' },
      { worked: { title: 'Worked example: Ostvale saves 25% instead of 22%', setup: 'Start in the steady state with `Y ÷ K = 0.3104` and growth of output per worker of 1.43%.',
        steps: [
          'New steady-state ratio: `Ψ = 0.068286 ÷ 0.25 = **0.2731**`, so `K ÷ Y` rises from 3.22 to **3.66**',
          'Growth of output per worker at once: `1.43% + 0.30 × 0.25 × (0.3104 − 0.2731) = 1.43% + 0.28% = **1.71%**`',
          'Growth in the new steady state: `1.0% ÷ 0.70 = 1.43%`, unchanged',
          'Lasting gain in the *level* of output per worker: `(0.25 ÷ 0.22)^(0.30/0.70) − 1 = **5.6%**`'
        ],
        answer: 'Saving more buys a burst of faster growth and a permanently higher level of income, about 5.6% above the old path. It does not buy permanently faster growth.' } },
      { formula: 'y = A^(1/(1−α)) × (K ÷ Y)^(α/(1−α))', name: 'The level of output per worker', where: 'This is the Cobb-Douglas function rearranged. It is where the 5.6% comes from: `K ÷ Y` rises in proportion to the saving rate.' },
      { h3: 'What each change does' },
      { table: { caption: 'Effects in the neoclassical model, once the new steady state is reached', head: ['A permanent rise in', 'Growth of output per worker', 'Growth of total output', 'Level of output per worker'], rows: [
        ['Saving rate `s`', 'No change', 'No change', 'Higher'],
        ['Labour growth `n`', 'No change', 'Higher', 'Lower: more workers to equip'],
        ['Depreciation `δ`', 'No change', 'No change', 'Lower: more capital wears out'],
        ['TFP growth `θ`', 'Higher', 'Higher', 'Higher and rising']
      ] } },
      { h3: 'What the model predicts, in four groups' },
      { list: [
        '**Capital accumulation.** It affects the level of output, not the long-run growth rate. Whatever its starting point, the economy moves to its steady state.',
        '**Capital deepening against technology.** Growth above the steady-state rate can come from capital deepening, but only for a while. Lasting growth in income per person needs TFP growth.',
        '**Convergence.** Countries with little capital should grow faster than countries with a lot, so incomes should move closer together.',
        '**Saving.** A higher saving rate raises growth temporarily and the level of income permanently. High-saving countries have higher capital-to-output ratios and higher productivity.'
      ] },
      { p: 'The model fits a good deal of evidence. Its weakness is plain, though. The one thing that drives lasting growth, technology, comes from outside. The model calls it θ and says nothing about where it comes from or how a country could raise it. The next theory tries to fill that hole.' },
      { trap: 'Read the time frame. "Following the rise in saving, growth over the next few years" is higher. "In the long run, growth" is unchanged. Both appear as answer choices in the same question.' },
      { key: 'Away from the steady state growth has a temporary bonus of `α × s × (Y ÷ K − Ψ)`; a higher saving rate lifts growth for a while and the level of income for good.' }
    ] },

    { id: 'endogenous-theory', h: 'Endogenous growth theory, and the three theories compared', los: [8, 10], blocks: [
      { p: '**Endogenous** means "coming from inside". Endogenous growth theory explains technological progress within the model, as the result of choices: how much a country invests in research, education and new kinds of capital. If growth comes from choices, then policy and saving can change the growth rate, and not only the level of income.' },
      { h3: 'The key change: no diminishing returns to capital for the whole economy' },
      { p: 'The theory widens the meaning of capital to include **knowledge and human capital** as well as machines. For a single firm, adding more capital still has diminishing returns. But when one firm invests in research or skills, its discoveries leak out and raise productivity everywhere. For the economy as a whole those spillovers can cancel the diminishing returns. The production function becomes a straight line.' },
      { formula: 'y = c × k', name: 'Output per worker with constant returns to capital', vars: [['c', 'the constant marginal product of capital, broadly defined'], ['k', 'capital per worker, including knowledge and human capital']] },
      { p: 'The growth rate follows in two steps. Capital per worker grows at `s × (Y ÷ K) − δ − n`, as before. Here `Y ÷ K` is simply c, and it never falls. Since y is a fixed multiple of k, output per worker grows at the same rate.' },
      { formula: 'Δy ÷ y = Δk ÷ k = s × c − δ − n', name: 'Growth in the endogenous model', where: 'The saving rate is in the formula, so a higher saving rate raises the growth rate permanently.' },
      { worked: { title: 'Worked example: the same rise in saving, seen by the other theory', setup: 'Give Ostvale an endogenous model with `c = 0.3104`, `δ = 5%` and `n = 0.4%`. Raise saving from 22% to 25%.',
        steps: [
          'At 22%: `0.22 × 0.3104 − 0.05 − 0.004 = 0.0143`, so growth is **1.43%**, the same starting point',
          'At 25%: `0.25 × 0.3104 − 0.05 − 0.004 = 0.0236`, so growth is **2.36%**',
          'After 30 years, relative to not saving more: `(1.0236 ÷ 1.0143)^30 − 1 = **31.5%**` higher output per worker'
        ],
        answer: 'In the neoclassical model the gain in the level stops at 5.6%. Here the gain keeps growing, because the growth rate itself is higher for ever.' } },
      { fig: { type: 'line', title: 'Growth of output per worker after Ostvale raises its saving rate', x: 'Years after the change', y: 'Growth (% a year)', yMin: 1, series: [{ name: 'Endogenous', pts: [[0, 2.36], [10, 2.36], [20, 2.36], [30, 2.36], [40, 2.36], [50, 2.36], [60, 2.36]] }, { name: 'Neoclassical', pts: [[0, 1.71], [10, 1.59], [20, 1.53], [30, 1.49], [40, 1.46], [50, 1.45], [60, 1.44]] }], note: 'Before the change both economies grew 1.43% a year. The neoclassical path drifts back to that rate; the endogenous path does not.' } },
      { eg: 'A cook who buys more ovens soon runs out of uses for them. A cook who writes down a better recipe makes every oven in every kitchen more productive, and the recipe never wears out. The neoclassical model is about ovens. The endogenous model says recipes are something you can invest in.' },
      { h3: 'What follows from the theory' },
      { list: [
        '**Saving and R&D raise growth permanently.** Investment is no longer trapped by diminishing returns.',
        '**Markets invest too little.** Because of the spillovers, private returns are below social returns, so there is a case for incentives, as the section on technology showed.',
        '**Convergence is not guaranteed.** Rich countries can keep pulling ahead, since more capital does not lower its return.',
        '**Growth can stay high or even speed up.** Expanding knowledge does not make the next discovery harder in this model.'
      ] },
      { table: { caption: 'The three theories side by side', head: ['', 'Classical', 'Neoclassical', 'Endogenous'], rows: [
        ['Diminishing returns', 'To labour, on fixed land', 'To capital', 'None to capital, broadly defined'],
        ['Source of technology', 'Outside; gains absorbed by population', 'Outside the model', 'Inside: R&D, human capital, spillovers'],
        ['Population', 'Grows when income rises above subsistence', 'Given from outside', 'Given from outside'],
        ['Long-run growth of income per person', 'Zero', '`θ ÷ (1 − α)`', '`s × c − δ − n`'],
        ['Effect of a higher saving rate', 'None that lasts', 'Level up, growth up only for a time', 'Growth rate up for good'],
        ['Do poor countries catch up?', 'All return to subsistence', 'Yes, if conditions are similar', 'Not necessarily']
      ] } },
      { trap: 'In the endogenous model a single company still faces diminishing returns on its own investment. It is the *economy* that does not. A statement that "firms face constant returns to their own capital" is wrong.' },
      { key: 'Endogenous theory puts technology inside the model: spillovers from knowledge remove diminishing returns to capital economy-wide, so saving and R&D raise the growth rate permanently and convergence is not guaranteed.' }
    ] },

    { id: 'convergence', h: 'Convergence: will poor countries catch up', los: [9, 0], blocks: [
      { def: ['Convergence', 'The tendency of countries with low income per person to grow faster than countries with high income, so that the gap closes.'] },
      { p: 'This is a practical question for an investor. If convergence holds, low-income markets offer many years of above-average growth. If it does not, a low income may simply be a sign of lasting problems. There are three versions of the hypothesis, and the difference lies in the conditions attached.' },
      { h3: 'Absolute convergence' },
      { p: '**Absolute convergence** says that poorer countries will catch up with richer ones whatever their characteristics, and end at the same income per person. It is the boldest claim. Neoclassical theory does assume that everyone can use the same technology, so it predicts that growth rates of income per person will become equal. It does *not* say income levels will be equal, because saving rates and population growth differ.' },
      { h3: 'Conditional convergence' },
      { p: '**Conditional convergence** says that countries converge to the same level only if they have the same saving rate, population growth and production function. Otherwise each one converges to its own steady state. A country grows fast when it is far below *its own* steady state, not simply when it is poor.' },
      { worked: { title: 'Worked example: same technology, different saving', setup: 'Two countries share `θ = 1.0%`, `α = 0.30`, `n = 0.4%`, `δ = 5%` and the same level of A. One saves 22% of output and the other 11%.',
        steps: [
          'Growth of output per worker in both: `1.0% ÷ 0.70 = 1.43%`, the same',
          '`K ÷ Y` is proportional to s, so the low saver has half the ratio: `11% ÷ 22% = 0.50`',
          'Relative level of output per worker: `0.50^(0.30/0.70) = **0.743**`'
        ],
        answer: 'They end up growing at the same pace, with the low saver stuck at 74.3% of the other’s income. Growth rates converge; levels do not.' } },
      { h3: 'Club convergence' },
      { p: '**Club convergence** says that only countries with the right features catch up. Rich countries and those poorer countries that share their institutions, openness and saving habits form a club, and the poorest members of the club grow fastest. Countries outside the club do not converge at all and may fall further behind. They can be stuck in a **non-convergence trap**. A country can join by changing its institutions and policies.' },
      { table: { caption: 'Three hypotheses', head: ['Version', 'Who catches up', 'What it says about being poor'], rows: [
        ['Absolute', 'Everyone', 'Poor is enough to grow faster'],
        ['Conditional', 'Countries with the same fundamentals reach the same level; others reach their own', 'What matters is distance from your own steady state'],
        ['Club', 'Only members with the right institutions and policies', 'Outside the club, poor countries can stay poor']
      ] } },
      { h3: 'What the evidence shows' },
      { p: 'Across all countries, there is little sign that the poorest reliably grow fastest, so absolute convergence does poorly as a general rule. Among countries with similar institutions, such as the developed economies in the decades after 1950, income gaps did narrow a great deal. Several East Asian economies joined them. That pattern fits conditional and club convergence.' },
      { h3: 'Two ways to catch up' },
      { list: [
        '**Capital deepening.** Poor countries have little capital per worker, so its marginal product is high. Merantia’s is `0.40 × 0.4138 = 16.6%` against Ostvale’s `0.30 × 0.3409 = 10.2%`. Each unit invested adds more output, so growth is faster for the same effort.',
        '**Borrowing technology.** Poor countries can copy or import what already exists. This raises TFP faster than inventing can. Merantia’s TFP grows 1.5% a year against 1.0% in Ostvale for this reason.'
      ] },
      { p: 'If growth in a poor country comes only from capital deepening, it slows as returns diminish, and the country stops short of the leaders. To close the whole gap it needs TFP to catch up as well. This is the test to apply to any fast grower: ask how much of the growth is technology.' },
      { worked: { title: 'Worked example: how long would Merantia take', setup: 'Income per person is 9,600 against 48,000. Per capita growth is 3.98% against 1.83%.',
        steps: [
          'Merantia must grow relative to Ostvale by a factor of `48,000 ÷ 9,600 = 5`',
          'Relative growth each year: `1.0398 ÷ 1.0183 = 1.0211`',
          'Years needed: `ln(5) ÷ ln(1.0398 ÷ 1.0183) = **77.0**`',
          'After ten years: `20% × (1.0398 ÷ 1.0183)^10 = **24.6%**` of Ostvale’s income'
        ],
        answer: 'Even a growth gap of more than two points takes about 77 years to close a fivefold income difference. And that assumes the gap in growth rates lasts, which the neoclassical model says it will not.' } },
      { p: 'So the realistic reading is more cautious. Merantia’s bonus from capital deepening will fade as `Y ÷ K` falls from 0.4138 towards 0.30. Its TFP growth will slow as it nears the frontier. Whether it finishes level with Ostvale depends on its saving, education, institutions and openness: conditional convergence.' },
      { h3: 'What policy can do' },
      { p: 'The lesson for a developing country is that being poor is an opportunity, not a promise. Policies that raise the odds are the ones from the second section: encourage saving and investment, build sound finance, protect property, educate broadly, and open up to trade, foreign capital and foreign technology. For an investor, evidence of these reforms is evidence that a country is joining the club.' },
      { trap: 'If the vignette says growth *rates* converge but income *levels* stay apart, that is conditional convergence, and it is what the neoclassical model predicts. Absolute convergence needs the levels to meet regardless of characteristics.' },
      { key: 'Absolute convergence says all poor countries catch up, conditional says each country goes to its own steady state, club says only those with the right institutions catch up; capital deepening starts the catch-up and imported technology completes it.' }
    ] },

    { id: 'open-economy', h: 'Trade openness, foreign capital and removing barriers', los: [11, 9, 8], blocks: [
      { p: 'So far each country has lived on its own. In a **closed economy** investment must equal domestic saving, because there is nobody else to borrow from. In an **open economy** goods, capital and ideas cross borders. That changes both the pace of growth and, in one of the theories, the long-run rate.' },
      { formula: 'Investment = Domestic saving + Net foreign capital inflow', name: 'How an open economy pays for investment', where: 'A net capital inflow is the mirror image of a current account deficit.' },
      { h3: 'What openness brings' },
      { list: [
        '**Capital.** Investment is no longer limited by domestic saving.',
        '**Specialisation.** Countries move workers and capital to the industries where they have a comparative advantage, so the same inputs produce more.',
        '**Ideas.** Imports, foreign firms and exporting all bring in better technology, which raises TFP.',
        '**Scale.** A larger market lets firms spread fixed costs, including R&D, over more sales.',
        '**Competition.** Weak domestic firms must improve or give way.'
      ] },
      { worked: { title: 'Worked example: Merantia opens to foreign capital', setup: 'Merantia invests 29% of output from its own saving. After it opens, foreign investors add 3% of GDP a year. Labour, TFP growth and `Y ÷ K = 0.4138` are unchanged at first.',
        steps: [
          'Investment rate: `29% + 3% = 32%`',
          'Growth of capital: `0.32 × 0.4138 − 0.05 = **8.24%**`, up from 7.0%',
          'Growth of capital per worker: `8.24% − 1.2% = 7.04%`',
          'Growth of output per worker: `1.5% + 0.40 × 7.04% = **4.32%**`, up from 3.82%',
          'Growth of output: `4.32% + 1.2% = **5.52%**`, up from 5.02%'
        ],
        answer: 'Foreign capital adds half a point to growth right away. Part of the extra income goes to the foreign owners as profits and interest, so residents gain less than GDP suggests.' } },
      { h3: 'What the neoclassical model expects in an open economy' },
      { p: 'Capital goes where its return is highest, which is where it is scarce. So capital should flow from rich countries to poor ones. The poor country gets capital deepening faster than its own saving allows, grows above its steady-state rate, and converges more quickly. During this phase it runs a trade deficit, because it is importing capital goods and paying with borrowed money.' },
      { p: 'As its capital stock builds up, the return falls towards the world level and the inflow slows. Later the country moves into trade surplus to pay interest and dividends to foreigners. Its long-run growth rate of income per person is still `θ ÷ (1 − α)`. **In the neoclassical model openness raises the level of income and the speed of convergence, but not the long-run growth rate.**' },
      { p: 'Reality is messier. Capital has often flowed from poor countries to rich ones, because high returns on paper are not worth much where property rights are weak. That is the club convergence point again: institutions decide whether the capital comes.' },
      { h3: 'What endogenous theory expects' },
      { p: 'In endogenous theory openness can raise the growth rate permanently, because it changes how fast knowledge grows. Three effects are named.' },
      { list: [
        '**Selection effect.** Foreign competition drives out less efficient firms and pushes the rest to innovate.',
        '**Scale effect.** Producers who can sell to the world have more to gain from innovation, so they do more of it.',
        '**Backwardness effect.** Less advanced countries and sectors catch up by learning from more advanced ones.'
      ] },
      { p: 'The theory also allows less happy outcomes. Opening up could push a poor country to specialise in industries where little is learned, or reduce the reward for innovation where local firms cannot compete. So the size of the gain depends on the starting point and on policies for education and technology.' },
      { h3: 'Two development strategies' },
      { p: 'An **inward-oriented** strategy, also called import substitution, protects domestic industries with tariffs and quotas so that the country makes for itself what it used to import.' },
      { p: 'An **outward-oriented** strategy ties the economy to world markets through exports, trade and foreign investment. Countries that chose the second have, on the whole, grown faster and closed more of the gap. Protected firms tended to stay small and inefficient, and consumers paid high prices.' },
      { h3: 'What happens when barriers come down' },
      { p: 'The exam wants the expected effects sorted under three headings, and it wants to know who gains and who loses. Take a trade and investment agreement between rich Ostvale and developing Merantia.' },
      { table: { caption: 'Removing barriers between a developed and a developing economy', head: ['Heading', 'Merantia (developing)', 'Ostvale (developed)'], rows: [
        ['Capital investment', 'Rises: foreign capital flows in, attracted by a high marginal product', 'Some investment moves abroad; owners earn more on it'],
        ['Profits', 'Exporters gain a larger market; protected firms lose their high margins', 'Exporters and multinationals gain; import-competing firms lose'],
        ['Employment', 'Grows in export industries, shrinks in protected ones', 'Moves to industries with a comparative advantage; losses are concentrated in some regions'],
        ['Wages', 'Rise as capital per worker and technology improve', 'Skilled workers tend to gain; pay in import-competing work comes under pressure'],
        ['Growth', 'Faster convergence, and higher TFP from imported technology', 'Smaller gain, from scale, competition and cheaper inputs']
      ] } },
      { p: 'Two points about timing. The costs come early and fall on a few people: closed factories and displaced workers. The gains arrive slowly and are spread over everyone: lower prices, better jobs, higher productivity. This is why trade reform is politically hard even when total gains are positive, and why retraining and support for displaced workers often go with it.' },
      { eg: 'When a big supermarket opens on the edge of a town, every shopper saves a little each week and hardly mentions it. The two shops that close make the front page. Both facts are true, and the town as a whole can still be better off.' },
      { h3: 'Reading a full growth vignette' },
      { p: 'You now have every tool the topic uses. A typical vignette describes two or three countries in a table and a few paragraphs. Work through it in this order.' },
      { list: [
        '**Weights.** Find α, or labour’s share, for each country.',
        '**Forecast.** Growth accounting if total capital is given, labour productivity if output per worker or capital per worker is given.',
        '**Quality.** Split the growth into capital deepening and TFP. The first fades and the second can last.',
        '**Steady state.** Compute `θ ÷ (1 − α) + n` and compare it with the forecast.',
        '**Catch-up.** Compare saving, institutions and openness to decide which convergence story fits.',
        '**Markets.** Turn the result into long-run share price growth, real rates, inflation pressure and credit quality.'
      ] },
      { trap: 'In the neoclassical model, opening to trade and capital gives a temporary boost to growth and a permanent boost to the level of income. Only endogenous theory allows a permanently higher growth rate. Match the answer to the theory the question names.' },
      { key: 'Openness adds foreign capital, technology, scale and competition; it speeds up convergence and raises income, with gains spread widely and losses concentrated in once-protected industries.' }
    ] }
  ],
  recap: [
    'Real GDP growth less population growth is roughly growth of income per person, and small differences compound into very large ones.',
    'Saving and investment, sound finance, secure institutions, education and health, sensible regulation and tax, and openness help growth; developing economies often lack several at once.',
    'Share prices grow with GDP, the profit share and the multiple; only GDP growth can continue for ever, and dilution reduces what the holder of existing shares receives.',
    'Higher potential growth means higher real interest rates and better credit quality, and the output gap points to inflation pressure and the direction of policy.',
    'Cobb-Douglas has constant returns to scale, diminishing returns to each input alone, and α equal to capital’s share of income.',
    'Capital deepening moves along the production function and fades; TFP growth shifts it upwards and can last.',
    'Potential growth is TFP growth plus α times capital growth plus `1 − α` times labour growth, or labour productivity growth plus labour force growth.',
    'Access to natural resources matters more than owning them, and a resource boom can hurt growth through Dutch disease.',
    'Population growth and immigration raise total GDP; rising participation helps income per person but only until the rate levels off.',
    'Human capital, ICT, infrastructure and research have spillovers, so markets invest too little in them and incentives can be justified.',
    'Classical theory predicts a return to subsistence as population grows; modern birth rates and technology contradict it.',
    'In the neoclassical steady state, output per worker grows at `θ ÷ (1 − α)` whatever the saving rate; saving changes the level.',
    'In endogenous theory there are no economy-wide diminishing returns to capital, so saving and R&D raise growth permanently.',
    'Convergence can be absolute, conditional or limited to a club, and openness to trade and capital makes it faster.'
  ],
  formulas: [
    ['Per capita growth', 'g_y = (1 + g_Y) ÷ (1 + g_N) − 1'],
    ['Stock market and GDP', '%ΔP ≈ %ΔGDP + %Δ(E ÷ GDP) + %Δ(P ÷ E)'],
    ['Expected equity return', 'E(R) = dy + Δ(P ÷ E) + i + g − ΔS'],
    ['Output gap', 'Gap = (Y_actual − Y_potential) ÷ Y_potential'],
    ['Government debt ratio', 'd_1 = d_0 × (1 + r) ÷ (1 + g) + pd'],
    ['Cobb-Douglas production function', 'Y = A × K^α × L^(1−α)'],
    ['Output per worker', 'y = A × k^α'],
    ['Marginal product of capital', 'MPK = α × Y ÷ K'],
    ['Growth accounting', 'ΔY ÷ Y = ΔA ÷ A + α × (ΔK ÷ K) + (1 − α) × (ΔL ÷ L)'],
    ['Labour productivity growth', 'Δy ÷ y = ΔA ÷ A + α × (Δk ÷ k)'],
    ['Potential GDP growth from productivity', 'ΔY ÷ Y = Δy ÷ y + ΔL ÷ L'],
    ['Growth of the capital stock', 'ΔK ÷ K = s × (Y ÷ K) − δ'],
    ['Steady-state growth of output per worker', 'Δy ÷ y = θ ÷ (1 − α)'],
    ['Steady-state growth of output', 'ΔY ÷ Y = θ ÷ (1 − α) + n'],
    ['Steady-state output-to-capital ratio', 'Ψ = (1 ÷ s) × (θ ÷ (1 − α) + δ + n)'],
    ['Growth of output per worker in transition', 'Δy ÷ y = θ ÷ (1 − α) + α × s × (Y ÷ K − Ψ)'],
    ['Endogenous growth', 'y = c × k; Δy ÷ y = s × c − δ − n']
  ],
  glossary: [
    ['Potential GDP', 'The largest output an economy can sustain without pushing inflation up.'],
    ['Output gap', 'Actual GDP less potential GDP, as a percentage of potential GDP.'],
    ['Purchasing power parity', 'The exchange rate at which the same basket of goods costs the same in two countries.'],
    ['Total factor productivity (TFP)', 'The scale factor in the production function that captures technology and efficiency.'],
    ['Solow residual', 'Output growth not explained by capital and labour, used as the estimate of TFP growth.'],
    ['Cobb-Douglas production function', 'A production function in which output equals TFP times capital and labour raised to powers that add to one.'],
    ['Constant returns to scale', 'Changing all inputs by some percentage changes output by the same percentage.'],
    ['Diminishing marginal productivity', 'Each extra unit of one input adds less output when the other inputs are fixed.'],
    ['Capital deepening', 'A rise in capital per worker, a movement along the production function.'],
    ['Labour productivity', 'Output per worker or per hour worked.'],
    ['Labour force participation rate', 'The share of the working-age population that is working or looking for work.'],
    ['Human capital', 'The knowledge, skills and health that make workers more productive.'],
    ['ICT capital', 'Information, computer and telecommunications equipment and software.'],
    ['Network externality', 'The benefit to every user that arises when more people use the same system.'],
    ['Dutch disease', 'A resource boom raises the currency and makes manufacturing uncompetitive.'],
    ['Steady state', 'The position in the neoclassical model where output and capital grow at the same rate.'],
    ['Endogenous growth', 'Growth explained inside the model by choices about research, education and capital.'],
    ['Absolute convergence', 'The claim that poor countries reach rich-country income whatever their characteristics.'],
    ['Conditional convergence', 'The claim that countries reach the same income only if their fundamentals are the same.'],
    ['Club convergence', 'The claim that only countries with suitable institutions and policies catch up.'],
    ['Import substitution', 'An inward-oriented strategy that protects domestic producers from imports.'],
    ['Relative dynamism', 'The part of economic growth that goes to new and unlisted firms, which existing shareholders do not receive.']
  ],
  checks: [
    ['(1.0203/1.002-1)*100', '1.83'], ['(1.0502/1.01-1)*100', '3.98'], ['5.02-2.03', '2.99'],
    ['10000*Math.pow(1.01,50)', '16446'], ['10000*Math.pow(1.02,50)', '26916'], ['10000*Math.pow(1.04,50)', '71067'], ['10000*Math.pow(1.07,50)', '294570'],
    ['240000/50', '4,800'], ['48000*0.2', '9,600'],
    ['(Math.pow(1.25,0.1)-1)*100', '2.26'], ['(Math.pow(1.2,0.1)-1)*100', '1.84'], ['4+(Math.pow(1.25,0.1)-1)*100+(Math.pow(1.2,0.1)-1)*100', '8.10'],
    ['(Math.pow(Math.pow(1.04,10)*1.5,0.1)-1)*100', '8.30'], ['(Math.pow(1.25,1/75)-1)*100', '0.30'], ['(Math.pow(1.2,1/75)-1)*100', '0.24'], ['4+(Math.pow(1.25,1/75)-1)*100+(Math.pow(1.2,1/75)-1)*100', '4.54'],
    ['2.5+2+2.03-1', '5.53'], ['2+4+5.02-4', '7.02'], ['2.5+2.03-1', '3.53'], ['2+5.02-4', '3.02'],
    ['0.5/(0.08-0.04)', '12.50'], ['0.5/(0.08-0.035)', '11.11'], ['((0.08-0.04)/(0.08-0.035)-1)*100', '−11.1'],
    ['(1034.2/1024-1)*100', '1.0'], ['90*1.035/1.04+1', '90.57'], ['90*1.035/1.03+1', '91.44'], ['90*1.035/1.03-90*1.035/1.04', '0.87'],
    ['717/1024', '0.70'], ['Math.pow(3000,0.3)', '11.0443'], ['Math.pow(10,0.7)', '5.0119'], ['18.5*Math.pow(3000,0.3)*Math.pow(10,0.7)', '1,024.0'], ['18.5*Math.pow(6000,0.3)*Math.pow(20,0.7)', '2,048.0'],
    ['(Math.pow(1.1,0.3)-1)*100', '2.90'], ['(Math.pow(1.1,0.7)-1)*100', '6.90'], ['18.5*Math.pow(3300,0.3)*Math.pow(10,0.7)', '1,053.7'], ['18.5*Math.pow(3000,0.3)*Math.pow(11,0.7)', '1,094.7'], ['0.3*1024/3000', '0.1024'],
    ['18.5*Math.pow(100,0.3)', '73.65'], ['18.5*Math.pow(200,0.3)', '90.67'], ['18.5*Math.pow(300,0.3)', '102.40'], ['18.5*Math.pow(400,0.3)', '111.63'], ['18.5*Math.pow(500,0.3)', '119.36'],
    ['20.35*Math.pow(100,0.3)', '81.01'], ['20.35*Math.pow(200,0.3)', '99.74'], ['20.35*Math.pow(300,0.3)', '112.64'], ['20.35*Math.pow(400,0.3)', '122.80'], ['20.35*Math.pow(500,0.3)', '131.30'],
    ['18.5*(Math.pow(200,0.3)-Math.pow(100,0.3))', '17.02'], ['18.5*(Math.pow(300,0.3)-Math.pow(200,0.3))', '11.73'], ['18.5*(Math.pow(400,0.3)-Math.pow(300,0.3))', '9.23'], ['18.5*(Math.pow(500,0.3)-Math.pow(400,0.3))', '7.73'],
    ['Math.pow(1.1,1/0.3)', '1.3740'], ['300*Math.pow(1.1,1/0.3)', '412.2'],
    ['1+0.3*2.5+0.7*0.4', '2.03'], ['1.5+0.4*7+0.6*1.2', '5.02'], ['3.1-0.35*4-0.65*0.9', '1.115'],
    ['1+0.3*(2.5-0.4)', '1.63'], ['1.5+0.4*(7-1.2)', '3.82'], ['1.2+0.3*2.5+0.7*-0.1', '1.88'], ['1.2+0.3*(2.5+0.1)', '1.98'],
    ['Math.pow(1.0203,5)', '1.1057'], ['1024*Math.pow(1.0203,5)', '1,132.2'], ['(1.0203*1.02-1)*100', '4.07'],
    ['10/21.33*100', '46.88'], ['102400*0.45', '46,080'], ['(0.45/(48000/102400)-1)*100', '−4.0'], ['(Math.pow(70.7/70,0.2)-1)*100', '0.2'], ['0.7*0.5', '0.35'],
    ['0.22*0.3409-0.05', '0.0250'], ['0.29*0.4138-0.05', '0.0700'], ['0.12/0.29', '0.4138'], ['0.075/0.22', '0.3409'], ['0.28+0.35', '0.63'],
    ['92+30-100', '22'], ['0.01/0.7+0.054', '0.068286'], ['1/0.7', '1.43'], ['1/0.7+0.4', '1.83'], ['(0.01/0.7+0.05+0.004)/0.22', '0.3104'], ['0.22/(0.01/0.7+0.054)', '3.22'],
    ['1.5/0.6', '2.50'], ['1.5/0.6+1.2', '3.70'], ['(0.025+0.05+0.012)/0.29', '0.30'], ['0.29/0.087', '3.33'], ['0.3*(0.01/0.7+0.054)/0.22*100', '9.31'], ['0.3*(0.01/0.7+0.054)/0.22*100-5', '4.31'],
    ['0.29*(0.12/0.29-0.3)*100', '3.30'], ['2.5+0.29*(0.12/0.29-0.3)*100', '5.80'], ['0.4*0.29*(0.12/0.29-0.3)*100', '1.32'],
    ['(0.01/0.7+0.054)/0.25', '0.2731'], ['0.25/(0.01/0.7+0.054)', '3.66'], ['100*(0.01+0.3*(0.25*(0.01/0.7+0.054)/0.22-0.054))', '1.71'], ['(Math.pow(0.25/0.22,0.3/0.7)-1)*100', '5.6'],
    ['100*(0.25*0.3104-0.054)', '2.36'], ['100*(0.22*0.3104-0.054)', '1.43'], ['(Math.pow(1.0236/1.0143,30)-1)*100', '31.5'],
    ['(function(){var z=0.0682857/0.22,g=0;for(var t=0;t<=10;t++){var k=0.25*z-0.054;g=0.01+0.3*k;z*=Math.exp(g-k);}return g*100;})()', '1.59'],
    ['(function(){var z=0.0682857/0.22,g=0;for(var t=0;t<=30;t++){var k=0.25*z-0.054;g=0.01+0.3*k;z*=Math.exp(g-k);}return g*100;})()', '1.49'],
    ['Math.pow(0.5,0.3/0.7)', '0.743'], ['0.4*0.4138*100', '16.6'], ['0.3*0.3409*100', '10.2'], ['1.0398/1.0183', '1.0211'], ['Math.log(5)/Math.log(1.0398/1.0183)', '77.0'], ['20*Math.pow(1.0398/1.0183,10)', '24.6'],
    ['(0.32*0.12/0.29-0.05)*100', '8.24'], ['(0.32*0.12/0.29-0.05)*100-1.2', '7.04'], ['1.5+0.4*((0.32*0.12/0.29-0.05)*100-1.2)', '4.32'], ['1.5+0.4*(0.32*0.12/0.29-0.05)*100+0.6*1.2', '5.52']
  ]
});
