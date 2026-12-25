export default { sets: [
  { t: 'Four claims at Aldgate Row', d: 2, topic: 'l2-ethics-vignettes',
    v: [
      'Aldgate Row is a fund manager in Cape Town. Compliance is reviewing four matters.',
      'Agnieszka Dabrowska was registered for the Level I exam in February. Behind with her studies, she asked CFA Institute to move her to a later date on medical grounds and sent a note from a friend who is a doctor. She had not been ill. The request was granted. She sat the exam in May, followed every rule and passed.',
      'Lucinda Aboagye, a charterholder who has never had any role in setting or marking the exams, writes a blog for candidates. One post says: “I would start with the topics that carry the largest weights in the outline on the CFA Institute website. In my opinion the exams reward memory more than they should, and I have told CFA Institute so.”',
      'Ruan Petrosyan belongs to CFA Institute as a member but does not hold the charter. Petrosyan passed Level II two years ago, has not registered for Level III and plans to do so next month. At Petrosyan’s request, the firm’s website says: “Ruan Petrosyan, Level III candidate in the CFA Program.”',
      'Aboagye also approves the firm’s advertising. A new advertisement for a bond fund says: “Managed by a CFA charterholder, so you can be sure that the fund meets the standards set by CFA Institute.” The manager is a charterholder in good standing. The advertisement shows no returns, and it gives the fund’s yearly charge of 0.45% correctly.'
    ],
    q: [
      { d: 2, at: 'exam-day', s: 'By sending the doctor’s note, Dabrowska:',
        a: 'violated the Standard on conduct in CFA Institute programmes, because she misled the Institute',
        w: [['did not violate the Standards, because she later sat the exam fairly and passed on merit', 'misread', 'The breach was complete when the false note was sent. A fair exam afterwards does not undo it.'],
            ['did not violate the Standards, because the rules on exams begin only on the day of the exam', 'formula', 'The duty covers dealings with the Institute about its programmes at any time, including registration and requests for a new date.']],
        e: 'Dabrowska was a candidate and gave the Institute false information to gain something that other candidates in her position would be refused. That harms the fairness of the programme under Standard VII(A), and the false note also raises the question of misconduct.' },
      { d: 2, at: 'opinions-volunteers', s: 'Aboagye’s blog post:',
        a: 'does not violate the Standards, because it uses public facts and gives an honest opinion',
        w: [['violates the Standard on conduct in CFA Institute programmes, because it steers candidates to certain topics', 'misread', 'The advice rests on weights that anyone can read on the website. It would be a breach if it drew on what was in an exam.'],
            ['violates the Standard on conduct in CFA Institute programmes, because it criticises the exams in public', 'formula', 'Members may disagree with the Institute openly. The Standard protects the honesty and security of the programme, not its popularity.']],
        e: 'Aboagye has no inside knowledge of the exams, so advice based on published weights gives nothing away. The view on memory is marked as opinion. No exam content and no false statement appear in the post.' },
      { d: 2, at: 'status', s: 'The website’s description of Petrosyan:',
        a: 'violates the Standard on references to the CFA Program, because there is no current registration',
        w: [['does not violate the Standards, because someone who has passed Level II is by definition at Level III', 'misread', 'Passing one level does not enrol anyone in the next. “Candidate” needs a live registration or an exam awaiting its result.'],
            ['violates the Standard on references to the CFA Program, because only the charter may be mentioned', 'formula', 'Candidacy and levels passed may both be mentioned when they are true. “Passed Level II of the CFA Program” would be fine here.']],
        e: 'Petrosyan sat Level II two years ago and is registered for nothing, so is not a candidate today. A plan to register does not change that. The site should state the level passed and add the candidacy only once the registration is accepted.' },
      { d: 3, at: 'claims', s: 'By approving the new advertisement, Aboagye:',
        a: 'violated the Standard on references to the designation, because it implies that the Institute vouches for the fund',
        w: [['did not violate the Standards, because the manager of the fund truly holds the charter and is in good standing', 'misread', 'The first half of the sentence is true. The second half draws a conclusion that the charter does not support.'],
            ['violated the Standard on performance presentation, because it praises the fund and shows no returns', 'formula', 'No result is claimed, so there is nothing to present unfairly. An advertisement need not show returns.']],
        e: 'The charter is awarded to a person. CFA Institute does not test, approve or watch over funds. “Managed by a CFA charterholder” could stay, but the promise attached to it has to go. It may also break the Standard on misrepresentation.' }
    ] }
] };
