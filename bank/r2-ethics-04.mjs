export default { sets: [
  { t: 'A mistake, a drift, a record and a daughter', d: 2, topic: 'l2-ethics-vignettes',
    v: [
      'Marlin Bay Advisers manages accounts for families in Durban. The staff named below are CFA charterholders.',
      'Trader Tarquin Mbatha buys 10,000 shares of the wrong company for a client. Mbatha moves the shares into the firm’s own account at the price that the client paid, and by the time they are sold they have lost $14,000. A broker offers to make good the firm’s loss. In return, Mbatha sends the broker other clients’ orders for the rest of the year at 3 cents a share. The firm’s usual brokers fill such orders equally well for 1 cent.',
      'Folasade Oyelaran has full authority over Mr Pretorius’s account. His investment policy statement (IPS) allows 40% to 60% in shares. A strong market takes the figure to 66%. Oyelaran advises Mr Pretorius to sell some. He would rather wait five weeks, until the new tax year. He signs a dated exception to the IPS that sets out the extra risk, the firm approves it, and Oyelaran sells on the agreed day.',
      'Bongani Reddy presents the firm’s balanced strategy. Six years ago the firm wrote down which accounts the results would include: all balanced accounts, except those whose owners limit which shares may be bought. Two accounts are left out for that reason, and both lagged this year. The presentation states the rule, includes accounts that closed during the year and shows returns after fees.',
      'Another client, Mr Adler, died in March. His will names a lawyer as the only executor. In April his daughter, who has no authority over the estate, asks Oyelaran how he was invested. “Mostly bonds,” says Oyelaran, “and rather less than you might expect.”'
    ],
    q: [
      { d: 3, at: 'brokerage', s: 'In dealing with the $14,000 loss, Mbatha:',
        a: 'violated the Standard on loyalty, prudence and care, because clients’ commissions paid for the firm’s error',
        w: [['did not violate the Standards, because the client whose account held the error lost nothing', 'misread', 'That client was protected. The other clients were not: they paid 2 cents a share more than they needed to for the rest of the year.'],
            ['did not violate the Standards, because the choice of broker is left to the manager’s judgement', 'formula', 'The manager may choose, but only for the clients’ benefit. Commissions belong to clients, and this choice served the firm.']],
        e: 'A firm must bear the cost of its own mistakes. Here the broker paid first and was then repaid through higher commissions on client orders, with no better execution or useful research in return. That is a misuse of client assets under Standard III(A).' },
      { d: 3, at: 'suitability-ips', s: 'By leaving 66% in shares for five weeks, Oyelaran:',
        a: 'did not violate the Standards, because the client agreed in writing to a dated exception',
        w: [['violated the Standard on suitability, because an account outside its limits must be traded back at once', 'formula', 'The IPS belongs to the client, who may change it when properly advised. A written and dated exception is such a change.'],
            ['violated the Standard on loyalty, because a manager with full authority may not follow a client’s wishes', 'misread', 'Full authority lets the manager act without asking. It does not stop the client from giving an informed instruction about their own money.']],
        e: 'The market, not a purchase, broke the limit. Oyelaran noticed, advised a sale, made the extra risk clear, had the IPS amended for a fixed period and then sold as agreed. Leaving the drift alone and saying nothing would have been a violation.' },
      { d: 2, at: 'performance', s: 'The way that Reddy presents the balanced strategy:',
        a: 'does not violate the Standards, because the rule was set in advance and is disclosed',
        w: [['violates the Standard on performance presentation, because two weaker accounts were left out', 'misread', 'They were left out for limits that their owners had set, under a rule older than the results. Choosing them for their results would be the breach.'],
            ['violates the Standard on performance presentation, because closed accounts are still counted', 'sign', 'It is the other way round. Dropping closed accounts would flatter the record, so keeping them for the time they were managed is right.']],
        e: 'Accounts whose owners restrict the choice of shares do not show what the strategy does. A definition fixed beforehand, applied whatever the results and stated to the reader gives a fair, accurate and complete picture.' },
      { d: 2, at: 'confidentiality', s: 'By answering Mr Adler’s daughter, Oyelaran:',
        a: 'violated the Standard on confidentiality, because the daughter had no authority over the estate',
        w: [['did not violate the Standards, because the duty of confidentiality to Mr Adler ended with his death', 'formula', 'The duty covers former clients too. After a death, the person entitled to the information is the one who acts for the estate.'],
            ['did not violate the Standards, because no account number, holding or exact amount was given', 'misread', 'The answer revealed the kind of investments and hinted at the size of the estate. Confidential information can be passed on without a single figure.']],
        e: 'None of the exceptions applies: no law required the answer, no illegal act was involved, and nobody entitled to agree had agreed. The kind and correct reply was to refer the daughter to the executor.' }
    ] }
] };
