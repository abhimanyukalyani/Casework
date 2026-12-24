/* Level II Ethical and Professional Standards, Learning Module 5: Guidance for Standard IV: Duties to Employers.
   Original teaching text written for this site. */
LESSON('r2-ethics-05', {
  minutes: 90,
  why: 'Most investment professionals work for somebody, and that relationship is where many honest people slip: a little advice on the side, a copy of a model on the way out, a bonus from a grateful client, a junior who was never properly checked. Standard IV covers all of these. This chapter teaches its three parts from the ground up and works through eighteen cases and a full vignette, so that you can read a story, spot the duty at stake, give a verdict and say what should have been done instead.',
  before: ['r2-ethics-01', 'r1-ethics-06'],
  outcomes: [
    'Apply the Code and Standards to situations about duties to employers: loyalty, additional compensation and the responsibilities of supervisors',
    'Recommend practices and procedures, for an individual and for a firm, that prevent violations of the duties to employers'
  ],
  sections: [
    { id: 'the-map', h: 'Three duties, and how a vignette tests them', los: [0], blocks: [
      { p: 'Think about what an employer hands over on your first day: a salary, a desk, a brand clients trust, a database of client details, and later perhaps a team. In return it relies on you. Standard IV sets out what that reliance covers, in three parts. Two are about being an employee. The third is about being in charge of other people.' },
      { table: { caption: 'Standard IV at a glance', head: ['Part', 'In plain words', 'Typical story'], rows: [
        ['IV(A) Loyalty', 'While you work here, work for this firm, guard its private information and do it no harm', 'Side business, leaving for a rival, taking files'],
        ['IV(B) Additional Compensation Arrangements', 'Take no outside pay or perks that could pull against your employer unless everyone involved agrees in writing first', 'A client offers a private bonus'],
        ['IV(C) Responsibilities of Supervisors', 'If people answer to you, take sensible steps to stop them breaking the rules and to notice if they do', 'A manager misses, or shrugs off, misconduct']
      ] } },
      { p: 'The Standards bind every CFA Institute member and every candidate in the CFA Program, whatever the job title. A firm is not bound by them unless it chooses to adopt them, and neither is a colleague who is not a member or candidate. That matters most in IV(C), where the member who supervises must watch over people who never signed up to the Code.' },
      { h3: 'Where the employer sits in the order of duties' },
      { p: 'Loyalty to an employer is real, but it is not at the top. The law and the health of the capital markets come first. Clients come next. Then comes the employer, and your own interests come after that. When a boss’s instruction collides with a client’s interest or the law, the employer loses.' },
      { fig: { type: 'flow', title: 'Who comes first when duties collide', steps: [['1. Law and markets', 'Honest markets and the rules that protect them'], ['2. Clients', 'The people whose money it is'], ['3. Employer', 'Standard IV lives here'], ['4. Yourself', 'Pay, career and convenience']], note: 'Loyalty to an employer never justifies harming a client or breaking the law.' } },
      { eg: 'Picture a taxi driver who works for a company. The driver should not run private fares in the company’s car. But if the company says "skip the brakes check", the driver refuses, because passengers and the law outrank the boss.' },
      { h3: 'How Level II asks about it' },
      { p: 'Level I gives you a short story and one question. Level II gives a page of narrative with several people and several possible breaches, and most sentences look harmless. The rules are identical. The skill is to pull apart what each person did, on what date, with whose permission, and to judge each act alone. One paragraph can hold an allowed act and a breach side by side.' },
      { p: 'Every case in this chapter follows the same routine, and you can use it in the exam. First, who is this person: employee, contractor or supervisor? Second, what exactly did they do, and when? Third, which duty does it touch? Fourth, is there consent, and is it written, prior and complete? Fifth, does a higher duty change the answer?' },
      { tip: 'Underline dates and the words "told", "emailed", "agreed" and "approved" as you read. In Standard IV questions the answer very often turns on whether something happened before or after the last day, and whether consent was written down before the act.' },
      { key: 'IV(A) is loyalty while employed, IV(B) is written consent for outside pay that could conflict, IV(C) is active supervision; law, markets and clients all rank above the employer.' }
    ] },

    { id: 'loyalty', h: 'IV(A) Loyalty: what it asks and what it does not', los: [0], blocks: [
      { p: 'Standard IV(A) asks a member to act for the employer’s benefit in everything connected with the job. Three kinds of conduct break it. You can **withhold** your work or skills, for instance by using paid hours to build a rival business. You can **leak** the firm’s confidential information. Or you can **damage** the firm in some other way, such as steering its clients elsewhere.' },
      { p: 'Why does the profession care? An investment firm is mostly people, relationships and information. If staff could quietly drain all three, firms would stop sharing information and training staff, and clients would find their details scattered across private laptops. Loyalty protects the clients as well as the shareholders.' },
      { h3: 'Loyalty has limits' },
      { p: 'The duty covers matters related to the job. It does not require you to give up your life, take every shift, stay for ever, or put the firm ahead of your family in every choice. You may look for another job, attend interviews in your own time and leave for a competitor. What you may not do is stop acting for the firm while it is still paying you.' },
      { p: 'Heavy personal commitments can still cause trouble if they make your work suffer. A manager caring for a sick parent has done nothing wrong, but should tell the employer early and agree on reduced hours or cover, so that clients and colleagues are not let down in silence.' },
      { h3: 'What the employer owes in return' },
      { p: 'The relationship runs both ways. A firm that expects loyalty should treat staff fairly, follow the law, and avoid pushing people towards bad behaviour. Senior managers design pay plans, targets and policies. If a bonus rewards only the volume of product sold, the firm has built a temptation into the job. The Standards bind the individual member rather than the firm, so members in senior roles should press for sound policies.' },
      { p: 'Members are encouraged to tell their employer that they are bound by the Code and Standards, ideally by giving their manager a copy. It makes later conversations easier. A member who has to refuse an instruction can point to a rule the firm has known about since the first week.' },
      { trap: 'An employer’s bad behaviour does not cancel your duty. Being underpaid, passed over or shouted at gives you a reason to leave, not a licence to take the client list. The only time you may act against the employer is to protect clients or the market, covered later in this chapter.' },
      { key: 'Loyalty means no withholding, leaking or damaging in job-related matters; it does not stop you looking for work, leaving, or refusing a wrongful instruction.' }
    ] },

    { id: 'side-work', h: 'Independent practice and work on the side', los: [0, 1], blocks: [
      { p: 'Plenty of professionals have a second activity: tutoring, writing, running a family shop, advising a friend. Standard IV(A) does not ban this. It asks whether the activity **competes** with the employer, or takes something from it: time, energy, information, facilities or business.' },
      { def: ['Independent practice', 'Offering, for pay, a service that your employer also sells. It counts even if the clients are small, the hours are evenings, or your employer would not have wanted those particular clients.'] },
      { p: 'If an activity is independent practice, the member needs the employer’s consent **before starting**. A sound request covers three things: what services will be offered, how long the arrangement is expected to last, and what the member will be paid. The employer must agree to all of the terms. Partial or implied agreement is not enough, and neither is silence.' },
      { table: { caption: 'Does the side activity need consent?', head: ['Activity of a portfolio manager', 'Consent needed?', 'Why'], rows: [
        ['Paid portfolio advice for neighbours', 'Yes, in advance', 'Same service the firm sells'],
        ['Paid newsletter with stock picks', 'Yes, in advance', 'Competes with firm research and uses the same skill'],
        ['Unpaid treasurer of a local choir', 'Usually no, but check policy', 'No pay, no competition, little time'],
        ['Selling handmade furniture', 'Usually no, but check policy', 'Unrelated business, if it stays out of office hours'],
        ['Seat on a company’s board', 'Yes, in practice', 'Time, possible pay and possible conflict with client holdings']
      ] } },
      { p: 'The policy check matters because many firms, and many regulators, demand notice of every outside activity, harmless or not. A member who ignores such a policy has a problem even if the activity never competes. When in doubt, disclose. A two-line email costs nothing.' },
      { worked: { title: 'Case 1: clients too small for the firm', setup: 'Priya Nambiar, CFA, is an associate at Larkfield Wealth, which accepts accounts above $1 million. In the evenings she builds portfolios for six families with savings of about $50,000 each and charges a flat fee. She has not mentioned it at work, reasoning that Larkfield would have turned the families away. **Question:** has she breached IV(A)?',
        steps: [
          'Who and what: she is an employee, selling portfolio advice for pay.',
          'Does it compete? Larkfield sells the same service. Its minimum account size is its own commercial choice, and it could lower the minimum, launch a small-account product or refer such families elsewhere. That decision is not hers to make in secret.',
          'Is there consent? None was asked for, so there is no prior agreement on services, duration or pay.',
          'Does a higher duty excuse her? No client or market needs protecting.',
          'Other Standards: the fees are outside pay that could conflict with her job, so IV(B) is in play, and so is the conflict disclosure duty in Standard VI(A).'
        ],
        answer: '**Verdict: violation.** The size of the clients is a distraction. **She should have** described the service, its expected length and the fees to Larkfield in writing, and started only after a written yes to all of it.' } },
      { p: 'Compare a bond analyst who teaches a Saturday class on household budgeting for a small fee, with home-made slides and no talk of securities, after reporting it under the firm’s policy. No competition, no firm property, no secrecy: no violation. It would become one if the class were used to win private advice clients.' },
      { trap: 'Examiners offer tempting excuses: "it was unpaid", "it was at weekends", "the firm did not want the business", "no client was harmed". None settles the matter alone. Ask whether the activity competes or draws on the firm, and whether there was prior consent.' },
      { key: 'A paid service that the employer also offers needs the employer’s prior agreement on services, duration and pay; harmless outside work is allowed, but follow the firm’s policy and disclose.' }
    ] },

    { id: 'contractors', h: 'Employee or independent contractor?', los: [0], blocks: [
      { p: 'Investment firms use many people who are not on the payroll: freelance analysts, consultants, interns paid by a college, coders on a six-month project. Does IV(A) apply to them? Yes. They owe loyalty to the firm that engages them, but the **content** of the duty depends on what was agreed.' },
      { fig: { type: 'sides', title: 'The same duty, shaped by a different relationship', left: ['Employee', ['Usually one employer', 'Works under its direction', 'Work product normally belongs to the firm', 'Competing work needs prior consent']], right: ['Independent contractor', ['Often several customers at once', 'Controls how the work gets done', 'Ownership of work depends on the contract', 'Free to serve others unless the contract says no']] } },
      { p: 'A full-time employee is assumed to give working hours to one firm. A contractor is assumed to have several customers, so working for another firm is not a breach in itself. What binds the contractor is the agreement: its scope, its confidentiality terms, any exclusivity, and who owns the output. Confidential information stays confidential under either label.' },
      { p: 'The label on the contract is not the last word. Law in many places looks at the real relationship: who sets the hours, supplies the equipment and controls the method. Somebody called a consultant who works full time at one desk under one manager may be treated as an employee. The safe course is to settle the status and the terms in writing before work begins.' },
      { p: 'Unpaid and temporary workers are not exempt. An intern who receives experience instead of a wage has still been given access, trust and training. If the intern is a CFA candidate, the Standards bind that intern fully.' },
      { worked: { title: 'Case 2: the freelance coder', setup: 'Anaya Deshmukh is a CFA candidate and freelance data scientist. Orsay Bridge Capital hires her for four months to build a tool that scores companies on flood risk. The contract says Orsay owns the finished code and must approve any reuse, but lets her take other customers. In month three she starts a separate project for a rival manager on staff scheduling. In month five she sells that rival a flood-risk tool built from Orsay’s code. **Question:** which act breaches IV(A)?',
        steps: [
          'Status: she is a contractor, so read the contract first.',
          'The scheduling project: other customers are expressly allowed, the subject is unrelated and no Orsay information is used. This is permitted.',
          'The flood-risk sale: the code belongs to Orsay, reuse needs approval, and none was sought.',
          'Does the end of the contract help? No. Ownership and confidentiality survive the last invoice.',
          'Could she ever build another flood tool? Yes, starting afresh from public data and her general skill, without Orsay’s code or confidential design, unless the contract forbids it.'
        ],
        answer: '**Verdict:** the scheduling project is fine; selling Orsay’s code is a violation. **She should have** asked Orsay for written permission to reuse the code, or written a new tool from scratch from her own knowledge and public sources.' } },
      { trap: 'Two opposite errors appear in answer choices: "contractors owe no duty of loyalty" and "contractors may not work for a competitor". Both are too strong. Look for what the agreement says and whether confidential property was used.' },
      { key: 'Contractors and interns owe loyalty too; for a contractor the agreement defines the duty, and confidential material and owned work stay protected after the job ends.' }
    ] },

    { id: 'leaving-before', h: 'Leaving, part one: before the last day', los: [0], blocks: [
      { p: 'Changing jobs is the most tested part of IV(A). Everything hangs on one date: the day the resignation takes **effect**. Up to and including that day you are an employee and owe full loyalty, even if you resigned weeks ago, signed the new contract, or have been sent home on paid leave.' },
      { eg: 'A tenant who has given notice still has to look after the flat until the keys go back. You can shop for a new home, sign for it and buy curtains. You cannot start taking the doors with you.' },
      { h3: 'Preparing is allowed; competing is not' },
      { p: 'A member may **prepare** to compete while still employed, in personal time and with personal resources. Preparing means getting yourself ready. **Competing** means taking business, or trying to, from the firm that pays you. The first is allowed. The second is a breach.' },
      { table: { caption: 'Still employed: what you may and may not do', head: ['Allowed preparation', 'Not allowed yet'], rows: [
        ['Interview, negotiate and sign with a new firm', 'Do any work for the new firm'],
        ['Register a company, apply for a licence', 'Open for business'],
        ['Rent an office, buy equipment with your own money', 'Use the employer’s staff, systems or time to set up'],
        ['Take legal advice on your contract', 'Tell clients or prospects you are leaving in a way that invites them to follow'],
        ['Write a business plan from public information', 'Copy client lists, models, research or records'],
        ['Hand over your work properly', 'Slow down, hold back trades or neglect accounts']
      ] } },
      { h3: 'What counts as soliciting' },
      { def: ['Solicitation', 'Any communication whose natural effect is to encourage a client or prospect to move their business. It does not need the words "come with me", and hints count.'] },
      { p: 'Solicitation covers **prospects** the firm is courting as well as existing clients, because a likely new account is also the firm’s asset. Saying "do not sign that renewal just yet" is solicitation, even though no destination was named. So is offering a discount that starts next month.' },
      { p: 'If a client asks directly whether you are leaving, do not lie. Follow the firm’s policy, keep the answer factual, and point the client to the person who will look after the account. Do not turn the answer into a pitch. How clients should be told of a departure is the employer’s decision while you still work there.' },
      { p: 'Colleagues are a grey area. A few people may each decide to leave and talk about it. But using your position to organise a walk-out that cripples the firm while it still pays you is likely to be harmful conduct, and many contracts forbid recruiting colleagues for a period afterwards.' },
      { worked: { title: 'Case 3: a quiet word over lunch', setup: 'Ingrid Solheim, CFA, plans to open her own advisory firm in October. In August, still employed by Fennel & Roe, she registers a company name, meets a lawyer on a Saturday and signs a lease with her savings. In early September she has lunch with two clients, mentions "exciting news in October" and suggests they delay renewing their contracts. **Question:** which acts breach IV(A)?',
        steps: [
          'Registering the name, the legal advice and the lease all prepare for a business. Done with her own time and money, they take nothing from the firm. Allowed.',
          'The lunch took place while she was employed, so the duty was fully in force.',
          'Advising a delay costs Fennel & Roe the renewals and makes those clients available when she opens. She did not name her new firm, but the effect is to pull business away.',
          'It may also harm the clients: they were given a recommendation serving her plans, with her interest hidden.'
        ],
        answer: '**Verdict:** the preparations are fine; the lunch is a violation. **She should have** renewed the contracts as normal for her employer and said nothing about October. After her last day she could contact people within the limits in the next section.' } },
      { trap: 'Resignation is not departure. A story that says "after handing in her notice" describes someone who is still employed. Find the last day before you judge the act.' },
      { key: 'Until the resignation takes effect you may prepare in your own time with your own money, but you may not solicit clients or prospects, copy firm property, work for the new firm or let your work slide.' }
    ] },

    { id: 'leaving-after', h: 'Leaving, part two: what goes with you and what stays', los: [0], blocks: [
      { p: 'Once the last day has passed, the general duty to work for the old firm ends. You may compete with it, even fiercely. Two things survive: **confidentiality and property**, which never belonged to you, and any **contract** you signed that lasts beyond employment.' },
      { fig: { type: 'flow', title: 'The departure timeline', steps: [['Deciding', 'Look, interview, plan. In your own time'], ['Notice given', 'Still an employee. Full loyalty'], ['Last day', 'Return everything, take nothing'], ['Next day', 'May compete and contact, within any contract'], ['Restrictions lapse', 'Contract limits end. Confidentiality does not']] } },
      { h3: 'Records, lists, research and models' },
      { p: 'Anything created **in the course of the job** belongs to the firm: spreadsheets, models, client files, notes, research drafts, presentations, performance records. It does not matter that you wrote it yourself, at home, at the weekend, or before anyone asked for it. If it was made for the firm’s work, it is the firm’s.' },
      { p: 'You may keep a copy only with the firm’s permission. That includes documents that feel personal, such as the track record you built. The rule covers paper, email to yourself, cloud folders, phones and photographs of a screen. Files already on a home computer from legitimate home working should be returned or deleted as the firm directs.' },
      { fig: { type: 'sides', title: 'What walks out of the door with you', left: ['Goes with you', ['General skill and experience', 'Knowledge of how to value a company', 'Public information', 'Knowing that a former client exists', 'Material you have written permission to keep']], right: ['Stays behind', ['Client lists and contact files', 'Models, code and templates', 'Research reports and working papers', 'Client holdings, fees and preferences', 'Plans, pricing and pipelines']] } },
      { h3: 'What about memory?' },
      { p: 'People often think that information carried in the head is always free to use. The truth is in the middle. Your **skills** are yours. Simply **knowing the names** of people you served is not normally treated as confidential, unless an agreement or the law says so. But private details, such as what a client owns, pays or plans, stay confidential whether you wrote them down or remembered them.' },
      { p: 'So you may recall that the Castell family were clients, find their number in a public directory and call after you leave. You may not say "I remember you hold 40% in one stock and pay 1.2%; I can do better". That second part uses confidential information, and it also touches the client confidentiality duty of Standard III(E), covered in the Standard III chapter.' },
      { h3: 'Contracts that outlast the job' },
      { list: [
        '**Non-compete clause**: bars you from working for a rival, or in a set region or field, for a period.',
        '**Non-solicitation clause**: lets you work anywhere but bars you from approaching the old firm’s clients, or its staff, for a period.',
        '**Confidentiality clause**: spells out what must never be shared or used.',
        '**Paid leave during notice**: keeps you on the payroll but away from work. You are still an employee.'
      ] },
      { p: 'Whether such a clause can be enforced depends on local law, and some places limit or ban non-competes. In the exam, assume that a clause described in the vignette is valid unless the text tells you otherwise. In life, take legal advice rather than deciding alone that a clause does not count.' },
      { p: 'Sometimes firms agree among themselves how departures are handled, for example by letting a departing adviser take a short list of client names and contact details. If both the old and the new firm take part in such an arrangement and the adviser follows it exactly, taking that limited information is done with permission.' },
      { worked: { title: 'Case 4: "I built it myself"', setup: 'Dmitri Halvorsen, CFA, covers shipping companies at Kestrel Research. He built his main valuation model at home on weekends, unpaid. The day before he leaves for a rival, he emails himself the model, his unpublished notes and a sheet of client contacts. **Question:** may he keep any of the three?',
        steps: [
          'The model: he made it for his work at Kestrel. Place and hours do not change ownership. He needs permission.',
          'The notes: unpublished research produced in the job is also the firm’s property, and confidential.',
          'The contact sheet: a client list is one of the clearest examples of firm property.',
          'Does the absence of a non-compete help? No. That clause concerns where he may work, not what he may take.',
          'What can he do? Rebuild a shipping model at the new firm from public accounts and his own expertise, with new notes. That also gives the new firm the support and records that Standard V asks for.'
        ],
        answer: '**Verdict: violation for all three.** Sending the files while still employed is the breach, even if he never opens them again. **He should have** left everything, asked in writing for anything he wished to keep, and started afresh.' } },
      { worked: { title: 'Case 5: calling former clients the week after', setup: 'Farah Siddiqui, CFA, left Tamarind Wealth on 31 March with no files. Her contract has a confidentiality clause but no non-solicitation or non-compete clause. In April she remembers the names of several clients, finds their office numbers on public websites and rings to say where she now works. **Question:** has she breached IV(A)?',
        steps: [
          'Date: April is after the last day, so the ban on soliciting while employed no longer applies.',
          'Source: names from memory and numbers from public websites. No firm list was used.',
          'Contract: only confidentiality, and she disclosed or used no private details.',
          'Change one fact: with a 12-month non-solicitation clause the same calls in April would break the agreement, and would be a violation.',
          'Change another: if she had copied the numbers from Tamarind’s system in March, that copying would be a violation however long she waited to call.'
        ],
        answer: '**Verdict: no violation.** Former clients are free to choose, and she is free to ask, once employment has ended and no agreement or confidential information is involved.' } },
      { key: 'After the last day you may compete and contact former clients, using skill, memory of names and public sources, but firm property and confidential details stay behind and any contract you signed still binds.' }
    ] },

    { id: 'social-media', h: 'Leaving, part three: social media connections', los: [0, 1], blocks: [
      { p: 'Contacts used to live in a locked cabinet. Now a manager may have hundreds of clients connected to a personal networking profile. The channel is new, but the questions are the old ones: whose asset is it, is the person still employed, and does the message solicit?' },
      { list: [
        '**Whose account?** An account set up or approved for the firm’s business, or run on its behalf, is generally a firm asset, with its contacts and content. The login must be handed back.',
        '**Personal account, business use?** This is the messy case. The firm’s policy and any agreement decide what happens to client connections.',
        '**When?** Before the last day, a post inviting clients to follow is solicitation, however cheerful it sounds.',
        '**After leaving?** Updating a personal profile with a new employer is normal, subject to any policy or agreement you accepted. Targeted invitations can breach a non-solicitation clause.'
      ] },
      { p: 'The cleanest habit is to keep separate accounts: one for work that follows firm rules and one for private life. It is easier to hand over a login than to argue about which of 900 contacts are friends. The same thinking covers messaging apps, shared drives and phone address books.' },
      { worked: { title: 'Case 6: the farewell post', setup: 'Lim Wei Jun, CFA, has a networking profile that lists about 300 Corvane Capital clients. Corvane’s policy says it alone tells clients about departures. A week before leaving, Lim posts: "Thrilled to be joining Beacon Hill Partners on the 1st. Message me and I will make the move easy for you." **Question:** is there a breach?',
        steps: [
          'Timing: a week before the last day. Lim is still an employee.',
          'Content: "make the move easy for you" invites clients to transfer. That is solicitation, even though it is addressed to nobody in particular.',
          'Policy: Corvane reserves the announcement for itself, so even a neutral post would have broken its rule.',
          'Would a personal account change it? No. The duty concerns the conduct, not the ownership of the page.'
        ],
        answer: '**Verdict: violation.** **Lim should have** stayed silent until Corvane told clients. After the last day Lim could update the employer’s name on the profile, checking first whether any non-solicitation clause covers direct invitations.' } },
      { key: 'Judge a post like a phone call: before the last day it must not solicit or break the firm’s announcement policy, and accounts used for the firm’s business belong to the firm.' }
    ] },

    { id: 'whistleblowing', h: 'Whistleblowing: when acting against the employer is right', los: [0], blocks: [
      { p: 'Loyalty ranks below the law, the markets and the clients. So there are rare moments when a member may, and sometimes must, act against the employer: copying records, breaking silence or reporting to a regulator. This is **whistleblowing**. The Standards accept it when it is done to protect clients or the integrity of the market. They do not accept it as a cover for personal gain.' },
      { def: ['The motive test', 'Conduct that would normally breach loyalty can be justified when its clear purpose is to protect clients or the integrity of capital markets. If its purpose is money, revenge or leverage, the justification falls away.'] },
      { fig: { type: 'flow', title: 'A careful path for someone who finds wrongdoing', steps: [['Check the facts', 'Is it a real breach or a misunderstanding?'], ['Raise it inside', 'Supervisor, then compliance or the board'], ['Get advice', 'Your own lawyer, on law and protections'], ['Step away', 'Refuse to take part. Dissociate'], ['Report outside', 'To a proper authority, with only what is needed']], note: 'Where the law requires immediate reporting, that requirement comes first.' } },
      { p: 'Escalating inside first is normally sensible, because many problems are mistakes and firms can fix them. It is not an absolute rule. If the senior people are the wrongdoers, if evidence is about to be destroyed or if the law requires direct reporting, going outside sooner may be right. Standard I(A) adds that a member may not knowingly take part in a violation and must dissociate from it.' },
      { p: 'Keep the disclosure narrow. Give the evidence of the wrongdoing to an authority able to act on it. Copying the entire client database, or handing papers to a rival, goes far beyond what protection requires. Whistleblower laws differ from country to country, which is why independent legal advice is on the list.' },
      { worked: { title: 'Case 7: the loans that never lose value', setup: 'Leila Haddad, CFA, is an analyst at Ostrander Credit. A fund holds loans with a face value of $200 million, valued at 96 per 100. She finds that the firm itself sold similar loans at 88, yet the head of the fund will not lower the marks. The annual fee is 1.5% of asset value. She raises it with him, then with compliance. Both tell her to drop it. After taking legal advice, she gives the regulator copies of the valuation papers. **Question:** has she breached her duty to the firm?',
        steps: [
          'Size of the harm: the overstatement is 8 per 100 on $200 million, so `$200,000,000 × (0.96 − 0.88) = $16,000,000`.',
          'Overcharged fee: `$16,000,000 × 1.5% = $240,000` a year, on top of misleading investors who buy or sell units at the wrong price.',
          'Ordinary rule: taking confidential papers out of the firm would breach IV(A).',
          'Higher duty: clients are being overcharged and misled. Their interests outrank the employer’s.',
          'Motive and method: she checked, escalated twice, took advice, went to a proper authority and copied only what proved the point. She asked for nothing.'
        ],
        answer: '**Verdict: no violation.** Her act was aimed at protecting clients. Staying silent and continuing to produce the reports would have been the real problem, because she would have been taking part.' } },
      { worked: { title: 'Case 8: the useful secret', setup: 'Colm Brannigan, CFA, discovers that his firm backdated some client reports. He copies the evidence and waits. When he is refused a promotion, he offers to stay quiet for a larger pay-off. The firm declines, so he sells the documents to a hedge fund that is betting against the firm’s shares. **Question:** does the firm’s wrongdoing justify his conduct?',
        steps: [
          'The wrongdoing is real, so a justified route existed: report it to the proper authority.',
          'Motive: he first used it as leverage for money, then sold it. Neither protects a client.',
          'Effect: clients stayed unprotected while he bargained.',
          'Other breaches: selling information that could move the share price raises Standard II(A) on material nonpublic information, and the bargaining raises I(D) on misconduct.'
        ],
        answer: '**Verdict: violation.** The same documents that would have been a proper disclosure in Case 7 become disloyalty here, because the purpose was personal gain. **He should have** escalated at once, stepped away from the reports and gone to the regulator.' } },
      { trap: 'A legally offered reward for reporting does not by itself make the report wrong. Ask what the act was clearly aimed at. A report made to the authority promptly, to stop harm to clients, is still aimed at protecting them.' },
      { key: 'You may act against an employer when the clear aim is to protect clients or the market, ideally after escalating inside and taking advice; never for revenge, leverage or profit.' }
    ] },

    { id: 'loyalty-procedures', h: 'IV(A): recommended procedures and common traps', los: [0, 1], blocks: [
      { p: 'The second learning outcome asks you to **recommend** practices that prevent violations. Such questions often offer three sensible ideas and ask which best fits the problem described. The guidance falls into a list for the member and a list for the firm.' },
      { table: { caption: 'Preventing loyalty breaches', head: ['Topic', 'What the member does', 'What the firm does'], rows: [
        ['Competing work', 'Reads the policy, asks in writing before starting', 'Has a clear policy on outside and competing work and a simple approval form'],
        ['Contracts', 'Reads and keeps a copy, takes advice before signing or leaving', 'States plainly any restriction after employment'],
        ['Leaving', 'Asks how to hand over, returns everything, says nothing to clients unless told to', 'Has a termination policy: who tells clients, how accounts are transferred, how access is removed'],
        ['Problems', 'Reports concerns early and in writing', 'Offers a safe, confidential way to report concerns'],
        ['Worker status', 'Checks whether they are an employee or a contractor', 'Classifies each role and applies the right policy to it'],
        ['Social media', 'Keeps work and private accounts apart', 'Says who owns accounts and how departures are announced']
      ] } },
      { h3: 'Traps to recognise' },
      { list: [
        '**The notice period**: the person has resigned, so the story feels over. It is not.',
        '**The generous friend**: a member gives a colleague at another firm a "harmless" look at an internal model. It is a leak, even without payment.',
        '**The old template**: a new joiner brings blank templates or code from the last job. Those are firm property too, and the new employer should refuse them.'
      ] },
      { tip: 'For any departure story, run four checks in order: date, property, solicitation, contract. Is it before or after the last day? Was anything copied? Was anyone invited to move? Is there a clause that survives?' },
      { key: 'Written policies on competing work, departures, incident reporting and worker status prevent most loyalty breaches; the member’s part is to read them, ask early and take nothing.' }
    ] },

    { id: 'compensation', h: 'IV(B) Additional compensation: the duty and the consent', los: [0], blocks: [
      { p: 'Your salary buys your attention. If somebody else also starts paying you, your attention may be bought twice. Standard IV(B) says that a member must not accept a gift, benefit, payment or other reward that competes with the employer’s interest, or could reasonably be expected to conflict with it, unless **every party involved has agreed in writing**.' },
      { eg: 'Think of a waiter with ten tables. One guest quietly offers a large cash tip for constant service. The guest is happy and the waiter is happy, but nine tables wait longer, and the restaurant does not know why complaints are rising. The owner should be told before the money is taken.' },
      { p: 'The danger is **divided effort and hidden incentives**. A manager with a private bonus on one account may give it the best ideas, the best allotments and the most time. Or the manager may take more risk there to reach the target. The firm carries the legal and reputational risk of the account but cannot see the reason for the behaviour.' },
      { h3: 'What counts as compensation' },
      { list: [
        '**Direct pay from a client**: a performance bonus, a retainer, a share of profits.',
        '**Benefits in kind**: travel, use of a property, school fees, event tickets, shares or options.',
        '**Indirect benefits from third parties**: a fund house paying your course fees, a supplier giving you consulting work.',
        '**Pay for outside roles**: directorships, advisory boards, speaking for a company that your firm deals with.'
      ] },
      { p: 'Size and form are not the test. The test is whether the reward could reasonably create a conflict with the employer. The conflict does not have to have caused harm. It is enough that a sensible outsider would expect the reward to pull at your judgement or effort.' },
      { h3: 'What good consent looks like' },
      { list: [
        '**Written**: a letter, or an email or other message that can be kept and produced later. A chat in the corridor fails.',
        '**From all parties**: your employer and the party offering the reward. Where others are party to the arrangement, theirs as well.',
        '**Before acceptance**: agree first, accept second. Telling the firm after the money arrives is confession, not consent.',
        '**Complete**: the nature of the benefit, the amount or formula, the condition that triggers it, and how long the deal lasts.',
        '**Current**: if the terms change, ask again.'
      ] },
      { fig: { type: 'flow', title: 'Handling an offer of outside reward', steps: [['Offer', 'Someone proposes a benefit'], ['Pause', 'Accept nothing yet'], ['Report', 'Written details to the employer'], ['Consent', 'Written yes from employer and payer'], ['Accept and monitor', 'Firm watches for favouritism'], ['Update', 'New terms need new consent']] } },
      { p: 'The employer may refuse, and the member must then decline. The employer may also agree with conditions, such as extra monitoring of trade allocation, or having a colleague approve decisions. A firm needs the facts to judge both the risk to its other clients and the true cost of keeping the member motivated.' },
      { trap: 'Consent has two halves. A vignette may show a client’s signed letter and no word to the employer, or a manager’s approval and only a verbal deal with the client. Each is incomplete.' },
      { key: 'Outside rewards that could conflict with your job need written consent from all parties, in advance, covering the full terms.' }
    ] },

    { id: 'compensation-cases', h: 'IV(B): five worked cases, procedures and traps', los: [0, 1], blocks: [
      { worked: { title: 'Case 9: a private performance bonus', setup: 'Rafael Ortega, CFA, runs a $5 million account at Bluewater Advisers for the Quillon family. In a signed letter the family offers him personally 10% of any gain above an 8% annual return. He mentions it to his manager in the lift, who says "lucky you". The year’s return is 11% and he is paid. **Question:** has he met IV(B)?',
        steps: [
          'Size: the excess return is 11% − 8% = 3%, so the excess gain is `$5,000,000 × 3% = $150,000`, and his share is `$150,000 × 10% = $15,000`.',
          'Conflict: the bonus rewards him for favouring this account over other clients and for taking more risk to clear 8%.',
          'The client’s half: the family’s signed letter gives the terms. Good.',
          'The employer’s half: a remark in a lift is not written, and the manager heard no formula, amount or duration.',
          'Did harm occur? None is shown, but the duty is about the arrangement, so its absence does not help him.'
        ],
        answer: '**Verdict: violation.** **He should have** emailed Bluewater the letter with the hurdle, percentage and period, and accepted only after a written yes. Bluewater could then have watched how he shared trades between accounts.' } },
      { worked: { title: 'Case 10: the supplier who needs an adviser', setup: 'Sofia Brandt, CFA, sits on the committee choosing a data supplier for Ashgrove Funds. During the tender, one bidder offers her a paid role on its "user council", four afternoons a year, at $3,000 each. She accepts, tells nobody and votes for the bidder, which really is the cheapest. **Question:** does the good outcome save her?',
        steps: [
          'Is it compensation? Yes, `4 × $3,000 = $12,000` a year from a third party.',
          'Could it conflict? She is judging a bidder that pays her. This is as plain as conflicts get.',
          'Consent? None, from anybody.',
          'Outcome: the cheapest bid may have been right, but Ashgrove did not know that one of its judges was being paid. The process is spoiled.',
          'Related Standards: I(B), because the pay threatens her objectivity, and VI(A), because the conflict was hidden.'
        ],
        answer: '**Verdict: violation.** **She should have** declined during the tender, or at least reported the offer in writing, left the vote and waited for written consent.' } },
      { worked: { title: 'Case 11: a board seat, handled well', setup: 'Kwame Asante, CFA, is a credit manager at Sable Rock. A private packaging company asks him to become a director, paid in share options. Sable Rock’s fund lends to that company. He sends his employer a written note with the time needed, the options and the lending link. Sable Rock agrees by letter, on condition that he takes no part in decisions on the loan. The company also accepts these terms in writing. **Question:** is there a breach?',
        steps: [
          'Compensation: options are a benefit, so IV(B) applies.',
          'Conflict: as a director he owes duties to the borrower, while his employer is its lender. The conflict is serious.',
          'Consent: written, from both sides, before he starts, and it covers time, pay and the conflict.',
          'Ongoing care: he keeps out of loan decisions, and confidential board information must not leak to the fund’s traders. Standards II(A) and VI(A) continue to apply, including any disclosure owed to clients.'
        ],
        answer: '**Verdict: no violation of IV(B).** Consent does not remove the conflict, but it lets the employer manage it. Had Sable Rock refused, he would have had to turn the seat down.' } },
      { worked: { title: 'Case 12: a thank-you hamper', setup: 'After a routine annual review, a client sends Noor Rahimi, CFA, a food hamper worth about $60. She expected nothing, it depends on nothing, and the firm’s policy asks staff to log client gifts. She logs it and shares it with the team. **Question:** did she need written consent from all parties?',
        steps: [
          'Would a modest, one-off token reasonably pull her effort away from her employer? No.',
          'So IV(B)’s consent rule is not triggered. The gift still sits under I(B), which deals with gifts and objectivity, and there disclosure to the employer is the sensible step.',
          'She followed the policy by logging it.',
          'What would change the answer? A lavish gift, a gift that repeats, or a promise of one if results are good. A promise tied to future performance works like pay.'
        ],
        answer: '**Verdict: no violation.** Compare her with Rafael in Case 9: his reward was promised in advance and depended on results, which is what makes it an arrangement rather than a thank-you.' } },
      { worked: { title: 'Case 13: part time, two paymasters', setup: 'Mei Tan, CFA, joins Harrow Pensions three days a week. At hiring she disclosed, and Harrow accepted in writing, a fixed monthly retainer from a family office for general economic briefings. A year later the family office replaces the retainer with a fee for each fund manager she recommends to it. Harrow rates the same managers. She does not update Harrow, thinking that the client is unchanged. **Question:** is the original consent enough?',
        steps: [
          'At hiring: a part-time member should raise existing paid arrangements during the hiring talks. She did, in writing. Compliant for the first year.',
          'The change: pay now depends on naming managers that Harrow also rates. A harmless retainer has turned into an incentive that touches her work.',
          'Consent covers the terms described, not the name of the payer. New terms need new consent.',
          'Related Standards: the fee may also be a referral fee, bringing in VI(C).'
        ],
        answer: '**Verdict: a violation from the date the terms changed.** **She should have** sent Harrow the new terms before accepting them and waited for a written answer.' } },
      { h3: 'Recommended procedures' },
      { list: [
        '**For the member**: report every proposed outside reward to the employer in writing at once, giving form, amount, conditions and timing. Do it before accepting.',
        '**For the member**: have the party offering the reward confirm the terms, so that both descriptions match.',
        '**For the firm**: require the report, let someone independent of the member’s bonus approve it, and keep a register.',
        '**For the firm**: check the affected accounts for favourable allocations, unusual risk or unequal time.',
        '**For the firm**: ask new and part-time hires about existing arrangements before the contract is signed.'
      ] },
      { trap: 'Do not mix up IV(B) and VI(C). IV(B) concerns a reward given to you that could conflict with your employer, and needs written consent from all parties. VI(C) concerns fees paid or received for referring clients or services, and needs disclosure to the employer, clients and prospects. One fact pattern can trigger both.' },
      { key: 'Look for a promised or continuing reward, then test the consent: written, complete, before the event and from both the employer and the payer. A good outcome never repairs missing consent.' }
    ] },

    { id: 'supervisors', h: 'IV(C) Supervisors: who they are and what is expected', los: [0], blocks: [
      { p: 'Standard IV(C) turns the camera round. If other people work under your authority, you must take reasonable steps to see that they follow the law, the rules of the regulator and the exchange, the firm’s policies, and the Code and Standards. The duty is **active**. "I did not know" is only a defence if you had done the things that would normally have let you know.' },
      { def: ['Supervisor', 'Anyone with authority over, or responsibility for, the work of others. The job title does not matter, and neither does whether those people are members, candidates, contractors, or staff outside the investment team.'] },
      { eg: 'A lifeguard is not blamed for every accident in the pool. But a lifeguard who was looking at a phone, or who saw a child struggling and only shouted "be careful", has failed. IV(C) judges the watching and the response, not only the outcome.' },
      { p: 'A team leader, project head, director of research or chief executive can all be supervisors, as can a senior analyst who signs off a junior’s models. A supervisor who holds a charter cannot say "my team are not charterholders, so the Code does not reach them". The Code binds the supervisor, who must apply it to the oversight.' },
      { h3: 'What "reasonable" means' },
      { p: 'The Standard does not ask for perfection. Someone determined to deceive can get past good controls. A supervisor meets the duty by making honest and sensible efforts to **prevent** breaches and to **detect** them. If those efforts were in place and working, a hidden breach by an employee is not the supervisor’s violation.' },
      { table: { caption: 'Two halves of the supervisory duty', head: ['Prevent', 'Detect'], rows: [
        ['Hire carefully and check backgrounds', 'Review trades, emails and expenses on a risk basis'],
        ['Write clear rules in plain language', 'Read the exception reports, and ask about them'],
        ['Train at the start and every year', 'Compare similar accounts and look for outliers'],
        ['Separate duties so that one person cannot do everything', 'Listen to complaints from clients and staff'],
        ['Set pay that does not reward cutting corners', 'Test the controls themselves from time to time']
      ] } },
      { h3: 'Delegation' },
      { p: 'A person in charge of hundreds cannot read every email. Supervisors may **delegate** the daily checks to others. What they cannot hand over is the **responsibility**. A supervisor who delegates should pick capable people, tell them how to prevent and detect breaches, give them time and authority, and check that they are doing it.' },
      { trap: 'Both "the head of the division delegated, so is not responsible" and "the head is responsible, so has automatically violated IV(C)" are wrong. Responsibility stays, but violation depends on whether the head made reasonable efforts, including choosing, instructing and checking the delegate.' },
      { key: 'Anyone with authority over others’ work is a supervisor; the duty is reasonable effort to prevent and detect breaches, and delegating the task never delegates the responsibility.' }
    ] },

    { id: 'compliance-system', h: 'IV(C): adequate procedures, incentives and saying no', los: [0, 1], blocks: [
      { p: 'A supervisor works through a **compliance system**: the written rules, the people who run them, and the checks that show they are followed. The supervisor should know what a sound system needs, and should judge it adequate only if it meets regulatory requirements, generally accepted industry practice and the demands of the Code and Standards.' },
      { h3: 'What an adequate system contains' },
      { list: [
        '**Clear written procedures**, in a manual that is easy to find and to understand and is suited to the firm’s business.',
        '**A compliance officer** with authority, independence and direct access to senior management.',
        '**A map of who supervises whom**, with duties separated so that people do not check their own work.',
        '**What is allowed, what is not, and how to report concerns**, together with the consequences of breaking the rules.',
        '**Checks and balances**: approvals, limits, exception reports and testing.'
      ] },
      { p: 'A manual is a start, not a system. Once procedures exist, the supervisor must keep them alive: hand them to everyone, train people, send reminders, update them as laws and products change, include conduct in performance reviews, test whether people comply, and act when they do not.' },
      { p: 'A **code of ethics** and **compliance procedures** do different jobs. The first states principles: honesty, clients first. It should be short, so that people remember it. The second holds detailed rules, such as how many days in advance to seek approval for a personal trade. Merging both into one huge legal document tends to bury the principles.' },
      { h3: 'Incentive structures' },
      { p: 'Pay is a control too, for good or ill. If a sales team earns bonuses only for the volume of one costly product, the pay plan argues against the manual every day. A supervisor should look at what people are really rewarded for, and press for pay that counts client outcomes and good conduct as well as revenue.' },
      { table: { caption: 'How pay design changes behaviour', head: ['Pay design', 'What it encourages', 'A better design'], rows: [
        ['Bonus on product volume alone', 'Selling whatever pays, suitable or not', 'Include suitability reviews and client retention'],
        ['One-year profit only', 'Hidden risk that appears later', 'Defer part of the bonus and allow it to be reclaimed'],
        ['Compliance staff paid on desk profit', 'Quiet approval', 'Pay them on the quality of their work, set outside the desk'],
        ['Last place each quarter is dismissed', 'Hiding mistakes', 'Reward early reporting of errors']
      ] } },
      { h3: 'When the system is missing or inadequate' },
      { p: 'Suppose you are promoted and find that the controls are weak. You should tell your managers what is wrong and recommend how to fix it. If the gap is such that nobody could supervise properly, you should **decline the supervisory role in writing** until the firm adopts reasonable procedures. Taking the title and hoping is not an option.' },
      { fig: { type: 'flow', title: 'Offered a supervisory role? Check the system first', steps: [['Read the system', 'Manual, reports, staffing, past breaches'], ['Adequate?', 'If yes, accept and run it actively'], ['If not, say so', 'List the gaps and the fixes'], ['Still not fixed?', 'Decline supervision in writing'], ['Accept later', 'Once reasonable procedures are in place']] } },
      { p: 'Declining the supervisory part does not always mean refusing the whole job. A member might stay as a portfolio manager while someone else, or nobody yet, takes the supervisory duty. What matters is that the refusal is written and clear, and that the member does not act as a supervisor in the meantime.' },
      { trap: 'Three weaker answers often sit beside "decline in writing": "accept and write new procedures over time", "accept but inform the regulator", and "resign". The guidance asks for the written refusal until the system is adequate. Resigning is not automatically required.' },
      { key: 'An adequate system is written, taught, staffed, tested, enforced and backed by sensible pay; without one, recommend fixes and decline supervision in writing until they are made.' }
    ] },

    { id: 'finding-a-violation', h: 'IV(C): what to do on finding a violation', los: [0, 1], blocks: [
      { p: 'At some point a supervisor learns that something is wrong. The exam loves this moment, because the natural human response is to have a quiet chat, accept an apology and move on. That is not enough. The supervisor must act promptly to find out **how far the problem goes** and make sure that it is **not repeated**.' },
      { fig: { type: 'flow', title: 'Responding to a suspected violation', steps: [['1. Act now', 'Do not wait for the annual review'], ['2. Contain', 'Limit or closely watch the person'], ['3. Investigate', 'How much, how long, who else?'], ['4. Escalate', 'Compliance, senior managers, legal'], ['5. Put right', 'Clients made whole, reports corrected'], ['6. Prevent', 'Fix the control that failed']] } },
      { list: [
        '**Act now.** Every day of delay is a day on which clients may be harmed again.',
        '**Contain.** While facts are gathered, raise the level of supervision or limit the person’s activity: no trading, no client contact, or leave. This protects clients and does not presume guilt.',
        '**Investigate.** Look at the full extent: other accounts, earlier periods, colleagues. The supervisor may use compliance or an independent team, and must follow it through.',
        '**Escalate and record.** Tell compliance and senior management, keep written records, and find out whether the law requires a report to a regulator.',
        '**Put right.** Correct records, repay clients where they lost and apply the firm’s sanctions fairly.',
        '**Prevent.** Ask which control failed and change it.'
      ] },
      { h3: 'What is not enough' },
      { p: 'Four responses look responsible but fall short when they stand alone. **Talking to the employee** finds out only what the employee chooses to say. **A warning** assumes that you know the extent. **A promise to stop** is not a control. **Telling your own boss** moves the news, but the supervisor still has to see that the matter is investigated and contained.' },
      { eg: 'If you find one leaking pipe in a building, you do not only wipe the floor. You shut the valve, check the other floors, repair the damage and ask why the pipe burst.' },
      { trap: 'Look for the story in which a supervisor "immediately spoke with the analyst, obtained a written assurance and informed the chief executive". Three positive verbs, and still a violation, because nobody investigated and nobody limited the analyst’s activity.' },
      { key: 'On finding a violation: act at once, contain the person, investigate the full extent, escalate, put clients right and repair the control; a warning or a promise alone is not enough.' }
    ] },

    { id: 'supervisor-cases', h: 'IV(C): five worked cases', los: [0, 1], blocks: [
      { worked: { title: 'Case 14: the forged approvals', setup: 'Oliver Achterberg, CFA, heads a division of 140 people at Pellworth Trust. He delegates daily checks to eight trained team leaders, with written instructions and a monthly report to him, which he reads and tests by sampling files. One adviser forges client signatures on three forms using a method that passes every check. A client complaint reveals it, and Achterberg suspends the adviser that day and orders a full review. **Question:** did he breach IV(C)?',
        steps: [
          'Is he a supervisor of the adviser? Yes, although two levels separate them.',
          'Prevent: written procedures, training and trained delegates.',
          'Detect: monthly reports, which he reads, and his own sampling.',
          'Delegation: he instructed the team leaders and checked their work.',
          'Response: fast, with containment and a full investigation.'
        ],
        answer: '**Verdict: no violation.** The adviser broke the rules despite reasonable efforts. IV(C) is not a guarantee that nobody will ever cheat. Next, he should see whether the signature check can be made stronger.' } },
      { worked: { title: 'Case 15: a stern warning', setup: 'Hana Kobayashi, CFA, manages twelve advisers. She finds that one of them, Reuben, moved a retired client into a costly note that did not suit her. Hana tells him to stop, has him sign a promise and emails the chief executive. She plans to look at his files at year end, seven months away. In the meantime he does the same to four more clients. **Question:** was her response enough?',
        steps: [
          'Speed: she spoke to him at once, which is good but is only the first step.',
          'Extent: she did not check his other clients. One case found by chance is a reason to look for others.',
          'Containment: he kept full freedom to trade for clients.',
          'Escalation: telling the chief executive was right, but it did not discharge her own duty.',
          'Result: the four later clients illustrate the gap. Even without them, her response would have been inadequate.'
        ],
        answer: '**Verdict: violation.** **She should have** required approval for all his trades, or stopped them, had every account of his reviewed immediately, involved compliance, arranged for the client to be put right, and asked why no suitability check had stopped the trade.' } },
      { worked: { title: 'Case 16: promoted into a gap', setup: 'Zenith Harbour offers Nikhil Rao, CFA, the post of head of its fast-growing trading desk. He learns that it has no written procedures, no personal trading rules and no compliance officer. He tells the chief executive over coffee that this worries him. She answers, "You can build all that as you go." He starts on Monday. **Question:** what does IV(C) ask of him?',
        steps: [
          'Is the system adequate? No. There are no rules and there is no one to run them.',
          'Did he raise it? Only in conversation, without a list of fixes.',
          'Can he supervise? With no rules or reports he has nothing with which to prevent or detect breaches.',
          'Good intentions: planning to build controls later leaves clients and the firm unprotected now, while he carries the supervisor’s responsibility.'
        ],
        answer: '**Verdict: accepting on Monday is a violation.** **He should have** written to the chief executive, set out the gaps and the procedures needed, and declined supervisory responsibility until they were adopted. He could help to write them, or trade, in the meantime without supervising the desk.' } },
      { worked: { title: 'Case 17: fourteen flags and a bonus plan', setup: 'Beatriz Lobo, CFA, supervises a sales desk paid entirely on volume of a new structured product. The firm has a full manual and an automatic report of sales to clients over 75. The report has flagged the same salesperson 14 times in two months. The system shows that Beatriz marked each report "reviewed" within seconds. She says the system belongs to compliance. **Question:** is a complete manual a defence?',
        steps: [
          'The system on paper is good, and the report did its job.',
          'Her part of the system was to read the report and ask questions. Marking without reading is not reviewing.',
          'Fourteen flags on one person are a loud warning. A reasonable supervisor would have looked after the first few.',
          'The pay plan made breaches more likely. Knowing that, she should have watched more closely and pressed for a change.',
          'Compliance staff support supervisors. They do not take over their duty.'
        ],
        answer: '**Verdict: violation.** Procedures that nobody uses do not protect anybody. **She should have** opened the flagged sales, limited the salesperson, asked for a review of every sale to older clients, and recommended a bonus that counts suitability.' } },
      { worked: { title: 'Case 18: "he is not one of us"', setup: 'Marguerite Aubry, CFA, signs off reports by Felix, an economist who holds no charter. A colleague tells her that Felix’s last two reports contain pages lifted from another bank. She replies that Felix is not a member, so the Code does not apply to him, and that plagiarism is a matter for human resources. **Question:** is she right?',
        steps: [
          'Felix is not personally bound by the Standards. That part is true.',
          'She is bound, and she has authority over his work. IV(C) requires her to see that people under her authority act in line with the Code and Standards as well as the law.',
          'She has a specific warning and has done nothing with it.',
          'Her own exposure: signing off copied work also raises I(C) on misrepresentation.'
        ],
        answer: '**Verdict: violation.** **She should have** withdrawn the reports while they were checked, reviewed his earlier work, told her managers and compliance, corrected the published pieces, and introduced a source check before sign-off.' } },
      { h3: 'Procedures to recommend' },
      { p: 'If a question asks what a supervisor or firm should adopt, match the fix to the failure. Rules missing: write them and appoint a compliance officer. Rules unknown: train and remind. Rules ignored: test, discipline and reflect conduct in reviews. Rules fighting the pay plan: change the pay plan. Rules in place but nobody checks: assign named reviewers and test them.' },
      { key: 'The verdict on a supervisor depends on effort before the breach and action after it, not on whether a breach happened.' }
    ] },

    { id: 'telling-apart', h: 'Telling the Standards apart when facts overlap', los: [0], blocks: [
      { p: 'Level II answer choices often name several Standards. One act can breach more than one, and you need to know which fits best. Other chapters teach the others in full. This table shows only where each border with Standard IV runs.' },
      { table: { caption: 'Standard IV and its neighbours', head: ['Fact in the story', 'Best fit', 'Neighbour to rule in or out'], rows: [
        ['Gift that could sway your opinion', 'I(B) Independence and Objectivity', 'IV(B) if it works as pay or conflicts with the employer’s interest'],
        ['Client promises you a private bonus', 'IV(B)', 'III(B) if other clients are then treated worse'],
        ['Referral fee from another firm', 'VI(C) Referral Fees', 'IV(B) if it also conflicts with your employer'],
        ['Board seat or shares that could bias you', 'VI(A) Avoid or Disclose Conflicts', 'IV(B) if you are paid, IV(A) if it takes your time or competes'],
        ['Taking a client list to a new firm', 'IV(A)', 'III(E) if private client details are revealed'],
        ['Staff member breaks the law', 'I(A) for that person', 'IV(C) for the manager, I(A) if the manager knowingly helped'],
        ['Copying the old firm’s report', 'IV(A)', 'I(C) if presented as fresh work, V(C) for missing records']
      ] } },
      { h3: 'Consent, disclosure and declining' },
      { p: 'The Standards use different remedies, and mixing them up is an easy way to lose a mark. Competing work under IV(A) needs the employer’s **consent**. Extra pay under IV(B) needs **written consent from all parties**. Conflicts under VI(A) need avoidance or full **disclosure** to clients and the employer. An inadequate system under IV(C) calls for a **written refusal** to supervise.' },
      { tip: 'A short memory line: **A** ask before you compete, **B** both sides in writing, **C** check, contain and correct.' },
      { key: 'Name the duty that the act touches most directly, then ask which remedy that Standard requires: consent, written consent from all, disclosure, or written refusal.' }
    ] },

    { id: 'vignette', h: 'Putting it together: a vignette worked question by question', los: [0, 1], blocks: [
      { p: 'Here is a full story in exam style. Read it once for the people and dates, then follow the reasoning on each of five questions. Unless the text says otherwise, everyone is bound by the Code and Standards.' },
      { h3: 'The vignette: Marchmont Ridge' },
      { p: 'Saskia Verhoeven, CFA, is head of credit at Marchmont Ridge Asset Management and supervises nine people. **Julian Mbeki**, CFA, one of her portfolio managers, signs a contract on 10 June to join a competitor, Calder Point. His last day at Marchmont is 30 June. His Marchmont contract has a confidentiality clause but no non-compete or non-solicitation clause.' },
      { p: 'On 14 June Mbeki phones the trustees of three pension clients. He tells them that he is leaving and that "a smaller firm might suit you better from July". On 28 June he copies the client contact file to a personal drive. At Calder Point a lawyer tells him to delete it unopened, and he does. In August he finds the offices of two other former clients in a public charity register and calls to introduce Calder Point.' },
      { p: '**Teresa Quiroga**, CFA, manages a $40 million endowment at Marchmont, among other accounts. Its chair offers her a personal payment of $12,000 if the portfolio beats its benchmark by 2 percentage points this year, and sets out the terms in a signed letter. Quiroga emails the letter to Verhoeven. Verhoeven replies by email: "Approved on these terms. I will review your allocations each month." Quiroga then accepts.' },
      { p: 'Verhoeven delegates the daily checks on all trades, his own included, to **Owen Pritchard**, a senior trader who is not a CFA charterholder or candidate. She gives him no instructions. In May a report shows that Pritchard bought bonds for himself just before client orders on three occasions. Verhoeven speaks to him the same day. He says it was a coincidence. She puts a note in his file and decides to raise it at his December review.' },
      { p: 'In July the chief executive asks Verhoeven to supervise a new digital asset desk as well. It has traders and clients but no written procedures. She telephones to say that she is uneasy, then takes over the desk the following week, planning to draft rules by the end of the year.' },
      { h3: 'The questions' },
      { worked: { title: 'Question 1: Mbeki’s actions in June', setup: 'Which of these breached IV(A): signing with Calder Point on 10 June, the calls on 14 June, the copying on 28 June?',
        steps: [
          'His last day is 30 June, so all three took place while he was employed.',
          'Signing a contract is preparation. It takes nothing from Marchmont. Allowed.',
          'The calls suggested that clients move to a smaller firm from July. That is solicitation. Not naming Calder Point does not matter.',
          'The copying took firm property and confidential information. The breach was complete on 28 June. Deleting it later was right, but it does not undo it.'
        ],
        answer: '**The calls and the copying breached IV(A); signing did not.** He should have kept silent with clients, handed over his accounts and taken nothing.' } },
      { worked: { title: 'Question 2: Mbeki’s calls in August', setup: 'Did calling two former clients in August breach IV(A)?',
        steps: [
          'August is after the last day, so the general bar on soliciting has ended.',
          'He has no non-compete or non-solicitation clause.',
          'The contact details came from a public register, not from the deleted file.',
          'The story does not show him using private details such as holdings or fees.'
        ],
        answer: '**No violation.** The June breach stands, but it does not make the August calls improper. Judge each act alone.' } },
      { worked: { title: 'Question 3: Quiroga’s bonus', setup: 'Did Quiroga comply with IV(B)?',
        steps: [
          'The payment could conflict with Marchmont’s interest, because it rewards favouring one account. IV(B) applies.',
          'The client’s side: a signed letter with amount, trigger and period.',
          'The employer’s side: an email from her supervisor that approves those terms. An email can be kept and produced, so it counts as writing.',
          'Timing: she accepted only after the approval.',
          'Monitoring: the monthly allocation review addresses the risk to other clients. She must still treat them fairly under III(B).'
        ],
        answer: '**She complied.** The trap is to assume that performance pay from a client is banned. It is allowed with full written consent beforehand.' } },
      { worked: { title: 'Question 4: Verhoeven and Pritchard', setup: 'Did Verhoeven meet her duty under IV(C) in handling Pritchard?',
        steps: [
          'Pritchard is not bound by the Code himself, but he works under her authority, so IV(C) covers her oversight of him.',
          'Delegation: allowed, but she gave no instructions. She also left him to check his own trades.',
          'Detection: the report showed three personal trades ahead of clients. The information reached her.',
          'Response: a same-day talk and a note. There was no investigation of other trades, no limit on his trading, no report to compliance and a wait until December.'
        ],
        answer: '**She violated IV(C), both before and after the report.** She should have suspended his personal trading and checking role, had all his trades reviewed at once, told compliance, compensated any clients who lost out and split the checking duty from trading.' } },
      { worked: { title: 'Question 5: the digital asset desk', setup: 'What should Verhoeven have done when asked to supervise the new desk?',
        steps: [
          'The desk already has clients and traders but no written procedures, so the system is plainly inadequate.',
          'A phone call shows concern, but it is neither written nor a refusal.',
          'Taking over and writing rules later means that she accepts responsibility she cannot discharge.'
        ],
        answer: '**Decline the supervisory responsibility in writing until reasonable procedures are adopted**, and recommend what they should contain. Accepting made it a second violation of IV(C).' } },
      { p: 'Notice the pattern. Three of the acts judged here were perfectly proper: signing the new contract, the August calls and the bonus. Candidates who treat every uneasy moment as a breach lose as many marks as those who excuse everything. The facts that decided each answer were small: a date, a source, an email, a missing instruction.' },
      { key: 'Split the story into single acts, fix the date and the consent for each, apply the right part of Standard IV, and let clients and the law override loyalty where they must.' }
    ] }
  ],
  recap: [
    'Standard IV has three parts: loyalty to the employer, written consent for additional compensation, and the responsibilities of supervisors.',
    'The law and market integrity come first, then clients, then the employer, then yourself.',
    'Competing work on the side needs the employer’s agreement beforehand on the services, the duration and the pay.',
    'Contractors and interns owe loyalty too, with the agreement deciding the detail for contractors.',
    'You may prepare to leave while employed, but not solicit clients or prospects, copy files or work for the new firm before the last day.',
    'Work made for the firm belongs to the firm, even if you built it at home; your skill and general experience go with you.',
    'After leaving you may contact former clients using public sources, subject to confidentiality and any contract you signed.',
    'A cheerful social media post that invites clients to follow you is solicitation if it goes out before your last day.',
    'Whistleblowing is justified when it clearly aims to protect clients or the market, and not when it serves money or revenge.',
    'Outside rewards that could conflict with your job need complete, prior, written consent from the employer and the payer.',
    'A supervisor is anyone with authority over others’ work, and must make reasonable efforts to prevent and detect breaches.',
    'Tasks can be delegated, but responsibility cannot.',
    'If the compliance system is inadequate, recommend fixes and decline supervision in writing until they are adopted.',
    'On finding a violation, act promptly, contain, investigate, escalate, put clients right and repair the control; a warning alone is not enough.'
  ],
  formulas: [],
  glossary: [
    ['Additional compensation', 'Any reward from outside your employer, in money or in kind, linked to your professional work or position.'],
    ['Checks and balances', 'Controls that stop one person from acting without another person’s review.'],
    ['Code of ethics', 'A short statement of principles that guides conduct, separate from detailed compliance rules.'],
    ['Compliance officer', 'The person with authority to run and enforce a firm’s compliance system.'],
    ['Compliance procedures', 'The detailed written rules and checks that put legal and ethical duties into daily practice.'],
    ['Containment', 'Limiting or closely watching a person’s activity while a suspected breach is investigated.'],
    ['Delegation', 'Passing supervisory tasks to someone else while keeping the responsibility.'],
    ['Exception report', 'An automatic list of transactions that fall outside set limits and need a person to look at them.'],
    ['Incentive structure', 'The way pay, bonuses and promotion reward certain behaviour.'],
    ['Independent contractor', 'A person engaged under an agreement to deliver work, often for several customers, rather than as an employee.'],
    ['Independent practice', 'Providing for pay a service that your employer also offers.'],
    ['Non-compete clause', 'A contract term that limits working for or as a competitor for a period after leaving.'],
    ['Non-solicitation clause', 'A contract term that bars approaching the old firm’s clients or staff for a period after leaving.'],
    ['Solicitation', 'Any communication that encourages a client or prospect to move their business.'],
    ['Supervisor', 'Anyone with authority over or responsibility for the work of others, whatever the title.'],
    ['Termination policy', 'A firm’s rules on how departures are announced, accounts handed over and property returned.'],
    ['Whistleblowing', 'Reporting an employer’s wrongdoing to someone able to act on it, to protect clients or the market.'],
    ['Written consent', 'Agreement in a form that can be kept and produced later, such as a letter or email.']
  ],
  checks: [
    ['200e6*96/100 - 200e6*88/100', '16,000,000'],
    ['200e6*0.08*0.015', '240,000'],
    ['5e6*1.11 - 5e6*1.08', '150,000'],
    ['(0.11-0.08)*0.1*5e6', '15,000'],
    ['3000*4', '12,000'],
    ['11-8', '3']
  ]
});
