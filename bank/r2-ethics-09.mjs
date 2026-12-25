export default { sets: [
  { t: 'Growing fast at Fenbrook Digital', d: 3, topic: 'l2-ethics-vignettes',
    v: [
      'Fenbrook Digital invests small savings through an app. Linnea Rask, who runs partnerships, and Amaru Quispe, who heads investments, are CFA charterholders. Devraj Iyer, an analyst, is registered for the next Level III exam.',
      'Rask signs an agreement with a popular video presenter, who will receive $40 for every person who opens an account through a link. The presenter’s videos praise the app and say nothing about the payment. Neither the app nor the website mentions it. Fenbrook’s directors know the terms and are pleased with them.',
      'Quispe designed the app’s ten questions and approved the rule that turns the answers into a portfolio. The rule uses only the three questions about feelings towards risk. A client who answered “I need this money for a house in eight months” and “falls do not worry me” was placed 90% in shares. The app applies the rule to everyone in the same way, and clients may change their portfolio at any time.',
      'Iyer finds that Fenbrook accepts clients in a neighbouring country without the licence that its law requires. Iyer tells Quispe, who replies that growth comes first and asks Iyer to go on working on the project. Iyer writes to compliance, refuses further work on it and keeps a record. Neither country’s law requires such matters to be reported, and Iyer does not tell the regulator.',
      'A page written by Rask says: “Our clients in the Balanced portfolio earned 7.4% last year after fees.” The figure comes from a model portfolio. Actual clients, whose deposits arrived through the year, earned between 4.1% and 6.9%.'
    ],
    q: [
      { d: 2, at: 'r2-ethics-07/referral-rules', s: 'The agreement with the video presenter, as it is carried out, breaches the Standard on:',
        a: 'referral fees',
        w: [['additional compensation', 'formula', 'That Standard is about outside pay that a member receives and that could conflict with the employer’s interest. Here Fenbrook pays, and its directors know.'],
            ['fair dealing', 'misread', 'Fair dealing is about treating clients evenly when giving advice or trading. The fault here is a hidden reward for bringing people in.']],
        e: 'Standard VI(C) covers payments made for recommending a service, as well as payments received. People should be told, before they open an account, that the presenter earns $40 for each of them. The directors’ knowledge does not help the people who are watching.' },
      { d: 2, at: 'case-wealth', s: 'With regard to the client who needs the money in eight months, Quispe:',
        a: 'violated the Standard on suitability, because the rule ignores a time horizon that the client gave',
        w: [['did not violate the Standards, because the same rule is applied to every client of the app', 'formula', 'Treating everyone alike is not the same as treating each one suitably. The rule is equally blind to every short horizon.'],
            ['did not violate the Standards, because clients are free to change their portfolio at any time', 'misread', 'The client came for advice. Being able to correct unsuitable advice does not make it suitable.']],
        e: 'Standard III(C) asks for a match with the client’s horizon and needs as well as their willingness to take risk. Money for a house in eight months cannot be 90% in shares. Collecting the answer and then not using it makes matters worse, and a computer rule leaves the duty with the person who approved it.' },
      { d: 3, at: 'must-should', s: 'In dealing with the missing licence, Iyer:',
        a: 'did not violate the Standards, having raised the matter and stepped away from it',
        w: [['violated the Standard on knowledge of the law by not telling the regulator', 'formula', 'The Standards do not in general require a report to the authorities. Here no law does either.'],
            ['violated the Standard on loyalty to the employer by refusing the work', 'misread', 'Loyalty never extends to helping with a breach of the law. Refusing such an instruction is what the Code expects.']],
        e: 'Standard I(A) forbids knowingly taking part in or helping a violation. A candidate is bound by it as a member is. Iyer raised it with a senior person, took it to compliance, stopped working on the project and kept a record. If the firm carries on, Iyer may have to think about leaving.' },
      { d: 2, at: 'case-quant', s: 'Rask’s sentence about the Balanced portfolio:',
        a: 'violates the Standard on performance presentation, because a model’s result is shown as clients’ own',
        w: [['does not violate the Standards, because the figure is a correct result and is stated after fees', 'misread', 'The figure is right for the model. The sentence says that clients earned it, and not one of them did.'],
            ['violates the Standard on confidentiality, because it reveals what the firm’s clients have earned', 'formula', 'A single figure for a whole group reveals nothing about any one client, and it is not even their result.']],
        e: 'Standard III(D) requires performance to be fair, accurate and complete. Clients earned from 4.1% to 6.9%. The page could show 7.4% if it said clearly that this is a model portfolio and explained why real accounts differ.' }
    ] }
] };
