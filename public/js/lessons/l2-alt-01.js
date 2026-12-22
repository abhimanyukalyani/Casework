/* Level II Alternative Investments, Learning Module 1: Introduction to Commodities and Commodity Derivatives.
   Original teaching text written for this site. */
LESSON('r2-alt-01', {
  minutes: 105,
  why: 'Commodities are the raw materials of the economy, and most investors reach them through futures rather than by filling a warehouse. That one fact changes everything: your return depends not only on where the price goes but also on the shape of the futures curve and on the interest your collateral earns. This chapter takes you from what is in each sector and how it gets to market, through the theories of futures prices, to the three-part return calculation, swaps and indexes that the exam tests with numbers.',
  before: ['r1-alt-05', 'r1-deriv-04', 'r2-deriv-01'],
  outcomes: [
    'Compare the main commodity sectors (energy, grains, industrial metals, livestock, precious metals, softs) and what drives supply, demand and price in each',
    'Compare the life cycle of each sector, from production through storage and transport to trading or consumption',
    'Contrast how commodities are valued with how shares and bonds are valued',
    'Describe the participants in commodity futures markets: hedgers, traders and investors, arbitrageurs, exchanges, analysts and regulators',
    'Analyse how spot and futures prices relate in contango and in backwardation, using the basis and calendar spreads',
    'Compare the theories of futures returns: insurance (normal backwardation), hedging pressure and storage with a convenience yield',
    'Describe, calculate and interpret price return, roll return and collateral return for a fully collateralised futures position',
    'Contrast roll return in contango with roll return in backwardation',
    'Describe how total return, excess return, basis, variance and volatility swaps give or change commodity exposure, and work out their settlements',
    'Describe how index construction choices (coverage, weights, rolling, rebalancing, governance) affect index returns'
  ],
  sections: [
    { id: 'what-commodities-are', h: 'What a commodity is, and how investors own one', los: [0, 6], blocks: [
      { p: 'A **commodity** is a physical good that is much the same whoever produces it: a barrel of a given grade of crude oil, a bushel of wheat, a tonne of copper. Because one unit can stand in for another, buyers compare on price, grade and place, not on brand. That sameness is what lets commodities trade on exchanges.' },
      { p: 'A share or a bond is a claim on future cash. A commodity is a **thing**, and it pays its owner nothing while it waits. It costs money to store and insure, some kinds spoil, and its value comes from being used: burned, eaten, wired into a building or worn.' },
      { eg: 'Holding shares is like owning a flat that you let out: rent arrives while you wait. Holding copper is like owning a full garage: nothing arrives except the bill for the garage. You gain only if somebody later pays you enough more for what is inside.' },
      { h3: 'The six sectors' },
      { table: { caption: 'The commodity sectors at a glance', head: ['Sector', 'Main members', 'What most often moves the price'], rows: [
        ['Energy', 'Crude oil, natural gas, refined products such as petrol, diesel and heating oil', 'Economic growth, producer policy, politics, weather, pipelines and refineries'],
        ['Grains', 'Corn (maize), soybeans, wheat, rice', 'Weather, planted area, disease, biofuel rules, trade policy'],
        ['Industrial (base) metals', 'Copper, aluminium, nickel, zinc, lead, tin, iron ore', 'Industrial output and construction, mine and smelter capacity, strikes'],
        ['Livestock', 'Cattle, hogs, sheep, poultry', 'Feed prices, herd size, disease, incomes'],
        ['Precious metals', 'Gold, silver, platinum', 'Real interest rates, inflation fears, the dollar, jewellery and some industrial use'],
        ['Softs (cash crops)', 'Coffee, cocoa, sugar, cotton', 'Weather in a few growing regions, tree age and disease, incomes']
      ] } },
      { p: 'The sectors do not move as one block. A frost that lifts coffee does nothing to nickel. A recession that sinks copper may lift gold. So "commodities" is less like one asset class and more like six small ones that share a trading method.' },
      { h3: 'Four ways to get exposure' },
      { list: [
        '**Own the physical good.** Practical for gold, awkward for wheat, close to impossible for natural gas. You pay storage and insurance.',
        '**Buy shares in producers.** You get a company with managers, debts and hedges, so the link to the commodity price is loose and the shares also move with the stock market.',
        '**Buy futures.** The main route for investors and the heart of this chapter.',
        '**Use a swap, fund or note** linked to futures or to a commodity index. Behind almost all of these sit futures.'
      ] },
      { h3: 'A short recap of futures' },
      { p: 'A **futures contract** is an exchange-traded agreement to buy or sell a set amount at a set date and price, with gains and losses settled daily through a margin account. You studied the pricing in the derivatives chapters. Here you need three facts. No price is paid up front, only margin. Every contract expires, so a long-term holder must keep replacing it. And most positions are closed before expiry, so few investors ever see a barrel.' },
      { def: ['Physical and cash settlement', 'Under physical settlement a contract still open at expiry is settled by delivering the good at a named place. Under cash settlement only the final gain or loss is paid. Physical settlement ties futures tightly to one place and grade; cash settlement suits investors who cannot take delivery.'] },
      { eg: 'In April 2020 lockdowns cut oil demand so sharply that storage near the delivery point for the main US crude contract was almost all full or booked. On the day before expiry, holders who could not take delivery paid others to take the contract away, and the price settled at about −$38 a barrel. Oil had not become worthless; storage at that place on that date had become priceless.' },
      { key: 'A commodity is a physical good with no cash flows and a cost of carry; investors mostly hold it through expiring futures contracts, so the futures curve matters as much as the price.' }
    ] },

    { id: 'energy', h: 'Energy: crude oil, refined products and natural gas', los: [0, 1], blocks: [
      { p: 'Energy is the largest commodity sector by value. Its three parts are linked (gas is often found with oil, and refined products are made from oil), but they behave differently because they are stored and moved differently.' },
      { h3: 'Crude oil' },
      { p: '**Crude oil** is not one good. Light crude flows easily and yields more petrol and diesel; heavy crude does not. Sweet crude is low in sulphur; sour crude is high and costs more to clean. Light sweet grades therefore usually sell for more. Two grades act as reference prices for the world: Brent, from the North Sea, and West Texas Intermediate (WTI), delivered at Cushing, Oklahoma.' },
      { fig: { type: 'flow', title: 'The life cycle of crude oil', steps: [['Find and drill', 'years, with heavy spending before the first barrel'], ['Extract', 'output falls as the field ages'], ['Transport', 'pipeline, ship, rail'], ['Store', 'tanks, caverns, ships, or simply left in the ground'], ['Refine', 'heated and split into products'], ['Consume', 'transport, industry, heating']] } },
      { p: 'Crude can be stored almost without limit, and leaving it in the ground is itself a kind of storage. Governments keep strategic reserves. New conventional fields take years to bring on, so supply responds slowly. Shale wells are quicker to drill but their output falls quickly too, which has made part of supply more responsive to price.' },
      { list: [
        '**Demand:** growth, transport use, the efficiency of engines, and the switch to other fuels.',
        '**Supply:** decisions by large producing countries acting together, new technology, and the cost of the most expensive barrel still needed.',
        '**Politics:** wars, sanctions and shipping risks matter more here than anywhere else, because reserves are concentrated in a few regions.'
      ] },
      { h3: 'Refined products' },
      { p: 'Almost nobody uses crude directly. A **refinery** turns it into petrol (gasoline), diesel, heating oil, jet fuel and other products. Refineries are costly to stop and start, so they run close to flat out. Products keep for far less time than crude, so stocks are thin and local. That makes product prices jumpy when a refinery closes or a storm hits a coast full of them.' },
      { p: 'Products are seasonal. Petrol demand peaks in the summer driving season; heating oil demand peaks in winter. Refiners also shut for maintenance between peaks. A refiner earns the gap between product prices and crude, called the **crack spread**.' },
      { formula: 'Crack spread = (2 × Petrol + 1 × Diesel − 3 × Crude) ÷ 3', name: 'The 3-2-1 crack spread, per barrel of crude', vars: [['Petrol', 'price of a barrel of petrol'], ['Diesel', 'price of a barrel of diesel'], ['Crude', 'price of a barrel of crude']], where: 'Three barrels of crude are assumed to give two of petrol and one of diesel. Products are often quoted per US gallon; one barrel is 42 gallons.' },
      { worked: { title: 'Worked example: a refiner’s margin', setup: 'Crude costs $72.00 a barrel. Petrol sells at $2.15 a gallon and diesel at $2.40 a gallon. Find the 3-2-1 crack spread.',
        steps: [
          'Petrol per barrel: `2.15 × 42 = $90.30`',
          'Diesel per barrel: `2.40 × 42 = $100.80`',
          'Revenue from three barrels of crude: `2 × 90.30 + 1 × 100.80 = $281.40`',
          'Cost of three barrels: `3 × 72.00 = $216.00`',
          'Spread per barrel: `(281.40 − 216.00) ÷ 3 = **$21.80**`'
        ],
        answer: 'The refiner earns a gross $21.80 for each barrel processed, before running costs. A refiner is hurt by dear crude only if product prices do not follow.' } },
      { h3: 'Natural gas' },
      { p: '**Natural gas** can go from the well to the user with little processing: impurities and useful liquids are removed, and it is ready to burn. The hard part is moving and storing it. By land it needs a pipeline. By sea it must be chilled into liquefied natural gas (LNG), shipped in special vessels and warmed back into gas at the other end. So gas has long had regional prices, joined only loosely by LNG.' },
      { p: 'Gas that comes up with oil is **associated gas**. Its supply depends on the oil price, not on the gas price, so gas can keep flowing even when it is cheap. Gas from fields drilled for gas alone is unassociated.' },
      { p: 'Demand swings with the weather: cold winters for heating and hot summers for the power that runs air conditioning. Output is steady through the year, so gas is pumped into underground storage in the mild months and drawn out in winter. The futures curve shows this as a hump around the winter months rather than a smooth line.' },
      { fig: { type: 'line', title: 'An invented natural gas futures curve, seen in March: dear in winter, cheap in spring', x: 'Months from now (1 = April, 10 = January)', y: 'Futures price ($ per million British thermal units)', series: [{ name: 'Futures price', pts: [[1, 2.60], [2, 2.62], [3, 2.70], [4, 2.78], [5, 2.80], [6, 2.78], [7, 2.85], [8, 3.25], [9, 3.60], [10, 3.72], [11, 3.62], [12, 3.20]] }], marks: [{ x: 10, y: 3.72, label: 'January 3.72' }], note: 'April gas at 2.60 cannot easily be turned into January gas at 3.72, because storage space is limited and costs money.' } },
      { trap: 'Do not treat energy as one story. Crude is easy to store and priced in a world market; gas is hard to store and move, so weather and local pipes dominate; refined products have a short storage life and depend on refineries.' },
      { key: 'Crude is storable, global and political; refined products are perishable and hang on refineries; gas is ready to use but hard to move and store, so it is seasonal and regional.' }
    ] },

    { id: 'metals', h: 'Metals: industrial and precious', los: [0, 1], blocks: [
      { p: 'Metals do not rot, do not care about rain, and can sit in a warehouse for years. That removes the seasonal rhythm you see in gas and crops. What is left is the business cycle on the demand side and very slow, very expensive capacity on the supply side.' },
      { h3: 'Industrial metals' },
      { p: '**Industrial metals**, also called base metals, go into buildings, cars, cables, cans and machines. Demand follows industrial production and construction, so prices rise and fall with the economy. Copper is used so widely that traders watch it as a rough gauge of world growth.' },
      { fig: { type: 'flow', title: 'The life cycle of a base metal such as copper', steps: [['Mine the ore', 'often under one part metal in a hundred'], ['Concentrate', 'crush and separate near the mine'], ['Smelt and refine', 'heat or electricity gives nearly pure metal'], ['Store', 'exchange and private warehouses'], ['Fabricate', 'rod, wire, sheet'], ['Use and recycle', 'scrap returns as new supply']] } },
      { p: 'A mine and a smelter cost billions and take many years to plan and build. Bigger plants have lower unit costs, so owners build big and then run at full capacity, even in weak markets, because the fixed costs are already sunk. The result is a pattern of long gluts and long shortages. When demand surprises, supply cannot answer for years, so **price does the adjusting**.' },
      { eg: 'It is like a town with one bridge. Building a second takes ten years. When traffic grows in year two, no planner can help you: the queue, or the toll, has to rise. When the second bridge finally opens, both stand half empty for a while and tolls collapse.' },
      { p: 'Costs matter as well. Smelting aluminium uses so much electricity that power prices feed directly into its cost. Falling ore grades raise the cost of new copper. Environmental rules, strikes and changes in mining tax can each take out supply suddenly.' },
      { h3: 'Precious metals' },
      { p: '**Precious metals** have two lives. As goods they go into jewellery, electronics and, for platinum and its relatives, vehicle exhaust cleaning. As money-like assets they are bought as a store of value. For gold the second life dominates: almost all the gold ever mined still exists above ground, so one year of mine output is small next to the stock that could be sold.' },
      { p: 'So the gold price is driven less by mines and more by holders. It tends to do well when people fear inflation or a weak currency, and when **real interest rates** are low, because gold pays no interest and low real rates make that sacrifice cheap. Central banks are large holders. Silver and platinum have more industrial use, so they feel the business cycle more.' },
      { table: { caption: 'Industrial and precious metals compared', head: ['Feature', 'Industrial metals', 'Precious metals'], rows: [
        ['Main reason to hold', 'To use in making things', 'Store of value, jewellery, some industry'],
        ['Demand follows', 'Business cycle, construction', 'Real rates, inflation fears, currencies, incomes'],
        ['Stock above ground', 'Weeks or months of use', 'For gold, many years of output'],
        ['Storage cost against value', 'Moderate: bulky, low value per tonne', 'Very low: tiny volume, high value'],
        ['Seasonal?', 'Hardly', 'Slightly, through jewellery buying']
      ] } },
      { tip: 'One question sorts out any metal: who would sell more tomorrow if the price jumped? For copper almost nobody can quickly. For gold, millions of existing holders can.' },
      { key: 'Metals store well and are not seasonal; base metal prices swing with the business cycle against slow, lumpy capacity, while gold behaves like a currency with a huge existing stock.' }
    ] },

    { id: 'crops-and-livestock', h: 'Grains, softs and livestock', los: [0, 1], blocks: [
      { p: 'These sectors are alive. Biology sets a timetable that no price can hurry, and weather and disease can overturn it at any point. Once a crop is planted, the size of the harvest is out of the farmer’s hands until the next season.' },
      { h3: 'Grains' },
      { p: '**Grains** (corn, soybeans, wheat, rice) are grown afresh each year: plant, grow, form the seed, ripen, harvest. They store well in silos, so one harvest feeds the market until the next. Stocks are highest just after harvest and lowest just before it. That makes the weeks before harvest the nervous ones.' },
      { p: 'The two hemispheres harvest at different times, which spreads supply through the year. North American corn is planted in spring and gathered in autumn; South American soybeans come in during the first half of the calendar year. Winter wheat is planted in autumn and cut in early summer. A bad harvest in one half of the world can be partly made good by the other about six months later.' },
      { list: [
        '**Supply:** weather at the critical growing stage, planted area (farmers switch between corn and soybeans as relative prices move), disease, and seed technology.',
        '**Demand:** food, animal feed, and fuel. Rules that require ethanol or biodiesel in motor fuel tie grain prices to energy.',
        '**Policy:** food is politically sensitive, so governments ban exports, hold reserves and pay subsidies.'
      ] },
      { h3: 'Softs' },
      { p: '**Softs** are the cash crops grown mostly in warm climates: coffee, cocoa, sugar and cotton. Coffee and cocoa grow on trees that take several years to give a first crop, so high prices today bring new supply only years later, and often all at once. Production is concentrated: a large share of cocoa comes from West Africa and a large share of coffee from Brazil and Vietnam. One frost or one tree disease can move the whole world price.' },
      { p: 'Harvested coffee beans are shipped before roasting, because green beans keep for months while roasted coffee goes stale in weeks. Quality also decides price: arabica, used for finer coffee, trades separately from robusta, used in instant coffee and blends. Demand for coffee and chocolate rises with incomes and changes little with price from week to week.' },
      { h3: 'Livestock' },
      { p: '**Livestock** (cattle, hogs, sheep, poultry) depends on the time it takes to breed and grow an animal. A chicken is ready in weeks, a hog in about six months from birth, and cattle in roughly one and a half to two years. Short cycles let supply respond quickly; cattle supply responds very slowly.' },
      { p: 'The live animal cannot be stored. It eats every day, and past its best weight it eats without gaining value. Freezing helps with meat but not fully, because fresh meat sells for more. **Feed** is the largest running cost, so grain prices drive livestock prices, and in a way that surprises many candidates.' },
      { worked: { title: 'Worked example: why dearer corn first makes beef cheaper', setup: 'Corn rises sharply after a drought. Follow the effect on cattle prices, first over a few months and then over two years.',
        steps: [
          'Feeding an animal to full weight now costs more than the extra weight will earn',
          'Farmers sell animals to slaughter earlier and keep fewer females for breeding',
          'Months 1 to 6: more meat reaches the market, so cattle prices **fall**',
          'Year 1 to 2: the herd is smaller and fewer calves are born, so less meat reaches the market and prices **rise**'
        ],
        answer: 'A feed shock pushes livestock prices down in the short run and up in the long run. An exam item that gives only one horizon is testing whether you noticed which one.' } },
      { p: 'Disease works on both sides at once. An outbreak kills animals (less supply) but can also close export markets or frighten buyers (less demand), so the price can move either way.' },
      { trap: 'Higher grain prices do not lift livestock prices straight away. The first effect is more slaughter and lower prices; the shortage comes later.' },
      { key: 'Biology sets the clock: grains renew once a year and store well, tree crops respond over years, and livestock cannot be stored, so feed prices push animals to market early and create a shortage later.' }
    ] },

    { id: 'life-cycles-compared', h: 'Comparing life cycles, and why they show up in prices', los: [1, 0, 4], blocks: [
      { p: 'You can now line the sectors up. Three questions capture most of what a life cycle does to a price. **How long does it take to make more?** **Can it be stored, and at what cost?** **How ready is it to use when it leaves the ground?**' },
      { table: { caption: 'Life cycles side by side', head: ['Sector', 'Time to raise supply', 'Storage', 'Steps before use', 'Seasonal?'], rows: [
        ['Crude oil', 'Years for new fields, months for shale', 'Easy, even in the ground', 'Must be refined', 'Mild'],
        ['Natural gas', 'Months to years; also a by-product of oil', 'Costly and limited', 'Very few', 'Strong'],
        ['Refined products', 'Limited by refinery capacity', 'Short storage life', 'Ready', 'Strong'],
        ['Industrial metals', 'Many years for mines and smelters', 'Easy, bulky', 'Smelt, refine, fabricate', 'Hardly'],
        ['Precious metals', 'Years, but a large stock can be sold', 'Very easy and cheap', 'Refine', 'Slight'],
        ['Grains', 'One season', 'Good, in silos', 'Mill or feed', 'Strong'],
        ['Softs', 'Several years for tree crops', 'Months to a year or more', 'Roast, press, spin, refine', 'Strong'],
        ['Livestock', 'Weeks (poultry) to years (cattle)', 'Live animals: none', 'Slaughter and pack', 'Some']
      ] } },
      { h3: 'From life cycle to price behaviour' },
      { list: [
        '**Slow supply means big price swings.** If output cannot change this year, price alone must balance a demand shock.',
        '**Poor storage means a link is missing between today and tomorrow.** Stocks are the shock absorber. Where they cannot be held, today’s shortage lands fully on today’s price.',
        '**Seasons bend the futures curve.** A January gas price and an April gas price are almost prices of two different goods.',
        '**Long chains create spreads.** Where a raw good must be processed (crude to petrol, soybeans to meal and oil, feeder cattle and corn to finished cattle), the processor’s margin is itself something people trade.'
      ] },
      { eg: 'Compare bread and biscuits in a village shop. If the van does not come, bread runs out today and the last loaves are precious. Nobody notices a missing biscuit delivery, because there is a month of tins on the shelf. Same shop, same van, different storage life.' },
      { h3: 'Forces that reach across sectors' },
      { p: 'A few drivers touch nearly every commodity. Most are priced in US dollars, so a stronger dollar makes them dearer for everyone else and tends to weigh on prices. Growth in large emerging economies lifts demand for metals and energy first, then for better food. Interest rates change the cost of holding stocks. Weather patterns such as El Niño shift rain and temperature across several crop regions at the same time.' },
      { tip: 'For an unfamiliar commodity in a vignette, write three words in the margin: supply lag, storage, season. They usually settle which answer about price behaviour or curve shape fits.' },
      { key: 'Supply lag, storability and season explain most differences between sectors: the slower the supply and the poorer the storage, the more today’s shortage falls on today’s price.' }
    ] },

    { id: 'valuation', h: 'Valuing commodities compared with shares and bonds', los: [2], blocks: [
      { p: 'A share is worth the present value of the dividends or free cash flow it will bring. A bond is worth the present value of its coupons and principal. Both methods need **cash flows**, and a commodity has none. There is no dividend to grow and no coupon to discount.' },
      { p: 'What does a commodity owner receive? One amount, once: the selling price at some future date. And between now and then money goes out, for storage, insurance, transport and finance. So the value today is the discounted value of a **forecast price**, less the costs of getting there.' },
      { formula: 'Value today = (Expected future price − Storage and transport costs) ÷ (1 + r)^T', name: 'Value of a stored commodity', vars: [['Expected future price', 'your forecast of the selling price at year T'], ['Storage and transport costs', 'costs up to the sale, paid at year T here'], ['r', 'required annual return for this risk'], ['T', 'years until sale']] },
      { worked: { title: 'Worked example: is stored copper worth buying?', setup: 'An analyst expects copper at $9,900 a tonne in one year. Storage and insurance will cost $240 a tonne, paid at the end. The required return is 10%. Copper trades at $8,650 today.',
        steps: [
          'Net amount received in one year: `9,900 − 240 = 9,660`',
          'Discount for one year: `9,660 ÷ 1.10 = **8,781.82**`',
          'Compare with the market: `8,781.82 − 8,650 = 131.82`'
        ],
        answer: 'On this forecast copper is worth $8,781.82, or $131.82 above its market price. All of that rests on the $9,900 forecast. No contract or dividend history stands behind it.' } },
      { h3: 'So where does the forecast come from?' },
      { p: 'From supply and demand. An analyst studies stocks, output plans, weather, costs and buyers, and asks what price would bring the two sides into line. The spot price today already reflects what the market knows, and the futures price adds the market’s terms for a later date. Futures prices are visible, so valuation often turns into a question of whether the futures curve looks right.' },
      { table: { caption: 'Valuing three kinds of asset', head: ['Question', 'Shares', 'Bonds', 'Commodities'], rows: [
        ['What is owned', 'A claim on a company’s profit', 'A promise to pay set amounts', 'A physical good'],
        ['Cash while you hold', 'Dividends, perhaps growing', 'Coupons', 'None; you pay storage'],
        ['Core method', 'Discounted dividends, free cash flow, multiples', 'Discounted cash flows on a yield or spot curve', 'Forecast of supply and demand; future price less holding costs'],
        ['Life', 'No end date', 'Fixed maturity', 'The good may last or spoil; the futures contract expires'],
        ['Main derivative used', 'Options and index futures', 'Bond and rate futures, swaps', 'Futures are the main route to exposure']
      ] } },
      { eg: 'An orchard can be valued by its yearly apples. An apple cannot. An apple is worth what someone will pay for it, today or next month, less the cost of the cold store.' },
      { trap: 'A statement that a commodity is "valued by discounting its expected cash flows, as a share is" is wrong. There is only a single sale price, and the carrying costs reduce it rather than add to it.' },
      { key: 'Shares and bonds are worth their discounted cash flows; a commodity has none, so its value rests on a forecast of a future selling price from supply and demand, less the cost of storing and moving it.' }
    ] },

    { id: 'participants', h: 'Who trades commodity futures', los: [3], blocks: [
      { p: 'A futures market works because people with opposite needs meet there. Some want to get rid of price risk they already have. Others are paid, or hope to be paid, to take it on. Around them stand those who run the market, study it and police it.' },
      { h3: 'Hedgers' },
      { p: '**Hedgers** have a business exposure to the commodity and use futures to fix a price. A producer (a farmer, a miner, an oil company) is hurt by falling prices, so it **sells** futures: a short hedge. A user (a mill, an airline, a cable maker) is hurt by rising prices, so it **buys** futures: a long hedge. Storage operators and merchants hedge the stocks they carry.' },
      { worked: { title: 'Worked example: a cereal maker’s long hedge', setup: 'Brookmere Mills needs 200,000 bushels of wheat in three months. Futures (5,000 bushels a contract) trade at $6.20. In three months the futures price is $6.85 and wheat at the mill costs $6.90.',
        steps: [
          'Contracts to buy: `200,000 ÷ 5,000 = 40`',
          'Futures gain: `(6.85 − 6.20) × 200,000 = $130,000`',
          'Wheat bought in the spot market: `6.90 × 200,000 = $1,380,000`',
          'Net cost: `1,380,000 − 130,000 = $1,250,000`, or `1,250,000 ÷ 200,000 = **$6.25**` a bushel'
        ],
        answer: 'The mill pays $6.25 rather than $6.90. The result is the futures price it locked in, $6.20, plus the $0.05 gap between spot and futures when it closed the hedge. That gap, the basis, is the one risk the hedge leaves behind.' } },
      { h3: 'Traders and investors' },
      { list: [
        '**Informed investors (speculators)** take price risk on purpose because they believe they know something the price does not yet show. They bring information, and they take the other side from hedgers.',
        '**Liquidity providers** stand ready to buy and sell for short periods and earn a small margin. They let a farmer sell today even when no baker wishes to buy today.',
        '**Arbitrageurs** trade the gap between linked prices, above all between the physical good and futures. Those who own storage can buy the good, store it and sell futures when the gap more than pays the cost. They keep spot and futures prices tied together.',
        '**Index and passive investors** hold long futures positions for diversification or protection from inflation and simply keep rolling them.'
      ] },
      { p: 'The line between hedger and speculator is not clean. A producer that hedges only when it dislikes the price is taking a view. An airline that stops hedging because it expects cheaper fuel is speculating by doing nothing.' },
      { h3: 'Exchanges, analysts and regulators' },
      { list: [
        '**Exchanges** (for example CME Group, ICE, the London Metal Exchange and the Shanghai Futures Exchange) set contract terms, run trading and, through a clearing house, stand between buyer and seller. Some also approve warehouses.',
        '**Analysts** outside the trading chain publish data and forecasts: government departments that report on crops and stocks, international energy bodies, trade associations, and commercial firms that track cargoes or satellite images. Official reports can move prices in seconds.',
        '**Regulators** aim for fair and orderly markets and watch for manipulation, often through position limits and reporting. In the US the main one is the Commodity Futures Trading Commission. Other countries give the job to a securities regulator or a wider financial authority, and rules differ from place to place.'
      ] },
      { eg: 'Think of house insurance. Homeowners are the hedgers. The insurer is the speculator that takes on the risk for a price. Brokers give liquidity, surveyors are the analysts, and the state supervises. Remove the insurer and homeowners would have nobody to pass the risk to.' },
      { trap: 'Speculators are not a fault in the system. Without them, hedgers on one side of the market could trade only when an equal and opposite hedger appeared. An answer that says speculators have no useful role is wrong.' },
      { key: 'Hedgers shed price risk, informed investors and liquidity providers take it, arbitrageurs tie spot to futures, and exchanges, analysts and regulators keep the market running, informed and fair.' }
    ] },

    { id: 'spot-futures-curves', h: 'Spot, futures, the basis, contango and backwardation', los: [4], blocks: [
      { p: 'The **spot price** is the price for delivery now, at a given place and grade. A **futures price** is set today for delivery at a later date. List the futures prices by delivery month and you have the **futures curve**, or forward curve. The contract closest to expiry is the **near** or front contract; later ones are far or deferred contracts.' },
      { p: 'From here on we follow one invented grade, Calder crude, in two different years. In both, the spot price is $72.00. In the first year tanks are full. In the second, stocks are tight.' },
      { table: { caption: 'Calder crude: two futures curves with the same spot price ($ a barrel)', head: ['Delivery', 'Well-supplied year', 'Tight year'], rows: [
        ['Spot', '72.00', '72.00'],
        ['1 month', '72.60', '71.10'],
        ['2 months', '73.30', '70.30'],
        ['3 months', '74.00', '69.60'],
        ['6 months', '75.80', '67.90'],
        ['12 months', '78.40', '65.50']
      ] } },
      { def: ['Contango', 'Futures prices are above the spot price, and later contracts cost more than nearer ones. The curve slopes up. The well-supplied year is in contango.'] },
      { def: ['Backwardation', 'Futures prices are below the spot price, and later contracts cost less than nearer ones. The curve slopes down. The tight year is in backwardation.'] },
      { fig: { type: 'line', title: 'Calder crude: contango slopes up, backwardation slopes down', x: 'Months to delivery (0 = spot)', y: 'Price ($ a barrel)', xTicks: [0, 1, 2, 3, 6, 12], series: [{ name: 'Contango (well supplied)', pts: [[0, 72], [1, 72.6], [2, 73.3], [3, 74], [6, 75.8], [12, 78.4]] }, { name: 'Backwardation (tight)', pts: [[0, 72], [1, 71.1], [2, 70.3], [3, 69.6], [6, 67.9], [12, 65.5]] }] } },
      { eg: 'Backwardation is the price of impatience. If a festival is this weekend, a tent delivered on Friday is worth more than the same tent delivered next month. Contango is the ordinary case of a shop with full shelves: if you want it later, you pay the shop for keeping it.' },
      { h3: 'The basis and the calendar spread' },
      { formula: 'Basis = Spot price − Futures price', name: 'The basis', vars: [['Spot price', 'price for delivery now'], ['Futures price', 'price of one chosen contract']], where: 'Negative in contango, positive in backwardation. Each contract has its own basis.' },
      { formula: 'Calendar spread = Near futures price − Far futures price', name: 'The calendar spread', vars: [['Near futures price', 'contract closer to expiry'], ['Far futures price', 'contract with later delivery']], where: 'Also negative in contango and positive in backwardation.' },
      { worked: { title: 'Worked example: basis and calendar spread in both years', setup: 'Use the table to find the 1-month basis and the 1-month against 3-month calendar spread.',
        steps: [
          'Well-supplied year, basis: `72.00 − 72.60 = **−0.60**`',
          'Well-supplied year, calendar spread: `72.60 − 74.00 = **−1.40**`',
          'Tight year, basis: `72.00 − 71.10 = **0.90**`',
          'Tight year, calendar spread: `71.10 − 69.60 = **1.50**`'
        ],
        answer: 'Both measures are negative in contango and positive in backwardation. You can name the curve from either one.' } },
      { p: 'The spot price refers to one place and grade, and it may be hard to observe. Many traders therefore judge the curve from futures alone: near below far is contango, near above far is backwardation. Real curves can also be mixed, falling for the first few months and rising after that, or humped by season. In that case name the part of the curve you are talking about.' },
      { h3: 'Convergence' },
      { p: 'As a contract nears expiry, "later" becomes "now". Its price must meet the spot price for the same grade and place, because otherwise you could buy in the cheaper market and deliver into the dearer one. So the basis shrinks towards zero. This matters a great deal for returns: if spot never moves, a contract bought in contango drifts **down** to spot and one bought in backwardation drifts **up** to it.' },
      { trap: 'Check the sign convention. Here basis is spot minus futures, and the calendar spread is near minus far. Some desks quote them the other way round. If a vignette defines the basis, use its definition.' },
      { trap: 'Contango is not a forecast that the spot price will rise, and backwardation is not a forecast that it will fall. The curve mixes expectations with storage costs, scarcity and risk premiums, as the next sections show.' },
      { key: 'Contango: futures above spot, far above near, basis and calendar spread negative. Backwardation: the reverse. At expiry the futures price meets spot.' }
    ] },

    { id: 'insurance-and-hedging-pressure', h: 'Theories of futures returns: insurance and hedging pressure', los: [5], blocks: [
      { p: 'Why should a futures price differ from the spot price people expect? Three theories answer. The first two are about **who carries the risk** and compare the futures price with the **expected future spot price**. The third, in the next section, is about storage and compares it with today’s spot price.' },
      { h3: 'Insurance theory: normal backwardation' },
      { p: 'The **insurance theory**, put forward by the economist John Maynard Keynes, starts with producers. A producer has its fortune tied up in one crop or one mine, so it is keen to sell futures and lock in a price. Somebody must buy those futures. That buyer takes on price risk and wants paying for it. So the producer accepts a futures price a little **below** the spot price everyone expects. The gap is an insurance premium.' },
      { formula: 'F_0(T) < E(S_T)', name: 'Normal backwardation', vars: [['F_0(T)', 'futures price today for delivery at time T'], ['E(S_T)', 'spot price expected at time T']], where: 'The long side earns the difference on average as the futures price rises towards the expected spot price.' },
      { worked: { title: 'Worked example: the insurance premium', setup: 'Calder crude is at $72.00 today. Everyone expects $76.00 in three months. The 3-month futures price is $74.00.',
        steps: [
          'Expected gain for a speculator who buys the futures: `76.00 − 74.00 = 2.00` a barrel',
          'As a share of the futures price: `2.00 ÷ 74.00 = **2.70%**` over three months',
          'From the producer’s side the same $2.00 is the expected cost of being certain of $74.00'
        ],
        answer: 'The futures price is below the expected spot price, so this is normal backwardation. Yet it is above today’s spot price of $72.00, so the curve is in contango. Both statements are true at once.' } },
      { trap: '**Backwardation** compares futures with spot today and you can see it on a screen. **Normal backwardation** compares futures with the expected future spot price, which nobody can see. Do not infer one from the other.' },
      { h3: 'Hedging pressure hypothesis' },
      { p: 'Insurance theory assumes that only producers hedge. The **hedging pressure hypothesis** adds the other side: users hedge too, by buying futures. Which way the premium goes depends on which side is pushing harder.' },
      { table: { caption: 'Hedging pressure: who pays whom', head: ['Who hedges more', 'Futures against expected spot', 'Who earns the premium'], rows: [
        ['Producers, selling', 'Below: normal backwardation', 'Speculators who are long'],
        ['Users, buying', 'Above: normal contango', 'Speculators who are short'],
        ['Evenly matched', 'About equal', 'Nobody, on average']
      ] } },
      { worked: { title: 'Worked example: when users push harder', setup: 'Millers rush to secure wheat before a doubtful harvest. The expected spot price at expiry is $6.10. Their buying takes the futures price to $6.30.',
        steps: [
          'The futures price is above the expected spot price, so the long side pays the premium',
          'Expected gain for a speculator who sells: `6.30 − 6.10 = 0.20` a bushel',
          'As a share of the futures price: `0.20 ÷ 6.30 = **3.17%**`'
        ],
        answer: 'Here the short speculator is the insurer and the millers pay the premium. A strategy that is always long would expect to lose in this market.' } },
      { h3: 'How convincing are they?' },
      { list: [
        '**Producers may be more eager than users.** A wheat farmer has one product. A food company buys many inputs and can raise its own prices. So the two pressures need not cancel out.',
        '**The key input is hidden.** We can see the futures price but not the expected spot price, so a premium can be tested only through average returns over long periods.',
        '**Hedgers also speculate.** They change how much they hedge when they have a view, so positions are not pure demand for insurance.',
        '**The evidence is mixed.** Being long futures has not earned a steady premium in every commodity, which is a mark against the simple insurance story.'
      ] },
      { key: 'Insurance theory says producers pay longs, so futures sit below expected spot; hedging pressure lets the premium go either way, to whichever side takes the risk the keener hedgers want to shed.' }
    ] },

    { id: 'theory-of-storage', h: 'The theory of storage and the convenience yield', los: [5, 4], blocks: [
      { p: 'The **theory of storage** asks a practical question: what is the difference between owning the good now and owning a promise to receive it later? If you own it now, you pay to finance and store it. But you also have it, and having it can be worth a lot.' },
      { def: ['Convenience yield', 'The benefit, not paid in cash, of having the physical good to hand: a refinery that keeps running, a factory that does not stop, an order you can still fill. It goes to holders of the good and not to holders of futures.'] },
      { eg: 'A spare fuse in the drawer costs almost nothing and saves the evening when the lights go out. You would not swap it for two fuses delivered next week. When every shop has fuses the spare is worth little extra. When the shops are empty it is worth a lot.' },
      { p: 'So the futures price should equal the spot price, plus what it costs to carry the good to the delivery date, less the convenience that the futures buyer gives up.' },
      { formula: 'Futures price = Spot price + Carrying costs − Convenience yield', name: 'Theory of storage', vars: [['Carrying costs', 'storage, insurance and finance up to delivery, per unit'], ['Convenience yield', 'value of having the good on hand up to delivery, per unit']], where: 'Some sources write "storage costs" and include the finance cost there. Count the interest once, wherever it is placed.' },
      { worked: { title: 'Worked example: the convenience yield implied by each curve', setup: 'Calder crude is $72.00 spot in both years. Money costs 5% a year (simple interest, 6 months). Storage and insurance cost $0.40 a barrel a month, paid at the end. The 6-month futures price is $75.80 in the well-supplied year and $67.90 in the tight year.',
        steps: [
          'Finance cost for 6 months: `72.00 × 0.05 × 6 ÷ 12 = 1.80`',
          'Storage for 6 months: `0.40 × 6 = 2.40`',
          'Full carry price, with no convenience yield: `72.00 + 1.80 + 2.40 = **76.20**`',
          'Well-supplied year: convenience yield is `76.20 − 75.80 = **0.40**`',
          'Tight year: convenience yield is `76.20 − 67.90 = **8.30**`'
        ],
        answer: 'With full tanks, having oil on hand is worth only $0.40 over six months. When stocks are tight it is worth $8.30, or 11.53% of the spot price. That is what bends the curve downwards.' } },
      { h3: 'Stocks decide the shape' },
      { p: 'The convenience yield depends on **inventories**. When stocks are ample, one more barrel on hand adds almost nothing, so the convenience yield is close to zero, carrying costs win and the curve is in contango. When stocks are low, a barrel now can save a shutdown, so the convenience yield exceeds carrying costs and the curve is in backwardation.' },
      { fig: { type: 'line', title: 'The convenience yield climbs steeply as stocks run down (illustrative)', x: 'Stocks (days of use covered)', y: 'Convenience yield (% of spot price a year)', series: [{ name: 'Convenience yield', pts: [[10, 40], [20, 22], [30, 12], [40, 6], [50, 3], [60, 2]] }], note: 'An invented relation that shows the shape only: 40% a year with 10 days of stock, 2% with 60 days.' } },
      { p: 'This explains two more facts. Near prices move more than far prices, since a shortage today will probably be eased by next year. And a sudden supply cut tends to push spot up more than the 12-month contract, which can flip a curve from contango to backwardation within days.' },
      { h3: 'Arbitrage sets a ceiling, but no firm floor' },
      { worked: { title: 'Worked example: cash and carry when futures are too dear', setup: 'In the well-supplied year the 6-month futures price jumps to $77.50 while spot stays at $72.00. The costs are as above.',
        steps: [
          'Borrow $72.00, buy a barrel, store it, and sell 6-month futures at $77.50',
          'In six months deliver the barrel and receive 77.50',
          'Repay the loan with interest and the storage bill: `72.00 + 1.80 + 2.40 = 76.20`',
          'Risk-free profit: `77.50 − 76.20 = **1.30**` a barrel'
        ],
        answer: 'Anyone with storage would do this until the gap closed. So the futures price cannot stay above the full carry price unless storage space has run out.' } },
      { p: 'The other side is weaker. If futures are far **below** full carry, the matching trade is to sell the good now and buy it back through futures. Only someone who holds the good can do that, and they hold it because they need it. So no arbitrage forces the futures price up, and backwardation can be deep and last a long time.' },
      { tip: 'The convenience yield is never quoted. It is the number left over that makes the equation balance: full carry price less actual futures price. If the exam gives you spot, costs and a futures price, that subtraction is what it wants.' },
      { table: { caption: 'The three theories compared', head: ['Theory', 'Compares futures with', 'What drives the gap', 'Predicts'], rows: [
        ['Insurance', 'Expected future spot', 'Producers pay for certainty', 'Futures below expected spot; longs earn a premium'],
        ['Hedging pressure', 'Expected future spot', 'Balance of hedging by producers and users', 'Premium to longs or to shorts'],
        ['Storage', 'Today’s spot', 'Carrying costs against convenience yield', 'Contango with ample stocks, backwardation with low stocks']
      ] } },
      { key: 'Futures = spot + carrying costs − convenience yield: ample stocks make convenience cheap and give contango, scarce stocks make it dear and give backwardation.' }
    ] },

    { id: 'price-and-collateral-return', h: 'Total return: the three parts, starting with price and collateral', los: [6], blocks: [
      { p: 'When you buy a share, your return is the change in its price plus dividends. A futures position is different in two ways. You pay nothing for the contract, so your cash is free to earn interest. And the contract expires, so you must keep swapping it for a later one. Each difference adds a term to the return.' },
      { def: ['Fully collateralised position', 'A long futures position backed by cash or Treasury bills equal to its whole notional value, not just the margin. There is no leverage: a 1% move in the futures price is a 1% move in the money you set aside.'] },
      { formula: 'Total return = Price return + Roll return + Collateral return', name: 'Total return on a fully collateralised futures position', vars: [['Price return', 'change in the price of the front contract; also called spot return'], ['Roll return', 'effect of replacing an expiring contract with a later one; also called roll yield'], ['Collateral return', 'interest on the cash or bills behind the position']], where: 'An index that rebalances among several commodities can have a fourth part, a rebalance return. We come to it with the indexes.' },
      { h3: 'Price return' },
      { formula: 'Price return = (Current price − Previous price) ÷ Previous price', name: 'Price return', vars: [['Current price', 'front futures price at the end of the period'], ['Previous price', 'front futures price at the start of the period']], where: 'Use the front contract on each date, even if it is no longer the same contract.' },
      { p: 'Data services splice front contracts into one long price series, and price return is the change in that series. It is the number a news report means when it says "oil rose 4% this month". It is **not** what an investor earned, because the front contract at the end may not be the one you held at the start.' },
      { h3: 'Collateral return' },
      { p: 'The money behind the position sits in Treasury bills or cash. Its interest is the **collateral return**. When short rates are high it can be the largest and steadiest part of the total; when they are near zero it almost disappears.' },
      { formula: 'Collateral return = Annual bill rate × Fraction of a year × Share of notional held as collateral', name: 'Collateral return', vars: [['Share of notional held as collateral', '1, or 100%, when fully collateralised']] },
      { worked: { title: 'Worked example: Larkfield’s month, price and collateral', setup: 'The Larkfield endowment sets aside $10,000,000 and buys Calder crude futures with a notional value of $10,000,000 in the well-supplied year. The front price is $72.60 at the start of the month and $75.60 at the end. Treasury bills yield 4.8% a year.',
        steps: [
          'Price return: `(75.60 − 72.60) ÷ 72.60 = **4.1322%**`',
          'Collateral return: `4.8% × 1 ÷ 12 = **0.40%**`',
          'In dollars, the interest is `10,000,000 × 0.0040 = $40,000`'
        ],
        answer: 'So far 4.1322% + 0.40%. But Larkfield had to roll its contract during the month, and we have not yet counted that.' } },
      { eg: 'Collateral return is like the interest on a deposit you hold while you wait for a house purchase to complete. The house may rise or fall in value; the deposit earns its interest either way.' },
      { p: 'If the position is only partly collateralised, the same dollar gains are spread over less cash. With $5,000,000 of cash behind $10,000,000 of futures, price and roll returns count double on the cash invested, and so do the losses. Unless told otherwise, the exam means full collateral.' },
      { trap: 'Do not leave out the collateral return, and do not add a year of it to a month of price return. Put all three parts on the same period first.' },
      { key: 'Total return = price return + roll return + collateral return; price return follows the front contract’s quoted price, and collateral return is the bill interest on the full notional for the same period.' }
    ] },

    { id: 'roll-return', h: 'Roll return: the formula, the share rolled and what it really measures', los: [6, 7], blocks: [
      { p: 'Your contract is about to expire and you want to stay invested. You sell the near contract and buy a far one. This is the **roll**. The two have different prices, and roll return measures that difference.' },
      { formula: 'Roll return = ((Near price − Far price) ÷ Near price) × Share of position rolled', name: 'Roll return', vars: [['Near price', 'closing price of the expiring contract on the roll date'], ['Far price', 'closing price on the same date of the contract you move into'], ['Share of position rolled', 'fraction of the whole position moved on that date, from 0 to 1']], where: 'Negative in contango (near below far), positive in backwardation (near above far).' },
      { worked: { title: 'Worked example: completing Larkfield’s month', setup: 'In the middle of the month Larkfield rolls its whole position. On that day the near contract closes at $73.90 and the next at $74.70. Price return was 4.1322% and collateral return 0.40%.',
        steps: [
          'Near less far: `73.90 − 74.70 = −0.80`',
          'Divide by the near price: `−0.80 ÷ 73.90 = −1.0825%`',
          'Share rolled is 100%, so roll return is `**−1.0825%**`',
          'Total return: `4.1322% − 1.0825% + 0.40% = **3.4497%**`',
          'In dollars: about `10,000,000 × 0.034497 = $344,970`'
        ],
        answer: 'The news said oil rose 4.13%. Larkfield made 3.45%. Contango took 1.08% and bill interest gave back 0.40%.' } },
      { h3: 'Rolling a part, or rolling over several days' },
      { p: 'Large investors and indexes spread the roll over several days to limit their effect on prices. Each day’s roll return is weighted by the share moved that day. If an index moved only 25% of its position on the day above, the roll return for that day would be `−1.0825% × 0.25 = −0.2706%`.' },
      { worked: { title: 'Worked example: a five-day roll, 20% a day', setup: 'An index moves one fifth of its position on each of five days, at the closing prices in the table below. Find the roll return for the whole roll.',
        steps: [
          'Day 1: `(73.50 − 74.25) ÷ 73.50 × 0.20 = −0.2041%`',
          'Day 2: `(73.70 − 74.47) ÷ 73.70 × 0.20 = −0.2090%`',
          'Day 3: `(73.90 − 74.70) ÷ 73.90 × 0.20 = −0.2165%`',
          'Day 4: `(74.00 − 74.82) ÷ 74.00 × 0.20 = −0.2216%`',
          'Day 5: `(74.10 − 74.95) ÷ 74.10 × 0.20 = −0.2294%`',
          'Add the five days: `**−1.0806%**`'
        ],
        answer: 'Spreading the roll gives close to the average of the five daily gaps. It does not remove the cost of contango; it only avoids doing everything at one price.' } },
      { table: { caption: 'Closing prices during the five-day roll', head: ['Day', 'Near', 'Far', 'Near less far', 'Share rolled'], rows: [
        ['1', '73.50', '74.25', '−0.75', '20%'],
        ['2', '73.70', '74.47', '−0.77', '20%'],
        ['3', '73.90', '74.70', '−0.80', '20%'],
        ['4', '74.00', '74.82', '−0.82', '20%'],
        ['5', '74.10', '74.95', '−0.85', '20%']
      ] } },
      { h3: 'Is money really lost on the roll day?' },
      { p: 'No. Selling one contract at $73.90 and buying another at $74.70 is two trades at fair prices, and your account does not change. Roll return is a **correction**. The spliced price series jumps from 73.90 to 74.70 when the front contract changes, and nobody earned that $0.80. Price return includes the jump, so roll return takes it out.' },
      { worked: { title: 'Worked example: checking against the actual gains', setup: 'Follow one contract at a time. Larkfield holds the first contract from $72.60 to $73.90 and the second from $74.70 to $75.60.',
        steps: [
          'Gain on the first contract: `73.90 − 72.60 = 1.30`',
          'Gain on the second contract: `75.60 − 74.70 = 0.90`',
          'Actual gain: `1.30 + 0.90 = **2.20**` a barrel',
          'Quoted front price change: `75.60 − 72.60 = 3.00`. Add the roll difference: `3.00 − 0.80 = 2.20`. The two agree',
          'As a return: `2.20 ÷ 72.60 = 3.0303%`, against `4.1322% − 1.0825% = 3.0497%` from the two formulas'
        ],
        answer: 'The dollar amounts match exactly. The percentages differ slightly because the formulas divide by two different prices. On the exam, add the formula percentages.' } },
      { p: 'There is a second way to see it. For the same money you hold fewer barrels after a contango roll: `73.90 ÷ 74.70 = 0.9893`, so 100 barrels become 98.93. In backwardation you end up with more barrels. Over many rolls, that slow shrinking or growing of your holding is the roll return.' },
      { trap: 'Three slips account for most wrong answers: dividing by the far price instead of the near price, forgetting the share rolled, and reversing the sign. Check the sign last: contango must give a negative roll return for a long position.' },
      { key: 'Roll return = (near − far) ÷ near × share rolled; it is not a loss on the day but the correction that turns the quoted price change into what a holder actually earned.' }
    ] },

    { id: 'roll-and-curve-shape', h: 'Roll return in contango and in backwardation', los: [7], blocks: [
      { p: 'One roll looks small. Repeated every month for years, it can decide whether a commodity investment makes money at all. The cleanest way to see this is to freeze the curve and let only time pass.' },
      { worked: { title: 'Worked example: a year in which nothing happens', setup: 'Suppose the Calder crude curve keeps exactly the same shape for 12 months. Each month Larkfield rolls its whole position from the 1-month to the 2-month contract. Bills pay 0.40% a month. Use simple sums.',
        steps: [
          'Price return: the front price never changes, so it is 0% in both years',
          'Contango roll each month: `(72.60 − 73.30) ÷ 72.60 = −0.9642%`; over 12 months `12 × (−0.9642%) = **−11.57%**`',
          'Backwardation roll each month: `(71.10 − 70.30) ÷ 71.10 = 1.1252%`; over 12 months `12 × 1.1252% = **13.50%**`',
          'Collateral: `12 × 0.40% = 4.80%`',
          'Total in contango: `−11.57% + 4.80% = **−6.77%**`',
          'Total in backwardation: `13.50% + 4.80% = **18.30%**`'
        ],
        answer: 'The spot price ends both years where it began, at $72.00. Yet one investor loses 6.77% and the other makes 18.30%. The whole gap comes from the shape of the curve.' } },
      { fig: { type: 'bars', title: 'A year with no change in the spot price: return by source', unit: '%', dp: 2, items: [['Roll, contango', -11.57], ['Collateral', 4.80], ['Total, contango', -6.77], ['Roll, backwardation', 13.50], ['Total, backwardation', 18.30]] } },
      { p: 'Where does it come from? From convergence. In contango you buy the 2-month contract at 73.30, and a month later it is the 1-month contract, worth 72.60. You bought at the top of a slope and slid down. In backwardation you buy at 70.30 and it climbs to 71.10.' },
      { eg: 'A long position in contango is like walking up a down escalator. If the spot price stands still you go backwards. You need spot to climb faster than the escalator moves just to stay level.' },
      { table: { caption: 'Roll return by curve shape', head: ['Feature', 'Contango', 'Backwardation'], rows: [
        ['Curve', 'Upward', 'Downward'],
        ['At the roll', 'Sell low, buy high', 'Sell high, buy low'],
        ['Roll return, long position', 'Negative', 'Positive'],
        ['Roll return, short position', 'Positive', 'Negative'],
        ['Typical stock level', 'Ample', 'Tight'],
        ['Spot move a long needs to break even, before collateral', 'Up', 'Can fall a little']
      ] } },
      { h3: 'How much it matters' },
      { list: [
        '**Over one month, price return usually dominates.** Commodity prices can move by many times the size of one roll.',
        '**Over years, price moves partly cancel but rolls pile up,** as long as the curve keeps its shape. That is why long-run differences between commodities have often followed roll return.',
        '**It varies by commodity.** Goods that are easy to store with plentiful stocks, such as gold, spend much of their time in mild contango. Goods with frequent shortages see backwardation more often.',
        '**It varies over time.** The same commodity can spend years in one state and then switch.'
      ] },
      { h3: 'Not a free lunch' },
      { p: 'A frozen curve is a teaching device. Positive roll return often comes with a cost: a tight market can ease, and the spot price can then drop by more than the roll earned. In the storage theory, the backwardated curve says that the spot price carries a scarcity value that may fade. In the insurance theory, the roll is pay for carrying risk. Roll return is a real source of return, not a guaranteed one.' },
      { p: 'You can also choose **where** on the curve to stand. In the well-supplied year the slope from 6 to 12 months is flatter than at the front: `(75.80 − 78.40) ÷ 75.80 = −3.4301%` over six months, or about −0.5717% a month, against −0.9642% a month at the front. Holding later contracts would lose less to the roll, but later contracts also react less when spot jumps.' },
      { trap: 'Contango means a negative roll return, not a negative total return. If spot rises by enough, or bills pay enough, a long position in contango still makes money, as Larkfield’s 3.4497% month showed.' },
      { key: 'For a long position contango gives negative roll return and backwardation positive; over one month price moves dominate, but over years the repeated roll can decide the result.' }
    ] },

    { id: 'total-and-excess-return-swaps', h: 'Commodity swaps: total return and excess return', los: [8], blocks: [
      { p: 'A **commodity swap** is a private contract in which two parties exchange payments tied to commodity prices or an index over several dates. The general mechanics and pricing of swaps are in the derivatives chapters. Here the question is what each kind of commodity swap does for its user.' },
      { h3: 'Why use a swap instead of futures?' },
      { list: [
        '**No rolling.** The dealer looks after contracts, margin and expiry. The user makes one net payment a month or a quarter.',
        '**Made to measure.** Size, dates, grade and index can fit the need, including goods with no liquid futures.',
        '**One line of business.** Pension funds and insurers that cannot or prefer not to run a futures desk can still get exposure.',
        '**The price:** a fee, less liquidity than an exchange, and **counterparty risk**, since a dealer’s promise replaces a clearing house unless collateral is posted or the swap is cleared.'
      ] },
      { p: 'The simplest form is the fixed-for-floating swap used by producers and users. An airline agrees to pay a fixed $74.00 for 100,000 barrels a month and receive the month’s average price. If the average is $78.50 it receives `(78.50 − 74.00) × 100,000 = $450,000`, which offsets its dearer fuel. If the average is lower, it pays the difference.' },
      { h3: 'Total return swap' },
      { def: ['Total return swap (commodity)', 'One party receives the total return on a commodity index (price, roll and collateral) on a notional amount. It pays a financing rate, usually based on short-term rates, plus a fee. If the index return is negative, it pays that as well.'] },
      { formula: 'Net receipt = Notional × (Index total return − Financing rate − Fee)', name: 'Total return swap settlement for one period', vars: [['Notional', 'agreed amount, never exchanged'], ['Index total return', 'change in the total return index over the period'], ['Financing rate', 'short rate for the same period']], where: 'A negative result is a payment to the dealer. If a question mentions no financing leg, settle on the index return and any fee it gives.' },
      { worked: { title: 'Worked example: two months of a total return swap', setup: 'Larkfield holds $50,000,000 in Treasury bills that earn 0.40% a month. It enters a swap on $50,000,000: receive a commodity total return index, pay 0.40% a month plus a 0.02% monthly fee. The index goes from 412.00 to 420.24 and then to 407.63 (407.6328 before rounding).',
        steps: [
          'Month 1 index return: `420.24 ÷ 412.00 − 1 = 2.00%`',
          'Month 1 receipt: `50,000,000 × (0.0200 − 0.0040 − 0.0002) = **$790,000**`',
          'Month 2 index return: `407.6328 ÷ 420.24 − 1 = −3.00%`',
          'Month 2: `50,000,000 × (−0.0300 − 0.0040 − 0.0002) = **−$1,710,000**`, so Larkfield pays the dealer',
          'Bill interest each month: `50,000,000 × 0.0040 = $200,000`',
          'Month 1 with the bills: `790,000 + 200,000 = $990,000`, which is 1.98% of the notional'
        ],
        answer: 'Bills plus swap earned 1.98% in month 1: the index’s 2.00% less the 0.02% fee. Larkfield has copied a commodity index fund without buying one future.' } },
      { h3: 'Excess return swap' },
      { p: 'The **excess return** on a commodity index is what the futures alone earn: price return plus roll return, with no interest on collateral. In our example the total return of 2.00% was 1.60% from futures and 0.40% from bills. An **excess return swap** pays only that futures part. Because no interest is received, no financing rate is paid.' },
      { table: { caption: 'Three versions of the same index, using Larkfield’s month', head: ['Version', 'What it includes', 'Larkfield’s month'], rows: [
        ['Spot (price) index', 'Price return only', '4.1322%'],
        ['Excess return index', 'Price + roll', '3.0497%'],
        ['Total return index', 'Price + roll + collateral', '3.4497%']
      ] } },
      { worked: { title: 'Worked example: the excess return swap gives the same result', setup: 'On the same $50,000,000, the excess return version of the index goes from 205.00 to 208.28 in month 1. The fee is 0.02%.',
        steps: [
          'Excess return: `208.28 ÷ 205.00 − 1 = 1.60%`',
          'Receipt: `50,000,000 × (0.0160 − 0.0002) = **$790,000**`'
        ],
        answer: 'The same $790,000 as the total return swap. One swap receives 0.40% of collateral return and pays it back as financing; the other leaves both out.' } },
      { h3: 'The version with a fixed level' },
      { p: 'Some excess return swaps settle on the index return above a **fixed level** written into the contract. The buyer gains when the index beats that level. Read the terms: in a two-way swap the buyer pays when the index falls short; in a one-way version the shortfall is ignored and the buyer pays a fee up front, as with an option.' },
      { worked: { title: 'Worked example: excess over a fixed 3% a quarter', setup: 'Two-way swap, notional $20,000,000, fixed level 3.0% a quarter. The index returns 4.5% in quarter 1 and 1.2% in quarter 2.',
        steps: [
          'Quarter 1: `(0.045 − 0.030) × 20,000,000 = **$300,000**` received by the buyer',
          'Quarter 2: `(0.012 − 0.030) × 20,000,000 = **−$360,000**`, so the buyer pays'
        ],
        answer: 'The index rose in both quarters, yet the buyer paid in the second. What counts is the return against the fixed level. In a one-way version quarter 2 would settle at zero.' } },
      { trap: 'The word "excess" has two uses here: over the collateral return (an excess return index) and over a fixed level (the swap just shown). It never means excess over a stock market or a benchmark manager.' },
      { key: 'A total return swap passes on price, roll and collateral return for a financing rate and fee; an excess return swap passes on only the futures part, or the return above a fixed level.' }
    ] },

    { id: 'basis-and-variance-swaps', h: 'Commodity swaps: basis, volatility and variance', los: [8], blocks: [
      { p: 'The swaps above pass on the direction of prices. The next group isolates something else: the **gap** between two prices, or **how much** a price moves whatever its direction.' },
      { h3: 'Basis swap' },
      { p: 'Many goods have no liquid futures. An airline burns jet fuel, but the active contracts are in crude and diesel (heating oil). So it hedges with diesel and hopes that jet fuel moves with it. The part that does not match is **basis risk**, the risk left when the hedge and the exposure are close cousins but not twins.' },
      { def: ['Basis swap (commodity)', 'The parties exchange payments based on the difference between two related commodity prices, compared with an agreed difference. It turns an uncertain gap into a fixed one.'] },
      { worked: { title: 'Worked example: turning a diesel hedge into a jet fuel hedge', setup: 'Tarn Air uses 1,000,000 gallons of jet fuel a month. It has a diesel swap: pay fixed $2.30, receive the average diesel price. It adds a basis swap: receive jet minus diesel, pay a fixed $0.08. This month jet fuel averages $2.62 and diesel $2.47.',
        steps: [
          'Fuel bill: `2.62 × 1,000,000 = $2,620,000`',
          'Diesel swap receipt: `(2.47 − 2.30) × 1,000,000 = $170,000`',
          'Actual gap: `2.62 − 2.47 = 0.15`. Basis swap receipt: `(0.15 − 0.08) × 1,000,000 = **$70,000**`',
          'Net cost: `2,620,000 − 170,000 − 70,000 = $2,380,000`, or `**$2.38**` a gallon'
        ],
        answer: 'The $2.38 equals $2.30 + $0.08, whatever happens to either price. Without the basis swap the airline would have paid $2.45, because jet fuel rose more than its hedge did.' } },
      { eg: 'You insure a rented van using the price of a car policy because it is easy to get. Most of the time the two move together. A basis swap covers the day they do not.' },
      { h3: 'Volatility swap' },
      { p: 'A trader may have no view on direction but believe that prices will swing more, or less, than the market expects. A **volatility swap** pays on the difference between the volatility that occurs and a level fixed at the start, the **strike**.' },
      { formula: 'Volatility swap payoff = Volatility notional × (Realised volatility − Strike volatility)', name: 'Volatility swap settlement to the buyer', vars: [['Volatility notional', 'dollars per volatility point'], ['Realised volatility', 'annualised standard deviation of returns over the life, in points'], ['Strike volatility', 'level agreed at the start']] },
      { h3: 'Variance swap' },
      { p: 'A **variance swap** is the same idea with volatility squared. It is common because dealers can copy a variance payoff closely with options, so it is easier for them to price and hedge.' },
      { formula: 'Variance swap payoff = Variance notional × (Realised variance − Strike variance)', name: 'Variance swap settlement to the buyer', vars: [['Variance notional', 'dollars per unit of variance'], ['Realised variance', 'square of realised annual volatility'], ['Strike variance', 'square of the strike volatility']], where: 'Size is often quoted in volatility terms. Then: `Variance notional = Volatility notional ÷ (2 × Strike volatility)`.' },
      { worked: { title: 'Worked example: realised variance from daily returns', setup: 'Five daily returns are 1.5%, −2.0%, 0.5%, 2.5% and −1.0%. Find annualised variance and volatility in percentage points, using 252 trading days and the usual contract rule that the mean is taken as zero.',
        steps: [
          'Square and add: `2.25 + 4.00 + 0.25 + 6.25 + 1.00 = 13.75`',
          'Average: `13.75 ÷ 5 = 2.75`',
          'Annual variance: `2.75 × 252 = **693**`',
          'Annual volatility: `√(693) = **26.32**` points, that is 26.32% a year'
        ],
        answer: 'Up days and down days count alike: squaring removes direction, so the payoff depends only on the size of the moves.' } },
      { worked: { title: 'Worked example: volatility and variance swaps on the same view', setup: 'A fund expects crude oil to be wilder than the 30% volatility strike. It compares a volatility swap at $100,000 a point with a variance swap of the same starting size. Settle both if realised volatility is 36%, and again if it is 24%.',
        steps: [
          'Variance notional: `100,000 ÷ (2 × 30) = 1,666.67` dollars per squared point (keep the unrounded figure in the calculator)',
          'At 36, volatility swap: `100,000 × (36 − 30) = **$600,000**`',
          'At 36, variance swap: `1,666.67 × (36² − 30²) = 1,666.67 × 396 = **$660,000**`',
          'At 24, volatility swap: `100,000 × (24 − 30) = **−$600,000**`',
          'At 24, variance swap: `1,666.67 × (24² − 30²) = 1,666.67 × (−324) = **−$540,000**`'
        ],
        answer: 'The variance buyer gains more when volatility jumps ($660,000 against $600,000) and loses less when it falls ($540,000 against $600,000). Squaring makes the payoff convex, so a fair variance strike is set a little above a fair volatility strike.' } },
      { p: 'A question may instead give volatility as a decimal. With a variance notional of $5,000,000, a strike of 30% and realised volatility of 36%, the payoff is `5,000,000 × (0.36² − 0.30²) = 5,000,000 × 0.0396 = $198,000`. The method is the same; only the units differ.' },
      { trap: 'Never square the difference. The payoff uses `36² − 30² = 396`, not `(36 − 30)² = 36`. And the strike of a variance swap is often quoted as a volatility, so square it before you subtract.' },
      { table: { caption: 'Which swap for which need', head: ['Need', 'Swap'], rows: [
        ['Broad commodity exposure including interest on collateral', 'Total return swap'],
        ['Futures exposure only, cash managed elsewhere', 'Excess return swap'],
        ['Remove the gap between a hedge and the real exposure', 'Basis swap'],
        ['A view on the size of price moves, not direction', 'Volatility or variance swap']
      ] } },
      { key: 'Basis swaps fix the gap between two related prices; volatility and variance swaps pay on how much prices move, and squaring makes the variance version pay more on spikes and lose less on calm.' }
    ] },

    { id: 'index-construction', h: 'How commodity indexes are built', los: [9], blocks: [
      { p: 'A **commodity index** tracks a rule-based basket of futures. It serves as a benchmark, as a gauge of raw material prices, and as the underlying for funds and swaps. To be useful it must be investable: made of liquid contracts, by published rules that others can copy.' },
      { p: 'A share index can weight companies by market value. Commodities have no such measure: every long futures position has an equal short, so total net value is zero. The index provider must **choose** weights, and that choice drives returns. Five design decisions matter.' },
      { list: [
        '**Coverage.** Which commodities, and how many. Broad baskets include some illiquid contracts.',
        '**Weighting.** By world production, by trading liquidity, by a fixed or equal split, or a mix, often with upper and lower limits.',
        '**Rolling.** Which contract to move into and over how many days.',
        '**Rebalancing.** How often weights are pulled back to target.',
        '**Governance.** Whether changes follow a formula or a committee, and how openly they are announced.'
      ] },
      { h3: 'The main indexes' },
      { table: { caption: 'How the best-known indexes differ (check the provider’s current rules for exact figures)', head: ['Index', 'Weights based on', 'What stands out'], rows: [
        ['S&P GSCI', 'World production', 'Heavy in energy, because so much oil is produced by value; near-dated contracts, rolled over five days'],
        ['Bloomberg Commodity Index (BCOM)', 'Mix of liquidity and production', 'Limits on each sector and commodity, so more even; near-dated contracts'],
        ['Deutsche Bank Liquid Commodity Index (DBLCI)', 'Fixed weights in a small set of liquid contracts', 'Known for versions that choose the contract with the best roll'],
        ['CoreCommodity CRB Index', 'Fixed weights in tiers, set by committee', 'Long history; frequent rebalancing'],
        ['Rogers International Commodity Index (RICI)', 'Estimated world consumption, set by committee', 'Widest coverage, including less liquid goods']
      ] } },
      { worked: { title: 'Worked example: production weights and capped weights', setup: 'An invented three-commodity index. Yearly output by value: Calder crude $21,600 million, wheat $3,100 million, copper $1,800 million. Find the production weights.',
        steps: [
          'Total: `21,600 + 3,100 + 1,800 = 26,500`',
          'Crude: `21,600 ÷ 26,500 = 81.51%`',
          'Wheat: `3,100 ÷ 26,500 = 11.70%`',
          'Copper: `1,800 ÷ 26,500 = 6.79%`'
        ],
        answer: 'An investor in this "diversified" index holds more than four fifths in one commodity. A capped index might use 50%, 30% and 20% instead, and an equal-weighted one 33.33% each.' } },
      { eg: 'Weighting by production is like judging a town’s diet by weight. Water would win by a mile. It is a fair measure of what is there, but it tells you little about a balanced meal.' },
      { p: 'Neither choice is wrong. Production weights mirror importance in the economy, which suits someone hedging inflation or measuring the world’s raw material bill. Limits and equal weights mirror diversification, which suits an investor who does not want one large oil bet.' },
      { trap: 'Do not say that a commodity index is "market-capitalisation weighted". Futures have no net market value, so weights come from production, consumption, liquidity or a committee.' },
      { key: 'Commodity indexes have no natural market-value weights, so coverage, weighting, rolling, rebalancing and governance are all choices, and each one shapes the return.' }
    ] },

    { id: 'index-choices-and-returns', h: 'How index design changes the return', los: [9, 7], blocks: [
      { p: 'Two indexes with "commodity" in the name can differ by many percentage points in a year. The gap is seldom skill. It comes from the rules, and you can work out each effect.' },
      { h3: 'Effect 1: weights' },
      { worked: { title: 'Worked example: one year, three weighting schemes', setup: 'In year 1 crude returns 20%, wheat −5% and copper 2%. Use the production weights (81.51%, 11.70%, 6.79%), the capped weights (50%, 30%, 20%) and equal weights.',
        steps: [
          'Production: `0.8151 × 20% + 0.1170 × (−5%) + 0.0679 × 2% = **15.85%**`',
          'Capped: `0.50 × 20% + 0.30 × (−5%) + 0.20 × 2% = **8.90%**`',
          'Equal: `(20% − 5% + 2%) ÷ 3 = **5.67%**`'
        ],
        answer: 'Same markets, same year, and a gap of about ten points between the first and the last. The production-weighted index is mostly an oil index.' } },
      { p: 'It works both ways. If year 2 brings crude −20%, wheat 10% and copper 8%, the production index falls 14.59%, the capped index falls 5.40% and the equal-weighted one falls only 0.67%. Concentration raises the swings, not the expected return as such.' },
      { fig: { type: 'bars', title: 'Year 2: the more oil in the index, the bigger the fall', unit: '%', dp: 2, items: [['Production weights', -14.59], ['Capped weights', -5.40], ['Equal weights', -0.67]] } },
      { h3: 'Effect 2: the roll rule' },
      { p: 'The older rule is to roll from the front contract to the next one, on set days each month. It keeps the index close to spot and in the most liquid contracts, but it takes whatever roll return sits at the steep front of the curve. An **enhanced** or optimised roll looks along the curve and moves into the contract with the best implied roll per year.' },
      { worked: { title: 'Worked example: choosing where to roll in contango', setup: 'In the well-supplied year the 1-month price is 72.60. Work out the yearly implied roll for each later contract: the return from sliding down to 72.60 if the curve does not move.',
        steps: [
          '2-month, 1 month apart: `(72.60 ÷ 73.30)^12 − 1 = −10.88%`',
          '3-month, 2 months apart: `(72.60 ÷ 74.00)^(12 ÷ 2) − 1 = −10.83%`',
          '6-month, 5 months apart: `(72.60 ÷ 75.80)^(12 ÷ 5) − 1 = −9.83%`',
          '12-month, 11 months apart: `(72.60 ÷ 78.40)^(12 ÷ 11) − 1 = **−8.04%**`'
        ],
        answer: 'The optimised rule picks the 12-month contract, which gives up the least. In backwardation it would seek the steepest positive roll instead. For the tight curve that is the 2-month contract, at 14.54% a year.' } },
      { p: 'The choice has a cost. Far contracts are less liquid and respond less to spot, so an optimised index tracks today’s price less closely. Public roll dates also have a cost: when everyone knows that a large index must sell the near contract and buy the next on given days, others can trade ahead of it and widen the gap. Spreading the roll over more days or contracts reduces that.' },
      { h3: 'Effect 3: rebalancing' },
      { p: 'Rebalancing sells what has risen and buys what has fallen. This adds a small **rebalance return** that can be positive or negative. It helps when prices swing back (mean reversion) and hurts when they trend.' },
      { worked: { title: 'Worked example: rebalancing in a swing and in a trend', setup: 'Two commodities at 50% each. The price of B never changes. Compare resetting to 50/50 after the first period with leaving the holdings alone.',
        steps: [
          'Swing: A goes 100, 125, 100, that is +25% then −20%',
          'Rebalanced: `(1 + 0.125) × (1 − 0.10) − 1 = **1.25%**`. Left alone: A and B both end where they began, so **0%**',
          'Trend: A goes 100, 125, 156.25, that is +25% twice',
          'Rebalanced: `1.125 × 1.125 − 1 = **26.56%**`. Left alone: `(156.25 + 100) ÷ 200 − 1 = **28.13%**`'
        ],
        answer: 'Rebalancing gained 1.25% in the market that swung back and gave up about 1.56% in the market that trended. So frequent rebalancing suits choppy, mean-reverting prices, and infrequent rebalancing suits trends.' } },
      { h3: 'Effect 4: coverage and governance' },
      { p: 'A broad index spreads risk but holds thin contracts that cost more to trade, so funds may lag it. A committee can react to changes that a formula misses, but investors cannot fully predict what it will do. A formula is open and predictable, for its users and for those who trade against it.' },
      { tip: 'When a vignette compares two indexes, go in this order: energy weight, then roll rule against curve shape, then rebalancing against trend or reversal. One of the three nearly always explains the return gap.' },
      { trap: 'No design wins every year. If oil soars, production weighting looks brilliant; if curves are steeply in contango, optimised rolls look brilliant. An answer that calls one index "superior" without naming the market conditions is not the best one.' },
      { key: 'Index returns differ mainly through energy weight, the roll rule and rebalancing: production weights magnify oil, optimised rolls soften contango, and frequent rebalancing helps in swinging markets and hurts in trends.' }
    ] },

    { id: 'full-case', h: 'A full case from start to finish', los: [4, 5, 6, 7, 8], blocks: [
      { p: 'Exam vignettes mix these ideas in one story. This last section works through one, in the order you would use at the desk: read the curve, explain it, compute the return, then choose the tool.' },
      { h3: 'The facts' },
      { p: 'It is the tight year. The Larkfield endowment held a fully collateralised long position in Calder crude for one quarter. The front futures price was $71.10 at the start and $70.20 at the end. It rolled the whole position twice. Bills yield 4.8% a year.' },
      { table: { caption: 'Larkfield’s two rolls in the quarter', head: ['Roll', 'Near price', 'Far price', 'Share rolled'], rows: [
        ['Month 1', '71.40', '70.55', '100%'],
        ['Month 2', '70.90', '70.10', '100%']
      ] } },
      { worked: { title: 'Step 1: read and explain the curve', setup: 'Name the shape and say what the storage theory makes of it.',
        steps: [
          'At both rolls near is above far: `71.40 − 70.55 = 0.85` and `70.90 − 70.10 = 0.80`',
          'Calendar spreads are positive, so the market is in **backwardation**',
          'Storage theory: the convenience yield exceeds carrying costs, so stocks are tight',
          'It does **not** follow that futures are below the expected spot price. That would be normal backwardation, and we were given no expected spot price'
        ],
        answer: 'The curve shows scarcity now. The spread narrowed from 0.85 to 0.80, a small sign that the shortage may be easing.' } },
      { worked: { title: 'Step 2: compute the quarter’s total return', setup: 'Add the three parts for the same quarter.',
        steps: [
          'Price return: `(70.20 − 71.10) ÷ 71.10 = −1.2658%`',
          'Roll 1: `0.85 ÷ 71.40 × 100% = 1.1905%`',
          'Roll 2: `0.80 ÷ 70.90 × 100% = 1.1283%`',
          'Collateral: `4.8% × 3 ÷ 12 = 1.20%`',
          'Total: `−1.2658% + 1.1905% + 1.1283% + 1.20% = **2.2530%**`'
        ],
        answer: 'The oil price fell and Larkfield still made 2.25%. Roll return of about 2.32% more than covered the price fall, and bill interest did the rest.' } },
      { h3: 'Step 3: choose the right tool' },
      { p: 'Suppose three people now ask for advice. The trustees want the same exposure to a broad index without running a futures desk: a **total return swap** fits. The treasurer already runs the cash well and wants only the futures part: an **excess return swap** fits. A risk officer fears that calm markets will turn stormy but has no view on direction: buying a **variance swap** fits.' },
      { h3: 'Step 4: question the index' },
      { p: 'If the trustees choose a production-weighted index, they are choosing energy. If they fear a return to contango, an index with an optimised roll loses less at each roll but follows spot less closely. If they want diversification, limits on weights matter more than the number of commodities listed.' },
      { trap: 'With several rolls in the period, count each one, weighted by its share. With one roll spread over several days, the shares must add up to 100%. Treating a five-day roll as five full rolls counts the same roll five times over.' },
      { tip: 'Order of work: sign of near minus far, then price return, then each roll, then collateral for the same number of months. Write down the sign you expect for each part before you calculate it.' },
      { key: 'Read the curve’s sign first; it tells you the likely state of stocks, the sign of roll return and which index design or swap will help or hurt.' }
    ] }
  ],
  recap: [
    'A commodity is a physical good with no cash flows; investors mostly hold it through futures that expire and must be rolled.',
    'Supply lag, storability and seasonality explain most price differences between energy, metals, grains, softs and livestock.',
    'Dearer feed first lowers livestock prices through early slaughter and raises them later through smaller herds.',
    'Commodity value rests on a forecast selling price less carrying costs, not on discounted cash flows to the holder.',
    'Producers hedge by selling futures and users by buying them; speculators take the risk and arbitrageurs link spot to futures.',
    'Contango means futures above spot with a negative basis and calendar spread; backwardation is the reverse.',
    'Insurance theory puts futures below the expected spot price; hedging pressure lets the premium go to longs or shorts.',
    'Theory of storage: futures = spot + carrying costs − convenience yield, and the convenience yield rises as stocks fall.',
    'Total return on a fully collateralised position = price return + roll return + collateral return.',
    'Roll return = (near − far) ÷ near × share rolled: negative in contango, positive in backwardation for a long.',
    'Total return swaps include the collateral return and charge financing; excess return swaps cover only the futures part or the return above a fixed level.',
    'Basis swaps fix the gap between two related prices; variance and volatility swaps pay on the size of moves, not the direction.',
    'Commodity indexes differ through weights, roll rule and rebalancing, and no design is best in every market.'
  ],
  formulas: [
    ['3-2-1 crack spread (per barrel)', 'Crack spread = (2 × Petrol + 1 × Diesel − 3 × Crude) ÷ 3'],
    ['Value of a stored commodity', 'Value today = (Expected future price − Storage and transport costs) ÷ (1 + r)^T'],
    ['Basis', 'Basis = Spot price − Futures price'],
    ['Calendar spread', 'Calendar spread = Near futures price − Far futures price'],
    ['Normal backwardation', 'F_0(T) < E(S_T)'],
    ['Theory of storage', 'Futures price = Spot price + Carrying costs − Convenience yield'],
    ['Total return, fully collateralised', 'Total return = Price return + Roll return + Collateral return'],
    ['Price return', 'Price return = (Current price − Previous price) ÷ Previous price'],
    ['Roll return', 'Roll return = ((Near price − Far price) ÷ Near price) × Share of position rolled'],
    ['Collateral return', 'Collateral return = Annual bill rate × Fraction of a year × Share of notional held as collateral'],
    ['Total return swap', 'Net receipt = Notional × (Index total return − Financing rate − Fee)'],
    ['Volatility swap', 'Payoff = Volatility notional × (Realised volatility − Strike volatility)'],
    ['Variance swap', 'Payoff = Variance notional × (Realised variance − Strike variance)'],
    ['Variance notional from volatility notional', 'Variance notional = Volatility notional ÷ (2 × Strike volatility)']
  ],
  glossary: [
    ['Commodity', 'A physical good that is much the same whoever produces it, such as crude oil, wheat or copper.'],
    ['Softs', 'Cash crops such as coffee, cocoa, sugar and cotton.'],
    ['Crack spread', 'The gap between the value of refined products and the crude oil used to make them.'],
    ['Associated gas', 'Natural gas that comes up as a by-product of oil production.'],
    ['Futures curve', 'Futures prices for one commodity set out by delivery date; also called the forward curve.'],
    ['Near and far contracts', 'The contract closest to expiry, and contracts with later delivery.'],
    ['Basis', 'Spot price less futures price.'],
    ['Calendar spread', 'Near futures price less far futures price.'],
    ['Contango', 'Futures above spot, with later contracts dearer than nearer ones.'],
    ['Backwardation', 'Futures below spot, with later contracts cheaper than nearer ones.'],
    ['Normal backwardation', 'Futures price below the expected future spot price, as insurance theory predicts.'],
    ['Hedging pressure', 'The idea that the risk premium goes to whoever takes the other side from the keener group of hedgers.'],
    ['Convenience yield', 'The benefit, not paid in cash, of having the physical good on hand.'],
    ['Full carry price', 'Spot price plus all carrying costs, with no allowance for a convenience yield.'],
    ['Fully collateralised', 'Backed by cash or bills equal to the whole notional value of the futures.'],
    ['Price return', 'The change in the quoted front futures price; also called spot return.'],
    ['Roll return', 'The part of return that comes from replacing an expiring contract with a later one; also called roll yield.'],
    ['Collateral return', 'Interest on the cash or bills behind a futures position.'],
    ['Excess return index', 'A commodity index that counts price and roll return but not collateral return.'],
    ['Total return swap', 'A swap that pays the full return on an index in exchange for a financing rate and a fee.'],
    ['Basis swap', 'A swap on the difference between two related prices, compared with an agreed difference.'],
    ['Variance swap', 'A swap that pays on realised variance less a strike variance.'],
    ['Rebalance return', 'The gain or loss to an index from resetting its weights to target.']
  ],
  checks: [
    ['2.15*42', '90.30'], ['2.40*42', '100.80'], ['42*(2*2.15+2.40)', '281.40'], ['3*72', '216.00'], ['42*(2*2.15+2.40)/3-72', '21.80'],
    ['9900-240', '9,660'], ['(9900-240)/1.10', '8,781.82'], ['(9900-240)/1.10-8650', '131.82'],
    ['200000/5000', '40'], ['(6.85-6.20)*5000*40', '130,000'], ['6.90*200000', '1,380,000'], ['200000*(6.90-6.85+6.20)', '1,250,000'], ['6.20+(6.90-6.85)', '6.25'],
    ['72-72.6', '−0.60'], ['72.6-74', '−1.40'], ['72-71.1', '0.90'], ['71.1-69.6', '1.50'],
    ['(76/74-1)*100', '2.70%'], ['(1-6.10/6.30)*100', '3.17%'],
    ['72*0.05/2', '1.80'], ['0.4*6', '2.40'], ['72*(1+0.05/2)+0.4*6', '76.20'], ['72*1.025+2.4-75.8', '0.40'], ['72*1.025+2.4-67.9', '8.30'], ['(72*1.025+2.4-67.9)/72*100', '11.53%'], ['77.5-(72*1.025+2.4)', '1.30'],
    ['(75.6/72.6-1)*100', '4.1322%'], ['4.8/12', '0.40%'], ['1e7*0.048/12', '40,000'],
    ['(1-74.7/73.9)*100', '−1.0825%'], ['(75.6/72.6-1+1-74.7/73.9+0.048/12)*100', '3.4497%'], ['Math.round((75.6/72.6-74.7/73.9+0.004)*1e6)/1e6*1e7', '344,970'],
    ['(1-74.7/73.9)*25', '−0.2706%'],
    ['(1-74.25/73.5)*20', '−0.2041%'], ['(1-74.47/73.7)*20', '−0.2090%'], ['(1-74.7/73.9)*20', '−0.2165%'], ['(1-74.82/74)*20', '−0.2216%'], ['(1-74.95/74.1)*20', '−0.2294%'],
    ['[[73.5,74.25],[73.7,74.47],[73.9,74.7],[74,74.82],[74.1,74.95]].reduce((s,x)=>s+(x[0]-x[1])/x[0]*20,0)', '−1.0806%'],
    ['73.7-74.47', '−0.77'], ['74.1-74.95', '−0.85'],
    ['75.6-72.6-(74.7-73.9)', '2.20'], ['(73.9-72.6+75.6-74.7)/72.6*100', '3.0303%'], ['(75.6/72.6-74.7/73.9)*100', '3.0497%'], ['73.9/74.7', '0.9893'], ['100*73.9/74.7', '98.93'],
    ['(1-73.3/72.6)*100', '−0.9642%'], ['(1-73.3/72.6)*1200', '−11.57%'], ['(1-70.3/71.1)*100', '1.1252%'], ['(1-70.3/71.1)*1200', '13.50%'], ['12*0.4', '4.80%'], ['(1-73.3/72.6)*1200+4.8', '−6.77%'], ['(1-70.3/71.1)*1200+4.8', '18.30%'],
    ['(1-78.4/75.8)*100', '−3.4301%'], ['(1-78.4/75.8)*100/6', '−0.5717%'],
    ['(78.5-74)*1e5', '450,000'], ['(420.24/412-1)*100', '2.00%'], ['420.24*0.97', '407.6328'], ['5e7*(420.24/412-1-0.004-0.0002)', '790,000'], ['-5e7*(407.6328/420.24-1-0.0042)', '1,710,000'], ['5e7*0.004', '200,000'], ['5e7*(0.02-0.0002)', '990,000'], ['(0.02-0.0002)*100', '1.98%'],
    ['(208.28/205-1)*100', '1.60%'], ['5e7*(208.28/205-1-0.0002)', '790,000'], ['0.015*2e7', '300,000'], ['0.018*2e7', '360,000'],
    ['2.62*1e6', '2,620,000'], ['(2.47-2.30)*1e6', '170,000'], ['(2.62-2.47-0.08)*1e6', '70,000'], ['(2.30+0.08)*1e6', '2,380,000'], ['2.62-(2.47-2.30)', '2.45'],
    ['[1.5,-2,0.5,2.5,-1].reduce((s,x)=>s+x*x,0)', '13.75'], ['[1.5,-2,0.5,2.5,-1].reduce((s,x)=>s+x*x,0)/5*252', '693'], ['Math.sqrt(13.75/5*252)', '26.32'],
    ['100000/60', '1,666.67'], ['36*36-30*30', '396'], ['100000/60*(36*36-900)', '660,000'], ['100000*(36-30)', '600,000'], ['100000/60*(900-24*24)', '540,000'], ['5e6*(0.36*0.36-0.3*0.3)', '198,000'],
    ['21600+3100+1800', '26,500'], ['21600/265', '81.51%'], ['3100/265', '11.70%'], ['1800/265', '6.79%'],
    ['(21600*20-3100*5+1800*2)/26500', '15.85%'], ['0.5*20-0.3*5+0.2*2', '8.90%'], ['17/3', '5.67%'], ['(21600*20-3100*10-1800*8)/26500', '14.59%'], ['0.5*20-0.3*10-0.2*8', '5.40%'], ['(20-10-8)/3', '0.67%'],
    ['((72.6/73.3)**12-1)*100', '−10.88%'], ['((72.6/74)**6-1)*100', '−10.83%'], ['((72.6/75.8)**(12/5)-1)*100', '−9.83%'], ['((72.6/78.4)**(12/11)-1)*100', '−8.04%'], ['((71.1/70.3)**12-1)*100', '14.54%'],
    ['(1.125*0.9-1)*100', '1.25%'], ['(1.125*1.125-1)*100', '26.56%'], ['(256.25/200-1)*100', '28.13%'], ['(256.25/200-1.125*1.125)*100', '1.56%'],
    ['(70.2/71.1-1)*100', '−1.2658%'], ['(1-70.55/71.4)*100', '1.1905%'], ['(1-70.1/70.9)*100', '1.1283%'], ['4.8/4', '1.20%'], ['(70.2/71.1-1+1-70.55/71.4+1-70.1/70.9)*100+1.2', '2.2530%'], ['(2-70.55/71.4-70.1/70.9)*100', '2.32%']
  ]
});
