/* Level II Ethical and Professional Standards, Learning Module 4: Guidance for Standard III: Duties to Clients.
   Original teaching text written for this site. All people, firms and cases are invented. */
LESSON('r2-ethics-04', {
  minutes: 110,
  why: 'Standard III is about the people whose money it is. It is the largest of the seven Standards, with five separate duties, and it turns up in almost every ethics vignette because nearly every story involves a client. This chapter teaches each duty from the ground up, shows how to apply it to facts you have not seen before, and sets out the procedures you would recommend to a member or a firm to stop the problem happening again.',
  before: ['r1-ethics-05', 'r2-ethics-01'],
  outcomes: [
    'Apply the five duties to clients (loyalty, prudence and care; fair dealing; suitability; performance presentation; confidentiality) to detailed professional situations, and judge what conduct meets or breaks each one',
    'Recommend practices and procedures, for an individual and for a firm, that prevent breaches of the duties to clients'
  ],
  sections: [
    { id: 'map', h: 'The five duties and a method for using them', los: [0, 1], blocks: [
      { p: 'A client hands over money and usually cannot check, day by day, what is done with it. They cannot see the order in which trades were allocated, which broker was paid, or which accounts were left out of a brochure. Standard III exists because of that gap. Its five parts each close off one way in which someone who knows more could take advantage of someone who knows less.' },
      { table: { caption: 'Standard III on one page', head: ['Part', 'Name', 'The question it asks'], rows: [
        ['III(A)', 'Loyalty, Prudence, and Care', 'Whose interests drove this decision, and was it made carefully?'],
        ['III(B)', 'Fair Dealing', 'Did every client get a fair chance, or were some favoured?'],
        ['III(C)', 'Suitability', 'Does this investment fit this client, or this mandate?'],
        ['III(D)', 'Performance Presentation', 'Would the numbers give a reader a true picture?'],
        ['III(E)', 'Preservation of Confidentiality', 'Did client information go only where it was allowed to go?']
      ] } },
      { p: 'Since January 2024 the Code and Standards have been in a revised version. The headline changes sat elsewhere: a new duty of competence in Standard I, an added duty in Standard V to tell clients about the nature and the costs of a service, and a wider conflicts rule in Standard VI. Standard III kept its five parts. The changes still matter here, because a vignette about a client often also touches cost disclosure or conflicts.' },
      { h3: 'How Level II tests it' },
      { p: 'Level II does not ask you to recite the duties. It gives you a page or so of story with several people and several actions, most of them harmless, and asks whether one particular action breaks a particular Standard, or which recommendation would fix a firm’s policy. The skill is separating the action asked about from the noise around it.' },
      { fig: { type: 'flow', title: 'A five-step method for any client question', steps: [['1. Find the client', 'Who is the money being managed for?'], ['2. Isolate the action', 'What exactly did the named person do or leave undone?'], ['3. Match the duty', 'Which of the five parts does that action touch?'], ['4. Test it', 'What did the duty ask for, and what happened instead?'], ['5. Fix it', 'What should they have done, and what policy prevents a repeat?']] } },
      { p: 'We use this method in every worked case below. Most are set at **Tarnhill Asset Management**, an invented firm that runs private client accounts, a few pension mandates and two small funds.' },
      { trap: 'A good outcome is not a defence. A trade that made the client money can still break the duty of loyalty, and a trade that lost money can be perfectly proper. The Standards judge the process and the motive, using what was known at the time, never the result alone.' },
      { tip: 'Two duties can be broken by one act. Giving a hot new issue to your own account is unfair to clients (III(B)), disloyal (III(A)), and also breaks the rule on trading priority in Standard VI, which chapter 7, on conflicts of interest, teaches. If a question names one Standard, judge that one only.' },
      { key: 'Find the real client, isolate the action, match it to one of the five duties, test it against what the duty asks, then name the fix.' }
    ] },

    { id: 'who-is-the-client', h: 'III(A): who the client really is', los: [0], blocks: [
      { p: 'Loyalty is meaningless until you know to whom it is owed. In a simple private account the client is the person across the table. In many professional settings the person who hired you, the person who pays you and the person whose money it is are three different people. The duty follows the money: it runs to **the person or group who will ultimately benefit** from the assets.' },
      { table: { caption: 'Who is owed the duty of loyalty', head: ['Arrangement', 'Who hires or instructs you', 'Who the client is'], rows: [
        ['Personal account', 'The account holder', 'The account holder'],
        ['Family trust', 'The trustee', 'The trust’s beneficiaries, all of them'],
        ['Pension plan', 'The sponsor company or its trustees', 'The plan members and their dependants'],
        ['Charity endowment', 'The finance committee', 'The charity’s purpose and those it serves, not any committee member'],
        ['Pooled fund with a stated strategy', 'The fund’s board or management company', 'The investors as a group, served by keeping to the published mandate'],
        ['Research sold to subscribers', 'The subscribers', 'All the subscribers']
      ] } },
      { h3: 'Trusts' },
      { p: 'A trust often has two sets of beneficiaries with opposite wishes. One receives the income during their life; the other receives the capital afterwards. A portfolio built only for high income may eat away at the capital, and one built only for growth may leave the first person short. Loyalty here means balancing both under the terms of the trust document, not serving whoever telephones most.' },
      { h3: 'Pensions' },
      { p: 'A company that sponsors a pension plan chooses the manager and can dismiss the manager. That gives it influence, but it does not make it the client. If the sponsor wants the plan to do something that helps the company and does nothing for the members, such as buying the company’s unwanted office building above its market price, the manager must refuse, even if the mandate is at risk.' },
      { fig: { type: 'sides', title: 'The hirer is not always the client', left: ['The sponsor company', ['Chose the manager and may pay the fee', 'Can end the contract', 'Has its own aims: cash, jobs, share price']], right: ['The plan members', ['Will live on the money', 'Usually never meet the manager', 'Are owed the loyalty, prudence and care']] } },
      { h3: 'Funds and mandates' },
      { p: 'The manager of a pooled fund may never know who holds its units. The duty is then met by running the fund as it was described to investors. A short-dated bond fund that quietly buys long-dated bonds is disloyal to its holders even if nobody can name one of them, because they chose the fund for what it said it was. Deciding whether the fund suits a particular holder is the job of the adviser who put them into it.' },
      { eg: 'A tour coach that advertises "the coastal route" has to take the coastal route. The driver does not need to interview each passenger about what they like. But he cannot turn inland because he thinks the hills are prettier.' },
      { h3: 'When there is no advice at all' },
      { p: 'Some members only execute orders. A dealer who takes a client’s order and fills it owes care in doing that job well: accurate, prompt, at a good price. The dealer does not take on a full duty to judge the client’s investments. The scope of the duty follows the scope of the role, so always ask what service was agreed. Taking on a wider role, even informally, widens the duty.' },
      { trap: 'The vignette will say "the firm’s client, the Brightwater pension trustees" or "her client, the company’s treasurer" to steer you. Ignore the label and ask who benefits from the assets.' },
      { key: 'Loyalty runs to those who ultimately benefit from the assets, not to whoever hires you, pays you or shouts loudest; for a fund with a mandate it is met by keeping to that mandate.' }
    ] },

    { id: 'loyalty-prudence-care', h: 'III(A): what loyalty, prudence and care ask of you', los: [0], blocks: [
      { p: 'The title has three words because it contains three ideas. **Loyalty** is about motive: the client’s interests come before your employer’s and before your own. **Prudence** is about judgement: you act as a careful, skilled professional would for someone else’s money in the same circumstances. **Care** is about effort: you pay attention, follow the client’s instructions and terms, and do the work.' },
      { def: ['Fiduciary duty', 'A legal duty of the highest loyalty and good faith that applies when someone is trusted to act for another person, such as a trustee or a discretionary manager. Exactly when it applies, and how far it goes, depends on local law and on the role.'] },
      { p: 'The Standard sets a floor for everyone, whatever the local law calls the relationship. If the law imposes a stricter fiduciary duty, you follow the law. If the law asks for less, you still owe what the Standard asks. That is the "stricter rule wins" idea from Standard I applied to clients.' },
      { h3: 'What it looks like in practice' },
      { list: [
        '**Know the client’s terms.** Read the trust deed, plan rules, fund documents or written policy before you act, and keep to them.',
        '**Manage the whole portfolio.** Judge each holding by what it adds to the total, and diversify unless the client’s terms say otherwise.',
        '**Look after custody.** If you hold or control client assets, keep them separate from the firm’s, account for every movement and tell the client where they are kept.',
        '**Treat commissions and votes as the client’s.** Both come from the client’s assets. The next two sections take them in turn.'
      ] },
      { p: 'Prudence does not mean avoiding risk. A young client with a long horizon and a high tolerance for risk may be badly served by a portfolio of cash. Prudence means the risk was chosen deliberately, for this client, with a sensible process behind it.' },
      { h3: 'Loyalty against your own employer' },
      { p: 'The client also comes before your firm. The usual pressure is quiet: a house fund with higher fees, a product the sales team must shift, a manager who wants more trading because it earns commission. Using the firm’s own product is allowed when it is right for the client and the interest is disclosed. Choosing it because it is the firm’s product is not.' },
      { p: 'Trading an account more than its objectives justify in order to earn commission is called **churning**. Look for it when a vignette mentions high turnover beside a commission-based pay plan. The harm is the cost, so the test is whether each trade had an investment reason.' },
      { trap: 'Disclosure does not cure everything. Telling a client that you will put your own interests first does not make it acceptable to do so. Disclosure lets a client weigh a conflict; the duty to act for the client’s benefit is still there afterwards.' },
      { key: 'Loyalty is whose interests come first, prudence is skilled judgement, care is doing the job properly; the Standard is a floor that applies even when local law asks for less.' }
    ] },

    { id: 'brokerage', h: 'III(A): best execution, soft dollars and directed brokerage', los: [0], blocks: [
      { p: 'When a manager trades, the commission is paid from the client’s account. So the commission is **the client’s asset**, and the manager is spending it on the client’s behalf. Everything in this section follows from that one sentence.' },
      { h3: 'Best execution' },
      { def: ['Best execution', 'Trading in the way that gives the client the best overall result in the circumstances, counting price, commission, speed, certainty and market impact together. It does not mean the lowest commission.'] },
      { worked: { title: 'Worked example: the cheap broker that costs more', setup: 'Tarnhill must buy 50,000 shares for a client. Broker North charges $0.01 a share and usually fills such an order at an average of $20.06. Broker South charges $0.03 a share but, with better access to sellers, fills at $20.02. Which gives best execution?',
        steps: [
          'North’s all-in cost a share: `20.06 + 0.01 = 20.07`',
          'North’s total: `50,000 × 20.07 = $1,003,500`',
          'South’s all-in cost a share: `20.02 + 0.03 = 20.05`',
          'South’s total: `50,000 × 20.05 = $1,002,500`',
          'Difference: `1,003,500 − 1,002,500 = $1,000` in South’s favour'
        ],
        answer: 'South is better, despite charging three times the commission. A vignette that says "she chose a broker with a higher commission" has not yet described a breach. You need to know what the client got for it.' } },
      { h3: 'Soft dollars' },
      { p: 'Brokers often bundle extra things with their dealing service: research, data, analytical tools. When a manager pays for those things through client commissions rather than from the firm’s own bank account, the arrangement is called **soft dollars** (or soft commissions). "Hard dollars" means the firm writes a cheque.' },
      { p: 'Soft dollars are not banned by the Standard. The test is who benefits. If the client’s commissions buy research that helps the manager make investment decisions for clients, the client is getting something for their money. If they buy things that help the manager run a business, the client is paying the manager’s bills.' },
      { table: { caption: 'Sorting what soft dollars pay for', head: ['Item', 'Helps investment decisions for clients?', 'Pay with client commissions?'], rows: [
        ['Independent research on companies the accounts may hold', 'Yes', 'Yes, if disclosed'],
        ['A data and valuation tool used to choose holdings', 'Yes', 'Yes, if disclosed'],
        ['Office rent, furniture, payroll software', 'No', 'No'],
        ['Travel and hotels for a conference', 'No, this is a business expense', 'No'],
        ['Marketing material or client referrals', 'No, it helps the firm win business', 'No'],
        ['A terminal used partly for research, partly for billing', 'Partly', 'Only the research share']
      ] } },
      { worked: { title: 'Worked example: splitting a mixed-use item', setup: 'Tarnhill leases a system for $48,000 a year. Records of actual use show 60% is analysing securities for client accounts and 40% is preparing client bills. How should it be paid for?',
        steps: [
          'Research share: `0.60 × 48,000 = $28,800`, which may be paid with client commissions',
          'Administrative share: `0.40 × 48,000 = $19,200`, which the firm pays from its own money',
          'Keep the usage records that support the 60/40 split and review them each year',
          'Disclose the arrangement to the clients whose commissions are used'
        ],
        answer: 'The split must be honest and documented. Paying the whole $48,000 with commissions would make clients pay $19,200 of Tarnhill’s office costs.' } },
      { p: 'Rules on this differ by country. Some regulators allow only narrow categories of research to be paid for this way. Follow the stricter of the local rule and the Standard. If one client’s commissions may pay for research that also helps others, tell clients so.' },
      { h3: 'Directed brokerage' },
      { p: 'Sometimes the client gives the order: "send our trades to this broker, because it gives us a service in return". That is **directed brokerage**, or client-directed brokerage. Because the commission belongs to the client, the client may spend it as they choose, as long as the benefit goes to the client or, for a pension or a trust, to the beneficiaries.' },
      { p: 'The manager still has duties. Point out that the arrangement may cost the client best execution, and ideally get the client’s written acknowledgement that they understand. For a plan or trust, satisfy yourself that what is bought helps the beneficiaries and not the person giving the instruction.' },
      { worked: { title: 'Worked example: showing a client what direction costs', setup: 'A charity directs Tarnhill to use Broker West, which provides it with free reporting software worth $6,000 a year. West charges $0.04 a share; Tarnhill’s usual brokers charge $0.02 for similar execution. The charity trades 500,000 shares a year.',
        steps: [
          'Extra commission a share: `0.04 − 0.02 = 0.02`',
          'Extra cost a year: `500,000 × 0.02 = $10,000`',
          'Benefit received: $6,000 of software',
          'Net cost: `10,000 − 6,000 = $4,000` a year'
        ],
        answer: 'Tarnhill may follow the instruction, since the software benefits the charity. But care means showing the committee this sum, so they can decide whether to buy the software outright and trade at normal rates.' } },
      { trap: 'If the manager pays a higher commission than needed and the extra buys nothing for the client, that is a breach of III(A) whether or not it was disclosed. If the client directed it for the client’s own benefit, it is not a breach by the manager.' },
      { key: 'Commissions are the client’s money: use them for best overall execution and for research that helps clients, never for the firm’s overheads or marketing; a client may direct them, once warned of the cost.' }
    ] },

    { id: 'proxy-and-procedures', h: 'III(A): proxy voting and the procedures that protect clients', los: [0, 1], blocks: [
      { h3: 'Proxy voting' },
      { p: 'A **proxy** is the right to vote a client’s shares on the client’s behalf. Votes choose directors, approve takeovers and set executive pay, so they affect what the shares are worth. That gives the vote an economic value, and it belongs to the client. A manager who has been given the votes must cast them thoughtfully and for the client’s benefit.' },
      { list: [
        '**Voting always with management, without thinking, is a breach.** So is always following an outside adviser’s suggestions without ever checking them. You may buy advice, but the responsibility stays with you.',
        '**Voting to please someone else is a breach.** The typical case is supporting a company’s board because that company is also a customer of the manager’s firm.',
        '**Not voting can be acceptable.** If voting costs more than it could be worth to the client, a manager may choose not to vote. In some markets shares cannot be sold for a period around the vote, which can be a real cost.',
        '**Disclosure is expected.** Clients should be told what the voting policy is, and when and why votes may not be cast.'
      ] },
      { h3: 'Recommended procedures under III(A)' },
      { table: { caption: 'What to recommend under III(A)', head: ['Who', 'Procedure', 'What it prevents'], rows: [
        ['Member', 'Establish in writing who the client is and what the terms are before acting', 'Serving the hirer instead of the beneficiary'],
        ['Member', 'Where the right course is unclear, tell the client and get their written agreement', 'Guessing at the client’s wishes'],
        ['Member', 'Ask whether you would be comfortable if the client watched you decide', 'Small, private favours to yourself'],
        ['Firm', 'Send regular statements, at least each quarter, listing holdings, cash, and every movement in the period', 'Hidden trades, fees or losses'],
        ['Firm', 'Hold client assets apart from the firm’s own and tell clients where they are kept', 'Mixing or misuse of assets'],
        ['Firm', 'Keep an approved broker list, and review execution quality and all soft-dollar deals regularly', 'Commissions spent for the firm'],
        ['Firm', 'Adopt, disclose and record a proxy policy, with a route for conflicts', 'Careless or conflicted votes'],
        ['Firm', 'Review every account on a set timetable against its written objectives', 'Neglected accounts']
      ] } },
      { key: 'Votes are client assets: cast them on an informed basis for the client, skip them only when the cost outweighs the benefit, and back the whole duty with statements, segregation, broker reviews and account reviews.' }
    ] },

    { id: 'loyalty-cases', h: 'III(A): worked cases', los: [0, 1], blocks: [
      { p: 'Read the facts, stop before the steps, and decide what you think. Then compare your reasoning, not only your verdict.' },
      { worked: { title: 'Case 1: the sponsor’s empty warehouse', setup: 'Marta Olawale, CFA, of Tarnhill manages the pension plan of Kestrel Freight. Kestrel’s finance director asks her to have the plan buy a warehouse Kestrel no longer needs for $14 million. An independent valuer puts it at $11 million. The plan already holds plenty of property. He says the cash "will keep the company healthy, which is good for everyone’s pension". Olawale arranges the purchase. Has she broken III(A)?',
        steps: [
          'Find the client: the plan’s members. Kestrel hired Tarnhill, but the members will live on this money.',
          'Isolate the action: paying $14 million for an asset worth $11 million, so the plan loses `14 − 11 = 3` million dollars on the first day.',
          'Test loyalty: the benefit goes to the sponsor. A healthier employer is a vague, indirect gain that members did not agree to buy.',
          'Test prudence: overpaying and adding to an already large property holding fails even without the conflict.'
        ],
        answer: 'Breach. She should have refused, explained in writing that the plan cannot pay above fair value to help the sponsor, and taken it to the plan’s trustees and her own compliance team if he pressed. Buying at a fair price could be acceptable only if the asset also fitted the plan on its own merits and the law allowed the deal.' } },
      { worked: { title: 'Case 2: the conference in the sun', setup: 'Tarnhill sends most of its equity orders to Broker Solent. Execution is about average and commissions are a little above other brokers. In return Solent supplies company research that Tarnhill’s analysts use daily, and also pays the hotel and flights for two Tarnhill partners to attend a management retreat. Clients are told, in the annual letter, that "commissions may be used to obtain services". Is III(A) satisfied?',
        steps: [
          'Separate the two benefits. The research feeds investment decisions for clients, so it can justify a somewhat higher commission.',
          'The travel helps Tarnhill’s partners, not clients. It is a business cost of the firm.',
          'Ask whether disclosure rescues it. The wording is vague, and disclosure cannot turn an office expense into a client benefit anyway.',
          'Compare with best execution: average execution at above-average cost is only defensible for the part that buys research.'
        ],
        answer: 'Breach because of the travel, not because of the research. Tarnhill should pay for the travel itself, keep the research arrangement only if its value is reasonable for the commission paid, review Solent’s execution against other brokers, and describe the arrangement to clients in specific words.' } },
      { worked: { title: 'Case 3: the vote and the bank account', setup: 'Tarnhill’s clients hold 3% of Orrin Foods. Orrin’s board proposes a very large share award to its directors. Tarnhill’s own analyst writes that the award will cost shareholders with no link to results. Orrin is also about to choose Tarnhill to run its staff savings plan. The head of institutional business, Yusuf Lind, CFA, instructs the voting team to support the award. Has he broken III(A)?',
        steps: [
          'The votes belong to the clients whose shares they are.',
          'The firm’s own analysis says the proposal hurts them.',
          'The only reason on file to support it is a contract that would benefit Tarnhill.',
          'So the vote was used as a sales tool. The clients’ interest came second to the employer’s.'
        ],
        answer: 'Breach. The proper vote followed the analysis. To prevent a repeat, the policy should keep sales staff away from votes, and send any vote on a current or possible customer to an independent committee or adviser, with the reasons written down.' } },
      { worked: { title: 'Case 4: a costly instruction, properly handled', setup: 'The trustees of a teachers’ pension plan instruct Tarnhill to send a fifth of the plan’s trades to a broker that will, in exchange, pay for the plan’s yearly actuarial report. Olawale tells them in writing that the broker’s commissions are higher and its fills may be slower, estimates the cost and asks them to confirm that the report benefits the plan. They confirm in writing. She follows the instruction. Is this a breach?',
        steps: [
          'The commission belongs to the plan and the people responsible for the plan chose how to use it.',
          'The benefit, an actuarial report for the plan, goes to the beneficiaries.',
          'She warned them that best execution may suffer and gave an estimate, which is what care asks for.',
          'She recorded their confirmation.'
        ],
        answer: 'No breach. Higher commissions alone do not decide it. If the broker had instead been paying for one trustee’s golf club membership, the benefit would not reach the members and she should have declined.' } },
      { key: 'In loyalty cases, find who benefits from the assets, then ask who benefited from the action; when the two differ, you have probably found the breach.' }
    ] },

    { id: 'fair-dealing', h: 'III(B): fair, not equal', los: [0], blocks: [
      { p: 'A firm with four hundred clients cannot speak to all of them at the same second. The Standard knows this. It asks for **fair** treatment when you give analysis, make recommendations or take investment action. It does not ask for identical treatment. The test is whether anyone is put at a disadvantage by the order or the way in which you act.' },
      { fig: { type: 'sides', title: 'Fair is not the same as equal', left: ['Fair, and allowed', ['A short call to large clients after everyone has been sent the note', 'A paid tier with more meetings and custom reports, open to all and disclosed', 'Different trades for clients with different objectives']], right: ['Unfair, and a breach', ['A call to large clients before the note goes out', 'A secret tier that hears of changes first', 'Good trades steered to the accounts that pay most']] } },
      { eg: 'An airline may sell business class with better seats and food. Everyone knows it exists and can buy it. What it may not do is tell business class that the exit is on the left and leave the rest to find out for themselves.' },
      { h3: 'Levels of service' },
      { p: 'Firms may offer different service levels. Two conditions apply. The levels must be **disclosed** to clients and prospective clients, and offered to those who qualify and are willing to pay. And no level may put other clients at a disadvantage. Extra meetings, deeper reports and a named contact are fine. Earlier access to a recommendation that will move the price is not, because the early group gains directly at the expense of the late one.' },
      { h3: 'Releasing a recommendation' },
      { p: 'An **investment recommendation** is any opinion you give about buying, selling or holding a security, whether in a report, an email, a conversation or a post online. When it is new, or when it changes in a way that matters, clients who may act on it should all have a fair chance to do so. That means one release, by the usual channel, to everyone for whom it is suitable, at about the same time.' },
      { list: [
        '**Before release**, tell as few people as possible inside the firm, keep the gap between the decision and the release short, and allow no hints and no trading on it.',
        '**At release**, send to all clients who have an interest, together. For discretionary accounts, act for all the suitable ones in a fair order.',
        '**After release**, you may call individual clients to explain. If some of them cannot easily receive the usual message, use another means so that they are not left behind.'
      ] },
      { h3: 'The client who has not heard about the change' },
      { p: 'A client phones to buy a share. Your firm cut its view to "sell" this morning and the client clearly has not seen it. You may not simply take the order. Tell the client about the change **before** you accept it. If they still want to buy, and the trade raises no other problem, you may go ahead, because it is now an informed choice.' },
      { trap: 'Sending the email to everyone at 9:00 and phoning your three largest clients at 8:45 is a breach, even if the email follows as planned. The order of events is the whole question, so underline every time stamp in the vignette.' },
      { key: 'Fair dealing means nobody is disadvantaged: release to all suitable clients at about the same time, disclose service levels, and warn a client whose order runs against a change they have not seen.' }
    ] },

    { id: 'allocation', h: 'III(B): allocating trades and new issues, in numbers', los: [0, 1], blocks: [
      { p: 'Managers often join the orders of several clients into one **block trade**, because a single large order is cheaper and quicker to manage. The question is what happens when it fills only in part, or at several prices. The fair answer is **pro rata**: every account that ordered gets the same fraction of what it ordered, and every account pays the same average price and bears the same rate of commission.' },
      { formula: 'Allocation = Order size × (Quantity filled ÷ Total ordered)', name: 'Pro rata allocation by order size', vars: [['Order size', 'the quantity decided for that account before the trade'], ['Quantity filled', 'what the market or the issuer actually gave the firm'], ['Total ordered', 'the sum of all the accounts’ orders']], where: 'The bracket is the fill ratio. It is the same for every account.' },
      { worked: { title: 'Worked example: a partial fill at two prices', setup: 'Tarnhill orders 50,000 shares: 30,000 for a pension plan, 15,000 for a charity and 5,000 for a private client. Only 20,000 are bought: 12,000 at $42.10 and 8,000 at $42.25. Allocate them.',
        steps: [
          'Fill ratio: `20,000 ÷ 50,000 = 40%`',
          'Pension plan: `30,000 × 0.40 = 12,000`',
          'Charity: `15,000 × 0.40 = 6,000`',
          'Private client: `5,000 × 0.40 = 2,000`',
          'Check the total: `12,000 + 6,000 + 2,000 = 20,000`',
          'Average price: `(12,000 × 42.10 + 8,000 × 42.25) ÷ 20,000 = 843,200 ÷ 20,000 = $42.16`',
          'Every account pays $42.16, whichever shares were bought first'
        ],
        answer: 'Same ratio, same price. Giving the whole 12,000 bought at $42.10 to the pension plan because it "matches its size exactly" would leave the smaller clients with the dearer shares.' } },
      { p: 'Why order size and not account size? Because the order already reflects what each account needs. Suppose the private client above had the biggest portfolio of the three but needed only a small top-up. Sharing by portfolio value would hand that client more shares than it asked for, and starve the accounts that needed them.' },
      { h3: 'Oversubscribed new issues' },
      { p: 'An initial public offering is **oversubscribed** when investors ask for more shares than exist. Such issues often jump in price on the first day, so an allocation can be a gift. That makes it the most tempting place to be unfair. The rules are simple: gather each account’s interest **before** the allocation is known, share pro rata among the accounts for which the issue is suitable, and leave yourself out.' },
      { worked: { title: 'Worked example: 30,000 shares, orders for 120,000', setup: 'Before the offering of Pelham Robotics, five suitable accounts put in orders: a pension 50,000, a charity 30,000, a family trust 24,000, the portfolio manager’s mother 10,000 (an ordinary client who pays normal fees) and a retired teacher 6,000. Tarnhill receives 30,000 shares.',
        steps: [
          'Total ordered: `50,000 + 30,000 + 24,000 + 10,000 + 6,000 = 120,000`',
          'Fill ratio: `30,000 ÷ 120,000 = 25%`',
          'Pension: `50,000 × 0.25 = 12,500`',
          'Charity: `30,000 × 0.25 = 7,500`',
          'Family trust: `24,000 × 0.25 = 6,000`',
          'Mother’s account: `10,000 × 0.25 = 2,500`',
          'Retired teacher: `6,000 × 0.25 = 1,500`',
          'Check: `12,500 + 7,500 + 6,000 + 2,500 + 1,500 = 30,000`'
        ],
        answer: 'Everyone receives a quarter of what they asked for. The small account gets the same ratio as the pension, and the mother’s account gets the same ratio as everyone else.' } },
      { h3: 'Yourself, your family and your firm' },
      { p: 'When an issue is oversubscribed, the manager and the firm stand aside, so that more shares go to clients. This includes accounts in which the manager has the benefit, such as a personal account or one shared with a spouse. A relative who is an **ordinary fee-paying client** is different. That relative is a client like any other. Favouring them is unfair to the others, and shutting them out is unfair to them.' },
      { worked: { title: 'Worked example: what one selfish order costs the clients', setup: 'Suppose the portfolio manager had added a personal order for 30,000 Pelham shares to the 120,000. The issue is priced at $18.00 and closes its first day at $23.40. What did clients lose?',
        steps: [
          'New total ordered: `120,000 + 30,000 = 150,000`',
          'New fill ratio: `30,000 ÷ 150,000 = 20%`',
          'Clients now get `120,000 × 0.20 = 24,000` shares, and the manager gets `30,000 × 0.20 = 6,000`',
          'First-day gain a share: `23.40 − 18.00 = $5.40`',
          'Gain moved from clients to the manager: `6,000 × 5.40 = $32,400`'
        ],
        answer: 'A "pro rata" calculation does not make this fair, because the manager’s order should not have been in the sum at all.' } },
      { p: 'Pro rata does not always divide neatly. Bonds may trade only in units of $100,000, for example, and a small order’s share may fall below one unit. The policy should say in advance how to round and what happens to accounts below the minimum. A small departure from exact pro rata is fair when the rule was written first and is applied the same way every time.' },
      { trap: 'Never decide the allocation after the result is known. A dealer who buys for "various accounts" and assigns the shares at the close can pick winners, so the order ticket must name each account beforehand. Two family-account traps also point in opposite directions. Giving a parent’s account a larger share is a breach. Refusing a parent’s ordinary client account any share, "to avoid the appearance of a conflict", is also a breach.' },
      { key: 'Fix orders by account before the trade, then give every suitable client the same fill ratio, average price and commission rate; you stand aside from oversubscribed issues, but a relative who is an ordinary client does not.' }
    ] },

    { id: 'fair-cases', h: 'III(B): procedures and worked cases', los: [0, 1], blocks: [
      { table: { caption: 'What to recommend under III(B)', head: ['Procedure', 'What good looks like'], rows: [
        ['Release controls', 'Few people know in advance; short gap; a written rule on conduct before release; one timed release to all'],
        ['Client and holdings list', 'An up-to-date list of who holds what, so that everyone affected by a change can be reached'],
        ['Written allocation policy', 'Interest gathered before the trade; pro rata by order size; one average price; stated rules for minimum lots'],
        ['Records at the time', 'Each order ticket names the account and the time before the fill is known'],
        ['Disclosure', 'Clients are told how trades are allocated and what service levels exist'],
        ['Account comparison', 'Someone independent regularly compares accounts with similar aims, to see whether any does persistently better or is regularly traded first'],
        ['Staff dealing rule', 'Staff and their beneficial accounts do not take part in oversubscribed issues']
      ] } },
      { p: 'Disclosing an unfair allocation policy does not make it fair. If a client signs a form that says "the firm may allocate new issues at its discretion", the firm still has to be fair in how it uses that discretion.' },
      { worked: { title: 'Case 1: the voice note', setup: 'Noor Haddad, CFA, covers shipping companies for a broker. At 8:10 she sends a voice note to three hedge fund clients: "Watch your inbox, I have gone off Halberd Lines." Her report cutting Halberd from "buy" to "sell" goes to all clients at 9:00. Halberd falls 6% by 9:30. She argues that the voice note gave no rating and no numbers. Has she broken III(B)?',
        steps: [
          'Isolate the action: a message to three clients fifty minutes before the general release.',
          'Is it a recommendation? Yes. "Gone off" tells a professional all they need. The form does not matter.',
          'Test for disadvantage: three clients could sell before the fall and everyone else could not.',
          'That the report followed on time does not repair the head start.'
        ],
        answer: 'Breach. She should have said nothing until the report was released, and then called whomever she liked. The firm should limit who knows about pending changes and monitor messages sent on personal phones.' } },
      { worked: { title: 'Case 2: gold and silver service', setup: 'Tarnhill sells two levels of service, set out in its brochure and open to anyone who pays. Silver clients receive all research by email on publication. Gold clients receive the same email at the same time, plus a monthly meeting with an analyst. The sales director proposes a Platinum level that receives rating changes one day early, "fully disclosed". Which levels are acceptable?',
        steps: [
          'Silver and Gold receive recommendations together. Gold buys more explanation, not a head start.',
          'Both are disclosed and available to those who will pay, so the two conditions are met.',
          'Platinum receives news that moves prices before others can act on it.',
          'Disclosure meets one condition. The other, that nobody is disadvantaged, still fails.'
        ],
        answer: 'Silver and Gold are fine. Platinum would break III(B), disclosed or not. The director could offer longer meetings, tailored portfolio reports or access to the firm’s models instead.' } },
      { worked: { title: 'Case 3: a helpful first quarter', setup: 'Tobias Wren, CFA, buys a scarce corporate bond for six similar accounts and gets only a third of what he wanted. One account opened last month and its owner is thinking about adding a much larger sum. Wren gives that account its full order and shares the rest among the other five. The bond then falls in price. Has he broken III(B), and does the fall matter?',
        steps: [
          'Similar accounts with orders in the same block should share the same fill ratio of one third.',
          'One account got 100% because of what it might bring to the firm.',
          'The other five received less than a third. They were disadvantaged by the process.',
          'The fall in price means the favoured client lost money, but the process is judged, not the result.'
        ],
        answer: 'Breach. He should have allocated pro rata. If a new account truly needs bonds more urgently because it is all in cash, the written policy may deal with that, but the reason must be stated before the trade and applied to every new account.' } },
      { worked: { title: 'Case 4: the client who had not read the email', setup: 'At noon on Tuesday Tarnhill changed its view of Selwyn Pharma from "buy" to "sell" and emailed all clients. At 2 pm Mr Abiodun, a retired client who rarely reads email, phones Daniel Osei, CFA, and asks to buy 400 Selwyn shares, "since you recommend it". Osei tells him that the view changed at noon and why. Mr Abiodun thinks about it and still wants 400 shares. The purchase is small and fits his written policy. Osei places it. Any breach?',
        steps: [
          'The change was released to all clients at once, so the release was fair.',
          'The order ran against the new view and the client plainly had not heard.',
          'Osei told him before accepting the order, which is what fair dealing requires.',
          'The trade is small and suitable, so III(C) raises no objection.'
        ],
        answer: 'No breach. If Osei had simply taken the order and pointed to the email, he would have broken III(B). He should note the conversation in the client’s file.' } },
      { key: 'Timing and the fill ratio decide most fair-dealing cases; the best recommendation is a written policy that fixes the allocation before anyone knows the outcome.' }
    ] },

    { id: 'suitability-ips', h: 'III(C): suitability and the investment policy statement', los: [0, 1], blocks: [
      { p: '**Suitability** asks whether an investment fits the client who will own it. The Standard has two branches, and the first job is to see which one you are on. In an **advisory relationship** with a client, you must know the client and fit the portfolio to them. When you run a portfolio to a **stated mandate, strategy or style**, you must fit the portfolio to the mandate.' },
      { table: { caption: 'The two branches of suitability', head: ['', 'Advising a client', 'Managing to a mandate'], rows: [
        ['You must know', 'The client’s circumstances, experience, aims and limits', 'What the fund or mandate says it will do'],
        ['Suitable means', 'Fits this client’s whole portfolio and written policy', 'Fits the stated objectives and limits'],
        ['Individual holders', 'The whole point', 'Not your job to assess each one'],
        ['Typical breach', 'Acting before asking, or on old information', 'Style drift: buying what the mandate does not allow']
      ] } },
      { h3: 'Ask first, then write it down' },
      { p: 'Before you make a recommendation or take action, you must make a reasonable enquiry into the client’s investment experience, risk and return objectives, and financial constraints. The answers go into an **investment policy statement** (IPS). The IPS protects both sides: the client has a record of what was agreed, and you have a standard to measure every trade against, including on days when the market is frightening.' },
      { table: { caption: 'What belongs in an investment policy statement', head: ['Heading', 'What to record'], rows: [
        ['Who the client is', 'Type of client, any separate beneficiaries, and what share of their total wealth you manage'],
        ['Return objective', 'What the money must achieve: income, growth, keeping up with prices, a sum by a date'],
        ['Risk tolerance', 'Ability and willingness to bear loss, and the conclusion you draw'],
        ['Liquidity', 'Expected cash needs, planned deposits and withdrawals, reserve for emergencies'],
        ['Time horizon', 'How long before the money is needed, and whether it comes in stages'],
        ['Tax', 'How income and gains are taxed in the client’s hands'],
        ['Legal and regulatory', 'Trust terms, pension rules, limits on certain holdings'],
        ['Unique circumstances', 'Beliefs, exclusions, a large holding they will not sell, health or family needs'],
        ['How it will be run', 'Asset mix and ranges, benchmark, review dates, who votes the shares']
      ] } },
      { tip: 'Two objectives and five constraints: Return and Risk, then Time, Taxes, Liquidity, Legal and Unique. Many candidates remember it as RRTTLLU.' },
      { h3: 'Risk tolerance has two halves' },
      { p: '**Ability** to bear risk is about facts: wealth, income, horizon, dependants, debts. **Willingness** is about temperament: how the client feels and behaves when values fall. They often disagree. When they do, the prudent course is to plan for the lower of the two and talk to the client about the gap.' },
      { table: { caption: 'Ability and willingness together', head: ['Ability', 'Willingness', 'Sensible conclusion'], rows: [
        ['High', 'High', 'Higher risk may be suitable'],
        ['High', 'Low', 'Respect the low willingness; explain what it costs in return'],
        ['Low', 'High', 'The low ability governs; explain why, whatever the client’s enthusiasm'],
        ['Low', 'Low', 'Lower risk']
      ] } },
      { h3: 'Keeping it alive' },
      { p: 'An IPS goes stale. Review it **at least once a year**, and sooner when something important changes: retirement, marriage, divorce, illness, an inheritance, the sale of a business, a new dependant, or a real shift in the client’s view of risk. If a client will not give full information, you work with what they do give, tell them what that limits, and record it.' },
      { trap: 'A rise in the client’s wealth is not permission to take more risk by yourself. New money changes the facts, so you review the policy with the client first and invest second. Doing it the other way round is the breach.' },
      { key: 'Know which branch you are on: for a client, enquire first, write an IPS, review it at least yearly and when life changes; for a mandate, keep to what it says.' }
    ] },

    { id: 'portfolio-view', h: 'III(C): judge the whole portfolio, not the single holding', los: [0], blocks: [
      { p: 'Suitability is judged **in the context of the client’s total portfolio**. A holding that looks far too risky by itself may be right in a small amount beside other things, because what it adds to the risk of the whole depends on how it moves with the rest. And a holding that looks safe alone may be wrong if the client already has too much of the same thing.' },
      { worked: { title: 'Worked example: a volatile fund that lowers total risk', setup: 'Mrs Adeyemi’s portfolio has a standard deviation of 10%. Her adviser considers moving 10% of it into a fund with a standard deviation of 25%. Compare two funds: one whose returns are unrelated to her portfolio (correlation 0) and one that moves closely with it (correlation 0.9).',
        steps: [
          'Use the two-asset formula: `σ² = w₁² × σ₁² + w₂² × σ₂² + 2 × w₁ × w₂ × σ₁ × σ₂ × ρ`, with `w₁ = 0.90` and `w₂ = 0.10`',
          'First term: `0.90² × 0.10² = 0.008100`',
          'Second term: `0.10² × 0.25² = 0.000625`',
          'With correlation 0 the third term is 0, so `σ = √(0.008725) = 9.34%`',
          'With correlation 0.9 the third term is `2 × 0.90 × 0.10 × 0.10 × 0.25 × 0.9 = 0.004050`',
          'So `σ = √(0.012775) = 11.30%`'
        ],
        answer: 'Two funds, equally volatile alone. One takes her total risk down from 10% to 9.34% and the other takes it up to 11.30%. The holding’s own volatility does not answer the suitability question.' } },
      { fig: { type: 'bars', title: 'Total portfolio risk after a 10% holding in a volatile fund', unit: '%', dp: 2, items: [['Before', 10.00, 'standard deviation of the portfolio today'], ['Add unrelated fund', 9.34, 'correlation 0'], ['Add similar fund', 11.30, 'correlation 0.9']] } },
      { p: 'The same logic runs the other way. A client who works for a bank, owns the bank’s shares and has a pension from it is already heavily exposed to that bank. Adding its bonds may look cautious on paper. For this client it piles more weight on one support.' },
      { eg: 'Chilli powder eaten by the spoonful is a mistake. A pinch in a large pot improves the meal.' },
      { p: 'The portfolio view cuts both ways in a vignette. An adviser who buys a volatile holding is not automatically in breach: look for the size of it, the reason given and what the IPS allows. But "it diversifies" must be a real analysis. A holding the IPS forbids stays forbidden, however well it diversifies, until the client agrees to change the IPS.' },
      { h3: 'What if you only see part of the client’s wealth?' },
      { p: 'You may manage a small slice while other advisers hold the rest. Ask about the rest. If the client will not say, or tells you to treat your slice alone, record that and make your judgement on what you know. You cannot be blamed for facts you asked for and were refused, but you can be blamed for not asking.' },
      { key: 'Suitability is a question about the total portfolio: a small volatile holding may reduce risk, and a safe-looking one may add to a concentration.' }
    ] },

    { id: 'unsolicited', h: 'III(C): when the client asks for an unsuitable trade', los: [0, 1], blocks: [
      { p: 'An **unsolicited trade** is one the client asks for without your having suggested it. If it fits the policy, place it. The difficulty starts when it does not. Two ideas pull against each other: it is the client’s money, and you have a duty of care. The Standard settles it with a conversation, held before the trade, that grows with the size of the problem.' },
      { fig: { type: 'flow', title: 'Handling an unsuitable client request', steps: [['1. Pause', 'Do not trade yet'], ['2. Explain', 'Say how it departs from the IPS and what it could do'], ['3. Size it', 'Would it change the whole portfolio materially?'], ['4a. Small effect', 'Follow the firm’s approval policy; client accepts in writing; trade'], ['4b. Large effect', 'Update the IPS, or use a separate client-directed account'], ['5. No agreement', 'Consider whether you can go on advising']] } },
      { h3: 'Step by step' },
      { list: [
        '**Pause and explain.** Tell the client that the trade does not fit the policy, why, and what a bad result would look like in money. Do this before anything is executed.',
        '**Judge materiality.** Ask what share of the portfolio is involved and what a severe fall would do to the client’s aims.',
        '**If the effect is small,** follow the firm’s policy for approving such trades. That usually means a record that the client asked for it, was warned, and still wants it.',
        '**If the effect is large,** the request is telling you that the IPS may be wrong. Go back through the client’s aims and circumstances. If they have truly changed, revise the IPS first and trade under the new one.',
        '**If the client will not change the IPS but still wants the trade,** one answer is a separate account that the client directs, kept out of the portfolio you manage, if the firm allows it.',
        '**If none of these works,** you may have to decide whether you can continue as adviser at all.'
      ] },
      { worked: { title: 'Worked example: the same share, two sizes', setup: 'Mr Falk, aged 68, has a $900,000 portfolio and an IPS with a below-average risk tolerance. He asks to buy shares in a small loss-making battery company. Compare a request for $9,000 with a request for $180,000, and test each with a 50% fall in the share.',
        steps: [
          'Small request: `9,000 ÷ 900,000 = 1%` of the portfolio',
          'A 50% fall costs `0.50 × 9,000 = $4,500`, which is `4,500 ÷ 900,000 = 0.5%` of the portfolio',
          'Large request: `180,000 ÷ 900,000 = 20%` of the portfolio',
          'A 50% fall costs `0.50 × 180,000 = $90,000`, which is `90,000 ÷ 900,000 = 10%` of the portfolio'
        ],
        answer: 'The first is a small departure: explain, document under the firm’s policy and place it if he still wishes. The second could change his retirement: no trade until the IPS has been reviewed, or a separate directed account is agreed.' } },
      { trap: 'A signed waiver does not replace the conversation, and it does not make a large unsuitable trade acceptable in the portfolio you manage. For a material trade, the right answer talks about reviewing the IPS.' },
      { tip: 'Look for the word "first" in the question: "what should she do first?" The answer is almost always to discuss the trade and its unsuitability with the client before acting.' },
      { key: 'Discuss before you trade; a small departure can go ahead under the firm’s policy with a record, a material one needs a revised IPS, a separate directed account or, at the end of the road, a parting of ways.' }
    ] },

    { id: 'suitability-cases', h: 'III(C): procedures and worked cases', los: [0, 1], blocks: [
      { table: { caption: 'What to recommend under III(C)', head: ['Procedure', 'Detail'], rows: [
        ['Standard fact-finding form', 'Experience, objectives, constraints and wealth held elsewhere, completed before any advice'],
        ['Written IPS for each client', 'Signed, with ranges for each asset type and a benchmark'],
        ['Timed reviews', 'At least yearly, plus whenever the client reports a major change; the system reminds the adviser'],
        ['Suitability test per product', 'What it adds to return, risk and diversification; whether the client understands it; whether the IPS allows it'],
        ['Checks before trading', 'An automatic block when a trade would breach an IPS or fund limit'],
        ['Unsolicited trade policy', 'Who must approve, what the client must acknowledge, when the IPS must be reopened'],
        ['Mandate monitoring', 'Someone other than the manager compares fund holdings with the published strategy']
      ] } },
      { worked: { title: 'Case 1: good idea, no questions asked', setup: 'Ines Moreau, CFA, meets a new client, a 35-year-old surgeon with a high income. In the first week, before the fact-finding meeting, Moreau invests the whole deposit in a diversified global share fund. "At 35, with that salary, it could hardly be wrong," she says. The meeting later shows that the client is saving for a house purchase in eight months. Is this a breach only because of the house?',
        steps: [
          'Branch: advisory relationship, so enquiry comes before action.',
          'Isolate the action: investing on assumptions drawn from age and job.',
          'Test: horizon, liquidity needs and experience were not asked. The duty was missed on the day of the trade.',
          'The house shows why the rule exists. But if there had been no house, the enquiry would still have been missing.'
        ],
        answer: 'Breach, whatever the meeting later revealed. She should have held the money in cash or something close to it, completed the enquiry, agreed an IPS and then invested. The house money needs a short, safe home.' } },
      { worked: { title: 'Case 2: the volatile fund', setup: 'Mrs Adeyemi’s IPS allows up to 15% in alternative investments and states a moderate risk tolerance. Her adviser studies a commodity fund, sees that its returns have had little relationship with the rest of her portfolio, explains the fund’s swings to her, and invests 10%. In the next six months the fund falls 18% while her shares rise. Her son complains that a commodity fund can never be suitable for a woman of 70. Is he right?',
        steps: [
          'Branch: advisory, with a current IPS.',
          'Compare with the IPS: 10% is inside the 15% limit.',
          'Portfolio view: low correlation means a small holding can reduce total risk, as in the worked example above.',
          'Client understanding: the swings were explained.',
          'Result: the fall in value is not evidence of a breach.'
        ],
        answer: 'No breach. The process was sound: permitted, sized, analysed and explained. If the adviser had put in 30%, or had relied on a guess that it "diversifies", the answer would change.' } },
      { worked: { title: 'Case 3: the bond fund that wandered', setup: 'Wren runs the Tarnhill Short Income Fund. Its documents say it holds investment-grade bonds with less than three years to maturity. Yields on short bonds are poor, so he puts 20% into ten-year bonds of excellent quality. The fund beats its rivals. He reasons that investors "want returns". Which branch applies, and is there a breach?',
        steps: [
          'Branch: a stated mandate, so the test is the fund’s documents.',
          'Compare: ten years is well above the three-year limit. High credit quality does not answer a maturity limit.',
          'Consider the investors: they chose low sensitivity to interest rates and now carry much more of it without knowing.',
          'Better performance does not repair the departure.'
        ],
        answer: 'Breach of III(C), and disloyal to the investors under III(A). He should sell the long bonds and report the matter to compliance. If he believes the mandate is out of date, the route is to change the documents through the proper process and give investors notice before the change.' } },
      { worked: { title: 'Case 4: the policy from another life', setup: 'Moreau wrote Jon Petrov’s IPS four years ago: high risk tolerance, twenty-year horizon, no income needed. Eighteen months ago he told her assistant that he had divorced and given up work to look after a disabled child. Moreau has gone on investing exactly as the IPS says, and sends him excellent quarterly reports. She says every trade matches the written policy. Is that a defence?',
        steps: [
          'The IPS must be reviewed at least once a year. Four years have passed.',
          'A major change was reported. It affects income needs, liquidity, dependants and the ability to bear risk.',
          'What the assistant was told counts as told to the firm. The gap in passing it on is a firm problem as well.',
          'Trading in line with a policy known to be out of date is not suitable investing.'
        ],
        answer: 'Breach. She should have reviewed the IPS each year and as soon as the news arrived. The firm should require staff to log and forward any change in a client’s circumstances, and should stop discretionary trading when a review is overdue.' } },
      { key: 'In suitability cases check three dates: when the client was asked, when the IPS was last reviewed, and when the trade was done; the trade must come last.' }
    ] },

    { id: 'performance', h: 'III(D): showing performance fairly', los: [0, 1], blocks: [
      { p: 'Performance is what sells investment management, so it is where the temptation to flatter is strongest. III(D) asks that any performance information you give be **fair, accurate and complete**. You must not give a false impression by what you say, by what you show or by what you leave out. It covers past results and any suggestion about what a client may expect in future.' },
      { def: ['Composite', 'A group of all the accounts a firm manages to a similar strategy, reported together as one weighted return, instead of one hand-picked account.'] },
      { p: 'The simplest way to mislead is to choose. Any firm with enough accounts has one that did very well. A composite removes the choice: every account of that type goes in, by a rule written in advance. The returns are weighted by size, so that a tiny lucky account does not count as much as a large one.' },
      { h3: 'Terminated accounts' },
      { p: 'Clients who leave often leave because results were poor. If their accounts are deleted from the history, the record improves with every unhappy departure. This is **survivorship bias**. So **terminated accounts stay in the composite** for the whole of the period in which they were managed, and the presentation should make clear that they are included and when they ended.' },
      { worked: { title: 'Worked example: three versions of the same year', setup: 'Tarnhill ran four similar growth accounts for the whole of last year. Opening values and returns: A $40 million, 8%; B $30 million, 10%; C $20 million, 12%; D $10 million, −5%. Client D left at the year end.',
        steps: [
          'Gain or loss in $ million: `40 × 0.08 = 3.2`, `30 × 0.10 = 3.0`, `20 × 0.12 = 2.4` and `10 × (−0.05) = −0.5`',
          'Full composite: `(3.2 + 3.0 + 2.4 − 0.5) ÷ (40 + 30 + 20 + 10) = 8.1 ÷ 100 = 8.10%`',
          'Leaving out D: `(3.2 + 3.0 + 2.4) ÷ (40 + 30 + 20) = 8.6 ÷ 90 = 9.56%`',
          'Showing only the best account, C: 12.00%'
        ],
        answer: 'The fair figure is 8.10%. The other two are correctly calculated and still misleading, because a reader would take them for the result of the strategy.' } },
      { fig: { type: 'bars', title: 'One year, one strategy, three possible adverts', unit: '%', dp: 2, items: [['Best account only', 12.00, 'cherry-picked'], ['Without the client who left', 9.56, 'survivorship bias'], ['All accounts', 8.10, 'fair composite']] } },
      { h3: 'Gross and net' },
      { p: 'A **gross** return is before the management fee. A **net** return is after it, and it is what the client keeps. Either may be shown as long as the presentation says plainly which it is, though some regulators insist on net figures in advertising. The mistake is to show gross with no label, or beside a rival’s net return.' },
      { worked: { title: 'Worked example: why the label matters', setup: 'Suppose the strategy above earned 8.10% gross each year for ten years, and the fee takes 1 percentage point a year, leaving 7.10% net. What does $1 million become?',
        steps: [
          'Gross: `1,000,000 × 1.081^10 = $2,178,999`',
          'Net: `1,000,000 × 1.071^10 = $1,985,613`',
          'Difference: `2,178,999 − 1,985,613 = $193,385`'
        ],
        answer: 'A reader shown only the gross line would expect about $193,000 more than a fee-paying client would have. That is why gross or net must be stated.' } },
      { h3: 'Simulated results and earlier firms' },
      { p: 'A **simulated** or back-tested record shows what a model would have earned in the past. Nobody actually earned it, and the model was usually built by someone who already knew what happened. You may show it if it is clearly labelled as simulated, kept separate from real results, and accompanied by the main assumptions, such as trading costs and fees.' },
      { p: 'A manager who moves firms may want to show what they earned before. This is allowed only if the presentation says where the record comes from, what part the person played and what was achieved there. The records needed to support it belong to the old employer, so permission is needed to take or use them. Chapter 5, on duties to employers, covers that side.' },
      { h3: 'Short presentations' },
      { p: 'A one-page advert cannot carry every detail. It may be brief if it says that it is limited, and if fuller information is available and given on request. Brevity is never an excuse for a false impression.' },
      { list: [
        '**Choice of period.** Starting the chart at the bottom of a crash flatters everyone. Use standard periods and keep to them.',
        '**Short periods.** A quarter of 4% is not "17% a year". Compounding gives `1.04⁴ − 1 = 16.99%`, but three months say nothing about the other nine.',
        '**Benchmark.** Use one that matches the strategy, and explain any change of benchmark.',
        '**Promises.** Past returns must not be presented as what the client will get.'
      ] },
      { key: 'Fair, accurate and complete: show the whole composite including accounts that left, label gross or net and simulated or real, name where the record was earned, and offer the detail behind any summary.' }
    ] },

    { id: 'performance-cases', h: 'III(D): GIPS, procedures and worked cases', los: [0, 1], blocks: [
      { p: 'The **Global Investment Performance Standards** (GIPS) are voluntary standards for calculating and presenting performance. They set out in detail how to define the firm, build composites, treat terminated accounts and disclose fees. Following them is one good way to meet III(D). It is **not the only way**: a member whose firm does not claim compliance can still satisfy III(D) with a fair, accurate and complete presentation.' },
      { p: 'Compliance with GIPS is claimed by a **firm**, across the whole firm. An individual or a single department cannot claim it, and there is no such thing as being "mostly compliant". Level III teaches the standards themselves. Here you only need to know how they relate to III(D).' },
      { table: { caption: 'What to recommend under III(D)', head: ['Procedure', 'Why it helps'], rows: [
        ['Apply GIPS, or adopt their main ideas', 'A tested and complete set of rules, familiar to clients'],
        ['Present weighted composites of similar accounts', 'Removes hand-picking'],
        ['Include terminated accounts and say when they ended', 'Removes survivorship bias'],
        ['Think about the reader’s knowledge', 'A pension board and a first-time investor need different explanations'],
        ['State gross or net, simulated or live, currency, period and benchmark', 'Prevents a true number from giving a false impression'],
        ['Keep the data and calculations behind every published figure', 'Lets anyone check and correct it'],
        ['Have compliance review material before it is used', 'Puts a second, independent pair of eyes on it']
      ] } },
      { worked: { title: 'Case 1: the representative account', setup: 'A Tarnhill leaflet says: "Growth strategy, last year: 12%, net of nothing, a result to be proud of. Full details on request." The figure is account C from the worked example. An assistant says that the leaflet offers details and the number is true, so it is acceptable. Is it?',
        steps: [
          'Isolate the action: presenting one account’s return as the strategy’s return.',
          'Accurate? The arithmetic is right. Complete? No: three other accounts are missing and the reader is not told.',
          'Fair? The composite earned 8.10%, so the impression is false.',
          'The offer of more detail helps a summary that is fair in the first place. It cannot rescue a misleading one.'
        ],
        answer: 'Breach. Show the 8.10% composite, state plainly that it is before fees, name the period and the benchmark, and then offer the detail. The jokey phrase "net of nothing" does not tell an ordinary reader that fees are still to come off.' } },
      { worked: { title: 'Case 2: ten years of history for a two-year-old model', setup: 'Wren launched a factor model two years ago. His slide shows one unbroken line covering ten years, titled "Factor strategy performance". The first eight years come from running the model over old data, with no trading costs. In the talk he mentions that "some of this is modelled". Is III(D) met?',
        steps: [
          'Two different things have been joined: simulated and actual results.',
          'The title and the unbroken line tell the reader that all ten years were earned.',
          'Leaving out trading costs flatters the simulated part, and that is not disclosed.',
          'A spoken aside does not travel with the slide.'
        ],
        answer: 'Breach. He should mark the start of real trading, show the two parts separately, label the first as simulated on the slide itself, and state the assumptions, including costs and the fact that the model was designed with knowledge of those years. Showing a back-test is not the problem. Dressing it as history is.' } },
      { worked: { title: 'Case 3: bringing a record along', setup: 'Leila Brandt, CFA, joins Tarnhill from Calder & Moss, where she was one of three people who jointly ran a value portfolio. With Calder & Moss’s written permission she uses its return data. Her biography says: "At Calder & Moss, Leila was one of three managers of a value portfolio that returned 11% a year, net of fees, over six years." A colleague suggests a snappier version: "Leila’s value portfolio returned 11% a year." Is either acceptable?',
        steps: [
          'Source: the earlier firm is named, so nobody will think that Tarnhill earned it.',
          'Role: her share in the work, one of three, is stated.',
          'Basis: net of fees, with the period given. The data were used with permission and can be supported.',
          'The snappier version drops the firm, the team, the period and the word "net". Readers would credit her alone, and might think it happened at Tarnhill.'
        ],
        answer: 'The first version is acceptable. The second breaks III(D), and also the rule against misrepresentation in Standard I. Notice that the number is the same in both; what changed is the impression it gives.' } },
      { worked: { title: 'Case 4: compliant in one corner', setup: 'Tarnhill’s small-companies desk builds its composites carefully and follows the GIPS rules. The rest of the firm does not. The desk’s brochure says: "Our desk’s results are GIPS compliant." The numbers themselves are fair and complete. Any problem?',
        steps: [
          'Separate the numbers from the claim. The numbers meet III(D).',
          'The claim is false, because only a whole firm can claim compliance.',
          'A false claim gives the reader unearned comfort about the figures.'
        ],
        answer: 'The claim must go. The desk may keep its presentation and describe exactly how the figures were calculated. If the firm wants to claim compliance, it must bring the whole firm up to the standards.' } },
      { key: 'GIPS is a sound route to III(D) but not the only one, and only a whole firm can claim it; a true number in a misleading frame is still a breach.' }
    ] },

    { id: 'confidentiality', h: 'III(E): keeping client information confidential', los: [0, 1], blocks: [
      { p: 'Clients tell advisers things they may not have told their families: debts, illnesses, quarrels, plans to sell a business. They will only do so if they trust you to keep quiet. III(E) asks you to keep confidential what you learn about a client **through the professional relationship**. It covers facts, plans and opinions, and it covers the simple fact that someone is a client if they would expect that to be private.' },
      { p: 'Three groups are protected: **current, former and prospective** clients. The duty does not end when the account closes, and it begins before the account opens. A person who showed you their finances while choosing an adviser, and then chose someone else, is still protected.' },
      { h3: 'The three exceptions' },
      { list: [
        '**The law requires you to disclose it.** Examples are a court order, or a duty to report suspicious transactions to the authorities.',
        '**The information concerns illegal activity by the client.** The Standard does not oblige you to protect a crime. But it does not tell you to go straight to the newspapers or the police either.',
        '**The client permits it.** Consent should be specific about what may be shared and with whom, and is best in writing.'
      ] },
      { p: 'The exceptions release you from the Standard. They do not release you from the **law**. If local law says that information must stay confidential, you keep it confidential even though an exception seems to apply. If local law requires a report, you report. When you suspect a crime, take it first to your supervisor, compliance or a lawyer, because the rules on who may be told, and in particular on whether the client may be told, can be strict.' },
      { fig: { type: 'flow', title: 'May I disclose this client information?', steps: [['Is it client information?', 'Learned through the relationship; client past, present or possible'], ['Does the law forbid disclosure?', 'If so, stop'], ['Does an exception apply?', 'Law requires it, illegal activity, or client consent'], ['Who needs to know?', 'Share the least, with the right person only'], ['Unsure?', 'Ask compliance or a lawyer before you speak']] } },
      { h3: 'Colleagues and service providers' },
      { p: 'You may share what is needed with colleagues who are **working for the same client**: the tax specialist, the dealer, the person who prepares statements. You may not share it with colleagues who merely find it useful, such as the sales team for another product. The test is whether the person needs it to serve this client.' },
      { h3: 'CFA Institute investigations' },
      { p: 'When CFA Institute’s Professional Conduct Program looks into a member’s conduct, it may ask for documents that contain client information. Cooperating with such an enquiry, as far as the law allows, is not a breach of III(E). The Program keeps what it receives confidential.' },
      { h3: 'Electronic information' },
      { p: 'Most leaks today are accidents: a wrong address filled in automatically, a laptop on a train, a shared folder open to everyone, client details typed into an outside website or an artificial intelligence tool the firm has not approved. You do not need to be a security engineer. You do need to understand and follow your firm’s rules, and to raise it if they are plainly inadequate.' },
      { table: { caption: 'What to recommend under III(E)', head: ['Risk', 'Procedure'], rows: [
        ['Careless talk', 'No client names in public places; simplest rule of all: do not discuss a client except with people working on that account'],
        ['Too many people with access', 'Limit files to those who need them; remove access when staff change jobs'],
        ['Misdirected email', 'Encryption, delayed sending, a check on outside addresses, a report line for mistakes'],
        ['Outside websites and tools', 'An approved list; no client data in any other'],
        ['Unclear consent', 'Ask each client how they want to be contacted and who else may receive information; keep it on file'],
        ['Suspected crime', 'A written route to compliance and legal advice, with a warning not to alert the client before taking that advice'],
        ['Client leaves or never joins', 'Keep and dispose of records under the same rules as for current clients']
      ] } },
      { trap: '"She is not a client any more" and "he never became a client" are not exceptions. Nor is "it was good news", nor "the journalist already knew, I only confirmed it", nor "I only told another CFA charterholder".' },
      { key: 'Protect information about current, former and prospective clients unless the law requires disclosure, it concerns illegal activity, or the client consents; and always obey the law on top.' }
    ] },

    { id: 'confidentiality-cases', h: 'III(E): worked cases', los: [0, 1], blocks: [
      { worked: { title: 'Case 1: the helpful introduction', setup: 'Osei advises Mrs Quintero, who tells him that she has agreed to sell her bakery chain and will receive about $5 million in March. Tarnhill has a separate team that sells insurance. Osei emails that team her name and the amount, "as a warm lead for March". She was never asked. She would probably have been glad of the insurance. Is this a breach?',
        steps: [
          'The information came through the advisory relationship and is plainly sensitive.',
          'The insurance team is not working for Mrs Quintero. They want to sell her something.',
          'No exception applies: no law, no crime, no consent.',
          'That she might have liked the result does not give consent on her behalf.'
        ],
        answer: 'Breach, even though it stayed inside one firm. He should have asked, "May I pass your details to our insurance colleagues?" and sent only what she agreed to. A referral reward between the teams would raise a disclosure question under Standard VI as well.' } },
      { worked: { title: 'Case 2: the pitch that failed', setup: 'Moreau spent two hours with Gareth Pyle, who described the finances of his engineering firm, including a loan it could not repay. He then chose another adviser. A month later a Tarnhill client says he is thinking of investing in Pyle’s firm. Moreau says, "I would look very hard at their debts." She reveals no numbers. She thinks loyalty to her actual client comes first. Is she right?',
        steps: [
          'Pyle was a prospective client, and he is protected.',
          'The hint is based on what he told her in confidence. A hint is a disclosure.',
          'Loyalty to one client does not entitle her to use another person’s confidences.',
          'No exception applies. A loan in difficulty is not illegal activity.'
        ],
        answer: 'Breach. She could have helped her client honestly by recommending a full and independent check of any private company’s accounts, which is good advice in every case and gives nothing away. If she could not advise fairly while knowing what she knew, she should have declined to advise on that investment.' } },
      { worked: { title: 'Case 3: odd payments', setup: 'Osei notices that a client’s account receives large sums from unconnected companies and sends them on abroad within hours. Asked about it, the client laughs and says, "Best not to ask." Local law requires firms to report suspected money laundering and forbids telling the client that a report is being considered. Osei wants to do the right thing. What should he do?',
        steps: [
          'The information concerns possible illegal activity, and the law requires a report. The Standard does not stand in the way.',
          'The law also sets how it is done, including not warning the client.',
          'He is not the right person to investigate or to decide alone.',
          'He should not go on processing the payments as if nothing had happened, since that could mean taking part.'
        ],
        answer: 'Report at once to compliance, or to the officer the firm has named for this, with the records, and follow their instructions. He should not tell the client, nor discuss it with colleagues who are not involved. Reporting through the legal route is not a breach of III(E). Staying silent could break the law and Standard I.' } },
      { worked: { title: 'Case 4: the wrong Anna', setup: 'Late at night Osei emails a full valuation of Anna Lindqvist’s portfolio to Anna Lindgren, another client, because the address was filled in automatically. Firm rules require such files to be encrypted and sent through the client portal. He notices next morning, says nothing, and hopes. What went wrong, and what should happen now?',
        steps: [
          'Information about one client reached another person. It was not deliberate, but he had been given procedures that would have stopped it and did not use them.',
          'Silence makes it worse: Ms Lindqvist cannot protect herself from something she does not know about.',
          'The firm may have a legal duty to report the leak within a set time.'
        ],
        answer: 'Breach, through carelessness. He should tell compliance immediately, ask Ms Lindgren to delete the file and confirm that she has, and make sure Ms Lindqvist is told in line with the firm’s policy and the law. The firm should block unencrypted client files from leaving by email, instead of trusting tired people to remember.' } },
      { key: 'A hint, a confirmation and a misdirected email are all disclosures; ask whether the client agreed, whether the law compels it, and whether the listener is working for that client.' }
    ] },

    { id: 'vignette', h: 'A full vignette, worked question by question', los: [0, 1], blocks: [
      { p: 'Here is how the pieces look when they arrive together. Level II prints a vignette and follows it with four questions. We ask six, so that all five duties appear. Read the story once for the people and the dates, then return to it for each question.' },
      { h3: 'Caldermoor Wealth' },
      { p: 'Elif Sandoval, CFA, is a portfolio manager at Caldermoor Wealth. She runs the pension plan of Brackwell Ceramics. The plan’s written policy limits any one share to 5% of assets. After a rise in price, Brackwell’s own shares are 6% of the plan, and Sandoval’s analysis says they are overvalued. Brackwell’s finance director, Hugh Penrose, asks her not to sell, because a sale "would look bad", and reminds her that the mandate is up for renewal. She keeps the 6% and writes in her file: "Client has asked us to hold."' },
      { p: 'In April Caldermoor receives 24,000 shares of a new issue, Vantry Robotics. Four suitable accounts had ordered, before the allocation was known, 40,000, 20,000, 12,000 and 8,000 shares. The last belongs to Sandoval’s father, a client who pays the normal fee. To avoid "any question of favouritism" she gives his account nothing and adds its share to that of the largest account.' },
      { p: 'On a Monday in June Caldermoor changes Vantry from "buy" to "sell". At 10:00 it emails all clients together. From 10:30 Sandoval telephones her ten largest clients to discuss the reasons, a service that Caldermoor describes in its brochure. On Tuesday Ms Tran, a smaller client, phones to buy Vantry "on your recommendation". Sandoval’s assistant, who is also bound by the Standards as a CFA candidate, places the order and does not mention the change.' },
      { p: 'Ravi Menon is 71 and retired. His $800,000 portfolio has an IPS with a below-average risk tolerance, reviewed five months ago. Nothing in his life has changed. He tells Sandoval to put $200,000 into a fund that takes borrowed positions in digital currencies, which his neighbour recommended.' },
      { p: 'Caldermoor’s brochure for its growth strategy reports last year’s return as "8.25%, before fees". The strategy had three accounts, all managed for the full year. Their opening values and gross returns were $50 million at 9%, $30 million at 7% and $20 million at −2%. The third client left on 31 December, and the brochure does not mention that account.' },
      { p: 'Sandoval sits on the fundraising committee of a museum. The chair asks whether Dr Aldous Finch could afford a large gift. Dr Finch closed his Caldermoor account last year. Sandoval replies, "He is no longer a client, so I can say that he left us with about nine million."' },
      { h3: 'Question 1: the Brackwell shares' },
      { worked: { title: 'By keeping the 6% holding, did Sandoval violate III(A)?', setup: 'A: No, because she followed the client’s instruction. B: No, because the holding grew through price rises and not through a purchase. C: Yes, because she put the sponsor’s wishes before the interests of plan members.',
        steps: [
          'Client: the plan members. Penrose speaks for the sponsor, so A mistakes the hirer for the client.',
          'Rule: the limit is 5% and the holding is 6%, `6 − 5 = 1` percentage point over. How it got there does not matter once she knows, so B fails.',
          'Motive: the reasons on file are the sponsor’s image and the renewal. Her own analysis pointed the other way.'
        ],
        answer: 'C. She should have cut the holding to within the limit and explained why in writing. If the plan’s trustees wanted a higher limit for a sound reason, they could change the policy through their own process.' } },
      { h3: 'Question 2: the new issue' },
      { worked: { title: 'How many Vantry shares should the father’s account have received?', setup: 'A: 0. B: 2,400. C: 8,000.',
        steps: [
          'Total ordered: `40,000 + 20,000 + 12,000 + 8,000 = 80,000`',
          'Fill ratio: `24,000 ÷ 80,000 = 30%`',
          'Father’s account: `8,000 × 0.30 = 2,400`',
          'The other accounts: `40,000 × 0.30 = 12,000`, `20,000 × 0.30 = 6,000` and `12,000 × 0.30 = 3,600`',
          'Check: `12,000 + 6,000 + 3,600 + 2,400 = 24,000`'
        ],
        answer: 'B. He is an ordinary fee-paying client, so leaving him out broke III(B). It also favoured the largest account, which got 14,400 shares, or 36% of its order, while two others got 30%.' } },
      { h3: 'Question 3: the change of view' },
      { worked: { title: 'Which action on Monday or Tuesday violated III(B)?', setup: 'A: Telephoning the ten largest clients from 10:30. B: Taking Ms Tran’s order without mentioning the change. C: Both.',
        steps: [
          'The email reached everyone together at 10:00, so the release was fair.',
          'The calls came afterwards and gave explanation, under a service level that is disclosed. No one lost a chance to act.',
          'Ms Tran’s words show that she did not know the view had changed. The assistant took the order without telling her.'
        ],
        answer: 'B. The assistant should have told her about the change before accepting the order. A procedure to recommend: the order system shows a warning when an order runs against a recent change, and staff must confirm that the client was told.' } },
      { h3: 'Question 4: Mr Menon’s request' },
      { worked: { title: 'What should Sandoval do first?', setup: 'A: Place the trade after he signs a risk waiver. B: Discuss with him how the trade departs from his IPS and what it could do to his portfolio. C: Refuse and end the relationship.',
        steps: [
          'Size: `200,000 ÷ 800,000 = 25%` of the portfolio, which is material.',
          'Fit: a borrowed position in a very volatile asset does not match a below-average risk tolerance.',
          'A jumps to the paperwork. C is the last resort, not the first.',
          'The process starts with a conversation, then a review of the IPS.'
        ],
        answer: 'B. If the talk shows that his aims have not changed, the fund does not belong in the managed account. He could buy it, preferably in a smaller size, through a separate account that he directs, if Caldermoor allows it.' } },
      { h3: 'Question 5: the brochure' },
      { worked: { title: 'Under III(D), the brochure’s 8.25% is best described as:', setup: 'A: Acceptable, because it is labelled "before fees". B: Misleading, because it should be 6.20%. C: Misleading, because only net returns may be shown.',
        steps: [
          'Rebuild the figure shown: `(50 × 0.09 + 30 × 0.07) ÷ (50 + 30) = 6.6 ÷ 80 = 8.25%`. So the third account was left out.',
          'It was managed for the whole year, so it belongs in the composite.',
          'Full composite: `(4.5 + 2.1 − 0.4) ÷ (50 + 30 + 20) = 6.2 ÷ 100 = 6.20%`',
          'Gross figures may be shown if labelled, unless local rules say otherwise, so C is too strong. The label does not cure the missing account, so A fails.'
        ],
        answer: 'B. The brochure should show 6.20% before fees, include the terminated account and say when it ended. Leaving it out added about two percentage points.' } },
      { h3: 'Question 6: Dr Finch' },
      { worked: { title: 'Did Sandoval’s reply about Dr Finch violate III(E)?', setup: 'A: No, because he is a former client. B: No, because the museum is a good cause. C: Yes.',
        steps: [
          'She learned his wealth through the professional relationship.',
          'Former clients are protected, so A is wrong.',
          'The three exceptions are legal requirement, illegal activity and consent. A good cause is not one of them, so B is wrong.'
        ],
        answer: 'C. She should have said that she cannot discuss whether anyone is or was a client. The committee can ask Dr Finch itself.' } },
      { h3: 'What to tell Caldermoor' },
      { p: 'Take each decision out of the moment and put it in a rule: an automatic alert when a limit is passed, allocation by formula, a warning on orders against the current view, a set process for unsuitable requests, a composite rule that keeps departed accounts in, and a standard reply about clients. A good recommendation names the rule, who runs it and how it is checked.' },
      { tip: 'Wrong options in these questions tend to reuse four excuses: the client asked for it, the result was good, it was disclosed, and the person is no longer a client. Learn to distrust all four until you have checked the facts.' },
      { key: 'Take one action at a time, name the client and the duty, do any arithmetic, and reject options that lean on instructions, outcomes, vague disclosure or departed clients.' }
    ] }
  ],
  recap: [
    'The duty of loyalty follows the money: it is owed to those who ultimately benefit, such as plan members and all trust beneficiaries, not to whoever hired you.',
    'For a pooled fund, loyalty and suitability both mean keeping to the stated mandate.',
    'Client commissions are client assets: seek the best overall execution, use soft dollars only for what helps investment decisions for clients, and pay the firm’s overheads with the firm’s money.',
    'Directed brokerage is the client’s choice and is allowed when it benefits the client or the beneficiaries; warn them that execution may suffer.',
    'Proxy votes have value and belong to the client; vote on an informed basis, or skip a vote only where cost outweighs benefit under a disclosed policy.',
    'Fair dealing is not equal treatment: service levels are fine if disclosed and if nobody is disadvantaged.',
    'Release new and changed recommendations to all suitable clients at about the same time, and tell a client about a change before taking an order against it.',
    'Allocate part fills and oversubscribed issues pro rata by order size at one average price; staff stand aside, and relatives who are ordinary clients are treated like any other client.',
    'In an advisory relationship, enquire first, write an IPS, and review it at least once a year and whenever circumstances change materially.',
    'Judge suitability on the total portfolio, not on one holding by itself.',
    'For an unsuitable request: discuss first; a small effect goes through the firm’s approval policy, a material one needs a revised IPS or a separate directed account.',
    'Performance must be fair, accurate and complete: composites, terminated accounts included, gross or net labelled, simulated results marked, earlier firms named.',
    'GIPS is one way to meet III(D), not the only way, and only a whole firm can claim compliance.',
    'Information about current, former and prospective clients stays confidential unless the law requires disclosure, it concerns illegal activity, or the client agrees; the law always applies on top.'
  ],
  formulas: [
    ['Fill ratio', 'Fill ratio = Quantity filled ÷ Total ordered'],
    ['Pro rata allocation', 'Allocation = Order size × (Quantity filled ÷ Total ordered)'],
    ['Average price of a block', 'Average price = (Σ Quantity × Price) ÷ (Σ Quantity)'],
    ['Composite return', 'Composite return = (Σ Opening value × Return) ÷ (Σ Opening value)'],
    ['Risk of a two-asset portfolio', 'σ_p^2 = w_1^2 × σ_1^2 + w_2^2 × σ_2^2 + 2 × w_1 × w_2 × σ_1 × σ_2 × ρ']
  ],
  glossary: [
    ['Beneficiary', 'A person for whose good assets are held, such as a pension plan member or someone named in a trust.'],
    ['Best execution', 'Trading so that the client gets the best overall result, counting price, commission, speed, certainty and market impact.'],
    ['Block trade', 'One large order that combines the orders of several client accounts.'],
    ['Churning', 'Trading an account more than its objectives justify, usually to earn commission.'],
    ['Client-directed account', 'An account in which the client makes the decisions, kept apart from the portfolio the adviser manages.'],
    ['Composite', 'All accounts run to a similar strategy, reported as one size-weighted return.'],
    ['Directed brokerage', 'An arrangement in which the client tells the manager which broker to use, usually for a benefit to the client.'],
    ['Fiduciary duty', 'A legal duty of the highest loyalty owed by someone trusted to act for another.'],
    ['Fill ratio', 'The quantity actually obtained divided by the quantity ordered.'],
    ['GIPS', 'The Global Investment Performance Standards, voluntary standards for calculating and presenting performance that a whole firm may claim to follow.'],
    ['Gross return', 'Return before the management fee is taken off.'],
    ['Investment policy statement (IPS)', 'The written record of a client’s objectives, constraints and agreed way of investing.'],
    ['Mandate', 'The stated objective, strategy and limits a portfolio must be run to.'],
    ['Material change', 'A change big enough to affect a reasonable investor’s decision, or to alter what suits a client.'],
    ['Mixed-use item', 'Something used partly for investment research and partly for running the firm, whose cost must be split.'],
    ['Net return', 'Return after the management fee, which is what the client keeps.'],
    ['Oversubscribed issue', 'A new issue for which investors have ordered more than is available.'],
    ['Pro rata', 'In proportion: each account receives the same fraction of what it ordered.'],
    ['Proxy voting', 'Voting shares on behalf of the client who owns them.'],
    ['Simulated performance', 'Results a model would have produced on past data, which nobody actually earned.'],
    ['Soft dollars', 'Client commissions used to pay for research or services in addition to dealing.'],
    ['Style drift', 'Moving away from the strategy a fund or mandate says it follows.'],
    ['Survivorship bias', 'The flattering effect of leaving failed or closed accounts out of a record.'],
    ['Unsolicited trade', 'A trade the client asks for without the adviser having suggested it.']
  ],
  checks: [
    ['20.06+0.01', '20.07'], ['50000*(20.06+0.01)', '1,003,500'], ['20.02+0.03', '20.05'], ['50000*(20.02+0.03)', '1,002,500'], ['50000*(20.07-20.05)', '1,000'],
    ['0.6*48000', '28,800'], ['48000-0.6*48000', '19,200'],
    ['500000*(0.04-0.02)', '10,000'], ['500000*0.02-6000', '4,000'],
    ['14-11', '3'],
    ['100*20000/(30000+15000+5000)', '40'], ['30000*20000/50000', '12,000'], ['15000*20000/50000', '6,000'], ['5000*20000/50000', '2,000'],
    ['12000*42.10+8000*42.25', '843,200'], ['42.10+0.15*8/20', '42.16'],
    ['50000+30000+24000+10000+6000', '120,000'], ['100*30000/120000', '25'], ['50000/4', '12,500'], ['30000/4', '7,500'], ['24000/4', '6,000'], ['10000/4', '2,500'], ['6000/4', '1,500'],
    ['120000+30000', '150,000'], ['100*30000/150000', '20'], ['30000*120000/150000', '24,000'], ['23.40-18', '5.40'], ['30000*30000/150000*5.4', '32,400'],
    
    ['0.81*0.01', '0.008100'], ['0.01*0.0625', '0.000625'], ['0.0081+0.000625', '0.008725'], ['100*Math.sqrt(0.9**2*0.1**2+0.1**2*0.25**2)', '9.34'],
    ['2*0.9*0.1*0.1*0.25*0.9', '0.004050'], ['0.0081+0.000625+0.00405', '0.012775'], ['100*Math.sqrt(0.0081+0.000625+0.00405)', '11.30'],
    ['100*9000/900000', '1'], ['0.5*9000', '4,500'], ['100*4500/900000', '0.5'], ['100*180000/900000', '20'], ['0.5*180000', '90,000'], ['100*90000/900000', '10'],
    ['40*0.08', '3.2'], ['30*0.1', '3.0'], ['20*0.12', '2.4'], ['10*-0.05', '−0.5'], ['3.2+3+2.4-0.5', '8.1'], ['100*(40*0.08+30*0.1+20*0.12-10*0.05)/100', '8.10'], ['3.2+3+2.4', '8.6'], ['100*8.6/90', '9.56'],
    ['1e6*1.081**10', '2,178,999'], ['1e6*1.071**10', '1,985,613'], ['1e6*(1.081**10-1.071**10)', '193,385'], ['100*(1.04**4-1)', '16.99'],
    ['6-5', '1'], ['40000+20000+12000+8000', '80,000'], ['100*24000/80000', '30'], ['8000*0.3', '2,400'], ['40000*0.3', '12,000'], ['20000*0.3', '6,000'], ['12000*0.3', '3,600'],
    ['12000+2400', '14,400'], ['100*14400/40000', '36'],
    ['100*200000/800000', '25'], ['50*0.09+30*0.07', '6.6'], ['100*(50*0.09+30*0.07)/80', '8.25'], ['4.5+2.1-0.4', '6.2'], ['100*(50*0.09+30*0.07-20*0.02)/100', '6.20']
  ]
});
