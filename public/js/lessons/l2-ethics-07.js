/* Level II Ethical and Professional Standards, Learning Module 7: Guidance for Standard VI: Conflicts of Interest.
   Original teaching text written for this site. The duties are explained in our own words; read the Standards themselves alongside it. */
LESSON('r2-ethics-07', {
  minutes: 90,
  why: 'Most people who break the ethics rules do not set out to steal. They have two loyalties at once, and the wrong one wins. Standard VI is about spotting those moments early. This chapter takes its three parts in turn: conflicts you must avoid or disclose, whose trades go first, and payments for sending business to someone. Level II tests them inside long vignettes, so the chapter gives you many worked cases and finishes with a full vignette solved question by question.',
  before: ['r1-ethics-08'],
  outcomes: [
    'Apply Standard VI(A) to specific situations: spot a conflict of interest, decide whether it must be avoided or can be disclosed, and judge whether a disclosure is good enough',
    'Apply Standard VI(B) to specific situations: decide whose trades come first and recognise front running and other misuse of personal accounts',
    'Apply Standard VI(C) to specific situations: decide which referral payments must be disclosed, what must be said, to whom and by when',
    'Recommend practices and procedures that help a member and a firm prevent breaches of Standard VI(A)',
    'Recommend practices and procedures that help a member and a firm prevent breaches of Standard VI(B)',
    'Recommend practices and procedures that help a member and a firm prevent breaches of Standard VI(C)'
  ],
  sections: [
    { id: 'map', h: 'What Standard VI is for, and how its three parts fit', los: [0, 1, 2], blocks: [
      { p: 'A **conflict of interest** is a situation where you owe loyalty to one person, and something else is pulling you the other way. The pull may be money, a family tie, a second job or your own bonus. The conflict exists as soon as the pull exists. You do not have to give in to it, and nobody has to lose anything.' },
      { eg: 'Your cousin runs a driving school, and a friend asks you which school is best. Your cousin’s school may truly be the best. But your friend would want to know about the cousin before trusting your answer. That wish to know is the whole idea behind Standard VI.' },
      { p: 'Standard VI has three parts. The first is general and the other two deal with conflicts so common that they have rules of their own: your personal trading, and money that changes hands when one person recommends another.' },
      { table: { caption: 'The three parts in plain words', head: ['Part', 'The pull it deals with', 'What it asks, in short'], rows: [
        ['VI(A) Avoid or Disclose Conflicts', 'Anything that could bend your judgement or get in the way of a duty', 'Stay out of the conflict, or tell the people affected, clearly and completely'],
        ['VI(B) Priority of Transactions', 'Your own investments', 'Clients’ and employer’s trades come before trades you gain from'],
        ['VI(C) Referral Fees', 'Rewards for recommending a product or service', 'Tell your employer, clients and prospective clients about the reward']
      ] } },
      { p: 'The version you are tested on has been in force since January 2024. The change that matters here is in part (A). The older title spoke only of disclosure. The current one puts **avoiding** first and makes disclosure the second choice. If a case shows a conflict that could easily have been avoided, or one too strong for any disclosure to cure, do not assume that telling people was enough.' },
      { h3: 'A method for every Standard VI question' },
      { fig: { type: 'flow', title: 'Four questions to ask of each person in a vignette', steps: [
        ['Who is owed loyalty?', 'Clients, prospective clients, employer'],
        ['What pulls the other way?', 'Money, shares, family, a second role, a bonus, a referral reward'],
        ['Was it avoided or disclosed?', 'To whom, when, how clearly, how completely'],
        ['Were other rules followed?', 'Firm policy, preclearance, blackout, trade order']
      ] } },
      { p: 'Three neighbours often appear in the same vignette. Gifts that threaten your objectivity belong first to Standard I (independence and objectivity). Outside pay that competes with your employer’s interests belongs to Standard IV(B), which needs written consent. Loyalty and fair treatment of clients belong to Standard III. Those chapters teach them; here we only point out where they meet Standard VI.' },
      { trap: 'Do not hunt for harm. A client who made money can still have been wronged, because the duty was to avoid the conflict or let the client weigh it. "Performance was excellent" is never a defence under Standard VI.' },
      { key: 'Standard VI asks three things: avoid or disclose conflicts, let clients and employer trade before you, and reveal every referral reward.' }
    ] },

    { id: 'spotting', h: 'VI(A): what counts as a conflict, and why it matters', los: [0], blocks: [
      { p: 'Standard VI(A) covers anything that a sensible outsider would expect to weaken your independence, or to get in the way of what you owe to clients, prospective clients or your employer. The test is about what could reasonably happen, not about what you feel. "I would never let it affect me" is an honest thought and a useless answer.' },
      { p: 'Why so strict? Because the client cannot see inside your head. They see only a recommendation. If the reasons behind it may be mixed, they need to know that before they rely on it. A client who knows can discount your advice, ask a second person, or carry on happily. A client who does not know has had that choice taken away.' },
      { h3: 'Actual, potential and apparent' },
      { list: [
        '**Actual:** the two interests clash today. You are writing a sell report on a company whose shares you own.',
        '**Potential:** they could clash soon. You own shares in a company that your team may start to cover next quarter.',
        '**Apparent:** they may not clash at all, but an informed outsider would wonder. Your former flatmate runs the fund you just recommended.'
      ] },
      { p: 'All three need attention. In practice you deal with a potential conflict before it becomes an actual one, because every remedy is cheaper early. If you are unsure whether something is big enough to mention, mention it. The cost of an unneeded sentence is small. The cost of a client finding out later is not.' },
      { h3: 'How small is too small?' },
      { p: 'The rule does not ask you to report every coin. It asks about matters that could reasonably be expected to affect you. A useful check is to work out what you would gain if your advice moved the price, and ask whether an outsider would raise an eyebrow.' },
      { worked: { title: 'Worked example: sizing two interests in the same company', setup: 'Two analysts both write about Corvane Tools, whose share price is $14. Lena holds $30,000 of a broad index fund in which Corvane is 0.3% of the assets. Omar holds options on 20,000 Corvane shares with an exercise price of $12. Suppose a glowing report lifts the share price by 10%.',
        steps: [
          'Lena’s share of Corvane: `$30,000 × 0.003 = $90`',
          'Lena’s gain from a 10% rise: `$90 × 0.10 = $9`',
          'Omar’s options could be exercised today for a gain of `20,000 × ($14 − $12) = $40,000`',
          'After a 10% rise the price is `$14 × 1.10 = $15.40`, and the options are worth `20,000 × ($15.40 − $12) = $68,000` if exercised',
          'Omar’s gain: `$68,000 − $40,000 = $28,000`, a rise of `28,000 ÷ 40,000 = 70%`'
        ],
        answer: 'Nobody would think a $9 gain could bend Lena’s opinion, so her index fund is not a conflict in any sensible reading. Omar gains $28,000 from his own report. He should not be writing it, and at the least every reader must be told. These figures use exercise value only; the options’ time value would not change the lesson.' } },
      { tip: 'Options magnify the pull. A 10% move in the share gave Omar a 70% gain. If a vignette mentions options, warrants or a grant that has not yet vested, treat it as a stronger interest than plain shares, not a weaker one.' },
      { key: 'A conflict is judged from outside: if a sensible person would expect the interest to affect you, it must be avoided or disclosed, whatever you feel inside.' }
    ] },

    { id: 'avoid-first', h: 'Avoid or disclose: when avoiding is the better answer', los: [0, 3], blocks: [
      { p: '**Avoiding** a conflict means removing the pull: sell the shares, refuse the board seat, hand the account to a colleague, turn down the fee. **Disclosing** means leaving the pull in place and telling the affected people about it. Avoiding protects the client by itself. Disclosing only gives the client the information to protect themselves.' },
      { eg: 'A referee whose sister plays for one of the teams has two choices: tell both captains, or let another referee take the match. Telling the captains is honest. Stepping aside is better, because then nobody has to watch every whistle for bias.' },
      { p: 'Some conflicts cannot be avoided. Your firm charges fees, so it gains when clients stay. You are paid a salary by one party and owe loyalty to another. For these, full disclosure and honest work are enough. The skill is telling them apart from conflicts that are there only because somebody found them convenient.' },
      { table: { caption: 'Signs that point to avoiding rather than only disclosing', head: ['Sign', 'Why disclosure is weak here', 'What avoiding looks like'], rows: [
        ['The pull is very large', 'No sentence makes a biased opinion reliable', 'Sell the holding or give up the coverage'],
        ['It is easy to remove', 'Keeping it needs a reason, and there is none', 'Decline the small outside role'],
        ['The client cannot weigh it', 'An unsophisticated client may nod without understanding', 'Give the decision to someone with no stake'],
        ['You decide without asking them', 'With full discretion, the client never gets a moment to object', 'Remove yourself from that decision'],
        ['It touches every decision', 'The client would need a fresh warning each day', 'Change the pay plan or the role'],
        ['Law or your employer forbids it', 'Telling people does not make a banned thing allowed', 'Do not do it']
      ] } },
      { p: 'Disclosure does not switch off your other duties. After telling a client about a conflict, you must still give suitable advice, on a reasonable basis, with the client’s interest first. A client who says "that is fine" has accepted the presence of the conflict. They have not agreed to be treated badly.' },
      { trap: 'An answer choice saying "no violation, because the conflict was disclosed" is tempting, and many candidates stop there. Check first whether the law or the employer banned the arrangement, and whether the member then acted against the client anyway. Disclosure cures neither.' },
      { key: 'Avoid the conflict if it is strong, needless, forbidden or beyond the client’s power to judge; disclose fully if it cannot reasonably be avoided.' }
    ] },

    { id: 'who-to-tell', h: 'Who must be told: employer and clients are separate duties', los: [0, 3], blocks: [
      { p: 'Telling one side does not discharge your duty to the other. Your employer and your clients need the information for different reasons, so each gets its own disclosure.' },
      { table: { caption: 'Two audiences, two purposes', head: ['', 'Employer', 'Clients and prospective clients'], rows: [
        ['Why they need it', 'To judge the effect on the firm and set limits', 'To judge how far to trust the advice'],
        ['Typical matters', 'Personal holdings, outside roles, family ties to issuers, offers of pay', 'Holdings in what you recommend, firm links to the issuer, how you are paid, board seats'],
        ['When', 'Before you take on the interest, or as soon as it arises', 'Before they rely on the advice, and again when something changes'],
        ['What happens next', 'The firm may allow, limit or forbid; you must obey', 'The client may accept, ask questions or leave']
      ] } },
      { h3: 'Telling your employer' },
      { p: 'Give your employer enough detail to judge the matter: what the interest is, how large, since when, and which clients or securities it touches. "I have a few outside interests" tells a compliance officer nothing. Do it early, while the firm still has choices.' },
      { p: 'Then follow whatever limits the employer sets. The firm may move coverage to someone else, bar you from trading a security or refuse the outside role. If you disagree, you can argue the case, but you cannot disobey and rely on having been open about it.' },
      { h3: 'Telling clients' },
      { p: 'Clients need the facts that would change how they read your advice. That includes facts about you and facts about your firm. If your firm is earning a fee from a company you are recommending, the reader needs to know, even if you will never see any of that money.' },
      { p: 'Prospective clients count too. Someone choosing between advisers is making a decision that rests on trust, and they are entitled to know the conflicts before they sign, not after.' },
      { trap: 'Watch for a character who "told her supervisor" and then says nothing to clients. The vignette is written so that the first step feels responsible. The client duty is still unmet.' },
      { key: 'Tell your employer early and obey its limits; separately, tell clients and prospects before they rely on you.' }
    ] },

    { id: 'plain-prominent', h: 'What a good disclosure looks like', los: [0, 3], blocks: [
      { p: 'A disclosure works only if the reader sees it, understands it and can use it. So the standard asks for more than a true sentence somewhere. It must be **prominent**, meaning placed where the reader will meet it; in **plain language**; and delivered in a way that actually gets the message across.' },
      { list: [
        '**Seen:** near the recommendation or on the first page, in normal type. Not in a footnote on page 60.',
        '**Understood:** in words that this client knows. A retired teacher and a pension trustee may need different wording.',
        '**Specific:** says who holds what, or who pays whom. "May from time to time have interests" says nothing.',
        '**Complete:** gives the size or the way it is worked out, so the reader can feel how strong the pull is.',
        '**Timely:** arrives before the decision.',
        '**Current:** is changed when the facts change.'
      ] },
      { table: { caption: 'Turning weak disclosures into useful ones (all invented)', head: ['Weak', 'What is wrong', 'Better'], rows: [
        ['The firm and its staff may hold positions in securities mentioned.', 'True of every report, so it warns of nothing', 'The author of this report owns 3,000 Fenholt Paper shares.'],
        ['We may have commercial relationships with issuers.', 'Hides that one exists now', 'We are advising Fenholt on a share sale and will be paid a fee if it completes.'],
        ['Remuneration is subject to variable components linked to distribution.', 'Not plain language', 'I am paid more if you choose our own fund than if you choose another firm’s.'],
        ['Details are available on request.', 'Puts the work on the client, who does not know what to ask', 'State the details here, and offer to talk them through.']
      ] } },
      { h3: 'Keeping it up to date' },
      { p: 'A disclosure is a photograph, and the facts keep moving. If you bought shares, joined a board, or moved to a new bonus plan after the document was printed, the old statement is now misleading. A sensible firm reviews its conflict statements on a fixed cycle and also on the day something important changes.' },
      { tip: 'Three quick checks for any disclosure in a vignette: would the client have found it, would the client have understood it, and did it come before the decision? One "no" is enough to fail it.' },
      { key: 'A disclosure must be easy to find, easy to understand, specific, complete, early and up to date; general warnings that a conflict "may" exist do not do the job.' }
    ] },

    { id: 'ownership-boards', h: 'Conflicts from owning shares, holding options and sitting on boards', los: [0, 3], blocks: [
      { h3: 'Share ownership' },
      { p: 'The most common conflict is the simplest: you own what you are talking about. An analyst who holds a stock gains if readers buy it. A manager who holds it gains if the fund buys it. Ownership includes anything you benefit from, so shares held through a family trust, a joint account or a company you control count as yours.' },
      { p: 'Owning the shares you recommend is not banned outright. Some clients even like it, since the adviser shares their risk. But the holding must be disclosed, and many firms simply forbid analysts from owning the companies they cover. That rule is easy to explain and easy to check.' },
      { p: 'Your firm’s holdings matter too. If the bank you work for owns a large block of a company, or quotes prices in its shares as a dealer, clients reading your report should be told.' },
      { h3: 'Options and share awards' },
      { p: 'Pay in options or shares ties your wealth to one price, sometimes for years. The pull is hidden, because nothing has been paid out yet. Disclose the grant when you receive it, not when you exercise it, and say roughly what it covers.' },
      { h3: 'Board seats' },
      { p: 'Sitting on a company’s board creates three problems at once, and vignettes like to test whether you see all three.' },
      { list: [
        '**Two masters:** a director owes a duty to the company and its shareholders. An investment manager owes loyalty to clients. When the company wants its price supported and clients should be selling, both cannot be served.',
        '**Pay:** directors usually receive fees, and often shares or options, which adds a personal holding on top.',
        '**Information:** directors learn important facts before the public does. That knowledge may not be used or passed on, as the chapter on Standard II explains, and it can freeze your firm’s trading in the shares.'
      ] },
      { p: 'If the seat is worth having, the usual answer is to separate the roles. The person on the board takes no part in decisions about that company, and an information barrier keeps what they learn away from those who decide. The employer approves the seat first, and clients are told about it and about the pay.' },
      { trap: 'Employer approval of a board seat covers the seat as it was described. If options are added later, that is a new fact. It needs a new disclosure to the employer and to clients.' },
      { key: 'Shares, options and board seats all tie your wealth to one company: disclose them when they arise, and keep yourself out of decisions about that company.' }
    ] },

    { id: 'pay-and-people', h: 'Conflicts from pay plans, other departments and relationships', los: [0, 3], blocks: [
      { h3: 'Bonuses tied to short-term results' },
      { p: 'Pay is a conflict when it rewards something the client does not want. The classic case is a bonus based on one quarter’s performance for a client who is investing for twenty years. The manager gains from risk that comes off this quarter. The client lives with the risk that does not.' },
      { worked: { title: 'Worked example: a bonus that pays for gambling', setup: 'A fund manager runs $100 million. The manager’s bonus is 10% of any dollars by which the fund beats its benchmark this quarter, and nothing is taken back if it lags. Strategy S beats the benchmark by 1% for certain. Strategy G beats it by 8% or lags by 8%, with equal chances.',
        steps: [
          'Strategy S for the client: $100 million × 0.01 = $1,000,000 ahead',
          'Strategy S for the manager: `10% × $1,000,000 = $100,000`',
          'Strategy G for the client, on average: `0.5 × $8,000,000 + 0.5 × (−$8,000,000) = $0`',
          'Strategy G for the manager, on average: `0.5 × 10% × $8,000,000 + 0.5 × $0 = $400,000`'
        ],
        answer: 'The client is $1,000,000 better off with S. The manager expects four times the bonus with G. No one has to be dishonest for this to go wrong; the plan itself points the wrong way.' } },
      { p: 'The first remedy is avoiding: a pay plan measured over several years, after adjusting for risk, with part of the bonus held back. Where the short-term plan stays, clients and prospective clients must be told how the manager is paid. If the plan changes, they must be told of the change. And the manager must still follow each client’s mandate, whatever the bonus says.' },
      { p: 'The same reasoning covers sales commissions, higher pay for selling in-house products, contest prizes and performance fees charged to clients. In each case the reader needs to know which choice pays the adviser more.' },
      { h3: 'Conflicts between departments' },
      { p: 'A large financial group often does several jobs for the same company. Its bankers want the company’s business. Its researchers owe readers an honest opinion, which might annoy the company. Its asset managers may hold the shares for clients. Pressure can travel from one department to another without anyone writing it down.' },
      { list: [
        '**Separate the people:** researchers do not report to bankers, and bankers do not see or approve research before it is published.',
        '**Separate the pay:** an analyst’s bonus is not linked to a banking deal.',
        '**Separate the information:** barriers keep deal facts away from research and asset management.',
        '**Stop when you must:** if the pressure or the information makes honest research impossible, put the company on a restricted list and publish facts only.',
        '**Tell readers:** the report states the business the group does, or expects to do, with the company.'
      ] },
      { h3: 'Relationships' },
      { p: 'A tie does not need money to pull. A sibling who runs the company you cover, a partner who works for a supplier to your client, a close friend whose fund you are asked to rate: each could reasonably affect you. Tell your employer about the tie. In most cases the best answer is to pass the work to a colleague with no tie, which costs little and removes the doubt.' },
      { p: 'A special case is an influence that comes from a client. If a large client’s director asks your firm to support a cause, or hints that a favourable report would be welcome, the wish to keep the account is the pull. The same questions apply: can we stay out of it, and if not, who must know?' },
      { key: 'Ask which choice pays the adviser, the department or the family member more; if it is not the client’s best choice, remove the reward or reveal it.' }
    ] },

    { id: 'va-procedures', h: 'VI(A): procedures for a member and a firm, and the usual traps', los: [3], blocks: [
      { p: 'Level II asks you to recommend procedures as well as judge behaviour. A good recommendation names who does what and when, and it attacks the cause of the problem in the case. "Improve ethics training" is rarely the best choice on offer.' },
      { table: { caption: 'Recommended procedures for conflicts', head: ['Stage', 'A member should', 'A firm should'], rows: [
        ['Find', 'List own holdings, outside roles, family ties and pay terms, and refresh the list when life changes', 'Collect these from staff when they join and at least once a year'],
        ['Report', 'Tell the supervisor or compliance in writing before acting', 'Name one person who receives and records reports'],
        ['Decide', 'Ask first whether the conflict can be dropped', 'Reply in writing: allowed, allowed with limits, or refused'],
        ['Separate', 'Step out of decisions touched by the interest', 'Keep research, banking and asset management apart, with barriers and separate pay'],
        ['Tell clients', 'Put the facts in the recommendation itself, in plain words', 'Review standard wording for clarity and update it when pay plans or links change'],
        ['Check', 'Keep copies of what was said and when', 'Test samples of reports and accounts against the register of interests']
      ] } },
      { p: 'If your firm will not let you make a disclosure that clients need, do not quietly leave it out. Record your request, explain in writing why the clients need it, and take it higher. If the firm still refuses, step away from the work in question. Dissociating is the final step whenever an employer blocks something the standards require.' },
      { h3: 'Traps in VI(A) questions' },
      { list: [
        '**Half the audience:** the employer was told, the clients were not, or the other way round.',
        '**Old news:** the disclosure was right last year, and the facts have changed since.',
        '**Buried:** it exists, but in small print or in a document that nobody was sent.',
        '**Good intentions:** the member insists that the advice was honest. It may have been; the duty to disclose remains.',
        '**Everything is a conflict:** a tiny, indirect or unrelated interest is made to look sinister. Use the sensible outsider test.',
        '**Disobeyed limits:** the employer allowed the interest on conditions, and the member broke them.'
      ] },
      { key: 'The strongest VI(A) procedure is a written cycle: find, report, decide, separate, tell clients, check.' }
    ] },

    { id: 'va-cases', h: 'VI(A): five worked cases', los: [0, 3], blocks: [
      { worked: { title: 'Case A1: the brother in the finance department', setup: 'Noor Haldane, CFA, is a research analyst who covers Brightmere Foods. Her brother has just become its chief financial officer. She tells her head of research over coffee, and he says to carry on. Her next report rates Brightmere a buy. Its last page says that the firm’s staff may have relationships with companies mentioned.',
        steps: [
          '**Question:** has Haldane met her duty under VI(A)?',
          'Is there a conflict? Yes. A harsh report would hurt her brother’s standing, and any sensible reader would want to know',
          'Employer: told, though only in conversation. That is weak practice, but the firm does know',
          'Clients: told only that staff "may" have relationships. The reader cannot tell that this author has this tie',
          'Could it have been avoided? Easily. Another analyst could cover the company'
        ],
        answer: '**Violation.** The clients were not given a specific, visible disclosure. She should have reported the tie in writing and asked for the coverage to be moved. If the firm had kept her on it, page one should have said that the author’s brother is the chief financial officer.' } },
      { worked: { title: 'Case A2: the consultant with a stake in the software', setup: 'Ruben Adair, CFA, advises pension trustees on which investment managers to hire. He scores each manager from 1 to 10. He also owns 12% of Fernlight, a company that sells reporting software to investment managers. Several managers on his list are Fernlight customers. His stake is described accurately on page 61 of a yearly brochure that is posted to trustees.',
        steps: [
          '**Question:** does the brochure satisfy VI(A)?',
          'Is there a conflict? Yes. Managers who buy the software raise the value of his stake, so he has a reason to score customers kindly',
          'Is the statement true and specific? Yes',
          'Is it prominent? No. Page 61 of a yearly document is far from the scores the trustees rely on',
          'Would the trustees link the stake to a given score? Not unless the report says which managers are customers'
        ],
        answer: '**Violation.** A true statement in the wrong place is not effective disclosure. He should sell the stake, which avoids the conflict. Failing that, each scoring report should state the stake at the top and mark every manager that is a Fernlight customer.' } },
      { worked: { title: 'Case A3: a board seat handled well', setup: 'Ingrid Vasko, CFA, manages a European equity fund at Larkmoor Asset Management. Tarn Hydro, a listed company held by the fund, asks her to join its board for a cash fee and some options. Before accepting she writes to compliance with the full terms. Larkmoor agrees on two conditions: a colleague takes all decisions about Tarn, behind an information barrier, and the seat and pay are described on the first page of the fund’s client report. Both are done.',
        steps: [
          '**Question:** has Vasko breached VI(A) by taking a paid seat on the board of a company her fund owns?',
          'Is there a conflict? Yes, a strong one: two duties, personal pay and access to inside facts',
          'Employer: told in writing before she accepted, with the full terms. She follows the conditions',
          'Clients: told where they will see it, including the options',
          'Is the pull kept away from the decision? Yes. She has no say over the Tarn holding'
        ],
        answer: '**No violation.** VI(A) does not ban board seats. Declining would have been simpler, but approval, separation and clear disclosure together deal with the conflict. If the terms change, she must go through the same steps again.' } },
      { worked: { title: 'Case A4: research on a banking client', setup: 'The Larkmoor group’s bankers are arranging a bond issue for Quennell Rail and expect a fee of $4.2 million. Larkmoor’s research arm publishes a report on Quennell by Pavel Strand, CFA, with a hold rating. Page one says that Larkmoor is arranging a bond issue for Quennell and expects to be paid for it. Bankers did not see the report. Strand’s bonus does not depend on banking business.',
        steps: [
          '**Question:** is it a breach for Strand to publish while the firm is earning a fee from the company?',
          'Is there a conflict? Yes, at firm level. A sour report could upset a paying client',
          'Is the work protected? Yes. Bankers have no view of the text and no hand in his pay',
          'Are readers told? Yes, on page one, in the present tense, with the reason',
          'Would the answer change if his bonus rose with the deal? Yes. That link should be removed; disclosing it would be second best'
        ],
        answer: '**No violation.** The conflict belongs to the group and cannot be wished away, so separation and a clear statement are the right tools. This assumes that local law lets the firm publish during the deal; many places restrict it, and the stricter rule wins.' } },
      { worked: { title: 'Case A5: limits agreed, then ignored', setup: 'Mei Tornquist, CFA, tells her employer that she is an unpaid adviser to Plover Pay, a payments start-up run by old friends. The firm agrees, provided that she does not write about payments companies. Four months later she publishes a very positive article on the payments industry for clients. It praises Plover, and states clearly at the top that she advises the company.',
        steps: [
          '**Question:** clients were told and the employer had agreed to the role, so is she in the clear?',
          'Client disclosure: clear and prominent, so that part is met',
          'Employer: the approval came with a limit, and she broke it',
          'A member must follow the restrictions an employer sets on a conflict. Openness with clients does not replace that',
          'Being unpaid does not matter. The friendship and the role are the pull'
        ],
        answer: '**Violation.** She should have left the topic to a colleague, or gone back to the firm to ask for the limit to be lifted before she wrote a word.' } },
      { key: 'Most VI(A) cases turn on one missing piece: the wrong audience, poor visibility, stale facts, or a limit that was ignored.' }
    ] },

    { id: 'priority', h: 'VI(B): whose trades come first', los: [1], blocks: [
      { p: 'Investment professionals are allowed to invest. Clients often like it. But you know things about coming trades that other investors do not, and you could use that knowledge for yourself. Standard VI(B) prevents this with an order of priority.' },
      { fig: { type: 'flow', title: 'The order in which trades should be made', steps: [
        ['1. Clients', 'Their orders and recommendations go first'],
        ['2. Employer', 'The firm’s own account follows'],
        ['3. You', 'Any account you gain from goes last']
      ] } },
      { p: 'The standard itself puts clients and employer together, ahead of you. The step between clients and employer comes from the duty of loyalty in Standard III(A), which puts clients before the firm. Joined together, they give the ladder in the diagram.' },
      { def: ['Beneficial owner', 'A person who gains, directly or indirectly, from what an account holds, whatever name is on it. An account in your spouse’s name that pays for your shared home is one you gain from.'] },
      { p: 'The label on the account does not matter. What matters is who gains and who decides. A joint account, a trust you benefit from, or an account for your young children will normally be treated as personal. A client’s account that you merely manage for a fee is not.' },
      { h3: 'When a personal trade is acceptable' },
      { p: 'You may trade for yourself, even in securities that clients hold, when all of these are true:' },
      { list: [
        '**No client is worse off:** your trade does not take a better price, or scarce shares, from them.',
        '**You do not profit from their trade:** your gain does not come from knowing what they are about to do.',
        '**The rules are met:** the law and your firm’s own policy, including any approval and reporting, are followed.'
      ] },
      { p: 'Trading the opposite way to clients is not automatically wrong. You might sell a share that clients are buying because you need a deposit for a house. The three conditions still apply, and approval in advance matters even more, because an outsider would ask why you were selling.' },
      { h3: 'Information counts as well as trades' },
      { p: 'Knowing that a large client order or a change of recommendation is on its way is valuable by itself. You may not use it, and you may not pass it to someone else who will. Telling a friend is as serious as trading, even if you never receive a cent.' },
      { p: 'How long must you wait after clients? Long enough that they have had a fair chance to act. For a trade you are making for a fund, that means after the fund’s order is finished. For a new recommendation, it means after clients have received it and had reasonable time to respond. Firms turn this idea into a fixed number of days.' },
      { eg: 'A cinema employee may buy a ticket like anyone else. What the employee may not do is take the best seats before the doors open, or phone a friend to say which film is about to sell out.' },
      { trap: 'Being the author of the research does not give you the right to trade on it first. "It was my own idea" does not change the order, because the idea was produced for clients.' },
      { key: 'Clients first, then the employer, then any account you gain from; and never use or pass on knowledge of coming client trades.' }
    ] },

    { id: 'front-running', h: 'Front running in numbers: who loses, and how much', los: [1], blocks: [
      { def: ['Front running', 'Trading ahead of a client’s order, or ahead of a recommendation that has not been released, in order to gain from the price move that it is expected to cause.'] },
      { p: 'Large orders move prices. When a fund buys a lot of shares it uses up the cheapest offers and has to pay more for the next ones. If somebody buys just before the fund, they take the cheap offers and push the price up. The fund then starts from a higher price. We can follow every cent.' },
      { worked: { title: 'Worked example, part 1: the fund buys with nobody in front', setup: 'A fund must buy 500,000 shares of Osprey Glass, now at $20.00. Assume that each 10,000 shares bought lifts the price by $0.01, steadily and permanently, and that selling lowers it at the same rate.',
        steps: [
          'Total price rise: `500,000 ÷ 10,000 × $0.01 = $0.50`',
          'The price climbs from $20.00 to $20.50, so the average paid is `($20.00 + $20.50) ÷ 2 = $20.25`',
          'Total cost to the fund: `500,000 × $20.25 = $10,125,000`'
        ],
        answer: 'The fund’s clients pay $10,125,000. This is the fair cost of a large order in this market.' } },
      { worked: { title: 'Worked example, part 2: the manager buys first', setup: 'The fund’s manager knows the order is coming. She buys 40,000 shares in her husband’s account, lets the fund buy its 500,000, and then sells her 40,000.',
        steps: [
          'Her purchase lifts the price by `40,000 ÷ 10,000 × $0.01 = $0.04`, from $20.00 to $20.04',
          'Her average cost: `($20.00 + $20.04) ÷ 2 = $20.02`, so she pays `40,000 × $20.02 = $800,800`',
          'The fund now starts at $20.04 and ends at $20.54, with an average of `($20.04 + $20.54) ÷ 2 = $20.29`',
          'The fund pays `500,000 × $20.29 = $10,145,000`',
          'She sells into the higher price. It slips from $20.54 to $20.50, so her average is $20.52 and she receives `40,000 × $20.52 = $820,800`'
        ],
        answer: 'She makes `$820,800 − $800,800 = $20,000`. The fund pays `$10,145,000 − $10,125,000 = $20,000` more. In this simple market her whole profit came out of the clients’ pockets.' } },
      { fig: { type: 'line', title: 'The fund pays 4 cents more on every share it buys', x: 'Shares bought by the fund (thousands)', y: 'Price paid ($)', yMin: 20, series: [
        { name: 'Nobody in front', pts: [[0, 20.00], [250, 20.25], [500, 20.50]] },
        { name: 'Manager bought first', pts: [[0, 20.04], [250, 20.29], [500, 20.54]], dash: true }
      ], note: 'The gap is $0.04 a share. Over 500,000 shares it is $20,000.' } },
      { p: 'Look at the size. The loss is $20,000 on a purchase of about $10 million, or roughly 0.20%. No client would notice it on a statement. That is why front running is hard to see from outside and why firms rely on checks such as approval before trading. A loss spread thinly over many people is still a loss.' },
      { p: 'It works on sales too. Someone who knows that a fund is about to sell can sell first, avoid the fall, and leave the fund to sell from a lower price. Selling ahead of a client is front running just as much as buying ahead.' },
      { p: 'Real prices do not move this neatly. Sometimes the front runner loses because news arrives. That changes nothing about the breach. The duty is broken when the personal trade goes ahead of the client’s, not when the profit appears.' },
      { trap: 'Do not let small size excuse it. A vignette may say that a 200-share personal trade "could not possibly have moved the market". The trade still came first, still used knowledge of the client’s order, and still broke the rule.' },
      { key: 'Front running moves money from clients to the insider: here $20,000 gained by the manager was exactly $20,000 lost by the fund.' }
    ] },

    { id: 'trading-controls', h: 'Controls on personal trading: a toolkit for firms', los: [1, 4], blocks: [
      { p: 'A rule that says "clients first" needs machinery behind it. These are the controls a good firm uses, and any of them may be the right answer to "which procedure should the firm adopt?" The people covered are usually those who make, influence or see investment decisions, together with accounts they gain from.' },
      { h3: 'Blackout periods and restricted lists' },
      { p: 'A **blackout period** is a stretch of days around client trading in which staff may not trade the same security. It should cover the days before a client trade, which stops front running, and the days after, which stops staff from selling into the price rise that the client’s buying caused.' },
      { fig: { type: 'timeline', title: 'A blackout of three days on each side of a client trade', from: 1, to: 9, unit: 'Day', flows: [[2, 'Closed from', 'day 2'], [5, 'Fund trades', 'day 5'], [8, 'Closed to', 'day 8']], note: 'Staff who know of the trade may deal again on day 9, if they get approval.' } },
      { p: 'What if a member of staff traded honestly on day 3, and the fund then decided to buy on day 5? The fund must not wait to protect the employee. It trades when clients need it to. Many firms then ask the employee to reverse the trade or give up the profit.' },
      { p: 'A **restricted list** names securities that staff may not trade at all for now, for example because the firm holds inside information or is about to publish a new rating. A blackout is tied to client trades and ends by itself. A restricted list stays until compliance removes the name.' },
      { h3: 'Preclearance' },
      { p: '**Preclearance** means asking for approval before each personal trade. The person who approves looks for pending client orders, coming research and restricted names. Approval should be quick, short-lived (often a day or two) and given by somebody other than the person trading. It is the best single control, because it works before the harm is done.' },
      { h3: 'New issues' },
      { p: 'Popular new share issues often jump on the first day, and there are never enough shares. If staff take some, clients get fewer. So staff should stay out of new share issues, or take part only with approval and only when no client goes short.' },
      { worked: { title: 'Worked example: what a personal slice of a new issue costs', setup: 'Clients of a firm have asked for 200,000 shares of a new issue priced at $18.00. The firm is given 50,000. The shares open at $24.30. A portfolio manager keeps 1,000 for a joint account with her wife.',
        steps: [
          'Fair share for each client: `50,000 ÷ 200,000 = 25%` of what they asked for',
          'A client who asked for 20,000 shares should receive `20,000 × 0.25 = 5,000`',
          'First-day gain on the manager’s 1,000 shares: `1,000 × ($24.30 − $18.00) = $6,300`',
          'With only 49,000 shares left for clients, the fill falls to `49,000 ÷ 200,000 = 24.5%`'
        ],
        answer: 'Clients who were already getting only a quarter of their orders lost $6,300 to the manager. This breaks VI(B), and also the fair dealing duty in Standard III(B).' } },
      { h3: 'Private placements' },
      { p: 'A **private placement** is a sale of securities to a few chosen investors instead of the public. Two worries arise. The offer may be a favour from a company that wants something in return. And if the company later lists its shares, an employee who already owns some has a reason to buy more for clients at a high price. So approval should be required, and someone with no stake should review any later purchase for clients.' },
      { h3: 'Family accounts that are clients' },
      { p: 'Suppose your parents are ordinary paying clients of your firm. They are clients. They get the same treatment as every other client: the same place in the queue, the same share of a new issue. Putting them first is favouritism. Putting them last to look virtuous is unfair in the other direction.' },
      { p: 'The exception is where you gain from the account, for example as a joint holder or as heir to a trust you also control. Then it may need approval and reporting like your own accounts. Those extra checks come from your interest in the account, not from the surname.' },
      { h3: 'Reporting holdings and trades' },
      { list: [
        '**Holdings:** staff declare what they and their related accounts own when they join, and at least once a year after that.',
        '**Trades:** brokers send copies of confirmations or statements straight to compliance, so that the firm does not depend on staff to report themselves.',
        '**Review:** compliance compares personal trades with client trades and with the approvals given.',
        '**Openness:** the firm is ready to tell clients, when they ask, what rules its staff follow. The answer should describe real rules, not general phrases.'
      ] },
      { table: { caption: 'Which control fits which problem?', head: ['Problem in the case', 'Best control'], rows: [
        ['A trader buys an hour before the fund’s order', 'Preclearance, backed by a blackout'],
        ['An analyst sells into the rise after a buy report', 'Blackout that runs after publication'],
        ['A manager hides an account at another broker', 'Holdings report, plus copies sent directly by brokers'],
        ['Staff take shares of a hot new issue', 'Ban, or approval only when no client goes short'],
        ['A manager owns a private company that lists later', 'Approval at the start, then review by someone independent'],
        ['A relative’s fee-paying account is served last', 'A written rule that family clients are treated like all clients']
      ] } },
      { trap: 'A total ban on personal trading is not required by the standard. If one choice is "prohibit all employee trading" and another is preclearance with a blackout, the second is normally the better recommendation.' },
      { key: 'Preclearance and blackouts stop bad trades before they happen; holdings and trade reports catch the ones that slip through; family clients are treated like any other client.' }
    ] },

    { id: 'vb-cases', h: 'VI(B): five worked cases', los: [1, 4], blocks: [
      { p: 'Case B2 deserves special care, because it goes wrong in the opposite direction from the rest.' },
      { worked: { title: 'Case B1: the friendly warning', setup: 'Kofi Lindqvist, a CFA candidate on a trading desk, sees an order to sell 900,000 shares of Dunmarsh Steel for a pension client. He owns none. He messages his cousin, who does: "Might be a good day to lighten up on Dunmarsh." The cousin sells before the client’s order reaches the market.',
        steps: [
          '**Question:** Lindqvist made no trade and no money. Has he broken VI(B)?',
          'He knew about a pending client trade, and that knowledge belongs to the client',
          'He passed it to someone who acted on it ahead of the client',
          'The client then sold behind another seller, who had been tipped off by its own broker’s desk'
        ],
        answer: '**Violation.** Passing on the information is a misuse of the client’s order, even with no gain for himself. It also breaches confidentiality under Standard III(E). He should have said nothing. The firm should limit who can see pending orders.' } },
      { worked: { title: 'Case B2: the brother-in-law who waits', setup: 'Sanna Whitcombe, CFA, manages forty accounts. One belongs to her brother-in-law, who pays the normal fee. She gains nothing from it. When she decides to sell Kelso Media from all forty, she sells for the other thirty-nine first. They average $31.20. His 8,000 shares go last, at $30.45. She says this avoids any look of favouritism.',
        steps: [
          '**Question:** is she right to put a relative’s account last?',
          'Is it a personal account? No. He is a paying client, and she has no interest in the account',
          'So he belongs with the clients at the top of the ladder, not at the bottom',
          'Cost to him of waiting: `8,000 × ($31.20 − $30.45) = $6,000`'
        ],
        answer: '**Violation.** She treated one client worse than the rest, which breaches fair dealing under Standard III(B) and misreads VI(B). His shares should have been in the same block order, at the same average price as everyone else.' } },
      { worked: { title: 'Case B3: the patient follower', setup: 'Larkmoor’s policy asks for preclearance and a blackout of five trading days on each side of a client trade. A fund finishes buying Aldine Labs. Eight trading days later Bram Okonjo, CFA, a member of the fund’s team, asks to buy 300 Aldine shares. Compliance finds no pending client orders and approves. He buys that day, and his broker sends a copy to compliance.',
        steps: [
          '**Question:** may he buy a share that his own fund has just bought?',
          'Were clients first? Yes. Their order had been finished for eight days',
          'Does he gain from their trade? No. Its effect was long in the price, and nothing more is planned',
          'Were the firm’s rules met? Yes: approval, blackout and report'
        ],
        answer: '**No violation.** VI(B) sets an order; it does not forbid owning what clients own. If the fund decides to sell one day, the ladder applies again and he must wait behind it.' } },
      { worked: { title: 'Case B4: my own idea', setup: 'Carys Montrose, CFA, spends two months studying Vantry Batteries and decides to rate it a buy. Three days before the report goes to clients she buys 1,500 shares for her retirement account. When asked, she says that she used public facts and her own analysis.',
        steps: [
          '**Question:** does doing the work herself give her the right to buy first?',
          'Using public facts keeps her clear of the inside information rules. That is a different standard',
          'The report was produced for clients. She knew that it was coming and that it might lift the price',
          'She traded before clients could, so she put herself ahead of them'
        ],
        answer: '**Violation.** She should have waited until clients had the report and reasonable time to act, and then asked for approval. She would also have to disclose the holding in any later report, under VI(A). The firm should black out a security from the time a report is being prepared.' } },
      { worked: { title: 'Case B5: the private stake that went public', setup: 'Dov Ferreira, CFA, bought shares in a private company, Skelwith Robotics, with written approval from his firm. Two years later Skelwith lists. He buys 60,000 of the new shares for client accounts. He does not mention his own stake, because the firm approved it at the time.',
        steps: [
          '**Question:** did the old approval cover the new purchase?',
          'The approval allowed him to own the stake. It said nothing about buying the company for clients',
          'Client buying supports the price of shares he owns, so he may be gaining from client trades',
          'Neither his firm nor his clients were told at the moment that mattered'
        ],
        answer: '**Violation** of both VI(A) and VI(B). The purchase may even have been wise, but he should have told the firm again, let a colleague with no stake decide, and made sure that clients were told.' } },
      { h3: 'Traps in VI(B) questions' },
      { list: [
        '**The name on the account:** a spouse’s, child’s or trust account may still be yours in substance.',
        '**The relative who is a client:** treat the account like every other client’s.',
        '**No profit made:** the breach lies in the order of trades and the use of information.',
        '**Permission with conditions:** approval lasts for the trade, the day and the facts that were given.'
      ] },
      { key: 'Ask two things of every personal trade: did clients have their full chance first, and did knowledge of their trades play any part?' }
    ] },

    { id: 'referral-rules', h: 'VI(C): referral fees, and what must be said about them', los: [2, 5], blocks: [
      { p: 'A **referral fee** is any reward for sending someone to a product or service. An adviser is paid for introducing clients to a mortgage lender. A fund manager pays an accountant for sending wealthy customers. Both directions count: money you receive for recommending others, and money you pay to be recommended.' },
      { eg: 'A hotel receptionist tells you that one taxi firm is the best in town. You feel different about the advice once you learn that the firm pays the receptionist $5 a guest. The taxis may be excellent. You still wanted to know.' },
      { p: 'Referral fees are not banned by the standard. Good referrals help clients find services they need. What the standard asks for is openness, so that clients can judge two things: whether the recommendation is biased, and what the service truly costs them.' },
      { h3: 'Cash and in kind' },
      { p: 'The reward does not have to be cash. Anything of value counts if it is given because of the recommendation. It also counts when it comes from another department of your own firm.' },
      { table: { caption: 'Rewards that count', head: ['Cash', 'In kind'], rows: [
        ['A flat sum for each client introduced', 'Free or cheap software, research or office services'],
        ['A percentage of the first year’s fee', 'Travel, event tickets or vouchers'],
        ['A share of the yearly fee for as long as the client stays', 'Clients sent back in return'],
        ['Bonus credit for passing clients to a sister department', 'Better terms on your own loan or account']
      ] } },
      { h3: 'What, when and to whom' },
      { table: { caption: 'A complete referral disclosure', head: ['Question', 'What the standard needs'], rows: [
        ['To whom?', 'Your employer, and every client or prospective client affected by the recommendation'],
        ['When?', 'Before the client commits: before any agreement is signed and before the service starts. With the recommendation itself is best'],
        ['Who pays whom?', 'Name the payer and the receiver'],
        ['What form?', 'Cash or in kind; flat or percentage; one payment or continuing'],
        ['How much?', 'The amount, or an estimated value in money for benefits in kind'],
        ['Does it change the client’s cost?', 'Say whether the client pays more because of the arrangement']
      ] } },
      { p: 'The employer has its own reasons to know. Referral income may come under its supervision, may conflict with its business or may be forbidden by its policy. Tell it before you enter the arrangement, and keep it informed as payments come in. If the reward is outside pay that competes with the firm’s interest, the written consent rule in Standard IV(B) applies as well.' },
      { p: 'Suppose an adviser is paid for sending clients to Quillon, a wealth manager. This disclosure covers everything. "If you become a client of Quillon, it will pay me 0.20% of your portfolio’s value each year for as long as you stay. On your $800,000 that is about $1,600 a year at today’s value. Quillon adds this to your fee, so you would pay 1.20% a year instead of 1.00%." The client can now ask the right questions.' },
      { trap: '"We may receive compensation from third parties" fails for the same reason as vague wording under VI(A). It does not say who, how much or whether it applies to this recommendation.' },
      { tip: 'For VI(C), remember the words **who, what, how much, how long, before**. If any one is missing from the facts, you have probably found the breach.' },
      { key: 'Referral rewards are allowed if employer, clients and prospects are told, before the client commits, who pays whom, in what form, how much and for how long.' }
    ] },

    { id: 'referral-cost', h: 'What a referral arrangement can cost the client', los: [2], blocks: [
      { p: 'A client who is told about a referral fee can do the sums. This section does them, so that you can see why the standard cares. There are two ways a client can lose: the fee may be added to the price, or it may steer the client away from a cheaper choice.' },
      { p: 'Marguerite Osei has $800,000 to invest. Her adviser recommends Quillon Wealth and is paid for it. We compare three routes. Assume that the portfolio grows 5% a year before fees, and that the fee is taken at the end of each year from that year-end value.' },
      { table: { caption: 'Marguerite’s three routes', head: ['Route', 'Yearly fee', 'Paid to the adviser'], rows: [
        ['Quillon, found by herself', '1.00%', 'Nothing'],
        ['Quillon, through the referral', '1.20%', '0.20% a year, out of the higher fee'],
        ['Merrow, a similar rival', '0.75%', 'Nothing']
      ] } },
      { worked: { title: 'Worked example: the first year', setup: 'Compare the fees on the three routes at the end of year 1.',
        steps: [
          'Value before fees: `$800,000 × 1.05 = $840,000`',
          'Quillon direct: `$840,000 × 0.0100 = $8,400`',
          'Quillon by referral: `$840,000 × 0.0120 = $10,080`',
          'Of that, the adviser receives `$840,000 × 0.0020 = $1,680`, which is exactly the extra: `$10,080 − $8,400 = $1,680`',
          'Merrow: `$840,000 × 0.0075 = $6,300`'
        ],
        answer: 'Marguerite pays the referral fee herself, though she would never know it unless told. Her adviser’s reward for choosing Quillon over Merrow is $1,680; her extra cost, compared with Merrow, is `$10,080 − $6,300 = $3,780` in the first year alone.' } },
      { worked: { title: 'Worked example: after five years', setup: 'Each year the portfolio is multiplied by 1.05 and then by one minus the fee.',
        steps: [
          'Quillon direct: yearly factor `1.05 × 0.9900 = 1.0395`, so `$800,000 × 1.0395^5 = $970,985`',
          'Quillon by referral: yearly factor `1.05 × 0.9880 = 1.0374`, so `$800,000 × 1.0374^5 = $961,216`',
          'Merrow: yearly factor `1.05 × 0.9925 = 1.042125`, so `$800,000 × 1.042125^5 = $983,307`',
          'Cost of coming through the referral: `$970,985 − $961,216 = $9,769`',
          'Cost compared with the cheaper rival: `$983,307 − $961,216 = $22,091`'
        ],
        answer: 'The arrangement leaves her $9,769 worse off than going to Quillon directly, and $22,091 worse off than a similar rival that pays no referral fees.' } },
      { fig: { type: 'bars', title: 'What Marguerite gives up in five years by taking the referral', unit: '$', items: [['Compared with Quillon direct', 9769], ['Compared with Merrow', 22091]], note: 'Same assumed growth of 5% a year on every route.' } },
      { h3: 'What if the client’s price does not change?' },
      { p: 'Now suppose Quillon charges everyone 1.00% and pays the adviser 0.20% out of its own pocket. Marguerite’s bill is the same with or without the referral. Must the adviser still tell her? Yes. The reward still gives the adviser a reason to say "Quillon" and to stay quiet about Merrow, where she would pay less. The duty comes from that incentive, not from any extra cost.' },
      { trap: '"The client paid no more because of the fee, so disclosure was not required" is a standard wrong answer. The bias in the recommendation is enough.' },
      { key: 'A referral fee can raise the price or steer the choice; both affect the client, so it is disclosed even when the client’s own bill does not change.' }
    ] },

    { id: 'vc-cases', h: 'VI(C): procedures, traps and five worked cases', los: [2, 5], blocks: [
      { table: { caption: 'Recommended procedures for referral fees', head: ['A member should', 'A firm should'], rows: [
        ['Ask the employer before agreeing to any arrangement', 'Decide whether referral fees are allowed, and write the policy down'],
        ['Put the disclosure in writing, with the recommendation', 'Require approval of each arrangement and keep a register'],
        ['Have the client confirm receipt before signing', 'Provide standard wording with spaces for payer, form, amount and length'],
        ['Report what is received, at least every quarter, including the value of benefits in kind', 'Compare payments received with disclosures made'],
        ['Suggest more than one provider where possible', 'Check that referred clients are not charged more without being told']
      ] } },
      { p: 'If a firm bans referral fees, the member must turn them down. If it allows them, the firm’s approval does not replace telling the client. Now the cases.' },
      { worked: { title: 'Case C1: nothing in cash', setup: 'Teodor Brask, CFA, runs a small advisory firm. A custodian gives him free portfolio software, normally $900 a month, for as long as at least fifteen of his clients keep their accounts there. He recommends the custodian to every new client. He does not mention the software, since no money changes hands.',
        steps: [
          '**Question:** does a free service count under VI(C)?',
          'Is there a benefit? Yes: `$900 × 12 = $10,800` a year',
          'Is it linked to his recommendation? Yes. It stops if too few clients are there',
          'Were clients told? No. He owns the firm, so there is no separate employer to tell'
        ],
        answer: '**Violation.** Benefits in kind count. He should tell each prospective client that he receives software worth about $10,800 a year while enough clients use this custodian, and should say what other custodians charge.' } },
      { worked: { title: 'Case C2: points from next door', setup: 'Private wealth advisers at Larkmoor earn points when they send clients to the group’s lending arm. Points become part of the yearly bonus. Ama Kjelland, CFA, sends a client there for a loan. She says, "They are our colleagues, so you will be well looked after." She says nothing about the points.',
        steps: [
          '**Question:** does a reward from inside the same group need to be disclosed?',
          'Is there a reward for the referral? Yes. Points turn into bonus',
          'Does the employer know? Yes, since it designed the scheme',
          'Does the client know? No. The client knows that the two businesses are linked, but not that Kjelland is paid for the introduction'
        ],
        answer: '**Violation.** An internal reward biases advice as much as an external one. She should have explained the points and what they are roughly worth, and said that other lenders are available. Larkmoor should build this disclosure into the referral form.' } },
      { worked: { title: 'Case C3: paying for introductions, openly', setup: 'Ebba Rosthwaite, CFA, manages Thornfell Investments. Thornfell pays a firm of accountants a single fee of $1,000 for each new client they introduce. The accountants hand each person a one-page note, written by Thornfell, stating the fee, who pays it, that it is paid once and that it does not alter what the client pays. Rosthwaite goes through the note again at the first meeting, before anything is signed.',
        steps: [
          '**Question:** is it acceptable for a member to pay for referrals?',
          'The standard covers paying as well as receiving, so the arrangement must be disclosed',
          'Who, what, how much, how long and effect on price: all in the note',
          'Timing: before the client commits, twice'
        ],
        answer: '**No violation.** She did not leave it to the accountants to explain, which is wise, because they may not be bound by the standards and she is.' } },
      { worked: { title: 'Case C4: a referral with no reward', setup: 'Luca Pemberton, CFA, is often asked for the name of a good estate lawyer. He gives three names. None of them pays him, sends him clients or gives him anything else. One is an old college friend. He tells clients that he receives nothing and that the third name is a friend.',
        steps: [
          '**Question:** does VI(C) require more?',
          'Is there a reward? No. Without one, VI(C) has nothing to disclose',
          'Is there any other pull? The friendship. That belongs to VI(A), and he has mentioned it',
          'He gives several names, so the client keeps a real choice'
        ],
        answer: '**No violation.** Most referrals are like this one. Saying "I am not paid for this" is not required, but it is helpful.' } },
      { worked: { title: 'Case C5: the client knows, the firm does not', setup: 'Zofia Marchetti, CFA, works for a wealth manager. She agrees privately with an insurance broker to receive $400 for every policy sold to her clients. She explains the payment fully to each client before they buy. She has not told her employer, because the insurance is not something her firm sells.',
        steps: [
          '**Question:** is client disclosure enough?',
          'Clients: told fully and early, so that half is met',
          'Employer: not told. VI(C) requires it, whether or not the firm sells insurance',
          'It is also outside pay linked to her work with the firm’s clients, so Standard IV(B) may require written consent as well'
        ],
        answer: '**Violation.** She should have asked her firm first. It might have refused, or insisted on supervising the sales, and it could do neither without knowing.' } },
      { h3: 'Traps in VI(C) questions' },
      { list: [
        '**After the event:** disclosure at completion, on the first invoice or in the yearly report is late.',
        '**In kind:** vouchers, software and return referrals look harmless. They count.',
        '**In the family of firms:** payments between departments count.',
        '**The other direction:** the member who pays has the same duty as the one who is paid.',
        '**Good service:** an excellent provider at a fair price does not remove the duty.'
      ] },
      { key: 'Test each referral case for a reward, then for four things: employer told, client told, complete facts, before the client commits.' }
    ] },

    { id: 'vignette', h: 'A full vignette, worked question by question', los: [0, 1, 2, 3, 4, 5], blocks: [
      { p: 'Level II questions come in sets attached to a story of a page or so. The skill is to read the story once with the four questions from the first section in mind, and mark each person, pull, date and disclosure. Look for change over time, too: what was fine two years ago may not be fine now.' },
      { h3: 'The case: Marrowstone Partners' },
      { p: 'Marrowstone Partners manages the Marrowstone Small Company Fund and advises private clients. Its policy requires approval before every personal trade and bans staff from trading any security within five trading days of a fund trade in it. All staff named here are CFA charterholders.' },
      { p: '**Elif Sandoval** manages the fund. Two years ago, with written approval, she joined the board of Pellworth Marine, a listed company held by the fund, for a yearly cash fee of $30,000. The first page of the fund’s client report states the seat and the fee.' },
      { p: 'Last year Pellworth also gave its directors options; Sandoval received options on 25,000 shares. She still makes the decisions on the fund’s Pellworth holding. She has not mentioned the options to anyone, and plans to do so when she exercises them.' },
      { p: '**Grant Ibekwe** advises private clients and attends the fund’s Monday meeting. On Monday the committee decides to buy 300,000 shares of Osterley Tools during the week. That afternoon, without asking anyone, he buys 5,000 Osterley shares at $12.10 in an account that he controls and that will pay his daughter’s university costs. The fund finishes buying on Friday, at an average of $12.46. The next Monday he sells at $12.70.' },
      { p: 'Ibekwe also sends clients who need mortgages to Calder Home Loans. For each loan, Calder gives him travel vouchers worth 0.25% of the amount borrowed. He tells clients about the vouchers on the day the loan is paid out. He has not told Marrowstone, because the vouchers are not cash.' },
      { p: '**Lucia Thornby**, the new head of compliance, is asked to suggest changes.' },
      { h3: 'The questions' },
      { worked: { title: 'Question 1: has Sandoval met Standard VI(A)?', setup: 'Choices: **A.** Yes, because the board seat was approved and is disclosed on the first page. **B.** No, because the options have not been disclosed. **C.** No, because fund managers may not sit on the boards of companies they hold.',
        steps: [
          'Who is owed loyalty? The fund’s clients and Marrowstone',
          'What pulls the other way? The seat, the $30,000 fee and now options on 25,000 shares',
          'Was it disclosed? The seat and the fee, yes, properly. The options, no, to neither audience',
          'Test A: approval covered the facts of two years ago. The options are a new and stronger interest, so A fails',
          'Test C: seats are not banned by the standard. C is too strong',
          'Waiting until exercise is no answer, since the pull began on the day of the grant'
        ],
        answer: '**B.** She should have told Marrowstone and clients when the options were granted. She should also have handed the Pellworth decisions to a colleague, since her own buying and selling can move the value of her options.' } },
      { worked: { title: 'Question 2: does Ibekwe’s Osterley trade breach Standard VI(B)?', setup: 'Choices: **A.** No, because the account belongs to his daughter. **B.** No, because 5,000 shares are too few to affect a 300,000 share order. **C.** Yes, because he traded ahead of the fund in an account he gains from or controls.',
        steps: [
          'Whose account is it? He controls it, and it pays a cost that he would otherwise face. It is personal in substance, so A fails',
          'What did he know? The fund’s order, from that morning’s meeting',
          'Order of trades: he bought on Monday; the fund bought through to Friday. He went first',
          'His gain: `5,000 × ($12.70 − $12.10) = $3,000`',
          'Test B: size does not matter. The trade came first and used the client’s information',
          'Firm rules: no approval, and both his purchase and his sale fell within five trading days of the fund’s buying'
        ],
        answer: '**C.** This is front running. The $3,000 gain is not needed for the breach; it only shows the motive. He should have kept out of Osterley until the fund had finished and the blackout had passed, and then asked for approval.' } },
      { worked: { title: 'Question 3: what is wrong with the Calder arrangement?', setup: 'Choices: **A.** Nothing, because clients are told and no cash is paid. **B.** Only the failure to tell Marrowstone. **C.** Both the timing of the client disclosure and the failure to tell Marrowstone.',
        steps: [
          'Is there a reward? Yes. On a loan of $640,000 the vouchers are worth `$640,000 × 0.0025 = $1,600`',
          'In kind counts the same as cash, so A fails',
          'Employer: never told. That is one breach',
          'Clients: told on the day the loan is paid out, long after they committed. That is a second breach, so B is incomplete'
        ],
        answer: '**C.** He should have asked Marrowstone before agreeing. Then, when first naming Calder, he should have told each client what he would receive and its value, and offered other lenders.' } },
      { worked: { title: 'Question 4: which change would have done most to stop the Osterley trade?', setup: 'Thornby lists three ideas: **A.** Ask staff to report their personal holdings once a year. **B.** Limit who attends the fund’s Monday meeting, and have brokers accept staff orders only with an approval code from compliance. **C.** Print the personal trading policy in the fund’s client report.',
        steps: [
          'What was the cause? Someone who did not need the information had it, and nothing stopped him from trading without approval',
          'Test A: useful as a check, but it would show the trade months later, if at all, since he had sold by then',
          'Test C: openness with clients is good practice, but it does not stop a trade',
          'Test B: attacks both causes before any harm is done'
        ],
        answer: '**B.** The firm already had a preclearance rule. The weakness was that it could be ignored. When a vignette asks for a procedure, pick the one that acts earliest on the cause in the story.' } },
      { key: 'Mark the pull, the audience, the date and the rule for each person; most Standard VI questions are then a matter of finding the missing one.' }
    ] }
  ],
  recap: [
    'A conflict exists when a sensible outsider would expect an interest to affect your work, even if you act honestly and nobody loses.',
    'Under the version in force since January 2024, avoiding a conflict comes first; full disclosure is for conflicts that cannot reasonably be avoided.',
    'Employer and clients are two separate audiences: telling one does not cover the other, and an employer’s limits must be obeyed.',
    'A good disclosure is easy to find, in plain words, specific, complete, early and kept up to date.',
    'Shares, options, board seats, bonuses tied to short-term results, links between departments and family ties are the conflicts most often tested.',
    'Disclosure does not remove the duties of loyalty, suitability and fair dealing.',
    'Trades run in order: clients, then employer, then any account you gain from.',
    'Front running takes money straight from clients, and passing on knowledge of a coming client trade is as wrong as trading on it.',
    'Personal trades are acceptable when no client is worse off, you do not profit from client trades, and the law and firm rules are followed.',
    'Relatives who are ordinary paying clients are treated exactly like other clients, neither first nor last.',
    'Preclearance, blackout periods, restricted lists, limits on new issues and private placements, and reports of holdings and trades are the main controls on personal trading.',
    'Referral rewards of any kind, paid or received, inside or outside the firm, must be disclosed to the employer, clients and prospective clients.',
    'Referral disclosure comes before the client commits and states who pays whom, in what form, how much and for how long.',
    'A referral fee must be disclosed even if the client’s own cost does not change, because it can still bias the recommendation.'
  ],
  formulas: [],
  glossary: [
    ['Conflict of interest', 'A situation in which a personal interest or another duty could reasonably be expected to affect what you do for a client or employer.'],
    ['Avoiding a conflict', 'Removing the pull altogether, for example by selling the holding, refusing the role or passing the work to a colleague.'],
    ['Prominent disclosure', 'Information placed where the reader is sure to meet it before deciding, not in small print or a distant document.'],
    ['Beneficial owner', 'A person who gains directly or indirectly from what an account holds, whatever name is on the account.'],
    ['Front running', 'Trading ahead of a client’s order or an unreleased recommendation to gain from the expected price move.'],
    ['Blackout period', 'Days around a client trade or a new recommendation in which staff may not trade the same security.'],
    ['Restricted list', 'Securities that staff may not trade, and that the firm may not issue opinions on, until compliance removes them.'],
    ['Preclearance', 'Approval that staff must get from compliance before each personal trade.'],
    ['New issue', 'Shares sold to the public for the first time; popular ones are scarce, so staff should not take them ahead of clients.'],
    ['Private placement', 'A sale of securities to a few selected investors instead of the public.'],
    ['Information barrier', 'Rules and systems that keep sensitive facts in one department from reaching another.'],
    ['Duplicate confirmation', 'A copy of a personal trade record that the broker sends straight to the employer’s compliance team.'],
    ['Referral fee', 'Any reward, in cash or in kind, paid or received for recommending a product or service.'],
    ['Benefit in kind', 'A reward that is not cash, such as free software, travel or clients sent in return.'],
    ['Prospective client', 'Someone who is considering becoming a client and is owed disclosure before deciding.']
  ],
  checks: [
    ['30000*0.003', '90'], ['30000*0.003*0.1', '9'], ['20000*(14-12)', '40,000'], ['14*1.1', '15.40'], ['20000*(14*1.1-12)', '68,000'], ['20000*14*0.1', '28,000'], ['(15.4-14)/(14-12)*100', '70'],
    
    ['1e8*0.01', '1,000,000'], ['1e8*0.01*0.1', '100,000'], ['1e8*0.08', '8,000,000'], ['0.5*0.1*1e8*0.08', '400,000'],
    ['5e5/1e4*0.01', '0.50'], ['20+0.5*5e5/1e4*0.01', '20.25'], ['5e5*20+5e5*5e5*1e-6/2', '10,125,000'],
    ['4e4/1e4*0.01', '0.04'], ['20+0.02', '20.02'], ['4e4*20.02', '800,800'], ['20.04+0.25', '20.29'], ['5e5*20.29', '10,145,000'], ['20+(4e4+5e5)*1e-6', '20.54'], ['(20.54+20.5)/2', '20.52'], ['4e4*20.52', '820,800'], ['4e4*5e5*1e-6', '20,000'], ['20000/10125000*100', '0.20'],
    
    ['50000/200000*100', '25'], ['20000*50000/200000', '5,000'], ['1000*(24.3-18)', '6,300'], ['49000/200000*100', '24.5'],
    ['8000*(31.2-30.45)', '6,000'],
    ['800000*0.002', '1,600'], ['800000*1.05', '840,000'], ['840000*0.01', '8,400'], ['840000*0.012', '10,080'], ['840000*0.002', '1,680'], ['840000*0.0075', '6,300'], ['10080-6300', '3,780'],
    ['1.05*0.99', '1.0395'], ['1.05*0.988', '1.0374'], ['1.05*0.9925', '1.042125'],
    ['800000*Math.pow(1.05,5)*Math.pow(0.99,5)', '970,985'], ['800000*Math.pow(1.05,5)*Math.pow(0.988,5)', '961,216'], ['800000*Math.pow(1.05,5)*Math.pow(0.9925,5)', '983,307'],
    ['970985-961216', '9,769'], ['983307-961216', '22,091'],
    ['900*12', '10,800'], ['5000*(12.7-12.1)', '3,000'], ['640000*0.0025', '1,600']
  ]
});
