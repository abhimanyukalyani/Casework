/* Level I Equity Investments, Learning Module 3: Equity Issuance and Trading.
   Original teaching text written for this site. */
LESSON('r1-equity-03', {
  minutes: 95,
  why: 'The last two chapters asked what a share is and what rights it carries. This one asks how a share gets to an investor. You follow one company from the day it first sells shares, through later sales, to the places where those shares change hands every second. Then you learn to measure how easily a share can be traded, and how thousands of shares are grouped into indexes. Every price you use in the valuation chapters comes out of this machinery.',
  before: ['r1-corp-01', 'r1-quant-02', 'r1-quant-03', 'r1-equity-01'],
  outcomes: [
    'Describe primary and secondary public equity markets, what each is for, and the ways a company sells shares in the primary market',
    'Compare trading in equities on an exchange, off an exchange and over the counter',
    'Describe measures of liquidity for a listed share, and calculate its float and average daily volume',
    'Describe the main types of equity indexes and what each is used for',
    'Background to the outcomes above: explain how orders and matching work, and how long, short and margin positions gain and lose'
  ],
  parts: [
    { from: 'two-markets', h: 'New shares: the primary market', why: 'A share must be created and sold before anyone can trade it, so issuing comes first.' },
    { from: 'secondary-work', h: 'Old shares: how they trade', why: 'Once shares exist, their owners want to buy and sell. Here you see the people, the orders and the places that make it work.' },
    { from: 'long-short', h: 'Positions: long, short and borrowed', why: 'Knowing how to trade, you can now ask what a trader stands to gain or lose, including with borrowed shares or money.' },
    { from: 'spread-depth', h: 'Measure how easy trading is', why: 'Some shares are easy to trade and others are not. This part puts numbers on the difference.' },
    { from: 'index-types', h: 'See the whole market at once', why: 'Indexes group shares together, and they use the float and liquidity you have just measured to decide which shares go in.' }
  ],
  sections: [
    { id: 'two-markets', h: 'Primary and secondary markets', q: 'When you buy a share, who gets your money?',
      link: 'We start with the simplest fact about any share purchase, where the cash goes, because it splits the whole subject in two.',
      los: [0], blocks: [
      { h3: 'New car, used car' },
      { p: 'Buy a new car and your money goes to the car maker, which uses it to build more cars. Buy the same model second-hand and your money goes to the previous driver. The maker gets nothing. Shares work in exactly the same way.' },
      { def: ['Primary market', 'The market in which newly created securities are sold for the first time. The issuer, meaning the company that creates the shares, receives the money.'] },
      { def: ['Secondary market', 'The market in which existing securities pass from one investor to another. The seller receives the money. The company receives nothing and its number of shares does not change.'] },
      { fig: { type: 'sides', title: 'Follow the cash and the shares', left: ['Primary market', ['Company creates new shares', 'Investor pays the company', 'Share count goes up', 'Happens once in the life of each share']], right: ['Secondary market', ['Shares already exist', 'Investor pays another investor', 'Share count stays the same', 'Can happen thousands of times a day']] } },
      { trap: '"Secondary" describes the market, not the size or timing of a sale. A listed company that sells new shares for the fifth time is in the **primary** market each time, because the company creates the shares and receives the cash.' },
      { h3: 'What each market is for' },
      { list: [
        '**The primary market raises capital.** It moves savings from people who have money to companies that have uses for it: factories, research, paying down debt. Because investors can refuse a poor offer, it also steers money towards better projects.',
        '**The secondary market provides liquidity.** **Liquidity** means being able to buy or sell quickly, at low cost and near the current price. An owner who needs cash can sell without asking the company for it.',
        '**The secondary market discovers prices.** Thousands of buyers and sellers, each with some information, push the price to a level where they balance. That price tells everyone, the company included, what the shares are thought to be worth.'
      ] },
      { h3: 'Why the first needs the second' },
      { p: 'Companies receive nothing from secondary trades, yet they care a great deal about them. Few people would buy a new share if they could never sell it. The easier it is to sell later, the more they will pay today, so a lively secondary market lowers the company’s cost of raising equity. The secondary price also guides the price of any new shares.' },
      { eg: 'Think of a concert ticket that can be resold and one that cannot. You would pay more for the first, even if you fully intend to go. The right to change your mind has value.' },
      { h3: 'Public and private sales' },
      { p: 'Either market can be public or private. In a **public market**, shares are offered to anyone, and the company must publish regular information. In a **private market**, shares are sold to a few chosen investors, and resale is limited. The chapter on equity instrument features compares public and private equity. Here we stay with public markets, apart from one private route that listed companies use.' },
      { key: 'Primary market: new shares, cash to the company. Secondary market: existing shares, cash to the seller. The secondary market makes the primary market possible.' }
    ] },

    { id: 'book-building', h: 'The first public sale: pricing an IPO', q: 'How does a company with no market price decide what to charge?',
      link: 'The primary market is where new shares are born. A company’s first public sale is the hardest one, because there is no market price to copy.',
      los: [0], blocks: [
      { h3: 'Meet the company we follow' },
      { p: 'Corvane, an invented maker of electric ferries, has 30 million shares held by its founders and early backers. It wants to build a second shipyard and decides to sell shares to the public. This is an **initial public offering (IPO)**: the first sale of a company’s shares to the public, after which they are listed on an exchange.' },
      { p: 'The chapter on organisational forms and issuers compares three ways of becoming public: the IPO, the direct listing (existing shares simply start trading, usually with no new money) and the merger with a listed cash shell, or SPAC. It also shows how an IPO’s cash is split between company and selling owners. Here we look at the question it left open: how the price is set.' },
      { h3: 'The people who run the sale' },
      { p: 'Corvane hires investment banks as **underwriters**. They check the company, help to write the **prospectus** (the legal document that describes the business and its risks) and find the buyers. Existing owners usually promise not to sell for some months after the IPO, which is called a **lock-up**. Two arrangements are common, and the difference is who carries the risk of unsold shares.' },
      { table: { caption: 'Two ways a bank can sell an issue', head: ['', 'Firm commitment (underwritten)', 'Best efforts'], rows: [
        ['What the bank promises', 'To buy the whole issue and resell it', 'To try to sell it'],
        ['Who holds unsold shares', 'The bank', 'The issuer: they are not sold'],
        ['Fee', 'Higher, as pay for the risk', 'Lower'],
        ['Certainty of cash', 'High', 'Low']
      ] } },
      { h3: 'Asking the market: the book' },
      { p: 'In **book-building**, the banks announce a price range and ask large investors how many shares they would buy at each price. These replies are the **book**. The banks add them from the highest price down, because someone willing to pay $17 is also happy to pay $15. The price is then set where demand covers the shares on offer, usually with some to spare.' },
      { worked: { title: 'Worked example: reading Corvane’s book', setup: 'Corvane offers 12 million shares: 10 million new ones and 2 million sold by an early backer. Investors’ best bids are: 5 million shares at $17, a further 4 million at $16, 9 million at $15 and 9 million at $14.',
        steps: [
          'Demand at $17: 5 million',
          'Demand at $16: `5 + 4 = 9` million. Still less than 12 million, so a $16 price would leave shares unsold',
          'Demand at $15: `9 + 9 = 18` million. Enough',
          'The highest price that sells everything is **$15**. The issue is covered `18 ÷ 12 = 1.5` times',
          'If all bidders are treated alike, each gets `12 ÷ 18 = 66.7%` of what they asked for'
        ],
        answer: 'The offer price is $15. Corvane itself raises `10 × $15 = $150` million before fees, and the backer gets `2 × $15 = $30` million. Corvane now has `30 + 10 = 40` million shares.' } },
      { p: 'An issue with more demand than shares is **oversubscribed**. One with too little is **undersubscribed**, and in a firm commitment the banks are left holding the rest.' },
      { h3: 'Why IPOs are often priced low' },
      { p: 'On average, across many countries and years, IPO shares have closed their first day above the offer price. This is **underpricing**. If Corvane closes at $18, first-day buyers gain `(18 − 15) ÷ 15 = 20%`, and Corvane has given up `$3 × 10 = $30` million it might have raised. Banks accept a low price partly to reward investors for revealing what they would pay, and partly to avoid being left with unsold shares.' },
      { trap: 'Underpricing is a cost to the **company and the selling owners**, not to the underwriters. And a bank that buys on a firm commitment prefers a price that sells easily, so its interest and the issuer’s are not quite the same.' },
      { key: 'An IPO price comes from a book of investors’ bids; it is set where demand covers the offer, and on average it is set a little too low.' }
    ] },

    { id: 'raising-more', h: 'Later sales by a listed company', q: 'How does a company that is already listed sell more shares?',
      link: 'Corvane is now listed, so a market price exists. That makes later sales quicker, and it raises a new question: is the new price fair to the people who already own shares?',
      los: [0], blocks: [
      { h3: 'A menu of routes' },
      { p: 'A sale of new shares by an already listed company is a **seasoned offering**, also called a follow-on offering. "Seasoned" just means that the shares already have a trading history. All of the routes below are primary market sales. They differ in who may buy and how fast the sale can be done.' },
      { table: { caption: 'How a listed company can sell new shares', head: ['Route', 'Who buys', 'Main attraction', 'Main drawback'], rows: [
        ['Public follow-on', 'Any investor', 'Large sums, wide ownership', 'Slower; full documents'],
        ['Accelerated book-build', 'Large investors, often overnight', 'Speed: price has little time to move', 'Sold at a small discount'],
        ['Shelf offering', 'Any investor, in pieces over time', 'Approve once, sell when conditions suit', 'Needs up-to-date public reports'],
        ['At-the-market sale', 'Whoever is buying on the exchange', 'Small amounts at the current price', 'Too slow for a large need'],
        ['Private placement', 'A few chosen investors', 'Less paperwork, quick, quiet', 'Discount; resale may be limited'],
        ['Rights issue', 'Existing shareholders first', 'Protects their share of the company', 'Takes weeks; price must be low']
      ] } },
      { h3: 'Shelf offerings in a sentence or two' },
      { p: 'In a **shelf registration** the company files one set of documents covering, say, $300 million of shares. It then keeps the approval "on the shelf" and sells pieces when it likes, over a period set by the regulator. An **at-the-market** sale is often made from a shelf: a broker feeds small amounts of new shares into normal trading.' },
      { eg: 'A shelf registration is like getting a pre-approved loan limit from your bank. The form-filling is done once. You draw the money when you need it.' },
      { h3: 'Private placements' },
      { p: 'A **private placement** sells shares directly to a small group of large or expert investors, without a public offer. Rules are lighter because such buyers are expected to look after themselves. When a listed company does this, it is often called a **private investment in public equity (PIPE)**. The buyers usually want a discount, because they take a large block at once and may have to hold it for a while.' },
      { h3: 'Two kinds of dilution' },
      { p: '**Dilution** is a fall in what an existing share stands for. There are two kinds and the exam likes to mix them up. Ownership dilution: your percentage of the company falls whenever new shares go to someone else. Value dilution: each of your shares is worth less, which happens only if the new shares are sold **below** what the shares are worth.' },
      { worked: { title: 'Worked example: Corvane places shares at a discount', setup: 'Corvane has 40 million shares at a market price of $20.00. It places 4 million new shares with a pension fund at $18.00. Assume the cash is simply added to the value of the company.',
        steps: [
          'Value before: `40 × $20.00 = $800` million',
          'Cash raised: `4 × $18.00 = $72` million',
          'Value after, spread over 44 million shares: `(800 + 72) ÷ 44 = **$19.82**`',
          'Loss to old owners: `40 × (20.00 − 19.8182) = $7.27` million',
          'Gain to the pension fund: `4 × (19.8182 − 18.00) = $7.27` million'
        ],
        answer: 'The discount moved $7.27 million from old owners to the new one. An owner who had 10% of the company (4 million shares) now has `4 ÷ 44 = 9.09%` of it. Both kinds of dilution happened.' } },
      { p: 'Had the shares been sold at $20.00, the value per share would have stayed at $20.00. The 10% owner would still have slipped to 9.09%, but would not have lost any money. The total company would simply be larger.' },
      { trap: 'Issuing shares does not automatically reduce the value of each share. Selling at the fair price leaves value per share unchanged. A discount, or wasting the money afterwards, is what destroys value.' },
      { key: 'Listed companies can sell new shares publicly, from a shelf, privately or to existing owners; a sale below fair value moves wealth from old owners to new ones.' }
    ] },

    { id: 'rights-issue', h: 'Rights issues and the theoretical ex-rights price', q: 'How can shares be sold cheaply without cheating the existing owners?',
      link: 'The discounted placement took $7.27 million from Corvane’s old owners. A rights issue avoids that by offering the cheap shares to the old owners themselves.',
      los: [0], blocks: [
      { h3: 'First refusal for existing owners' },
      { p: 'In a **rights issue**, each shareholder receives the right to buy new shares in proportion to the shares already held, at a fixed **subscription price** set below the market price. "1 for 4 at $16" means: for every 4 shares you own, you may buy 1 new share for $16. In some countries the law gives shareholders this first claim, called a **pre-emptive right**, unless they vote to give it up.' },
      { eg: 'A bakery owned by five friends needs money. Selling a cheap stake to a stranger would be unfair to them. Offering each friend an equal slice of the cheap stake is not, because whatever one side of their purse loses, the other side gains.' },
      { h3: 'What the share should be worth afterwards' },
      { p: 'Before the deal, a bundle of 4 old shares is worth four times the market price. Take up the offer and you add one share and pay in $16. The value of the bundle of 5 is the old value plus the cash you put in. Divide by 5 and you have the fair price after the issue. Shares bought up to a set date carry the right (**cum-rights**, meaning "with rights"); from the next trading day they do not (**ex-rights**).' },
      { formula: 'TERP = (n × P_cum + k × S) ÷ (n + k)', name: 'Theoretical ex-rights price', vars: [['TERP', 'theoretical ex-rights price'], ['n', 'old shares needed for the offer'], ['k', 'new shares offered for those n'], ['P_cum', 'market price with the right attached'], ['S', 'subscription price']], where: 'It is a weighted average of the old price and the subscription price.' },
      { formula: 'Value of the right to buy one new share = TERP − S', name: 'Value of a right', vars: [['TERP', 'theoretical ex-rights price'], ['S', 'subscription price']], where: 'Per **old** share, the right is worth `P_cum − TERP`.' },
      { worked: { title: 'Worked example: Corvane’s 1 for 4 rights issue', setup: 'Two years on, Corvane’s shares are back at $20.00. It has 44 million shares and offers 1 new share for every 4 held, at $16.00.',
        steps: [
          'New shares: `44 ÷ 4 = 11` million. Cash raised: `11 × $16.00 = $176` million',
          'Bundle before: `4 × $20.00 = $80.00`. Add the payment: `$80.00 + $16.00 = $96.00`',
          'TERP: `$96.00 ÷ 5 = **$19.20**`',
          'Check with the whole company: `(44 × 20 + 176) ÷ 55 = 1,056 ÷ 55 = $19.20`',
          'Right to buy one new share: `$19.20 − $16.00 = **$3.20**`',
          'Per old share: `$20.00 − $19.20 = $0.80`, and 4 old shares give one right: `4 × $0.80 = $3.20`'
        ],
        answer: 'The price should fall to $19.20 when the shares go ex-rights. The fall is not bad news. It is the value of the right, now separated from the share.' } },
      { h3: 'Three choices for a shareholder' },
      { p: 'Dev owns 400 shares worth $8,000, so he may buy 100 new shares. If the rights are **renounceable**, he may also sell them in the market. If they are non-renounceable, he can only use them or lose them.' },
      { worked: { title: 'Worked example: Dev’s three choices', setup: 'All use the TERP of $19.20 and the right worth $3.20 per new share.',
        steps: [
          'Take up: pay `100 × $16.00 = $1,600` and hold 500 shares worth `500 × $19.20 = $9,600`. Net: `9,600 − 1,600 = **$8,000**`',
          'Sell the rights: hold 400 shares worth `400 × $19.20 = $7,680` and receive `100 × $3.20 = $320`. Total: `**$8,000**`',
          'Do nothing: hold 400 shares worth **$7,680** and let the rights lapse'
        ],
        answer: 'Using or selling the rights leaves Dev exactly as rich as before. Ignoring them costs him $320. (In some markets the company sells lapsed rights and passes on any gain.)' } },
      { fig: { type: 'bars', title: 'What Dev has after the rights issue, net of what he pays', unit: '$', items: [['Take up', 8000, '500 shares less $1,600 paid'], ['Sell the rights', 8000, '400 shares plus $320 cash'], ['Do nothing', 7680, '400 shares, rights lost']] } },
      { p: 'There is one difference between the first two. If Dev takes up his rights he keeps his percentage of the company. If he sells them, he keeps his wealth but owns a smaller percentage of a larger company.' },
      { h3: 'Making sure the money arrives' },
      { p: 'If the market price dropped below $16.00 during the offer, nobody would pay $16.00 to use a right. To guard against this, the subscription price is set well below the market price, and banks may agree to buy any shares not taken up. That is a **standby** arrangement, a form of underwriting.' },
      { trap: 'The discount in a rights issue is not a gift. Shareholders gain on the new shares exactly what they lose on the old ones. A deeper discount changes the TERP and the value of the right, but not the wealth of an owner who uses or sells the rights.' },
      { tip: 'The TERP must lie between the subscription price and the old price, and closer to the old price when few new shares are offered. If your answer is the plain average, $18.00 here, you forgot the weights.' },
      { key: 'The ex-rights price is the weighted average of old shares at the old price and new shares at the subscription price; owners who take up or sell their rights lose nothing.' }
    ] },

    { id: 'secondary-work', h: 'What a good secondary market does, and who works there', q: 'Who makes it possible to sell a share in seconds?',
      link: 'Corvane now has 55 million shares in investors’ hands, and the company’s part is over. From here on, its shares move from investor to investor.',
      los: [0, 1], blocks: [
      { h3: 'People trade for different reasons' },
      { list: [
        '**To move money through time.** Savers buy shares today to have money later. Others sell shares to spend now.',
        '**To change their risk.** An investor who has too much in one company sells some of it and spreads the money.',
        '**To use information.** Someone who has studied Corvane and thinks it is worth more than its price buys it, hoping to be right.'
      ] },
      { p: 'The first two groups trade whatever their view of the price is. The third group makes the price informative: their buying and selling pushes it towards what the company is worth. A market needs both.' },
      { h3: 'Signs that a market works well' },
      { list: [
        '**Timely and accurate information** about past trades, current offers and the companies themselves.',
        '**Liquidity,** so that a normal trade does not move the price much.',
        '**Low trading costs.** A market with low costs is called operationally efficient.',
        '**Prices that reflect information quickly.** A market with this quality is called informationally efficient.',
        '**Trust.** Rules are enforced, and trades that are agreed are completed.'
      ] },
      { h3: 'Brokers and dealers' },
      { p: 'You cannot walk into an exchange and shout for a share. You go through a middleman, and there are two kinds. The difference is whether they own what they sell.' },
      { def: ['Broker', 'An agent who finds the other side of a trade for a client and earns a commission. A broker does not own the shares and takes no price risk.'] },
      { def: ['Dealer', 'A trader who buys and sells for its own account. A dealer sells from its own stock of shares, called its **inventory**, and earns the difference between its buying and its selling price. A dealer who promises to quote prices regularly is a **market maker**.'] },
      { eg: 'An estate agent is a broker: the agent introduces the buyer and never owns the house. A used-car lot is a dealer: it buys your car today, hopes to sell it next week for more, and loses if prices fall meanwhile.' },
      { h3: 'Two prices, not one' },
      { p: 'A dealer quotes two prices. The **bid** is the price at which the dealer will buy from you. The **ask** (or offer) is the price at which the dealer will sell to you. The ask is higher, and the gap is the **bid-ask spread**. It pays the dealer for its costs, for the risk of holding shares, and for the risk that the other side knows something the dealer does not.' },
      { trap: 'Always read the bid and the ask from the dealer’s side. If you are **selling**, you receive the **bid**, the lower price. If you are **buying**, you pay the **ask**, the higher one.' },
      { key: 'A good secondary market is informed, liquid, cheap and trusted; brokers find the other side for a fee, while dealers are the other side and earn the spread.' }
    ] },

    { id: 'orders', h: 'Orders and the order book', q: 'What exactly happens when you press the buy button?',
      link: 'You have met the people. Now give them an instruction, and watch how the exact wording of that instruction decides the price you get.',
      los: [4, 1], blocks: [
      { h3: 'Three parts of every order' },
      { p: 'Every order says which share, buy or sell, and how many. After that it carries up to three kinds of instruction: **execution** instructions (at what price it may trade), **validity** instructions (when it may trade) and **clearing** instructions (who will arrange the final exchange of shares and cash).' },
      { def: ['Market order', 'Trade at once at the best price now available. You are nearly sure to trade, but not sure of the price.'] },
      { def: ['Limit order', 'Trade only at a stated price or better. A buy limit sets the most you will pay; a sell limit sets the least you will accept. You are sure of the price, but not sure to trade.'] },
      { h3: 'Reading an order book' },
      { p: 'Limit orders that cannot trade yet wait in a list called the **limit order book**. Here is Corvane’s one quiet morning. The best bid is the highest price anyone will pay, $19.10. The best ask is the lowest price anyone will accept, $19.14. Halfway between is the **midpoint**, $19.12.' },
      { table: { caption: 'Corvane’s order book', head: ['Bid size (shares)', 'Bid price', 'Ask price', 'Ask size (shares)'], rows: [
        ['300', '$19.10', '$19.14', '400'],
        ['500', '$19.08', '$19.17', '600'],
        ['1,200', '$19.05', '$19.20', '1,000']
      ] } },
      { p: 'Most exchanges rank waiting orders by **price, then time**. The best price trades first. Among orders at the same price, orders that show their full size often go before hidden ones, and then the earliest goes first.' },
      { worked: { title: 'Worked example: a market order walks up the book', setup: 'Priya sends a market order to buy 800 Corvane shares.',
        steps: [
          'She takes all 400 shares at the best ask: `400 × $19.14 = $7,656`',
          'She needs 400 more and takes them at the next price: `400 × $19.17 = $7,668`',
          'Total: `7,656 + 7,668 = $15,324`',
          'Average price: `15,324 ÷ 800 = **$19.155**`'
        ],
        answer: 'She paid 1.5 cents a share more than the best ask she saw on the screen. The best ask is now $19.17, with 200 shares left. Her own order moved the price.' } },
      { worked: { title: 'Worked example: the same order with a limit', setup: 'Go back to the original book. This time Priya sends a limit order to buy 800 shares at $19.15.',
        steps: [
          'The 400 shares at $19.14 are within her limit, so they trade at $19.14',
          'The next ask, $19.17, is above her limit, so nothing more trades',
          'Her remaining 400 shares join the book as a bid at $19.15'
        ],
        answer: 'She is now the best bid, and the spread has shrunk from `19.14 − 19.10 = $0.04` to `19.17 − 19.15 = $0.02`. She saved money on price but still lacks half of her shares.' } },
      { p: 'Notice who did what. Priya’s limit order that stayed in the book **made** the market: it offered others a chance to trade. Orders that trade at once **take** the market. Traders who take liquidity pay the spread, and those who supply it hope to earn it.' },
      { h3: 'Stop orders' },
      { p: 'A **stop order** sleeps until the price reaches a stated level, the stop price, and then becomes a market order. A **stop-loss sell** sits below the current price and is used to limit losses. A **stop buy** sits above it and is used by those who would be hurt by a rise. A **stop-limit** order becomes a limit order instead of a market order.' },
      { eg: 'Priya owns Corvane at $19.12 and places a stop-loss sell at $17.50. Overnight, bad news arrives and trading opens at $16.80. The stop wakes up and sells at about $16.80, not at $17.50. The stop price is the alarm clock, not the price she is promised.' },
      { trap: 'A stop order and a limit order at the same price are opposites. A sell **limit** normally sits above the market ("sell only if it rises to 22"). A sell **stop** sits below it ("sell if it falls to 17.50"). A stop order guarantees neither the price nor the result.' },
      { h3: 'When an order may trade, and how much shows' },
      { list: [
        '**Day order.** Cancelled if not filled by the end of the day. This is the usual default.',
        '**Good-till-cancelled.** Stays until it is filled or withdrawn, often up to a maximum set by the broker.',
        '**Immediate-or-cancel** (fill-or-kill). Trades what it can right now, and the rest is cancelled. Some venues use fill-or-kill for "all of it or none".',
        '**Market-on-close.** Trades at the closing price, which suits index funds because indexes are valued at the close.',
        '**Hidden and iceberg orders.** A hidden order is seen only by the venue. An iceberg shows a small part and refills it, so that others do not see a large buyer coming.'
      ] },
      { key: 'A market order is certain to trade but not at what price; a limit order is certain of its price but not of trading; a stop order waits for a trigger, then acts.' }
    ] },

    { id: 'matching', h: 'How markets match buyers with sellers', q: 'Who decides the price when many people want to trade?',
      link: 'Corvane’s order book is one way to bring buyers and sellers together. It is worth knowing the others, because the places where shares trade differ mainly in this.',
      los: [1, 4], blocks: [
      { h3: 'Three ways to find the other side' },
      { table: { caption: 'Three market structures', head: ['Structure', 'You trade with', 'Price comes from', 'Typical use'], rows: [
        ['Order-driven', 'Another investor whose order matches yours', 'Rules that rank and match orders', 'Most stock exchanges'],
        ['Quote-driven (dealer)', 'A dealer', 'The dealer’s bid and ask', 'Most bonds and currencies; unlisted shares'],
        ['Brokered', 'Someone a broker finds for you', 'Negotiation', 'Very large blocks, property, whole companies']
      ] } },
      { eg: 'An online auction site that pairs bids with offers is order-driven. An airport currency desk is quote-driven: its board shows its two prices and you take them or leave them. Selling a rare painting is brokered: someone must search for the one person who wants it.' },
      { p: 'Many real markets mix these. An exchange may be order-driven and still pay market makers to post quotes in less active shares, so that there is always a price. Such a mix is a **hybrid market**.' },
      { trap: 'Do not read "quote-driven" as "prices are quoted on a screen". Every market shows prices on a screen. Quote-driven means that you trade **with a dealer at the dealer’s price**.' },
      { h3: 'All day long, or all at once' },
      { p: 'In a **continuous market**, a trade takes place whenever two orders match during opening hours. In a **call market**, orders are collected and then all matched together at one moment, at one price. Many exchanges use both: a call auction to open the day, continuous trading, and another call auction to set the closing price.' },
      { p: 'A call gathers everyone in one place at one time, so it is good for shares that trade rarely and for moments of doubt, such as the opening. Its weakness is that you must wait. Continuous trading is convenient but spreads the buyers and sellers across the day.' },
      { h3: 'Finding the auction price' },
      { p: 'The rule in a call auction is simple: choose the price at which the most shares change hands. Buyers willing to pay a high price would also pay a lower one, so add buy orders from the top down. Sellers willing to accept a low price would also accept a higher one, so add sell orders from the bottom up.' },
      { table: { caption: 'Corvane’s opening auction: orders and running totals', head: ['Price', 'Buy orders', 'Total buyers at this price', 'Sell orders', 'Total sellers at this price', 'Shares traded'], rows: [
        ['$19.30', '400', '400', '0', '2,100', '400'],
        ['$19.20', '600', '1,000', '600', '2,100', '1,000'],
        ['$19.10', '700', '1,700', '700', '1,500', '1,500'],
        ['$19.00', '500', '2,200', '500', '800', '800'],
        ['$18.90', '0', '2,200', '300', '300', '300']
      ] } },
      { worked: { title: 'Worked example: setting the opening price', setup: 'Use the table. At each price, trades are limited by the smaller of the two totals.',
        steps: [
          'Buyers at $19.10 or more: `400 + 600 + 700 = 1,700`',
          'Sellers at $19.10 or less: `300 + 500 + 700 = 1,500`',
          'Shares that can trade at $19.10: the smaller, **1,500**',
          'At $19.20 only 1,000 can trade, and at $19.00 only 800'
        ],
        answer: 'The auction price is $19.10. Every matched buyer pays $19.10, even the one who bid $19.30. 200 shares of buy orders at $19.10 are left over and wait in the book.' } },
      { fig: { type: 'line', title: 'The auction price is where buyers and sellers cross', x: 'Price ($)', y: 'Shares (running total)', xTicks: [18.9, 19, 19.1, 19.2, 19.3], series: [
        { name: 'Buyers', pts: [[18.9, 2200], [19, 2200], [19.1, 1700], [19.2, 1000], [19.3, 400]] },
        { name: 'Sellers', pts: [[18.9, 300], [19, 800], [19.1, 1500], [19.2, 2100], [19.3, 2100]] }
      ], note: 'The lower of the two lines is what can trade. It is highest at $19.10.' } },
      { p: 'One price for everyone is the **uniform pricing rule**. The order book in the last section used the **discriminatory pricing rule**: each trade took the price of the waiting order, so Priya paid $19.14 for some shares and $19.17 for others.' },
      { key: 'Markets are order-driven, quote-driven or brokered, and trade continuously or in calls; a call auction picks the one price that trades the most shares.' }
    ] },

    { id: 'venues', h: 'Exchange, off-exchange and over the counter', q: 'Where does a share trade, and does the place matter?',
      link: 'You now know how trades are matched. This section puts those methods on the map, in the three places where shares actually change hands.',
      los: [1], blocks: [
      { h3: 'On an exchange' },
      { p: 'An **exchange** is an organised, regulated market with members, opening hours and published rules. Companies apply to have their shares **listed** there, and must meet its demands on size, number of shareholders, accounts and governance. Most orders, and all trades, are shown to everyone. Before a trade, you can see the best bid and ask; after it, the price and size are published at once.' },
      { p: 'These two kinds of openness have names. **Pre-trade transparency** means that orders and quotes are visible before a trade. **Post-trade transparency** means that trades are reported after they happen. Exchanges offer both.' },
      { h3: 'Off the exchange' },
      { p: 'A listed share does not have to trade on the exchange where it is listed. **Off-exchange trading** means trading a **listed** share somewhere else. In large markets such as the United States, a big part of all share volume trades this way. There are three common forms.' },
      { list: [
        '**Alternative trading systems.** Electronic venues that match orders as an exchange does but do not list companies or supervise them. In Europe the usual name is multilateral trading facility. Some show their orders; those that do not are called **dark pools**.',
        '**Internalisation.** A broker or a dealer firm fills customers’ orders from its own inventory, instead of sending them to an exchange. It should give a price at least as good as the best one on show.',
        '**Negotiated block trades.** A very large trade is arranged between big investors, often with a broker or dealer in between, and reported afterwards.'
      ] },
      { eg: 'Imagine a town with one main market square. Off-exchange trading is what happens when a shopkeeper sells you the same apples in his own shop at the square’s price, or when two wholesalers agree a lorry-load by telephone. The apples are identical, and both sides look at the square to see what a fair price is.' },
      { h3: 'Why anyone would hide' },
      { p: 'A pension fund wants 50,000 Corvane shares. If it shows that order, others will buy first and raise their prices. In a dark pool, nobody sees the order until it has traded, and trades often take place at the midpoint of the exchange’s best bid and ask. The drawback is that there may be nobody on the other side, so the order may not be filled.' },
      { worked: { title: 'Worked example: 50,000 shares, two routes', setup: 'The midpoint is $19.12. On the exchange alone, the fund expects to push the price up and pay $19.30 on average. A dark pool might fill 30,000 at the midpoint, leaving 20,000 to buy on the exchange at an average of $19.19.',
        steps: [
          'Exchange only, cost above the midpoint: `50,000 × (19.30 − 19.12) = **$9,000**`',
          'Dark pool part: `30,000 × 0 = $0`',
          'Exchange part: `20,000 × (19.19 − 19.12) = **$1,400**`',
          'Saving: `9,000 − 1,400 = $7,600`'
        ],
        answer: 'Hiding part of the order would cut the cost to $1,400. If the pool had found no sellers, the fund would have lost time and gained nothing.' } },
      { h3: 'The cost to everyone else' },
      { p: 'Dark trading has a price for the market. Orders that are hidden cannot help others to judge what a share is worth, and dark venues borrow the price that the visible market discovers. If too much trading went dark, that visible price would become less reliable. This is why regulators require trades to be reported and, in some places, limit dark trading.' },
      { h3: 'Over the counter' },
      { p: '**Over-the-counter (OTC) trading** in equities mostly concerns shares that are **not listed** on any exchange. They may belong to small or young companies, to companies that were removed from an exchange, or to foreign companies that do not want a second listing. There is no central order book: a network of dealers posts quotes and investors trade with them through brokers.' },
      { p: 'Because no exchange has checked the company, information may be thin. Some OTC companies publish full accounts and some publish almost nothing. Few people trade the shares, so spreads are wide, prices can be easily manipulated and selling in a hurry may be costly.' },
      { table: { caption: 'Three places to trade a share', head: ['', 'Exchange', 'Off-exchange', 'Over the counter'], rows: [
        ['Which shares', 'Listed', 'Listed, but traded elsewhere', 'Mostly unlisted'],
        ['Matching', 'Mainly order-driven, with auctions', 'Order matching, dealers or negotiation', 'Quote-driven, through dealers'],
        ['Before the trade', 'Orders visible', 'Often partly or fully hidden', 'Dealers’ quotes only'],
        ['After the trade', 'Reported at once', 'Reported, sometimes with a delay', 'Reported in developed markets, less detail'],
        ['Company disclosure', 'Listing rules apply', 'Listing rules still apply', 'Varies widely'],
        ['Liquidity', 'Usually highest', 'Good for some sizes; not certain', 'Usually lowest'],
        ['Suits', 'Most trades; price discovery', 'Large orders; small retail orders', 'Companies that cannot or will not list']
      ] } },
      { trap: '"Off-exchange" and "over the counter" are not the same here. A dark-pool trade in a large listed company is off-exchange. A trade in a tiny unlisted company through dealers is OTC. Ask one question first: **is the share listed?**' },
      { h3: 'One share in many places' },
      { p: 'When one share trades in many venues, its trading is **fragmented**. Brokers use software called **smart order routers** to look at all the venues and split an order between them. Rules in many countries require brokers to seek **best execution**: the best overall result for the client, counting price, cost, speed and the chance of being filled.' },
      { key: 'Exchange: listed shares, open to view. Off-exchange: listed shares traded elsewhere, often unseen. OTC: mostly unlisted shares, through dealers, with less information and liquidity.' }
    ] },

    { id: 'after-trade', h: 'After the trade: clearing, settlement and rules', q: 'How do you know that the seller will really deliver?',
      link: 'A match in any of those three places is only a promise between strangers. Something has to turn the promise into shares and cash.',
      los: [1, 0], blocks: [
      { h3: 'From promise to ownership' },
      { p: 'When Priya buys, she does not know the seller. The seller might run out of money or not own the shares. Two steps after the trade deal with this.' },
      { list: [
        '**Clearing** works out who owes what to whom. It confirms the trade, sets buys against sells, and arranges the final transfer.',
        '**Settlement** is the final swap: shares to the buyer and cash to the seller. It is done as **delivery versus payment**, which means that neither moves unless the other does.'
      ] },
      { p: 'Settlement takes place a set number of business days after the trade date, written T. In the United States and India the standard is one business day, T+1. Some other markets have used T+2 and are moving to shorter periods. A shorter gap leaves less time for something to go wrong.' },
      { fig: { type: 'flow', title: 'The life of a trade', steps: [['Order', 'Buyer and seller send instructions to their brokers'], ['Trade', 'A venue matches them on day T'], ['Clearing', 'A clearing house checks, nets and guarantees'], ['Settlement', 'Shares and cash swap, for example on T+1'], ['Custody', 'A bank or depository keeps the record of ownership']] } },
      { h3: 'The clearing house in the middle' },
      { p: 'On most exchanges a **clearing house**, also called a **central counterparty**, steps into the middle of every trade. It becomes the seller to every buyer and the buyer to every seller. If one broker fails, the other side still gets its shares or its cash. To protect itself, the clearing house asks its members for deposits. This is how you can safely trade with a stranger.' },
      { p: 'It also does **netting**: a member’s buys and sells in the same share are set off against each other, so that only the difference has to move.' },
      { worked: { title: 'Worked example: netting one broker’s day', setup: 'In one day, a broker’s clients buy 10,000 Corvane shares at $19.12 and sell 7,000 at $19.10.',
        steps: [
          'Shares to receive: `10,000 − 7,000 = 3,000`',
          'Cash owed for buys: `10,000 × $19.12 = $191,200`',
          'Cash due from sells: `7,000 × $19.10 = $133,700`',
          'Net payment: `191,200 − 133,700 = **$57,500**`'
        ],
        answer: 'Instead of moving 17,000 shares and $324,900 back and forth, the broker receives 3,000 shares and pays $57,500.' } },
      { trap: 'Clearing and settlement are different steps. Clearing prepares and guarantees; settlement is the actual swap of shares and cash. A trade agreed on Monday at T+1 becomes yours on Tuesday, not on Monday.' },
      { h3: 'Why markets are regulated' },
      { p: 'Rules come from governments, from regulators, and from exchanges and industry bodies that police their own members. Their aims fall into a few groups.' },
      { list: [
        '**Control fraud and unfair advantage.** For example, trading on important information that is not public is banned in most markets.',
        '**Protect investors,** above all small ones who cannot check everything themselves.',
        '**Set common standards** for accounts and disclosure, so that companies can be compared.',
        '**Keep the system safe.** Brokers and clearing houses must hold enough capital to meet their promises.'
      ] },
      { p: 'Exchanges also pause trading when prices move too violently. A **circuit breaker** stops the whole market or one share for a time after a large move, so that people can think and orders can gather.' },
      { eg: 'Regulation works like a food inspector. You would not eat at an unknown restaurant if anyone could sell anything. Because somebody checks the kitchens, you do, and honest restaurants gain customers. Trust makes the market larger.' },
      { key: 'Clearing nets and guarantees trades, settlement swaps shares for cash a day or two later, and regulation keeps enough trust in the system for strangers to trade.' }
    ] },

    { id: 'long-short', h: 'Long and short positions', q: 'Can you make money from a share whose price falls?',
      link: 'You can now follow a trade from order to settlement. So far every trader wanted to own the share. This section adds the trader who expects it to fall.',
      los: [4], blocks: [
      { h3: 'How this part fits the exam' },
      { p: 'The 2027 outcomes for this module do not name short selling or margin. We teach them here because they explain who is trading and why some trades are forced, because short positions are part of how liquidity is reported, and because later chapters take them for granted. Learn the ideas well, but give the outcomes on issuance, venues, float and indexes more of your time.' },
      { h3: 'Owning is being long' },
      { p: 'If you own a share, you have a **long position**. You gain when the price rises. The most you can lose is what you paid, because a share price cannot fall below zero. There is no upper limit on your gain.' },
      { h3: 'Borrow, sell, buy back, return' },
      { p: 'A **short position** reverses the order: you sell first and buy later. Since you do not own the share, you borrow it from someone who does, through your broker, and sell it. Later you buy the same number of shares in the market and give them back. If the price has fallen in between, you keep the difference.' },
      { eg: 'You borrow a friend’s copy of a popular game and sell it for $50. A month later the shops cut the price to $30. You buy a new copy, return it to your friend and keep $20. If the game had sold out and the price had jumped to $90, you would have lost $40, because the friend still wants the game back.' },
      { fig: { type: 'flow', title: 'A short sale from start to finish', steps: [['Borrow', 'The broker finds shares to lend'], ['Sell', 'The shares are sold at today’s price'], ['Wait', 'Pay a fee and any dividends to the lender'], ['Buy back', 'Buy the same number of shares'], ['Return', 'Give them back to the lender']] } },
      { h3: 'What the short seller pays' },
      { p: 'The new buyer of the shares receives the company’s dividends. The lender expects them too. So the short seller must pay the lender an equal amount, called a **payment in lieu of dividends**. The short seller usually also pays a borrowing fee, and must leave the sale proceeds and an extra deposit with the broker as security.' },
      { worked: { title: 'Worked example: shorting Corvane', setup: 'Omar shorts 500 shares at $20.00 and closes the position after half a year. Corvane pays a dividend of $0.30 a share in that time, and the borrowing fee is 3% a year on the value sold.',
        steps: [
          'Sale: `500 × $20.00 = $10,000`',
          'Dividend owed to the lender: `500 × $0.30 = $150`',
          'Borrowing fee: `10,000 × 3% × ½ = $150`',
          'If he buys back at $17.00: cost `500 × $17.00 = $8,500`. Profit: `10,000 − 8,500 − 150 − 150 = **$1,200**`',
          'If he buys back at $26.00: cost `500 × $26.00 = $13,000`. Result: `10,000 − 13,000 − 150 − 150 = **−$3,300**`'
        ],
        answer: 'A $3 fall earned him $1,200 after costs. A $6 rise cost him $3,300. The costs work against him either way.' } },
      { table: { caption: 'Long and short compared (before costs)', head: ['', 'Long', 'Short'], rows: [
        ['Gains when price', 'Rises', 'Falls'],
        ['Greatest gain', 'No limit', 'The sale price (share falls to zero)'],
        ['Greatest loss', 'The purchase price', 'No limit'],
        ['Dividends', 'Received', 'Paid to the lender']
      ] } },
      { trap: 'The short seller’s loss has no upper limit, because a price can keep rising. When many short sellers rush to buy back at once, their own buying pushes the price higher still. This is a **short squeeze**.' },
      { key: 'A long position gains when the price rises and can lose at most what was paid; a short position gains when it falls, pays the dividends and has no limit on its loss.' }
    ] },

    { id: 'margin', h: 'Buying on margin, leverage and the margin call', q: 'What changes when part of the money is borrowed?',
      link: 'Omar borrowed shares. A buyer can also borrow, but what she borrows is money. The lender’s need for safety then creates a price at which she can be forced to act.',
      los: [4], blocks: [
      { h3: 'Paying part, borrowing part' },
      { p: 'To buy **on margin** is to pay for part of a purchase yourself and borrow the rest from your broker, with the shares as security. Your own part is your **equity**: what the shares are worth minus the loan. The loan is a fixed sum, so every dollar the shares gain or lose lands on your equity.' },
      { def: ['Initial margin', 'The share of the purchase price that the buyer must provide. With a 40% initial margin, you pay 40% and borrow 60%.'] },
      { def: ['Maintenance margin', 'The smallest percentage of the position’s current value that your equity may be. If it falls below this, the broker demands more money: a **margin call**.'] },
      { formula: 'Leverage ratio = Value of the position ÷ Equity = 1 ÷ Initial margin', name: 'Leverage ratio at purchase', where: 'A 40% initial margin gives `1 ÷ 0.40 = 2.5`. Before interest, a 10% move in the share is then a 25% move in your equity.' },
      { h3: 'Working out the return' },
      { worked: { title: 'Worked example: Priya’s leveraged year', setup: 'Priya buys 1,000 Corvane shares at $20.00 with a 40% initial margin. The loan costs 6% a year. She receives a dividend of $0.30 a share and sells after one year at $22.00. Commission is $0.02 a share on each trade.',
        steps: [
          'Position: `1,000 × $20.00 = $20,000`. Her equity: `40% × 20,000 = $8,000`. Loan: `$12,000`',
          'Her own cash in, with commission: `8,000 + 1,000 × 0.02 = $8,020`',
          'Sale: `1,000 × $22.00 = $22,000`',
          'Take off the loan, the interest `12,000 × 6% = $720` and the selling commission $20, and add the dividend `1,000 × 0.30 = $300`',
          'She is left with: `22,000 − 12,000 − 720 − 20 + 300 = $9,560`',
          'Return: `(9,560 − 8,020) ÷ 8,020 = **19.20%**`'
        ],
        answer: 'Without borrowing she would have paid $20,020, received `22,000 + 300 − 20 = $22,280` and earned `2,260 ÷ 20,020 = 11.29%`. Borrowing raised her return, because the shares earned more than the 6% loan cost.' } },
      { p: 'Now let the price fall 10%, to $18.00, with everything else the same. She is left with `18,000 − 12,000 − 720 − 20 + 300 = $5,560`, a return of `(5,560 − 8,020) ÷ 8,020 = −30.67%`. Without borrowing the loss would have been only 8.69%. The chapter on types of financial returns derives the general formula for leveraged returns.' },
      { h3: 'At what price does the broker call?' },
      { p: 'Work per share. Priya borrowed `(1 − 40%) × 20 = $12.00` for each share. If the price is P, her equity is `P − 12`, and as a fraction of the current value it is `(P − 12) ÷ P`. The call comes when that fraction drops to the maintenance margin. With a 25% maintenance margin: `(P − 12) ÷ P = 0.25`, so `P − 12 = 0.25 P`, so `0.75 P = 12` and `P = 16`.' },
      { formula: 'P_call = P₀ × (1 − IM) ÷ (1 − MM)', name: 'Margin call price', vars: [['P_call', 'price below which a margin call comes'], ['P₀', 'purchase price'], ['IM', 'initial margin, as a decimal'], ['MM', 'maintenance margin, as a decimal']], where: 'The top line, `P₀ × (1 − IM)`, is simply the loan per share. Interest and dividends are ignored.' },
      { worked: { title: 'Worked example: Priya’s margin call', setup: 'Purchase price $20.00, initial margin 40%, maintenance margin 25%. The price then drops to $15.00.',
        steps: [
          'Call price: `20.00 × (1 − 0.40) ÷ (1 − 0.25) = 12.00 ÷ 0.75 = **$16.00**`',
          'Check at $16.00: equity `16,000 − 12,000 = $4,000`, and `4,000 ÷ 16,000 = 25%`',
          'At $15.00: equity `15,000 − 12,000 = $3,000`, which is `3,000 ÷ 15,000 = 20%`. Too low',
          'Needed for 25%: `0.25 × 15,000 = $3,750`, so she must add at least `3,750 − 3,000 = **$750**`'
        ],
        answer: 'The share only has to fall 20%, from $20 to $16, for the call to come. If she does not pay, the broker may sell her shares. Some lenders ask for enough to return to the initial margin: `0.40 × 15,000 − 3,000 = $3,000`.' } },
      { fig: { type: 'line', title: 'Priya’s equity as a share of the position, at each price', x: 'Share price ($)', y: 'Equity ÷ position value (%)', xTicks: [12, 14, 16, 18, 20, 22, 24], series: [{ name: 'Equity share', pts: [[12, 0], [13, 7.69], [14, 14.29], [15, 20], [16, 25], [17, 29.41], [18, 33.33], [19, 36.84], [20, 40], [21, 42.86], [22, 45.45], [23, 47.83], [24, 50]] }], marks: [{ x: 16, y: 25, label: 'Margin call below $16', below: true }], note: 'At $12 her equity is gone: the shares are worth no more than the loan.' } },
      { trap: 'Two slips are common. One is multiplying: `20 × (1 − 0.25) = 15` is not the call price. The other is measuring the margin against the **purchase** price. The maintenance test always uses the **current** value.' },
      { tip: 'Remember the call price as "loan per share divided by one minus maintenance". A smaller first payment or a stricter maintenance rule brings the call price closer to the purchase price.' },
      { h3: 'When everyone is called at once' },
      { p: 'Margin matters for the whole market, not only for the borrower. In a sharp fall many borrowers get calls on the same day. Those who cannot pay are sold out, and their forced sales push the price down further and set off more calls.' },
      { key: 'Borrowing multiplies both gains and losses on your own money, and the broker calls for more once the price falls to the loan per share divided by one minus the maintenance margin.' }
    ] },

    { id: 'spread-depth', h: 'Liquidity in one trade: spread, depth and price impact', q: 'What does it cost to trade right now?',
      link: 'A trader with a margin call must sell at once, and how much that hurts depends on how easily the share trades. So we now measure liquidity, starting with a single trade.',
      los: [2], blocks: [
      { h3: 'What liquidity means' },
      { p: 'A share is **liquid** if you can trade a good amount of it quickly, cheaply and without moving the price much. That sentence holds four separate ideas: size, speed, cost and price effect. No single number covers all four, so we use several.' },
      { eg: 'A litre of milk and an antique clock may both be worth something. You can sell the milk in a minute for its normal price. The clock might take months, or a big price cut. The clock is not less valuable. It is less liquid.' },
      { h3: 'The spread' },
      { p: 'If you bought one Corvane share at the ask and sold it a second later at the bid, you would lose the spread. So the bid-ask spread is the cost of a small round trip, meaning a buy and a sell. To compare shares with different prices, divide it by the midpoint.' },
      { formula: 'Percentage spread = (Ask − Bid) ÷ Midpoint', name: 'Percentage bid-ask spread', where: 'The midpoint is `(Ask + Bid) ÷ 2`. A lower percentage spread means a more liquid share.' },
      { worked: { title: 'Worked example: which share is cheaper to trade?', setup: 'Corvane is quoted at $19.10 bid and $19.14 ask. Brackwell Mills, an old family-controlled textile company, is quoted at $29.85 bid and $30.15 ask.',
        steps: [
          'Corvane: midpoint $19.12, spread `19.14 − 19.10 = $0.04`, percentage `0.04 ÷ 19.12 = **0.21%**`',
          'Brackwell: midpoint $30.00, spread `30.15 − 29.85 = $0.30`, percentage `0.30 ÷ 30.00 = **1.00%**`'
        ],
        answer: 'A small round trip in Brackwell costs nearly five times as much of the amount traded as one in Corvane.' } },
      { h3: 'Depth and price impact' },
      { p: 'The spread is only good for small trades. **Depth** is the number of shares waiting at or near the best prices. Corvane’s book had just 400 shares at the best ask. An order larger than that moves up to worse prices, and the extra cost is called **price impact** (or market impact).' },
      { p: 'The **effective spread** takes this into account. It uses the price you really got, not the price you saw. Compare it with the midpoint at the time of your order and double it, because you paid it for only one side of a round trip.' },
      { formula: 'Effective spread = 2 × (Trade price − Midpoint)', name: 'Effective spread for a buy order', where: 'For a sell order use `2 × (Midpoint − Trade price)`.' },
      { worked: { title: 'Worked example: Priya’s effective spread', setup: 'Priya’s market order for 800 shares was filled at an average of $19.155 when the midpoint was $19.12.',
        steps: [
          'Difference: `19.155 − 19.12 = $0.035`',
          'Effective spread: `2 × 0.035 = **$0.07**`, against a quoted spread of $0.04',
          'Total cost against the midpoint: `800 × 0.035 = **$28.00**`'
        ],
        answer: 'Her order was too large for the best ask, so she paid more than the quoted spread. If a dealer had filled her inside the quotes, the effective spread would have been smaller than the quoted one.' } },
      { trap: 'A narrow spread is not proof of liquidity. If only 100 shares stand at the best price, a large order will still move the market. Always look at spread **and** depth.' },
      { key: 'For one trade, liquidity shows in a small percentage spread, plenty of depth and little price impact; the effective spread measures what you really paid.' }
    ] },

    { id: 'float-adv', h: 'Liquidity over time: float and average daily volume', q: 'How many shares can really be bought, and how many change hands each day?',
      link: 'The spread and depth describe one moment. An investor with a large position needs to know what the share offers day after day, which is where float and volume come in.',
      los: [2], blocks: [
      { h3: 'Shares that never come to market' },
      { p: 'Corvane has 55 million shares, but its founders will not sell theirs, a government fund holds a long-term stake, and staff shares are locked up. Counting them as "available" would mislead you. The benchmarking chapter met this number when it weighted indexes. Now we calculate it from the list of owners.' },
      { def: ['Float (free float)', 'The number of shares that the investing public can actually trade: shares outstanding minus those held by founders and other controlling owners, by governments and other companies as strategic stakes, and shares that may not yet be sold.'] },
      { formula: 'Float = Shares outstanding − Closely held shares − Restricted shares', name: 'Float in shares', where: 'Float percentage = `Float ÷ Shares outstanding`. Float market capitalisation = `Float × Share price`.' },
      { worked: { title: 'Worked example: Corvane’s float', setup: 'Of 55.0 million shares outstanding, the founders hold 14.0 million, a government fund holds 5.5 million as a strategic stake, and 3.0 million staff shares may not be sold until next year. Pension funds, mutual funds and individuals hold the rest. The price is $19.12.',
        steps: [
          'Not available: `14.0 + 5.5 + 3.0 = 22.5` million',
          'Float: `55.0 − 22.5 = **32.5**` million shares',
          'Float percentage: `32.5 ÷ 55.0 = **59.1%**`',
          'Whole company: `55.0 × $19.12 = $1,051.6` million',
          'Float market cap: `32.5 × $19.12 = **$621.4**` million'
        ],
        answer: 'Corvane is a $1,051.6 million company, but the public can trade only $621.4 million of it.' } },
      { trap: 'Large does not mean restricted. Shares held by mutual funds and pension funds are usually **in** the float, because those owners do trade. Leave out strategic, controlling and locked-up holdings only.' },
      { h3: 'What makes the float change' },
      { list: [
        '**New shares sold to the public** raise shares outstanding and the float.',
        '**A founder’s sale to the public** raises the float while shares outstanding stay the same.',
        '**The end of a lock-up** raises the float on the day the shares become free to sell.',
        '**A company buying back its own shares in the market** reduces both.',
        '**A strategic investor building a stake** reduces the float only.'
      ] },
      { h3: 'How much changes hands: ADV' },
      { p: '**Trading volume** is the number of shares traded in a day. One day tells you little, because news can multiply it. **Average daily volume (ADV)** smooths this over a period, such as the last 20 or 30 trading days or three months.' },
      { formula: 'ADV = Total shares traded over the period ÷ Number of trading days', name: 'Average daily volume', where: 'Use trading days, not calendar days. In money terms, multiply each day’s volume by its price, or ADV by a typical price.' },
      { worked: { title: 'Worked example: Corvane’s ADV', setup: 'Over a five-day week, Corvane trades 240,000, 310,000, 180,000, 520,000 and 250,000 shares.',
        steps: [
          'Add: `240,000 + 310,000 + 180,000 + 520,000 + 250,000 = 1,500,000`',
          'Divide by 5 trading days: `1,500,000 ÷ 5 = **300,000**` shares a day',
          'In money, at $19.12: `300,000 × $19.12 = $5,736,000` a day',
          'Share of the float traded each day: `300,000 ÷ 32,500,000 = **0.92%**`'
        ],
        answer: 'On an average day, 300,000 shares change hands, a little under 1% of the float. That last ratio is a **turnover** measure: it shows how active a share is for its size.' } },
      { trap: 'Do not divide by 7 for a week or by 30 for a month of about 21 trading days. Also watch for one wild day: without the 520,000 day, the other four average only `980,000 ÷ 4 = 245,000`.' },
      { h3: 'Using ADV: how long to get out?' },
      { p: 'A trader who tries to be the whole market moves the price. Large investors therefore limit themselves to a fraction of ADV, the **participation rate**, often somewhere between 10% and 25%. Dividing the position by what can be traded in a day gives the time needed.' },
      { formula: 'Days to trade = Shares to trade ÷ (Participation rate × ADV)', name: 'Days needed to trade a position' },
      { worked: { title: 'Worked example: two positions of 900,000 shares', setup: 'A fund holds 900,000 shares in each company and trades at most 20% of ADV. Brackwell Mills has 200 million shares outstanding, of which the family and its trusts hold 164 million. Its ADV is 60,000 shares.',
        steps: [
          'Corvane per day: `20% × 300,000 = 60,000`. Days: `900,000 ÷ 60,000 = **15**`',
          'Brackwell per day: `20% × 60,000 = 12,000`. Days: `900,000 ÷ 12,000 = **75**`',
          'Brackwell’s float: `200 − 164 = 36` million shares, or `36 ÷ 200 = 18%`'
        ],
        answer: 'Brackwell is worth `200 × $30 = $6,000` million, almost six times as much as Corvane. Yet leaving it takes five times as long. Size and liquidity are different things.' } },
      { table: { caption: 'Liquidity of two companies side by side', head: ['Measure', 'Corvane', 'Brackwell Mills', 'More liquid'], rows: [
        ['Market cap', '$1,051.6 million', '$6,000 million', 'Not a liquidity measure'],
        ['Float', '32.5 million (59.1%)', '36 million (18%)', 'Brackwell by count, Corvane by percentage'],
        ['ADV', '300,000', '60,000', 'Corvane'],
        ['ADV ÷ float', '0.92%', '0.17%', 'Corvane'],
        ['Percentage spread', '0.21%', '1.00%', 'Corvane'],
        ['Days to trade 900,000', '15', '75', 'Corvane']
      ] } },
      { p: 'ADV has a use for short sellers too. **Short interest** is the number of shares now sold short. Divide it by ADV and you get **days to cover**: how many days of normal trading it would take for all short sellers to buy back. If 1.8 million Corvane shares are sold short, that is `1.8 ÷ 0.3 = 6` days. A high figure warns of a possible short squeeze.' },
      { h3: 'Why investors care' },
      { p: 'A share that is hard to sell costs more to trade and is dangerous in an emergency. Investors want to be paid for this, so an illiquid share tends to be priced lower, all else equal, and its expected return is higher. Liquidity also changes: it tends to vanish in a crisis, just when people need it most.' },
      { tip: 'Keep the two outcomes apart in your head. **Float** is a stock of shares, counted on one day from the list of owners. **ADV** is a flow of shares, averaged over many trading days.' },
      { key: 'Float is shares outstanding less those held closely or locked up; ADV is shares traded divided by trading days; together they show whether a position can be entered and left.' }
    ] },

    { id: 'index-types', h: 'Types of equity indexes', q: 'Which part of the market does an index stand for?',
      link: 'You can now describe one share from issue to trading. Investors also need to watch thousands at once, and that is what an index is for.',
      los: [3], blocks: [
      { h3: 'What you already know' },
      { p: 'The chapter on benchmarking returns taught how an index is built: which market it targets, how shares are chosen, how they are weighted (by price, equally, by market capitalisation, by float or by fundamentals) and how it is kept up to date. This section asks a different question. Whatever the weighting, **what does the index cover?**' },
      { eg: 'Think of maps. A world map, a country map, a road map and a map of restaurants may all be accurate. You choose by what you want to find. Indexes are maps of the share market, drawn for different purposes.' },
      { h3: 'Four main types' },
      { list: [
        '**Broad market index.** Covers nearly all of one country’s share market by value, often more than 90% of it, with large, medium and small companies. The Russell 3000 in the United States is an example.',
        '**Multi-market index.** Combines the markets of several countries: a region, a group at one stage of development (developed or emerging), or the world. The MSCI Emerging Markets index is an example.',
        '**Sector index.** Covers one industry group, such as banks, health care or energy, in one country or worldwide. Because sectors react differently to booms and slumps, these indexes help to analyse the business cycle and to judge managers who specialise.',
        '**Style index.** Covers shares that share a characteristic investors seek, mainly their size and whether they are value or growth shares.'
      ] },
      { h3: 'Style indexes in more detail' },
      { p: '**Size** indexes split the market by market capitalisation into large-cap, mid-cap and small-cap shares. There are no universal borders between them. Providers use dollar limits or rankings, and move the borders as the market grows.' },
      { p: '**Value** and **growth** describe price. Value shares have a low price compared with their earnings, book value or dividends. Growth shares have a high one, because investors expect fast growth. The two ideas can be combined, for example in a small-cap value index.' },
      { p: 'Style indexes change their members often. A small company that does well becomes too large for a small-cap index. A growth share that falls sharply may become a value share. So a style index has higher **turnover** of members than a broad index, and a fund that tracks it pays more in trading costs.' },
      { fig: { type: 'sides', title: 'Two indexes from the same market', left: ['Broad market index', ['Holds almost every share', 'Few changes of members', 'Shows how the whole market did', 'Benchmark for a manager free to buy anything']], right: ['Style index', ['Holds one slice, such as small-cap value', 'Members move in and out often', 'Shows how one kind of share did', 'Benchmark for a manager of that style']] } },
      { h3: 'More recent kinds' },
      { list: [
        '**Factor indexes.** Hold or tilt towards shares with a feature linked to returns, such as low price swings, high quality or recent strong performance.',
        '**Thematic indexes.** Follow an idea that cuts across sectors, such as clean energy or ageing populations.',
        '**ESG indexes.** Choose or weight companies by environmental, social and governance measures.',
        '**Dividend indexes.** Choose companies that pay high or steadily rising dividends.'
      ] },
      { h3: 'Seeing the types work together' },
      { p: 'Put the types next to each other and you can explain a market’s day. A broad index gives the answer, and the narrower ones show where it came from.' },
      { worked: { title: 'Worked example: what moved the market this month?', setup: 'In an invented country, large-cap shares make up 70% of the market’s value, mid-caps 20% and small-caps 10%. This month the three size indexes return 1.0%, 2.0% and 4.0%.',
        steps: [
          'Large-cap part: `0.70 × 1.0% = 0.70%`',
          'Mid-cap part: `0.20 × 2.0% = 0.40%`',
          'Small-cap part: `0.10 × 4.0% = 0.40%`',
          'Broad cap-weighted index: `0.70 + 0.40 + 0.40 = **1.50%**`'
        ],
        answer: 'The market rose 1.50%, close to what large companies did, although small ones did far better. A small-cap manager who earned 3.0% beat the broad index but trailed the right benchmark, 4.0%.' } },
      { p: 'Multi-market indexes have one extra complication: how much weight each country should get. If the index simply uses market capitalisation, a country whose shares soar takes up more and more of it. Some providers set country weights in another way, for example by the size of each economy, and use market capitalisation only within each country.' },
      { trap: '"Broad" refers to how much of the market is covered, not to the number of names. And a multi-market index is about several **countries**, not several asset classes. An index of shares and bonds is not a multi-market equity index.' },
      { key: 'Equity indexes are broad market, multi-market, sector or style (size, value, growth); name the coverage first, then ask about the weighting.' }
    ] },

    { id: 'index-link', h: 'From share to index: eligibility and the trades it causes', q: 'What must a company do to get into an index, and what happens when it does?',
      link: 'You know the types of index. The last step shows how float and trading volume decide who gets in, which ties the chapter’s pieces into one picture.',
      los: [3, 2], blocks: [
      { h3: 'An index should be a portfolio you could buy' },
      { p: 'Huge sums sit in funds that copy an index. If an index held shares that nobody could buy, those funds could not follow it. So providers test each share for **investability** before they let it in. The tests use exactly the measures you have just learned.' },
      { fig: { type: 'flow', title: 'From all listed shares to index members', steps: [['Market', 'Is the company in the country, sector or style covered?'], ['Size', 'Is its float market cap large enough?'], ['Float', 'Is a large enough part of its shares free to trade?'], ['Liquidity', 'Does enough of it trade each day?'], ['Member', 'It is weighted, usually by float market cap']] } },
      { worked: { title: 'Worked example: two candidates for a broad index', setup: 'An invented provider asks for a float market cap of at least $500 million, a float of at least 25% of shares outstanding, and an ADV worth at least $2 million.',
        steps: [
          'Corvane: float market cap $621.4 million, float 59.1%, ADV worth `300,000 × $19.12 = $5.7` million. Passes all three',
          'Brackwell float market cap: `36 × $30 = $1,080` million. Passes',
          'Brackwell float: 18%, below 25%. Fails',
          'Brackwell ADV: `60,000 × $30 = $1.8` million, below $2 million. Fails'
        ],
        answer: 'Corvane gets in and Brackwell does not, although Brackwell is the far larger company. Real providers use their own limits, but the logic is the same.' } },
      { h3: 'What joining an index does to a share' },
      { p: 'When a share joins, index funds must buy it, whatever they think of its price. Because the date is announced in advance, others may buy first. The price often rises around the announcement, and part of the rise may fade later. When a share is dropped, the opposite pressure appears.' },
      { worked: { title: 'Worked example: how much must index funds buy?', setup: 'Funds that copy the index together own 8% of the float of every member. Corvane is to be added.',
        steps: [
          'Shares to buy: `8% × 32.5 = **2.6**` million',
          'In days of normal trading: `2,600,000 ÷ 300,000 = **8.7**` days'
        ],
        answer: 'The funds need almost nine days’ worth of all normal trading. No wonder they often use the closing auction, where many buyers and sellers meet at one price.' } },
      { eg: 'It is like a school adding a book to its required reading list. The book is no better than yesterday, but every parent now has to buy one, and the shop sells out.' },
      { trap: 'Joining an index sends no money to the company. The funds buy from other investors in the **secondary** market. Any benefit to the company is indirect: more attention, more trading and perhaps cheaper capital next time it sells shares.' },
      { h3: 'The whole chapter in one line' },
      { p: 'Corvane’s shares were born in the primary market, traded on and off an exchange, were measured by float and ADV, and ended up in an index that investors use to see the market. The next chapter asks what those investors earn: dividends, buybacks and price changes.' },
      { key: 'Indexes admit shares that are large enough, free enough and traded enough; joining one makes index funds buy in the secondary market, with no cash for the company.' }
    ] }
  ],
  recap: [
    'In the primary market the company sells new shares and gets the cash; in the secondary market investors trade existing shares with each other.',
    'A liquid secondary market makes investors willing to pay more for new shares, which lowers the cost of equity.',
    'An IPO price is set from a book of bids, and on average IPO shares rise on their first day, which costs the issuer money.',
    'Listed companies can raise more through a public follow-on, a shelf, a private placement or a rights issue.',
    'The theoretical ex-rights price is a weighted average of the old price and the subscription price; owners who use or sell their rights keep their wealth.',
    'Brokers arrange trades for a commission; dealers trade from their own inventory and earn the spread.',
    'Market orders are certain to trade, limit orders are certain of price, and stop orders wait for a trigger.',
    'Exchange trading is open and rule-bound; off-exchange trading moves listed shares elsewhere, often unseen; OTC trading is mostly in unlisted shares through dealers.',
    'Clearing nets and guarantees trades, and settlement swaps shares for cash.',
    'A short seller gains when the price falls, pays the dividends and faces a loss with no upper limit.',
    'Buying on margin multiplies gains and losses, and the margin call price is the loan per share divided by one minus the maintenance margin.',
    'Liquidity is judged by percentage spread, depth, price impact, float and average daily volume.',
    'Float leaves out closely held and locked-up shares; ADV divides total volume by trading days.',
    'Equity indexes are broad market, multi-market, sector or style, and they admit only shares with enough float and trading.'
  ],
  formulas: [
    ['Theoretical ex-rights price', 'TERP = (n × P_cum + k × S) ÷ (n + k)'],
    ['Value of the right to buy one new share', 'Value of right = TERP − S'],
    ['Percentage spread', 'Percentage spread = (Ask − Bid) ÷ Midpoint'],
    ['Effective spread (buy order)', 'Effective spread = 2 × (Trade price − Midpoint)'],
    ['Float', 'Float = Shares outstanding − Closely held shares − Restricted shares'],
    ['Average daily volume', 'ADV = Total shares traded ÷ Number of trading days'],
    ['Days to trade a position', 'Days = Shares to trade ÷ (Participation rate × ADV)'],
    ['Leverage ratio at purchase', 'Leverage ratio = 1 ÷ Initial margin'],
    ['Margin call price', 'P_call = P₀ × (1 − IM) ÷ (1 − MM)']
  ],
  glossary: [
    ['Primary market', 'Where new securities are sold and the issuer receives the money.'],
    ['Secondary market', 'Where existing securities are traded between investors.'],
    ['Book-building', 'Setting an offer price by collecting investors’ bids at different prices.'],
    ['Seasoned offering', 'A sale of new shares by a company that is already listed.'],
    ['Shelf registration', 'One approval that lets a company sell shares in pieces over time.'],
    ['Private placement', 'A sale of shares directly to a small group of chosen investors.'],
    ['Rights issue', 'An offer of new shares to existing shareholders in proportion to their holdings, below the market price.'],
    ['Theoretical ex-rights price', 'The fair share price after a rights issue: a weighted average of old and new share prices.'],
    ['Broker', 'An agent who finds the other side of a trade for a commission.'],
    ['Dealer', 'A trader who buys and sells from its own inventory and earns the spread.'],
    ['Limit order', 'An order that trades only at a stated price or better.'],
    ['Stop order', 'An order that becomes active once the price reaches a stated level.'],
    ['Call market', 'A market where orders are gathered and matched together at one time and price.'],
    ['Off-exchange trading', 'Trading a listed share somewhere other than an exchange, such as a dark pool or a dealer’s own book.'],
    ['Dark pool', 'A trading venue that does not show orders before they trade.'],
    ['Over-the-counter market', 'A network of dealers, used mostly for shares that are not listed.'],
    ['Clearing house', 'The body that stands between buyer and seller, nets trades and guarantees them.'],
    ['Settlement', 'The final exchange of shares for cash after a trade.'],
    ['Short position', 'Borrowed shares that have been sold and must be bought back later.'],
    ['Maintenance margin', 'The lowest percentage of a position’s current value that the borrower’s equity may be.'],
    ['Bid-ask spread', 'The gap between the best selling price and the best buying price.'],
    ['Depth', 'The number of shares waiting to trade at or near the best prices.'],
    ['Float', 'The shares that the public can actually trade.'],
    ['Average daily volume (ADV)', 'Shares traded over a period divided by the number of trading days.'],
    ['Style index', 'An index of shares grouped by size, value or growth.']
  ],
  checks: [
    ['18/12', '1.5'], ['12/18*100', '66.7'], ['(18/15-1)*100', '20'],
    ['(40*20+4*18)/44', '19.82'], ['40*(20-872/44)', '7.27'], ['4*(872/44-18)', '7.27'], ['4/44*100', '9.09'],
    ['44/4*16', '176'], ['20-(20-16)/5', '19.20'], ['20-4/5-16', '3.20'], ['500*19.2-1600', '8,000'], ['400*19.2', '7,680'], ['100*(19.2-16)', '320'],
    ['(400*19.14+400*19.17)/800', '19.155'], ['400*19.14+400*19.17', '15,324'],
    ['Math.min(400+600+700,300+500+700)', '1,500'], ['Math.min(400+600,300+500+700+600)', '1,000'],
    ['50000*0.18', '9,000'], ['20000*0.07', '1,400'], ['50000*0.18-20000*0.07', '7,600'],
    ['10000*19.12-7000*19.10', '57,500'], ['10000*19.12+7000*19.10', '324,900'],
    ['500*(20-17)-500*0.3-10000*0.03/2', '1,200'], ['500*(26-20)+500*0.3+10000*0.03/2', '3,300'],
    ['1/0.4', '2.5'], ['22000-12000*1.06-20+300', '9,560'], ['((22000-12000*1.06-20+300)/8020-1)*100', '19.20'], ['((22000+300-20)/20020-1)*100', '11.29'],
    ['((18000-12000*1.06-20+300)/8020-1)*100', '−30.67'], ['(1-(18000+300-20)/20020)*100', '8.69'],
    ['20*0.6/0.75', '16.00'], ['0.25*15000-(15000-12000)', '750'], ['0.4*15000-(15000-12000)', '3,000'],
    ['0.04/19.12*100', '0.21'], ['0.3/30*100', '1.00'], ['2*(15324/800-19.12)', '0.07'], ['15324-800*19.12', '28.00'],
    ['55-14-5.5-3', '32.5'], ['32.5/55*100', '59.1'], ['55*19.12', '1,051.6'], ['32.5*19.12', '621.4'],
    ['(240+310+180+520+250)/5*1000', '300,000'], ['300000*19.12', '5,736,000'], ['0.3/32.5*100', '0.92'], ['(240+310+180+250)/4*1000', '245,000'],
    ['900/(0.2*300)', '15'], ['900/(0.2*60)', '75'], ['(200-164)/200*100', '18'], ['0.06/36*100', '0.17'], ['1.8/0.3', '6'],
    ['0.7*1+0.2*2+0.1*4', '1.50'], ['36*30', '1,080'], ['60000*30/1e6', '1.8'], ['0.08*32.5', '2.6'], ['0.08*32.5/0.3', '8.7'], ['300000*19.12/1e6', '5.7']
  ]
});
