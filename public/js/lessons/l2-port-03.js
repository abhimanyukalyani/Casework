/* Level II Portfolio Construction, Learning Module 3: Exchange-Traded Funds: Mechanics and Applications.
   Original teaching text written for this site. */
LESSON('r2-port-03', {
  minutes: 115,
  why: 'An exchange-traded fund looks like a share and behaves like a fund, and the machinery that joins the two is what this chapter explains. Once you understand how new ETF shares are made and cancelled, the rest follows: why the price stays near the value of the holdings, why it sometimes does not, what an ETF really costs, and which risks come with the wrapper rather than with the market. Portfolio managers use ETFs for jobs from investing spare cash to replacing a fired manager, so the last part is about picking the right fund for the job.',
  before: ['r1-equity-03', 'r1-port-03'],
  outcomes: [
    'Explain how ETF shares are created and redeemed, and the part that authorised participants play in keeping price and value together',
    'Describe how ETF shares trade and settle between investors in the secondary market',
    'Describe what makes an ETF’s return differ from its index, and tell tracking error apart from tracking difference',
    'Describe the factors that widen or narrow an ETF’s bid-ask spread',
    'Describe why an ETF can trade at a premium or a discount to net asset value, and calculate the gap',
    'Describe the full cost of owning an ETF, including tax, and work it out for a given holding period',
    'Describe the risks that come with ETFs, from counterparties and closures to leveraged and inverse funds',
    'Identify and describe how portfolio managers use ETFs, and choose a suitable fund for a stated need'
  ],
  sections: [
    { id: 'two-markets', h: 'One fund, two markets', los: [0, 1], blocks: [
      { p: 'A traditional **mutual fund** has one way in and one way out. You send money to the fund company, it issues new shares to you at that day’s closing value, and when you leave it cancels the shares and pays you. Every investor deals with the fund itself, and only once a day.' },
      { p: 'An **exchange-traded fund (ETF)** splits that job in two. Ordinary investors buy and sell existing ETF shares from each other on an exchange, all day, at whatever price the market sets. Only a few approved trading firms deal with the fund itself. They bring new shares into existence or cancel them, in very large blocks.' },
      { fig: { type: 'sides', title: 'The two markets for one ETF', left: ['Primary market', ['Who: authorised participants and the ETF’s sponsor', 'What: new shares created, old shares redeemed', 'Size: large blocks called creation units', 'Price: net asset value at the end of the day']], right: ['Secondary market', ['Who: any investor, through a broker', 'What: existing shares change hands', 'Size: from one share up', 'Price: the market price at that moment']] } },
      { def: ['Net asset value (NAV) per share', 'The value of everything the fund owns, minus what it owes, divided by the number of fund shares outstanding. It is struck once a day, normally at the market close.'] },
      { p: 'The company that sets up and runs the ETF is the **sponsor** (also called the issuer or the ETF manager). Most ETFs are index funds: the sponsor promises to deliver the return of a named index, before costs. Active ETFs exist too, and they use the same machinery, but the index fund is the case to keep in mind.' },
      { table: { caption: 'Three listed or pooled funds compared', head: ['Feature', 'Mutual fund (open-ended)', 'ETF', 'Closed-end fund'], rows: [
        ['Who you trade with', 'The fund', 'Another investor or a market maker', 'Another investor or a market maker'],
        ['When', 'Once a day', 'All day', 'All day'],
        ['Price you get', 'NAV', 'Market price, usually close to NAV', 'Market price, often far from NAV'],
        ['Number of shares', 'Changes with every net flow', 'Changes through creation and redemption', 'Broadly fixed'],
        ['What holds price near NAV', 'You deal at NAV itself', 'Arbitrage by authorised participants', 'Nothing direct']
      ] } },
      { p: 'The last row is the heart of it. A closed-end fund also trades on an exchange, but nobody can hand its shares back for the underlying holdings, so its price can sit 10% below NAV for years. An ETF has a repair mechanism, and the next three sections take it apart.' },
      { eg: 'Think of gift cards for a shop. If people could trade the cards but never swap them at the shop, a card for 50 might sell for 43. If a few wholesalers may swap a box of cards for goods, or goods for a box of cards, at any time, the price can never drift far from 50. The authorised participant is the wholesaler.' },
      { p: 'Throughout the chapter we follow two invented funds. The **Halden 200 ETF** holds 200 large, heavily traded companies in its home market, has a NAV of 50.00 a share and charges 0.10% a year. The **Harbour Emerging ETF** holds shares from many smaller and less liquid foreign markets, has a NAV of 30.00 and charges 0.35% a year.' },
      { trap: 'When one investor buys ETF shares from another on the exchange, no money reaches the fund and the fund buys nothing. Only a creation or a redemption changes the number of shares and the size of the fund.' },
      { key: 'Investors trade ETF shares with each other in the secondary market; only authorised participants create or redeem shares with the fund in the primary market.' }
    ] },

    { id: 'creation-redemption', h: 'Creation and redemption, step by step', los: [0], blocks: [
      { p: 'An **authorised participant (AP)** is a large broker-dealer or bank that has signed an agreement with the sponsor allowing it to create and redeem shares. Many APs are also **market makers**, firms that quote prices to buy and sell all day, but the two roles are different, and a market maker without an AP agreement can use an AP as its agent. The AP is not paid by the fund. It is under no duty to act, and it acts when it can earn a profit or serve a client.' },
      { def: ['Creation unit', 'The block of ETF shares in which the fund deals with APs. Common sizes run from 25,000 to 200,000 shares, and 50,000 is typical.'] },
      { def: ['Creation basket', 'The list of securities, with exact quantities, that an AP must deliver to receive one creation unit. The sponsor publishes it every morning. The **redemption basket** lists what an AP receives when it hands a unit back; it is often the same list but does not have to be.'] },
      { h3: 'Creating new shares' },
      { fig: { type: 'flow', title: 'How new ETF shares are born', steps: [['1. Basket published', 'Before the open, the sponsor lists the securities and quantities for one creation unit'], ['2. Demand appears', 'Investors want more ETF shares than sellers offer'], ['3. AP buys the basket', 'It buys the listed securities in the market, on its own account'], ['4. Swap with the fund', 'It delivers the basket and receives ETF shares of equal value, at NAV'], ['5. Shares reach investors', 'It sells the new shares in the market, or already has']] } },
      { p: 'This is an **in-kind** exchange: securities for shares, not cash for shares. Two bundles of equal value change hands, and both are valued at the same end-of-day NAV, so the swap itself makes nobody richer. The AP’s profit comes from the prices at which it bought the basket and sold the ETF shares during the day.' },
      { worked: { title: 'Worked example: one creation unit of the Halden 200 ETF', setup: 'A creation unit is 50,000 shares and NAV is 50.00. The published basket is worth $2,495,000 at closing prices. Any difference is settled with a small cash amount.',
        steps: [
          'Value of the ETF shares received: `50,000 × $50.00 = **$2,500,000**`',
          'Value of the securities delivered: `$2,495,000`',
          'Balancing cash paid by the AP: `$2,500,000 − $2,495,000 = **$5,000**`'
        ],
        answer: 'The AP hands over $2,495,000 of shares plus $5,000 and receives 50,000 ETF shares worth the same. The cash piece, called the balancing amount or cash component, covers items that cannot be delivered as shares, such as dividends the fund has received but not yet paid out, and rounding.' } },
      { p: 'After the swap the fund is larger by $2,500,000 and has 50,000 more shares, so NAV per share is unchanged. Existing holders are not diluted, because the newcomer paid exactly the value of a share for each share.' },
      { h3: 'Redeeming shares' },
      { p: 'Redemption runs the film backwards. When investors want to sell more than buyers will take, the AP buys ETF shares in the market, collects a full creation unit, hands it to the fund and receives the redemption basket. The fund cancels the shares. The AP then sells the securities it received.' },
      { table: { caption: 'Who gives what to whom', head: ['', 'Creation', 'Redemption'], rows: [
        ['AP gives the fund', 'Basket of securities (plus a little cash)', 'ETF shares in unit size'],
        ['Fund gives the AP', 'New ETF shares in unit size', 'Basket of securities (plus a little cash)'],
        ['ETF shares outstanding', 'Rise', 'Fall'],
        ['Fund assets', 'Rise', 'Fall'],
        ['NAV per share', 'Unchanged', 'Unchanged'],
        ['Usual trigger', 'ETF price above NAV, or strong demand', 'ETF price below NAV, or strong selling']
      ] } },
      { h3: 'Baskets that are not a perfect slice' },
      { p: 'For a fund like Halden 200 the basket is simply a tiny copy of the portfolio. For a bond fund with thousands of holdings, that would be impossible to deliver, so the sponsor lists a smaller, representative set of bonds that match the fund’s duration, sector and rating mix. Baskets agreed this way for a particular order are called **custom baskets**, and they can also help the sponsor nudge the portfolio towards its target.' },
      { p: 'Some funds create and redeem in **cash**. This is common where foreigners cannot freely transfer shares in kind, for some emerging markets and bank loans, and for funds built on derivatives. The AP pays cash and the fund does the buying. The AP then pays a larger fee, meant to cover the fund’s own trading costs.' },
      { p: 'Either way the AP pays the fund a **creation or redemption fee**, usually a flat sum for each order. It covers processing and settlement, and it is one of the costs that end up inside the ETF’s bid-ask spread.' },
      { trap: 'The AP does not hold shares of the fund on behalf of the public, does not manage the fund and does not set the NAV. It is an independent trader using its own money. It also receives no fee from the sponsor for creating shares.' },
      { key: 'In a creation the AP delivers a basket of securities and receives new ETF shares of equal value at NAV; a redemption is the same swap in reverse.' }
    ] },

    { id: 'arbitrage-gap', h: 'The arbitrage that keeps price close to value', los: [0, 4], blocks: [
      { p: 'During the day the NAV is out of date, because it was struck at last night’s close. So data firms recalculate the value of the published basket every few seconds from live prices. This running estimate is the **indicated NAV (iNAV)**, also called the intraday or indicative NAV. If the ETF’s price strays far from the live value of the basket, an AP can trade one against the other.' },
      { list: [
        '**ETF too expensive (premium).** The AP buys the cheap thing, the basket, and sells the dear thing, the ETF. It then swaps the basket for new ETF shares to deliver to its buyers. Buying pushes the basket up and selling pushes the ETF down.',
        '**ETF too cheap (discount).** The AP buys the ETF and sells the basket short. It redeems the ETF shares for the basket and uses those securities to close the short sales. Buying pushes the ETF up and selling pushes the basket down.'
      ] },
      { p: 'In both cases the trades push the two prices together. That is why it is called self-correcting: the wider the gap, the larger the reward for closing it.' },
      { worked: { title: 'Worked example: closing a premium in Halden 200', setup: 'iNAV is 50.00 and investors are paying 50.25 for the ETF. For one unit of 50,000 shares, the AP’s costs for each ETF share are 0.03 to buy the basket, 0.02 for the creation fee and 0.01 to sell the ETF.',
        steps: [
          'Gross gain for each share: `50.25 − 50.00 = 0.25`',
          'Gross gain on the unit: `50,000 × $0.25 = $12,500`',
          'Cost for each share: `0.03 + 0.02 + 0.01 = 0.06`',
          'Cost on the unit: `50,000 × $0.06 = $3,000`',
          'Profit: `$12,500 − $3,000 = **$9,500**`'
        ],
        answer: 'The AP earns $9,500 with almost no market risk, because it bought the basket and sold the ETF at the same moment. Others will do the same until the premium shrinks to about the cost of the trade.' } },
      { worked: { title: 'Worked example: closing a discount', setup: 'Later the ETF trades at 49.80 while iNAV is still 50.00. Costs are again 0.06 a share.',
        steps: [
          'Buy 50,000 ETF shares at 49.80 and sell short the basket at 50.00: gross gain `50,000 × ($50.00 − $49.80) = $10,000`',
          'Subtract costs: `$10,000 − $3,000 = **$7,000**`',
          'At the end of the day, redeem the ETF shares, receive the basket and return the borrowed securities'
        ],
        answer: 'The AP makes $7,000 and 50,000 ETF shares disappear. Supply falls, which supports the price.' } },
      { h3: 'The band where nothing happens' },
      { p: 'If the ETF traded at 50.04, the gross gain of 0.04 would not cover the cost of 0.06, so no AP would act. The cost of doing the arbitrage therefore draws a band around iNAV inside which the price can wander freely. This is the **arbitrage gap**.' },
      { formula: 'iNAV − c ≤ ETF price ≤ iNAV + c', name: 'The arbitrage band', vars: [['iNAV', 'live value of the basket for one ETF share'], ['c', 'arbitrage cost for one ETF share: trading the basket, the creation or redemption fee, trading the ETF, hedging and a required profit']] },
      { worked: { title: 'Worked example: two funds, two bands', setup: 'Arbitrage costs 0.06 a share for Halden 200 (iNAV 50.00) and 0.24 a share for Harbour Emerging (iNAV 30.00).',
        steps: [
          'Halden 200: from `50.00 − 0.06 = 49.94` to `50.00 + 0.06 = 50.06`',
          'As a percentage: `0.06 ÷ 50.00 = **0.12%**` either side',
          'Harbour Emerging: from `30.00 − 0.24 = 29.76` to `30.00 + 0.24 = 30.24`',
          'As a percentage: `0.24 ÷ 30.00 = **0.80%**` either side'
        ],
        answer: 'The emerging market fund can drift nearly seven times as far before anyone corrects it. Nothing is wrong with the fund: its basket is simply dearer to trade.' } },
      { p: 'The band widens when the securities are costly to trade, when their markets are closed, when short selling is hard or when prices are jumping about. In a crisis APs may step back, and the band can become very wide for a while.' },
      { tip: 'For any arbitrage question say two words: "buy cheap". If the ETF is above iNAV, the basket is cheap, so buy it and create. If the ETF is below iNAV, the ETF is cheap, so buy it and redeem.' },
      { key: 'An ETF price above iNAV leads to creations and a price below it leads to redemptions, but only once the gap is larger than the cost of the arbitrage.' }
    ] },

    { id: 'cost-and-tax', h: 'Why swapping in kind saves cost and tax', los: [0, 5], blocks: [
      { p: 'The in-kind swap does more than police the price. It moves the cost of people coming and going away from the investors who stay.' },
      { h3: 'Who pays for the trading' },
      { p: 'In a mutual fund, money arriving or leaving forces the fund to trade, and the trading cost comes out of the shared pool. In an ETF the AP does that trading with its own money, and the person who wanted to trade pays for it through the bid-ask spread.' },
      { worked: { title: 'Worked example: a large withdrawal from a mutual fund', setup: 'A mutual fund has $1,000 million. Investors withdraw $100 million. Selling stocks costs the fund 0.15% of the amount sold. The stocks sold had cost the fund 60% of their present value.',
        steps: [
          'Trading cost: `$100 million × 0.0015 = $150,000`',
          'Spread over the $900 million that stays: `0.15 ÷ 900 = **0.0167%**` of each remaining holding',
          'Gain realised by the sales: `$100 million × (1 − 0.60) = $40 million`',
          'If that gain is paid out to those who stay, a holder with $90,000 receives a taxable distribution of `$90,000 × 40 ÷ 900 = **$4,000**`',
          'At a 20% tax rate the bill is `$4,000 × 0.20 = **$800**`'
        ],
        answer: 'The remaining holder sold nothing and still owes $800 of tax, plus a share of the trading cost. Someone else’s exit created both.' } },
      { p: 'For an ETF, the same exit happens on the exchange. The sellers sell to other investors, or to an AP that redeems in kind. The fund hands over securities, not cash, so it does not have to sell anything in the market.' },
      { h3: 'Tax fairness and tax efficiency' },
      { def: ['Tax fairness', 'The person who trades bears the tax caused by the trade. An ETF holder who stays is not handed a capital gain because other holders left.'] },
      { def: ['Tax efficiency', 'The fund avoids realising gains at all, so holders can put off tax until they sell their own shares. In-kind redemption is the main tool.'] },
      { p: 'The efficiency comes from a rule found in some tax systems, most importantly the United States: when a fund hands over securities to meet a redemption in kind, it generally does not count as a sale that triggers a taxable gain for the fund’s holders.' },
      { p: 'The manager may also choose which **tax lots** (parcels of the same security bought on different days at different prices) to hand over. It picks the lots with the lowest cost, because those carry the largest built-in gains.' },
      { worked: { title: 'Worked example: handing over the low-cost lots', setup: 'The fund holds 4,500 shares of one company, now at $80, in three lots: 1,000 bought at $30, 1,500 bought at $55 and 2,000 bought at $78. A redemption basket needs 2,500 shares.',
        steps: [
          'Built-in gain in lot 1: `1,000 × ($80 − $30) = $50,000`',
          'Built-in gain in lot 2: `1,500 × ($80 − $55) = $37,500`',
          'Built-in gain in lot 3: `2,000 × ($80 − $78) = $4,000`',
          'Hand over lots 1 and 2, exactly 2,500 shares. The gain that leaves the fund: `$50,000 + $37,500 = **$87,500**`',
          'Gain still inside the fund: `$4,000`'
        ],
        answer: 'If the company later drops out of the index and the fund must sell its 2,000 shares, it realises only $4,000 instead of a share of the original $91,500. The redemption has washed $87,500 of future taxable gains out of the fund.' } },
      { p: 'The AP takes the securities at today’s value, so it does not inherit the fund’s old gain. That is why the arrangement costs the AP nothing and helps the fund.' },
      { list: [
        '**It postpones tax, it does not cancel it.** When you sell your own ETF shares at a profit, you pay tax on that profit.',
        '**It works less well without in-kind swaps.** Funds that redeem in cash, and funds that hold futures or swaps, must realise gains to raise the money.',
        '**It depends on the country.** Where a mutual fund’s internal gains are not taxed in holders’ hands anyway, the ETF has little or no advantage.'
      ] },
      { trap: 'Tax fairness and tax efficiency are different answers. "Other people’s exits do not create a tax bill for me" is fairness. "The fund rids itself of low-cost lots so that fewer gains are ever distributed" is efficiency.' },
      { key: 'In-kind redemption makes the trader bear trading costs and tax (fairness) and lets the fund shed low-cost lots without realising the gain (efficiency).' }
    ] },

    { id: 'trading-settlement', h: 'Trading and settlement in the secondary market', los: [1], blocks: [
      { p: 'For an investor, an ETF trades like a share. You place an order with a broker, it is matched on an exchange or by a dealer, and you can use market orders, limit orders, stop orders, margin and, in most markets, short sales. These order types were covered at Level I and work the same way here.' },
      { p: 'Behind the scenes, most trades meet a **market maker**, who quotes a bid and an ask and hopes to buy and sell in roughly equal amounts. If orders are one-sided, the market maker ends up long or short ETF shares. It hedges with the basket, a future or a similar ETF, and at the end of the day it may use an AP to create or redeem and flatten its position.' },
      { h3: 'Two layers of liquidity' },
      { p: 'A share in an ordinary company is only as liquid as its own trading. An ETF has a second layer, the liquidity of what it holds, because more ETF shares can be made whenever the basket can be bought. A fund that trades little can still absorb a large order at a fair price if its holdings are liquid.' },
      { worked: { title: 'Worked example: an order bigger than the day’s volume', setup: 'A new ETF trades about 20,000 shares a day at 40.00. An investor wants 500,000 shares. The holdings are large companies that together trade $30,000 million a day.',
        steps: [
          'Order as a multiple of ETF volume: `500,000 ÷ 20,000 = 25` days of trading',
          'Value of the order: `500,000 × $40 = $20 million`',
          'Order as a share of trading in the holdings: `20 ÷ 30,000 = **0.07%**`'
        ],
        answer: 'On the screen the order looks impossible, yet the holdings would hardly notice it. The investor should ask an ETF dealer or AP for a quote, and the dealer buys the basket and creates the shares.' } },
      { trap: 'Low average daily volume does not by itself make an ETF illiquid. The exam likes a fund with thin trading and very liquid holdings: the holdings set the limit.' },
      { h3: 'Practical trading advice' },
      { list: [
        '**Avoid the first and last minutes of the session.** At the open some holdings have not traded yet, so market makers quote wide. Near the close they are short of time to hedge.',
        '**For foreign holdings, trade when the home market is open.** The basket can then be priced and hedged, and spreads are tighter.',
        '**Use limit orders.** A market order in a thin book can fill far from fair value.',
        '**For big orders, call a dealer.** Many institutional ETF trades are negotiated off the exchange, against a quote for the full size, or as an agency order where the client pays the dealer’s actual cost of creation plus a commission.'
      ] },
      { h3: 'Settlement' },
      { p: '**Settlement** is the moment when shares and cash actually change hands. In the United States, exchange trades in ETFs clear through a central clearing house that nets each firm’s buys and sells. Ownership is then recorded at one central depository. The standard cycle there has been one business day after the trade, `T+1`, since 2024, and some other large markets have used `T+2` or are moving from it to `T+1`.' },
      { p: 'Market makers are given a little longer to deliver ETF shares they have sold. Creating shares takes time, so a market maker may sell today and deliver only when its creation order settles. This helps liquidity but means ETF trades that have not yet been delivered are common, and it is one reason some ETFs show a large short interest that is mostly market makers waiting for new shares.' },
      { p: 'Europe is more fragmented. The same ETF is often listed on several exchanges, in several currencies, and settles through several national depositories. Much of the volume is negotiated directly between institutions. Quoted spreads can therefore be wider and total volume harder to see than for a similar fund in the United States.' },
      { table: { caption: 'Trading and settlement in two regions', head: ['', 'United States', 'Europe'], rows: [
        ['Listing', 'One main listing, traded on many linked venues', 'Several listings, often in several currencies'],
        ['Clearing and settlement', 'Central: one clearing house, one depository', 'Fragmented: many clearing houses and depositories'],
        ['Typical buyer', 'Institutions and individuals', 'Mostly institutions'],
        ['Off-exchange trading', 'Significant', 'Very large']
      ] } },
      { key: 'An ETF trades and settles like a share, but its real liquidity comes from its holdings, because dealers can always create more shares.' }
    ] },

    { id: 'measuring-tracking', h: 'Fees, tracking difference and tracking error', los: [2, 5], blocks: [
      { p: 'An index has no costs. It is a calculation. A real fund pays managers, trades, waits for dividends and cannot always own every security. So its NAV return differs from the index return, and there are two separate questions to ask: how far behind has it fallen, and how steadily has it followed?' },
      { h3: 'The expense ratio' },
      { def: ['Expense ratio', 'The fund’s yearly operating costs (management fee, administration, custody, licence for the index name) as a percentage of its average net assets. It is taken out of the fund’s assets a little each day, so it is already inside the NAV.'] },
      { worked: { title: 'Worked example: what 0.10% a year looks like day to day', setup: 'Halden 200 has a NAV of 50.00 and an expense ratio of 0.10%.',
        steps: [
          'Cost for each share in a year: `50.00 × 0.0010 = **0.05**`',
          'Cost for each share in a day: `0.05 ÷ 365 = 0.000137`',
          'No bill is ever sent. The NAV just grows a little more slowly than the index'
        ],
        answer: 'If everything else were perfect, the fund would lag its index by about 0.10% a year.' } },
      { p: 'ETF expense ratios tend to be lower than those of mutual funds in the same category. Many ETFs follow an index, so there is no research team to pay. The fund also keeps no records of its individual holders, because brokers do that. Competition among sponsors of near-identical index funds has done the rest. A lower fee is common, but it is not guaranteed.' },
      { h3: 'Two measures that sound alike' },
      { def: ['Tracking difference', 'The fund’s NAV return minus the index return over a period. It answers "how much did I gain or lose against the index?" It has a sign, and it is usually negative by roughly the size of the costs.'] },
      { def: ['Tracking error', 'The standard deviation of the periodic (usually daily) differences between the fund’s return and the index’s return, normally annualised. It answers "how steady is the gap?" It has no sign.'] },
      { formula: 'TD = R_ETF − R_index', name: 'Tracking difference', vars: [['TD', 'tracking difference for the period'], ['R_ETF', 'NAV return of the fund'], ['R_index', 'return of the index']] },
      { formula: 'TE = √(Σ (d_t − d_avg)^2 ÷ (n − 1)) × √N', name: 'Annualised tracking error', vars: [['d_t', 'fund return minus index return on day t'], ['d_avg', 'average of the daily differences'], ['n', 'number of days in the sample'], ['N', 'trading days in a year, usually 252']] },
      { table: { caption: 'Daily returns of the ETF and its index (%)', head: ['Day', 'Index', 'ETF (NAV)', 'Difference'], rows: [
        ['1', '0.80', '0.77', '−0.03'],
        ['2', '−0.50', '−0.49', '0.01'],
        ['3', '0.30', '0.32', '0.02'],
        ['4', '−1.10', '−1.16', '−0.06'],
        ['5', '0.90', '0.91', '0.01']
      ] } },
      { worked: { title: 'Worked example: one week of a small-company ETF', setup: 'Use the five days of returns in the table above. Find the week’s tracking difference and the annualised tracking error.',
        steps: [
          'Average daily difference: `(−0.03 + 0.01 + 0.02 − 0.06 + 0.01) ÷ 5 = −0.01%`',
          'Deviations from that average: `−0.02`, `0.02`, `0.03`, `−0.05`, `0.02`',
          'Squares: `0.0004 + 0.0004 + 0.0009 + 0.0025 + 0.0004 = 0.0046`',
          'Daily standard deviation: `√(0.0046 ÷ 4) = 0.0339%`',
          'Annualise: `0.0339% × √252 = **0.54%**` tracking error',
          'Index over the week, compounding the five returns: `1.0080 × 0.9950 × 1.0030 × 0.9890 × 1.0090 = 1.003857`, so 0.3857%',
          'ETF over the week: `1.0077 × 0.9951 × 1.0032 × 0.9884 × 1.0091 = 1.003350`, so 0.3350%',
          'Tracking difference: `0.3350% − 0.3857% = **−0.0507%**`'
        ],
        answer: 'The fund fell behind by about 0.05% in the week, and its daily gap has an annualised standard deviation of about 0.54%. One is a shortfall, the other a measure of wobble.' } },
      { h3: 'Why you need both' },
      { p: 'Picture a fund that trails its index by exactly 0.002% every single day. The gap never varies, so its standard deviation is zero: tracking error is **0%**. Yet over 252 days it loses about `252 × 0.002% = **0.504%**`. Now picture a fund that is ahead by 0.05% one day and behind by 0.05% the next, all year. It ends level with the index, but its tracking error is large.' },
      { table: { caption: 'What each measure can and cannot see', head: ['', 'Tracking difference', 'Tracking error'], rows: [
        ['Measures', 'Size and direction of the shortfall', 'Variability of the daily gap'],
        ['Blind to', 'Whether the path was bumpy', 'Whether the fund is ahead or behind'],
        ['A steady fee shows up as', 'A clear negative number', 'Almost nothing'],
        ['Matters most to', 'Long-term holders', 'Short-term hedgers and people reporting daily against an index']
      ] } },
      { tip: 'Index funds often publish rolling 12-month tracking differences. The middle of the range tells you the running cost, and the width of the range tells you how reliable it is. A fund whose rolling figure stays between −0.10% and −0.05% is better behaved than one between −0.60% and +0.40%.' },
      { trap: 'Do not call a fund "accurate" only because its tracking error is low. A low tracking error is consistent with a steady loss against the index. Also use NAV returns, not market price returns, because premiums and discounts would contaminate the result.' },
      { key: 'Tracking difference is how far the fund ended from its index; tracking error is the standard deviation of the gap along the way.' }
    ] },

    { id: 'tracking-sources-one', h: 'Where the gap comes from: fees, sampling, stand-ins and index changes', los: [2], blocks: [
      { p: 'There are seven sources to know. We take four here and three in the next section. Exam questions often use "tracking error" loosely for the whole mismatch, so for each source it helps to know whether it causes a steady shortfall, a wobble or both.' },
      { h3: '1. Fees and expenses' },
      { p: 'The index calculation leaves out the expense ratio and the cost of trading. The fund cannot. A steady fee pulls tracking difference down by about its own size and adds almost nothing to tracking error.' },
      { h3: '2. Representative sampling and optimisation' },
      { p: 'The simplest way to follow an index is **full replication**: own every security at its index weight. That suits an index of 200 large companies. It does not suit an index of 3,000 small companies or 8,000 bonds, where many members barely trade. There the manager holds a **sample** that matches the index on the things that drive return, such as size, sector, country, duration and credit quality.' },
      { p: 'Sampling saves trading cost, which helps tracking difference. But the securities left out will do better or worse than those kept in, and that creates a random gap in either direction. The wider the variety of returns within the index, the larger the gap.' },
      { eg: 'To copy a fruit salad for 3,000 people you do not need all 40 kinds of fruit. Apples, oranges, grapes and melon in the right shares come close. On a day when kiwi is the star, though, your copy tastes a little different.' },
      { h3: '3. Depositary receipts and other ETFs' },
      { p: 'When local shares are hard to trade, a fund may hold a **depositary receipt**, a security listed in one country that represents shares held in another. Or it may hold another ETF for part of its exposure. The receipt trades in different hours and in a different currency from the local share. The index takes the local closing price, the fund uses the receipt’s closing price, and the two are struck at different times.' },
      { h3: '4. Index changes' },
      { p: 'Index providers add and remove members on set dates and after mergers, splits and new listings. The index changes at the closing price in an instant and at no cost. The fund must trade, pays a spread, and may trade a little earlier or later than the official moment, at a time when every other index fund is trading the same names.' },
      { worked: { title: 'Worked example: buying an index newcomer one day late', setup: 'A company joins the index at a weight of 1.2%, effective at tonight’s close. The fund cannot complete the purchase until tomorrow’s close. In between, the share rises 4%, while the cash waiting to buy it earns roughly nothing.',
        steps: [
          'The index gains `1.2% × 4% = **0.048%**` from the newcomer',
          'The fund gains nothing on that slice of its portfolio'
        ],
        answer: 'One late trade costs 0.048%, almost half of Halden 200’s yearly fee. Had the share fallen, the fund would have gained by the same delay, so index changes add wobble as well as cost.' } },
      { p: 'Index funds can trade before or after the effective date on purpose, to avoid the crowd. That may lower cost but it raises the daily mismatch. The more often an index changes its members, the more this matters: a factor index with high turnover is harder to follow than a broad market index.' },
      { key: 'Fees cause a steady lag; sampling, stand-in securities and index changes add gaps that can go either way.' }
    ] },

    { id: 'tracking-sources-two', h: 'Where the gap comes from: accounting, rules, tax and operations', los: [2], blocks: [
      { h3: '5. Fund accounting practices' },
      { p: 'The fund and the index provider each put a price on the same holdings, but not always at the same time or in the same way. They may use exchange rates taken at different hours. If a foreign market has been closed for hours and news has broken since, the fund may use **fair value** estimates, while the index sticks to the last traded price.' },
      { worked: { title: 'Worked example: a mismatch that cancels', setup: 'On day 1 the index of foreign shares, using local closing prices, rises 1.00%. Good news arrives after that close, so the fund uses fair values and reports 1.40%. On day 2 the local market catches up: the index rises 0.50% and the fund 0.10%.',
        steps: [
          'Daily differences: `1.40 − 1.00 = +0.40%` and `0.10 − 0.50 = −0.40%`',
          'Two-day index return: `1.0100 × 1.0050 − 1 = 1.5050%`',
          'Two-day fund return: `1.0140 × 1.0010 − 1 = 1.5014%`',
          'Tracking difference: `1.5014% − 1.5050% = **−0.0036%**`'
        ],
        answer: 'Two big daily gaps, almost no lasting one. Differences in valuation time raise tracking error a lot and tracking difference hardly at all. No investor lost any money through them.' } },
      { h3: '6. Regulation and tax' },
      { p: 'Rules can stop a fund from holding the index exactly. Many countries limit how much of a fund may sit in a single company or issuer. If one giant company outgrows the limit, the fund must hold less than the index does, or track a **capped** version of the index.' },
      { worked: { title: 'Worked example: the cost of a concentration limit', setup: 'One company makes up 28% of a national index. Fund rules allow at most 20%, and the other 8% is spread over the rest of the market. The giant then beats the rest by 10%.',
        steps: [
          'Missing weight: `28% − 20% = 8%`',
          'Lag against the index: `8% × 10% = **0.80%**`'
        ],
        answer: 'The fund trails by 0.80% although its manager did nothing wrong. If the giant had lagged by 10%, the fund would have won by 0.80%.' } },
      { p: 'Tax works in a similar way. Countries often take **withholding tax** from dividends paid to foreigners. An index that reports a "net" return assumes some rate of tax, often the highest. A fund that can use a tax treaty pays less and so beats the index a little. A fund that cannot will fall behind an index that ignores the tax.' },
      { h3: '7. Asset manager operations' },
      { p: 'Managers can try to win back some of the fee. The chief tool is **securities lending**: the fund lends shares to short sellers, holds collateral, and earns a fee that is normally shared with the lending agent. Other tools are trading patiently around index changes, recovering foreign tax and choosing when to reinvest dividends.' },
      { p: 'A fund also holds a little cash, because dividends arrive before they are paid out. In a rising market this **cash drag** lowers return. In a falling market it helps.' },
      { worked: { title: 'Worked example: small items in Harbour Emerging', setup: 'The index returned 9.40% last year and cash earned 2.00%. The fund held 0.5% of its assets in cash on average. It had 20% of its shares out on loan at an average fee of 0.40%, and it keeps 75% of the lending income.',
        steps: [
          'Cash drag: `0.5% × (9.40% − 2.00%) = 0.037%`, about 0.04%',
          'Lending income before sharing: `20% × 0.40% = 0.08%`',
          'Lending income kept by the fund: `0.08% × 75% = **0.06%**`'
        ],
        answer: 'Cash costs the fund 0.04% and lending earns it 0.06%.' } },
      { worked: { title: 'Worked example: explaining the whole year', setup: 'Harbour Emerging’s NAV returned 8.93% against 9.40% for its index. The manager lists every cause.',
        steps: [
          'Expense ratio: `−0.35%`',
          'Result of sampling (the shares it left out did better): `−0.12%`',
          'Cost of trading at index changes: `−0.10%`',
          'Cash drag: `−0.04%`',
          'Foreign tax recovered beyond what the index assumes: `+0.08%`',
          'Securities lending: `+0.06%`',
          'Total: `−0.35 − 0.12 − 0.10 − 0.04 + 0.08 + 0.06 = **−0.47%**`',
          'Check: `9.40% − 0.47% = 8.93%`'
        ],
        answer: 'The true yearly cost of holding this fund was 0.47%, not the 0.35% on the label. The tracking difference is the figure a long-term holder should compare across funds.' } },
      { fig: { type: 'bars', title: 'What made up Harbour Emerging’s tracking difference (% of assets)', unit: '%', dp: 2, items: [['Expense ratio', -0.35], ['Sampling', -0.12], ['Index changes', -0.10], ['Cash drag', -0.04], ['Tax recovered', 0.08], ['Securities lending', 0.06], ['Total', -0.47]] } },
      { table: { caption: 'The seven sources at a glance', head: ['Source', 'Tracking difference', 'Tracking error'], rows: [
        ['Fees and expenses', 'Steady lag', 'Almost none'],
        ['Sampling or optimisation', 'Either way', 'Raises it'],
        ['Depositary receipts and other ETFs', 'Small', 'Raises it (timing)'],
        ['Index changes', 'Usually a lag', 'Raises it'],
        ['Fund accounting practices', 'Close to nil over time', 'Raises it (timing)'],
        ['Regulation and tax', 'Either way', 'Can raise it'],
        ['Asset manager operations', 'Usually a gain', 'Little']
      ] } },
      { trap: 'Securities lending works in favour of the fund: it offsets fees and can even leave the NAV return above the index. A question that lists it among "costs that widen the shortfall" has it backwards. Its risk is a separate matter, covered later.' },
      { key: 'Timing differences in valuation inflate tracking error without costing anyone money; rules and tax can push either way; lending and careful trading win some of the fee back.' }
    ] },

    { id: 'spread-drivers', h: 'What sets the bid-ask spread', los: [3, 5], blocks: [
      { p: 'The **bid** is what a dealer will pay you for a share. The **ask** (or offer) is what it charges you. The gap is the **bid-ask spread**. A buyer who sells again straight away loses the whole spread, so each one-way trade costs about half of it.' },
      { formula: 'Spread = (Ask − Bid) ÷ Mid; Mid = (Bid + Ask) ÷ 2', name: 'Percentage bid-ask spread', vars: [['Ask', 'price at which you can buy'], ['Bid', 'price at which you can sell'], ['Mid', 'midpoint, the best guess of fair value']] },
      { worked: { title: 'Worked example: the two running funds', setup: 'Halden 200 is quoted 50.00 bid, 50.01 ask. Harbour Emerging is quoted 29.96 bid, 30.05 ask.',
        steps: [
          'Halden 200: `(50.01 − 50.00) ÷ 50.005 = **0.02%**`',
          'Harbour Emerging: `(30.05 − 29.96) ÷ 30.005 = **0.30%**`',
          'One-way cost of a trade, half the spread: 0.01% and 0.15%'
        ],
        answer: 'On a $1 million purchase that is about $100 for Halden 200 and $1,500 for Harbour Emerging.' } },
      { p: 'Why does a dealer need fifteen times as much for the second fund? Build the spread from the dealer’s point of view. If it sells you ETF shares and nobody sells it any, it must create new ones. The spread has to cover the full cost of that, plus risk and profit.' },
      { formula: 'Spread ≈ Creation cost + Basket spread + Risk charge + Profit − Offset discount', name: 'What an ETF’s spread is made of', vars: [['Creation cost', 'creation or redemption fee plus direct costs such as brokerage and exchange fees'], ['Basket spread', 'bid-ask spread of the underlying securities'], ['Risk charge', 'payment for the risk of hedging or of holding the position until it can be hedged'], ['Profit', 'the market maker’s desired margin'], ['Offset discount', 'saving from the chance that a customer going the other way soon turns up']] },
      { p: 'The last term is what makes popular ETFs so cheap to trade. If a dealer expects a seller to arrive seconds after a buyer, it will never have to touch the basket or pay a creation fee. It can pass that saving on. A very active ETF can therefore trade at a tighter spread than the securities inside it.' },
      { table: { caption: 'Building the two spreads (% of price)', head: ['Piece', 'Halden 200', 'Harbour Emerging'], rows: [
        ['Creation fee and direct costs', '0.04', '0.15'],
        ['Spread of the underlying basket', '0.06', '0.45'],
        ['Charge for hedging and carrying risk', '0.01', '0.14'],
        ['Market maker’s profit', '0.01', '0.06'],
        ['Less: chance of an offsetting order', '−0.10', '−0.50'],
        ['ETF spread', '0.02', '0.30']
      ] } },
      { p: 'Check the arithmetic: `0.04 + 0.06 + 0.01 + 0.01 − 0.10 = 0.02` and `0.15 + 0.45 + 0.14 + 0.06 − 0.50 = 0.30`. Before the last line the costs add up to 0.12% and 0.80%, the same as the arbitrage costs we met earlier. Two-way trade brings the actual spreads far below that, and Halden 200 ends up cheaper to trade than its basket (0.02% against 0.06%).' },
      { list: [
        '**Narrower** when the ETF trades a lot, several market makers compete, the holdings are liquid and open for trading now, and markets are calm.',
        '**Wider** when trading is thin, few dealers quote, the holdings are illiquid or closed, hedging is hard, or volatility is high.'
      ] },
      { trap: 'Fund size alone does not set the spread. What matters is how often buyers and sellers meet and how easily the basket can be traded and hedged. A small ETF of very liquid shares can be tight, and a giant fund of rarely traded bonds need not be.' },
      { key: 'An ETF’s spread covers creation costs, the basket’s own spread, hedging risk and profit, less the saving from expected two-way trade.' }
    ] },

    { id: 'spreads-by-asset', h: 'Spreads across asset classes and trade sizes', los: [3], blocks: [
      { p: 'Once you know the pieces, you can rank asset classes without memorising numbers. Ask how liquid the holdings are, whether they are open for trading while the ETF trades, and how good the available hedge is.' },
      { table: { caption: 'Typical ranking, tightest to widest, with the reason', head: ['What the ETF holds', 'Typical spread', 'Why'], rows: [
        ['Large domestic companies', 'Tightest', 'Liquid holdings, same trading hours, excellent futures hedge'],
        ['Government bonds', 'Very tight', 'Deep market, easy to hedge with futures'],
        ['Investment-grade corporate bonds', 'Moderate', 'Bonds trade by dealer quote, many rarely trade'],
        ['Small companies', 'Moderate', 'Wider spreads on the shares themselves'],
        ['Developed foreign shares', 'Moderate', 'Home market may be closed, so dealers hedge with a proxy'],
        ['High-yield bonds and bank loans', 'Wide', 'Illiquid holdings, weak hedge'],
        ['Emerging market shares', 'Wide', 'Local costs, taxes, limits on foreigners, time zones'],
        ['Volatility, leveraged and niche strategies', 'Often widest', 'Costly hedges, thin two-way flow']
      ] } },
      { p: 'Bond ETFs deserve a second look. A corporate bond may trade once a week, so its dealer spread is wide. Yet a big corporate bond ETF trades thousands of times a day, and most of those trades are between two ETF investors. The offset discount is large, and the ETF often costs less to trade than a handful of its bonds. In quiet markets it is one of the clearest benefits of the wrapper.' },
      { h3: 'Time zones move the spread during the day' },
      { p: 'Take a US-listed ETF of European shares. In the New York morning, European exchanges are still open, so the dealer can buy the real shares as a hedge. After Europe closes, the dealer must hedge with index futures or a similar fund, and the hedge may not match. The risk charge rises, and the spread widens until the American close. For an ETF of Asian shares there is no overlap at all, so the dealer carries that risk all day.' },
      { h3: 'Quoted spread and trade size' },
      { p: 'The quoted spread is good only for the size shown on the screen. A larger order works its way through worse prices, or moves the market while it is being filled. Large traders therefore ask dealers for a price for the whole block and compare it with the live value of the basket.' },
      { worked: { title: 'Worked example: judging a block quote', setup: 'You want to buy 400,000 shares of Harbour Emerging. The screen shows 29.96 bid, 30.05 ask, but only 5,000 shares on each side. Fair value is 30.00. Dealer 1 offers the whole block at 30.18. Dealer 2 offers an agency creation: tonight’s NAV plus 0.40% for basket costs and commission.',
        steps: [
          'Dealer 1: `30.18 ÷ 30.00 − 1 = 0.60%` above fair value, `400,000 × $0.18 = $72,000`',
          'Dealer 2: about `30.00 × 0.0040 = 0.12` a share, `400,000 × $0.12 = **$48,000**`',
          'Saving with Dealer 2: `$72,000 − $48,000 = **$24,000**`'
        ],
        answer: 'The agency creation is $24,000 cheaper, and the 30.05 on the screen was never available for this size. The catch is that its price is based on tonight’s NAV, so you carry the market’s move until the close, while Dealer 1 fixes your price now.' } },
      { key: 'Spreads are tight where holdings are liquid, open and easy to hedge, and wide where they are illiquid, closed or hard to hedge.' }
    ] },

    { id: 'premium-discount', h: 'Premiums and discounts: measuring the gap to NAV', los: [4], blocks: [
      { p: 'An ETF has two values at the end of each day: the NAV that the fund calculates and the closing price that the market sets. If the price is higher, the ETF trades at a **premium**. If it is lower, it trades at a **discount**.' },
      { formula: 'Premium or discount = (Price − NAV) ÷ NAV', name: 'Premium or discount to NAV', vars: [['Price', 'ETF’s market price'], ['NAV', 'net asset value per share, or iNAV for a check during the day']], where: 'A positive result is a premium, a negative one is a discount. Always divide by NAV, not by price.' },
      { worked: { title: 'Worked example: a premium and a discount', setup: 'Halden 200 closes at 50.10 with a NAV of 50.00. A corporate bond ETF closes at 24.55 with a NAV of 25.00.',
        steps: [
          'Halden 200: `(50.10 − 50.00) ÷ 50.00 = **0.20%**` premium',
          'Bond ETF: `(24.55 − 25.00) ÷ 25.00 = **−1.80%**`, a discount of 1.80%'
        ],
        answer: 'Buyers of Halden 200 paid slightly more than the holdings were worth. Sellers of the bond fund seem to have given away 1.80%, though the next section shows why that may be an illusion.' } },
      { p: 'The same sum can be done during the day with iNAV in place of NAV. iNAV is itself an estimate, and it is only as fresh as the prices that go into it. For foreign shares whose home market is shut, or for bonds that have not traded, iNAV can be badly out of date.' },
      { h3: 'What it does to your return' },
      { p: 'A premium matters only if it changes between the day you buy and the day you sell. If you buy at a premium of 0.50% and sell at a premium of 0.50%, you have lost nothing. The cost comes when a premium shrinks or a discount grows.' },
      { worked: { title: 'Worked example: buying dear and selling cheap', setup: 'Harbour Emerging’s NAV rises from 30.00 to 31.50. You buy at a premium of 0.50% and sell at a discount of 0.30%.',
        steps: [
          'NAV return: `31.50 ÷ 30.00 − 1 = 5.00%`',
          'Price paid: `30.00 × 1.005 = 30.15`',
          'Price received: `31.50 × 0.997 = 31.4055`',
          'Your return: `31.4055 ÷ 30.15 − 1 = **4.16%**`',
          'Shortfall: `5.00% − 4.16% = 0.84%`'
        ],
        answer: 'A swing of 0.80% in the premium cost you about 0.84% of return, more than two years of the fund’s fee. Reverse the order, buy at a discount and sell at a premium, and the same swing would have been a gift.' } },
      { p: 'This is why short-term traders watch premiums closely and long-term holders worry less. A single swing of 0.80% is large over a month and small over ten years.' },
      { trap: 'Tracking error compares NAV with the index. A premium or discount compares market price with NAV. A fund can track its index perfectly and still trade at a premium, so keep the two pairs apart.' },
      { key: 'Premium or discount is price minus NAV, divided by NAV; it costs you only if it moves against you between buying and selling.' }
    ] },

    { id: 'premium-causes', h: 'Why premiums and discounts appear', los: [4], blocks: [
      { p: 'Some gaps are real: you pay more or receive less than the holdings are worth. Many are not. They arise because the NAV is old while the ETF’s price is fresh. Learning to separate the two is the main skill in this section.' },
      { h3: 'Cause 1: time zones' },
      { p: 'A US-listed ETF of Asian shares trades while Asia sleeps. Its NAV uses Asian closing prices from many hours earlier. News that breaks in between moves the ETF at once, but the NAV cannot react until the next Asian close. The ETF is then acting as **price discovery** for a market that is shut.' },
      { worked: { title: 'Worked example: a premium that is really a discount', setup: 'An Asian share ETF has a NAV of 40.00 from Asia’s close. Since then, futures on the Asian index have risen 1.5%. The ETF closes in New York at 40.55.',
        steps: [
          'Reported premium: `(40.55 − 40.00) ÷ 40.00 = **1.375%**`',
          'Best estimate of value now: `40.00 × 1.015 = 40.60`',
          'True gap: `(40.55 − 40.60) ÷ 40.60 = **−0.12%**`'
        ],
        answer: 'The headline says "1.375% too dear". Against up-to-date value the ETF is a touch cheap. An AP would not create shares here, because tomorrow the basket will cost about 1.5% more.' } },
      { h3: 'Cause 2: stale prices in bonds and other thin markets' },
      { p: 'Most bonds do not trade on an exchange, and many go days without a trade. The fund’s NAV then relies on a pricing service’s estimate, based on dealer quotes and similar bonds. When the market falls fast, those estimates lag. The ETF trades every second and falls first, so it shows a large discount.' },
      { worked: { title: 'Worked example: a stale bond NAV in a sell-off', setup: 'A corporate bond ETF reports a NAV of 25.00 and closes at 24.50. Bonds that make up 70% of the portfolio have not traded all day and are still marked at old prices. Similar bonds that did trade have fallen 3%.',
        steps: [
          'Reported discount: `(24.50 − 25.00) ÷ 25.00 = **−2.00%**`',
          'Overstatement in NAV: `70% × 3% = 2.10%`',
          'Realistic value: `25.00 × (1 − 0.021) = 24.475`',
          'True gap: `(24.50 − 24.475) ÷ 24.475 = **0.10%**`, a small premium'
        ],
        answer: 'The discount was in the NAV, not in the ETF. The ETF’s price was the better guide to what the bonds could be sold for.' } },
      { p: 'There is also a small built-in premium in many bond ETFs. The NAV often values bonds at the **bid**, the price at which the fund could sell them, while the ETF trades around the middle of the market. If a bond is 99.60 bid and 100.40 ask, the mid is 100.00, and an ETF priced at the mid shows a premium of `100.00 ÷ 99.60 − 1 = **0.40%**` even though nobody is overpaying.' },
      { h3: 'Cause 3: costly or blocked arbitrage' },
      { p: 'These are the real gaps. The price can move as far as the arbitrage band allows, so funds with expensive baskets show larger premiums and discounts. If creations stop altogether, because a country has closed its market to new foreign money, a fund has reached a legal limit on its size, or the sponsor has suspended new shares, nothing holds a premium down. The ETF then behaves like a closed-end fund.' },
      { h3: 'Cause 4: a rush in one direction' },
      { p: 'When everyone wants the same thing at once, dealers move their quotes until enough people take the other side. New inflows to a fashionable bond or emerging market fund can hold it at a premium for days, and a panic can hold it at a discount. The gap is the price of getting in or out at once.' },
      { table: { caption: 'Real cost or optical effect?', head: ['Cause', 'Is NAV stale?', 'Does the buyer or seller really lose?'], rows: [
        ['Home market closed (time zone)', 'Yes', 'Mostly no: price reflects newer news'],
        ['Bonds not traded recently', 'Yes', 'Mostly no: NAV will catch up'],
        ['NAV struck at bid prices', 'No, but on a different basis', 'No'],
        ['Expensive or suspended creations', 'No', 'Yes, if the gap later closes'],
        ['One-sided demand', 'No', 'Yes, if the gap later closes']
      ] } },
      { p: 'Persistent, large gaps are rare for ETFs whose holdings are liquid and open. If you see one, look for the reason in this order: is NAV out of date, is the arbitrage expensive, or is it blocked?' },
      { trap: 'A discount on a bond ETF in a crisis is not proof that the fund is broken or that a bargain is on offer. If the NAV is stale, buying at a "2% discount" gives you no profit, because the NAV will fall to meet the price.' },
      { key: 'Gaps caused by stale or differently timed NAVs are mostly optical; gaps caused by costly, blocked or overwhelmed arbitrage are real.' }
    ] },

    { id: 'cost-ledger', h: 'The full list of ownership costs, including tax', los: [5], blocks: [
      { p: 'The expense ratio is the cost printed on the label. It is rarely the whole cost, and for a short holding it can be the smallest part. Sort every cost with two questions. Does it grow with time, or is it paid once for each trade? Is it **explicit** (billed or published) or **implicit** (hidden in prices and returns)?' },
      { table: { caption: 'The cost ledger of an ETF', head: ['Cost', 'Grows with holding period?', 'Explicit or implicit', 'Also in a mutual fund?'], rows: [
        ['Management fee (expense ratio)', 'Yes', 'Explicit', 'Yes, often higher'],
        ['Commission', 'No, once each way', 'Explicit', 'Sometimes a sales charge'],
        ['Bid-ask spread', 'No, half each way', 'Implicit', 'No'],
        ['Change in premium or discount', 'No', 'Implicit, can be a gain', 'No'],
        ['Tracking shortfall beyond the fee', 'Yes', 'Implicit, can be a gain', 'Yes, for index funds'],
        ['Trading inside the fund (turnover)', 'Yes', 'Implicit', 'Yes, often higher'],
        ['Tax on distributions', 'Yes', 'Explicit', 'Yes, often higher'],
        ['Securities lending income', 'Yes', 'Implicit gain', 'Yes']
      ] } },
      { p: 'The pattern is simple. **Trading costs** are paid at the door, on the way in and on the way out. **Running costs** pile up with every day inside. Short-term users should care most about the first group, long-term users about the second.' },
      { trap: 'Do not count a cost twice. The tracking difference already contains the expense ratio, internal turnover, cash drag and lending income. Use either the expense ratio alone (a quick estimate) or the tracking difference (a better one), never the two added together.' },
      { h3: 'Tax on what the fund pays out' },
      { p: 'An ETF passes on what it receives. How each payment is taxed depends on the country and on the fund’s legal form, so check rather than assume.' },
      { list: [
        '**Dividends and interest.** They are paid out and usually taxed as income in the year received. In-kind redemption does nothing to prevent this. A high-dividend ETF is not a low-tax ETF.',
        '**Capital gains distributions.** Gains the fund had to realise, mostly from index changes that could not be handled in kind. They are uncommon in broad share ETFs, and more common in bond funds, funds with high turnover and funds that hold derivatives.',
        '**Return of capital.** Part of the payment may be your own money coming back. It is usually not taxed at once, but it lowers your purchase cost for tax, so the gain at sale is larger.',
        '**Withholding tax.** Foreign countries may take tax from dividends before they reach the fund. The holder may or may not be able to claim it back.'
      ] },
      { worked: { title: 'Worked example: tax drag from distributions', setup: 'Two funds each earn 8% in a year from the same shares. The ETF distributes no gains. The mutual fund distributes gains worth 3% of its value. The holder’s tax rate on gains is 20% and the holder sells nothing.',
        steps: [
          'Tax this year on the ETF: 0%, so the after-tax return is 8.00%',
          'Tax this year on the mutual fund: `3% × 20% = **0.60%**`',
          'After-tax return on the mutual fund: `8.00% − 0.60% = **7.40%**`'
        ],
        answer: 'The mutual fund holder loses 0.60% of value this year. Part of it comes back later as a smaller tax bill at sale, because reinvested distributions raise the purchase cost, but until then the money is not growing.' } },
      { h3: 'Tax when you sell' },
      { p: 'Selling ETF shares is normally taxed like selling a share: sale price minus purchase cost. Funds holding futures, currencies or metals, and exchange-traded notes, can fall under special rules, so two products with the same exposure can give different after-tax results. A taxable investor should compare after-tax returns, while a tax-exempt pension fund can ignore this section.' },
      { key: 'Trading costs are paid once at each end, running costs grow with time, and in-kind redemption spares you most capital gains distributions but not tax on income or on your own sale.' }
    ] },

    { id: 'holding-period', h: 'Total cost over your holding period', los: [5], blocks: [
      { p: 'To compare funds fairly, turn everything into one number: the percentage cost of owning the fund for as long as you intend to.' },
      { formula: 'Holding-period cost = Round-trip trading cost + Annual cost × T', name: 'Holding-period cost', vars: [['Round-trip trading cost', 'commission to buy and to sell, plus the full bid-ask spread (half on each trade)'], ['Annual cost', 'expense ratio or, better, the size of the tracking shortfall'], ['T', 'years held']], where: 'Add the expected loss from a premium shrinking or a discount growing if you have reason to forecast one. This simple sum ignores compounding, which is accurate enough for choosing between funds.' },
      { worked: { title: 'Worked example: ETF against mutual fund', setup: 'An index ETF costs 0.10% a year and has a spread of 0.10%, and the broker charges 0.05% commission on each trade. A mutual fund on the same index has no dealing charge and costs 0.45% a year.',
        steps: [
          'Round-trip trading cost of the ETF: `0.05% × 2 + 0.10% = **0.20%**`',
          'ETF, one month: `0.20% + 0.10% ÷ 12 = **0.21%**`; mutual fund: `0.45% ÷ 12 = **0.04%**`',
          'ETF, one year: `0.20% + 0.10% = **0.30%**`; mutual fund: `**0.45%**`',
          'ETF, five years: `0.20% + 0.10% × 5 = **0.70%**`; mutual fund: `0.45% × 5 = **2.25%**`',
          'Breakeven: `0.20% ÷ (0.45% − 0.10%) = **0.57**` years, about 7 months'
        ],
        answer: 'For a stay shorter than about seven months the mutual fund is cheaper, because it has no entry ticket. After that the ETF wins, and the lead grows every year.' } },
      { fig: { type: 'line', title: 'Total cost of the ETF and the mutual fund as time passes', x: 'Years held', y: 'Total cost (%)', series: [{ name: 'ETF', pts: [[0, 0.20], [0.5, 0.25], [1, 0.30], [1.5, 0.35], [2, 0.40]] }, { name: 'Mutual fund', pts: [[0, 0], [0.5, 0.225], [1, 0.45], [1.5, 0.675], [2, 0.90]] }], marks: [{ x: 0.57, y: 0.257, label: 'Breakeven, 0.57 years', below: true }] } },
      { p: 'The breakeven rule works for any pair of funds. Divide the difference in trading costs by the difference in annual costs.' },
      { formula: 'T_BE = (Trading cost_A − Trading cost_B) ÷ (Annual cost_B − Annual cost_A)', name: 'Breakeven holding period', vars: [['A', 'fund that costs more to trade but less to hold'], ['B', 'fund that costs less to trade but more to hold'], ['T_BE', 'years after which A becomes the cheaper choice']] },
      { worked: { title: 'Worked example: two ETFs on the same index', setup: 'Fund X charges 0.04% a year with a spread of 0.25%. Fund Y charges 0.09% a year with a spread of 0.02%. Commission is the same for both, so leave it out.',
        steps: [
          'Three months in X: `0.25% + 0.04% × 0.25 = **0.26%**`',
          'Three months in Y: `0.02% + 0.09% × 0.25 = **0.0425%**`',
          'Ten years in X: `0.25% + 0.04% × 10 = **0.65%**`',
          'Ten years in Y: `0.02% + 0.09% × 10 = **0.92%**`',
          'Breakeven: `(0.25% − 0.02%) ÷ (0.09% − 0.04%) = **4.6**` years'
        ],
        answer: 'A tactical trader should pick Y although its fee is more than double. A saver with ten years ahead should pick X. "The cheapest fund" has no answer until you know the holding period.' } },
      { p: 'Small investors have one more item. A flat commission of $10 is 0.05% of a $20,000 purchase but 1.00% of a $1,000 purchase. Someone who invests small sums every month may be better off with a no-commission plan or a mutual fund.' },
      { h3: 'ETF or futures?' },
      { p: 'Institutions can also get index exposure with futures. A future has no management fee and needs only margin, so it can be very cheap for a holding of days or weeks, and for investors who can use it freely.' },
      { p: 'But a future expires, so it must be **rolled** into the next contract, usually every quarter, at a cost. It also needs daily margin payments and a derivatives account, and it exists only for major indexes. ETFs need no rolling, come in small sizes and cover many more markets. Fully funded investors with holdings of months or years therefore often find ETFs simpler and sometimes cheaper.' },
      { trap: 'The bid-ask spread is paid in full over a round trip, half going in and half coming out. Do not charge the full spread twice. Commission, on the other hand, is quoted for each trade, so it does count twice.' },
      { key: 'Total cost = trading cost once + annual cost × years; spreads and commission decide short holdings, fees and tracking decide long ones.' }
    ] },

    { id: 'counterparty-risk', h: 'Counterparty risk: notes, swaps, lending and settlement', los: [6], blocks: [
      { p: 'An ordinary share ETF has very little counterparty risk. The securities sit with a custodian, in a separate legal fund. If the sponsor goes bankrupt, the assets still belong to the holders. Risk creeps in when what you hold depends on somebody else’s promise.' },
      { h3: 'Exchange-traded notes' },
      { def: ['Exchange-traded note (ETN)', 'An unsecured debt security issued by a bank that promises to pay the return of an index, less a fee. It trades on an exchange like an ETF, but there is no fund and there are no holdings behind it.'] },
      { p: 'The attraction is that a promise can be exact. The bank simply owes you the index return, so there is no sampling and no tracking error in the usual sense. The price of that is the full **credit risk** of the bank. If it fails, note holders queue with its other unsecured creditors. ETNs also have a maturity, and the issuer may be able to redeem them early or stop issuing new ones.' },
      { p: 'A good market gauge of this risk is the bank’s **credit default swap (CDS)** spread, the yearly price of insuring its debt. Add it to the fee to compare a note with a fund.' },
      { worked: { title: 'Worked example: note or fund?', setup: 'An ETN on a commodity index charges 0.40% a year. Its issuer’s one-year CDS spread is 1.20%. An ETF on the same index usually trails it by 0.65% a year.',
        steps: [
          'Yearly cost of the ETN with credit risk: `0.40% + 1.20% = **1.60%**`',
          'Yearly cost of the ETF: `**0.65%**`',
          'Difference: `1.60% − 0.65% = 0.95%`'
        ],
        answer: 'The note’s lower fee hides an uncompensated loan to the bank. Priced properly, it is the dearer choice unless the tax treatment or lack of alternatives tips the balance.' } },
      { h3: 'Swap-based ETFs' },
      { p: 'Some funds, especially in Europe, do not own the index’s shares. They hold a basket of securities as collateral and sign a **total return swap** with a bank, which pays the index return in exchange for the return on the basket. This is **synthetic replication**. It can follow awkward markets closely and cheaply. The risk is that the bank fails when it owes the fund money.' },
      { worked: { title: 'Worked example: how much is at stake in a swap fund', setup: 'A swap-based fund has assets worth $500 million. The basket it holds is worth $480 million. The rest is what the swap bank owes it after the index beat the basket.',
        steps: [
          'Amount owed by the bank: `$500 million − $480 million = $20 million`',
          'Exposure: `20 ÷ 500 = **4%**` of the fund'
        ],
        answer: 'If the bank failed tonight and paid nothing, holders would lose about 4%, not 100%, because the fund still owns its basket.' } },
      { p: 'Funds limit this in three ways. They **reset** the swap often, so the bank pays what it owes and the exposure returns to zero. They demand collateral. They split the business among several banks. Regulation commonly caps the uncovered exposure to one counterparty at around 10% of the fund. Settlement of the swap itself is part of the same risk: a payment due may arrive late or not at all.' },
      { h3: 'Securities lending' },
      { p: 'When a fund lends shares, it receives collateral worth a little more than the loan, commonly 102% to 105%. Two things must both go wrong for a loss: the borrower must fail, and the collateral must be worth less than the cost of buying the shares back.' },
      { worked: { title: 'Worked example: a borrower defaults', setup: 'A $1,000 million fund has lent shares worth $50 million against cash collateral of 102%. The borrower collapses. Before the fund can buy the shares back, they rise 6%.',
        steps: [
          'Collateral held: `$50 million × 1.02 = $51 million`',
          'Cost to replace the shares: `$50 million × 1.06 = $53 million`',
          'Shortfall: `$53 million − $51 million = $2 million`',
          'As a share of the fund: `2 ÷ 1,000 = **0.20%**`'
        ],
        answer: 'The loss is 0.20%, unless the lending agent has promised to make good, which many do. The fund must also be careful how it invests cash collateral, since losses there fall on the fund.' } },
      { p: 'So lending adds a small, unlikely loss in exchange for steady income. An investor should ask how much of the portfolio is lent, what collateral is taken and how much of the income the fund keeps.' },
      { h3: 'Trade settlement' },
      { p: 'Finally, a share of any kind may be delivered late. Clearing houses stand behind exchange trades, so the risk to an ordinary buyer is small. Trades agreed directly with a dealer carry more, because until delivery you rely on that dealer.' },
      { trap: 'Do not say that all ETFs carry the sponsor’s credit risk. For a fund that owns its securities they do not. For an ETN, the issuer’s credit is the entire asset.' },
      { key: 'Physical ETFs own their assets; ETNs carry the issuer’s full credit risk, swap funds carry a limited and usually collateralised exposure, and lending adds a small one.' }
    ] },

    { id: 'closures', h: 'Fund closures and changes of plan', los: [6], blocks: [
      { p: 'Hundreds of ETFs are launched every year and many are shut. A **closure** is not a default. The fund sells its holdings and pays each holder the NAV in cash, normally after some weeks’ notice. But it happens at a time you did not choose.' },
      { list: [
        '**Poor economics.** Fees on a tiny fund do not cover its fixed costs. This is the usual reason.',
        '**Competition.** A rival with a lower fee draws the money away, and the sponsor gives up.',
        '**Regulation.** New rules on derivatives or on position sizes can make a strategy impossible or too costly.',
        '**Corporate actions.** Sponsors merge and combine overlapping funds.'
      ] },
      { worked: { title: 'Worked example: why small funds die', setup: 'A niche fund has $18 million of assets and charges 0.20% a year. Listing, index licence, audit and administration cost the sponsor about $200,000 a year.',
        steps: [
          'Yearly fee income: `$18 million × 0.0020 = **$36,000**`',
          'Yearly loss: `$200,000 − $36,000 = $164,000`',
          'Assets needed to cover the costs: `$200,000 ÷ 0.0020 = **$100 million**`'
        ],
        answer: 'The sponsor loses $164,000 a year until the fund is more than five times larger. If assets do not grow, closure is a matter of time.' } },
      { p: 'What does it cost the investor? You receive NAV less the cost of selling up. You may have to pay tax on a gain earlier than planned, you pay to buy a replacement, and you may be out of the market in between. If you sell on the exchange after the announcement, the price may be a little below NAV.' },
      { h3: 'Soft closures and changes in what you own' },
      { list: [
        '**Creation halt.** The issuer stops creating new shares while old ones go on trading. This is most common with ETNs, when a bank has reached its limit for that debt. With no arbitrage to cap the price, a large premium can appear, and it can vanish in a day if creations restart.',
        '**Change of strategy.** The sponsor switches the fund to a different index or approach. That is cheaper than closing it and launching another. The ticker in your account is the same and the exposure is not.'
      ] },
      { p: 'Signs to watch: small assets, a long time since launch without growth, high fees next to a cheaper twin, a narrow theme, and a sponsor with few successful funds.' },
      { trap: 'Never treat a halted ETN’s premium as normal. If you pay 15% above indicated value because no new notes can be issued, you lose that 15% when issuance reopens, whatever the index does.' },
      { key: 'A closure returns NAV but forces the timing, the tax and the reinvestment on you; a creation halt can leave you holding a premium that suddenly disappears.' }
    ] },

    { id: 'leveraged-inverse', h: 'Leveraged and inverse funds: why the path matters', los: [6], blocks: [
      { p: 'Some funds promise a multiple of an index’s return: twice (2×), three times (3×), or the opposite (−1×). The word that investors miss is **daily**. A 2× fund aims for twice the return of each single day. Over a week or a year it does not deliver twice the index’s return, and it can even lose money when the index gains.' },
      { formula: 'R_fund = (1 + L × r₁) × (1 + L × r₂) × ... × (1 + L × r_n) − 1', name: 'Return of a daily leveraged or inverse fund', vars: [['L', 'daily multiple: 2, 3, −1 and so on'], ['r₁', 'index return on day 1'], ['r_n', 'index return on the last day']], where: 'Fees and financing costs lower the result further.' },
      { worked: { title: 'Worked example: four choppy days', setup: 'An index starts at 100 and returns +10%, −8%, +6% and −7%. Follow the index, a 2× fund and a −1× (inverse) fund, each starting at 100. Ignore fees.',
        steps: [
          'Index: `100 × 1.10 × 0.92 × 1.06 × 0.93 = 99.763`, a return of `**−0.24%**`',
          '2× fund, daily returns +20%, −16%, +12%, −14%: `100 × 1.20 × 0.84 × 1.12 × 0.86 = 97.091`, a return of `**−2.91%**`',
          '−1× fund, daily returns −10%, +8%, −6%, +7%: `100 × 0.90 × 1.08 × 0.94 × 1.07 = 97.764`, a return of `**−2.24%**`',
          'Twice the index return would have been `2 × (−0.24%) = −0.48%`, and its opposite `+0.24%`'
        ],
        answer: 'The index barely moved, yet both the fund betting on a rise and the fund betting on a fall lost more than 2%. Each hit its daily target perfectly.' } },
      { table: { caption: 'Value at the end of each day', head: ['Day', 'Index return', 'Index', '2× fund', '−1× fund'], rows: [
        ['Start', '', '100.000', '100.000', '100.000'],
        ['1', '+10%', '110.000', '120.000', '90.000'],
        ['2', '−8%', '101.200', '100.800', '97.200'],
        ['3', '+6%', '107.272', '112.896', '91.368'],
        ['4', '−7%', '99.763', '97.091', '97.764']
      ] } },
      { fig: { type: 'line', title: 'Same four days, three different results', x: 'Day', y: 'Value (start = 100)', series: [{ name: '2× fund', pts: [[0, 100], [1, 120], [2, 100.8], [3, 112.896], [4, 97.091]] }, { name: 'Index', pts: [[0, 100], [1, 110], [2, 101.2], [3, 107.272], [4, 99.763]] }, { name: '−1× fund', pts: [[0, 100], [1, 90], [2, 97.2], [3, 91.368], [4, 97.764]], dash: true }] } },
      { h3: 'Where the money goes' },
      { p: 'To keep its multiple, the fund must reset its exposure at every close, and the reset always goes the same way: buy after a rise, sell after a fall. In a market that swings back and forth, that means buying high and selling low.' },
      { worked: { title: 'Worked example: the daily reset of a 2× fund', setup: 'The fund starts with $100 million of its own money and $200 million of index exposure. Follow days 1 and 2 above.',
        steps: [
          'Day 1, index +10%: exposure grows to `$200 million × 1.10 = $220 million`, equity to `$100 million + $20 million = $120 million`',
          'Exposure needed for tomorrow: `2 × $120 million = $240 million`, so buy $20 million after the rise',
          'Day 2, index −8%: loss of `$240 million × 0.08 = $19.2 million`, so exposure is $220.8 million and equity $100.8 million',
          'Exposure needed: `2 × $100.8 million = $201.6 million`, so sell `$220.8 million − $201.6 million = $19.2 million` after the fall'
        ],
        answer: 'The index is up 1.2% over the two days and the fund only 0.8%, not 2.4%. An inverse fund must also buy after a rise and sell after a fall: when the index rises its short position grows while its equity shrinks, so it has to buy some back.' } },
      { p: 'A quick way to feel the drag: take an index that rises x and then falls x. The index ends at `−x²`, and an `L` times fund ends at `−(L × x)²`. With moves of 5%, the index loses `0.05² = 0.25%`, a 2× fund loses `0.10² = **1.00%**` and a 3× fund loses `0.15² = **2.25%**`. The drag grows with the square of both the leverage and the volatility.' },
      { h3: 'A steady trend works the other way' },
      { p: 'Path dependence can help. If the index rises 5% on four days running, it gains `1.05⁴ − 1 = 21.55%`. The 2× fund gains `1.10⁴ − 1 = **46.41%**`, more than twice as much. The inverse fund loses `1 − 0.95⁴ = **18.55%**`, less than the index gained. So the honest statement is not "leveraged funds always decay" but "the result depends on the path: trends help, swings hurt".' },
      { p: 'These are therefore short-term trading tools. The risk is mostly one of **investor expectations**: the fund does what its documents say, and holders who keep it for months expected something else. The same gap appears with other complex funds, such as those on volatility futures or on commodities, where the futures return can be far from the spot price move.' },
      { trap: 'Never multiply a multi-day index return by the leverage factor. Compound the leveraged daily returns. If a question gives a two-day path, do two steps.' },
      { key: 'A leveraged or inverse fund hits its multiple each day only; over longer periods swings erode it, trends help it, and the total is never simply L times the index return.' }
    ] },

    { id: 'efficient-management', h: 'Uses 1: running a portfolio efficiently', los: [7], blocks: [
      { p: 'Large investors use ETFs less as investments in their own right than as tools. The first family of uses is **efficient portfolio management**: keeping a portfolio on target without much cost or delay. There are four classic jobs.' },
      { h3: 'Investing spare cash (cash equitisation)' },
      { p: 'Every fund holds some cash for withdrawals, dividends or purchases not yet made. That cash pulls the portfolio away from its benchmark. Putting it into a broad ETF, called **cash equitisation**, keeps the exposure while leaving the money available in a day or so.' },
      { worked: { title: 'Worked example: equitising 3% cash', setup: 'An $800 million equity fund holds 3% in cash, which earns 2%. The market rises 10%. The manager could have used Halden 200 (fee 0.10%, spread 0.02%).',
        steps: [
          'Cash held: `3% × $800 million = $24 million`',
          'Drag on the fund: `3% × (10% − 2%) = **0.24%**`, or $1.92 million',
          'Cost of holding the ETF for the year: `$24 million × (0.10% + 0.02%) = **$28,800**`'
        ],
        answer: 'Spending $28,800 would have kept the fund fully invested and saved $1.92 million. If the market had fallen, cash would have helped, but then the manager would have been making an unintended market bet. The purpose is to match the benchmark, not to guess.' } },
      { h3: 'Rebalancing' },
      { p: 'When markets move, weights drift from policy. Many investors keep a slice of the portfolio in liquid ETFs and trade only that slice to get back to target, leaving the managers of the main holdings undisturbed.' },
      { worked: { title: 'Worked example: back to 60/40', setup: 'A $200 million portfolio should be 60% shares and 40% bonds. After a rally it is 64% shares. One-way trading costs are 0.01% for the share ETF, 0.03% for the bond ETF, 0.10% for individual shares and 0.25% for individual bonds.',
        steps: [
          'Amount to move: `(64% − 60%) × $200 million = $8 million`',
          'With ETFs: `$8 million × (0.01% + 0.03%) = **$3,200**`',
          'With individual securities: `$8 million × (0.10% + 0.25%) = **$28,000**`'
        ],
        answer: 'The ETF route costs about one ninth as much, and can be finished in a day.' } },
      { h3: 'Completion' },
      { p: 'Add up all an investor’s managers and some part of the benchmark is often missing. A **completion strategy** fills the hole with an ETF.' },
      { worked: { title: 'Worked example: the missing small companies', setup: 'A $500 million fund’s benchmark has 10% in small companies. Its managers together hold only 4%, with 6% too much in large companies. Small companies then beat large ones by 5%.',
        steps: [
          'Gap to fill: `(10% − 4%) × $500 million = **$30 million**`, bought in a small company ETF and paid for by trimming large companies',
          'Lag avoided: `6% × 5% = **0.30%**`'
        ],
        answer: 'The gap would have cost 0.30% against the benchmark, for a bet nobody had decided to make.' } },
      { h3: 'Transitions' },
      { p: 'When a manager is dismissed, finding and appointing a new one may take months. In a **transition**, the investor parks the money in an ETF with similar exposure. Some new managers will even accept the ETF shares and redeem them into the basket.' },
      { worked: { title: 'Worked example: three months between managers', setup: 'A $60 million mandate sits in Halden 200 for three months (fee 0.10% a year, spread 0.02%).',
        steps: [
          'Spread, in and out: `$60 million × 0.02% = $12,000`',
          'Fee: `$60 million × 0.10% × 0.25 = $15,000`',
          'Total: `$12,000 + $15,000 = **$27,000**`, or 0.045%'
        ],
        answer: 'If the market gained 2% over the quarter while cash earned 0.5%, waiting in cash would have cost 1.5%, or $900,000. For a job this short, the spread matters almost as much as the fee.' } },
      { key: 'For portfolio efficiency, ETFs invest spare cash, rebalance cheaply, complete missing exposures and hold the place while managers change.' }
    ] },

    { id: 'exposure-factor', h: 'Uses 2: asset class exposure, active and factor investing', los: [7], blocks: [
      { h3: 'Asset class exposure' },
      { p: 'The simplest use is **core exposure**: a few broad ETFs that give a whole asset allocation at low cost. A small charity can own thousands of shares and bonds across the world with four trades. Institutions do it too, above all in markets where owning the securities directly is slow and expensive, such as corporate bonds or emerging markets.' },
      { p: '**Tactical** users move in and out of countries, industries, credit or commodities in response to a view that may last weeks. They care most about spreads, volume and precise exposure. Many of the largest, oldest ETFs keep somewhat higher fees than newer rivals because their heavy trading suits these users.' },
      { p: 'Investors can also use ETFs to be **short**. Shares of an industry fund can be borrowed and sold to hedge that industry’s move while keeping chosen companies. And listed options exist on many of the bigger ETFs.' },
      { eg: 'Suppose you like one airline because it is better run than the others, but you fear a jump in fuel prices. Buy the airline and sell short an airline industry ETF of equal value. If the entire industry falls 12% and your airline falls 7%, you make about 5% on the pair.' },
      { h3: 'Factor and alternatively weighted funds' },
      { p: 'A standard index weights companies by market value. **Factor ETFs** follow rules that tilt towards a trait linked to higher return or lower risk: value, size, momentum, quality, low volatility or dividend yield. Alternatively weighted funds use another scheme, such as equal weights or weights based on sales or dividends. The next chapter on multifactor models explains where these factors come from.' },
      { p: 'Such a fund is active in what it chooses to own but passive in how it runs, because the rules are published and followed mechanically. Its result depends on whether the factor pays, and any factor can disappoint for years. Expect higher fees, more turnover and wider tracking gaps than in a broad market fund.' },
      { h3: 'Risk management' },
      { p: 'Some funds alter the risk of an exposure instead of its return. **Low volatility** funds hold calmer shares. **Duration-hedged** bond funds keep credit exposure and remove most interest rate risk with futures. **Currency-hedged** funds hold foreign shares and sell the foreign currency forward.' },
      { worked: { title: 'Worked example: hedged or unhedged', setup: 'A foreign share index gains 8% in its own currency while that currency falls 5% against yours.',
        steps: [
          'Unhedged return: `1.08 × 0.95 − 1 = **2.60%**`',
          'Hedged return: close to 8%, plus or minus the interest rate difference built into the forward contracts and a small hedging cost'
        ],
        answer: 'The hedge kept the share return and removed the currency loss. Had the currency risen 5%, the unhedged fund would have earned 13.40% and the hedge would have cost you that gain.' } },
      { h3: 'Discretionary active and thematic funds' },
      { p: 'An **active ETF** has a manager who picks securities, offered in the ETF wrapper for its trading, cost and tax features. Managers may dislike showing their holdings every day, since others could copy or trade ahead of them, so some markets allow structures that reveal less. The less the market knows about the basket, the harder the arbitrage, and spreads may be a little wider.' },
      { p: '**Thematic** funds bundle companies exposed to one idea, such as water or automation. They are narrow, often overlap with what you already own, and tend to be launched after the theme has done well. **Multi-asset** funds combine shares, bonds and other assets and rebalance themselves, giving a whole strategy in one trade.' },
      { table: { caption: 'Matching the job to the features that matter', head: ['Use', 'Typical holder', 'What to look for first'], rows: [
        ['Cash equitisation, transition', 'Fund managers, pension funds', 'Tight spread, benchmark match'],
        ['Core exposure', 'Any long-term investor', 'Low tracking difference and fee, tax efficiency'],
        ['Tactical exposure', 'Hedge funds, asset allocators', 'Liquidity, precise exposure, ability to short'],
        ['Factor investing', 'Investors seeking excess return', 'Index rules, strength of the tilt, turnover'],
        ['Risk management', 'Investors with an unwanted risk', 'How the hedge works and what it costs']
      ] } },
      { key: 'ETFs serve as core holdings, tactical positions, hedges, factor tilts and wrappers for active ideas; the use decides which feature matters most.' }
    ] },

    { id: 'choosing', h: 'Choosing an ETF for a stated need', los: [5, 6, 7], blocks: [
      { p: 'Exam cases describe a client and offer three funds. The right answer is almost never "the lowest fee". Work through the same six questions in order, and stop as soon as a fund fails one that the client cannot give up.' },
      { list: [
        '**Exposure.** Does the index hold what the client needs? Look at the index rules, weights, number of holdings and currency, not at the fund’s name.',
        '**Structure.** Fund or note, physical or swap-based, in-kind or cash creations, daily leverage or none. Do the client’s rules allow it?',
        '**Tracking.** Compare tracking differences over several years, and tracking error if the client is judged daily.',
        '**Cost for this holding period.** Trading cost once plus annual cost times years.',
        '**Liquidity.** Spread and volume for small orders, liquidity of the holdings for large ones.',
        '**Risks and tax.** Counterparties, chance of closure, lending practice and distributions.'
      ] },
      { table: { caption: 'Three candidate funds', head: ['', 'Harbour Emerging', 'Kestrel Emerging Swap', 'Linden Emerging'], rows: [
        ['Method', 'Physical, sampled', 'Total return swap', 'Physical, sampled'],
        ['Expense ratio', '0.35%', '0.20%', '0.20%'],
        ['Average yearly tracking shortfall', '0.47%', '0.25%', '0.30%'],
        ['Bid-ask spread', '0.30%', '0.25%', '0.60%'],
        ['Assets', '$2,400 million', '$900 million', '$18 million']
      ] } },
      { worked: { title: 'Worked example: nine months of emerging market shares', setup: 'A pension fund needs $30 million of broad emerging market exposure for nine months while it hires a manager. Its policy bars funds whose return depends on a swap. Use the table of candidate funds and leave out commission.',
        steps: [
          'Exposure: all three follow the same index, so all pass',
          'Structure: Kestrel uses swaps and is ruled out, although it is the cheapest: `0.25% + 0.25% × 0.75 = 0.4375%`',
          'Harbour, nine months: `0.30% + 0.47% × 0.75 = **0.6525%**`, or `$30 million × 0.6525% = $195,750`',
          'Linden, nine months: `0.60% + 0.30% × 0.75 = **0.825%**`, or `$30 million × 0.825% = $247,500`',
          'Liquidity: $30 million is larger than the whole Linden fund today, and Linden’s sponsor is losing money on it'
        ],
        answer: 'Choose Harbour. It is $51,750 cheaper than Linden over nine months and has no closure problem. Kestrel’s lower cost does not count, because the policy excludes it.' } },
      { worked: { title: 'Worked example: the same funds, a ten-year saver', setup: 'A private investor wants $20,000 of the same exposure for ten years and accepts any structure.',
        steps: [
          'Harbour: `0.30% + 0.47% × 10 = **5.00%**`',
          'Kestrel: `0.25% + 0.25% × 10 = **2.75%**`',
          'Linden: `0.60% + 0.30% × 10 = **3.60%**`',
          'Breakeven of Linden against Harbour: `(0.60% − 0.30%) ÷ (0.47% − 0.30%) = 1.76` years'
        ],
        answer: 'Kestrel is now both allowed and cheapest, as long as the saver understands the swap exposure and finds the collateral arrangements sound. Linden beats Harbour on cost after about 1.8 years, but the saver would have to accept a real chance that it closes.' } },
      { p: 'The funds did not change between the two cases. The holding period, the size of the order and the rules did. That is what the question is testing.' },
      { table: { caption: 'Quick matches for common needs', head: ['Need stated in the case', 'Look for', 'Avoid'], rows: [
        ['Days to weeks', 'Tightest spread, heavy trading', 'Choosing on the fee'],
        ['Many years, taxable', 'Smallest tracking shortfall, in-kind redemption, few distributions', 'High-turnover and cash-redemption funds'],
        ['Very large order', 'Liquid holdings, dealer or AP quotes', 'Judging by ETF volume alone'],
        ['No counterparty exposure', 'Physical fund, limited lending', 'ETNs and swap-based funds'],
        ['Twice the market for a year', 'Futures or borrowing set for the full period', 'A daily 2× fund'],
        ['Policy benchmark must be matched', 'Same index, full replication', 'Factor or thematic funds']
      ] } },
      { tip: 'Turn the case into three facts before you look at the funds: how long, how large, and what is not allowed. They usually eliminate two of the three choices.' },
      { trap: 'A lower expense ratio with a worse tracking difference is not cheaper. Linden and Kestrel print the same fee of 0.20% yet cost 0.30% and 0.25% a year. Trust the result, not the label.' },
      { key: 'Pick the fund that passes the client’s limits first, then compare total cost for the client’s own holding period and order size.' }
    ] }
  ],
  recap: [
    'Investors trade ETF shares with each other in the secondary market; authorised participants create and redeem shares with the fund in the primary market.',
    'Creation swaps a basket of securities for new ETF shares at NAV, usually in kind; redemption is the reverse, and NAV per share is unchanged by either.',
    'Arbitrage keeps price near value: a premium leads to creations, a discount to redemptions, once the gap is larger than the cost of acting.',
    'In-kind redemption makes the investor who trades bear the cost and tax, and lets the fund hand over low-cost lots without distributing the gain.',
    'An ETF’s true liquidity is that of its holdings, so thin trading in the ETF does not rule out a large order.',
    'Tracking difference is the shortfall against the index; tracking error is the standard deviation of the daily gap, annualised.',
    'The sources of mismatch are fees, sampling, depositary receipts and other ETFs, index changes, fund accounting, regulation and tax, and manager operations such as securities lending.',
    'A spread reflects creation costs, the basket’s spread, hedging risk and profit, less the saving from offsetting orders.',
    'Premiums and discounts often come from a stale NAV (time zones, untraded bonds); the real ones come from costly, blocked or overwhelmed arbitrage.',
    'Holding-period cost is trading cost paid once plus annual cost times years, so spreads rule short holdings and fees or tracking rule long ones.',
    'ETNs carry the issuer’s full credit risk, swap funds a limited exposure, and securities lending a small one.',
    'Small, unprofitable funds may close, returning NAV at a time and tax cost you did not choose.',
    'Leveraged and inverse funds hit their multiple only for one day; swings erode them and trends help them.',
    'Managers use ETFs to invest cash, rebalance, complete a benchmark, bridge transitions, and take core, tactical, factor or hedged exposure.'
  ],
  formulas: [
    ['Arbitrage band', 'iNAV − c ≤ ETF price ≤ iNAV + c'],
    ['Tracking difference', 'TD = R_ETF − R_index'],
    ['Annualised tracking error', 'TE = √(Σ (d_t − d_avg)^2 ÷ (n − 1)) × √N'],
    ['Percentage bid-ask spread', 'Spread = (Ask − Bid) ÷ Mid'],
    ['What a spread is made of', 'Spread ≈ Creation cost + Basket spread + Risk charge + Profit − Offset discount'],
    ['Premium or discount to NAV', 'Premium or discount = (Price − NAV) ÷ NAV'],
    ['Holding-period cost', 'Holding-period cost = Round-trip trading cost + Annual cost × T'],
    ['Breakeven holding period', 'T_BE = (Trading cost_A − Trading cost_B) ÷ (Annual cost_B − Annual cost_A)'],
    ['Daily leveraged fund return', 'R_fund = (1 + L × r₁) × (1 + L × r₂) × ... × (1 + L × r_n) − 1']
  ],
  glossary: [
    ['Exchange-traded fund (ETF)', 'A fund whose shares trade on an exchange and can be created or redeemed in large blocks.'],
    ['Authorised participant (AP)', 'A dealer approved by the sponsor to create and redeem ETF shares.'],
    ['Creation unit', 'The block size, often 50,000 shares, in which the fund deals with APs.'],
    ['Creation basket', 'The published list of securities an AP delivers for one creation unit.'],
    ['In-kind', 'Paid in securities instead of cash.'],
    ['Indicated NAV (iNAV)', 'A running estimate of the basket’s value during the trading day.'],
    ['Arbitrage gap', 'The range around iNAV in which arbitrage does not cover its costs.'],
    ['Expense ratio', 'Yearly fund operating costs as a percentage of average net assets.'],
    ['Tracking difference', 'Fund NAV return minus index return over a period.'],
    ['Tracking error', 'Annualised standard deviation of the periodic differences between fund and index returns.'],
    ['Representative sampling', 'Holding a subset of index securities chosen to behave like the whole.'],
    ['Depositary receipt', 'A security listed in one country that represents shares held in another.'],
    ['Premium or discount', 'The percentage by which market price is above or below NAV.'],
    ['Tax fairness', 'The person who trades bears the tax caused by the trade.'],
    ['Tax efficiency', 'The fund avoids realising gains, so tax waits until holders sell.'],
    ['Exchange-traded note (ETN)', 'Unsecured bank debt that pays an index return and trades on an exchange.'],
    ['Synthetic replication', 'Getting the index return from a swap instead of from owning the securities.'],
    ['Soft closure', 'A halt to creations or a change of strategy that alters a fund without closing it.'],
    ['Path dependence', 'When the result depends on the order and size of daily moves, not only on the start and end.'],
    ['Cash equitisation', 'Investing spare cash in an ETF to keep market exposure.'],
    ['Completion strategy', 'Using an ETF to fill an exposure missing from the combined portfolio.'],
    ['Transition management', 'Holding exposure through an ETF while changing managers or strategies.'],
    ['Factor ETF', 'A rules-based fund tilted towards a trait such as value or low volatility.']
  ],
  checks: [
    ['50000*50', '2,500,000'], ['2500000-2495000', '5,000'],
    ['50000*(50.25-50)', '12,500'], ['0.03+0.02+0.01', '0.06'], ['50000*0.06', '3,000'], ['50000*(50.25-50-0.06)', '9,500'],
    ['50000*(50-49.80)', '10,000'], ['50000*(50-49.80-0.06)', '7,000'],
    ['50-0.06', '49.94'], ['50+0.06', '50.06'], ['0.06/50*100', '0.12%'], ['30-0.24', '29.76'], ['30+0.24', '30.24'], ['0.24/30*100', '0.80%'],
    ['100e6*0.0015', '150,000'], ['150000/900e6*100', '0.0167%'], ['90000/900e6*100e6*(1-0.6)', '4,000'], ['90000/900e6*100e6*0.4*0.2', '800'],
    ['1000*(80-30)', '50,000'], ['1500*(80-55)', '37,500'], ['2500*80-(1000*30+1500*55)', '87,500'], ['4500*80-(30000+1500*55+2000*78)', '91,500'],
    ['500000/20000', '25'], ['500000*40/30e9*100', '0.07%'],
    ['50*0.001/365', '0.000137'],
    ['(-0.03+0.01+0.02-0.06+0.01)/5', '−0.01'],
    ['[0.77-0.80,-0.49+0.50,0.32-0.30,-1.16+1.10,0.91-0.90].reduce((a,d)=>a+(d+0.01)**2,0)', '0.0046'],
    ['Math.sqrt(0.0046/4)', '0.0339'], ['Math.sqrt(0.0046/4*252)', '0.54'],
    ['1.008*0.995*1.003*0.989*1.009', '1.003857'], ['1.0077*0.9951*1.0032*0.9884*1.0091', '1.003350'],
    ['(1.0077*0.9951*1.0032*0.9884*1.0091-1.008*0.995*1.003*0.989*1.009)*100', '−0.0507'],
    ['252*0.002', '0.504'], ['1.2*0.04', '0.048'],
    ['(1.01*1.005-1)*100', '1.5050'], ['(1.014*1.001-1)*100', '1.5014'], ['(1.014*1.001-1.01*1.005)*100', '−0.0036'],
    ['(28-20)*0.10', '0.80'], ['0.005*(9.4-2)', '0.037'], ['0.2*0.4*0.75', '0.06'],
    ['-0.35-0.12-0.10-0.04+0.08+0.06', '−0.47'], ['9.40-0.47', '8.93'],
    ['(50.01-50)/((50.01+50)/2)*100', '0.02'], ['(30.05-29.96)/((30.05+29.96)/2)*100', '0.30'], ['1e6*0.0015', '1,500'],
    ['0.04+0.06+0.01+0.01-0.10', '0.02'], ['0.15+0.45+0.14+0.06-0.50', '0.30'], ['0.04+0.06+0.01+0.01', '0.12'], ['0.15+0.45+0.14+0.06', '0.80'],
    ['(30.18/30-1)*100', '0.60'], ['400000*(30.18-30)', '72,000'], ['400000*30*0.004', '48,000'], ['400000*(0.18-0.12)', '24,000'],
    ['(50.10/50-1)*100', '0.20'], ['(24.55/25-1)*100', '−1.80'],
    ['31.5*0.997', '31.4055'], ['(31.5*0.997/(30*1.005)-1)*100', '4.16'], ['(31.5/30-31.4055/30.15)*100', '0.84'],
    ['(40.55/40-1)*100', '1.375'], ['40*1.015', '40.60'], ['(40.55/(40*1.015)-1)*100', '−0.12'],
    ['(24.5/25-1)*100', '−2.00'], ['25*(1-0.7*0.03)', '24.475'], ['(24.5/24.475-1)*100', '0.10'], ['(100/99.6-1)*100', '0.40'],
    ['3*0.2', '0.60'], ['8-0.6', '7.40'],
    ['0.05*2+0.10', '0.20'], ['0.2+0.1/12', '0.21'], ['0.45/12', '0.04'], ['0.2+0.1*5', '0.70'], ['0.45*5', '2.25'], ['0.2/(0.45-0.1)', '0.57'], ['0.2+0.1*(0.2/0.35)', '0.257'],
    ['0.25+0.04*0.25', '0.26'], ['0.02+0.09*0.25', '0.0425'], ['0.25+0.4', '0.65'], ['0.02+0.9', '0.92'], ['(0.25-0.02)/(0.09-0.04)', '4.6'],
    ['10/20000*100', '0.05'], ['10/1000*100', '1.00'],
    ['0.4+1.2', '1.60'], ['1.6-0.65', '0.95'], ['(500-480)/500*100', '4'], ['(50*1.06-50*1.02)/1000*100', '0.20'],
    ['18e6*0.002', '36,000'], ['200000-18e6*0.002', '164,000'], ['200000/0.002/1e6', '100'],
    ['100*1.1*0.92*1.06*0.93', '99.763'], ['(1.1*0.92*1.06*0.93-1)*100', '−0.24'],
    ['100*1.2*0.84*1.12*0.86', '97.091'], ['(1.2*0.84*1.12*0.86-1)*100', '−2.91'],
    ['100*0.9*1.08*0.94*1.07', '97.764'], ['(0.9*1.08*0.94*1.07-1)*100', '−2.24'],
    ['100*1.1*0.92*1.06', '107.272'], ['100*1.2*0.84*1.12', '112.896'], ['100*0.9*1.08*0.94', '91.368'],
    ['240*0.92', '220.8'], ['120-240*0.08', '100.8'], ['240*0.92-2*100.8', '19.2'], ['1.1*0.92*100-100', '1.2'],
    ['(1-1.05*0.95)*100', '0.25'], ['(1-1.1*0.9)*100', '1.00'], ['(1-1.15*0.85)*100', '2.25'],
    ['(1.05**4-1)*100', '21.55'], ['(1.1**4-1)*100', '46.41'], ['(1-0.95**4)*100', '18.55'],
    ['0.03*(10-2)', '0.24'], ['0.0024*800', '1.92'], ['24e6*0.0012', '28,800'],
    ['0.04*200e6*0.0004', '3,200'], ['8e6*0.0035', '28,000'], ['0.06*500', '30'], ['0.06*5', '0.30'],
    ['60e6*0.0002', '12,000'], ['60e6*0.001/4', '15,000'], ['60e6*(0.0002+0.001/4)', '27,000'], ['27000/60e6*100', '0.045'], ['60e6*0.015', '900,000'],
    ['(1.08*0.95-1)*100', '2.60'], ['(1.08*1.05-1)*100', '13.40'],
    ['0.25+0.25*0.75', '0.4375'], ['0.3+0.47*0.75', '0.6525'], ['30e6*0.006525', '195,750'], ['0.6+0.3*0.75', '0.825'], ['30e6*0.00825', '247,500'], ['247500-195750', '51,750'],
    ['0.3+4.7', '5.00'], ['0.25+2.5', '2.75'], ['0.6+3', '3.60'], ['(0.6-0.3)/(0.47-0.3)', '1.76']
  ]
});
