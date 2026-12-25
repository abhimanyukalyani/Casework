export default { sets: [
  { t: 'Registry files, loan rooms and a Friday close', d: 3, topic: 'l2-ethics-vignettes',
    v: [
      'Harrowdale Partners runs share, loan and options funds from Dublin. The staff named below are CFA charterholders.',
      'Joaquín Belmonte follows a listed lift maker, Tarvos. Belmonte travels to a county court and, for a small fee that anyone can pay, reads the file of a claim against Tarvos. The claim is far larger than investors seem to think. No newspaper has mentioned the file. Belmonte sells the fund’s Tarvos shares that afternoon.',
      'Adaeze Lindholm runs the loan fund. As a lender to Corvina Shipping, the fund has signed for access to a private data room. There Lindholm reads that Corvina will breach a loan condition next month. The next day Lindholm buys credit default swaps, which gain value if Corvina’s credit worsens, to protect the loan that the fund already holds.',
      'Kasimir Wolde runs the options fund. It has sold call options on Nordvik shares with a strike price of $40, which expire at Friday’s closing price. With four minutes to go the shares trade at $40.30. Wolde sells 300,000 Nordvik shares that the fund owns, the close is $39.95 and the options expire worthless. On Monday Wolde buys the shares back. A colleague’s note says that Wolde “just needed it under forty”.',
      'Ines Okoro spends three weeks buying 4% of a small company, Tarla Ceramics, for a fund that holds shares for years. Okoro splits the purchases into small orders to keep the cost down, and files every ownership notice on time. The price rises 9%.'
    ],
    q: [
      { d: 2, at: 'nonpublic', s: 'By selling the Tarvos shares, Belmonte:',
        a: 'did not violate the Standards, because the court file was open to anyone',
        w: [['violated the Standard on material nonpublic information, because investors had not noticed the claim', 'misread', 'Public means available to the market, not widely read. Nobody gave Belmonte special access.'],
            ['violated the Standard on material nonpublic information, because one fact alone led to the sale', 'formula', 'The rule against relying on a single important fact applies to nonpublic facts. A public one may be used however important it is.']],
        e: 'The claim was material, but the file was public: any person could visit the registry, pay the fee and read it. Taking the trouble to look where others do not is good research.' },
      { d: 3, at: 'act', s: 'By buying the credit default swaps, Lindholm:',
        a: 'violated the Standard on material nonpublic information, because the trade used the data room news',
        w: [['did not violate the Standards, because the trade only protected a loan that the fund already held', 'misread', 'Avoiding a loss with inside information is as unfair to the other side of the trade as making a gain with it.'],
            ['did not violate the Standards, because the swaps are not securities issued by Corvina', 'formula', 'The ban covers any instrument whose price depends on the information, and swaps on Corvina’s credit clearly do.']],
        e: 'The data room was open to lenders only, and an expected breach of a loan condition would move Corvina’s credit price. Lindholm received the news in order to manage the loan as a lender, not to trade in the market. Once in the data room, Lindholm should have stopped trading Corvina instruments until the news was public.' },
      { d: 2, at: 'transaction-based', s: 'Wolde’s sale of 300,000 Nordvik shares on Friday:',
        a: 'violated the Standard on market manipulation, because its purpose was to set the closing price',
        w: [['did not violate the Standards, because the fund owned the shares and took a real price risk', 'misread', 'The trade was real, but it was made to create a false closing price for the option holders. Real ownership does not change that purpose.'],
            ['violated the Standard on priority of transactions, because it came before the option holders’ trades', 'formula', 'That Standard ranks clients ahead of the firm and its staff. The option holders are not Harrowdale’s clients.']],
        e: 'Intent decides. The timing, the note about needing the price “under forty” and the purchase on Monday all show that Wolde sold to push the close below the strike, which cheated the holders of the options. This is transaction-based manipulation.' },
      { d: 2, at: 'legitimate', s: 'In buying the Tarla Ceramics shares, Okoro:',
        a: 'did not violate the Standards, because the orders reflected a real wish to own the shares',
        w: [['violated the Standard on market manipulation, because the purchases drove the price up by 9%', 'formula', 'Moving a price is not manipulation. Any large buyer of a small company does that. The question is whether the aim was to mislead.'],
            ['violated the Standard on material nonpublic information, because the plan to go on buying was secret', 'misread', 'An investor’s own trading plan is not inside information about the company. Nobody has to announce orders beyond the legal notices.']],
        e: 'Okoro bought to hold, met every disclosure rule and split the orders to lower the clients’ cost. No false signal was sent. Compare this with a buyer who pushes the price up in order to sell to others.' }
    ] }
] };
