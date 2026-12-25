export default { sets: [
  { t: 'One busy quarter at Calderwick Research', d: 2, topic: 'l2-ethics-vignettes',
    v: [
      'Calderwick Research in Glasgow sells advice to private investors. The analysts named below are CFA charterholders. In January the firm’s research committee checked a data vendor’s methods and approved its emissions figures for general use.',
      'Imran Bashir builds a list of low-carbon shares from the vendor’s data and names the vendor in the report. The vendor shows zero emissions for Dunlin Cement. Bashir knows that making cement releases a great deal of carbon and finds the figure odd, but puts Dunlin on the list because the vendor is approved.',
      'On Monday Greta Halloran publishes a buy report on Tern Bridges, a builder, after six weeks of work. On Thursday the government cancels Tern’s largest contract without warning. On Friday Halloran sends all clients a sell report that explains what changed. A client complains that nobody who reverses within a week can have done the work.',
      'Lukas Vos emails all clients about a bond fund that invests in one developing country: “The yield is now 11%. In our opinion this pays you well for the main risk, a fall in the currency. Ask me for the full report.” Since last month that country has let foreign investors take out only 5% of their money each quarter. Vos knows this. The email does not mention it, because Vos expects the limit to be lifted soon.',
      'Mei Tanaka’s report begins: “Our screen of 900 companies left 12.” Tanaka had typed the rules of the screen into an AI tool. The rules and the tool’s answers were not saved. The published report and the accounts of the 12 companies were.'
    ],
    q: [
      { d: 2, at: 'others-research', s: 'By putting Dunlin Cement on the list, Bashir:',
        a: 'violated the Standard on diligence and reasonable basis, because a clear reason for doubt was ignored',
        w: [['did not violate the Standards, because the research committee had checked and approved the vendor', 'misread', 'A checked source may normally be relied on. That ends once the user has a specific reason to think that a figure is wrong.'],
            ['violated the Standard on misrepresentation, because the emissions figures came from someone else', 'formula', 'Using another party’s data is fine when the source is named, and the report names the vendor.']],
        e: 'The committee’s approval covers the vendor’s methods in general. It cannot cover a figure that Bashir could see was almost impossible. A call to the vendor or a look at Dunlin’s own report was the least that the doubt required.' },
      { d: 2, at: 'enough-work', s: 'With regard to Tern Bridges, Halloran:',
        a: 'did not violate the Standards, because each report had a sound basis when it was written',
        w: [['violated the Standard on diligence and reasonable basis, because the buy report was wrong within days', 'misread', 'A basis is judged on what could be known on the day. Six weeks of work came before an event that nobody expected.'],
            ['violated the Standard on fair dealing, because clients who bought on Monday were not repaid', 'formula', 'Fair dealing asks that all clients hear at about the same time, and they did. It does not insure them against losses.']],
        e: 'New facts should change a view. Halloran did the work first, reacted quickly when a material fact changed, told every client together and gave the reason. Leaving the buy rating in place to look consistent would have been the breach.' },
      { d: 3, at: 'vb-facts-risks', s: 'Vos’s email about the bond fund:',
        a: 'violates the Standard on communication, because it leaves out a limit on getting money back',
        w: [['does not violate the Standards, because a short message may leave the details to a full report', 'misread', 'It may leave out details, but not a major risk that is already in force. An offer of more information does not warn anyone.'],
            ['violates the Standard on communication, because it does not mark the view on yield as an opinion', 'formula', 'It does so, with the words “in our opinion”. The fault lies in what is missing.']],
        e: 'V(B) requires significant limits and risks to be disclosed. A cap of 5% a quarter means that it could take five years to get out in full, which matters to almost any investor. That Vos expects it to end is itself a forecast that clients should be allowed to judge.' },
      { d: 2, at: 'vc-records', s: 'With regard to the screen, Tanaka:',
        a: 'violated the Standard on record retention, because the step from 900 to 12 can no longer be shown',
        w: [['did not violate the Standards, because the report and the accounts of all 12 companies were kept', 'misread', 'These support the views on the 12. Nothing supports the claim that they were the ones left out of 900.'],
            ['violated the Standard on diligence and reasonable basis, because AI tools may not be used in research', 'formula', 'There is no such ban. A tool may be used if the analyst understands it, checks its output and keeps the record.']],
        e: 'V(C) covers whatever supports the analysis, in any form. For a screen, that means the rules, the date, the data and the results. Had the typed rules and the tool’s answers been saved in the firm’s files, there would be nothing to complain about.' }
    ] }
] };
