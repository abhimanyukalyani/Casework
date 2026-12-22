/* Level II Ethical and Professional Standards, Learning Module 2: Guidance for Standard I, Professionalism.
   Original teaching text written for this site. The people, firms and countries are invented. */
LESSON('r2-ethics-02', {
  minutes: 100,
  why: 'Standard I is about you as a professional, before any client or employer enters the picture: which rules you follow, whether your opinion is your own, whether what you say is true, how you behave, and whether you can do the job. At Level II it is tested through vignettes in which several people make several choices, and you must decide which choices break which duty and what should have happened instead. This chapter teaches all five parts in depth, with the reasoning laid out case by case.',
  before: ['r2-ethics-01', 'r1-ethics-03'],
  outcomes: [
    'Show a thorough command of the Professionalism standard by interpreting it in situations that test professional integrity: the law, independence, honest representation, personal conduct and competence',
    'Recommend practices and procedures that individuals and firms can use to prevent violations of the Professionalism standard'
  ],
  sections: [
    { id: 'map', h: 'The five duties and a method for reading a case', los: [0], blocks: [
      { p: 'Standard I gathers five duties that belong to the person, not to the job. They apply to a fund manager, a risk officer, a finance lecturer and a Level II candidate alike. The version taught here is the one in force since January 2024, when the fifth duty, competence, was added as a standard of its own.' },
      { table: { caption: 'Standard I in one view', head: ['Part', 'The question it asks', 'What usually breaks it'], rows: [
        ['I(A) Knowledge of the Law', 'Do you know the rules that bind you, follow the strictest, and keep away from other people’s violations?', 'Following a weak local rule; staying silent beside wrongdoing'],
        ['I(B) Independence and Objectivity', 'Is your judgement your own, and does it look that way?', 'Gifts, travel, deal pressure, pay tied to an opinion'],
        ['I(C) Misrepresentation', 'Is what you say, show and leave out honest?', 'Guarantees, hidden facts, copied work'],
        ['I(D) Misconduct', 'Does your behaviour show dishonesty or damage trust in you as a professional?', 'Lies, fraud, forged records'],
        ['I(E) Competence', 'Do you have, and keep, the skill your work needs?', 'Taking on work you cannot do; letting knowledge go stale']
      ] } },
      { p: 'This chapter uses **covered person** as shorthand for anyone bound by the Standards: members of CFA Institute, holders of the CFA charter, and candidates in the programme. A candidate has exactly the same duties as a charterholder of thirty years. A colleague who is neither is not bound by the Standards, though the law and the firm’s own policy still bind them.' },
      { h3: 'A four-step method for any vignette' },
      { fig: { type: 'flow', title: 'Four steps from a paragraph of facts to a verdict', steps: [['1. Who', 'Is this person covered?'], ['2. Act', 'What did they do, or fail to do?'], ['3. Duty', 'Which part does the act touch?'], ['4. Fix', 'What should have happened?']] } },
      { list: [
        '**Who.** Name the person whose conduct is in question and check that they are covered. Watch for a non-covered boss giving the orders.',
        '**Act.** Write the act as a verb: accepted, signed, stayed silent, omitted. Judge the act, not the outcome. A bad act that nobody suffered from is still a violation, and an honest act that lost money is not.',
        '**Duty.** Match the act to one part first. One act can break two parts, but the exam normally asks for the best fit.',
        '**Fix.** Ask what a careful person would have done with the same facts at the same moment. That is usually the answer to the "most appropriate action" question.'
      ] },
      { h3: 'Knowing, and being in a position to know' },
      { p: 'Several parts of Standard I depend on what the person knew. Real knowledge counts, and so does knowledge a reasonable professional in that seat would have had. Looking away on purpose is not a defence: if the warning signs were in front of you, you are treated as someone who should have asked.' },
      { eg: 'A driver who says "I did not see the speed sign" is still speeding if the sign was large, lit and on a road they drive every day. But a driver who was given a false reading by a faulty speedometer has a different case.' },
      { trap: 'Do not mark an act as fine because the person "meant well", "followed instructions" or "nobody lost money". None of these excuses appears in the Standards. Equally, do not hunt for guilt: many Level II questions describe conduct that is perfectly acceptable.' },
      { key: 'Check who is covered, name the act, match it to one duty, then say what should have been done; judge conduct on the facts known at the time, not on how it turned out.' }
    ] },

    { id: 'law-basics', h: 'Knowledge of the law: which rules, and which one wins', los: [0], blocks: [
      { p: '**Standard I(A)** asks three things. Understand the laws, rules and regulations that govern your professional work, including the Code and Standards. When two of them differ, follow the stricter. And never knowingly take part in or help someone else’s violation: step away from it. Investors rely on markets being run by the rules, and most rules are broken by ordinary professionals who did not check, or who saw a problem and carried on.' },
      { def: ['Applicable law', 'The law that actually governs what you are doing. It depends on facts such as where you live, where you do the business, where the client lives and where the product is sold, and on what each country’s law says about its own reach.'] },
      { p: 'You are not expected to be a lawyer or to know every rule in the world. You are expected to know the rules that touch **your** work: a bond dealer knows the dealing rules, a compliance officer knows more, and someone who supervises others needs to know the rules those people work under. When you are unsure, you ask.' },
      { h3: 'Stricter wins, rule by rule' },
      { p: 'The Standards are a floor. If the applicable law demands less than the Standards, you still owe the Standards. If the applicable law demands more, you owe the law. If there is no law at all, you owe the Standards: a candidate who trades on inside information in a country that has no law against it still breaks them. Stricter means the rule that restricts you more or asks more of you.' },
      { list: [
        '**Law allows it, Standards forbid it.** Do not do it. Permission from the law is not permission from the Standards.',
        '**Law forbids it, Standards allow it.** Do not do it. The law binds you.',
        '**Law requires it.** Do it. For example, a court can order a firm to hand over client records, and the confidentiality duty gives way to that legal order.'
      ] },
      { tip: 'Compare one rule at a time, never whole countries. A country may be tougher than the Standards on gifts and softer on trading on inside information. The stricter source can be different for each question in the same vignette.' },
      { h3: 'Taking advice does not hand over the duty' },
      { p: 'Good practice is to ask compliance or a lawyer when the answer is not clear, and to keep a note of the advice. A reasonable opinion from a qualified adviser who was given the full facts carries real weight. But the decision stays yours: if the advice was obtained by hiding facts, or is plainly wrong to anyone in your position, following it does not protect you.' },
      { key: 'Follow the strictest of the applicable law and the Standards, decided rule by rule; no law, or a weak law, still leaves the Standards in place.' }
    ] },

    { id: 'law-countries', h: 'Which law applies across countries: the decision table', los: [0], blocks: [
      { p: 'Cross-border questions have two steps, and most errors come from mixing them. **Step 1:** find the law that governs the act. **Step 2:** compare that law with the Standards and follow the stricter.' },
      { p: 'To see every combination, invent three countries. **Ardenia** has no securities law. **Belmora** has a law weaker than the Standards. **Castrovia** has a tougher one. A covered person lives in one and does business in another.' },
      { p: 'Now a complication. A country’s law may apply to its residents wherever they work, or it may **point elsewhere**: it may say that the law of the place where the business is done governs, or the law of the client’s home country. If it points elsewhere, follow the pointer first, then compare.' },
      { fig: { type: 'flow', title: 'Follow the pointer first, compare second', steps: [['Start', 'Whose law covers this act?'], ['Pointer', 'Does it send you to another country’s law?'], ['Governing law', 'None, weaker or tougher?'], ['Compare', 'Stricter of that law and the Standards']] } },
      { table: { caption: 'Which rule to follow, for each combination of home and place of business', head: ['Lives in', 'Works in', 'What the law says about its reach', 'Law that governs', 'Follow'], rows: [
        ['Ardenia (none)', 'Ardenia (none)', 'No law anywhere', 'None', 'Standards'],
        ['Ardenia (none)', 'Belmora (weaker)', 'Belmora’s law applies', 'Belmora', 'Standards'],
        ['Ardenia (none)', 'Castrovia (tougher)', 'Castrovia’s law applies', 'Castrovia', 'Castrovia law'],
        ['Belmora (weaker)', 'Ardenia (none)', 'Belmora’s law applies to its residents abroad', 'Belmora', 'Standards'],
        ['Belmora (weaker)', 'Ardenia (none)', 'Belmora’s law points to the place of business', 'None', 'Standards'],
        ['Belmora (weaker)', 'Castrovia (tougher)', 'Castrovia’s law applies', 'Castrovia', 'Castrovia law'],
        ['Belmora (weaker)', 'Castrovia (tougher)', 'Belmora’s law points to the place of business', 'Castrovia', 'Castrovia law'],
        ['Castrovia (tougher)', 'Ardenia (none)', 'Castrovia’s law applies to its residents abroad', 'Castrovia', 'Castrovia law'],
        ['Castrovia (tougher)', 'Ardenia (none)', 'Castrovia’s law points to the place of business', 'None', 'Standards'],
        ['Castrovia (tougher)', 'Belmora (weaker)', 'Castrovia’s law applies to its residents abroad', 'Castrovia', 'Castrovia law'],
        ['Castrovia (tougher)', 'Belmora (weaker)', 'Castrovia’s law points to the place of business', 'Belmora', 'Standards'],
        ['Castrovia (tougher)', 'Belmora (weaker)', 'Castrovia’s law points to the client’s home, and the client is from Belmora', 'Belmora', 'Standards'],
        ['Castrovia (tougher)', 'Belmora (weaker)', 'Castrovia’s law points to the client’s home, and the client is from Castrovia', 'Castrovia', 'Castrovia law']
      ] } },
      { p: 'Read the last column again. It only ever has two answers: the tougher law when the tougher law governs, and the Standards in every other case. The weaker law is never the final answer, because the Standards always sit above it. If two countries’ laws both apply to the same act, follow the strictest of the three.' },
      { tip: 'On the exam, ask one question: does a tougher law govern this act? Yes means follow that law. No means follow the Standards.' },
      { worked: { title: 'Country case 1: weaker home, tougher workplace', setup: 'Pilar Quist, CFA, lives in Belmora and commutes to a dealing desk in Castrovia, whose law applies to all dealing done there. Castrovia bans dealing staff from buying any new share issue for themselves. Belmora has no such ban, and the Standards allow such purchases only if clients’ interests come first and approval is obtained. Quist’s supervisor in Belmora approves a small purchase after all client orders are filled. **Question:** may Quist buy?',
        steps: [
          'Governing law: the dealing is done in Castrovia, whose law applies to it.',
          'Compare on this rule: Castrovia bans the purchase outright; the Standards would allow it with safeguards. Castrovia is stricter.',
          'The approval satisfies the Standards but cannot switch off a legal ban.'
        ],
        answer: '**Verdict:** buying would violate I(A). **What Quist should do:** decline the shares, and ask compliance for a written summary of Castrovia’s dealing rules, because an approval from the home office does not show that anyone checked them.' } },
      { worked: { title: 'Country case 2: tougher home that points to the place of business', setup: 'Bram Oduya, CFA, lives in Castrovia and spends the year advising investors in Belmora. Castrovia’s law bans advisers from receiving referral fees, but says that the law of the place where business is done governs advice given abroad. Belmora allows referral fees and does not ask for disclosure. Oduya receives a fee for sending a client to an accountant and says nothing, reasoning that Belmora’s law allows it. **Question:** is that acceptable?',
        steps: [
          'Start with Castrovia’s law. It points to the place of business, which is Belmora, so Castrovia’s ban does not govern this act.',
          'Belmora’s law governs, and it is weaker than the Standards: it lets the fee stay hidden.',
          'Compare: the Standards allow referral fees but require them to be disclosed. The Standards are stricter, so they decide.'
        ],
        answer: '**Verdict:** taking the fee is allowed; hiding it is not. Following only Belmora’s law breaks I(A), and the missing disclosure breaks the referral fee standard, VI(C). **What Oduya should have done:** tell the client and the employer about the fee before or when making the referral.' } },
      { worked: { title: 'Country case 3: a client’s home decides', setup: 'Sunniva Tarr, CFA, lives in Castrovia and manages money from an office in Belmora. Castrovia’s law says that the law of the client’s home country governs how performance is advertised. Castrovia bans the use of simulated past returns in any advertisement. Belmora says nothing about them, and the Standards allow them if they are clearly labelled as simulated. Tarr plans one brochure with labelled simulated returns for two clients, one living in Belmora and one in Castrovia. **Question:** can both receive it?',
        steps: [
          'Belmora client: Castrovia’s law points to Belmora’s law, which is silent. The Standards are stricter, and clear labelling meets them. Allowed.',
          'Castrovia client: the pointer leads back to Castrovia’s law, which bans simulated returns. That is stricter than the Standards. Not allowed.',
          'The same act has two different answers because the governing law changes with the client.'
        ],
        answer: '**Verdict:** the brochure may go to the Belmora client only. **What Tarr should do:** prepare a version without simulated returns for the Castrovia client, or use that version for everyone, which is simpler and safer.' } },
      { trap: 'The commonest wrong answer picks the toughest law in the story. A tough law counts only if it governs the act. In country case 2, Castrovia’s ban is the toughest rule mentioned and it still loses, because Castrovia itself points to Belmora.' },
      { h3: 'Products that cross borders' },
      { p: 'The same thinking applies to products. A fund built lawfully in one country may be unlawful to sell in another. Anyone who creates, approves or distributes a product should check the rules where it originates **and** where it will be sold, and should not assume that a foreign partner has done it.' },
      { key: 'First find the law that governs the act, following any pointer to another country; then follow the stricter of that law and the Standards. The weaker law is never the final answer.' }
    ] },

    { id: 'law-participation', h: 'Other people’s violations: participation, dissociation and reporting', los: [0, 1], blocks: [
      { p: 'You can break I(A) without doing the wrong act yourself. If you know that a colleague, client or supplier is breaking a law or the Standards and you go on helping, you are **knowingly participating**. Helping can be as small as leaving your name on the report, processing the trade or staying in the meeting.' },
      { p: 'The key word is knowingly. A bad feeling is not knowledge, but it is a reason to find out. If you suspect a violation, gather the facts you are entitled to see and ask compliance or a lawyer whether it is one. If you are told clearly that it is lawful, on full facts, you may go on. If it is a violation, you must separate yourself from it.' },
      { def: ['Dissociation', 'Separating yourself from an activity you know, or have good reason to believe, breaks the law or the Standards, so that your work, name and presence no longer support it.'] },
      { h3: 'The steps of dissociation' },
      { fig: { type: 'flow', title: 'Dissociation climbs only as far as it needs to', steps: [['Find out', 'Gather facts; take advice'], ['Raise it', 'Tell your supervisor or compliance'], ['Step back', 'Remove your name; change assignment'], ['Leave', 'If the firm will not act']] } },
      { list: [
        '**Raise it inside.** Tell the person responsible, your supervisor or the compliance department, preferably in writing. The aim is to get the conduct stopped.',
        '**Step back.** If it does not stop, take your name off the report or recommendation, ask for other work, and refuse to advise the client or handle the account concerned.',
        '**Leave.** If the firm insists that you go on, or if you cannot do your job without touching the wrongdoing, you may have to resign. This is the last step, not the first. Doing nothing is no option: silence with continued work can be read as participation.',
        '**Write it down.** Keep a record of what you saw, whom you told, when, and what they said. Follow your firm’s rules on its confidential papers when you do so.'
      ] },
      { h3: 'Do you have to report it to the authorities?' },
      { p: 'The Standards themselves do not require you to report a violation to a government or regulator. The applicable law may: many countries require reports of suspected money laundering, for example. If the law requires it, I(A) requires it too, because you must obey the law. In all cases, take legal advice first, since reporting can touch confidentiality duties.' },
      { p: 'CFA Institute also encourages, without requiring, a written complaint when a member or candidate has broken the Standards.' },
      { table: { caption: 'Must you, should you, may you?', head: ['Action on learning of a violation', 'Status under the Standards'], rows: [
        ['Stop taking part', 'Required'],
        ['Tell a supervisor or compliance', 'The expected first step'],
        ['Report to a regulator', 'Only if the law requires it; otherwise your choice, after advice'],
        ['Report a member or candidate to CFA Institute', 'Encouraged, not required'],
        ['Resign', 'Only if nothing less separates you']
      ] } },
      { worked: { title: 'Case 4: the analyst who left the name on', setup: 'Odile Farrant, CFA, writes the property section of a joint report. Before printing, Farrant learns that the lead author has deleted a known legal claim against the issuer because "it would scare people". Farrant tells the lead author that this is wrong. The report goes out unchanged with both names on it. **Question:** did speaking up satisfy I(A)?',
        steps: [
          'Farrant knew of the violation: a material fact was deliberately removed.',
          'Farrant objected, which is the right first step, but only to the person doing it.',
          'The report was released with Farrant’s name, so Farrant’s reputation still supported it.'
        ],
        answer: '**Verdict:** violation of I(A), because objecting without separating is not dissociation. **What Farrant should have done:** take it to the research head or compliance before release, and if the claim stayed out, insist on being removed as an author.' } },
      { worked: { title: 'Case 5: suspicion that proves unfounded', setup: 'Teodor Lisle, CFA, an operations manager, notices that a client’s account receives a round sum every Friday and sends it abroad on Monday. Lisle asks compliance. Compliance reviews the client’s papers, confirms that the payments are payroll for an overseas branch, and says so in writing. Lisle goes on processing them. **Question:** should Lisle have stopped at once and reported to the police?',
        steps: [
          'Lisle had a suspicion, not knowledge. The right response to a suspicion is to find out.',
          'Lisle used the proper channel, and compliance checked the evidence rather than brushing the question aside.',
          'With a reasoned answer on full facts, nothing remains to dissociate from.'
        ],
        answer: '**Verdict:** no violation. Lisle handled it well, and keeping the written reply is good practice. Had compliance refused to look, Lisle would have had to go further.' } },
      { worked: { title: 'Case 6: selling abroad on someone else’s word', setup: 'Marlowe Quay Partners builds a leveraged fund that is lawful at home. Ansel Reyes, CFA, signs off its sale in a second country after the local distributor says by phone, "you can sell anything here". In fact that country bars sales of leveraged funds to private individuals, and the distributor sells it to them. Reyes says that local rules were the distributor’s job. **Question:** is Reyes responsible?',
        steps: [
          'Reyes approved distribution, so the law of the selling country is part of Reyes’s professional work.',
          'A casual phone remark from a party paid to sell the fund is not reasonable checking.',
          'Reyes did not intend a breach, but a professional in that seat should have found the ban.'
        ],
        answer: '**Verdict:** violation of I(A). **What Reyes should have done:** get written legal advice on the selling country, approve only the investor types allowed there, and make the distributor confirm in writing that it would respect them.' } },
      { h3: 'Procedures that prevent violations' },
      { list: [
        '**For an individual: stay current.** Set up a routine for hearing about rule changes: regulator updates, compliance bulletins, training. Read your firm’s policies again when they are reissued.',
        '**For an individual: ask early and record it.** Go to compliance or a lawyer before acting, give all the facts, and keep the answer.',
        '**For a firm: make the rules easy to find.** Keep an up-to-date library of applicable laws and internal policies, with plain summaries for each country where the firm works or sells.',
        '**For a firm: adopt a code of ethics** and have staff confirm each year that they have read and followed it.',
        '**For a firm: create a safe way to report.** Written procedures should say whom to tell about a suspected violation, protect those who speak up, and say what happens next.',
        '**For a firm: check every new market.** No product is sold in a new country until its rules have been reviewed and the result filed.'
      ] },
      { trap: 'Two opposite wrong answers appear side by side: "resign immediately" and "confronting the wrongdoer is enough". The first skips the steps that might fix the problem; the second stops before you are separated from it.' },
      { key: 'Suspicion means find out; knowledge means raise it, step back and if necessary leave. Reporting outside the firm is required only where the law says so.' }
    ] },

    { id: 'independence-gifts', h: 'Independence and objectivity: the test, gifts and travel', los: [0], blocks: [
      { p: '**Standard I(B)** asks you to take reasonable care to reach your own honest opinion and to protect it. It also forbids you to offer, ask for or accept anything of value that could reasonably be expected to bend your judgement, or someone else’s. Both directions count: giving a bribe-like gift is as bad as taking one.' },
      { p: 'Independence and objectivity are two ideas. **Independence** is about your position: are you free from pressure? **Objectivity** is about your thinking: did you weigh the evidence fairly?' },
      { def: ['The reasonable-observer test', 'Would a sensible outsider who knew all the facts expect this gift, payment or pressure to affect the person’s judgement? If yes, it is a problem, even if the person sincerely believes they were not influenced.'] },
      { eg: 'A football referee who accepts a holiday from one of the teams may still try to be fair. Nobody in the stadium will believe the next close decision, and the referee may not notice the small pull on their own judgement.' },
      { h3: 'What makes a gift acceptable' },
      { p: 'No fixed amount is written into the Standard. A coffee, a pen, a working lunch or a modest holiday basket will not sway a sensible person. A weekend at a resort will. Judge by size, frequency, timing, and whether there is a real business purpose. Then check the employer’s policy, which often does set a money limit; going above it breaks that policy even if the gift looks harmless.' },
      { h3: 'Who is giving? Clients versus everyone else' },
      { p: 'The source of the gift changes the analysis. A broker, an issuer or a fund seller wants something from you: your orders, your rating, your shortlist. A gift from them pulls your judgement towards them and **away from** your clients. A client who already pays for your service and says thank you has less to gain, because your duty already runs to that client.' },
      { p: 'So a gift from a client is treated as **extra pay**. It may be accepted if you disclose it to your employer, before accepting where possible and promptly afterwards where not. The employer can then judge whether you might favour that client over others. An extra payment promised for **future** results is a different matter: it needs written consent from everyone involved under Standard IV(B).' },
      { table: { caption: 'Gifts from clients and from others', head: ['Point', 'From a client', 'From a broker, issuer, manager or supplier'], rows: [
        ['What it is', 'Extra pay for work done', 'A possible attempt to influence'],
        ['Main danger', 'You favour this client over others', 'You favour the giver over all clients'],
        ['Small and ordinary', 'Fine; follow the firm’s policy', 'Fine; follow the firm’s policy'],
        ['Large', 'Disclose to the employer first; accept only if permitted', 'Refuse'],
        ['Does disclosure cure it?', 'Usually, if the employer agrees', 'No: a gift that could sway you must be refused, not just disclosed']
      ] } },
      { trap: '"She disclosed it, so it is fine" is a planted wrong answer when the giver is a broker or an issuer. Disclosure helps with client gifts. It does not make a lavish gift from someone seeking your business acceptable.' },
      { h3: 'Travel and entertainment' },
      { p: 'Site visits are useful research, and companies often offer to pay. The cleanest practice is for your own firm to pay for ordinary commercial travel and lodging. Accepting transport from the host is reasonable only where there is no practical alternative, such as a mine with no public transport, and where the arrangements are modest, business-like and open to all visiting analysts.' },
      { list: [
        '**Fine:** a shared minibus from the station to a plant; a sandwich lunch during a factory tour.',
        '**Not fine:** a private jet to a city with six flights a day; an extra weekend by the sea; a trip that includes your family.'
      ] },
      { worked: { title: 'Case 7: the trader and the broker', setup: 'Corin Dace, CFA, chooses brokers for a pension fund. A broker with ordinary prices sends four opera tickets with a dinner each spring and autumn. Dace declares them on the firm’s gift form every time, and the broker’s share of orders rises from 5% to 15%. **Question:** does the disclosure protect Dace?',
        steps: [
          'The giver wants orders that Dace controls, so this is not a client gift.',
          'The gifts are repeated and well beyond a token.',
          'The broker’s share tripled without better prices, so an outsider would see influence at work. It also harms the pension fund, whose interests should decide where orders go.',
          'The form shows honesty about receiving the tickets, but the tickets should not have been accepted.'
        ],
        answer: '**Verdict:** violation of I(B). **What Dace should have done:** decline, and choose brokers on price and quality of execution with the reasons written down.' } },
      { worked: { title: 'Case 8: the grateful client', setup: 'After a strong year, a retired client gives the manager Imre Szell, CFA, two weeks in the client’s mountain house. Szell emails the head of compliance the same day, before replying to the client. Compliance approves, notes it in the register and asks a colleague to check that trades are shared fairly among all clients for six months. **Question:** may Szell accept?',
        steps: [
          'The giver is a client, so the gift counts as extra pay for past work.',
          'Szell disclosed it to the employer before accepting.',
          'The remaining risk is favouring this client, and the employer has put a check in place.'
        ],
        answer: '**Verdict:** no violation. Had Szell accepted quietly, the same gift would have been one, because the employer could not have watched for favouritism.' } },
      { worked: { title: 'Case 9: the helicopter to the wind farm', setup: 'Yusra Penhale, CFA, covers energy companies. An issuer offers flights to a wind farm 40 km offshore. There is no public boat. All eight invited analysts share one helicopter in turns, and there is a safety briefing and a canteen lunch. The issuer also offers a two-night stay at a golf hotel afterwards. Penhale’s firm pays for travel to the coast. Penhale takes the helicopter and refuses the hotel. **Question:** any violation?',
        steps: [
          'The helicopter sounds grand, but it is the only practical way to see the site, and every analyst gets the same.',
          'The hotel has no research purpose and would look like a reward.',
          'Penhale separated the necessary from the lavish.'
        ],
        answer: '**Verdict:** no violation. Accepting the golf hotel would have been one. Penhale should record the visit and who paid for what.' } },
      { key: 'Ask whether an outsider would expect the benefit to bend your judgement: refuse such gifts from people who want your business, and disclose client gifts to your employer.' }
    ] },

    { id: 'independence-pressure', h: 'Independence under pressure: deals, ratings, paid research and fees', los: [0], blocks: [
      { h3: 'Investment banking and other colleagues' },
      { p: 'When one firm both advises a company and publishes research on it, the research arm is under pressure to praise. It is acceptable for analysts to work with bankers if the conflict is managed and disclosed. It is not acceptable for bankers to approve reports, set analysts’ pay or promise a favourable rating to win a deal. Firms manage this with **information barriers** and separate reporting lines.' },
      { def: ['Restricted list', 'A list of companies on which the firm will publish only facts, with no opinion or recommendation. It is the honest way out when the firm cannot publish the analyst’s real, unfavourable view.'] },
      { h3: 'Companies and large investors' },
      { p: 'An issuer may cut off an analyst who writes a critical report: no calls, no meetings, even a threat to sue. A large investor who owns a share may be angry when a downgrade lowers its price. Neither is a reason to change the opinion. Showing an issuer the **factual** parts of a draft to check accuracy is fine; showing the conclusion or rating, or giving the issuer a say over it, is not.' },
      { h3: 'Research paid for by the issuer' },
      { p: 'Small companies that nobody covers may pay an analyst to write about them. This is allowed under conditions, because it can bring useful information to the market. The danger is obvious: the subject is paying the author.' },
      { list: [
        '**Fixed fee.** Agree the amount before the work starts, preferably in cash, and never tie it to the conclusion, the share price or future work. Shares or options in the issuer give the author a reason to be cheerful.',
        '**Full disclosure.** Tell readers clearly that the issuer paid, how the payment was set, and any other relationship.',
        '**Real work.** Do the same thorough analysis as for any other report, and be free to publish a negative conclusion.'
      ] },
      { h3: 'Credit rating agencies' },
      { p: 'Many issuers pay for their own credit ratings. People who work at an agency must keep the rating free from the issuer’s influence, and the agency should separate those who sell its services from those who decide ratings. People who **use** ratings have a duty too: know who paid, treat the rating as one input, and do your own credit work.' },
      { h3: 'Choosing managers and winning mandates' },
      { p: 'Those who pick outside managers for a pension fund or an endowment hold real power, so both sides are bound. The selector must not ask for or accept gifts, donations or favours that could affect the choice. The manager must not offer them, including political or charitable contributions made to win the mandate. This is often called **pay to play**.' },
      { h3: 'Performance fees and other pay that pulls' },
      { p: 'A fee linked to performance is legitimate and can line up the manager’s interests with the client’s. It also creates pressure points: a reason to value hard-to-price assets too high, to take extra risk late in the period, or to lean on the staff who measure returns. The same pressure falls on a performance analyst whose bonus depends on the fund looking good.' },
      { formula: 'Performance fee = Fee rate × Increase in fund value', name: 'A simple performance fee', vars: [['Fee rate', 'the share of the gain paid to the manager'], ['Increase in fund value', 'gain over the period, after any hurdle the contract sets']], where: 'Raising the valuation raises the fee straight away, whether or not the value is real.' },
      { worked: { title: 'Case 10: the valuation that pays the valuer', setup: 'Halden Reach Fund earns a performance fee of 20% of gains. It holds $30 million of private loans. In December the manager, Ruxandra Bell, CFA, asks Femi Strand, a Level II candidate who runs valuations, to raise the loans by 5% "to reflect better sentiment". No new evidence is offered. Strand agrees. **Question:** what is the effect, and who has broken what?',
        steps: [
          'Extra value booked: `$30,000,000 × 0.05 = $1,500,000`',
          'Extra fee: `0.20 × $1,500,000 = $300,000`, paid by the clients for a gain that nobody can show.',
          'Bell used her position to bend another person’s judgement. Strand let it be bent. Both fail I(B).',
          'Both also helped to publish a value they had no basis for, which is a misrepresentation under I(C).'
        ],
        answer: '**Verdict:** both violate I(B) and I(C). **What Strand should have done:** ask for evidence, refuse to change the value without it, and take the request to compliance. **What the firm should do:** have valuations set by people who do not report to the manager and are not paid from the performance fee.' } },
      { worked: { title: 'Case 11: the downgrade during a deal', setup: 'Anneke Rowe, CFA, concludes that a telecom share is worth less than its price. Her firm’s bankers are arranging the telecom company’s bond issue. The research head, not wanting to lose the deal, gives Rowe two choices: publish "Hold", or let the firm put the company on its restricted list with facts only. **Question:** which can Rowe accept?',
        steps: [
          'Rowe’s honest view is negative. "Hold" would be an opinion she does not have.',
          'The restricted list publishes no opinion, so it does not mislead readers about hers.',
          'Being silent on a company is allowed. Saying something false about it is not.'
        ],
        answer: '**Verdict:** publishing "Hold" would violate I(B) and I(C). The restricted list is acceptable. **What Rowe should do:** insist on the restricted list, and keep her analysis on file.' } },
      { worked: { title: 'Case 12: paid by the company', setup: 'Two analysts are hired by small issuers. Lorcan Hale, CFA, agrees a flat $12,000, says so on page one, and publishes "Sell". Mirela Soto, CFA, agrees $12,000 plus $8,000 "if the report helps the share price", discloses the full $20,000 and its terms on page one, and publishes "Buy". **Question:** who meets I(B)?',
        steps: [
          'Hale: the fee is fixed and disclosed, and the negative result shows that he was free to reach it. It would be equally fine if the honest result were positive.',
          'Soto: `$12,000 + $8,000 = $20,000`, of which $8,000 depends on the effect of the report.',
          'Soto told readers, but the payment still gives her a reason to be favourable. Disclosure does not remove a link between pay and conclusion.'
        ],
        answer: '**Verdict:** Hale complies; Soto violates I(B). **What Soto should have done:** refuse the second part and take only a flat fee.' } },
      { worked: { title: 'Case 13: the scholarship fund', setup: 'Dario Finch, CFA, sits on the committee that chooses managers for a city pension fund. He tells three candidate firms that "supporters of the mayor’s scholarship fund tend to do well here". Greta Umber, CFA, who works for one of the firms, sends $25,000 to the fund before the vote. **Question:** does it matter that neither person received any money?',
        steps: [
          'Finch asked for something of value while holding a decision that the firms wanted. Asking is itself a breach.',
          'Umber gave something of value in order to influence the choice. Offering is a breach too.',
          'A charity as the receiver changes nothing: the purpose was to bend the selection.'
        ],
        answer: '**Verdict:** both violate I(B). **What they should have done:** Finch should judge the firms only on written criteria. Umber should refuse, tell her compliance department about the request, and make no donation while the mandate is open.' } },
      { h3: 'Procedures that protect independence' },
      { list: [
        '**For an individual: decide your limits in advance.** Know the firm’s gift limit, declare what you receive, and pay your own way on research trips.',
        '**For an individual: keep a file.** Notes that show how you reached an opinion are the best evidence that it was yours.',
        '**For a firm: a written independence policy** with a named senior officer who hears complaints about pressure.',
        '**For a firm: separate the functions.** Research does not report to banking, bankers do not see ratings before publication, and analysts’ pay is not tied to deals.',
        '**For a firm: gift and travel rules** with a clear money limit, a register, and the firm paying for research travel.',
        '**For a firm: control personal investing.** Require approval before staff buy new issues or private placements, and block trading around the firm’s own reports. Standard VI(B) gives the details.',
        '**For a firm: a restricted list,** so that nobody has to choose between a false opinion and a lost client.'
      ] },
      { trap: 'Do not assume that pressure equals a violation. If the banker shouts, the issuer threatens to sue and the analyst publishes the honest view anyway, the analyst has done nothing wrong. Look at what the analyst did.' },
      { key: 'Paid research, ratings, deals and performance fees are all allowed; what is not allowed is letting the money or the pressure decide the opinion.' }
    ] },

    { id: 'misrep-basics', h: 'Misrepresentation: false statements, guarantees and omissions', los: [0], blocks: [
      { p: '**Standard I(C)** forbids you to knowingly give a false or misleading picture in any part of your professional life: analysis, recommendations, performance, your own qualifications, your firm’s services. It covers speech, writing, charts, web pages, messages and posts. Investors cannot check everything, so they rely on what professionals tell them.' },
      { def: ['Misrepresentation', 'An untrue statement, or the leaving out of a fact, or any other presentation that gives a false or misleading impression.'] },
      { p: '"Knowingly" means that you knew, or should have known, that it was misleading. An honest slip is not a violation. **Leaving it uncorrected** after you find it is. So the test for an error has two parts: were you careful in the first place, and what did you do once you knew?' },
      { h3: 'Guarantees' },
      { p: 'You must not promise a particular return on an investment whose return can vary. Shares, bonds with credit risk and funds can all disappoint, and "guaranteed", "cannot lose" and "certain to double" are false however confident you feel. A product with a real guarantee built in may be described as such, if you say **who** gives the guarantee, **what** it covers and that it is only as good as the party behind it.' },
      { eg: '"This umbrella will keep you dry in any weather" is a promise nobody can keep. "This umbrella comes with a two-year repair guarantee from the maker" is a true statement about a real contract.' },
      { h3: 'Omissions' },
      { p: 'What you leave out can mislead as much as what you say. Common examples are the losing accounts in a performance record, the fact that an outside manager runs the money, a change of method that flatters this year’s result, and the assumption on which a model depends.' },
      { list: [
        '**Performance.** Show results that fairly represent what clients got. Choose a benchmark that matches the strategy, and do not switch to an easier one without saying so.',
        '**Valuation.** For assets that rarely trade, pick a sound method and keep to it. Swapping methods to get a better number misleads.',
        '**External managers.** If another firm runs the portfolio, say so. Do not let clients believe that the skill is yours.',
        '**Models.** Inputs drive outputs. State the important assumptions and what happens if they are wrong.',
        '**Yourself.** Degrees, experience, titles and exam progress must be exact.'
      ] },
      { worked: { title: 'Case 14: "guaranteed" twice', setup: 'Elio Marchetti, CFA, writes to savers about two products. Product 1 is a dividend share fund: "guaranteed 6% income, as it has paid that for ten years". Product 2 is a deposit: "your capital is guaranteed by the issuing bank until maturity; if the bank fails, you rely on any deposit protection that applies". **Question:** which sentence is a problem?',
        steps: [
          'Product 1: dividends can be cut and share prices can fall. Ten good years are history, not a guarantee.',
          'Product 2: the guarantee is a real contractual term; the text names who gives it and what it depends on.',
          'The word itself is not banned. A false use of it is.'
        ],
        answer: '**Verdict:** Product 1’s wording violates I(C); Product 2’s does not. **What Marchetti should have written:** "the fund has paid about 6% a year over the past ten years; payments are not guaranteed and may fall".' } },
      { worked: { title: 'Case 15: two winners out of four', setup: 'Isla Thorne, CFA, runs four similar accounts, which returned 14%, 12%, 3% and −5%. Her brochure shows the first two and says "a selection of our accounts". **Question:** is the brochure honest, since every number is correct?',
        steps: [
          'Average of the two shown: `(14 + 12) ÷ 2 = 13.0%`',
          'Average of all four: `(14 + 12 + 3 − 5) ÷ 4 = 6.0%`',
          'A reader would believe that clients typically earned about 13.0% when the typical result was 6.0%.',
          'The word "selection" does not tell the reader that the choice was made by result.'
        ],
        answer: '**Verdict:** violation of I(C) by omission, and of the performance standard, III(D). **What Thorne should have done:** show all similar accounts together, with the 6.0% average and the range from −5% to 14%.' } },
      { worked: { title: 'Case 16: an honest slip, then silence', setup: 'A Marlowe Quay fact sheet prepared by Jory Amstel, CFA, shows a fund’s annual charge as 0.45%. The true charge is 0.54%: two digits were swapped, and a second person had checked the sheet. In March Amstel notices. Reprinting would be embarrassing, so Amstel decides to correct the next edition, due in September. **Question:** when, if ever, does the violation occur?',
        steps: [
          'Before March: a careful process and an honest slip. No violation.',
          'From March: Amstel knows that investors are being given a false charge.',
          'Six more months of a known false figure is a knowing misrepresentation.'
        ],
        answer: '**Verdict:** the slip is not a violation; the delay is. **What Amstel should have done:** withdraw the sheet at once, correct the web version, and tell those who received it, whether or not anyone has complained.' } },
      { trap: '"Every number was accurate" is not a defence. Ask what a normal reader would conclude from the whole picture, then compare that with the truth.' },
      { key: 'A misleading impression is a misrepresentation, whether it comes from a false word, a false promise or a missing fact; honest errors become violations when you know of them and leave them.' }
    ] },

    { id: 'misrep-sources', h: 'Plagiarism, third-party work, AI output and social media', los: [0, 1], blocks: [
      { p: '**Plagiarism** is using someone else’s work as if it were yours. It sits inside I(C) because it misrepresents who did the thinking. It covers far more than sentences: a model, a chart, a table, a method, a spreadsheet, a forecast and an idea can all be plagiarised. Changing a few words, or one input, does not make the work yours.' },
      { table: { caption: 'Do you need to name the source?', head: ['What you use', 'Name the source?'], rows: [
        ['A sentence, chart or table from a report', 'Yes; mark quotations as quotations'],
        ['A summary, in your words, of someone’s argument or forecast', 'Yes'],
        ['A model or method developed by someone else', 'Yes, even if you changed the inputs'],
        ['Widely available facts and figures from a recognised statistical or financial data service', 'Not required, though naming it helps readers'],
        ['A study you know only from a newspaper article', 'Name both, or go and read the study; do not imply that you read it'],
        ['"Leading analysts say"', 'Not good enough: say who']
      ] } },
      { h3: 'Work done for an employer' },
      { p: 'What you write as part of your job usually belongs to the firm. So the firm may go on using a model or report after its author leaves, and may update it, without naming the former employee. What a successor may not do is take a report that has already been issued and publish it again under their own name as if they had written it.' },
      { h3: 'Research and tools bought from others' },
      { p: 'Buying research is fine. A firm may even send it out under the firm’s name, if it has the right to do so, has checked the quality, and does not claim to have written it. Being honest about the origin matters because clients are paying for what they think is your own analysis.' },
      { h3: 'Text and analysis produced by AI' },
      { p: 'Software that writes text, code or forecasts is a tool made by others and trained on other people’s work. No separate rule is needed: the ordinary duties apply. **You** are responsible for every fact, number and quotation in what you publish, whoever or whatever produced the first draft. "The system wrote it" is no more a defence than "the intern wrote it".' },
      { list: [
        '**Check it.** Such tools can invent figures, sources and quotations that look real. Trace each important fact to a source that you have read.',
        '**Do not claim it falsely.** Do not present machine output as your own original research or as the result of a review that did not happen. Follow your firm’s and the law’s disclosure rules, and tell clients when the use is something they would want to know about.',
        '**Watch for copied text.** The output may closely follow a published work. Passing that on without credit is still plagiarism.',
        '**Protect information.** Do not paste confidential client or company data into a public tool.'
      ] },
      { h3: 'Social media' },
      { p: 'A post is a professional communication when it touches your work, even from a personal account. The same standard of accuracy applies to 200 characters as to 20 pages. Do not shorten the truth until it misleads, do not post anonymously to praise your own fund, and if you endorse something you hold or are paid for, say so. Followers who are not clients can still be misled.' },
      { worked: { title: 'Case 17: a borrowed model with a new input', setup: 'At a conference, Hugo Lindqvist, CFA, sees a former colleague present a five-factor model for forecasting dividends. He rebuilds it at his new firm, changes one factor, and publishes "the Lindqvist dividend model". He believes that his better factor makes it a new model. **Question:** is he right?',
        steps: [
          'Four of the five factors and the whole structure came from the other person.',
          'Improving a model is legitimate and useful. It does not erase where it came from.',
          'Readers would credit Lindqvist with work that he did not do.'
        ],
        answer: '**Verdict:** violation of I(C). **What he should have written:** "this model builds on the five-factor approach presented by (name, event, date); I replaced the fourth factor because…". He should also check that he has permission to use it commercially.' } },
      { worked: { title: 'Case 18: the inherited report', setup: 'Wren Adeyemi, CFA, takes over shipping research at Marlowe Quay. Her predecessor’s models stay on the firm’s system, and she updates them for the next quarterly report without mentioning the predecessor. Separately, she takes last year’s published industry primer, changes the date and the author line to her own name, and issues it. **Question:** are both acts acceptable, since the firm owns everything?',
        steps: [
          'The models were made for the firm, and she did new work with them. No credit to a former employee is required.',
          'The primer was already issued. She added nothing, yet claimed to be its author.',
          'Ownership gives the firm the right to use the work. It does not make a false author line true.'
        ],
        answer: '**Verdict:** the models are fine; the reissued primer violates I(C). **What she should have done:** reissue it as the firm’s publication with its original date, or do a real update and say what was updated.' } },
      { worked: { title: 'Case 19: the machine-written sector note', setup: 'Short of time, Level II candidate Casper Noor asks an AI tool for a note on cement producers. It says that one company’s debt is 2.1 times its operating profit and quotes "a 2025 trade association study". Noor fixes the style and sends the note to clients as "our analyst’s in-depth review". The accounts show debt of $840 million and operating profit of $200 million, and the study does not exist. **Question:** which duties has Noor broken?',
        steps: [
          'Check the ratio: `$840 million ÷ $200 million = 4.2`. The true figure is 4.2 times, twice what clients were told.',
          'Noor did not check a figure that the published accounts would have settled in minutes, so he should have known that it was wrong.',
          'A source that does not exist and a review that never happened are both false statements.',
          'There was also no proper basis for the view, which breaches diligence, V(A), taught later.'
        ],
        answer: '**Verdict:** violation of I(C), and of V(A). Using the tool was not the violation. **What Noor should have done:** treat the draft as a starting point, rebuild every figure from the accounts, delete anything without a real source, describe honestly how the note was made, and now send clients a correction.' } },
      { worked: { title: 'Case 20: the short post', setup: 'Zeynep Aldous, CFA, posts from a personal account: "Our small company fund is up 31% this year. Skill, not luck." The fund did rise 31% in the year. Over the same period its index rose 34%, and the fund has been behind the index for five years. **Question:** can a true figure in a personal post break I(C)?',
        steps: [
          'The post is about her professional work, so the Standard applies wherever it appears.',
          'The figure is true, but it lagged the index by `34% − 31% = 3` percentage points.',
          '"Skill" tells readers that the fund did better than its market, which is the opposite of the facts.'
        ],
        answer: '**Verdict:** violation of I(C) by a misleading claim and an omission. **What she should have done:** post nothing, or post an approved text with the index return and longer-term results beside it.' } },
      { h3: 'Procedures that prevent misrepresentation' },
      { list: [
        '**For an individual: keep sources as you go.** Save copies of every report, article and data set used, and mark quotations in your notes so that they are not later mistaken for your own words.',
        '**For an individual: credit summaries as well as quotations,** and go to the original study wherever you can.',
        '**For a firm: one approved fact list.** Keep a current written description of services, team qualifications and performance, and let staff use only that.',
        '**For a firm: review before release.** A second person checks marketing texts, fact sheets, web pages and posts, and old pages are reviewed on a schedule.',
        '**For a firm: a policy on outside work.** Set out how bought research, outside managers and AI tools are checked, approved and disclosed.',
        '**For a firm: a correction routine.** Decide in advance who withdraws a wrong document and who tells its readers.'
      ] },
      { key: 'Credit every idea, model, chart and quotation that is not yours, take full responsibility for anything a third party or a machine drafted, and hold a post to the same standard as a report.' }
    ] },

    { id: 'misconduct', h: 'Misconduct: which behaviour counts, at work and in private', los: [0, 1], blocks: [
      { p: '**Standard I(D)** covers two things. First, any **professional** conduct that involves dishonesty, fraud or deceit. Second, any act, even outside the office, that reflects badly on your professional reputation, integrity or competence.' },
      { p: 'The Standard does not police morals, politics or lifestyle. It asks whether the conduct shows that you cannot be trusted with other people’s money and decisions. Lying to get a mortgage says something about that. A messy divorce does not.' },
      { fig: { type: 'sides', title: 'The question is trust in you as a professional, not approval of your life', left: ['Usually a violation', ['Fraud, theft or forgery, at work or at home', 'Lying on an application or an expense claim', 'Being unfit to work through drink or drugs', 'Skipping checks that clients rely on, and hiding it']], right: ['Usually not a violation', ['Bankruptcy after honest bad luck', 'A minor traffic fine', 'A fine for a peaceful protest over beliefs', 'Unpopular opinions or private family matters']] } },
      { h3: 'Breaking a law in private' },
      { p: 'Not every broken law is misconduct, and not every misconduct breaks a law. Ask what the act shows. Offences built on dishonesty, such as tax evasion, insurance fraud or theft, almost always count. An act of conscience, such as being fined for taking part in a peaceful protest, normally does not, because it shows nothing about honesty or skill. A lawful act can still count if it is deceitful.' },
      { h3: 'Bankruptcy' },
      { p: 'Personal bankruptcy is not a violation in itself. People go bankrupt because of illness, a failed business or a guarantee given to a relative. It becomes one when the story behind it includes dishonesty: hiding assets, lying to lenders, or running up debt with no intention of repaying it. So the question is never "did they go bankrupt?" but "how?".' },
      { h3: 'Misusing the disciplinary system' },
      { p: 'The CFA Institute process for complaints exists to protect investors. Filing a complaint that you know to be false or exaggerated, to hurt a rival, a former partner or a political opponent, is itself misconduct. Filing an honest complaint that turns out to be mistaken is not.' },
      { worked: { title: 'Case 21: two bankruptcies', setup: 'Tomas Ekberg, CFA, goes bankrupt after his partner’s long illness; he lists every asset and debt. Livia Crane, CFA, goes bankrupt after gambling losses; the court finds that she moved a flat into her brother’s name the month before and did not declare it. **Question:** who has violated I(D)?',
        steps: [
          'Bankruptcy alone decides nothing, so look at the conduct around it.',
          'Ekberg: misfortune and full honesty. Nothing here suggests that he cannot be trusted.',
          'Crane: the gambling is a private matter, but hiding the flat from the court is deceit.'
        ],
        answer: '**Verdict:** Crane violates I(D); Ekberg does not. **What Crane should have done:** declare the flat. Her losses would then have been no violation at all.' } },
      { worked: { title: 'Case 22: a favour on headed paper', setup: 'Bastien Orr, CFA, helps a friend to rent a flat by writing on his firm’s headed paper that the friend is a permanent employee earning a set salary. The friend has never worked there. The friend pays the rent on time for two years. **Question:** is this private kindness?',
        steps: [
          'The letter is a deliberate lie, written to make the landlord take a risk under false information.',
          'Orr used his firm’s name and his professional position to make it believable.',
          'The absence of a loss is luck. The act is judged as it was done.'
        ],
        answer: '**Verdict:** violation of I(D). **What Orr should have done:** offer a truthful personal reference, or act as guarantor in his own name.' } },
      { worked: { title: 'Case 23: the box that was always ticked', setup: 'Ottoline Reeve, CFA, signs a daily form stating that she has compared trades with the bank’s record. She is often exhausted from online gaming through the night, so on many days she signs without looking. An error of three weeks is later found by the auditors. **Question:** is the problem the gaming, the tiredness or the form?',
        steps: [
          'How she spends her nights is her own affair.',
          'Arriving unfit to do the job puts clients at risk and is a reason to act on it.',
          'The clear breach is the signature: she stated, again and again, that work had been done when it had not.'
        ],
        answer: '**Verdict:** violation of I(D) for repeated dishonesty at work. **What Reeve should have done:** do the check, or tell her supervisor that it was not done.' } },
      { worked: { title: 'Case 24: the complaint as a weapon', setup: 'After a bitter breakup, Quentin Brask, CFA, reports his former partner, also a charterholder, for "stealing client data". He knows that the partner had permission to take the files. In another case, Noemi Sarr, CFA, reports a colleague for undisclosed fees; the enquiry finds that the fees had been disclosed in a letter that Sarr had never been shown. **Question:** which complaint is misconduct?',
        steps: [
          'Brask knew that the claim was false and used the process for a private quarrel.',
          'Sarr was wrong, but honestly so, on the facts that she could see.'
        ],
        answer: '**Verdict:** Brask violates I(D); Sarr does not. **What Brask should have done:** keep the quarrel out of the professional process.' } },
      { h3: 'Procedures that prevent misconduct' },
      { list: [
        '**For an individual: use the front-page test.** Would this act, fairly described in the news, make a stranger doubt your honesty with money? And know the personal events that your employer or the law asks you to report.',
        '**For a firm: adopt a code of ethics** that every employee accepts, and make plain that conduct outside the office can matter.',
        '**For a firm: publish a list** of breaches and the penalties for them, so that nobody can claim surprise.',
        '**For a firm: check before hiring.** Confirm references, qualifications and any disciplinary record, and that the person may legally work in the business.'
      ] },
      { trap: 'The exam likes embarrassing facts that prove nothing: a bankruptcy, a protest, a strange hobby. Look for the lie. If there is no dishonesty and no doubt about fitness to do the job, the answer is usually "no violation".' },
      { key: 'Misconduct is dishonesty at work, or any conduct that gives good reason to doubt your integrity or competence; honest misfortune and private beliefs are not misconduct.' }
    ] },

    { id: 'competence', h: 'Competence: having, keeping and knowing the limits of your skill', los: [0, 1], blocks: [
      { p: '**Standard I(E)** asks you to have, and to keep, the ability that your professional work requires. The Code had long asked for this in general terms; since January 2024 it has been a separate standard.' },
      { def: ['Competence', 'The knowledge, skills and abilities needed to do your present role properly. It is measured against the role: a junior analyst and a head of risk need different things.'] },
      { p: 'Three questions make it practical. **Before** taking on work: can I do this, or do it with the right help? **While** doing it: am I keeping up as markets, rules and tools change? **When something is beyond me:** do I say so, and learn, get help, or pass the work on?' },
      { h3: 'What it does not ask' },
      { list: [
        '**Not perfection.** A reasoned decision that turns out badly is not incompetence. Neither is a rare honest mistake, corrected.',
        '**Not a set of certificates.** No particular course, number of hours or qualification is laid down for everyone. Learning can come from reading, training, practice and colleagues. CFA Institute runs a voluntary professional learning programme for members, which is a good way to keep a record.',
        '**Not a bar on beginners.** Someone new may do work that they are learning, as long as a competent person supervises and checks it.'
      ] },
      { h3: 'What keeping up means' },
      { p: 'A derivatives specialist who has not read about a change in the reference rates used in contracts is no longer competent in that market, whatever they knew ten years ago. Keeping up means knowing the current rules, products, methods and tools of your own field, including the limits of any software on which you rely.' },
      { h3: 'Competence and diligence are neighbours' },
      { p: 'Competence, I(E), is about **ability**: could you do this properly? Diligence, V(A), is about **effort on this occasion**: did you do it properly, on a reasonable basis? A skilled analyst who rushes breaks V(A). An unskilled one who works all night can still break I(E). Someone who does not understand a product and recommends it anyway often breaks both.' },
      { table: { caption: 'Ability and effort are different questions', head: ['Situation', 'I(E) Competence', 'V(A) Diligence'], rows: [
        ['Skilled, but skipped the checks', 'Met', 'Broken'],
        ['Worked hard on a product they do not understand', 'Broken', 'Usually broken too: no sound basis'],
        ['Skilled, careful, and the investment lost money', 'Met', 'Met'],
        ['Beginner, closely supervised, work checked', 'Met', 'Met']
      ] } },
      { worked: { title: 'Case 25: "a bond is a bond"', setup: 'Caius Merrin, CFA, a skilled analyst of company bonds, is asked to recommend catastrophe bonds, whose repayment depends on natural disasters. The desk that knows them has left. Merrin thinks that credit analysis is close enough, reads the sales brochure and recommends them to a cautious client. **Question:** does Merrin’s long record with bonds show competence?',
        steps: [
          'Competence is measured against this task. The main risk is a storm or an earthquake, not a company’s ability to pay.',
          'Merrin has no training in how such risks are modelled, and a seller’s brochure does not supply it.',
          'He also had no reasonable basis for the recommendation, so V(A) is broken as well.'
        ],
        answer: '**Verdict:** violation of I(E) and V(A). **What Merrin should have done:** say that the product was outside his skill, bring in someone who knows it, or decline until properly trained.' } },
      { worked: { title: 'Case 26: a poor year', setup: 'Aveline Dorsey, CFA, runs a value share fund. She follows a documented process, takes regular courses and reviews each decision. The fund trails its index by 7 percentage points in a year when growth shares lead. A client claims that the result proves incompetence. **Question:** does it?',
        steps: [
          'The Standard asks for ability, not for a result.',
          'Her process is sound and written down, and her knowledge is current.',
          'Every style has bad years. One year of results says little about skill.'
        ],
        answer: '**Verdict:** no violation. Dorsey should explain the result honestly, without excuses that would mislead under I(C).' } },
      { worked: { title: 'Case 27: back after six years', setup: 'Jonah Whitlock, CFA, returns to advising after six years of caring for family. Rules on assessing clients and on costs have changed. His firm offers to pair him with an experienced adviser for three months. Whitlock says that he "knows this job", refuses, and starts alone, using a questionnaire that is no longer allowed. **Question:** is the career break the violation?',
        steps: [
          'A break is not a violation. Many people take one and return well.',
          'Knowledge that was once good had become out of date, and he was told so.',
          'He worked with clients without closing the gap, and used an unlawful form, which also breaks I(A).'
        ],
        answer: '**Verdict:** violation of I(E), and of I(A) for the form. **What Whitlock should have done:** accept the help, study the changes first, and have his early client work checked.' } },
      { worked: { title: 'Case 28: the model nobody could explain', setup: 'Saoirse Brandvold, CFA, is made head of a team whose machine learning model picks shares. She does not understand it. She tells her chief before starting, asks for training and an independent review, and keeps a specialist in charge of the model meanwhile. After four months she can explain its inputs, its weak points and when to switch it off. **Question:** was it wrong to take the post?',
        steps: [
          'She lacked part of the skill on the first day, and said so.',
          'Competent people covered the gap while she learned, so clients were protected.',
          'She does not have to be able to write the code. She has to know enough to lead, question and stop it.'
        ],
        answer: '**Verdict:** no violation. Taking the post in silence and nodding through the model’s trades would have broken I(E).' } },
      { h3: 'Procedures that build competence' },
      { list: [
        '**For an individual: a yearly gap check.** List what your role needs, mark what is weak or out of date, and plan the learning. Keep a record of it.',
        '**For an individual: a pause before new work.** When a new product, market or tool arrives, decide whether you can do it now, can do it with help, or should decline.',
        '**For a firm: define each role.** Write down the skills that each job needs, and hire and promote against them.',
        '**For a firm: train and supervise.** Give time and money for learning, pair beginners with experienced staff, and check work until it is reliable.',
        '**For a firm: cover gaps quickly.** When an expert leaves, stop the activity or bring in outside help instead of handing it to whoever is free.'
      ] },
      { key: 'Competence is ability measured against the role: check it before taking on work, keep it current, and when a task is beyond you, get help, learn first or decline.' }
    ] },

    { id: 'programme', h: 'Telling the parts apart and building the safeguards', los: [0, 1], blocks: [
      { p: 'Vignettes often offer several parts of the Standards as answers for one act. Choose the part whose central question the act fails. The pairs below are the ones most easily confused.' },
      { table: { caption: 'Close pairs and how to separate them', head: ['Pair', 'How to choose'], rows: [
        ['I(A) or I(D)', 'Broke or ignored a rule of the business, or stayed beside someone who did: I(A). Personal dishonesty, whether or not a business rule exists: I(D).'],
        ['I(B) or VI(A)', 'Something was accepted that could bend judgement: I(B). A conflict exists and was not avoided or disclosed: VI(A).'],
        ['I(B) or IV(B)', 'A benefit from someone seeking influence: I(B). A pay arrangement that competes with the employer’s interest, made without written consent: IV(B).'],
        ['I(C) or III(D)', 'Any misleading statement: I(C). Specifically a misleading performance record: III(D), often with I(C).'],
        ['I(C) or I(D)', 'A false picture given in professional work: I(C). Wider deceit, such as fraud or forgery: I(D).'],
        ['I(E) or V(A)', 'Could not do it: I(E). Could, but did not do it carefully: V(A).']
      ] } },
      { h3: 'Recommending a fix' },
      { p: 'The second learning outcome asks you to **recommend** procedures. A good recommendation fits the cause of the breach. Name what let it happen, then choose the control that would have stopped it. General answers, such as "more training for all staff", are weak when the cause was a pay structure.' },
      { table: { caption: 'From cause to control', head: ['What went wrong', 'Weak fix', 'Fitting fix'], rows: [
        ['Fund sold in a country that bans it', 'Remind staff to follow the law', 'No launch in a new country without a filed legal review'],
        ['Rating softened to please bankers', 'Ask analysts to be brave', 'Bankers cannot see or approve ratings; pay not linked to deals; restricted list'],
        ['Trader swayed by a broker’s tickets', 'Declare gifts afterwards', 'A money limit, approval before accepting, and regular review of where orders go'],
        ['Wrong charge left on a web page', 'Tell staff to be careful', 'Second-person check, one approved fact list and a same-day correction routine'],
        ['Untrained analyst given a new product', 'Send a reading list', 'Written skill requirements for each product and supervision until they are met']
      ] } },
      { tip: 'If two recommended fixes are both sensible, prefer the one that is specific, works before the harm is done and puts the check with someone whose reporting line and pay are independent.' },
      { key: 'Match the act to the one question it fails, then recommend the control that attacks the cause, works before the harm and is run by someone independent.' }
    ] },

    { id: 'vignette', h: 'A vignette worked question by question: the facts', los: [0], blocks: [
      { h3: 'Tessaly Bridge Asset Management' },
      { p: 'This is how Level II presents the material: facts first, then questions. Tessaly Bridge is based in Belmora, whose securities law is weaker than the Standards. It is opening an office in Castrovia, whose law is tougher. Castrovia’s law applies to all dealing and advice given inside its borders. Belmora’s law applies to its residents wherever they work, unless the other country’s law claims the activity, in which case the other country’s law governs.' },
      { p: '**Ilka Brandt, CFA,** lives in Belmora and opens the Castrovia office. Castrovia requires advisers to give clients a full list of costs in writing before any advice. Belmora requires nothing. Brandt tells her first Castrovia clients the costs by telephone, which she believes is "more than Belmora asks and in the spirit of the Standards".' },
      { p: '**Devrim Oakes, CFA,** the head of research, is writing on Pellworm Shipping. Pellworm invites analysts to see a new terminal, a two-hour train ride away. Oakes travels on a ticket paid for by Tessaly Bridge, eats a buffet lunch provided for all visitors, and declines a watch offered to each guest. His draft says "Sell". He sends Pellworm two pages of ship numbers and dates to check, without the rating or the valuation. Pellworm corrects one date.' },
      { p: 'Pellworm then guesses from his questions that the rating is negative and threatens to exclude him from all future calls. Oakes publishes "Sell".' },
      { p: '**Mattea Linwood,** a Level II candidate, prepares the marketing booklet. She uses an AI tool to draft a page on the shipping market. The text includes a chart whose data the tool describes as "industry sources". Linwood cannot find the source, and adds the line "Source: Tessaly Bridge research". She also writes that the firm’s income fund, which holds company bonds, "guarantees a 5% yearly payment".' },
      { p: '**Rafferty Moon, CFA,** supervises the booklet. He sees that the chart has no real source and tells Linwood that it "should probably go". Two days later he sees it unchanged in the final version, which carries his name as editor. He is busy and lets it go to print.' },
      { p: '**Solveig Hart, CFA,** joins from a rival. Her file shows that she was declared bankrupt four years ago after a restaurant that she had backed failed; the court noted her full cooperation. She told Tessaly Bridge about it at her interview. She has managed share portfolios for fifteen years.' },
      { p: 'In Hart’s second week she is asked to take over a book of currency options because the specialist has resigned. She has never traded options. She agrees, says nothing, and begins to trade that afternoon.' },
      { key: 'Before you read the questions, list each covered person and their acts: Brandt (costs by telephone), Oakes (trip, fact check, rating), Linwood (chart, guarantee), Moon (let it print), Hart (bankruptcy, options).' }
    ] },

    { id: 'vignette-answers', h: 'The vignette: six questions, reasoned to the answer', los: [0, 1], blocks: [
      { worked: { title: 'Question 1: Brandt and the list of costs', setup: 'When Brandt gives costs by telephone to Castrovia clients, she most likely: **A.** complies, because she does more than Belmora asks; **B.** complies, because she meets the spirit of the Standards; **C.** violates the Standard on knowledge of the law.',
        steps: [
          'Which law governs? Her advice is given inside Castrovia, and Castrovia’s law claims it. Belmora’s law then gives way.',
          'Castrovia’s rule asks for writing, before the advice. That is tougher than the Standards on this point.',
          'A fails because Belmora’s law does not govern. B fails because the tougher governing law must be followed exactly, not in spirit.'
        ],
        answer: '**Answer: C.** She should give written cost lists to all Castrovia clients before advising, put right the ones already missed with compliance’s help, and have the new office’s rules reviewed.' } },
      { worked: { title: 'Question 2: Oakes and the trip', setup: 'Oakes’s independence was most likely compromised by: **A.** the buffet lunch; **B.** sending pages to Pellworm; **C.** neither.',
        steps: [
          'Lunch: modest, business-like and the same for every visitor. His firm paid for the travel, and he refused the watch.',
          'Pages: facts only, with no rating or valuation. That is an accuracy check, not an invitation to edit his opinion.',
          'Pressure came later. He published his own view despite the threat, which is what I(B) asks for.'
        ],
        answer: '**Answer: C.** Being pressed is not a violation; giving in is. Tessaly Bridge should support him, and he should record the threat.' } },
      { worked: { title: 'Question 3: Linwood’s chart', setup: 'By labelling the chart "Source: Tessaly Bridge research", Linwood most likely: **A.** violates the Standard on misrepresentation; **B.** complies, because the firm owns work done for it; **C.** complies, because market data need no source.',
        steps: [
          'The label is false: Tessaly Bridge did not do this research, and she knew that she could not find the source.',
          'B fails: a firm owns what its staff create. This was not created by them.',
          'C fails: the exception covers well-known facts from recognised data services, not figures that nobody can trace.',
          'Her position as a candidate makes no difference.'
        ],
        answer: '**Answer: A.** She should have removed the chart, or rebuilt it from a data source that she could name. Using the AI tool was not the fault; vouching for what she could not check was.' } },
      { worked: { title: 'Question 4: the income fund sentence', setup: 'Which change would best make the sentence about the income fund acceptable? **A.** "aims to pay 5% a year; payments may be lower and the value of the fund can fall"; **B.** "guarantees a 5% yearly payment, based on past results"; **C.** "guarantees a 5% yearly payment, subject to market conditions".',
        steps: [
          'The fund holds company bonds. Issuers can default and yields change, so no one stands behind the 5%.',
          'B still promises, and past results prove nothing about future payments.',
          'C contradicts itself. A guarantee that depends on the market is not a guarantee, and readers will remember the first word.'
        ],
        answer: '**Answer: A.** It states a target honestly and says what can go wrong. A guarantee may be mentioned only when a named party really gives one.' } },
      { worked: { title: 'Question 5: Moon’s response', setup: 'What should Moon most appropriately have done after seeing the chart in the final version? **A.** Nothing more, since he had already objected; **B.** stop the printing or have the chart and his name removed, going to compliance if needed; **C.** report Linwood to the regulator.',
        steps: [
          'He knew that the chart was misleading, and the booklet carried his name. Continuing links him to the violation.',
          'A fails: a mild remark followed by silence is not dissociation.',
          'C fails: nothing says that the law requires a report, and an internal fix was within easy reach.',
          'As Linwood’s supervisor he has a further duty under Standard IV(C) to take reasonable steps to prevent breaches.'
        ],
        answer: '**Answer: B.** By letting it print, Moon violated I(A) as well as his duty as a supervisor.' } },
      { worked: { title: 'Question 6: Hart’s two facts', setup: 'Hart most likely violated: **A.** the misconduct Standard because of her bankruptcy; **B.** the competence Standard by taking over the options book; **C.** both.',
        steps: [
          'Bankruptcy: a business failed, she cooperated with the court and told her employer. There was no dishonesty, so no misconduct.',
          'Options: fifteen years with shares is real skill, but for a different job. She has never traded options.',
          'She had no training, help or supervision and told nobody. That is where the violation lies.'
        ],
        answer: '**Answer: B.** She should have told her manager at once and asked for a specialist to run or supervise the book while she trained. The firm should not hand an expert’s book to whoever is free.' } },
      { h3: 'What to recommend to Tessaly Bridge' },
      { list: [
        '**New country:** a legal review and a written rule summary before the office opens, with training for everyone who will work there.',
        '**Research:** a written policy that supports analysts under threat and allows only factual checks by issuers.',
        '**Marketing:** every chart and claim traced to a named source by a second person before printing, with clear rules for AI drafts.',
        '**Supervision:** no document goes out until open comments have been settled in writing.',
        '**Staffing:** skill requirements for each book, and a cover plan for when a specialist leaves.'
      ] },
      { trap: 'Vignettes hide innocent people among guilty ones. Oakes did everything right, and Hart’s bankruptcy is a distraction. If you find yourself marking every act as a violation, go back to the facts.' },
      { key: 'For every question: find the governing rule, test each option against the facts, and choose the action that separates, corrects or prevents, no more and no less.' }
    ] }
  ],
  recap: [
    'Standard I has five parts: knowledge of the law, independence and objectivity, misrepresentation, misconduct and competence, and it binds candidates as fully as charterholders.',
    'Follow the stricter of the applicable law and the Standards, rule by rule; the Standards are a floor that no weak law can lower.',
    'Across countries, first find the law that governs the act, following any pointer, and only then compare it with the Standards.',
    'If you suspect a violation, find out; if you know of one, raise it, step back, and as a last resort leave.',
    'The Standards do not require a report to a regulator unless the law does; complaints to CFA Institute about members or candidates are encouraged.',
    'Refuse benefits that could be expected to sway you; disclose client gifts to your employer, before accepting where possible.',
    'Issuer-paid research is allowed for a flat fee, fully disclosed, with a conclusion that is truly free.',
    'When the firm will not publish your honest negative view, a restricted list is acceptable and a false rating is not.',
    'A misrepresentation can be a false word, an impossible guarantee or a missing fact; errors must be corrected as soon as they are known.',
    'Credit other people’s words, models, charts and ideas, and take full responsibility for anything a third party or an AI tool drafted.',
    'Misconduct turns on dishonesty or fitness to do the job, so honest bankruptcy, private life and acts of conscience do not normally count.',
    'Competence is ability measured against your role: a bad result does not break it, but taking on work beyond your skill without help does.',
    'The best controls fit the cause, act before the harm and are run by someone independent.'
  ],
  formulas: [['Performance fee (why valuations come under pressure)', 'Performance fee = Fee rate × Increase in fund value']],
  glossary: [
    ['Covered person', 'Anyone bound by the Standards: members, charterholders and candidates.'],
    ['Applicable law', 'The law that governs a particular act, given where you live, where you work, who the client is and what each law says about its reach.'],
    ['Stricter rule', 'The rule that limits you more or asks more of you on the point in question.'],
    ['Knowing participation', 'Continuing to help or lend your name to conduct that you know breaks the law or the Standards.'],
    ['Dissociation', 'Separating yourself, your work and your name from a violation.'],
    ['Independence', 'Freedom from pressures that could decide your opinion for you.'],
    ['Objectivity', 'Weighing the evidence fairly and reporting what it shows.'],
    ['Information barrier', 'Rules and systems that stop information and pressure from passing between departments, such as banking and research.'],
    ['Restricted list', 'Companies on which a firm publishes facts only, without an opinion.'],
    ['Issuer-paid research', 'Research on a company that is paid for by that company.'],
    ['Pay to play', 'Giving gifts, donations or favours to win investment business.'],
    ['Misrepresentation', 'A false statement, an omission or a presentation that creates a misleading impression.'],
    ['Plagiarism', 'Using another person’s work or ideas without saying whose they are.'],
    ['Guarantee', 'A binding promise of a result by a named party; it may be claimed only where one really exists.'],
    ['Misconduct', 'Professional dishonesty, or conduct that casts real doubt on integrity, reputation or competence.'],
    ['Competence', 'The knowledge, skills and abilities that your role requires.'],
    ['Diligence', 'The care and effort applied to a particular piece of work, covered by Standard V(A).'],
    ['Whistleblowing', 'Reporting wrongdoing inside or outside the firm, ideally through a protected channel.']
  ],
  checks: [
    ['30e6*1.05-30e6', '1,500,000'],
    ['0.20*(30e6*1.05-30e6)', '300,000'],
    ['12000+8000', '20,000'],
    ['[14,12].reduce((a,b)=>a+b)/2', '13.0%'],
    ['[14,12,3,-5].reduce((a,b)=>a+b)/4', '6.0%'],
    ['840/200', '4.2'],
    ['34-31', '3']
  ]
});
