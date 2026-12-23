/* Level I Corporate Issuers, Learning Module 7: Business Models.
   Original teaching text written for this site. */
LESSON('r1-corp-07', {
  minutes: 85,
  why: 'Before you can judge a company’s profit, you need to know where the profit comes from. A business model is the answer: who pays, for what, through which route, at what price, and what it costs to deliver. This chapter gives you a small set of questions that work on any company, the names of the pricing methods and business types the exam uses, and the simple arithmetic that shows whether a model makes money. The financial statement and equity chapters that follow keep coming back to these ideas.',
  before: ['r1-corp-01', 'r1-econ-01'],
  outcomes: [
    'Describe the key features of a business model: its customers, its offering, its channels, its pricing, its value proposition, the way it is organised to deliver, and how all of these turn into profit',
    'Describe the various types of business models, from conventional ones and their variations to e-commerce, platform, crowdsourcing and hybrid models'
  ],
  sections: [
    { id: 'what-it-is', h: 'What a business model is, and what it is not', los: [0], blocks: [
      { p: 'Picture a food cart outside an office block. It sells hot lunches to workers who have thirty minutes and no kitchen. It charges $8, spends $3 on ingredients, pays for a permit and one cook, and closes at three. In five lines you know how the cart makes money. You have just described its **business model**.' },
      { def: ['Business model', 'A clear, short account of how a business works: who its customers are, what it offers them, how it reaches them, how it charges them, how it delivers, and why the result leaves a profit.'] },
      { p: 'Most of a business model can be captured by five plain questions. Three are about the outside of the company (the market it serves), one is about price, and one is about the inside of the company (how it does the work).' },
      { table: { caption: 'Five questions that describe any business model', head: ['Question', 'What it covers', 'The lunch cart'], rows: [
        ['**Who?**', 'Target customers and market', 'Office workers with little time'],
        ['**What?**', 'The product or service, and the need it meets', 'A hot lunch, ready in two minutes'],
        ['**Where?**', 'Channels: how it sells and delivers', 'One spot on the pavement, face to face'],
        ['**How much?**', 'Pricing, and why buyers accept it', '$8, below a café and above a sandwich'],
        ['**How?**', 'Assets, people, suppliers and partners', 'A cart, a cook, a market trader, a permit']
      ] } },
      { p: 'The answers to who, what, where and how much together form the **value proposition**: the reason a customer picks this company instead of another. The answer to "how" is the **value chain**: the steps inside the company that produce that value. When both work, the last piece falls into place, which is **profitability**.' },
      { fig: { type: 'flow', title: 'How the pieces of a business model fit together', steps: [['Who, what, where', 'A customer, a need and a way to reach them'], ['How much', 'A price the customer thinks is worth paying'], ['Value proposition', 'Why they choose this company'], ['How', 'The value chain that delivers it at a cost'], ['Profit', 'What is left when price beats cost']] } },
      { h3: 'What it is not' },
      { p: 'The exam likes to offer something close to a business model and call it one. Three neighbours are worth telling apart.' },
      { list: [
        '**A financial forecast** gives numbers: next year’s sales, costs and cash. A business model explains the workings that those numbers come from.',
        '**A strategy** says how the company plans to beat its rivals and where it wants to go. Two companies can share a business model and follow different strategies.',
        '**A business plan** is a longer document. It includes the business model, but also detailed budgets, timing, staffing and funding.'
      ] },
      { eg: 'Two airlines may both sell seats on short flights through their own websites. That is one business model. One tries to win by being cheapest, the other by flying to better airports. Those are two strategies.' },
      { trap: 'A good product is not a business model. "We make the best coffee in town" answers only "what". It does not say who pays, how they are reached, or whether the price covers the cost.' },
      { h3: 'Our running example' },
      { p: 'Most of this chapter follows one invented company, **Brindle Coffee**. It sells a small home coffee machine and the single-cup pods that go in it. Machines are sold on its website. Pods are sold both on the website and in supermarkets. We will build its model one question at a time and finish by turning it into an income statement.' },
      { key: 'A business model explains how a company makes money: who, what, where, how much and how. It is not a forecast, a strategy or a full business plan.' }
    ] },

    { id: 'who-and-what', h: 'Who and what: customers and the offering', los: [0], blocks: [
      { p: 'Nobody sells to "everyone". A company picks a **target market**: a group whose needs it can meet well. Analysts describe that group by place (which countries or cities), by type (age, income, industry, size of firm) and by habit (how often they buy and what they care about).' },
      { def: ['Customer segment', 'A part of the market whose members have similar needs and respond in a similar way to a product and its price.'] },
      { p: 'The first split is between two kinds of buyer. **B2C** (business to consumer) means selling to households. **B2B** (business to business) means selling to other companies. The two behave differently, and the difference shows up in the accounts.' },
      { table: { caption: 'Selling to households and selling to businesses', head: ['Feature', 'B2C', 'B2B'], rows: [
        ['Number of customers', 'Many, each small', 'Fewer, each larger'],
        ['How they decide', 'Quickly, by taste, brand and price', 'Slowly, by cost, reliability and contract'],
        ['Selling cost', 'Advertising and shops', 'Sales staff and long negotiations'],
        ['Payment', 'Usually at once', 'Often on credit, 30 to 90 days later'],
        ['Main danger', 'Tastes change', 'One large customer leaves']
      ] } },
      { p: 'Ask also who uses the product and who pays for it, because they may not be the same person. A parent buys the toy that a child plays with. An employer buys the software its staff use. A free video site is used by viewers and paid for by advertisers. In each case the company must please both, but the money follows the payer.' },
      { trap: 'If a service is free to its users, the users are not the paying customers. For an advertising-funded site, the customer in the financial sense is the advertiser, and the users’ attention is what is being sold.' },
      { h3: 'What is being offered' },
      { p: 'Describe an offering by the need it meets, not only by the object. People who buy a drill want holes in a wall. This matters because the real rivals are whatever else meets the same need. Brindle’s pods compete with other pods, but also with cafés, instant coffee and tea.' },
      { p: 'Then ask how different the offering is. A **differentiated** product has features that some buyers will pay extra for. A **commodity** is the same whoever sells it, such as wheat or basic steel, so buyers go to the cheapest seller. The more an offering is like a commodity, the less say the company has over its price.' },
      { list: [
        '**Substitutes** meet the same need another way. More and better substitutes mean less pricing power.',
        '**Complements** are used together, such as machines and pods, or games and consoles. A cheaper complement raises demand for the other product.',
        '**Switching costs** are the money, time and trouble of changing supplier. High switching costs keep customers and support prices.'
      ] },
      { eg: 'Brindle’s target customer is a household of two that drinks café-style coffee at home, wants no mess, and would like to spend less than a café charges. Someone who enjoys grinding beans for ten minutes is not in the target market, and Brindle should not spend money chasing them.' },
      { key: 'Be specific about who pays and which need is met. The real competitors are everything that meets the same need.' }
    ] },

    { id: 'channels', h: 'Where: the channels that reach the customer', los: [0], blocks: [
      { p: 'You can buy apples from the farmer’s gate or from a supermarket. At the gate the farmer keeps the whole price but must stand there all day. Through the supermarket the farmer sells far more, but at a lower price per apple. Every company faces this choice.' },
      { def: ['Channel strategy', 'How a company sells to its customers and gets the product to them. It covers both the selling (who finds and persuades the buyer) and the delivery (who stores, moves and hands over the goods).'] },
      { list: [
        '**Traditional channel**: the producer sells to a wholesaler, which sells to a retailer, which sells to the customer. Each **intermediary** takes a share of the final price in return for its work.',
        '**Direct sales**: the producer sells straight to the end customer, through its own shops, its own sales force or its own website. Cutting out intermediaries is called **disintermediation**.',
        '**Agents**: a third party finds buyers and earns a commission, but never owns the goods. Many insurance policies and houses are sold this way.',
        '**Drop shipping**: an online seller takes the order and the payment, but the manufacturer or wholesaler ships straight to the customer. The seller holds no stock.',
        '**Omnichannel**: several channels work together as one. A customer orders online, collects in the shop and returns by post.'
      ] },
      { trap: 'Having both a website and shops is not enough to be omnichannel. The word means the channels are joined up for the customer. Two separate channels that ignore each other are only "multi-channel".' },
      { p: 'An intermediary’s share is quoted as a percentage of the price that it charges. If a shop takes a 30% margin on something it sells for $0.60, it keeps `0.30 × 0.60 = $0.18` and pays its supplier the other $0.42.' },
      { worked: { title: 'Worked example: Brindle’s pods, website against supermarket', setup: 'A pod sells to the customer at $0.60 in both places and costs $0.24 to make. On the website, delivery and payment fees cost Brindle $0.08 a pod. Supermarkets keep a 30% margin, and bulk delivery to them costs $0.02 a pod. Running the website costs $420,000 a year whatever the volume.',
        steps: [
          'Website: Brindle receives $0.60. After pod and delivery costs it keeps `0.60 − 0.24 − 0.08 = **$0.28**`',
          'Supermarket: Brindle receives `0.60 × (1 − 0.30) = $0.42`',
          'After pod and delivery costs it keeps `0.42 − 0.24 − 0.02 = **$0.16**`',
          'The website earns `0.28 − 0.16 = $0.12` more on each pod',
          'Pods needed for that extra to pay for the website: `420,000 ÷ 0.12 = **3,500,000** pods a year`'
        ],
        answer: 'Above 3.5 million pods a year the website is the better channel per pod sold there. Below that, Brindle would earn more by paying the supermarket its 18 cents a pod.' } },
      { p: 'So the direct channel gives a higher margin per unit but brings fixed costs with it. The intermediary gives reach, speed and low fixed costs, but takes a cut and keeps the customer relationship. A direct seller also learns who its customers are and what they buy, which a supermarket supplier rarely does.' },
      { p: 'Selling both ways can cause **channel conflict**. If Brindle cut its website price to $0.50, supermarkets would complain that their own supplier was undercutting them, and might stop stocking the pods.' },
      { key: 'Direct sales keep more of each price but add fixed costs; intermediaries take a cut in return for reach. Compare them per unit and in total.' }
    ] },

    { id: 'value-chain', h: 'How: the value proposition and the value chain', los: [0], blocks: [
      { p: 'We can now join the pieces. The **value proposition** is the bundle of features, service and price that makes a target customer prefer this offering to the next best choice. It is always relative: it compares the company with the alternatives, seen through the customer’s eyes.' },
      { p: 'The features may be the product’s performance, looks, convenience, reliability, brand, service, or simply a low price. A good value proposition can be tested with numbers.' },
      { worked: { title: 'Worked example: is Brindle worth it to the customer?', setup: 'A household pays $70 for the machine, keeps it 3 years and makes 600 cups a year. Each cup uses a $0.60 pod and $0.15 of milk. The café down the road charges $3.50.',
        steps: [
          'Cups over the machine’s life: `600 × 3 = 1,800`',
          'Machine cost per cup: `70 ÷ 1,800 = $0.04`',
          'Total per cup: `0.60 + 0.15 + 0.04 = $0.79`',
          'Saving against the café: `3.50 − 0.79 = **$2.71**` a cup'
        ],
        answer: 'Against a café, the proposition is "café-style coffee for under a quarter of the price". Against instant coffee, which costs less than $0.79, it must win on taste instead. The same product has a different proposition for each alternative.' } },
      { h3: 'The value chain' },
      { p: 'The value chain is the "how". It is the set of linked activities inside a company that turn inputs into something customers value. The idea is linked with Michael Porter, who split the activities into two groups.' },
      { list: [
        '**Primary activities** make, sell and support the product: receiving inputs, operations, sending goods out, marketing and sales, and after-sales service.',
        '**Support activities** help all the others: buying, technology, managing people, and general functions such as finance and legal.'
      ] },
      { trap: '**Value chain** and **supply chain** are different. The value chain covers the activities within one company that create value for its customers, including marketing and service. The supply chain is the whole sequence of steps, across many companies, that gets a physical product from raw material to buyer.' },
      { p: 'To analyse a value chain, take three steps. First list the company’s main activities. Then estimate the cost of each one and the value it adds for the customer. Last, find where the company does something cheaper or better than its rivals, because that is where its advantage lives.' },
      { fig: { type: 'bars', title: 'Where the $0.60 goes when a Brindle pod is sold on the website', unit: '$', dp: 2, items: [['Coffee beans', 0.11], ['Roasting and grinding', 0.06], ['Capsule and packing', 0.07], ['Delivery and payment', 0.08], ['Left for Brindle', 0.28, 'towards marketing, overheads and profit']], note: 'The first three add to the $0.24 cost of making a pod.' } },
      { p: 'The value chain also forces the choice of what to do in-house. Brindle roasts its own coffee, because taste is what customers pay for. It pays another factory to build its machines, because many factories could do that equally well. Hiring another firm to do an activity is **outsourcing**. It saves capital and gives flexibility, but it costs some control and hands the supplier some power.' },
      { p: 'A **vertically integrated** company does the opposite: it owns several stages in a row, such as farms, factories and shops. It controls quality and supply, and it keeps the margins of each stage, but it ties up far more capital.' },
      { list: [
        '**Assets and capabilities** to look for: brand, patents, data, locations, software, skilled people, exclusive contracts.',
        '**Questions to ask about them**: does the company own or rent them, can a rival copy them, and does the company rely on one supplier or partner for any of them?'
      ] },
      { key: 'The value proposition is why customers choose the company; the value chain is how the company delivers it. A company does best to own the activities that customers actually pay for.' }
    ] },

    { id: 'pricing-basics', h: 'How much: cost-based and value-based pricing', los: [0], blocks: [
      { p: 'You sell an old bicycle online. You could ask what you paid for it plus a little extra. Or you could look at what similar bicycles go for and what makes yours better. The first way starts from your cost. The second starts from the buyer. Companies choose between the same two.' },
      { list: [
        '**Cost-based pricing** (cost-plus): work out the cost of a unit and add a **mark-up**. It is simple and easy to defend, and common in building work, government contracts and shops with thousands of items.',
        '**Value-based pricing**: work out what the product is worth to the customer compared with the next best choice, and set the price somewhere below that worth. It needs a differentiated product.'
      ] },
      { p: 'Before either, ask whether the company can set a price at all. A **price taker** sells something so standard that it must accept the market price. Its business model has to rest on low cost. A **price setter** has a brand, a feature or a location that lets it choose. The market structures chapter in Economics (The Firm and Market Structures) explains why.' },
      { worked: { title: 'Worked example: two ways to price a pump', setup: 'Halden makes an industrial pump that costs $5,000 to build. A standard rival pump sells for $8,000. Halden’s pump uses less electricity and saves the user $1,500 a year for its 4-year life. (We ignore the time value of money to keep it simple.) Halden usually adds a 40% mark-up to cost.',
        steps: [
          'Cost-based price: `5,000 × (1 + 0.40) = **$7,000**`, a profit of $2,000 a pump',
          'Extra value over the rival pump: `1,500 × 4 = $6,000`',
          'Most a well-informed buyer would pay: `8,000 + 6,000 = $14,000`',
          'Halden lets the buyer keep half of the extra value, so it charges `8,000 + 3,000 = **$11,000**`',
          'Profit at the value-based price: `11,000 − 5,000 = **$6,000**` a pump'
        ],
        answer: 'The cost-based price of $7,000 is below even the ordinary pump, so Halden would be giving its advantage away. The value-based price triples the profit, and the buyer is still $3,000 better off.' } },
      { h3: 'Mark-up is not margin' },
      { p: 'Both compare the same profit with something, but with different things. Mark-up divides by cost. **Margin** divides by price. Because price is the bigger number, the margin is always the smaller percentage.' },
      { formula: 'Markup = (Price − Cost) ÷ Cost; Margin = (Price − Cost) ÷ Price', name: 'Mark-up and margin', vars: [['Price', 'selling price of one unit'], ['Cost', 'cost of one unit']], where: 'At Halden’s cost-based price, the mark-up is `2,000 ÷ 5,000 = 40%` and the margin is `2,000 ÷ 7,000 = 28.57%`.' },
      { trap: 'A price with a 40% mark-up does not have a 40% margin. For a 40% margin on a $5,000 cost, divide by 1 minus the margin: `5,000 ÷ (1 − 0.40) = $8,333.33`.' },
      { p: 'Cost-based pricing has a deeper weakness. Cost per unit includes a share of fixed costs, so it depends on how many units are sold, and that depends on the price. If sales fall, cost per unit rises, the rule says "raise the price", and sales fall further.' },
      { key: 'Cost-based pricing starts from the company’s cost and value-based pricing from the customer’s benefit. Only a company with something different to offer can use the second.' }
    ] },

    { id: 'price-discrimination', h: 'Charging different customers different prices', los: [0], blocks: [
      { p: 'Look along a row of seats on a plane. Everyone lands at the same time, yet they may have paid ten different prices. The airline has not made a mistake. It has worked out that the business traveller who must fly on Monday will pay more than the student who can fly any day.' },
      { def: ['Price discrimination', 'Charging different customers, or different purchases, different prices for the same or nearly the same product, for reasons other than a difference in cost.'] },
      { p: 'It raises profit because a single price always fails twice. It is too low for keen buyers, who would have paid more, and too high for others, who go without. Two things must be true for it to work: the company can tell the groups apart, and the low-price group cannot resell to the high-price group.' },
      { worked: { title: 'Worked example: one price or two at the Lyric cinema', setup: 'On a quiet evening 100 adults would each pay up to $12 and 100 students up to $7. There are 200 seats, and each extra customer costs the cinema $1.',
        steps: [
          'One price of $12: only adults come. Profit is `100 × (12 − 1) = $1,100`',
          'One price of $7: everyone comes. Profit is `200 × (7 − 1) = $1,200`',
          'Two prices, with student cards checked: `100 × (12 − 1) + 100 × (7 − 1) = **$1,700**`'
        ],
        answer: 'Two prices beat the best single price by $500, about 42% more profit from the same 200 seats.' } },
      { p: 'The exam names three practical forms.' },
      { h3: 'Tiered pricing: by volume or version' },
      { p: '**Tiered pricing** charges different rates at different levels, most often by how much is bought. Bigger buyers pay less per unit. Sometimes the tiers are versions instead, such as basic, plus and professional, and customers sort themselves.' },
      { worked: { title: 'Worked example: an office buys 6,500 Brindle pods a month', setup: 'Brindle’s office price list is $0.55 a pod for the first 1,000 a month, $0.48 for the next 4,000 and $0.42 for any above 5,000. Each rate applies only to the pods within its band.',
        steps: [
          'First band: `1,000 × 0.55 = $550`',
          'Second band: `4,000 × 0.48 = $1,920`',
          'Third band: `(6,500 − 5,000) × 0.42 = $630`',
          'Bill: `550 + 1,920 + 630 = **$3,100**`',
          'Average price: `3,100 ÷ 6,500 = $0.4769` a pod'
        ],
        answer: 'The average falls smoothly as the office buys more, which rewards large orders without giving the lowest price on every pod.' } },
      { trap: 'Read whether a volume discount applies to the extra units only or to the whole order. Here, applying $0.42 to all 6,500 pods would give $2,730, not $3,100.' },
      { h3: 'Dynamic pricing: by time and demand' },
      { p: '**Dynamic pricing** changes the price as demand and spare capacity change. Hotels, airlines and ride-hailing apps use it. **Off-peak pricing**, such as cheaper trains after the morning rush, is a simple form. It suits businesses whose capacity is fixed and cannot be stored: an empty room tonight can never be sold tomorrow.' },
      { worked: { title: 'Worked example: a 100-room hotel for one week', setup: 'Each occupied room costs $20 a night to service. At a flat $100, the hotel fills 55 rooms on each of 5 weekday nights and all 100 on each of 2 weekend nights. With dynamic pricing it charges $80 on weekdays and fills 75 rooms, and $130 at weekends and still fills 100.',
        steps: [
          'Flat price, weekdays: `5 × 55 × (100 − 20) = $22,000`',
          'Flat price, weekends: `2 × 100 × (100 − 20) = $16,000`, a week of `$38,000`',
          'Dynamic, weekdays: `5 × 75 × (80 − 20) = $22,500`',
          'Dynamic, weekends: `2 × 100 × (130 − 20) = $22,000`, a week of `$44,500`',
          'Gain: `44,500 − 38,000 = **$6,500**` a week'
        ],
        answer: 'The rooms, staff and building are the same. Most of the gain comes from the weekend, when the flat price was too low for the demand.' } },
      { h3: 'Auctions: by bidding' },
      { p: 'In an **auction** the buyers set the price by bidding against each other. It suits things whose value is hard to guess, such as art, or that sell in huge numbers at changing prices, such as advertising space on a search page. In a rising auction, if three people value a painting at $900, $1,400 and $1,550, bidding stops just above $1,400, when the second-keenest buyer gives up.' },
      { p: 'A **reverse auction** swaps the roles: one buyer names what it wants and sellers compete by offering lower and lower prices. Large companies and governments use it to buy standard goods and services.' },
      { key: 'Price discrimination earns more by matching price to willingness to pay: tiered by volume or version, dynamic by time and demand, auctions by bidding.' }
    ] },

    { id: 'multi-product', h: 'Pricing several products together', los: [0], blocks: [
      { p: 'A burger alone is $6, fries are $3 and a drink is $2, but the meal is $9. You came for a burger and left with all three. When a company sells several products, the best price for each one depends on the others. Three methods come up.' },
      { h3: 'Bundling' },
      { p: '**Bundling** sells two or more products together for one price, usually below the sum of the separate prices. It works best when the products are complements, when each extra copy costs little to supply, and when customers value the parts differently.' },
      { worked: { title: 'Worked example: why a bundle can beat separate prices', setup: 'A software company sells a writing tool and a chart tool. Extra copies cost it nothing. The author would pay $100 for writing and $40 for charts. The analyst would pay $50 for writing and $90 for charts.',
        steps: [
          'Writing tool alone: at $100 one buys, at $50 both buy. Either way the most it can take is `$100`',
          'Chart tool alone: at $90 one buys for $90, at $40 both buy for `2 × 40 = $80`. The best is `$90`',
          'Best separate sales: `100 + 90 = $190`',
          'The author values the pair at `100 + 40 = $140` and the analyst at `50 + 90 = $140`',
          'Bundle at $140: both buy, so sales are `2 × 140 = **$280**`'
        ],
        answer: 'The bundle takes $90 more. The two customers disagree about each tool but agree about the pair, so one bundle price fits both of them.' } },
      { h3: 'Razor and blade' },
      { p: 'The **razor-and-blade** model sells a durable item cheaply, even at a loss, and earns the profit on the consumable that goes with it again and again. Printers and ink are the usual example. So are Brindle’s machine and pods.' },
      { worked: { title: 'Worked example: Brindle’s machine and pods', setup: 'The machine costs Brindle $100 to have made and delivered, and sells for $70. A typical household buys 50 pods a month on the website, each leaving $0.28 after its own costs.',
        steps: [
          'Loss on the machine: `100 − 70 = $30`',
          'Earned on pods each month: `50 × 0.28 = $14`',
          'Months to win back the loss: `30 ÷ 14 = 2.14`',
          'If the household stays 36 months, pods bring in `36 × 14 = $504`',
          'After the machine loss: `504 − 30 = **$474**`'
        ],
        answer: 'Judged alone the machine looks like a bad product. Judged with its pods it is the start of a long, profitable relationship.' } },
      { p: 'The weak point is the lock. The model works only while customers must buy the blades from you. Suppose another firm sells pods that fit, and Brindle keeps just half of each household’s orders. The three-year total falls to `0.5 × 504 − 30 = $222`, less than half. That is why such companies rely on patents, special designs or brand loyalty.' },
      { h3: 'Optional product pricing' },
      { p: '**Optional product pricing** sells a basic item at an attractive price and earns more on extras that some customers add: leather seats in a car, a larger screen, a dessert after dinner. The extras often carry a much higher margin than the basic item.' },
      { trap: 'Razor-and-blade and optional extras look alike. With razor-and-blade the add-on is **needed** for the product to work and is bought repeatedly. With optional pricing the basic product works without the extra.' },
      { key: 'Bundling sells products together, razor-and-blade earns on the repeat purchase, and optional pricing earns on extras. Judge the profit on the whole set, not one item.' }
    ] },

    { id: 'growth-pricing', h: 'Pricing for fast growth: penetration, freemium and hidden revenue', los: [0], blocks: [
      { p: 'A new gym opens with "first three months for $1". It knows it will lose money on those months. It is buying customers. Some companies hold prices very low, or at zero, for years for the same reason. This makes sense when being large brings an advantage, such as lower unit costs or a service that improves as more people join.' },
      { h3: 'Penetration pricing' },
      { p: '**Penetration pricing** sets a low price, sometimes below cost, to build volume and market share quickly. The company accepts losses now for a stronger position later. The danger is that customers who came for the low price leave when it rises.' },
      { eg: 'A delivery firm charges $2.00 a parcel while each costs $3.00. It carries 1.5 million parcels in the launch period and loses `1,500,000 × 1.00 = $1,500,000`. Later its routes are dense, the cost falls to $1.80 and the price rises to $2.60. It now earns $0.80 a parcel, so it needs `1,500,000 ÷ 0.80 = 1,875,000` parcels to win back the launch loss.' },
      { h3: 'Freemium' },
      { p: '**Freemium** joins "free" and "premium". A basic version is free for as long as you like, and a paid version adds features, removes limits or removes adverts. It needs two things: a very low cost of serving each free user, and enough users who upgrade. The share who upgrade is the **conversion rate**.' },
      { worked: { title: 'Worked example: does a freemium note-taking app pay?', setup: 'Tallynote has 2,000,000 users. 3% of them pay $5 a month. The app store keeps 10% of payments. Storage and support cost $0.04 a month for every user, paying or not.',
        steps: [
          'Paying users: `0.03 × 2,000,000 = 60,000`',
          'Payments: `60,000 × 5 = $300,000` a month',
          'App store’s share: `0.10 × 300,000 = $30,000`',
          'Cost of serving everyone: `2,000,000 × 0.04 = $80,000`',
          'Left over: `300,000 − 30,000 − 80,000 = **$190,000**` a month',
          'Lowest conversion rate that covers these costs: each payer brings `5 × 0.90 = $4.50`, so the rate is `0.04 ÷ 4.50 = **0.89%**`'
        ],
        answer: 'Tallynote covers its running costs as long as about 9 users in every 1,000 pay. The free users are not waste: they are its advertising. But if serving a user cost $0.20, it would need a rate of `0.20 ÷ 4.50 = 4.44%`, and 3% would not be enough.' } },
      { h3: 'Hidden revenue' },
      { p: 'A **hidden revenue** model gives the service to users free and earns from someone else. Advertisers pay for the users’ attention, shops pay a commission for sales, or a business pays for information about demand. The user may not notice who is paying, which is where the name comes from.' },
      { trap: 'Both freemium and hidden revenue offer something free. In freemium, **some users** pay, for a better version. In hidden revenue, **a third party** pays. In penetration pricing everyone pays, but less than the later price.' },
      { key: 'Low or zero prices can be sensible when size brings an advantage, but there must be a clear answer to who will pay, when, and how much.' }
    ] },

    { id: 'instead-of-ownership', h: 'Selling use instead of ownership', los: [0], blocks: [
      { p: 'You might once have bought films on disc. Now you probably pay monthly to watch as many as you like and own none of them. Many companies have moved from selling a thing once to selling the use of it over time. This changes when the cash arrives and how steady it is.' },
      { list: [
        '**Subscription** (recurring revenue): the customer pays a regular fee for continued access. Software, media, gyms and meal boxes use it.',
        '**Fractional ownership**: an expensive asset is divided into shares of use, such as a set number of weeks in a holiday home or hours in a private jet.',
        '**Leasing**: the owner lets the customer use an asset for a set period in return for regular payments, and gets the asset back at the end. Aircraft, cars and office equipment are often leased.',
        '**Licensing**: the owner of something intangible, such as a brand, a patent, a song or software, lets another firm use it for a fee, often a **royalty** (a percentage of sales).',
        '**Franchising**: a fuller form of licensing. The **franchisor** lets a **franchisee** run a whole outlet under its brand and methods, and gives training and support. The franchisee puts up most of the money and pays fees.'
      ] },
      { p: 'Subscriptions help the customer by replacing a large payment with small ones. They help the company by making revenue more predictable and by raising the total paid by those who stay. But the switch hurts at first, because revenue arrives slowly.' },
      { worked: { title: 'Worked example: moving from a sale to a subscription', setup: 'A design program used to sell for a single payment of $300. The company now charges $12 a month instead. It signs 1,000 customers, all on the first day of the year.',
        steps: [
          'Old model, first-year revenue: `1,000 × 300 = $300,000`',
          'New model, first-year revenue if nobody leaves: `1,000 × 12 × 12 = $144,000`',
          'Months before a customer has paid more than under the old model: `300 ÷ 12 = 25`'
        ],
        answer: 'First-year revenue is less than half of what it was, although the business may be better. After 25 months each remaining customer is worth more than before. What matters now is how long they stay.' } },
      { trap: 'Do not read the fall in revenue during a switch to subscriptions as falling demand. Look at the number of subscribers and how many leave. The reverse trap also exists: rising subscriber numbers mean little if most leave within months.' },
      { p: 'Franchising answers a different need: growing without much capital. Compare both ways for one restaurant brand.' },
      { worked: { title: 'Worked example: own the restaurants or franchise them', setup: 'Sunny Spoon has $3,000,000 to invest. A restaurant it owns costs $600,000 to open, sells $800,000 a year and makes a 15% operating margin. For a franchised one, Sunny Spoon spends $50,000 up front, collects a 5% royalty plus a joining fee of $30,000 that covers 10 years, and spends $13,000 a year on support.',
        steps: [
          'Profit from one owned restaurant: `0.15 × 800,000 = $120,000`',
          'Number it can own: `3,000,000 ÷ 600,000 = 5`, giving `5 × 120,000 = **$600,000**` a year',
          'Yearly income from one franchise: `0.05 × 800,000 + 30,000 ÷ 10 = 40,000 + 3,000 = $43,000`',
          'After support costs: `43,000 − 13,000 = $30,000`',
          'Number it can franchise: `3,000,000 ÷ 50,000 = 60`, giving `60 × 30,000 = **$1,800,000**` a year'
        ],
        answer: 'Each franchise earns only a quarter as much as an owned restaurant, but uses one twelfth of the capital, so the same money earns three times as much. The price is less control: a badly run franchise damages the brand that all 60 share.' } },
      { p: 'Notice also what happens to the franchisor’s revenue. It reports the royalty of $40,000, not the restaurant’s $800,000 of sales. A franchisor therefore looks small in revenue and high in margin beside a company that owns its outlets.' },
      { key: 'Subscriptions, leases, licences and franchises sell use, not ownership. They trade one large receipt for steady smaller ones, and licences and franchises let others provide the capital.' }
    ] },

    { id: 'unit-economics', h: 'Profitability: unit economics and breakeven', los: [0], blocks: [
      { p: 'If you sell lemonade for less than the lemons cost, selling more cups will not save you. **Unit economics** looks at the money made on one unit: one pod, one meal, one passenger or one customer. If one unit does not make sense, a million of them make it worse.' },
      { def: ['Unit economics', 'The revenue and costs that belong to a single unit of the business. The unit should be whatever the business really sells or serves, such as a pod, a flight or a subscriber.'] },
      { p: 'Split costs into two kinds. **Variable costs** rise with each unit sold, like the coffee in a pod. **Fixed costs** stay the same over the period whatever is sold, like head office rent. What is left of the price after variable cost is the **contribution margin**, because it contributes first to covering fixed costs and then to profit.' },
      { formula: 'CM = P − V; CM ratio = (P − V) ÷ P', name: 'Contribution margin', vars: [['CM', 'contribution margin per unit'], ['P', 'price per unit'], ['V', 'variable cost per unit']], where: 'For a website pod: `0.60 − (0.24 + 0.08) = $0.28`, and the ratio is `0.28 ÷ 0.60 = 46.67%`.' },
      { formula: 'Q_BE = F ÷ (P − V)', name: 'Operating breakeven quantity', vars: [['Q_BE', 'units that make operating profit exactly zero'], ['F', 'fixed operating costs for the period'], ['P − V', 'contribution margin per unit']], where: 'Breakeven in revenue terms is `F ÷ CM ratio`.' },
      { worked: { title: 'Worked example: Brindle’s first-year breakeven', setup: 'In its first year Brindle sold only on its website, and its fixed costs were $3,360,000. Ignore machine losses and marketing for now. A household buys 600 pods a year.',
        steps: [
          'Breakeven pods: `3,360,000 ÷ 0.28 = **12,000,000**`',
          'Breakeven revenue: `12,000,000 × 0.60 = $7,200,000`',
          'Check with the ratio: `3,360,000 ÷ 0.466667 = $7,200,000`, the same',
          'In households: `12,000,000 ÷ 600 = **20,000**`'
        ],
        answer: 'Brindle needs 20,000 active households to cover its fixed costs. That is a far more useful target for a manager or an analyst than "12 million pods".' } },
      { trap: 'Contribution margin is not the same as **gross margin**. Gross margin subtracts the cost of goods sold, which can include some fixed factory costs and leave out variable selling costs such as delivery. Contribution margin subtracts all variable costs and only those.' },
      { h3: 'When the unit is a customer' },
      { p: 'For a business with repeat buyers, the best unit is the customer. Two amounts matter. **Customer acquisition cost (CAC)** is what it costs in marketing and sales to win one new customer. **Lifetime value (LTV)** is the contribution that customer brings before leaving.' },
      { p: '**Churn** is the share of customers who leave in a period. If 4% leave each month, the average customer stays `1 ÷ 0.04 = 25` months. (Think of a room where one person in 25 leaves each month: with a steady flow in and out, people stay 25 months on average.)' },
      { formula: 'LTV = (Monthly contribution per customer) ÷ (Monthly churn rate)', name: 'Customer lifetime value (simple version)', vars: [['Monthly churn rate', 'share of customers lost each month, as a decimal']], where: 'This simple version ignores the time value of money and assumes contribution and churn stay constant.' },
      { worked: { title: 'Worked example: what a Brindle household is worth', setup: 'A household brings $14 a month of pod contribution. Churn is 4% a month. Brindle loses $30 on the machine and spends $110 on marketing to win each household.',
        steps: [
          'Expected stay: `1 ÷ 0.04 = 25` months',
          'Lifetime contribution from pods: `14 × 25 = $350`',
          'Less the cost of starting the relationship: `30 + 110 = $140`',
          'Profit per household before fixed costs: `350 − 140 = **$210**`',
          'Payback time: `140 ÷ 14 = **10** months`'
        ],
        answer: 'The unit works: each household returns $350 for $140 spent. But the cash goes out on day one and takes ten months to come back.' } },
      { fig: { type: 'line', title: 'One Brindle household: ten months to get the money back', x: 'Months since the machine was sold', y: 'Total contribution so far ($)', xTicks: [0, 5, 10, 15, 20, 25], series: [{ name: 'Total so far', pts: [[0, -140], [5, -70], [10, 0], [15, 70], [20, 140], [25, 210]] }], marks: [{ x: 10, y: 0, label: 'Payback', below: true }] } },
      { p: 'The answer is very sensitive to churn. At 10% a month the average stay is 10 months, pods bring in `14 × 10 = $140`, and the household only just repays its starting cost. Nothing is left for fixed costs. Small changes in loyalty decide whether such a business is worth anything.' },
      { h3: 'What keeps profits up' },
      { p: 'Good unit economics attract rivals. An analyst asks what stops them: a trusted brand, switching costs, patents, lower costs from large scale, or a network that is hard to copy. Without one of these, today’s high margin is an invitation. The equity chapter on Industry and Competitive Analysis takes this further.' },
      { key: 'Look at one unit first: price minus variable cost. Fixed costs divided by that contribution gives breakeven, and for repeat customers compare lifetime contribution with the cost of winning them.' }
    ] },

    { id: 'conventional-types', h: 'Conventional business models and their variations', los: [1], blocks: [
      { p: 'Name an industry and you can often guess the business model. A bus company sells seats on routes. A bank earns more on loans than it pays on deposits. These standard patterns are called **conventional business models**, and knowing what drives each one lets you start an analysis quickly.' },
      { table: { caption: 'How common businesses make their money', head: ['Business', 'Where revenue comes from', 'What decides profit'], rows: [
        ['Manufacturer', 'Units made × price', 'Use of factories, input costs, product appeal'],
        ['Commodity producer', 'Volume × market price', 'Cost per unit: it cannot set the price'],
        ['Wholesaler', 'Goods resold to shops', 'Thin margin × very high volume'],
        ['Retailer', 'Goods resold to households', 'Margin, sales per square metre, stock turnover'],
        ['Professional services', 'Hours × rate', 'Share of staff time that is billed'],
        ['Bank', 'Interest on loans, and fees', 'Gap between lending and deposit rates, bad loans'],
        ['Insurer', 'Premiums, and returns from investing them', 'Claims and expenses against premiums'],
        ['Asset manager', 'A percentage of assets managed', 'Size of assets; costs are largely fixed'],
        ['Utility', 'Usage × a price often set by a regulator', 'What the regulator allows']
      ] } },
      { h3: 'Variations on the standard patterns' },
      { p: 'Companies often change one part of the standard pattern: who makes the product, who owns the brand, or who runs the shop. Four variations have names you should recognise.' },
      { list: [
        '**Private label** or **contract manufacturer**: makes goods that another company sells under that company’s own name. Supermarket own-brand cereal is usually made this way. The maker gets volume with no advertising, but has little pricing power and few customers.',
        '**Licensing arrangement**: a company makes products using someone else’s brand in return for a royalty, such as a toy maker using film characters. The brand owner earns with little cost or risk. The maker borrows instant fame.',
        '**Value-added reseller (VAR)**: buys a product, adds something such as installation, customising, training or support, and sells the package. Common with complex equipment and business software.',
        '**Franchise**: the brand’s owner sets the methods and each outlet is run by a separate owner, as in the Sunny Spoon example.'
      ] },
      { eg: 'A factory that bakes biscuits could sell its own brand to shops (a manufacturer), bake them for a supermarket’s label (private label), pay to put a cartoon bear on the box (licensing), or let others open biscuit cafés under its name (franchise). The ovens are the same in every case. Who takes the risk and who keeps the margin is not.' },
      { trap: 'In licensing and franchising, check which side the question asks about. The licensor or franchisor **receives** the royalty and carries little operating risk. The licensee or franchisee **pays** it and runs the operation.' },
      { p: 'Two more distinctions help. A private label maker does not own the brand; the retailer does. A value-added reseller does not simply pass the product on, as a wholesaler does. The added service is what the customer pays extra for.' },
      { h3: 'Why models change' },
      { p: 'New technology lets companies redesign the standard pattern. The internet cut the cost of reaching customers and made location matter less. Rented computing power lets a small firm grow without buying machines. Cheap communication makes outsourcing easier. **Business model innovation** usually means a new answer to "where", "how much" or "how", not a new product.' },
      { key: 'Start from the conventional model for the industry, then look for the twist: who makes it, who owns the brand, who adds the service, who runs the outlet.' }
    ] },

    { id: 'e-commerce', h: 'E-commerce models: selling, linking and gathering', los: [1], blocks: [
      { p: '**E-commerce** simply means buying and selling online. That covers several quite different businesses. A website may own what it sells, or it may only introduce buyers to sellers. The question that separates them is: who owns the goods, and whose name is on the sale?' },
      { list: [
        '**Online direct sales**: the company sells its own goods or stock on its own site, as Brindle does. It sets the price and carries the stock.',
        '**Affiliate marketing**: a website, blogger or video maker sends visitors to a seller and earns a commission on what they buy. The affiliate holds no stock and handles no orders.',
        '**Marketplace**: a site where many buyers and many sellers meet. The operator does not own the goods. It charges a commission, listing fees or both, and earns more from advertising and delivery services. Sellers trade under their own names.',
        '**Aggregator**: gathers offers from many providers but sells them under its **own brand** and on its own terms, so that the service looks the same whoever provides it. Many ride-hailing services work like this.'
      ] },
      { trap: 'Marketplace and aggregator are easily confused. On a marketplace you choose a particular seller and see its name. With an aggregator you buy from the brand, and the provider behind it hardly matters to you.' },
      { p: 'Because a marketplace does not own the goods, most of the money that passes through it is not its revenue. The total value sold is often called **gross merchandise value (GMV)**. The operator’s share is the **take rate**.' },
      { formula: 'Take rate = Marketplace revenue ÷ Gross merchandise value', name: 'Take rate', vars: [['Marketplace revenue', 'commissions and fees kept by the operator'], ['Gross merchandise value', 'total value of goods sold through the site']] },
      { worked: { title: 'Worked example: a shop and a marketplace of the same size', setup: 'Customers spend $50 million at Marlow Stores, which buys its goods for $38 million and has $9 million of other costs. Customers also spend $50 million on Hollow Market, which takes 12% of each sale and has $3 million of costs.',
        steps: [
          'Marlow: revenue $50 million, profit `50 − 38 − 9 = $3` million, margin `3 ÷ 50 = **6%**`',
          'Hollow Market: revenue `0.12 × 50 = $6` million',
          'Hollow Market: profit `6 − 3 = $3` million, margin `3 ÷ 6 = **50%**`'
        ],
        answer: 'Customers spent the same and both companies made $3 million. The margins of 6% and 50% tell you about the business model, not about which one is better managed.' } },
      { trap: 'Never compare the margins or revenue growth of companies with different business models as if they were alike. First check whether each one reports the full sale or only its commission.' },
      { key: 'Direct sellers own the goods, affiliates send buyers, marketplaces introduce named sellers for a commission, and aggregators sell others’ supply under their own brand.' }
    ] },

    { id: 'network-platforms', h: 'Network effects and platform business models', los: [1], blocks: [
      { p: 'The first person to own a telephone had nobody to call. The second made it useful, and each new owner made every existing phone better. This is a **network effect**, and it explains why some markets end up with one or two very large companies.' },
      { def: ['Network effect', 'A product or service becomes more valuable to each user as more people use it.'] },
      { p: 'You can see the force of it by counting possible connections. Each of n users can connect with `n − 1` others. That counts every pair twice, so divide by 2.' },
      { formula: 'Connections = n × (n − 1) ÷ 2', name: 'Possible connections among n users', vars: [['n', 'number of users']], where: 'With 10 users: `10 × 9 ÷ 2 = 45`. With 20 users: `20 × 19 ÷ 2 = 190`. Doubling the users gives over four times the connections.' },
      { fig: { type: 'line', title: 'Connections grow much faster than users', x: 'Number of users', y: 'Possible connections between them', xTicks: [0, 5, 10, 15, 20], series: [{ name: 'Connections', pts: [[0, 0], [5, 10], [10, 45], [15, 105], [20, 190]] }] } },
      { p: 'The count only shows the direction. In real life most users care about a few of the others, so value does not grow that fast for ever.' },
      { h3: 'Same side or other side' },
      { list: [
        '**Direct (same-side) effects**: users gain from more users like themselves. Messaging apps and payment apps between friends work like this.',
        '**Indirect (cross-side) effects**: one group gains from more of another group. Diners want more restaurants on a food app, and restaurants want more diners.'
      ] },
      { h3: 'Platform business models' },
      { p: 'A conventional company works in a straight line: it buys inputs, adds value and sells an output. A **platform** creates value by letting its users deal with each other. The value is made outside the company, by its users, and the platform provides the place, the rules and the trust.' },
      { fig: { type: 'sides', title: 'Two ways to create value', left: ['Conventional (linear) business', ['Buys inputs, makes a product, sells it', 'Owns stock, factories or shops', 'Grows by making and selling more', 'Advantage: lower costs, a better product']], right: ['Platform business', ['Connects groups of users', 'Users bring the goods, rooms, videos or skills', 'Grows by adding users on each side', 'Advantage: network effects']] } },
      { p: 'A platform that serves two groups is called **two-sided**, and one with more is **multi-sided**. It must decide which side pays. Often the side that is harder to attract, or more sensitive to price, joins free, and the other side pays for access to it. Card networks, job sites and app stores all balance two sides.' },
      { p: 'Starting a platform is hard, because neither side wants to come first. This is the chicken-and-egg problem. Platforms solve it by starting in one city, paying the first suppliers, or charging one side nothing. This is where penetration pricing earns its place: early losses buy the network.' },
      { list: [
        '**Why platforms can be very profitable**: each extra user adds value at little cost, and rivals find it hard to move everyone at once.',
        '**Why they can fail**: users may use several platforms at once (**multi-homing**), which weakens the lock. The effect also runs backwards, so when people leave, the service gets worse and more people leave. Success may also bring regulators.'
      ] },
      { trap: 'Network effects are not **economies of scale**. Economies of scale mean the **cost** per unit falls as the company grows. Network effects mean the **value to users** rises as more join. A company may have one, both or neither.' },
      { trap: 'Not every online company is a platform. An online shop that sells its own stock is a conventional retailer with a website. Look for value created by users for other users.' },
      { key: 'With network effects, each new user makes the service better for others. Platforms earn by connecting groups; their strength is the network, and it can shrink as fast as it grew.' }
    ] },

    { id: 'crowdsourcing-hybrid', h: 'Crowdsourcing and hybrid models', los: [1], blocks: [
      { p: 'Your town’s best guide to potholes is not the council. It is the hundreds of drivers who hit them. A company that can collect what many people know, make or do can get, cheaply, something it could never produce alone.' },
      { def: ['Crowdsourcing', 'A business model in which users or the general public contribute content, ideas, data, work or money directly to the product or service.'] },
      { list: [
        '**Contests**: many people compete to solve a problem and the company pays only for the best answer.',
        '**Pooled knowledge**: users write reviews, answers, encyclopedia entries or traffic reports that others read.',
        '**Shared creation**: volunteers build something together, such as open-source software. Companies then earn from support or hosting.',
        '**Crowdfunding**: many people each put in a small amount of money, as a gift, an advance order, a loan or an investment.'
      ] },
      { p: 'The attraction is low cost, wide variety and loyal users who feel that it is partly theirs. The weak points are uneven quality, the expense of checking contributions, and dependence on people who can stop at any time. Crowdsourced content often creates network effects too, since more writers bring more readers.' },
      { eg: 'Trailmark is a hiking app. Walkers add paths, photos and warnings. Paying surveyors for the same coverage would cost far more, and the maps would be out of date by the next storm. Trailmark’s own staff check reports and sell a paid version that works offline.' },
      { h3: 'Hybrid models' },
      { p: 'Trailmark is crowdsourced for its content and freemium for its pricing. That mixture is normal. A **hybrid** business model combines two or more of the types in this chapter. An online shop may sell its own stock, host other sellers for a commission, charge a yearly membership and sell advertising, all on one page.' },
      { p: 'For an analyst, a hybrid needs one extra step: take it apart. Each part has its own customers, margin and growth rate, and one part may be paying for another. A company-wide average margin can hide a fast-growing part that loses money, or a small part that earns almost everything.' },
      { table: { caption: 'Quick recognition guide', head: ['If the description says...', 'Think of'], rows: [
        ['Cheap device, costly refills', 'Razor and blade'],
        ['Basic version free, some users upgrade', 'Freemium'],
        ['Free to users, paid for by advertisers', 'Hidden revenue'],
        ['Many named sellers, operator takes a commission', 'Marketplace'],
        ['Many providers sold under one brand', 'Aggregator'],
        ['Earns commission by sending visitors to a seller', 'Affiliate marketing'],
        ['Makes goods sold under a retailer’s name', 'Private label'],
        ['Resells with installation or support added', 'Value-added reseller'],
        ['More users make it better for each user', 'Network effects'],
        ['Users supply the content', 'Crowdsourcing']
      ] } },
      { key: 'Crowdsourcing lets users build the product; hybrids combine several models, so analyse each part on its own before judging the whole.' }
    ] },

    { id: 'financing-risk', h: 'What the model says about funding and risk', los: [0], blocks: [
      { p: 'A window cleaner needs a ladder and a bucket. A ferry company needs a $40 million ship before it sells one ticket. The business model decides how much money a company must raise before it earns, and how badly it is hurt when sales fall.' },
      { h3: 'Funding needs' },
      { p: 'Two features matter most. The first is **asset intensity**: how much must be spent on buildings, machines or stock for each dollar of sales. A company that needs little is called **asset-light**. The second is **timing**: whether customers pay before or after the company pays its own bills.' },
      { eg: 'Suppose two companies each want $10 million of extra yearly sales. A hotel owner needs $1.20 of buildings per dollar of sales, so it must find `1.20 × 10 = $12` million. A firm that only manages hotels for their owners needs $0.10, or `0.10 × 10 = $1` million. Same growth, very different funding.' },
      { table: { caption: 'From business model to funding', head: ['Model', 'Where money is tied up', 'Usual funding'], rows: [
        ['Asset-heavy, steady demand (utility, pipelines)', 'Long-lived equipment', 'A lot of debt: assets and steady cash support it'],
        ['Retailer', 'Stock and shops', 'Suppliers’ credit, bank loans, leases'],
        ['Subscription, still growing', 'Winning customers', 'Mainly equity: cash comes later and little can be pledged to lenders'],
        ['Early platform or new technology', 'Losses while the network builds', 'Equity from venture investors'],
        ['Franchisor or licensor', 'Very little', 'Its own cash; franchisees fund the outlets']
      ] } },
      { p: 'Payment timing can help or hurt. A gym that collects a year’s fee in January is funded by its own members. A builder paid 90 days after the work is done must fund the gap. The earlier Working Capital and Liquidity chapter measures this with the cash conversion cycle.' },
      { h3: 'Three layers of risk' },
      { p: 'When asked what could go wrong, work from the outside in.' },
      { list: [
        '**Macro risk** comes from the whole economy: recession, interest rates, exchange rates, politics. A **cyclical** business, such as a luxury hotel, feels it far more than a **defensive** one, such as a food shop.',
        '**Industry risk** hits all companies of one kind: new technology, new rules, new rivals, changing tastes.',
        '**Company risk** belongs to one business: losing a big customer, a product that fails, weak management, a poor location, or an unproven model.'
      ] },
      { h3: 'Two amplifiers: operating and financial leverage' },
      { p: 'The same fall in sales does not hurt every company equally. **Operating leverage** comes from fixed operating costs, which stay when sales fall. **Financial leverage** comes from interest on debt, which must also be paid whatever happens. The first is chosen with the business model and the second with the funding.' },
      { formula: 'DOL = (Sales − Variable costs) ÷ Operating income; DFL = Operating income ÷ (Operating income − Interest); DTL = DOL × DFL', name: 'Degrees of operating, financial and total leverage', vars: [['DOL', '% change in operating income for a 1% change in units sold'], ['DFL', '% change in pre-tax profit for a 1% change in operating income'], ['DTL', '% change in pre-tax profit for a 1% change in units sold']], where: 'With a constant tax rate, net income changes by the same percentage as pre-tax profit.' },
      { worked: { title: 'Worked example: two courier companies, one bad year', setup: 'Both have sales of $100 million and operating income of $20 million. Ownvan owns its vans and employs its drivers: variable costs are $30 million and fixed costs $50 million. Flexvan pays contractors per parcel: variable costs are $70 million and fixed costs $10 million. Parcels fall by 10%. Ownvan also pays $8 million of interest.',
        steps: [
          'Ownvan: contribution is `100 − 30 = $70` million, so `DOL = 70 ÷ 20 = **3.5**`',
          'Flexvan: contribution is `100 − 70 = $30` million, so `DOL = 30 ÷ 20 = **1.5**`',
          'Ownvan after the fall: `70 × 0.90 − 50 = $13` million, down 35%, which is `3.5 × 10%`',
          'Flexvan after the fall: `30 × 0.90 − 10 = $17` million, down 15%, which is `1.5 × 10%`',
          'Ownvan with interest: `DFL = 20 ÷ (20 − 8) = 1.67` and `DTL = 3.5 × 1.6667 = 5.83`',
          'Ownvan’s pre-tax profit goes from `20 − 8 = $12` million to `13 − 8 = $5` million, down **58.3%**'
        ],
        answer: 'Two companies with the same sales, the same profit and the same bad year, but one falls more than twice as far, because of its fixed costs. Debt then multiplies the damage. In a good year the same figures work in Ownvan’s favour.' } },
      { trap: 'Leverage magnifies gains and losses alike, and it is not good or bad in itself. DOL also depends on where you start: the nearer to breakeven, the higher it is.' },
      { p: 'This gives a simple rule. A model that already has high operating leverage or cyclical demand should usually be careful with debt. A steady, asset-heavy model can carry more. The Capital Structure chapter explains how a company settles on the amount.' },
      { key: 'Asset intensity and payment timing decide how much funding a model needs. Fixed operating costs and fixed interest decide how violently its profit moves when sales change.' }
    ] },

    { id: 'case-brindle', h: 'Putting it together: Brindle Coffee from model to numbers', los: [0, 1], blocks: [
      { p: 'An analyst who understands a business model should be able to build a rough income statement from it. We now do that for Brindle in its third year. Start with the model in words.' },
      { table: { caption: 'Brindle Coffee’s business model on one page', head: ['Question', 'Answer'], rows: [
        ['Who', 'Households of about two that want café-style coffee at home'],
        ['What', 'A small machine and single-cup pods'],
        ['Where', 'Own website for machines and pods; supermarkets for pods'],
        ['How much', 'Razor and blade: machine $70, pods $0.60'],
        ['How', 'Roasts coffee itself; machines made by another factory'],
        ['Type', 'Conventional manufacturer, with direct online sales and a consumable that repeats']
      ] } },
      { p: 'The facts for the year: an average of 40,000 active website households, each buying 600 pods; 10 million more pods sold through supermarkets; 20,000 new machines sold; $110 of marketing for each new household; other fixed costs of $3.52 million; and $10 million of debt at 6%.' },
      { worked: { title: 'Worked example: building the income statement', setup: 'Use the prices and unit costs from the earlier sections: a website pod sells at $0.60 and costs $0.32 in all; a supermarket pod brings in $0.42 and costs $0.26; a machine sells at $70 and costs $100. Amounts are in $ million, so 20,000 machines are written as 0.02 million.',
        steps: [
          'Website pods sold: `40,000 × 600 = 24` million. Revenue `24 × 0.60 = 14.40`',
          'Supermarket pods: `10 × 0.42 = 4.20`. Machines: `0.02 × 70 = 1.40`',
          'Total revenue: `14.40 + 4.20 + 1.40 = **20.00**`',
          'Variable costs: `24 × 0.32 + 10 × 0.26 + 0.02 × 100 = 7.68 + 2.60 + 2.00 = 12.28`',
          'Contribution: `20.00 − 12.28 = **7.72**`',
          'Marketing: `0.02 × 110 = 2.20`. Other fixed costs: 3.52',
          'Operating income: `7.72 − 2.20 − 3.52 = **2.00**`',
          'Interest: `10 × 0.06 = 0.60`, so pre-tax profit is `2.00 − 0.60 = **1.40**`'
        ],
        answer: 'Brindle makes a 10% operating margin. Every line came from the business model, so when a fact about the model changes you know which line to change.' } },
      { fig: { type: 'bars', title: 'Contribution by product in dollars: the pods carry the machine', unit: 'million', dp: 2, items: [['Website pods', 6.72], ['Supermarket pods', 1.60], ['Machines', -0.60]], note: 'Adds to 7.72. Machines lose money by design.' } },
      { h3: 'What the numbers reveal' },
      { p: '**Standing still is expensive.** With 4% churn a month, Brindle loses about `0.04 × 40,000 = 1,600` households a month, or `1,600 × 12 = 19,200` a year. It won 20,000, so the base grew by only about 800. Nearly all of its $2.2 million of marketing went on replacing people who left.' },
      { p: '**Loyalty is worth more than advertising.** If churn fell to 3%, it would lose `0.03 × 40,000 × 12 = 14,400` a year, and the same marketing would add 5,600 households, not 800. The average stay would rise from 25 months to 33.3.' },
      { p: '**Growth uses cash first.** Each new household costs $140 up front, so winning 20,000 took `20,000 × 140 = $2,800,000`, with a ten-month wait for payback. If Brindle tried to double its growth, it would need more funding, although every household is profitable in the end.' },
      { worked: { title: 'Worked example: how risky is it?', setup: 'All volumes fall by 10%. Marketing and other fixed costs are already committed for the year. Amounts are in $ million.',
        steps: [
          '`DOL = 7.72 ÷ 2.00 = 3.86`',
          'Contribution falls by `0.10 × 7.72 = 0.772`, so operating income becomes `2.00 − 0.772 = 1.228`, down `38.6%`',
          '`DFL = 2.00 ÷ 1.40 = 1.43`',
          'Pre-tax profit becomes `1.228 − 0.60 = 0.628`, down `0.772 ÷ 1.40 = **55.1%**`'
        ],
        answer: 'A 10% fall in sales would cut pre-tax profit by more than half. Brindle’s product feels safe, but its fixed costs, its marketing and its debt make its profit fragile.' } },
      { h3: 'The analyst’s summary' },
      { list: [
        '**Strengths**: a clear proposition (a cup for $0.79 against $3.50), good contribution per website pod, repeat purchases, a direct relationship with customers.',
        '**Weak points**: high churn, no network effect, and pods that another firm could copy.',
        '**What to watch**: churn, marketing cost per new household, pods per household, and the split between website and supermarket sales. These move before profit does.'
      ] },
      { tip: 'For any company in a question, run the same order: who pays, for what, through which channel, priced how, delivered how. Then name the type, find the contribution per unit, and ask what makes it fail. Most answers appear by the third step.' },
      { key: 'A business model you understand can be turned into numbers line by line, and the numbers then show which feature of the model matters most.' }
    ] }
  ],
  recap: [
    'A business model says who the customers are, what they are offered, where they are reached, how much they pay and how the company delivers; it is not a forecast, a strategy or a business plan.',
    'The value proposition is why a customer prefers this offering to the next best choice, taking price into account.',
    'The value chain is the set of activities inside one company that create value; the supply chain runs across many companies.',
    'Direct sales keep more of each price but bring fixed costs; intermediaries take a cut in return for reach.',
    'Cost-based pricing adds a mark-up to cost; value-based pricing starts from the customer’s benefit and needs a differentiated product.',
    'Price discrimination can be tiered (volume or version), dynamic (time and demand) or by auction.',
    'Bundling, razor-and-blade and optional pricing look at several products together, so profit must be judged on the whole set.',
    'Penetration pricing, freemium and hidden revenue give up price now for size; freemium is paid by some users and hidden revenue by a third party.',
    'Subscriptions, leases, licences and franchises sell use instead of ownership; franchising grows a brand with other people’s capital.',
    'Contribution margin is price minus variable cost, and breakeven quantity is fixed costs divided by it.',
    'Conventional models have variations: private label, licensing, value-added reseller and franchise.',
    'Marketplaces introduce named sellers for a commission, aggregators sell others’ supply under their own brand, and affiliates earn by sending buyers.',
    'Network effects raise the value to each user as more join, which is different from economies of scale, where cost per unit falls.',
    'Fixed operating costs create operating leverage and fixed interest creates financial leverage; both magnify gains and losses.'
  ],
  formulas: [
    ['Mark-up', 'Markup = (Price − Cost) ÷ Cost'],
    ['Margin', 'Margin = (Price − Cost) ÷ Price'],
    ['Contribution margin', 'CM = P − V; CM ratio = (P − V) ÷ P'],
    ['Operating breakeven quantity', 'Q_BE = F ÷ (P − V)'],
    ['Breakeven revenue', 'Breakeven revenue = F ÷ CM ratio'],
    ['Customer lifetime value (simple)', 'LTV = (Monthly contribution per customer) ÷ (Monthly churn rate)'],
    ['Take rate', 'Take rate = Marketplace revenue ÷ Gross merchandise value'],
    ['Possible connections among n users', 'Connections = n × (n − 1) ÷ 2'],
    ['Degree of operating leverage', 'DOL = (Sales − Variable costs) ÷ Operating income'],
    ['Degree of financial leverage', 'DFL = Operating income ÷ (Operating income − Interest)'],
    ['Degree of total leverage', 'DTL = DOL × DFL']
  ],
  glossary: [
    ['Business model', 'A clear account of who a company serves, what it offers, how it sells, charges and delivers, and why that leaves a profit.'],
    ['Value proposition', 'The mix of features, service and price that makes a target customer choose one offering over the alternatives.'],
    ['Value chain', 'The linked activities within a company that turn inputs into something customers value.'],
    ['Channel strategy', 'How a company sells to its customers and delivers to them.'],
    ['Disintermediation', 'Cutting out the middlemen between producer and customer.'],
    ['Drop shipping', 'Selling online while the manufacturer or wholesaler ships straight to the customer.'],
    ['Omnichannel', 'Online and physical channels joined together so that the customer can move between them.'],
    ['Price discrimination', 'Charging different prices for much the same product for reasons other than cost.'],
    ['Tiered pricing', 'Different rates at different volumes or for different versions.'],
    ['Dynamic pricing', 'Prices that change with time, demand and spare capacity.'],
    ['Bundling', 'Selling several products together for one price.'],
    ['Razor-and-blade pricing', 'A cheap durable item with a profitable consumable bought again and again.'],
    ['Penetration pricing', 'A low starting price to win volume and market share quickly.'],
    ['Freemium', 'A free basic version with a paid upgrade that some users choose.'],
    ['Hidden revenue', 'A service that is free to its users because a third party, such as an advertiser, pays.'],
    ['Franchising', 'Letting independent owners run outlets under a brand and its methods in return for fees.'],
    ['Unit economics', 'The revenue and costs that belong to one unit, such as one product or one customer.'],
    ['Contribution margin', 'Price minus variable cost, which goes first to fixed costs and then to profit.'],
    ['Churn', 'The share of customers who leave in a period.'],
    ['Private label', 'Goods made by one company and sold under the name of another, often a retailer.'],
    ['Value-added reseller', 'A company that resells a product with installation, customising or support added.'],
    ['Network effect', 'A service becoming more valuable to each user as more people use it.'],
    ['Platform', 'A business that creates value by letting groups of users deal with each other.'],
    ['Crowdsourcing', 'A model in which users or the public contribute directly to the product.'],
    ['Operating leverage', 'The extent to which fixed operating costs magnify changes in sales into larger changes in operating income.']
  ],
  checks: [
    ['0.6*0.3', '0.18'], ['0.6-0.24-0.08', '0.28'], ['0.6*0.7', '0.42'], ['0.6*0.7-0.26', '0.16'], ['420000/(0.28-0.16)', '3,500,000'],
    ['600*3', '1,800'], ['70/1800', '0.04'], ['0.6+0.15+70/1800', '0.79'], ['3.5-(0.75+70/1800)', '2.71'], ['0.11+0.06+0.07', '0.24'],
    ['5000*1.4', '7,000'], ['8000+1500*4', '14,000'], ['8000+1500*4/2', '11,000'], ['8000+1500*2-5000', '6,000'], ['(1-1/1.4)*100', '28.57%'], ['5000/0.6', '8,333.33'],
    ['100*11', '1,100'], ['200*6', '1,200'], ['100*11+100*6', '1,700'], ['500/1200*100', '42%'],
    ['4000*0.48', '1,920'], ['1500*0.42', '630'], ['550+1920+630', '3,100'], ['3100/6500', '0.4769'], ['6500*0.42', '2,730'],
    ['5*55*80', '22,000'], ['2*100*80', '16,000'], ['5*55*80+2*100*80', '38,000'], ['5*75*60', '22,500'], ['5*75*60+2*100*110', '44,500'], ['5*75*60+2*100*110-55*400-16000', '6,500'],
    ['Math.max(100,2*50)+Math.max(90,2*40)', '190'], ['2*Math.min(100+40,50+90)', '280'],
    ['30/14', '2.14'], ['36*50*0.28', '504'], ['36*14-30', '474'], ['18*14-30', '222'],
    ['1.5e6*(3-2)/(2.6-1.8)', '1,875,000'], ['0.03*2e6', '60,000'], ['60000*5', '300,000'], ['2e6*0.04', '80,000'], ['2e6*(0.03*4.5-0.04)', '190,000'], ['0.04/4.5*100', '0.89%'], ['0.2/4.5*100', '4.44%'],
    ['1000*300', '300,000'], ['1000*144', '144,000'], ['300/12', '25'],
    ['0.15*800000', '120,000'], ['3e6/6e5*0.15*8e5', '600,000'], ['0.05*8e5+3000', '43,000'], ['3e6/5e4*(43000-13000)', '1,800,000'],
    ['0.28/0.6*100', '46.67%'], ['3.36e6/0.28', '12,000,000'], ['3.36e6/(0.28/0.6)', '7,200,000'], ['3.36e6/0.28/600', '20,000'],
    ['14/0.04', '350'], ['14/0.04-140', '210'], ['140/14', '10'],
    ['3/50*100', '6%'], ['(6-3)/6*100', '50%'], ['10*9/2', '45'], ['20*19/2', '190'], ['15*14/2', '105'],
    ['70/20', '3.5'], ['30/20', '1.5'], ['(20-(63-50))/20*100', '35%'], ['(20-(27-10))/20*100', '15%'], ['20/12', '1.67'], ['70/12', '5.83'], ['(12-5)/12*100', '58.3%'],
    ['24*0.6', '14.40'], ['10*0.42', '4.20'], ['14.4+4.2+1.4', '20.00'], ['24*0.32', '7.68'], ['24*0.32+10*0.26+2', '12.28'], ['24*0.28+10*0.16-20000*30/1e6', '7.72'], ['24*0.28', '6.72'], ['10*0.16', '1.6'],
    ['7.72-2.2-3.52', '2.00'], ['2-0.6', '1.40'], ['0.04*40000*12', '19,200'], ['0.03*40000*12', '14,400'], ['20000-14400', '5,600'], ['1/0.03', '33.3'], ['20000*140', '2,800,000'],
    ['7.72/2', '3.86'], ['2-0.772', '1.228'], ['0.772/2*100', '38.6%'], ['2/1.4', '1.43'], ['1.228-0.6', '0.628'], ['(1.4-0.628)/1.4*100', '55.1%']
  ]
});
