/* Level II Ethical and Professional Standards, Learning Module 9: Application of the Code and Standards: Level II.
   Original teaching text written for this site. All people, firms and facts are invented. */
LESSON('r2-ethics-09', {
  minutes: 100,
  why: 'The earlier ethics chapters teach the Standards one at a time. The exam does not test them that way. It gives you a page of story in which five people do nine things, some fine, some not, and asks you to say exactly what went wrong and why. This chapter teaches the skill of applying the whole set together: a reading method, the pairs of Standards that are easy to mix up, the line between a duty and a good habit, and then ten full cases and one exam-style vignette worked through act by act.',
  before: ['r2-ethics-01', 'r2-ethics-02', 'r2-ethics-03', 'r2-ethics-04', 'r2-ethics-05', 'r2-ethics-06', 'r2-ethics-07', 'r2-ethics-08'],
  outcomes: [
    'Judge the practices, policies and conduct of people and firms against the Code of Ethics and the Standards of Professional Conduct',
    'Explain why a given practice, policy or act does, or does not, break the Code and Standards, naming the Standard and the fact that decides it'
  ],
  sections: [
    { id: 'map', h: 'What the exam asks, and a one-line test for every Standard', los: [0, 1], blocks: [
      { p: 'At Level II every question belongs to an **item set**: a story of about a page, called a **vignette**, followed by four multiple-choice questions with three choices each. The exam has 88 questions in 264 minutes, so you have about 3 minutes a question and 12 minutes for a whole set, including the reading.' },
      { p: 'Ethics makes up 10 to 15 per cent of the exam. The rules are the same ones you met at Level I. What changes is the setting. The facts arrive out of order, several people act at once, and the story mixes innocent acts with guilty ones. The question then asks about one act, by one person, on one day.' },
      { p: 'So you need the Standards as a set of quick tests, not as paragraphs of text. The table gives one plain question for each. These are our own words, for the version in force since January 2024. The earlier chapters of this subject teach each one in full; use the table as an index.' },
      { table: { caption: 'One test for each Standard', head: ['Standard', 'The question to ask'], rows: [
        ['I(A) Knowledge of the Law', 'Did they know the rules, follow the strictest one that applies, and step away from others’ wrongdoing?'],
        ['I(B) Independence and Objectivity', 'Could a gift, a threat or a pay deal bend their judgement?'],
        ['I(C) Misrepresentation', 'Is a statement false, misleading, or someone else’s work passed off as their own?'],
        ['I(D) Misconduct', 'Was there dishonesty, or conduct that shames them as a professional?'],
        ['I(E) Competence', 'Do they have the knowledge and skill this job needs, and keep it up?'],
        ['II(A) Material Nonpublic Information', 'Would the fact move the price, is it unpublished, and did they act or make others act on it?'],
        ['II(B) Market Manipulation', 'Did they try to mislead the market with false trades or false news?'],
        ['III(A) Loyalty, Prudence, and Care', 'Was the client’s interest put ahead of the firm’s and their own?'],
        ['III(B) Fair Dealing', 'Did every client get a fair chance, or were some favoured?'],
        ['III(C) Suitability', 'Does this action fit this client’s written needs, or this fund’s stated mandate?'],
        ['III(D) Performance Presentation', 'Are the results shown fair, accurate and complete?'],
        ['III(E) Preservation of Confidentiality', 'Was a client’s private information passed on without permission or a legal reason?'],
        ['IV(A) Loyalty', 'Did they harm their employer by competing, taking property or giving away secrets?'],
        ['IV(B) Additional Compensation Arrangements', 'Is there extra pay that conflicts with the employer’s interest, without written consent from everyone involved?'],
        ['IV(C) Responsibilities of Supervisors', 'Did the person in charge make reasonable efforts to prevent and catch breaches?'],
        ['V(A) Diligence and Reasonable Basis', 'Was there enough careful work behind the advice or trade?'],
        ['V(B) Communication with Clients and Prospective Clients', 'Were clients told the services, costs, process, changes, limits and risks, with opinion kept apart from fact?'],
        ['V(C) Record Retention', 'Are there records that support the work, and do they stay with the firm?'],
        ['VI(A) Avoid or Disclose Conflicts', 'Was a conflict avoided, or else explained fully and plainly in good time?'],
        ['VI(B) Priority of Transactions', 'Did personal trades wait behind clients and the employer?'],
        ['VI(C) Referral Fees', 'Was every payment or benefit for a recommendation disclosed before the client agreed?'],
        ['VII(A) Conduct as Participants in CFA Institute Programs', 'Did they do anything that weakens the exams or CFA Institute’s good name?'],
        ['VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program', 'Is the charter or candidacy described truthfully, with no promise attached?']
      ] } },
      { p: 'Two entries changed in 2024 and older notes will mislead you. **Competence** became its own Standard, I(E). And V(B) now asks for more: clients and prospects must be told what service they are getting and what it costs them. The conflicts Standard was also reworded so that avoiding a conflict comes first, with full and fair disclosure as the other route.' },
      { eg: 'Learning the Standards one by one is like learning road signs from flash cards. The vignette is the driving test. You already know every sign. The skill is spotting the right one at speed, while three other things are happening.' },
      { key: 'Level II tests the same Standards inside a busy story, so carry each one as a single question you can ask of any act.' }
    ] },

    { id: 'method', h: 'A six-step method for reading an ethics vignette', los: [0, 1], blocks: [
      { p: 'Most wrong answers do not come from ignorance of the rules. They come from blurred reading: judging the wrong person, mixing up the order of events, or feeling that something is "a bit off" and picking a Standard to match the feeling. A fixed routine removes that. It has six steps and takes about four minutes once practised.' },
      { fig: { type: 'flow', title: 'The six steps, in order', steps: [['1. People', 'Who, what job, member or candidate, for which client'], ['2. Timeline', 'What was known and disclosed, and when'], ['3. Acts', 'Mark each separate thing a person did'], ['4. Name', 'Pick the one or two Standards each act touches'], ['5. Test', 'Ask the deciding question; violation or not'], ['6. Choose', 'Take the choice that survives, or the least wrong']] } },
      { h3: 'The practice story' },
      { p: 'Here is a short vignette we will use for all six steps. **Corvin Hale**, CFA, manages accounts at Pennant Row Advisers. His assistant, **Lucia Brandao**, is a Level II candidate. On Monday, Hale finishes a review and decides to buy shares of Tolland Glass for the 30 clients whom it suits. On Tuesday morning he buys 500 shares for himself.' },
      { p: 'On Tuesday afternoon he places the client order as one block. It fills over two days and every client gets the same average price. On Wednesday a friend who works at Tolland asks what Hale’s largest client, the actress **Petra Lindgaard**, thinks of the company. Hale says only that he cannot discuss clients. On Thursday Brandao emails the clients a note on the trade that says "Tolland’s earnings will double by next year".' },
      { h3: 'Step 1: list the people and their roles' },
      { p: 'Write a line for each person: name, job, status and to whom they owe a duty. The Code and Standards bind CFA Institute members and candidates, so Hale and Brandao are both covered. The friend at Tolland and the actress are not being judged. Beside each covered person, write the client: here, the 30 account holders. In other stories the true client is a fund’s investors or a pension’s members.' },
      { h3: 'Step 2: draw the timeline' },
      { p: 'Dates decide many cases. A disclosure made after the client signs is not a disclosure that helps the client. A personal trade before the client trade is a breach; the same trade a week later may be fine. Write the days down the margin: Monday decision, Tuesday morning own trade, Tuesday afternoon client trade, Wednesday friend, Thursday email.' },
      { h3: 'Step 3: mark each act' },
      { p: 'An **act** is one thing a person did, said or failed to do. Number them. Hale: (1) reviewed and decided, (2) bought for himself, (3) bought for clients as a block, (4) refused to answer his friend. Brandao: (5) wrote and sent the email. Numbering matters because each act gets its own verdict. A person can do four things right and one wrong in the same paragraph.' },
      { h3: 'Step 4: name the Standard' },
      { p: 'Take each act and ask who could be hurt by it. That question leads you to the right family. The market is Standard II. The client is Standard III, V or VI. The employer is Standard IV. The profession is Standard I or VII. Then pick the subsection from the table in the last section. Never write down more than two for one act. If you have four, you have not found the main one yet.' },
      { h3: 'Step 5: test the act' },
      { p: 'Each Standard has a deciding fact. Look for that fact in the text and ignore the rest. Do not add facts. If the story does not say that a client was told, do not assume he was. If the story does not say that a gift was hidden, do not assume that either; the question will turn on something the text does give you.' },
      { worked: { title: 'Worked example: testing the five acts in the practice story', setup: 'Go through the numbered acts and ask the deciding question for each.',
        steps: [
          '**Act 1, the review.** V(A) asks whether there was real work, and III(C) whether the shares fit each client. The text says he finished a review and chose only clients whom it suits. No violation.',
          '**Act 2, his own purchase.** VI(B) asks who traded first. He had decided to buy for clients on Monday and bought for himself on Tuesday morning, before them. **Violation of VI(B).** The small size does not matter, and neither does the fact that the clients were not visibly harmed.',
          '**Act 3, the block.** III(B) asks whether clients were treated fairly. One block, one average price. No violation.',
          '**Act 4, the friend.** III(E) asks whether client information was passed on. He gave nothing away. No violation.',
          '**Act 5, the email.** V(B) asks whether opinion was kept apart from fact. A forecast is written as a certainty. **Violation of V(B)** by Brandao, and it also strays towards I(C). Hale may face a IV(C) question if nobody checks what his assistant sends out.'
        ],
        answer: 'Two violations by two people, three acts that are fine. An exam question would ask about one of the five and offer the others as bait.' } },
      { h3: 'Step 6: choose the least-wrong answer' },
      { p: 'Read the question stem again and underline three things: the person, the act and the word "most likely" or "least likely". Then strike out choices. A choice is wrong if it blames the wrong person, names a Standard that does not fit, gets the verdict right for a false reason, or claims a duty that does not exist. Often none of the choices is the answer you would have written. Take the one that contains no false statement.' },
      { list: [
        '**Right verdict, wrong reason.** "Hale violated the Standards because he bought a share his clients own." Owning the same share is allowed. The order of the trades was the problem.',
        '**Invented duty.** "He should have reported the matter to CFA Institute." Reporting is encouraged, not required.',
        '**Too strong.** Words such as "never", "must obtain" and "only if" need a rule that is truly absolute.',
        '**Too kind.** "No violation, because no client lost money." Harm is not part of the test.'
      ] },
      { trap: 'Good motives, small amounts, a colleague who does the same, a boss who said yes and a happy client are the five excuses that vignettes plant. None of them turns a violation into a permitted act.' },
      { tip: 'Read the four question stems before the story. They tell you which people and which days matter, so your first reading already has a purpose.' },
      { key: 'People, timeline, acts, name, test, choose: judge one act by one person at a time, using only facts in the text.' }
    ] },

    { id: 'pairs', h: 'Standards that are easy to confuse, and how to tell them apart', los: [1], blocks: [
      { p: 'Many questions offer two Standards that both sound right. The way out is to know the one fact that separates them. The table gives that fact for each pair. The rest of the section explains the pairs that cause the most trouble, each with a small example.' },
      { table: { caption: 'Look-alike Standards and the fact that separates them', head: ['Pair', 'The first is about', 'The second is about'], rows: [
        ['III(B) and VI(B)', 'One client against another client', 'Clients against you or your family'],
        ['III(C) and V(A)', 'Whether it fits this client', 'Whether the analysis is sound at all'],
        ['I(E) and V(A)', 'Whether the person is able to do the work', 'Whether the work was done this time'],
        ['I(C) and V(B)', 'A statement that is false or stolen', 'An explanation that is missing, late or mixes opinion with fact'],
        ['I(C) and III(D)', 'Any misleading claim', 'A misleading claim about results'],
        ['I(B) and VI(A)', 'Accepting something that could bend judgement', 'Failing to avoid or reveal a clash of interests'],
        ['IV(B) and VI(C)', 'Extra pay from a client or outsider for your work', 'Pay for sending business to someone'],
        ['II(A) and III(E)', 'Trading on, or spreading, price-moving secrets', 'Giving away a client’s private affairs'],
        ['III(A) and IV(A)', 'Loyalty owed to clients', 'Loyalty owed to the employer'],
        ['I(A) and IV(C)', 'What you knew or took part in yourself', 'What your staff did while you failed to look'],
        ['I(A) and I(D)', 'Breaking a rule that governs the work', 'Dishonesty or disgrace, with or without a rule'],
        ['V(C) and IV(A)', 'Keeping support for your work', 'Not carrying the firm’s files away with you'],
        ['VII(A) and VII(B)', 'Behaviour in the exam and programme', 'Words used about the charter or candidacy']
      ] } },
      { h3: 'Fair dealing or priority of transactions' },
      { p: 'Ask who jumped the queue. If it was a favoured client, the Standard is III(B). If it was the adviser, the firm, or an account from which the adviser benefits, it is VI(B). Suppose Maren sells a falling share for her biggest client at nine and for the others at noon. That is III(B). If she sells her own holding at nine, it is VI(B). One wrinkle: a relative who is an ordinary fee-paying client stands in line with the clients, not behind them.' },
      { h3: 'Suitability, diligence or competence' },
      { p: 'Three questions, asked in order. Does the person know how to analyse this kind of asset? If not, I(E). Did the person do the analysis this time? If not, V(A). Is the result right for this client? If not, III(C). A superbly researched biotech share is still wrong for a widow who lives on her income. A sound government bond bought on a hunch still fails V(A), though it may suit everyone.' },
      { eg: 'Think of a chef. A chef who never learned to cook fish lacks competence. One who knows how but does not check that today’s fish is fresh lacks diligence. One who serves a perfect fish to a guest with a fish allergy has a suitability problem.' },
      { h3: 'Misrepresentation, communication or performance' },
      { p: 'If the words are untrue, or copied without credit, begin with I(C). If the words are true but the client was left without something needed to understand the service, its cost or the process, it is V(B). If the misleading part is a return figure or a track record, III(D) is the closest fit, and I(C) usually applies as well. When a choice names either of those two for a false return, check which one the stem’s facts describe more exactly.' },
      { h3: 'The four "money from others" Standards' },
      { p: 'Four Standards hover around gifts and side payments. Ask what the money is for. A gift that could **bend a judgement** is I(B). Pay for **work beyond the job**, which could compete with the employer, is IV(B), and needs written consent from all sides. Pay for **sending someone business** is VI(C), and needs disclosure to the employer, clients and prospects. Any **other tie** that a client would want to know about is VI(A).' },
      { h3: 'Secrets: whose secret is it?' },
      { p: 'Price-moving secrets about a security belong under II(A), wherever they came from. A client’s health, wealth or plans belong under III(E). The employer’s own secrets, such as models, fee schedules and client lists, belong under IV(A). The same sentence can hold two. If a client says that her listed company is about to be bought, that is private to her and also price-moving, so both III(E) and II(A) are in play.' },
      { fig: { type: 'sides', title: 'Building a mosaic is allowed; using a tip is not', left: ['Allowed: a mosaic', ['Public facts of any size', 'Unpublished facts that would not move the price alone', 'Your own analysis joins them into a strong conclusion']], right: ['Not allowed: a tip under II(A)', ['One unpublished fact that would move the price', 'No announcement yet', 'You trade, or tell someone who may trade']] } },
      { h3: 'Taking part or failing to look' },
      { p: 'A manager who joins in, or who knows and stays, breaks I(A). A manager who did not know, but would have known with reasonable checks, breaks IV(C). The word to hunt for is "knew". Junior staff who have nobody reporting to them cannot break IV(C), so a choice that says so is wrong however bad the story is.' },
      { trap: 'Do not hunt for every Standard that could apply. The question asks which is most clearly broken. Pick the one whose deciding fact is written in the vignette, not one you reach by adding a supposition.' },
      { key: 'Each look-alike pair is separated by one fact: who was hurt, what the money was for, whose secret it was, or whether the person knew.' }
    ] },

    { id: 'must-should', h: 'A violation, or only a missed recommendation?', los: [0, 1], blocks: [
      { p: 'The Standards come with two layers. The first is what a member or candidate **must** do. Failing it is a **violation**. The second is a long list of helpful habits, called **recommended procedures**, that make violations less likely. Skipping one of those is unwise but is not, by itself, a violation. Exam writers use this gap often, because the two layers sound alike.' },
      { def: ['Recommended procedure', 'A practice that CFA Institute suggests for preventing breaches, such as a trading blackout before a report comes out. Not having it is a weakness to fix, not a breach in itself. The breach comes only if the duty behind it is broken.'] },
      { table: { caption: 'The duty, and the habit that protects it', head: ['Topic', 'Required', 'Recommended'], rows: [
        ['Personal trading', 'Clients and the employer trade first', 'Pre-clearance, blackout periods, reporting of holdings, staying out of hot share offers'],
        ['Records', 'Keep records that support the work, for as long as the law asks', 'Seven years where no rule sets a period'],
        ['Performance', 'Fair, accurate and complete results', 'Following the Global Investment Performance Standards'],
        ['Others’ wrongdoing', 'Do not take part, and step away', 'Report to the firm; consider telling a regulator, which is required only if law says so'],
        ['Company visits', 'Keep your judgement independent', 'Pay your own ordinary travel and hotel'],
        ['Conflicts', 'Avoid, or disclose fully, clearly and prominently', 'Put the disclosure in writing and repeat it when facts change'],
        ['Client profile', 'Ask about needs before advising, and keep the profile current', 'Review at least once a year and after any big change'],
        ['New advice', 'Deal fairly with all clients when it changes', 'Publish to all at one time and shorten the gap between decision and release'],
        ['Inside information', 'Do not act on it or cause others to', 'Information barriers, watch lists, press the company to publish'],
        ['Extra pay', 'Written consent from all parties first', 'A form that states the work, the pay and how long it lasts']
      ] } },
      { p: 'Read the extra-pay row again, because it breaks the pattern. For IV(B) the writing itself is part of the duty. A cheerful "fine by me" in the corridor is not enough. For most other disclosures, writing is the wise way to do it and to prove it, but the duty is that the client truly gets the information in time and in plain words.' },
      { worked: { title: 'Worked example: same lapse, two verdicts', setup: 'Ebbing & Shaw has no blackout period for staff trades. Two of its analysts trade in shares they cover. Judge each one.',
        steps: [
          '**Joaquim** publishes a buy report on Monday. Clients have two weeks to act. He then buys a small holding and reports it to the firm. Clients had the first chance, so the duty in VI(B) is met. No violation.',
          '**Annelie** buys on Friday, knowing that her buy report goes out on Monday. She traded ahead of clients. That breaks VI(B).',
          '**The firm’s missing blackout** is a weak procedure, not the breach. If Annelie’s manager had been warned about early trading and did nothing, the manager would have a IV(C) problem.'
        ],
        answer: 'The missing rule is the same in both cases. Only the act that broke the duty is a violation.' } },
      { h3: 'When the law, the firm and the Standards differ' },
      { p: 'Follow the strictest. If local law allows trades on inside information and the Standards do not, the Standards govern a member. If local law demands ten years of records, ten years becomes the duty, and seven is not enough. A firm’s own rule can be stricter still. Breaking the firm’s rule is a serious matter at work, but on the exam you still have to name the Standard that the act breaks.' },
      { list: [
        '**"Must", "is required to", "did not".** The writer may be describing a duty. Check that the duty exists.',
        '**"Should", "would be better to", "best practice".** The writer may be describing a habit. A question about "the most appropriate policy" wants this layer.',
        '**"Violated ... by failing to" plus a habit.** Usually a wrong choice, such as "violated the Standards by failing to have a blackout period".'
      ] },
      { trap: 'Following every recommended procedure does not excuse a breach either. An adviser who got pre-clearance and then traded ahead of clients has still broken VI(B).' },
      { key: 'Ask whether a duty was broken or only a good habit was missing: the first is a violation, the second is a weakness to fix.' }
    ] },

    { id: 'case-analyst', h: 'Case 1: the equity analyst and the early downgrade', los: [0, 1], blocks: [
      { p: '**Noor Haddad**, CFA, covers medical device makers at Larkfield Securities, a broker. Her firm’s investment banking side is hoping to win work from **Orvane Medical**, whose infusion pump she follows. The case runs over three weeks and shows how one report can contain good and bad conduct side by side.' },
      { h3: 'Act 1: the survey, and one answer too many' },
      { p: 'Haddad pays a research firm to ask 40 hospital buyers how many pumps they plan to order. No one hospital matters to Orvane’s results, but together the answers show a clear slowdown. She starts drafting a downgrade for release in two weeks. Then one of the people surveyed, who sits on Orvane’s own safety panel, tells her that a product recall will be announced next week.' },
      { p: 'The survey is fine. Each answer is unpublished but too small to move the price, so this is a **mosaic**, built by her own work. It also gives her a reasonable basis under V(A). The recall is different. It would move the price, it is not public, and it comes from an insider with a duty to keep quiet. From that moment she holds material nonpublic information.' },
      { p: 'Haddad moves the report forward to the next morning and adds the line "recall risk is now high". **Violation of II(A).** She acted on the tip and caused clients to act. It does not help that a downgrade was already on the way. She should have told compliance at once, held the report, and let the firm decide whether her dated file could support release, or whether to wait until the recall was public.' },
      { h3: 'Act 2: pressure from two sides' },
      { p: 'Before release she sends Orvane two pages of product facts to check, with no rating and no price target. The finance chief guesses the rest and threatens to cut off her access. Larkfield’s head of banking then asks her to settle for a "hold". She refuses both and writes to compliance.' },
      { p: '**No violation by Haddad.** She protected her judgement, which is what I(B) asks. Checking facts with a company is allowed, and leaving out the rating is the careful way to do it. The banker is another matter: pushing a colleague to change an honest opinion is an attack on independence, and a banker who is a member has a I(B) and VI(A) problem.' },
      { h3: 'Act 3: two paragraphs and a chart' },
      { p: 'The report carries a chart and two reworked paragraphs from a trade consultancy’s paper. The credit line says "industry sources". **Violation of I(C).** Changing some words does not make the work hers, and a vague credit hides who did it. She should have named the consultancy and marked the borrowed parts.' },
      { h3: 'Act 4: who heard first' },
      { p: 'The report goes to all clients at 7:30. At 7:45 Haddad telephones her five most active clients to explain it. **No violation of III(B).** Everyone already had the advice; a follow-up call is an extra service. But the evening before, the head of sales, **Benedikt Rossi**, CFA, told one hedge fund that "something negative" was coming. **Rossi violated III(B)**: one client got the change of view before the rest.' },
      { h3: 'Act 5: tidying up' },
      { p: 'After publication Haddad deletes the 40 survey replies, since the firm has no rule on keeping them. **Violation of V(C).** The duty to keep records is hers whether or not the firm has a rule. If a client asks in a year why she downgraded Orvane, she must be able to show it.' },
      { list: [
        '**A tip line that works.** Any contact with an insider goes to compliance, and the share goes on a restricted list at once.',
        '**A wall with a door that is watched.** Bankers may not speak to analysts about ratings unless compliance is present.',
        '**One release button.** Sales staff learn of a change at the same time as clients.',
        '**A records rule.** Survey data and notes are saved with each report.'
      ] },
      { trap: 'The tempting wrong answer is that Haddad’s own survey cleans the tip. A mosaic lets you use facts that are public or minor. It does not let you use a price-moving secret because you were nearly there anyway.' },
      { key: 'Sound research does not license a tip: once a material secret arrives, stop, tell compliance and do not publish or trade.' }
    ] },

    { id: 'case-pm', h: 'Case 2: the portfolio manager and the crowded bond issue', los: [0, 1], blocks: [
      { p: '**Tobias Renker**, CFA, runs the Halden Income Fund and several separate accounts at Brackwater Asset Management. The fund’s prospectus caps high-yield bonds at 20 per cent. If a downgrade pushes the fund over the cap, he has 60 days to bring it back. Watch for the difference between a breach that happens to him and one that he chooses.' },
      { h3: 'Act 1: over the limit, twice' },
      { p: 'The fund holds 17% in high yield. Then a holding worth 4% of the fund is downgraded from investment grade, taking the total to 21%. Renker tells compliance and plans a sale within the 60 days. A week later he sees cheap high-yield bonds and adds another 6%, which takes the fund to 27%.' },
      { p: 'Going to 21% is **not a violation**. Nobody bought anything, and the prospectus gives him time to repair it. Going to 27% is a **violation of III(C)**. When you run a fund, suitability means keeping to the stated mandate, not to each investor’s profile. The bonds may have been good value. That would answer a V(A) question, not this one.' },
      { h3: 'Act 2: too few bonds to go round' },
      { p: 'Renker wants $20 million of a new issue: $14 million for the fund, $2 million for an account that pays Brackwater a share of its profits, and $4 million for the other accounts. He is given only $12 million. He fills the profit-sharing account in full and splits the rest.' },
      { worked: { title: 'Worked example: what a fair split looks like', setup: 'Orders of 14, 2 and 4 (in $ millions) compete for 12. Compare a pro rata split with what Renker did.',
        steps: [
          'Fill rate if all are treated alike: `12 ÷ 20 = 60%`',
          'Fund: `14 × 0.60 = 8.4`; profit-sharing account: `2 × 0.60 = 1.2`; other accounts: `4 × 0.60 = 2.4`',
          'What he did: 2.0 to the profit-sharing account, a fill rate of 100%',
          'That leaves 10 for orders of 18, so everyone else got `10 ÷ 18 = 55.6%`'
        ],
        answer: 'One account got everything it asked for and the rest were cut by almost half. The favoured account is the one that pays the firm most.' } },
      { p: '**Violation of III(B)**, because some clients were favoured over others with the same claim. The profit share is also a conflict of interest under VI(A). A manager may run such accounts, but must disclose the arrangement and have an allocation rule that takes away the choice.' },
      { h3: 'Act 3: leaning over backwards' },
      { p: 'One of the "other accounts" is a trust for Renker’s sister-in-law, which pays full fees. To look clean he leaves it out of the issue altogether. **This also violates III(B).** A relative who is a normal paying client is owed the same treatment as any other. Had the account been his own money, waiting would have been right under VI(B).' },
      { h3: 'Act 4: the commission budget' },
      { p: 'Brackwater earns credits on client trades that can pay for outside services. Renker uses them for a bond-pricing database, and for new payroll software. The database helps him to manage client money, so it is **allowed**. The payroll software helps only the firm. Paying for it with client commissions **violates III(A)**. Those credits belong to the clients.' },
      { h3: 'Act 5: the quarterly letter' },
      { p: 'He writes: "Defaults will stay below 2%, so your income is secure." The first half is a forecast dressed as a fact, which **violates V(B)**. The second half promises safety that no high-yield fund can promise, which **violates I(C)**. He should have written that he expects defaults to stay low, why he thinks so, and what would happen to income if he is wrong. The letter should also have told investors that the cap was broken.' },
      { list: [
        '**Hard limits before the trade.** The order system blocks any purchase that would break a mandate.',
        '**Written split before the order.** Accounts and amounts are fixed first; a partial fill is shared pro rata.',
        '**A list of what credits may buy.** Compliance approves each use.',
        '**A second reader for client letters.**'
      ] },
      { key: 'A limit broken by the market can be repaired in the time allowed; a limit broken by your own purchase, or a favoured account, is a violation.' }
    ] },

    { id: 'case-wealth', h: 'Case 3: the private wealth adviser and the kind client', los: [0, 1], blocks: [
      { p: '**Priyanka Vasudevan**, CFA, advises families at Tern & Company. Her client **Daniel Oduya** is a retired surgeon of 71 with a $3.0 million portfolio. His written investment policy is four years old and says that he spends $90,000 a year. He and Vasudevan like each other, which is exactly why this case is hard.' },
      { h3: 'Act 1: the phone call that changed the facts' },
      { p: 'Oduya mentions that his wife is ill and that care will lift their spending to $210,000 a year. Vasudevan is sympathetic, makes a note, and changes nothing. The next week she puts $900,000 of his money in a private credit fund that locks it up for seven years.' },
      { worked: { title: 'Worked example: why the numbers matter to suitability', setup: 'Work out the spending rate before and after, and the size of the locked-up holding.',
        steps: [
          'Old spending rate: `90,000 ÷ 3,000,000 = 3.0%`',
          'New spending rate: `210,000 ÷ 3,000,000 = 7.0%`',
          'Share locked up: `900,000 ÷ 3,000,000 = 30%`',
          'Spending as a share of the money he can reach: `210,000 ÷ 2,100,000 = 10.0%`'
        ],
        answer: 'His need for cash has more than doubled while the pool he can draw on has shrunk by 30%.' } },
      { p: '**Violation of III(C).** She knew of a large change in his needs and advised as though it had not happened. The fund may be excellent. It does not fit him now. She should have stopped, updated the policy with him, and only then chosen investments. The yearly review is a recommended habit, but updating when you learn of a big change is part of the duty.' },
      { h3: 'Act 2: the nephew’s shares' },
      { p: 'Oduya then asks her to buy $15,000 of shares in the small listed company where his nephew works. She tells him that it is risky and does not fit the plan. He insists. She notes the talk and places the order. **No violation.**' },
      { p: 'The trade was his idea, it is 0.5% of the portfolio, and she explained the problem first. If he had asked for a third of the portfolio, she would have needed to change the policy with him or, if he refused, think about whether she could go on.' },
      { h3: 'Act 3: a lawyer with a thank-you' },
      { p: 'She sends Oduya to an estate lawyer who pays her 10% of the bill for each client. She tells Oduya about the payment a week after he signs with the lawyer. She never tells Tern. **Violation of VI(C).** He should have known before he agreed, so that he could weigh her advice. Her employer also had a right to know. A late disclosure does not cure it.' },
      { h3: 'Act 4: two thank-yous from the client' },
      { p: 'To mark last year’s good results, Oduya offers her family a free week at his lake house. She tells her manager in writing before accepting, and he agrees. **No violation**: her employer can now watch whether Oduya gets special favours. Later Oduya promises her $20,000 "if you make 8% next year". She accepts and plans to mention it to her manager at some point.' },
      { p: '**Violation of IV(B).** This is pay for future work, from someone other than her employer, and it could lead her to give Oduya’s account more care, or more risk, than others. She needed written consent from Tern and from the client before agreeing. Compare the two offers: one is a gift for the past that was disclosed first; the other is a deal about the future that was not.' },
      { h3: 'Act 5: the worried daughter' },
      { p: 'Oduya’s daughter rings to ask how much her parents have, so that she can plan the care. Vasudevan gives her the figure. **Violation of III(E).** Her motive is good and the daughter may be honest. But the information belongs to Oduya, he has not agreed, and no law requires her to share it. She should have offered to set up a call with all three of them.' },
      { p: 'Tern should change three things. Any note of a life event should open a profile review and pause new illiquid purchases. Referral deals should be registered with the firm and shown to clients on a one-page form. And each client file should hold a signed list of the family members with whom the adviser may speak.' },
      { trap: 'Kindness runs through this case and changes no verdict. When a story makes you like the adviser, slow down and go back to the deciding fact.' },
      { key: 'New facts about a client change what is suitable at once, and payments, gifts and family questions all turn on who was told, when, and who agreed.' }
    ] },

    { id: 'case-supervisor', h: 'Case 4: the supervisor who meant to get round to it', los: [0, 1], blocks: [
      { p: '**Marguerite Okonjo**, CFA, becomes head of a branch with nine advisers at Caldmoor Wealth. She sells nothing herself and breaks no trading rule. The whole case is about IV(C). The question at each step is whether she made **reasonable efforts** to prevent and detect breaches by the people under her.' },
      { h3: 'Act 1: signing for the job' },
      { p: 'In her first week she finds that Caldmoor has a thick rule book, but that nobody has checked trades against it for a year. She signs the form that makes her responsible for the branch and plans to ask for a compliance officer "after the year end". **Violation of IV(C).** Written rules that nobody applies are not an adequate system.' },
      { p: 'She should have refused the supervisory role in writing until a workable system was in place, or got one started at once. Signing first and fixing later leaves clients exposed in between, and the responsibility is hers from the day she signs.' },
      { h3: 'Act 2: the red flag' },
      { p: 'Three monthly reports in a row show heavy trading by one adviser, **Felix Drummond**. In one quarter his client Mrs Achterberg, with an average balance of $2,500,000, paid $75,000 in commissions. Okonjo asks Drummond about it over coffee. He says that his clients are delighted. She ticks the report as reviewed.' },
      { worked: { title: 'Worked example: reading the red flag', setup: 'Turn the commissions into a yearly cost for the client.',
        steps: [
          'Cost for the quarter: `75,000 ÷ 2,500,000 = 3.0%`',
          'Simple yearly rate: `3.0% × 4 = 12.0%`'
        ],
        answer: 'The portfolio must earn about 12% a year before the client gains anything. That number demands an answer from the client’s side, not only from the adviser.' } },
      { p: '**A second violation of IV(C).** The system worked, since the report caught the problem. The supervisor did not. Asking the suspect and taking his word is not an investigation. She should have looked at the trades, compared them with the client’s policy and spoken to the client. Drummond, for his part, breaks III(A) by trading to earn commissions, and III(C) and V(A) if the trades had no sound reason or fit.' },
      { h3: 'Act 3: the stern memo' },
      { p: 'Mrs Achterberg complains. Okonjo sends Drummond a memo telling him to stop, and asks him to confirm that he has. He confirms. He is still trading the account two weeks later. **Violation of IV(C) again.** Once a breach is known or likely, a warning and a promise are not enough. She should have started a full inquiry at once, and limited or suspended his activity until it was finished.' },
      { h3: 'Act 4: the adviser who fooled everyone' },
      { p: 'In the same year another adviser, **Hana Lisowski**, forges a client’s signature on a transfer form. By now Okonjo has brought in training, random checks of signed forms and yearly declarations. The next random check finds the forgery. Okonjo suspends Lisowski the same day, tells compliance and the client, and widens the checks.' },
      { p: '**No violation by Okonjo.** A supervisor does not guarantee that nobody will ever cheat. She must have a sensible system, use it and act on what it shows. She did all three. Lisowski has plainly broken I(D) and III(A), but the breach by a subordinate does not prove a failure above.' },
      { h3: 'Act 5: handing over the checking' },
      { p: 'Okonjo asks her deputy to review advisers’ emails. She gives him written instructions, trains him, and reads his monthly summary. **No violation.** She may delegate the task. She may not delegate the responsibility, so the instructions and the monthly summary are what keep her safe. If she had never asked for the results, the verdict would be different.' },
      { p: 'Caldmoor itself should separate checking from selling, so that a branch head is not the only person looking. Reports of unusual trading should go to a compliance team that can block an account. And pay should not rest on commissions alone, since that rewards the very conduct the report is trying to catch.' },
      { tip: 'For any supervisor, run four checks: was there a system, was it used, was a warning followed up fast, and was the person stopped while the facts were gathered?' },
      { key: 'A supervisor is judged on reasonable efforts, so a red flag that is ignored is a violation while a fraud caught by a working system is not.' }
    ] },

    { id: 'case-trader', h: 'Case 5: the trader with a large order to sell', los: [0, 1], blocks: [
      { p: '**Mateus Rocha**, CFA, is senior trader at Lindqvist Capital, which manages money for institutions. He is told to sell 600,000 shares of Hexley Marine, a small company that trades thinly, for a pension client. Everyone at the desk knows that the sale will push the price down. That knowledge is the thread through the first two acts.' },
      { h3: 'Act 1: his own 2,000 shares' },
      { p: 'Rocha owns 2,000 shares of Hexley himself. He sells them before starting the client’s order. **Violation of VI(B).** The client had to come first. The breach is also one of loyalty, III(A), because he used the client’s plan for his own benefit. His clean route was simple: wait until the client’s order was finished, with clearance from compliance.' },
      { h3: 'Act 2: helping the price along' },
      { p: 'To hold the price up while he sells, Rocha enters buy orders for 400,000 shares that he plans to cancel before they trade. Other traders see demand and pay more. The pension gets a better price. **Violation of II(B).** The orders were a false signal, sent to mislead other people in the market. That the client gained is no defence: this Standard protects the market, not the client.' },
      { p: 'Compare something he could have done. He might have split the sale into small pieces, or shown only part of the order at a time. Hiding your real size is allowed, because it tells no lie. Showing an order that you never mean to fill is a lie told through the order book. **Intent to mislead** is the deciding fact.' },
      { h3: 'Act 3: the generous broker' },
      { p: 'Rocha sends the whole sale to a broker that charges 1.5 cents a share. Two others of equal quality offer 0.6 cents. The first broker has just taken him to a motor race, travel and hotel included. He tells nobody.' },
      { worked: { title: 'Worked example: what the race cost the client', setup: 'Compare commission on 600,000 shares at the two rates.',
        steps: [
          'At 1.5 cents: `600,000 × 0.015 = $9,000`',
          'At 0.6 cents: `600,000 × 0.006 = $3,600`',
          'Extra paid by the pension: `$9,000 − $3,600 = $5,400`'
        ],
        answer: 'The pension paid $5,400 more for no better service. In effect the client bought the race tickets.' } },
      { p: '**Two violations.** Accepting a lavish trip from a broker whom he chooses puts his judgement in doubt, which is I(B). Paying more than he needed for the same service fails the duty of loyalty and care to the client, III(A). A higher commission can be proper if it buys better execution or research that helps the client. Here the text rules that out: the others were "of equal quality".' },
      { h3: 'Act 4: the message in the chat room' },
      { p: 'A trader at another firm writes to him: "Big buyer for Norbeck Steel tomorrow, one of my clients, 5% of the company." Rocha does not trade, does not pass it on, and sends the message to compliance. **No violation.** He received material nonpublic information without asking for it and did exactly what II(A) wants. The sender has broken III(E) and probably II(A), since he has told a market participant who might trade on it.' },
      { h3: 'Act 5: the mistake' },
      { p: 'Rocha buys 10,000 shares of the wrong company. By the time he notices, the loss is $4,200. He books the trade in the pension’s account with a note saying "strategy change". **Violation of III(A)**, because the client is made to pay for his error, and of **I(C)**, because the note is false. Errors should be booked to the firm’s own error account, and the client told if its account was touched.' },
      { list: [
        '**Personal trading.** No staff trade in a share with an open client order; the system should refuse it.',
        '**Order review.** A daily report of large orders cancelled within seconds.',
        '**Broker list.** Chosen by a committee on price and quality, with a low limit on hospitality and a gift log.',
        '**Error account.** Errors go to a named person within the hour and never to a client.'
      ] },
      { trap: 'Do not let "the client got a better price" pull you towards "no violation". Duties to the market and duties to clients are separate, and both must be met.' },
      { key: 'A trader owes clients first place, honest orders, sensible commissions and clean error handling, and owes the market no false signals.' }
    ] },

    { id: 'case-quant', h: 'Case 6: the quant team and the flattering backtest', los: [0, 1], blocks: [
      { p: 'Ravel Quantitative runs money by computer model. **Ingrid Solheim**, CFA, leads the research team. **Wei Jun Tan** is a junior researcher and Level II candidate. **Paolo Ferri**, CFA, heads marketing. They are about to launch a new share fund. Model work can feel far from ethics, but every Standard still applies to it.' },
      { h3: 'Act 1: buying unusual data' },
      { p: 'Solheim buys a set of card-spending totals from a data seller. It has no names in it, was gathered with the shoppers’ consent, and any firm may subscribe. She checks the contract and the source before using it. **No violation.** Data that anyone can buy is not inside information merely because few people do. Her checks also meet V(A), which covers bought-in data as well as your own work.' },
      { h3: 'Act 2: the error' },
      { p: 'Tan finds that the test used company accounts on dates before they were published. The model was seeing the future. With the error fixed, the model’s yearly lead over the market falls from 5.3% to 2.1%. Solheim tells him to keep quiet until after the launch, "then we will tidy it up".' },
      { p: '**Solheim violates V(A) and I(C).** She no longer has a reasonable basis for the 5.3% figure and is letting others rely on something that she knows is false. Tan’s duty is under I(A). He need not call the regulator, but he must not take part. He writes to compliance and asks to be taken off the launch. **Tan has no violation.** Had he kept quiet and gone on preparing the slides, he would have been part of it.' },
      { h3: 'Act 3: the slide' },
      { p: 'Ferri does not know about the error. His slide is headed "Our track record, 2012 to 2026" and shows the 5.3%. No client money was ever run this way; the figures are a simulation. **Ferri violates III(D) and I(C)**, even though he is unaware of the error. He knows that the results are simulated and does not say so. Backtests may be shown, but they must be plainly labelled, with their limits explained.' },
      { h3: 'Act 4: a new engine in an old fund' },
      { p: 'In an existing fund, Solheim swaps a simple value rule for a machine learning signal. Investors are not told. When a colleague asks what drives it, nobody on the team can say, and it has not been tested in a falling market. **Violation of V(B)**: a major change to the investment process must be explained promptly. **Violation of V(A)** too, since you cannot have a reasonable basis for a model whose workings and weak spots you have not studied.' },
      { p: 'Is it also I(E), competence? Perhaps, if the team lacks the skill to understand such a model at all. The text says that they had not done the work, not that they could not. So V(A) is the better answer. Notice how one word in the story, "tested", decides between the pair.' },
      { h3: 'Act 5: the resignation' },
      { p: 'Tan resigns in disgust and takes copies of the code he wrote. "I made it", he says. **Violation of IV(A).** Work done for an employer belongs to the employer, however badly the employer behaved. He may use his skill and rebuild ideas from public research at his next firm. He may not carry the files out. His good conduct in Act 2 earns no credit here.' },
      { p: 'Ravel should have a person outside the team repeat every backtest before it is shown to anyone. Marketing should not be able to publish a return without a tag that says "live" or "simulated". Every model needs a short plain-language note: what drives it, what it was tested on, when it should fail. Any material change should trigger a letter to investors.' },
      { trap: 'Two people can touch the same false slide and break different rules. Match each person to what that person knew: Solheim knew that the figure was wrong; Ferri knew only that it was simulated.' },
      { key: 'With models, the usual questions still decide: was it tested and understood, were results labelled honestly, were clients told of changes, and who owns the code?' }
    ] },

    { id: 'case-pension', h: 'Case 7: the manager selector at a pension scheme', los: [0, 1], blocks: [
      { p: '**Leopold Varga**, CFA, picks outside fund managers for the Corrin Valley Teachers’ Retirement Scheme. He has $200 million to place and three finalists. Start with step 1 of the method: who is the client? Not the trustees, not the county that pays contributions, but the **members and their families** who will draw the pensions.' },
      { h3: 'Act 1: the shortlist' },
      { p: 'A consultant sends a ranking of managers. Varga copies the top three on to his list. The first, Quillon Partners, says in its brochure that it follows the Global Investment Performance Standards. He takes that as proof that all is well. A public notice shows that a regulator fined Quillon last year. He never looks. **Violation of V(A).**' },
      { p: 'Using a consultant is fine. Accepting the work without asking how it was done is not. Choosing a manager is an investment decision and needs its own diligence: people, process, risk controls, ethics code, regulatory history and checked returns. Claiming a voluntary standard for performance says nothing about a firm’s conduct.' },
      { h3: 'Act 2: the visits' },
      { p: 'Quillon offers to fly Varga in and take him golfing. He declines, travels at the scheme’s cost and accepts sandwiches at the meeting. **No violation.** His colleague **Sabine Okafor**, a Level III candidate who scores the finalists, accepts seats in Quillon’s box at a cup final and mentions it to no one. **Okafor violates I(B)**: an entertainment of real value, from a firm that she is judging, could sway her score.' },
      { h3: 'Act 3: the husband at finalist number two' },
      { p: 'Varga’s wife is a partner at Marsh & Tilney, the second finalist. He scores all three firms and then, at the end of the last meeting, tells the chair quietly. **Violation of VI(A).** The conflict was plain on the day the shortlist was made. He should have told the trustees in writing then and stood aside from scoring. By telling only the chair, only at the end, he left the others to rely on scores they had no reason to doubt.' },
      { h3: 'Act 4: the fee sheet' },
      { p: 'All bidders signed a confidentiality agreement with the scheme. Varga shows Quillon the fee sheet of the third finalist to push its price down. It saves the members money. Which Standard? The tempting answer is III(E), but that protects **clients**, and the bidder is not his client. The best fit is **I(D)**: he knowingly broke a signed promise, which is dishonest conduct in his professional work. A good result for members does not excuse it.' },
      { h3: 'Act 5: the county’s request' },
      { p: 'The county treasurer urges him to choose a local manager who charges 0.55% a year, not an equally good one who charges 0.40%, "to keep jobs here".' },
      { worked: { title: 'Worked example: the price of the favour', setup: 'Compare yearly fees on the $200 million mandate.',
        steps: [
          'Difference in rate: `0.55% − 0.40% = 0.15%`',
          'Yearly cost to the scheme: `$200,000,000 × 0.0015 = $300,000`'
        ],
        answer: 'Members would pay $300,000 more every year for a benefit that goes to someone else.' } },
      { p: 'Varga refuses and records why. **No violation.** Agreeing would have broken **III(A)**, because loyalty is owed to those who will receive the pensions, not to those who appoint him or ask politely.' },
      { p: 'The scheme should make everyone who scores declare all ties and gifts before names are opened, let the trustees see every score sheet, keep bids sealed from one another, and use its own checklist beside any consultant’s ranking.' },
      { trap: 'In pension cases the person who gives the instructions is often not the client. Look for the people who bear the result.' },
      { key: 'A manager selector owes loyalty to the scheme’s members, so diligence, declared conflicts and refusal of outside pressure all serve them.' }
    ] },

    { id: 'case-pe', h: 'Case 8: the private equity partner raising a new fund', los: [0, 1], blocks: [
      { p: '**Camille Dufresne**, CFA, is a partner at Strathmore Vale, a private equity firm. **Yusuf Demirci**, CFA, is an associate. The firm’s second fund still owns companies while the third is being sold to investors. Raising new money while valuing old holdings is where the pressure in this case comes from.' },
      { h3: 'Act 1: the track record' },
      { p: 'Fund II invested $200 million in five companies, now worth or sold for $320 million in all. Three were winners: they cost $110 million and brought in $297 million. The brochure for Fund III shows only those three, under the title "Fund II results".' },
      { worked: { title: 'Worked example: whole fund against chosen deals', setup: 'Work out the money multiple, which is value received and still held divided by money put in.',
        steps: [
          'All five companies: `320 ÷ 200 = 1.6 times`',
          'The three winners only: `297 ÷ 110 = 2.7 times`',
          'The two left out cost 90 and are worth `320 − 297 = 23`'
        ],
        answer: 'The brochure turns an ordinary fund into a brilliant one by hiding two bad deals.' } },
      { fig: { type: 'bars', title: 'Fund II money multiple: what the brochure shows and what investors got', unit: 'times', dp: 1, items: [['Brochure: three winners', 2.7], ['Whole fund: five companies', 1.6]] } },
      { p: '**Violation of III(D)**, since the results are not complete, and of **I(C)**, since the title is untrue. Showing selected deals is possible if they are labelled as selected and the whole fund’s result sits beside them with equal weight.' },
      { h3: 'Act 2: the valuation that stood still' },
      { p: 'Brindle Foods, a Fund II company, loses its largest customer. Dufresne leaves its value unchanged in the investor report until the fundraising closes. **Violation of I(C) and V(A)**: she has no reasonable basis for the figure and knows it misleads. Demirci objects in writing, goes to the firm’s compliance officer and refuses to sign the valuation. **No violation**, since he stepped away as I(A) requires.' },
      { h3: 'Act 3: the co-investment' },
      { p: 'A new deal is too big for the fund. Dufresne offers the extra part to the fund’s largest investor only. The fund documents, which every investor signed, say that such offers go first to investors above a stated size. **No violation of III(B).** Fair does not mean identical. Clients may get different service if everyone was told and the arrangement does not harm the rest. Without that clause, the verdict would flip.' },
      { h3: 'Act 4: the fee that was not shared' },
      { p: 'Strathmore charges one of its companies a $2.0 million advisory fee. The fund agreement says that 80% of such fees must reduce what investors pay in management fees. That is `2.0 × 0.80 = 1.6` million. The accounts show no reduction, and the report does not mention it. **Violation of III(A)**: the firm took clients’ money for itself. The silence also breaks V(B), which requires honest information on costs.' },
      { h3: 'Act 5: what they learned on the way' },
      { p: 'While studying a target under a confidentiality agreement, the team learns that it will soon drop **Averley Cables**, a listed supplier that earns a third of its sales from it. Dufresne sells the Averley shares in her family trust. **Violation of II(A).** The secret is about one company and the trade is in another, but the news would move Averley’s price and is not public. She profits from it all the same.' },
      { p: 'Strathmore should have valuations approved by someone who does not raise money. The restricted list must include suppliers, customers and rivals of a target, not only the target. Fee offsets should be checked by the fund’s auditor, and every brochure figure tied to the full fund record.' },
      { trap: 'Private does not mean outside the rules. A private equity firm can hold inside information on listed companies, and its partners’ family trusts are covered by both II(A) and VI(B).' },
      { key: 'In private markets the breaches hide in valuations, fees and chosen deals, while special terms that every investor agreed to are allowed.' }
    ] },

    { id: 'case-consultant', h: 'Case 9: the adviser who sets up alone', los: [0, 1], blocks: [
      { p: '**Rafael Ibarra**, CFA, leaves Dunmere Advisers to start his own consulting business. Departures make popular vignettes because the same act can be right or wrong depending on the date. Use step 2 of the method and split the story into **before he left** and **after he left**.' },
      { h3: 'Act 1: getting ready' },
      { p: 'While still at Dunmere, in evenings and at weekends, Ibarra registers a company, rents a room and orders a website that is not yet live. **No violation.** Planning to leave is allowed if it does not take time, clients or property from the employer.' },
      { p: 'In the same months he is paid by a charity to advise on its investments, work that Dunmere also sells. He does not mention it. **Violation of IV(A) and IV(B)**: he competed with his employer, for pay, without written consent.' },
      { h3: 'Act 2: the last fortnight, and the first' },
      { p: 'Two weeks before leaving, he tells two Dunmere clients not to sign their renewals yet: "Wait and see." **Violation of IV(A).** He was still an employee and was already drawing clients away. After leaving, he remembers the names of other clients, finds their numbers in public directories and rings them. He signed no agreement that forbids it and took no files. **No violation.** What is in his memory is his.' },
      { h3: 'Act 3: the website goes live' },
      { p: 'The site says: "As a CFA charterholder I deliver better results." **Violation of VII(B)**, which bars using the charter to promise superior performance. He could have said that he holds the charter and what that involves. The site also shows "my five-year record", which was earned by a team of four at Dunmere. **Violation of III(D) and I(C).** He needs Dunmere’s permission and records, and must say whose results they are.' },
      { h3: 'Act 4: the paid report' },
      { p: 'A listed quarry company pays him to write about its shares. The deal is a flat fee plus options that grow in value if the shares rise. The report says only "sponsored content". **Violation of I(B)**: his pay depends on the opinion he reaches. **Violation of VI(A)** too, because readers are not told what the payment is. Paid research is allowed for a flat fee fixed in advance, with full disclosure of who paid, how much and in what form.' },
      { h3: 'Act 5: a job beyond him' },
      { p: 'A small insurer asks him to value its long-term liabilities. He has never done such work. He tells the client so, hires an experienced actuary, names that person in the contract, explains the extra cost, and takes a course himself. **No violation.** I(E) does not demand that you know everything. It demands that you do not pretend. Taking the job alone and hoping would have broken I(E), and I(C) as well if he had claimed the skill.' },
      { table: { caption: 'Leaving an employer: same act, different date', head: ['Act', 'While still employed', 'After leaving'], rows: [
        ['Registering a business', 'Allowed in own time', 'Allowed'],
        ['Asking clients to move', 'Violation of IV(A)', 'Allowed, unless a contract forbids it'],
        ['Paid work that competes', 'Only with written consent', 'Allowed'],
        ['Using files, models or lists', 'Only for the job', 'Violation without consent'],
        ['Using memory and skill', 'For the employer', 'Allowed']
      ] } },
      { p: 'For Dunmere the lessons are about process. Ask staff each year to declare outside work. Put a fair and lawful rule on contacting clients in the contract. On the day someone resigns, close access to files and remind the person in writing of what belongs to the firm.' },
      { key: 'When someone leaves a firm, the date decides: plan in your own time, take nothing, and ask clients to follow only after the last day.' }
    ] },

    { id: 'case-social', h: 'Case 10: the analyst with an anonymous channel', los: [0, 1], blocks: [
      { p: '**Dalia Ferreira**, CFA, covers retailers at Northgate Meridian. In her spare time she runs a video channel under the name "Ledger Owl", with 60,000 followers. There is no separate rule for social media. A video is a communication like any other, so the ordinary Standards apply to it, just faster and in front of more people.' },
      { h3: 'Act 1: the mask' },
      { p: 'The channel’s page says "Run by a CFA charterholder" and gives no name. **Violation of VII(B).** The charter belongs to a named person whose standing can be checked. She may write under a pen name, or she may cite the charter, but not both together.' },
      { h3: 'Act 2: the early video' },
      { p: 'On Sunday she tells followers that she is about to lift her rating on Coppice Stores. Northgate’s clients get the report on Tuesday. **Violation of III(B)**, since paying clients heard after strangers did, and of **IV(A)**, since she gave away work that belongs to her employer. If the video had come after the report, with Northgate’s consent, there would be no violation.' },
      { h3: 'Act 3: the link under the video' },
      { p: 'Each video carries a link to a trading app, "my favourite". The app pays her for every person who signs up. Neither viewers nor Northgate know. **Violation of VI(C).** It is a payment for a recommendation, so everyone who might rely on it must be told beforehand. The regular income from outside work linked to her job also needs Northgate’s written consent under IV(B).' },
      { h3: 'Act 4: the small company' },
      { p: 'She buys 20,000 shares of a tiny listed firm at $1.10. She then posts, "People inside tell me that a takeover is near". Nobody has told her any such thing. The price jumps and she sells at $1.75.' },
      { worked: { title: 'Worked example: her gain, and two verdicts', setup: 'Work out the profit and test the act.',
        steps: [
          'Gain: `20,000 × (1.75 − 1.10) = $13,000`',
          'Is it II(A)? No. She had no inside information, because she made it up',
          'Is it II(B)? Yes. She spread a false story to move a price and gain from it',
          'She also hid that she owned the shares, which breaks VI(A), and lied, which breaks I(C) and I(D)'
        ],
        answer: 'The best answer is market manipulation, II(B). The words "people inside" are bait for II(A).' } },
      { h3: 'Act 5: the study group' },
      { p: 'Ferreira also hosts an online group for candidates. **Theo Maddox**, who sat the Level II exam that morning, writes, "Two item sets on swaps, learn the currency ones". **Maddox violates VII(A)**: he revealed exam content.' },
      { p: 'When Ferreira reads it, she thanks him and pins the message to the top. **She violates VII(A) too**, because she helped to spread it. She should have removed it and told him why. Saying that the exam was hard, or that he disliked the programme, would have been fine.' },
      { h3: 'Act 6: one good video' },
      { p: 'After a talk with Northgate’s compliance team she opens a new channel in her own name. The first video explains bond duration, credits the textbook whose chart she uses, and names no security. **No violation.** Teaching in public is welcome. It is worth noticing what changed: her name is on it, her employer knows, the source is credited, and nobody is being nudged to trade.' },
      { p: 'Northgate needs a plain policy: staff register their accounts, get approval before posting on anything they cover, never publish ahead of the firm, and state holdings and payments in the post itself. The firm should also keep copies of business posts, since V(C) does not stop at paper.' },
      { trap: 'Followers are not clients, so students sometimes conclude that no duty applies. The duty broken in Act 2 is owed to the firm’s clients, who were told last.' },
      { key: 'A post is a professional communication: real name with the charter, clients first, payments and holdings shown, nothing false, and no exam content.' }
    ] },

    { id: 'policies', h: 'Judging a firm’s written policy', los: [0, 1], blocks: [
      { p: 'The first outcome speaks of practices and **policies** as well as conduct. So a question may show you a clause from a compliance manual and ask whether it meets the Standards. Nobody has done anything yet. You are asked whether a person who followed the clause exactly could still break a Standard. If the answer is yes, the clause is not good enough.' },
      { list: [
        '**Does it name the right moment?** "Disclose at year end" fails if clients decide in March.',
        '**Does it reach everyone?** A trading rule that leaves out spouses, trusts or junior staff has a hole.',
        '**Does it depend on choice?** "Allocate as the manager thinks fair" gives no protection. "Pro rata by order size" does.',
        '**Is it checked?** A rule with no reviewer does not meet the supervisor’s duty.'
      ] },
      { table: { caption: 'Five clauses, judged', head: ['Clause', 'Good enough?', 'Better wording'], rows: [
        ['"Advisers may tell key clients of a rating change before release"', 'No, III(B)', 'All clients are told at the same time'],
        ['"Staff may trade once the client order has been filled and compliance agrees"', 'Yes, VI(B)', 'Add family accounts and a holding report'],
        ['"Referral payments are shown in the annual report"', 'No, VI(C): too late', 'Shown to the client before any agreement'],
        ['"Model results may be shown if labelled as simulated, with assumptions"', 'Yes, III(D)', 'Add a second person’s check'],
        ['"Each head of desk is responsible for the desk’s conduct"', 'Not by itself, IV(C)', 'Add training, regular checks and steps to take on a warning']
      ] } },
      { p: 'When the question asks for the **best change**, pick the one that removes the chance of a breach, not the one that punishes it later. Stopping an order beats reviewing it next month. Telling everyone at once beats apologising to those who heard last.' },
      { key: 'Test a policy by imagining an employee who follows it to the letter: if that person could still break a Standard, the policy fails.' }
    ] },

    { id: 'closing-story', h: 'The closing vignette: Ashgrove Point Capital', los: [0], blocks: [
      { p: 'Now everything together, in the form that the exam uses. Read the story once with the six steps in mind. The next section takes it question by question.' },
      { h3: 'The firm and its people' },
      { p: '**Ashgrove Point Capital** runs the Ashgrove Small Company Fund and separate accounts for 60 private clients. **Renata Castellano**, CFA, is head of investments. **Duc Pham** is an analyst who has passed Level II and is registered for the Level III exam. **Isaac Whitlock**, CFA, looks after clients and writes the marketing.' },
      { h3: 'Monday: the factory visit' },
      { p: 'Pham joins a group visit to **Kestrel Filtration**. He already has a memo, dated the Friday before, that uses trade figures and supplier interviews to conclude that Kestrel’s earnings will fall 12%. On the tour he sees one of three production lines standing idle, as does everyone else.' },
      { p: 'In the canteen a Kestrel purchasing officer tells him quietly that Harrow Water, which provides 40% of Kestrel’s sales, gave notice that morning. "We announce it on Friday." Back at the office Pham goes straight to Castellano. He says, "I do not think that this is public. We should speak to compliance before anyone does anything."' },
      { p: 'Castellano replies, "Your memo is dated Friday. We were going to sell anyway." She orders the fund’s 400,000 shares to be sold at once. The price is $18.40. After Friday’s news it is $16.10.' },
      { h3: 'Thursday: a new view on a railway' },
      { p: 'After months of ordinary research, Ashgrove changes **Pellow Rail** from hold to buy. Three clients pay extra for the Premier service. The firm’s brochure, sent to everyone, says that Premier clients get longer meetings and calls, and that "all clients receive changes of advice at the same time". Whitlock rings the three at 9:00. The email to all 60 clients goes out at 16:00. Two Premier clients buy at 9:30.' },
      { h3: 'The brochure' },
      { p: 'Whitlock is also updating the firm’s brochure. His draft has three sentences about staff. (1) "Renata Castellano, CFA, has held the charter since 2009." (2) "Duc Pham, CFA (expected next year), covers industrial companies." (3) "Because our team includes CFA charterholders, clients can expect lower losses than at rival firms." Pham asks in writing for sentence 2 to be changed.' },
      { h3: 'The compliance manual' },
      { table: { caption: 'Extracts from the Ashgrove compliance manual', head: ['Clause', 'Text'], rows: [
        ['A', 'Research records are kept for five years, the period set by local law.'],
        ['B', 'Staff may trade a security for themselves as soon as the first client order in it has been placed.'],
        ['C', 'Gifts from brokers worth less than $100 may be accepted and must be entered in the gift log.']
      ] } },
      { fig: { type: 'flow', title: 'The Ashgrove timeline: the order of events carries the verdicts', steps: [['Friday before', 'Pham’s memo: earnings to fall 12%'], ['Monday', 'Visit, canteen remark, Pham warns Castellano, fund sells'], ['Thursday 9:00', 'Whitlock calls three clients on Pellow'], ['Thursday 16:00', 'Email to all 60 clients'], ['Friday', 'Kestrel announces the lost customer']] } },
      { key: 'Before looking at any question, know the people, the dates and the acts; here there are three covered people and five acts, besides three clauses to judge.' }
    ] },

    { id: 'closing-answers', h: 'The closing vignette, question by question', los: [0, 1], blocks: [
      { p: 'Each question is shown with its three choices, then every choice is tested. Pay as much attention to why the wrong ones fail as to why the right one stands.' },
      { worked: { title: 'Question 1: the Kestrel sale', setup: 'Who most likely violated the Standard on material nonpublic information? A: Pham only. B: Castellano only. C: both Pham and Castellano.',
        steps: [
          'Is it material? A customer with 40% of sales is leaving. Any investor would care, and the price later fell from $18.40 to $16.10. Yes',
          'Is it nonpublic on Monday? The officer said it would be announced on Friday. Yes',
          'Who acted on it? Castellano ordered the sale, knowing the fact',
          'Did Pham act, or cause others to act? He told his superior what he had heard, said that it was not public and asked for compliance to be brought in. He was trying to stop a trade, not start one. A and C fall',
          'Does the Friday memo save Castellano? The memo was a sound mosaic, and the idle line that all visitors saw could be added to it. But she sold after learning the secret, so it does not'
        ],
        answer: '**B.** Castellano violated II(A). Had the fund sold on Friday, on the memo alone, there would have been no breach.' } },
      { p: 'The sale spared the fund a loss of $2.30 on each of 400,000 shares, or $920,000. The question may mention a figure like this to suggest that Castellano served her clients. Loyalty to clients under III(A) never covers a trade that breaks the rules of the market.' },
      { worked: { title: 'Question 2: the Pellow Rail calls', setup: 'Whitlock’s calls to the Premier clients most likely: A: did not violate the Standards, because the Premier service was disclosed. B: violated the Standard on fair dealing, because those clients could act before the others. C: violated the Standard on fair dealing, because offering different levels of service is not permitted.',
        steps: [
          'Different service levels are allowed if they are disclosed and do not put other clients at a disadvantage. So C states a rule that does not exist, though its verdict is right',
          'What was disclosed? Longer meetings and calls. The brochure promised that changes of advice go to all at the same time. A relies on a disclosure that says the opposite',
          'What happened? Three clients heard seven hours early and two of them bought. The other 57 had no chance to do so'
        ],
        answer: '**B.** Whitlock violated III(B). He could have rung them at 16:05, after the email, and kept both the extra service and his duty.' } },
      { worked: { title: 'Question 3: the brochure sentences', setup: 'Which sentence is most likely consistent with the Standards? A: sentence 1. B: sentence 2. C: sentence 3.',
        steps: [
          'Sentence 1 is a true fact about a person who holds the charter, and promises nothing. It passes',
          'Sentence 2 puts the letters after the name of someone who has not earned them. Adding "expected" does not help, since there is no partial or future charter. He may be called a Level III candidate, because he is registered for that exam',
          'Sentence 3 links the charter to better results. That breaks VII(B), and "can expect lower losses" is a promise that breaks I(C)'
        ],
        answer: '**A.** Note who is at fault for sentence 2: Whitlock, who wrote it. Pham saw it and asked in writing for a correction.' } },
      { worked: { title: 'Question 4: the compliance manual', setup: 'Which clause least likely meets the requirements of the Standards? A: clause A. B: clause B. C: clause C.',
        steps: [
          'Clause A keeps records for the period that the law sets. Seven years is a recommendation for places where no rule exists. It passes',
          'Clause C allows small gifts and logs them. A gift of that size is unlikely to bend a judgement. It passes',
          'Clause B lets staff trade when the **first** client order has been **placed**. Other clients may still be waiting, and even the first order may not have been filled. An employee who follows it exactly could trade ahead of clients'
        ],
        answer: '**B.** The clause fails VI(B). It should make staff wait until all client orders in the security are complete, and need clearance from compliance.' } },
      { h3: 'What the story left lying about' },
      { p: 'Good vignettes contain facts that matter to no question. The factory tour is innocent. The Premier fee is innocent. So is Pham’s memo. If you marked them as acts and cleared them in your first reading, they could not distract you later. That is the reward for steps 1 to 3.' },
      { p: 'Finally, what should Ashgrove change? Put a hold on any security the moment a possible secret is reported, with compliance and not the head of investments deciding when it lifts. Send all changes of advice through one system that reaches every client at once. Have a second person check how the charter is used in marketing. And rewrite clause B.' },
      { tip: 'In a set of four, spend about four minutes reading and marking, then two minutes on each question. If two choices remain, look for the one with a false word in it.' },
      { key: 'Every right answer rested on one fact in the text: who gave the order to sell, what the brochure promised, what the letters claim, and when staff may trade.' }
    ] }
  ],
  recap: [
    'Level II ethics questions test one act by one person inside a story that mixes good and bad conduct.',
    'Work in six steps: people, timeline, acts, name the Standard, test it, choose the least-wrong answer.',
    'Use only facts in the text; motive, small size, a boss’s approval and a happy client do not excuse a violation.',
    'Fair dealing compares clients with each other; priority of transactions compares clients with you and your firm.',
    'Suitability is about fit, diligence is about the work done, and competence is about the ability to do it.',
    'A failure to follow a recommended procedure is not a violation unless the duty behind it was broken.',
    'A mosaic of public and minor facts may be used; one material secret may not, even if you had already reached the same view.',
    'A supervisor needs a working system and a fast response to warnings, but does not guarantee that nobody will cheat.',
    'Market manipulation is a breach even when a client gains, and pension duties run to the members, not to the sponsor.',
    'Disclosure helps only if it comes before the client decides and says what the conflict or payment is.',
    'When someone leaves an employer, the last working day separates what is allowed from what is not.',
    'A firm’s policy fails if a person who follows it exactly could still break a Standard.'
  ],
  formulas: [],
  glossary: [
    ['Vignette', 'The story, about a page long, on which a set of Level II questions is based.'],
    ['Item set', 'One vignette with its group of four multiple-choice questions.'],
    ['Violation', 'Conduct that breaks a duty in the Code or the Standards.'],
    ['Recommended procedure', 'A habit or control suggested to prevent violations; not having it is not itself a violation.'],
    ['Material nonpublic information', 'An unpublished fact that would probably move a price or that a sensible investor would want to know.'],
    ['Mosaic', 'A conclusion built by joining public facts with unpublished facts that are too minor to be material.'],
    ['Restricted list', 'Securities that staff may not trade or write about without clearance, often because the firm holds a secret.'],
    ['Pre-clearance', 'Approval that staff must get before placing a trade for themselves.'],
    ['Blackout period', 'Days on which staff may not trade a security because clients are about to receive advice or trade.'],
    ['Pro rata allocation', 'Sharing a partly filled order in proportion to what each account asked for.'],
    ['Client commission credits', 'Benefits earned on client trades, also called soft dollars, which may pay only for things that help the client.'],
    ['Red flag', 'A warning sign, such as unusual trading, that a supervisor must follow up.'],
    ['Referral fee', 'Any payment or benefit given for recommending a person, product or service.'],
    ['Backtest', 'A simulation of how a strategy would have done in the past; it must be labelled as simulated.'],
    ['Co-investment', 'A chance for some investors to put extra money directly into a deal beside a private equity fund.'],
    ['Dissociate', 'To step away from an activity that breaks the rules, by refusing to take part and, if needed, by leaving.']
  ],
  checks: [
    ['264/88', '3'],
    ['12/20*100', '60%'], ['14*0.6', '8.4'], ['2*0.6', '1.2'], ['4*0.6', '2.4'], ['10/18*100', '55.6%'],
    ['17+4', '21%'], ['17+4+6', '27%'],
    ['90/3000*100', '3.0%'], ['210/3000*100', '7.0%'], ['900/3000*100', '30%'], ['210/(3000-900)*100', '10.0%'], ['15/3000*100', '0.5%'],
    ['75/2500*4*100', '12.0%'],
    ['600000*1.5/100', '9,000'], ['600000*0.6/100', '3,600'], ['600000*(1.5-0.6)/100', '5,400'],
    ['200e6*(0.55-0.40)/100', '300,000'],
    ['320/200', '1.6'], ['297/110', '2.7'], ['320-297', '23'], ['200-110', '90'],
    ['20000*(1.75-1.10)', '13,000'],
    ['18.40-16.10', '2.30'], ['400000*(18.40-16.10)', '920,000'], ['60-3', '57']
  ]
});
