export default { sets: [
  { t: 'Divided loyalties at Larch and Vale', d: 2, topic: 'l2-ethics-vignettes',
    v: [
      'Larch and Vale manages funds and publishes research in Wellington. The people named below are CFA charterholders.',
      'Henrike Adomako, an analyst, is in the last round of interviews to run investor relations at Sorrel Foods, a company that Adomako covers. No offer has been made. Adomako tells the head of research and compliance, who decide that the work may go on. The next day Adomako’s buy report on Sorrel goes to clients. It says nothing about the interviews.',
      'Priya Raghunathan manages a share fund. Her own savings are run by an outside firm under a contract that gives her no say in trades, and she learns of them from a statement every three months. Larch and Vale has approved the contract and receives copies of the statements. The latest one shows that the outside firm bought Pell Rail for her one day before her fund did.',
      'Mateo Castellanos advises families. He and an accountant have agreed to send clients to each other whenever they can. No money changes hands. Castellanos has told his employer. He tells clients that the accountant is “excellent, and I say so as someone who has seen the work”.',
      'Dieter Achebe-Roth trades for the firm. On the same morning he receives an order to sell Quoin Cement for client accounts and another to sell it for the firm’s own capital account. The shares trade thinly. He completes the firm’s order first and the clients’ order after lunch, at a price 2% lower. He gains nothing himself.'
    ],
    q: [
      { d: 3, at: 'who-to-tell', s: 'In publishing the report on Sorrel Foods, Adomako:',
        a: 'violated the Standard on conflicts of interest, because clients were not told of the interviews',
        w: [['did not violate the Standards, because the employer knew of the interviews and allowed the work', 'misread', 'Telling the employer is one duty and telling clients is another. Approval inside the firm does not warn the reader of the report.'],
            ['did not violate the Standards, because there can be no conflict until a job offer has been made', 'formula', 'The hope of an offer is enough to make a reasonable reader wonder about a kind report on the possible employer.']],
        e: 'An analyst who wants a job from a company has a strong reason to please it. The best answer was to pass the coverage to a colleague until the talks ended. If Adomako did publish, the conflict had to be shown plainly in the report.' },
      { d: 2, at: 'priority', s: 'With regard to the purchase of Pell Rail in her own account, Raghunathan:',
        a: 'did not violate the Standards, because she neither chose the trade nor knew of it',
        w: [['violated the Standard on priority of transactions, because her account bought before the fund', 'misread', 'The order of dates looks bad, but the Standard is about putting one’s own trades first or using knowledge of client trades. She did neither.'],
            ['violated the Standard on priority of transactions, because managers may not own what clients own', 'formula', 'There is no such ban. Managers may hold the same shares, provided that clients come first and the holding is disclosed where needed.']],
        e: 'An outside manager with full control, no contact about trades, and approval and reports to the employer keep her knowledge away from her own account. If she had hinted to the outside firm that Pell Rail was worth a look, the verdict would change.' },
      { d: 2, at: 'referral-rules', s: 'Castellanos’s arrangement with the accountant:',
        a: 'violates the Standard on referral fees, because clients are not told that he gets clients in return',
        w: [['does not violate the Standards, because no money is paid by either side for the clients who are sent', 'formula', 'The Standard covers any benefit received or paid for a recommendation. New clients are worth money.'],
            ['does not violate the Standards, because he has told his employer and honestly rates the accountant', 'misread', 'Clients and prospects must be told too. An honest opinion can still have a reward behind it, and the client should be able to weigh that.']],
        e: 'A promise to send each other clients is a referral benefit in kind. Before clients act on the advice, they should hear that the two exchange clients, so that they can judge how independent the praise is.' },
      { d: 2, at: 'priority', s: 'In handling the two Quoin Cement orders, Achebe-Roth:',
        a: 'violated the Standard on priority of transactions, because client orders come before the firm’s own',
        w: [['did not violate the Standards, because he made no personal gain from the order in which he traded', 'misread', 'Personal gain is not needed. The Standard also ranks clients ahead of the employer.'],
            ['did not violate the Standards, because a trader’s first duty is to the capital of the employer', 'sign', 'This turns the ranking upside down. Clients come first, then the employer, then the member.']],
        e: 'VI(B) gives trades for clients priority over trades for the employer’s own account as well as over personal ones. In a thin market the firm’s order took the better price and left clients with one 2% lower. The clients’ order should have gone first.' }
    ] }
] };
