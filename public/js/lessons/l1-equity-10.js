/* Level I Equity Investments, Learning Module 10: Company Analysis: Past, Present, and Future.
   Original teaching text written for this site. */
LESSON('r1-equity-10', {
  minutes: 105,
  why: 'A share is a slice of a business, so before anyone can say what the slice is worth, someone has to understand the business. This chapter shows you how to study one company from the first look to a conclusion: how it competes, what drives its sales, whether it can raise prices, what it keeps as profit, how much money it has to tie up, and who supplied that money. One invented company runs through every section, so by the end you will have seen a full study, not a list of ratios.',
  before: ['r1-corp-07', 'r1-corp-04', 'r1-corp-05', 'r1-corp-06', 'r1-equity-09'],
  outcomes: [
    'Explain a company’s competitive strategy and the position it holds in its industry',
    'Evaluate what drives a company’s revenue, how profitable its operations are, and how much power it has over its prices',
    'Evaluate a company’s working capital, its capital investments and its capital structure'
  ],
  parts: [
    { from: 'big-picture', h: 'Get to know the company', why: 'Numbers mean nothing until you know what the company does and how it tries to win, so the study starts with the business itself.' },
    { from: 'revenue-drivers', h: 'Follow the money coming in', why: 'A strategy has to show up in sales, so next you find out what moves revenue and how much of it is price.' },
    { from: 'profitability', h: 'See what the company keeps', why: 'Sales are only the start. Costs decide how much stays, and how sharply profit reacts when sales move.' },
    { from: 'working-capital', h: 'See what it takes to earn that profit', why: 'Profit needs money behind it. Now you measure how much is tied up, what it earns, and who supplied it.' },
    { from: 'looking-forward', h: 'Turn the past into a view of the future', why: 'With every piece understood, you can say what is likely to continue, put numbers on it, and reach a conclusion.' }
  ],
  sections: [
    { id: 'big-picture', h: 'What a company study is, and the company we will study', q: 'What do you need to find out before you can judge a business?',
      link: 'Every later step hangs on one plan, so the chapter starts with the plan and meets the company it will be used on.',
      los: [0, 1], blocks: [
      { h3: 'The idea: understand before you value' },
      { p: 'Suppose a friend offers to sell you a third of her café. You would not start with a formula. You would ask what the café sells, who comes in, why they do not go next door, what is left after rent and wages, how much new equipment it needs, and whether she owes the bank money. Only then would you talk about price.' },
      { p: 'Studying a listed company is the same conversation, held with documents instead of a friend. **Company analysis** is the work of explaining how a business makes money, why its results came out as they did, and what they are likely to be. Valuation comes afterwards and uses the answers.' },
      { def: ['Company analysis', 'The study of one company’s business, competitive position, results and finances, done to explain its past, judge its present and form a view of its future.'] },
      { h3: 'The elements, in a sensible order' },
      { p: 'A full study covers the elements below. The order matters, because each one explains the next. You cannot judge a margin until you know the strategy that is meant to produce it.' },
      { fig: { type: 'flow', title: 'The order of a company study', steps: [['Business and strategy', 'What it sells, and how it tries to beat rivals'], ['Revenue and pricing', 'What moves sales, and who controls the price'], ['Costs and profit', 'What is kept, and how sharply it can change'], ['Capital', 'Money tied up, what it earns, who supplied it'], ['Outlook', 'What should continue, with a range of outcomes']] } },
      { p: 'The study looks in three directions. The **past** shows which drivers really moved the results. The **present** shows how strong the company is today against its rivals. The **future** is a judgement, built from the first two, about which of those drivers will go on working.' },
      { h3: 'Where the facts come from' },
      { p: 'Good analysis checks what the company says about itself against what others see. Sources fall into four groups.' },
      { table: { caption: 'Sources of information for a company study', head: ['Source', 'Examples', 'Watch out for'], rows: [
        ['The company itself', 'Annual and interim reports, results calls, presentations, investor relations staff', 'Accounts are audited, but presentations are written to impress'],
        ['Free outside sources', 'Government statistics, trade bodies, regulators, news, rivals’ reports', 'Dates and definitions may not match'],
        ['Paid outside sources', 'Data platforms, market research, broker reports', 'Others have it too, so it is rarely an edge'],
        ['Your own research', 'Store visits, customer surveys, talks with suppliers', 'Slow, costly, and small samples can mislead']
      ] } },
      { trap: 'Your own research is allowed and valuable, but it has a legal limit. If a contact gives you important information that the public does not have, you may not trade on it. The ethics chapters set out that rule.' },
      { h3: 'Meet Osmere Paints' },
      { p: 'Our invented company, **Osmere Paints**, makes decorative wall paint in one factory. It has two product lines. **Osmere Home** is a well-known brand of premium paint for households, sold through do-it-yourself chains. **Osmere Pro** is everyday white and trade colours for professional painters, sold through the company’s own depots, mostly on 30 to 45 days’ credit.' },
      { p: 'Here is what the annual report shows for the last three years. Year 3 is the year just ended.' },
      { table: { caption: 'Osmere Paints: income statement as reported ($ million)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '620.0', '680.0', '742.0'],
        ['Cost of sales', '319.0', '357.3', '406.6'],
        ['Gross profit', '301.0', '322.7', '335.4'],
        ['Selling, distribution, marketing and admin costs', '211.0', '223.4', '236.8'],
        ['Operating profit', '90.0', '99.3', '98.6'],
        ['Interest', '6.0', '6.0', '9.0'],
        ['Profit before tax', '84.0', '93.3', '89.6'],
        ['Tax (25%)', '21.0', '23.3', '22.4'],
        ['Net income', '63.0', '70.0', '67.2']
      ] } },
      { p: 'Look at the last column. Sales rose by 62 million, yet operating profit fell slightly. The company’s own headline was "another year of record sales". Both statements are true. The rest of this chapter finds out what sits between them.' },
      { tip: 'Write down one puzzle after your first look at the accounts. "Why did record sales produce less profit?" is a better guide to a study than a checklist of forty ratios.' },
      { key: 'A company study runs from business and strategy, through revenue, profit and capital, to an outlook; each step explains the next, and valuation comes only after it.' }
    ] },

    { id: 'strategy', h: 'Competitive strategy: how a company tries to win', q: 'Why should a customer buy from this company and not from a rival?',
      link: 'You have the plan and the company’s numbers. The first step of the plan asks how the company tries to beat its rivals, because that tells you what its numbers ought to look like.',
      los: [0], blocks: [
      { h3: 'From business model to strategy' },
      { p: 'The Business Models chapter showed how to describe a company with five questions: who, what, where, how much and how. Osmere sells wall paint to households through shops, and to painters through depots. But its rivals could say much the same. **Competitive strategy** is what is meant to make the difference.' },
      { def: ['Competitive strategy', 'A company’s plan for earning better returns than its rivals: how it will give customers something they value, in a way that rivals find hard to match.'] },
      { h3: 'Two ways to win, two sizes of target' },
      { p: 'Think of three places to eat on one street. A canteen wins because it is the cheapest. A restaurant wins because the food is worth paying more for. A tiny place serves only vegan sushi and wins because nobody else on the street looks after that crowd. Almost every strategy is a version of these three.' },
      { list: [
        '**Cost leadership.** Be the lowest-cost producer in a broad market. The company can then charge a little less than rivals, or the same, and still make money. It needs scale, efficient plants, tight control of costs and a simple range.',
        '**Differentiation.** Offer something a broad set of buyers sees as better and will pay extra for: a brand, quality, design, service or technology. It needs constant spending on whatever makes the product different.',
        '**Focus** (also called niche). Serve one narrow group of buyers, one region or one use, better than the broad companies do. A focused company can win on low cost inside its niche or on differentiation inside it.'
      ] },
      { p: 'Differentiation pays only if the extra price is larger than the extra cost. Better tins and television adverts that add $1.00 a litre to cost and $0.60 to price are not a strategy. They are a hobby.' },
      { trap: 'Cost leadership is about having the lowest **cost**, not the lowest price. A company that sells cheaply without low costs is just giving its margin away. A cost leader may well charge the market price and keep the difference.' },
      { h3: 'Stuck in the middle' },
      { p: 'A company that is neither the cheapest to run nor special in the customer’s eyes is described as **stuck in the middle**. Price-conscious buyers go to the cost leader. Fussy buyers go to the brand. The company in between has to discount to keep its volume, with costs that cannot stand it.' },
      { h3: 'What a strategy looks like in the accounts' },
      { p: 'A strategy is a claim, and the accounts test it. If the claim is true, it leaves a fingerprint.' },
      { table: { caption: 'The fingerprint each strategy should leave', head: ['', 'Cost leadership', 'Differentiation', 'Focus'], rows: [
        ['Selling price', 'At or below the market', 'Above the market', 'Often far above, within the niche'],
        ['Gross margin', 'Modest', 'High', 'High if the niche is special'],
        ['Spending on brand or research', 'Low share of sales', 'High share of sales', 'High on the one thing that matters'],
        ['Use of assets', 'Plants run full; sales are high for each $ of assets', 'Lower sales for each $ of assets', 'Small asset base'],
        ['Main danger', 'A rival with even lower costs, or a new technology', 'Rivals copy it, or buyers stop caring', 'The niche is too small, or a big company enters it']
      ] } },
      { h3: 'Reading Osmere and its rivals' },
      { table: { caption: 'Four paint makers in the same market, Year 3', head: ['Company', 'Average price per litre', 'Gross margin', 'Operating margin', 'Strategy it fits'], rows: [
        ['Broadcoat', '$4.40', '33.0%', '12.0%', 'Cost leadership'],
        ['Osmere', '$6.63', '45.2%', '13.3%', 'Differentiation, at first sight'],
        ['Varro', '$5.60', '36.0%', '4.0%', 'Stuck in the middle'],
        ['Kindle & Rye', '$16.00', '58.0%', '19.0%', 'Focus: designer colours']
      ] } },
      { p: 'Broadcoat sells the cheapest paint of the four and still makes a 12.0% operating margin, so its costs must be low. Kindle & Rye charges almost four times as much and sells to a small group of design-minded buyers. Varro charges more than Broadcoat but earns a third of its margin. It has neither low costs nor a reason to be chosen.' },
      { p: 'Osmere is less simple. Home is a clear differentiator. Pro sells plain white paint to professionals who compare prices, and Broadcoat sells to the same people more cheaply. So Osmere is really two strategies under one roof: a strong brand, and a product that may itself be stuck in the middle. Keep that suspicion. The numbers will test it.' },
      { trap: 'Do not hand one label to a company with several lines. Strategy is judged line by line. A group average, such as Osmere’s $6.63 a litre, can describe a product that nobody actually sells.' },
      { key: 'A company wins by lower cost, by a difference buyers pay for, or by serving a niche; each leaves a fingerprint in prices, margins and asset use, and a company with none of them is stuck in the middle.' }
    ] },

    { id: 'position', h: 'Position in the industry: how strong is it today, and will it last?', q: 'Is the company winning, and what stops rivals from catching up?',
      link: 'Strategy says how the company means to win. Position says whether it is winning, so the next step compares it with the others in its market.',
      los: [0], blocks: [
      { h3: 'Position is relative' },
      { p: 'A runner’s time means little until you know the other times in the race. In the same way, a company’s **competitive position** is its standing against rivals: its share of the market, how that share is moving, and how well protected its profits are.' },
      { formula: 'Market share = Company sales in the market ÷ Total market sales', name: 'Market share', where: 'Use the same market, the same period and the same measure (money or units) on both lines.' },
      { h3: 'Share, and the direction it is moving' },
      { worked: { title: 'Worked example: Osmere’s market share', setup: 'The home market for decorative paint was worth $3,100 million in Year 1, $3,290 million in Year 2 and $3,470 million in Year 3. All of Osmere’s sales are in this market.',
        steps: [
          'Year 1: `620 ÷ 3,100 = **20.0%**`',
          'Year 2: `680 ÷ 3,290 = 20.7%`',
          'Year 3: `742 ÷ 3,470 = **21.4%**`',
          'Compare growth in Year 3: Osmere `742 ÷ 680 − 1 = 9.1%`, the market `3,470 ÷ 3,290 − 1 = 5.5%`'
        ],
        answer: 'Osmere grew faster than its market two years running, so its share rose by 1.4 percentage points. That looks like a company taking business from rivals. The next section will check how it was done.' } },
      { table: { caption: 'Market shares by value', head: ['Company', 'Year 1', 'Year 3', 'Direction'], rows: [
        ['Broadcoat', '31.0%', '32.0%', 'Leader, still gaining'],
        ['Osmere', '20.0%', '21.4%', 'Number two, gaining'],
        ['Varro', '17.1%', '14.7%', 'Losing'],
        ['Kindle & Rye', '1.9%', '2.6%', 'Small, gaining in its niche'],
        ['All others', '30.0%', '29.3%', 'Slowly shrinking']
      ] } },
      { p: 'Notice who is losing. Varro and the small makers are giving up share, while the two largest and the specialist gain. That fits the strategies: the middle is being squeezed from both ends.' },
      { trap: 'Growing sales do not prove a stronger position. In a market growing at 5.5%, a company growing at 4% is losing share, even though its sales are a record. Always set the company’s growth against the market’s growth.' },
      { h3: 'What protects the position' },
      { p: 'Good profits attract company. So the real question is what stops others from taking them. A **competitive advantage** is something a company has, or can do, that rivals cannot easily copy and that customers care about.' },
      { list: [
        '**Low cost** from size, location, process or cheap access to materials.',
        '**Intangible assets** such as a trusted brand, patents, or licences.',
        '**Switching costs:** money, time or risk that a customer faces when changing supplier.',
        '**Network effects:** each extra user makes the product better for the others.',
        '**Reach:** shelf space, depots or contracts that a newcomer would take years to build.'
      ] },
      { p: 'Test each claimed advantage with three plain questions. Do customers really value it? Is it rare among rivals? Would it be slow or costly to copy? If any answer is no, treat it as a nice feature and not as protection.' },
      { worked: { title: 'Worked example: testing Osmere’s claims', setup: 'The annual report lists two strengths: "the nation’s favourite paint brand" and "an unmatched depot network".',
        steps: [
          'Brand (Home): shoppers pay $9.00 a litre when plain paint costs about half of that, so they value it. Only Kindle & Rye has anything similar. It took decades of advertising to build. Three times yes.',
          'Depots (Pro): painters like a depot near the job, so they value it. But Broadcoat has more depots than Osmere, so it is not rare. A rival can rent a unit and stock it in months, so it is not hard to copy. One yes, two noes.'
        ],
        answer: 'Home has real protection. Pro has a useful service that rivals also offer. The word "unmatched" came from the company, not from the evidence.' } },
      { h3: 'One page to sum it up' },
      { p: 'Many analysts end this step with a **SWOT** table. Strengths and weaknesses are inside the company. Opportunities and threats are outside it, and mostly come from the industry work in the Industry and Competitive Analysis chapter (five forces and PESTLE).' },
      { table: { caption: 'Osmere in a SWOT table', head: ['', 'Helpful', 'Harmful'], rows: [
        ['Inside the company', '**Strengths:** Home brand; number two in the market', '**Weaknesses:** Pro has no clear edge; only one factory'],
        ['Outside the company', '**Opportunities:** Varro’s customers are up for grabs', '**Threats:** Broadcoat’s low prices; costly raw materials']
      ] } },
      { tip: 'If the company could change it by its own decision, it is a strength or a weakness. If it would happen whether or not the company existed, it is an opportunity or a threat.' },
      { key: 'Judge position by share and its direction against market growth, then ask whether each advantage is valued, rare and hard to copy.' }
    ] },

    { id: 'revenue-drivers', h: 'Revenue from the bottom up: price, volume and what was bought', q: 'What actually made sales go up?',
      link: 'Osmere seems to be gaining ground. Before believing it, take its sales apart and see what the growth was made of.',
      los: [1], blocks: [
      { h3: 'Sales are always something times something' },
      { p: 'If a taxi driver earned more this month, there are only a few possible reasons: more trips, longer trips or a higher fare. Each has a different future. Extra trips may come from a festival that is now over. A higher fare may stay for years. "Sales rose 9%" tells you nothing until you know which one it was.' },
      { p: 'A **revenue driver** is one of the things that, multiplied together, make up sales. The simplest pair is volume (units sold) and price (the average amount received per unit). Working from drivers like these up to the total is called **bottom-up** analysis.' },
      { formula: 'Revenue = Volume × Average selling price', name: 'The basic revenue split', vars: [['Volume', 'units sold in the period'], ['Average selling price', 'revenue divided by units, after discounts (ASP for short)']], where: 'For several products, work out each one and add them up.' },
      { h3: 'Picking the right units' },
      { p: 'The driver should be whatever the business really sells or uses to sell. Different industries have their own.' },
      { table: { caption: 'Natural revenue drivers in different businesses', head: ['Business', 'Revenue is roughly'], rows: [
        ['Maker of goods', 'Units × average price'],
        ['Shop chain', 'Number of shops × sales per shop'],
        ['Hotel', 'Rooms available × share of rooms filled × rate per night'],
        ['Airline', 'Seats flown × share of seats filled × average fare'],
        ['Subscription service', 'Average subscribers × monthly fee × 12'],
        ['Bank (lending)', 'Average loans × (lending rate − funding rate)']
      ] } },
      { h3: 'Osmere’s sales, line by line' },
      { table: { caption: 'Volumes and prices behind the revenue line', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Home: litres (million)', '40.0', '41.0', '42.0'],
        ['Home: price per litre', '$8.00', '$8.50', '$9.00'],
        ['Home revenue ($m)', '320.0', '348.5', '378.0'],
        ['Pro: litres (million)', '60.0', '65.0', '70.0'],
        ['Pro: price per litre', '$5.00', '$5.10', '$5.20'],
        ['Pro revenue ($m)', '300.0', '331.5', '364.0'],
        ['Total revenue ($m)', '620.0', '680.0', '742.0']
      ] } },
      { p: 'Home grows mostly by price: about one extra million litres a year, but 50 cents more on each. Pro looks like the opposite, a volume story: five extra million litres a year and only 10 cents more.' },
      { h3: 'Growth that was made and growth that was bought' },
      { p: 'A note in the accounts adds something the headline left out. On the first day of Year 3, Osmere paid $36 million for Fenn, a small rival with ten depots. Fenn’s customers bought 4.0 million of the 70.0 million Pro litres. **Organic growth** is growth from the business the company already had. **Acquired growth** comes from buying another business. You can buy sales whenever you have cash, so only organic growth says much about competitive strength.' },
      { formula: 'Organic growth = (This year’s revenue − Revenue from businesses bought in the year) ÷ Last year’s revenue − 1', name: 'Organic revenue growth', where: 'If sales abroad matter, also take out the effect of currency moves, by restating both years at the same exchange rates.' },
      { worked: { title: 'Worked example: where did the extra $62 million come from?', setup: 'Split Osmere’s Year 3 increase, `742 − 680 = 62`, into its causes. Value extra litres at last year’s price, and value the price rise on this year’s litres. All results in $ million.',
        steps: [
          'Home volume: `(42.0 − 41.0) × 8.50 = 8.5`',
          'Home price: `(9.00 − 8.50) × 42.0 = 21.0`',
          'Pro, bought with Fenn: `4.0 × 5.20 = 20.8`',
          'Pro, organic volume: the old business sold `70.0 − 4.0 = 66.0` million litres, so `(66.0 − 65.0) × 5.10 = 5.1`',
          'Pro price: `(5.20 − 5.10) × 66.0 = 6.6`',
          'Check the total: `8.5 + 21.0 + 20.8 + 5.1 + 6.6 = 62.0`',
          'Organic growth: `(742 − 20.8) ÷ 680 − 1 = **6.1%**`, against reported growth of 9.1%'
        ],
        answer: 'A third of the growth was bought. Of the organic part, the largest piece by far is Home’s price rise. Pro’s own volume grew only `66 ÷ 65 − 1 = 1.5%`. The "volume story" was mostly Fenn’s.' } },
      { fig: { type: 'bars', title: 'What made up Osmere’s $62 million of extra sales in Year 3', unit: '$', dp: 1, items: [['Home price', 21.0, 'million, the biggest single driver'], ['Pro, bought with Fenn', 20.8, 'million, paid for in cash'], ['Home volume', 8.5, 'million'], ['Pro price', 6.6, 'million'], ['Pro organic volume', 5.1, 'million']] } },
      { p: 'This changes the view of position too. Without Fenn, Osmere’s Year 3 share would have been `(742 − 20.8) ÷ 3,470 = 20.8%`, hardly more than the 20.7% of the year before. Osmere held its ground in Year 3. It did not storm ahead.' },
      { h3: 'Mix: the quiet third driver' },
      { p: 'Home’s price rose 5.9% and Pro’s rose 2.0%. Yet the average price across all litres went from `680 ÷ 106 = $6.42` to `742 ÷ 112 = $6.63`, a rise of only 3.3%. The reason is **mix**. More of the litres sold in Year 3 were cheap Pro litres, and that pulled the average down.' },
      { trap: 'A falling average price does not prove that a company cut its prices. It may simply be selling more of its cheaper product. Look at prices line by line before you say anything about pricing.' },
      { h3: 'Several years, and the quality of the sales' },
      { p: 'One year can mislead, so look at the growth rate over several, and ask about the quality of the sales. Do customers come back by themselves, or must each sale be won again? Does one customer make up a large share? For Osmere, one do-it-yourself chain sells 30% of all Home paint. That is a risk no growth rate will show.' },
      { tip: 'For growth over several years, use the compound rate. On the BA II Plus: `N = 2`, `PV = −620`, PMT = 0, `FV = 742`, then CPT I/Y gives **9.40%** a year for Osmere from Year 1 to Year 3.' },
      { key: 'Split sales into volume, price, mix and acquisitions by product; organic growth and its causes tell you about strength, and the headline rate does not.' }
    ] },

    { id: 'top-down', h: 'Revenue from the top down, and using both views', q: 'Do the company’s sales make sense given the size of its market?',
      link: 'Building sales up from litres shows the detail, but it can miss the forest. Starting from the whole market gives a second, independent look at the same number.',
      los: [1], blocks: [
      { h3: 'Start from the outside' },
      { p: 'Imagine guessing how much ice cream a kiosk sells. You could count its customers. Or you could start with how many people are on the beach, how many buy an ice cream, and what part of them pass this kiosk. The second way is **top-down**: begin with something large and outside the company, and narrow down to it.' },
      { list: [
        '**Growth relative to the economy.** Relate the company’s or market’s sales to the growth of nominal GDP (the value of all output, including inflation). For example: "paint sales grow in line with nominal GDP".',
        '**Market size and share.** Estimate the total market, then multiply by the share the company should hold.'
      ] },
      { formula: 'Revenue = Market size × Market share', name: 'Top-down revenue' },
      { h3: 'Splitting past growth the top-down way' },
      { p: 'The same identity explains history. Revenue grows because the market grew, because the company’s share changed, or both. In growth terms, multiply the two effects.' },
      { formula: '1 + g_revenue = (1 + g_market) × (1 + g_share)', name: 'Growth from market and share', vars: [['g_revenue', 'growth in company revenue'], ['g_market', 'growth in the size of the market'], ['g_share', 'percentage change in the share itself']] },
      { worked: { title: 'Worked example: market growth or share gain?', setup: 'In Year 3 the market grew from $3,290 million to $3,470 million, and Osmere’s sales from $680 million to $742 million.',
        steps: [
          'Company growth: `742 ÷ 680 = 1.0912`',
          'Market growth: `3,470 ÷ 3,290 = 1.0547`',
          'Share effect: `1.0912 ÷ 1.0547 = 1.0346`, so the share itself rose by about 3.5%',
          'Take out the 20.8 of sales that came with Fenn: `721.2 ÷ 680 = 1.0606`, and `1.0606 ÷ 1.0547 = 1.0056`'
        ],
        answer: 'Of 9.1% reported growth, about 5.5% came from a growing market and most of the rest was bought. The old business grew its share by only about half a percent. Bottom-up and top-down now tell the same story, which is what gives you confidence in it.' } },
      { trap: 'A share that goes from 20.7% to 21.4% has risen by 0.7 **percentage points**, but by about 3.5 **percent**. Read the option carefully: the exam uses both.' },
      { h3: 'Which view to use' },
      { table: { caption: 'Bottom-up, top-down and hybrid', head: ['', 'Bottom-up', 'Top-down', 'Hybrid'], rows: [
        ['Starts from', 'Units, prices, shops, capacity', 'The economy or the market', 'Both, set against each other'],
        ['Good at', 'Showing what management can change', 'Keeping the number realistic', 'Exposing hidden assumptions'],
        ['Weak at', 'Can add up to an impossible share', 'Hides new products and company changes', 'Takes more work']
      ] } },
      { p: 'Most analysts use a **hybrid**. They build the number one way and test it the other way. If a careful unit-by-unit build says sales will double, and the market grows at 5%, the top-down view shows the hidden claim: the company’s share must nearly double. Either there is a reason for that, or the build is wrong.' },
      { eg: 'The same check works at home. If you add up your plans for the weekend and get 31 hours of them in one day, each plan may be sensible, but the total is not.' },
      { p: 'The chapters on financial statement modelling and on forecasting in equity valuation use these same two routes to build forecasts. Here they do a different job: explaining what has already happened.' },
      { key: 'Top-down sales are market size times share; use them to test the bottom-up build, and to separate growth given by the market from growth won from rivals.' }
    ] },

    { id: 'pricing-power', h: 'Pricing power: who decides the price?', q: 'Can the company raise its prices without losing its customers?',
      link: 'The largest single piece of Osmere’s growth was a price rise. Whether that can go on depends on how much say the company has over its price.',
      los: [1, 0], blocks: [
      { h3: 'The idea' },
      { p: 'Two sellers face a 10% rise in their costs. A wheat farmer can do nothing: wheat has one market price, and buyers will not pay a cent more for hers. The only dentist in a small town puts up fees, and nearly every patient stays. The dentist has **pricing power** and the farmer has none.' },
      { def: ['Pricing power', 'The ability to set prices, and in particular to raise them, without losing so much volume that profit suffers.'] },
      { h3: 'Where it comes from' },
      { p: 'Pricing power comes from the market a company sells in and from its position inside that market. The economics chapter on market structures gives the full theory. This is the short version.' },
      { table: { caption: 'Market structure and power over price', head: ['Market', 'Sellers and product', 'Pricing power', 'Everyday case'], rows: [
        ['Perfect competition', 'Very many, identical product', 'None: price takers', 'Wheat'],
        ['Monopolistic competition', 'Many, slightly different products', 'Some, if the difference matters', 'Hairdressers'],
        ['Oligopoly', 'A few large sellers', 'Often good, unless one starts a price war', 'Airlines on one route'],
        ['Monopoly', 'One seller, no close substitute', 'Highest, though often regulated', 'Water supply']
      ] } },
      { list: [
        '**More pricing power:** a real difference from rivals, few substitutes, high switching costs, a cost that is small for the buyer, many small customers, industry capacity that is tight.',
        '**Less pricing power:** a product like everyone else’s, easy price comparison, a few powerful buyers, long fixed-price contracts, too much capacity in the industry, or a regulator who sets the tariff.'
      ] },
      { h3: 'How to see it in the numbers' },
      { p: 'Management will always say it has pricing power. The test is what happened when costs went up. Compare the change in price with the change in cost per unit, and look at volume afterwards. **Pass-through** is the part of a cost increase that the company managed to recover in its price.' },
      { formula: 'Pass-through = (Change in price per unit) ÷ (Change in variable cost per unit)', name: 'Cost pass-through', where: 'At 100% the profit on each unit stays the same in money. Above 100% it grows. Below 100% the company absorbs part of the increase.' },
      { p: 'Osmere’s report gives the cost of materials (resin, pigment and tins) per litre. Delivery adds $0.40 a litre in every year for both lines, so all of the change comes from materials.' },
      { table: { caption: 'Price and cost per litre at Osmere', head: ['', 'Year 1', 'Year 2', 'Year 3', 'Change over 2 years'], rows: [
        ['Home: price', '$8.00', '$8.50', '$9.00', '+$1.00'],
        ['Home: materials', '$2.60', '$2.80', '$3.05', '+$0.45'],
        ['Pro: price', '$5.00', '$5.10', '$5.20', '+$0.20'],
        ['Pro: materials', '$2.10', '$2.30', '$2.55', '+$0.45']
      ] } },
      { worked: { title: 'Worked example: pass-through in each line', setup: 'Use the change from Year 1 to Year 3.',
        steps: [
          'Home: `1.00 ÷ 0.45 = 2.22`, or **222%**',
          'Home volume over the same time: `42 ÷ 40 − 1 = +5.0%`, so customers stayed',
          'Pro: `0.20 ÷ 0.45 = 0.44`, or **44%**',
          'Pro organic volume: `66 ÷ 60 − 1 = +10.0%`, but with less profit on each litre'
        ],
        answer: 'Home put its price up by more than twice the extra cost and still sold more. That is pricing power. Pro recovered less than half of the same extra cost. A painter who can buy from Broadcoat at $4.40 will not accept more. The two-strategies suspicion from the strategy section has its first real evidence.' } },
      { trap: 'Passing on a cost rise in full keeps profit per unit the same, but the **margin percentage still falls**. If price goes from $10 to $11 and cost from $6 to $7, profit stays $4, and the margin drops from 40.0% to 36.4%. A lower percentage margin alone does not prove a loss of pricing power.' },
      { h3: 'What a price cut has to win back' },
      { p: 'Weak pricing power tempts managers to cut prices to win volume. A little arithmetic shows why this so often fails. What matters is the **contribution** from each unit, which is price minus variable cost. After a cut, you need enough extra units to make up for the smaller contribution on every unit you already sold.' },
      { formula: 'Extra volume needed = (Old contribution per unit) ÷ (New contribution per unit) − 1', name: 'Volume needed after a price cut' },
      { worked: { title: 'Worked example: should Pro cut its price by 3%?', setup: 'Pro sells at $5.20 with variable costs of `2.55 + 0.40 = $2.95` a litre. Fixed costs would not change.',
        steps: [
          'Contribution now: `5.20 − 2.95 = $2.25`',
          'New price: `5.20 × 0.97 = $5.044`',
          'New contribution: `5.044 − 2.95 = $2.094`',
          'Volume needed: `2.25 ÷ 2.094 − 1 = **7.4%**`'
        ],
        answer: 'A 3% price cut needs 7.4% more litres just to stand still, and that is if Broadcoat does not answer with a cut of its own. The thinner the contribution, the harder this gets.' } },
      { key: 'Pricing power is shown by raising prices faster than costs while customers stay; it comes from real differences and a favourable market structure, and it must be judged product by product.' }
    ] },

    { id: 'profitability', h: 'Operating profitability: what is kept, and where it is made', q: 'Out of each dollar of sales, how much stays, and which product earns it?',
      link: 'You know what drives sales and which prices can rise. The next question is the puzzle from the first look: why did the extra 62 million of sales not reach profit?',
      los: [1], blocks: [
      { h3: 'Three ways to sort the same costs' },
      { p: 'Look at your own monthly spending. You can sort it by purpose (home, travel, fun), by type (rent, food, fuel) or by whether it changes with what you do. The total is the same each time, but each sorting answers a different question. Company costs work the same way.' },
      { table: { caption: 'Three ways to classify operating costs', head: ['Sorted by', 'Typical lines', 'What it is good for'], rows: [
        ['**Function**', 'Cost of sales; selling, general and admin; research', 'Seeing gross profit; the most common layout in published accounts'],
        ['**Nature**', 'Materials, wages, rent, depreciation', 'Seeing exposure to input prices, such as resin or pay'],
        ['**Behaviour**', 'Variable, fixed', 'Predicting profit when volume changes; rarely published, so analysts estimate it']
      ] } },
      { h3: 'Margins from the published statement' },
      { p: 'A **margin** is a profit figure divided by revenue. Each one stops at a different depth, so a change in one but not in another shows where the trouble sits.' },
      { formula: 'Gross margin = Gross profit ÷ Revenue; Operating margin = Operating profit ÷ Revenue; EBITDA margin = EBITDA ÷ Revenue', name: 'Operating profitability margins', vars: [['Gross profit', 'revenue less cost of sales'], ['Operating profit', 'profit after all operating costs, before interest and tax (also called EBIT)'], ['EBITDA', 'operating profit with depreciation and amortisation added back']] },
      { table: { caption: 'Osmere’s margins (depreciation was $30.0m, $32.0m and $37.0m)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Gross margin', '48.5%', '47.5%', '45.2%'],
        ['Selling and admin costs ÷ revenue', '34.0%', '32.9%', '31.9%'],
        ['Operating margin', '14.5%', '14.6%', '13.3%'],
        ['EBITDA ($m)', '120.0', '131.3', '135.6'],
        ['EBITDA margin', '19.4%', '19.3%', '18.3%']
      ] } },
      { p: 'The fall is in **gross** margin: 48.5% to 45.2%. Selling and admin costs actually shrank as a share of sales and hid part of the damage. So the problem is price against the cost of making paint, not a bloated head office. EBITDA rose in money while operating profit fell in Year 3, so higher depreciation also took a bite.' },
      { trap: 'EBITDA leaves out depreciation, but machines really do wear out and must be replaced. In a business with a factory, a healthy EBITDA margin can sit on top of a poor operating margin. Use both, and do not treat EBITDA as cash flow.' },
      { h3: 'Sorting costs by behaviour' },
      { p: 'A **variable cost** rises and falls in total with the units sold: resin, tins, delivery. A **fixed cost** stays the same in total whatever is sold, within a normal range and time: rent, salaried staff, depreciation. Some costs are mixed, like a phone bill with a line charge and a price per call. Over a long enough time, every cost can be changed.' },
      { formula: 'Contribution = Revenue − Variable costs; Operating profit = Contribution − Fixed costs', name: 'The contribution view of profit' },
      { table: { caption: 'Osmere’s operating profit sorted by behaviour ($ million)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '620.0', '680.0', '742.0'],
        ['Materials', '230.0', '264.3', '306.6'],
        ['Delivery ($0.40 a litre)', '40.0', '42.4', '44.8'],
        ['Contribution', '350.0', '373.3', '390.6'],
        ['Contribution margin', '56.5%', '54.9%', '52.6%'],
        ['Fixed cash costs', '230.0', '242.0', '255.0'],
        ['Depreciation (fixed)', '30.0', '32.0', '37.0'],
        ['Operating profit', '90.0', '99.3', '98.6']
      ] } },
      { p: 'The puzzle is now solved in numbers. In Year 3 contribution grew by `390.6 − 373.3 = 17.3` million. Fixed costs, depreciation included, grew by `292.0 − 274.0 = 18.0` million. Each new dollar of sales brought in little, and more fixed cost was added to win it.' },
      { h3: 'Where the profit is made' },
      { p: 'One more cut is worth making. Charge each line with the fixed costs that exist only because of it: marketing for Home, depots for Pro. The factory, the head office and depreciation serve both, so they stay in the middle as shared costs.' },
      { worked: { title: 'Worked example: profit by product line, Year 3', setup: 'In Year 3, marketing for Home cost $25.0 million and the Pro depots cost $120.0 million. Shared fixed costs were $147.0 million.',
        steps: [
          'Home contribution per litre: `9.00 − 3.05 − 0.40 = $5.55`; in total `42 × 5.55 = 233.1`',
          'Home after its own fixed costs: `233.1 − 25.0 = **208.1**`',
          'Pro contribution per litre: `5.20 − 2.55 − 0.40 = $2.25`; in total `70 × 2.25 = 157.5`',
          'Pro after its own fixed costs: `157.5 − 120.0 = **37.5**`',
          'Together, less shared costs: `208.1 + 37.5 − 147.0 = 98.6`, which matches the accounts'
        ],
        answer: 'Home and Pro have nearly the same sales (378 and 364), but Home earns more than five times as much. The same sum for Pro was `60 × 2.50 − 106.0 = 44.0` in Year 1 and `65 × 2.40 − 113.0 = 43.0` in Year 2. So Pro sold 10 million more litres, bought a rival, and earns less than before.' } },
      { fig: { type: 'bars', title: 'Osmere Pro: more litres, less profit after its own fixed costs', unit: '$', dp: 1, items: [['Year 1', 44.0, 'million, from 60 million litres'], ['Year 2', 43.0, 'million, from 65 million litres'], ['Year 3', 37.5, 'million, from 70 million litres']] } },
      { tip: 'Before comparing years, take out one-off items: a factory fire, a big court settlement, a profit on selling a building. The question is what the business earns in a normal year. Be suspicious of a "one-off" that turns up every year.' },
      { key: 'Margins show where profit is being lost, cost behaviour shows why, and a split by product shows who earns it; Osmere’s growth came where contribution per litre is small and shrinking.' }
    ] },

    { id: 'operating-leverage', h: 'Operating leverage, scale and scope', q: 'If sales change by 1%, how much does profit change?',
      link: 'Costs are now sorted into variable and fixed. That sorting has a powerful use: it shows how violently profit will react when sales move.',
      los: [1], blocks: [
      { h3: 'The idea' },
      { p: 'A cinema pays for its building, its screen and its staff whether 20 people come or 200. Once those are covered, almost all of each extra ticket is profit. When the hall is half empty, almost all of each missing ticket is lost profit. **Operating leverage** is this effect: fixed costs make profit swing by more than sales do.' },
      { p: 'A street seller who pays for each umbrella as it is sold has almost no fixed cost. If sales halve, costs nearly halve too, and profit simply halves.' },
      { h3: 'Reaching the formula' },
      { p: 'Suppose volume rises by 1%, with prices, unit costs and fixed costs unchanged. Contribution also rises by 1%, because it is volume times a constant amount. Fixed costs do not move. So the whole extra 1% of contribution lands on operating profit. As a share of operating profit, that extra is bigger, because operating profit is smaller than contribution. How much bigger? Exactly contribution divided by operating profit.' },
      { formula: 'DOL = (% change in operating profit) ÷ (% change in units sold) = Contribution ÷ Operating profit', name: 'Degree of operating leverage', vars: [['DOL', 'percentage change in operating profit for each 1% change in volume'], ['Contribution', 'revenue minus variable costs'], ['Operating profit', 'contribution minus fixed operating costs, before interest and tax']] },
      { worked: { title: 'Worked example: Osmere’s operating leverage', setup: 'In Year 3, contribution was 390.6 and fixed operating costs were 292.0 ($ million). Find the DOL, then test it by letting volume fall by 5%.',
        steps: [
          'Operating profit: `390.6 − 292.0 = 98.6`',
          '`DOL = 390.6 ÷ 98.6 = **3.96**`',
          'Volume falls 5%: contribution becomes `390.6 × 0.95 = 371.07`',
          'Fixed costs stay: `371.07 − 292.0 = 79.07`',
          'Change in operating profit: `79.07 ÷ 98.6 − 1 = −19.8%`',
          'Check with the DOL: `3.96 × (−5%) = −19.8%`'
        ],
        answer: 'Each 1% of volume moves operating profit by about 4%. A mild 5% dip in paint sales removes a fifth of operating profit.' } },
      { fig: { type: 'line', title: 'A small move in volume makes a big move in operating profit', x: 'Change in volume (%)', y: 'Change (%)', xTicks: [-10, -5, 0, 5, 10], series: [{ name: 'Operating profit', pts: [[-10, -39.6], [-5, -19.8], [0, 0], [5, 19.8], [10, 39.6]] }, { name: 'Volume', pts: [[-10, -10], [-5, -5], [0, 0], [5, 5], [10, 10]], dash: true }], note: 'Year 3 figures, with prices, unit costs and fixed costs held still.' } },
      { h3: 'What the DOL does and does not tell you' },
      { list: [
        '**It belongs to one level of sales.** Close to breakeven, operating profit is tiny and the DOL is huge. Far above breakeven, it falls towards 1.',
        '**It works both ways.** High operating leverage is wonderful in good years and painful in bad ones.',
        '**It is a feature of the business.** Software, airlines, hotels and steel have high fixed costs. Traders, agents and staffing firms do not.'
      ] },
      { trap: 'Do not work out a DOL by comparing two real years. From Year 2 to Year 3 Osmere’s sales rose 9.1% and operating profit fell 0.7%. That does not mean the DOL is negative. Prices, unit costs and fixed costs all changed too, and the DOL holds them still.' },
      { h3: 'Price moves profit even more' },
      { p: 'A 1% rise in volume adds 1% of contribution: `390.6 × 0.01 = 3.9` million, or 4.0% of operating profit. A 1% rise in all prices adds 1% of **revenue** with no extra cost: `742 × 0.01 = 7.4` million, or 7.5% of operating profit. That is why the section on pricing power came first, and why analysts spend so long on price.' },
      { h3: 'Economies of scale' },
      { p: 'As a company grows, fixed costs are spread over more units, and it can buy in bulk. If the **average cost per unit** falls as output grows, there are **economies of scale**. Operating leverage is about profit when volume changes in the short run. Scale is about cost per unit as the whole company gets bigger.' },
      { worked: { title: 'Worked example: did Osmere’s growth bring scale?', setup: 'Total fixed costs were 260.0, 274.0 and 292.0 ($ million). Litres sold were 100, 106 and 112 (million).',
        steps: [
          'Year 1: `260 ÷ 100 = $2.60` a litre',
          'Year 2: `274 ÷ 106 = $2.58` a litre',
          'Year 3: `292 ÷ 112 = $2.61` a litre'
        ],
        answer: 'Volume grew 12% and fixed cost per litre did not fall. Every step up in volume needed more depots and staff. Costs that look fixed for one year have been rising in steps. The promise of scale has not come true so far.' } },
      { h3: 'Economies of scope' },
      { p: '**Economies of scope** arise when it is cheaper to make two products together than apart, because they share something. Home and Pro share a factory, a laboratory and a head office. This matters for any suggestion to sell Pro: the shared costs of 147.0 would not leave with it, and Home would have to carry them alone.' },
      { key: 'DOL is contribution divided by operating profit: the percentage change in operating profit for each 1% change in volume, at today’s sales level and with everything else held still.' }
    ] },

    { id: 'working-capital', h: 'Working capital: the money tied up in day-to-day trading', q: 'How much cash does the company have to leave lying around in order to trade?',
      link: 'So far profit has been counted without asking what it needs. The first need is close to the sales themselves: stock on the shelf and customers who have not paid yet.',
      los: [2], blocks: [
      { h3: 'The idea' },
      { p: 'You start selling T-shirts at weekend markets. You pay the printer today, the shirts sit in your room for three weeks, and a shop that takes fifty of them pays you a month later. You may be making a profit on each shirt, and still have no cash. The money is in the shirts and in the shop’s promise to pay.' },
      { p: 'For a company, that money is its **operating working capital**: inventory and receivables, less what it owes its suppliers. The Working Capital chapter in Corporate Issuers taught the measures. Here we use them to learn something about Osmere.' },
      { formula: 'Operating working capital = Receivables + Inventory − Payables', name: 'Operating working capital', vars: [['Receivables', 'sales made but not yet paid for by customers'], ['Inventory', 'materials and goods in stock'], ['Payables', 'purchases not yet paid for by the company']], where: 'Cash and short-term debt are left out, because they are about funding, not trading.' },
      { table: { caption: 'Osmere’s working capital at each year end ($ million)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Receivables', '62.0', '72.0', '92.0'],
        ['Inventory', '60.0', '72.0', '96.0'],
        ['Payables', '48.0', '54.0', '60.0'],
        ['Operating working capital', '74.0', '90.0', '128.0'],
        ['As a share of revenue', '11.9%', '13.2%', '17.3%']
      ] } },
      { p: 'Working capital normally grows with sales. The warning is the last row: it grew much **faster** than sales. In Year 1 each $100 of sales needed about $12 of it. In Year 3 it needed about $17.' },
      { h3: 'Which part is to blame?' },
      { p: 'Turn each balance into days, so that growth in the business does not blur the picture. As in the Corporate Issuers chapter, receivables are set against sales, and inventory and payables against cost of sales, using the average of the opening and closing balances.' },
      { formula: 'Cash conversion cycle = DSO + DOH − DPO', name: 'Cash conversion cycle', vars: [['DSO', 'days sales outstanding: average receivables ÷ revenue × 365'], ['DOH', 'days of inventory on hand: average inventory ÷ cost of sales × 365'], ['DPO', 'days payables outstanding: average payables ÷ cost of sales × 365']], where: 'Some analysts divide payables by purchases instead. Use whichever the question gives, and stay with it.' },
      { worked: { title: 'Worked example: Osmere’s cycle in Year 3', setup: 'Revenue was 742.0 and cost of sales 406.6 ($ million).',
        steps: [
          'Average receivables: `(72 + 92) ÷ 2 = 82`, so `DSO = 82 ÷ 742 × 365 = 40.3` days',
          'Average inventory: `(72 + 96) ÷ 2 = 84`, so `DOH = 84 ÷ 406.6 × 365 = 75.4` days',
          'Average payables: `(54 + 60) ÷ 2 = 57`, so `DPO = 57 ÷ 406.6 × 365 = 51.2` days',
          'Cycle: `40.3 + 75.4 − 51.2 = **64.5** days`'
        ],
        answer: 'From paying for materials to collecting cash takes a little over two months.' } },
      { table: { caption: 'The cycle over two years (days)', head: ['', 'Year 2', 'Year 3', 'Change'], rows: [
        ['DSO', '36.0', '40.3', '+4.3'],
        ['DOH', '67.4', '75.4', '+8.0'],
        ['DPO', '52.1', '51.2', '−0.9'],
        ['Cash conversion cycle', '51.3', '64.5', '+13.2']
      ] } },
      { h3: 'What the days are saying' },
      { list: [
        '**Customers are paying more slowly.** Home is sold to a few large chains on steady terms, so the change is probably in Pro. Asked on the results call, management said painters were offered "more flexible terms". Easier credit is a hidden price cut.',
        '**Stock is sitting longer.** Part of it is materials bought early because prices were rising. Part is stock for the new depots. If some of it is paint that is not selling, a write-down may follow.',
        '**Suppliers are paid at the same speed.** The company has not leaned on its suppliers to help itself out, which is a good sign.'
      ] },
      { worked: { title: 'Worked example: how much cash did the slippage cost?', setup: 'Suppose working capital had stayed at the Year 2 level of 13.2% of revenue.',
        steps: [
          'Expected level in Year 3: `90 ÷ 680 × 742 = 98.2`',
          'Actual level: 128.0',
          'Extra cash tied up: `128.0 − 98.2 = **29.8**`'
        ],
        answer: 'Nearly $30 million went into slower-moving stock and slower-paying customers. That is almost half of the year’s net income of $67.2 million, and it had to come from somewhere.' } },
      { trap: 'More working capital is not always bad, and less is not always good. A company that runs its stock too low loses sales, and one that pays suppliers very late may be short of cash. Ask **why** the days changed. Also, some businesses, such as supermarkets, sell for cash before they pay suppliers. Their cycle can be negative, and growth then brings cash in.' },
      { key: 'Watch working capital as a share of sales and in days; when it grows faster than sales, find out whether customers, stock or suppliers caused it, because growth bought with easy credit is weaker growth.' }
    ] },

    { id: 'capital-investment', h: 'Capital investments: judging the big spending decisions', q: 'Is the money going into factories and takeovers likely to earn its keep?',
      link: 'Working capital is the small change tied up in trading. The larger sums go into plants, depots and other companies, and those choices shape results for years.',
      los: [2], blocks: [
      { h3: 'Keeping up and moving forward' },
      { p: 'A household replaces a worn-out boiler and builds an extra room. Both are spending on the house, but the first keeps things as they are and the second adds something. Companies are the same. **Maintenance** spending replaces what wears out. **Growth** spending adds capacity, products or markets.' },
      { p: 'Accounts rarely show the split, so analysts estimate it. Depreciation is a rough guide to what replacement costs, though it runs low when prices have risen since the assets were bought. Capital spending (**capex**) far above depreciation means that the company is expanding.' },
      { worked: { title: 'Worked example: how hard is Osmere expanding?', setup: 'Capex was $50 million in Year 2 and $100 million in Year 3. Depreciation was $32 million and $37 million. In Year 3, $70 million of the capex was the first payment on a second factory.',
        steps: [
          'Year 2: `50 ÷ 32 = 1.56` times depreciation',
          'Year 3: `100 ÷ 37 = 2.70` times depreciation',
          'Year 3 without the new factory: `100 − 70 = 30`, about the same as depreciation'
        ],
        answer: 'Existing sites are being kept up, and nearly everything above that is one large bet: the new factory.' } },
      { h3: 'Questions to ask about any large investment' },
      { list: [
        '**Does it fit the strategy?** Spending should strengthen the thing the company claims to be good at.',
        '**What has to go right?** Turn the project into a number of units, shops or customers, and ask whether that is likely.',
        '**What does it do to fixed costs?** A new plant raises operating leverage from the day it opens.',
        '**How did the last ones turn out?** Management’s record is the best evidence about its forecasts.',
        '**What is the alternative?** Cash can also reduce debt, or go back to shareholders as dividends or share repurchases.'
      ] },
      { h3: 'Testing the new factory' },
      { p: 'The factory will cost $120 million in all and open halfway through Year 4. It adds 30 million litres to the present capacity of 118 million. It will cost $8 million a year to run, before materials, and will be depreciated over 15 years. Investors require 9% a year after tax on money put into Osmere. (That is the company’s weighted average cost of capital, from the Capital Structure chapter.)' },
      { worked: { title: 'Worked example: what has to be true for the factory to pay?', setup: 'Find the contribution the factory must bring in each year, then how many litres that takes. This is a simple first-year test, not a full net present value.',
        steps: [
          'After-tax profit needed: `120 × 9% = 10.8`',
          'Before 25% tax: `10.8 ÷ 0.75 = 14.4`',
          'Depreciation: `120 ÷ 15 = 8.0`',
          'New fixed costs: `8.0 + 8.0 = 16.0`',
          'Contribution needed: `14.4 + 16.0 = **30.4**`',
          'If it all came from Pro at $2.25 a litre: `30.4 ÷ 2.25 = 13.5` million litres',
          'If it all came from Home at $5.55 a litre: `30.4 ÷ 5.55 = 5.5` million litres'
        ],
        answer: 'The factory does not need to be full. It needs 13.5 million more Pro litres, or 5.5 million more Home litres, or some mixture. All of them must be litres that the old factory could not have made.' } },
      { p: 'Now set that against the growth we measured. The two lines together added about 2 million organic litres in Year 3. The old factory made 112 million litres and can make 118 million, so it still has room for `(118 − 112) ÷ 2 = 3` more years at that pace. One extra million litres of each line brings `5.55 + 2.25 = 7.80` of contribution a year. So even once the old plant is full, it takes `30.4 ÷ 7.80 = 3.9` more years to reach the target.' },
      { p: 'The conclusion is not that the factory is a mistake. It is that the plan needs much faster growth than Osmere has produced by itself. Either management expects to buy more companies like Fenn, or it sees something we do not. That is the first question to put to it.' },
      { h3: 'Checking a takeover afterwards' },
      { worked: { title: 'Worked example: did Fenn earn its price?', setup: 'Osmere paid $36 million: $10 million for equipment and $26 million recorded as goodwill, the amount paid above the value of the identifiable net assets. Fenn brought 4.0 million litres, and its depots cost about $4.0 million a year.',
        steps: [
          'Contribution: `4.0 × 2.25 = 9.0`',
          'After its own fixed costs: `9.0 − 4.0 = 5.0`',
          'After 25% tax: `5.0 × 0.75 = 3.75`',
          'Return on the price paid: `3.75 ÷ 36 = **10.4%**`'
        ],
        answer: 'Just above the 9% that investors require, before counting the depreciation of Fenn’s equipment. An acceptable purchase, not a brilliant one. It bought volume, and it did not change what Pro is.' } },
      { trap: 'An acquisition always raises sales and nearly always raises total profit. Neither proves that it was worth the price. The test is the profit it added compared with everything that was paid for it, goodwill included.' },
      { key: 'Split spending into upkeep and growth, turn each big project into "what has to be true", and compare that with what the company has actually achieved.' }
    ] },

    { id: 'roic', h: 'Return on invested capital: does the whole machine pay?', q: 'For all the money put into the business, how good is the profit?',
      link: 'You have judged two single investments. Now add everything together, trading money and long-lived assets alike, and ask what the whole of it earns.',
      los: [2, 1], blocks: [
      { h3: 'The idea' },
      { p: 'Two sisters each make $10,000 a year from a side business. One uses a $5,000 sewing machine. The other needed a $200,000 workshop. Same profit, very different businesses. Profit has to be judged against the money it needed.' },
      { p: '**Return on invested capital (ROIC)** does this for a company. The Capital Investments chapter in Corporate Issuers introduced it from the funding side: long-term debt plus equity. Here we count the same money from the other side, by what it was spent on. That lets us see **which** use of capital is causing a change.' },
      { formula: 'ROIC = NOPAT ÷ Average invested capital', name: 'Return on invested capital', vars: [['NOPAT', 'operating profit × (1 − tax rate): profit for lenders and owners together'], ['Invested capital', 'operating working capital + property, plant and equipment + goodwill']], where: 'Counted this way, spare cash is left out, because it is not being used in the operations. Definitions vary, so keep to one when you compare years or companies.' },
      { table: { caption: 'Osmere’s invested capital at each year end ($ million)', head: ['', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Operating working capital', '74.0', '90.0', '128.0'],
        ['Property, plant and equipment', '250.0', '268.0', '341.0'],
        ['Goodwill', '40.0', '40.0', '66.0'],
        ['Invested capital', '364.0', '398.0', '535.0']
      ] } },
      { p: 'Each line ties to something you already know. In Year 3, plant went from 268.0, plus capex of 100.0, plus 10.0 from Fenn, less depreciation of 37.0, to 341.0. Goodwill rose by the 26.0 paid for Fenn.' },
      { worked: { title: 'Worked example: Osmere’s ROIC in two years', setup: 'Tax rate 25%, amounts in $ million.',
        steps: [
          'Year 2 NOPAT: `99.3 × 0.75 = 74.5`; average capital: `(364 + 398) ÷ 2 = 381.0`',
          'Year 2: `ROIC = 74.5 ÷ 381.0 = **19.5%**`',
          'Year 3 NOPAT: `98.6 × 0.75 = 73.95`; average capital: `(398 + 535) ÷ 2 = 466.5`',
          'Year 3: `ROIC = 73.95 ÷ 466.5 = **15.9%**`'
        ],
        answer: 'Osmere used $85.5 million more capital on average and made slightly less profit with it.' } },
      { h3: 'Margin or turnover?' },
      { formula: 'ROIC = (NOPAT ÷ Revenue) × (Revenue ÷ Average invested capital)', name: 'ROIC as margin times turnover', where: 'The first part is the after-tax operating margin. The second is capital turnover: sales for each $1 of capital.' },
      { table: { caption: 'Why ROIC fell', head: ['', 'After-tax margin', 'Capital turnover', 'ROIC'], rows: [
        ['Year 2', '10.95%', '1.785', '19.5%'],
        ['Year 3', '9.97%', '1.591', '15.9%']
      ] } },
      { p: 'Both parts fell. Margin fell because Pro’s contribution was squeezed. Turnover fell because of slower-moving working capital, the goodwill paid for Fenn, and a factory that has cost money but has not made a litre. This split also ties back to strategy: a differentiator earns its ROIC mainly through margin, a cost leader mainly through turnover.' },
      { h3: 'Be fair, then be strict' },
      { p: 'Be fair first. The $70 million already spent on the new factory cannot have earned anything yet. Leave it out, and average capital is `(398 + 465) ÷ 2 = 431.5`, so ROIC is `73.95 ÷ 431.5 = 17.1%`. The unfinished factory explains part of the fall, but only part.' },
      { p: 'Now be strict. Against a 9% cost of capital, even 15.9% creates value. **Economic profit** puts it in money: the gap between ROIC and the cost of capital, times the capital used.' },
      { formula: 'Economic profit = (ROIC − WACC) × Average invested capital', name: 'Economic profit', vars: [['WACC', 'weighted average cost of capital: the average return that lenders and owners require']] },
      { worked: { title: 'Worked example: is Osmere still creating value?', setup: 'Use a WACC of 9%. The same answer comes from NOPAT less a charge for capital.',
        steps: [
          'Year 2: `74.475 − 9% × 381.0 = 74.475 − 34.29 = 40.2`',
          'Year 3: `73.95 − 9% × 466.5 = 73.95 − 41.985 = 32.0`'
        ],
        answer: 'Value is still being created each year, but about $8 million less of it. The average is good because Home is good. The newest money is not earning at the old rate.' } },
      { trap: 'ROIC above the cost of capital does not mean that the latest investments are good. An old, strong product can carry weak new projects for years. Always ask what the **extra** capital earned: here, 85.5 million more average capital came with no extra profit at all.' },
      { key: 'ROIC compares after-tax operating profit with the capital used; split it into margin and turnover to find the cause of a change, and compare it with the cost of capital to see whether value is created.' }
    ] },

    { id: 'capital-structure', h: 'Capital structure: who supplied the money, and is it safe?', q: 'Has the company borrowed a sensible amount for a business like this?',
      link: 'Capital grew by far more than profit could supply. So somebody else paid, and how they were brought in decides how much risk the owners now carry.',
      los: [2], blocks: [
      { h3: 'Where the money came from' },
      { p: 'If a friend buys a car that costs more than she earns in a year, you know there is a loan somewhere. A **sources and uses** table does this for a company. The cash flow statement has every line of it. You only sort the lines into money in and money out.' },
      { table: { caption: 'Osmere’s sources and uses of cash, Year 3 ($ million)', head: ['Sources', 'Amount', 'Uses', 'Amount'], rows: [
        ['Net income', '67.2', 'Rise in working capital', '38.0'],
        ['Depreciation added back', '37.0', 'Capex', '100.0'],
        ['New borrowing', '90.0', 'Purchase of Fenn', '36.0'],
        ['Cash balance run down', '13.4', 'Dividends', '33.6'],
        ['**Total**', '**207.6**', '**Total**', '**207.6**']
      ] } },
      { p: 'The business itself produced `67.2 + 37.0 − 38.0 = 66.2` million after feeding its working capital. It spent 136.0 on capex and Fenn, and paid 33.6 to shareholders. Nearly all of the gap was borrowed. A year earlier the same business paid for everything itself and borrowed nothing.' },
      { h3: 'How much debt is there now?' },
      { p: '**Capital structure** is the mix of debt and equity that funds a company. The Capital Structure chapter in Corporate Issuers explains why the mix matters and what an ideal one would be. An outside analyst asks two practical questions: how much debt is there compared with the business, and how easily can it be served?' },
      { formula: 'Net debt = Total debt − Cash; Interest coverage = Operating profit ÷ Interest expense', name: 'Two everyday debt measures' },
      { table: { caption: 'Osmere’s borrowing before and after its expansion', head: ['', 'Year 2', 'Year 3'], rows: [
        ['Total debt ($m)', '120.0', '210.0'],
        ['Cash ($m)', '40.0', '26.6'],
        ['Net debt ($m)', '80.0', '183.4'],
        ['Equity ($m)', '318.0', '351.6'],
        ['Debt ÷ equity', '0.38', '0.60'],
        ['Net debt ÷ EBITDA', '0.61', '1.35'],
        ['Interest coverage', '16.6', '11.0']
      ] } },
      { p: 'Debt has jumped, but from a low level. Coverage of 11.0 means that operating profit could fall by about nine tenths before it failed to cover the interest. On these numbers Osmere is far from trouble. The question is what happens in a bad year, and that depends on the business as well as on the debt.' },
      { h3: 'Two kinds of leverage multiply' },
      { p: 'Fixed operating costs make operating profit swing more than sales. Interest is a fixed cost too, one step lower down, so it makes net income swing more than operating profit. The second effect is **financial leverage**.' },
      { formula: 'DFL = (% change in net income) ÷ (% change in operating profit) = Operating profit ÷ (Operating profit − Interest)', name: 'Degree of financial leverage', where: 'The tax rate is assumed constant, so it cancels out.' },
      { formula: 'DTL = DOL × DFL = Contribution ÷ (Operating profit − Interest)', name: 'Degree of total leverage', vars: [['DTL', 'percentage change in net income for each 1% change in units sold']] },
      { worked: { title: 'Worked example: from a litre of paint to net income', setup: 'Year 3: contribution 390.6, operating profit 98.6, interest 9.0 ($ million).',
        steps: [
          '`DFL = 98.6 ÷ (98.6 − 9.0) = 98.6 ÷ 89.6 = **1.10**`',
          '`DTL = 390.6 ÷ 89.6 = **4.36**`',
          'Check: `3.9615 × 1.1004 = 4.36`',
          'So 5% fewer litres would cut net income by `5% × 4.36 = 21.8%`'
        ],
        answer: 'Most of the swing comes from the business (3.96) and little from the debt (1.10). That is the healthy way round. A company whose operations already swing this much should be careful about adding more swing with debt.' } },
      { tip: 'A useful rule of thumb: the more a company’s operating profit jumps about, the less debt it can safely carry. Steady utilities borrow a lot. Cyclical companies with high fixed costs should borrow little.' },
      { h3: 'Stress it' },
      { worked: { title: 'Worked example: a housing slump', setup: 'People paint when they move house. Suppose volume falls by 15%. A full year of interest on the new debt, at 5.5%, is `210 × 5.5% = 11.55`. The loan agreement says that net debt must stay below 3.0 times EBITDA. Such a promise to lenders is called a **covenant**.',
        steps: [
          'Lost contribution: `390.6 × 15% = 58.6`',
          'Operating profit: `98.6 − 58.6 = 40.0`',
          'Interest coverage: `40.0 ÷ 11.55 = **3.5**`',
          'EBITDA: `135.6 − 58.6 = 77.0`',
          'Net debt to EBITDA: `183.4 ÷ 77.0 = **2.4**`'
        ],
        answer: 'Osmere bends but does not break: interest is covered and the covenant holds. But the slump would use up much of the room. A second borrowed takeover, with the factory still to finish, would be a different matter.' } },
      { h3: 'The questions ratios do not answer' },
      { list: [
        '**When is it due?** Debt that must all be repaid next year is riskier than the same amount spread over ten.',
        '**Is it matched?** Long-lived assets should be funded with long-term money, and debt is best kept in the currency the company earns.',
        '**Is the rate fixed or floating?** Floating-rate debt costs more as soon as market rates rise.',
        '**What else is a debt in disguise?** Leases and pension promises are also fixed claims.',
        '**Could it be too little?** Interest is usually tax-deductible, so a very steady company with no debt may be funding itself in an expensive way.'
      ] },
      { trap: 'A rise in return on equity is not always good news. Extra debt can lift ROE while the business gets no better, or even worse. Look at ROIC first, which debt does not flatter, and then at leverage.' },
      { key: 'Use sources and uses to see who paid for growth, then judge debt against how unsteady the business is: total leverage is operating leverage times financial leverage.' }
    ] },

    { id: 'looking-forward', h: 'From what happened to what should continue', q: 'Which parts of the past can you expect to see again?',
      link: 'Every piece of Osmere has now been explained: strategy, sales, prices, costs and capital. An explained past is what makes a sensible view of the future possible.',
      los: [0, 1, 2], blocks: [
      { h3: 'Do not extend the line; extend the reason' },
      { p: 'A child who grew six centimetres last year will not be four metres tall at fifty. We know that because we understand **why** children grow, and when the reason stops. Company results are the same. Simply carrying on last year’s growth rate assumes that its causes will all repeat.' },
      { p: 'So go through the drivers one at a time and ask three things. What caused it? Is that cause still there? What could stop it?' },
      { table: { caption: 'Osmere’s drivers: from past to future', head: ['Driver', 'What the past showed', 'Will the cause last?', 'View'], rows: [
        ['Home price', 'Up 50 cents a year, customers stayed', 'Brand is strong, but Home now costs twice as much as Broadcoat', 'Rises continue, more slowly'],
        ['Home volume', 'About 1 million litres a year', 'Yes, a mature market', 'The same again'],
        ['Pro volume', '1 million organic; 4 million bought', 'Organic, yes. Buying needs cash or debt', 'About 1 million a year'],
        ['Pro price', 'Recovers under half of cost rises', 'No advantage to change it', 'Just keeps up with cost'],
        ['Material cost', 'Up 45 cents in two years', 'Follows world resin prices', 'Slower rise; the biggest unknown'],
        ['Fixed costs', 'Rise in steps with depots', 'New factory adds 16.0 a year', 'Up sharply'],
        ['Capital', 'Growing much faster than sales', 'Factory finished in Year 4', 'Peaks, then eases']
      ] } },
      { h3: 'Three pulls on any forecast' },
      { list: [
        '**Competition pulls high returns down.** Margins and ROIC well above rivals’ attract copies and price cuts, so over the years they tend to drift towards the industry’s usual level. This is called **mean reversion**. The stronger the protection found in the position section, the slower the drift.',
        '**Size pulls growth down.** A company with 2% of a market can double. A company with 40% can hardly do so. In the very long run, no company can grow faster than the economy for ever.',
        '**The cycle pulls both ways.** A boom year is a bad base for a forecast, and so is a slump year. Start from a normal year.'
      ] },
      { h3: 'Using what management says' },
      { p: 'Many companies give **guidance**: a range for next year’s sales, margins or capex. Use it as evidence, not as an answer. Managers know more than you do, but they are also optimistic, and some set an easy target so that they can beat it. Check how close past guidance came, and check that the pieces fit together.' },
      { eg: 'Osmere’s management expects "sales growth of 8 to 10% and a return to a 15% operating margin". Our work says organic growth was 6.1%, Home’s price rises are due to slow, and the new factory adds fixed cost. Unless another takeover is planned, the guidance does not fit the drivers.' },
      { h3: 'How far ahead?' },
      { p: 'The useful period depends on the business and on the purpose. It should at least reach past any unusual stretch, such as a factory being built, to a normal year. For a cyclical company it should cover a full cycle. The forecasting chapters treat the choice of horizon in detail.' },
      { trap: 'When a question describes a company with a very high margin, no patents, no brand and easy entry, the sensible forecast is a **falling** margin, however good the record. A high margin with strong protection may be held for longer.' },
      { key: 'Forecast the causes, not the trend: for each driver say what caused it, whether the cause will last and what could stop it, and expect unprotected high returns to fade.' }
    ] },

    { id: 'outlook', h: 'Putting numbers on next year', q: 'What does our view of each driver add up to?',
      link: 'You now have an opinion about each driver. Putting numbers on those opinions shows whether they hold together.',
      los: [1, 2], blocks: [
      { h3: 'The assumptions, one line each' },
      { p: 'This is a short outlook, not a full model. The Financial Statement Forecasting chapter shows how to build that. The purpose here is to see what the study implies. Every assumption below comes straight from the table of drivers.' },
      { table: { caption: 'Osmere’s Year 4 assumptions (base case)', head: ['Driver', 'Year 3', 'Year 4', 'Reason'], rows: [
        ['Home litres (m)', '42.0', '43.0', 'Steady 1 million more'],
        ['Home price', '$9.00', '$9.30', 'Smaller rise than before'],
        ['Pro litres (m)', '70.0', '71.0', 'Organic only'],
        ['Pro price', '$5.20', '$5.35', 'Just ahead of cost'],
        ['Materials a litre (Home, Pro)', '$3.05, $2.55', '$3.15, $2.65', 'Up 10 cents each'],
        ['Delivery a litre', '$0.40', '$0.40', 'Unchanged for years'],
        ['Fixed cash costs ($m)', '255.0', '267.0', 'About 3% more, plus half a year of factory costs'],
        ['Depreciation ($m)', '37.0', '41.0', 'Plus half a year of the factory']
      ] } },
      { h3: 'From litres to profit' },
      { worked: { title: 'Worked example: the base case for Year 4', setup: 'Work down from volumes and prices. Amounts in $ million, tax rate 25%, interest 11.55.',
        steps: [
          'Home revenue: `43.0 × 9.30 = 399.90`',
          'Pro revenue: `71.0 × 5.35 = 379.85`',
          'Total revenue: `399.90 + 379.85 = **779.75**`, up `779.75 ÷ 742 − 1 = 5.1%`',
          'Home contribution: `43.0 × (9.30 − 3.15 − 0.40) = 43.0 × 5.75 = 247.25`',
          'Pro contribution: `71.0 × (5.35 − 2.65 − 0.40) = 71.0 × 2.30 = 163.30`',
          'Operating profit: `247.25 + 163.30 − 267.0 − 41.0 = **102.55**`',
          'Operating margin: `102.55 ÷ 779.75 = 13.2%`',
          'Net income: `(102.55 − 11.55) × 0.75 = 91.00 × 0.75 = **68.25**`'
        ],
        answer: 'Operating profit grows 4.0% and net income only 1.6%, because interest on the new debt takes its share. The margin stays near 13%, not the 15% that management speaks of.' } },
      { h3: 'Three sanity checks' },
      { worked: { title: 'Worked example: does the forecast fit the outside world?', setup: 'Assume the paint market grows with nominal GDP, at 4.5% (2.0% real growth plus 2.5% inflation).',
        steps: [
          'Market in Year 4: `3,470 × 1.045 = 3,626`',
          'Implied share: `779.75 ÷ 3,626 = **21.5%**`, against 21.4% in Year 3',
          'Volume of `43 + 71 = 114` million litres is below the old factory’s capacity of 118 million, so it can be made'
        ],
        answer: 'The bottom-up build implies an almost steady share, which is what a company without a takeover managed last time. The two views agree.' } },
      { worked: { title: 'Worked example: what happens to ROIC and cash?', setup: 'Assume working capital of 17% of revenue, and capex of 86 (the last 50 for the factory and 36 for upkeep). Dividends are half of net income.',
        steps: [
          'Working capital: `779.75 × 17% = 132.6`, a rise of 4.6 from 128.0',
          'Plant: `341 + 86 − 41 = 386`; goodwill stays at 66',
          'Invested capital: `132.6 + 386 + 66 = 584.6`; average `(535 + 584.6) ÷ 2 = 559.8`',
          '`ROIC = 102.55 × 0.75 ÷ 559.8 = **13.7%**`',
          'Cash: `68.25 + 41 − 4.6 − 86 − 34.1 = −15.5`'
        ],
        answer: 'ROIC falls for a second year, and the company still spends more than it brings in. After Year 4, capex drops back towards upkeep of about 36 and cash starts to build up again.' } },
      { fig: { type: 'line', title: 'Osmere’s ROIC is falling towards its cost of capital', x: 'Year', y: '% a year', yMin: 5, xTicks: [2, 3, 4], series: [{ name: 'ROIC', pts: [[2, 19.5], [3, 15.9], [4, 13.7]] }, { name: 'Cost of capital', pts: [[2, 9], [3, 9], [4, 9]], dash: true }], note: 'Year 4 is the base case forecast.' } },
      { tip: 'If a forecast looks good on the income statement, look at what it implies for share, capacity and ROIC. Bad assumptions hide in the lines you did not check.' },
      { key: 'Build next year from drivers, then test it against market share, capacity, ROIC and cash; if one of these looks impossible, the assumptions are wrong.' }
    ] },

    { id: 'conclusion', h: 'Scenarios and the conclusion', q: 'How wrong could we be, and what do we finally think of this company?',
      link: 'One set of numbers gives false comfort. The last step asks how far results could stray, and then says plainly what the whole study found.',
      los: [0, 1, 2], blocks: [
      { h3: 'One forecast is not enough' },
      { p: 'If you leave for the airport thinking "it takes 40 minutes", you miss the flight on the day of the roadworks. A better thought is "usually 40, but up to 90 if there is an accident". A **scenario** is a complete, consistent story about the future with the numbers that go with it. Three are common: base, bull (better) and bear (worse).' },
      { p: 'A scenario is not the same as a **sensitivity**, which changes one assumption and holds the rest. In real life things move together. If Broadcoat starts a price war, Osmere loses price **and** volume.' },
      { h3: 'Three stories for Osmere' },
      { list: [
        '**Bear:** Broadcoat cuts its prices to painters. Pro drops to $5.10 and 67 million litres. Home holds at 42 million, but can only reach $9.10.',
        '**Base:** the outlook from the last section.',
        '**Bull:** Varro closes. Both lines pick up its customers with little discounting: Home 44 million litres at $9.40, and Pro 74 million at $5.45.'
      ] },
      { worked: { title: 'Worked example: the bear case', setup: 'Unit costs and fixed costs are as in the base case. Amounts in $ million.',
        steps: [
          'Revenue: `42 × 9.10 + 67 × 5.10 = 382.2 + 341.7 = 723.9`',
          'Home contribution: `42 × (9.10 − 3.55) = 233.10`',
          'Pro contribution: `67 × (5.10 − 3.05) = 137.35`',
          'Operating profit: `233.10 + 137.35 − 308.0 = **62.45**`',
          'Net income: `(62.45 − 11.55) × 0.75 = 38.2`',
          'Interest coverage: `62.45 ÷ 11.55 = 5.4`'
        ],
        answer: 'Revenue is only 2.4% lower than in Year 3, but operating profit is 36.7% lower. The debt is still safe.' } },
      { table: { caption: 'Year 4 in three scenarios', head: ['', 'Bear', 'Base', 'Bull'], rows: [
        ['Revenue ($m)', '723.9', '779.8', '816.9'],
        ['Operating profit ($m)', '62.5', '102.6', '127.0'],
        ['Operating margin', '8.6%', '13.2%', '15.5%'],
        ['Net income ($m)', '38.2', '68.3', '86.6'],
        ['Net income against Year 3', '−43.2%', '+1.6%', '+28.9%']
      ] } },
      { p: 'Two lessons stand out. First, sales differ by about 13% between the worst and best case, while operating profit doubles. That is operating leverage again. Second, the downside is larger than the upside. With a 25% chance each for bear and bull and 50% for base, expected operating profit is `0.25 × 62.45 + 0.50 × 102.55 + 0.25 × 127.0 = 98.6`, no better than Year 3.' },
      { trap: 'Scenarios should be plausible stories, not the base case plus and minus 10%. And be careful with the word "expected": the probability-weighted value need not equal the base case, because the outcomes are not evenly spread.' },
      { h3: 'Writing the conclusion' },
      { p: 'A conclusion answers the puzzle you started with, in words that someone could disagree with. It says what the company is, what drives it, what will probably happen and what would change your mind.' },
      { table: { caption: 'The Osmere study in one page', head: ['Question', 'Finding'], rows: [
        ['Strategy and position', 'A strong differentiated brand (Home) joined to a business with no clear edge (Pro). Number two, holding its share'],
        ['Revenue', 'Growth of 9.1%, but 6.1% organic, and that mainly from Home’s price rises'],
        ['Pricing power', 'High in Home (222% pass-through), low in Pro (44%)'],
        ['Profitability', 'Gross margin down from 48.5% to 45.2% in two years. Home earns nearly all the profit'],
        ['Operating leverage', 'High: DOL of 3.96'],
        ['Working capital', 'Slipping: cycle up from 51.3 to 64.5 days, partly through easier credit'],
        ['Capital investment', 'Large factory bet that needs faster growth than Osmere has shown'],
        ['Return on capital', 'Good but falling: 19.5% to 15.9%, heading for about 13.7%'],
        ['Capital structure', 'Debt up sharply, still comfortable; little room for another borrowed deal'],
        ['Outlook', 'Profit roughly flat next year, with more downside than upside']
      ] } },
      { p: 'In one sentence: Osmere is a very good consumer brand that is spending its money, and now its lenders’ money, on a less good trade business. The record sales were real, but they were bought with cash, credit and cost.' },
      { p: 'Then list what would change that view. Pro’s prices rising as fast as its costs would. So would a drop in days of inventory, or a contract that fills the new factory. On the other side, a second takeover paid for with debt, or Home losing volume after a price rise, would make the view darker.' },
      { trap: 'A good company is not automatically a good share, and a weak company is not automatically a bad one. This study judges the business. Whether the share is worth buying also depends on its price. If the price already assumes a collapse, flat profit may be good news.' },
      { h3: 'Where the study goes next' },
      { p: 'These findings feed two other chapters. The valuation chapters turn the outlook into a value per share, to set against the price. The chapter on Equity Analyst Research Reports shows how the study is written up for others, and how two analysts can start from the same facts and reach different values.' },
      { key: 'Finish with a range of consistent scenarios and a clear statement: what the company is, what drives it, what will probably happen, and what would change your mind.' }
    ] }
  ],
  recap: [
    'Study a company in order: business and strategy, revenue and pricing, costs and profit, capital, then the outlook. Valuation comes after.',
    'A company competes through low cost, through a difference buyers pay for, or by serving a niche; with none of these it is stuck in the middle.',
    'Position is relative: compare growth with the market’s growth, and test whether each advantage is valued, rare and hard to copy.',
    'Bottom-up revenue is volume times price by product; separate organic growth from bought growth, and watch for mix.',
    'Top-down revenue is market size times share; use it to test a bottom-up number.',
    'Pricing power shows when a company raises prices faster than costs and keeps its customers. Judge it line by line.',
    'Costs can be sorted by function, nature or behaviour; only behaviour tells you how profit reacts to volume.',
    'DOL is contribution divided by operating profit, holds only at one level of sales, and assumes prices and unit costs do not change.',
    'Working capital that grows faster than sales needs an explanation; easier credit is a hidden price cut.',
    'For a large project, work out what has to be true for it to pay, and compare that with the company’s record.',
    'ROIC is after-tax margin times capital turnover; above the cost of capital it creates value, but check what the newest capital earns.',
    'Sources and uses show who paid for growth; companies with high operating leverage should be careful with financial leverage.',
    'Forecast the causes and not the trend, test the result against share, capacity and ROIC, and give a range of scenarios.'
  ],
  formulas: [
    ['Market share', 'Market share = Company sales in the market ÷ Total market sales'],
    ['Revenue, bottom-up', 'Revenue = Volume × Average selling price'],
    ['Revenue, top-down', 'Revenue = Market size × Market share'],
    ['Growth from market and share', '1 + g_revenue = (1 + g_market) × (1 + g_share)'],
    ['Organic growth', 'Organic growth = (This year’s revenue − Revenue from businesses bought in the year) ÷ Last year’s revenue − 1'],
    ['Cost pass-through', 'Pass-through = (Change in price per unit) ÷ (Change in variable cost per unit)'],
    ['Volume needed after a price cut', 'Extra volume needed = (Old contribution per unit) ÷ (New contribution per unit) − 1'],
    ['Margins', 'Gross margin = Gross profit ÷ Revenue; Operating margin = Operating profit ÷ Revenue; EBITDA margin = EBITDA ÷ Revenue'],
    ['Contribution', 'Contribution = Revenue − Variable costs; Operating profit = Contribution − Fixed costs'],
    ['Degree of operating leverage', 'DOL = Contribution ÷ Operating profit'],
    ['Degree of financial leverage', 'DFL = Operating profit ÷ (Operating profit − Interest)'],
    ['Degree of total leverage', 'DTL = DOL × DFL'],
    ['Operating working capital', 'Operating working capital = Receivables + Inventory − Payables'],
    ['Cash conversion cycle', 'Cash conversion cycle = DSO + DOH − DPO'],
    ['Return on invested capital', 'ROIC = NOPAT ÷ Average invested capital; ROIC = (NOPAT ÷ Revenue) × (Revenue ÷ Average invested capital)'],
    ['Economic profit', 'Economic profit = (ROIC − WACC) × Average invested capital'],
    ['Debt measures', 'Net debt = Total debt − Cash; Interest coverage = Operating profit ÷ Interest expense']
  ],
  glossary: [
    ['Company analysis', 'The study of one company’s business, position, results and finances, to explain its past and form a view of its future.'],
    ['Competitive strategy', 'A company’s plan for earning better returns than its rivals.'],
    ['Cost leadership', 'Winning by being the lowest-cost producer in a broad market.'],
    ['Differentiation', 'Winning by offering something that a broad set of buyers will pay extra for.'],
    ['Focus strategy', 'Serving one narrow group, region or use better than broad competitors do.'],
    ['Stuck in the middle', 'Having neither low costs nor a real difference, which usually leads to weak profits.'],
    ['Competitive advantage', 'Something a company has or does that customers value and rivals cannot easily copy.'],
    ['Revenue driver', 'One of the quantities, such as volume or price, that multiply together to make sales.'],
    ['Average selling price (ASP)', 'Revenue divided by units sold, after discounts.'],
    ['Organic growth', 'Growth from the business a company already owned, leaving out acquisitions and currency effects.'],
    ['Mix', 'The effect on the average price or margin of selling more of one product and less of another.'],
    ['Pricing power', 'The ability to raise prices without losing so much volume that profit suffers.'],
    ['Pass-through', 'The part of a cost increase that a company recovers through higher prices.'],
    ['Contribution', 'Revenue minus variable costs: what is left to cover fixed costs and then profit.'],
    ['Operating leverage', 'The way fixed operating costs make operating profit swing by more than sales.'],
    ['Financial leverage', 'The way interest makes net income swing by more than operating profit.'],
    ['Economies of scale', 'A fall in average cost per unit as output grows.'],
    ['Economies of scope', 'A saving from making two or more products together because they share resources.'],
    ['Operating working capital', 'Receivables plus inventory less payables: the money tied up in trading.'],
    ['Maintenance and growth capex', 'Spending that replaces worn-out assets, and spending that adds capacity, products or markets.'],
    ['Economic profit', 'After-tax operating profit less a charge for all the capital used.'],
    ['Covenant', 'A promise made to lenders, such as keeping debt below a set multiple of earnings.'],
    ['Mean reversion', 'The tendency of unusually high or low margins and returns to drift back towards normal levels.'],
    ['Scenario', 'A complete and consistent story about the future, with the numbers that follow from it.']
  ],
  checks: [
    ['40*8+60*5', '620.0'], ['41*8.5+65*5.1', '680.0'], ['42*9+70*5.2', '742.0'],
    ['620/3100*100', '20.0%'], ['680/3290*100', '20.7%'], ['742/3470*100', '21.4%'], ['(742/680-1)*100', '9.1%'], ['(3470/3290-1)*100', '5.5%'],
    ['1110/3470*100', '32.0%'], ['510/3470*100', '14.7%'], ['90/3470*100', '2.6%'], ['(3470-1110-742-510-90)/3470*100', '29.3%'],
    ['620-319', '301.0'], ['680-357.3', '322.7'], ['742-406.6', '335.4'], ['301-211', '90.0'], ['322.7-223.4', '99.3'], ['335.4-236.8', '98.6'],
    ['(99.3-6)*0.25', '23.3'], ['99.3-6-23.3', '70.0'], ['(98.6-9)*0.25', '22.4'], ['(98.6-9)*0.75', '67.2'], ['(90-6)*0.75', '63.0'],
    ['(42-41)*8.5', '8.5'], ['0.5*42', '21.0'], ['4*5.2', '20.8'], ['(66-65)*5.1', '5.1'], ['0.1*66', '6.6'], ['8.5+21+20.8+5.1+6.6', '62.0'],
    ['((742-20.8)/680-1)*100', '6.1%'], ['(66/65-1)*100', '1.5%'], ['(742-20.8)/3470*100', '20.8%'], ['(9/8.5-1)*100', '5.9%'], ['(5.2/5.1-1)*100', '2.0%'],
    ['680/106', '6.42'], ['742/112', '6.63'], ['(742/112/(680/106)-1)*100', '3.3%'], ['(Math.pow(742/620,1/2)-1)*100', '9.40%'],
    ['742/680', '1.0912'], ['3470/3290', '1.0547'], ['(742/680)/(3470/3290)', '1.0346'], ['721.2/680', '1.0606'], ['(721.2/680)/(3470/3290)', '1.0056'],
    ['(9-8)/(3.05-2.6)', '2.22'], ['(5.2-5)/(2.55-2.1)', '0.44'], ['(42/40-1)*100', '5.0%'], ['(66/60-1)*100', '10.0%'], ['4/11*100', '36.4%'],
    ['5.2*0.97', '5.044'], ['5.2*0.97-2.95', '2.094'], ['(2.25/(5.2*0.97-2.95)-1)*100', '7.4%'],
    ['301/620*100', '48.5%'], ['322.7/680*100', '47.5%'], ['335.4/742*100', '45.2%'], ['211/620*100', '34.0%'], ['223.4/680*100', '32.9%'], ['236.8/742*100', '31.9%'],
    ['90/620*100', '14.5%'], ['99.3/680*100', '14.6%'], ['98.6/742*100', '13.3%'], ['120/620*100', '19.4%'], ['131.3/680*100', '19.3%'], ['135.6/742*100', '18.3%'],
    ['98.6+37', '135.6'], ['99.3+32', '131.3'],
    ['40*2.6+60*2.1', '230.0'], ['41*2.8+65*2.3', '264.3'], ['42*3.05+70*2.55', '306.6'], ['106*0.4', '42.4'], ['112*0.4', '44.8'],
    ['680-264.3-42.4', '373.3'], ['742-306.6-44.8', '390.6'], ['350/620*100', '56.5%'], ['373.3/680*100', '54.9%'], ['390.6/742*100', '52.6%'],
    ['390.6-373.3', '17.3'], ['255+37-242-32', '18.0'], ['42*(9-3.05-0.4)', '233.1'], ['42*5.55-25', '208.1'], ['70*2.25', '157.5'], ['157.5-120', '37.5'], ['208.1+37.5-147', '98.6'], ['60*2.5-106', '44.0'],
    ['65*(5.1-2.3-0.4)-113', '43.0'],
    ['390.6/98.6', '3.96'], ['390.6*0.95', '371.07'], ['390.6*0.95-292', '79.07'], ['((390.6*0.95-292)/98.6-1)*100', '−19.8%'], ['390.6*0.01', '3.9'], ['742*0.01', '7.4'], ['7.42/98.6*100', '7.5%'],
    ['390.6/98.6*10', '39.6'], ['260/100', '2.60'], ['274/106', '2.58'], ['292/112', '2.61'],
    ['92+96-60', '128.0'], ['72+72-54', '90.0'], ['62+60-48', '74.0'], ['74/620*100', '11.9%'], ['90/680*100', '13.2%'], ['128/742*100', '17.3%'],
    ['82/742*365', '40.3'], ['84/406.6*365', '75.4'], ['57/406.6*365', '51.2'], ['40.3+75.4-51.2', '64.5'], ['67/680*365', '36.0'], ['66/357.3*365', '67.4'], ['51/357.3*365', '52.1'], ['36.0+67.4-52.1', '51.3'], ['64.5-51.3', '13.2'],
    ['90/680*742', '98.2'], ['128-90/680*742', '29.8'],
    ['50/32', '1.56'], ['100/37', '2.70'], ['120*0.09', '10.8'], ['120*0.09/0.75', '14.4'], ['120*0.09/0.75+8+120/15', '30.4'], ['30.4/2.25', '13.5'], ['30.4/5.55', '5.5'], ['30.4/7.8', '3.9'], ['5.55+2.25', '7.80'],
    ['(4*2.25-4)*0.75', '3.75'], ['(4*2.25-4)*0.75/36*100', '10.4%'],
    ['250+50-32', '268.0'], ['268+100+10-37', '341.0'], ['40+26', '66.0'], ['128+341+66', '535.0'], ['90+268+40', '398.0'], ['74+250+40', '364.0'],
    ['99.3*0.75', '74.5'], ['99.3*0.75', '74.475'], ['99.3*0.75/381*100', '19.5%'], ['98.6*0.75', '73.95'], ['98.6*0.75/466.5*100', '15.9%'], ['466.5-381', '85.5'],
    ['99.3*0.75/680*100', '10.95%'], ['98.6*0.75/742*100', '9.97%'], ['680/381', '1.785'], ['742/466.5', '1.591'], ['98.6*0.75/((398+535-70)/2)*100', '17.1%'],
    ['99.3*0.75-0.09*381', '40.2'], ['98.6*0.75-0.09*466.5', '32.0'], ['0.09*381', '34.29'], ['0.09*466.5', '41.985'],
    ['38+100+36+33.6', '207.6'], ['67.2+37+90+13.4', '207.6'], ['67.2+37-38', '66.2'], ['100+36', '136.0'], ['40-13.4', '26.6'], ['210-26.6', '183.4'], ['398+40-120', '318.0'], ['535+26.6-210', '351.6'],
    ['120/318', '0.38'], ['210/351.6', '0.60'], ['80/131.3', '0.61'], ['183.4/135.6', '1.35'], ['99.3/6', '16.6'], ['98.6/9', '11.0'],
    ['98.6/89.6', '1.10'], ['390.6/89.6', '4.36'], ['5*390.6/89.6', '21.8%'], ['390.6*0.15', '58.6'], ['98.6-390.6*0.15', '40.0'], ['210*0.055', '11.55'], ['(98.6-390.6*0.15)/11.55', '3.5'], ['135.6-390.6*0.15', '77.0'], ['183.4/(135.6-390.6*0.15)', '2.4'],
    ['43*9.3', '399.90'], ['71*5.35', '379.85'], ['43*9.3+71*5.35', '779.75'], ['(779.75/742-1)*100', '5.1%'], ['43*5.75', '247.25'], ['71*2.3', '163.30'], ['247.25+163.3-267-41', '102.55'], ['102.55/779.75*100', '13.2%'], ['(102.55-11.55)*0.75', '68.25'], ['(102.55/98.6-1)*100', '4.0%'], ['(68.25/67.2-1)*100', '1.6%'],
    ['3470*1.045', '3,626'], ['779.75/(3470*1.045)*100', '21.5%'], ['779.75*0.17', '132.6'], ['341+86-41', '386'], ['132.6+386+66', '584.6'], ['(535+584.6)/2', '559.8'], ['102.55*0.75/559.8*100', '13.7%'], ['68.25+41-4.6-86-68.25/2', '−15.5'],
    ['42*9.1+67*5.1', '723.9'], ['42*5.55', '233.10'], ['67*2.05', '137.35'], ['42*5.55+67*2.05-308', '62.45'], ['(62.45-11.55)*0.75', '38.2'], ['62.45/11.55', '5.4'], ['(1-723.9/742)*100', '2.4%'], ['(1-62.45/98.6)*100', '36.7%'],
    ['44*9.4+74*5.45', '816.9'], ['44*(9.4-3.55)+74*(5.45-3.05)-308', '127.0'], ['127/816.9*100', '15.5%'], ['62.45/723.9*100', '8.6%'], ['(127-11.55)*0.75', '86.6'], ['(38.175/67.2-1)*100', '−43.2%'], ['(86.5875/67.2-1)*100', '28.9%'], ['0.25*62.45+0.5*102.55+0.25*127', '98.6']
  ]
});
