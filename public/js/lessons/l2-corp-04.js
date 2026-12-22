/* Level II Corporate Finance, Learning Module 4: Corporate Restructuring.
   Original teaching text written for this site. */
LESSON('r2-corp-04', {
  minutes: 130,
  why: 'Companies buy, sell, split and reshape themselves all the time, and each announcement sends an analyst back to the model. This chapter gives you a repeatable way to handle any of them: work out what is happening and why, decide whether it matters, value the business involved, then rebuild earnings, debt and the cost of capital as if the deal were done. One invented company, Calder Group, goes through every kind of action, so you can compare the results side by side.',
  before: ['r2-fsa-01', 'r2-corp-03', 'r1-corp-06'],
  outcomes: [
    'Explain the types of corporate restructuring and the reasons issuers have for pursuing them',
    'Carry out the initial evaluation of a restructuring: what it is, why it is happening, whether it is material and when it takes effect',
    'Value companies involved in restructurings with comparable companies, comparable transactions, premium paid analysis and discounted cash flow, and interpret the results together',
    'Show how a restructuring changes an issuer’s earnings per share, net debt to EBITDA ratio and weighted average cost of capital',
    'Evaluate investment actions: equity investments, joint ventures and acquisitions',
    'Evaluate divestment actions: sales and spin offs',
    'Evaluate cost restructurings and balance sheet restructurings, including reorganisations and leveraged buyouts'
  ],
  sections: [
    { id: 'why-restructure', h: 'Why companies change shape: the life cycle view', los: [0], blocks: [
      { p: 'A company is a collection of businesses, assets and financing that suited it at one moment. Markets move on, and the collection stops fitting. A **corporate restructuring** is any deliberate, sizeable change to what a company owns, how it runs, or how it is financed. It is different from ordinary investment, such as replacing machines or opening one more shop.' },
      { eg: 'Think of a family house. When children arrive you buy an extension. When they leave you let out a floor or sell it. When money is tight you cut the bills or remortgage. The house is reshaped to suit the stage of life, and so is a company.' },
      { p: 'Restructurings fall into three groups. **Investment actions** make the company larger. **Divestment actions** make it smaller. **Restructuring actions** in the narrow sense leave its size roughly alone but change its costs or its financing.' },
      { table: { caption: 'The three groups of action', head: ['Group', 'Actions', 'What changes'], rows: [
        ['Investment', 'Equity investment, joint venture, acquisition', 'Assets and activities are added'],
        ['Divestment', 'Sale, spin off', 'Assets and activities leave'],
        ['Restructuring', 'Cost restructuring, balance sheet restructuring, reorganisation', 'Costs, assets or claims on the company change']
      ] } },
      { h3: 'Life cycle stage and the likely action' },
      { p: 'The stage a company has reached is the best first clue to what it will do next. It drives revenue growth, profit margins, cash generation and business risk, and those four things decide whether a company needs cash, has too much, or needs repair.' },
      { table: { caption: 'What usually happens at each stage', head: ['Stage', 'Growth, cash and risk', 'Typical actions'], rows: [
        ['Start-up', 'Little revenue, cash burned, very high risk', 'Raises equity; may sell a stake to a larger partner'],
        ['Growth', 'Fast revenue growth, cash flow around zero, high risk', 'Joint ventures and acquisitions to gain scale, products or markets'],
        ['Maturity', 'Growth close to the economy’s, strong cash flow, lower risk', 'Acquisitions to find growth; debt-funded payouts; sale or spin off of units that no longer fit'],
        ['Decline', 'Falling revenue, shrinking cash flow, rising risk', 'Cost cuts, divestments, reorganisation, or sale of the whole company']
      ] } },
      { p: 'The stages are a guide, not a law. A mature company can return to growth with one good acquisition, and a growth company can be forced into cost cuts by a failed product. The useful habit is to ask whether the action announced fits the stage. A declining company that makes a large, debt-funded acquisition deserves much harder questions than a mature one selling a unit that has been neglected.' },
      { trap: 'The word “restructuring” has a wide and a narrow meaning. In the wide sense it covers all three groups. In the narrow sense it means only changes to costs, the balance sheet or creditors’ claims. Read the vignette to see which is meant.' },
      { key: 'Restructuring changes what a company owns, how it runs or how it is financed, and the life cycle stage usually tells you which of the three to expect.' }
    ] },

    { id: 'investment-actions', h: 'Investment actions: equity investment, joint venture, acquisition', los: [0, 4], blocks: [
      { p: 'The three investment actions differ mainly in **how much control** the investor gets, and so in how much money it commits, how much it can change, and how the result appears in its accounts. Move up the scale and you get more influence, more risk and more work.' },
      { def: ['Equity investment', 'Buying a stake in another company that is large enough to matter, usually to have a say, but without taking control. Stakes of roughly 20% to 50% normally bring significant influence.'] },
      { p: 'An **equity investment** often comes with a commercial agreement: a supply contract, shared research, or a seat on the board. It costs less than buying the whole company, it can be reversed by selling the shares, and it can be a first step towards a full bid. The weakness is that the investor cannot order anything to happen. Other owners still vote, and the cash flows belong to the investee until it pays a dividend.' },
      { def: ['Joint venture', 'A separate business that two or more companies set up and control together. Each contributes assets, cash or know-how, and the main decisions need the agreement of all of them.'] },
      { p: 'A **joint venture** shares cost and risk, and lets each partner bring what the other lacks, such as local knowledge on one side and technology on the other. In some countries it has been the only permitted route in for foreign companies. The weakness is shared control: partners can fall out over strategy, extra funding or when to leave.' },
      { def: ['Acquisition', 'Buying control of another company or business, usually all of it. The buyer is the acquirer and the company bought is the target.'] },
      { p: 'An **acquisition** gives full control, so the buyer can merge operations, cut duplicated costs and direct the cash. It also takes on every problem, needs the most capital, and normally requires a price above the market price, called the takeover premium. A merger of equals is economically the same thing: two businesses become one under common control.' },
      { table: { caption: 'The three investment actions compared', head: ['Feature', 'Equity investment', 'Joint venture', 'Acquisition'], rows: [
        ['Control', 'Influence only', 'Shared', 'Full'],
        ['Capital needed', 'Lowest to moderate', 'Moderate, shared', 'Highest'],
        ['Usual accounting', 'Equity method', 'Equity method', 'Full consolidation'],
        ['Effect on investor’s EBITDA', 'None', 'None, or a loss of any unit contributed', 'Adds all of the target’s EBITDA'],
        ['Main risk', 'Cannot direct the investee', 'Disagreement between partners', 'Overpaying and poor integration']
      ] } },
      { p: 'The accounting is taught in the Intercorporate Investments chapter. In one line: under the **equity method** the investor shows a single line of profit, its share of the investee’s net income, and a single line of assets. Under **consolidation** it adds in all of the target’s revenue, costs, assets and debt. That difference drives the ratios later in this chapter.' },
      { tip: 'If the vignette says the buyer wants to cut duplicated costs or integrate factories, it needs control, so an acquisition fits. If it says share the risk of a new market, think joint venture. If it says secure supply or keep an option to buy later, think equity investment.' },
      { key: 'Equity investment, joint venture and acquisition are three steps up in control, capital and risk; only an acquisition brings the other company’s EBITDA into the accounts.' }
    ] },

    { id: 'divestment-actions', h: 'Divestment actions: sale and spin off', los: [0, 5], blocks: [
      { p: 'A company can remove a business in two main ways. It can sell it to someone else for money, or it can hand it to its own shareholders. In both cases the parent stops controlling it. The difference is who owns it next, and whether any cash arrives.' },
      { def: ['Sale (divestiture)', 'The company sells a business, subsidiary or group of assets to a buyer, usually for cash. The parent receives the proceeds and gives up control completely.'] },
      { p: 'In a **sale** the story ends for the parent’s shareholders once the money arrives. They have swapped a business for cash, and what matters next is the price, the tax and what the parent does with the proceeds. In a **spin off** they keep the business, only in a separate wrapper.' },
      { def: ['Spin off', 'The company places a business in a new, separate company and distributes that company’s shares to its existing shareholders, in proportion to their holdings. The parent’s investors end up owning two listed companies.'] },
      { eg: 'You own a café with a bakery at the back. Selling the bakery to a rival puts cash in the till. A spin off is like dividing the ownership papers in two, so that each of the café’s owners now also owns the same share of a separate bakery. No money came in, but the bakery now has its own manager and its own accounts.' },
      { table: { caption: 'Sale against spin off', head: ['Question', 'Sale', 'Spin off'], rows: [
        ['Who owns the unit afterwards?', 'The buyer', 'The parent’s existing shareholders'],
        ['Does the parent receive a price?', 'Yes', 'No, although the new company may borrow and pay the parent a dividend first'],
        ['Tax', 'Gain on sale is usually taxable', 'Often tax-free if conditions are met'],
        ['Buyer needed?', 'Yes', 'No'],
        ['Speed and work', 'Often quicker, but depends on finding a buyer', 'Often slower: a new listed company must be built']
      ] } },
      { h3: 'Why divest?' },
      { list: [
        '**Focus.** Management time and capital are limited. A unit with different customers, risks or growth can be a distraction, and may do better with managers paid on its results alone.',
        '**Valuation.** Investors may value a group below the sum of its parts, because it is hard to analyse or mixes businesses they would rather own separately. This gap is the conglomerate discount.',
        '**Liquidity.** A sale raises cash quickly. A company with too much debt may have to sell something good, because nobody wants the bad.',
        '**Regulation.** A competition authority may only allow an acquisition if some overlapping units are sold.'
      ] },
      { p: 'The reason affects the price. A seller under pressure for cash, or under a regulator’s deadline, bargains from weakness. A seller who could just as easily keep the unit, or spin it off, does not.' },
      { p: 'You may also meet two relatives. In an **equity carve-out** the parent sells some of a subsidiary’s shares to the public, so cash comes in but control is usually kept at first. In a **split off** shareholders can swap some of their parent shares for shares in the subsidiary, so the parent’s share count falls.' },
      { trap: 'A spin off does not raise a purchase price for the parent. If the question needs cash to repay debt, a sale does the job. A spin off only helps when the new company borrows and pays a dividend up to the parent before it leaves.' },
      { key: 'A sale swaps a business for cash and usually tax; a spin off gives the business to the parent’s own shareholders with no purchase price.' }
    ] },

    { id: 'restructuring-actions', h: 'Restructuring actions: costs, balance sheet, reorganisation and buyouts', los: [0, 6], blocks: [
      { p: 'Restructuring actions work on the business the company already has. Some change the income statement, some change the balance sheet, and the most serious change who has a claim on the company at all.' },
      { def: ['Cost restructuring', 'A programme that lowers the level of operating costs for good, for example by closing sites, cutting layers of management or moving work to a supplier.'] },
      { p: 'Two common forms have their own names. **Outsourcing** passes an activity, such as payroll or call centres, to a specialist supplier. **Offshoring** moves an activity to another country, often for lower wages, whether or not the company still runs it. A company can do either or both.' },
      { def: ['Balance sheet restructuring', 'A change in the mix of assets, or in the mix of debt and equity, that leaves the day-to-day business alone.'] },
      { list: [
        '**Asset side: sale and leaseback.** The company sells a building or a fleet and rents it back at once. It keeps the use of the asset and turns it into cash.',
        '**Financing side: leveraged recapitalisation.** The company borrows a large sum and pays it to shareholders as a special dividend (a dividend recapitalisation) or through a share buyback.',
        '**Financing side: repair.** The company does the reverse, issuing shares or selling assets to pay down debt.'
      ] },
      { def: ['Reorganisation', 'A court-supervised process in which a company that cannot meet its obligations keeps trading while its debts are renegotiated, usually with some debt cut or swapped for equity.'] },
      { p: 'In the United States the best-known route is Chapter 11 of the bankruptcy code; other countries have their own versions. The point of **reorganisation** is that the business is worth more alive than broken up. If it is not, the alternative is **liquidation**, where the assets are sold and the proceeds paid to creditors in order of priority. A company may also agree a plan with its main creditors before going to court, which shortens the process.' },
      { h3: 'Leveraged buyout: several actions in one' },
      { def: ['Leveraged buyout (LBO)', 'The purchase of a company by an investor, usually a private equity fund, financed mostly with debt that the company itself must repay from its own cash flow.'] },
      { p: 'An LBO starts as an acquisition and is at once a balance sheet restructuring, because the target ends up with far more debt. The new owner then normally runs a cost restructuring and may sell units. After several years it sells the company or lists it again. When the existing managers are among the buyers, the deal is called a management buyout.' },
      { h3: 'Opportunity or necessity?' },
      { p: 'Ask which of two moods is behind the programme. An **opportunistic** restructuring improves a business that is already sound but could earn more. A **forced** one is made because returns have fallen below the cost of capital, or because lenders or suppliers are worried. Forced action happens faster, on worse terms, and often in several rounds.' },
      { trap: 'Cost restructuring does not mean “all costs fall this year”. There is nearly always a one-off cost first: severance, site closure, write-downs. The savings follow later.' },
      { key: 'Cost restructuring changes operating expenses, balance sheet restructuring changes assets or financing, reorganisation changes creditors’ claims, and an LBO combines several of these.' }
    ] },

    { id: 'motivations', h: 'Motives: synergies, growth, undervaluation and waves', los: [0, 1], blocks: [
      { p: 'Every announcement comes with a reason. Some reasons can create value and some cannot, so you need to separate them. Start with the reasons that belong to one company, called **bottom-up** motives, and then look at the forces that push many companies to act at once, called **top-down** motives.' },
      { h3: 'Reasons to buy' },
      { def: ['Synergies', 'Extra cash flow that exists only because two businesses are combined. Cost synergies come from spending less; revenue synergies come from selling more.'] },
      { p: '**Cost synergies** come from removing duplicates (two head offices, two sales teams), buying in larger volume, and filling factories. **Revenue synergies** come from selling each company’s products to the other’s customers, or from stronger pricing. Cost synergies are more believable because management controls them. Revenue synergies depend on customers, so analysts normally give them less weight and a later start.' },
      { list: [
        '**Growth.** A mature company may find it quicker to buy growth than to build it, or may need to buy its way into a new country.',
        '**Capabilities and resources.** The target may own technology, licences, skilled staff or raw materials that would take years to develop.',
        '**Undervalued target.** The buyer believes the target’s market price is below its intrinsic value. This can create value for the buyer with no synergy at all, but only if the buyer’s estimate is right and the market’s is wrong.'
      ] },
      { p: 'Be cautious about three weaker motives. **Diversification** for its own sake lets a company do slowly and at a premium what shareholders can do cheaply for themselves. **Managers’ interests** matter too, because larger companies often pay their executives more. And a rise in earnings per share can be produced by arithmetic alone, as a later section shows.' },
      { eg: 'If you and a neighbour each own a lawnmower, sharing one saves real money: that is a cost synergy. Owning both gardens so that rain on one is offset by sun on the other saves nothing. You could simply have visited a park.' },
      { h3: 'Why deals come in waves' },
      { p: 'Counts of deals rise and fall together, and they tend to be **procyclical**: more happen when the economy and share prices are strong. Several top-down forces line up at those times.' },
      { list: [
        '**High share prices.** An acquirer’s own highly valued shares become an attractive way to pay.',
        '**Cheap and easy debt.** Low interest rates and willing lenders make large purchases and buyouts possible.',
        '**Confidence.** Managers and boards are readier to take risks when their forecasts are rising.',
        '**Industry shocks.** New technology, new rules or a fall in demand can change the best size and shape of every company in an industry, so several move within a few years of one another.'
      ] },
      { p: 'Forced actions follow the opposite rhythm. Emergency disposals, reorganisations and deep cost cuts cluster in recessions, when cash flow falls and lenders are strict. An acquisition made late in a boom deserves extra care: the price is high, the debt may have to be refinanced in worse conditions, and competitors are bidding for the same targets.' },
      { fig: { type: 'sides', title: 'What tends to be common at each end of the cycle', left: ['Strong economy, high share prices', ['Acquisitions, often paid in shares', 'Leveraged buyouts and debt-funded payouts', 'Spin offs into a welcoming market']], right: ['Weak economy, tight credit', ['Forced sales of assets', 'Cost restructurings', 'Reorganisations and share issues to repair balance sheets']] } },
      { trap: 'If a question asks which synergy is more certain, choose cost synergies. If it asks whether diversification by itself creates value for shareholders, the usual answer is no, because they can diversify more cheaply on their own.' },
      { key: 'Value can come from synergies, from new capabilities or from a price below intrinsic value; high prices, cheap debt and industry shocks explain why many companies act at the same time.' }
    ] },

    { id: 'initial-evaluation', h: 'The first look: what, why, how big and when', los: [1], blocks: [
      { p: 'Analysts see many announcements and cannot rebuild a model for each one. The **initial evaluation** is a short set of questions that tells you whether to do the detailed work, and what to look for if you do.' },
      { fig: { type: 'flow', title: 'Four questions before opening the spreadsheet', steps: [['What is happening?', 'Type of action, price, how it is paid for'], ['Why?', 'Stated motive, and any other motive'], ['Is it material?', 'Size and fit with strategy'], ['When?', 'Announcement, approvals, closing, full effect']] } },
      { p: '**What.** Name the action precisely. Read the terms: how much is paid, in cash or shares, who takes on the debt, and what must happen first. **Why.** Compare the stated reason with the company’s life cycle stage, its recent results and its past actions. A third “transformation programme” in five years is evidence in itself.' },
      { h3: 'Materiality: size and fit' },
      { p: 'An action is **material** if it could change your view of the company’s value or risk. Test it in two ways. The first is **size**. For acquisitions and disposals, compare the transaction value with the issuer’s enterprise value before the announcement. A common rule of thumb treats anything above about 10% as large. For a cost programme, compare the yearly savings with operating costs or profit.' },
      { formula: 'Relative size = Transaction value ÷ Enterprise value of the issuer before the announcement', name: 'Materiality by size', vars: [['Transaction value', 'enterprise value of what is bought or sold, or the price paid for a stake']], where: 'Above about 10% is usually treated as large. This is a rule of thumb, not a rule.' },
      { p: 'The second test is **fit**. A small deal can matter a great deal if it signals a change of direction. A bank that buys a tiny technology company in line with its plan is routine. A food producer that suddenly buys a chain of hotels, even a small one, tells you something about management’s judgement or about prospects in food.' },
      { h3: 'Meet the running case' },
      { p: 'Our issuer is **Calder Group**, an invented maker of industrial pumps that also runs a laboratory testing business. Its shares trade at $30. All amounts in this chapter are in millions of dollars, except for amounts per share.' },
      { table: { caption: 'Calder Group before any action', head: ['Item', 'Amount', 'How it is found'], rows: [
        ['Shares', '150 million', 'given'],
        ['Market value of equity', '4,500', '`150 × 30`'],
        ['Debt', '1,000', 'given'],
        ['Cash', '200', 'given'],
        ['Net debt', '800', '`1,000 − 200`'],
        ['Enterprise value (EV)', '5,300', '`4,500 + 800`'],
        ['EBITDA', '600', 'given'],
        ['EV ÷ EBITDA', '8.83', '`5,300 ÷ 600`']
      ] } },
      { worked: { title: 'Worked example: are these actions material for Calder?', setup: 'Calder is considering (1) buying all of Tarn Filtration for an enterprise value of 1,230 and (2) buying a stake in Vesper Sensors for 300. Its EV is 5,300.',
        steps: [
          'Tarn: `1,230 ÷ 5,300 = **23.2%**` of EV, well above 10%',
          'Vesper: `300 ÷ 5,300 = **5.7%**` of EV, below 10%'
        ],
        answer: 'Tarn is large and needs a full model. Vesper is small by size, so ask about fit: does it hint at a move from pumps into electronics? If so, it may still deserve attention.' } },
      { h3: 'Timing: when each effect reaches the numbers' },
      { p: 'An action has at least three dates. At **announcement** share prices move but the accounts do not. At **closing** (also called completion) ownership changes and the accounts begin to include or exclude the business. The gap can be weeks for a small sale and a year or more for a large deal that needs shareholder and competition approvals. The third date is when the **full effect** arrives, such as the year synergies reach their target.' },
      { p: 'Do not update forecasts as if the deal were certain or immediate. Until closing, an analyst often keeps the old forecast and shows the deal as a separate scenario. After closing, check which months are included. A target bought on 1 October adds only three months of revenue and EBITDA to a calendar year, while all the debt used to buy it is already on the year-end balance sheet.' },
      { trap: 'Compare transaction value with enterprise value, not with the acquirer’s market capitalisation, when the transaction value itself includes the target’s debt. Mixing the two is a classic wrong answer.' },
      { key: 'Ask what, why, how big and when: above about 10% of enterprise value is large, a break from strategy matters at any size, and nothing reaches the accounts until closing.' }
    ] },

    { id: 'comparable-companies', h: 'Valuing the target 1: comparable company analysis', los: [2], blocks: [
      { p: 'The next four sections value one target, **Tarn Filtration**, in four ways. The point is not to find one perfect number. Each method answers a slightly different question, and the spread of answers tells you how strong the case for a price is.' },
      { table: { caption: 'Tarn Filtration before any bid', head: ['Item', 'Amount', 'Item', 'Amount'], rows: [
        ['Revenue', '800', 'Shares', '45 million'],
        ['EBITDA', '120', 'Share price before the bid', '$18.00'],
        ['Depreciation and amortisation (D&A)', '30', 'Market value of equity', '810'],
        ['EBIT', '90', 'Debt', '200'],
        ['Interest', '12', 'Cash', '50'],
        ['Tax at 25%', '19.5', 'Net debt', '150'],
        ['Net income', '58.5', 'Enterprise value', '960'],
        ['EPS', '$1.30', 'EV ÷ EBITDA', '8.0']
      ] } },
      { p: '**Comparable company analysis** asks what the stock market pays today for similar businesses. You choose listed companies with similar products, size, growth and margins, calculate their multiples, and apply the average to the target’s own figures. The Market-Based Valuation chapter covers choosing and adjusting multiples in depth; here we use them.' },
      { table: { caption: 'Listed companies similar to Tarn', head: ['Company', 'EV ÷ EBITDA', 'EV ÷ Sales', 'P/E'], rows: [
        ['Aldwyn Pure', '8.1', '1.25', '14.2'],
        ['Bexley Flow', '8.9', '1.36', '15.9'],
        ['Corrin Water', '8.2', '1.22', '14.4'],
        ['Dunmore Membranes', '8.8', '1.37', '15.5'],
        ['**Mean**', '**8.50**', '**1.30**', '**15.0**']
      ] } },
      { formula: 'Value per share = (Multiple × EBITDA − Net debt) ÷ Shares', name: 'From an enterprise multiple to a share value', vars: [['Net debt', 'debt minus cash; also subtract preferred shares and non-controlling interests if there are any']], where: 'A P/E multiple is already an equity multiple, so it goes straight to value per share: multiply it by EPS.' },
      { worked: { title: 'Worked example: Tarn from comparable companies', setup: 'Apply the three mean multiples to Tarn, then average the three share values.',
        steps: [
          'EV from EBITDA: `8.5 × 120 = 1,020`. Equity: `1,020 − 150 = 870`. Per share: `870 ÷ 45 = **19.33**`',
          'EV from sales: `1.30 × 800 = 1,040`. Equity: `1,040 − 150 = 890`. Per share: `890 ÷ 45 = **19.78**`',
          'Equity from earnings: `15.0 × 1.30 = **19.50**` per share',
          'Average: `(19.33 + 19.78 + 19.50) ÷ 3 = **19.54**`'
        ],
        answer: 'As a listed company with ordinary minority shareholders, Tarn would be worth about $19.54 a share if it were priced like its peers. The market has it at $18.00, so it trades a little below them.' } },
      { h3: 'What this number leaves out: control' },
      { p: 'Share prices of peers are prices for small stakes. Nobody buying 100 shares of Bexley Flow gets to change its strategy. A buyer of the whole company does, and shareholders will not all sell at the everyday price. So a comparable company value needs a **takeover premium** added before it can be compared with a bid.' },
      { worked: { title: 'Worked example: from trading value to takeover value', setup: 'Recent bids for similar companies paid an average premium of 30%. Turn the $19.54 trading value into an estimated takeover price.',
        steps: [
          'Multiply by one plus the premium: `19.54 × (1 + 0.30) = **25.40**`'
        ],
        answer: 'Peers’ trading multiples plus a normal premium suggest a bid of about $25.40 a share.' } },
      { p: 'The method is quick, uses current market data and needs no long forecast. Its weaknesses are that true peers are rare, that the whole sector may be mispriced on the day, and that it says nothing about synergies or the target’s own plans. The premium must also be estimated separately.' },
      { trap: 'Subtract net debt before dividing by the number of shares when you use an EV multiple. Do not subtract it after a P/E. Swapping these two is one of the most common slips in the whole topic.' },
      { key: 'Comparable companies give a trading value without control, so add an estimated takeover premium before comparing it with a bid.' }
    ] },

    { id: 'comparable-transactions', h: 'Valuing the target 2 and 3: past deals and premiums paid', los: [2], blocks: [
      { h3: 'Comparable transaction analysis' },
      { p: '**Comparable transaction analysis** asks what buyers have paid for control of similar companies. The arithmetic matches the last section, but the multiples come from completed takeovers. The price in each is what the acquirer paid, so a control premium is already inside it.' },
      { table: { caption: 'Recent takeovers of companies similar to Tarn', head: ['Target', 'EV ÷ EBITDA paid', 'EV ÷ Sales paid', 'P/E paid', 'Premium paid'], rows: [
        ['Elmet Filters', '9.9', '1.48', '17.6', '26%'],
        ['Farrow Clean', '10.4', '1.60', '19.0', '31%'],
        ['Garth Systems', '10.2', '1.52', '18.2', '28%'],
        ['Hexley Pure', '11.5', '1.72', '20.4', '35%'],
        ['**Mean**', '**10.50**', '**1.58**', '**18.80**', '**30%**']
      ] } },
      { worked: { title: 'Worked example: Tarn from comparable transactions', setup: 'Apply the mean deal multiples to Tarn’s EBITDA of 120, sales of 800 and EPS of $1.30. Net debt is 150 and there are 45 million shares.',
        steps: [
          'EBITDA: `(10.5 × 120 − 150) ÷ 45 = 1,110 ÷ 45 = **24.67**`',
          'Sales: `(1.58 × 800 − 150) ÷ 45 = 1,114 ÷ 45 = **24.76**`',
          'Earnings: `18.8 × 1.30 = **24.44**`',
          'Average: `(24.67 + 24.76 + 24.44) ÷ 3 = **24.62**`'
        ],
        answer: 'Buyers of similar companies have paid prices that would value Tarn at about $24.62 a share. Nothing is added: the premium is already there.' } },
      { p: 'Compare the two means of EV ÷ EBITDA: 8.5 for trading companies, 10.5 for takeovers. The gap is what control has cost in this industry. The strength of the method is that these prices were really paid. Its weaknesses are that similar deals are few, their details may be private, and old deals reflect old conditions. A multiple from the top of a boom is a poor guide in a slump.' },
      { trap: 'Do not add a takeover premium to a comparable transaction value. That counts the premium twice. Add it to comparable companies only.' },
      { h3: 'Premium paid analysis' },
      { p: '**Premium paid analysis** is the simplest of all. It takes the target’s own share price before the bid and adds the average premium paid in similar deals. It accepts the market’s view of the company and only asks what extra is needed to win control.' },
      { formula: 'PRM = (DP − SP) ÷ SP', name: 'Takeover premium as a percentage', vars: [['PRM', 'takeover premium'], ['DP', 'deal price per share of the target'], ['SP', 'unaffected share price of the target, before news of the bid']], where: 'Turned round to estimate a deal price: `DP = SP × (1 + PRM)`.' },
      { worked: { title: 'Worked example: Tarn from premiums paid', setup: 'Tarn’s price before the bid was $18.00, and the mean premium in the four deals is 30%.',
        steps: [
          'Mean premium: `(26% + 31% + 28% + 35%) ÷ 4 = 30%`',
          'Deal price: `18.00 × (1 + 0.30) = **23.40**`'
        ],
        answer: 'If Tarn’s shareholders were offered the usual premium, the price would be $23.40.' } },
      { h3: 'Use the unaffected price' },
      { p: 'The share price in the formula must be the **unaffected price**: the last price before the market had wind of a bid. Rumours push the price up. If you measure from the inflated price, the premium looks too small.' },
      { worked: { title: 'Worked example: a rumour hides the premium', setup: 'Tarn traded at $18.00. After a newspaper report it rose to $21.00, and the next day a bid came at $24.00.',
        steps: [
          'Wrong, from the price after the rumour: `(24 − 21) ÷ 21 = 14.3%`',
          'Right, from the unaffected price: `(24 − 18) ÷ 18 = **33.3%**`'
        ],
        answer: 'The bid is worth a third more than Tarn’s undisturbed price. Reporting 14.3% would make a full offer look mean.' } },
      { key: 'Transaction multiples and premiums paid already include the cost of control; trading multiples do not, and every premium is measured from the unaffected price.' }
    ] },

    { id: 'dcf-and-range', h: 'Valuing the target 4: discounted cash flow, and all four side by side', los: [2], blocks: [
      { p: 'The three methods so far rest on what other people pay. **Discounted cash flow (DCF)** rests on what the target itself is expected to produce. It is the only one that lets you separate the business as it stands from the improvements a buyer plans. The Free Cash Flow Valuation chapter teaches the model; here is a recap in use.' },
      { formula: 'FCFF = EBIT × (1 − t) + Depreciation and amortisation − Capex − Increase in working capital', tex: '\\text{FCFF} = \\text{EBIT} \\times (1 - t) + \\text{D\\&A} - \\text{Capex} - \\text{Increase in working capital}', name: 'Free cash flow to the firm', vars: [['t', 'tax rate'], ['Capex', 'capital expenditure']], where: 'Discount it at the weighted average cost of capital (WACC). The result is enterprise value, so subtract net debt to reach equity.' },
      { table: { caption: 'Tarn on its own: forecast free cash flow', head: ['Year', '1', '2', '3', '4', '5'], rows: [
        ['EBITDA', '128', '136', '144', '151', '157'],
        ['D&A', '30', '31', '32', '33', '34'],
        ['EBIT', '98', '105', '112', '118', '123'],
        ['EBIT after 25% tax', '73.50', '78.75', '84.00', '88.50', '92.25'],
        ['Plus D&A', '30', '31', '32', '33', '34'],
        ['Less capital expenditure', '36', '37', '38', '39', '40'],
        ['Less increase in working capital', '5', '5', '5', '5', '5'],
        ['**FCFF**', '**62.50**', '**67.75**', '**73.00**', '**77.50**', '**81.25**'],
        ['Present value at 9%', '57.34', '57.02', '56.37', '54.90', '52.81']
      ] } },
      { worked: { title: 'Worked example: Tarn’s standalone DCF value', setup: 'The discount rate suited to Tarn’s risk is 9%. After year 5, free cash flow grows at 2.5% for ever.',
        steps: [
          'Present value of years 1 to 5: add the last row of the table to get `278.44`',
          'Value at the end of year 5 of all later cash flow: `81.25 × 1.025 ÷ (0.09 − 0.025) = 1,281.25`',
          'Present value of that: `1,281.25 ÷ 1.09^5 = 832.72`',
          'Enterprise value, adding the unrounded figures: `278.44 + 832.72 ≈ 1,111.17`',
          'Equity value: `1,111.17 − 150 = 961.17`',
          'Per share: `961.17 ÷ 45 = **21.36**`'
        ],
        answer: 'On its own plans, with no buyer, Tarn is worth about $21.36 a share. That is more than the $18.00 market price, so on this forecast the shares are undervalued.' } },
      { trap: 'Use the discount rate that suits the **target’s** risk, not the acquirer’s own WACC. A safe acquirer does not make a risky target’s cash flows safe.' },
      { h3: 'Adding synergies gives the most the buyer could pay' },
      { p: 'Calder expects cost synergies of 50 a year before tax once the businesses are merged, reaching 40% of that in year 1, 80% in year 2 and all of it from year 3 onwards with no growth. Merging costs 60 before tax in year 1. We value these separately, again at 9%, so that we can see how much of any price depends on them.' },
      { worked: { title: 'Worked example: the present value of the synergies', setup: 'Tax rate 25%, discount rate 9%.',
        steps: [
          'Year 1: savings `50 × 40% × 0.75 = 15`, integration cost `60 × 0.75 = 45`, net `15 − 45 = −30`',
          'Year 2: `50 × 80% × 0.75 = 30`',
          'Year 3 onwards: `50 × 0.75 = 37.5` a year for ever, worth `37.5 ÷ 0.09 = 416.67` at the end of year 2',
          'Present value: `−30 ÷ 1.09 + (30 + 416.67) ÷ 1.09^2 = −27.52 + 375.95 = **348.43**`',
          'Per Tarn share: `348.43 ÷ 45 = 7.74`'
        ],
        answer: 'The synergies are worth 348.43 today. The most Calder should ever pay is the standalone value plus all of them: `(961.17 + 348.43) ÷ 45 = 29.10` a share. At that price all of the benefit goes to Tarn’s shareholders.' } },
      { h3: 'Setting the methods side by side' },
      { table: { caption: 'What each method says a Tarn share is worth', head: ['Method', 'Range', 'Central value', 'Includes control premium?', 'Includes synergies?'], rows: [
        ['Comparable companies, no premium', '$18.27 to $20.40', '$19.54', 'No', 'No'],
        ['Comparable companies plus 30%', '$23.75 to $26.52', '$25.40', 'Yes', 'Only as priced in past bids'],
        ['Comparable transactions', '$23.07 to $27.33', '$24.62', 'Yes', 'Only as priced in past bids'],
        ['Premium paid', '$22.68 to $24.30', '$23.40', 'Yes', 'Only as priced in past bids'],
        ['DCF, standalone', '$18.37 to $25.43', '$21.36', 'No premium added', 'No'],
        ['DCF plus synergies', 'not shown', '$29.10', 'The upper limit', 'Yes, all of them']
      ] } },
      { p: 'The ranges use the lowest and highest EV ÷ EBITDA multiple in each table, the lowest and highest premium, and, for the DCF, discount rates of 8.5% to 9.5% with growth of 2% to 3%. Notice how wide the DCF range is. About three quarters of its value sits after year 5, so small changes in those two inputs move it a lot.' },
      { fig: { type: 'bars', title: 'Central values per Tarn share against the $24 offer', unit: '$', dp: 2, items: [['Market price before the bid', 18], ['Comparable companies', 19.54], ['DCF, standalone', 21.36], ['Premium paid', 23.4], ['Calder’s offer', 24], ['Comparable transactions', 24.62], ['Comparable companies plus 30%', 25.4], ['DCF plus synergies', 29.1]], note: 'The offer is above every value without control or synergies and below the most that Calder could justify.' } },
      { p: 'Calder’s board settles on **$24.00** a share. That is fair to Tarn’s shareholders by the three takeover measures, being inside the range of each, and it leaves Calder part of the synergies. When methods disagree, do not simply average them. Ask why. A high transaction value and a low DCF, for example, may mean past buyers were too optimistic.' },
      { key: 'DCF values the target on its own plans; standalone value is the seller’s floor, standalone value plus synergies is the buyer’s ceiling, and the deal price falls in between.' }
    ] },

    { id: 'who-gains', h: 'The takeover premium and who gets the gain', los: [2, 4], blocks: [
      { p: 'A takeover does two things. It may create value, through synergies. And it shares that value out, through the price. The premium is the share given to the target’s owners. Keep creation and sharing apart and the whole subject becomes simpler.' },
      { formula: 'Target holders’ gain = Takeover premium = P_T − V_T', tex: '\\text{Gain}_T = TP = P_T - V_T', name: 'What the target’s shareholders gain', vars: [['TP', 'takeover premium in money'], ['P_T', 'price paid for the target’s equity'], ['V_T', 'market value of the target’s equity before the bid']] },
      { formula: 'Acquirer holders’ gain = Synergies − Takeover premium = S − (P_T − V_T)', tex: '\\text{Gain}_A = S - TP = S - (P_T - V_T)', name: 'What the acquirer’s shareholders gain', vars: [['S', 'present value of synergies, after integration costs']], where: 'Add the two gains and the premium cancels. Together they gain exactly S.' },
      { worked: { title: 'Worked example: sharing the gain at $24 a share', setup: 'Calder offers $24.00 for each of Tarn’s 45 million shares, which traded at $18.00. Synergies are worth 348.43. Ignore fees.',
        steps: [
          'Price paid: `24 × 45 = 1,080`. Value before: `18 × 45 = 810`',
          'Takeover premium: `1,080 − 810 = **270**`, or `270 ÷ 810 = 33.3%`',
          'Calder’s gain: `348.43 − 270 = **78.43**`',
          'Total: `270 + 78.43 = 348.43`, the synergies'
        ],
        answer: 'Tarn’s shareholders receive about 77% of the value created and Calder’s about 23%. This is typical: targets’ shareholders usually do well, while acquirers’ gains are small and often negative.' } },
      { fig: { type: 'sides', title: 'How the 348 of synergies is shared at a price of $24', left: ['Tarn’s shareholders', ['Takeover premium: 270', 'Received for certain if paid in cash']], right: ['Calder’s shareholders', ['Synergies left over: 78', 'Received only if the synergies arrive']] } },
      { p: 'Look at the risk on each side. In a cash deal Tarn’s owners take their premium and leave. Calder’s owners have paid 270 for certain in exchange for savings that are only forecast. If the synergies came in at 60% of plan, `0.60 × 348.43 = 209.06`, Calder’s owners would lose `209.06 − 270 = −60.94`.' },
      { h3: 'Two yardsticks: market value and intrinsic value' },
      { p: 'The formula measures gains from the market price of $18.00. If you trust the DCF, Tarn was really worth $21.36, and Calder’s gain in intrinsic value is larger: `961.17 + 348.43 − 1,080 = 229.60`. The extra 151.17 is the undervaluation Calder believes it found. Say which yardstick you are using. The formula with market values is the one examiners expect unless they give an intrinsic value.' },
      { h3: 'Cash or shares: who carries the risk' },
      { p: 'If Calder pays in its own shares, Tarn’s holders become part-owners of the combined company. They then share in the synergies and also in any disappointment. The true cost of the deal is no longer the headline price.' },
      { formula: 'V_C = V_A + V_T + S − C', name: 'Value of the combined company', vars: [['V_C', 'equity value of the combined company'], ['V_A', 'acquirer’s equity value before the deal'], ['C', 'cash paid to the target’s shareholders']] },
      { worked: { title: 'Worked example: paying the same $24 entirely in shares', setup: 'Calder shares are $30. It offers new shares worth $24 for each Tarn share.',
        steps: [
          'Exchange ratio: `24 ÷ 30 = 0.8` Calder shares for each Tarn share',
          'New shares: `0.8 × 45 = 36` million, so the total is `150 + 36 = 186` million',
          'Combined value: `4,500 + 810 + 348.43 − 0 = 5,658.43`',
          'Value per share: `5,658.43 ÷ 186 = 30.42`',
          'Tarn holders’ shares are worth `36 × 5,658.43 ÷ 186 = 1,095.18`, a gain of `1,095.18 − 810 = **285.18**`',
          'Calder holders’ gain: `348.43 − 285.18 = **63.25**`'
        ],
        answer: 'With shares, Tarn’s holders gain 285.18 instead of 270, because their new shares rise with the synergies. If the synergies failed, they would share that loss as well.' } },
      { p: 'This leads to a useful signal. An acquirer that is confident in the synergies, or thinks its own shares are cheap, prefers to pay **cash** and keep the upside. One that is unsure, or thinks its shares are expensive, prefers to pay in **shares**. Investors know this, which is one reason an acquirer’s share price often falls when a share-funded deal is announced.' },
      { trap: 'In a share deal, do not stop at the headline price. Work out the value per share of the combined company first, then multiply by the new shares given to the target’s owners.' },
      { key: 'Synergies create the gain and the premium shares it: target holders get the premium, acquirer holders get synergies minus the premium, and paying in shares spreads the risk to both.' }
    ] },

    { id: 'modelling-toolkit', h: 'The modelling toolkit: earnings, leverage and cost of capital', los: [3], blocks: [
      { p: 'Once an action passes the first look, rebuild the issuer’s numbers as if it had already happened. These are called **pro forma** statements. The same five steps work for every action in this chapter, so learn them once.' },
      { fig: { type: 'flow', title: 'Five steps for modelling any restructuring', steps: [['Financing', 'Cash, debt and shares used or raised'], ['Income statement', 'Add or remove EBITDA, D&A, interest, tax'], ['Shares and EPS', 'New share count, compare with before'], ['Balance sheet and leverage', 'Net debt ÷ EBITDA'], ['Cost of capital', 'New weights and new component costs']] } },
      { table: { caption: 'Calder’s income statement before any action, by business', head: ['Item', 'Pumps', 'Testing', 'Calder Group'], rows: [
        ['Revenue', '3,000', '1,000', '4,000'],
        ['EBITDA', '400', '200', '600'],
        ['D&A', '120', '40', '160'],
        ['EBIT', '280', '160', '440'],
        ['Interest: 1,000 of debt at 5%', '', '', '50'],
        ['Profit before tax', '', '', '390'],
        ['Tax at 25%', '', '', '97.5'],
        ['Net income', '', '', '292.5'],
        ['EPS (150 million shares)', '', '', '$1.95']
      ] } },
      { p: 'To see each action’s own effect, every case starts from this base and assumes the rest of Calder does not change. We also assume its cash earns no interest. In a real model you would forecast several years and put the action on top.' },
      { h3: 'Tool 1: EPS accretion and dilution' },
      { formula: 'EPS_(pro forma) = Pro forma net income ÷ Pro forma shares; Accretion = EPS_(pro forma) ÷ EPS_(before) − 1', tex: '\\text{EPS}_{\\text{pro forma}} = \\frac{\\text{Pro forma net income}}{\\text{Pro forma shares}} \\qquad \\text{Accretion} = \\frac{\\text{EPS}_{\\text{pro forma}}}{\\text{EPS}_{\\text{before}}} - 1', name: 'Accretion or dilution', where: 'A positive result is accretion: EPS rises. A negative result is dilution: EPS falls.' },
      { p: 'An action is **accretive** if it raises EPS and **dilutive** if it lowers it. The arithmetic is a race between the income added and the cost of paying for it. Pay with debt, and the cost is after-tax interest. Pay with shares, and the cost is a bigger share count. Pay with cash, and the cost is any interest that cash was earning.' },
      { h3: 'Tool 2: net debt to EBITDA' },
      { formula: 'Leverage = Net debt ÷ EBITDA = (Debt − Cash) ÷ EBITDA', name: 'Net debt to EBITDA', where: 'It can be read as the number of years of EBITDA needed to repay net debt. Lenders and rating agencies watch it closely.' },
      { p: 'For Calder today this is `800 ÷ 600 = 1.33` times. When you update it, change **both** halves. An action can move debt, cash, EBITDA or all three. Selling a business reduces net debt and also removes that business’s EBITDA, so leverage does not always fall.' },
      { h3: 'Tool 3: the weighted average cost of capital' },
      { formula: 'WACC = w_e × r_e + w_d × r_d × (1 − t)', name: 'Weighted average cost of capital', vars: [['w_e', 'weight of equity at market value'], ['w_d', 'weight of debt at market value'], ['r_e', 'cost of equity'], ['r_d', 'cost of debt before tax'], ['t', 'tax rate']] },
      { p: 'An action can change WACC through three doors: the **weights**, because the mix of debt and equity moves; the **cost of debt**, because lenders charge more as leverage rises; and the **cost of equity**, because shareholders bear more risk with more debt, and because a different mix of businesses has a different risk. Debt is cheaper than equity, but using more of it makes both dearer. These forces largely offset each other.' },
      { p: 'The Cost of Capital chapter teaches how to take the debt out of a beta and put it back. We need the two results here. The asset beta shows business risk alone; the equity beta adds the effect of debt.' },
      { formula: 'β_a = β_e ÷ [1 + (1 − t) × (D ÷ E)]; β_e = β_a × [1 + (1 − t) × (D ÷ E)]', name: 'Unlevering and relevering beta', vars: [['β_a', 'asset beta'], ['β_e', 'equity beta'], ['D ÷ E', 'debt to equity at market values']] },
      { worked: { title: 'Worked example: Calder’s WACC before any action', setup: 'The risk-free rate is 4%, the equity risk premium 5%, Calder’s equity beta 1.2 and its cost of debt 5%. Equity is 4,500 and debt 1,000 at market value. Tax is 25%.',
        steps: [
          'Cost of equity: `4% + 1.2 × 5% = 10%`',
          'Weights: `w_e = 4,500 ÷ 5,500 = 81.82%` and `w_d = 18.18%`',
          'WACC: `81.82% × 10% + 18.18% × 5% × 0.75 = **8.86%**`',
          'Asset beta, for later: `1.2 ÷ (1 + 0.75 × 1,000 ÷ 4,500) = 1.0286`'
        ],
        answer: 'Calder’s investors as a group require 8.86% a year. The asset beta of 1.0286 is what we relever whenever the debt changes.' } },
      { p: 'Throughout we use gross debt for the weights and hold Calder’s share price at $30 when we work out weights, unless the action itself changes the value of what shareholders hold. That is a simplification: on the day, the price would move with the market’s verdict on the deal.' },
      { trap: 'Higher EPS does not prove that value was created, and lower EPS does not prove it was destroyed. EPS ignores the extra risk that comes with debt and the size of the investment. Always finish with value.' },
      { key: 'For any action, update financing, income, shares, leverage and WACC in that order; EPS says what happens to earnings per share, not whether the action is worth doing.' }
    ] },

    { id: 'equity-investment', h: 'Modelling an equity investment: Calder buys 30% of Vesper', los: [3, 4], blocks: [
      { p: 'Calder buys 30% of **Vesper Sensors**, a listed maker of water-quality sensors, for 300. It gains two board seats and a promise of first call on new products. With 30% it has significant influence, so it uses the equity method: one line in the income statement and one line on the balance sheet.' },
      { table: { caption: 'Vesper Sensors and the terms', head: ['Item', 'Amount'], rows: [
        ['Vesper’s market value before the deal', '900'],
        ['Vesper’s net income', '60'],
        ['Vesper’s dividends', '20'],
        ['Vesper’s book equity', '500'],
        ['Price for 30%', '300'],
        ['Funding', 'New debt of 300 at 5.5%']
      ] } },
      { p: 'Start with the price. At market value 30% of Vesper is worth `30% × 900 = 270`, so Calder pays a premium of `300 ÷ 270 − 1 = 11.1%`. That is smaller than a takeover premium because Calder gets influence and not control.' },
      { h3: 'Income statement' },
      { p: 'Calder’s share of Vesper’s net income goes in after its own tax line, because Vesper has already paid tax. But Calder paid more than its share of Vesper’s book equity. Suppose 60 of the excess relates to patents with 10 years left. Calder must write off its extra cost over those years, which reduces the income it reports from the stake.' },
      { formula: 'Equity income = Ownership % × Investee net income − Amortisation of excess purchase price', tex: '\\text{Equity income} = \\text{Ownership \\%} \\times \\text{Investee net income} - \\text{Amortisation of excess purchase price}', name: 'Income from an equity method investment' },
      { worked: { title: 'Worked example: EPS after the Vesper stake', setup: 'Net income before was 292.5 on 150 million shares.',
        steps: [
          'Excess paid over book equity: `300 − 30% × 500 = 150`, of which 60 is patents and the remaining 90 is treated as goodwill and not amortised',
          'Equity income: `30% × 60 − 60 ÷ 10 = 18 − 6 = 12`',
          'After-tax interest on the new debt: `300 × 5.5% × 0.75 = 12.375`',
          'Net income: `292.5 + 12 − 12.375 = 292.125`',
          'EPS: `292.125 ÷ 150 = **1.9475**`, a change of `1.9475 ÷ 1.95 − 1 = **−0.13%**`'
        ],
        answer: 'The stake is almost neutral for EPS and very slightly dilutive. Its reported return, `12 ÷ 300 = 4.0%`, is just below the after-tax cost of the debt, `5.5% × 0.75 = 4.125%`.' } },
      { h3: 'Balance sheet, leverage and cost of capital' },
      { table: { caption: 'Calder’s balance sheet before and after the stake', head: ['Item', 'Before', 'Change', 'After'], rows: [
        ['Cash', '200', '0', '200'],
        ['Other current assets', '900', '0', '900'],
        ['Property, plant and equipment', '1,600', '0', '1,600'],
        ['Goodwill and intangibles', '500', '0', '500'],
        ['Investment in Vesper', '0', '+300', '300'],
        ['**Total assets**', '**3,200**', '**+300**', '**3,500**'],
        ['Operating liabilities', '700', '0', '700'],
        ['Debt', '1,000', '+300', '1,300'],
        ['Equity', '1,500', '0', '1,500'],
        ['**Total liabilities and equity**', '**3,200**', '**+300**', '**3,500**']
      ] } },
      { worked: { title: 'Worked example: leverage and WACC after the stake', setup: 'EBITDA is still 600, because equity income is not part of EBITDA. The market now charges Calder 5.5% on debt. Assume the asset beta stays at 1.0286.',
        steps: [
          'Net debt: `1,300 − 200 = 1,100`. Leverage: `1,100 ÷ 600 = **1.83**` times, up from 1.33',
          'New equity beta: `1.0286 × (1 + 0.75 × 1,300 ÷ 4,500) = 1.2514`',
          'Cost of equity: `4% + 1.2514 × 5% = 10.257%`',
          'Weights: `w_e = 4,500 ÷ 5,800 = 77.59%`, `w_d = 22.41%`',
          'WACC: `77.59% × 10.257% + 22.41% × 5.5% × 0.75 = **8.88%**`'
        ],
        answer: 'Leverage jumps by half a turn while WACC barely moves. The ratio treats the debt as if it had bought nothing, because the asset it bought produces no EBITDA.' } },
      { p: 'That last point matters when you compare companies. After the deal, Calder’s EV still includes the value of the stake, but its EBITDA does not include Vesper’s. Before using EV ÷ EBITDA, subtract the value of the stake from EV. Otherwise Calder looks more expensive than it is.' },
      { h3: 'Is it a good investment?' },
      { p: 'Cash income is small: Calder’s share of dividends is `30% × 20 = 6`, a yield of `6 ÷ 300 = 2%`. The rest of the return must come from growth in Vesper’s value or from the commercial agreement. Calder also started 30 behind, by paying 300 for shares with a market value of 270. So ask what it can do as a 30% owner that it could not do through an ordinary supply contract.' },
      { trap: 'Do not add 30% of Vesper’s EBITDA, revenue or debt to Calder’s figures. Under the equity method none of them appears. Only the share of net income and the investment itself do.' },
      { key: 'An equity investment adds one line of profit and no EBITDA, so buying it with debt always raises net debt to EBITDA even when EPS hardly moves.' }
    ] },

    { id: 'joint-venture', h: 'Modelling a joint venture: Calder and Boreal', los: [3, 4], blocks: [
      { p: 'Part of Calder’s Pumps business is a small recycling unit. It cannot grow without membrane technology that **Boreal Chemicals** owns. The two set up **BlueLoop**, a joint venture owned 50% each. Calder puts in the recycling unit, valued at 200. Boreal puts in 200 of cash for a new plant and licenses its technology.' },
      { table: { caption: 'What Calder contributes', head: ['Recycling unit', 'Amount'], rows: [
        ['Revenue', '300'],
        ['EBITDA', '30'],
        ['D&A', '10'],
        ['EBIT', '20'],
        ['Net assets, equal to fair value', '200']
      ] } },
      { h3: 'What leaves and what arrives' },
      { p: 'Calder no longer controls the unit alone, so it stops consolidating it. All of its revenue, EBITDA and EBIT leave Calder’s statements. In their place comes a single line: half of BlueLoop’s net income. The unit has not gone away; it has moved from the top of the income statement to the bottom.' },
      { table: { caption: 'BlueLoop’s forecast', head: ['Item', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Revenue', '310', '390', '480'],
        ['EBIT', '20', '40', '64'],
        ['Tax at 25%', '5', '10', '16'],
        ['Net income', '15', '30', '48'],
        ['Calder’s 50% share', '7.5', '15', '24']
      ] } },
      { worked: { title: 'Worked example: Calder’s EPS with the joint venture', setup: 'Without the venture the unit’s EBIT would have stayed at 20. No new Calder debt or shares are needed.',
        steps: [
          'Income lost: `20 × (1 − 0.25) = 15` a year after tax',
          'Year 1: `292.5 − 15 + 7.5 = 285`, so EPS is `285 ÷ 150 = **1.90**`, or `−2.6%`',
          'Year 2: `292.5 − 15 + 15 = 292.5`, so EPS is `1.95`, unchanged',
          'Year 3: `292.5 − 15 + 24 = 301.5`, so EPS is `301.5 ÷ 150 = **2.01**`, or `+3.1%`'
        ],
        answer: 'The venture is dilutive at first, breaks even in year 2 and is accretive from year 3. This J shape is common: half of a small profit is given away on day one in return for half of a bigger one later.' } },
      { fig: { type: 'line', title: 'Calder’s EPS dips below $1.95 before the joint venture pays off', x: 'Year', y: 'EPS ($)', yMin: 1.85, xTicks: [1, 2, 3], series: [{ name: 'With BlueLoop', pts: [[1, 1.90], [2, 1.95], [3, 2.01]] }, { name: 'Without it', dash: true, pts: [[1, 1.95], [2, 1.95], [3, 1.95]] }] } },
      { h3: 'Balance sheet, leverage and cost of capital' },
      { table: { caption: 'Calder’s balance sheet when BlueLoop is formed', head: ['Item', 'Before', 'Change', 'After'], rows: [
        ['Cash', '200', '0', '200'],
        ['Other current assets', '900', '−90', '810'],
        ['Property, plant and equipment', '1,600', '−140', '1,460'],
        ['Goodwill and intangibles', '500', '0', '500'],
        ['Investment in BlueLoop', '0', '+200', '200'],
        ['**Total assets**', '**3,200**', '**−30**', '**3,170**'],
        ['Operating liabilities', '700', '−30', '670'],
        ['Debt', '1,000', '0', '1,000'],
        ['Equity', '1,500', '0', '1,500'],
        ['**Total liabilities and equity**', '**3,200**', '**−30**', '**3,170**']
      ] } },
      { p: 'The unit’s fair value equals its carrying amount here, so there is no gain or loss. If it had been worth more, Calder might report a gain on giving up control. That gain would be a one-off and should be left out of your forecasts.' },
      { worked: { title: 'Worked example: leverage and WACC with the joint venture', setup: 'Debt and cash do not change. The recycling unit’s EBITDA of 30 leaves.',
        steps: [
          'EBITDA: `600 − 30 = 570`',
          'Leverage: `800 ÷ 570 = **1.40**` times, up from 1.33',
          'Weights of debt and equity do not move, so with the same business risk WACC stays at `8.86%`'
        ],
        answer: 'Leverage rises although Calder has not borrowed a dollar. A lender reading only the ratio might worry; an analyst who knows about the 50% stake would not.' } },
      { h3: 'Is it worth doing?' },
      { p: 'Compare what Calder gives with what it gets. It gives a unit worth 200. It gets half of BlueLoop. Suppose a DCF of BlueLoop’s forecasts gives an equity value of 480. Calder’s half is worth 240, so it gains `240 − 200 = 40`, or `40 ÷ 150 = 0.27` a share. Boreal gains the same. The extra 80 is the synergy between the unit and the technology, and the partners share it equally.' },
      { p: 'If the venture borrows, check whether the partners have **guaranteed** its debt. A guarantee will not appear in Calder’s net debt, but it is a real claim on Calder if the venture fails. Also read the exit terms: who can buy the other out, when, and at what price.' },
      { trap: 'A joint venture that takes over an existing unit **lowers** the contributor’s revenue and EBITDA. Do not mistake the fall for poor trading, and do not compare margins across the change without adjusting.' },
      { key: 'In a joint venture the contributed unit’s EBITDA leaves and half of the venture’s net income arrives, so judge it by the value of the share received against the value given up.' }
    ] },

    { id: 'acquisition-deal', h: 'Modelling an acquisition, part 1: financing, goodwill and the balance sheet', los: [3, 4], blocks: [
      { p: 'Now the big one. Calder buys all of Tarn at $24.00 a share, 1,080 in total. It will also repay Tarn’s 200 of debt, because the lenders have a right to be repaid if control changes, and pay 20 of advisers’ fees. The first task is a list of where the money goes and where it comes from. The two sides must be equal.' },
      { table: { caption: 'Uses and sources of funds', head: ['Uses', 'Amount', 'Sources', 'Amount'], rows: [
        ['Buy Tarn’s shares: `24 × 45`', '1,080', 'New debt at 6%', '750'],
        ['Repay Tarn’s debt', '200', 'New shares: 15 million at $30', '450'],
        ['Fees', '20', 'Calder and Tarn’s cash', '100'],
        ['**Total**', '**1,300**', '**Total**', '**1,300**']
      ] } },
      { p: 'For each share, a Tarn holder receives `15 ÷ 45 = 0.3333` of a Calder share, worth `0.3333 × 30 = 10`, and cash of `(1,080 − 450) ÷ 45 = 14`. Together that is $24. Mixed payment like this is common: it limits both the new debt and the number of new shares.' },
      { h3: 'What Calder is paying in enterprise terms' },
      { p: 'Transaction enterprise value is the price of the equity plus Tarn’s net debt: `1,080 + 150 = 1,230`. That is `1,230 ÷ 120 = 10.25` times EBITDA, just under the 10.5 average for past deals. After full synergies the multiple is `1,230 ÷ (120 + 50) = 7.24`, which is why buyers like to quote it that way.' },
      { h3: 'Purchase price allocation' },
      { p: 'Under both IFRS and US GAAP the buyer records the target’s identifiable assets and liabilities at **fair value**, and whatever is left of the price is **goodwill**. The target’s own old goodwill is removed. Tarn’s book equity of 400 includes 50 of old goodwill. Valuers find customer relationships worth 240 that were not on its balance sheet, with a life of 12 years.' },
      { p: 'One more line follows from tax. In a purchase of shares, tax rules usually do not let the buyer deduct the new intangible assets. Future accounting expense will then exceed the tax deduction, so a **deferred tax liability** is recorded now: the tax rate times the step-up in value.' },
      { formula: 'Goodwill = Price − Fair value of net identifiable assets', name: 'Goodwill in an acquisition', where: 'Net identifiable assets = book equity − old goodwill + step-ups to fair value − deferred tax on the step-ups.' },
      { worked: { title: 'Worked example: goodwill on Tarn', setup: 'Price 1,080, book equity 400 including old goodwill of 50, new customer relationships 240, tax rate 25%.',
        steps: [
          'Deferred tax liability: `240 × 25% = 60`',
          'Net identifiable assets: `400 − 50 + 240 − 60 = 530`',
          'Goodwill: `1,080 − 530 = **550**`',
          'Yearly amortisation of customer relationships: `240 ÷ 12 = 20`'
        ],
        answer: 'Just over half of the price is goodwill. It is not amortised by listed companies but is tested for impairment. The 240 is amortised, and that 20 a year will reduce earnings.' } },
      { h3: 'The pro forma balance sheet' },
      { table: { caption: 'Combining the two balance sheets', head: ['Item', 'Calder', 'Tarn', 'Adjustments', 'Pro forma'], rows: [
        ['Cash', '200', '50', '−100', '150'],
        ['Other current assets', '900', '250', '0', '1,150'],
        ['Property, plant and equipment', '1,600', '350', '0', '1,950'],
        ['New customer relationships', '0', '0', '+240', '240'],
        ['Goodwill and other intangibles', '500', '50', '−50 + 550', '1,050'],
        ['**Total assets**', '**3,200**', '**700**', '**+640**', '**4,540**'],
        ['Operating liabilities', '700', '100', '0', '800'],
        ['Deferred tax on the step-up', '0', '0', '+60', '60'],
        ['Debt', '1,000', '200', '+750 − 200', '1,750'],
        ['Equity', '1,500', '400', '`−400 + 450 − 20`', '1,930'],
        ['**Total liabilities and equity**', '**3,200**', '**700**', '**+640**', '**4,540**']
      ] } },
      { p: 'Read the equity line slowly, because it is where most errors happen. Tarn’s own equity of 400 disappears: Calder bought it. Calder’s equity rises by the 450 of new shares and falls by the 20 of fees, which must be expensed under both sets of standards. The balance sheet balances at 4,540, which is a good check on everything above it.' },
      { trap: 'Never add the target’s equity to the acquirer’s. After an acquisition, equity is the acquirer’s own equity plus new shares issued, less deal costs expensed.' },
      { key: 'List uses and sources until they match, allocate the price to fair values with goodwill as the remainder, and remove the target’s old equity and old goodwill.' }
    ] },

    { id: 'acquisition-results', h: 'Modelling an acquisition, part 2: EPS, leverage and cost of capital', los: [3, 4], blocks: [
      { p: 'With the financing settled, build the income statement line by line. Show it twice, first without synergies and then with the full 50 a year, so that nobody can miss how much depends on them.' },
      { table: { caption: 'Pro forma income statement for a full year', head: ['Item', 'Calder', 'Tarn', 'Adjustments', 'Combined, no synergies', 'With full synergies'], rows: [
        ['Revenue', '4,000', '800', '0', '4,800', '4,800'],
        ['EBITDA', '600', '120', '+50 (synergies)', '720', '770'],
        ['D&A', '160', '30', '+20', '210', '210'],
        ['EBIT', '440', '90', '', '510', '560'],
        ['Interest', '50', '12', '−12 + 45', '95', '95'],
        ['Profit before tax', '390', '78', '', '415', '465'],
        ['Tax at 25%', '97.5', '19.5', '', '103.75', '116.25'],
        ['Net income', '292.5', '58.5', '', '311.25', '348.75'],
        ['Shares (million)', '150', '45', '−45 + 15', '165', '165'],
        ['EPS', '$1.95', '$1.30', '', '$1.886', '$2.114']
      ] } },
      { worked: { title: 'Worked example: accretion and the synergies needed to break even', setup: 'Use the table. New interest is `750 × 6% = 45`, and Tarn’s old interest of 12 goes because its debt is repaid.',
        steps: [
          'Without synergies: `311.25 ÷ 165 = 1.8864`. Change: `1.8864 ÷ 1.95 − 1 = **−3.3%**`',
          'With full synergies: `348.75 ÷ 165 = 2.1136`. Change: `2.1136 ÷ 1.95 − 1 = **+8.4%**`',
          'Net income needed to hold EPS at 1.95: `1.95 × 165 = 321.75`',
          'Shortfall without synergies: `321.75 − 311.25 = 10.5` after tax',
          'Before tax: `10.5 ÷ (1 − 0.25) = **14.0**`'
        ],
        answer: 'The deal is dilutive on its own and accretive with synergies. Calder needs only 14 of the planned 50 a year to break even on EPS, a comfortable margin.' } },
      { p: 'Leave out the one-off costs when you judge the lasting effect, but do forecast them. In the first year reported earnings will also carry the fees of 20 and the integration cost of 60, so reported EPS will look worse than either column.' },
      { h3: 'Leverage' },
      { worked: { title: 'Worked example: net debt to EBITDA after the deal', setup: 'Debt is 1,750 and cash 150.',
        steps: [
          'Net debt: `1,750 − 150 = 1,600`, twice the old 800',
          'Without synergies: `1,600 ÷ 720 = **2.22**` times',
          'With full synergies: `1,600 ÷ 770 = **2.08**` times'
        ],
        answer: 'Leverage rises from 1.33 to more than 2 times. If a loan agreement or a target rating sets a limit of, say, 2.5, Calder is still inside it, but another deal of this size would not fit.' } },
      { worked: { title: 'Worked example: the part-year trap', setup: 'The deal closes on 1 October and Calder’s financial year ends on 31 December.',
        steps: [
          'Reported EBITDA: `600 + 120 × 3 ÷ 12 = 630`',
          'Reported leverage at the year end: `1,600 ÷ 630 = 2.54` times',
          'Average shares for EPS: `150 + 15 × 3 ÷ 12 = 153.75` million'
        ],
        answer: 'All the debt is there but only a quarter of a year of Tarn’s EBITDA is. The reported 2.54 overstates leverage; the pro forma 2.22 is the fair figure.' } },
      { h3: 'Cost of capital' },
      { worked: { title: 'Worked example: Calder’s WACC after buying Tarn', setup: 'Equity is now `165 × 30 = 4,950` and debt 1,750. The market charges 6% on Calder’s debt at this leverage. Tarn has the same asset beta as Calder, 1.0286.',
        steps: [
          'Equity beta: `1.0286 × (1 + 0.75 × 1,750 ÷ 4,950) = 1.3013`',
          'Cost of equity: `4% + 1.3013 × 5% = 10.506%`',
          'Weights: `w_e = 4,950 ÷ 6,700 = 73.88%`, `w_d = 26.12%`',
          'WACC: `73.88% × 10.506% + 26.12% × 6% × 0.75 = **8.94%**`'
        ],
        answer: 'WACC goes from 8.86% to 8.94%. More cheap debt pulls it down; dearer debt and dearer equity push it up a little more. If Tarn had been a riskier business, the asset beta would rise too and WACC with it.' } },
      { p: 'Notice that the cost of debt used in WACC is the rate the market would charge **now** on all of Calder’s debt, not the average coupon on old and new borrowing. Interest in the income statement does use the actual coupons.' },
      { h3: 'Debt or shares? The financing decides the EPS answer' },
      { p: 'Compare two extreme versions of the same purchase, both without synergies. To keep it clean, ignore the fees and leave Tarn’s own debt in place. Tarn then adds `58.5 − 20 × 0.75 = 43.5` of net income after the new amortisation.' },
      { table: { caption: 'The same target at the same price, paid for in two ways', head: ['Item', 'All debt at 6%', 'All shares at $30'], rows: [
        ['Raised', '1,080 of debt', '36 million shares'],
        ['After-tax interest', '`1,080 × 6% × 0.75 = 48.6`', '0'],
        ['Net income', '`292.5 + 43.5 − 48.6 = 287.4`', '`292.5 + 43.5 = 336`'],
        ['Shares (million)', '150', '186'],
        ['EPS', '`287.4 ÷ 150 = 1.916`', '`336 ÷ 186 = 1.806`'],
        ['Change', '`−1.7%`', '`−7.4%`']
      ] } },
      { p: 'There is a quick test for each. **Debt:** compare the target’s earnings yield at the deal price with the after-tax cost of debt. Here it is `43.5 ÷ 1,080 = 4.03%` against `6% × 0.75 = 4.5%`, so dilutive. **Shares:** compare the P/E paid with the acquirer’s own P/E. Here Calder pays `1,080 ÷ 43.5 = 24.8` times with shares on `30 ÷ 1.95 = 15.4` times, so dilutive.' },
      { tip: 'For a deal paid in shares with no synergies: P/E paid above the acquirer’s P/E means dilution; below it means accretion.' },
      { h3: 'Bootstrapping: accretion with no value created' },
      { worked: { title: 'Worked example: EPS rises, value does not', setup: 'Orrin Foods has 100 million shares at $40, net income of 200 and a P/E of 20. It buys Penrow, with net income of 50, for its market value of 500 (a P/E of 10), paying in shares. There are no synergies and no premium.',
        steps: [
          'New shares: `500 ÷ 40 = 12.5` million',
          'EPS before: `200 ÷ 100 = 2.00`. After: `(200 + 50) ÷ 112.5 = **2.222**`, a rise of `11.1%`',
          'Value after: `4,000 + 500 = 4,500`, or `4,500 ÷ 112.5 = 40` a share, exactly as before',
          'P/E after: `40 ÷ 2.222 = 18.0`'
        ],
        answer: 'EPS rises by 11.1% but nobody is a cent richer. The combined P/E should slide from 20 to 18, because slower-growing earnings have been mixed in. If investors wrongly keep paying 20 times, the price rises for a while. That is the bootstrap effect.' } },
      { key: 'Acquisitions swap more EBITDA for more debt or shares: test EPS with and without synergies, use a full year of EBITDA for leverage, and never treat accretion as proof of value.' }
    ] },

    { id: 'sale', h: 'Modelling a sale: Calder sells its Testing business', los: [3, 5], blocks: [
      { p: 'Go back to Calder before any deal. An activist shareholder says laboratory testing has nothing to do with pumps and should go. We take the same business, **Testing**, and try both ways out: a sale in this section and a spin off in the next. The first question for either is what the business is worth to Calder’s shareholders now.' },
      { h3: 'The sum of the parts' },
      { p: 'A **sum-of-the-parts** valuation prices each business as if it stood alone, using multiples of companies like it, then adds them up. Listed testing companies trade at 12 times EBITDA and pump makers at 8 times.' },
      { worked: { title: 'Worked example: does Calder trade at a discount?', setup: 'Testing has EBITDA of 200 and Pumps 400. Calder’s EV is 5,300.',
        steps: [
          'Testing: `200 × 12 = 2,400`',
          'Pumps: `400 × 8 = 3,200`',
          'Sum of the parts: `2,400 + 3,200 = 5,600`',
          'Gap: `5,600 − 5,300 = 300`, or `300 ÷ 5,600 = **5.4%**`'
        ],
        answer: 'Calder trades 5.4% below the sum of its parts: a conglomerate discount. That is the most a separation could release, before any costs of separating.' } },
      { p: 'Separating is not free. Services that were shared, such as finance, IT and buying, must now be paid for twice or by fewer users. These extra costs are **dis-synergies**. Suppose Testing would need 8 a year more to stand alone, and Calder would be left with 7 a year of head office costs that Testing used to share. The second kind are called **stranded costs**.' },
      { formula: 'Gain from a sale = Value of what remains + After-tax proceeds − Value before', name: 'Does a sale create value for the parent?', where: 'All values are enterprise values. After-tax proceeds = sale price − tax on the gain − fees.' },
      { worked: { title: 'Worked example: selling Testing for 2,500', setup: 'A buyer offers 2,500 in cash. Testing’s tax base is 620, the tax rate on the gain is 25% and fees are 30. Calder’s remaining EBITDA is 393 after stranded costs, valued at 8 times.',
        steps: [
          'Taxable gain: `2,500 − 620 = 1,880`. Tax: `1,880 × 25% = 470`',
          'After-tax proceeds: `2,500 − 470 − 30 = **2,000**`',
          'Value of what remains: `(400 − 7) × 8 = 3,144`',
          'Gain: `3,144 + 2,000 − 5,300 = **−156**`'
        ],
        answer: 'The price looks generous at 12.5 times EBITDA, yet the sale destroys 156 of value, because a fifth of the price goes in tax and fees and some costs are left behind. Always judge a sale on what is kept, not on the headline.' } },
      { worked: { title: 'Worked example: the break-even sale price', setup: 'Find the price X at which Calder’s shareholders are no worse off.',
        steps: [
          'After-tax proceeds needed: `5,300 − 3,144 = 2,156`',
          'Proceeds at price X: `X − 0.25 × (X − 620) − 30 = 0.75X + 125`',
          'Solve: `X = (2,156 − 125) ÷ 0.75 = **2,708**`'
        ],
        answer: 'Calder should ask for at least 2,708, about 13.5 times EBITDA. A lower price only makes sense if Calder badly needs cash.' } },
      { h3: 'Pro forma results if the sale at 2,500 went ahead' },
      { p: 'Suppose Calder uses the 2,000 to repay 500 of debt and buy back 1,500 of its shares at $30, which is 50 million shares.' },
      { worked: { title: 'Worked example: EPS, leverage and WACC after the sale', setup: 'Remaining EBITDA 393, D&A 120, debt 500 at 5%, cash 200, shares 100 million. The asset beta of the pump business alone is 1.10.',
        steps: [
          'EBIT: `393 − 120 = 273`. Interest: `500 × 5% = 25`',
          'Net income: `(273 − 25) × 0.75 = 186`',
          'EPS: `186 ÷ 100 = **1.86**`, a change of `−4.6%`',
          'Leverage: `(500 − 200) ÷ 393 = **0.76**` times, down from 1.33',
          'Equity value: `3,144 − 300 = 2,844`, or `2,844 ÷ 100 = 28.44` a share, against $30 before',
          'WACC: equity beta `1.10 × (1 + 0.75 × 500 ÷ 2,844) = 1.2450`, cost of equity `10.225%`, so WACC is `85.05% × 10.225% + 14.95% × 5% × 0.75 = **9.26%**`'
        ],
        answer: 'EPS falls, leverage falls, and WACC rises because the safer business has left and the riskier one remains. The loss of 156 falls on the 100 million shares that remain, $1.56 each, because those who sold in the buyback still got $30.' } },
      { p: 'What could change the verdict? A higher price from a buyer with large synergies of its own, a tax exemption for sales of subsidiaries (many countries have one), or urgent need for cash. If Calder were close to breaching a loan agreement, giving up 156 of value might be far better than a forced reorganisation.' },
      { trap: 'The sale removes the unit’s EBITDA from the denominator. If a highly indebted company sells its best business cheaply, net debt falls but net debt to EBITDA can rise. Recalculate; do not assume.' },
      { key: 'Judge a sale by after-tax proceeds plus the value of what remains, compared with the value before; stranded costs and tax often eat a good-looking price.' }
    ] },

    { id: 'spin-off', h: 'Modelling a spin off: Testing becomes its own company', los: [3, 5], blocks: [
      { p: 'Now the other way out. Calder places Testing in a new company, **Brightwell Labs**, and gives its shares to Calder’s shareholders: one Brightwell share for every three Calder shares, so 50 million in total. The remaining company keeps the Calder name and the pumps. The spin off meets the conditions to be tax-free.' },
      { p: 'Before leaving, Brightwell borrows 400 at 6% and pays all of it to Calder as a dividend. Calder uses it to repay 400 of its own debt. This is how a parent can share its debt with the business it is releasing. One-off separation costs of 40 after tax are paid from Calder’s cash.' },
      { h3: 'Value: is one plus one more than two?' },
      { worked: { title: 'Worked example: value per original Calder share', setup: 'EBITDA after dis-synergies is 192 for Brightwell and 393 for Calder. Multiples are 12 and 8.',
        steps: [
          'Brightwell EV: `192 × 12 = 2,304`. Equity: `2,304 − 400 = 1,904`. Per share: `1,904 ÷ 50 = **38.08**`',
          'Calder EV: `393 × 8 = 3,144`. Net debt: `600 − 160 = 440`. Equity: `3,144 − 440 = 2,704`. Per share: `2,704 ÷ 150 = **18.03**`',
          'Each old Calder share now carries one Calder share and a third of a Brightwell share: `18.03 + 38.08 ÷ 3 = **30.72**`'
        ],
        answer: 'Holders move from $30.00 to $30.72 a share, a gain of about 108 in total. Of the 300 of discount, dis-synergies used up 152 and separation costs 40.' } },
      { p: 'Check it the other way: `2,304 + 3,144 − 5,300 − 40 = 108`, and `108 ÷ 150 = 0.72`. The gain rests entirely on the market giving each business the multiple of its own industry. If Brightwell were valued at 11 times instead of 12, `192` of value would go and the spin off would lose money for shareholders.' },
      { h3: 'Pro forma income statements' },
      { table: { caption: 'Calder and Brightwell after the spin off', head: ['Item', 'Calder before', 'Calder after', 'Brightwell'], rows: [
        ['Revenue', '4,000', '3,000', '1,000'],
        ['EBITDA before dis-synergies', '600', '400', '200'],
        ['Dis-synergies', '0', '−7', '−8'],
        ['EBITDA', '600', '393', '192'],
        ['D&A', '160', '120', '40'],
        ['EBIT', '440', '273', '152'],
        ['Interest', '50', '30', '24'],
        ['Profit before tax', '390', '243', '128'],
        ['Tax at 25%', '97.5', '60.75', '32'],
        ['Net income', '292.5', '182.25', '96'],
        ['Shares (million)', '150', '150', '50'],
        ['EPS', '$1.95', '$1.215', '$1.92']
      ] } },
      { worked: { title: 'Worked example: comparing EPS fairly', setup: 'An old Calder shareholder now owns shares in both companies.',
        steps: [
          'Calder alone: `1.215 ÷ 1.95 − 1 = −37.7%`, which is not a fair comparison because a business has left',
          'Add a third of a Brightwell share: `1.215 + 1.92 ÷ 3 = 1.215 + 0.64 = **1.855**`',
          'Change: `1.855 ÷ 1.95 − 1 = **−4.9%**`'
        ],
        answer: 'Total earnings per original share fall 4.9%, because of dis-synergies and dearer debt, yet total value rises 2.4%. Investors pay more for each dollar of earnings once they can see where it comes from.' } },
      { h3: 'Pro forma balance sheets' },
      { table: { caption: 'Splitting the balance sheet', head: ['Item', 'Calder before', 'Calder after', 'Brightwell'], rows: [
        ['Cash', '200', '160', '0'],
        ['Other current assets', '900', '650', '250'],
        ['Property, plant and equipment', '1,600', '1,250', '350'],
        ['Goodwill and intangibles', '500', '300', '200'],
        ['**Total assets**', '**3,200**', '**2,360**', '**800**'],
        ['Operating liabilities', '700', '520', '180'],
        ['Debt', '1,000', '600', '400'],
        ['Equity', '1,500', '1,240', '220'],
        ['**Total liabilities and equity**', '**3,200**', '**2,360**', '**800**']
      ] } },
      { p: 'Calder’s cash moves as `200 + 400 − 400 − 40 = 160`. Its equity falls by the separation cost and by the net assets handed over: `1,500 − 40 − 220 = 1,240`. The two new totals add to 3,160, the old 3,200 less the 40 spent.' },
      { h3: 'Leverage and cost of capital' },
      { worked: { title: 'Worked example: two companies, two risk profiles', setup: 'Asset betas from comparable companies are 1.10 for pumps and 0.93 for testing. Calder borrows at 5% and Brightwell at 6%.',
        steps: [
          'Leverage: Calder `440 ÷ 393 = **1.12**` times; Brightwell `400 ÷ 192 = **2.08**` times',
          'Calder’s equity beta: `1.10 × (1 + 0.75 × 600 ÷ 2,704) = 1.2831`, so its cost of equity is `10.415%`',
          'Calder’s WACC: `81.84% × 10.415% + 18.16% × 5% × 0.75 = **9.20%**`',
          'Brightwell’s equity beta: `0.93 × (1 + 0.75 × 400 ÷ 1,904) = 1.0765`, so its cost of equity is `9.383%`',
          'Brightwell’s WACC: `82.64% × 9.383% + 17.36% × 6% × 0.75 = **8.53%**`'
        ],
        answer: 'The old 8.86% was a blend. Now the riskier pumps carry 9.20% and the steadier laboratories 8.53%. The separation did not change the total risk of the two businesses; it made each visible.' } },
      { h3: 'Sale or spin off?' },
      { table: { caption: 'The same business leaving in two ways', head: ['Measure', 'Sale at 2,500', 'Spin off'], rows: [
        ['Tax on leaving', '470', '0'],
        ['Cash the parent receives', '2,000 after tax and fees', '400, borrowed by the new company'],
        ['Change in shareholders’ value', '−156', '+108'],
        ['Parent’s net debt ÷ EBITDA', '0.76', '1.12'],
        ['Main dependence', 'The buyer’s price', 'The multiples the market gives']
      ] } },
      { p: 'For the sale to match the spin off, the price must give proceeds of `2,156 + 108 = 2,264`, so `(2,264 − 125) ÷ 0.75 = 2,852`. Tax makes the hurdle high. A useful rule: when tax on a sale is heavy and no buyer has special synergies, a spin off is often better; when the parent needs cash, or a buyer can pay for its own synergies, a sale is.' },
      { trap: 'After a spin off the parent’s share price drops, because part of its value has been handed out. That is not a loss. Add the value of the new shares received before judging the result.' },
      { key: 'Judge a spin off by the value of both companies per original share, after dis-synergies and separation costs; the fall in the parent’s own EPS and price is just the business leaving.' }
    ] },

    { id: 'cost-restructuring', h: 'Evaluating a cost restructuring', los: [3, 6], blocks: [
      { p: 'Return once more to the original Calder. Instead of a deal, it decides to close two old factories and move their work to a third. Announcements like this quote two numbers: a one-off charge and a yearly saving. Your job is to turn them into cash, place them in the right years, and ask how much of the saving will last.' },
      { table: { caption: 'The programme, before tax', head: ['Item', 'Amount', 'Timing'], rows: [
        ['Severance and closure costs, in cash', '90', 'Now'],
        ['Write-down of old machines, no cash', '30', 'Now'],
        ['Saving in the first year', '15', 'Year 1'],
        ['Full saving', '45', 'Years 2 to 5']
      ] } },
      { p: 'Two judgements sit in this table. First, the write-down costs no cash, but it may reduce tax. Second, the savings stop after year 5. Rivals are cutting costs as well, and in a competitive industry prices fall until customers have most of the benefit. Assuming savings for ever is the most common way to overvalue a programme.' },
      { worked: { title: 'Worked example: the value of the programme', setup: 'Tax rate 25%, discount rate 9%. Assume the write-down is tax-deductible now.',
        steps: [
          'Cash outflow after tax: `90 × 0.75 = 67.5`',
          'Tax saved by the write-down: `30 × 0.25 = 7.5`',
          'Net cost now: `67.5 − 7.5 = 60`',
          'After-tax savings: year 1 `15 × 0.75 = 11.25`; years 2 to 5 `45 × 0.75 = 33.75` each',
          'Present values: `10.32 + 28.41 + 26.06 + 23.91 + 21.94 = 110.63`',
          'NPV: `110.63 − 60 = **50.63**`, or `50.63 ÷ 150 = 0.34` a share'
        ],
        answer: 'The programme creates value, about $0.34 a share, or just over 1% of the share price. It is worthwhile but does not transform Calder.' } },
      { h3: 'The effect on earnings and leverage' },
      { worked: { title: 'Worked example: reported and underlying EPS', setup: 'Suppose the charge and the first year’s saving fall in the same reporting year.',
        steps: [
          'Reported net income: `292.5 − 120 × 0.75 + 11.25 = 213.75`. EPS: `213.75 ÷ 150 = **1.425**`',
          'Underlying EPS, leaving out the charge: `(292.5 + 11.25) ÷ 150 = 303.75 ÷ 150 = **2.025**`',
          'EPS once the full saving arrives: `(292.5 + 33.75) ÷ 150 = 326.25 ÷ 150 = **2.175**`, up `11.5%`',
          'EBITDA in year 2: `600 + 45 = 645`; leverage falls below `1.33` as profit rises'
        ],
        answer: 'EPS drops by more than a quarter, then rises above the old level. The market usually looks through the first number to the third, if it believes it.' } },
      { p: 'Should you leave the charge out? For one genuine programme, yes: it will not repeat, so it does not belong in a forecast of normal earnings. But some companies take a “one-off” charge almost every year. Then it is an ordinary cost of running that business, and a fair forecast includes an average amount each year.' },
      { h3: 'What to check beyond the numbers' },
      { list: [
        '**Size of the claim.** Compare the saving with operating costs and with rivals’ margins. A company that already has the best margin in its industry has less to cut.',
        '**What else is lost.** Cutting service, research or experienced staff can lower revenue later. Subtract that from the saving.',
        '**Who else is affected.** Closures can bring strikes, legal cost and harm to reputation, and the terms may depend on local employment law.',
        '**Track record.** Compare past targets with what was delivered.'
      ] },
      { trap: 'Do not forget the timing. If savings are described as a “run rate” of 45 by the end of year 1, the amount earned **during** year 1 is much less. Run rate means the yearly pace reached by that date.' },
      { key: 'Value a cost programme as cash out now against after-tax savings that fade, and strip out the charge from normal earnings only if it is truly one-off.' }
    ] },

    { id: 'balance-sheet-restructuring', h: 'Evaluating balance sheet restructurings and reorganisation', los: [3, 6], blocks: [
      { h3: 'Sale and leaseback' },
      { p: 'Calder sells its head office and warehouses for 400 and rents them back for 15 years at 32 a year. It uses the cash to repay debt. The announcement says it has “released 400 of value”. In truth it has swapped one kind of financing for another: money now, against rent for 15 years and the loss of whatever the buildings would be worth at the end.' },
      { formula: 'Cash received = Σ_(t=1)^n Rent ÷ (1 + r)^t + Residual value ÷ (1 + r)^n', name: 'The implied cost of a sale and leaseback', vars: [['r', 'implied financing rate before tax'], ['n', 'length of the lease in years'], ['Residual value', 'expected value of the property when the lease ends, which the seller gives up']], where: 'Solve for r with a calculator and compare it with the cost of ordinary debt.' },
      { worked: { title: 'Worked example: what does the money really cost?', setup: 'Calder expects the buildings to be worth 300 in 15 years. Rent is 32, paid at the end of each year.',
        steps: [
          'Calculator: `N = 15`, `PV = 400`, `PMT = −32`, `FV = −300`',
          'Solve: `r = **7.0%**`',
          'Compare: Calder can borrow at 5%'
        ],
        answer: 'The buildings have been used to raise money at 7.0% when a loan would cost 5%. That can still be right if Calder cannot borrow more, wants to be free to move, or the buyer is overpaying for property. It is not free cash.' } },
      { worked: { title: 'Worked example: leverage before and after counting the lease', setup: 'Debt falls from 1,000 to 600. Suppose the lease is reported so that rent of 32 is an operating expense inside EBITDA. A lender values the lease at 6%.',
        steps: [
          'Headline: `(600 − 200) ÷ (600 − 32) = 400 ÷ 568 = **0.70**` times',
          'Lease liability: the present value of 32 a year for 15 years at 6% is `310.8`',
          'Adjusted: `(400 + 310.8) ÷ 600 = **1.18**` times, using EBITDA before rent'
        ],
        answer: 'Leverage did not halve. Most of the fall from 1.33 to 0.70 is debt that has been renamed rent.' } },
      { p: 'Check which accounting rules apply. Under IFRS nearly all leases are treated like borrowing, so the rent is replaced by depreciation and interest and EBITDA does not fall. Under US GAAP an operating lease keeps a single rent expense above EBITDA, although the liability is still on the balance sheet. Put two companies on the same basis before comparing their ratios.' },
      { h3: 'Leveraged recapitalisation' },
      { p: 'Now suppose Calder, original version, decides it has too little debt. It borrows 900 and uses it all to buy back 30 million shares at $30. No business is bought or sold; only the financing changes. The Dividends and Share Repurchases chapter covers buybacks in detail.' },
      { worked: { title: 'Worked example: the recapitalisation', setup: 'All debt is now priced by the market at 6%, although the old 1,000 still pays 5%. Asset beta 1.0286. Equity after the buyback is 3,600 on 120 million shares.',
        steps: [
          'New interest after tax: `900 × 6% × 0.75 = 40.5`. Net income: `292.5 − 40.5 = 252`',
          'EPS: `252 ÷ 120 = **2.10**`, up `7.7%`',
          'Leverage: `(1,900 − 200) ÷ 600 = **2.83**` times, up from 1.33',
          'Equity beta: `1.0286 × (1 + 0.75 × 1,900 ÷ 3,600) = 1.4357`. Cost of equity: `11.179%`',
          'WACC: `65.45% × 11.179% + 34.55% × 6% × 0.75 = **8.87%**`'
        ],
        answer: 'EPS is up 7.7% but WACC is 8.87%, almost exactly the 8.86% it was. The market reads this as more risk for the same business. The rise in EPS is payment for that risk, not new value.' } },
      { p: 'A recapitalisation can still help. It can move a company with too little debt closer to its best mix, and regular interest payments leave managers less spare cash to waste. It can also go too far. With 2.83 times leverage, a bad year has much less room. A move in the other direction, issuing shares to repay debt, usually **dilutes** EPS but may protect a company from distress.' },
      { h3: 'Reorganisation' },
      { p: 'When a company cannot pay, value is shared by **priority**. Secured lenders come first, up to the value of their security, then unsecured creditors, then shareholders. A lower class normally receives something only when the class above is paid in full, unless the classes agree otherwise. The job of the plan is to leave debt that the business can carry.' },
      { worked: { title: 'Worked example: who gets what in a reorganisation', setup: 'Strand Shipping owes 350 to secured lenders and 500 to unsecured bondholders. Its EBITDA is 80, and similar companies are worth 7.5 times EBITDA.',
        steps: [
          'Value of the business as a going concern: `80 × 7.5 = 600`',
          'Leverage before: `(350 + 500) ÷ 80 = 10.6` times, far too much',
          'Secured lenders keep their 350 loan in full. Left for others: `600 − 350 = 250`',
          'Bondholders swap 500 for 50 of new notes and all the new shares, worth `600 − 350 − 50 = 200`. Recovery: `250 ÷ 500 = **50%**`',
          'Old shareholders receive nothing',
          'Leverage after: `(350 + 50) ÷ 80 = 5.0` times'
        ],
        answer: 'The business did not change; the claims on it did. The bondholders are now the owners. If a break-up would raise only 420, liquidation would give them just 70, so they prefer the reorganisation.' } },
      { p: 'The class whose claim is only partly covered, here the bondholders, holds the **fulcrum security**: it is where value runs out, and it normally ends up owning the company. Investors who want control of a troubled business buy that class of debt before the plan is agreed.' },
      { trap: 'A balance sheet restructuring can improve one ratio while the economics stand still. Ask what obligation replaced the one that disappeared: rent for debt, or interest for equity.' },
      { key: 'Balance sheet actions change who finances the company, not what it earns: measure the true cost of the new money and count leases and debt together.' }
    ] },

    { id: 'leveraged-buyout', h: 'Leveraged buyouts: where the return comes from', los: [2, 6], blocks: [
      { p: 'Imagine that Calder never bids and that **Fenwick Capital**, a private equity fund, buys Tarn at the same $24.00 a share. Fenwick has no pump business to merge with it, so there are no synergies. It must earn its return in other ways. A good LBO target has steady cash flow, low debt, modest investment needs and something to improve.' },
      { table: { caption: 'Uses and sources in the buyout of Tarn', head: ['Uses', 'Amount', 'Sources', 'Amount'], rows: [
        ['Buy the shares', '1,080', 'New debt at 8%: `5.5 × 120`', '660'],
        ['Repay old debt', '200', 'Tarn’s own cash', '50'],
        ['Fees', '30', 'Fenwick’s equity', '600'],
        ['**Total**', '**1,310**', '**Total**', '**1,310**']
      ] } },
      { p: 'Tarn’s net debt goes from `150 ÷ 120 = 1.25` times EBITDA to 5.5 times overnight. The plan is to use every spare dollar of cash flow to repay it, a practice called a **cash sweep**, and to sell the company after five years.' },
      { table: { caption: 'Cash flow used to repay debt', head: ['Year', '1', '2', '3', '4', '5'], rows: [
        ['EBITDA', '130', '140', '152', '165', '180'],
        ['Interest: 8% of opening debt', '52.80', '50.77', '48.01', '44.37', '39.74'],
        ['Tax: 25% of (EBITDA − D&A of 30 − interest)', '11.80', '14.81', '18.50', '22.66', '27.57'],
        ['Capital expenditure and working capital', '40', '40', '40', '40', '40'],
        ['Cash used to repay debt', '25.40', '34.42', '45.49', '57.97', '72.70'],
        ['Debt at year end', '634.60', '600.18', '554.69', '496.72', '424.02']
      ] } },
      { p: 'Follow year 1: `130 − 52.80 − 11.80 − 40 = 25.40`, so debt falls to `660 − 25.40 = 634.60`. Next year’s interest is a little lower, which leaves a little more to repay with. The effect builds on itself.' },
      { formula: 'MOIC = Exit equity ÷ Equity invested; IRR = MOIC^(1/n) − 1', tex: '\\text{MOIC} = \\frac{\\text{Exit equity}}{\\text{Equity invested}} \\qquad \\text{IRR} = \\text{MOIC}^{1/n} - 1', name: 'Return measures in a buyout', vars: [['MOIC', 'multiple of invested capital'], ['IRR', 'internal rate of return a year'], ['n', 'years held']], where: 'The short form for IRR works only when there is one payment in at the start and one payment out at the end.' },
      { worked: { title: 'Worked example: Fenwick’s return', setup: 'After five years Fenwick sells Tarn for 10 times EBITDA. It paid `1,230 ÷ 120 = 10.25` times.',
        steps: [
          'Exit enterprise value: `10 × 180 = 1,800`',
          'Exit equity: `1,800 − 424.02 = 1,375.98`',
          'MOIC: `1,375.98 ÷ 600 = **2.29**` times',
          'IRR: `2.2933^(1/5) − 1 = **18.1%**` a year'
        ],
        answer: 'Fenwick more than doubles its money and earns 18.1% a year, without synergies and at a slightly lower exit multiple than it paid.' } },
      { h3: 'Three sources of return' },
      { p: 'The gain on equity is `1,375.98 − 600 = 775.98`. Every LBO return can be split into growth in EBITDA, change in the multiple, and debt repaid from cash flow.' },
      { fig: { type: 'bars', title: 'Most of Fenwick’s gain comes from growing EBITDA', unit: '', dp: 1, items: [['EBITDA growth', 615, '`(180 − 120) × 10.25`'], ['Debt repaid', 236, '`660 − 424.0`'], ['Change in multiple', -45, '`(10 − 10.25) × 180`'], ['Fees', -30, 'paid at the start']], note: 'In millions of dollars. The four parts add to 776.0.' } },
      { h3: 'What the debt does' },
      { p: 'Debt does not make Tarn a better business. It makes Fenwick’s slice smaller, so the same gain is spread over less equity, and the interest is tax-deductible within the limits set by local law. It also works in reverse, as the next case shows.' },
      { worked: { title: 'Worked example: the same buyout when growth never comes', setup: 'EBITDA stays at 120 for five years, and the exit multiple is 8. The debt schedule, worked the same way, leaves 559.10 of debt at the end of year 5.',
        steps: [
          'Exit enterprise value: `8 × 120 = 960`',
          'Exit equity: `960 − 559.10 = 400.90`',
          'MOIC: `400.90 ÷ 600 = **0.67**`. IRR: `0.6682^(1/5) − 1 = **−7.7%**`'
        ],
        answer: 'The business lost 22% of its enterprise value, from 1,230 to 960, but Fenwick lost 33% of its equity. Leverage enlarges both outcomes.' } },
      { p: 'From here you can also ask what the most is that a private equity buyer could pay. Set the required IRR, say 20% to 25%, work back from the exit equity to the equity it can invest today, and add the debt it can raise. That **LBO price** is often used as a floor in a sale process: a trade buyer with synergies should be able to beat it.' },
      { worked: { title: 'Worked example: the most Fenwick could pay for a 20% return', setup: 'Keep the debt at 660, so exit equity stays at 1,375.98.',
        steps: [
          'Equity it can invest: `1,375.98 ÷ 1.20^5 = 552.98`',
          'Total funds: `552.98 + 660 + 50 = 1,262.98`',
          'Left for the shares after repaying debt and fees: `1,262.98 − 200 − 30 = 1,032.98`',
          'Per share: `1,032.98 ÷ 45 = **22.96**`'
        ],
        answer: 'At a 20% target Fenwick stops at $22.96, below Calder’s $24.00. Calder can pay more because it has synergies.' } },
      { trap: 'Exit equity is exit enterprise value minus **net debt remaining at exit**, not the debt raised at the start. Using 660 instead of 424.02 understates the return.' },
      { key: 'A buyout earns its return from EBITDA growth, debt repayment and any rise in the multiple; debt magnifies the result in both directions.' }
    ] },

    { id: 'value-for-whom', h: 'Putting it together: which actions create value, and for whom', los: [4, 5, 6], blocks: [
      { p: 'All the actions have now been put through the same five steps. Set them side by side, and it becomes clear that no single ratio can tell you which was a good idea.' },
      { table: { caption: 'Every action compared with Calder today: EPS $1.95, leverage 1.33, WACC 8.86%', head: ['Action', 'EPS', 'Net debt ÷ EBITDA', 'WACC', 'Value for Calder’s holders'], rows: [
        ['Buy 30% of Vesper', '$1.948', '1.83', '8.88%', '30 paid above market; needs a strategic benefit'],
        ['BlueLoop joint venture', '$1.90, then $2.01', '1.40', '8.86%', '+40'],
        ['Buy Tarn, full synergies', '$2.114', '2.08', '8.94%', '+78 against market value, before fees'],
        ['Sell Testing at 2,500', '$1.86', '0.76', '9.26%', '−156'],
        ['Spin off Testing', '$1.855 combined', '1.12 (Calder)', '9.20% (Calder)', '+108'],
        ['Close two factories', '$2.175 at full saving', 'Falls as profit rises', 'About the same', '+51'],
        ['Recapitalisation', '$2.10', '2.83', '8.87%', 'About zero, plus or minus the effect of more debt']
      ] } },
      { p: 'Read down the EPS column and then the value column. The spin off lowers EPS and creates value. The recapitalisation raises EPS by 7.7% and creates little or none. The exam likes exactly these mismatches, and the explanation is always the same: EPS ignores risk, ignores the capital used, and says nothing about the multiple investors will pay.' },
      { h3: 'A check on return: does the investment beat its cost of capital?' },
      { p: 'For anything that uses capital, compare its after-tax operating profit with the money invested. This **return on invested capital (ROIC)** should in time exceed the WACC that suits the risk.' },
      { worked: { title: 'Worked example: ROIC on Tarn', setup: 'Tarn’s EBIT is 90 and full synergies add 50. Leave out the amortisation of customer relationships, which costs no cash. Capital invested is the 1,230 plus 20 of fees.',
        steps: [
          'After-tax operating profit: `(90 + 50) × 0.75 = 105`',
          'ROIC: `105 ÷ 1,250 = **8.4%**`',
          'Compare with a discount rate of 9% for Tarn'
        ],
        answer: 'On today’s profit plus synergies the return is just short of the cost of capital. The deal only pays because Tarn is expected to grow. If the growth in the DCF failed to appear, the accretive deal would be destroying value.' } },
      { h3: 'Who gains, who loses' },
      { table: { caption: 'The usual pattern for each group', head: ['Action', 'Often gains', 'Often loses or carries the risk'], rows: [
        ['Acquisition', 'Target’s shareholders, through the premium', 'Acquirer’s shareholders if synergies fall short; its lenders if debt rises'],
        ['Equity investment, joint venture', 'Both sides if each brings something scarce', 'The partner with less control or a weaker contract'],
        ['Sale', 'Whoever has the stronger bargaining position', 'A seller in a hurry; a buyer who overpays'],
        ['Spin off', 'Shareholders, if the discount closes', 'Lenders, whose security is now a smaller company'],
        ['Cost restructuring', 'Shareholders for a time, then customers', 'Employees and local suppliers'],
        ['Leveraged recapitalisation', 'Shareholders who receive cash', 'Existing lenders, who now hold riskier claims'],
        ['Reorganisation', 'Creditors, against the alternative of liquidation', 'Old shareholders, and junior creditors in part']
      ] } },
      { p: 'Notice the lenders. Many actions move value from lenders to shareholders without creating any. A sudden rise in leverage lowers the price of existing bonds, because the same promise is now less safe. That is why loan agreements often limit debt, restrict asset sales, or let lenders demand repayment if control changes.' },
      { h3: 'Signs that an action will create value' },
      { list: [
        '**A clear source.** Someone can say in one sentence where the extra cash flow comes from.',
        '**A price that leaves something.** The premium is smaller than a cautious estimate of the synergies.',
        '**Fit and focus.** The buyer knows the industry, or the seller is leaving one it does not know.',
        '**Sound financing.** Leverage would still be bearable if the first two years went badly.',
        '**A record of delivery.** Management met its targets last time.'
      ] },
      { h3: 'A method for exam vignettes' },
      { list: [
        '**Name the action and motive** in the first reading, and note the closing date.',
        '**Write down the before figures:** EPS, net debt, EBITDA, share count.',
        '**Mark each figure as equity or enterprise.** P/E and price per share are equity; EV ÷ EBITDA and transaction value are enterprise.',
        '**Update only what changes:** financing first, then EBITDA, D&A, interest, tax and shares.',
        '**Separate one-off items** from lasting ones, and full-year effects from part-year ones.',
        '**Finish with value:** synergies against premium, after-tax proceeds against value given up, or NPV.'
      ] },
      { trap: 'If an option says an action is good **because** it is accretive, or bad **because** it is dilutive, be suspicious. The reason must be about cash flow, risk and price.' },
      { key: 'Value comes from more cash flow, less risk or a better price, never from EPS arithmetic; always ask who receives the gain and who has taken on the risk.' }
    ] }
  ],
  recap: [
    'Restructurings are investment actions (equity investment, joint venture, acquisition), divestment actions (sale, spin off) and restructuring actions (cost, balance sheet, reorganisation); a leveraged buyout combines several.',
    'The first look asks what, why, how big and when; a transaction above about 10% of the issuer’s enterprise value is usually treated as large, and a change of strategy matters at any size.',
    'Deals come in waves when share prices are high, debt is cheap, confidence is strong or an industry is hit by a shock.',
    'Comparable companies give a trading value, so add a takeover premium; comparable transactions and premium paid analysis already include it.',
    'DCF gives a standalone value; adding the present value of synergies gives the most a buyer should pay.',
    'Target holders gain the premium, acquirer holders gain synergies minus the premium, and paying in shares makes both sides share the risk.',
    'Model every action in the same order: financing, income statement, shares and EPS, leverage, cost of capital.',
    'Under the equity method, stakes and joint ventures add a share of net income but no EBITDA, so leverage ratios can worsen without any loss of value.',
    'In an acquisition, goodwill is the price less the fair value of net identifiable assets, and the target’s own equity disappears.',
    'A share-funded deal without synergies is accretive when the P/E paid is below the acquirer’s P/E, which is arithmetic and not value.',
    'Judge a sale on after-tax proceeds plus what remains, and a spin off on the value of both companies per original share.',
    'A cost programme is worth its after-tax savings, for as long as they last, less the cost of achieving them.',
    'A sale and leaseback or a recapitalisation changes financing; count leases as debt and expect WACC to move little.',
    'Buyout returns come from EBITDA growth, debt repayment and a change in the multiple, and debt enlarges gains and losses alike.'
  ],
  formulas: [
    ['Materiality by size', 'Relative size = Transaction value ÷ Enterprise value of the issuer'],
    ['Value per share from EV ÷ EBITDA', 'Value per share = (Multiple × EBITDA − Net debt) ÷ Shares'],
    ['Takeover premium', 'PRM = (DP − SP) ÷ SP'],
    ['Deal price from a premium', 'DP = SP × (1 + PRM)'],
    ['Target holders’ gain', 'TP = P_T − V_T'],
    ['Acquirer holders’ gain', 'Gain = S − (P_T − V_T)'],
    ['Combined company value', 'V_C = V_A + V_T + S − C'],
    ['Accretion or dilution', 'Accretion = Pro forma EPS ÷ EPS before − 1'],
    ['Leverage', 'Leverage = (Debt − Cash) ÷ EBITDA'],
    ['WACC', 'WACC = w_e × r_e + w_d × r_d × (1 − t)'],
    ['Unlevering and relevering beta', 'β_a = β_e ÷ [1 + (1 − t) × (D ÷ E)]; β_e = β_a × [1 + (1 − t) × (D ÷ E)]'],
    ['Goodwill', 'Goodwill = Price − Fair value of net identifiable assets'],
    ['Gain from a sale', 'Gain = Value of what remains + After-tax proceeds − Value before'],
    ['Buyout returns', 'MOIC = Exit equity ÷ Equity invested; IRR = MOIC^(1/n) − 1']
  ],
  glossary: [
    ['Accretion', 'A rise in EPS caused by a corporate action; a fall is dilution.'],
    ['Bootstrap effect', 'A rise in EPS that comes only from buying a company with a lower P/E, with no value created.'],
    ['Comparable company analysis', 'Valuing a target with the trading multiples of similar listed companies, then adding a takeover premium.'],
    ['Comparable transaction analysis', 'Valuing a target with the multiples paid in past takeovers, which already include a premium.'],
    ['Conglomerate discount', 'The amount by which a group’s value falls short of the sum of its businesses valued separately.'],
    ['Cost restructuring', 'A programme that lowers operating costs for good, usually after a one-off charge.'],
    ['Dis-synergies', 'Extra costs that appear when businesses are separated.'],
    ['Exchange ratio', 'The number of acquirer shares offered for each target share.'],
    ['Fulcrum security', 'The class of debt where value runs out in a reorganisation, which usually becomes the new equity.'],
    ['Goodwill', 'The part of an acquisition price left over after identifiable net assets are recorded at fair value.'],
    ['Joint venture', 'A separate business that two or more companies set up and control together.'],
    ['Leveraged buyout', 'The purchase of a company mostly with debt that its own cash flow must repay.'],
    ['Leveraged recapitalisation', 'Borrowing to pay a special dividend or buy back shares, raising debt and lowering equity.'],
    ['Material', 'Large enough, or different enough from the current strategy, to change an analyst’s view of a company.'],
    ['Pro forma', 'Restated as if an action had already taken place.'],
    ['Reorganisation', 'A court-supervised process in which a company keeps trading while its debts are renegotiated.'],
    ['Sale and leaseback', 'Selling an asset and renting it back at once, so it becomes a source of finance.'],
    ['Spin off', 'Distributing shares in a business to the parent’s existing shareholders, with no purchase price.'],
    ['Stranded costs', 'Shared costs left with the parent after a business leaves.'],
    ['Synergies', 'Extra cash flow that exists only because two businesses are combined.'],
    ['Takeover premium', 'The amount paid for a target above its unaffected market value.'],
    ['Unaffected price', 'The target’s last share price before news or rumours of a bid.']
  ],
  checks: [
    ['4500+1000-200', '5,300'], ['5300/600', '8.83'], ['1230/5300*100', '23.2'], ['300/5300*100', '5.7'],
    ['(8.1+8.9+8.2+8.8)/4', '8.50'], ['(1.25+1.36+1.22+1.37)/4', '1.30'], ['(14.2+15.9+14.4+15.5)/4', '15.0'],
    ['(120-30-12)*0.75/45', '1.30'], ['(8.5*120-150)/45', '19.33'], ['(1.3*800-150)/45', '19.78'], ['15*1.3', '19.50'],
    ['((8.5*120-150)/45+(1.3*800-150)/45+19.5)/3', '19.54'], ['((8.5*120-150)/45+(1.3*800-150)/45+19.5)/3*1.3', '25.40'],
    ['(9.9+10.4+10.2+11.5)/4', '10.50'], ['(1.48+1.6+1.52+1.72)/4', '1.58'], ['(17.6+19+18.2+20.4)/4', '18.80'], ['(26+31+28+35)/4', '30'],
    ['(10.5*120-150)/45', '24.67'], ['(1.58*800-150)/45', '24.76'], ['18.8*1.3', '24.44'], ['(1110/45+1114/45+24.44)/3', '24.62'],
    ['18*1.3', '23.40'], ['3/21*100', '14.3'], ['6/18*100', '33.3'],
    ['98*.75+30-36-5', '62.50'], ['105*.75+31-37-5', '67.75'], ['112*.75+32-38-5', '73.00'], ['118*.75+33-39-5', '77.50'], ['123*.75+34-40-5', '81.25'],
    ['62.5/1.09', '57.34'], ['67.75/1.09**2', '57.02'], ['73/1.09**3', '56.37'], ['77.5/1.09**4', '54.90'], ['81.25/1.09**5', '52.81'],
    ['62.5/1.09+67.75/1.09**2+73/1.09**3+77.5/1.09**4+81.25/1.09**5', '278.44'], ['81.25*1.025/.065', '1,281.25'], ['81.25*1.025/.065/1.09**5', '832.72'],
    ['62.5/1.09+67.75/1.09**2+73/1.09**3+77.5/1.09**4+81.25*(1+1.025/.065)/1.09**5', '1,111.17'],
    ['62.5/1.09+67.75/1.09**2+73/1.09**3+77.5/1.09**4+81.25*(1+1.025/.065)/1.09**5-150', '961.17'],
    ['(62.5/1.09+67.75/1.09**2+73/1.09**3+77.5/1.09**4+81.25*(1+1.025/.065)/1.09**5-150)/45', '21.36'],
    ['37.5/.09', '416.67'], ['-30/1.09', '−27.52'], ['(30+37.5/.09)/1.09**2', '375.95'], ['-30/1.09+(30+37.5/.09)/1.09**2', '348.43'], ['348.43/45', '7.74'], ['(961.17+348.43)/45', '29.10'],
    ['(8.1*120-150)/45', '18.27'], ['(8.9*120-150)/45', '20.40'], ['(8.1*120-150)/45*1.3', '23.75'], ['(8.9*120-150)/45*1.3', '26.52'], ['(9.9*120-150)/45', '23.07'], ['(11.5*120-150)/45', '27.33'], ['18*1.26', '22.68'], ['18*1.35', '24.30'],
    ['(62.5/1.095+67.75/1.095**2+73/1.095**3+77.5/1.095**4+81.25*(1+1.02/.075)/1.095**5-150)/45', '18.37'], ['(62.5/1.085+67.75/1.085**2+73/1.085**3+77.5/1.085**4+81.25*(1+1.03/.055)/1.085**5-150)/45', '25.43'],
    ['24*45-18*45', '270'], ['348.43-270', '78.43'], ['270/348.43*100', '77'], ['.6*348.43', '209.06'], ['.6*348.43-270', '−60.94'], ['961.17+348.43-1080', '229.60'], ['961.17-810', '151.17'],
    ['4500+810+348.43', '5,658.43'], ['5658.43/186', '30.42'], ['36*5658.43/186', '1,095.18'], ['36*5658.43/186-810', '285.18'], ['150*5658.43/186-4500', '63.25'],
    ['(600-160-50)*.75', '292.5'], ['292.5/150', '1.95'], ['800/600', '1.33'], ['4500/5500*100', '81.82'], ['4500/5500*10+1000/5500*3.75', '8.86'], ['1.2/(1+.75*1000/4500)', '1.0286'],
    ['(300/270-1)*100', '11.1'], ['300-150', '150'], ['300*.055*.75', '12.375'], ['292.5+12-12.375', '292.125'], ['292.125/150', '1.9475'], ['(292.125/150/1.95-1)*100', '−0.13'], ['5.5*.75', '4.125'], ['1100/600', '1.83'],
    ['1.2/(1+.75*1000/4500)*(1+.75*1300/4500)', '1.2514'], ['4+5*1.2/(1+.75*1000/4500)*(1+.75*1300/4500)', '10.257'], ['4500/5800*100', '77.59'], ['4500/5800*(4+5*1.2/(1+.75*1000/4500)*(1+.75*1300/4500))+1300/5800*4.125', '8.88'],
    ['(292.5-15+7.5)/150', '1.90'], ['(1.9/1.95-1)*100', '−2.6'], ['(292.5-15+24)/150', '2.01'], ['(2.01/1.95-1)*100', '3.1'], ['64*.75/2', '24'], ['800/570', '1.40'], ['3200-90-140+200', '3,170'], ['40/150', '0.27'],
    ['1080+200+20', '1,300'], ['(1080-450)/45', '14'], ['1230/120', '10.25'], ['1230/170', '7.24'], ['1080-(400-50+240-60)', '550'], ['150+1150+1950+240+1050', '4,540'], ['800+60+1750+1930', '4,540'],
    ['(720-210-95)*.75', '311.25'], ['(770-210-95)*.75', '348.75'], ['311.25/165', '1.8864'], ['(311.25/165/1.95-1)*100', '−3.3'], ['348.75/165', '2.1136'], ['(348.75/165/1.95-1)*100', '8.4'], ['1.95*165', '321.75'], ['(1.95*165-311.25)/.75', '14.0'],
    ['1600/720', '2.22'], ['1600/770', '2.08'], ['1600/630', '2.54'], ['150+15*.25', '153.75'],
    ['1.2/(1+.75*1000/4500)*(1+.75*1750/4950)', '1.3013'], ['4+5*1.2/(1+.75*1000/4500)*(1+.75*1750/4950)', '10.506'], ['4950/6700*100', '73.88'], ['4950/6700*(4+5*1.2/(1+.75*1000/4500)*(1+.75*1750/4950))+1750/6700*4.5', '8.94'],
    ['(292.5+58.5-15-48.6)/150', '1.916'], ['336/186', '1.806'], ['(287.4/150/1.95-1)*100', '−1.7'], ['(336/186/1.95-1)*100', '−7.4'], ['43.5/1080*100', '4.03'], ['1080/43.5', '24.8'], ['30/1.95', '15.4'], ['250/112.5', '2.222'], ['(250/112.5/2-1)*100', '11.1'], ['40/(250/112.5)', '18.0'],
    ['300/5600*100', '5.4'], ['2500-.25*(2500-620)-30', '2,000'], ['393*8', '3,144'], ['3144+2000-5300', '−156'], ['(5300-3144-125)/.75', '2,708'], ['(273-25)*.75/100', '1.86'], ['(1.86/1.95-1)*100', '−4.6'], ['300/393', '0.76'], ['2844/100', '28.44'],
    ['1.1*(1+.75*500/2844)', '1.2450'], ['4+5*1.1*(1+.75*500/2844)', '10.225'], ['2844/3344*100', '85.05'], ['2844/3344*(4+5*1.1*(1+.75*500/2844))+500/3344*3.75', '9.26'],
    ['(192*12-400)/50', '38.08'], ['(393*8-440)/150', '18.03'], ['(393*8-440)/150+(192*12-400)/150', '30.72'], ['192*12+393*8-5300-40', '108'], ['108/150', '0.72'], ['108/4500*100', '2.4'], ['5600-192*12-393*8', '152'],
    ['(393-120-30)*.75', '182.25'], ['182.25/150', '1.215'], ['(192-40-24)*.75/50', '1.92'], ['1.215+1.92/3', '1.855'], ['(1.855/1.95-1)*100', '−4.9'], ['(1.215/1.95-1)*100', '−37.7'],
    ['160+650+1250+300', '2,360'], ['520+600+1240', '2,360'], ['440/393', '1.12'], ['400/192', '2.08'],
    ['1.1*(1+.75*600/2704)', '1.2831'], ['4+5*1.1*(1+.75*600/2704)', '10.415'], ['2704/3304*(4+5*1.1*(1+.75*600/2704))+600/3304*3.75', '9.20'], ['.93*(1+.75*400/1904)', '1.0765'], ['1904/2304*(4+5*.93*(1+.75*400/1904))+400/2304*4.5', '8.53'], ['(2264-125)/.75', '2,852'],
    ['11.25/1.09', '10.32'], ['33.75/1.09**2', '28.41'], ['33.75/1.09**3', '26.06'], ['33.75/1.09**4', '23.91'], ['33.75/1.09**5', '21.94'], ['11.25/1.09+33.75*(1.09**-2+1.09**-3+1.09**-4+1.09**-5)', '110.63'], ['11.25/1.09+33.75*(1.09**-2+1.09**-3+1.09**-4+1.09**-5)-60', '50.63'], ['50.63/150', '0.34'],
    ['(292.5-90+11.25)/150', '1.425'], ['303.75/150', '2.025'], ['326.25/150', '2.175'], ['(326.25/292.5-1)*100', '11.5'],
    ['(()=>{let a=0,b=.2;for(let k=0;k<99;k++){const r=(a+b)/2,v=32*(1-(1+r)**-15)/r+300/(1+r)**15;if(v>400)a=r;else b=r}return a*100})()', '7.0'], ['32*(1-1.06**-15)/.06', '310.8'], ['400/568', '0.70'], ['710.8/600', '1.18'],
    ['(292.5-40.5)/120', '2.10'], ['(2.1/1.95-1)*100', '7.7'], ['1700/600', '2.83'], ['1.2/(1+.75*1000/4500)*(1+.75*1900/3600)', '1.4357'], ['3600/5500*(4+5*1.2/(1+.75*1000/4500)*(1+.75*1900/3600))+1900/5500*4.5', '8.87'],
    ['850/80', '10.6'], ['250/500*100', '50'], ['400/80', '5.0'], ['420-350', '70'],
    ['660*1.08-130+(130-30-52.8)*.25+40', '634.60'], ['(()=>{let D=660;for(const e of [130,140]){const i=.08*D;D-=e-i-.25*(e-30-i)-40}return D})()', '600.18'], ['(()=>{let D=660;for(const e of [130,140,152]){const i=.08*D;D-=e-i-.25*(e-30-i)-40}return D})()', '554.69'], ['(()=>{let D=660;for(const e of [130,140,152,165]){const i=.08*D;D-=e-i-.25*(e-30-i)-40}return D})()', '496.72'], ['(()=>{let D=660;for(const e of [130,140,152,165,180]){const i=.08*D;D-=e-i-.25*(e-30-i)-40}return D})()', '424.02'],
    ['1375.98/600', '2.29'], ['((1375.98/600)**.2-1)*100', '18.1'], ['615+660-424.02-45-30', '775.98'],
    ['(()=>{let D=660;for(let k=0;k<5;k++){const i=.08*D;D-=120-i-.25*(90-i)-40}return D})()', '559.10'], ['400.90/600', '0.67'], ['((400.90/600)**.2-1)*100', '−7.7'], ['(1-960/1230)*100', '22'], ['(1-400.90/600)*100', '33'],
    ['1375.98/1.2**5', '552.98'], ['(1375.98/1.2**5+660+50-230)/45', '22.96'], ['140*.75/1250*100', '8.4']
  ]
});
