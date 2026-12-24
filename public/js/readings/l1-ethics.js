/* Level I Ethics: reading pages for Ethics and Trust and each Standard's guidance. Written for this site in our own words;
   the Standards' names follow CFA Institute's Code and Standards. Levels II and III point here for the same guidance. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-ethics-01',
    walk: { intro: 'An analyst is asked by her manager to make a report “a bit more positive” about a company the firm wants as a client.',
      steps: ['Identify: the facts, who is affected (clients relying on the report), and the duties and conflicts involved.', 'Consider: the situational pressure (pleasing her manager), and the options, from complying to pushing back to escalating.', 'Decide and act: keep the report objective and explain why to her manager, escalating to compliance if pressed.', 'Reflect: was the outcome right, and what would she do differently next time?'] },
    struggle: 'Ethics can feel like common sense until pressure and grey areas arrive. The reading gives a framework for those moments.',
    flow: 'Finance depends on trust: clients hand over money and information they can’t easily check. Acting ethically sometimes goes beyond what the law requires. Under pressure, people can talk themselves into poor choices, so a step-by-step framework helps make sound decisions.',
    ideas: [
      { h: 'Why trust matters in investing',
        p: 'Clients rely on professionals who know more than they do. If trust breaks, clients leave, markets work less well and costs rise for everyone. Professions set codes of conduct to earn and keep that trust.',
        eg: 'You follow a doctor’s advice partly because you trust the medical profession’s standards.',
        trap: 'Ethical conduct benefits the profession and markets as a whole, not only the individual client.' },
      { h: 'Ethics vs law',
        p: 'Laws set a minimum; ethical behaviour can require more. Some legal acts are unethical, and occasionally laws lag behind practice. Professionals should follow the stricter of the law and their professional code.',
        eg: 'It may be legal to sell a client a high-fee product they don’t need, but it isn’t right.',
        trap: '“It isn’t illegal” is not the same as “it is ethical”.' },
      { h: 'Situational pressures and blind spots',
        p: 'People often overestimate their own ethics. Pressure from bosses, targets, money, loyalty and group norms can push good people to bad decisions, often in small steps.',
        eg: 'Rounding a number up once to hit a target makes the next, bigger adjustment feel normal.',
        trap: 'Focusing on short-term rewards can make long-term costs to reputation easy to ignore.' },
      { h: 'An ethical decision-making framework',
        p: 'Identify the facts, stakeholders, duties and conflicts; consider situational influences and alternative actions, seeking guidance where needed; decide and act; then reflect on the outcome.',
        eg: 'Like a pilot’s checklist: it slows you down just enough to avoid an obvious mistake under pressure.',
        trap: 'Asking a trusted colleague or the compliance team is part of the framework, not a weakness.' }
    ],
    case: {
      title: 'The quarter-end request',
      intro: '<p>A junior portfolio manager is told by her team head to buy shares in a stock the team holds on the last day of the quarter, to push up its price and the fund’s reported performance. “Everyone does it,” he says. “It’s only one day.”</p>',
      qa: [
        { q: 'What situational pressures is she under?', a: '<p>Her <strong>boss’s authority</strong>, the claim that <strong>everyone does it</strong>, and the short-term focus on the quarter’s numbers.</p>' },
        { q: 'Who could be harmed?', a: '<p>Investors who buy into or sell out of the fund at a <strong>misleading price</strong>, other market participants, and the firm’s reputation.</p>' },
        { q: 'What should she do?', a: '<p>Decline, explain her concern, and raise it with compliance if pressed. Trading to inflate a price is market manipulation.</p>' },
        { q: 'Why is “it’s only one day” a poor argument?', a: '<p>Small steps make larger ones feel normal, and the harm is real even if brief.</p>' }
      ]
    },
    questions: [
      { stem: 'When a local law is less strict than the professional code of conduct, a member should follow:',
        options: [
          { text: 'the stricter of the two', correct: true },
          { text: 'the local law only', tag: 'formula', why: 'The law sets a minimum; the stricter standard applies.' },
          { text: 'whichever the employer prefers', tag: 'misread', why: 'The employer’s preference doesn’t override the stricter rule.' }
        ],
        explain: 'Follow whichever is more demanding.' },
      { stem: 'Which is part of a sound ethical decision-making framework?',
        options: [
          { text: 'Seeking guidance from a trusted colleague or compliance', correct: true },
          { text: 'Acting quickly to avoid overthinking', tag: 'formula', why: 'The framework deliberately slows decisions down.' },
          { text: 'Following whatever peers are doing', tag: 'sign', why: 'Peer norms are a situational pressure, not a guide.' }
        ],
        explain: 'Consulting others is one of the steps.' },
      { stem: 'An action that is legal is:',
        options: [
          { text: 'not necessarily ethical', correct: true },
          { text: 'always ethical', tag: 'formula', why: 'Laws set a minimum; ethics can demand more.' },
          { text: 'always unethical', tag: 'sign', why: 'Most legal actions are also ethical; the point is that legality alone doesn’t settle it.' }
        ],
        explain: 'Legality and ethics overlap but are not the same.' },
      { stem: 'Why is trust especially important in investment management?',
        options: [
          { text: 'Clients rely on professionals whose work they can’t easily check', correct: true },
          { text: 'Investment returns are guaranteed by regulators', tag: 'misread', why: 'Returns are not guaranteed.' },
          { text: 'Clients usually know more than their advisers', tag: 'sign', why: 'It is usually the other way round.' }
        ],
        explain: 'Information gaps make clients depend on professionals’ integrity.' }
    ],
    cards: [
      ['Ethics vs law', 'Law sets a minimum; follow the stricter of law and the professional code.'],
      ['Situational influences', 'Pressure from bosses, money, loyalty and peers that pushes people toward poor choices.'],
      ['Ethical decision-making framework', 'Identify, consider, decide and act, reflect.'],
      ['Why trust matters in finance', 'Clients rely on professionals with more knowledge; broken trust harms clients and markets.'],
      ['How small lapses grow', 'Each small step makes the next, larger one feel normal.']
    ]
  });

  Rd({
    id: 'r1-ethics-03',
    walk: { intro: 'An analyst finds that a colleague is backdating client documents, which breaks securities law.',
      steps: ['Knowledge of the Law: she must not take part or help, and must follow the stricter of the law and the Code.', 'First step: raise it with her supervisor or the compliance department.', 'If the firm does nothing, she should dissociate: refuse to work on the affected matters, and consider resigning if necessary.', 'The Standards don’t require her to report it to the authorities, though the law may.'] },
    struggle: 'Standard I has five parts, and the line between a small courtesy and a lost independence is often fine.',
    flow: 'Standard I covers the professional as a person: obey the stricter of law and the Code, keep judgment independent, never misstate facts, avoid conduct that reflects on honesty, and stay competent.',
    ideas: [
      { h: 'I(A) Knowledge of the Law',
        p: 'Understand and follow all applicable laws, rules and the Code and Standards; where they differ, follow the stricter. Don’t knowingly take part in or help with violations; if you discover one, dissociate from it.',
        eg: 'If local rules allow something the Code forbids, the Code applies.',
        trap: 'Dissociating may mean stepping away from the work or, in extreme cases, leaving the firm; simply staying silent isn’t enough.' },
      { h: 'I(B) Independence and Objectivity',
        p: 'Don’t offer, solicit or accept any gift or benefit that could reasonably be expected to compromise your own or another’s independence. Modest gifts and ordinary hospitality are usually fine; disclose gifts from clients to your employer.',
        eg: 'A company paying for an analyst’s luxury trip to visit its plant threatens objectivity; the analyst’s firm should pay for travel.',
        trap: 'Gifts from clients (rewarding past work) are treated more leniently than gifts from others seeking influence, but must be disclosed.' },
      { h: 'I(C) Misrepresentation',
        p: 'Don’t knowingly make misleading statements about investments, services or qualifications. This includes plagiarism: using others’ work without credit. Don’t guarantee returns on investments that are not guaranteed.',
        eg: 'Copying a research note from another firm and presenting it as your own analysis is misrepresentation.',
        trap: 'Factual data from recognised statistical sources can be used without naming the source, but analysis and opinions must be credited.' },
      { h: 'I(D) Misconduct and I(E) Competence',
        p: 'Misconduct: don’t engage in dishonesty, fraud or deceit, or in acts that reflect badly on your professional reputation, integrity or competence. Competence: act with and keep the skills needed for your work.',
        eg: 'Lying on an expense claim reflects on honesty; personal behaviour unrelated to professional integrity is not usually covered.',
        trap: 'The misconduct standard targets conduct that reflects on professional honesty and competence, not every personal failing.' }
    ],
    case: {
      title: 'A gift, a report and a borrowed paragraph',
      intro: '<p>An analyst covering a cement company is offered a free week at a resort by the company’s CEO “to see our new plant nearby”. Separately, a long-standing client sends her a ₹10,000 gift voucher to thank her for strong returns. Finally, her report includes two paragraphs taken word-for-word from another broker’s note, without credit.</p>',
      qa: [
        { q: 'Should she accept the resort week?', a: '<p><strong>No</strong>. It could reasonably be seen to compromise her <strong>independence</strong> (I(B)). Her firm should pay for any needed site visit.</p>' },
        { q: 'Can she accept the client’s voucher?', a: '<p><strong>Yes</strong>, if she <strong>discloses</strong> it to her employer; it rewards past work rather than seeking future influence.</p>' },
        { q: 'What is wrong with the borrowed paragraphs?', a: '<p>Using another’s work without credit is <strong>plagiarism</strong>, a form of misrepresentation (I(C)).</p>' },
        { q: 'If her firm pressured her to raise her rating, what standard would protect her?', a: '<p><strong>I(B) Independence and Objectivity</strong>: she must not let pressure change her honest view.</p>' }
      ]
    },
    questions: [
      { stem: 'A member works in a country whose law is less strict than the Code and Standards. She should:',
        options: [
          { text: 'follow the Code and Standards', correct: true },
          { text: 'follow local law because it is binding', tag: 'formula', why: 'She must follow the stricter of the two.' },
          { text: 'follow whichever her employer prefers', tag: 'misread', why: 'Employer preference doesn’t decide it.' }
        ],
        explain: 'The stricter standard applies.' },
      { stem: 'An analyst uses inflation figures from a government statistics agency in her report without naming the source. This:',
        options: [
          { text: 'does not violate Standard I(C)', correct: true },
          { text: 'violates Standard I(C) as plagiarism', tag: 'formula', why: 'Factual data from recognised statistical sources may be used without citing them.' },
          { text: 'violates Standard I(B)', tag: 'misread', why: 'Independence is not involved.' }
        ],
        explain: 'Recognised public statistics are an exception to the citing requirement.' },
      { stem: 'A member discovers her firm is breaking securities law. Under the Standards she must at least:',
        options: [
          { text: 'dissociate from the activity', correct: true },
          { text: 'report the firm to regulators', tag: 'formula', why: 'The Standards don’t require reporting to authorities, though law may.' },
          { text: 'do nothing if she isn’t personally involved', tag: 'sign', why: 'Knowingly staying involved breaches I(A).' }
        ],
        explain: 'She must not take part, and should step away from the violation.' },
      { stem: 'Which is most likely a violation of Standard I(D) Misconduct?',
        options: [
          { text: 'Falsifying expense reports', correct: true },
          { text: 'Missing a personal loan payment due to illness', tag: 'formula', why: 'Financial difficulty without dishonesty doesn’t reflect on professional integrity.' },
          { text: 'Taking part in a peaceful protest', tag: 'misread', why: 'Lawful personal activity is not misconduct.' }
        ],
        explain: 'Dishonesty reflects on professional integrity.' }
    ],
    cards: [
      ['Standard I: its five parts', 'A Knowledge of the Law; B Independence and Objectivity; C Misrepresentation; D Misconduct; E Competence.'],
      ['Law vs Code', 'Follow the stricter; dissociate from violations.'],
      ['Gifts from clients vs others', 'Client gifts for past work: accept if disclosed to employer. Gifts that could influence future work: decline.'],
      ['Plagiarism exception', 'Factual data from recognised statistical sources may be used without citing.'],
      ['Misconduct', 'Dishonesty, fraud or deceit, or acts reflecting badly on professional integrity or competence.']
    ]
  });

  Rd({
    id: 'r1-ethics-04',
    walk: { intro: 'An analyst combines a company’s public filings, conversations with its suppliers, and her own count of trucks at its depots, and concludes sales are falling.',
      steps: ['Is any single piece material nonpublic information from the company? No.', 'Is the conclusion built from public and non-material pieces? Yes: this is the mosaic theory.', 'So she may act on it and recommend selling.', 'She should keep records of how she reached the conclusion.'] },
    struggle: 'Telling material nonpublic information apart from legitimate research, and spotting manipulation dressed up as trading.',
    flow: 'Markets work when prices reflect information fairly. Standard II forbids trading on material nonpublic information and distorting prices or volumes to mislead others.',
    ideas: [
      { h: 'II(A) Material Nonpublic Information',
        p: 'Information is material if it would likely move the price or a reasonable investor would want it; nonpublic if it hasn’t been shared with the market. Members who hold it must not act or cause others to act on it.',
        eg: 'Overhearing in a lift that a company will miss its earnings badly, before the announcement, is material nonpublic information.',
        trap: 'It doesn’t matter how you got the information; if it is material and nonpublic, you can’t act on it.' },
      { h: 'The mosaic theory',
        p: 'An analyst may reach a conclusion by combining public information with nonpublic information that isn’t material. Acting on that conclusion is allowed, even if it matches what insiders know.',
        eg: 'Counting cars in a shop’s car park, reading public reports and talking to customers to predict a sales drop.',
        trap: 'One piece of material nonpublic information spoils the mosaic.' },
      { h: 'Firewalls and information barriers',
        p: 'Firms use information barriers between departments (for example, corporate finance and research), restricted lists and watch lists to prevent misuse of material nonpublic information.',
        eg: 'The bankers advising on a takeover are kept apart from the analysts writing about the target.',
        trap: 'A firm that advises on a deal may need to restrict research or trading in the shares.' },
      { h: 'II(B) Market Manipulation',
        p: 'Don’t engage in practices that distort prices or artificially inflate trading volume to mislead the market. This covers spreading false information and trading designed to mislead (such as wash trades or pumping a price).',
        eg: 'Posting false rumours about a small company online to push its price up, then selling.',
        trap: 'Legitimate trading strategies that exploit real mispricings are not manipulation; intent to mislead is the key.' }
    ],
    case: {
      title: 'A tip and a rumour',
      intro: '<p>A portfolio manager’s friend, who works at a pharma company, mentions over dinner that its drug trial has failed, two days before the announcement. Separately, a trader at another firm buys and sells the same small share between two accounts he controls, to make it look heavily traded.</p>',
      qa: [
        { q: 'Can the portfolio manager sell the pharma shares?', a: '<p><strong>No</strong>. The trial result is <strong>material</strong> and <strong>nonpublic</strong>; acting on it breaches II(A), however he learned it.</p>' },
        { q: 'What should he do?', a: '<p>Not trade or advise others to trade, and tell his compliance department so the share can be restricted.</p>' },
        { q: 'What is the trader doing?', a: '<p><strong>Market manipulation</strong> (II(B)): trades between his own accounts create false volume to mislead others.</p>' },
        { q: 'Could an analyst legitimately reach a “sell” view on the pharma company?', a: '<p>Yes, from public data and non-material sources under the <strong>mosaic theory</strong>, without the friend’s tip.</p>' }
      ]
    },
    questions: [
      { stem: 'An analyst combines public data with non-material conversations with suppliers to conclude a company will miss forecasts. Acting on this is:',
        options: [
          { text: 'permitted under the mosaic theory', correct: true },
          { text: 'a violation of II(A)', tag: 'formula', why: 'No single piece is material nonpublic information.' },
          { text: 'market manipulation', tag: 'misread', why: 'Research-based trading is not manipulation.' }
        ],
        explain: 'Conclusions built from public and non-material pieces may be acted on.' },
      { stem: 'Which is most likely market manipulation?',
        options: [
          { text: 'Trading between one’s own accounts to create the look of high volume', correct: true },
          { text: 'Buying a share believed to be undervalued', tag: 'misread', why: 'Trading on an honest view is legitimate.' },
          { text: 'Selling a share after a public profit warning', tag: 'misread', why: 'Acting on public information is fine.' }
        ],
        explain: 'Artificial volume misleads other investors.' },
      { stem: 'A member accidentally learns material nonpublic information. She should:',
        options: [
          { text: 'not act on it, and seek public disclosure or inform compliance', correct: true },
          { text: 'act on it, because she obtained it by accident', tag: 'formula', why: 'How it was obtained doesn’t matter.' },
          { text: 'share it with clients so they benefit', tag: 'sign', why: 'Causing others to act is also a violation.' }
        ],
        explain: 'Material nonpublic information can’t be used, however it arrives.' },
      { stem: 'Information barriers between a bank’s advisory and research teams are mainly meant to:',
        options: [
          { text: 'prevent misuse of material nonpublic information', correct: true },
          { text: 'speed up research', tag: 'misread', why: 'Barriers limit information flow; they don’t speed research.' },
          { text: 'reduce trading costs', tag: 'misread', why: 'Trading costs are not their purpose.' }
        ],
        explain: 'Advisers often hold material nonpublic information that analysts and traders must not use.' }
    ],
    cards: [
      ['Standard II: its two parts', 'A Material Nonpublic Information; B Market Manipulation.'],
      ['Material and nonpublic', 'Material: likely to move the price or matter to investors. Nonpublic: not yet shared with the market.'],
      ['Mosaic theory', 'Conclusions from public plus non-material nonpublic information may be acted on.'],
      ['Information barriers', 'Firewalls, restricted lists and watch lists that stop misuse of inside information.'],
      ['Market manipulation', 'Distorting prices or volume, or spreading false information, to mislead the market.']
    ]
  });

  Rd({
    id: 'r1-ethics-05',
    walk: { intro: 'A firm has a hot new share issue it can allocate to clients.',
      steps: ['Fair Dealing: offer it fairly to all clients for whom it is suitable, not just the biggest or the manager’s favourites.', 'If demand exceeds supply, allocate pro rata among eligible clients.', 'Suitability: only clients whose IPS allows such a risky, illiquid holding should get it.', 'The manager’s own family accounts come last (Standard VI(B)).'] },
    struggle: 'Five duties with many details: whose interests come first, how to treat clients fairly, what “suitable” means, how to present performance and what must stay confidential.',
    flow: 'Clients come first. Members owe them loyalty and care, must treat them fairly against each other, recommend only what suits them, present performance honestly, and keep their information confidential.',
    ideas: [
      { h: 'III(A) Loyalty, Prudence and Care',
        p: 'Act for the benefit of clients, placing their interests before the employer’s and your own. Know who the client is (for a pension fund, it is the beneficiaries). Vote proxies in clients’ interests and seek best execution.',
        eg: 'A manager of a company pension plan must act for the employees and retirees, not the company that hired her.',
        trap: 'Using client brokerage (soft dollars) must benefit the client, not just the manager.' },
      { h: 'III(B) Fair Dealing',
        p: 'Treat all clients fairly when giving recommendations or acting. Fairly doesn’t mean identically: different service levels are fine if disclosed, but no client should be disadvantaged on timing of recommendations or allocation of trades.',
        eg: 'Phoning top clients about a rating change before emailing everyone else is unfair.',
        trap: 'Allocate oversubscribed issues pro rata; never favour family or the firm’s own accounts.' },
      { h: 'III(C) Suitability',
        p: 'Understand each client’s objectives and constraints (an IPS), recommend only suitable investments, judge suitability for the portfolio as a whole, and update at least annually. When managing to a mandate, stay within it.',
        eg: 'Selling a risky small-cap fund to a retiree who needs steady income is unsuitable.',
        trap: 'If a client insists on an unsuitable trade, document it and consider getting the client to confirm in writing.' },
      { h: 'III(D) Performance Presentation and III(E) Confidentiality',
        p: 'Present performance fairly, accurately and completely: no cherry-picking accounts or periods. Keep information about current, former and prospective clients confidential, unless it concerns illegal activity, disclosure is required by law, or the client allows it.',
        eg: 'Showing only the best of five funds in an advert, without saying so, misleads.',
        trap: 'Confidentiality continues after the client relationship ends.' }
    ],
    case: {
      title: 'Three clients, one manager',
      intro: '<p>A manager runs money for (A) a company pension plan, (B) a cautious retired couple and (C) her own brother. She learns of a hot new share issue and wants to give most of it to her brother and the pension plan. The couple asks to put half their money into a speculative start-up fund. The company’s CFO asks her to vote the plan’s shares in favour of the company’s own management.</p>',
      qa: [
        { q: 'How should she allocate the new issue?', a: '<p><strong>Pro rata</strong> among clients for whom it is suitable; her brother’s account is effectively a family account and should come after clients.</p>' },
        { q: 'What should she do about the couple’s request?', a: '<p>Explain that it is <strong>unsuitable</strong> for their needs; if they insist, document the request and consider getting written confirmation, and reassess.</p>' },
        { q: 'Whose interests guide the proxy vote?', a: '<p>The plan’s <strong>beneficiaries</strong> (employees and retirees), not the CFO or company management.</p>' },
        { q: 'A former client asks her to share another client’s holdings. Can she?', a: '<p><strong>No</strong>. Client information is confidential, and the duty continues after relationships end.</p>' }
      ]
    },
    questions: [
      { stem: 'For a company pension plan, the manager’s duty of loyalty is owed to:',
        options: [
          { text: 'the plan’s beneficiaries', correct: true },
          { text: 'the company’s management', tag: 'formula', why: 'Management hired her, but the plan exists for the beneficiaries.' },
          { text: 'the company’s shareholders', tag: 'misread', why: 'Shareholders are not the plan’s beneficiaries.' }
        ],
        explain: 'Pension assets are held for the employees and retirees.' },
      { stem: 'An adviser emails a rating change to all clients at once, but calls her five largest clients ten minutes earlier. This:',
        options: [
          { text: 'violates Fair Dealing', correct: true },
          { text: 'is acceptable because large clients pay more', tag: 'formula', why: 'Different service levels are fine, but not earlier access to recommendations.' },
          { text: 'violates Confidentiality', tag: 'misread', why: 'No confidential client information was disclosed.' }
        ],
        explain: 'All clients must get recommendations at the same time.' },
      { stem: 'A client insists on an investment the adviser thinks is unsuitable. The adviser should most likely:',
        options: [
          { text: 'document the request and consider getting written confirmation', correct: true },
          { text: 'make the trade without comment', tag: 'formula', why: 'The adviser should record the request and its unsuitability.' },
          { text: 'end the client relationship immediately', tag: 'formula', why: 'That isn’t required; documentation is.' }
        ],
        explain: 'The client may decide, but the record must show the adviser’s view.' },
      { stem: 'An adviser may disclose confidential client information when:',
        options: [
          { text: 'required by law', correct: true },
          { text: 'a former client asks about another client', tag: 'misread', why: 'Former clients are not entitled to others’ information.' },
          { text: 'the relationship has ended', tag: 'formula', why: 'Confidentiality continues after the relationship ends.' }
        ],
        explain: 'Exceptions: illegal activity, legal requirement, or client permission.' }
    ],
    cards: [
      ['Standard III: its five parts', 'A Loyalty, Prudence and Care; B Fair Dealing; C Suitability; D Performance Presentation; E Preservation of Confidentiality.'],
      ['Fair Dealing', 'Treat clients fairly (not necessarily identically) in recommendations and trade allocations.'],
      ['Suitability', 'Know the client, recommend only what fits the whole portfolio, update at least annually.'],
      ['Performance presentation', 'Fair, accurate and complete; no cherry-picking.'],
      ['Confidentiality exceptions', 'Illegal activity, disclosure required by law, or client permission.']
    ]
  });

  Rd({
    id: 'r1-ethics-06',
    walk: { intro: 'An analyst is offered a fee by a client to write a private research note in her spare time.',
      steps: ['Additional Compensation: she must get her employer’s written consent before accepting.', 'The request to the employer should set out the work, the pay and how long it lasts.', 'Loyalty: she must not use her employer’s time, resources or confidential information for it.', 'Without consent, she should decline.'] },
    struggle: 'Being loyal to an employer while also planning to leave, doing side work, or supervising others.',
    flow: 'Members owe their employer loyalty: act in its interest, don’t take its clients or property, and don’t compete without permission. Outside pay that competes with the employer needs written consent. Supervisors must make reasonable efforts to prevent violations by those they supervise.',
    ideas: [
      { h: 'IV(A) Loyalty',
        p: 'Act for the employer’s benefit; don’t deprive it of your skills, divulge its confidential information or harm it. You may prepare to leave (look for a job, plan a new firm) but must not solicit clients or take records before you leave.',
        eg: 'Copying a client list to your phone before resigning breaches loyalty, even if you never use it.',
        trap: 'Whistleblowing to protect clients or markets is not a breach of loyalty.' },
      { h: 'IV(B) Additional Compensation Arrangements',
        p: 'Don’t accept gifts, benefits or pay that compete with or could create a conflict with your employer’s interests unless you have written consent from all parties involved.',
        eg: 'A client offers a bonus if her portfolio beats 15%: the manager must get written consent from the employer first.',
        trap: 'Consent must be in writing; verbal approval isn’t enough.' },
      { h: 'IV(C) Responsibilities of Supervisors',
        p: 'Supervisors must make reasonable efforts to ensure those they supervise follow laws and the Standards. This includes adequate compliance procedures; if procedures are inadequate, the supervisor should decline the responsibility until they are fixed.',
        eg: 'A team head who knows trades aren’t checked for front-running and does nothing breaches IV(C).',
        trap: 'Responding to a violation includes investigating, and possibly limiting the employee’s activities while doing so.' },
      { h: 'Independent contractors and former employers',
        p: 'Loyalty applies to the employer of the moment, including for contractors. After leaving, members may use their own knowledge and skills, and may contact former clients using public information, unless an agreement says otherwise, but not the former employer’s records.',
        eg: 'Remembering a client’s name and finding their number in a public directory is fine; using the old firm’s database is not.',
        trap: 'Non-compete agreements, where valid, must also be respected.' }
    ],
    case: {
      title: 'Leaving to start a firm',
      intro: '<p>A portfolio manager plans to start her own firm. Before resigning, she (1) registers the new firm’s name, (2) tells three of her largest clients she is leaving and invites them to follow, and (3) saves the client contact list to a personal drive. She also accepts ₹2 lakh from a client to manage the client’s daughter’s account privately, without telling her employer.</p>',
      qa: [
        { q: 'Which preparations are allowed?', a: '<p>Registering a name for the new firm (1) is a permitted preparation.</p>' },
        { q: 'Which breach IV(A) Loyalty?', a: '<p>Soliciting clients before leaving (2) and taking the client list (3).</p>' },
        { q: 'What does the private account arrangement breach?', a: '<p><strong>IV(B) Additional Compensation</strong>: competing work without written consent from her employer.</p>' },
        { q: 'After she leaves, can she contact former clients?', a: '<p>Yes, using public information or her memory, unless an agreement forbids it, but not the old firm’s records.</p>' }
      ]
    },
    questions: [
      { stem: 'Before resigning, a member may:',
        options: [
          { text: 'make preparations for a new business, such as registering it', correct: true },
          { text: 'invite current clients to follow her', tag: 'formula', why: 'Soliciting clients before leaving breaches loyalty.' },
          { text: 'copy client records for later use', tag: 'formula', why: 'Taking employer records breaches loyalty.' }
        ],
        explain: 'Preparation is allowed; solicitation and taking records are not.' },
      { stem: 'A client offers an extra bonus for strong performance. The member must:',
        options: [
          { text: 'obtain written consent from her employer', correct: true },
          { text: 'tell her employer verbally', tag: 'formula', why: 'Consent must be in writing.' },
          { text: 'decline in all cases', tag: 'formula', why: 'It may be accepted with written consent.' }
        ],
        explain: 'Additional compensation needs written consent from all parties.' },
      { stem: 'A supervisor finds her firm’s compliance procedures are inadequate. She should:',
        options: [
          { text: 'decline supervisory responsibility until adequate procedures are in place', correct: true },
          { text: 'continue supervising without changes', tag: 'formula', why: 'Supervising without adequate procedures risks failing IV(C).' },
          { text: 'report the firm to regulators immediately', tag: 'formula', why: 'The Standards focus on fixing procedures or declining the role.' }
        ],
        explain: 'Supervisors need adequate systems to supervise effectively.' },
      { stem: 'After leaving a firm, a member contacts a former client found through a public directory. This:',
        options: [
          { text: 'is generally allowed, absent a non-solicitation agreement', correct: true },
          { text: 'always breaches loyalty to the former employer', tag: 'formula', why: 'Loyalty is owed to the current employer; public information may be used.' },
          { text: 'breaches confidentiality', tag: 'misread', why: 'No confidential information is used.' }
        ],
        explain: 'Using public information and memory is fine after leaving.' }
    ],
    cards: [
      ['Standard IV: its three parts', 'A Loyalty; B Additional Compensation Arrangements; C Responsibilities of Supervisors.'],
      ['Leaving an employer', 'Prepare, but don’t solicit clients or take records before leaving.'],
      ['Additional compensation', 'Needs written consent from all parties involved.'],
      ['Supervisors’ duty', 'Make reasonable efforts to prevent violations, with adequate compliance procedures.'],
      ['Whistleblowing', 'Exposing illegal or unethical activity to protect clients or markets doesn’t breach loyalty.']
    ]
  });

  Rd({
    id: 'r1-ethics-07',
    walk: { intro: 'An analyst relies on a quantitative model bought from a vendor to rank shares.',
      steps: ['Diligence: she must understand the model’s logic and test it, not use it blindly.', 'Communication: tell clients the main features of the process and its limits.', 'Separate fact from opinion in reports.', 'Record retention: keep the records behind each recommendation, generally for seven years if no rule says otherwise.'] },
    struggle: 'What counts as a “reasonable basis”, how to separate fact from opinion, and how long to keep records.',
    flow: 'Recommendations must rest on diligent, thorough research. Clients must be told how the process works, its risks and limits, and must be able to tell fact from opinion. The records behind recommendations must be kept.',
    ideas: [
      { h: 'V(A) Diligence and Reasonable Basis',
        p: 'Exercise diligence, independence and thoroughness, and have a reasonable and adequate basis, supported by research, for any recommendation or action. When relying on others’ research (or third-party models), check that it is sound.',
        eg: 'Recommending a share just because a famous investor bought it, without doing your own work, lacks a reasonable basis.',
        trap: 'Group research can be signed by a member who disagrees, as long as the process was sound and the member isn’t aware of errors.' },
      { h: 'V(B) Communication with Clients and Prospective Clients',
        p: 'Disclose the basic format and principles of the investment process, and any changes to it; disclose significant limitations and risks; use reasonable judgment in identifying the important factors; distinguish fact from opinion.',
        eg: 'Saying “earnings will grow 20%” as if certain, instead of “we expect earnings to grow about 20%”, blurs fact and opinion.',
        trap: 'A change of investment approach or key staff must be communicated to clients promptly.' },
      { h: 'V(C) Record Retention',
        p: 'Keep records supporting analysis, recommendations and actions. If no regulation sets a period, keep them for at least seven years. The records belong to the firm.',
        eg: 'The notes, models and emails behind a buy recommendation should be kept, not deleted after publication.',
        trap: 'Records belong to the employer, so members can’t take them when they leave.' },
      { h: 'Using quantitative and outside research',
        p: 'Members using models should understand their assumptions and limits and test them, including in stressed conditions. Relying on outside managers or research requires checking their process and quality.',
        eg: 'A credit model built only on boom years may fail badly in a recession.',
        trap: 'Not understanding a model you rely on is a failure of diligence.' }
    ],
    case: {
      title: 'A report with shortcuts',
      intro: '<p>An analyst writes a buy recommendation based mainly on a summary from a third-party research provider whose methods she hasn’t checked. Her report says the share “will double in two years.” She deletes her working spreadsheets after publication to save space. Her firm has also just switched from fundamental to purely quantitative stock selection, without telling clients.</p>',
      qa: [
        { q: 'Which standard does relying on unchecked third-party research risk breaching?', a: '<p><strong>V(A) Diligence and Reasonable Basis</strong>: she must check that outside research is sound.</p>' },
        { q: 'What is wrong with “will double in two years”?', a: '<p>It presents an <strong>opinion as fact</strong>, breaching V(B).</p>' },
        { q: 'What about deleting her spreadsheets?', a: '<p>It breaches <strong>V(C) Record Retention</strong>: records behind the recommendation must be kept, for at least seven years if no rule says otherwise.</p>' },
        { q: 'What must the firm do about the change of process?', a: '<p>Tell clients promptly: a significant change in the investment process must be communicated (V(B)).</p>' }
      ]
    },
    questions: [
      { stem: 'Where no regulation applies, the Standards recommend keeping records for at least:',
        options: [
          { text: 'seven years', correct: true },
          { text: 'three years', tag: 'input', why: 'The recommended minimum is seven years.' },
          { text: 'one year', tag: 'input', why: 'The recommended minimum is seven years.' }
        ],
        explain: 'Seven years is the guidance absent other rules.' },
      { stem: 'An analyst writes that a company’s earnings “will rise 25% next year”. This most likely breaches:',
        options: [
          { text: 'V(B), by not separating fact from opinion', correct: true },
          { text: 'V(C) Record Retention', tag: 'misread', why: 'Nothing here is about records.' },
          { text: 'II(B) Market Manipulation', tag: 'misread', why: 'There is no intent to distort the market described.' }
        ],
        explain: 'A forecast must be presented as an opinion.' },
      { stem: 'A member disagrees with a group research report but the process was sound and she knows of no errors. She:',
        options: [
          { text: 'may allow her name on the report', correct: true },
          { text: 'must remove her name', tag: 'formula', why: 'Disagreement alone doesn’t require removing her name if the process was sound.' },
          { text: 'must report the group to regulators', tag: 'formula', why: 'Nothing improper has happened.' }
        ],
        explain: 'A sound group process gives a reasonable basis, even with disagreement.' },
      { stem: 'When a member leaves a firm, records supporting her past recommendations:',
        options: [
          { text: 'stay with the firm', correct: true },
          { text: 'go with the member', tag: 'sign', why: 'Records belong to the employer.' },
          { text: 'must be destroyed', tag: 'formula', why: 'They must be kept, by the firm.' }
        ],
        explain: 'The firm owns the records.' }
    ],
    cards: [
      ['Standard V: its three parts', 'A Diligence and Reasonable Basis; B Communication with Clients and Prospective Clients; C Record Retention.'],
      ['Reasonable basis', 'Recommendations supported by diligent, thorough research; check others’ research before relying on it.'],
      ['Communication with clients', 'Disclose the process, changes, risks and limits; separate fact from opinion.'],
      ['Record retention period', 'Seven years if no regulation sets a period; records belong to the firm.'],
      ['Group research', 'A member may keep her name on it despite disagreeing if the process was sound.']
    ]
  });

  Rd({
    id: 'r1-ethics-08',
    walk: { intro: 'A manager wants to buy a share for her own account that she is about to recommend to clients.',
      steps: ['Priority of Transactions: clients and employer first, so she must wait until clients have had a chance to act.', 'Firm policy may require pre-clearance and a blackout period.', 'Disclosure of Conflicts: if she or her family hold the share, disclose it in her recommendation.', 'Her own trade comes last.'] },
    struggle: 'Conflicts are everywhere in finance; the Standard asks members to disclose them clearly and to put clients’ trades first.',
    flow: 'Members must disclose anything that could reasonably be expected to impair their independence and objectivity, put clients’ and employers’ transactions ahead of their own, and disclose any payment for referrals.',
    ideas: [
      { h: 'VI(A) Disclosure of Conflicts',
        p: 'Make full and fair disclosure of all matters that could reasonably be expected to impair independence and objectivity or interfere with duties to clients, prospective clients and employer. Disclosures must be prominent and in plain language.',
        eg: 'An analyst who owns shares in a company she covers must say so in her research.',
        trap: 'Disclosure buried in small print doesn’t meet the standard.' },
      { h: 'VI(B) Priority of Transactions',
        p: 'Clients’ and employers’ trades come before the member’s own (the member is a beneficial owner if they have a direct or indirect financial interest). Family accounts that are client accounts should be treated like any other client, neither favoured nor disadvantaged.',
        eg: 'Buying a share for yourself before placing a large client order that will push its price up is front-running.',
        trap: 'A family member who is a fee-paying client must be treated like other clients, not made to wait last.' },
      { h: 'VI(C) Referral Fees',
        p: 'Disclose to the employer, clients and prospective clients any compensation, consideration or benefit received or paid for recommending products or services. Disclose before entering a formal agreement, including the nature and value.',
        eg: 'An adviser paid by a tax consultant for each client referred must tell those clients.',
        trap: 'Non-cash benefits, such as free research or services, also count as referral fees.' },
      { h: 'Common conflicts',
        p: 'Owning the shares you research, serving on a company’s board, payment linked to recommendations, ties between research and investment banking, and personal relationships with company insiders.',
        eg: 'A fund manager who sits on a company’s board must disclose it to clients whose money she invests in that company.',
        trap: 'Avoiding a conflict entirely is sometimes better than disclosing it.' }
    ],
    case: {
      title: 'An analyst’s three conflicts',
      intro: '<p>An analyst covers a bank. Her husband owns shares in it. Her firm advised the bank on a bond issue last month. A tax adviser pays her ₹5,000 for each client she sends him. She plans to buy the bank’s shares for herself before her “buy” report goes out tomorrow.</p>',
      qa: [
        { q: 'Which conflicts must be disclosed in her report?', a: '<p>Her husband’s holding (beneficial ownership) and the firm’s advisory relationship with the bank (VI(A)).</p>' },
        { q: 'Can she buy before the report?', a: '<p><strong>No</strong>: clients must have the chance to act first (VI(B)); buying before publication is front-running.</p>' },
        { q: 'What must she do about the tax adviser’s payments?', a: '<p>Disclose them, including their nature and value, to her employer, clients and prospective clients (VI(C)).</p>' },
        { q: 'If her firm has a blackout period after reports, how does that apply?', a: '<p>She must wait until it ends before trading for herself, following firm policy.</p>' }
      ]
    },
    questions: [
      { stem: 'A portfolio manager buys a share for herself just before placing a large buy order for clients. This most likely breaches:',
        options: [
          { text: 'VI(B) Priority of Transactions', correct: true },
          { text: 'VI(C) Referral Fees', tag: 'misread', why: 'No referral is involved.' },
          { text: 'I(E) Competence', tag: 'misread', why: 'Competence isn’t the issue; putting herself first is.' }
        ],
        explain: 'Clients’ trades must come before the member’s own.' },
      { stem: 'An adviser receives free research from a broker in return for referring clients. This:',
        options: [
          { text: 'must be disclosed as a referral arrangement', correct: true },
          { text: 'needn’t be disclosed because no cash changes hands', tag: 'formula', why: 'Non-cash benefits count too.' },
          { text: 'is banned in all cases', tag: 'formula', why: 'It is allowed with proper disclosure.' }
        ],
        explain: 'Any compensation, consideration or benefit for referrals must be disclosed.' },
      { stem: 'A manager’s father is a fee-paying client of the firm. His account should be treated:',
        options: [
          { text: 'like any other client account', correct: true },
          { text: 'last, after all other clients', tag: 'formula', why: 'A fee-paying family client mustn’t be disadvantaged.' },
          { text: 'first, ahead of other clients', tag: 'sign', why: 'Family mustn’t be favoured.' }
        ],
        explain: 'Family clients are neither favoured nor disadvantaged.' },
      { stem: 'Disclosures of conflicts must be:',
        options: [
          { text: 'prominent and in plain language', correct: true },
          { text: 'in the small print of the terms', tag: 'formula', why: 'Buried disclosures don’t meet the standard.' },
          { text: 'made only on request', tag: 'formula', why: 'Disclosure must be made proactively.' }
        ],
        explain: 'Clients must be able to see and understand them.' }
    ],
    cards: [
      ['Standard VI: its three parts', 'A Disclosure of Conflicts; B Priority of Transactions; C Referral Fees.'],
      ['Order of priority for transactions', 'Clients, then employer, then the member’s own account.'],
      ['Beneficial ownership', 'A direct or indirect financial interest in an account or security, including through family.'],
      ['Referral fees', 'Disclose to employer, clients and prospects the nature and value of any referral benefit, before agreement.'],
      ['How to disclose conflicts', 'Prominently, in plain language, to clients, prospects and the employer.']
    ]
  });

  Rd({
    id: 'r1-ethics-09',
    walk: { intro: 'A candidate who has passed Level I writes her CV.',
      steps: ['Allowed: “Passed Level I of the CFA Program.”', 'Allowed: “Level II candidate in the CFA Program”, while registered for the next exam.', 'Not allowed: “CFA Level I” or “CFA (Level II)”: there is no partial designation.', 'After the exam, she must not share any exam questions or topics with others.'] },
    struggle: 'The exact wording rules for the designation, and what counts as sharing confidential exam information.',
    flow: 'Members and candidates must not undermine the integrity of the CFA Program or its exams, and must refer to CFA Institute, membership, the designation and the program accurately.',
    ideas: [
      { h: 'VII(A) Conduct as Participants in CFA Institute Programs',
        p: 'Don’t cheat or undermine the exams’ integrity, and don’t disclose confidential exam information (specific questions, or which topics or formulas were or weren’t tested). Members may express opinions about the program and CFA Institute.',
        eg: 'Posting online that “Level II had loads of pension questions this year” breaches VII(A).',
        trap: 'Criticising CFA Institute’s policies is allowed; sharing exam content isn’t.' },
      { h: 'VII(B) Reference to CFA Institute, the Designation and the Program',
        p: 'Don’t misrepresent or exaggerate the meaning of membership, the designation or candidacy. Use “CFA” as an adjective (“a CFA charterholder”), not a noun (“a CFA”). There is no partial designation: no “CFA Level II”. Don’t claim the charter guarantees superior performance.',
        eg: '“John Rao, CFA” is fine; “John Rao, a CFA” is not.',
        trap: 'You can say how many exams you passed and that you passed them on the first try, if true.' },
      { h: 'Staying a member',
        p: 'Charterholders must pay dues and file a professional conduct statement each year to keep the right to use the designation. Lapsed members must stop using it until reinstated.',
        eg: 'A charterholder who stops paying dues must remove “CFA” from her business card.',
        trap: 'Passing the exams alone doesn’t give the right to use the designation; membership does.' },
      { h: 'What candidates may say',
        p: 'A candidate may say they are a candidate if they are registered for the next exam or waiting for results. They may describe the program’s rigour factually, without implying superior ability.',
        eg: '“I passed all three levels on my first attempt” is allowed if true.',
        trap: 'Claiming that passing shows you will earn better returns overstates what the designation means.' }
    ],
    case: {
      title: 'Online posts and a new business card',
      intro: '<p>After the Level III exam, a candidate posts in a forum that “there were no questions on currency hedging this year”. A friend who passed Level II prints business cards reading “Asha Menon, CFA Level II”. A charterholder’s advert says “CFA charterholders earn higher returns for their clients”.</p>',
      qa: [
        { q: 'Does the forum post breach the Standards?', a: '<p><strong>Yes</strong>: revealing which topics were not tested is confidential exam information (VII(A)).</p>' },
        { q: 'What should Asha’s card say instead?', a: '<p>Something like “Passed Level II of the CFA Program” or “Level III candidate in the CFA Program” if registered. There is no partial designation.</p>' },
        { q: 'What is wrong with the advert?', a: '<p>It claims the designation guarantees <strong>superior performance</strong>, which misrepresents its meaning (VII(B)).</p>' },
        { q: 'May the candidate post that the exam was “too long and unfair”?', a: '<p><strong>Yes</strong>: opinions about the exam or CFA Institute are allowed, as long as no exam content is revealed.</p>' }
      ]
    },
    questions: [
      { stem: 'Which reference is acceptable?',
        options: [
          { text: '“Ravi Shah, CFA”', correct: true },
          { text: '“Ravi Shah, a CFA”', tag: 'formula', why: 'CFA must be used as an adjective, not a noun.' },
          { text: '“Ravi Shah, CFA Level III”', tag: 'formula', why: 'There is no partial designation.' }
        ],
        explain: 'The designation follows the name; it isn’t used as a noun or with a level.' },
      { stem: 'After the exam, a candidate tells friends that a particular formula was not tested. This:',
        options: [
          { text: 'violates VII(A)', correct: true },
          { text: 'is acceptable because no question was copied', tag: 'formula', why: 'Disclosing what was or wasn’t tested is confidential information too.' },
          { text: 'violates VI(A)', tag: 'misread', why: 'Disclosure of Conflicts is unrelated.' }
        ],
        explain: 'Topics and formulas tested (or not) are confidential.' },
      { stem: 'A member criticises CFA Institute’s exam policies in a blog post, revealing no exam content. This:',
        options: [
          { text: 'is allowed', correct: true },
          { text: 'violates VII(A)', tag: 'formula', why: 'Opinions about the program are allowed.' },
          { text: 'violates VII(B)', tag: 'formula', why: 'She isn’t misrepresenting the designation.' }
        ],
        explain: 'Members may express opinions about CFA Institute and its programs.' },
      { stem: 'A charterholder stops paying her membership dues. She:',
        options: [
          { text: 'must stop using the designation until reinstated', correct: true },
          { text: 'may keep using it because she passed the exams', tag: 'formula', why: 'Using the designation requires current membership.' },
          { text: 'may use “former CFA”', tag: 'misread', why: 'That isn’t a recognised form.' }
        ],
        explain: 'Membership, not just passing, gives the right to use the designation.' }
    ],
    cards: [
      ['Standard VII: its two parts', 'A Conduct as Participants in CFA Institute Programs; B Reference to CFA Institute, the Designation and the Program.'],
      ['How to use the designation', 'As an adjective after the name (“Ravi Shah, CFA”), never as a noun or with a level.'],
      ['Confidential exam information', 'Specific questions and which topics or formulas were or weren’t tested.'],
      ['What candidates may say', 'That they are registered candidates or passed certain levels, including on first attempts, if true.'],
      ['Keeping the right to use the designation', 'Pay dues and file the annual professional conduct statement.']
    ]
  });
})();
