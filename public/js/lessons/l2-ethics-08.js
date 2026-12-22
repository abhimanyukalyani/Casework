/* Level II Ethics, Learning Module 8: Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate.
   Original teaching text written for this site. The Standards are explained in our own words, with invented people and firms. */
LESSON('r2-ethics-08', {
  minutes: 70,
  why: 'Standard VII is the one Standard about CFA Institute itself: how you behave in its programmes, and how you describe your connection to it. It already applies to you, because it binds candidates from the day they enrol. The rules are few and precise, so the marks are there to be taken, but the exam hides the answer in small wording differences. This chapter teaches both parts, works through twelve invented cases, and gives you a large table of right and wrong wordings.',
  before: ['r1-ethics-09', 'r2-ethics-01'],
  outcomes: [
    'Apply Standard VII(A) to specific situations: decide whether someone’s conduct in a CFA Institute programme, exam or volunteer role is acceptable, and explain why',
    'Apply Standard VII(B) to specific situations: decide whether a reference to membership, the CFA designation or candidacy is accurate, and correct it if it is not',
    'Recommend practices and procedures that individuals and firms can use to prevent violations of Standard VII'
  ],
  sections: [
    { id: 'map', h: 'The map: two rules and who they bind', los: [0, 1], blocks: [
      { p: 'The other Standards look outward, to clients, markets and employers. **Standard VII** looks inward, to the organisation that runs the programme and to the people who belong to it. It has two parts. One is about what you **do** in connection with CFA Institute. The other is about what you **say** about your connection with it.' },
      { fig: { type: 'sides', title: 'Standard VII in one picture', left: ['VII(A) Conduct in the programmes', ['What you do', 'Exams, exam security, volunteering, membership', 'Test: could this damage the good name of the Institute or the charter, or make an exam less fair or less secure?']], right: ['VII(B) References to the Institute, the designation and the programme', ['What you say or write about your status', 'Letters after a name, CVs, web pages, brochures, speech', 'Test: is it true today, and does it stop short of promising more than the charter means?']] } },
      { def: ['Covered person', 'Anyone who must follow the Code and Standards. In practice that means members of CFA Institute, charterholders among them, and candidates in the CFA Program.'] },
      { p: 'Why does the Institute need a Standard to protect itself? Because a charter is only a signal. An employer or a client cannot test your knowledge directly, so they rely on the letters. If exams leak, or if people who never earned the letters use them, the signal stops meaning anything. Everyone who earned it honestly loses, and so do the clients who trusted it.' },
      { h3: 'Three points that decide who is caught' },
      { list: [
        '**Candidates are bound in full.** There is no lighter version for people who have not finished. A Level I candidate who leaks a question breaks the same rule as a charterholder who does.',
        '**People outside the programme are not bound.** A flatmate or a prep company’s receptionist who has never enrolled cannot violate the Standards. In a case, check the status of each person before you give a verdict. The member or candidate who helped them is still caught.',
        '**It covers every programme the Institute runs, not only the CFA exams.** Certificates, other designations, scholarship schemes, committees and local society events that a member takes part in all count.'
      ] },
      { p: 'Standard VII often overlaps with others. A false CV line can break VII(B) and also the rule against misrepresentation in Standard I. Forged papers sent to the Institute can break VII(A) and also the rule on personal misconduct. Those rules belong to the chapter on Standard I. Choose VII when the facts are about the programme or the designation, unless the question names another Standard.' },
      { trap: 'Do not assume that Standard VII needs a client to be harmed, or needs the person to gain anything. A leaked question that nobody used is a violation. So is a set of letters that nobody noticed.' },
      { key: 'VII(A) judges what you do in Institute programmes and VII(B) judges what you say about your status; both bind members and candidates alike, with no need for harm or gain.' }
    ] },

    { id: 'conduct', h: 'VII(A): what the conduct rule asks', los: [0], blocks: [
      { p: 'Here is the duty in plain words. **As a member or candidate, do nothing that weakens the good name of CFA Institute or its designations, and nothing that makes its programmes less honest, less reliable as a test, or less secure.** Three different things are being guarded: reputation, fairness and security.' },
      { p: 'The rule is broad on purpose, because new ways to cheat keep appearing. Always ask what the act does to those three things. Six kinds of conduct come up again and again.' },
      { table: { caption: 'The six families of conduct that break VII(A)', head: ['Family', 'What it looks like', 'What it damages'], rows: [
        ['Cheating', 'Giving or taking help during an exam; looking at another screen; reading notes in a break', 'Fairness: the result no longer measures the candidate'],
        ['Breaking the testing rules', 'Keeping a phone; using a calculator that is not approved; ignoring staff instructions', 'Security, even when no advantage was gained'],
        ['Leaking', 'Passing on questions, topics, formulas or marking details that have not been made public', 'Fairness and security for everyone who sits later'],
        ['Dodging the controls', 'Sitting for someone else; opening a second account while suspended; taking notes out of the room', 'Security'],
        ['Lying to the Institute', 'False reasons for a deferral; invented work experience; untrue conduct statements', 'Reputation and the worth of the charter'],
        ['Trading on the connection', 'Using a volunteer post, a member list or a committee seat to win business', 'Reputation: the post exists for the profession, not for you']
      ] } },
      { p: 'Notice that intent matters less than you might expect. Someone who forgets that a phone is in a pocket has still broken a testing rule. The penalty may be gentler, but there was a violation. Asking is also as bad as telling: a candidate who begs a friend for questions is trying to undermine the exam, whether or not the friend gives in.' },
      { h3: 'What happens afterwards' },
      { p: 'A breach of the exam rules can lead to dismissal from the test centre, a voided result, and suspension from the programme or removal from it. The Institute’s conduct staff investigate, because exam misconduct is a professional conduct matter. The first chapter of this subject describes that process.' },
      { key: 'VII(A) is a broad rule: cheating, rule-breaking, leaking, dodging controls, lying to the Institute and trading on the connection all break it, whether or not they worked.' }
    ] },

    { id: 'after-exam', h: 'Exam security: what you may and may not say afterwards', los: [0], blocks: [
      { p: 'Most candidates never think of cheating, but many do talk. This is the part of VII(A) that honest people break by accident.' },
      { p: 'The principle is simple. **Everything about a live exam is confidential until CFA Institute itself makes it public.** That covers much more than the wording of a question. It covers which topics appeared, which did not, how heavily each was tested, which formulas were needed and what the answers were.' },
      { p: 'Why so strict? Exams are given over a window of several days, in many places, and questions may be used again. If you say on Tuesday that a topic was absent, someone sitting on Friday can skip it. Their result then says less about what they know. Topics that were **missing** are just as useful to a later candidate as topics that were present.' },
      { def: ['Confidential exam information', 'Anything about the content, coverage, answers or marking of an exam that CFA Institute has not released to the public itself. It stays confidential even if someone else has already leaked it.'] },
      { h3: 'What is free to discuss' },
      { list: [
        '**Anything already public.** The curriculum, the published topic weights, the outcomes, official practice material you are entitled to use, and textbooks are open. Study groups are fine and always were.',
        '**Your feelings and your experience.** You may say that it was hard, that you were short of time, that the room was cold or that you are glad it is over.',
        '**Your own result.** You may tell people that you passed or did not pass, as long as it is true.',
        '**Your opinion of the exam in general.** You may say it is too long, too costly or badly scheduled. The next section but one returns to opinions.'
      ] },
      { p: 'In this table "topic X" and "formula Y" stand in for real names, so nothing here describes a real paper.' },
      { table: { caption: 'After the exam: the comment, the verdict and the reason', head: ['What the candidate says', 'Verdict', 'Reason'], rows: [
        ['"That was the hardest six months of my life. I need a holiday."', 'Allowed', 'A feeling, with no content'],
        ['"I found it harder than the practice papers."', 'Allowed', 'A general view of difficulty that points to no topic'],
        ['"The published weight for topic X is high, so I would start there."', 'Allowed', 'Rests only on public information, and is not presented as a report from the exam room'],
        ['"I passed Level II!"', 'Allowed', 'A true statement of your own result once results are released'],
        ['"Staff at my centre were slow at check-in."', 'Allowed', 'A complaint about service, not about content'],
        ['"Do not bother with topic X. It never came up."', 'Forbidden', 'Reveals an absence, which is just as helpful as a presence'],
        ['"Make sure you know formula Y. Trust me."', 'Forbidden', 'A hint from someone who has just sat the exam tells the listener what was tested'],
        ['"I will not name topics, but my weekend on chapter Z paid off."', 'Forbidden', 'The disclaimer does not help; the message still names the content'],
        ['"For the one about the pension fund, did you get B?"', 'Forbidden', 'Discusses a specific question and its answer, even though both people sat the exam'],
        ['"Someone has already posted the questions, here is the link."', 'Forbidden', 'Spreads a leak; earlier publication by a third party does not release the content'],
      ] } },
      { trap: 'Two excuses that fail: "I only told one friend" and "we had both already sat it". The rule does not count listeners, and it does not switch off between two people who saw the same paper. A private chat is still a disclosure, and chats get forwarded.' },
      { p: 'What if a friend starts telling you? Stop them. You break the rule if you ask for the content or use it. If it reaches you uninvited, do not read on, do not pass it along, and tell the Institute, which asks people to report leaks and has a channel for doing so.' },
      { eg: 'Think of a thriller that opened last night. "I loved it" and "the seats were awful" spoil nothing. "The gardener is innocent" spoils the film even though it does not say who did it. Naming what is absent narrows the answer.' },
      { tip: 'A quick self-test before you post. Would a candidate sitting tomorrow study differently after reading this? If yes, delete it.' },
      { key: 'You may share feelings, your own true result and public information; you may never share what was tested, what was missing, which formulas were needed or how questions were answered.' }
    ] },

    { id: 'exam-day', h: 'Exam-day rules and honest dealings with the Institute', los: [0], blocks: [
      { p: 'Candidates agree to a set of testing policies when they register. **Breaking a testing policy is itself a VII(A) violation.** You do not need to show that it helped the candidate. Even harmless-looking scratch paper folded into a pocket counts.' },
      { p: 'The detailed lists change, so read the current policies on the Institute’s website before you sit. The kinds of rule below are stable.' },
      { table: { caption: 'Exam-day rules by stage, and the purpose of each', head: ['Stage', 'What is expected', 'Why the rule exists'], rows: [
        ['Arrival', 'Bring the required identity document; give true details; treat staff and other candidates with respect', 'The person tested must be the person registered'],
        ['Going in', 'Leave phones, watches, bags, notes and your own paper outside; bring only permitted items such as an approved calculator', 'Devices can store notes or record questions'],
        ['During the exam', 'Work alone; keep your eyes on your own screen; do not talk; use only the writing material that the centre provides', 'Every answer must be the candidate’s own'],
        ['Breaks', 'Follow the centre’s limits; do not open study material, use a phone where that is barred or discuss the exam', 'A break is still part of the exam'],
        ['Finishing', 'Stop when time is up; hand back every sheet or board; carry nothing out', 'Notes made in the room can hold exam content'],
        ['Afterwards', 'Say nothing about content; wait for the official result; report it truthfully', 'Later candidates deserve the same test']
      ] } },
      { p: 'Two points cause trouble. The first is **looking**. You need not copy an answer to break the rule. Repeated glances at another screen are an attempt to gain help, and an attempt is enough. The second is **helping**. The person who tilts a screen so that a friend can read it is as guilty as the friend.' },
      { trap: 'A case may tell you that the candidate "had already finished" or "changed no answers". Those facts are bait. They speak to benefit, and VII(A) does not ask about benefit.' },
      { h3: 'Being truthful with the Institute' },
      { p: 'VII(A) also covers what you tell the Institute itself. You must be honest on enrolment and scholarship forms, in requests to move an exam, in the work experience you claim when you apply for the charter, and in the yearly conduct statement. A lie here attacks the programme from inside, because the Institute has to rely on what people say.' },
      { key: 'Any breach of a testing policy or any false statement to the Institute violates VII(A), whether or not it brought an advantage.' }
    ] },

    { id: 'opinions-volunteers', h: 'Opinions, volunteers and the use of membership', los: [0], blocks: [
      { h3: 'You are free to disagree' },
      { p: '**You may criticise CFA Institute in public.** You can say that fees are too high, that the curriculum misses something, that a position it takes on regulation is wrong, or that a policy is unfair. None of this breaks VII(A). An honest opinion does not make a programme less fair or less secure.' },
      { p: 'Three limits apply. The opinion must not carry **confidential content** ("the exam is unfair, for example there were four questions on topic X"). Statements of fact inside the criticism must be **true**, because an invented figure is a misrepresentation. And the manner matters: threats or abuse aimed at staff are conduct, not opinion.' },
      { h3: 'Volunteers see more, so they owe more' },
      { p: 'Members help to write questions, grade answers, set the passing standard, run local societies and sit on advisory groups. People in these roles may see questions, marking guides, scores and private debates. All of it stays inside. It makes no difference that the volunteer is unpaid or that the exam is over.' },
      { p: 'A volunteer may state the role as a plain fact, such as "I have served as an exam grader". What is not allowed is to **suggest that the role gives an edge**: that a tutoring client will learn what graders look for from the inside, or that a fund is safer because its manager sits on a committee.' },
      { table: { caption: 'What a volunteer may say', head: ['Statement', 'Verdict', 'Reason'], rows: [
        ['"I volunteer as an exam grader for CFA Institute."', 'Fine', 'A true fact with no claim attached, provided the terms of the role allow it to be made public'],
        ['"Most candidates in this grading round missed part C."', 'Violation', 'Reveals both the question and how people did'],
        ['"Use the published outcomes and past material the Institute has released."', 'Fine', 'Public information that any teacher could give']
      ] } },
      { h3: 'Membership is not a sales channel' },
      { p: 'The last limit concerns **using the connection for private gain**. Member lists, society events, committee papers and early sight of draft standards are given to you for a professional purpose. Turning them into sales leads, or steering society decisions to favour your firm, trades on the good name of the Institute. Ordinary networking is fine.' },
      { trap: 'Do not mark criticism as a violation because it is harsh or embarrassing to the Institute. Look for leaked content or false facts. If there are none, the answer is "no violation".' },
      { key: 'Honest criticism is allowed; leaking what a volunteer role shows you, or using a role or a member list to win business, is not.' }
    ] },

    { id: 'cases-a', h: 'Worked cases on VII(A)', los: [0], blocks: [
      { p: 'Each case follows the same path. Is the person bound? What exactly did they do or say? Does it touch fairness, security, honesty with the Institute or its good name? Then comes the verdict and what they should have done. All people and firms are invented.' },
      { worked: { title: 'Case A1: the training manager’s feedback form', setup: 'Oduya Brandt Asset Management pays exam fees for its staff. Its training manager, Lorcan Teague, is a charterholder. After each exam he asks staff to fill in a form with the heading "Which topics deserved more of our revision time, now that you have seen the paper?" Sunniva Aas, a Level II candidate, fills it in truthfully. Has anyone violated VII(A)?',
        steps: [
          'Status: Lorcan is a member and Sunniva is a candidate, so both are bound',
          'What the form asks: not for questions, but for topics "now that you have seen the paper", which means exam coverage',
          'Coverage is confidential, and an internal form does not make it less so',
          'Sunniva disclosed it. Lorcan asked for it, and planned to pass it to future candidates',
          'The good motive, better training, does not change what was revealed'
        ],
        answer: '**Both violated VII(A).** Lorcan should have asked for feedback that involves no exam content, such as whether staff had enough study leave, and planned revision from the published weights. Sunniva should have left the question blank and told him why.' } },
      { worked: { title: 'Case A2: notes in the locker', setup: 'Halfway through his exam, Bastien Okoro takes a permitted break. He goes to his locker for a snack, sees his own summary cards and reads two of them. He then answers no question that relates to those cards. Did he violate VII(A)?',
        steps: [
          'He is a candidate, so he is bound',
          'The testing rules treat a break as part of the exam and bar study material until it is over',
          'Reading the cards is therefore a breach of a testing policy, and that alone violates VII(A)',
          'The fact that no question matched the cards is about benefit, which is not the test'
        ],
        answer: '**Violation.** Bastien should have left all study material at home, or kept it closed until he had finished and left the centre. Food in the break was fine; the cards were not.' } },
      { worked: { title: 'Case A3: the angry column', setup: 'Marguerite Falk, a charterholder, writes a newspaper column. She argues that the Institute charges too much, that it is slow to update its curriculum, and that its stance on a proposed fund rule is "plainly wrong". Her facts about fees come from the public website. Her employer’s compliance officer says she has damaged the Institute’s reputation. Has she violated VII(A)?',
        steps: [
          'She is a member, so she is bound',
          'The column gives opinions about cost, content and policy, which members are free to hold and publish',
          'Its factual claims are accurate and public, and nothing confidential is disclosed',
          'Embarrassment is not the same as harm to the integrity of a programme'
        ],
        answer: '**No violation.** She did nothing wrong. If she had backed the argument with an invented pass rate, that would be a misrepresentation; if she had described live questions, it would be a VII(A) breach.' } },
      { worked: { title: 'Case A4: the question writer who mentors', setup: 'Teodora Wynn volunteers to help develop exam questions. On Saturdays she mentors a small group of candidates for free. One asks about a topic on which she recently reviewed draft questions. She says, "I cannot tell you anything, but I would not go into the exam without being able to do that in your sleep." Is there a problem?',
        steps: [
          'She is a member, and she holds confidential information through a volunteer role',
          'She names no question, but the group knows what her role is',
          'Coming from her, special stress on one topic signals that it is likely to be tested',
          'So she has passed on confidential information by a hint, and no fee is needed for that to count'
        ],
        answer: '**Violation.** Teodora should have told the group that her role stops her from giving any guidance on emphasis, and pointed them to the published weights and outcomes. She should also check whether the terms of her role allow her to teach that level at all.' } },
      { worked: { title: 'Case A5: the member list', setup: 'Casimir Dunne is secretary of his local CFA society, which gives him access to the full contact list. His firm launches a bond fund. He emails every member an invitation to invest, sent from the society’s own address and signed "Secretary". The fund is suitable for many of them and the email describes it accurately. Assess his conduct.',
        steps: [
          'Casimir is a member acting in a society role connected with the Institute',
          'The list was given to him to run the society, not to sell funds',
          'Using the society’s address and his title lends the fund a backing that it does not have, all for his own firm’s gain',
          'The quality and accuracy of the offer do not cure this. The use of private contact data may raise separate legal issues'
        ],
        answer: '**Violation of VII(A).** He should have marketed the fund through his firm’s own channels and lists.' } },
      { worked: { title: 'Case A6: the scholarship form', setup: 'Ilse Mbeki applies for a scholarship that cuts the exam fee for people who pay their own costs. Her employer has already agreed to pay her fees, but the form asks and she ticks "no outside funding". She wins the scholarship and studies hard. She later passes with no help. Has she violated VII(A)?',
        steps: [
          'By the time she is in the programme she is a candidate, so she is bound',
          'She made a false statement to the Institute about one of its programmes',
          'That misleads the Institute and takes a place from someone who qualified',
          'Her honest exam result is beside the point, because the lie was about funding and not about answers',
          'The same facts also raise the misrepresentation and misconduct rules in Standard I'
        ],
        answer: '**Violation.** Ilse should have disclosed the employer’s offer and let the Institute decide. If her funding changed after she applied, she should have written to say so.' } },
      { p: 'Look across the six. The one "no violation" is the loudest behaviour. The violations are mostly quiet, well meant or pointless. Tone and motive are poor guides; content and duty are good ones.' },
      { key: 'Ask who is bound, what was done, and whether it touches fairness, security, honesty or reputation; ignore good motives, small audiences and the lack of any gain.' }
    ] },

    { id: 'status', h: 'VII(B): who may claim what, and when it stops', los: [1], blocks: [
      { p: 'Now to words. The duty in plain terms is this. **When you mention CFA Institute, membership, the CFA designation or your candidacy, say what is true and do not puff it up.** It covers print, screens and speech. So there are two checks. Is the status really held today? And is anything claimed for it that it does not prove? This section takes the first check, the next takes the second.' },
      { h3: 'Status 1: member' },
      { p: 'Membership has to be kept up. In general terms, a member must each year **complete the membership agreement and a professional conduct statement**, in which they answer questions about matters such as complaints or proceedings against them, and **pay the annual dues**. Miss any of these and the membership lapses. Some members do not hold the charter: they may say that they are members, but they may not use the letters.' },
      { h3: 'Status 2: charterholder' },
      { p: 'The charter is awarded to someone who has passed all three levels, has the required amount of relevant work experience, has met the membership requirements and has been approved. After that, the right to use the letters **depends on staying a member in good standing**. The exams never expire. The right to put CFA after your name can.' },
      { def: ['Lapse', 'The loss of active status when a member does not meet a yearly requirement. During a lapse the person may not claim membership or use the CFA designation. It ends when the Institute has reinstated them, not when they decide to pay.'] },
      { fig: { type: 'flow', title: 'From active to lapsed and back', steps: [['Active', 'Statement filed and dues paid: may use the letters'], ['Requirement missed', 'The deadline passes with the statement or the dues outstanding'], ['Lapsed', 'Remove the letters and any claim of membership everywhere'], ['Reinstated', 'The Institute confirms the status: the letters may return']] } },
      { p: 'After a lapse, a person may say truthfully that they **were** a member or **held** the charter in the past, and give the years. What they may not do is let a reader think that it is current. Using the letters after a lapse is treated as a VII(B) violation, so letting membership go is no way out of the rule.' },
      { p: 'Retiring from work does not by itself keep the letters alive either. A member who stops work should ask the Institute about its arrangements for retired members.' },
      { eg: 'A driving licence works the same way. Passing the test is a fact about your past that nobody can take away. If the licence runs out, you may still say that you passed in 2011, but you may not drive as if it were valid.' },
      { h3: 'Status 3: candidate' },
      { p: '**Candidate** also has a precise meaning. You are a candidate if the Institute has accepted your enrolment and you are either registered for a coming exam or have sat one and are waiting for the result. Someone who passed Level I two years ago and has not registered for Level II is **not** a candidate. Nor is someone who failed, or who chose not to sit, until they register again.' },
      { p: 'A person in one of those gaps may not be bound as a candidate that day, but the wording is still false. It misuses the designation, and it can count against them when they come back to the programme.' },
      { table: { caption: 'Five people and the truthful description of each', head: ['Situation', 'Candidate now?', 'What they may say'], rows: [
        ['Registered for the coming Level I exam', 'Yes', 'CFA Program candidate'],
        ['Sat Level II, no result yet', 'Yes', 'CFA Program candidate; passed Level I'],
        ['Passed Level I, not registered for anything', 'No', 'Passed Level I of the CFA Program'],
        ['Passed all three levels, charter not yet awarded', 'No', 'Passed all three levels of the CFA Program'],
        ['Bought the books, has not enrolled', 'No', 'Nothing about candidacy; "I plan to enrol" if asked']
      ] } },
      { p: 'There is **no partial designation**. Passing one level, or two, or even three gives you a true sentence for your CV. It does not give you letters. Nor may you give a date on which you expect the charter, because the award depends on exams not yet passed, experience not yet approved and a decision that is not yours.' },
      { trap: 'Passing Level III does not make anyone a charterholder. Someone with the pass, the experience and an application in the post still may not use the letters until the charter is awarded.' },
      { key: 'Letters need an awarded charter and current membership; "candidate" needs a live registration or a pending result; past levels may be stated as facts but never as part of a title.' }
    ] },

    { id: 'claims', h: 'VII(B): how to use the letters and what you may claim for them', los: [1], blocks: [
      { h3: 'Using the marks properly' },
      { p: 'Charterholders are encouraged to use the designation. It goes after the name: "Amara Lindholm, CFA". In a sentence, it describes something else: "Amara is a **CFA charterholder**", "the **CFA Program**", "the **CFA designation**". The Institute’s trademark guide asks people not to use the letters as a noun or in the plural, as in "she is a CFA" or "we employ six CFAs".' },
      { p: 'Keep apart two kinds of mistake. A **false or inflated claim** is the heart of VII(B). A **style slip**, such as "a CFA" said about a true charterholder, goes against the trademark guide, but it misleads nobody about status. In an answer, call the first a violation without hesitation. For the second, give the correct form, and look for a more serious fault elsewhere in the case.' },
      { list: [
        '**No invented forms.** Not C.F.A. with full stops, not "CFA Level II" after a name, not "CFA (cand.)". The marks have fixed forms.',
        '**Other designations may sit beside it.** The Institute sets no order. "Name, CFA, CIPM" and the reverse are both acceptable if both are held.',
        '**People hold the charter, firms do not.** A company, a fund or a product cannot carry the letters in its name, its web address or its logo, even if every owner is a charterholder.',
        '**The Institute endorses nobody.** Holding the charter does not mean that the Institute has approved your firm, your fund or your research.'
      ] },
      { h3: 'Pseudonyms' },
      { p: 'The letters vouch for an identified person who can be checked and held to account. If you post under a made-up name meant to hide who you are, you may not add them. Readers would be trusting a credential that they cannot verify. Write anonymously or use the letters, but not both at once. A plain nickname, such as Bella for Isabella on a profile that clearly identifies the person, hides nothing and is not the target.' },
      { h3: 'What the charter proves, and what it does not' },
      { p: 'The charter shows that a person passed demanding exams, has relevant experience and has agreed to follow a code of ethics. You may say all of that, along with your honest opinion of the programme. It does **not** show that they will pick better shares, earn higher returns or serve clients better than someone without it. So a claim or hint of **superior ability or better results** because of the charter goes too far.' },
      { fig: { type: 'sides', title: 'The line between a fact and a boast', left: ['Facts you may state', ['The exams are rigorous', 'I passed each level at the first attempt', 'Charterholders commit to a code of ethics every year', 'Our research team includes three charterholders']], right: ['Boasts that go too far', ['So our returns will be higher', 'So I am a better analyst than those who took longer', 'So you can be sure we never make an ethical mistake', 'So our research is approved by CFA Institute']] } },
      { h3: 'First attempts and consecutive exams' },
      { p: 'This is the finest line in the chapter. If you passed the three levels at the first attempt, or in three consecutive years, you **may say so**, because it is true. The violation begins when the fact is **used as evidence of superior skill**: "I passed all three at the first attempt, so I will manage your money better than most." The fact stays the same. The inference is what breaks the rule.' },
      { trap: 'Do not be fooled in either direction. "Passed three levels in three consecutive years" is not a violation on its own, however proud it sounds. And a sentence that never says "better" can still be a violation if the fact is placed so that a reader draws the link, for instance right beside a chart of fund returns under the heading "Why we win".' },
      { tip: 'Underline the word "so" or "therefore" in any claim, or imagine one where two statements sit side by side. What comes before it is usually an allowed fact. What comes after it is where the violation lives.' },
      { key: 'State facts about the charter freely, but never let them stand as proof of better skill, better returns or the Institute’s approval, and never attach the letters to a hidden identity or a firm.' }
    ] },

    { id: 'right-wrong', h: 'Correct and incorrect references, side by side', los: [1], blocks: [
      { p: 'Here is the reference list to know well. Each row gives the wording, the verdict and the reason. Assume the underlying facts are true. "Style slip" marks wording that the trademark guide asks you to correct, where nobody has been misled about status.' },
      { table: { caption: 'Names, signatures and business cards', head: ['Wording', 'Verdict', 'Reason'], rows: [
        ['"Amara Lindholm, CFA" (active charterholder)', 'Correct', 'The status is held and current, and the letters follow the name'],
        ['"Amara Lindholm, CFA, CIPM" (holds both)', 'Correct', 'Several designations may be listed, and no order is set'],
        ['"Amara Lindholm, CFA®"', 'Style slip', 'The trademark symbol is not placed straight after a person’s name'],
        ['"Joss Peverell, CFA" (passed Level III, charter not awarded)', 'Incorrect', 'Exams are only one requirement; the letters start with the award'],
        ['"Joss Peverell, CFA Level II"', 'Incorrect', 'Works like a partial designation, and there is none'],
        ['"Joss Peverell, CFA (pending)" or "(expected next year)"', 'Incorrect', 'Puts the letters after the name too early and forecasts an award that nobody can promise'],
        ['"Noor Castellan, CFA" (dues unpaid since spring)', 'Incorrect', 'The status has lapsed, so the right to use the letters is lost for now'],
        ['"Noor Castellan, Senior CFA Analyst"', 'Incorrect', 'The designation is not a job title or a grade of post']
      ] } },
      { table: { caption: 'CVs, profiles and social media', head: ['Wording', 'Verdict', 'Reason'], rows: [
        ['"CFA Program candidate" (registered for the next exam)', 'Correct', 'True and clear that the person is still a candidate'],
        ['"CFA Program candidate" (passed Level I, not registered)', 'Incorrect', 'Candidacy needs a live registration or a pending result'],
        ['"Passed Level I of the CFA Program"', 'Correct', 'A past fact stated as a sentence and not as a title'],
        ['"Passed all three levels of the CFA Program" (no charter yet)', 'Correct', 'True, and it makes no claim to the charter'],
        ['"Passed all three levels of the CFA Program in three consecutive years"', 'Correct', 'A true fact with no conclusion attached'],
        ['"Passed every level at the first attempt, which shows my superior investment skill"', 'Incorrect', 'The second half turns a fact into a claim of better ability'],
        ['"CFA charter expected in 18 months"', 'Incorrect', 'No expected award date may be given'],
        ['"Candidate in the CFA Program" (has only bought study notes)', 'Incorrect', 'Not enrolled, so not a candidate'],
        ['"CFA charterholder, 2009 to 2021" (since lapsed)', 'Correct', 'Clearly historical, with dates, so nobody is misled'],
        ['"I am CFA certified"', 'Incorrect', 'Wrong from a candidate; from a charterholder it is loose wording, and "CFA charterholder" is the proper phrase'],
        ['An official digital badge for a level passed, shared unaltered', 'Correct', 'Issued by the Institute’s provider and shows the true status'],
        ['A home-made badge or an edited one', 'Incorrect', 'Marks may not be redrawn, and the result may mislead'],
        ['"BondFalcon, CFA" on an anonymous forum', 'Incorrect', 'The letters may not be joined to an identity meant to be hidden']
      ] } },
      { table: { caption: 'Firm brochures, web pages and speech', head: ['Wording', 'Verdict', 'Reason'], rows: [
        ['"Three of our five analysts are CFA charterholders."', 'Correct', 'A fact that can be checked, as long as it is kept up to date'],
        ['"We employ three CFAs."', 'Style slip', 'Uses the letters as a plural noun; write "three CFA charterholders"'],
        ['"Our charterholders make our funds outperform."', 'Incorrect', 'Claims better results from the designation'],
        ['"The CFA Program is a demanding course of study that ends in three exams."', 'Correct', 'A fair and factual description'],
        ['"The CFA charter guarantees ethical advice."', 'Incorrect', 'Charterholders commit to a code; nothing can guarantee behaviour'],
        ['"Peverell CFA Partners" as a company name', 'Incorrect', 'The designation belongs to people and not to firms'],
        ['"www.cfa-wealth-advice" as a firm’s web address', 'Incorrect', 'Suggests a link with the Institute or a credential for the firm'],
        ['"Our research is approved by CFA Institute."', 'Incorrect', 'The Institute approves no firm’s research'],
        ['"Our chief analyst sits on a CFA Institute committee, so our reports are the most trustworthy."', 'Incorrect', 'Exaggerates what the role means, and also misuses it under VII(A)']
      ] } },
      { p: 'Four checks sit behind these tables. **Time:** is it true today? **Form:** is it a sentence about a fact, or letters fixed to a name? **Reach:** does it stop at the fact, or go on to skill, returns or approval? **Owner:** is it attached to an identified human being?' },
      { key: 'A reference is correct only if it passes all four checks: time, form, reach and owner.' }
    ] },

    { id: 'cases-b', h: 'Worked cases on VII(B)', los: [1], blocks: [
      { worked: { title: 'Case B1: the early promotion', setup: 'Zdenka Marr has passed Level III and has five years of relevant experience. She is a member of CFA Institute in a class that does not carry the charter. She submits her charter application on Monday. Her promotion takes effect on Wednesday, so she orders business cards that read "Zdenka Marr, CFA". The charter is awarded three weeks later. Was there a violation?',
        steps: [
          'Status on Wednesday: a member, so she is bound; passed all three levels; charter not awarded',
          'The cards claim the designation itself',
          'She is entitled to the letters only from the award, so the claim was false when it was made',
          'The later award does not reach back and make it true'
        ],
        answer: '**Violation of VII(B).** She should have ordered cards without the letters, or waited three weeks. In the meantime she could write "Passed all three levels of the CFA Program" on her CV.' } },
      { worked: { title: 'Case B2: parental leave', setup: 'Kofi Aldercott, a charterholder since 2016, takes a year of leave. The renewal notice goes to an old work address, so he neither pays his dues nor files his conduct statement. On his return, his firm’s website still lists him as "Kofi Aldercott, CFA". He discovers the lapse in his second week and asks the web team to update the page "at the next redesign", in four months. Assess this.',
        steps: [
          'Status: lapsed, because two yearly requirements were missed',
          'The website claims a current right to the designation, so it is inaccurate',
          'The missed notice explains the lapse but does not extend his status; keeping contact details current is his job',
          'Once he knows, leaving it up for four months is a choice, which makes the matter worse',
          'The page belongs to his firm, but the statement is about him and he can have it changed'
        ],
        answer: '**Violation.** Kofi should have had the letters removed at once from the site, his signature and his profiles, then completed the statement, paid the dues and waited for the Institute to confirm his return before putting them back.' } },
      { worked: { title: 'Case B3: the pitch', setup: 'At a pitch, Yevgenia Strand of Halloway Tern Advisers shows two slides. Slide 4 says: "Yevgenia passed the three levels of the CFA Program in three consecutive years." Slide 5 says: "That record is why clients can expect our portfolios to beat those run by slower learners." Both the exam record and her charter are genuine. Which slide is the problem?',
        steps: [
          'Status: she is a charterholder, and the exam history is true',
          'Slide 4 states the fact and stops, which is permitted',
          'Slide 5 says that the exam record leads to better portfolio results',
          'Nothing about passing exams quickly supports that, so it is a claim of superior ability',
          'Promising better results may also break the rule against misrepresentation'
        ],
        answer: '**Slide 4 complies; slide 5 violates VII(B).** Yevgenia should delete slide 5. She can describe the firm’s process and show fairly presented performance on their own merits.' } },
      { worked: { title: 'Case B4: the masked podcaster', setup: 'Portfolio manager Rosalind Ekwueme, a charterholder in good standing, hosts a podcast about small companies. Her employer allows this but asks her not to use her real name. She calls herself "The Ledger Fox" and opens each show with "I am a CFA charterholder". The show’s web page reads "The Ledger Fox, CFA". Is she within the rules?',
        steps: [
          'Status: she really holds the charter and is current',
          'The name is a mask, chosen to conceal who she is',
          'Listeners cannot check the claim or report a problem, so the credential is asking for trust it cannot back up',
          'A designation may not be joined to an identity that is meant to be hidden, even when the claim is true',
          'The employer’s approval of the show does not change the Institute’s rule'
        ],
        answer: '**Violation.** She must choose. She can keep the mask and drop every mention of the charter, or appear as Rosalind Ekwueme, CFA, if her employer agrees.' } },
      { worked: { title: 'Case B5: the partnership', setup: 'Four charterholders, all in good standing, set up a firm. They register the name "Four Oaks CFA Investment Partners". Their website says: "All four partners are CFA charterholders. The exams cover ethics, valuation and portfolio management." Assess the name and the text.',
        steps: [
          'Status: all four people hold the charter',
          'The text states true facts about people and about the programme, with no promise attached',
          'The name attaches the designation to a company, and companies cannot hold it',
          'It could also suggest that CFA Institute stands behind the firm',
          'If one partner left or lapsed, the name would become even more misleading'
        ],
        answer: '**The text complies; the firm’s name does not.** They should drop the letters from the name, web address and logo, and leave them after each partner’s own name.' } },
      { worked: { title: 'Case B6: the enthusiastic mentor', setup: 'Speaking to students, charterholder Ignatius Vael says: "The programme is hard. It improved how I read a balance sheet. In my view it is the best training in the field, and a good number of employers in this city ask for it." He keeps a file of local job adverts. Has he exaggerated?',
        steps: [
          'Status: charterholder in good standing',
          '"Hard" and "improved how I read a balance sheet" describe the programme and his own experience',
          '"In my view" marks the third claim as opinion',
          'The statement about employers is a fact, and he has support for it',
          'He never says that charterholders perform better than others'
        ],
        answer: '**No violation.** Warm praise is allowed. He would have crossed the line with "so charterholders are better investors than everyone else".' } },
      { key: 'Fix the status first and then read the exact words: most VII(B) violations are a true past or future dressed up as the present, or a true fact pushed one step too far.' }
    ] },

    { id: 'procedures', h: 'Recommended procedures: how to stay clear of trouble', los: [2], blocks: [
      { p: 'Exam questions also ask what a person or a firm **should put in place**. A good procedure acts before the problem, fits the problem and can really be carried out. "Tell staff to be ethical" fails the last two. These steps are advice: a firm that lacks one has not broken Standard VII by lacking it.' },
      { h3: 'For candidates and members, on conduct' },
      { list: [
        '**Read the current testing policies before each exam** and pack from the permitted list. Last year’s memory is no defence.',
        '**Agree a rule in your study group.** After the exam nobody mentions content, and any message that does is deleted and reported.',
        '**Tell the truth on forms and correct mistakes quickly.** A prompt correction is much better than a discovery.',
        '**As a volunteer, reread the terms of the role** before teaching, speaking or advertising, and step back from any decision that would favour your firm.'
      ] },
      { h3: 'For members and candidates, on references' },
      { list: [
        '**Set a yearly reminder** for the conduct statement and the dues, and keep your contact details current with the Institute.',
        '**Keep a list of every place your status appears:** signature, cards, profiles, bios, report templates, conference pages. When your status changes, you work down the list.',
        '**Change the wording on the day your status changes,** in both directions. Remove it at a lapse. Update candidacy when a registration ends.'
      ] },
      { h3: 'For firms' },
      { table: { caption: 'Firm procedures matched to the risk they deal with', head: ['Risk', 'Procedure', 'Who acts'], rows: [
        ['Staff write their own versions of the designation', 'One approved template for signatures, cards and bios, based on the Institute’s guidance', 'Compliance, with marketing'],
        ['Marketing copy makes boasts', 'Explain the rule to marketing, public relations and legal staff, and review anything that mentions the charter', 'Compliance'],
        ['Lapses go unnoticed', 'A yearly check of each person’s status, confirmed by the member and compared with the Institute’s public directory where possible', 'Human resources or compliance'],
        ['Head counts go stale ("three of our five analysts")', 'Date the statement, name an owner, and recheck it when anyone joins, leaves or lapses', 'Marketing'],
        ['Managers ask staff about the exam', 'A written policy that no one may ask for or share exam content, with feedback limited to study support', 'Training manager'],
        ['Volunteer roles get mixed up with selling', 'Require staff to disclose the roles they hold, and bar the use of society lists or titles in marketing', 'Compliance']
      ] } },
      { p: 'Notice who is on the list. The Standards bind members and candidates, but the people who write brochures often are neither. They cannot violate the Standards themselves. A member who **knows about or approves** a false statement about their own status can. So briefing the marketing team is one of the most useful steps a firm can take.' },
      { key: 'Prevent VII(A) problems with clear rules on silence and permitted items; prevent VII(B) problems with a template, a yearly status check and a marketing team that knows the rule.' }
    ] },

    { id: 'vignette', h: 'A mini vignette, worked question by question', los: [0, 1, 2], blocks: [
      { p: 'Level II tests ethics through a short story followed by questions. Here is an original one.' },
      { h3: 'The story: Kestrel Loom Capital' },
      { p: 'Kestrel Loom Capital is an asset manager in Lisbon with six analysts. Its brochure, reprinted in September, says: "Four of our six analysts are CFA charterholders." The new compliance officer, Duarte Pim, is reviewing how staff refer to CFA Institute.' },
      { p: '**Ines Valadares** has been a charterholder since 2014 and heads research. She received a notice in June that her dues were unpaid and that her membership had lapsed. She plans to pay in November when her bonus arrives. Her September research report is signed "Ines Valadares, CFA". She is one of the four analysts counted in the brochure.' },
      { p: 'Ines has also volunteered as a writer of exam questions. In a client meeting in March, while her membership was active, she said: "I help to write the CFA exams, so you can be confident that our research is held to a higher standard than our rivals’ research."' },
      { p: '**Tobias Renn** sat the Level II exam three weeks ago and is waiting for his result. His email signature says "Tobias Renn, CFA Program candidate". On his blog he wrote: "It was tougher than Level I, and I think the Institute should explain more about how it sets the passing score." The same evening he sent a message to one colleague who sits Level II next: "Skip the topic you hate. It hardly came up."' },
      { p: '**Mirela Costin** is a member of CFA Institute in a class that does not carry the charter. She has passed all three levels and is still building up her work experience. Marketing drafted her web biography and she approved it: "Mirela passed all three levels of the CFA Program, each at the first attempt. Exam success of this kind means that her share selection can be expected to beat that of her peers."' },
      { table: { caption: 'Step one: fix each person’s status before reading the questions', head: ['Person', 'Status', 'What they may claim'], rows: [
        ['Ines', 'Charterholder until the lapse in June; lapsed in September', 'Past status only, with dates, until reinstated'],
        ['Tobias', 'Candidate, because a result is pending', 'CFA Program candidate; passed Level I'],
        ['Mirela', 'Member, so she is bound; passed three levels; no charter', 'Membership; passed all three levels']
      ] } },
      { worked: { title: 'Question 1: does Ines’s September signature comply?', setup: 'Possible answers: (A) yes, because she earned the charter in 2014; (B) yes, because she intends to pay in November; (C) no.',
        steps: [
          'Find the date: the report is from September and the lapse was notified in June',
          'The right to the letters depends on current membership, which rules out A',
          'An intention to pay is not payment, and reinstatement comes only when the Institute confirms it, which rules out B',
          'She had been told of the lapse, so there is no doubt about what she knew'
        ],
        answer: '**C.** She violated VII(B). She should have removed the letters in June and restored them only after reinstatement.' } },
      { worked: { title: 'Question 2: was Ines’s March statement to the client acceptable?', setup: 'Possible answers: (A) yes, because it is true that she writes questions; (B) no, because volunteers may never mention the role; (C) no, because she used the role to suggest a business advantage.',
        steps: [
          'She was an active member in March, so she was bound and the lapse is irrelevant to this question',
          'The first half of the sentence states a role. A plain statement of a role can be acceptable, so B is too strong',
          'The second half, after "so", uses the role to sell the firm’s research as better than that of rivals',
          'That is using the association for business gain, and it claims something that the role does not show'
        ],
        answer: '**C.** She violated VII(A), and the exaggeration also offends VII(B). She should have talked about the research process itself and left the volunteer role out of the pitch.' } },
      { worked: { title: 'Question 3: which of Tobias’s two pieces of writing breaks VII(A)?', setup: 'Possible answers: (A) only the blog post; (B) only the message to his colleague; (C) both.',
        steps: [
          'Blog post: "tougher than Level I" is a general impression that points to no topic',
          'Blog post: the comment on the passing score is an opinion about policy, which he is free to publish',
          'Message: "it hardly came up" reveals how a topic was covered, and the colleague will change their study plan because of it',
          'The size of the audience does not matter. The public post is clean and the private message is not'
        ],
        answer: '**B.** The message is a violation. The colleague should not use it. Tobias should have offered study tips drawn from the published weights. His signature is fine, because a person waiting for a result is still a candidate.' } },
      { worked: { title: 'Question 4: which part of Mirela’s biography is a violation?', setup: 'Possible answers: (A) only the first sentence; (B) only the second sentence; (C) neither, because marketing wrote it.',
        steps: [
          'First sentence: true, put as a fact, with no letters after her name and no expected date. It complies, which rules out A',
          'Second sentence: links exam success to better share selection, which is a claim of superior ability',
          'Marketing drafted it, but she approved a statement about herself, so C fails'
        ],
        answer: '**B.** The biography should stop after the first sentence. Mirela should have struck out the second when the draft reached her.' } },
      { worked: { title: 'Question 5: is the brochure accurate, and which procedure should Duarte introduce?', setup: 'Possible answers to the second part: (A) ban every mention of CFA Institute; (B) introduce an approved template and a yearly check of each person’s status; (C) wait until Ines has paid in November.',
        steps: [
          'Count again for September: the brochure’s four includes Ines, whose status had lapsed, so the true number was `4 − 1 = 3`',
          'The line was therefore out of date when it was printed and must be corrected',
          'A goes too far, because accurate references are allowed and useful',
          'C leaves a false statement in circulation',
          'B deals with the causes: free-form wording, unchecked marketing copy and lapses that nobody spotted'
        ],
        answer: '**The brochure is wrong, and B is the best procedure.** Duarte should also withdraw the brochure and the biography now, explain the rule to marketing, and tell staff not to ask for or share exam content.' } },
      { h3: 'What the vignette teaches about technique' },
      { list: [
        '**Dates carry verdicts.** March and September gave Ines two different statuses.',
        '**One person can be right and wrong in the same paragraph.** Judge each sentence on its own.'
      ] },
      { trap: 'Do not judge Duarte or the marketing staff under the Standards. The story never says that they are members or candidates. When status is missing, do not fill it in.' },
      { key: 'In a vignette, write down each person’s status and dates first, then test each statement separately against the exact words.' }
    ] }
  ],
  recap: [
    'Standard VII has two parts: VII(A) covers conduct in CFA Institute programmes and VII(B) covers how you refer to the Institute, the designation and the programme.',
    'Members and candidates are bound equally; people outside the programme are not bound at all.',
    'Cheating, breaking testing rules, leaking, dodging controls, lying to the Institute and trading on the connection all break VII(A), with or without any benefit.',
    'After an exam you may share feelings, your own true result and public information, but never topics, missing topics, formulas, questions or answers.',
    'You may criticise CFA Institute freely as long as you leak nothing and your facts are true.',
    'Membership is kept up each year with a conduct statement and dues; if it lapses, the right to the letters goes with it until the Institute reinstates it.',
    'A candidate is someone registered for a coming exam or waiting for a result; passing a level is a fact for a sentence, never letters after a name.',
    'No partial designation and no expected award date, even after passing Level III.',
    'Passing at the first attempt or in consecutive years may be stated; using it as proof of superior skill is a violation.',
    'The letters belong to identified people, not to firms, products or hidden identities.',
    'The best procedures are an approved template, a yearly status check, a briefed marketing team and a clear rule of silence about exam content.'
  ],
  formulas: [],
  glossary: [
    ['Covered person', 'A member or candidate who must follow the Code and Standards.'],
    ['Confidential exam information', 'Content, coverage, answers or marking details that CFA Institute has not made public itself.'],
    ['Member in good standing', 'A person whose membership requirements are up to date and whose rights are not suspended.'],
    ['Professional conduct statement', 'The yearly declaration in which members answer questions about complaints and other conduct matters.'],
    ['Lapse', 'The loss of active status after a yearly requirement is missed, which removes the right to use the letters.'],
    ['Reinstatement', 'The Institute’s confirmation that a lapsed person is active again.'],
    ['CFA charterholder', 'A person who has been awarded the charter; the correct phrase in a sentence.'],
    ['CFA Program candidate', 'A person registered for a coming exam or waiting for a result.'],
    ['Partial designation', 'Wording that treats passed levels as if they were a title; it is not allowed.'],
    ['Claim of superior ability', 'A statement or hint that the charter, or passing quickly, leads to better skill or results.'],
    ['Pseudonym', 'A made-up name that hides who someone is; the letters may not be attached to it.'],
    ['Style slip', 'Our label for wording that breaks the trademark guide but misleads nobody about status, such as "a CFA" for a true charterholder.']
  ],
  checks: [
    ['4-1', '3']
  ]
});
