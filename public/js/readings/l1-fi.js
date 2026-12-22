/* Level I Fixed Income: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-fi-01',
    walk: { intro: "A 10-year, 7% senior unsecured bond with ₹1,000 par, issued three years ago by an Indian bank in US dollars in Singapore.", steps: ["Yearly interest: 7% × 1,000 = 70 per bond.", "Tenor: 10 − 3 = 7 years left.", "Ranking: senior unsecured, so behind any secured debt but ahead of subordinated debt.", "Type: a dollar bond sold outside the US, so a Eurobond."] },
    struggle: 'Lots of new words at once: tenor, indenture, covenant, seniority. Each one is simple, but they blur together.',
    flow: 'A bond is a loan written down in a standard form. First come the basic terms of the loan, then who gets paid first if things go wrong, then the promises the borrower makes, and last the legal home of the bond.',
    ideas: [
      { h: 'A bond is a loan you can sell to someone else',
        p: 'Every bond states its issuer (the borrower), its maturity date, its par value (the amount repaid at the end), its coupon rate (the interest paid on par each year) and the currency it pays in. Tenor is the time left until maturity, so it shrinks every day; maturity is fixed.',
        eg: 'You lend ₹1 lakh to a friend’s café on an IOU: 8% a year, repaid in three years. That IOU has an issuer, par of ₹1 lakh, a coupon of 8% and a maturity. Turn it into a standard document you could sell to a stranger and you have a bond.',
        trap: 'Coupon rate times par gives the yearly interest in money. The coupon rate is not the bond’s yield; the yield depends on the price you pay.' },
      { h: 'Seniority decides who is paid first if the issuer fails',
        p: 'Secured debt is backed by specific assets (collateral). Unsecured debt has only a general claim. Within each, senior debt is paid before subordinated (junior) debt. Lower in the queue means more risk, so it pays a higher yield.',
        eg: 'If a person goes bankrupt, the bank with a claim on the house is paid from the house first. The credit card company waits with everyone else for whatever is left.',
        trap: 'Secured does not mean safe. Collateral can lose value, and the yield still depends on the issuer’s overall strength.' },
      { h: 'Credit enhancement adds a cushion for bondholders',
        p: 'Internal enhancement comes from the deal itself: subordination (junior tranches take losses first), overcollateralisation (more assets than debt) and reserve accounts. External enhancement comes from a third party, such as a bank guarantee or a letter of credit.',
        eg: 'A friend co-signs your loan: that is external enhancement. Putting down a bigger deposit than the lender asks for is like overcollateralisation.',
        trap: 'External enhancement is only as strong as the third party that gives it.' },
      { h: 'Covenants are the borrower’s promises',
        p: 'The indenture (or trust deed) is the bond’s legal contract, and a trustee watches over it for bondholders. Affirmative covenants are things the issuer must do, such as pay on time and keep insurance. Negative covenants are things it must not do, such as add more debt above a limit or sell key assets.',
        eg: 'A flat lease says you must pay rent by the 5th (affirmative) and you must not sublet (negative).',
        trap: 'Negative covenants protect bondholders but limit the issuer; tighter covenants usually mean the issuer can borrow at a lower rate.' },
      { h: 'Where a bond is issued sets its rules',
        p: 'A domestic bond is issued by a local issuer in the local market and currency. A foreign bond is issued by an outside issuer in another country’s market and currency. A Eurobond is issued outside the jurisdiction of the currency it pays in, and is usually lighter on regulation. Tax treatment can differ too, for example interest that is tax-free for some investors.',
        eg: 'An Indian company selling rupee bonds in India issues domestic bonds. A Japanese company selling rupee bonds in India issues foreign bonds. An Indian company selling US dollar bonds in London issues Eurobonds.',
        trap: 'A Eurobond need not be in euros. The name is about being outside the currency’s home market.' }
    ],
    case: {
      title: 'Reading the term sheet of a power company bond',
      intro: '<p><strong>Sahyadri Power</strong> issues ₹500 crore of bonds. Par is ₹1,000 a bond, the coupon is 8.4% paid once a year, and the bonds mature in seven years. They are senior and secured by the company’s two hydro plants. The trust deed says Sahyadri must keep its debt below four times its yearly operating profit, must not sell either plant while the bonds are outstanding, and must send audited accounts to the trustee each year.</p>',
      qa: [
        { q: 'How much interest does one bond pay each year?', a: '<p>8.4% × ₹1,000 = <strong>₹84</strong> a year.</p>' },
        { q: 'Three years after issue, what is the bond’s tenor?', a: '<p><strong>Four years.</strong> Maturity is fixed at seven years from issue; tenor is the time left.</p>' },
        { q: 'Sort the three promises into affirmative and negative covenants.', a: '<p>Sending audited accounts is <strong>affirmative</strong> (something it must do). Not selling the plants is <strong>negative</strong>. The debt limit is also <strong>negative</strong>: it stops the company borrowing more than four times operating profit.</p>' },
        { q: 'Sahyadri also has unsecured subordinated bonds. If it fails, which bonds are paid first, and which should yield more today?', a: '<p>The <strong>senior secured</strong> bonds are paid first, from the hydro plants. The <strong>subordinated</strong> bonds are further back in the queue, so investors want a higher yield to hold them.</p>' }
      ]
    },
    questions: [
      { stem: 'A bond issued five years ago with an original maturity of 12 years has a tenor of:',
        options: [
          { text: '7 years', correct: true },
          { text: '12 years', tag: 'misread', why: 'That is the original maturity. Tenor is the time left until the bond matures.' },
          { text: '5 years', tag: 'misread', why: 'That is the time since issue, not the time remaining.' }
        ],
        explain: '12 − 5 = 7 years remaining.' },
      { stem: 'Which of the following is a negative covenant?',
        options: [
          { text: 'The issuer may not pledge its main factory to other lenders.', correct: true },
          { text: 'The issuer must maintain insurance on its assets.', tag: 'sign', why: 'This is something the issuer must do, so it is an affirmative covenant.' },
          { text: 'The issuer must pay interest and principal on time.', tag: 'sign', why: 'Paying on time is an affirmative covenant.' }
        ],
        explain: 'Negative covenants stop the issuer doing something that would hurt bondholders, such as giving the same asset to other lenders.' },
      { stem: 'A Brazilian company issues bonds in US dollars, sold to investors in London. These bonds are best described as:',
        options: [
          { text: 'Eurobonds', correct: true },
          { text: 'Foreign bonds', tag: 'misread', why: 'A foreign bond is sold in the market of the currency it pays in, here the US. These are sold outside the US.' },
          { text: 'Domestic bonds', tag: 'misread', why: 'A domestic bond is a local issuer in its own market and currency.' }
        ],
        explain: 'The dollar bonds are issued outside the US, the home of their currency, so they are Eurobonds.' },
      { stem: 'Which is an example of external credit enhancement?',
        options: [
          { text: 'A bank letter of credit backing the bonds', correct: true },
          { text: 'Overcollateralisation of the bond issue', tag: 'formula', why: 'Overcollateralisation comes from the deal itself, so it is internal.' },
          { text: 'A junior tranche that absorbs losses first', tag: 'formula', why: 'Subordination is built into the deal, so it is internal.' }
        ],
        explain: 'External enhancement comes from a third party, such as a bank or an insurer.' },
      { stem: 'All else equal, which bond of the same issuer should offer the lowest yield?',
        options: [
          { text: 'Senior secured', correct: true },
          { text: 'Senior unsecured', tag: 'sign', why: 'Without collateral it ranks behind secured debt, so it pays more.' },
          { text: 'Subordinated unsecured', tag: 'sign', why: 'This is last in the queue, so it pays the most.' }
        ],
        explain: 'The higher a claim ranks in default, the less risk it carries and the less yield investors need.' }
    ],
    cards: [
      ['Tenor vs maturity', 'Maturity is the fixed end date. Tenor is the time left until then, so it shrinks every day.'],
      ['Indenture and trustee', 'The indenture (trust deed) is the bond’s legal contract; the trustee watches over it for bondholders.'],
      ['Affirmative vs negative covenant', 'Affirmative: what the issuer must do (pay on time, keep insurance). Negative: what it must not do (extra debt, selling key assets).'],
      ['Internal vs external credit enhancement', 'Internal: subordination, overcollateralisation, reserve accounts. External: a third party’s guarantee or letter of credit.'],
      ['Foreign bond vs Eurobond', 'Foreign: outside issuer, sold in the currency’s home market. Eurobond: sold outside the currency’s home market.'],
      ['Seniority order in default', 'Senior secured, then senior unsecured, then subordinated. Lower in the queue means a higher yield.']
    ]
  });
})();
