/* Level II Ethical and Professional Standards, Learning Module 1: Code of Ethics and Standards of Professional Conduct.
   Original teaching text written for this site. The Code and Standards are described in our own words, in the version in force since January 2024. */
LESSON('r2-ethics-01', {
  minutes: 80,
  why: 'Ethics carries as much weight at Level II as most of the technical subjects, and it is tested through stories rather than definitions. This chapter gives you the framework those stories hang on: what the Code asks, what each of the seven Standards asks, who polices them and how, and a method for thinking a situation through. The next seven chapters take one Standard at a time in depth, and the last one works through full cases.',
  before: ['r1-ethics-01', 'r1-ethics-02'],
  outcomes: [
    'Explain why the investment profession needs an ethical code, who is bound by the Code and Standards, and what they mean for firms',
    'Explain the six commitments of the Code of Ethics and how the Code, the Standards and the law fit together',
    'Explain the ethical responsibilities set by the seven Standards, including every sub-standard',
    'Describe the structure of the CFA Institute Professional Conduct Program and how it reviews and disciplines conduct, including possible outcomes, sanctions, rights and duties',
    'Apply an ethical decision-making framework to a situation and read a Level II vignette against the Standards'
  ],
  sections: [
    { id: 'why-ethics', h: 'Why a profession needs ethics', los: [0], blocks: [
      { p: 'When you buy a chair, you can sit on it before you pay. When you buy investment advice, you cannot. You hand over money today, the result arrives years later, and even then you may not be able to tell whether a poor result came from bad luck, bad skill or bad faith. The product cannot be inspected, so the buyer has to rely on something else. That something is **trust**.' },
      { p: 'The person selling the advice nearly always knows more than the person buying it. This gap is called **information asymmetry**. It creates a standing temptation: to recommend the product with the higher commission, to be quiet about a fee, to blame the market for a mistake. Most of those acts would never be noticed. Ethics is what governs behaviour in the space where nobody is checking.' },
      { eg: 'A mechanic tells you the brakes need replacing. You cannot see the old ones and would not know what to look for. You pay because you believe a trained mechanic would not lie. If enough mechanics did lie, nobody would believe any of them, and the honest ones would lose their customers too.' },
      { def: ['Ethics', 'A set of shared beliefs about what is good and acceptable behaviour, and the habit of weighing the effect of your choices on other people, not only on yourself.'] },
      { p: 'As with the mechanics, one adviser’s dishonesty lands on every adviser. If savers stop trusting markets they keep their money out, companies pay more to raise capital, and fewer good projects get built. Poor ethics costs one client first and then everyone.' },
      { h3: 'What makes a profession a profession' },
      { p: 'Plenty of jobs need skill. A **profession** goes further. Its members share a body of specialist knowledge, meet a standard to enter, promise to put the people they serve ahead of themselves, agree to a code of conduct, and accept that their own peers may discipline them if they break it. Medicine and law work this way. Investment management aims to.' },
      { list: [
        '**Expert knowledge and an entry test.** The public can assume a minimum level of skill.',
        '**A duty to serve.** The client’s interest comes first, even when that costs the professional money.',
        '**A written code.** Members say in advance, in public, how they will behave.',
        '**Enforcement by peers.** Breaking the code has consequences, up to losing the right to call yourself a member.'
      ] },
      { p: 'The CFA Institute Code of Ethics and Standards of Professional Conduct are the third item on that list, and the Professional Conduct Program, covered later in this chapter, is the fourth.' },
      { h3: 'Why the law is not enough' },
      { p: 'Laws set a floor. They are often written after a scandal, so they lag behind new products. They differ from one country to the next. And they cannot describe every situation in advance. An act can be perfectly legal and still be unfair to a client who was never told about it. The opposite can also happen: a law may forbid something harmless. **Legal** and **ethical** overlap a great deal, but neither contains the other.' },
      { trap: '“It was legal” is never a full defence in an ethics question. A vignette may tell you that local rules allow something precisely so that you stop thinking. Carry on and test the conduct against the Standards as well.' },
      { key: 'Clients cannot inspect investment advice, so the whole profession runs on trust; a shared code, set above the legal minimum and enforced by peers, is how that trust is earned and kept.' }
    ] },

    { id: 'who-complies', h: 'Who must comply, and what it means for firms', los: [0], blocks: [
      { p: 'The Code and Standards bind **people, not companies**. Anyone in one of these groups has agreed to follow them as a condition of taking part.' },
      { list: [
        '**Members of CFA Institute.** This includes CFA charterholders and also members who do not hold the charter. Every type of membership carries the duty.',
        '**CFA Program candidates.** The duty starts when a person registers and accepts the candidate terms, not when they pass Level I or receive the charter.',
        '**Others who have accepted them.** Candidates in certain other CFA Institute programmes agree to them too, and some people choose to follow them voluntarily.'
      ] },
      { p: 'The duty follows the person wherever they go. It covers a charterholder who works in a bank, one who runs a family office, one who teaches, and one between jobs. It does not matter which country they are in, or whether their employer has ever heard of the Standards.' },
      { trap: 'Check each person in a vignette separately. A story might have a charterholder, a Level II candidate, a colleague with an accounting qualification and a trader with no designation. Only the first two can violate the Standards. If a question asks who is in violation, an unbound person is not the answer, however badly they behave.' },
      { h3: 'The bystander who is still responsible' },
      { p: 'Someone who is not bound can still pull a bound person into trouble. Suppose Arturo Belli, who has no link to CFA Institute, puts a false claim in a client brochure. Grace Oyelaran, a charterholder, sees the draft, knows the claim is false and signs it off. Arturo has not broken the Standards because they do not apply to him. Grace has. She knowingly took part.' },
      { h3: 'What this means for firms' },
      { p: 'A firm as a whole is not covered merely because it employs charterholders. But the Standards shape firms in three ways.' },
      { list: [
        '**Through its staff.** If a firm’s own policy asks a charterholder to do something the Standards forbid, the charterholder must follow the Standards. A sensible firm writes policies that never create that clash.',
        '**By adoption.** CFA Institute encourages firms to adopt the Code and Standards as their own. A firm that does must really have matching policies in place, and it must not suggest that CFA Institute has checked or endorsed it.',
        '**By a separate code for firms.** Asset management firms can adopt the Asset Manager Code, which is written for a firm’s duties to its clients. It is voluntary and is taught at Level III.'
      ] },
      { p: 'Senior people carry extra weight here. A charterholder who supervises others must make reasonable efforts to prevent and detect breaches by them, **whether or not those people are members or candidates themselves**. This is Standard IV(C), and it is the main way that the Standards reach staff who are not bound directly.' },
      { key: 'The Code and Standards bind individual members and candidates everywhere they work; a firm is bound only if it chooses to adopt them, but its policies can never excuse a member’s breach.' }
    ] },

    { id: 'six-components', h: 'The Code of Ethics: six commitments', los: [1], blocks: [
      { p: 'The **Code of Ethics** is short. It is a set of six broad promises about what kind of professional you will be. It does not tell you what to do with a gift from a broker or a tip from a cousin. It tells you what you are aiming for, and the Standards then turn those aims into rules.' },
      { p: 'We take the six one at a time. To make each one concrete we follow the staff of one invented firm, **Fernhill Asset Management**, a mid-sized manager of share and bond portfolios.' },
      { h3: '1. Behave well towards everyone you deal with' },
      { p: 'The first commitment is about your conduct as a person: be honest, be able, take care, show respect. What stands out is how wide it reaches. It covers clients and possible clients, but also the public, your employer, the people who work for you, your colleagues, and others in the markets.' },
      { eg: 'Leela Brandt, a Fernhill bond analyst, finds that a rival manager’s published table has a slip that flatters Fernhill. She emails the rival so that it can be corrected. The rival is no client of hers and she gains nothing. The commitment covers the way she treats other market participants as well.' },
      { h3: '2. Put the profession and your clients ahead of yourself' },
      { p: 'The second commitment sets an order of priority. When your own interest pulls one way and a client’s interest or the good name of the profession pulls the other, yours gives way. Your own pay, bonus, trades and career come last.' },
      { eg: 'Marek Dvorsky manages Fernhill’s small-company fund. The fund has grown so large that new money will be hard to invest well. His bonus rises with fund size. He recommends closing the fund to new investors. That is the second commitment at work: his pay loses, his existing clients gain.' },
      { h3: '3. Use care and make up your own mind' },
      { p: 'The third commitment covers the central work of the job: analysing investments, recommending them, acting on them and doing the rest of your professional duties. Two things are asked. Take the care that a sensible professional would take. And reach a view that is truly your own, not one bent by a bank, a company’s management, a big client or your boss.' },
      { eg: 'Priya Venkat covers a retailer whose finance director invites her to dinner and hints that a “sell” rating will end her access to management. She checks her model again, finds nothing wrong, and publishes the “sell”. Care is the check. Independence is the publishing.' },
      { h3: '4. Behave in a way that brings credit, and help others to do so' },
      { p: 'The fourth commitment has two halves. The first is your own professional and ethical practice. The second is easy to forget: you encourage others to do the same. Good behaviour is not a private matter. You are expected to set a tone that makes it easier for the people around you.' },
      { eg: 'Tomás Eriksen, a junior portfolio manager, sees that new joiners do not know how to record gifts. He asks the head of compliance to run a half-hour session each quarter and offers to help. Nobody required it of him.' },
      { h3: '5. Protect the markets, for the good of society' },
      { p: 'The fifth commitment looks beyond clients to the system. Fair, honest, working capital markets move savings to where they are useful. You promise to support their integrity and their long-term health, and the reason given is the benefit to society as a whole, not to the industry.' },
      { eg: 'A Fernhill trader could nudge a thinly traded share up at the close on the last day of the quarter, and Fernhill’s own clients would see a better valuation. No client would complain. It is still wrong, because everyone who relies on that closing price has been misled.' },
      { h3: '6. Keep getting better, and help others to' },
      { p: 'The sixth commitment is about competence over time. Passing exams once is not the end. You keep your knowledge current and try to raise it. Again there is an outward half: you help other investment professionals keep and improve their competence too.' },
      { eg: 'Fernhill starts buying securitised loans. Leela, whose experience is in government bonds, takes a course before she covers them and then writes up her notes for the team. She has met both halves.' },
      { table: { caption: 'The six commitments of the Code, in our words', head: ['No.', 'In one phrase', 'Who benefits most directly', 'Standards that build on it most'], rows: [
        ['1', 'Honest, able, careful, respectful to all', 'Everyone you deal with', 'I, III, IV'],
        ['2', 'Clients and profession before self', 'Clients', 'III, VI'],
        ['3', 'Care and independent judgement', 'Users of your work', 'I(B), V'],
        ['4', 'Bring credit, encourage others', 'The profession', 'I(D), IV(C), VII'],
        ['5', 'Honest, healthy markets', 'Society', 'II'],
        ['6', 'Stay competent, lift others', 'Clients and colleagues', 'I(E)']
      ] } },
      { tip: 'Remember the six by who they face: **people, priorities, judgement, example, markets, skill**. Four of them reach outward: treat everyone well (1), encourage others (4), support markets for society (5) and help others improve (6).' },
      { trap: 'Two halves are often dropped in answer choices: that commitment 4 includes **encouraging others**, and that commitment 6 includes **other professionals’ competence**. A statement that the Code deals only with your own behaviour is wrong.' },
      { key: 'The Code is six broad promises: treat everyone well, put clients and the profession first, use care and independent judgement, set and encourage an example, protect markets, and keep competence growing.' }
    ] },

    { id: 'how-they-fit', h: 'How the Code, the Standards and the guidance fit together', los: [1], blocks: [
      { p: 'Three layers sit on top of one another, and each one is more detailed than the last.' },
      { fig: { type: 'flow', title: 'From broad promise to daily practice', steps: [
        ['Code of Ethics', 'Six broad commitments: what kind of professional to be'],
        ['Standards of Professional Conduct', 'Seven Standards with 23 sub-standards: what you must and must not do'],
        ['Guidance in the Handbook', 'Explanations, ways to comply and short cases: how it works in practice']
      ] } },
      { list: [
        '**The Code** states values. It is the “why”.',
        '**The Standards** state duties. They are the “what”, and they are written so that conduct can be measured against them.',
        '**The guidance**, published in the Standards of Practice Handbook, is the “how”. It explains each Standard, suggests steps that prevent breaches and gives examples. Its suggestions are good practice, not extra rules.'
      ] },
      { p: 'You are bound by both the Code and the Standards. In practice, though, exam questions and disciplinary cases almost always name a **Standard**, because a Standard is specific enough to say yes or no. The Code helps when a situation is new and no Standard seems to speak directly to it: ask which commitment is at stake, and the right Standard usually follows.' },
      { h3: 'Must, versus recommended' },
      { p: 'The difference between a duty and a suggestion decides many questions. Take Standard VI(B), on personal trading. The duty is that your trades must not disadvantage clients. The guidance then recommends tools such as pre-clearance of staff trades and blackout periods. A firm with no blackout period has not, for that reason alone, broken the Standard. A manager who trades ahead of a client has, whatever policies the firm has.' },
      { trap: 'When a question asks what a member is **required** to do, a sensible-sounding procedure from the guidance is often the wrong choice. When it asks what a member **should recommend** to the firm, that same procedure is often the right one. Read the verb.' },
      { h3: 'What changed in January 2024' },
      { p: 'The Code and Standards are reviewed from time to time. The current version took effect on 1 January 2024. Older notes and question banks may miss these three changes.' },
      { table: { caption: 'The changes that took effect in January 2024', head: ['Standard', 'Before', 'Now'], rows: [
        ['I(E) Competence', 'No separate sub-standard; competence was only in the Code', 'A new duty to have and keep the competence your role needs'],
        ['V(B) Communication', 'Explain the investment process, its risks and changes to it', 'Also tell clients what service you provide and what it will cost them'],
        ['VI(A) Conflicts', 'Named for disclosure alone', 'Reworded as avoiding conflicts or disclosing them']
      ] } },
      { tip: 'Counting check for the current version: `5 + 2 + 5 + 3 + 3 + 3 + 2 = 23` sub-standards for Standards I to VII in order. If your notes give Standard I only four parts, they are out of date.' },
      { key: 'The Code gives values, the Standards give duties you can be judged on, and the Handbook gives guidance; only the first two bind you, and the version in force dates from January 2024.' }
    ] },

    { id: 'map', h: 'The seven Standards on one page', los: [2], blocks: [
      { p: 'Seven Standards sound like a lot to hold. They are easier if you see that each one answers the question “**who or what is being protected here?**”' },
      { fig: { type: 'flow', title: 'The seven Standards by what they protect', steps: [
        ['I. Professionalism', 'You as a professional'],
        ['II. Integrity of Capital Markets', 'Everyone who relies on market prices'],
        ['III. Duties to Clients', 'The people whose money it is'],
        ['IV. Duties to Employers', 'The firm you work for'],
        ['V. Investment Analysis, Recommendations, and Actions', 'The quality of the work itself'],
        ['VI. Conflicts of Interest', 'Decisions pulled two ways'],
        ['VII. Responsibilities as a Member or Candidate', 'The programmes and the designation']
      ] } },
      { p: 'The table below is the map to learn. For each sub-standard it gives the question to ask of the facts and a typical breach. If you can hear these 23 questions while you read a vignette, you will spot most of what the writer has planted.' },
      { table: { caption: 'All 23 sub-standards and the question each one asks', head: ['Sub-standard', 'The question it asks', 'A typical breach'], rows: [
        ['I(A) Knowledge of the Law', 'Did they know and follow the strictest rule that applies, and step away from others’ breaches?', 'Staying on a deal they know is illegal'],
        ['I(B) Independence and Objectivity', 'Could a gift, favour or pressure have bent their judgement?', 'Taking a paid holiday from a company they cover'],
        ['I(C) Misrepresentation', 'Is anything said, or left out, that gives a false picture?', 'Using another’s work without credit'],
        ['I(D) Misconduct', 'Does dishonest or shameful conduct reflect on them as a professional?', 'Faking expense claims'],
        ['I(E) Competence', 'Do they have, and keep up, the skill the role needs?', 'Running an options book with no training in options'],
        ['II(A) Material Nonpublic Information', 'Would this fact move the price, and is it public yet?', 'Buying on a leaked takeover'],
        ['II(B) Market Manipulation', 'Was the aim to mislead others about price or volume?', 'Trading back and forth to fake interest'],
        ['III(A) Loyalty, Prudence, and Care', 'Was the client’s interest first, and was care taken?', 'Using client commission to pay office rent'],
        ['III(B) Fair Dealing', 'Did all clients get a fair chance?', 'Phoning favoured clients before others hear'],
        ['III(C) Suitability', 'Does it fit this client’s needs, or this fund’s mandate?', 'Selling a risky note to a cautious retiree'],
        ['III(D) Performance Presentation', 'Is the record fair, accurate and complete?', 'Dropping closed accounts from the figures'],
        ['III(E) Preservation of Confidentiality', 'Was client information kept private, unless an exception applies?', 'Naming a client’s holdings at a dinner'],
        ['IV(A) Loyalty', 'Was the employer harmed or its property taken?', 'Copying the client list before leaving'],
        ['IV(B) Additional Compensation Arrangements', 'Was outside pay that could cause a conflict agreed in writing?', 'A client’s secret bonus for good returns'],
        ['IV(C) Responsibilities of Supervisors', 'Did they take reasonable steps to prevent and detect breaches?', 'Accepting a promise and not following up'],
        ['V(A) Diligence and Reasonable Basis', 'Was there real work and real evidence behind the view?', 'Passing on a tip as a recommendation'],
        ['V(B) Communication with Clients and Prospective Clients', 'Do clients know the service, its cost, the process, the risks, and what is fact or opinion?', 'Stating a forecast as a certainty'],
        ['V(C) Record Retention', 'Are there records to support the work?', 'Deleting the model behind a report'],
        ['VI(A) Avoid or Disclose Conflicts', 'Was the conflict avoided, or disclosed clearly and prominently?', 'Hiding a holding in the fund recommended'],
        ['VI(B) Priority of Transactions', 'Did clients and employer trade before the individual?', 'Buying for yourself ahead of a client order'],
        ['VI(C) Referral Fees', 'Were paid referrals disclosed?', 'Silence about a fee for sending a client on'],
        ['VII(A) Conduct as Participants in CFA Institute Programs', 'Was the integrity of the programme or exam protected?', 'Sharing exam questions online'],
        ['VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program', 'Is the designation or candidacy described accurately?', 'Claiming the charter promises better returns']
      ] } },
      { tip: 'Learn the seven by a journey: **me** (I), **the market** (II), **my client** (III), **my employer** (IV), **my work** (V), **my conflicts** (VI), **my institute** (VII).' },
      { key: 'Each Standard protects someone or something; learn the 23 sub-standards as 23 questions to ask of the facts.' }
    ] },

    { id: 'standards-1-2', h: 'Standards I and II: you and the market', los: [2], blocks: [
      { p: 'The next three sections put the map into prose, a short account of each Standard. They are deliberately brief: the next seven chapters take one Standard each, in order, with the exceptions, the hard cases and the ways to prevent breaches.' },
      { h3: 'Standard I: Professionalism' },
      { p: 'Standard I sets the personal qualities on which the rest depend: know the rules, think for yourself, tell the truth, behave honestly and be good at the job.' },
      { list: [
        '**I(A) Knowledge of the Law.** Understand and follow the laws, regulations and professional rules that apply to your work, including the Standards. Where they differ, follow the stricter. If you learn that others are breaking them, do not help: step away, and use your firm’s channels to stop it.',
        '**I(B) Independence and Objectivity.** Keep your judgement your own. Neither offer nor take anything that a reasonable outsider would expect to sway it. A modest lunch at a site visit is fine; a week at a resort paid for by the company you rate is not.',
        '**I(C) Misrepresentation.** Do not knowingly give a false picture in anything to do with your professional work. This covers false statements, omissions that mislead, promises of certain returns on risky assets, and passing off other people’s work as yours.',
        '**I(D) Misconduct.** Avoid dishonesty, fraud and deceit at work, and any act that damages your professional reputation, integrity or competence. It is about conduct that bears on your fitness to be trusted, not about every private failing.',
        '**I(E) Competence.** Have the knowledge and skill that your responsibilities call for, and keep them up. You need not know everything; you must not take on, unprepared and unsupported, work that you cannot do properly.'
      ] },
      { eg: 'For I(E): Marek is asked to take over Fernhill’s currency hedging next month. He has never run hedges. He does not have to refuse. He can train, ask for an experienced second pair of eyes and say plainly what he can and cannot yet do. Saying nothing and hoping would be the breach.' },
      { trap: 'Do not mix up I(D) with I(E). Being out of your depth is a question of competence. Being dishonest is misconduct. And a forecast that turns out wrong is neither, if honest and careful work stood behind it.' },
      { h3: 'Standard II: Integrity of Capital Markets' },
      { p: 'Standard II protects people you will never meet. Prices are useful only if they rest on public information and real supply and demand. Two kinds of conduct damage that.' },
      { list: [
        '**II(A) Material Nonpublic Information.** If you hold information that would probably matter to a reasonable investor or move the price, and it has not been released to the market at large, do not trade on it and do not cause anyone else to. How you got it does not matter: an accident counts the same as a leak.',
        '**II(B) Market Manipulation.** Do not try to mislead others by distorting a price or faking trading volume. False rumours and sham trades both count. Intent is what separates this from ordinary large trades that happen to move a price.'
      ] },
      { def: ['Mosaic theory', 'The idea that an analyst may combine public information with small nonpublic pieces that are not material on their own, and act on the conclusion, even if that conclusion would itself be material had the company announced it.'] },
      { p: 'The usual defence in a II(A) story is the mosaic. It works only when no single nonpublic piece was material. One leaked earnings figure among ten public facts spoils the whole mosaic.' },
      { key: 'Standard I asks whether you are lawful, independent, truthful, honest and competent; Standard II asks whether you traded on inside information or tried to mislead the market.' }
    ] },

    { id: 'standards-3-4', h: 'Standards III and IV: your client and your employer', los: [2], blocks: [
      { h3: 'Standard III: Duties to Clients' },
      { p: 'Standard III is the heart of the set. It has five parts because there are five common ways to let a client down: neglect them, favour someone else, sell them the wrong thing, flatter your record, or give away their secrets.' },
      { list: [
        '**III(A) Loyalty, Prudence, and Care.** Act for the client’s benefit, with the care a prudent professional would use. The client’s interest ranks above your employer’s and your own. The client is whoever truly benefits from the money: for a pension plan, that means its members, not the executives who hired you.',
        '**III(B) Fair Dealing.** Treat clients fairly when you give advice, change it or trade for them. Fair does not mean identical. Different levels of service are allowed if they are disclosed and do not put anyone at a disadvantage: a weekly call for premium clients is fine, an early warning of a rating change is not.',
        '**III(C) Suitability.** In an advisory relationship, learn the client’s circumstances, experience, aims and limits first, and review them regularly. Judge each investment as part of the whole portfolio. If you run a fund to a stated mandate, you keep to that mandate instead.',
        '**III(D) Performance Presentation.** When you show results, make them fair, accurate and complete. No cherry-picking of accounts or dates that would mislead.',
        '**III(E) Preservation of Confidentiality.** Keep private what you learn about current, former and possible clients. There are three exceptions: the information concerns illegal activity by the client, the law requires you to disclose it, or the client agrees.'
      ] },
      { trap: 'In III(C) the test changes with the job. A private client adviser asks “is this right for **this person**?” A manager of a pooled fund asks “does this fit **the fund’s stated mandate**?” The fund manager is not expected to know each investor’s circumstances.' },
      { h3: 'Standard IV: Duties to Employers' },
      { p: 'Your employer pays you, trusts you with its clients and relies on your reputation. Standard IV sets what you owe in return, and what you owe if you are the one in charge.' },
      { list: [
        '**IV(A) Loyalty.** In matters of employment, act for your employer’s benefit. Do not take its confidential information, deprive it of your skills while it employs you, or otherwise harm it. You may prepare to leave and compete, but not actually compete while you are still there, or carry off its property.',
        '**IV(B) Additional Compensation Arrangements.** Do not accept gifts, pay or other benefits that compete with your employer’s interest, or might reasonably create a conflict with it, unless everyone involved has agreed in writing first.',
        '**IV(C) Responsibilities of Supervisors.** If you have authority over others, make reasonable efforts to see that they follow the law and the Standards. That means having real procedures, training people, checking, and acting on warning signs.'
      ] },
      { p: 'Loyalty to an employer has a limit. It ranks below the integrity of the markets and the interests of clients. If your employer asks you to deceive clients, refusing is not disloyal.' },
      { fig: { type: 'flow', title: 'Whose interest comes first when they clash', steps: [
        ['1. Market integrity', 'Never traded away for a client, a firm or yourself'],
        ['2. The client', 'Ahead of the firm and ahead of you'],
        ['3. The employer', 'Ahead of you'],
        ['4. You', 'Last']
      ] } },
      { eg: 'A client begs Leela to act on a leaked merger. The client would gain, and she owes that client loyalty. Market integrity still comes first, so she cannot. Loyalty to a client never stretches to breaking Standard II.' },
      { trap: 'IV(B) and I(B) can both involve a gift. In I(B) the worry is that the gift bends your **judgement**. In IV(B) it is that outside pay sets up a clash with your **employer**. A reward from a client for good results is the classic IV(B) case: tell your employer and get written consent.' },
      { key: 'Standard III makes you loyal, fair, suitable, truthful about results and discreet towards clients; Standard IV makes you loyal to your employer, open about outside pay and responsible for those you supervise.' }
    ] },

    { id: 'standards-5-7', h: 'Standards V, VI and VII: your work, your conflicts, your designation', los: [2], blocks: [
      { h3: 'Standard V: Investment Analysis, Recommendations, and Actions' },
      { p: 'Standard V is about the job itself. Do the work before you speak, explain it so that a client can judge it, and keep the evidence.' },
      { list: [
        '**V(A) Diligence and Reasonable Basis.** Be thorough and independent, and have a sound basis, backed by suitable research, for every analysis, recommendation or trade. Relying on others’ research is allowed if you have good reason to think it is sound.',
        '**V(B) Communication with Clients and Prospective Clients.** Tell clients what service you give and what it will cost them. Explain how you choose investments, say so promptly if that changes, set out the main limits and risks, cover the factors that matter most, and keep fact apart from opinion.',
        '**V(C) Record Retention.** Build and keep records that support your analyses, recommendations, actions and dealings with clients. They normally belong to the firm, not to you.'
      ] },
      { p: 'Record keeping has a number worth knowing. Where the law sets a period, follow the law. Where nothing sets one, the guidance recommends keeping records for at least **seven years**. This is a recommendation for when there is no other rule, so it does not lengthen or shorten a legal period.' },
      { eg: 'Priya writes: “Sales grew 12% last year and will grow 15% next year.” The first half is a fact. The second is her opinion dressed as one. “We expect 15%, based on the new stores” repairs it.' },
      { trap: 'A poor outcome does not prove a poor basis, and a good outcome does not excuse one. If an analyst buys on a hunch and doubles the client’s money, V(A) is still broken. Judge the work at the time of the decision.' },
      { h3: 'Standard VI: Conflicts of Interest' },
      { p: 'A **conflict of interest** exists when something could reasonably be expected to pull your judgement away from the person you serve. A conflict is not itself a breach. Many are unavoidable. The breach lies in how it is handled.' },
      { list: [
        '**VI(A) Avoid or Disclose Conflicts.** Either stay out of the conflict or disclose it fully and fairly to clients, prospects and your employer. Disclosure must be easy to see, in plain language, and say enough for the reader to judge how much it matters.',
        '**VI(B) Priority of Transactions.** Trades for clients and for your employer come before trades from which you gain personally. That includes accounts in which you have a stake through family.',
        '**VI(C) Referral Fees.** Tell your employer, clients and prospects about any payment or benefit you receive, or pay, for recommending a product or service. Then they can judge both the advice and its true cost.'
      ] },
      { eg: 'Marek’s wife is finance director of a company his fund might buy. A line on page 38 saying that “staff may from time to time have interests in securities mentioned” is technically a disclosure and practically useless. A clear sentence at the front, naming the relationship, does the job. Passing the decision to a colleague removes the problem.' },
      { trap: 'Disclosure cures a conflict; it does not cure everything. You cannot disclose your way out of trading on inside information, front-running a client or selling something unsuitable.' },
      { h3: 'Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate' },
      { p: 'Standard VII protects the value of the programmes and the letters after your name.' },
      { list: [
        '**VII(A) Conduct as Participants in CFA Institute Programs.** Do nothing that harms the reputation of CFA Institute or the designation, or the fairness and security of its exams. Cheating and sharing exam content are breaches. Saying honestly that you found the exam hard, or disagreeing with a CFA Institute policy, is not.',
        '**VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program.** Describe your membership, charter or candidacy accurately and without exaggeration. You may say that you passed Level I. You may not imply a partial designation, or that the charter makes your returns better than other people’s.'
      ] },
      { eg: '“Tomás is a Level II candidate in the CFA Program” is fine if he is registered for it. “Tomás Eriksen, CFA (Level II)” is not, because there is no such designation.' },
      { key: 'Standard V asks for sound, well explained and recorded work; VI asks you to avoid or clearly disclose divided loyalties and to trade last; VII asks you to protect the exams and describe your status truthfully.' }
    ] },

    { id: 'law-and-code', h: 'When the law and the Code differ', los: [1, 2], blocks: [
      { p: 'You will often be under more than one set of rules: the law where you live, the law where you work or where the client is, your firm’s policies, and the Code and Standards. Usually they agree. When they do not, one idea settles it: **follow the stricter one**.' },
      { def: ['The stricter rule', 'The one that asks more of you or allows less. If a law allows a gift and a Standard forbids it, the Standard is the stricter.'] },
      { eg: 'If one sign says 50 and another says 30, driving at 30 breaks neither. Following the stricter rule nearly always satisfies the looser one as well.' },
      { table: { caption: 'Which rule governs?', head: ['Situation', 'What you follow', 'Why'], rows: [
        ['The law is stricter than the Standards', 'The law', 'The Standards themselves require you to obey the law'],
        ['The Standards are stricter than the law', 'The Standards', 'The law sets a floor; you have promised more'],
        ['There is no law on the point', 'The Standards', 'No rule is not permission'],
        ['Two countries’ laws both apply to you', 'The stricter law, then compare it with the Standards', 'You must satisfy every rule that applies'],
        ['Your firm’s policy is looser than the Standards', 'The Standards', 'An employer cannot waive your duty'],
        ['Your firm’s policy is stricter than both', 'Usually the policy', 'You owe your employer that loyalty, as long as it breaks no law or Standard']
      ] } },
      { worked: { title: 'Worked example: one trip, four sets of rules', setup: 'Ingrid Falk is a charterholder living in Norrland and advising clients in Port Sable (both invented). A listed company whose shares she rates invites her on a trip. Norrland law lets analysts accept travel if it is reported within a month. Port Sable has no rule. Her firm’s policy allows travel worth up to $1,000. The company offers flights and five nights at a luxury resort, with one two-hour meeting.',
        steps: [
          'List the rules that apply: Norrland law (report it), Port Sable (nothing), firm policy (up to $1,000), and Standard I(B)',
          'Ask what each allows. The law and the policy might let her accept some or all of it',
          'Ask what I(B) says: would a reasonable outsider think that a resort stay from a company she rates could sway her? Yes',
          'Find the strictest: I(B). Neither the law’s permission nor the policy’s limit loosens it',
          'Act: decline the resort. If the meeting is useful, attend it with her own firm paying ordinary travel costs'
        ],
        answer: 'She follows I(B), because it is the strictest rule in the set. Reporting the trip would satisfy the law and still leave her in breach.' } },
      { h3: 'When someone else is in breach' },
      { p: 'I(A) also covers what you do when a colleague or client acts illegally or unethically. You must not knowingly take part or help. Normally you raise it with your supervisor or compliance. If that fails, you **dissociate**: take your name off the work, refuse the task, ask to be moved and, at the extreme, resign.' },
      { p: 'The Standards do not, in general, require you to report a breach to the authorities. Some laws do, and then the law, as the stricter rule, governs. Because reporting may itself collide with confidentiality, the sensible step is to take advice from compliance or a lawyer first.' },
      { trap: 'Two wrong answers appear again and again: “do nothing, because it is not your own violation” and “you must go straight to the regulator”. The usual right answer lies between them.' },
      { key: 'Where rules differ, follow the strictest that applies; and when others break the rules, do not take part, raise it inside the firm and step away if it continues.' }
    ] },

    { id: 'pcp', h: 'The Professional Conduct Program: who runs it and how cases start', los: [3], blocks: [
      { p: 'A code that nobody enforces is only a poster on a wall. The **Professional Conduct Program (PCP)** is how CFA Institute enforces the Code and Standards. It is a review by the profession of its own people, not a court and not a government regulator.' },
      { h3: 'Who does what' },
      { table: { caption: 'The parts of the Professional Conduct Program', head: ['Body', 'Who they are', 'Role'], rows: [
        ['Board of Governors', 'The governing board of CFA Institute', 'Has overall responsibility for the programme'],
        ['Professional Conduct staff', 'Employees of CFA Institute', 'Receive information, investigate, and propose an outcome'],
        ['Disciplinary Review Committee (DRC)', 'Volunteer CFA Institute members', 'Sit on panels that review proposed sanctions and decide disputed cases']
      ] } },
      { p: 'Two documents set the rules of the game: the CFA Institute **Bylaws** and the **Rules of Procedure**. They say how information is gathered, how a decision is reached and what the person under review may do. Conduct in the profession and conduct in an exam are handled under separate sets of procedures.' },
      { p: 'The split between staff and committee is there on purpose. The people who investigate are not the people who decide a disputed case. Those who decide are volunteers from the same profession, who understand what the work is like. This is what **peer review** means.' },
      { eg: 'It is similar to a football league. League officials collect the match reports and propose a penalty. If the player disputes it, a panel of experienced people from the game hears both sides. The league can ban a player from its matches. It cannot send anyone to prison.' },
      { h3: 'How an inquiry starts' },
      { p: 'Staff may look into any matter that appears to involve a breach by a person who is covered. Information reaches them by several routes.' },
      { list: [
        '**Self-disclosure.** Members complete a **Professional Conduct Statement** each year. It asks about matters such as litigation, criminal charges, regulatory investigations and written complaints about their professional conduct.',
        '**Complaints.** A client, colleague, employer or member of the public can write in.',
        '**Public sources.** Staff see news reports, court records and regulators’ announcements.',
        '**Exam supervisors.** Reports come from test centres about possible breaches of exam rules.',
        '**Monitoring.** CFA Institute analyses exam results for odd patterns and watches websites and social media for leaked exam content and misuse of the designation.'
      ] },
      { trap: 'An inquiry does not need a complaint from a victim, and it does not need a finding of guilt by a court or regulator. It can begin from a newspaper story. Equally, the opening of an inquiry proves nothing: it is a question, not a verdict.' },
      { key: 'Professional Conduct staff investigate, volunteer members on the Disciplinary Review Committee decide disputed cases, the Board oversees both, and an inquiry can start from self-disclosure, complaints, public sources, exam reports or monitoring.' }
    ] },

    { id: 'inquiry', h: 'What happens in an inquiry', los: [3], blocks: [
      { p: 'The path below describes a case about professional conduct in general terms. The Rules of Procedure set the exact steps and time limits and are updated now and then, so for the exam learn the order and the logic rather than numbers of days.' },
      { fig: { type: 'flow', title: 'The path of a professional conduct case', steps: [
        ['1. Information arrives', 'From any of the five routes'],
        ['2. Staff investigate', 'Written notice, explanation, documents, interviews'],
        ['3. Staff decide what to do', 'Close it, caution, or charge with a proposed sanction'],
        ['4. The person answers', 'Accept or reject'],
        ['5. A DRC panel acts', 'Reviews an accepted sanction, or hears a rejected one'],
        ['6. Outcome', 'No sanction, or a sanction; appeal in serious cases']
      ] } },
      { h3: 'The investigation' },
      { p: 'Staff tell the person in writing that an investigation is open. They may ask for a written explanation, interview the person, the complainant and others, and collect documents from employers, regulators and public records. The test applied is whether it is **more likely than not** that a breach happened. That is a lower bar than “beyond reasonable doubt” in a criminal court.' },
      { h3: 'What staff can decide' },
      { list: [
        '**Close the matter with no sanction.** The evidence does not show a breach, or none that calls for discipline. It may be reopened if new evidence appears.',
        '**Send a cautionary letter.** The conduct does not call for discipline, but the person is warned to take more care.',
        '**Go on to discipline.** Staff set out in writing what they found, which Standards were broken and what sanction they propose.'
      ] },
      { h3: 'Accept or reject' },
      { p: 'The person then has a set period to accept or reject the charges and the proposed sanction. **If they accept**, the case is settled, although a DRC panel still checks any sanction that is more serious than a private one. **If they reject**, the case goes to a hearing before a panel of DRC members, who look at the evidence, hear both sides and decide whether there was a breach and what sanction fits.' },
      { trap: 'Silence is not a way out. A person who does not respond in time is treated as accepting the proposed outcome, and failing to cooperate is itself a ground for discipline.' },
      { p: 'Staff do not have the last word in a disputed case, and the panel is not bound by the sanction that staff proposed. For the most serious sanctions, such as suspension or revocation, the person can also ask for an appeal to a separate panel.' },
      { h3: 'The fast track: summary suspension' },
      { p: 'When serious facts are already established, CFA Institute can suspend a person first and review afterwards. This is a **summary suspension**.' },
      { p: 'Typical triggers are a conviction for, or guilty plea to, a serious crime; a long or permanent bar from the industry imposed by a regulator; refusal to cooperate with an investigation; or using the designation after membership has lapsed. The person can ask for a review. If they do not, it becomes a revocation, or a bar from the exam programme.' },
      { worked: { title: 'Worked example: following one case along the path', setup: 'Dieter Kohn, a charterholder at a rival of Fernhill, is accused by a former client of putting a high-fee fund in her account without telling her that he was paid for each sale. No regulator is involved.',
        steps: [
          'Start: the client’s written complaint reaches Professional Conduct staff. That alone is enough to look into it',
          'Investigation: staff notify Dieter and ask for a written explanation, the account file and the payment agreement. He must cooperate',
          'Finding: the file shows the payments and no disclosure. Staff think it more likely than not that he broke VI(A), on conflicts, and VI(C), on referral fees',
          'Proposal: staff send written charges with a proposed sanction, say a public censure',
          'Answer: Dieter rejects it. He says that he told the client by telephone',
          'Hearing: a panel of DRC members reads the file, hears Dieter and staff, and weighs an unrecorded call against a file with no trace of one',
          'Outcome: the panel finds a breach and decides the sanction. It may agree with staff or settle on something different'
        ],
        answer: 'The case ran from complaint to peer decision without a court, a regulator or a proven financial loss. It also shows the value of V(C): a record of the call would have been his best defence.' } },
      { h3: 'Exam matters' },
      { p: 'Suspected cheating, use of banned items or sharing of exam content is handled under its own procedures. Results can be voided, and a candidate can be suspended or barred from the programme. The breach is of Standard VII(A) as well as of the exam rules.' },
      { key: 'Information, investigation, staff decision, answer, panel, outcome: staff propose, the person accepts or rejects, and peers on a DRC panel settle a disputed case on the balance of probability.' }
    ] },

    { id: 'sanctions-rights', h: 'Sanctions, rights and duties', los: [3], blocks: [
      { p: 'CFA Institute can only take away what it can give: its membership, its designation, a place in its programmes and its good opinion. It does not fine people, order them to repay clients or imprison them. Courts and regulators do that, and a person may face both kinds of proceedings over the same conduct.' },
      { table: { caption: 'Possible sanctions, from lightest to heaviest', head: ['Sanction', 'What it means', 'Public?'], rows: [
        ['Private reprimand', 'A written rebuke on the person’s record', 'No'],
        ['Public censure', 'A written rebuke published with the person’s name', 'Yes'],
        ['Suspension', 'For a time: no membership, no use of the CFA designation, or no place in the exam programme', 'Yes, for conduct in the profession'],
        ['Revocation', 'Indefinite loss of membership and of the right to use the designation', 'Yes'],
        ['Prohibition (candidates)', 'Indefinite bar from the exam programme', 'Yes, for conduct in the profession']
      ] } },
      { p: 'Conditions may be attached, such as taking an ethics course or showing that a fine imposed by a regulator has been paid. A person whose membership is revoked can ask to return only after some years, and it is not automatic.' },
      { p: 'Publication is itself a large part of the penalty. An employer or client who looks up the name will find it. It also protects the public, which is the main purpose of the whole programme.' },
      { trap: 'Watch for sanctions that CFA Institute has no power to impose. An answer that says it may **fine** a member, **order repayment** to a client or **ban** them from working in the industry is wrong.' },
      { h3: 'Rights of the person under review' },
      { list: [
        '**To be told.** Written notice of the investigation, and later of the findings and the proposed sanction.',
        '**To answer.** A chance to explain, and to accept or reject what is proposed.',
        '**To a hearing** before a panel of peers if they reject it.',
        '**To help and evidence.** They may use a lawyer, at their own cost, submit documents, call witnesses and question those against them.',
        '**To an impartial panel.** A panel member with a conflict must step aside, and the person can object to a member.',
        '**To confidentiality.** Investigations are generally kept private, unless a public sanction follows, the law requires disclosure or another stated exception applies.',
        '**To appeal** the most serious sanctions.'
      ] },
      { h3: 'Duties of members and candidates' },
      { list: [
        '**Cooperate.** Reply on time, truthfully and in full, and hand over the documents requested.',
        '**Disclose.** Fill in the annual Professional Conduct Statement completely and honestly, even when the matter is embarrassing or you think you did nothing wrong.',
        '**Stay reachable.** Keep your contact details up to date.',
        '**Respect the outcome.** Someone who is suspended must stop using the designation at once.'
      ] },
      { eg: 'A client sues Marek over a losing investment. The claim looks baseless and his lawyer expects to win. He still discloses it on his annual statement. Being sued is not a breach. Hiding it could be one, and a far more serious one than the complaint itself.' },
      { p: 'Resigning does not end the matter. If a person gives up membership while under investigation, that fact can be recorded and published. Nor does a duty to confidential clients block the programme: under III(E), members may pass client information to a PCP investigation where the law allows it, and are encouraged to do so.' },
      { key: 'Sanctions run from a private reprimand to losing the charter, never fines or prison; in return for a fair process with notice, a hearing and appeal, you owe honesty, disclosure and cooperation.' }
    ] },

    { id: 'framework', h: 'A framework for ethical decisions', los: [4], blocks: [
      { p: 'Most people who end up in front of a disciplinary panel did not set out to do wrong. They were in a hurry, they trusted a boss, or they never noticed that there was a choice to be made. A **decision-making framework** slows you down enough to notice. It is a checklist for judgement, as a pilot’s checklist is for flying.' },
      { p: 'The framework used in the CFA curriculum has four phases. We met it at Level I. Here we need to be able to run it on a real case.' },
      { fig: { type: 'flow', title: 'The four phases of an ethical decision', steps: [
        ['Identify', 'Facts, people, duties, principles, conflicts'],
        ['Consider', 'Pressures, guidance, alternatives'],
        ['Decide and act', 'Choose, then carry it out'],
        ['Reflect', 'What happened, and what to learn']
      ] } },
      { h3: 'Phase 1: Identify' },
      { list: [
        '**Facts.** What do you know, what are you assuming, and what would you like to know?',
        '**Stakeholders and duties.** Who is affected, and what do you owe each? Think of clients, employer, colleagues, the market, the profession, your family.',
        '**Principles.** Which commitments of the Code and which Standards are in play?',
        '**Conflicts of interest.** Where does someone, including you, gain from one answer?'
      ] },
      { h3: 'Phase 2: Consider' },
      { list: [
        '**Situational influences.** What around you is pushing? A deadline, a senior voice, a bonus, loyalty to the team. These are strong and we tend to underrate them.',
        '**Guidance.** Who or what can help: the Standards, firm policy, compliance, a mentor, a lawyer?',
        '**Alternatives.** List more than two. “Do it” and “refuse” are rarely the only choices.'
      ] },
      { def: ['Situational influence', 'Something outside you, such as money, authority, time pressure or the wish to fit in, that shapes your behaviour, often without your noticing it.'] },
      { p: 'Why give pressures a step of their own? Because people overrate their own honesty and underrate a late evening, a friendly boss and a client meeting in the morning. Naming the pressure takes away much of its power.' },
      { h3: 'Phase 3: Decide and act' },
      { p: 'Choose the alternative that best meets your duties, then do it. Deciding and acting are two separate steps, and people do get stuck between them. Plan what you will say, to whom and when. Write down what you decided and why.' },
      { h3: 'Phase 4: Reflect' },
      { p: 'Afterwards, ask whether things turned out as you expected, why or why not, and what you would change. This phase is not about blame. It builds the judgement you will use next time, and it often shows that the firm’s process, and not just one person, needs fixing.' },
      { eg: 'Three quick tests help in the Decide phase. Would I be content to see this on tomorrow’s front page? Would I explain it to the client face to face? Would I want my own savings handled this way? They are not in the Standards, but a “no” to any of them is a reason to stop.' },
      { trap: 'The four phases are not a strict one-way street. A new fact found in the Consider phase sends you back to Identify. But **Reflect** always happens after the action, and the exam may test which question belongs in which phase.' },
      { key: 'Identify the facts, duties and conflicts; consider pressures, guidance and alternatives; decide and act; then reflect.' }
    ] },

    { id: 'case', h: 'The framework applied: the missing accounts', los: [4], blocks: [
      { p: 'Now we run the whole framework on one case, slowly. Read the facts once before looking at the analysis.' },
      { p: '**The case.** Tomás Eriksen is a junior portfolio manager at Fernhill and a Level II candidate. On Wednesday evening his manager, Helena Roos, a charterholder who has been generous with her time and backed his promotion, asks him to finish the slides for a pitch on Friday. The prospect is a nurses’ pension fund. Winning it would lift the whole team’s bonus.' },
      { p: 'One slide gives the average annual return of Fernhill’s balanced strategy as 9.1%. Tomás checks and finds that this is the average of the four accounts still open. Two more accounts were run in exactly the same way and closed last year after poor results. They are not mentioned. When he asks, Helena says: “They’re gone, so they’re not relevant. Everybody shows live accounts. Don’t overthink it, and please don’t hold this up.”' },
      { table: { caption: 'Average annual return of the six balanced accounts', head: ['Account', 'Status', 'Return'], rows: [
        ['A', 'Open', '9.4%'], ['B', 'Open', '9.0%'], ['C', 'Open', '8.8%'], ['D', 'Open', '9.2%'], ['E', 'Closed', '3.6%'], ['F', 'Closed', '4.4%']
      ] } },
      { worked: { title: 'Step 1: how big is the gap?', setup: 'Compare the simple average of the four open accounts with that of all six.',
        steps: [
          'Open accounts only: `(9.4 + 9.0 + 8.8 + 9.2) ÷ 4 = 36.4 ÷ 4 = **9.1%**`',
          'Add the two closed accounts: `36.4 + 3.6 + 4.4 = 44.4`',
          'All six: `44.4 ÷ 6 = **7.4%**`',
          'Difference: `9.1 − 7.4 = **1.7**` percentage points a year'
        ],
        answer: 'Leaving out the two failures adds 1.7 points a year to the record. A simple average is only a rough gauge (a proper composite weights accounts by size and links periods over time), but it is enough to show that the omission matters.' } },
      { h3: 'Phase 1: Identify' },
      { list: [
        '**Facts known.** Six accounts were run the same way. Two are left out. Nothing on the slide says so. The slide goes to a prospect on Friday.',
        '**Facts not known.** Does Fernhill have a written policy on closed accounts? Has compliance seen the deck? Have past pitches done the same?',
        '**People and duties.** The pension fund and the nurses behind it are owed a truthful record. Fernhill is owed loyalty, which includes protecting it from a misleading pitch. Helena is owed respect and a fair chance to correct it. The profession is owed credit.',
        '**Principles.** From the Code: honesty, clients before self, care and independent judgement. From the Standards: III(D), on fair and complete performance; I(C), on misrepresentation, which includes misleading omissions; I(A), on not knowingly taking part in a breach; IV(A), on loyalty; and for Helena, IV(C) as a supervisor.',
        '**Conflicts.** Both Tomás and Helena gain a bonus if the pitch succeeds. Tomás also depends on her for his career.'
      ] },
      { h3: 'Phase 2: Consider' },
      { p: '**The pressures.** There are five: authority (she is his manager), gratitude (she has helped him), money (the bonus), time (Friday), and the comfort of “everybody does it”. None of them changes the facts. Written down, each one looks like a reason to be more careful, not less.' },
      { p: '**The guidance.** The firm’s marketing policy, the compliance officer, and the guidance on Standard III(D), which recommends including closed accounts in the history of the strategy they belonged to.' },
      { table: { caption: 'Tomás’s alternatives', head: ['Option', 'What is good about it', 'What is wrong with it'], rows: [
        ['1. Finish the slide as asked', 'Quick; keeps Helena happy', 'He knowingly helps to mislead a prospect'],
        ['2. Say nothing and ask to be taken off the task', 'He does not write the slide', 'The false slide still goes out and he knows it'],
        ['3. Show Helena a corrected slide and explain why', 'Fixes the problem; gives her a fair chance', 'She may refuse or be annoyed'],
        ['4. Take it to compliance', 'Has the power to stop it', 'Heavy as a first step if Helena would have agreed'],
        ['5. Tell the pension fund or a regulator now', 'Protects the prospect directly', 'Skips every internal channel before the harm has happened and risks his duties to his employer']
      ] } },
      { h3: 'Phase 3: Decide and act' },
      { p: 'Tomás chooses option 3, with option 4 ready. On Thursday morning he brings Helena two versions of the slide. The new one shows the full six-account record and says when and why two accounts closed. He is specific and polite: the prospect will ask about closed accounts in any case, and he cannot put his work to a figure that he knows leaves them out.' },
      { list: [
        '**If Helena agrees,** the corrected slide goes to compliance for the usual check. The problem is solved at the lowest level.',
        '**If she refuses,** he tells her that he will ask compliance, and does so the same day, before the pitch.',
        '**If compliance does nothing,** he dissociates: he declines to work on or present the deck, asks for his name to come off it, and records why. If this proves to be how Fernhill works, he should think about leaving. He may also take legal advice about whether any law requires a report.'
      ] },
      { p: 'He keeps a short note of dates, what he found and what he said, in the firm’s system. He does not send the client data home to himself “as proof”, because that would breach his duties on confidentiality and to his employer.' },
      { h3: 'Phase 4: Reflect' },
      { p: 'Helena accepts the new slide, a little coolly. The pension fund asks about the closed accounts, and she can answer. Looking back, Tomás sees two things. He nearly missed the issue because he was asked only to “finish” the slides. And the real gap was that Fernhill had no written rule on closed accounts. He suggests one, along with a compliance check on every pitch. That is the fourth commitment of the Code in action.' },
      { trap: 'Suppose Fernhill had lost the mandate because of the honest slide. The decision would still have been right. Judge an ethical decision by the duties and facts at the time, never by whether it paid off.' },
      { p: 'An exam writer could build a whole set on this story. Tomás is bound, because he is a candidate. His manager’s instruction is no defence. The Standards themselves do not make him go to a regulator. His first step is to raise it inside the firm.' },
      { key: 'Run the four phases in full: the facts showed a 1.7 point gap, the duties pointed to III(D) and I(C), the pressures were named, and the best action was to correct it at the lowest level that would work.' }
    ] },

    { id: 'vignettes', h: 'How Level II tests ethics, and how to read a vignette', los: [4], blocks: [
      { p: 'At Level I, an ethics question is a few lines long and stands alone. At Level II, every question belongs to an **item set**: a story of roughly one to two pages, called a **vignette**, followed by four multiple-choice questions with three options each. The rules are the same as at Level I. What changes is that you must find the facts yourself, among many that do not matter.' },
      { p: 'Ethical and Professional Standards has carried 10% to 15% of the Level II exam. In recent sittings the exam has had 88 questions in 22 item sets over 4 hours 24 minutes. Check the current figures when you register.' },
      { worked: { title: 'Worked example: how much time a set gives you', setup: 'Use 88 questions, 22 item sets and two sessions of 2 hours 12 minutes.',
        steps: [
          'Total minutes: `2 × 132 = 264`',
          'Minutes for each item set: `264 ÷ 22 = **12**`',
          'Minutes for each question, reading included: `264 ÷ 88 = **3**`',
          'Ethics questions at 10% to 15%: `88 × 0.10 = 8.8` up to `88 × 0.15 = 13.2`, so about two or three item sets'
        ],
        answer: 'You have about 12 minutes for an ethics set. Four or five on careful reading and the rest on the questions is a sensible split.' } },
      { h3: 'What the questions look like' },
      { list: [
        '**Did this act violate?** “With respect to the client letter, did Osei most likely violate the Standards?” The options are often “No”, “Yes, because of X” and “Yes, because of Y”. You need the reason as well as the verdict.',
        '**Which Standard?** One act and three Standards. Choose the closest fit to the facts, not one that could be stretched to cover them.',
        '**Which of these acts?** Several people or several actions, only one of which is a breach, or only one of which is not.',
        '**What should they do?** The options are a mix of required steps, recommended steps and overreactions.',
        '**Is the policy adequate?** You are shown a firm’s procedures and asked which one falls short, or what would repair it.'
      ] },
      { h3: 'A method in five steps' },
      { fig: { type: 'flow', title: 'Reading an ethics vignette', steps: [
        ['1. Questions first', 'Read the four stems, not the options'],
        ['2. Who is bound?', 'Mark members and candidates'],
        ['3. Mark acts', 'What was done, said or left out'],
        ['4. Match', 'One Standard for each act, one fact as proof'],
        ['5. Test the options', 'Verdict and reason must both hold']
      ] } },
      { list: [
        '**Questions first.** The stems tell you which people and events matter. Skip the options for now, because two of every three are wrong and may colour what you see.',
        '**Who is bound?** Note each person’s status and role: charterholder, candidate, supervisor, neither.',
        '**Mark acts, not atmosphere.** Underline what someone did, said, wrote or failed to say, with dates and amounts. A charming person can break a rule and a rude one can be innocent.',
        '**Match each act.** Ask the 23 questions. For each act write the Standard and the one fact that proves the case or clears it: “told in writing”, “before the report went out”, “employer agreed”.',
        '**Test each option twice.** Is the verdict right? Is the reason right? An option with the right verdict and the wrong reason is wrong.'
      ] },
      { h3: 'The method at work' },
      { p: 'Here is a short extract in the style of a vignette. Real ones are longer, but the texture is the same.' },
      { p: '“Kofi Osei, CFA, runs private client accounts at Calder Bridge Advisers. On 3 March he bought shares in Linmar for his own account after reading its annual report. On 10 March he decided that Linmar suited several clients. On 11 March he sent each of them a note that said: ‘Linmar will return at least 14% a year. I own it myself.’ All agreed to buy, and he placed their orders the next day.”' },
      { p: '“His assistant Dana Whitlock, who is not a member or candidate, booked the orders for his two largest clients in the morning and for the rest in the afternoon, at a higher price. Osei noticed this and said nothing.”' },
      { table: { caption: 'Working through the extract', head: ['Act', 'Standard to test', 'Deciding fact', 'Verdict'], rows: [
        ['Osei buys on 3 March', 'VI(B)', 'He had not yet formed a view for clients, and the source was public', 'No breach on these facts'],
        ['Osei tells clients that he owns it', 'VI(A)', 'Told in plain words, with the recommendation', 'Properly disclosed'],
        ['“Will return at least 14%”', 'I(C), also V(B)', 'A share’s return cannot be promised; opinion is stated as fact', 'Breach'],
        ['Whitlock favours two clients', 'III(B)', 'She is not bound', 'No breach **by her**'],
        ['Osei stays silent about it', 'III(B), also IV(C)', 'He is responsible for the accounts, supervises her and knew', 'Breach by Osei']
      ] } },
      { p: 'See how the extract is built. One act looks bad and is fine: the personal purchase. One disclosure is good and sits right beside a false promise, so it is tempting to pass the whole note. And one wrong act is done by someone who is not bound, which tests whether you look to the person responsible. Expect to meet all three devices in the exam.' },
      { trap: 'Do not add facts. If the vignette does not say that Osei was already planning client orders on 3 March, you may not assume it. If a fact would change your answer and it is not there, the writer did not intend it.' },
      { h3: 'Clues in the wording' },
      { list: [
        '**“Most likely” and “least likely”.** Choose the best option of the three, not a perfect one. Circle “least”: missing it is the cheapest way to lose a mark.',
        '**“Knew” and “should have known”.** Knowledge matters for I(A), I(C) and II(A), and warning signs matter for IV(C).',
        '**“With written consent”, “after disclosing”, “with compliance’s approval”.** These phrases are often what clears an act. Check that consent came from the **right party** and came **first**.',
        '**“In accordance with local law” or “as is common in the industry”.** Neither clears anything alone.'
      ] },
      { tip: 'When you are torn between “no violation” and a breach, name the exact fact that breaks the rule. If you can point to it, choose the breach. If all you have is a feeling that it is not quite right, choose “no violation”. There is no penalty for a wrong answer, so never leave one blank.' },
      { key: 'Read the stems first, mark who is bound and what each person did, match each act to one Standard with one deciding fact, and accept an option only if both its verdict and its reason hold.' }
    ] }
  ],
  recap: [
    'Investment advice cannot be inspected before it is bought, so the profession depends on trust, and one person’s dishonesty costs everyone.',
    'The Code and Standards bind individual members and candidates from the day they register, in every country and every job; firms are bound only by choice.',
    'The Code makes six broad commitments: conduct towards all, clients and profession first, care and independent judgement, example, healthy markets, and growing competence.',
    'The seven Standards turn those commitments into 23 sub-standards that conduct can be judged against; Handbook procedures are recommendations.',
    'Since January 2024 there is a separate Standard I(E) on competence, V(B) covers services and costs, and VI(A) is framed as avoiding or disclosing conflicts.',
    'When interests clash, the order is market integrity, client, employer, then you.',
    'When rules clash, follow the strictest one that applies, whether it is a law, a Standard or a policy.',
    'If others break the rules, do not take part: raise it internally, then dissociate; the Standards do not generally require a report to the authorities.',
    'Professional Conduct staff investigate and propose, and panels of volunteer members from the Disciplinary Review Committee decide disputed cases.',
    'Inquiries can start from self-disclosure, complaints, public sources, exam reports or monitoring.',
    'Sanctions run from a private reprimand through censure and suspension to revocation or prohibition; CFA Institute does not fine or imprison.',
    'A person under review has rights to notice, a reply, a hearing and representation, and owes full and honest cooperation.',
    'The decision framework is identify, consider, decide and act, reflect; naming the pressures on you is a step in its own right.',
    'In a vignette, find who is bound, match each act to one Standard, and rest the verdict on a stated fact.'
  ],
  formulas: [],
  glossary: [
    ['Code of Ethics', 'Six broad commitments that describe how members and candidates should behave.'],
    ['Standards of Professional Conduct', 'Seven Standards, split into 23 sub-standards, that turn the Code into specific duties.'],
    ['Standards of Practice Handbook', 'The CFA Institute book of guidance, recommended procedures and examples for the Standards.'],
    ['Member', 'A person who belongs to CFA Institute, whether or not they hold the charter; bound by the Code and Standards.'],
    ['Candidate', 'A person registered in the CFA Program; bound from the time they accept the terms.'],
    ['Information asymmetry', 'A gap in knowledge between two sides of a deal, such as adviser and client.'],
    ['Stricter rule', 'Whichever of the rules that apply demands more or permits less; it is the one to follow.'],
    ['Dissociate', 'To step away from someone else’s breach by refusing the work, removing your name or, at the extreme, resigning.'],
    ['Conflict of interest', 'Anything that could reasonably be expected to pull judgement away from the person it should serve.'],
    ['Material nonpublic information', 'Information not yet released to the market that would probably affect a price or matter to a reasonable investor.'],
    ['Mosaic theory', 'Combining public information with nonpublic pieces that are not material to reach a conclusion you may act on.'],
    ['Professional Conduct Program', 'The CFA Institute system that investigates possible breaches of the Code and Standards and applies discipline.'],
    ['Disciplinary Review Committee', 'Volunteer CFA Institute members who sit on panels that review sanctions and decide disputed cases.'],
    ['Professional Conduct Statement', 'A yearly declaration in which members disclose matters such as litigation, investigations and complaints.'],
    ['Rules of Procedure', 'The document that sets the steps, rights and time limits in a professional conduct case.'],
    ['Private reprimand', 'A written rebuke that is not published.'],
    ['Public censure', 'A written rebuke that is published with the person’s name.'],
    ['Summary suspension', 'A suspension imposed at once on serious, established facts, such as a conviction for a serious crime, with review afterwards.'],
    ['Revocation', 'Indefinite loss of membership and of the right to use the CFA designation.'],
    ['Situational influence', 'An outside pressure, such as money, authority or time, that shapes behaviour, often unnoticed.'],
    ['Asset Manager Code', 'A separate, voluntary CFA Institute code written for asset management firms.'],
    ['Vignette', 'The story in a Level II item set, on which its questions are based.']
  ],
  checks: [
    ['5+2+5+3+3+3+2', '23'],
    ['[9.4,9.0,8.8,9.2].reduce((a,b)=>a+b,0)/4', '9.1'],
    ['9.4+9.0+8.8+9.2', '36.4'],
    ['[9.4,9.0,8.8,9.2,3.6,4.4].reduce((a,b)=>a+b,0)', '44.4'],
    ['[9.4,9.0,8.8,9.2,3.6,4.4].reduce((a,b)=>a+b,0)/6', '7.4'],
    ['(9.4+9.0+8.8+9.2)/4-(9.4+9.0+8.8+9.2+3.6+4.4)/6', '1.7'],
    ['2*(2*60+12)', '264'],
    ['(4*60+24)/22', '12'],
    ['(4*60+24)/88', '3'],
    ['88*0.10', '8.8'],
    ['88*0.15', '13.2']
  ]
});
