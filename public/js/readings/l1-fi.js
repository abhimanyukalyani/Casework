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
  Rd({
    id: 'r1-fi-02',
    walk: { intro: 'Three ₹100 loans, each for 3 years at 6%, paid back three ways.',
      steps: ['Bullet: pay ₹6 interest each year and the full ₹100 at the end.', 'Fully amortising: pay the same amount each year, about ₹37.41, which covers interest and part of the principal, so nothing is left at the end.', 'Zero-coupon: pay nothing until the end, then ₹100 × 1.06³ ≈ ₹119.10 (or buy it today at about ₹83.96 for ₹100 back).', 'Same rate, very different timing, so different risk for the lender.'] },
    struggle: 'Many cash-flow patterns, each with a name, and the effect of each on the investor’s risk.',
    flow: 'Bonds differ in how principal is repaid (all at the end or along the way) and how interest is set (fixed, floating, stepped, or none until maturity). Some carry options that let the issuer or investor change the cash flows.',
    ideas: [
      { h: 'How principal comes back: bullet, amortising, sinking fund',
        p: 'A bullet bond repays all principal at maturity. A fully amortising bond repays principal in each payment, like a home loan. A partially amortising bond leaves a balloon payment at the end. A sinking fund requires the issuer to retire part of the issue each year.',
        eg: 'A home loan EMI is fully amortising: each payment is part interest, part principal.',
        trap: 'Amortising and sinking-fund bonds reduce credit risk but expose investors to reinvestment risk sooner.' },
      { h: 'How interest is set',
        p: 'Fixed-rate bonds pay the same coupon. Floating-rate notes pay a market reference rate plus a quoted margin, reset regularly. Step-up bonds raise the coupon on a schedule. Zero-coupon bonds pay no interest and are bought at a discount. Inflation-linked bonds adjust principal or coupon for inflation.',
        eg: 'A floating-rate loan whose rate is “repo rate + 2%” rises when the central bank raises rates.',
        trap: 'Floaters have little interest rate risk because their coupons reset, but they still carry credit risk.' },
      { h: 'Embedded options change the cash flows',
        p: 'A callable bond lets the issuer repay early, usually when rates fall; investors demand a higher yield. A putable bond lets the investor sell it back early, usually when rates rise; investors accept a lower yield. A convertible bond can be swapped for shares.',
        eg: 'Refinancing your home loan when rates drop is like calling a bond.',
        trap: 'A call option belongs to the issuer and hurts investors; a put option belongs to the investor and helps them.' },
      { h: 'Contingent features and other types',
        p: 'Contingent convertible bonds (CoCos) convert to equity or are written down when a bank’s capital falls below a trigger. Payment-in-kind bonds pay interest with more bonds. Deferred coupon bonds pay nothing for the first years.',
        eg: 'A CoCo is like a rescue clause: when the bank is in trouble, lenders are forced to become owners.',
        trap: 'CoCos convert when the issuer is weakest, so they are riskier than ordinary bank bonds.' }
    ],
    case: {
      title: 'Matching bonds to a treasurer’s needs',
      intro: '<p>A company treasurer is choosing what to issue. She expects interest rates to fall over the next few years, wants low payments while a new plant is built, and is happy to give investors some upside if the share price rises.</p>',
      qa: [
        { q: 'Which feature lets her benefit if rates fall?', a: '<p>A <strong>call option</strong>: she can repay early and refinance at a lower rate. Investors will want a higher yield for it.</p>' },
        { q: 'Which structure keeps payments low during construction?', a: '<p>A <strong>deferred coupon</strong> or <strong>zero-coupon</strong> bond, or a step-up bond with low early coupons.</p>' },
        { q: 'Which feature shares upside with investors in return for a lower coupon?', a: '<p>A <strong>conversion option</strong> into shares.</p>' },
        { q: 'If she issued a floater instead, who carries the interest rate risk?', a: '<p>The <strong>issuer</strong>: if rates rise, her coupons rise. Investors carry little interest rate risk because coupons reset.</p>' }
      ]
    },
    questions: [
      { stem: 'A bond whose payments each include both interest and part of the principal, leaving nothing at maturity, is:',
        options: [
          { text: 'fully amortising', correct: true },
          { text: 'a bullet bond', tag: 'misread', why: 'A bullet repays all principal at maturity.' },
          { text: 'partially amortising', tag: 'misread', why: 'Partially amortising bonds leave a balloon payment at maturity.' }
        ],
        explain: 'Each payment reduces the principal until it reaches zero.' },
      { stem: 'Compared with an otherwise identical option-free bond, a putable bond most likely has:',
        options: [
          { text: 'a lower yield', correct: true },
          { text: 'a higher yield', tag: 'sign', why: 'The put helps investors, so they accept a lower yield.' },
          { text: 'the same yield', tag: 'formula', why: 'The put has value to investors, which shows up in the yield.' }
        ],
        explain: 'Investors pay for the right to sell the bond back by accepting less yield.' },
      { stem: 'Which bond has the least interest rate risk?',
        options: [
          { text: 'A floating-rate note that resets every 3 months', correct: true },
          { text: 'A 10-year zero-coupon bond', tag: 'sign', why: 'A long zero has the most interest rate risk: all its cash arrives at the end.' },
          { text: 'A 10-year fixed-rate bullet bond', tag: 'formula', why: 'Fixed coupons over 10 years leave a lot of rate risk.' }
        ],
        explain: 'Coupons that reset often keep the floater’s price close to par.' },
      { stem: 'A contingent convertible bond converts into equity when:',
        options: [
          { text: 'the issuer’s capital falls below a trigger level', correct: true },
          { text: 'the investor chooses to convert', tag: 'formula', why: 'That is an ordinary convertible. CoCos convert automatically on a trigger.' },
          { text: 'interest rates fall below the coupon', tag: 'misread', why: 'That is when a callable bond is likely to be called.' }
        ],
        explain: 'CoCos absorb losses by converting when the bank’s capital weakens.' }
    ],
    cards: [
      ['Bullet vs amortising bond', 'Bullet repays principal at maturity; amortising repays it in each payment.'],
      ['Sinking fund', 'The issuer must retire part of the bond issue on a schedule.'],
      ['Floating-rate note coupon', 'Market reference rate + quoted margin, reset each period.'],
      ['Callable vs putable: who benefits', 'Callable: the issuer (higher yield for investors). Putable: the investor (lower yield).'],
      ['Contingent convertible (CoCo)', 'Converts to equity or is written down when a bank’s capital falls below a trigger.']
    ]
  });

  Rd({
    id: 'r1-fi-03',
    walk: { intro: 'A company sells ₹500 crore of new bonds.',
      steps: ['It hires banks to underwrite the issue and gauge demand (book-building).', 'Investors place orders; the price and coupon are set to clear demand.', 'In a firm-commitment deal, the banks buy the bonds and resell them, taking the risk of unsold bonds.', 'After issue, the bonds trade over the counter between dealers and investors in the secondary market.'] },
    struggle: 'Many ways to sell bonds (underwritten, best efforts, auctions, private placements) and the difference between the primary and secondary market.',
    flow: 'Bonds are first sold to investors in the primary market, through banks or auctions. After that they change hands in the secondary market, mostly over the counter through dealers, where liquidity varies a lot.',
    ideas: [
      { h: 'Primary market: how new bonds are sold',
        p: 'In a public offering, investment banks underwrite (buy and resell, taking the risk) or sell on a best-efforts basis (no guarantee). Governments usually sell through auctions. A private placement sells directly to a few large investors, with less disclosure and less liquidity.',
        eg: 'A shopkeeper who buys a farmer’s whole crop to resell takes underwriting risk; one who sells it on commission works on best efforts.',
        trap: 'Underwriters bear the risk of unsold bonds in a firm-commitment deal, not in best efforts.' },
      { h: 'Shelf registration',
        p: 'A large issuer can register a big amount once and sell it in pieces over time when market conditions suit, without a new full prospectus each time.',
        eg: 'Like a pre-approved credit limit you can draw on when you need it.',
        trap: 'Shelf registration is mainly for established issuers who report regularly.' },
      { h: 'Secondary market: mostly over the counter',
        p: 'Most bonds trade over the counter between dealers and investors, not on exchanges. Dealers quote a bid (to buy) and an ask (to sell); the gap is the bid-ask spread, a measure of liquidity. Government bonds trade far more often than most corporate bonds.',
        eg: 'A money changer’s buy and sell rates for dollars differ; the gap is their bid-ask spread.',
        trap: 'A wide bid-ask spread signals an illiquid bond, which costs investors more to trade.' },
      { h: 'Settlement and who takes part',
        p: 'Government bonds usually settle in one day; corporate bonds in two or three. Participants include issuers, underwriters, dealers, institutional investors, central banks and retail investors.',
        eg: 'A pension fund buying a corporate bond today receives it and pays for it a couple of days later.',
        trap: 'Liquidity can vanish in a crisis just when investors most need to sell.' }
    ],
    case: {
      title: 'Selling a debut bond',
      intro: '<p>A mid-sized infrastructure company wants to raise ₹300 crore for the first time. It has never published a bond prospectus. Its banker offers two options: a firm-commitment public issue, or a private placement with five insurance companies.</p>',
      qa: [
        { q: 'In the firm-commitment option, who carries the risk of weak demand?', a: '<p>The <strong>underwriting banks</strong>: they buy the whole issue and must resell it.</p>' },
        { q: 'Why might the private placement be quicker and cheaper to arrange?', a: '<p>It needs <strong>less disclosure</strong> and no full public prospectus, and the terms can be negotiated directly with a few buyers.</p>' },
        { q: 'What do the insurers give up in a private placement?', a: '<p><strong>Liquidity</strong>: there is little secondary market, so they expect to hold to maturity and may ask for a higher yield.</p>' },
        { q: 'Once issued publicly, where will the bonds trade?', a: '<p>Mostly <strong>over the counter</strong> through dealers, probably with wider bid-ask spreads than government bonds.</p>' }
      ]
    },
    questions: [
      { stem: 'In a firm-commitment underwriting, the risk of unsold bonds is borne by:',
        options: [
          { text: 'the underwriters', correct: true },
          { text: 'the issuer', tag: 'formula', why: 'In a firm commitment the issuer gets its money; the banks take the risk.' },
          { text: 'the investors', tag: 'misread', why: 'Investors buy only what they choose.' }
        ],
        explain: 'Underwriters buy the issue and resell it, so unsold bonds are their problem.' },
      { stem: 'Most corporate bonds trade:',
        options: [
          { text: 'over the counter through dealers', correct: true },
          { text: 'on stock exchanges with continuous prices', tag: 'misread', why: 'Some are listed, but most trading happens over the counter.' },
          { text: 'only at government auctions', tag: 'misread', why: 'Auctions are how governments sell new bonds.' }
        ],
        explain: 'Dealers quote bid and ask prices to investors.' },
      { stem: 'A wider bid-ask spread on a bond most likely indicates:',
        options: [
          { text: 'lower liquidity', correct: true },
          { text: 'higher liquidity', tag: 'sign', why: 'Liquid bonds have narrow spreads.' },
          { text: 'a higher coupon', tag: 'misread', why: 'The spread reflects trading cost, not the coupon.' }
        ],
        explain: 'Dealers charge more to trade bonds that are hard to buy and sell.' },
      { stem: 'Compared with a public offering, a private placement typically has:',
        options: [
          { text: 'less disclosure and less liquidity', correct: true },
          { text: 'more disclosure and more liquidity', tag: 'sign', why: 'Private placements are lighter on disclosure and trade rarely.' },
          { text: 'more investors', tag: 'sign', why: 'Private placements go to a few large investors.' }
        ],
        explain: 'They are sold directly to a few buyers who usually hold to maturity.' }
    ],
    cards: [
      ['Firm commitment vs best efforts', 'Firm commitment: underwriters buy and resell, taking the risk. Best efforts: they sell on commission, no guarantee.'],
      ['Private placement', 'Sold directly to a few large investors; less disclosure, little liquidity.'],
      ['Shelf registration', 'Register a large amount once and sell it in pieces over time.'],
      ['Where most bonds trade', 'Over the counter through dealers.'],
      ['Bid-ask spread', 'The gap between dealers’ buying and selling prices; wider means less liquid.']
    ]
  });

  Rd({
    id: 'r1-fi-04',
    walk: { intro: 'A company needs ₹50 crore for three months to buy stock before a festival season.',
      steps: ['Option 1: draw on its bank credit line, flexible but at a floating rate with fees.', 'Option 2: issue commercial paper, often cheaper for highly rated companies.', 'For commercial paper, it keeps a backup credit line in case it can’t roll the paper over.', 'For long-term needs, such as a new factory, it would issue bonds instead.'] },
    struggle: 'Matching each corporate funding source to its term, cost and risk.',
    flow: 'Companies borrow short term to fund working capital and long term to fund assets. Short-term sources include bank lines, commercial paper and repos; long-term sources include loans and bonds. Each trades cost against flexibility and refinancing risk.',
    ideas: [
      { h: 'Bank funding: loans and credit lines',
        p: 'Banks offer term loans and revolving credit lines (borrow, repay, borrow again up to a limit). Bank loans are usually floating-rate, may be secured, and carry covenants. Large loans can be syndicated among several banks.',
        eg: 'A credit line works like a credit card limit for a company: draw what you need, repay, draw again.',
        trap: 'Committed lines cost a fee even when unused, but guarantee the money is there.' },
      { h: 'Commercial paper',
        p: 'Commercial paper is short-term unsecured debt, usually under a year, issued by companies with strong credit. It is usually rolled over when it matures, so issuers keep backup credit lines in case investors stop buying.',
        eg: 'A large consumer company funds its stock with 90-day paper, issuing new paper each time old paper matures.',
        trap: 'Rollover risk: if markets freeze, the company may be unable to issue new paper to repay the old.' },
      { h: 'Repos for financial firms',
        p: 'In a repurchase agreement, a firm sells securities and agrees to buy them back later at a higher price: in effect a secured short-term loan. The haircut is the gap between the securities’ value and the cash lent.',
        eg: 'Pawning gold for cash with an agreement to buy it back is the same idea.',
        trap: 'The repo rate is lower when the collateral is safer and the term is shorter.' },
      { h: 'Corporate bonds and refinancing risk',
        p: 'For long-term funding, companies issue bonds, secured or unsecured, with fixed or floating coupons. Spreading maturities over many years limits refinancing risk, the risk of having to borrow again at a bad moment.',
        eg: 'A household with three loans maturing in different years is less exposed than one with everything due next year.',
        trap: 'Funding long-term assets with short-term debt is cheap until refinancing becomes hard.' }
    ],
    case: {
      title: 'Funding a retailer’s growth',
      intro: '<p>A retailer funds its inventory with 60-day commercial paper and has a ₹200 crore committed credit line it never uses. It plans 100 new stores, to be paid for over five years. Its CFO suggests funding the stores with more commercial paper because it is cheapest.</p>',
      qa: [
        { q: 'Why does the retailer pay for an unused credit line?', a: '<p>It is a <strong>backup</strong>: if it can’t roll over its commercial paper, it can draw on the line to repay investors.</p>' },
        { q: 'What is wrong with funding the stores with commercial paper?', a: '<p>It funds a long-term asset with short-term debt, creating <strong>refinancing (rollover) risk</strong> every 60 days for years.</p>' },
        { q: 'What would be a better match?', a: '<p>A <strong>term loan or bonds</strong> with maturities spread over the life of the stores.</p>' },
        { q: 'What would a bank likely ask for in a term loan?', a: '<p>A floating rate, possibly security over assets, and <strong>covenants</strong> such as limits on debt relative to earnings.</p>' }
      ]
    },
    questions: [
      { stem: 'Companies that issue commercial paper usually keep backup credit lines mainly to manage:',
        options: [
          { text: 'rollover risk', correct: true },
          { text: 'currency risk', tag: 'misread', why: 'Backup lines protect against being unable to refinance, not currency moves.' },
          { text: 'inflation risk', tag: 'misread', why: 'Inflation is not what the line protects against.' }
        ],
        explain: 'If new paper can’t be sold, the line repays maturing paper.' },
      { stem: 'In a repurchase agreement, the party that sells securities and agrees to buy them back is:',
        options: [
          { text: 'borrowing cash against collateral', correct: true },
          { text: 'lending cash', tag: 'sign', why: 'The seller receives cash now, so it is the borrower.' },
          { text: 'selling the securities permanently', tag: 'formula', why: 'The securities come back at the agreed later date.' }
        ],
        explain: 'A repo is a secured short-term loan.' },
      { stem: 'A company funds a 20-year plant with 3-month debt. Its main risk is:',
        options: [
          { text: 'refinancing risk', correct: true },
          { text: 'call risk', tag: 'misread', why: 'Call risk affects investors in callable bonds, not this choice.' },
          { text: 'prepayment risk', tag: 'misread', why: 'Prepayment risk affects mortgage investors.' }
        ],
        explain: 'It must refinance every three months for 20 years.' },
      { stem: 'Compared with a corporate bond, a bank loan is more likely to be:',
        options: [
          { text: 'floating-rate with covenants', correct: true },
          { text: 'fixed-rate and freely traded', tag: 'sign', why: 'Bonds are more often fixed-rate and tradable.' },
          { text: 'unsecured and without conditions', tag: 'formula', why: 'Bank loans often carry security and covenants.' }
        ],
        explain: 'Bank loans usually float over a reference rate and include covenants.' }
    ],
    cards: [
      ['Revolving credit line', 'Borrow, repay and borrow again up to a limit; committed lines cost a fee.'],
      ['Commercial paper', 'Short-term unsecured debt from strong companies, usually rolled over; backed by credit lines.'],
      ['Repo', 'Sell securities and buy them back later at a higher price: a secured short-term loan.'],
      ['Repo haircut', 'The gap between the collateral’s value and the cash lent.'],
      ['Refinancing risk', 'The risk of having to borrow again at a bad time; reduced by spreading maturities.']
    ]
  });

  Rd({
    id: 'r1-fi-05',
    walk: { intro: 'A government needs to borrow for a new highway programme.',
      steps: ['The finance ministry plans how much to borrow and at what maturities.', 'It sells bonds in regular auctions; primary dealers bid and help distribute them.', 'The highway authority, a state-owned agency, may also borrow in its own name, often with an implied government guarantee.', 'A state government building local roads issues its own state bonds, which usually yield more than central government bonds.'] },
    struggle: 'Telling apart sovereign, sub-sovereign, agency and supranational borrowers, and why their yields differ.',
    flow: 'Governments borrow at several levels: the national government, regional and local governments, state agencies, and international bodies. Most sell bonds through auctions, and their borrowing costs reflect taxing power and backing.',
    ideas: [
      { h: 'Sovereign bonds',
        p: 'National governments borrow in their own currency and sometimes in foreign currencies. Local-currency debt is backed by taxing power and the ability to print money; foreign-currency debt is riskier because the government can’t print the foreign currency.',
        eg: 'The Indian government can always create rupees to pay rupee bonds, but not dollars to pay dollar bonds.',
        trap: 'Sovereign local-currency debt is rarely defaulted on but can lose value through inflation.' },
      { h: 'How governments sell bonds',
        p: 'Most use regular auctions. In a single-price auction all winning bidders pay the same price; in a multiple-price auction each pays what they bid. Primary dealers are banks committed to bid in auctions and make markets.',
        eg: 'A government publishes a calendar of weekly treasury bill auctions so investors can plan.',
        trap: 'On-the-run bonds (the latest issue) are the most liquid; older off-the-run bonds trade less.' },
      { h: 'Sub-sovereigns, agencies and supranationals',
        p: 'Regional and local governments issue bonds backed by their taxes (general obligation) or by a project’s revenue (revenue bonds). Agencies are state-linked bodies with implicit or explicit government support. Supranationals such as the World Bank are owned by several governments.',
        eg: 'A city water board repaying bonds from water bills issues revenue bonds.',
        trap: 'Revenue bonds depend on the project’s income, so they are usually riskier than general obligation bonds.' },
      { h: 'Why yields differ',
        p: 'Yields reflect credit risk, liquidity and taxes. Central government local-currency bonds usually set the benchmark; sub-sovereigns, agencies and foreign-currency sovereign debt pay spreads over it.',
        eg: 'A state government bond might yield 0.4% more than a central government bond of the same maturity.',
        trap: 'Tax-exempt status can make a lower-yielding bond the better after-tax choice.' }
    ],
    case: {
      title: 'Four public borrowers',
      intro: '<p>An investor compares four 10-year bonds: a central government rupee bond (7.0%), a state government rupee bond (7.4%), a city water board revenue bond (8.1%), and the same central government’s dollar bond, yielding 5.5% in dollars.</p>',
      qa: [
        { q: 'Why does the state bond yield more than the central bond?', a: '<p>The state has a narrower tax base and can’t print money, so it carries more <strong>credit risk</strong>, and its bonds are usually less <strong>liquid</strong>.</p>' },
        { q: 'Why does the water board bond yield the most?', a: '<p>It is a <strong>revenue bond</strong>: it is repaid only from water bills, not from general taxes.</p>' },
        { q: 'Can you compare the dollar bond’s 5.5% directly with 7.0%?', a: '<p>No: they are in different currencies. The difference partly reflects expected currency moves and different interest rates in each currency.</p>' },
        { q: 'Which of the government’s two bonds is more likely to default, and why?', a: '<p>The <strong>dollar bond</strong>: the government can’t create dollars to pay it.</p>' }
      ]
    },
    questions: [
      { stem: 'Which bond is repaid only from the income of the project it finances?',
        options: [
          { text: 'A revenue bond', correct: true },
          { text: 'A general obligation bond', tag: 'misread', why: 'General obligation bonds are backed by the issuer’s taxing power.' },
          { text: 'A sovereign bond', tag: 'misread', why: 'Sovereign bonds are backed by the national government.' }
        ],
        explain: 'Revenue bonds depend on the project’s cash flows, such as tolls or water bills.' },
      { stem: 'In a single-price government bond auction, winning bidders:',
        options: [
          { text: 'all pay the same price', correct: true },
          { text: 'each pay the price they bid', tag: 'formula', why: 'That is a multiple-price auction.' },
          { text: 'pay the highest bid submitted', tag: 'formula', why: 'All winners pay the single clearing price.' }
        ],
        explain: 'Everyone who wins pays the same clearing price.' },
      { stem: 'A government’s bond in a foreign currency is riskier than its local-currency bond mainly because:',
        options: [
          { text: 'it can’t print the foreign currency to repay', correct: true },
          { text: 'foreign investors have fewer legal rights', tag: 'misread', why: 'The main issue is the government’s ability to produce the currency.' },
          { text: 'foreign-currency bonds always have longer maturities', tag: 'misread', why: 'Maturity isn’t the cause.' }
        ],
        explain: 'It must earn or buy the foreign currency to pay.' },
      { stem: 'The most recently issued government bond of a given maturity is called:',
        options: [
          { text: 'on-the-run', correct: true },
          { text: 'off-the-run', tag: 'sign', why: 'Off-the-run bonds are older issues.' },
          { text: 'a supranational bond', tag: 'misread', why: 'Supranationals are issued by bodies such as the World Bank.' }
        ],
        explain: 'On-the-run issues are the most liquid and set the benchmark.' }
    ],
    cards: [
      ['Sovereign local vs foreign currency debt', 'Local: backed by taxes and the power to print money. Foreign: riskier, as the currency can’t be printed.'],
      ['Single-price vs multiple-price auction', 'Single: all winners pay the clearing price. Multiple: each pays its own bid.'],
      ['General obligation vs revenue bond', 'GO: backed by taxing power. Revenue: backed only by a project’s income.'],
      ['Supranational issuers', 'Bodies owned by several governments, such as the World Bank.'],
      ['On-the-run vs off-the-run', 'Latest issue (most liquid) vs older issues.']
    ]
  });

  Rd({
    id: 'r1-fi-07',
    walk: { intro: 'A 5-year corporate bond yields 7.5%. The 5-year government bond yields 6.8% and the 5-year swap rate is 7.0%.',
      steps: ['G-spread: 7.5% − 6.8% = 0.70% = <b>70 basis points</b>.', 'I-spread: 7.5% − 7.0% = <b>50 basis points</b>.', 'The Z-spread would be the constant spread added to every point of the government spot curve that makes the bond’s discounted cash flows equal its price.'],
      end: 'Different benchmarks give different spreads for the same bond, so always say which one you used.' },
    struggle: 'Several yield conventions and three spreads that sound alike: G-, I- and Z-spread.',
    flow: 'A yield only means something once you know its compounding convention. Convert yields to the same basis before comparing. Then measure how much extra a bond pays over a benchmark: a government bond, a swap rate, or the whole spot curve.',
    ideas: [
      { h: 'Yield conventions: compounding matters',
        p: 'A yield quoted with semi-annual compounding is not the same as an annual one. Effective annual = (1 + periodic rate)^periods − 1. To compare, convert both to the same basis.',
        eg: 'A bond yielding 6% with semi-annual compounding earns 1.03² − 1 = 6.09% a year.',
        trap: 'An annual 8% yield is 2 × (√1.08 − 1) = 7.85% on a semi-annual basis, not 8%.' },
      { h: 'Current yield and yield to maturity',
        p: 'Current yield = annual coupon ÷ price: it ignores the gain or loss as the bond moves to par. Yield to maturity includes coupons and the pull to par, assuming the bond is held to maturity and coupons are reinvested at the same yield.',
        eg: 'A bond paying ₹5 a year bought for ₹95 has a current yield of 5.26%, but its YTM is higher because it also gains ₹5 by maturity.',
        trap: 'For a discount bond, current yield is below YTM; for a premium bond, it is above.' },
      { h: 'G-spread and I-spread',
        p: 'The G-spread is the bond’s yield minus the yield on a government bond of the same maturity. The I-spread uses the swap rate of the same maturity instead. Both are single-number gaps at one maturity.',
        eg: 'A corporate bond at 7.5% vs a government bond at 6.8% has a 70 bp G-spread.',
        trap: 'If no government bond matches the maturity exactly, the G-spread uses an interpolated yield.' },
      { h: 'Z-spread and option-adjusted spread',
        p: 'The Z-spread is the constant spread over every point of the government spot curve that prices the bond correctly. For bonds with embedded options, the option-adjusted spread (OAS) removes the option’s effect: for a callable bond, OAS = Z-spread − option cost.',
        eg: 'Instead of comparing to one point on the curve, the Z-spread lines the bond up against the whole curve.',
        trap: 'For a callable bond, OAS is below the Z-spread because part of the extra yield pays for the call.' }
    ],
    case: {
      title: 'Comparing a corporate bond with its benchmarks',
      intro: '<p style="margin-top:0">A 5-year corporate bond yields <strong>6.20%</strong>. The 5-year government bond yields <strong>5.10%</strong> and the 5-year swap rate is <strong>5.40%</strong>. A second bond pays a ₹5 annual coupon and trades at ₹95. Give answers to two decimals.</p>',
      steps: [
        { ask: 'G-spread (basis points)?', unit: ' bp', ans: 110, tol: 0.5, dp: 0, wrong: [{ v: 80, tol: 0.5, msg: 'That uses the swap rate (the I-spread). The G-spread uses the government yield.' }], hint: 'Bond yield − government yield, in basis points.', show: '6.20% − 5.10%' },
        { ask: 'I-spread (basis points)?', unit: ' bp', ans: 80, tol: 0.5, dp: 0, hint: 'Bond yield − swap rate.', show: '6.20% − 5.40%' },
        { ask: 'Current yield of the second bond?', unit: ' %', ans: 5.26, tol: 0.01, dp: 2, wrong: [{ v: 5, tol: 0.01, msg: 'That is the coupon rate on par. Divide the coupon by the price, 95.' }], hint: 'Annual coupon ÷ price.', show: '5 ÷ 95' },
        { ask: 'A yield of 6.00% with semi-annual compounding, as an effective annual yield?', unit: ' %', ans: 6.09, tol: 0.01, dp: 2, hint: '(1 + 0.03)² − 1.', show: '1.03² − 1' }
      ],
      done: 'The bond pays 110 bp over government and 80 bp over swaps: same bond, different yardsticks.'
    },
    questions: [
      { stem: 'A corporate bond yields 5.85% and the government bond of the same maturity yields 4.60%. The G-spread is:',
        options: [
          { text: '125 bp', correct: true },
          { text: '12.5 bp', tag: 'formula', why: '1.25 percentage points is 125 basis points.' },
          { text: '27 bp', tag: 'formula', why: 'This takes a ratio; the G-spread is a difference.' }
        ],
        explain: '5.85% − 4.60% = 1.25% = 125 bp.' },
      { stem: 'A bond paying a 4 coupon annually trades at 92. Its current yield is closest to:',
        options: [
          { text: '4.35%', correct: true },
          { text: '4.00%', tag: 'formula', why: 'That is the coupon rate. Divide by the price, 92.' },
          { text: '8.70%', tag: 'formula', why: 'This seems to double the coupon. Current yield = 4 ÷ 92.' }
        ],
        explain: '4 ÷ 92 = 4.35%.' },
      { stem: 'An annual-pay bond yields 8%. Its yield on a semi-annual bond basis is closest to:',
        options: [
          { text: '7.85%', correct: true },
          { text: '8.16%', tag: 'sign', why: 'That converts the wrong way. More frequent compounding needs a lower quoted rate for the same return.' },
          { text: '8.00%', tag: 'formula', why: 'The quoted rate changes with compounding frequency.' }
        ],
        explain: '2 × (√1.08 − 1) = 7.85%.' },
      { stem: 'For a callable bond, the option-adjusted spread is:',
        options: [
          { text: 'below the Z-spread', correct: true },
          { text: 'above the Z-spread', tag: 'sign', why: 'Part of the Z-spread compensates for the call, so OAS is lower.' },
          { text: 'equal to the G-spread', tag: 'formula', why: 'OAS and G-spread measure different things.' }
        ],
        explain: 'OAS = Z-spread − value of the call option.' }
    ],
    cards: [
      ['Current yield', 'Annual coupon ÷ price; ignores the pull to par.'],
      ['G-spread', 'Bond yield − government bond yield of the same maturity.'],
      ['I-spread', 'Bond yield − swap rate of the same maturity.'],
      ['Z-spread', 'Constant spread over the whole government spot curve that prices the bond.'],
      ['OAS for a callable bond', 'Z-spread minus the option cost; below the Z-spread.'],
      ['Annual to semi-annual yield', '2 × ((1 + annual yield)^0.5 − 1).']
    ]
  });

  Rd({
    id: 'r1-fi-08',
    walk: { intro: 'A 90-day treasury bill with face value ₹100 sells for ₹98.50.',
      steps: ['Discount: 100 − 98.50 = 1.50.', 'Discount rate (360-day, on face value): 1.50 ÷ 100 × 360 ÷ 90 = 6.00%.', 'Add-on rate (365-day, on price): 1.50 ÷ 98.50 × 365 ÷ 90 = 6.18%.', 'The add-on rate is higher because it divides by the smaller price and uses 365 days.'] },
    struggle: 'Money-market yields come in different bases (discount vs add-on, 360 vs 365 days), and floater margins come in two kinds.',
    flow: 'Floating-rate notes pay a reference rate plus a fixed quoted margin; their price depends on whether the market now requires a bigger or smaller margin. Money-market instruments are quoted on several bases, which must be converted before they can be compared.',
    ideas: [
      { h: 'Quoted margin vs discount margin',
        p: 'A floater pays the market reference rate (MRR) + a quoted margin fixed at issue. The discount (required) margin is what investors now demand. If the required margin equals the quoted margin, the floater trades at par on reset dates; if it is higher, below par; if lower, above par.',
        eg: 'A floater paying MRR + 1.00% when the market wants MRR + 1.20% for that credit trades below par.',
        trap: 'A credit downgrade raises the required margin, so the floater falls below par even though its coupon resets.' },
      { h: 'Discount-rate quotes',
        p: 'Treasury bills and commercial paper are often quoted as a discount rate: (face − price) ÷ face × 360 ÷ days. It understates the true return because it divides by face value, not by the price paid, and uses a 360-day year.',
        eg: 'A 90-day bill at 98.75 has a discount rate of 1.25 ÷ 100 × 4 = 5.00%.',
        trap: 'Discount rates are not comparable with bond yields without conversion.' },
      { h: 'Add-on rate quotes',
        p: 'Bank deposits and repos are quoted as add-on rates: interest added to the principal. Add-on rate = (face − price) ÷ price × year ÷ days. Converting both to the same day count and basis makes them comparable.',
        eg: 'Deposit ₹98.75 for 90 days and receive ₹100: the add-on rate is 1.25 ÷ 98.75 × 365 ÷ 90 = 5.13%.',
        trap: 'An add-on rate on a 365-day basis is a bond-equivalent yield.' },
      { h: 'Coupon payments on a floater',
        p: 'Each coupon = (MRR at the start of the period + quoted margin) × principal × fraction of the year. The rate is set at the start of each period and paid at its end.',
        eg: 'With MRR at 6% and a 1% margin, a semi-annual floater on ₹100 pays ₹3.50 at the end of the period.',
        trap: 'The coupon uses the reference rate set at the beginning of the period, not the end.' }
    ],
    case: {
      title: 'A treasury bill and a bank floater',
      intro: '<p style="margin-top:0">A 90-day treasury bill (face ₹100) trades at <strong>₹98.75</strong>. A bank’s floating-rate note pays MRR + <strong>1.00%</strong> semi-annually; MRR is <strong>6.00%</strong> at the reset. Investors now require a margin of <strong>1.20%</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Discount rate on the bill (360-day year)?', unit: ' %', ans: 5, tol: 0.01, dp: 2, hint: '(Face − price) ÷ face × 360 ÷ 90.', show: '1.25 ÷ 100 × 4' },
        { ask: 'Add-on rate on the bill (365-day year)?', unit: ' %', ans: 5.13, tol: 0.01, dp: 2, wrong: [{ v: 5.07, tol: 0.01, msg: 'That uses a 360-day year. Use 365 ÷ 90.' }], hint: '(Face − price) ÷ price × 365 ÷ 90.', show: '1.25 ÷ 98.75 × 365 ÷ 90' },
        { ask: 'Next coupon on the floater per ₹100?', ans: 3.5, tol: 0.01, dp: 2, wrong: [{ v: 7, tol: 0.01, msg: 'Payments are semi-annual: halve the annual 7%.' }], hint: '(6% + 1%) × 100 ÷ 2.', show: '7% × 100 ÷ 2' },
        { ask: 'Will the floater trade above par (enter 1), at par (0) or below par (−1)?', ans: -1, tol: 0.01, dp: 0, wrong: [{ v: 1, tol: 0.01, msg: 'Investors want more margin (1.20%) than the bond pays (1.00%), so it is worth less than par.' }], hint: 'Compare the required margin with the quoted margin.', show: 'Required 1.20% > quoted 1.00%' }
      ],
      done: 'The bill’s two quotes differ by 13 bp for the same cash flows, and the floater sits below par because its margin is now too small for its credit.'
    },
    questions: [
      { stem: 'A floating-rate note has a quoted margin of 50 bp. Investors now require 70 bp for the issuer’s credit. On a reset date the note most likely trades:',
        options: [
          { text: 'below par', correct: true },
          { text: 'above par', tag: 'sign', why: 'The note pays less margin than required, so it is worth less than par.' },
          { text: 'at par', tag: 'formula', why: 'It trades at par only when the required margin equals the quoted margin.' }
        ],
        explain: 'A required margin above the quoted margin pushes the price below par.' },
      { stem: 'A 180-day bill with face value 100 sells at 97. Its discount rate on a 360-day basis is:',
        options: [
          { text: '6.00%', correct: true },
          { text: '6.19%', tag: 'formula', why: 'That divides by the price. The discount rate divides by face value.' },
          { text: '3.00%', tag: 'formula', why: 'That is the discount for 180 days; annualise with 360 ÷ 180.' }
        ],
        explain: '3 ÷ 100 × 360 ÷ 180 = 6.00%.' },
      { stem: 'A 120-day deposit of 98 returns 100. The add-on rate on a 365-day basis is closest to:',
        options: [
          { text: '6.21%', correct: true },
          { text: '6.12%', tag: 'input', why: 'That uses a 360-day year. Use 365 ÷ 120.' },
          { text: '2.04%', tag: 'formula', why: 'That is the return for 120 days; annualise it.' }
        ],
        explain: '2 ÷ 98 × 365 ÷ 120 = 6.21%.' },
      { stem: 'Compared with an add-on rate for the same instrument, a discount rate is:',
        options: [
          { text: 'lower, because it divides by face value and uses 360 days', correct: true },
          { text: 'higher, because it uses a 360-day year', tag: 'sign', why: 'Both features of the discount rate make it lower.' },
          { text: 'equal, because the cash flows are the same', tag: 'formula', why: 'The same cash flows give different numbers on different bases.' }
        ],
        explain: 'Dividing by the larger face value, over 360 days, gives a smaller figure.' }
    ],
    cards: [
      ['Floater coupon', '(Reference rate set at the start of the period + quoted margin) × principal × fraction of year.'],
      ['Quoted vs discount (required) margin', 'If required > quoted, the floater trades below par; if less, above par.'],
      ['Discount rate', '(Face − price) ÷ face × 360 ÷ days.'],
      ['Add-on rate', '(Face − price) ÷ price × year ÷ days.'],
      ['Why discount rates understate return', 'They divide by face value, not price, and use a 360-day year.']
    ]
  });

  Rd({
    id: 'r1-fi-13',
    walk: { intro: 'A bond is worth 100. If the curve falls 50 bp it is worth 102.5; if the curve rises 50 bp it is worth 97.8.',
      steps: ['Effective duration: (102.5 − 97.8) ÷ (2 × 0.005 × 100) = <b>4.7</b>.', 'Effective convexity: (102.5 + 97.8 − 200) ÷ (0.005² × 100) = <b>120</b>.', 'Estimated change for a 100 bp rise: −4.7 × 0.01 + ½ × 120 × 0.01² = −4.7% + 0.6% = <b>−4.1%</b>.'] },
    struggle: 'Yield duration fails for bonds whose cash flows change with rates. Curve-based measures fix that, but the formulas look different.',
    flow: 'When rates move, some bonds’ cash flows change (callables, mortgages). So shift the whole benchmark curve up and down, reprice with a model, and measure the price change: effective duration and convexity. Key rate durations show which part of the curve matters; empirical duration uses actual price history.',
    ideas: [
      { h: 'Effective duration: shift the curve and reprice',
        p: 'Effective duration = (PV− − PV+) ÷ (2 × Δcurve × PV0), where PV− and PV+ are prices after the benchmark curve falls and rises by Δcurve. It works for any bond, including those with embedded options.',
        eg: 'Instead of a formula, you test the bond: move rates down, see the price; move them up, see the price.',
        trap: 'Use the curve shift as a decimal: 50 bp is 0.005.' },
      { h: 'Effective convexity',
        p: 'Effective convexity = (PV− + PV+ − 2 × PV0) ÷ (Δcurve² × PV0). Price change ≈ −duration × Δcurve + ½ × convexity × Δcurve². Callable bonds can show negative convexity when rates are low, because the call caps their price.',
        eg: 'A callable bond near its call price barely rises when rates fall: the issuer will call it.',
        trap: 'Negative convexity means the bond gains less when rates fall than it loses when they rise.' },
      { h: 'Key rate durations',
        p: 'Key rate (partial) durations measure sensitivity to a change in one point of the curve, holding the rest fixed. Their sum equals the effective duration. They reveal exposure to changes in the curve’s shape.',
        eg: 'A portfolio with most of its key rate duration at 10 years loses most if 10-year yields rise, even if short rates fall.',
        trap: 'Two portfolios with the same duration can have very different key rate profiles.' },
      { h: 'Empirical duration',
        p: 'Empirical duration estimates price sensitivity from actual price history, by regressing price changes on benchmark yield changes. For credit-risky bonds it is often below analytical duration, because spreads tend to narrow when government yields rise in a strong economy.',
        eg: 'High-yield bonds often fall less than expected when government yields rise, because improving credit offsets the rate rise.',
        trap: 'Empirical duration depends on the past relation between spreads and rates, which can break down.' }
    ],
    case: {
      title: 'Measuring a callable bond’s rate risk',
      intro: '<p style="margin-top:0">A callable bond is priced at <strong>100</strong>. A model prices it at <strong>102.5</strong> if the government curve falls 50 bp and <strong>97.8</strong> if it rises 50 bp. Give answers to one decimal.</p>',
      steps: [
        { ask: 'Effective duration?', ans: 4.7, tol: 0.05, dp: 1, wrong: [{ v: 9.4, tol: 0.05, msg: 'Divide by 2 × the shift: (102.5 − 97.8) ÷ (2 × 0.005 × 100).' }, { v: 0.047, tol: 0.002, msg: 'Use the shift as a decimal, 0.005, so the answer is in years.' }], hint: '(PV− − PV+) ÷ (2 × 0.005 × PV0).', show: '4.7 ÷ 1.0' },
        { ask: 'Effective convexity?', ans: 120, tol: 0.5, dp: 0, hint: '(PV− + PV+ − 2 × PV0) ÷ (0.005² × PV0).', show: '0.3 ÷ 0.0025' },
        { ask: 'Estimated % price change if the curve rises 100 bp?', unit: ' %', ans: -4.1, tol: 0.05, dp: 1, wrong: [{ v: -4.7, tol: 0.05, msg: 'Add the convexity term: ½ × 120 × 0.01² = +0.6%.' }, { v: -5.3, tol: 0.05, msg: 'The convexity term is positive here; it adds to the duration term.' }], hint: '−4.7 × 0.01 + ½ × 120 × 0.0001.', show: '−4.7% + 0.6%' },
        { ask: 'Its key rate durations are 0.8 (2-year), 1.6 (5-year) and 2.3 (10-year). Their sum?', ans: 4.7, tol: 0.05, dp: 1, hint: 'Add them.', show: '0.8 + 1.6 + 2.3' }
      ],
      done: 'The key rate durations add up to the effective duration, and show half the risk sits at the 10-year point.'
    },
    questions: [
      { stem: 'A bond priced at 98 is worth 100.5 if the curve falls 25 bp and 95.6 if it rises 25 bp. Its effective duration is closest to:',
        options: [
          { text: '10.0', correct: true },
          { text: '5.0', tag: 'formula', why: 'Use the 25 bp shift (0.0025), not 50 bp.' },
          { text: '20.0', tag: 'formula', why: 'Divide by 2 × the shift, not by the shift alone.' }
        ],
        explain: '(100.5 − 95.6) ÷ (2 × 0.0025 × 98) = 4.9 ÷ 0.49 = 10.0.' },
      { stem: 'A portfolio’s key rate durations are 0.6, 1.9 and 3.2 at three points of the curve. Its effective duration is:',
        options: [
          { text: '5.7', correct: true },
          { text: '1.9', tag: 'formula', why: 'That is the average. Key rate durations add up to the total.' },
          { text: '3.2', tag: 'formula', why: 'That is only the largest one.' }
        ],
        explain: '0.6 + 1.9 + 3.2 = 5.7.' },
      { stem: 'Which measure is most suitable for a bond with an embedded call option?',
        options: [
          { text: 'Effective duration', correct: true },
          { text: 'Modified duration', tag: 'formula', why: 'Modified duration assumes cash flows don’t change with rates, which fails for callables.' },
          { text: 'Macaulay duration', tag: 'formula', why: 'Macaulay duration also assumes fixed cash flows.' }
        ],
        explain: 'Effective duration reprices the bond, so it captures the option.' },
      { stem: 'Compared with its analytical duration, a high-yield bond’s empirical duration is most likely:',
        options: [
          { text: 'lower', correct: true },
          { text: 'higher', tag: 'sign', why: 'Spreads tend to narrow as government yields rise, damping the price fall.' },
          { text: 'the same', tag: 'formula', why: 'Credit spread behaviour makes them differ.' }
        ],
        explain: 'Spread changes partly offset government yield changes.' }
    ],
    cards: [
      ['Effective duration', '(PV− − PV+) ÷ (2 × Δcurve × PV0).'],
      ['Effective convexity', '(PV− + PV+ − 2 × PV0) ÷ (Δcurve² × PV0).'],
      ['Price change with duration and convexity', '−duration × Δy + ½ × convexity × Δy².'],
      ['Key rate durations', 'Sensitivity to one point of the curve; they sum to effective duration.'],
      ['Empirical duration', 'Estimated from actual price history; often lower than analytical for credit-risky bonds.'],
      ['Negative convexity', 'Callable bonds near their call price gain less when rates fall than they lose when rates rise.']
    ]
  });

  Rd({
    id: 'r1-fi-14',
    walk: { intro: 'A ₹1,000 bond has a 3% chance of default next year; if it defaults, investors expect to recover 40%.',
      steps: ['Loss given default: 1 − 40% = 60%, so ₹600.', 'Expected loss: 3% × 600 = ₹18, or 1.8% of the bond.', 'As a rough guide, the bond’s yield spread should be at least about 1.8% to cover expected losses, plus more for uncertainty and liquidity.'] },
    struggle: 'Separating the parts of credit risk (default, loss severity, spread and downgrade) and linking them to ratings.',
    flow: 'Credit risk is the risk of losing money because a borrower fails to pay. Size it as probability of default × loss given default × exposure. Ratings sum up default risk, and spreads compensate for expected loss plus uncertainty, liquidity and the risk of downgrades.',
    ideas: [
      { h: 'Expected loss = PD × LGD × exposure',
        p: 'Probability of default (PD) is the chance the borrower fails to pay. Loss given default (LGD) = 1 − recovery rate. Exposure at default is how much is owed. Expected loss multiplies the three.',
        eg: 'Lending ₹100 to a friend with a 10% chance of not repaying, from whom you could get back ₹30 if they don’t, gives an expected loss of 10% × 70 = ₹7.',
        trap: 'LGD is 1 − recovery, not the recovery rate itself.' },
      { h: 'Credit ratings and notching',
        p: 'Agencies rate issuers and bonds. Investment grade is BBB− (Baa3) and above; below that is high yield. Issue ratings can be notched below the issuer rating for subordinated debt, because lower priority means lower recovery.',
        eg: 'A company rated BBB may have senior secured bonds rated BBB+ and subordinated bonds rated BB+.',
        trap: 'Ratings change slowly and can lag the market; they measure default risk, not price.' },
      { h: 'Spreads compensate for more than expected loss',
        p: 'Yield spread ≈ expected loss + compensation for uncertainty in that loss, liquidity, and the risk of being downgraded (credit migration). Spreads widen in recessions and narrow in recoveries.',
        eg: 'Insurance premiums cover expected claims and add a margin for bad years.',
        trap: 'A downgrade lowers a bond’s price even without any default.' },
      { h: 'Sources of credit risk: the four Cs',
        p: 'Capacity (ability to pay from cash flow), collateral (assets backing the debt), covenants (terms that protect lenders) and character (management’s track record and integrity).',
        eg: 'A lender to a café looks at its sales (capacity), the equipment (collateral), the loan terms (covenants) and the owner’s history (character).',
        trap: 'Capacity is usually the most important of the four.' }
    ],
    case: {
      title: 'Pricing the risk on a corporate loan',
      intro: '<p style="margin-top:0">A bank lends <strong>₹100 crore</strong> to a company with a <strong>2%</strong> one-year probability of default. If it defaults, the bank expects to recover <strong>40%</strong>. Give answers to two decimals.</p>',
      steps: [
        { ask: 'Loss given default (%)?', unit: ' %', ans: 60, tol: 0.01, dp: 2, wrong: [{ v: 40, tol: 0.01, msg: 'That is the recovery rate. LGD = 1 − recovery.' }], hint: '1 − recovery rate.', show: '100% − 40%' },
        { ask: 'Expected loss (₹ crore)?', ans: 1.2, tol: 0.005, dp: 2, wrong: [{ v: 0.8, tol: 0.005, msg: 'Use LGD (60%), not recovery (40%).' }, { v: 2, tol: 0.005, msg: 'Multiply by LGD too: 2% × 60% × 100.' }], hint: 'PD × LGD × exposure.', show: '0.02 × 0.60 × 100' },
        { ask: 'Minimum spread to cover expected loss (basis points)?', unit: ' bp', ans: 120, tol: 0.5, dp: 0, hint: 'Expected loss as a % of exposure, in basis points.', show: '1.2 ÷ 100 = 1.2% = 120 bp' }
      ],
      done: 'The bank needs at least 120 bp just to cover expected losses; it will charge more for uncertainty, liquidity and the risk of a downgrade.'
    },
    questions: [
      { stem: 'A bond has a 3% probability of default, a 50% recovery rate and exposure of 200. Expected loss is:',
        options: [
          { text: '3.0', correct: true },
          { text: '6.0', tag: 'formula', why: 'This leaves out loss given default.' },
          { text: '97.0', tag: 'formula', why: 'This seems to subtract. Expected loss = 3% × 50% × 200.' }
        ],
        explain: '0.03 × 0.50 × 200 = 3.0.' },
      { stem: 'The lowest investment-grade rating on the S&P scale is:',
        options: [
          { text: 'BBB−', correct: true },
          { text: 'BB+', tag: 'sign', why: 'BB+ is the highest high-yield rating.' },
          { text: 'A−', tag: 'input', why: 'A− is investment grade but not the lowest.' }
        ],
        explain: 'BBB− and above is investment grade.' },
      { stem: 'A company’s subordinated bonds are rated below its issuer rating mainly because:',
        options: [
          { text: 'their expected recovery is lower', correct: true },
          { text: 'their probability of default is higher', tag: 'formula', why: 'All the issuer’s bonds default together; the difference is recovery.' },
          { text: 'they have shorter maturities', tag: 'misread', why: 'Maturity is not the reason for notching.' }
        ],
        explain: 'Lower priority means lower recovery, so ratings are notched down.' },
      { stem: 'A bond’s price falls after its rating is cut from A to BBB, with no default. This illustrates:',
        options: [
          { text: 'credit migration risk', correct: true },
          { text: 'default risk', tag: 'misread', why: 'No default has happened.' },
          { text: 'interest rate risk', tag: 'misread', why: 'The fall comes from the issuer’s credit, not general rates.' }
        ],
        explain: 'Downgrades widen spreads and lower prices.' }
    ],
    cards: [
      ['Expected loss', 'Probability of default × loss given default × exposure.'],
      ['Loss given default', '1 − recovery rate.'],
      ['Investment grade cut-off', 'BBB− (S&P, Fitch) or Baa3 (Moody’s) and above.'],
      ['Notching', 'Rating a bond above or below the issuer rating to reflect its priority and recovery.'],
      ['Credit migration risk', 'The risk that a downgrade widens the spread and lowers the price.'],
      ['Four Cs of credit', 'Capacity, collateral, covenants, character.']
    ]
  });

  Rd({
    id: 'r1-fi-15',
    walk: { intro: 'Assessing a sovereign borrower in five checks.',
      steps: ['Institutions: are laws enforced, is the central bank independent, is there a record of paying debts?', 'Economy: income per person, growth and how diversified it is.', 'Fiscal: debt and interest as a share of GDP and of government revenue.', 'External: reserves, current account and how much debt is in foreign currency.', 'Monetary flexibility: does it control its own currency and inflation?'] },
    struggle: 'A country is not a company: it can tax and print money, but it also may choose not to pay. Judging both ability and willingness.',
    flow: 'Assess a government’s credit on two sides: ability to pay (the economy, the budget, external position) and willingness to pay (institutions and politics). Local-currency debt and foreign-currency debt are judged differently.',
    ideas: [
      { h: 'Ability and willingness to pay',
        p: 'Unlike a company, a sovereign can’t be forced into bankruptcy, so its willingness to pay matters as much as its ability. Strong institutions, rule of law and a history of honouring debts support willingness.',
        eg: 'A rich country with a government that has defaulted for political reasons may be riskier than a poorer one with a long, clean record.',
        trap: 'Creditors have few legal remedies against a sovereign.' },
      { h: 'Economic and fiscal strength',
        p: 'Higher income per person, faster and steadier growth, and a diversified economy support credit. Fiscal measures include government debt to GDP, interest to revenue, and the budget balance.',
        eg: 'A country that relies on one export, such as oil, is vulnerable when that price falls.',
        trap: 'Debt to GDP alone is not enough; interest costs relative to revenue show the burden.' },
      { h: 'External position',
        p: 'Large foreign-exchange reserves, a current account surplus, and little foreign-currency debt make it easier to pay foreign creditors. Heavy short-term foreign borrowing is a warning sign.',
        eg: 'A country that imports most of its fuel and owes dollars is exposed if its currency falls.',
        trap: 'A weak currency raises the burden of foreign-currency debt.' },
      { h: 'Local vs foreign currency ratings',
        p: 'Governments are usually rated higher on local-currency debt, which they can repay by printing money or raising taxes, than on foreign-currency debt. A currency union member (such as a euro-area country) can’t print its currency, so its debt behaves more like foreign currency debt.',
        eg: 'A euro-area government in trouble can’t create euros; that was the heart of the 2010–12 crisis.',
        trap: 'Printing money to repay local debt avoids default but causes inflation, which hurts bondholders too.' }
    ],
    case: {
      title: 'Two countries, two credit stories',
      intro: '<p>Country A: high income, debt 110% of GDP, all in its own currency, independent central bank, long record of paying. Country B: middle income, debt 50% of GDP, but 60% in dollars, reserves cover three months of imports, frequent changes of government, one default 15 years ago.</p>',
      qa: [
        { q: 'Which looks stronger on debt to GDP, and why might that mislead?', a: '<p>Country B (50%), but most of its debt is in <strong>dollars</strong>, its reserves are thin, and its <strong>willingness</strong> to pay is less proven.</p>' },
        { q: 'Why can Country A carry more debt?', a: '<p>Its debt is in its <strong>own currency</strong>, backed by strong institutions and a credible central bank, so it can always meet payments.</p>' },
        { q: 'What would most worsen Country B’s credit?', a: '<p>A sharp fall in its currency: the cost of its dollar debt would jump while its reserves are low.</p>' },
        { q: 'Which rating is likely higher for Country B: local or foreign currency?', a: '<p><strong>Local currency</strong>, because it can raise taxes or print its own currency to pay it.</p>' }
      ]
    },
    questions: [
      { stem: 'A government’s local-currency debt is usually rated higher than its foreign-currency debt because:',
        options: [
          { text: 'it can raise taxes or create its own currency to pay', correct: true },
          { text: 'local-currency debt always has shorter maturities', tag: 'misread', why: 'Maturity is not the reason.' },
          { text: 'foreign investors can’t buy local-currency debt', tag: 'misread', why: 'Foreign investors often do buy local-currency government bonds.' }
        ],
        explain: 'It controls the currency in which the debt is owed.' },
      { stem: 'Which factor most directly reflects a sovereign’s willingness to pay?',
        options: [
          { text: 'The strength of its institutions and its record of repaying debt', correct: true },
          { text: 'Its GDP growth rate', tag: 'formula', why: 'Growth affects ability to pay, not willingness.' },
          { text: 'Its level of foreign reserves', tag: 'formula', why: 'Reserves affect ability to pay foreign creditors.' }
        ],
        explain: 'Willingness depends on institutions, politics and history.' },
      { stem: 'Which is the clearest external warning sign for a sovereign?',
        options: [
          { text: 'Large short-term foreign-currency debt and low reserves', correct: true },
          { text: 'A current account surplus', tag: 'sign', why: 'A surplus strengthens the external position.' },
          { text: 'Debt mostly in its own currency', tag: 'sign', why: 'Local-currency debt is less risky.' }
        ],
        explain: 'It may struggle to repay foreign creditors if inflows stop.' },
      { stem: 'A member of a monetary union borrowing in the shared currency is most like a sovereign borrowing in:',
        options: [
          { text: 'a foreign currency', correct: true },
          { text: 'its own local currency', tag: 'formula', why: 'It can’t print the shared currency, unlike a country with its own.' },
          { text: 'gold', tag: 'misread', why: 'Gold isn’t the comparison; the point is control over money creation.' }
        ],
        explain: 'It can’t create the currency it owes.' }
    ],
    cards: [
      ['Two sides of sovereign credit', 'Ability to pay (economy, fiscal, external) and willingness to pay (institutions, politics, history).'],
      ['Key fiscal measures', 'Government debt to GDP, interest to revenue, budget balance.'],
      ['Key external measures', 'Foreign reserves, current account, share of foreign-currency and short-term debt.'],
      ['Local vs foreign currency rating', 'Local is usually higher because the government controls its own currency.'],
      ['Why sovereign willingness matters', 'Sovereigns can’t be forced into bankruptcy, so creditors rely on their choice to pay.']
    ]
  });

  Rd({
    id: 'r1-fi-16',
    walk: { intro: 'A company has EBITDA of ₹400 crore, interest of ₹80 crore and debt of ₹1,200 crore.',
      steps: ['Interest coverage: 400 ÷ 80 = <b>5.0×</b>.', 'Leverage: 1,200 ÷ 400 = <b>3.0×</b> debt to EBITDA.', 'Compare with peers and the rating agencies’ guides for the industry.', 'Check the trend: rising leverage or falling coverage points to a weaker credit.'] },
    struggle: 'Picking the ratios that matter for a lender and reading them against the industry and the company’s position.',
    flow: 'Lenders care whether a company can keep paying. Judge its capacity with profitability, coverage and leverage ratios, check what backs and protects the debt, and weigh its business and industry risk. Then compare with similar companies.',
    ideas: [
      { h: 'Capacity: the main question',
        p: 'Can cash flow cover interest and repayments? Look at the industry (cyclical or stable), the company’s competitive position, and its profitability and cash flow over a cycle.',
        eg: 'A toll road with steady traffic can borrow more than a steel maker whose profits swing with the economy.',
        trap: 'A single good year can make a cyclical company look stronger than it is.' },
      { h: 'Coverage ratios',
        p: 'EBITDA ÷ interest and EBIT ÷ interest show how many times profit covers interest. Higher is safer.',
        eg: 'EBITDA of 500 against interest of 100 gives 5× coverage.',
        trap: 'EBITDA ignores capital spending, so EBITDA coverage can flatter companies that must reinvest heavily.' },
      { h: 'Leverage ratios',
        p: 'Debt ÷ EBITDA shows how many years of EBITDA it would take to repay debt. FFO ÷ debt (funds from operations) and debt ÷ capital (debt ÷ (debt + equity)) are also used. Lower leverage is safer.',
        eg: 'Debt of 1,500 with EBITDA of 500 is 3× leverage.',
        trap: 'Add lease liabilities and pension deficits to debt for a full picture.' },
      { h: 'Collateral, covenants and the structure of debt',
        p: 'Secured debt and strong covenants raise recovery and limit risky behaviour. Debt at a holding company may rank behind debt at operating subsidiaries (structural subordination).',
        eg: 'A holding company’s bondholders are paid only after the subsidiaries’ own lenders have been paid from the subsidiaries’ cash.',
        trap: 'Holding-company debt can be riskier than the group’s figures suggest.' }
    ],
    case: {
      title: 'Credit check on a cement maker',
      intro: '<p style="margin-top:0">A cement maker (₹ crore): EBITDA <strong>500</strong>, interest <strong>100</strong>, debt <strong>1,500</strong>, equity <strong>1,000</strong>, funds from operations <strong>350</strong>. Give answers to one decimal.</p>',
      steps: [
        { ask: 'EBITDA interest coverage (×)?', ans: 5, tol: 0.05, dp: 1, hint: 'EBITDA ÷ interest.', show: '500 ÷ 100' },
        { ask: 'Debt to EBITDA (×)?', ans: 3, tol: 0.05, dp: 1, wrong: [{ v: 0.3, tol: 0.05, msg: 'Divide debt by EBITDA, not the other way.' }], hint: 'Debt ÷ EBITDA.', show: '1,500 ÷ 500' },
        { ask: 'FFO to debt (%)?', unit: ' %', ans: 23.3, tol: 0.05, dp: 1, hint: 'FFO ÷ debt.', show: '350 ÷ 1,500' },
        { ask: 'Debt to capital (%)?', unit: ' %', ans: 60, tol: 0.05, dp: 1, wrong: [{ v: 150, tol: 0.05, msg: 'That is debt to equity. Debt to capital = debt ÷ (debt + equity).' }], hint: 'Debt ÷ (debt + equity).', show: '1,500 ÷ 2,500' }
      ],
      done: 'Coverage of 5× and leverage of 3× look moderate, but cement is cyclical: check how these ratios held up in the last downturn.'
    },
    questions: [
      { stem: 'A company has debt of 2,000 and EBITDA of 400. Its debt-to-EBITDA ratio is:',
        options: [
          { text: '5.0×', correct: true },
          { text: '0.2×', tag: 'formula', why: 'This divides EBITDA by debt.' },
          { text: '1,600', tag: 'formula', why: 'This subtracts; leverage is a ratio.' }
        ],
        explain: '2,000 ÷ 400 = 5.0×.' },
      { stem: 'EBIT is 300 and interest expense is 75. EBIT interest coverage is:',
        options: [
          { text: '4.0×', correct: true },
          { text: '0.25×', tag: 'formula', why: 'This divides the wrong way round.' },
          { text: '225', tag: 'formula', why: 'This subtracts; coverage is a ratio.' }
        ],
        explain: '300 ÷ 75 = 4.0×.' },
      { stem: 'Which combination suggests the strongest credit?',
        options: [
          { text: 'High interest coverage and low debt to EBITDA', correct: true },
          { text: 'Low interest coverage and high debt to EBITDA', tag: 'sign', why: 'That is the weakest combination.' },
          { text: 'High interest coverage and high debt to EBITDA', tag: 'formula', why: 'High leverage offsets the good coverage.' }
        ],
        explain: 'Strong coverage and low leverage both point to safer debt.' },
      { stem: 'Bonds issued by a holding company, whose cash comes from subsidiaries with their own debt, are exposed to:',
        options: [
          { text: 'structural subordination', correct: true },
          { text: 'reinvestment risk', tag: 'misread', why: 'Reinvestment risk concerns reinvesting coupons, not ranking.' },
          { text: 'call risk', tag: 'misread', why: 'Call risk comes from an issuer’s right to repay early.' }
        ],
        explain: 'Subsidiaries’ lenders are paid first from subsidiaries’ cash.' }
    ],
    cards: [
      ['EBITDA interest coverage', 'EBITDA ÷ interest; higher is safer.'],
      ['Debt to EBITDA', 'Years of EBITDA needed to repay debt; lower is safer.'],
      ['FFO to debt', 'Funds from operations ÷ debt; higher is safer.'],
      ['Debt to capital', 'Debt ÷ (debt + equity).'],
      ['Structural subordination', 'Holding-company debt ranks behind subsidiaries’ debt for subsidiaries’ cash.']
    ]
  });

})();
