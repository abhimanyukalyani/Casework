/* Level I Corporate Issuers, Learning Module 3: Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits.
   Original teaching text written for this site. */
LESSON('r1-corp-03', {
  minutes: 80,
  why: 'A company is run by people who mostly spend other people’s money. This chapter shows where that arrangement goes wrong, who can be hurt, and which rules, votes, contracts and checks keep it honest. You finish able to read a company’s governance the way an analyst does: spot the conflict, look for the mechanism that controls it, and judge what it means for risk and value. Equity and credit analysis both lean on it later.',
  before: ['r1-corp-01', 'r1-corp-02'],
  outcomes: [
    'Describe the principal-agent relationship and the conflicts that can arise between a company’s stakeholder groups',
    'Describe corporate governance and the mechanisms that manage stakeholder relationships and reduce the risks that come with them',
    'Describe the potential risks of poor corporate governance and stakeholder management, and the benefits of doing both well'
  ],
  sections: [
    { id: 'principal-and-agent', h: 'Principals, agents and why trust is not enough', los: [0], blocks: [
      { p: 'You own a flat in another city and pay a letting agent to look after it. You want a good tenant, a fair rent and low repair bills. The agent wants an easy life and a commission. Most days those wishes agree. Now and then they do not: the agent picks a friend’s expensive plumber, and you, far away, never find out.' },
      { def: ['Principal-agent relationship', 'An arrangement in which one party (the **principal**) relies on another (the **agent**) to act on the principal’s behalf. The agent is expected to put the principal’s interests first.'] },
      { p: 'Companies are full of these arrangements. Shareholders own the company but do not run it, so they elect a **board of directors** to look after their interests. The board appoints **managers** to run the business each day. The board is the shareholders’ agent, and managers are agents of the board and, through it, of the shareholders.' },
      { fig: { type: 'flow', title: 'A chain of principals and agents inside a company', steps: [['Shareholders', 'Own the shares, elect the board'], ['Board of directors', 'Hires, pays and oversees the managers'], ['Managers', 'Run the business and direct the staff'], ['Employees', 'Carry out the work']], note: 'Each box is an agent of the box before it. A conflict can appear at every arrow.' } },
      { h3: 'Two ingredients of a conflict' },
      { list: [
        '**Different interests.** The agent gains from something that costs the principal. A bigger company may mean a bigger salary for the chief executive even if it means a lower share price for the owners.',
        '**Different information.** The agent knows more than the principal about what is really happening. This is called **information asymmetry**, and it lets the agent act on the different interest without being caught.'
      ] },
      { p: 'You need both for real trouble. If interests matched perfectly, the hidden information would do no harm. If the principal could see everything at no cost, the agent could not get away with much. So almost every remedy in this chapter does one of two jobs: it **aligns interests** or it **reduces the information gap**.' },
      { h3: 'Agency costs' },
      { p: 'Problems that come from this split are **agency problems**, and what they cost the principal are **agency costs**. Some are direct: paying auditors, running a board, writing contracts. Others are indirect: good projects never started, bad ones waved through, investors who stay away.' },
      { table: { caption: 'Agency costs, with the letting agent and a company side by side', head: ['Type of cost', 'Your flat', 'A listed company'], rows: [
        ['Watching the agent', 'You fly in to inspect', 'Board fees, external audit, investor meetings'],
        ['The agent proving good faith', 'Agent buys insurance against its own mistakes', 'Managers accept limits, targets and reporting duties'],
        ['Losses that remain anyway', 'The overpriced plumber you never hear about', 'Value lost through poor or selfish decisions']
      ] } },
      { trap: 'Agency costs are not only money that managers take. The fee paid to an honest auditor is an agency cost too, because it exists only because owners cannot see for themselves. Nor can the costs be driven to zero: past some point more checking costs more than it saves.' },
      { key: 'A principal relies on an agent; when interests differ and the agent knows more, agency problems and agency costs follow.' }
    ] },

    { id: 'shareholders-and-managers', h: 'Shareholders against managers', los: [0], blocks: [
      { p: 'Shareholders want the value of their shares to rise, for a level of risk they are happy with. Managers care about that too, but they also care about pay, status, job security and a quiet week. Because a manager’s salary, career and often savings all hang on one company, the manager’s position is quite unlike that of an investor who holds fifty.' },
      { p: 'The gap shows up in five typical ways. Learn the names, because questions often describe the behaviour and ask you to label it.' },
      { table: { caption: 'Five ways managers can drift from shareholders’ interests', head: ['Conflict', 'What it looks like', 'A clue in public documents'], rows: [
        ['Insufficient effort', 'Too little time or attention: weak oversight, avoiding hard choices such as closing a failing unit', 'Chief executive sits on several outside boards'],
        ['Wrong appetite for risk', 'Too timid, or too bold, compared with what owners want', 'Pay that is nearly all salary, or nearly all options'],
        ['Empire building', 'Growing the company for the sake of size', 'Many acquisitions, falling return on capital'],
        ['Entrenchment', 'Making oneself hard to replace', 'Takeover defences, complex projects only the insider understands'],
        ['Self-dealing', 'Using company resources for private gain', 'Lavish perks, deals with the manager’s own businesses']
      ] } },
      { h3: 'Empire building: a worked case' },
      { p: 'Our running company is **Brackwell Foods**, an invented listed biscuit maker. It has 100 million shares at $15 each, so its shares are worth $1,500 million in total (this is its **market capitalisation**). Its yearly revenue is $2,000 million.' },
      { worked: { title: 'Worked example: a deal that is good for the chief executive and bad for the owners', setup: 'Brackwell’s chief executive is paid $1.0 million plus 0.1% of revenue each year, and owns 50,000 shares. The company can buy a snack maker for $300 million in cash. The snack maker is worth $240 million on its own, and joining the two would save costs worth $20 million today. It has revenue of $400 million.',
        steps: [
          'Value received by Brackwell: `240 + 20 = $260` million',
          'Value lost by shareholders: `300 − 260 = **$40**` million',
          'Loss per share: `40 ÷ 100 = **$0.40**`, so the fair share price falls from $15.00 to $14.60',
          'The chief executive’s loss as a shareholder: `50,000 × 0.40 = **$20,000**`',
          'The chief executive’s extra pay: `0.1% × 400,000,000 = **$400,000**`, and that arrives every year'
        ],
        answer: 'Shareholders lose $40 million once. The chief executive loses $20,000 and gains $400,000 a year. Nobody has broken a law. The pay formula rewards size, so size is what the owners get.' } },
      { eg: 'Pay a delivery driver by the kilometre and routes get longer. Pay by the parcel and boxes get left in the rain. People respond to what is measured.' },
      { h3: 'Perks and the small stake' },
      { p: 'Ownership changes behaviour. Suppose a company jet would cost $5 million and give the boss personal pleasure worth $2 million, with no business benefit. An owner with 100% of the shares pays the whole $5 million to enjoy $2 million, so says no. A manager with 5% of the shares bears only `5% × 5 = $0.25` million of the cost and still enjoys all $2 million, so is tempted to say yes.' },
      { h3: 'Risk appetite: too little or too much' },
      { p: 'A shareholder with a wide portfolio (a **diversified** investor) can accept a risky project in one company, because the losers are balanced by winners elsewhere. A manager paid mainly in cash salary cannot. Success brings only thanks; failure may cost the job. That manager tends to be **too cautious**.' },
      { p: 'Say a project has a 50% chance of gaining $60 million and a 50% chance of losing $20 million. Its expected gain is `0.5 × 60 − 0.5 × 20 = $20` million, which diversified owners would like. A salary-only manager may quietly bury it.' },
      { p: '**Stock options** push the other way. A call option on shares gives the holder the right to buy at a fixed price, the **exercise price**. If the share price ends above it, the holder gains the difference. If it ends below, the option simply expires and the holder loses nothing more. Big upside, no matching downside: that can make a manager **too bold**.' },
      { worked: { title: 'Worked example: how options can reward the worse project', setup: 'A Brackwell manager holds options to buy shares at $15.00. Project X would take the share price to $16.00 for certain. Project Y would take it to $22.00 or $8.00 with equal chances.',
        steps: [
          'Shareholders, project X: $16.00 for certain',
          'Shareholders, project Y: `0.5 × 22 + 0.5 × 8 = $15.00` on average, with far more risk',
          'Option holder, project X: `16 − 15 = $1.00` per option',
          'Option holder, project Y: `0.5 × (22 − 15) + 0.5 × 0 = **$3.50**` per option on average'
        ],
        answer: 'Owners prefer X: a higher average and no risk. The option holder prefers Y, because someone else absorbs the $8.00 outcome.' } },
      { trap: 'More share-based pay does not always mean better alignment. Shares fall in value when the price falls, so the manager feels losses. Options can only fall to zero, so they reward risk-taking. When a question says "large option grants", think excessive risk; when it says "mostly fixed salary", think excessive caution.' },
      { p: 'Time also divides the two sides. A bonus based on this year’s profit invites managers to cut research, training or maintenance now and leave the damage for a successor. This is **short-termism**, and it is why well-designed pay looks at several years.' },
      { key: 'Managers can slack, misjudge risk, build empires, dig in or help themselves; look first at how they are paid and how much they own.' }
    ] },

    { id: 'controlling-and-minority', h: 'Controlling owners against minority owners', los: [0], blocks: [
      { p: 'Five friends buy a boat. One owns 60% of it and decides when it sails, who repairs it and that the repairs go to a cousin’s yard. The others own 40% and can only complain. Shareholders can be in conflict with **each other**, not just with managers.' },
      { list: [
        '**Dispersed ownership.** Many small holders, none in control. The main worry is managers doing as they please, because no single owner has enough at stake to watch them closely.',
        '**Concentrated ownership.** One person, family, company or state holds enough votes to control decisions: the **controlling shareholder**. Managers are watched closely, but the main worry moves to the treatment of the **minority shareholders**, everyone else.'
      ] },
      { p: 'When nobody holds much, each small owner thinks "why should I pay to investigate, when everyone shares the benefit?" That is the **free-rider problem**. It explains why the first kind of company drifts, and why big investors matter.' },
      { h3: 'What a controlling owner can do' },
      { list: [
        '**Related-party transactions.** The company trades with another business the controller owns, at prices that suit the controller. This is also called **tunnelling** when it drains value from the company.',
        '**Different goals.** A family may refuse a good takeover offer to keep the name on the door, or hold back a dividend the others need.',
        '**Diluting the others.** New shares are sold cheaply to friends of the controller, shrinking everyone else’s slice.',
        '**Different horizons and risk.** A family with all its wealth in the firm may avoid sensible risks. A short-term fund may push for quick cash.'
      ] },
      { h3: 'One share, one vote, or not' },
      { p: 'The usual rule is **one share, one vote**, so voting power matches money at risk. Under a **dual-class structure** a company has two (or more) classes of share with different voting rights. Founders keep the class with extra votes, often ten a share, and the public buys the class with one vote, or even none. Both classes usually get the same dividend.' },
      { formula: 'Voting share = (Shares held × Votes per share) ÷ Total votes', name: 'Share of the votes', vars: [['Shares held', 'number of shares the holder owns in that class'], ['Votes per share', 'votes attached to each share of that class'], ['Total votes', 'shares times votes per share, added up over all classes']], where: 'With holdings in more than one class, add the votes from each before dividing.' },
      { worked: { title: 'Worked example: Merrow Media’s dual-class shares', setup: 'Merrow Media has 80 million Class A shares with one vote each, held by the public, and 20 million Class B shares with ten votes each, all held by its founder. Dividends per share are the same.',
        steps: [
          'Founder’s share of the money: `20 ÷ (80 + 20) = **20.0%**`',
          'Founder’s votes: `20 × 10 = 200` million',
          'Public votes: `80 × 1 = 80` million',
          'Total votes: `200 + 80 = 280` million',
          'Founder’s share of the votes: `200 ÷ 280 = **71.4%**`'
        ],
        answer: 'A fifth of the money buys nearly three quarters of the votes. The public has 80% of the money at risk and 28.6% of the say.' } },
      { p: 'How small a stake would still control Merrow? Let the founder own `b`% of all shares, each with ten votes, and the public own the other `100 − b`%, each with one vote. Control needs more votes than everybody else.' },
      { worked: { title: 'Worked example: the smallest controlling stake', setup: 'Solve for the stake at which ten-vote shares outvote one-vote shares.',
        steps: [
          'Founder’s votes must beat public votes: `10b > 100 − b`',
          'Add `b` to both sides: `11b > 100`',
          'Divide by 11: `b > **9.09**`'
        ],
        answer: 'With ten votes a share, anything over 9.09% of the shares gives a majority of the votes. With one vote a share it would take more than 50%.' } },
      { fig: { type: 'line', title: 'Ten votes a share turns a small stake into control', x: 'Founder’s share of the money (%)', y: 'Founder’s share of the votes (%)', series: [
        { name: 'Ten votes a share', pts: [[0, 0], [5, 34.5], [10, 52.6], [20, 71.4], [30, 81.1], [40, 87.0], [50, 90.9]] },
        { name: 'One vote a share', dash: true, pts: [[0, 0], [5, 5], [10, 10], [20, 20], [30, 30], [40, 40], [50, 50]] }
      ], marks: [{ x: 20, y: 71.4, label: 'Merrow', below: true }], note: 'The distance between the lines is control without matching money at risk.' } },
      { h3: 'Why the gap matters' },
      { worked: { title: 'Worked example: a related-party deal at Merrow', setup: 'Merrow buys printing from a private firm that the founder owns outright, and pays $12 million a year more than the market price. Ignore tax.',
        steps: [
          'The founder’s private firm gains $12.0 million',
          'As a 20% owner of Merrow, the founder bears `20% × 12 = $2.4` million of the cost',
          'Founder’s net gain: `12 − 2.4 = **$9.6**` million a year',
          'Public shareholders bear `80% × 12 = **$9.6**` million, or `9.6 ÷ 80 = $0.12` per Class A share'
        ],
        answer: 'Nothing is created. $9.6 million simply moves from the minority to the founder each year, and 71.4% of the votes lets the founder approve it, unless the rules bar interested holders from voting.' } },
      { p: 'A dual-class structure is not proof of bad faith. Defenders say it protects a founder’s long-term plan from impatient investors, and buyers know the terms when they buy. The analyst’s point is narrower: the wider the gap between votes and money, the less it costs the controller to be wrong or selfish, and the harder it is for others to object.' },
      { trap: 'Keep the two directions straight. **Dispersed** ownership points to shareholder versus manager conflict. **Concentrated** ownership (including control through extra votes) points to controlling versus minority conflict.' },
      { key: 'A controller can take private benefits at the minority’s expense, and dual-class shares make that cheaper by separating votes from money at risk.' }
    ] },

    { id: 'creditors-and-shareholders', h: 'Creditors against shareholders', los: [0], blocks: [
      { p: 'You lend a friend $90 to run a market stall. The most you can ever get back is $90 plus the agreed interest. If the stall makes a fortune, your friend keeps the rest. So you hope for a careful stall, and your friend, once your money is in the till, may fancy something wilder.' },
      { p: '**Creditors** are those the company owes: banks, bondholders and suppliers who have not yet been paid. As the last chapter explained, their claim is fixed and comes first, while shareholders get whatever is left. Limited liability means shareholders can lose what they put in, but no more. So they enjoy all the upside of extra risk and share only part of the downside.' },
      { worked: { title: 'Worked example: who gains when risk goes up', setup: 'A company has cash of $100 million and nothing else, and owes creditors $90 million in one year. It can choose the safe plan, worth $104 million in a year for certain, or the risky plan, worth $150 million or $40 million with equal chances. Creditors are paid first.',
        steps: [
          'Safe plan: creditors get $90 million; shareholders get `104 − 90 = $14` million',
          'Risky plan, good result: creditors get $90 million; shareholders get `150 − 90 = $60` million',
          'Risky plan, bad result: creditors get all $40 million; shareholders get 0',
          'Risky plan, creditors on average: `0.5 × 90 + 0.5 × 40 = **$65**` million',
          'Risky plan, shareholders on average: `0.5 × 60 + 0.5 × 0 = **$30**` million',
          'Whole company on average: `0.5 × 150 + 0.5 × 40 = $95` million, which is less than the safe $104 million'
        ],
        answer: 'The risky plan destroys $9 million of value on average, yet shareholders expect $16 million more. Creditors expect $25 million less: they pay for the loss and for the shareholders’ gain.' } },
      { fig: { type: 'bars', title: 'Expected payoffs: the risky plan moves value from creditors to shareholders', unit: 'million', items: [['Shareholders, safe plan', 14], ['Shareholders, risky plan', 30], ['Creditors, safe plan', 90], ['Creditors, risky plan', 65]] } },
      { p: 'Swapping safe assets for risky ones after the loan is made is called **asset substitution**. It tempts most when a company is close to trouble, because by then shareholders have little left to lose.' },
      { h3: 'More debt and bigger payouts' },
      { p: 'Shareholders can also gain at creditors’ expense without touching the business plan. The company can borrow more, or pay cash out as dividends and **share buybacks** (the company buying its own shares). Either way less is left to protect the lenders who were there first.' },
      { p: 'Two ratios track this. **EBITDA** is earnings before interest, taxes, depreciation and amortisation, a rough measure of yearly operating cash earnings. **Debt to EBITDA** says how many years of those earnings the debt equals. **Interest cover** says how many times earnings cover the interest bill. Lenders like the first low and the second high.' },
      { worked: { title: 'Worked example: Brackwell borrows to pay a special dividend', setup: 'Brackwell has EBITDA of $240 million and debt of $360 million at 6% interest. Management proposes to borrow another $480 million at 6% and pay it all to shareholders.',
        steps: [
          'Debt to EBITDA before: `360 ÷ 240 = **1.5**` times',
          'Debt after: `360 + 480 = $840` million, so the ratio is `840 ÷ 240 = **3.5**` times',
          'Interest before: `6% × 360 = $21.6` million, covered `240 ÷ 21.6 = **11.1**` times',
          'Interest after: `6% × 840 = $50.4` million, covered `240 ÷ 50.4 = **4.8**` times'
        ],
        answer: 'Shareholders receive `480 ÷ 100 = $4.80` a share in cash. Existing lenders get the same 6% as before for a much riskier loan, so the market value of what they hold falls.' } },
      { table: { caption: 'The same decision seen from both sides', head: ['Decision', 'Shareholders', 'Creditors'], rows: [
        ['Riskier projects', 'Often favour: unlimited upside', 'Oppose: capped upside, real downside'],
        ['More borrowing', 'Favour if it lifts returns', 'Oppose: more claims, higher default risk'],
        ['Higher dividends, buybacks', 'Favour: cash in hand', 'Oppose: less cushion'],
        ['Issuing new shares', 'May oppose: their slice is diluted', 'Favour: more cushion']
      ] } },
      { trap: 'Creditors do not share in success. If an answer says bondholders benefit when a company doubles its profit through a risky venture, be careful: they get the same interest and the same repayment. At best the debt becomes a little safer.' },
      { key: 'Fixed claims prefer safety and residual claims can prefer risk, so more risk, more debt and bigger payouts can shift value from creditors to shareholders.' }
    ] },

    { id: 'wider-conflicts', h: 'Conflicts with everyone else', los: [0], blocks: [
      { p: 'The previous chapter introduced the full list of **stakeholders**: anyone with an interest in the company, not only investors. Their interests clash too, and often a gain for one group is a cost for another. A pay rise pleases staff and trims profit. A price cut pleases customers and squeezes suppliers.' },
      { table: { caption: 'Common conflicts beyond investors', head: ['Between', 'Example', 'What can go wrong'], rows: [
        ['Directors and shareholders', 'Directors are friends of the chief executive, or owe their seats to that person', 'Nobody challenges bad ideas'],
        ['Customers and shareholders', 'Cheaper ingredients raise margins but lower quality or safety', 'Recalls, lawsuits, lost loyalty'],
        ['Employees and shareholders', 'Cutting staff or safety budgets to hit a profit target', 'Accidents, strikes, good people leave'],
        ['Suppliers and the company', 'Paying suppliers later and later', 'Supply dries up when it is most needed'],
        ['Customers and suppliers', 'Generous credit to customers delays payment to suppliers', 'Strained supply chain'],
        ['Governments, communities and shareholders', 'Aggressive tax planning, pollution', 'Fines, tighter rules, loss of the right to operate']
      ] } },
      { eg: 'Brackwell changes to a cheaper oven cleaner and saves $1 million a year. If it leaves traces in the biscuits, customers are harmed, supermarkets drop the brand, staff lose shifts and the regulator visits. One shortcut has touched four groups, and shareholders end up paying too.' },
      { p: 'Notice that shareholders are not always the victims. In several rows they are the ones who gain first, at least for a while. Good stakeholder management means balancing these claims openly, before one group is pushed so far that it walks away, sues or calls in the government.' },
      { p: 'Two views exist on how far to go. The **shareholder view** says managers should serve owners, treating other groups well because it pays. The **stakeholder view** says the board should weigh every group’s interests in their own right. In practice both lead to the same list of tools, which the rest of this chapter describes.' },
      { tip: 'To sort any conflict question quickly, ask: who decides, who gains, and who pays without having been asked? The last one names the injured group.' },
      { key: 'Conflicts run between every pair of stakeholders; managing them is a balancing job, not only a matter of protecting shareholders.' }
    ] },

    { id: 'what-governance-is', h: 'What corporate governance is, and why disclosure comes first', los: [1], blocks: [
      { p: 'If a company were a country, governance would be its constitution: who may decide what, who must be told, who can say no, and how a bad leader is removed. It does not decide which biscuit to bake. It decides how that decision is made and who answers for it.' },
      { def: ['Corporate governance', 'The system of rules, checks, incentives and processes by which a company is directed and controlled. It sets out the rights and duties of owners, directors, managers and other stakeholders and aims to keep their conflicts small.'] },
      { def: ['Stakeholder management', 'Identifying, ranking and understanding the interests of the company’s stakeholder groups, and then communicating and dealing with each of them on that basis.'] },
      { p: 'Four layers of support hold the system up. **Legal:** laws and courts that define rights and enforce them. **Contractual:** agreements with lenders, staff, customers and suppliers. **Organisational:** the company’s own board, committees, controls and codes. **Governmental:** regulators who set rules and check that they are followed.' },
      { table: { caption: 'Map of the mechanisms ahead', head: ['Group being protected', 'Main mechanisms'], rows: [
        ['Shareholders', 'Reporting, meetings and votes, activism, lawsuits, takeovers'],
        ['Creditors', 'Bond contracts, covenants, collateral, creditor committees'],
        ['Shareholders and the company', 'Board of directors and its committees, pay design'],
        ['Employees', 'Labour law, contracts, unions, share plans, codes of conduct'],
        ['Customers and suppliers', 'Contracts, quality standards, public reviews'],
        ['Society', 'Laws, regulation, governance codes, taxes']
      ] } },
      { h3: 'Reporting and transparency' },
      { p: 'Every other mechanism needs information. A vote, a covenant or a lawsuit is useless if nobody knows what is going on. So the first tool is **corporate reporting**: financial statements checked by an independent **external auditor**, notes, and disclosures on strategy, risks, board members, pay, share ownership and deals with related parties.' },
      { p: 'Reporting shrinks information asymmetry. Shareholders can judge managers’ performance and pay, value the shares and decide how to vote. Lenders can check that the promises made to them still hold. And knowing that a deal must be published stops some bad deals from being proposed at all.' },
      { eg: 'A restaurant with an open kitchen stays cleaner than one with a closed door, even on nights when no guest looks in.' },
      { list: [
        '**Prompt and complete.** Results on time, bad news as quickly as good.',
        '**Clear on related parties.** Who the company trades with, on what terms, and who approved it.',
        '**Clear on pay.** What managers earned, what for, and what they could earn next.',
        '**Honestly audited.** An auditor chosen for independence, not one that earns most of its fees from other work for the same managers.'
      ] },
      { trap: 'The external auditor gives reasonable assurance that the statements are free of material misstatement. It does not certify that the strategy is wise, that no fraud exists or that the shares are fairly priced.' },
      { key: 'Governance is the system by which a company is directed and controlled, and transparent, audited reporting is the tool that makes all the others work.' }
    ] },

    { id: 'meetings-and-votes', h: 'Shareholder meetings and voting', los: [1], blocks: [
      { p: 'Owners speak through votes. Most company laws require an **annual general meeting (AGM)**, held once a year after the financial year ends. Shareholders hear the results, ask questions and vote on routine matters such as electing directors and appointing the auditor. An **extraordinary general meeting (EGM)** is called at any other time for something that cannot wait, such as a merger.' },
      { table: { caption: 'Two kinds of resolution', head: ['Resolution', 'Typical subjects', 'Votes needed'], rows: [
        ['Ordinary', 'Electing directors, appointing auditors, approving accounts or dividends', 'Simple majority: more than 50% of votes cast'],
        ['Special (or extraordinary)', 'Changing the company’s constitution, mergers, winding up', 'A **supermajority**, commonly two thirds or 75%']
      ] } },
      { p: 'Exact thresholds and subjects depend on the country and the company’s own rules. The logic is general: the more a decision changes what people bought into, the more agreement it needs.' },
      { def: ['Proxy voting', 'Letting someone else cast your votes. A shareholder who will not attend signs over the vote, with or without instructions, to a named person. Most votes in large listed companies are cast this way.'] },
      { worked: { title: 'Worked example: counting votes at Brackwell', setup: 'Brackwell has 100 million shares with one vote each. Holders of 70 million vote, in person or by proxy. A resolution gets 36 million votes in favour.',
        steps: [
          'Share of votes cast: `36 ÷ 70 = **51.4%**`',
          'Ordinary resolution (over 50% of votes cast): passes',
          'Special resolution at 75%: it would need `75% × 70 = **52.5**` million votes, so it fails'
        ],
        answer: 'Only 36% of all shares said yes, but it is the votes cast that count here. Low turnout hands power to those who show up, so a large holder can win with well under half the shares.' } },
      { h3: 'Electing directors: statutory and cumulative voting' },
      { p: 'Suppose several board seats are up for election. In both systems a holder has shares × seats votes in total. What differs is how they may be used.' },
      { def: ['Statutory (straight) voting', 'Each share gives one vote **per seat**. You may put at most your number of shares on any one candidate, so whoever holds a majority can win every seat.'] },
      { def: ['Cumulative voting', 'You may pile **all** your votes, shares times seats, on one candidate or spread them as you like. A sizeable minority can win at least one seat.'] },
      { worked: { title: 'Worked example: the same minority under both systems', setup: 'Brackwell elects 5 directors. A pension fund holds 20 million of the 100 million shares and wants one seat for its candidate. The holders of the other 80 million back five candidates of their own. Everybody votes.',
        steps: [
          'Statutory: the fund can give its candidate at most 20 million votes. Each rival candidate gets 80 million. The fund wins **0** seats',
          'Cumulative, fund’s total votes: `20 × 5 = 100` million, all placed on one candidate',
          'Cumulative, others’ total votes: `80 × 5 = 400` million',
          'Spread over five candidates: `400 ÷ 5 = **80**` million each',
          'The fund’s candidate has 100 million, more than each rival’s 80 million, and takes one of the five seats'
        ],
        answer: 'With 20% of the shares the fund gets nothing under statutory voting and one seat in five under cumulative voting.' } },
      { fig: { type: 'bars', title: 'Votes for the fund’s candidate and for each rival', unit: 'million', items: [['Statutory: fund’s candidate', 20, 'loses'], ['Statutory: each rival', 80], ['Cumulative: fund’s candidate', 100, 'wins a seat'], ['Cumulative: each rival', 80]] } },
      { p: 'Could the fund win two seats? Splitting 100 million gives 50 million each. The others can put their 400 million on four candidates at `400 ÷ 4 = 100` million each, which beats 50, and a fifth seat goes to only one of the fund’s two. So one seat is its limit if everybody votes sensibly.' },
      { h3: 'How many shares guarantee a seat?' },
      { p: 'Let `S` be all shares voted, `N` the number of seats and `x` your shares. To win `D` seats you spread your `x × N` votes over `D` people. The others hold `S − x` shares. To stop you, they must beat your weakest candidate with `N − D + 1` of theirs, since that would leave room for only `D − 1` of yours.' },
      { list: [
        'Your votes per candidate must be higher: `(x × N) ÷ D > ((S − x) × N) ÷ (N − D + 1)`',
        'Cancel `N` and cross-multiply: `x × (N − D + 1) > D × (S − x)`',
        'Multiply out: `x × N − x × D + x > D × S − D × x`',
        '`x × D` appears on both sides, so it drops out: `x × (N + 1) > D × S`',
        'Divide by `N + 1`: `x > (S × D) ÷ (N + 1)`'
      ] },
      { formula: 'Shares needed = (S × D) ÷ (N + 1) + 1', name: 'Shares that guarantee seats under cumulative voting', vars: [['S', 'total shares voted'], ['D', 'number of directors you want to elect'], ['N', 'number of seats being filled at this election']], where: 'Drop any fraction before adding the final 1, because you need the next whole share.' },
      { worked: { title: 'Worked example: shares needed for one and for two seats', setup: 'Brackwell fills `N = 5` seats with `S = 100,000,000` shares voted.',
        steps: [
          'One seat: `(100,000,000 × 1) ÷ (5 + 1) = 16,666,666.67`; drop the fraction and add 1: **16,666,667** shares',
          'Two seats: `(100,000,000 × 2) ÷ 6 = 33,333,333.33`; drop the fraction and add 1: **33,333,334** shares',
          'The fund’s 20,000,000 lies between the two, so it is sure of one seat and not of two, as we found'
        ],
        answer: 'A holder with about one sixth of the votes is sure of a voice on a five-seat board.' } },
      { p: 'A **staggered board** (or classified board) elects only part of its members each year. If a nine-person board fills three seats a year, a new majority needs two annual meetings to win five seats. It also weakens cumulative voting: with only `N = 3` seats at stake, a guaranteed seat takes just over `100 ÷ 4 = 25%` of the votes instead of one sixth.' },
      { trap: 'Cumulative voting helps **minority** shareholders. Statutory voting favours the majority. And the number of votes is shares times seats in both systems; only the freedom to pile them up differs.' },
      { key: 'Shareholders control through votes at AGMs and EGMs; cumulative voting lets a minority concentrate its votes and win a seat that statutory voting would deny it.' }
    ] },

    { id: 'board-and-committees', h: 'The board of directors, its committees and executive pay', los: [1], blocks: [
      { p: 'Shareholders cannot meet every month, so they elect a board to act for them. The board is the centre of the system. It hires, pays and if necessary dismisses the chief executive, approves strategy and big spending, sees that controls and reporting are sound, and plans who comes next.' },
      { list: [
        '**Duty of care.** Directors must prepare, ask questions and decide with the attention a sensible person would give.',
        '**Duty of loyalty.** They must put the company’s interests ahead of their own, and step aside when the two clash.'
      ] },
      { h3: 'Who sits on it' },
      { p: '**Executive** directors also have a job in the company, such as the chief financial officer. **Non-executive** directors do not. An **independent** director is a non-executive with no material tie to the company, its managers or its controlling owner: no recent job there, no consulting fees, no family link. Independence matters because the board’s hardest task is judging its own chief executive.' },
      { trap: 'Non-executive does not mean independent. The founder’s brother-in-law, or the partner of a law firm that bills the company millions, may hold no job there and still not be independent.' },
      { fig: { type: 'sides', title: 'Two common board structures', left: ['One-tier board', ['Executive and non-executive directors sit together', 'Independent members provide the challenge', 'Common in the UK, the US and India']], right: ['Two-tier board', ['A management board runs the business', 'A separate supervisory board appoints and oversees it', 'Used in Germany, often with employee members']] } },
      { p: 'In a one-tier board, look at who chairs it. When one person is both chief executive and chair (**CEO duality**), the person being judged runs the meeting. Splitting the roles, or naming a strong lead independent director, is the usual remedy. Look also for a useful mix of skills, experience and backgrounds, a sensible size and good attendance.' },
      { h3: 'The committees' },
      { p: 'Detailed work goes to smaller **committees**, ideally made up mostly or wholly of independent members for the first three below. Committees advise and prepare. The full board stays responsible.' },
      { table: { caption: 'Board committees and what each looks after', head: ['Committee', 'Main tasks', 'Conflict it targets'], rows: [
        ['Audit', 'Oversees financial reporting, accounting policies and internal controls; proposes and oversees the external auditor; oversees internal audit', 'Managers marking their own homework'],
        ['Nomination (or governance)', 'Finds and proposes directors, reviews board performance, plans succession, looks after the governance code', 'A chief executive picking friendly directors'],
        ['Remuneration (or compensation)', 'Proposes executive pay, targets and contracts', 'Managers setting their own pay'],
        ['Risk', 'Sets how much risk is acceptable and checks it is monitored', 'Risks taken that owners never agreed to'],
        ['Investment', 'Reviews large projects and acquisitions before approval', 'Empire building']
      ] } },
      { tip: 'Risk committees are typical in banks and insurers, and in many places required there. Investment committees are typical of companies that spend heavily on projects or deals. Audit, nomination and remuneration are the standard three.' },
      { h3: 'Pay that points the right way' },
      { p: 'Executive pay usually has three parts: a fixed **salary**, a yearly **bonus** for hitting short-term targets, and **long-term incentives** such as shares that arrive only after several years. The aim is that managers win when owners win, and also lose when owners lose.' },
      { list: [
        '**Measures owners care about.** Return on capital or profit per share over several years, rather than revenue.',
        '**Shares that vest slowly.** To **vest** is to become fully yours. A long vesting period keeps attention on the future.',
        '**Clawback.** The company can take back a bonus if the results behind it prove false.',
        '**Say on pay.** Shareholders vote on the pay policy or report. In some countries the vote binds; in others it only advises.'
      ] },
      { worked: { title: 'Worked example: repairing the pay plan at Brackwell', setup: 'The remuneration committee drops the 0.1% of revenue. In its place the chief executive receives 200,000 shares that vest in three years, on top of the 50,000 already owned. Look again at the snack deal that cost $0.40 a share and brought in $400 million of revenue.',
        steps: [
          'Extra pay from added revenue under the new plan: $0',
          'Shares now at stake: `50,000 + 200,000 = 250,000`',
          'Loss if the deal goes ahead: `250,000 × 0.40 = **$100,000**`',
          'Under the old plan the same deal gave $400,000 in the first year, less $20,000 on the shares: a gain of `400,000 − 20,000 = $380,000`'
        ],
        answer: 'The same person, facing the same deal, goes from a $380,000 gain to a $100,000 loss. Both changes were needed: adding the shares but keeping the size bonus would still have left a gain of $300,000.' } },
      { key: 'An independent board with working audit, nomination and remuneration committees, and pay tied to long-term value, is the shareholders’ main defence against managers.' }
    ] },

    { id: 'activism-and-takeovers', h: 'When owners push back: activism, lawsuits and takeovers', los: [1], blocks: [
      { p: 'What if the votes and the board are not enough? An unhappy tenant can complain, go to court or move out. An unhappy shareholder can sell, which is the quiet way. There are also three louder ones.' },
      { h3: 'Activist shareholders' },
      { def: ['Shareholder activism', 'Using an ownership stake to press a company to change: its strategy, spending, payouts, board or environmental and social conduct. **Activist** investors, often hedge funds, buy a stake with this in mind.'] },
      { p: 'Activists start with private letters and meetings. They may then go public, propose resolutions, or launch a **proxy contest** (also called a proxy fight): a campaign to persuade other shareholders to hand over their proxies and vote the activist’s candidates onto the board. A stake of a few percent can be enough if large funds agree.' },
      { worked: { title: 'Worked example: an activist at Brackwell', setup: 'After several poor deals Brackwell’s shares fall to $12.00. An activist buys 5 million of the 100 million shares, spends $4 million on a campaign, wins two seats and has the snack business sold. The shares rise to $14.50.',
        steps: [
          'Cost of the stake: `5 × 12 = $60.0` million',
          'Gain on the stake: `5 × (14.50 − 12.00) = $12.5` million',
          'Net of the campaign: `12.5 − 4 = **$8.5**` million, a return of `8.5 ÷ 60 = **14.2%**`',
          'Gain of the other holders: `95 × 2.50 = **$237.5**` million, for no effort at all'
        ],
        answer: 'The activist did all the work and got a small part of the benefit. That is the free-rider problem again, and it explains why activists look for companies where the likely improvement is large.' } },
      { p: 'Activism is not always welcome or right. An activist may want a quick rise in the share price through a big buyback that weakens the company, which puts it in conflict with lenders, staff and long-term owners.' },
      { h3: 'Shareholder lawsuits' },
      { p: 'Where the law allows, shareholders can sue. In a **derivative lawsuit** they sue directors, managers or controlling owners **on behalf of the company**, so any money won normally goes to the company. In a direct or class action they sue for their own losses. Rights vary widely: some countries require a minimum stake or a third party’s permission first.' },
      { h3: 'Takeovers as discipline' },
      { p: 'A badly run company has a low share price, and a low share price attracts buyers who think they can run it better. This threat is called the **market for corporate control**. Managers who know they could be replaced have a reason to perform.' },
      { table: { caption: 'Ways to gain control of a company', head: ['Route', 'How it works', 'Aimed at'], rows: [
        ['Proxy contest', 'Win other holders’ votes and change the board', 'Votes, without buying a majority'],
        ['Tender offer', 'Invite shareholders to sell their shares at a stated price, usually above the market', 'Shares, bought directly from holders'],
        ['Hostile takeover', 'Buy control against the wishes of the board, often through a tender offer or proxy contest', 'The company, despite its board']
      ] } },
      { worked: { title: 'Worked example: a tender offer', setup: 'Suppose no activist had appeared and Brackwell still trades at $12.00. A rival believes it is worth $18.00 a share under better management and offers $15.00 for all 100 million shares.',
        steps: [
          'Premium for shareholders: `15 ÷ 12 − 1 = **25.0%**`, or `100 × 3 = $300` million',
          'Bidder pays: `100 × 15 = $1,500` million',
          'Bidder receives, if it is right: `100 × 18 = $1,800` million',
          'Bidder’s gain: `1,800 − 1,500 = $300` million'
        ],
        answer: 'Better management is worth $600 million and the two sides split it. The managers whose decisions left the shares at $12.00 are likely to be out of a job, so they may fight the offer.' } },
      { p: 'Managers can raise barriers. A **poison pill** lets existing holders buy cheap new shares if anyone passes a set stake, which makes a takeover very costly. A staggered board slows down a change of control. Boards say such defences win time to get a better price. They also protect managers from the discipline described above, so analysts usually count them against a company.' },
      { trap: 'In a **tender offer** the bidder buys shares. In a **proxy contest** it seeks votes. "Hostile" means that the target’s board objects. It does not mean illegal, and the target’s shareholders often do well out of it.' },
      { key: 'Activists, courts and takeover bidders discipline managers from outside; defences such as poison pills and staggered boards weaken that discipline.' }
    ] },

    { id: 'creditor-mechanisms', h: 'How creditors protect themselves', los: [1], blocks: [
      { p: 'Creditors have no vote. A landlord cannot vote on how you live either, but the lease can ban smoking and take a deposit. Creditors work the same way: they write their protection into the contract **before** handing over the money.' },
      { def: ['Bond indenture', 'The legal contract between a bond’s issuer and its holders. It states the payments due, any security, the promises the issuer makes and what happens if they are broken. A bank loan has a similar loan agreement.'] },
      { def: ['Covenants', 'Promises inside the debt contract. **Affirmative** covenants say what the borrower must do. **Negative** covenants say what it must not do without the lenders’ consent.'] },
      { table: { caption: 'Creditor mechanisms matched to the danger they control', head: ['Danger', 'Protection'], rows: [
        ['Company borrows too much more', 'Negative covenant: a cap on debt to EBITDA'],
        ['Cash paid out to shareholders', 'Negative covenant: limits on dividends and buybacks'],
        ['Good assets sold or pledged to others', 'Negative covenant: limits on asset sales and on pledging'],
        ['Creditors kept in the dark', 'Affirmative covenant: send accounts and compliance reports on time'],
        ['Nothing left in a default', '**Collateral**: specific assets the lender can claim'],
        ['Many scattered bondholders', 'A **trustee** who acts for them all, and creditor committees']
      ] } },
      { worked: { title: 'Worked example: a covenant stops the special dividend', setup: 'Suppose Brackwell’s $360 million of debt carries a covenant that total debt may not pass 3.0 times EBITDA. EBITDA is $240 million.',
        steps: [
          'Most debt allowed: `3.0 × 240 = **$720**` million',
          'Room for new debt: `720 − 360 = $360` million',
          'The dividend plan needs $480 million, which would take debt to $840 million, or 3.5 times: not allowed',
          'EBITDA could fall to `360 ÷ 3.0 = $120` million, half its present level, before today’s debt broke the limit'
        ],
        answer: 'The plan has to shrink to $360 million or win the lenders’ consent, usually for a fee or a higher rate. The conflict has not gone away, but creditors now have a say.' } },
      { p: 'Breaking a covenant is a **breach**. It does not mean the money is gone. It gives lenders the right to act: to demand early repayment, or, more often, to renegotiate with better terms for themselves. A breach works like a smoke alarm, going off while there is still something to save.' },
      { p: 'If the company cannot pay, creditors can form a **creditor committee** to negotiate as one in a restructuring or bankruptcy. That stops a scramble in which each grabs what it can.' },
      { p: 'There is a trade-off. Tight covenants lower the lenders’ risk, so the interest rate is lower too. They also remove freedom: a borrower may have to skip a good project. The fixed-income chapters return to covenants in detail.' },
      { trap: '"The issuer must maintain insurance on its factories" is affirmative. "The issuer may not pay dividends if cover falls below 3 times" is negative. Look for must do against must not do, not for whether the news is good or bad.' },
      { key: 'Creditors cannot vote, so they rely on the indenture: covenants, collateral, information rights, a trustee and creditor committees.' }
    ] },

    { id: 'other-stakeholder-mechanisms', h: 'Mechanisms for employees, customers, suppliers and governments', los: [1], blocks: [
      { p: 'The other groups are not without protection. Each has a set of tools, some written into law, some into contracts, and some simply a matter of being able to leave.' },
      { h3: 'Employees' },
      { list: [
        '**Labour laws.** Minimum pay, working hours, safety, protection from unfair dismissal and discrimination.',
        '**Employment contracts and unions.** The contract fixes each side’s rights and duties. Unions bargain for many workers at once (**collective bargaining**).',
        '**A seat at the table.** Some countries give staff a works council or places on a supervisory board.',
        '**Employee share ownership plans (ESOPs).** Staff receive shares, so they gain when the company does.',
        '**Code of conduct and a way to speak up.** Written standards of behaviour, with a safe channel for reporting misconduct (**whistleblowing**).'
      ] },
      { eg: 'A Brackwell line worker notices that oven-temperature records are being filled in afterwards. With a confidential hotline, the audit committee hears within a day. Without one, the newspapers hear in a year.' },
      { trap: 'ESOPs align interests but concentrate risk. If the company fails, the worker can lose the job and the savings together. Alignment and diversification pull in opposite directions here.' },
      { h3: 'Customers and suppliers' },
      { p: 'Both rely first on **contracts**: price, quality, delivery, warranties, payment dates and what happens when a promise is broken. Consumer-protection and safety laws stand behind them. Beyond that, both can walk away. Public reviews and social media have made customers’ voices louder, since one badly handled complaint can reach millions in a day.' },
      { p: 'Companies manage these relationships with quality certificates, supplier codes covering labour and environmental standards, audits of factories, and prompt payment. A supplier who trusts you will ship first to you when goods are short.' },
      { h3: 'Governments and regulators' },
      { list: [
        '**Laws and regulation.** Company, securities, competition, tax, labour and environmental law, with inspections, fines and, for some industries, licences that can be withdrawn.',
        '**Extra rules where failure would spread.** Banks, insurers, utilities and food or drug makers face stricter supervision.',
        '**Corporate governance codes.** Published good practice on boards, committees and pay, often on a **comply or explain** basis: follow the code, or tell shareholders publicly why you do not.'
      ] },
      { p: 'Legal systems differ. In **common-law** countries judges’ past decisions add to the law; in **civil-law** countries courts mainly apply written codes. Common-law systems are often described as giving shareholders and creditors stronger protection, although enforcement matters more than the label. Creditors’ rights are usually easier to enforce than shareholders’ rights, because a missed payment is easier to prove than a bad decision.' },
      { table: { caption: 'Hard and soft mechanisms', head: ['Kind', 'Examples', 'What makes it work'], rows: [
        ['Hard: law and contract', 'Labour law, covenants, warranties', 'Courts and penalties'],
        ['Soft: codes and policies', 'Code of conduct, comply or explain', 'Reputation and investor pressure'],
        ['Market: leaving', 'Staff quit, customers switch, lenders refuse', 'Lost business and higher costs']
      ] } },
      { trap: '"Comply or explain" does not make a code a law. A company that departs from it and explains why has met its duty. An investor may still dislike the explanation.' },
      { key: 'Employees, customers, suppliers and society are protected by a mix of law, contracts, codes and the freedom to walk away.' }
    ] },

    { id: 'risks-of-poor-governance', h: 'What poor governance can cost', los: [2], blocks: [
      { p: 'A house with a leaking roof looks fine on a sunny day. Poor governance is like that. Profits can look good for years while the weak spots grow, and the damage arrives all at once.' },
      { fig: { type: 'flow', title: 'How a weak control becomes a loss for investors', steps: [['Weak oversight', 'No one independent checks the managers'], ['Bad act or bad call', 'Fraud, a poor deal, a hidden risk'], ['It comes out', 'Losses, investigators, headlines'], ['Others react', 'Customers leave, lenders tighten, staff quit'], ['Value falls', 'Lower share price, higher cost of borrowing']] } },
      { h3: 'Operational risk: weak controls and poor decisions' },
      { p: 'Without good internal controls and real oversight, mistakes and fraud go unseen. One group can exploit the others. Decisions suffer too: when nobody challenges the chief executive, weak projects are approved and warnings are ignored.' },
      { eg: 'At one Brackwell plant the same manager orders flour, confirms that it arrived and approves the payment. An invented supplier sends invoices for $15,000 a month. After three years that is `15,000 × 36 = $540,000`. Splitting the three jobs between three people would have cost almost nothing.' },
      { h3: 'Legal, regulatory and reputational risk' },
      { p: 'Broken rules bring investigations, fines and lawsuits, from regulators, shareholders, employees or customers. **Reputational risk**, damage to how others see the company, often costs more than the fine. Suppliers ask for cash up front, talented people go elsewhere, and customers do not come back when the court case ends.' },
      { h3: 'Financial risk: default and bankruptcy' },
      { p: 'Poor treatment of creditors, excessive debt or a shock from any of the causes above can make lenders refuse to **refinance** (replace old debt with new). The company then risks **default**, a failure to pay what is due, and in the worst case bankruptcy, where shareholders are paid last and usually receive little or nothing.' },
      { table: { caption: 'Warning signs an analyst looks for', head: ['Sign', 'Why it worries', 'Risk it points to'], rows: [
        ['Few independent directors', 'Nobody to say no', 'Poor decisions, self-dealing'],
        ['Frequent changes of auditor or finance chief', 'Possible quarrel over the numbers', 'Misreporting'],
        ['Large related-party transactions', 'Value may be leaking to insiders', 'Loss for minority holders'],
        ['Pay based on size or one year’s profit', 'Rewards the wrong thing', 'Empire building, short-termism'],
        ['Late accounts, vague notes', 'Something may be hidden', 'Legal, reputational'],
        ['Covenant limits nearly reached', 'Little room for a bad year', 'Default']
      ] } },
      { p: 'Each sign is a reason to dig, not a verdict. A change of auditor can be routine rotation. Three or four signs together are hard to explain away.' },
      { trap: 'Good past returns do not prove good governance. A founder with total control may be brilliant for a decade. The risk is that nothing can stop the founder when that changes.' },
      { key: 'Poor governance raises operational, legal, regulatory, reputational and default risk, and the costs tend to arrive suddenly.' }
    ] },

    { id: 'benefits-of-good-governance', h: 'What good governance earns', los: [2], blocks: [
      { p: 'A careful driver pays less for insurance, wastes less fuel and keeps the car longer. None of that makes headlines. Good governance pays in the same quiet way, and the exam groups the benefits under four headings.' },
      { list: [
        '**Better operations and control.** Clear responsibilities, risk checks and audits catch problems early and cut the cost of fraud, accidents and disputes.',
        '**Better decisions and performance.** Informed directors who ask hard questions send money to good projects. Loyal staff and suppliers support steady results.',
        '**Lower default risk and cheaper debt.** Lenders who trust the reporting and see their rights respected ask for less compensation. That can also bring higher credit ratings.',
        '**Better reputation and valuation.** Investors who feel safe accept a lower return, and a lower required return means a higher share price.'
      ] },
      { h3: 'From trust to share price' },
      { p: 'The last point can be shown with numbers. The value of shares is the present value of the cash that shareholders will receive. If that cash grows at a steady rate for ever, there is a short formula for it, which the equity chapters derive in full.' },
      { formula: 'Value = CF₁ ÷ (r − g)', name: 'Value of a steadily growing cash flow', vars: [['CF₁', 'cash shareholders will receive next year'], ['r', 'return shareholders require each year'], ['g', 'yearly growth of the cash, which must be below r']] },
      { worked: { title: 'Worked example: one percentage point of trust', setup: 'Brackwell is expected to pay its shareholders $120 million next year, growing 2% a year. Compare a required return of 10%, of 9% if investors come to trust its governance more, and of 11% if they trust it less. There are 100 million shares.',
        steps: [
          'At 10%: `120 ÷ (0.10 − 0.02) = $1,500` million, or `$15.00` a share, where we began',
          'At 9%: `120 ÷ (0.09 − 0.02) = **$1,714.3**` million, or `$17.14` a share',
          'At 11%: `120 ÷ (0.11 − 0.02) = **$1,333.3**` million, or `$13.33` a share',
          'Change from 10% to 9%: `1,714.3 ÷ 1,500 − 1 = **14.3%**`'
        ],
        answer: 'Not one more biscuit is sold, yet the shares are worth 14.3% more because investors see less risk. The saving on debt is similar: one point less on $360 million of borrowing is `1% × 360 = $3.6` million a year.' } },
      { fig: { type: 'bars', title: 'Brackwell’s share value at three levels of investor trust', unit: '$', dp: 2, items: [['Required return 9%', 17.14, 'more trust'], ['Required return 10%', 15.00, 'today'], ['Required return 11%', 13.33, 'less trust']] } },
      { p: 'Keep some caution. Studies often find that better-governed companies perform better or are valued more highly, but the link is not a law of nature. Successful companies can also afford better governance, so cause and effect may run both ways. Results differ by country and period.' },
      { trap: 'Good governance lowers risk; it does not guarantee profit. A company with a model board can still sell a product nobody wants. Beware of answers with "ensures", "guarantees" or "eliminates".' },
      { key: 'Effective governance and stakeholder management improve control and performance, lower the cost of debt and equity, and so support a higher value.' }
    ] },

    { id: 'two-companies', h: 'Putting it together: two companies judged', los: [0, 1, 2], blocks: [
      { p: 'Here are two invented companies that both make industrial pumps. Each earned a net profit of $200 million last year and has 100 million shares, so each earned $2.00 a share. On profit alone they are twins. Read the governance facts as an analyst would.' },
      { table: { caption: 'Tolvane Instruments and Rastrick Holdings', head: ['Area', 'Tolvane', 'Rastrick'], rows: [
        ['Shares', 'One class, one vote. Largest holder 8%', '25 million founder shares with 10 votes, 75 million public shares with 1 vote'],
        ['Board', '9 members, 7 independent, separate chair', '9 members, 2 independent, founder is chair and chief executive'],
        ['Audit committee', 'All independent, met 6 times', 'Includes the finance chief, met twice'],
        ['Auditor’s fees', 'Audit $1.0 million, other work $0.2 million', 'Audit $1.2 million, other work $3.6 million'],
        ['Top pay', 'Shares vesting over 3 years on return on capital', 'Yearly bonus on revenue'],
        ['Related parties', 'None', 'Buys $60 million a year of castings from a firm the founder owns'],
        ['Debt', '1.5 times EBITDA, borrows at 5.6%', '3.8 times EBITDA against a covenant limit of 4.0, borrows at 8.1%'],
        ['Staff leaving each year', '9%', '31%'],
        ['Share price', '$32.00', '$20.00']
      ] } },
      { worked: { title: 'Worked example: putting numbers on Rastrick’s governance', setup: 'Use the table. Rastrick’s EBITDA is $500 million. Suppose an industry source says the castings cost about 8% more than the market price.',
        steps: [
          'Founder’s votes: `25 × 10 = 250` million out of `250 + 75 = 325` million, or `250 ÷ 325 = **76.9%**`, for 25% of the money',
          'That passes even a 75% special resolution alone',
          'Independent directors: `2 ÷ 9 = **22.2%**` of the board, against `7 ÷ 9 = 77.8%` at Tolvane',
          'Other fees to audit fees: `3.6 ÷ 1.2 = **3.0**` times, against `0.2 ÷ 1.0 = 0.2` at Tolvane',
          'Fair price of the castings: `60 ÷ 1.08 = $55.6` million, so the overpayment is about `60 − 55.6 = **$4.4**` million a year',
          'Debt: `3.8 × 500 = $1,900` million. The covenant breaks if EBITDA falls below `1,900 ÷ 4.0 = $475` million, a drop of only `25 ÷ 500 = **5.0%**`'
        ],
        answer: 'The founder cannot be outvoted, few people can challenge the founder, the auditor has a lot to lose by objecting, value is leaking to a related party, and a slightly weak year would put lenders in charge.' } },
      { h3: 'The judgement' },
      { table: { caption: 'Conflict, mechanism and verdict', head: ['Question', 'Tolvane', 'Rastrick'], rows: [
        ['Main conflict', 'Managers and dispersed owners', 'Founder and minority; also owners and creditors'],
        ['Is there a working check?', 'Yes: independent board and committees, long-term pay', 'Very little: votes, board and audit all lean to the founder'],
        ['Other stakeholders', 'Staff stay', 'Heavy staff turnover, stretched lenders'],
        ['Main risk', 'Ordinary business risk', 'Self-dealing, misreporting, default'],
        ['Evidence of benefit or cost', 'Debt at 5.6%', 'Debt at 8.1%']
      ] } },
      { p: 'The market has noticed. Tolvane’s price is `32 ÷ 2 = 16` times its earnings per share, and Rastrick’s is `20 ÷ 2 = 10` times. Someone who looks only at profit would call Rastrick cheap. An analyst asks whether the lower price is fair pay for the extra risk, and here a large part of it probably is.' },
      { p: 'Judge from the point of view you are given. A **minority shareholder** in Rastrick worries most about votes and related parties. A **bondholder** worries most about the 5% cushion before the covenant breaks. An **employee** might start with the 31% who leave each year.' },
      { p: 'Then ask what could change. If Rastrick moved to one class of shares, brought in independent directors and put the castings contract out to tender, the discount might shrink. With 76.9% of the votes, though, only the founder can make that happen. An activist with 5% could not force it, and a hostile bidder could not either.' },
      { list: [
        '**Who** has control, and how much of their own money is at risk?',
        '**What** conflict does that create, and between whom?',
        '**Which** mechanism should contain it, and does it work in practice or only on paper?',
        '**So what** for cash flows, risk and the price I would pay?'
      ] },
      { trap: 'Do not add up points as if every item weighed the same. A tidy code of conduct does not offset a founder with 76.9% of the votes who trades with the company. Weigh the item that could do the most harm most heavily.' },
      { key: 'Find who controls the company, name the conflict, test the mechanism that should contain it, then turn the answer into risk and price.' }
    ] }
  ],
  recap: [
    'A principal relies on an agent; different interests plus information asymmetry create agency problems and agency costs.',
    'Managers can put in too little effort, take the wrong amount of risk, build empires, entrench themselves or deal with themselves.',
    'Mostly fixed salary makes managers too cautious; large option grants can make them too bold.',
    'Dispersed ownership points to conflict with managers; concentrated ownership points to controlling against minority shareholders.',
    'Dual-class shares separate votes from money: with ten votes a share, just over 9.09% of the shares controls the vote.',
    'Shareholders can gain from more risk, more debt and bigger payouts at the expense of creditors, whose upside is capped.',
    'Corporate governance is the system by which a company is directed and controlled, and reliable reporting is what makes it work.',
    'Statutory voting lets a majority win every seat; cumulative voting lets a minority pile its votes on one candidate.',
    'Independent directors on audit, nomination and remuneration committees watch reporting, appointments and pay.',
    'Activists, lawsuits and takeovers discipline managers from outside; poison pills and staggered boards weaken that.',
    'Creditors protect themselves with covenants, collateral, information rights, trustees and creditor committees.',
    'Employees, customers, suppliers and society rely on law, contracts, codes and the ability to leave.',
    'Poor governance brings operational, legal, regulatory, reputational and default risk.',
    'Good governance supports better decisions, cheaper debt and a higher valuation, but never guarantees profit.'
  ],
  formulas: [
    ['Share of the votes', 'Voting share = (Shares held × Votes per share) ÷ Total votes'],
    ['Shares that guarantee seats under cumulative voting (drop any fraction before adding 1)', 'Shares needed = (S × D) ÷ (N + 1) + 1'],
    ['Value of a steadily growing cash flow', 'Value = CF₁ ÷ (r − g)']
  ],
  glossary: [
    ['Principal-agent relationship', 'One party (the principal) relies on another (the agent) to act for it.'],
    ['Information asymmetry', 'One side of a relationship knows more than the other.'],
    ['Agency costs', 'What a principal loses or spends because an agent’s interests may differ: monitoring, safeguards and remaining losses.'],
    ['Empire building', 'Growing a company for the benefit of its managers, not its owners.'],
    ['Entrenchment', 'Managers making themselves hard to replace.'],
    ['Controlling shareholder', 'A holder with enough votes to decide the outcome of most resolutions.'],
    ['Dual-class shares', 'Two classes of share with different votes, usually with the same claim to dividends.'],
    ['Related-party transaction', 'A deal between the company and someone connected to it, such as a director or controlling owner.'],
    ['Asset substitution', 'Replacing safe assets with risky ones after creditors have lent.'],
    ['Corporate governance', 'The system of rules, checks and processes by which a company is directed and controlled.'],
    ['Annual general meeting (AGM)', 'The yearly meeting at which shareholders vote on routine matters.'],
    ['Extraordinary general meeting (EGM)', 'A shareholder meeting called at another time for an urgent or major matter.'],
    ['Proxy', 'Authority for someone else to cast a shareholder’s votes.'],
    ['Statutory voting', 'One vote per share for each seat, with no piling up.'],
    ['Cumulative voting', 'All votes, shares times seats, may be placed on one candidate.'],
    ['Staggered board', 'A board where only part of the seats come up for election each year.'],
    ['Independent director', 'A director with no material tie to the company, its managers or its controlling owner.'],
    ['Proxy contest', 'A campaign for other shareholders’ votes in order to change the board.'],
    ['Tender offer', 'An open invitation to shareholders to sell their shares at a stated price.'],
    ['Poison pill', 'A defence that lets existing holders buy cheap new shares when someone passes a set stake.'],
    ['Bond indenture', 'The legal contract between a bond issuer and its bondholders.'],
    ['Covenant', 'A promise in a debt contract: affirmative (must do) or negative (must not do).'],
    ['Comply or explain', 'A code that companies follow or publicly say why they do not.'],
    ['Reputational risk', 'The chance of loss because others come to think less of the company.']
  ],
  checks: [
    ['300-(240+20)', '40'],
    ['(300-260)/100', '0.40'],
    ['15-(300-260)/100', '14.60'],
    ['50000*(300-260)/100', '20,000'],
    ['.001*400e6', '400,000'],
    ['.05*5', '0.25'],
    ['.5*60-.5*20', '20'],
    ['.5*22+.5*8', '15.00'],
    ['.5*Math.max(22-15,0)+.5*Math.max(8-15,0)', '3.50'],
    ['20/(80+20)*100', '20.0%'],
    ['20*10/(20*10+80)*100', '71.4%'],
    ['80/(20*10+80)*100', '28.6%'],
    ['100/11', '9.09'],
    ['50/(50+95)*100', '34.5'],
    ['100/(100+90)*100', '52.6'],
    ['300/(300+70)*100', '81.1'],
    ['400/(400+60)*100', '87'],
    ['500/(500+50)*100', '90.9'],
    ['12*(1-.2)', '9.6'],
    ['12*.8/80', '0.12'],
    ['104-90', '14'],
    ['.5*Math.min(90,150)+.5*Math.min(90,40)', '65'],
    ['.5*(150-90)', '30'],
    ['.5*150+.5*40', '95'],
    ['104-95', '9'],
    ['30-14', '16'],
    ['90-65', '25'],
    ['360/240', '1.5'],
    ['(360+480)/240', '3.5'],
    ['240/(.06*360)', '11.1'],
    ['240/(.06*840)', '4.8'],
    ['.06*840', '50.4'],
    ['.06*360', '21.6'],
    ['480/100', '4.80'],
    ['36/70*100', '51.4%'],
    ['.75*70', '52.5'],
    ['80*5/5', '80'],
    ['Math.floor(1e8*1/6)+1', '16,666,667'],
    ['Math.floor(1e8*2/6)+1', '33,333,334'],
    ['1e8/6', '16,666,666.67'],
    ['2e8/6', '33,333,333.33'],
    ['100/(3+1)', '25%'],
    ['(50000+200000)*.4', '100,000'],
    ['400000-50000*.4', '380,000'],
    ['400000-250000*.4', '300,000'],
    ['5*(14.5-12)-4', '8.5'],
    ['(5*(14.5-12)-4)/(5*12)*100', '14.2%'],
    ['(100-5)*(14.5-12)', '237.5'],
    ['(15/12-1)*100', '25.0%'],
    ['100*(18-15)', '300'],
    ['100*(18-12)', '600'],
    ['3*240', '720'],
    ['3*240-360', '360'],
    ['360/3', '120'],
    ['.01*360', '3.6'],
    ['15000*12*3', '540,000'],
    ['120/(.10-.02)', '1,500'],
    ['120/(.09-.02)', '1,714.3'],
    ['120/(.11-.02)', '1,333.3'],
    ['120/(.09-.02)/100', '17.14'],
    ['120/(.11-.02)/100', '13.33'],
    ['(.08/.07-1)*100', '14.3%'],
    ['250/(250+75)*100', '76.9%'],
    ['2/9*100', '22.2%'],
    ['7/9*100', '77.8%'],
    ['3.6/1.2', '3.0'],
    ['60/1.08', '55.6'],
    ['60-60/1.08', '4.4'],
    ['3.8*500', '1,900'],
    ['3.8*500/4', '475'],
    ['(500-3.8*500/4)/500*100', '5.0%'],
    ['32/2', '16'],
    ['20/2', '10']
  ]
});
