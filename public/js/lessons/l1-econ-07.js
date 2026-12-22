/* Level I Economics, Learning Module 7: Capital Flows and the FX Market.
   Original teaching text written for this site. */
LESSON('r1-econ-07', {
  minutes: 95,
  why: 'Every time a company buys from abroad or an investor buys a foreign share, one currency has to be swapped for another. This chapter explains the market where that happens: who trades, what they trade and how to read a price. It then follows the exchange rate out into the economy: how governments choose to manage it, what it does to exports, imports and capital flows, and why some countries put limits on money crossing the border. The next chapter does the heavier arithmetic of cross rates and forward rates, and it relies on the quoting rules you learn here.',
  before: ['r1-econ-04', 'r1-econ-06'],
  outcomes: [
    'Describe the foreign exchange market: what it is for, how big it is, what is traded and who the participants are',
    'Distinguish between nominal and real exchange rates, and calculate and interpret a real exchange rate and its change',
    'Read a currency quote and calculate and interpret the percentage change in one currency relative to another',
    'Describe the exchange rate regimes, from having no separate currency to an independent float, and what makes a regime credible',
    'Explain the effects of exchange rates on a country’s international trade, using the elasticities and absorption approaches',
    'Explain how exchange rates, the trade balance and capital flows are tied together',
    'Describe the common objectives of the capital restrictions governments impose, the forms they take and their effects'
  ],
  sections: [
    { id: 'what-fx-does', h: 'What the foreign exchange market is for', los: [0], blocks: [
      { p: 'If you have ever changed money before a holiday, you have used the foreign exchange market. You handed over one kind of money, received another, and the rate on the board told you how much you would get. The **foreign exchange market** (FX market) is the worldwide network in which currencies are swapped for one another. The airport counter is its smallest corner.' },
      { def: ['Exchange rate', 'The price of one currency stated in units of another. If one euro costs 1.08 US dollars, then 1.08 dollars per euro is the exchange rate.'] },
      { p: 'There is no single building or exchange where currencies trade. Most deals are **over the counter** (OTC), which means they are agreed directly between two parties, usually over electronic systems, not on a central exchange. Trading follows the sun from Asia to Europe to the Americas, so the market is open around the clock on working days.' },
      { h3: 'The jobs the market does' },
      { list: [
        '**It makes trade in goods and services possible.** A shop in Ohio pays its Italian supplier in euros. Someone must turn the shop’s dollars into euros first.',
        '**It makes cross-border investing possible.** An Indian pension fund that wants Japanese shares needs yen before it can buy them, and must turn yen back into rupees one day.',
        '**It lets people shed currency risk.** A business that will pay or receive foreign money later can fix the exchange rate today. This is **hedging**: taking a position that offsets a risk you already have.',
        '**It lets people take currency risk on purpose.** A fund that believes the yen will rise can buy yen. This is **speculation**: taking on a risk in the hope of a profit.'
      ] },
      { eg: 'Picture a wheat farmer and a baker agreeing today on next month’s flour price. Neither is gambling: both are removing a worry. Now picture a third person who buys flour contracts only because they expect the price to rise. The first two are hedging, the third is speculating, and all three can use the same contract.' },
      { p: 'In real life the line between hedging and speculating is blurred. A treasurer who hedges 60% of next year’s euro bills, because they think the euro might fall, is hedging most of the risk and taking a view with the rest. A portfolio manager does the same when leaving part of a foreign bond holding unhedged.' },
      { p: 'Meet the firm we will follow. **Kestrel Cycles** is an invented bicycle maker in the United States. It buys frames from a supplier in the euro area and pays in euros. Every exchange rate in its story is made up. Later we also visit **Avria**, an invented country whose currency, the avro, has the code AVR.' },
      { trap: 'Trade in goods is the easiest reason to picture, but it is not the biggest source of FX trading. Most currency trading comes from financial activity: investing, funding, hedging and position-taking by banks, funds and other financial firms.' },
      { key: 'The FX market lets people trade abroad, invest abroad, hedge currency risk and take currency risk; financial flows, not trade in goods, make up most of its volume.' }
    ] },

    { id: 'instruments', h: 'What is traded: spot, forwards, swaps and options', los: [0], blocks: [
      { p: 'The simplest deal is one done for delivery straight away. A **spot transaction** is an exchange of currencies at today’s rate, and that rate is the **spot rate**. "Straight away" needs a small footnote: for most currency pairs the money actually moves two business days after the deal is struck, written T + 2. A few pairs, such as the US dollar against the Canadian dollar, settle in one.' },
      { def: ['Forward contract', 'An agreement made today to exchange a fixed amount of two currencies on a stated future date at a rate fixed today, called the forward rate. Any delivery later than the normal spot date counts as a forward.'] },
      { p: 'A forward is a private deal, so its size and date can be anything the two sides agree. **Currency futures** do a similar job but are standardised contracts traded on an exchange, with a clearing house in the middle and daily settlement of gains and losses. You will meet both properly in Derivatives.' },
      { worked: { title: 'Worked example: Kestrel Cycles fixes its euro bill', setup: 'Kestrel must pay its supplier 2,000,000 euros in three months. Today one euro costs 1.0800 dollars on the spot market. A bank offers a three-month forward at 1.0850 dollars per euro. Compare hedging with waiting.',
        steps: [
          'Hedged cost, known today: `2,000,000 × 1.0850 = **$2,170,000**`',
          'Unhedged, if the euro rises to 1.1500 in three months: `2,000,000 × 1.1500 = $2,300,000`',
          'Unhedged, if the euro falls to 1.0200: `2,000,000 × 1.0200 = $2,040,000`',
          'Gap between the two unhedged outcomes: `2,300,000 − 2,040,000 = $260,000`'
        ],
        answer: 'The forward swaps an uncertain bill, somewhere around $2.04 million to $2.30 million, for a certain one of $2.17 million. Kestrel gives up the chance of a cheaper euro in return for never having to pay for a dearer one.' } },
      { trap: 'A hedge is not judged by whether it "made money". If the euro falls to 1.0200, Kestrel pays more with the forward than without it, but the hedge still did its job: it made the cost certain.' },
      { h3: 'FX swaps: the biggest slice of the market' },
      { p: 'An **FX swap** is two deals done together: a spot exchange now and a forward exchange back in the opposite direction later. You sell euros for dollars today and agree today to buy the same euros back in a month. In effect each side borrows one currency and lends the other for a while.' },
      { p: 'One big use is **rolling a hedge**, which means moving a forward on to a later date. When a forward comes due but the need for it has been pushed back, an FX swap closes the old position and opens the new one in a single step.' },
      { worked: { title: 'Worked example: rolling the hedge with an FX swap', setup: 'Three months have passed. The supplier is a month late, so Kestrel’s forward matures before it needs the euros. The spot rate is now 1.1000 dollars per euro and the one-month forward is 1.1018. Kestrel uses an FX swap to move the hedge back a month.',
        steps: [
          'The old forward settles: Kestrel receives 2,000,000 euros and pays `2,000,000 × 1.0850 = $2,170,000`',
          'First leg of the swap: sell those euros at spot and receive `2,000,000 × 1.1000 = $2,200,000`',
          'Second leg, agreed at the same moment: buy 2,000,000 euros one month forward for `2,000,000 × 1.1018 = $2,203,600`',
          'Total cost of the euros: `2,170,000 − 2,200,000 + 2,203,600 = **$2,173,600**`',
          'Per euro: `2,173,600 ÷ 2,000,000 = **1.0868**`'
        ],
        answer: 'Even though the euro has climbed to 1.10, Kestrel still pays close to its original 1.0850. The extra 0.0018 per euro is the cost of holding the hedge for one more month.' } },
      { h3: 'Two more instruments' },
      { list: [
        '**Currency options.** The buyer pays a fee, called the premium, for the right but not the duty to exchange currencies at a set rate. It protects against a bad move while keeping the benefit of a good one.',
        '**Currency swaps.** Two parties exchange streams of interest payments, and usually the loan amounts too, in two currencies over several years. They are used to turn long-term borrowing in one currency into borrowing in another.'
      ] },
      { trap: 'An FX swap and a currency swap are different things. An FX swap is one spot leg and one forward leg, usually short-dated, with no interest payments in between. A currency swap runs for years and exchanges interest payments along the way.' },
      { key: 'Spot is exchange now, a forward is exchange later at a rate fixed now, and an FX swap is a spot deal joined to an opposite forward deal, often used to roll a hedge.' }
    ] },

    { id: 'size-and-participants', h: 'How big the market is and who trades in it', los: [0], blocks: [
      { p: 'By value traded, foreign exchange is the largest financial market in the world. Every three years central banks count it together, in a survey run by the Bank for International Settlements (BIS). In April 2025 the average was about $9.6 trillion a day. At that pace the market handles in about a week more than the whole world’s exports of goods and services in a year.' },
      { fig: { type: 'bars', title: 'What makes up FX turnover: share of daily trading by instrument, April 2025', unit: '%', items: [['FX swaps', 42], ['Spot', 31], ['Outright forwards', 19], ['Options', 7], ['Currency swaps', 2]], note: 'Source: BIS Triennial Survey 2025. Shares are rounded, so they add to slightly more than 100.' } },
      { p: 'Three facts from the survey are worth keeping, as rough pictures and not as numbers to memorise. FX swaps are the largest instrument, ahead of spot. The US dollar is on one side of nearly nine deals in ten. And trading clusters in a few cities, with London the largest centre by a wide margin, followed by the United States, Singapore and Hong Kong.' },
      { p: 'The market also has a shape: banks that make prices on one side, everyone who asks for prices on the other. The two groups are called the **sell side** and the **buy side**.' },
      { def: ['Sell side and buy side', 'The sell side is the dealing banks that quote prices, sell currency products and stand ready to trade. The buy side is their customers, who come to the banks to trade. Both sides buy and sell currencies; the names describe who provides the service.'] },
      { p: 'On the **sell side**, a small group of very large global banks handles a big share of all trading. They have the technology, the capital and the client flow to quote tight prices in any size. Smaller regional banks mostly pass their clients’ orders on to these large dealers, but can be strong in their home currency.' },
      { table: { caption: 'The buy side: who comes to the dealers and why', head: ['Participant', 'Who they are', 'Typical reason to trade'], rows: [
        ['Corporate accounts', 'Companies that buy, sell or invest abroad, such as Kestrel Cycles', 'Paying suppliers, bringing profits home, hedging both'],
        ['Real money accounts', 'Pension funds, insurers, mutual funds and other managers that use little or no borrowing', 'Buying foreign assets, hedging them'],
        ['Leveraged accounts', 'Hedge funds, proprietary trading firms and others that trade with borrowed money', 'Seeking profit from currency moves, often with frequent trading'],
        ['Retail accounts', 'Individuals, from tourists to people trading from home', 'Travel, remittances, speculation'],
        ['Governments', 'Ministries and agencies with bills abroad: embassies, defence purchases, foreign debt', 'Making payments, servicing debt'],
        ['Central banks', 'The managers of a nation’s money and foreign currency reserves', 'Influencing the exchange rate, managing reserves'],
        ['Sovereign wealth funds', 'State-owned investment funds, often built from oil income or trade surpluses', 'Investing national savings abroad']
      ] } },
      { p: '**Foreign exchange reserves** are the stock of foreign currency assets a central bank holds, mostly in dollars and euros. When a central bank buys or sells its own currency to move the exchange rate, this is **intervention**. Central banks are usually small next to the whole market, but they can move prices because they act for policy reasons, not profit, and other traders pay attention to the signal.' },
      { eg: 'Think of a wholesale fruit market. A few big wholesalers (the sell side) always have a price for apples. Supermarkets, restaurants and market stalls (the buy side) arrive with their own needs. The wholesalers also trade with each other all day to balance their stock. FX dealing banks do the same with currencies, and that inter-dealer trading is close to half of the total.' },
      { trap: 'The label "real money" does not mean that other traders use pretend money. It means the account invests its own funds and is restricted in how much it can borrow or use derivatives. Pension funds and insurers are real money; hedge funds are leveraged accounts.' },
      { tip: 'Exam questions often describe a participant and ask for its type. Ask two things: does it quote prices to others (sell side) or ask for them (buy side)? And if it is a fund, does it borrow heavily (leveraged) or not (real money)?' },
      { key: 'FX is the largest market in the world by turnover, FX swaps are its largest instrument, and it links a sell side of price-making banks with a varied buy side: corporates, real money, leveraged, retail, governments, central banks and sovereign funds.' }
    ] },

    { id: 'reading-quotes', h: 'Reading a currency quote', los: [2], blocks: [
      { p: 'An exchange rate is a price, and every price has two parts: the thing being priced and the money it is priced in. "Three dollars per coffee" prices the coffee in dollars. In a currency quote the thing being priced is also a kind of money. That is the only reason these quotes confuse people.' },
      { def: ['Price currency and base currency', 'In the quote A/B, B is the **base currency**: the thing being priced, always one unit of it. A is the **price currency**: the money in which the price is stated. A/B = 1.25 means that one unit of B costs 1.25 units of A.'] },
      { p: 'Read the slash as the word "per". USD/EUR = 1.0800 says "1.0800 US dollars per euro". So one euro is the item on the shelf and 1.0800 dollars is its price tag. The three-letter codes are standard: USD is the US dollar, EUR the euro, GBP the British pound, JPY the Japanese yen, CHF the Swiss franc, INR the Indian rupee.' },
      { trap: 'Many trading screens and news reports write pairs the other way round: "EURUSD 1.08" or "EUR/USD 1.08" there means 1.08 dollars per euro, with the base first. The CFA curriculum puts the price currency first, A/B, meaning A per one B. On the exam always read it that way.' },
      { h3: 'Direct and indirect quotes' },
      { p: 'Now add the viewpoint of a home country. A **direct quote** states the price of one unit of foreign currency in home money, so the home currency is the price currency. An **indirect quote** states how much foreign currency one unit of home money buys, so the home currency is the base currency. We write direct quotes as domestic per foreign, d/f, and indirect quotes as f/d.' },
      { table: { caption: 'The same rate, two viewpoints', head: ['Quote', 'In words', 'For someone in the US', 'For someone in the euro area'], rows: [
        ['USD/EUR = 1.0800', '1.0800 dollars per euro', 'Direct: home money per one unit of foreign', 'Indirect'],
        ['EUR/USD = 0.9259', '0.9259 euros per dollar', 'Indirect: foreign money per one unit of home', 'Direct']
      ] } },
      { p: 'One quote is always the other turned upside down. If a euro costs 1.0800 dollars, then a dollar buys one euro divided by 1.0800.' },
      { formula: 'S_(d/f) = 1 ÷ S_(f/d)', name: 'Turning a direct quote into an indirect one', vars: [['S_(d/f)', 'direct quote: units of domestic currency per one unit of foreign'], ['S_(f/d)', 'indirect quote: units of foreign currency per one unit of domestic']] },
      { worked: { title: 'Worked example: turning a quote over', setup: 'USD/EUR is 1.0800. Find EUR/USD and check it with a purchase of 50,000 euros.',
        steps: [
          'Invert the quote: `1 ÷ 1.0800 = **0.9259**` euros per dollar',
          'Cost of 50,000 euros from the first quote: `50,000 × 1.0800 = $54,000`',
          'Check from the unrounded second quote: 54,000 dollars buys `54,000 ÷ 1.0800 = 50,000` euros'
        ],
        answer: 'Multiply by the quote to go from the base currency to the price currency; divide by it to go back.' } },
      { tip: 'To decide whether to multiply or divide, treat the codes like fractions. EUR × USD/EUR leaves USD, because the EUR on top cancels the EUR below. If the codes do not cancel to what you want, turn the quote over.' },
      { p: '"Direct" and "indirect" depend on who is looking. "Price currency" and "base currency" do not: they depend only on which code is on top. When a question gives you no home country, only the second pair of words has any meaning.' },
      { key: 'A/B is the number of units of A per one unit of B: B is the base currency being priced, A is the price currency, and a direct quote has home money on top.' }
    ] },

    { id: 'percentage-change', h: 'Appreciation and depreciation in percentages', los: [2], blocks: [
      { p: 'If a loaf goes from 2.00 to 2.20, bread has gone up by 10%. Currency quotes work the same way. When the number in A/B rises, one unit of B costs more A, so the base currency B has **appreciated** (gained value) and the price currency A has **depreciated** (lost value). When the number falls, the roles swap.' },
      { def: ['Appreciation and depreciation', 'A currency appreciates when one unit of it buys more of the other currency, and depreciates when it buys less. When a government changes an official fixed rate, the words revaluation (up) and devaluation (down) are used instead.'] },
      { formula: 'Change in base currency = S_1 ÷ S_0 − 1; Change in price currency = S_0 ÷ S_1 − 1', name: 'Percentage change in each currency', vars: [['S_0', 'the A/B quote at the start'], ['S_1', 'the A/B quote at the end']], where: 'The quote is a price of the base currency, so the base uses it as it stands. The price currency’s own price is the inverted quote, which is why the two rates trade places.' },
      { p: 'Where does the second formula come from? The price of one unit of A is `1 ÷ S`. Its change is the new price over the old one, less 1: `(1 ÷ S_1) ÷ (1 ÷ S_0) − 1`. Dividing by a fraction is the same as multiplying by it upside down, so this becomes `S_0 ÷ S_1 − 1`.' },
      { worked: { title: 'Worked example: one move, two percentages', setup: 'USD/EUR falls from 1.2000 to 1.0800. By what percentage has each currency changed against the other?',
        steps: [
          'The number fell, so the base currency, the euro, depreciated and the dollar appreciated',
          'Euro (base currency): `1.0800 ÷ 1.2000 − 1 = 0.90 − 1 = **−10.00%**`',
          'Dollar (price currency): `1.2000 ÷ 1.0800 − 1 = 1.1111 − 1 = **+11.11%**`',
          'Check the dollar by inverting first: one dollar bought `1 ÷ 1.2000 = 0.8333` euros and now buys `1 ÷ 1.0800 = 0.9259`; and `0.9259 ÷ 0.8333 − 1` is again about 11.11%'
        ],
        answer: 'The euro lost 10.00% against the dollar, and the dollar gained 11.11% against the euro. Both statements describe the same event.' } },
      { h3: 'Why the two numbers are not mirror images' },
      { p: 'The two percentages have different starting points. Think of a shop price cut by half, from 100 to 50. To get back to 100 it must double, a rise of 100%. The fall was measured from 100 and the rise from 50. In the same way, a currency’s loss is always a smaller percentage than the other currency’s matching gain.' },
      { table: { caption: 'If the base currency loses this much, the price currency gains this much', head: ['Base currency falls by', 'New quote if it started at 1.0000', 'Price currency rises by'], rows: [
        ['1%', '0.9900', '1.01%'],
        ['5%', '0.9500', '5.26%'],
        ['10%', '0.9000', '11.11%'],
        ['20%', '0.8000', '25.00%'],
        ['50%', '0.5000', '100.00%']
      ] } },
      { trap: 'The wrong answer to expect is the same number with the sign changed. If the euro fell 10%, "the dollar rose 10%" will be sitting among the choices. It is not true. Invert, then take the percentage.' },
      { h3: 'Working backwards from a percentage to a rate' },
      { p: 'A harder version gives you the percentage and asks for the new quote. The key step is to notice whether the currency that moved is on top or underneath.' },
      { worked: { title: 'Worked example: the avro falls 20%', setup: 'Avria’s currency starts at AVR/USD = 8.00 (8 avros per dollar). The avro then depreciates by 20% against the dollar. What is the new quote?',
        steps: [
          'The avro is the price currency, so its own value is the inverted quote: `1 ÷ 8.00 = 0.1250` dollars per avro',
          'Take 20% off that: `0.1250 × (1 − 0.20) = 0.1000` dollars per avro',
          'Turn it back over: `1 ÷ 0.1000 = **10.00**` avros per dollar',
          'Shortcut: `8.00 ÷ (1 − 0.20) = 10.00`',
          'Seen from the other side, the dollar rose by `10.00 ÷ 8.00 − 1 = 25.00%`'
        ],
        answer: 'The new quote is 10.00, not 9.60. Multiplying 8.00 by 1.20 answers a different question: it is what happens when the dollar rises 20%.' } },
      { tip: 'Before you press a key, finish this sentence: "The question asks about the ___, which is the ___ currency." Base: new over old. Price: old over new.' },
      { key: 'Base currency change is `S_1 ÷ S_0 − 1`, price currency change is `S_0 ÷ S_1 − 1`, and the two are never equal and opposite.' }
    ] },

    { id: 'real-exchange-rate', h: 'Nominal and real exchange rates', los: [1], blocks: [
      { p: 'Suppose your pay rises 5% and so does the price of everything you buy. Your pay has gone up on paper, but you can afford no more than before. Economists say your nominal pay rose and your real pay did not. Exchange rates have the same two versions.' },
      { def: ['Nominal exchange rate', 'The rate you see quoted: how many units of one currency buy one unit of another. It says nothing about what those units will buy.'] },
      { def: ['Real exchange rate', 'The nominal rate adjusted for the price levels of the two countries. It measures what a basket of foreign goods costs in terms of baskets of domestic goods.'] },
      { p: 'The real rate answers the question a shopper or an exporter cares about: are foreign goods cheap or dear compared with goods at home? To answer it you need three things: the price abroad, the exchange rate that turns it into home money, and the price at home.' },
      { formula: 'Real exchange rate_(d/f) = S_(d/f) × P_f ÷ P_d', name: 'Real exchange rate', vars: [['S_(d/f)', 'nominal spot rate, domestic currency per one unit of foreign'], ['P_f', 'foreign price level, in foreign currency'], ['P_d', 'domestic price level, in domestic currency']], where: '`S_(d/f) × P_f` is the foreign price turned into home money. Dividing by `P_d` compares it with the price at home.' },
      { worked: { title: 'Worked example: comparing two bicycles', setup: 'You live in Avria. The rate is AVR/USD = 8.00. A standard bicycle costs 500 dollars in the United States and 5,000 avros in Avria. Find the real exchange rate measured in bicycles.',
        steps: [
          'Turn the US price into avros: `8.00 × 500 = 4,000` avros',
          'Compare it with the home price: `4,000 ÷ 5,000 = **0.80**`'
        ],
        answer: 'One American bicycle costs the same as 0.80 of an Avrian bicycle. American goods are cheap for Avrians at this exchange rate, and Avrian goods look dear to Americans.' } },
      { p: 'In practice nobody uses one bicycle. Analysts use **price indexes** such as the consumer price index (CPI), which track the cost of a wide basket. An index has no natural unit; it is set to 100 in a base year. So the level of a real rate built from indexes means little by itself. Its change over time is what carries the message.' },
      { h3: 'Which way is up?' },
      { p: 'With home money on top, a rise in the real rate d/f means that foreign goods have become dearer compared with home goods. That is a **real depreciation** of the home currency. It hurts home shoppers who buy imports and helps home exporters, who are now more competitive.' },
      { table: { caption: 'What raises the real exchange rate d/f, making foreign goods dearer for residents', head: ['Change', 'Effect on the real rate d/f', 'Why'], rows: [
        ['Nominal rate `S_(d/f)` rises', 'Up', 'Each unit of foreign money costs more home money'],
        ['Foreign prices `P_f` rise', 'Up', 'Foreign goods cost more in their own currency'],
        ['Home prices `P_d` rise', 'Down', 'Home goods get dearer, so foreign ones look cheaper']
      ] } },
      { eg: 'A family from Avria plans a US holiday. The trip gets dearer for them if the dollar climbs, or if US hotels put their prices up. If only Avrian prices and wages rise while the exchange rate stands still, the holiday takes a smaller bite out of their income.' },
      { trap: 'Match the fraction to the quote. With d/f as the quote, the foreign price level goes on top: `P_f ÷ P_d`. If you put the home price level on top, the effect of inflation comes out backwards. A memory aid: the price level multiplies the currency it belongs to, so the foreign price sits with the foreign currency, the one being priced.' },
      { key: 'The nominal rate says how much money you get; the real rate, `S_(d/f) × P_f ÷ P_d`, says how much foreign goods cost compared with home goods.' }
    ] },

    { id: 'real-changes', h: 'How the real exchange rate changes', los: [1, 2], blocks: [
      { p: 'Exam questions rarely ask for a level. They give you a change in the spot rate and two inflation rates, and ask what happened to purchasing power. Because the real rate is a product and a quotient, its change is found by multiplying and dividing growth factors. A growth factor is 1 plus the percentage change.' },
      { formula: '1 + Change in real rate = (1 + ΔS) × (1 + π_f) ÷ (1 + π_d)', name: 'Change in the real exchange rate, exact', vars: [['ΔS', 'percentage change in the nominal rate `S_(d/f)`'], ['π_f', 'foreign inflation over the period'], ['π_d', 'domestic inflation over the period']] },
      { p: 'For small changes there is a shortcut that needs no calculator: products become sums and quotients become differences.' },
      { formula: 'Change in real rate ≈ ΔS + π_f − π_d', name: 'Change in the real exchange rate, approximate', vars: [['ΔS', 'percentage change in the nominal rate `S_(d/f)`'], ['π_f, π_d', 'foreign and domestic inflation']] },
      { worked: { title: 'Worked example: the avro slides while prices rise', setup: 'Over a year AVR/USD goes from 8.00 to 8.80. Inflation is 7% in Avria (home) and 2% in the United States (foreign). By how much has the real rate changed for Avrians?',
        steps: [
          'Change in the nominal rate: `8.80 ÷ 8.00 − 1 = 10%`',
          'Exact: `1.10 × 1.02 ÷ 1.07 = 1.0486`',
          'Change in the real rate: `1.0486 − 1 = **4.86%**`',
          'Shortcut: `10% + 2% − 7% = 5%`, close enough to pick the right choice'
        ],
        answer: 'US goods became about 4.86% dearer for Avrians compared with Avrian goods. The dollar rose 10%, but about half of that only made up for Avria’s faster inflation. The avro depreciated in real terms too, by much less than in nominal terms.' } },
      { h3: 'A fixed nominal rate can hide a moving real rate' },
      { p: 'This is the most useful idea in the section, and it returns when we look at why pegs fail. Suppose Avria holds its currency at exactly 8.00 per dollar while its prices rise faster than American ones. The board at the bureau de change never moves, yet Avrian goods steadily become dearer to the world.' },
      { worked: { title: 'Worked example: three quiet years at 8.00', setup: 'AVR/USD stays at 8.00. Avrian inflation is 7% a year and US inflation is 2% a year. What happens to the real rate d/f, in one year and over three?',
        steps: [
          'One year: `1.00 × 1.02 ÷ 1.07 = 0.9533`, a change of `**−4.67%**`',
          'Three years: `(1.02 ÷ 1.07)^3 = 0.8663`, a change of `**−13.37%**`'
        ],
        answer: 'After three years US goods are 13.37% cheaper compared with Avrian goods. That is a real appreciation of the avro with no nominal move at all. Avrian exporters lose sales and imports flood in.' } },
      { fig: { type: 'line', title: 'A flat nominal rate and a sliding real rate (start = 100)', x: 'Years since the start', y: 'Index of AVR per USD', yMin: 80, series: [{ name: 'Nominal rate', pts: [[0, 100], [1, 100], [2, 100], [3, 100]] }, { name: 'Real rate', pts: [[0, 100], [1, 95.33], [2, 90.87], [3, 86.63]] }], note: 'Avrian inflation of 7% against US inflation of 2%. A falling real rate means US goods get cheaper for Avrians and Avrian goods get dearer for Americans.' } },
      { p: 'What nominal move would have kept the real rate still? The rate has to rise by just enough to offset the inflation gap: `1.07 ÷ 1.02 − 1 = 4.90%`, which takes 8.00 to `8.00 × 1.07 ÷ 1.02 = 8.39`. The idea that exchange rates tend to move to offset inflation gaps is called **purchasing power parity** (PPP). It is a weak guide over months and a better one over many years, so real exchange rates wander a long way in the meantime.' },
      { eg: 'Investors care too. If an American holds Avrian bonds that pay 9% and the avro loses 9% of its value against the dollar, the extra interest is gone. What the investor can buy at home depends on the return, the exchange rate and home inflation together, not on the coupon.' },
      { trap: 'Read which country is home. In a question about "purchasing power of residents", a rise in the real d/f rate is bad for residents’ power to buy foreign goods. If the quote is given as f/d, turn it over first or every sign flips.' },
      { key: 'The real rate d/f changes by roughly the nominal change plus foreign inflation less domestic inflation, so a pegged currency with high home inflation is appreciating in real terms.' }
    ] },

    { id: 'trilemma', h: 'Choosing a regime: why no country can have everything', los: [3], blocks: [
      { p: 'Some governments let the market set the value of their currency. Others promise a fixed price and spend heavily to defend it. The set of rules a country follows is its **exchange rate regime**. Before listing the regimes, it helps to see what a country would like and why it cannot have it all.' },
      { p: 'A perfect system would have three features. The exchange rate would be fixed for good, so that trade and investment carried no currency risk. Money would move freely across borders for any purpose. And each country could set its own interest rates to suit its own economy.' },
      { def: ['The impossible trinity (or trilemma)', 'A country can have at most two of these three at the same time: a fixed exchange rate, free movement of capital, and an independent monetary policy.'] },
      { p: 'Here is the reason. Say Avria fixes the avro to the dollar and lets capital move freely. Its economy is weak, so its central bank cuts its interest rate to 2% while US rates are 4%.' },
      { p: 'Investors move their money into dollars, where it earns more at the same fixed exchange rate. They all sell avros. To hold the peg the central bank must buy those avros, using up its dollar reserves. It buys until the reserves run out or until it gives up and lifts its rate back to 4%. Its monetary policy was never its own.' },
      { table: { caption: 'Pick two: what each choice gives up', head: ['The country keeps', 'It gives up', 'Typical arrangement'], rows: [
        ['Fixed rate and free capital', 'Independent monetary policy', 'Currency board, or membership of a currency union'],
        ['Free capital and independent policy', 'Fixed exchange rate', 'Floating currency, as in the US, the UK or Japan'],
        ['Fixed rate and independent policy', 'Free capital movement', 'A peg protected by capital controls']
      ] } },
      { eg: 'It is like three friends sharing two seats on a motorbike. Any two can ride. You can choose which one stays behind, and you can change your mind later, but you cannot seat all three.' },
      { h3: 'A very short history of the choices' },
      { list: [
        '**The gold standard, from the late 1800s to 1914.** Major currencies were fixed to gold and so to each other. A country losing gold saw its money supply shrink. Rates were fixed and capital was free, so there was little room for monetary policy.',
        '**Bretton Woods, 1944 to the early 1970s.** Currencies were fixed to the dollar, the dollar was convertible to gold for governments, and rates could be adjusted when an economy was badly out of line. Capital controls were common. The system broke down as the US stopped converting dollars into gold in 1971.',
        '**Since 1973.** The major currencies float against each other. Many European countries first limited moves among themselves and then, from 1999, adopted a shared currency, the euro. Smaller economies use the whole range of regimes.'
      ] },
      { trap: 'If a question says a country has a fixed exchange rate and no capital controls, the thing it has lost is control over its interest rates. Do not pick "fiscal policy": government spending and tax are not one of the three corners.' },
      { key: 'Fixed exchange rate, free capital, independent monetary policy: a country may choose any two, and its regime is mostly a choice of which one to give up.' }
    ] },

    { id: 'regimes', h: 'The exchange rate regimes, from no currency to a free float', los: [3], blocks: [
      { p: 'Regimes sit on a scale. At one end a country gives up having a currency at all. At the other it leaves the price to the market. Each step along the way gives the central bank more freedom at home and gives everyone else less certainty about the exchange rate.' },
      { fig: { type: 'flow', title: 'The scale of regimes: from most fixed to most flexible', steps: [['No separate money', 'Dollarisation or a currency union'], ['Currency board', 'Fixed by law and fully backed by reserves'], ['Fixed parity', 'A peg with a very narrow band'], ['Target zone', 'A peg with a wider band'], ['Crawling peg or band', 'A peg that moves in steps'], ['Managed float', 'No target, but the central bank steps in'], ['Independent float', 'The market sets the rate']] } },
      { h3: 'No separate legal tender' },
      { p: 'In **dollarisation** a country uses another country’s currency as its own. Ecuador, El Salvador and Panama use the US dollar. The country imports the other’s price stability along with its money, but it has no monetary policy and no exchange rate of its own. It also loses **seigniorage**, the profit a central bank makes by issuing money that costs almost nothing to produce, because that profit goes to the country that issues the currency.' },
      { p: 'A **monetary union** is a group of countries that share one currency and one central bank. The euro area is the leading case. Each member has a voice in the shared policy, and shares in the seigniorage, but cannot set interest rates or devalue for itself.' },
      { trap: 'Dollarisation does not make a country’s interest rates equal to US rates. It removes the risk of devaluation, but lenders still charge for the risk that this particular government or borrower does not repay.' },
      { h3: 'Currency board' },
      { def: ['Currency board system', 'A legal promise to exchange home currency for a named foreign currency at a fixed rate, with the monetary base fully backed by foreign reserves. New home money can be issued only when foreign reserves come in.'] },
      { p: 'The **monetary base** is the notes and coins in circulation plus the banks’ deposits at the central bank. Under a strict board every unit of it has matching foreign assets behind it. Hong Kong has run such a link to the US dollar since 1983, and it lets the rate move only in a small range around 7.80.' },
      { p: 'Unlike a dollarised country, a currency board keeps its own notes and earns interest on the reserves behind them. Its weakness is that it can do little to rescue banks in a crisis, because it cannot create money freely.' },
      { h3: 'Fixed parity, target zone and crawling pegs' },
      { list: [
        '**Fixed parity (a conventional peg).** The government announces a rate against one currency or a basket and keeps the market within about 1% either side. There is no legal promise and no rule about full backing, so the central bank has some freedom, and can change the parity. Saudi Arabia’s long-standing link to the US dollar is an example.',
        '**Target zone.** The same idea with a wider band, around 2% either side or a little more. The extra room gives policy makers a bit more discretion and makes it harder for speculators to know where the bank will act.',
        '**Passive crawling peg.** The parity is adjusted in small, frequent steps to keep pace with the country’s inflation gap, so the real exchange rate stays about level. In our example Avria would move from 8.00 to 8.39 over the year.',
        '**Active crawling peg.** The path of small steps is announced in advance. The aim is to pull down expected inflation: if people know that the currency will slip only 3%, they have less reason to raise prices by 7%.',
        '**Fixed parity with crawling bands.** The country starts with a peg and lets the band around it widen over time. It is a common way to leave a peg without a shock.'
      ] },
      { h3: 'Managed float and independent float' },
      { p: 'In a **managed float** the central bank announces no target, but it buys or sells its currency from time to time to smooth swings or lean against a trend. Critics call it a dirty float when a country uses it to keep its currency cheap.' },
      { p: 'In an **independent float** the market sets the rate, and any intervention is rare and meant to calm trading, not to fix a level. The central bank then uses its interest rate for goals at home and can act as **lender of last resort**, supplying cash to sound banks in a panic.' },
      { table: { caption: 'The regimes side by side', head: ['Regime', 'How the rate is set', 'Monetary freedom', 'Main strength', 'Main weakness'], rows: [
        ['Dollarisation', 'No own currency', 'None', 'Borrowed credibility', 'No own policy, seigniorage lost'],
        ['Monetary union', 'Shared currency', 'Shared', 'No currency risk among members', 'One policy for differing economies'],
        ['Currency board', 'Fixed by law, fully backed', 'Almost none', 'Hard to break, keeps seigniorage', 'Cannot freely rescue banks'],
        ['Fixed parity', 'Peg, about ±1%', 'Very little', 'Certainty for trade', 'Can be attacked'],
        ['Target zone', 'Peg, about ±2% or more', 'Little', 'Some flexibility', 'Can be attacked'],
        ['Crawling peg', 'Peg moved in small steps', 'Some', 'Avoids large real misalignment', 'Can build in inflation'],
        ['Managed float', 'Market plus intervention', 'Considerable', 'Can smooth shocks', 'Aims are unclear to others'],
        ['Independent float', 'Market', 'Full', 'Own policy, rate absorbs shocks', 'Exchange rate risk for users']
      ] } },
      { tip: 'For identification questions look for the key phrase. "Legal commitment" and "fully backed" mean a currency board. "Uses the currency of another country" is dollarisation. "Announced in advance" with small steps is an active crawl. "Adjusted for inflation" is a passive crawl. "No target, but intervenes" is a managed float.' },
      { p: 'What a country says and what it does can differ. A government may call its currency a float and still intervene every week. Analysts therefore look at behaviour, and separate the declared regime (de jure) from the actual one (de facto).' },
      { key: 'From dollarisation and currency unions, through boards, pegs, zones and crawls, to managed and free floats, each step adds monetary freedom and takes away certainty about the rate.' }
    ] },

    { id: 'credibility', h: 'What makes a fixed rate credible, and how pegs break', los: [3], blocks: [
      { p: 'A fixed exchange rate is a promise. If everyone believes it, nobody bothers to test it and it is cheap to keep. If people doubt it, they rush to sell, and the rush itself can break it. So the real question about a peg is not where it is set but whether it is believed.' },
      { eg: 'A bank that everyone trusts rarely sees a queue at the door. A bank that people doubt may face a queue that empties the vault, even if the doubts began as a rumour. A peg with thin reserves is like that second bank.' },
      { h3: 'What supports the promise' },
      { list: [
        '**Large reserves.** The central bank needs foreign currency to buy back its own money at the promised rate.',
        '**A legal commitment.** A rate set in law, as with a currency board, is harder to abandon than one announced at a press conference.',
        '**Policies that fit the peg.** Home inflation must stay close to that of the anchor country, or the real rate drifts, as we saw with Avria.',
        '**Sound public finances and banks.** If defending the peg needs high interest rates, a government with large debts or weak banks may not be able to bear them for long.',
        '**Willingness to pay the cost.** Markets watch unemployment and elections. A defence that causes a deep recession is less likely to last.'
      ] },
      { h3: 'How a defence works' },
      { fig: { type: 'flow', title: 'Defending a peg when investors sell the currency', steps: [['Investors sell avros', 'They fear a devaluation'], ['The central bank buys avros', 'It pays with dollars from reserves'], ['Avros leave circulation', 'The money supply shrinks'], ['Interest rates rise', 'Avros become more attractive to hold'], ['Selling stops, or reserves run low', 'The peg holds or breaks']] } },
      { worked: { title: 'Worked example: an outflow under a currency board', setup: 'Suppose Avria runs a currency board at 8.00 avros per dollar. Its reserves are 12 billion dollars and its monetary base is 96 billion avros. Investors then exchange avros for 1.5 billion dollars. What happens?',
        steps: [
          'Backing at the start: `12 × 8.00 = 96` billion avros, exactly 100% of the base',
          'Avros handed in: `1.5 × 8.00 = 12` billion',
          'New reserves: `12 − 1.5 = 10.5` billion dollars; new base: `96 − 12 = 84` billion avros',
          'New backing: `10.5 × 8.00 = 84` billion, still 100%',
          'Change in the monetary base: `84 ÷ 96 − 1 = **−12.5%**`'
        ],
        answer: 'The board can always pay, which is why it is hard to break. The price is a 12.5% squeeze on the monetary base, which pushes interest rates up and slows the economy just as confidence is weak.' } },
      { p: 'Compare a conventional peg with 12 billion dollars of reserves behind a base of 240 billion avros. The reserves cover only `96 ÷ 240 = 40%` of it. If holders of more than 40% of the base want dollars, the promise fails. Everyone can do that sum, so everyone has a reason to be first in the queue. This is the logic of a **speculative attack**.' },
      { trap: 'A central bank may **sterilise** its intervention: after buying its own currency it buys home bonds, which puts the money back into circulation. That stops interest rates from rising, but it also removes the force that would have ended the selling, so reserves keep draining.' },
      { h3: 'Reading doubt in interest rates' },
      { p: 'Doubt has a price that you can observe. If the peg were fully believed and the credit risk were the same, avro and dollar interest rates would match. When avro deposits pay 9% and dollar deposits pay 4%, the 5-point gap is the market asking to be paid for the chance of a devaluation. Roughly, 5 points a year is fair pay for a one in four chance of losing 20%, because `0.25 × 20% = 5%`.' },
      { p: 'Pegs that look calm can end in a day. In September 1992 heavy selling forced the British pound out of Europe’s exchange rate mechanism, although the government raised interest rates sharply and spent large reserves on its defence. In January 2015 the Swiss central bank ended its cap on the franc against the euro without warning. There the pressure ran the other way, since the franc was too strong, and it jumped within minutes.' },
      { trap: 'The two directions are not equally hard to defend. To stop a currency from falling, a central bank must spend foreign reserves, and these run out. To stop it from rising, it sells its own currency, which it can create without limit. That second kind of defence ends when the side effects, such as swollen reserves and too much money at home, become unwelcome.' },
      { key: 'A peg is as strong as the belief in it: full reserve backing, a legal commitment and matching inflation support it, while thin reserves, a drifting real rate and wide interest gaps warn that it may break.' }
    ] },

    { id: 'trade-and-capital', h: 'The trade balance and capital flows are two sides of one account', los: [4, 5], blocks: [
      { p: 'If you spend more this month than you earn, the difference has to come from somewhere: savings you run down or money you borrow. A country is the same. When it buys more from abroad than it sells, foreigners must be lending to it or buying its assets to cover the gap.' },
      { def: ['Trade balance', 'Exports minus imports, `X − M`. Positive is a trade surplus, negative is a trade deficit. In this chapter we treat it as the whole **current account**, leaving out income from foreign investments and transfers such as remittances.'] },
      { def: ['Capital flows', 'Money crossing borders to buy or sell assets: shares, bonds, loans, factories, property. A net inflow means foreigners are buying more of a country’s assets than its residents are buying abroad. The accounts call this the financial account (older texts, the capital account).'] },
      { p: 'A trade deficit must be matched by a net capital inflow of the same size, and a surplus by a net outflow. This is not a theory. It is bookkeeping: when Avria buys more goods than it sells, the sellers abroad end up holding avros or claims on Avria, and holding a claim on a country is a capital flow.' },
      { h3: 'Tying the trade balance to saving' },
      { p: 'Start from the two ways of describing a nation’s income, which you met earlier in Economics. Output `Y` is bought by households (consumption `C`), firms (investment `I`), government (`G`) and foreigners (net exports `X − M`). The same income is used by the people who earn it for consumption, private saving `S` and taxes `T`.' },
      { worked: { title: 'Deriving the balance equation line by line', setup: 'Set the two descriptions of income equal to each other and solve for the trade balance.',
        steps: [
          'Income as spending: `Y = C + I + G + (X − M)`',
          'Income as uses: `Y = C + S + T`',
          'They are the same income: `C + S + T = C + I + G + (X − M)`',
          'Take `C` off both sides: `S + T = I + G + (X − M)`',
          'Move `I` and `G` across: `X − M = (S − I) + (T − G)`'
        ],
        answer: 'The trade balance equals private saving less investment plus the government’s budget balance. A country that saves less than it invests, public and private sectors together, runs a deficit.' } },
      { formula: 'X − M = (S − I) + (T − G)', name: 'The trade balance, saving and the budget', vars: [['X − M', 'exports minus imports, the trade balance'], ['S − I', 'private saving minus private investment'], ['T − G', 'taxes minus government spending, the budget balance']], where: 'A negative total is matched by a net capital inflow of the same amount.' },
      { worked: { title: 'Worked example: Avria’s national accounts', setup: 'In billions of avros: output 1,000, consumption 620, investment 230, government spending 200, taxes 190, exports 260, imports 310. Check the identity and find the capital flow.',
        steps: [
          'Trade balance directly: `260 − 310 = **−50**`',
          'Check the spending side: `620 + 230 + 200 − 50 = 1,000`, which matches output',
          'Private saving: `S = Y − C − T = 1,000 − 620 − 190 = 190`',
          'Private gap: `S − I = 190 − 230 = −40`',
          'Budget balance: `T − G = 190 − 200 = −10`',
          'Sum of the gaps: `−40 + (−10) = −50`, the same as the trade balance'
        ],
        answer: 'Avria runs a trade deficit of 50 billion avros and must attract a net capital inflow of 50 billion to pay for it. Four fifths of the gap comes from the private sector and one fifth from the government.' } },
      { p: 'The identity gives a powerful test for any claim about trade. A policy, a tariff or a currency move can shrink the deficit only if it also raises private saving, lowers investment or improves the budget. If none of those changes, the deficit cannot change either.' },
      { h3: 'Who leads: trade or capital?' },
      { p: 'Trade changes slowly, because contracts, habits and factories change slowly. Money moves in seconds. So in the short and medium term it is mostly **capital flows that drive exchange rates**, and trade adjusts to them. When investors want more of a country’s assets than before, its currency rises, sometimes far enough to push the trade balance into deficit. The deficit is then the other side of the inflow, not a sign that traders have moved first.' },
      { p: 'Look at the reverse. Suppose lenders decide that they will supply only 30 billion to Avria next year instead of 50 billion. The deficit has to shrink to 30 billion, whether anyone likes it or not. The avro falls, interest rates rise and asset prices drop until imports are lower, investment is lower or saving is higher. Large and sudden versions of this are called **sudden stops**.' },
      { p: 'The regime decides what does the adjusting. Under a float, the currency takes most of the blow. Under a peg with free capital the currency cannot move, so interest rates, incomes and jobs take it instead. That is the true cost of fixing: the shock is still there, and something else has to absorb it.' },
      { p: 'Expected asset returns, then, sit at the centre of the story. Higher real interest rates, stronger growth prospects or lower risk attract capital and tend to lift a currency today. Because investors can move so much so fast, even flows that have not happened yet matter: a mere change in what they plan to do shifts the price.' },
      { trap: 'Do not read a trade deficit as automatic bad news, or say that a deficit country "has capital leaving". By the identity the opposite is true: a deficit country has a net capital inflow, and a surplus country is a net lender to the world.' },
      { key: '`X − M = (S − I) + (T − G)`: a deficit is a shortage of national saving, matched by a capital inflow of equal size, and capital flows are the main short-run driver of the exchange rate.' }
    ] },

    { id: 'elasticities', h: 'Will a weaker currency fix a deficit? The elasticities approach', los: [4], blocks: [
      { p: 'The common story goes: the currency falls, our exports look cheap, imports look dear, so the deficit shrinks. That is only half of it. A weaker currency also means that every imported item costs more home money. Whether the total import bill goes up or down depends on how much people cut back.' },
      { eg: 'If the price of petrol rises 10% and you drive just as much, your petrol bill goes up 10%. If the price of a cinema ticket rises 10% and you go half as often, your cinema bill falls. The price change is the same; what differs is how you respond.' },
      { def: ['Price elasticity of demand', 'The percentage fall in the quantity demanded for each 1% rise in price. We use positive numbers here: 0.65 means that a 10% price rise cuts the quantity by 6.5%. Above 1 is called elastic, below 1 inelastic.'] },
      { p: 'Let us build the result. Suppose the home currency depreciates so that foreign currency costs 1% more. Assume, as this approach does, that exporters on each side leave prices unchanged in their own currency. Two things then happen in home money.' },
      { list: [
        '**Export revenue rises by `ε_X` percent.** Foreigners see our goods 1% cheaper and buy `ε_X` percent more. The home price has not changed, so revenue rises by the same percentage.',
        '**The import bill changes by `1 − ε_M` percent.** Each imported item costs 1% more, and we buy `ε_M` percent fewer. The bill rises when `ε_M` is below 1 and falls when it is above 1.'
      ] },
      { p: 'The trade balance improves if the extra export revenue is larger than the rise in the import bill. Each effect counts in proportion to how large exports and imports are in the country’s total trade. This gives the **generalised Marshall-Lerner condition**.' },
      { formula: 'ω_X × ε_X + ω_M × (ε_M − 1) > 0', name: 'Marshall-Lerner condition, general form', vars: [['ω_X', 'exports as a share of total trade, `X ÷ (X + M)`'], ['ω_M', 'imports as a share of total trade, `M ÷ (X + M)`; the two shares add to 1'], ['ε_X', 'price elasticity of foreign demand for our exports'], ['ε_M', 'price elasticity of our demand for imports']], where: 'If the left side is positive, a depreciation of the home currency moves the trade balance towards surplus.' },
      { p: 'When trade starts in balance, exports and imports are equal and both shares are one half. Multiply the condition by 2 and it becomes `ε_X + ε_M − 1 > 0`. This is the short version most people remember.' },
      { formula: 'ε_X + ε_M > 1', name: 'Marshall-Lerner condition when trade is balanced', vars: [['ε_X + ε_M', 'the two price elasticities added together']] },
      { worked: { title: 'Worked example: does a cheaper avro help Avria?', setup: 'Avria exports 260 and imports 310 (billions of avros). The elasticities are `ε_X = 0.75` and `ε_M = 0.65`. The avro weakens so that foreign currency costs 10% more (the avro itself has lost 9.09%). Test the condition, then check it by brute force.',
        steps: [
          'Total trade: `260 + 310 = 570`',
          'Shares: `ω_X = 260 ÷ 570 = 0.456` and `ω_M = 310 ÷ 570 = 0.544`',
          'Export part: `0.456 × 0.75 = 0.342`',
          'Import part: `0.544 × (0.65 − 1) = −0.190`',
          'Sum: `0.342 − 0.190 = **0.152**`, which is above zero, so the balance improves',
          'Check, exports: quantity up 7.5%, so revenue is `260 × 1.075 = 279.5`',
          'Check, imports: price up 10% and quantity down 6.5%, so the bill is `310 × 1.10 × 0.935 = 318.8`',
          'New balance: `279.5 − 318.8 = **−39.3**`, compared with −50 before'
        ],
        answer: 'The deficit shrinks by about 10.7 billion avros. Look at how: the import bill went up, not down, but exports rose by more.' } },
      { trap: 'With a deficit, "the elasticities add up to more than 1" is not quite enough, because imports carry the bigger weight. Take `ε_X = 0.40` and `ε_M = 0.62` for Avria. They sum to 1.02, yet `0.456 × 0.40 + 0.544 × (0.62 − 1) = −0.024`, so a small depreciation makes the deficit worse. Use the general form whenever exports and imports are given and differ.' },
      { h3: 'What makes demand elastic' },
      { p: 'The more a country’s trade is in goods with elastic demand, the better a depreciation works. It is most likely to disappoint a country that sells raw materials and imports fuel and food.' },
      { table: { caption: 'Which goods respond to price?', head: ['More elastic demand', 'Less elastic demand'], rows: [
        ['Luxuries and treats: foreign holidays, designer goods', 'Necessities: fuel, basic food, medicine'],
        ['Goods with close substitutes made elsewhere', 'Specialised goods with few rivals'],
        ['Goods sold in highly competitive markets', 'Goods sold by one or a few dominant makers'],
        ['Goods that take a large part of the buyer’s budget', 'Goods that are a tiny part of the budget'],
        ['Long run: buyers have time to switch', 'Short run: contracts and habits are fixed']
      ] } },
      { tip: 'If a question lists four products and asks which country’s balance benefits most from a weaker currency, choose the one trading in luxuries with many substitutes on both sides, and avoid the one importing oil or medicine.' },
      { key: 'A depreciation improves the trade balance only if demand responds enough: `ω_X × ε_X + ω_M × (ε_M − 1) > 0`, which is `ε_X + ε_M > 1` when trade starts in balance.' }
    ] },

    { id: 'j-curve', h: 'The J-curve: worse before better', los: [4], blocks: [
      { p: 'Elasticities are not fixed. In the first weeks after a currency falls almost nothing changes in the quantities. Ships are at sea, orders are signed, and firms have not yet looked for new suppliers. But the price of imports in home money jumps at once. So the trade balance usually gets worse before it gets better.' },
      { def: ['J-curve', 'The path of the trade balance after a depreciation when demand is slow to respond: first a dip, then a recovery to a better level than at the start. Drawn against time it looks like a letter J.'] },
      { p: 'We can draw it with Avria’s own numbers. Keep the 10% rise in the price of foreign currency and let both elasticities grow as buyers find time to adjust. Each line of the table repeats the calculation from the last section.' },
      { table: { caption: 'Avria after foreign currency becomes 10% dearer (billions of avros, annual rate)', head: ['Quarters since', '`ε_X`', '`ε_M`', 'Exports', 'Imports', 'Trade balance'], rows: [
        ['0 (before)', 'n/a', 'n/a', '260.0', '310.0', '−50.0'],
        ['1', '0.05', '0.05', '261.3', '339.3', '−78.0'],
        ['2', '0.15', '0.10', '263.9', '337.6', '−73.7'],
        ['4', '0.40', '0.30', '270.4', '330.8', '−60.4'],
        ['6', '0.75', '0.65', '279.5', '318.8', '−39.3'],
        ['8', '1.00', '0.90', '286.0', '310.3', '−24.3']
      ] } },
      { worked: { title: 'Worked example: the first quarter', setup: 'In quarter 1 both elasticities are only 0.05. Show where the −78.0 comes from.',
        steps: [
          'Exports: quantity rises by `10% × 0.05 = 0.5%`, so revenue is `260 × 1.005 = 261.3`',
          'Imports: price up 10%, quantity down 0.5%, so the bill is `310 × 1.10 × 0.995 = 339.3`',
          'Balance: `261.3 − 339.3 = **−78.0**`'
        ],
        answer: 'The deficit leaps from 50 to 78 billion avros because Avria is paying more for nearly the same basket of imports.' } },
      { fig: { type: 'line', title: 'The J-curve for Avria after a depreciation', x: 'Quarters since the depreciation', y: 'Trade balance (billions of avros)', yMin: -100, series: [{ name: 'Trade balance', pts: [[0, -50], [1, -78], [2, -73.7], [4, -60.4], [6, -39.3], [8, -24.3]] }], marks: [{ x: 0, y: -50, label: 'Starting deficit' }, { x: 1, y: -78, label: 'Prices move first', below: true }, { x: 6, y: -39.3, label: 'Now better than at the start' }], note: 'The left side dips because import prices rise at once; the right side climbs as quantities respond.' } },
      { p: 'Somewhere between quarters 4 and 6 the line crosses back above its starting point. That is about when the Marshall-Lerner condition begins to hold. The J-curve and Marshall-Lerner are therefore one idea seen at different times: the condition fails in the short run and holds in the long run.' },
      { eg: 'Suppose your gym raises its fee. This month you pay more, because you are signed up. By next year you may have found a cheaper gym or taken up running. Your bill makes a small J of its own.' },
      { trap: 'The dip of the J does not mean that the policy has failed, and it is not caused by falling exports. Exports in our table rise from the first quarter. The dip comes from the higher home-currency cost of imports already ordered.' },
      { key: 'After a depreciation the trade balance first worsens, because prices move before quantities, and later improves as elasticities grow: the J-curve.' }
    ] },

    { id: 'absorption', h: 'The absorption approach: is there room in the economy?', los: [4, 5], blocks: [
      { p: 'The elasticities approach looks at prices in the markets for exports and imports. It forgets to ask who will make the extra exports. If every worker and factory is already busy, cheaper prices cannot produce more bicycles. The **absorption approach** looks at the whole economy: what it makes and what it uses.' },
      { def: ['Absorption', 'A country’s total spending on goods and services, wherever they are made: `A = C + I + G`. It is what the country uses, or absorbs.'] },
      { formula: 'X − M = Y − A', name: 'The absorption view of the trade balance', vars: [['Y', 'national output, or income'], ['A', 'absorption, `C + I + G`']], where: 'It is `Y = C + I + G + (X − M)` with the spending terms moved to the left.' },
      { p: 'A deficit means that a country is using more than it makes. For Avria, `A = 620 + 230 + 200 = 1,050` against output of 1,000, so `X − M = 1,000 − 1,050 = −50`. To improve the balance a depreciation must either raise output faster than spending, or lower spending. There is no third way.' },
      { h3: 'Case 1: spare capacity' },
      { p: 'If there are idle workers and machines, a cheaper currency switches demand towards home-made goods, both abroad and at home, and firms can meet it. Output rises. People then spend part of the extra income, so absorption rises too, but if they save part of it the trade balance gets better.' },
      { worked: { title: 'Worked example: extra output, part of it spent', setup: 'A depreciation raises Avria’s output by 40 billion avros. For each extra avro of income, spending rises by 0.70. What happens to the trade balance?',
        steps: [
          'New output: `1,000 + 40 = 1,040`',
          'Rise in absorption: `0.70 × 40 = 28`, so new absorption is `1,050 + 28 = 1,078`',
          'New trade balance: `1,040 − 1,078 = **−38**`',
          'Improvement: `−38 − (−50) = 12`, which is the 0.30 of each new avro that was saved: `0.30 × 40 = 12`'
        ],
        answer: 'The deficit falls from 50 to 38 billion avros. The improvement is the part of the extra income that people did not spend.' } },
      { h3: 'Case 2: full employment' },
      { p: 'If the economy is already at full capacity, output cannot rise. Extra demand only pushes up prices. The higher prices cancel the competitive gain from the weaker currency, which means that the real exchange rate drifts back to where it began. The balance improves only if spending falls, which means that saving must rise.' },
      { p: 'Spending may fall a little by itself. A weaker currency raises the price level, and higher prices shrink the buying power of the money and bonds people hold. This is the **wealth effect**, and people may save more to rebuild what they lost. But once wealth is rebuilt, saving slips back, so the effect tends to be temporary. Lasting improvement needs a policy that lowers absorption, such as higher taxes, less government spending or tighter money.' },
      { table: { caption: 'Two ways to look at the same depreciation', head: ['', 'Elasticities approach', 'Absorption approach'], rows: [
        ['Focus', 'Prices and quantities of exports and imports', 'Total output and total spending'],
        ['Type of view', 'Microeconomic: one market at a time', 'Macroeconomic: the whole economy'],
        ['Balance improves if', '`ω_X × ε_X + ω_M × (ε_M − 1) > 0`', 'Output rises more than spending, or spending falls'],
        ['What it leaves out', 'Capacity limits and income effects', 'How strongly particular goods respond to price']
      ] } },
      { eg: 'A bakery that wants to earn more from outside customers has two options. If its ovens stand idle in the afternoon, it can bake more. If they are full all day, the only way to sell more bread is for the baker’s own family to eat less of it.' },
      { p: 'This links back to the saving identity. `Y − A` and `(S − I) + (T − G)` are the same number. The absorption approach is the saving equation asking a sharper question: when the currency falls, who is going to save more?' },
      { trap: 'If the question says the economy is "at full employment" or "at capacity", a depreciation alone will mostly cause inflation. The balance improves only if domestic spending falls. If it says "excess capacity", output can rise and the balance can improve without any cut in spending.' },
      { key: 'Because `X − M = Y − A`, a depreciation helps only if it raises output relative to spending: easy with idle capacity, and at full employment possible only through lower spending and higher saving.' }
    ] },

    { id: 'capital-restrictions', h: 'Capital restrictions: why governments limit cross-border money', los: [6], blocks: [
      { p: 'In principle, free movement of capital does good. Savings flow to where they earn the most, countries can borrow to invest ahead of their income, and investors can spread their risk. Yet many governments put a gate on the border, and some that opened it later closed it in a crisis. These gates are **capital restrictions**, also called capital controls.' },
      { def: ['Capital restrictions', 'Rules that limit or tax the freedom of residents to buy foreign assets or of foreigners to buy domestic assets, or that limit the conversion of currency for those purposes.'] },
      { h3: 'What governments are trying to achieve' },
      { list: [
        '**Keep control of strategic industries.** Foreign ownership may be limited or banned in defence, telecoms, energy, banking or media.',
        '**Keep domestic control of the economy and its assets.** Some rules protect local owners in general, for example limits on foreigners buying farmland or housing.',
        '**Protect a fixed exchange rate and hold on to reserves.** If residents cannot freely move money out, a peg is cheaper to defend.',
        '**Keep monetary policy free under a peg.** This is the third pair in the impossible trinity: by giving up free capital, the country can set its own interest rates and still fix its currency.',
        '**Keep domestic interest rates low.** If savers cannot send their money abroad for a better return, banks and the government can borrow from them cheaply.',
        '**Reduce the swings from hot money.** Short-term inflows can push up a currency and asset prices, then rush out and leave a crisis behind. Limits aim to calm both the flood and the drought.',
        '**Protect the financial system.** Banks and firms that borrow in foreign currency are badly hurt when their own currency falls. Limits on such borrowing reduce the danger.'
      ] },
      { eg: 'Think of a small lake with a canal gate. An open gate brings in fresh water and boats. But if a storm can fill the lake in an hour and drain it in the next, the villagers may fit a gate that opens only part of the way. It protects them, and it also slows the useful boats.' },
      { h3: 'The forms restrictions take' },
      { table: { caption: 'Types of capital restriction', head: ['Type', 'How it works', 'Examples'], rows: [
        ['Price controls', 'Make the transaction cost more', 'Taxes on returns to foreign investment, taxes on buying foreign currency, compulsory interest-free deposits'],
        ['Quantity controls', 'Limit the amount', 'Ceilings on foreign ownership or foreign borrowing, yearly limits on how much residents may send abroad'],
        ['Outright bans', 'Forbid it', 'No foreign ownership in named industries, no transfers abroad without approval']
      ] } },
      { p: 'Restrictions also differ by direction. Limits on **inflows** are usually placed in good times, to cool a boom and keep the currency from rising too far. Limits on **outflows** usually appear in or after a crisis, to stop money from fleeing. The choice matters: limits on outflows lock in investors who came when the door was open.' },
      { worked: { title: 'Worked example: a deposit rule that hurts only quick money', setup: 'Avria requires foreign investors to leave 30% of any inflow in a deposit paying no interest for one full year, however short their stay. An investor borrows 100 abroad at 5% a year and lends in Avria at 9% a year. Ignore compounding and exchange rate moves. Compare a three-month stay with a one-year stay.',
        steps: [
          'With no rule, one year earns `100 × (9% − 5%) = 4.00`',
          'With the rule, only 70 earns interest. Over one year: `70 × 9% = 6.30`',
          'Cost of funding 100 for one year: `100 × 5% = 5.00`, so the profit is `6.30 − 5.00 = **1.30**`',
          'Three-month stay, interest earned: `70 × 9% × 0.25 = 1.575`',
          'Funding 100 for three months: `100 × 5% × 0.25 = 1.25`. The 30 stays locked up for nine more months: `30 × 5% × 0.75 = 1.125`',
          'Three-month profit: `1.575 − 1.25 − 1.125 = **−0.80**`'
        ],
        answer: 'Per 100 invested, the year-long investor still makes 1.30 and the three-month visitor loses 0.80. The rule bans nothing. It uses price to push away short stays and leaves room for patient money. Chile used a rule of this kind in the 1990s.' } },
      { h3: 'Do they work?' },
      { p: 'Judging the results is hard, because restrictions are normally imposed along with other policies and at unusual times. The evidence points to a mixed picture. Controls on inflows seem better at changing the mix, towards longer-term money, than at reducing the total. Controls on outflows can buy time in a crisis but work less well the longer they last, as people find ways round them.' },
      { list: [
        '**Benefits claimed.** Room for an independent interest rate under a peg, less hot money, time to repair banks, and control over sensitive industries.',
        '**Direct costs.** Officials must check and enforce the rules, and honest firms must fill in the forms. Loopholes close and open, so rules tend to spread.',
        '**Hidden costs.** Less competition and less foreign know-how at home, dearer funding for local firms, and savers stuck with poor returns.',
        '**Lasting damage to reputation.** Investors who were once locked in will ask for a higher return next time, or stay away.',
        '**Delay.** Controls can shelter a government from the need to fix its budget, its banks or an overvalued peg.'
      ] },
      { p: 'Real cases show the range. Malaysia restricted outflows in 1998 during the Asian crisis. Brazil taxed some portfolio inflows around 2010, when its currency was rising fast. Iceland limited outflows after its banks failed in 2008 and took years to lift the rules. In each case the aim was one from the list above, not a general dislike of foreign money.' },
      { trap: 'Restrictions on capital are not the same as restrictions on trade. A tariff or quota on steel belongs to trade policy, covered in the previous chapter. A limit on foreigners buying shares in the steel company is a capital restriction.' },
      { tip: 'If the choices include "to raise export revenue" or "to increase the efficiency of domestic industry", be suspicious. The common objectives are about control, stability, the exchange rate, interest rates and strategic industries. Loss of efficiency is a cost of restrictions, not a goal.' },
      { key: 'Governments restrict capital to protect strategic industries, defend a fixed rate, keep interest rates low and independent, and calm volatile flows, using taxes, limits or bans, and they pay for it in efficiency and reputation.' }
    ] }
  ],
  recap: [
    'The FX market exists for trade, cross-border investing, hedging and speculation; financial flows are most of its volume.',
    'Spot is exchange now, a forward fixes a rate for later, and an FX swap (a spot leg plus an opposite forward leg) is the most traded instrument.',
    'The sell side is the dealing banks that quote prices; the buy side is corporates, real money, leveraged and retail accounts, governments, central banks and sovereign wealth funds.',
    'A/B means units of A per one unit of B: B is the base currency and A is the price currency; a direct quote has home money on top.',
    'The base currency changes by `S_1 ÷ S_0 − 1` and the price currency by `S_0 ÷ S_1 − 1`; they are never equal and opposite.',
    'The real exchange rate is `S_(d/f) × P_f ÷ P_d`, and it changes by about the nominal change plus foreign inflation less domestic inflation.',
    'A country can have only two of a fixed exchange rate, free capital movement and an independent monetary policy.',
    'Regimes run from dollarisation and monetary union through currency boards, fixed parities, target zones and crawling pegs to managed and independent floats.',
    'A currency board is backed by law and by full reserves; a conventional peg is only a promise, and it can be attacked when reserves are thin or the real rate has drifted.',
    '`X − M = (S − I) + (T − G)`: a trade deficit is a shortage of national saving matched by an equal net capital inflow.',
    'A depreciation improves the trade balance if `ω_X × ε_X + ω_M × (ε_M − 1) > 0`, which is `ε_X + ε_M > 1` when trade starts in balance.',
    'The J-curve shows the balance getting worse first, because prices move before quantities, and then better.',
    'By the absorption approach `X − M = Y − A`, so at full employment a depreciation works only if spending falls.',
    'Capital restrictions aim at strategic control, a stable currency, low and independent interest rates and calmer flows; they work through taxes, limits or bans and carry efficiency and reputation costs.'
  ],
  formulas: [
    ['Direct and indirect quotes', 'S_(d/f) = 1 ÷ S_(f/d)'],
    ['Change in the base currency', 'S_1 ÷ S_0 − 1'],
    ['Change in the price currency', 'S_0 ÷ S_1 − 1'],
    ['Real exchange rate', 'Real exchange rate_(d/f) = S_(d/f) × P_f ÷ P_d'],
    ['Change in the real rate, exact', '(1 + ΔS) × (1 + π_f) ÷ (1 + π_d) − 1'],
    ['Change in the real rate, approximate', 'ΔS + π_f − π_d'],
    ['Trade balance and saving', 'X − M = (S − I) + (T − G)'],
    ['Marshall-Lerner, general form', 'ω_X × ε_X + ω_M × (ε_M − 1) > 0'],
    ['Marshall-Lerner, balanced trade', 'ε_X + ε_M > 1'],
    ['Absorption approach', 'X − M = Y − A; A = C + I + G']
  ],
  glossary: [
    ['Spot rate', 'The exchange rate for a deal done now, with the money usually moving two business days later.'],
    ['Forward contract', 'A private agreement to exchange currencies on a later date at a rate fixed today.'],
    ['FX swap', 'A spot exchange combined with an opposite forward exchange, often used to roll a hedge.'],
    ['Hedging', 'Taking a position that offsets a risk you already have.'],
    ['Sell side', 'The dealing banks that quote prices and provide currency services.'],
    ['Buy side', 'The customers of the dealing banks, from companies to central banks.'],
    ['Real money account', 'A fund that invests its own money with little or no borrowing, such as a pension fund or insurer.'],
    ['Base currency', 'The currency being priced in a quote; in A/B it is B.'],
    ['Price currency', 'The currency in which the price is stated; in A/B it is A.'],
    ['Direct quote', 'A quote with the home currency as the price currency: home money per one unit of foreign.'],
    ['Appreciation', 'A rise in the value of a currency against another in the market.'],
    ['Devaluation', 'An official cut in the fixed value of a currency.'],
    ['Real exchange rate', 'The nominal rate adjusted for relative price levels; the cost of foreign goods in terms of home goods.'],
    ['Purchasing power parity', 'The idea that exchange rates move over time to offset differences in inflation.'],
    ['Impossible trinity', 'The rule that a country cannot combine a fixed rate, free capital flows and an independent monetary policy.'],
    ['Dollarisation', 'Using another country’s currency as the official money.'],
    ['Seigniorage', 'The profit from issuing money that costs little to produce.'],
    ['Currency board', 'A legally fixed exchange rate with the monetary base fully backed by foreign reserves.'],
    ['Crawling peg', 'A peg that is moved in small, frequent steps, either to match inflation or along an announced path.'],
    ['Managed float', 'A regime with no announced target in which the central bank sometimes intervenes.'],
    ['Marshall-Lerner condition', 'The requirement on trade elasticities for a depreciation to improve the trade balance.'],
    ['J-curve', 'The pattern in which the trade balance worsens and then improves after a depreciation.'],
    ['Absorption', 'Total domestic spending: consumption, investment and government spending.'],
    ['Capital restrictions', 'Taxes, limits or bans on cross-border investment or on converting currency for it.'],
    ['Sudden stop', 'An abrupt end to capital inflows that forces a country to shrink its deficit quickly.']
  ],
  checks: [
    ['2e6*1.085', '2,170,000'], ['2e6*1.15', '2,300,000'], ['2e6*1.02', '2,040,000'], ['2e6*(1.15-1.02)', '260,000'],
    ['2e6*1.1', '2,200,000'], ['2e6*1.1018', '2,203,600'], ['2e6*(1.085-1.1+1.1018)', '2,173,600'], ['1.085+(1.1018-1.1)', '1.0868'], ['1.1018-1.1', '0.0018'],
    ['1/1.08', '0.9259'], ['50000*1.08', '54,000'],
    ['(1.08/1.2-1)*100', '−10.00'], ['(1.2/1.08-1)*100', '11.11'], ['1/1.2', '0.8333'],
    ['(1/0.99-1)*100', '1.01'], ['(1/0.95-1)*100', '5.26'], ['(1/0.8-1)*100', '25.00'], ['(1/0.5-1)*100', '100.00'],
    ['(1-1/1.1)*100', '9.09'], ['1/8', '0.1250'], ['8/(1-0.2)', '10.00'], ['8*1.2', '9.60'],
    ['8*500/5000', '0.80'], ['8*500', '4,000'],
    ['1.1*1.02/1.07', '1.0486'], ['(8.8*1.02/(8*1.07)-1)*100', '4.86'], ['1.02/1.07', '0.9533'], ['(1.02/1.07-1)*100', '−4.67'],
    ['Math.exp(3*Math.log(1.02/1.07))', '0.8663'], ['(1.02**3/1.07**3-1)*100', '−13.37'], ['(1.07/1.02-1)*100', '4.90'], ['8*1.07/1.02', '8.39'],
    ['100*1.02/1.07', '95.33'], ['100*(1.02/1.07)**2', '90.87'], ['100*(1.02/1.07)**3', '86.63'],
    ['(12-1.5)*8', '84'], ['-1.5/12*100', '−12.5'], ['12*8/240*100', '40'], ['0.25*20', '5'],
    ['1000-620-230-200', '−50'], ['1000-620-190-230', '−40'], ['190-200', '−10'],
    ['260/570', '0.456'], ['1-260/570', '0.544'], ['260*0.75/570', '0.342'], ['310*(0.65-1)/570', '−0.190'], ['(260*0.75+310*(0.65-1))/570', '0.152'],
    ['260*1.075', '279.5'], ['310*1.1*0.935', '318.8'], ['260*1.075-310*1.1*0.935', '−39.3'], ['50+260*1.075-310*1.1*0.935', '10.7'],
    ['(260*0.4+310*(0.62-1))/570', '−0.024'],
    ['260*1.005', '261.3'], ['310*1.1*0.995', '339.3'], ['260*1.005-310*1.1*0.995', '−78.0'],
    ['260*1.015', '263.9'], ['310*1.1*0.99', '337.6'], ['260*1.015-310*1.1*0.99', '−73.7'],
    ['260*1.04', '270.4'], ['310*1.1*0.97', '330.8'], ['260*1.04-310*1.1*0.97', '−60.4'],
    ['260*1.1', '286.0'], ['310*1.1*0.91', '310.3'], ['260*1.1-310*1.1*0.91', '−24.3'],
    ['620+230+200', '1,050'], ['0.7*40', '28'], ['1050+28', '1,078'], ['1040-1078', '−38'], ['0.3*40', '12'],
    ['70*0.09', '6.30'], ['70*0.09-5', '1.30'], ['70*0.09*0.25', '1.575'], ['30*0.05*0.75', '1.125'], ['70*0.09/4-100*0.05/4-30*0.05*0.75', '−0.80']
  ]
});
