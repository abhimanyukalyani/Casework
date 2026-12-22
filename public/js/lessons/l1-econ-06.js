/* Level I Economics, Learning Module 6: International Trade.
   Original teaching text written for this site. */
LESSON('r1-econ-06', {
  minutes: 90,
  why: 'Almost every company you will ever analyse buys, sells or competes across a border, so trade policy moves prices, profits and jobs. This chapter explains why countries gain from trade, who inside a country loses, what happens in money terms when a government restricts trade, and why countries join trading blocs. The exam tests it with short questions on who gains, who loses and which label fits, and once you can picture one simple supply and demand chart you can answer nearly all of them.',
  before: ['r1-econ-01', 'r1-econ-05'],
  outcomes: [
    'Describe the benefits and the costs of international trade, including where the gains come from and who bears the costs',
    'Compare the types of trade restriction (tariffs, quotas, voluntary export restraints and export subsidies) and work out their effects on prices, quantities, consumers, producers, the government and national welfare',
    'Explain why countries form trading blocs, common markets and economic unions, what each type involves, and what advantages and drawbacks they bring'
  ],
  sections: [
    { id: 'trade-basics', h: 'What international trade is, and the words you need', los: [0], blocks: [
      { p: 'Look around the room you are in. The phone may have been assembled in one country from parts made in five others, the coffee was grown on another continent, and the music app is run from somewhere else again. **International trade** is the buying and selling of goods and services across national borders. This chapter asks why it happens, who gains, and what happens when governments get in its way.' },
      { p: '**Exports** are goods and services that a country sells to foreigners. **Imports** are goods and services that it buys from foreigners. Services count just as much as goods: a foreign tourist’s hotel bill is an export of the country the tourist visits, even though nothing leaves on a ship.' },
      { def: ['Net exports (the trade balance)', 'The value of exports minus the value of imports. If exports are larger the country has a trade surplus. If imports are larger it has a trade deficit.'] },
      { p: 'A country that does not trade at all is a **closed economy**, and its situation is called **autarky**: it can consume only what it produces. A country that trades is an **open economy**. **Free trade** means that the government puts no restrictions or charges on trade. **Trade protection** (or protectionism) means that it does, usually to shield domestic producers.' },
      { p: 'Two prices matter all the way through. The **autarky price** is the price that would clear the home market with no trade. The **world price** is the price at which the good changes hands internationally. If the world price is below the autarky price, foreigners are cheaper and the country imports. If the world price is above it, home producers can earn more by selling abroad and the country exports.' },
      { eg: 'A village grows tomatoes and sells them at 60 a crate. A road opens to a town where crates cost 40. Villagers start buying from the town, and village growers have to match 40. If the town had been paying 80, the growers would have loaded their carts and sold there instead. The road does not decide who buys and who sells. The price gap does.' },
      { h3: 'Terms of trade' },
      { p: 'The **terms of trade** compare the prices a country gets for its exports with the prices it pays for its imports. For one good swapped for another, they are simply the exchange rate between the goods: so many shirts for one lamp. For a whole economy they are measured with price indexes.' },
      { formula: 'Terms of trade = (Export price index ÷ Import price index) × 100', name: 'Terms of trade index', vars: [['Export price index', 'average price of what the country sells abroad, relative to a base year of 100'], ['Import price index', 'average price of what the country buys from abroad, on the same base']], where: 'Above 100 means that a unit of exports buys more imports than in the base year.' },
      { worked: { title: 'Worked example: an improvement in the terms of trade', setup: 'Since the base year a country’s export prices have risen by 10% and its import prices by 5%, so the indexes stand at 110 and 105.',
        steps: [
          'Divide the export index by the import index: `110 ÷ 105 = 1.0476`',
          'Multiply by 100: `1.0476 × 100 = **104.76**`'
        ],
        answer: 'The terms of trade have improved by about 4.8%. The same quantity of exports now pays for about 4.8% more imports, which makes the country better off even if it produces nothing extra.' } },
      { trap: 'A trade deficit and worse terms of trade are different things. The balance is about total values (price times quantity). The terms of trade are about relative prices only. Falling import prices improve the terms of trade, yet they can go with a larger or a smaller deficit, depending on quantities.' },
      { key: 'A country imports what the world sells below its autarky price and exports what the world buys above it; the terms of trade say how many imports a unit of exports can pay for.' }
    ] },

    { id: 'comparative-advantage', h: 'Absolute and comparative advantage', los: [0], blocks: [
      { p: 'Suppose a surgeon also types faster than anyone else in the hospital. Should the surgeon do the typing? No. Every hour at the keyboard is an hour not operating, and that is a very expensive hour. The surgeon is better at both jobs, but the hospital does best when the surgeon operates and someone else types. Countries face exactly the same choice, and this one idea explains most of international trade.' },
      { def: ['Absolute advantage', 'A country has an absolute advantage in a good if it can produce the good with fewer resources than another country, or, which is the same thing, can produce more of it from the same resources.'] },
      { def: ['Comparative advantage', 'A country has a comparative advantage in a good if its opportunity cost of producing that good is lower than the other country’s.'] },
      { p: '**Opportunity cost** is what you give up. If a worker can make either 12 shirts or 6 lamps in a week, then making 6 lamps costs 12 shirts, so each lamp costs 2 shirts. Notice that no money is involved. The cost of a lamp is measured in shirts not made.' },
      { p: 'We will use two invented countries, Aldova and Brisa, and two goods, shirts and lamps. To keep things simple, labour is the only input and each worker is equally productive however many work in the industry.' },
      { table: { caption: 'Output of one worker in one week (the worker makes one good or the other)', head: ['Country', 'Shirts', 'Lamps'], rows: [['Aldova', '12', '6'], ['Brisa', '8', '2']] } },
      { p: 'Read down each column. Aldova’s worker makes more shirts (12 against 8) and more lamps (6 against 2). Aldova therefore has the absolute advantage in both goods. If absolute advantage decided trade, Aldova would have nothing to gain from Brisa. To see why it does gain, we need opportunity costs.' },
      { worked: { title: 'Worked example: opportunity costs from an output table', setup: 'Find what each good costs in terms of the other in each country.',
        steps: [
          'Aldova, one lamp: `12 ÷ 6 = 2` shirts given up',
          'Brisa, one lamp: `8 ÷ 2 = 4` shirts given up',
          'Aldova, one shirt: `6 ÷ 12 = 0.50` of a lamp given up',
          'Brisa, one shirt: `2 ÷ 8 = 0.25` of a lamp given up',
          'Compare for lamps: 2 is less than 4, so **Aldova has the comparative advantage in lamps**',
          'Compare for shirts: 0.25 is less than 0.50, so **Brisa has the comparative advantage in shirts**'
        ],
        answer: 'Brisa is worse at making both goods, yet it is the cheaper place to make shirts, because a Brisan worker who makes shirts gives up very few lamps.' } },
      { p: 'In a world of two countries and two goods, each country must have a comparative advantage in one good, unless their opportunity costs are identical. The two costs in a country are reciprocals of each other (2 and 0.50, 4 and 0.25). So a country that is relatively cheap in lamps has to be relatively expensive in shirts. **No country can have a comparative advantage in everything**, even one with an absolute advantage in everything.' },
      { h3: 'When the table gives hours instead of output' },
      { p: 'Questions sometimes show the input needed for one unit, such as hours of labour. Then a lower number is better, and the division flips over. The safe method is to ask in words: "if I spend these hours on one unit of this good, how much of the other good could I have made?"' },
      { worked: { title: 'Worked example: opportunity costs from an hours table', setup: 'One tonne of wheat takes 2 hours in country X and 6 hours in country Y. One barrel of wine takes 4 hours in X and 8 hours in Y.',
        steps: [
          'Absolute advantage: X needs fewer hours for wheat (2 against 6) and for wine (4 against 8), so X has it in both',
          'Cost of a barrel of wine in X: 4 hours could have made `4 ÷ 2 = 2` tonnes of wheat',
          'Cost of a barrel of wine in Y: 8 hours could have made `8 ÷ 6 = 1.33` tonnes of wheat',
          'Y gives up less wheat for each barrel, so **Y has the comparative advantage in wine**, and X has it in wheat'
        ],
        answer: 'With hours, the opportunity cost of a good is its own hours divided by the other good’s hours. With output, it is the other good’s output divided by its own output.' } },
      { trap: 'Check what the table measures before you compare. In an output table the bigger number shows the absolute advantage. In a table of hours or cost per unit, the smaller number does. Exam writers use both.' },
      { key: 'Absolute advantage is about who is more productive; comparative advantage is about who gives up less, and it is comparative advantage that decides who should make what.' }
    ] },

    { id: 'gains-from-trade', h: 'The gains from specialising and trading', los: [0], blocks: [
      { p: 'Now we can count the gain. **Specialisation** means that each country moves its resources into the good where it has the comparative advantage. It then trades for the other good. If this works, both countries should end up with more than they could have produced alone.' },
      { p: 'Say Aldova has 100 workers and Brisa has 150. Before trade, each splits its workers equally between the two goods and consumes what it makes.' },
      { table: { caption: 'Weekly output before trade', head: ['Country', 'Workers on shirts', 'Shirts', 'Workers on lamps', 'Lamps'], rows: [['Aldova', '50', '600', '50', '300'], ['Brisa', '75', '600', '75', '150'], ['World', '', '1,200', '', '450']] } },
      { worked: { title: 'Worked example: gains from trade, step by step', setup: 'Aldova specialises fully in lamps and Brisa in shirts. They agree to swap 3 shirts for each lamp, and Aldova sells 200 lamps.',
        steps: [
          'Aldova makes lamps only: `100 × 6 = 600` lamps',
          'Brisa makes shirts only: `150 × 8 = 1,200` shirts',
          'World output is now 1,200 shirts, the same as before, and 600 lamps, which is `600 − 450 = **150**` more',
          'The swap: 200 lamps go to Brisa and `200 × 3 = 600` shirts go to Aldova',
          'Aldova now has 600 shirts and `600 − 200 = 400` lamps, against 600 and 300 before: **100 lamps better off**',
          'Brisa now has `1,200 − 600 = 600` shirts and 200 lamps, against 600 and 150 before: **50 lamps better off**'
        ],
        answer: 'The world made 150 more lamps with the same workers, and both countries got a share of them (100 and 50). Nobody worked harder. The gain comes only from each country doing what it gives up least to do.' } },
      { fig: { type: 'line', title: 'Trade lets Aldova consume beyond what it could produce alone', x: 'Lamps a week', y: 'Shirts a week', xTicks: [0, 100, 200, 300, 400, 500, 600], series: [{ name: 'Production alone', pts: [[0, 1200], [600, 0]] }, { name: 'Consumption with trade', pts: [[200, 1200], [600, 0]], dash: true }], marks: [{ x: 300, y: 600, label: 'Before', below: true }, { x: 400, y: 600, label: 'After' }], note: 'The solid line is the production possibilities frontier: every mix that 100 workers can make. The dashed line starts from 600 lamps and swaps each lamp for 3 shirts.' } },
      { h3: 'Which prices make both sides willing?' },
      { p: 'Why 3 shirts for a lamp? Aldova can turn a lamp into 2 shirts at home by moving workers, so it will export lamps only if it gets more than 2. Brisa can get a lamp at home by giving up 4 shirts, so it will import lamps only if it pays less than 4. Any terms of trade between the two opportunity costs leave both better off.' },
      { formula: '2 < Shirts paid per lamp < 4', name: 'Range of terms of trade that helps both', where: 'The ends of the range are the two countries’ opportunity costs of a lamp.' },
      { p: 'Where the price settles inside the range decides how the gain is shared. A price near 2 is close to Aldova’s own cost, so Aldova gains little and Brisa gains most. A price near 4 does the opposite. The country whose good fetches a better price keeps more of the gain, and this is why nations care about their terms of trade.' },
      { h3: 'Where do comparative advantages come from?' },
      { p: 'Two classic explanations are worth knowing by name. The **Ricardian model** says that countries differ in technology, and so in how productive labour is in each industry. Labour is its only input, exactly as in our shirts and lamps. The **Heckscher-Ohlin model** says that countries differ in their supplies of labour and capital. A country with plenty of capital per worker finds capital-heavy goods cheap to make and exports them. A country with plenty of labour exports labour-heavy goods.' },
      { list: [
        '**Technology and skills.** Better methods or more experience lower the opportunity cost in particular industries. These advantages can be learned, copied and lost, so they change over time.',
        '**Factor endowments.** Land, climate, minerals, labour and capital differ from country to country.',
        '**Economies of scale and variety.** Similar countries also trade similar goods with each other, such as cars for cars. This is **intra-industry trade**. Each producer serves a bigger market at a lower unit cost, and buyers get more choice.'
      ] },
      { p: 'The Heckscher-Ohlin view adds a warning that the Ricardian model misses. Because it has two factors, trade changes how income is shared between them. The factor used heavily in export industries earns more, and the factor used heavily in industries that compete with imports earns less. In a country rich in capital, workers in labour-heavy industries can lose even though the country as a whole gains.' },
      { trap: 'If an option says that a country gains from trade only when it has an absolute advantage in something, it is wrong. All that is needed is a difference in opportunity costs. If the opportunity costs are the same in both countries, there is no gain from specialisation, however different their productivity.' },
      { key: 'Specialising by comparative advantage raises world output, and any terms of trade between the two opportunity costs leave both countries better off.' }
    ] },

    { id: 'opening-to-trade', h: 'Who wins and who loses when a market opens', los: [0], blocks: [
      { p: 'The shirts and lamps story treats a country as one person. Real countries contain buyers and sellers, and they do not feel trade in the same way. To see both sides we use a single market and measure how much buyers and sellers gain from it. This section also builds the tool that you need for every trade restriction later on.' },
      { def: ['Consumer surplus', 'The difference between the most that buyers would have been willing to pay and what they actually pay, added up over every unit bought. On a chart it is the area below the demand curve and above the price.'] },
      { def: ['Producer surplus', 'The difference between the price sellers receive and the lowest price they would have accepted, added up over every unit sold. On a chart it is the area above the supply curve and below the price.'] },
      { eg: 'You would have paid 30 for a book and it costs 18, so your consumer surplus is 12. The seller would have let it go for 10, so the producer surplus is 8. Total surplus from this one sale is 20. **National welfare** adds these up for everyone in the country, along with whatever the government gains or loses.' },
      { h3: 'The running market: bicycles in Calder' },
      { p: 'Calder is an invented **small country**. In trade theory "small" has a precise meaning: the country buys or sells too little to affect the world price, so it takes that price as given. Its demand for and supply of bicycles are straight lines, with price P in dollars and quantity in thousands of bicycles a year.' },
      { formula: 'Q_D = 460 − 0.4 × P; Q_S = 0.6 × P − 140', name: 'Demand and supply for bicycles in Calder', vars: [['Q_D', 'quantity demanded at home, in thousands'], ['Q_S', 'quantity supplied by home producers, in thousands'], ['P', 'price in Calder, in dollars']] },
      { worked: { title: 'Worked example: Calder before and after it opens to trade', setup: 'Find the autarky price, then what happens when Calder can import freely at a world price of $400.',
        steps: [
          'With no trade, home demand must equal home supply: `460 − 0.4 × P = 0.6 × P − 140`',
          'Add `0.4 × P` and 140 to both sides: `600 = 1.0 × P`, so the autarky price is **$600**',
          'Quantity at $600: `460 − 0.4 × 600 = 220` thousand',
          'With trade the price falls to $400. Quantity demanded: `460 − 0.4 × 400 = 300` thousand',
          'Quantity supplied at home: `0.6 × 400 − 140 = 100` thousand',
          'Imports fill the gap: `300 − 100 = **200**` thousand'
        ],
        answer: 'Opening to trade cuts the price from $600 to $400. Calder buys 80 thousand more bicycles and makes 120 thousand fewer.' } },
      { p: 'Now measure who gains. When a price falls, consumers gain in two ways: they pay less on every unit they already bought, and they buy some extra units. On the chart, that is a strip between the two prices whose width runs from the old quantity to the new one. A strip with a slanted side is a trapezium, and its area is the height times the average width.' },
      { formula: 'Change in surplus = Price change × (Q_1 + Q_2) ÷ 2', name: 'Surplus gained or lost when a price moves (straight-line curves)', vars: [['Q_1', 'quantity at the old price'], ['Q_2', 'quantity at the new price']], where: 'Use the quantities on the demand curve for consumers and those on the supply curve for producers.' },
      { worked: { title: 'Worked example: the net gain from opening up', setup: 'The price falls by $200, from $600 to $400. Quantities are in thousands, so each answer is in thousands of dollars.',
        steps: [
          'Consumers move along demand from 220 to 300: `200 × (220 + 300) ÷ 2 = 52,000`, a gain of **$52.0 million**',
          'Producers move along supply from 220 to 100: `200 × (220 + 100) ÷ 2 = 32,000`, a loss of **$32.0 million**',
          'Net gain: `52.0 − 32.0 = **20.0**`, so $20.0 million',
          'Cross-check: the net gain is the triangle whose base is imports and whose height is the price fall: `½ × 200 × 200 = 20,000`, the same $20.0 million'
        ],
        answer: 'Calder as a whole is $20.0 million a year better off. But producers are $32.0 million worse off, and nothing in the market pays them back.' } },
      { fig: { type: 'bars', title: 'Calder opens to trade: change in welfare, $ million a year', unit: 'million', dp: 1, items: [['Consumers', 52, 'cheaper bicycles, and more of them'], ['Producers', -32, 'lower price and lower output'], ['Country', 20, 'winners gain more than losers lose']] } },
      { p: 'The winners could in principle compensate the losers and still have $20.0 million left. That is what economists mean when they say that trade raises national welfare. It does **not** mean that everyone gains. The gain is also spread thinly over many buyers, while the loss lands heavily on a few firms and their workers. That is why the losers are usually the louder side in politics.' },
      { p: 'For a good that a country exports, the picture flips. The world price is above the autarky price, so opening up raises the home price. Producers gain, home consumers lose, and the net effect is again a gain.' },
      { key: 'Free trade creates more surplus than it destroys: in an importing market consumers gain more than producers lose, and in an exporting market it is the other way round.' }
    ] },

    { id: 'benefits-and-costs', h: 'The benefits and costs of trade, in full', los: [0], blocks: [
      { p: 'The first outcome asks you to describe both sides. You have now seen the core of each: gains from specialisation, and losses to industries that compete with imports. Here is the full list, with the reason behind each item, because the exam usually asks you to recognise the reason and not just the heading.' },
      { h3: 'Benefits' },
      { list: [
        '**Gains from exchange and specialisation.** Resources move to the industries where the country has a comparative advantage, so total output and consumption rise. This is the 150 extra lamps.',
        '**Economies of scale.** A producer that serves the world, not only its home market, makes far more units and spreads fixed costs over them, so the average cost falls. This matters most for small countries.',
        '**Greater variety.** Households and firms can choose from more products, and goods that cannot be made at home become available at all.',
        '**More competition.** Foreign rivals reduce the pricing power of home monopolies and push firms to cut costs and improve quality.',
        '**Better use of resources.** Capital and labour move from less productive firms to more productive ones, and average productivity rises.',
        '**Flow of ideas.** Trade brings new technology, methods and know-how, especially when it comes with foreign investment. Over time this can raise the growth rate, not only the level, of income.'
      ] },
      { eg: 'A country of 5 million people cannot support many aircraft-parts makers if each sells only at home. Selling to the whole world, one specialist can run its factory day and night. Its unit cost falls, and customers everywhere get a better part for less.' },
      { h3: 'Costs' },
      { list: [
        '**Closure of less efficient firms.** Home producers that cannot match import prices shrink or shut. In Calder, output fell from 220 to 100 thousand bicycles.',
        '**Job losses and structural unemployment.** Workers’ skills and homes are tied to the old industry. A bicycle welder does not become a software engineer in a week, so some stay unemployed even when other industries are hiring.',
        '**Greater income inequality.** The gains and losses fall on different groups. Workers in import-competing industries can see lower wages while others prosper.',
        '**Adjustment costs.** Retraining, moving and support for affected workers cost money, and regions built around one industry can decline for years.',
        '**Dependence on others.** Relying on foreign suppliers for food, energy or medicine exposes a country to disruption, whether from war, disaster or politics.'
      ] },
      { fig: { type: 'sides', title: 'The balance economists usually draw', left: ['Benefits', ['Large in total', 'Spread over almost everyone', 'Lasting: they repeat every year', 'Easy to miss: slightly cheaper goods']], right: ['Costs', ['Smaller in total', 'Concentrated on some firms and regions', 'Heaviest in the adjustment period', 'Easy to see: a factory closes']] } },
      { p: 'The usual conclusion is that the overall benefits of trade are greater than the costs, though the costs can be severe for particular groups. The policy that follows is to keep trade open and help the people who lose out, for example with retraining, instead of blocking the trade.' },
      { p: 'One popular claim needs care: that a rich country cannot compete with low-wage countries. Wages tend to follow productivity. Aldova’s workers make more of everything, so they can be paid more, and still sell lamps, where their productivity lead is largest (three times Brisa’s, against one and a half times in shirts). Low wages alone do not make a country cheap in every good.' },
      { trap: 'Watch the time horizon and the group in the question. "Trade benefits the country as a whole" is right. "Trade benefits all industries" or "trade leaves no one worse off" is wrong. So is the claim that the jobs lost are always replaced at once.' },
      { key: 'Trade brings specialisation, scale, variety, competition and new ideas; its costs are closures, structural unemployment and inequality, which are smaller in total but fall on a few.' }
    ] },

    { id: 'tariffs', h: 'Tariffs: the full welfare calculation for a small country', los: [1], blocks: [
      { p: 'A government that wants to shield its producers has several tools. **Trade restrictions** are policies that limit trade or change its direction. We take the main ones in turn, starting with the most common.' },
      { def: ['Tariff', 'A tax on imported goods, collected by the government of the importing country. Its first aim is usually to protect home producers. Raising revenue is a second one.'] },
      { p: 'A tariff can be **specific**, a fixed sum per unit such as $100 a bicycle, or **ad valorem**, a percentage of the value. On a $400 bicycle a 25% ad valorem tariff is `0.25 × 400 = $100`, the same as our specific tariff. The two differ only when the import price changes: the percentage version moves with it.' },
      { p: 'Who pays? In a small country the world price does not budge, because foreign sellers can sell to everyone else at $400. They will supply Calder only if they still receive $400 after the tax. So the price in Calder rises by the whole tariff, to $500. Home producers pay no tariff, but they can now charge $500 as well. That is the protection.' },
      { fig: { type: 'line', title: 'A $100 tariff on bicycles in Calder', x: 'Quantity (thousand bicycles a year)', y: 'Price ($)', yMin: 300, xTicks: [40, 100, 160, 220, 260, 300, 340], series: [{ name: 'Demand', pts: [[140, 800], [220, 600], [260, 500], [300, 400], [340, 300]] }, { name: 'Home supply', pts: [[40, 300], [100, 400], [160, 500], [220, 600], [340, 800]] }, { name: 'Price with tariff', pts: [[40, 500], [340, 500]], dash: true }, { name: 'World price', pts: [[40, 400], [340, 400]], dash: true }], note: 'Imports are the gap between supply and demand along each price line: 100 to 300 at the world price, 160 to 260 with the tariff.' } },
      { worked: { title: 'Worked example: prices and quantities under the tariff', setup: 'World price $400, tariff $100. Demand is `Q_D = 460 − 0.4 × P` and home supply is `Q_S = 0.6 × P − 140`.',
        steps: [
          'New home price: `400 + 100 = **500**` dollars',
          'Quantity demanded: `460 − 0.4 × 500 = 260` thousand, down from 300',
          'Home supply: `0.6 × 500 − 140 = 160` thousand, up from 100',
          'Imports: `260 − 160 = 100` thousand, down from 200'
        ],
        answer: 'The tariff halves imports in two ways: home producers make 60 thousand more, and home buyers buy 40 thousand fewer. Those are the two gaps that will become waste.' } },
      { h3: 'Now the welfare' },
      { worked: { title: 'Worked example: who gains and loses, in dollars', setup: 'The price rises by $100. Quantities are in thousands, so the raw answers are in thousands of dollars.',
        steps: [
          'Consumers lose the strip between $400 and $500 along demand: `100 × (300 + 260) ÷ 2 = 28,000`, a loss of **$28.0 million**',
          'Producers gain the strip between $400 and $500 along supply: `100 × (100 + 160) ÷ 2 = 13,000`, a gain of **$13.0 million**',
          'The government collects the tariff on what is still imported: `100 × 100 = 10,000`, a gain of **$10.0 million**',
          'Net effect on the country: `−28.0 + 13.0 + 10.0 = **−5.0**`, a loss of $5.0 million'
        ],
        answer: 'Consumers lose more than producers and the government gain together. The missing $5.0 million goes to nobody. It is the deadweight loss.' } },
      { def: ['Deadweight loss', 'The part of the total surplus that disappears because a policy stops the market from reaching its efficient output. It is not a transfer to anyone: it is waste.'] },
      { p: 'The deadweight loss is made of two triangles, and each has a story. The first is the **production effect**: Calder makes 60 thousand extra bicycles at home at a cost of up to $500 each, when they could have been bought abroad for $400. The second is the **consumption effect**: 40 thousand bicycles are not bought, although people valued them at more than the $400 they cost the country.' },
      { worked: { title: 'Worked example: checking the deadweight loss with triangles', setup: 'Each triangle has a height of $100, the price rise. The bases are the two changes in quantity.',
        steps: [
          'Production effect: `½ × 100 × (160 − 100) = 3,000`, or $3.0 million',
          'Consumption effect: `½ × 100 × (300 − 260) = 2,000`, or $2.0 million',
          'Total: `3.0 + 2.0 = **5.0**`, so $5.0 million, which matches the first method'
        ],
        answer: 'Two routes, one answer. In an exam the triangle route is usually faster when only the deadweight loss is asked for.' } },
      { table: { caption: 'Where the consumers’ $28.0 million goes', head: ['Area on the chart', '$ million', 'Who gets it'], rows: [['Strip left of the supply curve', '13.0', 'Home producers'], ['Production triangle', '3.0', 'Nobody: extra cost of making bicycles at home'], ['Rectangle over the remaining imports', '10.0', 'The government'], ['Consumption triangle', '2.0', 'Nobody: purchases given up'], ['Total', '28.0', 'Lost by home consumers']] } },
      { formula: 'Deadweight loss = ½ × Tariff per unit × (Increase in home output + Fall in home consumption)', name: 'Deadweight loss of a tariff, small country', where: 'The two changes in the bracket add up to the fall in imports, so it is also half the tariff times the fall in imports: `½ × 100 × 100 = 5,000`, or $5.0 million.' },
      { trap: 'Government revenue is the tariff times the imports that remain **after** the tariff (100 thousand), not the imports before it (200 thousand). A tariff high enough to stop all imports, here $200 or more, raises no revenue at all. This is a **prohibitive tariff**.' },
      { trap: 'The question "who bears the tariff in a small country?" has one answer: home consumers. Foreign producers sell less, but they still get the world price for each unit.' },
      { key: 'In a small country a tariff raises the home price by its full amount: consumers lose, producers and the government gain less than that, and the two triangles in between are a deadweight loss.' }
    ] },

    { id: 'large-country-tariff', h: 'When the importer is large: a tariff can shift the terms of trade', los: [1], blocks: [
      { p: 'A **large country** buys so much of a good that its choices move the world price. Think of a supermarket chain facing a small farm: if the chain cuts its order, the farm lowers its price to keep some of the business. When a large country’s tariff cuts its imports, foreign sellers accept a lower price before tax. Part of the tariff is then paid by foreigners.' },
      { p: 'This is an improvement in the importing country’s terms of trade: its imports have become cheaper, before tax. The gain has to be set against the usual two triangles, and it can be big enough to leave the country better off overall.' },
      { worked: { title: 'Worked example: the same tariff in a large country', setup: 'Keep the bicycle curves and the $100 tariff, but suppose the country is large. Its lower demand pushes the world price down from $400 to $370. The home price is therefore `370 + 100 = $470`.',
        steps: [
          'Quantities at $470: demand `460 − 0.4 × 470 = 272`, supply `0.6 × 470 − 140 = 142`, imports `272 − 142 = 130` (thousands)',
          'Consumers: the price they pay rises by $70, so they lose `70 × (300 + 272) ÷ 2 = 20,020`, or $20.02 million',
          'Producers gain `70 × (100 + 142) ÷ 2 = 8,470`, or $8.47 million',
          'The government collects `100 × 130 = 13,000`, or $13.00 million',
          'Net effect: `−20.02 + 8.47 + 13.00 = **1.45**`, a **gain** of $1.45 million'
        ],
        answer: 'The large country comes out ahead. The reason is the $30 price cut that foreigners gave on each of the 130 thousand imported bicycles.' } },
      { worked: { title: 'Worked example: where the gain comes from', setup: 'Split the $1.45 million into the terms-of-trade gain and the deadweight loss.',
        steps: [
          'Terms-of-trade gain, paid by foreigners: `30 × 130 = 3,900`, or $3.90 million',
          'Deadweight loss, two triangles with a height of $70: `½ × 70 × (42 + 28) = 2,450`, or $2.45 million',
          'Net: `3.90 − 2.45 = 1.45`, as before',
          'Foreign sellers lose the price cut along their falling exports (200 to 130): `30 × (200 + 130) ÷ 2 = 4,950`, or $4.95 million',
          'World effect: `1.45 − 4.95 = **−3.50**`, a loss of $3.50 million'
        ],
        answer: 'The importer’s gain is taken from its trading partner, and the partner loses more than the importer gains. The world as a whole is always worse off.' } },
      { table: { caption: 'The same $100 tariff, small and large country', head: ['Effect', 'Small country', 'Large country'], rows: [['World price', 'Unchanged at $400', 'Falls to $370'], ['Home price', '$500: up by the full tariff', '$470: up by less than the tariff'], ['Who bears the tariff', 'Home consumers only', 'Home consumers and foreign sellers'], ['National welfare', 'Falls for certain', 'May rise or fall'], ['World welfare', 'Falls', 'Falls']] } },
      { p: 'The gain is fragile. It vanishes if the trading partner **retaliates** with tariffs of its own, because then each side loses export markets, and both can end up below where they started. A tariff that is too high also wipes out the gain, since the triangles grow quickly as imports shrink.' },
      { trap: 'The word "could" matters. For a large country a tariff **could** raise national welfare. An option that says it "will" is too strong, and one that says that a small country could gain is wrong.' },
      { key: 'A large country’s tariff pushes part of the burden onto foreign sellers, so its national welfare can rise, but only at the expense of its partners and with a loss for the world.' }
    ] },

    { id: 'quotas-vers', h: 'Import quotas and voluntary export restraints', los: [1], blocks: [
      { p: 'A tariff works on the price and lets the quantity adjust. A quota does the opposite. It fixes the quantity and lets the price adjust. Picture a club that wants fewer guests: it can charge at the door, or it can let in only 100 people. Either way the crowd shrinks, but in the second case someone else may get to sell the tickets.' },
      { def: ['Import quota', 'A limit on the quantity of a good that may be imported in a period, usually enforced by giving out import licences.'] },
      { p: 'Suppose Calder scraps its tariff and allows imports of only 100 thousand bicycles a year. Home supply plus 100 thousand must now meet demand. The price rises until it does: `0.6 × P − 140 + 100 = 460 − 0.4 × P`, which gives `P = 500`. This is the same price, the same home output (160), the same consumption (260) and the same imports (100) as under the $100 tariff. Consumers lose the same $28.0 million, producers gain the same $13.0 million, and the deadweight triangles are the same $5.0 million.' },
      { p: 'Only one thing changes: the $10.0 million rectangle. Someone buys 100 thousand bicycles at the world price of $400 and sells them at $500. That profit is the **quota rent**, and who gets it depends on who holds the licences.' },
      { formula: 'Quota rent = (Home price − World price) × Quota quantity', name: 'Quota rent', where: 'In Calder it is `(500 − 400) × 100 = 10,000`, or $10.0 million.' },
      { table: { caption: 'The same quota, three ways to hand out the licences ($ million)', head: ['Who gets the licences', 'Consumers', 'Producers', 'Quota rent kept at home', 'National welfare'], rows: [['Auctioned by the government at full value', '−28.0', '+13.0', '+10.0, to the government', '−5.0'], ['Given to home importers', '−28.0', '+13.0', '+10.0, to the importers', '−5.0'], ['Given to foreign exporters', '−28.0', '+13.0', '0', '−15.0']] } },
      { p: 'If foreigners capture the rent, the national loss is `−28.0 + 13.0 = −15.0`, three times the loss under the tariff. This leads straight to the next tool.' },
      { h3: 'Voluntary export restraints' },
      { def: ['Voluntary export restraint (VER)', 'A limit that the exporting country puts on its own exports to a particular country, normally under pressure from the importing country and to avoid something worse.'] },
      { p: 'The name is polite. Exporters agree because a tariff would be worse for them, and because the restraint lets them keep the rent: they sell fewer units, each at a higher price. In Calder’s case, a restraint of 100 thousand bicycles would cost the country the full $15.0 million. A well-known example is Japan’s limit on car exports to the United States in the 1980s. Car makers responded by shipping larger, more expensive models, since the limit counted cars and not dollars. World trade rules have since ruled out new restraints of this kind, but the exam still tests the idea.' },
      { h3: 'Equal today, different tomorrow' },
      { p: 'A tariff and a matching quota look the same on day one. They part company when conditions change, because the tariff leaves imports free to grow and the quota does not.' },
      { worked: { title: 'Worked example: demand grows by 50 thousand at every price', setup: 'Demand becomes `Q_D = 510 − 0.4 × P`. Compare the $100 tariff with the 100 thousand quota.',
        steps: [
          'Tariff: the price stays at `400 + 100 = $500`, home output stays at 160, and demand is `510 − 0.4 × 500 = 310`, so imports rise to `310 − 160 = 150` thousand',
          'Quota: imports stay at 100, so `0.6 × P − 140 + 100 = 510 − 0.4 × P`',
          'Solve: `P = 510 + 40 = **550**` dollars',
          'Home output under the quota: `0.6 × 550 − 140 = 190` thousand'
        ],
        answer: 'With the quota, all the extra demand turns into a higher price and more home output. Producers therefore prefer a quota when demand is growing or world prices are falling, and consumers prefer the tariff.' } },
      { fig: { type: 'sides', title: 'Tariff against quota', left: ['Tariff', ['Sets the tax, the market sets the quantity', 'The government gets the revenue', 'Imports can still grow', 'Open and easy to see']], right: ['Quota', ['Sets the quantity, the market sets the price', 'Licence holders get the rent', 'Imports are capped whatever happens', 'Invites lobbying for licences']] } },
      { trap: 'A quota does not automatically raise government revenue. It does only if the government sells the licences. In a comparison question the revenue effect of a quota is "it depends", and for a voluntary export restraint it is "none".' },
      { key: 'A quota raises price just as a tariff does, but the revenue becomes a quota rent; when foreigners keep it, as in a voluntary export restraint, the importing country loses the most.' }
    ] },

    { id: 'export-subsidies', h: 'Export subsidies', los: [1], blocks: [
      { p: 'So far the government has kept imports out. It can also push exports along. An **export subsidy** is a payment by the government to a firm for each unit it exports. The aim is to sell more abroad and support an industry. The surprise is who pays for it: home consumers, through higher prices, as well as home taxpayers.' },
      { p: 'Here is why the home price goes up. Suppose the world price of wheat is $200 a tonne and the government adds $50 for each tonne exported. A farmer now earns $250 by selling abroad. Why sell at home for less? The farmer will not, so home buyers have to pay $250 too. (Cheap wheat from abroad must also be kept out, usually by a tariff. Otherwise home buyers would import at $200.)' },
      { formula: 'Home price = World price + Export subsidy per unit', name: 'Home price with an export subsidy (small country)', where: 'For wheat in Calder: `200 + 50 = 250` dollars a tonne.' },
      { p: 'Calder’s wheat market, in thousands of tonnes a year, has demand `Q_D = 200 − 0.4 × P` and supply `Q_S = 0.8 × P + 40`. At the world price of $200 it already exports, because supply is greater than demand.' },
      { worked: { title: 'Worked example: a $50 export subsidy in a small country', setup: 'Compare the market at $200 with the market at $250.',
        steps: [
          'At $200: demand `200 − 0.4 × 200 = 120`, supply `0.8 × 200 + 40 = 200`, exports `200 − 120 = 80`',
          'At $250: demand `200 − 0.4 × 250 = 100`, supply `0.8 × 250 + 40 = 240`, exports `240 − 100 = 140`',
          'Consumers lose `50 × (120 + 100) ÷ 2 = 5,500`, or $5.5 million',
          'Producers gain `50 × (200 + 240) ÷ 2 = 11,000`, or $11.0 million',
          'The government pays the subsidy on every tonne exported: `50 × 140 = 7,000`, or $7.0 million',
          'Net effect: `−5.5 + 11.0 − 7.0 = **−1.5**`, a loss of $1.5 million',
          'Check with triangles: `½ × 50 × (20 + 40) = 1,500`, the same $1.5 million'
        ],
        answer: 'Farmers gain $11.0 million, but it costs everyone else $12.5 million. The $1.5 million difference is the deadweight loss: extra wheat grown at a cost above $200, and wheat no longer eaten at home though buyers valued it above $200.' } },
      { p: 'If the exporter is a **large country**, things get worse for it. The extra exports push the world price down, so its own terms of trade deteriorate, and part of the subsidy ends up as a gift to foreign buyers. This is the opposite of the large-country tariff, where moving the world price helped. An export subsidy therefore lowers national welfare whether the country is small or large.' },
      { p: 'Trading partners also complain, because subsidised goods undercut their producers. They may answer with a **countervailing duty**, a tariff set to cancel out the subsidy. World trade rules restrict export subsidies for this reason, as the chapter on geopolitics and the World Trade Organization explains.' },
      { eg: 'A bakery sells bread to a neighbouring town, and its council pays it a bonus for each loaf sold there. The bakery happily sends more loaves away, and the bread on its own shelf now costs more. The neighbours enjoy the bread, while the townspeople pay both the bonus and the higher price.' },
      { trap: 'Do not assume that a subsidy lowers the price at home. A subsidy on **production** can leave the price paid by home buyers unchanged. A subsidy on **exports** raises it, because it applies only to units that leave the country.' },
      { key: 'An export subsidy raises the home price and exports; producers gain, consumers and taxpayers lose more, and national welfare falls in small and large countries alike.' }
    ] },

    { id: 'comparing-restrictions', h: 'The restrictions side by side', los: [1], blocks: [
      { p: 'Most exam questions on this outcome can be answered from two small tables. You do not need to memorise them as lists. Build them from one rule: every one of these policies raises the home price, so producers always gain and consumers always lose. Then ask two things only: where does the money go, and can the country move the world price?' },
      { table: { caption: 'Effects on the home market of the importing country (for the subsidy, the exporting country)', head: ['Effect', 'Tariff', 'Import quota', 'Voluntary export restraint', 'Export subsidy'], rows: [['Home price', 'Rises', 'Rises', 'Rises', 'Rises'], ['Home production', 'Rises', 'Rises', 'Rises', 'Rises'], ['Home consumption', 'Falls', 'Falls', 'Falls', 'Falls'], ['Trade', 'Imports fall', 'Imports fall', 'Imports fall', 'Exports rise']] } },
      { table: { caption: 'Effects on welfare in the same country, compared with free trade', head: ['Effect', 'Tariff', 'Import quota', 'Voluntary export restraint', 'Export subsidy'], rows: [['Consumer surplus', 'Falls', 'Falls', 'Falls', 'Falls'], ['Producer surplus', 'Rises', 'Rises', 'Rises', 'Rises'], ['Government', 'Gains revenue', 'Gains only if it sells the licences', 'No change', 'Pays the subsidy'], ['Welfare, small country', 'Falls', 'Falls', 'Falls', 'Falls'], ['Welfare, large country', 'Could rise', 'Could rise', 'Falls', 'Falls']] } },
      { p: 'Why does a voluntary export restraint fall in the bottom row even for a large country? A tariff or a quota lets the importer take advantage of a lower world price or keep the rent. Under a restraint the foreign exporters keep the higher price, so the terms of trade move against the importer.' },
      { h3: 'Ranking the tools by cost' },
      { fig: { type: 'bars', title: 'National loss in Calder when bicycle imports are cut to 100 thousand, $ million', unit: 'million', dp: 1, items: [['Tariff of $100', -5, 'revenue stays at home'], ['Quota, licences auctioned', -5, 'the same revenue'], ['Quota, foreign licence holders', -15, 'rent goes abroad'], ['Voluntary export restraint', -15, 'rent goes abroad']] } },
      { p: 'All four give home producers the same help. They differ in what the country throws away on top. If a government is set on protecting an industry, a tariff is usually the least bad of these because the revenue stays at home, the effect is visible, and imports can still respond to demand.' },
      { h3: 'Other barriers' },
      { p: 'Not every barrier has a price tag. **Non-tariff barriers** include quotas and restraints, but also rules that make importing slow or costly.' },
      { list: [
        '**Local content requirements.** A set share of a product, or of its value, must come from home suppliers.',
        '**Standards, licences and inspections.** Health, safety and technical rules can be genuine, or can be written so that only home producers meet them easily.',
        '**Government procurement rules.** Public bodies must buy from home suppliers.',
        '**Outright bans.** An **embargo** stops trade with a country altogether, normally for political reasons. The chapter on geopolitics covers sanctions.'
      ] },
      { tip: 'Three questions settle any item. Does the home price rise? (Yes, for all four tools.) Who collects the gap between the home price and the world price? Is the country small, so that welfare must fall?' },
      { key: 'All four tools raise the home price, help producers and hurt consumers; they differ in who collects the gap: the government, licence holders, foreign exporters, or, for a subsidy, nobody, since the taxpayer pays.' }
    ] },

    { id: 'why-restrict', h: 'Why governments restrict trade anyway', los: [1], blocks: [
      { p: 'If restrictions usually cost a country more than they bring, why are they so common? Some reasons are economic, some are political, and some are about security. You should be able to match each to its argument and know its weak point.' },
      { table: { caption: 'Motives for trade restrictions', head: ['Motive', 'The argument', 'The weak point'], rows: [
        ['Protect established industries', 'Shield firms and their workers from cheaper foreign rivals', 'Consumers pay more than producers gain, and firms lose the push to improve'],
        ['Infant industry', 'A new industry needs time to grow and learn before it can compete', 'Hard to pick winners, and "temporary" protection tends to last'],
        ['Protect jobs', 'Keep people employed at home', 'Jobs are lost in industries that use the good or that face retaliation'],
        ['National security', 'Keep the ability to make defence goods, energy, food or chips at home', 'Almost any industry can claim to be vital'],
        ['Raise revenue', 'Tariffs are easy to collect at the border, useful where income taxes are hard to run', 'Fewer imports mean a smaller tax base'],
        ['Answer unfair trade', 'Offset foreign subsidies or dumping', 'It is hard to prove, and can be used as cover for plain protection'],
        ['Retaliate or bargain', 'Push a partner to lower its own barriers', 'It can grow into a trade war in which both sides lose']
      ] } },
      { p: '**Dumping** means selling a product abroad at a price below its price in the home market, or below its cost. The usual response is an **anti-dumping duty**, which aims to bring the price back to a normal level. Compare it with the countervailing duty from the last section: one answers a firm’s pricing, the other answers a government’s subsidy.' },
      { eg: 'The infant industry argument is like training wheels on a child’s bicycle. They make sense if they come off. If the child is fifteen and still using them, the help has become a habit.' },
      { worked: { title: 'Worked example: what one protected job costs', setup: 'Calder’s tariff adds 60 thousand bicycles a year of home output. Suppose that each worker makes 100 bicycles a year.',
        steps: [
          'Jobs added in the industry: `60,000 ÷ 100 = 600`',
          'Cost to consumers for each job: `28,000,000 ÷ 600 = **46,667**` dollars a year',
          'Net cost to the country for each job: `5,000,000 ÷ 600 = 8,333` dollars a year'
        ],
        answer: 'Buyers of bicycles pay about $46,667 a year for each job added. If a bicycle worker earns less than that, it would be cheaper for buyers to pay the wage directly and keep free trade.' } },
      { p: 'Politics explains the rest. In Calder the producers share a gain of $13.0 million among a few firms, so it pays them to hire lobbyists. The $28.0 million cost is spread over more than a quarter of a million buyers, who pay about $100 more each and may never know why.' },
      { p: 'Do not confuse these with **capital restrictions**, which limit the flow of money and investment across borders and not of goods and services. Their aims are covered in the next chapter, on capital flows and the FX market.' },
      { trap: 'Read which country the question is about. Protecting infant industries and raising revenue are typical motives of developing economies. Protecting established industries and their jobs is more typical of developed ones. National security and retaliation fit either.' },
      { key: 'Governments restrict trade to protect industries and jobs, nurture new firms, guard security, raise revenue or retaliate; the benefits are visible and concentrated, and the costs are larger but hidden.' }
    ] },

    { id: 'trading-blocs', h: 'Trading blocs: the ladder of integration', los: [2], blocks: [
      { p: 'Neighbours who trust each other may take down the fence between their gardens while keeping the one that faces the street. Countries do the same. A **trading bloc** (or regional trading agreement) is a group of countries that agree to reduce, and in time remove, the barriers to trade among themselves. How far they go beyond that gives us five levels, and each level includes everything in the one below.' },
      { fig: { type: 'flow', title: 'Each step keeps the last one and adds something', steps: [['Free trade area', 'No barriers among members'], ['Customs union', 'Add a common policy towards outsiders'], ['Common market', 'Add free movement of labour and capital'], ['Economic union', 'Add common institutions and coordinated economic policy'], ['Monetary union', 'Add one currency']] } },
      { list: [
        '**Free trade area (FTA).** Members remove barriers to the flow of goods and services among themselves. Each member keeps its own trade policy towards non-members. Example: the agreement between the United States, Mexico and Canada (USMCA).',
        '**Customs union.** A free trade area whose members also share a common trade policy towards non-members, such as one external tariff. Example: the Southern African Customs Union.',
        '**Common market.** A customs union that also lets the factors of production, labour and capital, move freely among members. A worker can take a job, and a firm can invest, in any member country. Example: the single market inside the European Union, and the one that the Caribbean Community has been building.',
        '**Economic union.** A common market that also has common economic institutions and coordinates economic policy among members. Example: the European Union.',
        '**Monetary union.** An economic union whose members adopt a common currency, and so a common monetary policy. Example: the euro area, which is made up of the European Union members that use the euro.'
      ] },
      { table: { caption: 'What each level includes', head: ['Feature', 'Free trade area', 'Customs union', 'Common market', 'Economic union', 'Monetary union'], rows: [
        ['Free trade among members', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
        ['Common policy on outsiders', 'No', 'Yes', 'Yes', 'Yes', 'Yes'],
        ['Free movement of labour and capital', 'No', 'No', 'Yes', 'Yes', 'Yes'],
        ['Common institutions and economic policy', 'No', 'No', 'No', 'Yes', 'Yes'],
        ['One currency', 'No', 'No', 'No', 'No', 'Yes']
      ] } },
      { tip: 'To place a bloc, find the highest feature that the question mentions and read off the level. "Same tariff on outsiders" means at least a customs union. "Workers can move" means at least a common market. "Same currency" means a monetary union.' },
      { h3: 'Why free trade areas need rules of origin' },
      { p: 'In a free trade area each member sets its own tariff on outsiders, and that opens a loophole. Suppose member X charges outsiders 4% and member Y charges 20%. An outside maker of $50 headphones pays $10 to ship directly to Y, but only $2 to ship to X. From X the goods could travel on to Y free of duty. Every import would enter through the member with the lowest tariff.' },
      { p: '**Rules of origin** close the loophole. Goods cross duty-free only if enough of their value was created inside the area. A customs union has no such problem, because the tariff on outsiders is the same at every door.' },
      { worked: { title: 'Worked example: does the product count as made in the bloc?', setup: 'A free trade area requires 55% of a product’s value to come from member countries. A speaker sells for $200 and contains $120 of parts from outside.',
        steps: [
          'Value created inside: `200 − 120 = $80`',
          'Share of the price: `80 ÷ 200 = **40%**`',
          'Compare: 40% is below 55%, so the speaker fails the rule and pays the normal tariff'
        ],
        answer: 'To qualify, outside parts could be at most `45% × 200 = $90`. This is why companies often move part of their supply chain into a bloc: to pass the test.' } },
      { trap: 'The step most often tested is the gap between a free trade area and a customs union. Both remove barriers among members. Only the customs union has a common policy towards non-members.' },
      { key: 'Free trade area, customs union, common market, economic union, monetary union: add in turn a common external policy, free movement of labour and capital, shared institutions, and one currency.' }
    ] },

    { id: 'creation-diversion', h: 'Trade creation and trade diversion', los: [2], blocks: [
      { p: 'Free trade with everyone raises welfare. Free trade with only some countries might not. It sounds odd that removing a tariff could hurt, so picture a shopper with a discount card for a shop that is not the cheapest in town. The card saves money compared with that shop’s normal prices, but it may also pull the shopper away from a cheaper shop.' },
      { def: ['Trade creation', 'When a bloc replaces higher-cost home production with lower-cost imports from a member, and lets consumers buy more. It raises welfare.'] },
      { def: ['Trade diversion', 'When a bloc shifts imports from a lower-cost non-member to a higher-cost member, only because the member no longer pays the tariff. It lowers welfare.'] },
      { p: 'Return to bicycles. Calder charges its $100 tariff on everyone and imports 100 thousand bicycles from the rest of the world at $400, so its home price is $500 and the government collects $10.0 million. Now it signs a free trade agreement with a neighbour, Dornia, whose makers can supply as many bicycles as Calder wants at $450 each.' },
      { p: 'At the border, a Dornian bicycle now costs $450 with no tariff. One from the rest of the world costs `400 + 100 = $500`. Buyers switch to Dornia, and the home price falls to $450. Yet Calder as a nation used to pay foreigners only $400 for each bicycle. The other $100 went to its own government.' },
      { worked: { title: 'Worked example: a bloc that makes Calder worse off', setup: 'Price before the agreement $500 (demand 260, supply 160, imports 100). Price after it $450. Quantities in thousands.',
        steps: [
          'At $450: demand `460 − 0.4 × 450 = 280`, supply `0.6 × 450 − 140 = 130`, imports `280 − 130 = 150`, all from Dornia',
          'Consumers gain `50 × (260 + 280) ÷ 2 = 13,500`, or $13.50 million',
          'Producers lose `50 × (160 + 130) ÷ 2 = 7,250`, or $7.25 million',
          'The government loses all its tariff revenue: $10.00 million',
          'Net effect: `13.50 − 7.25 − 10.00 = **−3.75**`, a loss of $3.75 million'
        ],
        answer: 'Consumers are happier and trade has grown from 100 to 150 thousand, yet the country is $3.75 million worse off.' } },
      { worked: { title: 'Worked example: splitting the effect into creation and diversion', setup: 'Use the same numbers. Creation is about the new imports. Diversion is about the old ones.',
        steps: [
          'New imports: 30 thousand replace home output (160 to 130), and 20 thousand are extra purchases (260 to 280)',
          'Trade creation, two triangles: `½ × 50 × (30 + 20) = 1,250`, a gain of $1.25 million',
          'Old imports: 100 thousand bicycles that used to cost the nation $400 now cost $450',
          'Trade diversion: `(450 − 400) × 100 = 5,000`, a loss of $5.00 million',
          'Net: `1.25 − 5.00 = −3.75`, the same loss of $3.75 million'
        ],
        answer: 'Diversion outweighs creation. Calder pays $50 more on each of the 100 thousand old imports, while the 50 thousand new ones bring a gain of only $25 each on average.' } },
      { p: 'The result depends on how costly the partner is. If Dornia could supply at $410, the home price would fall by $90 to $410. Imports would rise to 190 thousand, made up of demand of 296 less supply of 106. Creation would be `½ × 90 × (54 + 36) = 4,050`, or $4.05 million, and diversion only `10 × 100 = 1,000`, or $1.00 million. The net gain would be $3.05 million. If Dornia itself were the world’s cheapest supplier at $400, nothing would be diverted, and Calder would win back the whole $5.0 million deadweight loss.' },
      { fig: { type: 'bars', title: 'Net effect on Calder depends on the partner’s cost, $ million', unit: 'million', dp: 2, items: [['Partner supplies at $400', 5, 'creation 5.00, no diversion'], ['Partner supplies at $410', 3.05, 'creation 4.05, diversion 1.00'], ['Partner supplies at $450', -3.75, 'creation 1.25, diversion 5.00']] } },
      { formula: 'Net welfare effect of a bloc = Trade creation − Trade diversion', name: 'Is a trading bloc good for a member?', where: 'If creation is larger, the member gains. If diversion is larger, the member loses.' },
      { p: 'So when is a bloc more likely to help? When tariffs were high before it, because there is more to create. When members already trade a lot with each other and are efficient producers. And when tariffs on outsiders are low, because there is less reason to divert.' },
      { trap: 'Trade diversion is not a fall in total trade. In the example, imports went up. What makes it diversion is that the source moved from a cheaper non-member to a dearer member.' },
      { key: 'A bloc helps when it replaces costly home output with cheaper member imports (creation) and hurts when it replaces cheaper outside imports with dearer member ones (diversion); the net effect can go either way.' }
    ] },

    { id: 'why-integrate', h: 'Why countries integrate, and what holds them back', los: [2], blocks: [
      { p: 'Global trade talks involve well over a hundred countries, and any of them can slow things down. A handful of neighbours can agree faster, on more subjects, and with less political heat at home. That is why regional agreements have multiplied even though free trade with everyone would be the first choice in theory.' },
      { h3: 'Advantages' },
      { list: [
        '**All the usual gains from trade.** Specialisation, scale, variety and competition apply inside the bloc. A firm in a small member country gains a much larger home market.',
        '**More investment and shared know-how.** Outsiders build plants inside the bloc to serve all of it, and technology moves with them.',
        '**Stronger bargaining power.** Members that negotiate as one carry more weight in world trade talks.',
        '**Less risk of conflict.** Countries that depend on each other have more to lose from a dispute. This was a founding aim of European integration after the Second World War.',
        '**Spillovers in growth.** When one member grows, its demand for imports lifts the others.'
      ] },
      { p: 'Each higher level adds its own gain. A customs union removes the need for rules of origin. A common market lets workers go where wages are higher and capital go where returns are higher, so both are used better. An economic union makes rules and policies consistent. A monetary union removes the cost of changing currency and the risk of exchange rate moves between members.' },
      { h3: 'Drawbacks and obstacles' },
      { list: [
        '**Trade diversion,** as you have just calculated.',
        '**Adjustment costs.** The least efficient firms in each member close, and wages in some industries fall. The gains may also be unevenly shared between members.',
        '**Loss of national control.** The deeper the integration, the more a government gives up: first its trade policy, then control over migration and capital, then parts of its economic policy. Voters may object, and differences in culture and history can make this harder.',
        '**Shared trouble.** Spillovers work in bad times as well. A recession or a debt crisis in one member spreads to the others.',
        '**Loss of monetary policy.** Members of a monetary union have one interest rate and one currency between them. A member in recession cannot cut rates or let its currency weaken when its neighbours are booming.'
      ] },
      { eg: 'Sharing a flat saves rent, but you give up choosing the temperature. Sharing a bank account saves fees as well, but now a flatmate’s spending is your problem. Each step brings more benefit and less freedom, and leaving gets harder.' },
      { p: 'The same trade-off explains why most agreements stop at the first level. A free trade area gives much of the gain in goods trade while leaving each government free to run its own policy towards everyone else.' },
      { p: 'It also explains why leaving a deep bloc is costly. When the United Kingdom left the European Union, it regained control of its trade and migration policy, while its firms faced new paperwork and checks on trade with their largest market.' },
      { trap: 'Do not credit a lower level with the benefits of a higher one. A free trade area does not remove currency risk or let workers move freely. If an answer option says that it does, reject it.' },
      { key: 'Countries integrate for bigger markets, investment, bargaining power and peace; the price is adjustment, possible trade diversion and a loss of policy control that grows with each level.' }
    ] },

    { id: 'investors-companies', h: 'What trade policy means for companies and investors', los: [0, 1, 2], blocks: [
      { p: 'You now have the tools to read a headline such as "government announces 20% tariff on imported components" the way an analyst does. The aim is to trace who pays, one step at a time, from the policy to the profit of a particular company.' },
      { table: { caption: 'First reading of a new restriction, by type of company', head: ['Company', 'Likely effect', 'Why'], rows: [
        ['Home producer of the protected good', 'Helped', 'Higher price and higher output'],
        ['Home company that uses the good as an input', 'Hurt', 'Higher costs, and foreign rivals do not face them'],
        ['Importer or retailer of the good', 'Hurt', 'Less volume, thinner margin'],
        ['Foreign exporter of the good', 'Hurt', 'Lower sales, and a lower price if the importer is large'],
        ['Home exporter in another industry', 'At risk', 'The partner may retaliate against it']
      ] } },
      { p: 'The second row is the one people miss. A tariff on parts protects the parts makers and taxes everyone who assembles something from parts. Whether the assembler suffers depends on **pass-through**, the share of the extra cost that it can add to its own price. A firm with a strong brand and few substitutes can pass on most of it. A firm in a crowded market cannot.' },
      { worked: { title: 'Worked example: a tariff on parts at Ferrow Cycles', setup: 'Ferrow assembles bicycles that sell for $500. Each uses an imported frame costing $100. Its other costs are $350, so its operating profit is $50 a bicycle. A 20% tariff is put on imported frames.',
        steps: [
          'Extra cost for each bicycle: `20% × 100 = $20`',
          'Profit if Ferrow absorbs all of it: `50 − 20 = $30`, a fall of `20 ÷ 50 = **40%**`',
          'Profit if it passes on half, raising the price to $510: `510 − 350 − 120 = $40`, a fall of 20%',
          'Operating margin in the second case: `40 ÷ 510 = 7.8%`, down from `50 ÷ 500 = 10%`'
        ],
        answer: 'A tariff that adds only 4% of the selling price to costs can cut profit by 40%. The thinner the margin, the bigger the hit. In practice a higher price would also cost Ferrow some sales, so $40 is the hopeful case.' } },
      { h3: 'How companies respond' },
      { list: [
        '**Change suppliers,** to home producers or to members of the same trading bloc.',
        '**Move production** behind the tariff wall. A foreign firm may build a factory inside the bloc and avoid the tariff altogether. This is foreign direct investment, and economies with large markets attract the most of it.',
        '**Redesign the product** to use fewer taxed parts, or to meet the rules of origin.',
        '**Move upmarket.** Under a quota on numbers, exporters ship their most expensive models.'
      ] },
      { h3: 'The wider market' },
      { p: 'A tariff raises the price level once. It raises measured inflation while the increase works through, but it does not by itself keep prices rising year after year. If imports are a big part of household spending, a broad tariff can still make a central bank’s job harder, since prices rise while spending and output weaken. A tariff also cuts the demand for foreign currency to pay for imports, which, other things equal, tends to strengthen the home currency. This takes away some of the protection and hurts exporters.' },
      { p: 'For blocs, look for the opposite effects. A new agreement helps efficient producers in the bloc and firms with large scale. It hurts protected producers in the member countries and outside suppliers who lose business through trade diversion. In a monetary union, also ask whether one interest rate suits the member you are investing in.' },
      { p: 'Finally, uncertainty has a cost of its own. When firms do not know next year’s tariff, they delay investment, hold more stock and keep spare suppliers. Profits suffer even if the tariff never arrives. The chapter on geopolitics shows how to weigh such risks by likelihood, speed and size.' },
      { trap: 'Protection for an industry is not automatically good news for its shares. Prices may already include it, input costs may rise too, and protection can be withdrawn. In an exam item, answer the effect that the question asks for: producer surplus rises, even if national welfare falls.' },
      { key: 'Trace a trade restriction along the supply chain: protected producers gain, and firms that import, use the good or export to a retaliating partner lose, by an amount that depends on margins and pass-through.' }
    ] }
  ],
  recap: [
    'Comparative advantage, a lower opportunity cost, decides who should make what; a country can gain from trade without an absolute advantage in anything.',
    'Any terms of trade between the two countries’ opportunity costs leave both better off, and the price inside that range decides how the gain is shared.',
    'The Ricardian model explains advantage by technology and labour productivity; the Heckscher-Ohlin model explains it by supplies of labour and capital, and shows that trade shifts income between them.',
    'Trade brings specialisation, scale, variety, competition and ideas; its costs are closures, structural unemployment and inequality, smaller in total but concentrated.',
    'A tariff in a small country raises the home price by the full tariff: consumers lose, producers and the government gain, and the two triangles are a deadweight loss.',
    'A large country’s tariff lowers the world price, so its own welfare could rise, but world welfare always falls and retaliation can wipe out the gain.',
    'A quota has the same price effect as a matching tariff, but the revenue becomes a quota rent for whoever holds the licences.',
    'Under a voluntary export restraint the foreign exporters keep the rent, so it costs the importing country more than a tariff.',
    'An export subsidy raises the home price as well as exports, and lowers national welfare in small and large countries alike.',
    'Motives for restrictions include established industries, infant industries, jobs, security, revenue, unfair trade and retaliation.',
    'The ladder of blocs is free trade area, customs union (common external policy), common market (labour and capital move), economic union (common institutions and policy) and monetary union (one currency).',
    'A bloc raises a member’s welfare if trade creation is larger than trade diversion.',
    'Companies that use a taxed import lose by an amount that depends on their margins and on how much cost they can pass on.'
  ],
  formulas: [
    ['Terms of trade index', '(Export price index ÷ Import price index) × 100'],
    ['Change in surplus (straight-line curves)', 'Price change × (Q_1 + Q_2) ÷ 2'],
    ['Tariff revenue', 'Tariff per unit × Imports after the tariff'],
    ['Deadweight loss of a tariff (small country)', '½ × Tariff per unit × (Increase in home output + Fall in home consumption)'],
    ['Quota rent', '(Home price − World price) × Quota quantity'],
    ['Home price with an export subsidy (small country)', 'World price + Export subsidy per unit'],
    ['Net welfare effect of a bloc', 'Trade creation − Trade diversion']
  ],
  glossary: [
    ['Autarky', 'A state in which a country does not trade and consumes only what it produces.'],
    ['Terms of trade', 'The price of a country’s exports relative to the price of its imports.'],
    ['Absolute advantage', 'The ability to produce a good with fewer resources than another country.'],
    ['Comparative advantage', 'The ability to produce a good at a lower opportunity cost than another country.'],
    ['Opportunity cost', 'What is given up to produce or do something, measured by the best alternative.'],
    ['Consumer surplus', 'The value that buyers place on what they buy, above what they pay for it.'],
    ['Producer surplus', 'What sellers receive for what they sell, above the least they would have accepted.'],
    ['National welfare', 'Consumer surplus plus producer surplus plus the government’s net revenue.'],
    ['Small country', 'In trade theory, a country that cannot affect the world price of a good.'],
    ['Large country', 'In trade theory, a country whose purchases or sales are big enough to move the world price.'],
    ['Tariff', 'A tax on imports, either a fixed sum per unit or a percentage of value.'],
    ['Deadweight loss', 'Surplus that a policy destroys and that nobody receives.'],
    ['Import quota', 'A limit on the quantity of a good that may be imported.'],
    ['Quota rent', 'The profit from buying at the world price and selling at the higher home price under a quota.'],
    ['Voluntary export restraint', 'A limit that an exporting country places on its own exports to a particular country, usually under pressure.'],
    ['Export subsidy', 'A government payment to a firm for each unit it exports.'],
    ['Countervailing duty', 'A tariff that offsets a foreign government’s subsidy.'],
    ['Dumping', 'Selling abroad below the home market price or below cost.'],
    ['Infant industry', 'A new industry that is said to need protection until it can compete.'],
    ['Free trade area', 'A group of countries with no trade barriers among them, each with its own policy towards outsiders.'],
    ['Customs union', 'A free trade area with a common trade policy towards non-members.'],
    ['Common market', 'A customs union in which labour and capital also move freely.'],
    ['Rules of origin', 'Tests that decide whether a product was made inside a bloc and can cross its borders duty-free.'],
    ['Trade creation', 'Higher-cost home output replaced by lower-cost imports from a bloc member.'],
    ['Trade diversion', 'Lower-cost imports from a non-member replaced by higher-cost imports from a member.']
  ],
  checks: [
    ['1.10/1.05*100', '104.76'], ['110/105', '1.0476'],
    ['12/6', '2'], ['2/8', '0.25'], ['8/6', '1.33'],
    ['(100*6)-(50*6+75*2)', '150'], ['150*8', '1,200'], ['50*12', '600'], ['600-200', '400'], ['600-200-300', '100'],
    ['(460+140)/(0.6+0.4)', '600'], ['460-0.4*600', '220'], ['0.6*600-140', '220'], ['460-0.4*400-(0.6*400-140)', '200'],
    ['(0.5*(1150-400)*300-0.5*(1150-600)*220)/1000', '52.0'], ['(0.5*(600-140/0.6)*220-0.5*(400-140/0.6)*100)/1000', '32.0'], ['0.5*200*200/1000', '20.0'],
    ['460-0.4*500', '260'], ['0.6*500-140', '160'],
    ['(0.5*750*300-0.5*650*260)/1000', '28.0'], ['(0.5*(500-140/0.6)*160-0.5*(400-140/0.6)*100)/1000', '13.0'], ['100*(260-160)/1000', '10.0'],
    ['-0.5*100*(200-100)/1000', '−5.0'], ['0.5*100*60/1000', '3.0'], ['0.5*100*40/1000', '2.0'],
    ['460-0.4*470', '272'], ['0.6*470-140', '142'], ['(0.5*750*300-0.5*680*272)/1000', '20.02'], ['(0.5*(470-140/0.6)*142-0.5*(400-140/0.6)*100)/1000', '8.47'], ['0.1*130', '13.00'],
    ['-20.02+8.47+13', '1.45'], ['0.03*130', '3.90'], ['0.5*0.07*70', '2.45'], ['0.03*(200+130)/2', '4.95'], ['-0.5*0.1*70', '−3.50'],
    ['(460+40)/1', '500'], ['-28+13', '−15.0'], ['510-0.4*500-160', '150'], ['(510+40)/1', '550'], ['0.6*550-140', '190'], ['510-0.4*550-100', '190'],
    ['200-0.4*250', '100'], ['0.8*250+40', '240'], ['0.05*(120+100)/2', '5.5'], ['0.05*(200+240)/2', '11.0'], ['0.05*140', '7.0'], ['-0.5*0.05*(20+40)', '−1.5'], ['5.5+7', '12.5'],
    ['60000/100', '600'], ['28e6/600', '46,667'], ['5e6/600', '8,333'],
    ['(200-120)/200*100', '40'], ['0.45*200', '90'], ['0.2*50', '10'], ['0.04*50', '2'],
    ['460-0.4*450-(0.6*450-140)', '150'], ['0.05*(260+280)/2', '13.50'], ['0.05*(160+130)/2', '7.25'], ['13.5-7.25-10', '−3.75'], ['0.5*0.05*50', '1.25'], ['0.05*100', '5.00'],
    ['460-0.4*410', '296'], ['0.6*410-140', '106'], ['0.5*0.09*90', '4.05'], ['0.09*(260+296)/2-0.09*(160+106)/2-10', '3.05'],
    ['20/50*100', '40'], ['510-350-120', '40'], ['40/510*100', '7.8'], ['20/500*100', '4']
  ]
});
