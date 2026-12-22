/* Level I Equity Investments, Learning Module 2: Equity Jurisdictions, Classes, and the Voting Process.
   Original teaching text written for this site. */
LESSON('r1-equity-02', {
  minutes: 90,
  why: 'Two investors can own the same company, pay the same price and still hold very different things. One may have ten votes a share and the other none. One may collect the full dividend and the other lose a quarter of it to a foreign tax office. This chapter shows what the share class and the country change, how people hold shares across borders, and how a shareholder vote runs from the first announcement to the final count. The next chapters, on trading and valuing shares, assume you know exactly which share you are looking at.',
  before: ['r1-equity-01', 'r1-corp-03', 'r1-econ-08'],
  outcomes: [
    'Describe how economic rights, voting rights and other characteristics of shares differ between equity classes and between jurisdictions',
    'Describe the voting process and the roles that the issuer’s management, the board, proxy advisers, asset managers and asset owners play in it'
  ],
  parts: [
    { from: 'two-bundles', h: 'Read the share class', why: 'Before asking where a share comes from, you need to know what a share can carry: money, votes, or an uneven mix of the two.' },
    { from: 'jurisdictions', h: 'Add the country', why: 'The same class means different things under different laws, so the next layer is the place.' },
    { from: 'foreign-listing', h: 'Own it from abroad', why: 'Once the company and the investor sit in different countries, how you hold the share, how it is taxed and which currency it lives in all matter.' },
    { from: 'who-votes', h: 'Use the vote', why: 'You now know which votes a share carries and how it reaches you. The last part follows those votes through a real meeting.' }
  ],
  sections: [
    { id: 'two-bundles', h: 'A share is two bundles of rights', q: 'What do you actually get when you buy a share?',
      link: 'Everything in this chapter is about how rights differ from one share to another, so we start by listing the rights themselves.',
      los: [0], blocks: [
      { h3: 'Money rights and say rights' },
      { p: 'Think of a flat owned by four cousins. Each has two separate things: a share of the rent, and a voice in decisions such as painting the walls or selling up. Usually the two go together. But the cousins could agree that one of them collects rent and stays out of decisions. The rent and the voice can be pulled apart.' },
      { p: 'Shares work the same way. The previous chapter, on equity instrument features, introduced common and preference shares. Here we sort what any share gives you into two bundles.' },
      { def: ['Economic rights', 'The money side of a share: dividends when they are declared, a share of what is left if the company is wound up, and gains or losses as the price moves. They are also called cash flow rights.'] },
      { def: ['Voting rights', 'The say side of a share: electing directors, approving auditors, and deciding big matters such as mergers or changes to the company’s own rules.'] },
      { p: 'A few **other characteristics** sit around these two bundles: whether the share can be sold freely, whether it converts into another class, whether it is listed on an exchange, and whether holders get first refusal on new shares. Exam questions use all of these to tell one share from another.' },
      { h3: 'Who writes the rights down' },
      { p: 'No share has rights by nature. They come from three layers of rules, and each layer can only add detail within the limits set by the one above it.' },
      { fig: { type: 'flow', title: 'Three layers decide what your share gives you', steps: [['Company law', 'Of the country where the company is legally formed'], ['Listing rules', 'Of the exchange where the share trades'], ['The company’s own constitution', 'Its articles or charter, which define each class']], note: 'When you want to know what a share carries, read the last layer first and check it against the first two.' } },
      { p: 'The company’s own rulebook has different names in different places: articles of association, articles of incorporation, charter, bylaws. The name does not matter much. What matters is that this is where you find how many classes exist, how many votes each has and how dividends are split.' },
      { h3: 'The default: one share, one vote' },
      { p: 'If a company has a single class of common share, the two bundles stay in step. Own 5% of the shares and you own 5% of the dividends and 5% of the votes. This is called **one share, one vote**. The logic is simple: the more money you have at risk, the more say you get. Every section that follows is about ways this match is broken.' },
      { trap: 'A vote is not a right to manage. Shareholders do not run the company or order staff about. They elect directors and approve certain large decisions; the directors and managers do the rest. Nor is a dividend a right until the company has declared it.' },
      { key: 'A share bundles economic rights with voting rights; company law, listing rules and the company’s constitution together decide how much of each you get.' }
    ] },

    { id: 'unequal-votes', h: 'Share classes with unequal votes', q: 'How can someone with a small part of the money control the company?',
      link: 'You have the two bundles and the default that keeps them in step. The most common way to break that match is to create a second class of share with a different number of votes.',
      los: [0], blocks: [
      { h3: 'Why founders want a second class' },
      { p: 'A family builds a boatyard over forty years and now needs outside money to grow. If it sells ordinary shares, it may one day be outvoted. So it sells the public shares with one vote each and keeps shares with ten votes each. Money comes in and control stays home. A company with two such classes has a **dual-class structure**; with three or more it is a **multi-class** structure.' },
      { list: [
        '**Superior (high-vote) class.** Several votes a share, often ten. Usually held by founders, families or early investors, and often not listed at all.',
        '**Ordinary (one-vote) class.** What the public normally buys.',
        '**Restricted or limited-voting class.** Votes only on certain matters, such as a change that would harm that class.',
        '**Non-voting class.** Economic rights but no vote in the ordinary business of the company.'
      ] },
      { h3: 'Meet the company we use all chapter' },
      { p: '**Tarvik Marine** is an invented builder of ferries in an invented country, Norvania. Norvania’s currency is the crown. The founding family holds all the Class A shares and also bought some Class B shares on the market. Dividends per share are the same for both classes.' },
      { table: { caption: 'Tarvik Marine’s share classes', head: ['Class', 'Shares (million)', 'Votes per share', 'Votes (million)', 'Who holds it'], rows: [
        ['A', '30', '10', '300', 'The family; not listed'],
        ['B', '270', '1', '270', 'Family 15 million, public 255 million'],
        ['Total', '300', '', '570', '']
      ] } },
      { h3: 'Measuring the two stakes' },
      { p: 'Because the bundles are out of step, you need two percentages, not one. The economic stake counts shares. The voting stake counts votes, so each class is multiplied by its votes per share first.' },
      { formula: 'Economic stake = Shares held ÷ Total shares; Voting stake = Votes held ÷ Total votes', name: 'Economic stake and voting stake', vars: [['Votes held', 'shares held in each class times that class’s votes per share, added up'], ['Total votes', 'the same sum for every share in issue']], where: 'The first formula assumes that every class gets the same dividend per share. The gap between the two percentages is often called the wedge.' },
      { worked: { title: 'Worked example: the family’s two stakes', setup: 'The family holds 30 million Class A shares and 15 million Class B shares.',
        steps: [
          'Shares held: `30 + 15 = 45` million',
          'Economic stake: `45 ÷ 300 = **15.0%**`',
          'Votes held: `30 × 10 + 15 × 1 = 315` million',
          'Voting stake: `315 ÷ 570 = **55.3%**`',
          'Wedge: `55.3 − 15.0 = **40.3**` percentage points'
        ],
        answer: 'With 15% of the money the family has a majority of the votes. If Tarvik loses 100 million crowns of value, the family bears only 15 million of it, yet it alone can decide who sits on the board.' } },
      { h3: 'What happens when new shares are sold' },
      { p: 'Control is not frozen for ever. Each new Class B share adds to the total votes and dilutes the family. How many can Tarvik sell before the family loses its majority? Its 315 million votes are exactly half when the total reaches twice that number.' },
      { worked: { title: 'Worked example: how far can Tarvik issue Class B shares?', setup: 'The family buys none of the new shares. Find the number of new shares, `n` million, at which its voting stake falls to 50%.',
        steps: [
          'Total votes when 315 million is half: `315 × 2 = 630` million',
          'New one-vote shares: `n = 630 − 570 = **60**` million',
          'Economic stake at that point: `45 ÷ (300 + 60) = **12.5%**`',
          'Now suppose Tarvik sells 100 million **non-voting** Class C shares instead. Total votes stay at 570 million, so the voting stake stays at 55.3%',
          'The economic stake falls to `45 ÷ (300 + 100) = **11.25%**`'
        ],
        answer: 'One-vote shares wear control down slowly; non-voting shares never do. That is why a controlled company that wants new money and no loss of control may create a non-voting class.' } },
      { fig: { type: 'line', title: 'The family’s two stakes as Tarvik sells new Class B shares', x: 'New Class B shares sold (million)', y: 'Family’s share of the total (%)', series: [
        { name: 'Votes', pts: [[0, 55.3], [50, 50.8], [100, 47.0], [150, 43.8], [200, 40.9]] },
        { name: 'Money', dash: true, pts: [[0, 15.0], [50, 12.9], [100, 11.3], [150, 10.0], [200, 9.0]] }
      ], marks: [{ x: 60, y: 50, label: 'Majority lost' }], note: 'Both lines fall, but the votes stay far above the money.' } },
      { h3: 'Conversion and sunsets' },
      { p: 'High-vote shares normally turn into one-vote shares when they are sold to an outsider, so the extra votes cannot simply be bought. Some companies go further and set a **sunset provision**: the high-vote class converts for everyone on a set date, when the founder leaves, or when the founder’s stake falls below a set level.' },
      { p: 'If Tarvik’s Class A converted today, all 300 million shares would have one vote and the family’s voting stake would drop to its economic stake of 15.0%.' },
      { trap: 'Class letters mean nothing by themselves. In one company Class A is the high-vote class; in the next it is Class B. Read the votes per share in the question, never the letter. And count votes, not shares, whenever the question says "control".' },
      { tip: 'To find a voting stake quickly, turn every class into "vote units" first: 30 million shares with ten votes behave like 300 million one-vote shares. Then it is an ordinary percentage.' },
      { key: 'Unequal classes separate votes from money: measure the economic stake with shares and the voting stake with votes, and look at the wedge between them.' }
    ] },

    { id: 'class-differences', h: 'Other ways classes differ, and what the market pays for a vote', q: 'If two classes come from the same company, why are their prices different?',
      link: 'Votes are the best known difference between classes, but not the only one. Dividends, takeover protection and liquidity can differ too, and together they show up as a price gap.',
      los: [0], blocks: [
      { h3: 'Classes with different money rights' },
      { p: 'If you give up your vote, you may ask for something in return. Some companies pay their low-vote class a slightly higher dividend. To split a total dividend between such classes, turn every share into units of the ordinary dividend, just as we turned shares into votes.' },
      { worked: { title: 'Worked example: splitting a dividend between two classes', setup: 'Orsello Foods (invented) has 80 million ordinary shares and 40 million limited-voting shares. The limited class is entitled to 110% of the ordinary dividend per share. The company declares €62 million in total.',
        steps: [
          'Let the ordinary dividend be `d`. The limited dividend is then `1.10 × d`',
          'Total paid: `80 × d + 40 × 1.10 × d = 124 × d`',
          'Set it equal to the total: `124 × d = 62`, so `d = 62 ÷ 124 = **0.50**`',
          'Limited-voting dividend: `1.10 × 0.50 = **0.55**`',
          'Check: `80 × 0.50 + 40 × 0.55 = 40 + 22 = 62`'
        ],
        answer: 'Ordinary holders get €0.50 a share and limited-voting holders €0.55. The extra five cents is the price Orsello pays for not giving them a full vote.' } },
      { h3: 'What a vote is worth' },
      { p: 'Suppose the ordinary shares trade at €12.00 and the limited-voting shares at €11.10. The limited class pays more income and still costs less. The difference tells you what the market pays for the vote.' },
      { formula: 'Voting premium = P_V ÷ P_L − 1', name: 'Voting premium', vars: [['P_V', 'price of the class with the better vote'], ['P_L', 'price of the class with fewer votes or none']], where: 'It is only a clean measure of the vote if the two classes match in every other way. If dividends or liquidity differ, the gap mixes several things.' },
      { worked: { title: 'Worked example: Orsello’s voting premium', setup: 'Ordinary shares trade at €12.00 with a €0.50 dividend; limited-voting shares at €11.10 with a €0.55 dividend.',
        steps: [
          'Voting premium: `12.00 ÷ 11.10 − 1 = 0.0811 = **8.1%**`',
          'Dividend yield (dividend divided by price), ordinary: `0.50 ÷ 12.00 = **4.2%**`',
          'Dividend yield, limited: `0.55 ÷ 11.10 = **5.0%**`'
        ],
        answer: 'Investors pay 8.1% more for a share that pays less cash. They are paying for the vote, or for whatever the vote may one day bring.' } },
      { h3: 'When the vote becomes valuable' },
      { p: 'Most days one small holder’s vote changes nothing. It matters when control is in play. A bidder who needs control only has to buy the voting class, and may offer its holders a rich price while leaving the others out. So the voting premium tends to grow when a takeover looks possible, and when controlling owners can take benefits that others do not share.' },
      { def: ['Tag-along (coattail) right', 'A rule that a buyer who pays for the controlling class must offer the other class the same or a similar price. It protects low-vote holders, so it narrows the voting premium.'] },
      { p: 'Liquidity can push the other way. If the low-vote class is widely held and the high-vote class hardly trades, some investors pay more for the class they can sell easily. The high-vote class can then trade at the same price or even a little below.' },
      { h3: 'Three special cases to recognise' },
      { list: [
        '**Tracking shares.** A class whose dividends follow one division of the company. Holders usually have weak or no votes, and they own a claim on the whole company, not on the division’s assets.',
        '**Golden share.** One special share, usually held by a government, that can veto named decisions such as a foreign takeover, while carrying little or no money.',
        '**Domestic and foreign classes.** Some countries have used separate classes or listings for local and overseas buyers. Mainland Chinese companies are the best known example: A shares trade on mainland exchanges in renminbi, B shares trade there in a foreign currency, and H shares are listed in Hong Kong.'
      ] },
      { eg: 'A company listed as both A and H shares can trade at two quite different prices in the two places, even though each share gets the same dividend. If the two groups of buyers cannot freely swap one for the other, nothing forces the prices together.' },
      { trap: 'Do not assume that the class with more votes always costs more. Questions often add that it is unlisted or thinly traded, and that lack of liquidity can cancel the premium.' },
      { key: 'Classes can differ in dividends, takeover protection and liquidity as well as votes; the price gap between two classes is the market’s price for that whole package.' }
    ] },

    { id: 'jurisdictions', h: 'How the country shapes your rights', q: 'Why is the same type of share a different thing in another country?',
      link: 'You can now read the class terms. But those terms sit under a country’s law, so the same words can protect you well in one place and poorly in another.',
      los: [0], blocks: [
      { h3: 'One company, three places' },
      { p: 'Ask "what country is this company from?" and you may get three answers. A shipping firm can be legally formed on one island, have its shares listed in a big financial centre, and earn its money in a third region altogether. Each place decides something different.' },
      { def: ['Jurisdiction', 'A place with its own laws and courts. A company falls under the company law of the jurisdiction where it is legally formed (**incorporated**).'] },
      { table: { caption: 'Which place decides what', head: ['Place', 'What it mostly decides', 'Example of a question it answers'], rows: [
        ['Incorporation', 'Shareholder rights, directors’ duties, meetings', 'What share of votes can call a special meeting?'],
        ['Listing', 'Disclosure, trading and settlement, some governance rules', 'How often must results be published? Are dual classes allowed?'],
        ['Operations', 'Business, political and currency risk', 'Which economy drives the profits?'],
        ['The investor’s own home', 'Tax on the investor, and what the investor may buy', 'Is there relief for tax already paid abroad?']
      ] } },
      { p: 'So a listing in a respected market does not hand you that market’s company law. An exchange may even let a foreign company follow the governance practice of its home country on some points, provided it says so. That is a detail worth checking before you rely on local rules.' },
      { h3: 'Where the rules differ most' },
      { table: { caption: 'Rights that vary between jurisdictions', head: ['Topic', 'Stronger protection', 'Weaker protection'], rows: [
        ['Unequal votes', 'Banned, capped, or allowed only with sunsets', 'Allowed with no time limit'],
        ['New share issues', 'Existing holders get first refusal by law', 'Only if the company’s own rules grant it'],
        ['Takeovers', 'Anyone who passes a set stake must bid for everybody’s shares', 'A buyer may take control and leave the rest'],
        ['Deals with a controlling owner', 'Outside holders approve them separately', 'The controller may vote on its own deal'],
        ['Calling a meeting or adding an item', 'A small stake is enough', 'A large stake, or not possible'],
        ['Courts', 'Quick, independent, group claims possible', 'Slow, costly or open to influence']
      ] } },
      { p: 'Two of these deserve a word more. A **pre-emptive right** is the right to buy new shares in proportion to what you already own, before anyone else can. Say you own 1.00% of a company that then issues 10% more shares to outsiders. Your stake becomes `1.00 ÷ 1.10 = 0.91%`.' },
      { p: 'A pre-emptive right lets you buy your part and stay at 1.00%. The UK and European Union countries give it in law, though holders can vote to waive it. In the United States it usually exists only if the company’s charter grants it.' },
      { p: 'A **mandatory bid rule** says that whoever crosses a set level of the votes, commonly around 30%, must offer to buy out all other holders at a fair price. It is standard in the UK and the European Union. United States federal law has no general rule of this kind, so protection there comes from other places, such as directors’ duties and state law.' },
      { h3: 'Limits on foreigners' },
      { p: 'Many countries cap how much of a company foreigners may own, often in banking, airlines, media, telecoms and defence. The cap normally applies to all foreign holders added together. Say a bank has 200 million shares and a foreign limit of 49%, which is 98 million shares. If foreigners already hold 92 million, only `98 − 92 = 6` million more can cross the border. Once the limit is reached, a new foreign buyer has to wait for another foreigner to sell.' },
      { p: 'In some markets this has produced a separate **foreign board** or foreign class, where the few available shares trade at a premium over the local price. In others, investors use a substitute that passes on the money but not the vote.' },
      { h3: 'Control through contracts' },
      { p: 'Where the law bars foreigners from owning a certain kind of business, a company may list an offshore holding company that owns no part of the business. Instead it has contracts that pass the profits to it. The investor owns shares in the holding company only. If a court or government set the contracts aside, those shares might be worth little. It is a clear case where the economic exposure looks normal and the legal rights are not.' },
      { h3: 'Rights on paper and rights in practice' },
      { p: 'A right is worth what a court will enforce, at a cost an outside holder can bear. That is why analysts look at three things together: the written law, how well it is enforced, and who typically owns companies there. Where families or the state hold large blocks, the main question is how minority holders are treated. The chapter on corporate governance covers that conflict, and compares one-tier with two-tier boards.' },
      { eg: 'Two gyms can offer the same written guarantee: "cancel at any time". In one you press a button. In the other you must write a letter, wait, and argue. The words match and the right does not.' },
      { trap: 'Do not mix up place of incorporation with place of listing. If the question asks which law sets shareholders’ rights, the answer is where the company is incorporated, even when the shares trade somewhere else.' },
      { key: 'Incorporation sets shareholder rights, listing sets disclosure and trading rules, and operations set the business risk; judge rights by enforcement as well as by the text.' }
    ] },

    { id: 'foreign-listing', h: 'Buying foreign shares directly', q: 'What stands between you and a share that trades in another country?',
      link: 'You know that rights travel with the company’s home. Now put the investor in a different country and see what it takes to own the share at all.',
      los: [0], blocks: [
      { h3: 'Where a company can list' },
      { list: [
        '**Domestic listing.** The shares trade on an exchange in the home country. This is where most companies start.',
        '**Cross-listing.** The company keeps its home listing and adds one abroad. The home one is usually the **primary listing**, with the full set of rules; the other is a **secondary listing**, often with lighter ones.',
        '**Foreign-only listing.** The company lists abroad and not at home, perhaps because the home market is small or lacks buyers who know its industry.'
      ] },
      { p: 'Why go abroad? The company reaches more investors and may raise money more cheaply. Its shares may trade more actively. Customers and staff notice it. A company from a country with weak rules can also show good faith by accepting tougher ones, which may lift its value. The price is the cost of extra reports, lawyers and auditors, and more scrutiny.' },
      { h3: 'Direct investing' },
      { def: ['Direct investing', 'Buying a foreign company’s shares on the exchange where they trade, in that market’s currency, and holding them through an account or custodian there.'] },
      { p: 'You then own the real share with all its rights. But you must do things the local way. Follow Maya, a private investor in the United States, who wants 1,000 Tarvik Class B shares. They cost 60 crowns each in Norvania, and one dollar buys 8.00 crowns.' },
      { worked: { title: 'Worked example: what a direct purchase costs Maya', setup: 'Her bank keeps a margin of 0.50% on currency exchange, the foreign dealing commission is 0.40% and Norvania taxes share purchases at 0.30%. To keep it simple, take all three as a percentage of the dollar amount.',
        steps: [
          'Price in crowns: `1,000 × 60 = 60,000`',
          'Price in dollars: `60,000 ÷ 8.00 = **$7,500**`',
          'Currency margin: `0.50% × 7,500 = $37.50`',
          'Commission: `0.40% × 7,500 = $30.00`',
          'Purchase tax: `0.30% × 7,500 = $22.50`',
          'Total: `37.50 + 30.00 + 22.50 = **$90.00**`, which is `90 ÷ 7,500 = 1.20%` of the purchase'
        ],
        answer: 'Maya has spent 1.20% before the share price has moved, and she will pay the first two costs again when she sells.' } },
      { h3: 'The obstacles that do not show on the bill' },
      { list: [
        '**Access.** She may need a local account or registration as a foreign investor, and may meet an ownership cap.',
        '**Currency.** Trades, dividends and sale proceeds are all in crowns.',
        '**Information.** Reports may be in another language, follow other accounting rules and come out less often.',
        '**Trading conditions.** Different hours, holidays, settlement times and rules, and perhaps few buyers and sellers.',
        '**Tax and voting.** Foreign tax forms to reclaim money, and voting papers that arrive late or not at all.'
      ] },
      { p: 'Large institutions handle all this with a **global custodian**, a bank that holds assets for clients in many countries. For a private investor it is a heavy load for one share. That is the gap the next section fills.' },
      { trap: 'Direct investing is not "foreign direct investment". Buying 1,000 listed shares abroad is direct ownership of a security. Foreign direct investment means taking a lasting, influential stake in a business abroad, such as building a factory. The economics chapters use the second term.' },
      { key: 'Direct investing gives you the real share with full rights, at the price of local currency, local costs, local rules and local paperwork.' }
    ] },

    { id: 'depositary-receipts', h: 'Depositary receipts: a foreign share in local clothes', q: 'Can you own a foreign share without leaving your own market?',
      link: 'Buying abroad gave Maya the real share and a pile of practical trouble. A bank can take on that trouble once, for thousands of investors, and sell them a receipt.',
      los: [0], blocks: [
      { h3: 'The cloakroom ticket' },
      { p: 'Leave your coat at a theatre and you get a ticket. The ticket is not the coat, but it is a claim on that coat, and it is far easier to carry. A depositary receipt is a ticket for foreign shares that a bank is holding.' },
      { def: ['Depositary receipt (DR)', 'A security that trades like a local share and represents an economic interest in a foreign company. A **depositary bank** issues it against shares of the company that are held for it by a **custodian** in the home market.'] },
      { fig: { type: 'flow', title: 'How a depositary receipt is created', steps: [['Shares bought at home', 'A broker buys Tarvik Class B shares in Norvania'], ['Shares deposited', 'A local custodian holds them for the depositary bank'], ['Receipts issued', 'The depositary bank issues receipts in the United States'], ['Receipts trade', 'Investors buy and sell them in dollars like any local share']], note: 'It also runs backwards: hand in receipts and the underlying shares are released.' } },
      { p: 'The depositary bank does the housekeeping. It receives dividends in crowns, takes off any foreign tax, converts the rest to dollars and pays the holders. It handles share splits, passes on information and may collect votes. For this it charges a small fee, often taken from the dividend.' },
      { h3: 'The price: what one receipt should cost' },
      { p: 'One receipt need not equal one share. The bank picks a **ratio** so that the receipt’s price looks normal in the new market. If each Tarvik receipt stands for four Class B shares, its value is the value of four shares, turned into dollars.' },
      { formula: 'DR parity price = Ratio × P_local ÷ S', name: 'Parity price of a depositary receipt', vars: [['Ratio', 'underlying shares per receipt'], ['P_local', 'share price at home, in local currency'], ['S', 'units of local currency per one unit of the receipt’s currency']], where: 'If the exchange rate is quoted the other way, as receipt currency per unit of local currency, multiply by it instead of dividing.' },
      { worked: { title: 'Worked example: parity price of a Tarvik receipt', setup: 'One receipt stands for 4 Class B shares. The share costs 60 crowns and one dollar buys 8.00 crowns.',
        steps: [
          'Value of four shares in crowns: `4 × 60 = 240`',
          'In dollars: `240 ÷ 8.00 = **$30.00**`',
          'Maya’s 1,000 shares match `1,000 ÷ 4 = 250` receipts, which cost `250 × 30 = $7,500`'
        ],
        answer: 'The receipt should trade near $30.00. Her 250 receipts give the same exposure for the same $7,500, bought through her usual broker.' } },
      { trap: 'A dollar receipt does not remove currency risk. Look at the parity formula: if the crown halves against the dollar and the local price stays put, the receipt halves too. Only the quotation is in dollars.' },
      { h3: 'What keeps the price honest' },
      { p: 'Because receipts can be created and cancelled, their price cannot drift far from parity. If it does, traders make a nearly riskless profit until the gap closes.' },
      { worked: { title: 'Worked example: closing a gap', setup: 'The Tarvik receipt is quoted at $30.90 while parity is $30.00. Creating a receipt, dealing and exchanging currency cost a trader $0.30 in all.',
        steps: [
          'Buy four shares in Norvania and deposit them: cost `$30.00 + $0.30 = $30.30`',
          'Sell the new receipt: `$30.90`',
          'Profit per receipt: `30.90 − 30.30 = **$0.60**`'
        ],
        answer: 'Traders buy the shares and sell the receipts until the gap is no bigger than the $0.30 of costs. Small gaps can last; large ones should not, unless the home market is shut or foreigners cannot buy.' } },
      { h3: 'Sponsored or unsponsored' },
      { p: 'The next question is whether the company itself takes part. The answer changes the investor’s rights, so it is a favourite of examiners.' },
      { fig: { type: 'sides', title: 'Sponsored and unsponsored receipts', left: ['Sponsored', ['The company has an agreement with one depositary bank', 'Holders have the same economic and voting rights as direct owners, with votes passed on through the bank', 'The company accepts reporting duties to these investors']], right: ['Unsponsored', ['A bank issues them without the company’s involvement', 'The depositary bank, not the investor, keeps the voting rights', 'More than one bank may issue them, and investors must find information themselves']] } },
      { trap: 'With an unsponsored receipt the investor still gets the dividends and price moves, but the depositary bank holds the vote. A question that asks what the investor lacks is after voting rights, not economic rights.' },
      { key: 'A depositary receipt turns foreign shares held by a custodian into a local security worth ratio times local price converted at the exchange rate; if it is unsponsored, the bank keeps the vote.' }
    ] },

    { id: 'receipt-types', h: 'The family of receipts: global, American, registered shares and baskets', q: 'Which kind of receipt are you looking at, and what does its label tell you?',
      link: 'You know how a receipt works and why sponsorship matters. In practice receipts carry labels, and each label tells you where it trades, how much the company must disclose and whether it can raise money.',
      los: [0], blocks: [
      { h3: 'Global depositary receipts' },
      { def: ['Global depositary receipt (GDR)', 'A receipt issued outside both the company’s home country and the United States. It is usually quoted in US dollars and often listed in London or Luxembourg.'] },
      { p: 'Because GDRs are issued and traded outside the home country, they usually avoid the limits that country puts on foreign ownership or on money leaving. That is their main appeal. They cannot be listed on a US exchange, but they can be sold in the United States to large institutions through a private placement.' },
      { h3: 'American depositary receipts' },
      { def: ['American depositary receipt (ADR)', 'A receipt quoted in US dollars that trades in the United States like a US share. The underlying foreign shares it stands for are called **American depositary shares** (ADSs).'] },
      { p: 'ADRs come in four types. The logic is a staircase: the more a company wants from US investors, the more it must tell the US regulator, the Securities and Exchange Commission (SEC).' },
      { table: { caption: 'The four types of American depositary receipt', head: ['Type', 'Where it trades', 'Can the company raise new money?', 'Disclosure to the SEC'], rows: [
        ['Level I', 'Over the counter, not on an exchange', 'No', 'Light: mostly relies on home reports'],
        ['Level II', 'A US exchange', 'No', 'Full registration and yearly reports'],
        ['Level III', 'A US exchange', 'Yes, by public offer', 'Fullest: as Level II, plus an offer document'],
        ['Rule 144A', 'Privately, among large institutions', 'Yes, by private placement', 'Light: no full registration']
      ] } },
      { p: '**Over the counter** means through dealers instead of on an exchange. A **private placement** is a sale to a small group of professional buyers, not to the public. Unsponsored receipts can only be Level I, because every higher step needs the company’s signature.' },
      { eg: 'Tarvik wants US investors to know it but needs no cash: Level I is a cheap start. Next it wants to be on a big exchange: Level II. Later it needs $200 million for a new dock and wants to sell shares to the US public: Level III. If it needs the cash quickly, from institutions only, a Rule 144A placement will do.' },
      { tip: 'Two questions sort the four types. Is it on an exchange? Levels II and III. Does it raise new capital? Level III and Rule 144A. Only Level III is both.' },
      { h3: 'Global registered shares' },
      { def: ['Global registered share (GRS)', 'An ordinary share of the company that is quoted and traded in different currencies on several stock exchanges around the world.'] },
      { p: 'Here there is no ticket: the coat itself is sold everywhere. A holder in New York and a holder at home own exactly the same share, with the same rights and no ratio, no conversion and no depositary fee. It is flexible for investors, but the company and the exchanges must link their share registers across countries, which takes effort. Few companies have chosen it.' },
      { h3: 'Baskets of listed depositary receipts' },
      { def: ['Basket of listed depositary receipts (BLDR)', 'An exchange-traded fund that holds a portfolio of depositary receipts. One share of the fund gives exposure to many foreign companies.'] },
      { p: 'An **exchange-traded fund** is a fund whose own shares trade on an exchange all day. A basket spreads the risk of any one company. The investor gives up the direct link to each company, so voting is done by the fund’s manager.' },
      { trap: 'Do not call a global registered share a receipt. A GDR is a claim on shares held by a bank. A GRS is the share itself. If the question mentions a depositary bank or a ratio, it is not a GRS.' },
      { key: 'GDRs trade outside home and the United States; ADR levels rise with access and disclosure, with new capital only at Level III and Rule 144A; a GRS is the actual share; a basket is a fund of receipts.' }
    ] },

    { id: 'tax-and-settlement', h: 'Tax and settlement across borders', q: 'How much of a foreign dividend reaches your pocket, and when does a trade really finish?',
      link: 'Whichever route you choose, share or receipt, two things still depend on the country: how much tax is taken on the way, and how long a trade takes to complete.',
      los: [0], blocks: [
      { h3: 'Tax at the border' },
      { p: 'Your salary usually reaches you after tax has been taken off by your employer. Foreign dividends work alike. The company’s country takes its tax before the money leaves, because it could hardly chase thousands of foreign holders afterwards.' },
      { def: ['Withholding tax', 'Tax taken out of a dividend by the company’s country before the money is paid to a foreign investor.'] },
      { p: 'Left alone, this would mean paying twice: once abroad and again at home. Two things soften it. A **tax treaty** between the two countries sets a lower withholding rate, often 15% on dividends to small holders. And the home country may give a **foreign tax credit**, which lets you subtract tax paid abroad from the tax you owe at home.' },
      { formula: 'Net dividend = Gross dividend × (1 − t_w)', name: 'Dividend after withholding tax', vars: [['Gross dividend', 'the dividend the company declares'], ['t_w', 'withholding tax rate']] },
      { worked: { title: 'Worked example: the two taxes on Maya’s dividend', setup: 'Tarvik pays 2.40 crowns per share. Maya’s receipts stand for 1,000 shares. Norvania withholds 25% unless a treaty form is filed, in which case it withholds 15%. Her home tax on dividends is 20%, with a credit for foreign tax up to the treaty rate.',
        steps: [
          'Gross dividend: `1,000 × 2.40 = 2,400` crowns',
          'Withheld at the treaty rate: `15% × 2,400 = **360**` crowns',
          'Home tax before credit: `20% × 2,400 = 480` crowns',
          'Home tax after credit: `480 − 360 = **120**` crowns',
          'Total tax: `360 + 120 = 480` crowns, just 20% overall',
          'If she forgets the form, Norvania withholds `25% × 2,400 = 600` crowns. The credit is still capped at 360, so total tax is `600 + 120 = **720**` crowns'
        ],
        answer: 'With the form she pays 20% in all. Without it she pays 30%, and must reclaim 240 crowns from a foreign tax office. Many small investors never do.' } },
      { p: 'The credit only helps someone who owes tax at home. A pension fund that pays no home tax has nothing to subtract from. For it, the 360 crowns withheld are simply gone, unless the treaty exempts pension funds. So the same share gives different after-tax returns to different holders.' },
      { list: [
        '**Capital gains.** Many countries do not tax foreign investors on gains from ordinary listed shares, but some do.',
        '**Transaction taxes.** Some places tax the purchase itself. UK share purchases, for example, carry a stamp tax.',
        '**Credits for locals.** Some countries give resident shareholders a credit for tax the company has already paid. Foreign holders usually do not get it, so the share is worth more to a local.'
      ] },
      { h3: 'Settlement: when the trade really finishes' },
      { p: 'When you buy a house you agree a price one day and get the keys on another. Shares have the same gap. The **trade date** is when you agree the price. The **settlement date** is when money and shares change hands and you become the owner on record. The gap is written as T plus a number of working days.' },
      { p: 'The usual gap is one or two working days and depends on the market. The United States moved from T+2 to T+1 in 2024. The UK and the European Union have announced plans to follow. Good systems use **delivery versus payment**: the shares move only if the cash moves at the same moment, so neither side can be left with nothing.' },
      { eg: 'A fund sells US shares on Monday and buys Norvanian shares the same day. The US sale settles at T+1, on Tuesday; the Norvanian purchase at T+2, on Wednesday. The cash arrives in time. Do it the other way round and the fund must pay on Tuesday with money that comes on Wednesday, so it has to borrow for a day.' },
      { p: 'Receipts settle by the rules of the market where they trade, not those of the home market. A holiday in one place but not the other can also delay a trade or leave prices out of line for a day.' },
      { trap: 'Ownership for dividends and votes follows settlement, not the trade. Someone who has bought a share but not yet settled is usually not yet on the register. We use this fact again when we reach the record date for voting.' },
      { key: 'Foreign dividends arrive after withholding tax, which treaties and home credits may soften; ownership passes on the settlement date, and that date depends on the market.' }
    ] },

    { id: 'home-currency-return', h: 'Your return in your own currency', q: 'If the share goes up but its currency goes down, did you make money?',
      link: 'Tax and settlement decide what arrives. It arrives in crowns, though, and Maya spends dollars, so one more step stands between the share’s return and hers.',
      los: [0], blocks: [
      { h3: 'Two journeys, not one' },
      { p: 'Buying a foreign share is two investments in one. You buy a currency, then with that currency you buy a share. At the end you sell the share and then sell the currency. Your money is multiplied by the growth of the first and by the growth of the second.' },
      { p: 'So first find the return in local currency, counting the price change and the dividend. Then find the return on the local currency itself, measured in your own. Multiply the two growth factors.' },
      { formula: '1 + R_home = (1 + R_local) × (1 + R_fx)', name: 'Return in home currency', vars: [['R_home', 'investor’s return in the home currency'], ['R_local', 'share’s total return in local currency'], ['R_fx', 'percentage change in the value of the local currency, measured in home currency']], where: 'Multiplied out: `R_home = R_local + R_fx + R_local × R_fx`. The last piece is small when both returns are small.' },
      { h3: 'Getting the currency return the right way round' },
      { p: 'Exchange rates are often quoted as crowns per dollar. That tells you what a **dollar** is worth. You need what a **crown** is worth, so take the old rate divided by the new one, minus 1. If the rate goes from 8.00 to 8.40 crowns per dollar, a dollar buys more crowns, so the crown has fallen.' },
      { worked: { title: 'Worked example: Maya’s year with Tarvik', setup: 'Over the year the share rises from 60 to 66 crowns and pays 2.40 crowns at the end. The exchange rate moves from 8.00 to 8.40 crowns per dollar. Ignore tax for now.',
        steps: [
          'Local return: `(66 + 2.40) ÷ 60 − 1 = 1.14 − 1 = **14.0%**`',
          'Currency return: `8.00 ÷ 8.40 − 1 = 0.952381 − 1 = **−4.76%**`',
          'Growth in dollars: `1.14 × 0.952381 = 1.085714`',
          'Dollar return: `1.085714 − 1 = **8.57%**`'
        ],
        answer: 'She made 8.57% in dollars, not 14.0%. The weaker crown took away more than a third of the gain.' } },
      { h3: 'The receipt gives the same answer' },
      { p: 'Would she have avoided this by holding the dollar receipt? Work it out from receipt prices. It is worth doing once, because it settles a common confusion.' },
      { worked: { title: 'Worked example: the same year through the receipt', setup: 'Each receipt stands for 4 shares and cost $30.00.',
        steps: [
          'Receipt price at the end: `4 × 66 ÷ 8.40 = **$31.43**`',
          'Dividend per receipt: `4 × 2.40 ÷ 8.40 = **$1.14**`',
          'Dollar return: `(31.43 + 1.14) ÷ 30.00 − 1 = 32.57 ÷ 30.00 − 1 = **8.57%**`'
        ],
        answer: 'It is exactly the same 8.57%. The receipt changes who does the converting, not the fact that the value sits in crowns.' } },
      { h3: 'After tax, and with a stronger crown' },
      { p: 'Now add withholding at 15%. The dividend falls to `2.40 × 0.85 = 2.04` crowns, so the local return is `(66 + 2.04) ÷ 60 − 1 = 13.4%`. In dollars that is `1.134 × 0.952381 − 1 = 8.0%`. Had the crown strengthened instead, from 8.00 to 7.50 crowns per dollar, the currency return would be `8.00 ÷ 7.50 − 1 = 6.67%`. The untaxed dollar return would then be `1.14 × 1.066667 − 1 = 21.6%`.' },
      { fig: { type: 'bars', title: 'The same share, three different returns (before tax)', unit: '%', dp: 1, items: [['Return in crowns', 14.0], ['In dollars, crown weaker', 8.6, '8.00 to 8.40 per dollar'], ['In dollars, crown stronger', 21.6, '8.00 to 7.50 per dollar']] } },
      { h3: 'Look through the quotation' },
      { p: 'One caution goes deeper. The currency on the price tag is not always the currency the business depends on. Suppose Tarvik sells most of its ferries abroad in dollars. When the crown falls, its dollar sales are worth more crowns, so its share price in crowns may rise and offset part of Maya’s currency loss. A company that earns only crowns offers no such cushion.' },
      { trap: 'With 8.00 moving to 8.40 crowns per dollar, `8.40 ÷ 8.00 − 1 = 5.0%` is the **dollar’s** gain, not the crown’s loss, which is 4.76%. And do not simply add the two returns: `14.0% − 4.76% = 9.24%` is close but wrong. Examiners like to offer both as options.' },
      { tip: 'On the calculator, chain it: 1.14 times 8.00 divided by 8.40, minus 1. No rounding in between, no chance of flipping the currency return by mistake.' },
      { key: 'Home-currency return multiplies the local growth factor by the currency’s growth factor; a dollar quotation, as on a receipt, does not take the currency risk away.' }
    ] },

    { id: 'who-votes', h: 'The issuer’s side: management, the board and what is voted on', q: 'Who prepares a shareholder vote, and what are you asked to decide?',
      link: 'The money side is now complete. Turn to the other bundle, the votes, and begin with the people who call the meeting: the company itself, known in this setting as the issuer.',
      los: [1], blocks: [
      { h3: 'Everyone in the room' },
      { p: 'A block of flats holds a yearly owners’ meeting. The caretaker’s firm writes the papers. A committee chosen by the owners decides what goes on the list and says how it would vote. Some owners come, some send a note, some ask a cousin to go. A company meeting has the same cast with longer names.' },
      { table: { caption: 'The five main roles in a shareholder vote', head: ['Who', 'Side', 'Role in one line'], rows: [
        ['Management', 'Issuer', 'Prepares the papers, makes the case, runs the process'],
        ['Board of directors', 'Issuer', 'Sets the agenda and dates, recommends how to vote'],
        ['Proxy advisers', 'In between', 'Study the items and sell voting advice'],
        ['Asset managers', 'Investor', 'Usually cast the votes, for shares they manage for others'],
        ['Asset owners', 'Investor', 'Own the money; decide the policy or delegate it']
      ] } },
      { h3: 'What a proxy is' },
      { p: 'Few holders travel to the meeting. Instead they give someone else the authority to vote for them, with instructions. That authority, and the person who holds it, is called a **proxy**. Voting this way, on paper or more often online, is **proxy voting**, and it is how most votes in listed companies are cast.' },
      { h3: 'What is on the ballot' },
      { list: [
        '**Routine items.** Electing directors, appointing the auditor, accepting the accounts, approving the dividend where law requires it.',
        '**Pay.** A vote on what executives earn, often called **say on pay**. In some countries it is only **advisory**, meaning the board may ignore the result; in others part of it is **binding**.',
        '**Major changes.** Mergers, new share classes, changes to the constitution, large share issues.',
        '**Shareholder proposals.** Items put forward by investors, not by the board, for example on climate reporting or on ending a dual-class structure.'
      ] },
      { p: 'Routine items come up at the **annual general meeting (AGM)**. Something that cannot wait goes to an extraordinary or special meeting. The governance chapter covers both, along with ordinary and special resolutions, so here we follow the process itself.' },
      { h3: 'What management does' },
      { p: 'Management drafts the meeting papers: the notice, the list of items, details of directors and pay, and the voting form. In the United States the main document is called the **proxy statement**. Managers also present the results, answer questions and ask holders for their votes, sometimes with a hired firm, a **proxy solicitor**, that finds and contacts them.' },
      { p: 'Managers are not neutral. They propose items that affect their own pay and jobs, and they know more than the owners do. That is why disclosure rules say what the papers must contain, and why the final word on the papers belongs to the board.' },
      { h3: 'What the board does' },
      { list: [
        '**Sets the agenda and the dates**, within the law, and decides whether shareholder proposals meet the conditions to be included.',
        '**Nominates directors** for election, usually through a nominating committee of independent directors.',
        '**Recommends** a vote for or against every item and explains why. The recommendation is advice, not an instruction.',
        '**Listens.** Directors meet large holders before the vote, and are expected to respond if many vote against, even when the item passes.'
      ] },
      { p: 'The board owes its duty to the company and its shareholders, not to the managers. When the two sides disagree, for example over a takeover offer that would cost managers their jobs, the board’s recommendation is a test of its independence.' },
      { h3: 'When the vote is contested' },
      { p: 'Usually the board’s candidates are the only ones. In a **proxy contest**, a dissatisfied investor puts forward rival candidates or asks holders to vote against the board, and both sides campaign. The process is the same; the difference is that there is now a real choice, and advisers and large holders decide the result.' },
      { trap: 'Management and the board recommend; shareholders decide. An answer saying that the board "approves" the election of directors is wrong. And shares that the company has bought back and holds itself, called treasury shares, carry no votes.' },
      { key: 'Management prepares the vote, the board sets the agenda and recommends, and shareholders decide; some results bind the company and others are only advice.' }
    ] },

    { id: 'investor-side', h: 'The investor’s side: asset owners, asset managers and proxy advisers', q: 'Whose finger is really on the button when a pension fund votes?',
      link: 'The issuer has prepared its questions. On the other side, the person whose money is at stake is rarely the one who ticks the box, so follow the vote from the owner to the ballot.',
      los: [1], blocks: [
      { h3: 'A chain between you and the ballot' },
      { p: 'If you save in a pension, you own part of hundreds of companies and have probably never voted at one. Between you and the ballot stands a chain of people. Each link can add skill, delay or a different opinion.' },
      { fig: { type: 'flow', title: 'From the saver to the ballot', steps: [['Asset owner', 'A pension fund, insurer, endowment or person'], ['Asset manager', 'Invests the money and usually votes'], ['Custodian', 'Holds the shares and passes on votes'], ['Company’s vote counter', 'Checks holdings and adds up']], note: 'Proxy advisers feed research to the first two links. They are not part of the chain of ownership.' } },
      { p: 'The company’s share register often shows only the name of a custodian or central depository. The legal name on the register is the **registered holder** (or nominee). The person who enjoys the money and is entitled to direct the vote is the **beneficial owner**. When a broker holds shares in its own name for clients, Americans say the shares are held in **street name**.' },
      { h3: 'Asset owners' },
      { p: '**Asset owners** are the ones whose money it is: pension funds, insurers, sovereign wealth funds, endowments, foundations and individuals. The vote is theirs to begin with. They have three choices, and many use a mix.' },
      { list: [
        '**Delegate.** Let each asset manager vote by the manager’s own policy.',
        '**Direct.** Keep the vote, or tell managers how to use it on some or all items. This works best when the shares sit in the owner’s own separate account.',
        '**Oversee.** Delegate, but set expectations in the contract, read the voting reports and raise questions.'
      ] },
      { worked: { title: 'Worked example: when a fund’s managers cancel each other out', setup: 'A pension fund owns 2.5 million shares of a company through three managers, holding 1.2, 0.8 and 0.5 million. On a merger the first votes for and the other two vote against.',
        steps: [
          'For: `1.2` million',
          'Against: `0.8 + 0.5 = 1.3` million',
          'Net effect: `1.3 − 1.2 = **0.1**` million votes against',
          'As a share of its holding: `0.1 ÷ 2.5 = **4%**`'
        ],
        answer: 'The fund owns 2.5 million votes and has the influence of 0.1 million. If it had a single policy, or voted itself, all 2.5 million would point one way.' } },
      { h3: 'Asset managers' },
      { p: '**Asset managers** run money for others: mutual funds, index funds and separate accounts. They usually hold the voting power, and they have a **fiduciary duty**, a legal duty to act in the client’s best interest, when they use it. A big one votes at thousands of meetings a year, so it writes a voting policy, and a **stewardship** team applies it and talks to companies.' },
      { p: 'Index funds make this more important. An active manager who dislikes a board can sell. A fund that tracks an index has to hold the shares as long as they are in the index, so voting and talking are its main tools. Because a few very large managers hold a big slice of many companies, some now offer **pass-through voting**, which lets fund investors choose the policy applied to their part.' },
      { p: 'Managers can have conflicts too. Suppose a manager also runs the pension plan of the company whose pay report is up for a vote. A vote against may annoy a client. Sensible controls are a published policy, a separation between sales and voting staff, and disclosure of votes.' },
      { h3: 'Proxy advisers' },
      { def: ['Proxy adviser', 'A firm that studies the items at company meetings, publishes a recommendation for each one, and often supplies the system through which institutions vote. Exam papers may use the spelling "advisor".'] },
      { p: 'Think of a restaurant guide. It does not eat for you, but if you must choose a thousand meals a year, you lean on it. Few funds can read thousands of sets of papers in one spring season, so they buy research. The advice may follow the adviser’s standard policy or one written for the client.' },
      { table: { caption: 'Proxy advisers: what they add and what critics say', head: ['Benefit', 'Concern'], rows: [
        ['Cheap, broad research on many meetings', 'A few firms dominate, so an error can travel far'],
        ['A consistent policy applied to all companies', 'One rule for all may ignore a company’s situation or country'],
        ['Small funds get access to analysis', 'Clients may follow without thinking'],
        ['Independent of the company’s management', 'Conflicts if the same firm also sells advice to companies']
      ] } },
      { p: 'Rules for these firms differ between countries and are changing, as is the way large managers use them. What does not change is the duty: buying advice does not move the responsibility. An asset manager who follows a recommendation still has to be sure that the vote serves its clients.' },
      { trap: 'Proxy advisers do not own shares and do not hold votes. They recommend; the investor decides. A statement that a proxy adviser "votes on behalf of the issuer" is wrong twice.' },
      { key: 'The vote starts with the asset owner and is usually cast by the asset manager, who must act in the client’s interest; proxy advisers inform both but own nothing and decide nothing.' }
    ] },

    { id: 'voting-calendar', h: 'The voting process, date by date', q: 'What has to happen, and when, for your vote to count?',
      link: 'You have met everyone on both sides. Now put them on a calendar and follow one vote at Tarvik’s annual meeting from the first notice to the published result.',
      los: [1], blocks: [
      { h3: 'Six weeks in one picture' },
      { p: 'Almost every vote arrives by proxy, before the meeting. So the real work happens in the weeks leading up to it, and each stage has a deadline. Here is the whole path in an invented calendar.' },
      { fig: { type: 'flow', title: 'Tarvik’s annual meeting: the key dates', steps: [['2 April: meeting announced', 'The board gives the agenda and all the dates'], ['9 April: record date', 'Holders on the register this day may vote'], ['14 April: papers sent', 'Notice, items, recommendations, voting form'], ['28 April: advice published', 'Proxy advisers issue their recommendations'], ['8 May: custodian’s cut-off', 'Last day for clients to send instructions'], ['12 May: company’s cut-off', 'Last day for proxies to reach the company'], ['14 May: meeting', 'Questions, voting, first results'], ['18 May: results published', 'Votes for and against on each item']], note: 'Dates and gaps differ by country. The order is what to learn.' } },
      { def: ['Record date (for voting)', 'The day on which the company takes a picture of its share register. Whoever is on the register that day can vote, even if they sell before the meeting.'] },
      { p: 'Why have one? Shares change hands every second, and the company has to know whom to invite and how many votes each person has. In between, investors read the papers, advisers publish, and large holders talk to the board. If opposition is strong, a board may improve an item or withdraw it before the meeting.' },
      { h3: 'Who gets the vote when shares are sold?' },
      { worked: { title: 'Worked example: buying close to the record date', setup: 'Ravi sells 2,000 Tarvik shares to Lena on 8 April. Norvania settles at T+2 and all these days are working days. The record date is 9 April.',
        steps: [
          'Trade date: 8 April',
          'Settlement date: two working days later, 10 April',
          'On 9 April the register still shows Ravi, so Ravi has the 2,000 votes',
          'By the meeting on 14 May Lena owns the shares and has no vote on them',
          'Had the market settled at T+1, Lena would have been on the register on 9 April and the votes would be hers'
        ],
        answer: 'Ravi can vote on the future of a company he has left. To vote, a buyer must settle by the record date, which means trading at least one settlement period before it.' } },
      { p: 'Dividends have their own record date, linked to the **ex-dividend date**, the first day on which a buyer does not receive the coming dividend. It is a separate picture of the register for a separate purpose. The two may fall weeks apart.' },
      { h3: 'Lent shares do not vote for the lender' },
      { p: 'Large funds earn extra income by lending shares, mostly to **short sellers**, who borrow shares to sell them. In a share loan, legal ownership moves to the borrower or to whoever bought the shares from the borrower, and the vote goes with it. A lender who wants to vote must **recall** the shares in time to have them back on the record date.' },
      { worked: { title: 'Worked example: a fund with shares on loan', setup: 'A fund owns 6 million Tarvik Class B shares and has lent out 2 million of them.',
        steps: [
          'Votes on the record date if nothing is recalled: `6 − 2 = **4**` million',
          'Votes given up: `2 ÷ 6 = 33.3%` of its holding',
          'To vote all 6 million, it recalls the 2 million so that they are returned by 9 April'
        ],
        answer: 'The fund weighs a little lending income against a third of its voice. On a routine item it may leave the shares on loan. On a contested merger it will normally recall them.' } },
      { p: 'The reverse can be abused. Someone may borrow shares just before the record date, vote, and hand them back, with votes and almost no money at risk. This is known as **empty voting**.' },
      { h3: 'Voting across borders' },
      { list: [
        '**A longer chain.** Local custodian, global custodian, manager: each needs time, so a foreign holder’s cut-off can come many days before a local’s.',
        '**Share blocking.** Some markets have barred holders who vote from selling until the meeting is over. Many investors then chose not to vote. It has become rarer as countries moved to record dates.',
        '**Extra paperwork.** A power of attorney, a named representative, or papers only in the local language.',
        '**Receipts.** The depositary bank collects instructions, so its cut-off comes earlier still. Some agreements let the bank hand uninstructed votes to the company’s nominee, which in effect supports management.'
      ] },
      { p: 'Each Tarvik receipt stands for four Class B shares, so Maya’s 250 receipts carry `250 × 4 = 1,000` votes, provided the receipts are sponsored and her instructions reach the depositary bank in time.' },
      { trap: 'The date that decides who may vote is the **record date**, not the meeting date and not the day the papers arrive. If a question gives a trade date and a settlement period, work out the settlement date first.' },
      { key: 'You vote if you are on the register, settled and not on loan, on the record date; then your instructions must beat every cut-off along the chain.' }
    ] },

    { id: 'counting-votes', h: 'Counting the votes and reading the result', q: 'When does "yes" win, and what does a win really tell you?',
      link: 'The votes have reached the company in time. The last step is to add them up, and here the share classes from the start of the chapter come back with full force.',
      los: [1, 0], blocks: [
      { h3: 'Three things to check before you count' },
      { list: [
        '**Quorum.** The minimum turnout for a meeting to be valid. Without it no decision counts.',
        '**Threshold.** The share of votes needed: more than half for an ordinary matter, a larger part such as two thirds or three quarters for a major one.',
        '**Base.** The number the threshold is applied to: votes cast for and against, votes present including abstentions, or all votes in issue. It makes a real difference.'
      ] },
      { worked: { title: 'Worked example: the same votes, two bases', setup: 'At a one-class company 48 million votes are for, 42 million against and 10 million abstain. The item needs more than 50%.',
        steps: [
          'Base of votes cast for or against: `48 ÷ (48 + 42) = **53.3%**`, so it passes',
          'Base of all votes present: `48 ÷ (48 + 42 + 10) = **48.0%**`, so it fails'
        ],
        answer: 'Where abstentions are in the base they work like votes against. Always check the base before the threshold.' } },
      { h3: 'Tarvik votes on pay' },
      { p: 'The family backs the board’s pay report. Of the 255 million votes held by the public, only 60% are cast. That turnout is not unusual for smaller holders.' },
      { worked: { title: 'Worked example: passing with most outsiders against', setup: 'The family votes its 315 million votes in favour. Of the public votes cast, 40% are for and 60% against.',
        steps: [
          'Public votes cast: `60% × 255 = 153` million',
          'Public votes for: `40% × 153 = 61.2` million; against: `60% × 153 = 91.8` million',
          'Total for: `315 + 61.2 = 376.2` million',
          'Total cast: `315 + 153 = 468` million',
          'Headline result: `376.2 ÷ 468 = **80.4%**` in favour',
          'Without the family: `61.2 ÷ 153 = **40.0%**` in favour'
        ],
        answer: 'The press release says 80.4% support. The outside owners, who hold 85% of the money, rejected it by three to two. With a controlling holder, always take that holder out and count again.' } },
      { fig: { type: 'bars', title: 'One vote, two stories: support for Tarvik’s pay report', unit: '%', dp: 1, items: [['All votes cast', 80.4, 'headline'], ['Outside holders only', 40.0, 'family removed']] } },
      { h3: 'Low turnout makes a controller stronger' },
      { p: 'Suppose instead the item is a change to the constitution, which needs two thirds (66.7%) of votes cast. The family holds only 55.3% of all votes. But if the public casts 153 million, the family alone is `315 ÷ 468 = 67.3%` of the votes cast. It wins even if every single public vote is against. Had all the public voted, 55.3% would not have been enough.' },
      { p: 'This is why turnout matters, and why some laws and exchanges ask for a separate vote: a **majority of the minority**, which counts only holders who are independent of the controller, or a **class vote**, in which a class whose own rights would change must approve by itself.' },
      { eg: 'The analyst’s habit is simple. Read the headline, remove the insiders, look at turnout, and compare with last year. Falling support among outsiders is an early warning, even when every item passes.' },
      { trap: 'An advisory vote that fails changes nothing by law, and a binding vote that passes at 50.1% is fully valid. Do not confuse "poor support" with "defeated".' },
      { key: 'Check quorum, threshold and base; then remove the controlling holder, because a headline majority can hide a defeat among outside owners.' }
    ] },

    { id: 'electing-directors', h: 'Electing directors: statutory and cumulative voting', q: 'Can a minority ever win a seat on the board?',
      link: 'So far each item was a yes or no. Electing a board fills several seats at once, and the way votes may be spread over those seats decides whether a minority gets a voice.',
      los: [1, 0], blocks: [
      { h3: 'Same votes, different freedom' },
      { p: 'Picture children voting for four prizes with four stickers each. In one version they must put at most one sticker on each prize. In the other they may put all four on their favourite. The second version lets a small keen group win something.' },
      { def: ['Statutory (straight) voting', 'Each share carries one vote for each seat, and a holder can give any one candidate at most one vote per share. The majority can win every seat.'] },
      { def: ['Cumulative voting', 'A holder’s total votes, shares times seats, can be spread in any way, including all on one candidate. It gives minority holders a chance of a seat.'] },
      { p: 'Which method applies depends on the law and on the company’s constitution. The governance chapter proves the formula below step by step; here we use it and see how it can go wrong.' },
      { h3: 'A small election' },
      { worked: { title: 'Worked example: four seats at Dunmere Paper', setup: 'Dunmere (invented) has 1,000 shares, one vote each, and elects 4 directors. A minority group has 260 shares, the majority 740. Everybody votes.',
        steps: [
          'Statutory: the group can give a candidate at most 260 votes. The majority gives each of its four candidates 740. The group wins **0** seats',
          'Cumulative, group’s total votes: `260 × 4 = **1,040**`',
          'Cumulative, majority’s total votes: `740 × 4 = **2,960**`',
          'The majority spreads over four candidates: `2,960 ÷ 4 = 740` each',
          'The group puts all 1,040 on one candidate, who beats 740 and wins **1** seat',
          'If the group splits over two candidates, each gets `1,040 ÷ 2 = 520`, less than 740, and it wins nothing'
        ],
        answer: 'Cumulative voting gives the minority a chance, not a gift. Concentrated, 26% of the shares win a seat. Split, they win none.' } },
      { h3: 'How many shares make a seat certain?' },
      { formula: 'Shares needed = (S × D) ÷ (N + 1) + 1', name: 'Shares that guarantee seats under cumulative voting', vars: [['S', 'shares voted'], ['D', 'directors you want to elect'], ['N', 'seats being filled']], where: 'Drop any fraction before you add the final 1.' },
      { worked: { title: 'Worked example: one seat and two seats at Dunmere', setup: '`S = 1,000` shares and `N = 4` seats.',
        steps: [
          'One seat: `(1,000 × 1) ÷ 5 + 1 = 200 + 1 = **201**` shares',
          'Two seats: `(1,000 × 2) ÷ 5 + 1 = 400 + 1 = **401**` shares'
        ],
        answer: 'The group’s 260 shares are more than 201 and fewer than 401. It is sure of one seat and cannot be sure of two.' } },
      { p: 'Notice what `N` does. With 9 seats, one seat needs just over a tenth of the votes. With 2 seats it needs just over a third. More seats filled at once helps a minority; fewer seats, or electing only some directors each year, hurts it.' },
      { h3: 'Majority or plurality?' },
      { p: 'A second rule sets the bar for each candidate. Under **plurality voting**, those with the most votes win, however few. Under **majority voting**, each needs more votes for than against. If there are as many candidates as seats, plurality means that one single vote is enough.' },
      { worked: { title: 'Worked example: an unpopular director', setup: 'A director stands unopposed. Holders cast 30 million votes for and 60 million against or withheld.',
        steps: [
          'Support: `30 ÷ (30 + 60) = **33.3%**`',
          'Plurality rule: nobody else has more votes, so the director is elected',
          'Majority rule: 33.3% is not above 50%, so the director fails'
        ],
        answer: 'The same ballot elects the director under one rule and rejects the director under the other. Under majority voting a sitting director who fails is usually expected to offer to resign.' } },
      { trap: 'Statutory and cumulative voting give each holder the **same number** of votes. Only the freedom to concentrate them differs. And do not confuse cumulative **voting** with cumulative **preference shares**, whose unpaid dividends add up.' },
      { key: 'Statutory voting lets the majority take every seat; cumulative voting lets a minority concentrate and be sure of a seat with just over `S ÷ (N + 1)` shares.' }
    ] },

    { id: 'four-routes', h: 'Putting it together: one company, four ways in', q: 'Given all this, which way of owning Tarvik suits which investor?',
      link: 'You can now read a class, place it in a country, hold it from abroad and use its vote. This last section lays the pieces next to each other for one company.',
      los: [0, 1], blocks: [
      { h3: 'Same business, different packages' },
      { p: 'Everyone in the table owns part of the same ferry builder. The business risk is the same for all, and so is the exposure to the crown. What differs is the vote, the trouble and the cost.' },
      { table: { caption: 'Four ways to own Tarvik Marine', head: ['Route', 'Votes', 'Quoted in', 'Main advantage', 'Main drawback'], rows: [
        ['Class A share', 'Ten a share', 'Not listed', 'Control', 'Family only; hard to sell'],
        ['Class B share, bought in Norvania', 'One a share', 'Crowns', 'Full rights as a direct holder', 'Local costs, tax forms, custody'],
        ['Sponsored receipt', 'Four a receipt, through the bank', 'Dollars', 'Easy to trade and hold', 'Bank fee; earlier voting cut-off'],
        ['Unsponsored receipt', 'Kept by the depositary bank', 'Dollars', 'Access without the company’s help', 'No vote; less information']
      ] } },
      { h3: 'Matching route and investor' },
      { list: [
        '**Maya, a private investor.** Wants simple exposure and does not mind a small fee: the sponsored receipt.',
        '**A large pension fund.** Has a global custodian, reclaims tax in many countries and wants to vote directly: the Class B share.',
        '**An activist investor.** Hopes to change the board. The 55.3% held by the family makes a vote almost impossible to win, so none of the routes helps. Its only tools are persuasion and publicity.'
      ] },
      { h3: 'A checklist for any share' },
      { fig: { type: 'flow', title: 'Six questions to ask of any share', steps: [['Class', 'How many votes and what dividend?'], ['Control', 'Who holds the votes, against how much money?'], ['Jurisdiction', 'Which law sets the rights, and is it enforced?'], ['Form', 'Real share, receipt or fund? Sponsored?'], ['Leakage', 'What do tax, fees and currency take?'], ['Voice', 'Who casts the vote, and by what date?']], note: 'The order follows the chapter.' } },
      { trap: 'Questions often change just one word: sponsored to unsponsored, Level II to Level III, economic to voting, record date to meeting date. Underline that word first.' },
      { key: 'The company is one thing and the share you hold is another: class, country, form and dates decide how much of its money and its vote actually reaches you.' }
    ] }
  ],
  recap: [
    'A share bundles economic rights (dividends, residual value, price gains) with voting rights; law, listing rules and the company’s constitution set both.',
    'With unequal classes, measure two stakes: money by shares, control by votes. Tarvik’s family has 15.0% of the money and 55.3% of the votes.',
    'New one-vote shares slowly dilute control; new non-voting shares do not. Sunset provisions end high-vote classes.',
    'Classes also differ in dividends, tag-along protection and liquidity, and the price gap between them reflects the whole package.',
    'Incorporation sets shareholder rights, listing sets disclosure and trading rules, operations set business risk, and enforcement decides what rights are worth.',
    'Direct investing gives the real share with local currency, costs and paperwork; a depositary receipt puts that share into a local security.',
    'Sponsored receipts pass on voting rights; with unsponsored ones the depositary bank keeps the vote.',
    'ADR Levels I and II raise no new money; Level III does so publicly and Rule 144A privately. GDRs trade outside the home country and the United States.',
    'A global registered share is the real share trading in several currencies; a basket of listed depositary receipts is a fund.',
    'Withholding tax is taken before a foreign dividend reaches you; treaties and home credits reduce double taxation.',
    'Home-currency return is the local growth factor times the currency’s growth factor, less 1, and holding a dollar receipt does not change that.',
    'Management prepares a vote, the board sets the agenda and recommends, asset owners hold the vote, asset managers usually cast it, and proxy advisers only advise.',
    'The record date decides who may vote; unsettled and lent shares do not vote for their economic owner.',
    'Read results without the controlling holder, and remember that cumulative voting helps minorities while statutory voting favours the majority.'
  ],
  formulas: [
    ['Voting stake', 'Voting stake = (Shares held × Votes per share) ÷ Total votes'],
    ['Economic stake', 'Economic stake = Shares held ÷ Total shares'],
    ['Voting premium', 'Voting premium = P_V ÷ P_L − 1'],
    ['Parity price of a depositary receipt', 'DR parity price = Ratio × P_local ÷ S'],
    ['Dividend after withholding tax', 'Net dividend = Gross dividend × (1 − t_w)'],
    ['Return in home currency', '1 + R_home = (1 + R_local) × (1 + R_fx)'],
    ['Shares that guarantee seats under cumulative voting', 'Shares needed = (S × D) ÷ (N + 1) + 1']
  ],
  glossary: [
    ['Economic rights', 'The money side of a share: dividends, a claim on what is left at winding up, and price gains or losses'],
    ['Voting rights', 'The right to vote on directors, auditors and major company decisions'],
    ['Dual-class structure', 'Two classes of common share with different votes per share'],
    ['Wedge', 'The gap between a holder’s voting stake and economic stake'],
    ['Sunset provision', 'A rule that turns high-vote shares into one-vote shares on a date or event'],
    ['Tag-along right', 'A right for low-vote holders to receive the same or a similar takeover price as the controlling class'],
    ['Voting premium', 'The percentage by which the better-voting class costs more than the other'],
    ['Pre-emptive right', 'The right of existing holders to buy new shares in proportion before others'],
    ['Mandatory bid rule', 'A rule that a holder who passes a set level of votes must offer to buy everyone’s shares'],
    ['Depositary receipt', 'A locally traded security that represents foreign shares held by a custodian for a depositary bank'],
    ['Sponsored receipt', 'A receipt issued with the company’s agreement, with voting rights passed on to the holder'],
    ['Unsponsored receipt', 'A receipt issued without the company’s involvement, where the depositary bank keeps the vote'],
    ['Global registered share', 'An ordinary share traded on several exchanges in different currencies'],
    ['Withholding tax', 'Tax on a dividend taken by the company’s country before payment'],
    ['Settlement date', 'The day on which shares and cash change hands and the buyer becomes the owner on record'],
    ['Proxy', 'Authority given to another person to vote your shares, or the person who holds it'],
    ['Record date', 'The day on which the share register is read to decide who may vote'],
    ['Beneficial owner', 'The person who enjoys the money from a share and directs its vote, whoever is named on the register'],
    ['Proxy adviser', 'A firm that researches meeting items and recommends how to vote'],
    ['Stewardship', 'Voting and talking to companies as a responsible long-term holder on behalf of clients'],
    ['Quorum', 'The minimum turnout that makes a meeting valid'],
    ['Statutory voting', 'One vote per share for each seat, with no piling up'],
    ['Cumulative voting', 'All votes for all seats may be placed on one candidate or spread at will']
  ],
  checks: [
    ['(30+15)/300*100', '15.0%'], ['(300+15)/(300+270)*100', '55.3%'], ['315/570*100-15', '40.3'], ['315*2-570', '60'],
    ['45/360*100', '12.5%'], ['45/400*100', '11.25%'], ['315/620*100', '50.8'], ['315/670*100', '47'], ['315/720*100', '43.8'], ['315/770*100', '40.9'],
    ['45/350*100', '12.9'], ['45/450*100', '10'], ['45/500*100', '9'],
    ['80+40*1.1', '124'], ['62/(80+40*1.1)', '0.50'], ['1.1*62/124', '0.55'], ['(12/11.1-1)*100', '8.1%'], ['.5/12*100', '4.2%'], ['.55/11.1*100', '5.0%'],
    ['1/1.1', '0.91'], ['.49*200-92', '6'], ['.49*200', '98'],
    ['1000*60/8', '7,500'], ['.005*7500', '37.50'], ['.004*7500', '30.00'], ['.003*7500', '22.50'], ['.012*7500', '90.00'], ['90/7500*100', '1.20%'],
    ['4*60/8', '30.00'], ['30.9-(4*60/8+.3)', '0.60'], ['1000/4*30', '7,500'],
    ['1000*2.4', '2,400'], ['.15*2400', '360'], ['.2*2400', '480'], ['.2*2400-.15*2400', '120'], ['.25*2400', '600'], ['.25*2400+120', '720'], ['720/2400*100', '30%'], ['(.25-.15)*2400', '240'],
    ['(66+2.4)/60*100-100', '14.0%'], ['(8/8.4-1)*100', '−4.76%'], ['8/8.4', '0.952381'], ['68.4/60*8/8.4', '1.085714'], ['(68.4/8.4/(60/8)-1)*100', '8.57%'],
    ['4*66/8.4', '31.43'], ['4*2.4/8.4', '1.14'], ['4*68.4/8.4', '32.57'], ['2.4*.85', '2.04'], ['(68.04/60-1)*100', '13.4%'], ['(68.04/8.4/(60/8)-1)*100', '8.0%'],
    ['(8/7.5-1)*100', '6.67%'], ['(68.4/7.5/(60/8)-1)*100', '21.6%'], ['(8.4/8-1)*100', '5.0%'], ['14-4.76', '9.24%'],
    ['.8+.5-1.2', '0.1'], ['(.8+.5-1.2)/2.5*100', '4%'], ['2/6*100', '33.3%'], ['250*4', '1,000'],
    ['48/90*100', '53.3%'], ['48/100*100', '48.0%'], ['.6*255', '153'], ['.4*.6*255', '61.2'], ['.6*.6*255', '91.8'], ['315+61.2', '376.2'], ['315+153', '468'],
    ['(315+.4*.6*255)/(315+.6*255)*100', '80.4%'], ['315/(315+.6*255)*100', '67.3%'], ['255/300*100', '85%'],
    ['260*4', '1,040'], ['740*4', '2,960'], ['260*4/2', '520'], ['Math.floor(1000/5)+1', '201'], ['Math.floor(2000/5)+1', '401'], ['30/90*100', '33.3%']
  ]
});
