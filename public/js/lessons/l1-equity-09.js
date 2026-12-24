/* Level I Equity Investments, Learning Module 9: Industry and Competitive Analysis.
   Original teaching text written for this site. */
LESSON('r1-equity-09', {
  minutes: 90,
  why: 'A company does not earn its profit in empty space. It earns it in an industry, against rivals, suppliers, customers and newcomers who all want a share. This chapter teaches you to study that setting step by step: decide which companies belong together, measure how big, how fast-growing and how profitable the industry is, see who is winning, and then explain why, with Porter’s five forces and the PESTLE list of outside influences. The next chapter, on company analysis, starts from the picture you build here.',
  before: ['r1-econ-01', 'r1-corp-05'],
  outcomes: [
    'Describe why analysts study industries, and the steps of an industry and competitive analysis',
    'Describe how industries are classified, and compare the different ways of putting companies into groups, including their limits',
    'Work out an industry’s size, its growth and type of growth, its profitability, and the trend in market shares',
    'Analyse the structure of an industry with Porter’s five forces, and the outside influences on it with the PESTLE framework'
  ],
  parts: [
    { from: 'why-industry', h: 'Know what you are looking for', why: 'Before any data, you need the reason for the work and the order of the steps.' },
    { from: 'grouping-methods', h: 'Draw the borders', why: 'You cannot measure an industry until you have decided which companies are in it.' },
    { from: 'size-growth', h: 'Measure it', why: 'With the borders fixed, four measurements describe the industry: size, growth, profit and market shares.' },
    { from: 'forces-entry-substitutes', h: 'Explain the profit', why: 'The numbers say what happened. The five forces say why, and whether it can last.' },
    { from: 'pestle', h: 'Look outside, then at the company', why: 'Events from outside can change every force, and the finished picture is then used to judge one company.' }
  ],
  sections: [
    { id: 'why-industry', h: 'Why analyse an industry at all', q: 'Why look at the whole industry before you look at the company?',
      link: 'Every later step takes effort, so the chapter starts with what you gain from it: an industry sets the limits inside which a company can do well.',
      los: [0], blocks: [
      { h3: 'The setting shapes the result' },
      { p: 'Two equally talented cooks each open a restaurant. One opens on a street with a single other place to eat. The other opens on a street with thirty. You would expect different profits, and the cooking has little to do with it. Companies are the same: part of their success is their own, and part comes from the street they are on.' },
      { def: ['Industry', 'A group of companies that offer similar products or services and so compete for much the same customers.'] },
      { p: '**Industry analysis** studies that group as a whole: how large it is, how fast it grows, how much profit it makes and why. **Competitive analysis** looks at how the companies inside it stand against one another. The two are done together, because a company’s position only means something against the others in its industry.' },
      { h3: 'What industries have in common, and where they differ' },
      { p: 'Companies in one industry face the same customers, similar costs, the same rules and the same technology. So their sales and profits are often pushed the same way at the same time. Between industries the differences are large and lasting. Some industries have earned high returns on their capital for decades, and others have struggled through good times and bad.' },
      { eg: 'If fuel doubles in price, every airline has a bad year. An analyst who praises one airline for losing "only" a little, or blames another for losing a lot, first needs to know what the fuel price did to all of them.' },
      { h3: 'Four uses of the work' },
      { list: [
        '**Better forecasts.** A company’s sales are the size of the market times its share of it. You need a view on the market before you can forecast the company.',
        '**A fair yardstick.** An operating margin of 6% is excellent for a food shop and poor for a software company. Only the industry tells you which.',
        '**Finding ideas and risks.** An industry in change produces winners and losers. Studying it shows where to look for both, and what could go wrong.',
        '**Choosing a mix.** Portfolio managers decide how much to hold in each industry, and compare their results with an index industry by industry. Lenders use the same work to judge whether a borrower can repay.'
      ] },
      { trap: 'Do not conclude that a good industry makes every company in it a good investment. A badly run company can lose money in a fine industry, a strong one can prosper in a poor industry, and a high share price may already include all the good news.' },
      { key: 'An industry sets the sales, costs and pressures its members share, so industry analysis gives you the forecast base and the yardstick for judging any one company.' }
    ] },

    { id: 'process', h: 'The process, step by step, and the industry we will study', q: 'In what order do you do the work?',
      link: 'You know why the work is worth doing. The next need is a route through it, because the facts about an industry are endless.',
      los: [0], blocks: [
      { h3: 'Five steps, each feeding the next' },
      { p: 'It is easy to drown in articles, statistics and opinions. A fixed order prevents that. Each step answers one question and hands its answer to the next.' },
      { fig: { type: 'flow', title: 'The route of an industry and competitive analysis', steps: [['1. Define', 'Which companies and products belong to the industry?'], ['2. Survey', 'How big is it, how fast does it grow, how profitable is it, who holds which share?'], ['3. Explain the structure', 'Which of the five forces push profit down, and how hard?'], ['4. Look outside', 'Which political, economic, social, technological, legal and environmental changes matter?'], ['5. Place the company', 'What does all this mean for the company we care about?']] } },
      { p: 'Steps 1 and 2 are mostly facts. Steps 3 and 4 are judgement, but judgement that must agree with the facts. If you conclude that competition is gentle, yet the survey shows prices and profits falling every year, one of the two is wrong. You go back. The process is a loop more than a straight line, and it is repeated when the facts change.' },
      { h3: 'Where the facts come from' },
      { list: [
        '**Company reports and presentations** of all the main players, not only the one you may buy. Rivals often describe the industry more frankly than your company does.',
        '**Trade associations and trade magazines**, for units sold, prices and capacity.',
        '**Government statistics and regulators**, for output, imports and licences.',
        '**Research firms and data providers**, for market size and shares. Useful, but costly, and built on their own definitions.',
        '**People in the business**: customers, suppliers, former staff and industry events.'
      ] },
      { tip: 'Check how each source defines the industry before you use its number. Two "market size" figures that differ by a factor of two are often both correct, for two different definitions.' },
      { trap: 'Talking to people in the business does not free you from the ethics rules. If someone gives you important information that is not public, you may not trade on it. The ethics chapters cover this in full.' },
      { h3: 'Our running example: e-bikes in Veldania' },
      { p: 'We will carry out all five steps on one invented industry: makers of electric bicycles (e-bikes) that sell in an invented country, **Veldania**. An e-bike has pedals, a motor and a battery. The makers buy motors and batteries from specialists, assemble the bikes and sell them to shops.' },
      { table: { caption: 'The companies we will follow', head: ['Maker', 'In a sentence'], rows: [
        ['Fennick', 'The largest; plain, reliable city bikes at low prices from one very large plant'],
        ['Ostra', 'Well-known brand, admired design, higher prices'],
        ['Palewell', 'Broad range, average prices, no clear speciality'],
        ['Rundle', 'Only makes cargo bikes, for families and delivery firms'],
        ['Small makers', 'Ten small companies, each with 2% of the market']
      ] } },
      { key: 'Define, survey, explain the structure, look outside, place the company: in that order, and going back whenever the judgement and the facts disagree.' }
    ] },

    { id: 'grouping-methods', h: 'Three ways to group companies', q: 'What makes two companies belong together?',
      link: 'Step 1 of the route is to define the industry. That sounds obvious until you try, because "similar" can mean three different things.',
      los: [1], blocks: [
      { h3: 'Similar in what way?' },
      { p: 'Sort the people on a bus. You could group them by the job they do, by whether they are cheerful or gloomy when it rains, or by noticing who always gets on and off together. All three are sensible groupings, and all three give different groups. Companies can be sorted in the same three ways.' },
      { h3: 'Method 1: by product or service' },
      { p: 'Put together companies that sell similar things. This is the most common method, and the one behind the big published schemes in the next section. A company is placed by its **principal business activity**: the line of business that brings in most of its revenue or profit. Several related industries together form a **sector**.' },
      { p: 'The strength is a clear economic meaning. Companies in the same product group compete for the same customers, so comparing their growth and margins makes sense.' },
      { h3: 'Method 2: by sensitivity to the business cycle' },
      { p: 'The **business cycle** is the economy’s irregular swing between expansion and contraction, taught in the Economics chapter on business cycles. This method asks how hard the swing hits a company’s sales and profits.' },
      { def: ['Cyclical company', 'One whose sales and profits rise and fall strongly with the economy. Its products are costly or can be postponed: cars, houses, machinery, steel, holidays.'] },
      { def: ['Defensive (non-cyclical) company', 'One whose sales and profits stay fairly steady through the cycle, because people keep buying: basic food, medicine, electricity, water, soap.'] },
      { p: 'Why are cyclical profits so jumpy? First, customers can wait: a car can last one more year. Second, many such companies have large **fixed costs**, which do not fall when sales do. Those two effects multiply.' },
      { worked: { title: 'Worked example: one recession, two very different years', setup: 'The economy shrinks by 2%. A car maker has sales of $1,000 million, variable costs of 65% of sales and fixed costs of $250 million. Its sales fall by 18%. A water company’s sales fall by 0.4%.',
        steps: [
          'Sales sensitivity, car maker: `(−18) ÷ (−2) = 9.0` percent of sales for each percent of the economy',
          'Sales sensitivity, water company: `(−0.4) ÷ (−2) = 0.2` percent',
          'Car maker’s operating profit before: `1,000 × (1 − 0.65) − 250 = $100` million',
          'Sales after the fall: `1,000 × (1 − 0.18) = $820` million',
          'Operating profit after: `820 × (1 − 0.65) − 250 = $37` million',
          'Change in profit: `37 ÷ 100 − 1 = −63%`'
        ],
        answer: 'A 2% dip in the economy became an 18% fall in sales and a 63% fall in profit. The car maker is strongly cyclical and the water company is defensive.' } },
      { p: 'The limits: sensitivity is a scale, not two boxes, so any cut-off is a judgement. A recession also reaches defensive companies a little, and customers can trade down to cheaper brands. And countries’ cycles do not move together, so a company that sells worldwide can feel a boom in one place and a slump in another.' },
      { trap: '"Defensive" does not mean the share price cannot fall, or that the company grows. It describes how steady its sales and profits are over the cycle. A growing company can be defensive or cyclical.' },
      { h3: 'Method 3: by statistical similarity' },
      { p: 'Here nobody asks what the company does. A computer looks at past share returns and puts together companies whose returns have moved together. The measure is **correlation**: a number from −1 (always opposite) through 0 (no link) to +1 (perfectly in step). High correlation inside a group and low correlation between groups is the goal.' },
      { table: { caption: 'Correlation of each company’s monthly share returns with Fennick’s (invented)', head: ['Company', 'Business', 'Correlation with Fennick'], rows: [
        ['Sunmere', 'Solar panels', '0.71'],
        ['Rundle', 'Cargo e-bikes', '0.64'],
        ['Daleside', 'Food shops', '0.12']
      ] } },
      { p: 'On these numbers a computer pairs Fennick with a solar panel maker before it pairs it with another e-bike maker. Perhaps both rose on the same news about green subsidies. That may never happen again, and it tells you nothing about who competes with whom.' },
      { list: [
        '**The past may not repeat.** Groups can change when a different period or country is used.',
        '**The reason is hidden.** A group can come from chance and have no business meaning.',
        '**Natural partners can be left out**, because their link was not strong enough in the data.'
      ] },
      { table: { caption: 'The three methods compared', head: ['Method', 'Groups by', 'Best for', 'Main weakness'], rows: [
        ['Product or service', 'What the company sells', 'Studying competition, choosing peers', 'Companies with several businesses fit badly'],
        ['Business-cycle sensitivity', 'How sales and profits react to the economy', 'Shifting a portfolio as the economy changes', 'A matter of degree; cycles differ by country'],
        ['Statistical similarity', 'How share returns moved together', 'Controlling risk in a portfolio', 'May lack meaning and may not last']
      ] } },
      { key: 'Companies can be grouped by what they sell, by how they react to the cycle or by how their returns moved; for studying competition, products come first.' }
    ] },

    { id: 'classification-schemes', h: 'The published classification schemes', q: 'Who has already sorted the companies for you, and how?',
      link: 'Grouping by product is the method you will use most. You rarely start from a blank page, because several organisations publish such groupings for the whole market.',
      los: [1], blocks: [
      { h3: 'Commercial schemes: built for investors' },
      { p: 'Index companies and data firms sort listed companies worldwide, so that investors everywhere speak the same language. Each scheme is a tree. A few broad groups at the top divide into narrower and narrower ones, and each company sits on **one** twig at the bottom.' },
      { table: { caption: 'Three widely used commercial schemes', head: ['Scheme', 'Run by', 'Levels, broad to narrow'], rows: [
        ['Global Industry Classification Standard (GICS)', 'S&P Dow Jones Indices and MSCI', 'Sector, industry group, industry, sub-industry'],
        ['Industry Classification Benchmark (ICB)', 'FTSE Russell', 'Industry, supersector, sector, subsector'],
        ['The Refinitiv Business Classification (TRBC)', 'LSEG (formerly Refinitiv, and Thomson Reuters before that)', 'Economic sector, business sector, industry group, industry, activity']
      ] } },
      { trap: 'The same word sits at different levels. In GICS, "sector" is the broadest group and "industry" is the third level down. In ICB, "industry" is the broadest and "sector" is the third level. Check which scheme a question is about.' },
      { h3: 'The broad groups at the top' },
      { p: 'GICS has 11 sectors, and the top level of ICB looks much alike. The table groups the 11 by how the cycle usually treats them. It is a tendency, not a rule: every sector holds exceptions.' },
      { table: { caption: 'The 11 GICS sectors, with their usual cyclical character', head: ['Usually more cyclical', 'Usually more defensive', 'Mixed'], rows: [
        ['Consumer discretionary (cars, hotels, clothing, leisure goods)', 'Consumer staples (food, drink, household goods)', 'Communication services (telephone networks, media)'],
        ['Industrials (machinery, transport)', 'Health care', 'Information technology'],
        ['Materials (chemicals, metals)', 'Utilities (electricity, gas, water)', 'Real estate'],
        ['Financials (banks, insurers)', '', ''],
        ['Energy (oil, gas)', '', '']
      ] } },
      { eg: 'Follow an e-bike maker down the GICS tree. Sector: consumer discretionary. Industry group: consumer durables and apparel. Industry: leisure products. A few twigs away are toys and golf clubs. That is already a hint that you will need to choose your own peers.' },
      { h3: 'How a company is assigned: the principal activity' },
      { p: 'Revenue by line of business is the first test in the commercial schemes. Some, GICS among them, also look at earnings and at how the market sees the company. For a company with one product this is easy. For a company with two, the choice of test can decide the answer.' },
      { worked: { title: 'Worked example: one company, two answers', setup: 'Hollin Group makes household lighting and e-bike motors. Lighting: sales $110 million, operating profit $8 million. Motors: sales $90 million, operating profit $18 million.',
        steps: [
          'Total sales: `110 + 90 = $200` million; total operating profit: `8 + 18 = $26` million',
          'By sales, lighting is `110 ÷ 200 = 55.0%` and motors `90 ÷ 200 = 45.0%`',
          'By operating profit, lighting is `8 ÷ 26 = 30.8%` and motors `18 ÷ 26 = 69.2%`'
        ],
        answer: 'On sales, Hollin is a lighting company. On profit, it is mainly a motor company, and its shares may well follow e-bikes. A scheme must still give it one label.' } },
      { h3: 'Government schemes: built for statistics' },
      { p: 'Governments and international bodies classify businesses too, to publish figures on output, jobs and trade. Examples are the United Nations’ ISIC, Europe’s NACE and North America’s NAICS. They sort places of work by what is produced, they cover private as well as listed companies, and they usually do not name the companies.' },
      { table: { caption: 'Commercial and government schemes compared', head: ['', 'Commercial', 'Government'], rows: [
        ['Purpose', 'Investing: indexes, peers, portfolio reports', 'Economic statistics'],
        ['Covers', 'Mainly listed companies, by name', 'All business activity, private and small firms included'],
        ['Names each company', 'Yes', 'Usually not; the data are totals'],
        ['Updated', 'Reviewed regularly', 'Revised less often'],
        ['Good for', 'Building a first list of rivals', 'Measuring market size and trade']
      ] } },
      { key: 'Commercial schemes such as GICS, ICB and TRBC place each listed company in one group by principal activity, revenue first; government schemes classify all activity for statistics.' }
    ] },

    { id: 'limits-peers', h: 'The limits of ready-made groups, and choosing your own peers', q: 'Can you simply trust the label?',
      link: 'The Hollin example showed a crack: a single label can hide half a company. So before using a published group, know where it fails and how to repair it.',
      los: [1], blocks: [
      { h3: 'Where published groups fall short' },
      { p: 'A published scheme is like the aisles of a supermarket. The aisles are a great way to find things quickly, but the shop decided where to put the peanut butter. The main weaknesses are these.' },
      { list: [
        '**One company, one label.** A company with several businesses is placed wholly in its largest one. Its other rivals never appear in the group.',
        '**Groups can be too broad.** A bicycle maker and a toy maker share a group but not a customer.',
        '**Geography is ignored.** Two cement makers in different continents sit together, although cement is too heavy to ship far and they never compete.',
        '**Different business models hide in one group.** One company owns its hotels, another only rents out its brand name. Their margins and capital needs are not alike.',
        '**Private companies and new rivals are missing.** The toughest competitor may be unlisted, or come from another industry entirely.',
        '**Groups change over time.** Schemes are revised as economies change, so a long history of "the sector" may not contain the same kinds of company throughout.'
      ] },
      { eg: 'In 2018 GICS replaced its telecommunications sector with a wider one called communication services, and moved in media companies and some large internet companies. A chart of the sector before and after that date shows two quite different sets of businesses.' },
      { h3: 'From industry to peer group' },
      { p: 'So an analyst uses the label as a starting list and then edits it by hand.' },
      { def: ['Peer group', 'A set of companies that are similar enough in what they sell, whom they sell to and how they earn money that comparing their numbers is fair.'] },
      { list: [
        '**Start** with the companies in the same narrow group of a published scheme.',
        '**Add** the rivals that companies name in their own reports, and any that customers see as alternatives.',
        '**Check** each one: do most of its sales come from this business? Is demand driven by the same things? Does it sell in the same places? Is it of a comparable size and stage?',
        '**Remove** those that fail, or use only the matching part of their business, from their segment figures (the split of sales and profit by line of business in the notes).',
        '**Adjust** for different accounting, or for a finance arm that makes the debt look large.'
      ] },
      { table: { caption: 'Editing a peer list for Fennick', head: ['Candidate', 'What it does', 'Decision'], rows: [
        ['Ostra, Palewell', 'E-bikes in Veldania', 'Keep: same product, customers and place'],
        ['Rundle', 'Cargo e-bikes in Veldania', 'Keep, but note its narrow, high-priced market'],
        ['Kittle Toys', 'Toys; same published group', 'Remove: different demand'],
        ['Hollin Group', 'Lighting and e-bike motors', 'Remove: a supplier, not a rival'],
        ['Mirador Scooters', 'E-scooters; plans an e-bike', 'Watch: a possible newcomer, not yet a peer']
      ] } },
      { trap: 'A company in the same **value chain** is not automatically a peer. Suppliers and customers are connected with the industry but do not compete with it for the same sales. Their profits can even move the opposite way.' },
      { p: 'Companies do change groups. A company that sells one business and builds up another should be moved to new peers, and its past numbers read with care. How peers are then used to value shares is the subject of the chapter on relative value approaches.' },
      { key: 'A published label is a first list, not an answer: check products, customers, geography and business model, then add, remove and adjust until the comparison is fair.' }
    ] },

    { id: 'size-growth', h: 'Size and growth: how big, how fast, and from what', q: 'How big is the industry, and what has made it grow?',
      link: 'The borders are drawn: companies that make e-bikes for Veldania. Now step 2, the survey, can begin, and the first thing to measure is size.',
      los: [2], blocks: [
      { h3: 'What to count' },
      { p: 'The usual measure of **market size** is the total yearly sales of all the companies in the industry, including the private and foreign ones that sell there. You can count money or units. The two are linked by one simple identity.' },
      { formula: 'Market size = Units sold × Average price', name: 'Market size in value', vars: [['Units sold', 'number of products sold in the year by all companies'], ['Average price', 'total sales divided by total units']], where: 'Say at which stage the price is taken. Ours is the price the maker receives, not the shop price.' },
      { list: [
        '**Bottom-up**: add the sales of the companies. Accurate if you can find them all, hard if many are private.',
        '**Top-down**: start from a big number, such as the population, and narrow it down to buyers, how often they buy and what they pay.'
      ] },
      { eg: 'Think of counting ice creams sold on a beach. You can ask every ice cream van for its takings and add them up (bottom-up). Or you can multiply the number of visitors by the share who buy one and by the price (top-down). If both roads give a similar answer, you can trust it.' },
      { h3: 'Six years of Veldanian e-bikes' },
      { table: { caption: 'The Veldanian e-bike market (maker’s prices)', head: ['Year', 'Units (thousand)', 'Average price ($)', 'Sales ($ million)', 'Growth in units', 'Growth in sales'], rows: [
        ['0', '100', '2,000', '200.0', '', ''],
        ['1', '128', '1,950', '249.6', '28.0%', '24.8%'],
        ['2', '160', '1,880', '300.8', '25.0%', '20.5%'],
        ['3', '192', '1,810', '347.5', '20.0%', '15.5%'],
        ['4', '219', '1,750', '383.3', '14.1%', '10.3%'],
        ['5', '240', '1,700', '408.0', '9.6%', '6.5%']
      ] } },
      { h3: 'One growth rate for the whole period' },
      { p: 'To sum up several years in one number, use the **compound annual growth rate (CAGR)**: the steady yearly rate that would take you from the first figure to the last.' },
      { formula: 'CAGR = (V_n ÷ V_0)^(1/n) − 1', name: 'Compound annual growth rate', vars: [['V_0', 'value in the first year'], ['V_n', 'value in the last year'], ['n', 'number of years between them']], where: 'From year 0 to year 5 there are 5 years of growth, although the table has 6 rows.' },
      { worked: { title: 'Worked example: splitting growth into volume and price', setup: 'Over five years, units went from 100 to 240 thousand, the price from $2,000 to $1,700, and sales from $200 million to $408 million.',
        steps: [
          'Sales: `(408 ÷ 200)^(1/5) − 1 = 2.04^0.2 − 1 = **15.33%**` a year',
          'Units: `(240 ÷ 100)^(1/5) − 1 = 2.4^0.2 − 1 = **19.14%**` a year',
          'Price: `(1,700 ÷ 2,000)^(1/5) − 1 = 0.85^0.2 − 1 = **−3.20%**` a year',
          'Check: `1.1914 × 0.9680 = 1.1533`, so volume and price together give the growth in sales'
        ],
        answer: 'All the growth came from selling more bikes. Prices worked against it. Growth of this kind lasts only as long as new riders keep arriving.' } },
      { tip: 'On the calculator: `N = 5`, `PV = −200`, PMT = 0, `FV = 408`, then compute I/Y = 15.33. Enter PV and FV with opposite signs, or the calculator shows an error.' },
      { trap: 'A CAGR uses only the first and last values. It hides the path. Here 15.33% a year sounds like a boom, but the last year’s growth was 6.5%. Always read the yearly figures as well, and be careful when the first or last year was unusual.' },
      { h3: 'How far can it still grow?' },
      { p: 'Next, compare today’s sales with what the market could reach once everyone who is likely to want the product owns one. That limit is the **potential** (or addressable) market. When a product lasts for years, the long-run level of yearly sales is mostly replacement.' },
      { worked: { title: 'Worked example: sizing the mature market from the top down', setup: 'Veldania has 10 million adults. Surveys suggest 30% would use an e-bike. A bike lasts about 8 years, and the average price may settle at $1,600.',
        steps: [
          'Likely owners: `10,000,000 × 30% = 3,000,000`',
          'Each replaces the bike every 8 years, so yearly sales are `3,000,000 ÷ 8 = 375,000` bikes',
          'In value: `375,000 × 1,600 = $600` million a year',
          'Today’s units compared with that: `240,000 ÷ 375,000 = 64%`'
        ],
        answer: 'The market can still grow by a little more than half in units, but no longer double and double again. An estimate like this rests on the 30% and the 8 years, so test other values for both.' } },
      { key: 'Market size is units times price; split its growth into the two, look at the yearly path as well as the CAGR, and compare today’s level with the size of the mature market.' }
    ] },

    { id: 'growth-type', h: 'The type of growth: against the economy and through the cycle', q: 'Is this growth the industry’s own, or is the economy lending it?',
      link: 'You have the growth rate. A rate alone does not say much, because some growth lasts through a recession and some disappears with it.',
      los: [2], blocks: [
      { h3: 'Compare with the economy' },
      { p: 'The natural yardstick is the growth of the whole economy, **gross domestic product (GDP)**. Compare like with like: sales in money against **nominal** GDP (which includes price rises), units against **real** GDP (which leaves them out).' },
      { list: [
        '**Growth industry**: grows clearly faster than the economy, because more people take up the product. Its demand comes from the industry’s own story, so it can grow even in a weak year.',
        '**Mature industry**: grows about as fast as the economy. Most possible customers are already served, and sales follow population, incomes and replacement.',
        '**Declining industry**: grows more slowly than the economy or shrinks, because needs change or a substitute takes over.'
      ] },
      { p: 'Veldania’s nominal GDP grew by about 5% a year over the period. E-bike sales grew by 15.33% a year, about three times as fast, so for the period as a whole this was a growth industry. In year 5, though, the gap had shrunk to 6.5% against 5%.' },
      { h3: 'Add the cycle: a second question' },
      { p: 'The long-run trend and the swing around it are separate. An industry can grow quickly and still swing (computer chips are the classic case), or grow slowly and hardly swing at all (household electricity). So describe an industry with two words, one for each question.' },
      { table: { caption: 'Two questions, four types of industry', head: ['', 'Defensive: small swings', 'Cyclical: large swings'], rows: [
        ['Faster than the economy', 'Many new medicines', 'Computer chips'],
        ['As fast as the economy, or slower', 'Basic food, electricity, water', 'Cars, steel, house building']
      ] } },
      { eg: 'Picture two boats on a river. The river’s flow is the trend, and the waves are the cycle. A light boat on a fast river moves ahead and bounces at the same time. If you measure its progress from the bottom of one wave to the top of the next, you will think it is much faster than it is.' },
      { trap: 'Measure growth over a full cycle, for example from peak to peak. A growth rate from the bottom of a recession to the top of a boom mixes recovery with trend and flatters every cyclical industry.' },
      { h3: 'How to tell which one you have' },
      { p: 'Three questions help. What did sales do in the last recession? Can customers postpone the purchase? Do they borrow to pay for it, so that interest rates matter? E-bikes are a costly purchase that can wait, so expect some cyclicality, hidden so far by the wave of new riders. As the market matures, the swings are likely to show.' },
      { key: 'Judge growth against nominal GDP to see whether an industry is growing, mature or declining, and separately ask how much it swings with the cycle.' }
    ] },

    { id: 'life-cycle', h: 'The industry life cycle', q: 'Where is the industry in its life, and what usually comes next?',
      link: 'E-bikes were a growth industry a few years ago and are now slowing. That change has a typical pattern, and knowing it helps you guess what follows.',
      los: [2], blocks: [
      { h3: 'Industries age too' },
      { p: 'Think of video rental shops. First a curiosity, then one on every corner, then a few chains, then none. Many industries go through a similar life. The **industry life cycle** describes it in five stages, each with its own kind of growth, competition and profit.' },
      { fig: { type: 'line', title: 'Industry sales over the five stages (illustration)', x: 'Years since the product appeared', y: 'Industry sales (index)', yMin: 0, series: [{ name: 'Industry sales', pts: [[0, 1], [2, 2], [4, 4], [6, 9], [8, 20], [10, 38], [12, 56], [14, 70], [16, 79], [18, 84], [20, 86], [22, 87], [24, 86], [26, 82], [28, 75], [30, 66]] }], xTicks: [0, 5, 10, 15, 20, 25, 30], marks: [{ x: 4, y: 4, label: 'Embryonic' }, { x: 9, y: 29, label: 'Growth' }, { x: 14, y: 70, label: 'Shakeout' }, { x: 21, y: 86.5, label: 'Mature' }, { x: 29, y: 71, label: 'Decline', below: true }], note: 'The shape is typical, but the length of each stage differs greatly between industries.' } },
      { table: { caption: 'What each stage looks like', head: ['Stage', 'Growth', 'Prices and profit', 'Competition'], rows: [
        ['Embryonic', 'Slow: few people know or trust the product', 'High prices, small volumes, losses are common', 'Few firms; the task is to make it work and explain it'],
        ['Growth', 'Fast: new customers arrive', 'Prices fall as volume cuts unit costs; profits rise', 'Newcomers enter; rivalry is mild because everyone can grow'],
        ['Shakeout', 'Slowing: fewer new customers', 'Too much capacity, price cuts, falling margins', 'Fierce; weak firms fail or are bought'],
        ['Mature', 'Little or none beyond the economy', 'Steady; often good for the survivors', 'Few firms, high barriers, stable shares, brands and low cost'],
        ['Decline', 'Negative: substitutes or changed needs', 'Under pressure from spare capacity', 'Rivalry rises again unless firms leave']
      ] } },
      { h3: 'Reading the stage from the numbers' },
      { p: 'Look at Veldania. Unit growth has slowed from 28.0% to 9.6%. The average price has dropped every year. We will soon see that returns are falling and that the number of small makers has halved. Growth slowing, prices falling, weak firms leaving: these are the signs of the **shakeout** stage.' },
      { eg: 'Shakeout is musical chairs. While the music plays (fast growth), there is a chair for everyone. When it slows, each player suddenly notices how many others there are.' },
      { h3: 'What the stage means for a company' },
      { list: [
        '**Match the plan to the stage.** Building a second plant makes sense in the growth stage and is dangerous in the shakeout.',
        '**Match the use of cash.** Growing companies should reinvest. Mature companies with few good projects should pay cash to shareholders. A mature company that keeps spending as if it were young deserves hard questions.',
        '**Match the forecast.** Do not carry a growth-stage rate far into the future. It must bend towards the growth of the economy.'
      ] },
      { h3: 'Use it with care' },
      { p: 'The life cycle is a pattern, not a law. Some industries skip stages, stay in one for a very long time or go backwards, when technology, rules, fashions or population change them. Bicycles were a mature product until a battery made them young again. The model also describes the industry on average: a company can grow in a declining industry and fail in a growing one.' },
      { trap: 'Two stages are easy to confuse. In the growth stage, sales rise fast and rivalry is mild. In the shakeout, sales **still rise**, only more slowly, and rivalry is fierce. Falling growth is not the same as falling sales.' },
      { key: 'Embryonic, growth, shakeout, mature, decline: each stage has its own growth, pricing and rivalry, and the pattern is a guide to what may come next, not a timetable.' }
    ] },

    { id: 'profitability', h: 'Profitability: return on invested capital across an industry', q: 'Does the industry earn more than the money in it costs?',
      link: 'Size and growth tell you how much is sold. They do not say whether anyone gets rich from it, and a fast-growing industry can be a poor one.',
      los: [2], blocks: [
      { h3: 'Why return on capital is the right measure' },
      { p: 'Two stalls each make $100 a day. One needed $1,000 of equipment and the other $10,000. The first is ten times the better business, although profit is the same. To compare industries you must set profit against the money needed to earn it. Profit margin alone does not do that.' },
      { p: 'The measure is **return on invested capital (ROIC)**, taught in the chapter on capital investments. In short: after-tax operating profit divided by the long-term money that lenders and shareholders have put in.' },
      { formula: 'ROIC = NOPAT ÷ Average invested capital; NOPAT = Operating profit × (1 − Tax rate)', name: 'Return on invested capital', vars: [['NOPAT', 'net operating profit after tax, before any interest'], ['Average invested capital', 'average of opening and closing long-term debt plus equity']], where: 'It is measured before interest, so companies with much debt and little debt can be compared.' },
      { p: 'Compare ROIC with the **cost of capital**: the yearly return that investors require for the risk they take. Above it, the industry creates value. Below it, the industry destroys value, even if it reports a profit. We use 9% for Veldanian e-bikes and a tax rate of 25%.' },
      { h3: 'ROIC for each company and for the whole industry' },
      { table: { caption: 'Year 5: profit and capital of the e-bike makers ($ million)', head: ['Maker', 'Sales', 'Operating profit', 'NOPAT', 'Average invested capital', 'ROIC'], rows: [
        ['Fennick', '122.4', '17.2', '12.9', '64.5', '20.0%'],
        ['Ostra', '89.8', '9.6', '7.2', '60.0', '12.0%'],
        ['Palewell', '65.3', '5.2', '3.9', '39.0', '10.0%'],
        ['Rundle', '49.0', '7.6', '5.7', '30.0', '19.0%'],
        ['Small makers', '81.6', '2.0', '1.5', '50.0', '3.0%'],
        ['**Industry**', '408.0', '41.6', '31.2', '243.5', '12.8%']
      ] } },
      { worked: { title: 'Worked example: Fennick’s ROIC, then the industry’s', setup: 'Use the table. For the industry, add up the profits and the capital first, then divide.',
        steps: [
          'Fennick’s NOPAT: `17.2 × (1 − 0.25) = $12.9` million',
          'Fennick’s ROIC: `12.9 ÷ 64.5 = 20.0%`',
          'Industry NOPAT: `12.9 + 7.2 + 3.9 + 5.7 + 1.5 = $31.2` million',
          'Industry capital: `64.5 + 60 + 39 + 30 + 50 = $243.5` million',
          'Industry ROIC: `31.2 ÷ 243.5 = **12.8%**`',
          'Spread over the cost of capital: `12.8% − 9% = 3.8%`'
        ],
        answer: 'As a whole the industry earns 3.8 percentage points more than its capital costs. It creates value, but look at who creates it.' } },
      { h3: 'Who earns the industry’s profit' },
      { p: '**Economic profit** turns the spread into money: NOPAT minus a charge for all the capital used. Do it for each company and you see where the value sits.' },
      { formula: 'Economic profit = NOPAT − Cost of capital × Invested capital', name: 'Economic profit', where: 'The same result comes from (ROIC − cost of capital) × invested capital.' },
      { worked: { title: 'Worked example: sharing out the industry’s economic profit', setup: 'The cost of capital is 9% for every maker. Amounts in $ million.',
        steps: [
          'Fennick: `12.9 − 0.09 × 64.5 = 7.1`',
          'Ostra: `7.2 − 0.09 × 60 = 1.8`',
          'Palewell: `3.9 − 0.09 × 39 = 0.4`',
          'Rundle: `5.7 − 0.09 × 30 = 3.0`',
          'Small makers: `1.5 − 0.09 × 50 = −3.0`',
          'Industry: `31.2 − 0.09 × 243.5 = 9.3`'
        ],
        answer: 'Fennick earns about three quarters of the industry’s economic profit. The small makers show an accounting profit of 1.5, yet they destroy value. More of them will probably leave.' } },
      { fig: { type: 'bars', title: 'Economic profit in year 5 ($ million)', items: [['Fennick', 7.1], ['Rundle', 3.0], ['Ostra', 1.8], ['Palewell', 0.4], ['Small makers', -3.0]], dp: 1, note: 'Profit after a charge of 9% on all the capital used.' } },
      { h3: 'One year is not enough' },
      { p: 'Look at ROIC over many years, ideally a full business cycle, for two reasons. Good and bad years average out, and you see the trend. In Veldania the industry’s ROIC has gone from 16.2% in year 1 to 15.6%, 14.7%, 13.6% and now 12.8%. Something is eating the profit. The five forces will tell us what.' },
      { fig: { type: 'line', title: 'The e-bike industry’s ROIC is sliding towards its cost of capital', x: 'Year', y: 'Percent', yMin: 0, series: [{ name: 'Industry ROIC', pts: [[1, 16.2], [2, 15.6], [3, 14.7], [4, 13.6], [5, 12.8]] }, { name: 'Cost of capital', pts: [[1, 9], [5, 9]], dash: true }] } },
      { list: [
        '**High and steady ROIC** across most companies, for many years: something protects the industry.',
        '**High ROIC for a few and low for the rest**: the advantage belongs to companies, not to the industry.',
        '**ROIC near or below the cost of capital for most**, over a full cycle: competition is taking the profit away.'
      ] },
      { trap: 'Do not rank industries by profit margin. A food chain with an after-tax operating margin of 3% that sells 5 dollars for each dollar of capital earns `3% × 5 = 15%`. A pipeline with a 30% margin that sells only 0.4 dollars per dollar of capital earns `30% × 0.4 = 12%`.' },
      { key: 'Judge an industry by its ROIC against its cost of capital, over a full cycle and company by company, because the average can hide who earns the profit and who loses it.' }
    ] },

    { id: 'share-concentration', h: 'Market shares: who is winning, and how concentrated it is', q: 'Who holds the market, and is that changing?',
      link: 'The profit is spread very unevenly. The last measurement of the survey, market share, shows who is gaining customers and who is losing them.',
      los: [2], blocks: [
      { h3: 'Market share and its trend' },
      { p: '**Market share** is the part of the market’s sales that one company makes. One year’s share is a photograph. The trend is the film. A company that gains share grows faster than its market, and one that loses share grows more slowly, whatever its own press release says.' },
      { formula: 'Market share = Company’s sales ÷ Market size', name: 'Market share', where: 'Use the same definition of the market, the same year and the same measure (money or units) for both.' },
      { table: { caption: 'Shares of e-bike sales in Veldania, by value', head: ['Maker', 'Year 0', 'Year 5', 'Change (points)'], rows: [
        ['Fennick', '20%', '30%', '+10'],
        ['Ostra', '18%', '22%', '+4'],
        ['Palewell', '17%', '16%', '−1'],
        ['Rundle', '5%', '12%', '+7'],
        ['Small makers', '40% (20 firms of 2%)', '20% (10 firms of 2%)', '−20']
      ] } },
      { worked: { title: 'Worked example: growing fast and still falling behind', setup: 'Compare Palewell and Fennick. The market went from $200 million to $408 million.',
        steps: [
          'Palewell’s sales, year 0: `17% × 200 = $34.0` million; year 5: `16% × 408 = $65.3` million',
          'Palewell’s growth: `(65.28 ÷ 34)^(1/5) − 1 = 13.9%` a year',
          'Fennick’s sales, year 0: `20% × 200 = $40.0` million; year 5: `30% × 408 = $122.4` million',
          'Fennick’s growth: `(122.4 ÷ 40)^(1/5) − 1 = 25.1%` a year',
          'The market’s growth, from before: 15.33% a year'
        ],
        answer: 'Palewell can truthfully boast of nearly doubling its sales. Yet it grew more slowly than the market, so it lost ground. Fennick had the market’s growth and extra share on top.' } },
      { trap: 'Share by value and share by units can differ. Fennick sells 90,000 of the 240,000 bikes, which is `90 ÷ 240 = 37.5%` of the units, but 30% of value, because its bikes are cheaper than average. Never compare one company’s unit share with another’s value share.' },
      { h3: 'How concentrated is the market' },
      { p: 'A market is **concentrated** when a few companies hold most of it, and **fragmented** when many hold a little each. The Economics chapter on market structures teaches two measures. The **concentration ratio** adds the shares of the largest companies. The **Herfindahl-Hirschman index (HHI)** adds the squares of all shares, so large companies count much more.' },
      { formula: 'HHI = Σ_(i=1)^n s_i^2', name: 'Herfindahl-Hirschman index (HHI)', vars: [['s_i', 'market share of company i, in percent'], ['n', 'number of companies']], where: 'From near 0 (very many tiny companies) to 10,000 (one company with everything). With decimal shares it runs from 0 to 1.' },
      { worked: { title: 'Worked example: the e-bike market’s HHI in both years', setup: 'Use the shares in the table, in percent.',
        steps: [
          'Year 0, four largest: `20 + 18 + 17 + 5 = 60%`',
          'Year 0, HHI: `20² + 18² + 17² + 5² + 20 × 2² = 400 + 324 + 289 + 25 + 80 = **1,118**`',
          'Year 5, four largest: `30 + 22 + 16 + 12 = 80%`',
          'Year 5, HHI: `30² + 22² + 16² + 12² + 10 × 2² = 900 + 484 + 256 + 144 + 40 = **1,824**`',
          'Change: `1,824 − 1,118 = 706`'
        ],
        answer: 'The market has become much more concentrated in five years. Year 5 is about as concentrated as a market of `10,000 ÷ 1,824 = 5.5` equal companies.' } },
      { p: 'Competition authorities use HHI cut-offs to decide which mergers to examine. The United States guidelines of 2023, for example, call a market above 1,800 highly concentrated. The guidelines before them, from 2010, used 2,500. The scale is a convention, so use a cut-off only when you know whose it is.' },
      { h3: 'Reading shares and concentration together' },
      { list: [
        '**Stable shares** suggest customers find it costly to switch and products change slowly. Prices tend to be calmer.',
        '**Jumping shares** suggest easy switching or rapid invention. Today’s leader is not safe.',
        '**High concentration** often goes with pricing power, because a few firms notice each other and avoid price wars.',
        '**Low concentration** often goes with strong competition, because no one can keep prices up.'
      ] },
      { trap: 'Concentration does not prove high profit. Two or three makers of an identical product with high fixed costs can fight bitterly and earn little. And in a fragmented market, a company with a loyal niche can do very well. Use HHI as a clue, then ask about the five forces.' },
      { key: 'Follow shares over time, compare each company’s growth with the market’s, and read a rising HHI as a sign of a market gathering in fewer hands, not as proof of high profit.' }
    ] },

    { id: 'forces-entry-substitutes', h: 'Porter’s five forces, part 1: newcomers and substitutes', q: 'Who from outside the industry could take its profit?',
      link: 'The survey is done: fast but slowing growth, a falling ROIC, fewer and larger makers. Now step 3 asks why, starting with the threats from outside.',
      los: [3], blocks: [
      { h3: 'Five groups pulling at the same profit' },
      { p: 'Imagine a cake on a table. The bakers in the industry baked it, but others also have a fork ready. **Michael Porter**, a Harvard professor, listed five sources of pressure that decide how much of the cake is left for the companies in the industry.' },
      { list: [
        '**Threat of new entrants**: newcomers bring extra supply and lower prices.',
        '**Threat of substitutes**: different products meet the same need.',
        '**Bargaining power of customers**: strong buyers push prices down.',
        '**Bargaining power of suppliers**: strong sellers push costs up.',
        '**Rivalry among existing competitors**: the companies fight each other with prices, advertising and new models.'
      ] },
      { p: 'The rule that joins them is short. **The stronger the forces, the lower the industry’s long-run return on capital.** Where all five are strong, returns are pressed down to the cost of capital or below. Where they are weak, high returns can last.' },
      { h3: 'Force 1: the threat of new entrants' },
      { p: 'High profit is like a light that attracts moths. What keeps newcomers away is a **barrier to entry**: something that makes it slow, costly or impossible to start competing on equal terms.' },
      { list: [
        '**Economies of scale**: a small newcomer has higher costs per unit than a large established company.',
        '**Capital needed**: a chip plant or a rail network costs a fortune before the first sale.',
        '**Brands and habits**: customers trust the names they know.',
        '**Switching costs**: changing supplier costs the customer money, time or risk.',
        '**Network effects**: the product is worth more because many others already use it.',
        '**Access to shops or materials**: the shelf space or the mine is already taken.',
        '**Patents, licences and rules**: the law keeps others out.'
      ] },
      { eg: 'Opening a second coffee shop in your street takes one loan and a few weeks. Opening a second airport for your city takes billions, land, permits and about a decade. Expect coffee shops to compete away their profit much faster.' },
      { p: '**In Veldania.** Assembling e-bikes is not hard: the parts can be bought, and a small workshop is enough. But being cheap needs a large plant, and shops give space to only a few brands. Threat of entry: **medium**. One clue points higher: Mirador, a scooter maker, already has batteries, a brand and shops, so many of the barriers do not apply to it.' },
      { trap: 'Read the wording twice. **High** barriers to entry mean a **low** threat of entry, which is **good** for the companies already inside. Exam options often swap one of the three.' },
      { h3: 'Force 2: the threat of substitutes' },
      { p: 'A **substitute** is a product from **another** industry that does the same job for the customer. It sets a ceiling on price: go above it, and customers leave the industry altogether. The threat is strong when the substitute is cheap for what it does and easy to switch to.' },
      { worked: { title: 'Worked example: what a rider pays per year for each way to travel', setup: 'An e-bike costs about $2,100 in the shop. The government gives the buyer $300 back. The bike lasts 8 years and costs $90 a year to charge and repair. An ordinary bicycle costs $500, lasts 10 years and needs $30 a year. A bus pass is $45 a month. A small used car costs about $2,900 a year in total.',
        steps: [
          'E-bike: `(2,100 − 300) ÷ 8 + 90 = 225 + 90 = $315` a year',
          'Ordinary bicycle: `500 ÷ 10 + 30 = $80` a year',
          'Bus: `45 × 12 = $540` a year',
          'Used car: `$2,900` a year'
        ],
        answer: 'The e-bike is much cheaper than the bus or the car, so these set a high ceiling. The ordinary bicycle is far cheaper still, but asks for more effort, so it limits prices only for fit riders on flat, short trips.' } },
      { p: 'Threat of substitutes: **medium**. Switching is easy, since nobody is tied to an e-bike, but on cost the product holds up well for daily trips.' },
      { trap: 'Another brand of e-bike is **not** a substitute. That is rivalry. A substitute comes from a different industry: the bus, the car, the ordinary bicycle, or working from home and not travelling at all.' },
      { key: 'Newcomers and substitutes attack from outside: barriers to entry hold back the first, and the price and performance of other solutions decide the strength of the second.' }
    ] },

    { id: 'forces-power-rivalry', h: 'Porter’s five forces, part 2: buyers, suppliers and rivals', q: 'Who inside the chain takes a slice of the profit?',
      link: 'Two forces came from outside. The other three are already at the table: those who sell to the makers, those who buy from them, and the makers themselves.',
      los: [3], blocks: [
      { h3: 'Force 3: the bargaining power of customers' },
      { p: 'If you sell to one customer, that customer writes the price list. **Customer power** is high when a few large buyers take most of the output, when the product is standard so they can easily go elsewhere, when switching is cheap, when it is a big part of their costs so they care about price, or when they could make it themselves.' },
      { p: '**In Veldania.** The direct customers are shops, not riders. Three retail chains buy 65% of all bikes. They ask for discounts, and will give the space to another brand if refused.' },
      { worked: { title: 'Worked example: what two points of extra discount cost', setup: 'The three chains buy 65% of the industry’s $408 million of sales and win a further 2% off the price. Industry operating profit is $41.6 million, and costs do not change.',
        steps: [
          'Sales affected: `408 × 65% = $265.2` million',
          'Income lost: `265.2 × 2% = $5.304` million',
          'Compared with operating profit: `5.304 ÷ 41.6 = 12.75%`'
        ],
        answer: 'A discount that sounds tiny removes about an eighth of the industry’s operating profit. Customer power here is **high**.' } },
      { trap: 'Identify the **customer who bargains**. Millions of riders have no power one by one. The three chains between them and the makers have a lot. A brand that riders ask for by name wins some of that power back.' },
      { h3: 'Force 4: the bargaining power of suppliers' },
      { p: 'This is the same idea seen from the other end. **Supplier power** is high when a few suppliers sell something essential, when there is no good alternative, when changing supplier is slow and costly, or when the supplier could move into your business. Suppliers include more than parts makers: staff with rare skills, landlords and lenders count too.' },
      { p: '**In Veldania.** Motors and batteries make up 35% of the makers’ sales value. Four companies, Hollin Group among them, make almost all the motors. The frame is designed around the motor, so a change takes a year or more.' },
      { worked: { title: 'Worked example: a price rise from the parts makers', setup: 'Motors and batteries cost the industry 35% of its $408 million of sales. The suppliers raise prices by 10%, and at first the makers cannot pass it on.',
        steps: [
          'Cost of motors and batteries: `408 × 35% = $142.8` million',
          'Extra cost: `142.8 × 10% = $14.3` million',
          'Compared with operating profit: `14.3 ÷ 41.6 = 34.3%`'
        ],
        answer: 'A third of the industry’s operating profit moves to the suppliers. Supplier power is **high** for motors. Batteries come from more sources, so their makers have less power.' } },
      { h3: 'Force 5: rivalry among existing competitors' },
      { p: 'Rivalry is the force you can watch directly: price cuts, advertising, new models, longer guarantees. It is the most harmful when it is about **price**, because a cut goes straight from profit to customers and is hard to reverse. Rivalry is stronger when:' },
      { list: [
        '**There are many companies, or several of equal size**, so no leader calms the market.',
        '**Growth is slow**, so one company’s gain must be another’s loss.',
        '**Products are alike**, so price is all that is left to compete on.',
        '**Fixed costs are high**, so everyone cuts prices to keep the plant busy.',
        '**Capacity comes in large steps**, so a new plant floods the market.',
        '**Barriers to exit are high**, so losing companies stay and fight. Special machines that cannot be sold, redundancy costs and pride all keep them in.'
      ] },
      { worked: { title: 'Worked example: why price wars hurt so much', setup: 'All the makers cut prices by 5%, everyone follows, and volumes do not change. Sales were $408 million and operating profit $41.6 million.',
        steps: [
          'Income lost: `408 × 5% = $20.4` million',
          'New operating profit: `41.6 − 20.4 = $21.2` million',
          'Change: `21.2 ÷ 41.6 − 1 = −49%`'
        ],
        answer: 'A 5% price cut halves the profit. No cost fell, so the whole cut came out of profit.' } },
      { p: 'Capacity gives early warning. Suppose Veldania’s plants can make 300,000 bikes a year and make 240,000. **Capacity utilisation** is `240 ÷ 300 = 80%`. New plants for 60,000 more are being built. If sales rise 5% to 252,000, utilisation drops to `252 ÷ 360 = 70%`, and each maker will be tempted to cut prices to fill the gap.' },
      { p: 'Verdict on rivalry: **medium today and rising**. Brands differ, and Rundle hardly meets the others. But growth is slowing, capacity is arriving and prices have fallen every year.' },
      { tip: 'Both kinds of capacity matter. **Physical** capacity (plants, ships) is slow to build and hard to remove, so gluts last. Capacity that rests on **people or money** (consulting, insurance) can move in and out within months, so gluts pass sooner.' },
      { key: 'Few buyers, few suppliers and rivals with idle plants each take a slice of the profit; because margins are thin compared with sales, small changes in price or cost move profit a lot.' }
    ] },

    { id: 'forces-verdict', h: 'From five forces to one verdict', q: 'What do the five forces add up to?',
      link: 'Each force now has its own judgement. A list of five opinions is not yet an answer, so they must be combined and tested against the facts from the survey.',
      los: [3], blocks: [
      { h3: 'The scorecard' },
      { table: { caption: 'Veldanian e-bikes: the five forces', head: ['Force', 'Strength', 'Main evidence', 'Direction'], rows: [
        ['New entrants', 'Medium', 'Assembly is easy; low cost and shop space are not', 'Rising: scooter makers are looking'],
        ['Substitutes', 'Medium', 'Cheaper per year than bus or car; easy to give up', 'Steady'],
        ['Customers', 'High', 'Three chains buy 65%', 'Rising'],
        ['Suppliers', 'High (motors)', 'Four motor makers; a year or more to switch', 'Steady'],
        ['Rivalry', 'Medium', 'Falling prices; new plants on the way', 'Rising']
      ] } },
      { h3: 'Weigh, do not count' },
      { p: 'It is tempting to give each force points and take the average. Do not. One very strong force can be enough to ruin an industry, and one very strong barrier can protect it. Ask which one or two forces matter most here, and what they do to **prices, costs and the investment needed**.' },
      { p: 'Here the strong ones are the shops and the motor makers. The e-bike makers are squeezed between them. The shops hold the price down, the motor makers hold the costs up, and rivalry stops the makers from resisting together.' },
      { h3: 'Test it against the survey' },
      { p: 'The verdict must fit the facts. Industry ROIC is 12.8%, above the 9% cost of capital, so the forces have not yet won. But it has dropped from 16.2% in four years, prices are down 3.20% a year, and three forces are getting stronger. The conclusion: **a moderately attractive industry that is becoming less so**. Expect ROIC to keep drifting towards 9% unless something changes.' },
      { fig: { type: 'sides', title: 'What the structure of an industry tends to look like', left: ['Returns can stay high', ['High barriers to entry', 'Few good substitutes', 'Many small customers and suppliers', 'Few rivals, with different products', 'Steady shares and careful growth in capacity']], right: ['Returns are pressed down', ['Anyone can start', 'Cheap alternatives from other industries', 'A few large customers or suppliers', 'Many similar rivals, or slow growth', 'High fixed costs, idle plants, hard to leave']] } },
      { h3: 'Common mistakes with the five forces' },
      { list: [
        '**Mixing up the industry and the company.** The forces explain the return of the **average** member. Rundle earns 19.0% in the same industry in which small makers earn 3.0%.',
        '**Treating growth as good in itself.** Fast growth can attract newcomers and hand the profit to suppliers. Growth is not one of the five forces, although slow growth makes rivalry worse.',
        '**Calling government or technology a sixth force.** They matter through the five: a licence raises a barrier, a new technology creates a substitute. The next section deals with them.',
        '**Taking a photograph.** Forces change. Judge the direction as well as the strength.'
      ] },
      { trap: 'A strong force is always bad news for the industry’s profit. So "strong bargaining power of suppliers" lowers the industry’s returns, and raises those of the suppliers’ industry. Ask whose profit the question is about.' },
      { key: 'Find the one or two forces that matter most, say what they do to prices and costs, check the verdict against ROIC, and state which way it is moving.' }
    ] },

    { id: 'pestle', h: 'Outside influences: the PESTLE framework', q: 'What from the wider world could change the picture?',
      link: 'The five forces describe the industry as it is. The verdict said they can change, and what changes them often begins far away from the industry.',
      los: [3], blocks: [
      { h3: 'The weather around the industry' },
      { p: 'A farmer can know everything about the neighbours, the seed supplier and the grain buyer, and still lose the year to a drought. Step 4 looks at the weather: large changes that no company in the industry controls. **PESTLE** is a checklist of six kinds, so that you do not forget one.' },
      { table: { caption: 'The six PESTLE influences, with e-bike examples', head: ['Influence', 'What it covers', 'In Veldanian e-bikes'], rows: [
        ['**P**olitical', 'Government priorities, taxes and subsidies, trade barriers, stability', 'A $300 subsidy for buyers, due for review'],
        ['**E**conomic', 'GDP, incomes, interest rates, inflation, exchange rates', 'Bikes are bought on credit; motors are imported'],
        ['**S**ocial', 'Population, lifestyles, tastes, attitudes', 'More city living, older riders, interest in health'],
        ['**T**echnological', 'New products and ways of producing', 'Batteries get lighter and cheaper'],
        ['**L**egal', 'Laws and court decisions the industry must obey', 'Speed limits, safety tests, liability for battery fires'],
        ['**E**nvironmental', 'Climate, pollution, resources, waste', 'Clean transport helps demand; battery waste adds cost']
      ] } },
      { trap: 'Political and legal overlap. As a guide, **political** is what the government wants and may do (a planned subsidy, a trade dispute). **Legal** is what the law already demands (a safety rule, a contract, a liability). The exam usually gives a clear case. And note the two Es: economic and environmental.' },
      { h3: 'From a list to a consequence' },
      { p: 'A PESTLE list on its own is only a pile of headlines. For each item ask three things. Which force, price, volume or cost does it change? How much, and when? Is it a one-off or a lasting change? Then keep the two or three that matter.' },
      { fig: { type: 'flow', title: 'Turning a headline into a number', steps: [['Headline', 'The subsidy may end'], ['Route', 'Riders pay more, so some do not buy'], ['Effect', 'Fewer units sold, more idle capacity'], ['Forecast', 'Lower sales and stronger rivalry']] } },
      { worked: { title: 'Worked example: political, the subsidy ends', setup: 'A bike costs $2,100 in the shop, less the $300 subsidy. Demand falls by 1.2% for each 1% rise in what the rider pays (a price elasticity of −1.2). Makers receive $1,700 a bike and sell 240,000.',
        steps: [
          'The rider pays now: `2,100 − 300 = $1,800`; without the subsidy, `$2,100`',
          'Rise in price: `2,100 ÷ 1,800 − 1 = 16.67%`',
          'Change in units: `−1.2 × 16.67% = −20%`, so sales are `240,000 × 0.80 = 192,000` bikes',
          'Makers’ sales: `192,000 × 1,700 = $326.4` million, down `408 − 326.4 = $81.6` million'
        ],
        answer: 'One political decision could take a fifth off the market. With plants for 300,000 bikes, only `192 ÷ 300 = 64%` of capacity would be used, and a price war becomes likely. The outside event works through rivalry.' } },
      { worked: { title: 'Worked example: environmental, a battery recycling charge', setup: 'A new rule makes makers pay $25 a bike for recycling. They sell 240,000 bikes, earn $41.6 million before tax and interest, and can pass on half of the charge.',
        steps: [
          'Total charge: `240,000 × 25 = $6.0` million',
          'Kept by the makers: `6.0 × 50% = $3.0` million',
          'Compared with operating profit: `3.0 ÷ 41.6 = 7.2%`'
        ],
        answer: 'A moderate and lasting cost. It falls hardest on makers with thin margins, and the paperwork may discourage newcomers, so it even strengthens one barrier.' } },
      { h3: 'The same event, different winners' },
      { p: 'An outside change rarely hits all companies equally. Cheaper batteries help every maker, but they also help newcomers. A strict safety test is a burden for the small makers and a shield for Fennick, who can spread its cost over 90,000 bikes. So finish each point with a sentence on who gains and who loses.' },
      { table: { caption: 'Porter and PESTLE: two tools, two jobs', head: ['', 'Five forces', 'PESTLE'], rows: [
        ['Looks at', 'The players in and around the industry', 'The wider world'],
        ['Answers', 'Why is the industry as profitable as it is?', 'What could change that?'],
        ['Ends in', 'A verdict on long-run returns', 'Adjustments to forecasts and to the forces']
      ] } },
      { key: 'PESTLE lists political, economic, social, technological, legal and environmental influences; each one matters only once you have traced it to a force, a price, a volume or a cost.' }
    ] },

    { id: 'company-position', h: 'Using the picture: strategy, position and a forecast', q: 'What does all this say about one company?',
      link: 'The industry picture is complete. The last step brings it back to where the chapter began: judging and forecasting a single company inside it.',
      los: [0, 2, 3], blocks: [
      { h3: 'Same forces, different defences' },
      { p: 'All the e-bike makers face the same five forces, yet ROIC runs from 3.0% to 20.0%. The difference is how well each one shields itself. A **competitive strategy** is a company’s plan for earning more than its rivals under the same pressures. Porter named three basic ones. The next chapter teaches them in full, and here you need only their names and signs.' },
      { list: [
        '**Cost leadership**: make it more cheaply than anyone else, and sell at a low price or keep the difference. It needs scale and tight control. A price war hurts a cost leader least.',
        '**Differentiation**: offer something customers will pay more for, such as design, quality or service. The extra price must be larger than the extra cost.',
        '**Focus**: serve one narrow group better than the broad companies do, through low cost or through difference.'
      ] },
      { h3: 'Seeing the strategy in the numbers' },
      { table: { caption: 'Year 5, per bike (sales and operating profit divided by units)', head: ['Maker', 'Units (thousand)', 'Price ($)', 'Cost ($)', 'Operating profit ($)', 'ROIC'], rows: [
        ['Fennick', '90.0', '1,360', '1,169', '191', '20.0%'],
        ['Ostra', '40.8', '2,200', '1,965', '235', '12.0%'],
        ['Palewell', '38.4', '1,700', '1,565', '135', '10.0%'],
        ['Rundle', '15.3', '3,200', '2,703', '497', '19.0%']
      ] } },
      { p: '**Fennick** has the lowest price and the lowest cost: a cost leader. **Rundle** serves a niche at a high price: focus. **Ostra** gets $500 more a bike than Palewell, but spends $400 more to do so: differentiation that works, though much of the reward is spent on design and advertising. **Palewell** has an average price and nothing special to show for it. Porter’s phrase for that place is "stuck in the middle".' },
      { worked: { title: 'Worked example: two roads to a high ROIC', setup: 'ROIC is after-tax operating margin times capital turnover (sales per dollar of capital). Compare Fennick with Ostra.',
        steps: [
          'Fennick’s margin: `12.9 ÷ 122.4 = 10.5%`; turnover: `122.4 ÷ 64.5 = 1.90`',
          'Fennick’s ROIC: `10.5% × 1.90 = 20.0%`',
          'Ostra’s margin: `7.2 ÷ 89.76 = 8.0%`; turnover: `89.76 ÷ 60 = 1.50`',
          'Ostra’s ROIC: `8.0% × 1.50 = 12.0%`'
        ],
        answer: 'Fennick is ahead on both parts: it keeps more of each dollar sold and sells more with each dollar of capital. A single busy plant does both.' } },
      { h3: 'Will the advantage last' },
      { p: 'A position is worth paying for only if rivals cannot copy it soon. Hold the company against each force. Fennick’s low cost comes from scale, which is hard for a newcomer to match and helps in a price war. But it depends on the three chains more than Rundle does, because its bikes are plain and easy to replace on the shelf. And ROIC above the industry’s for many years is better evidence than one good year.' },
      { h3: 'From the industry to a forecast' },
      { formula: 'Company sales = Market size × Market share', name: 'Forecasting sales from the market down' },
      { worked: { title: 'Worked example: Fennick’s sales and profit next year', setup: 'From the analysis: units grow 6%, prices fall 3%, Fennick’s share rises from 30% to 31%, and its operating margin slips from 14.1% to 13.5% because of stronger customers and rivals. This year: market $408 million, Fennick’s sales $122.4 million, operating profit $17.2 million.',
        steps: [
          'Market next year: `408 × 1.06 × 0.97 = $419.5` million',
          'Fennick’s sales: `419.5 × 31% = $130.0` million, up `130.0 ÷ 122.4 − 1 = 6.2%`',
          'Operating profit: `130.0 × 13.5% = $17.6` million, up only about 2%'
        ],
        answer: 'Every input came from a step of this chapter: units from the market’s stage, price from rivalry, share from the trend, margin from the forces. If someone disagrees with the forecast, you can now see which step you disagree about.' } },
      { trap: 'Do not forecast each company alone. If your notes give Fennick 33%, Ostra 25%, Palewell 18%, Rundle 15% and the small makers 15%, the shares add up to 106%. Someone in your model must lose.' },
      { p: 'A last habit: write down what would change your mind. For this industry that is the subsidy decision, a launch by Mirador and the makers’ capacity plans. When one of them moves, go back to that step and work forward again.' },
      { key: 'The industry sets the average return, and strategy decides who beats it; turn both into market size, share and margin, and make sure the shares still add up to 100%.' }
    ] }
  ],
  recap: [
    'Industry analysis gives you the forecast base and the yardstick for a company; competitive analysis shows where the company stands within the industry.',
    'The order is define, survey, explain the structure, look at outside influences, then place the company, going back when facts and judgement disagree.',
    'Companies can be grouped by product, by sensitivity to the business cycle or by how their returns moved together; only the first tells you directly who competes with whom.',
    'GICS, ICB and TRBC give each listed company one label based on its principal activity, with revenue as the first test; government schemes classify all activity for statistics.',
    'Published groups can be too broad, ignore geography, hide mixed companies and change over time, so build your own peer group from them.',
    'Market size is units times price; split its growth into volume and price, and check the yearly path behind a CAGR.',
    'Compare growth with nominal GDP to see whether an industry is growing, mature or declining, and judge separately how cyclical it is.',
    'The life cycle runs from embryonic through growth, shakeout and maturity to decline; in the shakeout sales still rise, but rivalry is fierce.',
    'An industry creates value when its ROIC is above its cost of capital over a full cycle; look at how the return is spread among the companies.',
    'A company that grows more slowly than its market is losing share, even if its sales rise every year.',
    'The HHI adds the squared market shares; a rise shows more concentration, which is a clue to pricing power but not a proof.',
    'The five forces are new entrants, substitutes, customers, suppliers and rivalry; the stronger they are, the lower the industry’s long-run return.',
    'PESTLE covers political, economic, social, technological, legal and environmental influences, which act through the forces and through prices, volumes and costs.',
    'Company sales are market size times share, and all the shares in a forecast must add up to 100%.'
  ],
  formulas: [
    ['Market size', 'Market size = Units sold × Average price'],
    ['Compound annual growth rate', 'CAGR = (V_n ÷ V_0)^(1/n) − 1'],
    ['Market share', 'Market share = Company’s sales ÷ Market size'],
    ['Herfindahl-Hirschman index', 'HHI = Σ_(i=1)^n s_i^2'],
    ['Net operating profit after tax', 'NOPAT = Operating profit × (1 − Tax rate)'],
    ['Return on invested capital', 'ROIC = NOPAT ÷ Average invested capital'],
    ['ROIC split in two', 'ROIC = (NOPAT ÷ Sales) × (Sales ÷ Average invested capital)'],
    ['Economic profit', 'Economic profit = NOPAT − Cost of capital × Invested capital'],
    ['Sales forecast from the market', 'Company sales = Market size × Market share']
  ],
  glossary: [
    ['Industry', 'A group of companies that offer similar products or services to much the same customers.'],
    ['Sector', 'A wide group of related industries; the broadest level in GICS.'],
    ['Principal business activity', 'The line of business that brings a company most of its revenue or profit, used to classify it.'],
    ['GICS, ICB, TRBC', 'Commercial schemes that place each listed company in one industry group.'],
    ['Peer group', 'Companies similar enough in product, customers and business model to be compared fairly.'],
    ['Cyclical company', 'One whose sales and profits rise and fall strongly with the economy.'],
    ['Defensive company', 'One whose sales and profits stay fairly steady through the business cycle.'],
    ['Market size', 'Total yearly sales of all companies in an industry, in money or units.'],
    ['CAGR', 'The steady yearly growth rate that links the first and last value of a period.'],
    ['Industry life cycle', 'The typical path of an industry: embryonic, growth, shakeout, mature, decline.'],
    ['Shakeout', 'The stage in which growth slows, capacity is too large, prices fall and weak firms leave.'],
    ['ROIC', 'After-tax operating profit divided by average long-term capital.'],
    ['Economic profit', 'After-tax operating profit minus a charge for all the capital used.'],
    ['Market share', 'A company’s sales as a percentage of the sales of its whole market.'],
    ['HHI', 'The sum of the squared market shares, a measure of how concentrated a market is.'],
    ['Barrier to entry', 'Something that makes it slow, costly or impossible for newcomers to compete on equal terms.'],
    ['Substitute', 'A product from another industry that meets the same need.'],
    ['Five forces', 'New entrants, substitutes, customer power, supplier power and rivalry, which together shape an industry’s profitability.'],
    ['Capacity utilisation', 'Actual output as a percentage of what the plants could produce.'],
    ['PESTLE', 'A checklist of political, economic, social, technological, legal and environmental influences.'],
    ['Competitive strategy', 'A company’s plan for earning more than its rivals: cost leadership, differentiation or focus.']
  ],
  checks: [
    ['-18/-2', '9.0'], ['-0.4/-2', '0.2'], ['1000*0.35-250', '100'], ['1000*0.82', '820'], ['820*0.35-250', '37'], ['(1000*0.82*0.35-250)/(1000*0.35-250)*100-100', '−63'],
    ['110/200*100', '55.0'], ['90/200*100', '45.0'], ['8/(8+18)*100', '30.8'], ['18/(8+18)*100', '69.2'],
    ['128*1950/1000', '249.6'], ['160*1880/1000', '300.8'], ['192*1810/1000', '347.5'], ['219*1750/1000+1e-9', '383.3'], ['240*1700/1000', '408.0'],
    ['128/100*100-100', '28.0'], ['160/128*100-100', '25.0'], ['192/160*100-100', '20.0'], ['219/192*100-100', '14.1'], ['240/219*100-100', '9.6'],
    ['249.6/200*100-100', '24.8'], ['160*1880/(128*1950)*100-100', '20.5'], ['192*1810/(160*1880)*100-100', '15.5'], ['219*1750/(192*1810)*100-100', '10.3'], ['240*1700/(219*1750)*100-100', '6.5'],
    ['100*(Math.exp(Math.log(408/200)/5)-1)', '15.33'], ['100*(Math.exp(Math.log(2.4)/5)-1)', '19.14'], ['100*(Math.exp(Math.log(0.85)/5)-1)', '−3.20'],
    ['Math.pow(2.4,0.2)', '1.1914'], ['Math.pow(0.85,0.2)', '0.9680'], ['Math.pow(2.04,0.2)', '1.1533'],
    ['10000000*0.3', '3,000,000'], ['3000000/8', '375,000'], ['375000*1600/1e6', '600'], ['240/375*100', '64'],
    ['17.2*0.75', '12.9'], ['9.6*0.75', '7.2'], ['5.2*0.75', '3.9'], ['7.6*0.75', '5.7'], ['2.0*0.75', '1.5'],
    ['17.2*0.75/64.5*100', '20.0'], ['9.6*0.75/60*100', '12.0'], ['5.2*0.75/39*100', '10.0'], ['7.6*0.75/30*100', '19.0'], ['2*0.75/50*100', '3.0'],
    ['17.2+9.6+5.2+7.6+2', '41.6'], ['41.6*0.75', '31.2'], ['64.5+60+39+30+50', '243.5'], ['41.6*0.75/243.5*100', '12.8'], ['41.6*0.75/243.5*100-9', '3.8'],
    ['(0.2-0.09)*64.5', '7.1'], ['(0.12-0.09)*60', '1.8'], ['(0.1-0.09)*39', '0.4'], ['(0.19-0.09)*30', '3.0'], ['(0.03-0.09)*50', '−3.0'], ['(31.2/243.5-0.09)*243.5', '9.3'],
    ['3*5', '15'], ['30*0.4', '12'],
    ['0.17*200', '34.0'], ['0.16*408', '65.3'], ['0.22*408', '89.8'], ['0.22*408', '89.76'], ['0.12*408', '49.0'], ['0.2*408', '81.6'], ['0.2*200', '40.0'], ['0.3*408', '122.4'],
    ['100*(Math.pow(0.16*408/(0.17*200),0.2)-1)', '13.9'], ['100*(Math.pow(2.04*1.5,0.2)-1)', '25.1'], ['90/240*100', '37.5'],
    ['20*20+18*18+17*17+5*5+20*4', '1,118'], ['30*30+22*22+16*16+12*12+10*4', '1,824'], ['1824-1118', '706'], ['10000/1824', '5.5'],
    ['1800/8+90', '315'], ['500/10+30', '80'], ['45*12', '540'],
    ['408*0.65', '265.2'], ['408*0.65*0.02', '5.304'], ['408*0.65*0.02/41.6*100', '12.75'], ['408*0.35', '142.8'], ['408*0.035', '14.3'], ['408*0.035/41.6*100', '34.3'],
    ['408*0.05', '20.4'], ['41.6-20.4', '21.2'], ['-20.4/41.6*100', '−49'], ['240/300*100', '80'], ['240*1.05', '252'], ['252/360*100', '70'],
    ['300/1800*100', '16.67'], ['-1.2*300/1800*100', '−20'], ['240000*(1-0.2)', '192,000'], ['192000*1700/1e6', '326.4'], ['192/300*100', '64'],
    ['240000*25/1e6', '6.0'], ['3/41.6*100', '7.2'],
    ['90*1.36+40.8*2.2+38.4*1.7+15.3*3.2+81.6', '408'], ['0.3*408e6/90000', '1,360'], ['0.22*408e6/40800', '2,200'], ['0.16*408e6/38400', '1,700'], ['0.12*408e6/15300', '3,200'],
    ['17.2e6/90000', '191'], ['9.6e6/40800', '235'], ['5.2e6/38400', '135'], ['7.6e6/15300', '497'],
    ['1360-17.2e6/90000', '1,169'], ['2200-9.6e6/40800', '1,965'], ['1700-5.2e6/38400', '1,565'], ['3200-7.6e6/15300', '2,703'],
    ['12.9/122.4*100', '10.5'], ['122.4/64.5', '1.90'], ['7.2/89.76*100', '8.0'], ['89.76/60', '1.50'],
    ['408*1.06*0.97', '419.5'], ['408*1.06*0.97*0.31', '130.0'], ['408*1.06*0.97*0.31/122.4*100-100', '6.2'], ['408*1.06*0.97*0.31*0.135', '17.6'], ['17.2/122.4*100', '14.1'],
    ['33+25+18+15+15', '106']
  ]
});
