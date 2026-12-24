/* Hand-written ethics questions and item sets, all original. Ethics carries 10 to 15% at every level.
   Wrong options: 'misread' = misread the facts, 'formula' = applied the wrong standard or rule. */
(function () {
  'use strict';
  const QB = window.QB;
  const L1 = (n, stem, right, w1, w2, explain, diff) => QB.addQuestion({
    id: 'h-eth1-' + n, level: 1, subject: 'ethics', topic: 'l1-ethics', difficulty: diff || 2, stem,
    options: [{ text: right, correct: true }, { text: w1[0], tag: w1[1], why: w1[2] }, { text: w2[0], tag: w2[1], why: w2[2] }], explain });

  L1('01', 'Priya Nair, CFA, covers a retailer. From public sales data, her own counts of shoppers at its stores and a supplier’s comment that orders were “a bit softer”, which on its own tells her little, she concludes that quarterly sales will miss forecasts and downgrades the stock. Priya’s action is most likely:',
    'Consistent with the Standards, because she combined public and non-material non-public information',
    ['A breach of the standard on material non-public information, because the supplier’s comment was non-public', 'misread', 'The comment was not material on its own. Putting non-material pieces together with public data is the mosaic approach, which is allowed.'],
    ['A breach, because she must wait for the company to confirm the sales figures before acting', 'formula', 'Analysts may act on their own conclusions from a mosaic. There is no need to wait for the company.'],
    'Under the mosaic approach, an analyst may act on a conclusion built from public information and non-material non-public information, even if the conclusion would be material had the company announced it.');
  L1('02', 'While queuing for coffee, Arun Das, CFA, overhears a chief financial officer he knows telling a colleague that their company will announce a takeover of Ferro Lanka next week. Arun buys Ferro Lanka shares for his own account. Arun has most likely:',
    'Violated the standard on material non-public information',
    ['Not violated the Standards, because he overheard it in a public place', 'misread', 'How the information was obtained does not matter. It is material and not public, so he must not act on it.'],
    ['Violated the Standards only if he also buys the shares for clients', 'formula', 'Trading on it for any account, his own included, is the breach.'],
    'An unannounced takeover is material and non-public. Members may not act or cause others to act on it, however they came to know it.');
  L1('03', 'On the last trading day of the quarter, a fund manager buys large amounts of a thinly traded small-cap stock the fund already owns, pushing up its closing price and the fund’s reported value. This is most likely a breach of the standard on:',
    'Market manipulation',
    ['Fair dealing', 'formula', 'Fair dealing is about treating clients fairly against each other. Trading to distort a price is market manipulation.'],
    ['Performance presentation only', 'formula', 'The inflated figure is a symptom. The act of trading to move the price is manipulation.'],
    'Trading that is meant to distort prices or mislead the market, such as “portfolio pumping” at quarter-end, violates the standard on market manipulation.');
  L1('04', 'A company invites Meera Joshi, CFA, a sell-side analyst, to visit its factories in another country. It offers business-class flights and five nights at a luxury resort. The most appropriate response for Meera is to:',
    'Have her employer pay for commercial travel and a standard hotel, and accept only modest hospitality on site',
    ['Accept, because refusing would harm her relationship with the company', 'formula', 'Lavish travel paid by the issuer can impair or appear to impair independence.'],
    ['Decline the visit altogether, because any contact with the company breaches independence', 'misread', 'Visiting the company is fine and often useful. The issue is who pays for travel and lodging.'],
    'To protect independence and objectivity, analysts should use commercial transport paid for by their firm where possible and accept only modest, customary gifts and entertainment.');
  L1('05', 'In a research report, Tomas Silva, CFA, copies two paragraphs of analysis from a rival broker’s report, word for word, without naming the source. He also quotes inflation figures from the central bank’s statistics without a citation. Tomas has most likely violated the Standards by:',
    'Copying the broker’s analysis without attribution only',
    ['Both copying the analysis and quoting the central bank data without citation', 'formula', 'Facts from recognised statistical sources, such as central bank data, may be used without acknowledgement.'],
    ['Neither act, because the paragraphs were short', 'misread', 'Length does not matter. Presenting another’s analysis as your own is plagiarism.'],
    'Plagiarism breaches the standard on misrepresentation. Factual data from recognised financial and statistical reporting services is the exception.');
  L1('06', 'Lena Koch, CFA, is arrested during a peaceful street protest against a new road, fined, and released. The protest had nothing to do with her work. Under the standard on misconduct, Lena has most likely:',
    'Not violated the Standards',
    ['Violated the Standards, because any arrest reflects badly on the profession', 'formula', 'The misconduct standard covers conduct that reflects on professional honesty, integrity or competence, not peaceful civil disobedience.'],
    ['Violated the Standards unless she reports the fine to CFA Institute', 'misread', 'A fine for a peaceful protest unrelated to her work does not raise a question under the Standards.'],
    'The misconduct standard covers dishonesty, fraud, deceit and acts that reflect adversely on professional reputation, integrity or competence. Peaceful civil disobedience does not.');
  L1('07', 'Ravi Kumar, CFA, works in a country whose securities law does not restrict analysts from trading in stocks they cover. The CFA Institute Standards are stricter on this point. Ravi should:',
    'Follow the Code and Standards, because they are stricter than local law',
    ['Follow local law, because it is the law where he works', 'formula', 'When the Code and Standards are stricter than the law, members must follow the stricter rule.'],
    ['Follow whichever his employer prefers', 'formula', 'An employer’s preference cannot lower the standard below the Code and Standards.'],
    'Members must follow the more strict of applicable law and the Code and Standards. If a law forbids what the Code requires, they follow the law and say so.');
  L1('08', 'Asha Menon, CFA, learns that a colleague has been sending clients false statements to hide trading losses. The most appropriate first step for Asha is to:',
    'Raise it with her supervisor or the compliance department, and dissociate from the activity if it continues',
    ['Report it straight to the securities regulator, without telling her firm', 'formula', 'Reporting to authorities may be advisable or required in some places, but the Standards first expect her to raise it within the firm.'],
    ['Do nothing, because the clients are not hers', 'misread', 'Members must not knowingly participate in or assist violations. Staying silent can amount to assisting.'],
    'Under the standard on knowledge of the law, a member who knows of illegal or unethical conduct should first approach a supervisor or compliance, and dissociate if it does not stop.');
  L1('09', 'A portfolio manager decides not to vote the proxy for a tiny holding in a foreign company, because researching the resolutions would cost far more than any likely benefit to clients. The firm’s proxy policy, disclosed to clients, allows this. This is most likely:',
    'Consistent with the duty of loyalty, prudence and care',
    ['A breach, because every proxy must be voted', 'formula', 'Proxies have economic value, but a manager may skip a vote when the cost clearly exceeds the benefit to clients.'],
    ['A breach unless each client approves in writing', 'misread', 'A disclosed proxy-voting policy is enough. Each vote does not need written approval.'],
    'Managers should vote proxies in clients’ best interests, using a cost-benefit view. Not voting can be in clients’ interests when the cost outweighs the benefit, as long as the policy is disclosed.');
  L1('10', 'A manager directs client commissions to a broker that, in return, provides (1) independent company research used in client portfolios and (2) the rent for the manager’s new office. Which use of client brokerage violates the Standards?',
    'The office rent only',
    ['The research only', 'formula', 'Research that benefits the clients whose commissions paid for it is a permitted use of soft dollars.'],
    ['Both, because client commissions may never pay for anything', 'formula', 'Client brokerage may pay for research and services that directly help clients.'],
    'Client brokerage belongs to the client. It may be used for research that benefits those clients, not for the manager’s overheads such as rent.');
  L1('11', 'An analyst at a broker changes her rating on a stock from buy to sell. She phones her five largest clients first and emails the rest of the firm’s clients two days later. This most likely violates the standard on:',
    'Fair dealing',
    ['Suitability', 'formula', 'Suitability is about fitting investments to each client. Telling some clients first is a fair dealing issue.'],
    ['Loyalty to employer', 'formula', 'The employer is not harmed here. Clients who heard later are disadvantaged.'],
    'Changes in recommendations must be shared with all clients fairly, so all have a fair chance to act. Firms may offer different service levels if they are disclosed and open to all, but may not hold back a rating change.');
  L1('12', 'A long-standing client asks his adviser, Karan Shah, CFA, to buy a small amount of a highly speculative stock that does not fit the client’s investment policy statement. The trade would not change the portfolio’s overall risk in any meaningful way. Karan should most appropriately:',
    'Discuss the risks with the client and then make the trade',
    ['Refuse, because the stock does not fit the policy statement', 'formula', 'An unsolicited trade with little effect on the portfolio may be made once the adviser has explained it.'],
    ['Make the trade and rewrite the policy statement around it', 'misread', 'The policy statement changes only if the client’s circumstances change or such trades would materially alter the portfolio.'],
    'For an unsolicited trade that does not materially change the portfolio, the member may follow the client’s request after discussing its suitability.');
  L1('13', 'Which of the following most likely violates the standard on performance presentation? A firm:',
    'Shows the record of its single best account as “our equity strategy”',
    ['Shows simulated results and labels them clearly as simulated', 'formula', 'Simulated results are allowed if they are clearly labelled as such.'],
    ['Shows a composite of all its equity accounts, net of fees', 'misread', 'A composite of all similar accounts is a fair and complete presentation.'],
    'Performance must be fair, accurate and complete. Picking one strong account to represent a strategy misleads.');
  L1('14', 'CFA Institute’s Professional Conduct Program asks Grace Wu, CFA, for confidential client records as part of an investigation into her conduct. Grace may most appropriately:',
    'Provide them, because sharing with the Professional Conduct Program does not breach confidentiality',
    ['Refuse, because client records are always confidential', 'formula', 'The Standards let members share confidential information with the Professional Conduct Program.'],
    ['Provide them only if the clients have committed a crime', 'misread', 'Illegal activity is one exception. Cooperation with the Professional Conduct Program is another.'],
    'Confidential client information may be disclosed if it concerns illegal activity, if the law requires it, if the client permits it, or to the Professional Conduct Program.');
  L1('15', 'Before resigning to start her own advisory firm, Olivia Brandt, CFA, does four things while still employed. Which one most likely violates her duty of loyalty to her employer?',
    'Emailing the firm’s client contact list to her personal address',
    ['Registering the new company and leasing an office', 'formula', 'Preparations that do not breach the employer’s interests are allowed before leaving.'],
    ['Telling a friend that she plans to leave', 'misread', 'Mentioning her plans does not harm the employer.'],
    'Employees may prepare to compete before leaving, but may not take records or client lists, or solicit clients, while still employed.');
  L1('16', 'A wealthy client offers Daniel Osei, CFA, a personal bonus each year that his portfolio beats its benchmark. Before accepting, Daniel must:',
    'Get written consent from his employer, after disclosing the terms',
    ['Get the client’s written consent only', 'misread', 'The client is the one offering. It is the employer whose consent is needed.'],
    ['Do nothing, because the bonus rewards good work for the firm’s client', 'formula', 'Pay that could create a conflict with the employer’s interests needs the employer’s written consent.'],
    'Under the standard on additional compensation arrangements, members must get written consent from all parties involved, chiefly the employer, before accepting outside pay tied to their work.');
  L1('17', 'Hannah Lee, CFA, is promoted to head of trading and finds that the firm has no written procedures for checking personal trades against client orders. The most appropriate action for Hannah is to:',
    'Decline in writing to take on supervisory responsibility until adequate procedures are adopted',
    ['Accept the role and rely on staff to follow the law', 'formula', 'A supervisor must make reasonable efforts to prevent violations, which requires an adequate compliance system.'],
    ['Write her own procedures and keep them confidential from staff', 'misread', 'Procedures only work if staff know them. She should also press the firm to adopt them formally.'],
    'Supervisors must make reasonable efforts to ensure compliance. If the firm’s system is inadequate, they should decline supervisory responsibility in writing until it is fixed.');
  L1('18', 'An investment committee votes to rate a stock a buy on research with a reasonable and adequate basis. Siddharth Rao, CFA, a committee member, disagrees. Siddharth may most appropriately:',
    'Allow his name to stay on the report, and keep a record of his view',
    ['Insist that his name be removed, because he disagrees', 'formula', 'Disagreeing with a group decision that has a reasonable basis does not require dissociation.'],
    ['Publish his own contrary report to clients', 'misread', 'He should follow the firm’s process. Issuing a separate public report could breach his duties to the employer.'],
    'A member may accept a group’s research conclusion that has a reasonable and adequate basis, even if he disagrees. He may document his dissent.');
  L1('19', 'In a client newsletter, an analyst writes: “Aurora Mining will double over the next year.” This most likely violates the standard on:',
    'Communication with clients, because it states an opinion as a fact',
    ['Diligence and reasonable basis only', 'formula', 'The forecast may or may not have a basis. Presenting it as certain is the clear breach.'],
    ['Misconduct', 'formula', 'Misconduct covers dishonest personal behaviour. Mixing opinion with fact falls under communication with clients.'],
    'Members must distinguish fact from opinion when presenting investment analysis and recommendations.');
  L1('20', 'A small advisory firm works in a country with no rule on how long to keep investment records. Under CFA Institute guidance, the firm should keep the records supporting its recommendations for at least:',
    '7 years',
    ['3 years', 'input', 'Three years is shorter than CFA Institute recommends when there is no regulatory rule.'],
    ['Until the client relationship ends', 'formula', 'Records should be kept for a set period, not only while the client stays.'],
    'Absent regulatory guidance, CFA Institute recommends keeping records for at least seven years.');
  L1('21', 'Fatima Haddad, CFA, writes research on a bank in which she holds shares bought before she started covering it. Under the Standards, Fatima should most appropriately:',
    'Disclose her holding in her research and to her employer',
    ['Sell the shares immediately, because ownership is never allowed', 'formula', 'The Standards require conflicts to be disclosed. Selling may be firm policy, but it is not required by the Standards.'],
    ['Say nothing, because she bought the shares before covering the bank', 'misread', 'When she bought them does not matter. The holding can affect her objectivity now.'],
    'Members must make full and fair disclosure of matters that could reasonably be expected to impair their independence and objectivity, such as owning shares they cover.');
  L1('22', 'A portfolio manager plans to sell a stock in all client accounts tomorrow. Today she sells the same stock from her own account. She has most likely violated the standard on:',
    'Priority of transactions',
    ['Material non-public information', 'formula', 'Her firm’s own pending trade is the issue here, which is a priority of transactions question.'],
    ['Loyalty to employer', 'formula', 'Clients are the ones disadvantaged, not the employer.'],
    'Client and employer transactions must take priority over personal transactions. Trading ahead of clients, front-running, is a breach.');
  L1('23', 'An adviser receives a payment from a tax accountant for each client she refers. She has not told her clients or her employer. This most likely violates the standard on:',
    'Referral fees',
    ['Fair dealing', 'formula', 'Undisclosed payment for referrals is covered by the referral fees standard.'],
    ['Additional compensation arrangements only', 'misread', 'Referral fees have their own standard, which requires disclosure to clients and the employer.'],
    'Members must disclose to employers, clients and prospective clients any compensation, consideration or benefit received for recommending products or services.');
  L1('24', 'After sitting the exam, a CFA candidate posts online: “Expect three questions on the duration of floating-rate notes, one with a negative-yield twist.” The candidate has most likely:',
    'Violated the standard on conduct as a participant in CFA Institute programs',
    ['Not violated the Standards, because the post does not reproduce an exact question', 'misread', 'Revealing specific topics and question details is enough to breach the rule.'],
    ['Violated only the misconduct standard', 'formula', 'The specific standard is conduct as a participant in CFA Institute programs.'],
    'Candidates must not disclose confidential exam information, including specific topics or questions. General comments, such as “the exam was hard”, are allowed.');
  L1('25', 'Jonas Berg has passed Level I and is registered for Level II. Which statement on his CV is consistent with the Standards?',
    '“Level II candidate in the CFA Program”',
    ['“CFA Level II”', 'formula', 'There is no partial designation. This implies a credential that does not exist.'],
    ['“CFA (expected 2028)”', 'formula', 'Candidates may not imply they will receive the charter by a date.'],
    'Candidates may state their status in the program, such as being a Level II candidate, but may not imply a partial designation or that they will earn the charter.');
  L1('26', 'Which statement about claiming compliance with the GIPS standards is most accurate? A firm:',
    'Must meet all the requirements on a firm-wide basis before claiming compliance',
    ['May claim compliance for its equity strategies while it works on its bond strategies', 'formula', 'Partial compliance cannot be claimed. Compliance is firm-wide.'],
    ['May claim compliance once its software provider confirms the calculations', 'misread', 'Compliance is the firm’s own responsibility. Verification by a third party is optional.'],
    'GIPS compliance applies to the whole firm. A firm cannot claim compliance for only some strategies or say it complies “except for” certain requirements.');
  L1('27', 'Under the GIPS standards, a composite should include:',
    'All actual, fee-paying, discretionary portfolios managed to that strategy',
    ['Only the portfolios that have been with the firm for at least five years', 'formula', 'Leaving out newer or closed accounts creates survivorship bias.'],
    ['The best-performing portfolios, as long as they are named', 'misread', 'Selecting portfolios by results is cherry-picking, which the GIPS standards forbid.'],
    'Composites must include all actual, fee-paying, discretionary portfolios managed to the same mandate, to stop firms showing only their best accounts.');
  L1('28', 'A manager’s mother has an account at the manager’s firm, paying the usual fees. When the firm buys a new issue for clients, the most appropriate treatment of the mother’s account is to:',
    'Treat it like any other client account of the same type',
    ['Leave it out of allocations, to avoid any appearance of favouritism', 'formula', 'Family members who are fee-paying clients should not be disadvantaged either.'],
    ['Allocate to it first, since the manager knows its needs best', 'sign', 'Favouring a family account over other clients breaks fair dealing and priority rules.'],
    'Accounts of family members who are clients should be treated like other clients: neither favoured nor disadvantaged.');

  /* ---------- Level II item sets ---------- */
  QB.addSet({ id: 'hs-eth2-a', level: 2, subject: 'ethics', topic: 'l2-ethics-vignettes', difficulty: 3, title: 'Rohan Mehta, Kaveri Capital',
    vignette: [
      'Rohan Mehta, CFA, is a pharmaceuticals analyst at Kaveri Capital, a broker. In March he attends an investor dinner hosted by Sanjivani Biotech, a company he covers. The meal is a standard business dinner at a restaurant near Kaveri’s office.',
      'After dinner, Sanjivani’s head of investor relations tells Mehta privately that a regulator has rejected the company’s lead drug, and that the company will announce it in two weeks. Mehta goes back to the office and asks his manager what to do.',
      'In April, after Sanjivani publicly announces the rejection, Mehta lowers his rating on the stock from buy to sell. He emails the new rating to all Kaveri clients at once, but first calls three portfolio managers at Kaveri’s largest client, a pension fund, to explain his reasoning in detail. Kaveri’s published policy offers a “premium research service” with analyst calls to any client who pays for it; the pension fund pays for that service.',
      'Mehta’s wife holds 2,000 Sanjivani shares, bought five years ago. Mehta’s reports do not mention the holding.'
    ],
    questions: [
      { stem: 'By attending the dinner, Mehta has most likely:', options: [
        { text: 'Not violated the Standards', correct: true },
        { text: 'Violated the standard on independence and objectivity, because the company paid for the meal', tag: 'formula', why: 'Modest, customary business entertainment does not impair independence.' },
        { text: 'Violated the Standards unless Kaveri reimburses the company', tag: 'misread', why: 'Reimbursement is good practice for travel and lodging, not needed for an ordinary meal.' }],
        explain: 'Accepting modest gifts and entertainment, such as a standard business dinner, is consistent with the standard on independence and objectivity.' },
      { stem: 'On learning of the drug rejection at the dinner, Mehta’s most appropriate action is to:', options: [
        { text: 'Not act on it or share it with clients, and encourage the company to make it public', correct: true },
        { text: 'Lower his rating at once to protect clients from losses', tag: 'formula', why: 'Acting on material non-public information breaches the standard, even to protect clients.' },
        { text: 'Share it only with Kaveri’s portfolio managers, who are insiders of the firm', tag: 'misread', why: 'Passing it inside the firm is still communicating material non-public information.' }],
        explain: 'The rejection is material and non-public. Mehta must not act or cause others to act on it, and should encourage the company to disclose it publicly.' },
      { stem: 'Regarding the April rating change, Mehta has most likely:', options: [
        { text: 'Not violated the standard on fair dealing', correct: true },
        { text: 'Violated fair dealing, because the pension fund heard his reasoning first', tag: 'misread', why: 'All clients received the rating change at the same time. A disclosed, paid service open to all is allowed.' },
        { text: 'Violated fair dealing, because every client must receive the same service', tag: 'formula', why: 'Fair dealing does not require equal service. Different service levels are fine if disclosed and available to all.' }],
        explain: 'He disseminated the change to all clients at once. The extra calls are part of a disclosed premium service any client can buy, which fair dealing allows.' },
      { stem: 'With respect to his wife’s Sanjivani shares, Mehta most likely:', options: [
        { text: 'Violated the Standards by not disclosing the holding in his research', correct: true },
        { text: 'Has no duty, because the shares are in his wife’s name', tag: 'misread', why: 'A spouse’s holding is a beneficial interest that could affect his objectivity.' },
        { text: 'Has no duty, because the shares were bought before he covered the stock', tag: 'formula', why: 'Timing of the purchase does not remove the conflict.' }],
        explain: 'Members must disclose matters, including family holdings, that could reasonably be expected to impair their objectivity.' }
    ] });
  QB.addSet({ id: 'hs-eth2-b', level: 2, subject: 'ethics', topic: 'l2-ethics-vignettes', difficulty: 3, title: 'Elena Varga, Lakeshore Asset Management',
    vignette: [
      'Elena Varga, CFA, manages equity portfolios for individual and institutional clients at Lakeshore Asset Management. Lakeshore uses client commissions to pay a broker for independent research on mid-cap companies, which Varga uses in all client portfolios. This year the broker also agrees to pay for a new data terminal that Lakeshore’s marketing team uses to prepare sales materials.',
      'Lakeshore’s written proxy policy, given to every client, says it will vote all proxies in clients’ best interests but may skip votes where the cost of analysis clearly exceeds the expected benefit. Varga skips the vote on a routine resolution at a company that is 0.05% of one portfolio.',
      'On Tuesday, Varga decides to buy Delmar Foods in all accounts. Before placing the client block order on Wednesday, she buys Delmar Foods for her personal account on Tuesday afternoon.',
      'Lakeshore’s marketing brochure shows a “Mid-Cap Growth” return of 14.2% a year. The figure covers only accounts still open today; three accounts that left after poor results are excluded.'
    ],
    questions: [
      { stem: 'Which use of client commissions most likely violates the Standards?', options: [
        { text: 'The data terminal used by marketing', correct: true },
        { text: 'The independent mid-cap research', tag: 'formula', why: 'Research that benefits the clients whose commissions paid for it is allowed.' },
        { text: 'Neither, because the broker bears the cost', tag: 'misread', why: 'The broker is paid from client commissions, so clients bear the cost.' }],
        explain: 'Client brokerage must benefit clients. Paying for a terminal used to sell Lakeshore’s services benefits the firm, not clients.' },
      { stem: 'By skipping the proxy vote, Varga has most likely:', options: [
        { text: 'Acted consistently with the Standards', correct: true },
        { text: 'Violated her duty of loyalty, because all proxies must be voted', tag: 'formula', why: 'A disclosed policy may allow skipping votes where costs exceed benefits.' },
        { text: 'Violated her duty unless she asks each client first', tag: 'misread', why: 'The disclosed policy covers this case. Asking each client is not needed.' }],
        explain: 'Proxy voting is judged on a cost-benefit basis. Skipping a routine vote on a tiny holding under a disclosed policy is consistent with the Standards.' },
      { stem: 'Varga’s personal purchase of Delmar Foods most likely violates the standard on:', options: [
        { text: 'Priority of transactions', correct: true },
        { text: 'Material non-public information', tag: 'formula', why: 'Her knowledge of the firm’s own pending order is covered by priority of transactions.' },
        { text: 'None, because she bought rather than sold', tag: 'sign', why: 'Buying ahead of a client buy order can benefit her at clients’ expense just as selling ahead of a sell order would.' }],
        explain: 'Clients’ transactions must come before personal ones. Buying ahead of a client block purchase is front-running.' },
      { stem: 'The brochure’s 14.2% figure most likely violates the standard on:', options: [
        { text: 'Performance presentation, because closed accounts were left out', correct: true },
        { text: 'Communication with clients, because past returns are not facts', tag: 'formula', why: 'Past returns are facts. The problem is that the record is incomplete.' },
        { text: 'Nothing, because the accounts no longer exist', tag: 'misread', why: 'Dropping accounts that left after poor results inflates the record (survivorship bias).' }],
        explain: 'Performance must be fair, accurate and complete. Excluding terminated accounts with poor results overstates the strategy’s record.' }
    ] });
  QB.addSet({ id: 'hs-eth2-c', level: 2, subject: 'ethics', topic: 'l2-ethics-vignettes', difficulty: 3, title: 'Kofi Mensah, Northwind Advisers',
    vignette: [
      'Kofi Mensah, CFA, is a senior adviser at Northwind Advisers. He plans to leave in three months to start his own firm. While still at Northwind, he registers the new company, rents an office in his own time, and tells no clients of his plans. On his last day he does not take any files, but he later contacts several former clients whose names he remembers, using public phone listings.',
      'Before leaving, Mensah was asked to become head of compliance for Northwind’s trading desk. He found the desk had no procedures for monitoring staff trades, so he accepted the role and planned to write procedures later.',
      'One of Mensah’s clients, a family office, offered him a personal gift of a holiday villa stay each year that its portfolio beat its benchmark. Mensah told Northwind in an email and received written approval before accepting.',
      'Northwind’s record-keeping policy is to keep records supporting investment recommendations for three years; local law sets no rule.'
    ],
    questions: [
      { stem: 'With regard to his departure, Mensah has most likely:', options: [
        { text: 'Not violated his duty of loyalty to Northwind', correct: true },
        { text: 'Violated it by registering a competing company while still employed', tag: 'formula', why: 'Preparations to compete are allowed if they do not breach the employer’s interests.' },
        { text: 'Violated it by contacting former clients from memory after leaving', tag: 'misread', why: 'Using public sources and memory after leaving is allowed, absent a non-compete agreement.' }],
        explain: 'Employees may prepare to compete and, once gone, contact former clients using memory and public information, as long as they take no records and solicit no one while employed.' },
      { stem: 'By accepting the compliance role, Mensah has most likely:', options: [
        { text: 'Violated the standard on responsibilities of supervisors', correct: true },
        { text: 'Met his duty, since he planned to write procedures later', tag: 'misread', why: 'Supervisors must have adequate procedures before accepting responsibility, not later.' },
        { text: 'Not violated anything, because no violation has occurred yet', tag: 'formula', why: 'The duty is to make reasonable efforts to prevent violations, which needs an adequate system now.' }],
        explain: 'Without an adequate compliance system, a supervisor should decline in writing to accept supervisory responsibility until reasonable procedures are adopted.' },
      { stem: 'Regarding the villa stays, Mensah has most likely:', options: [
        { text: 'Acted consistently with the Standards', correct: true },
        { text: 'Violated the standard on additional compensation, because gifts tied to results are never allowed', tag: 'formula', why: 'Such arrangements are allowed with written consent from the employer.' },
        { text: 'Violated it, because he needed the consent of all Northwind’s clients', tag: 'misread', why: 'Consent is needed from the employer, which he obtained in writing.' }],
        explain: 'Performance-linked gifts from a client need written consent from the employer after full disclosure, which Mensah obtained.' },
      { stem: 'Northwind’s record-keeping policy is most likely:', options: [
        { text: 'Shorter than CFA Institute recommends', correct: true },
        { text: 'Consistent with CFA Institute guidance', tag: 'input', why: 'CFA Institute recommends at least seven years when no law applies.' },
        { text: 'Irrelevant, because only local law sets record rules', tag: 'formula', why: 'The Standards require adequate records and CFA Institute gives a minimum period when law is silent.' }],
        explain: 'Absent regulatory guidance, CFA Institute recommends keeping records for at least seven years.' }
    ] });

  /* ---------- Level III item sets ---------- */
  QB.addSet({ id: 'hs-eth3-a', level: 3, subject: 'ethics', topic: 'l3-ethics-gips', difficulty: 3, title: 'Harrow Capital and the GIPS standards',
    vignette: [
      'Harrow Capital manages equity and bond strategies for institutions. Its chief executive, Ines Duarte, CFA, wants Harrow to claim compliance with the GIPS standards in its next marketing campaign. Harrow’s equity composites already meet the standards; its bond composites will not be ready for another year.',
      'Duarte proposes three steps. First, the brochure would state: “Harrow’s equity strategies comply with the GIPS standards.” Second, the Global Equity composite would leave out two accounts with tight client restrictions on what can be held, because the restrictions stop the manager from following the strategy. Third, the composite would also leave out an account that closed last year after poor results.',
      'Harrow also plans to show a one-year track record for a new strategy, alongside a five-year back-tested record labelled “simulated, not actual performance”. Harrow has not hired a verifier.'
    ],
    questions: [
      { stem: 'The proposed brochure statement is most likely:', options: [
        { text: 'Not allowed, because GIPS compliance must be claimed firm-wide', correct: true },
        { text: 'Allowed, because the equity composites comply', tag: 'formula', why: 'Firms cannot claim partial compliance for some strategies.' },
        { text: 'Allowed only after a verifier checks the equity composites', tag: 'misread', why: 'Verification does not fix a partial claim, and it is optional.' }],
        explain: 'Compliance applies to the whole firm. Harrow cannot claim compliance until all composites meet the requirements.' },
      { stem: 'Leaving out the two restricted accounts is most likely:', options: [
        { text: 'Acceptable, if they are non-discretionary for this strategy and the firm’s policy says so', correct: true },
        { text: 'Not acceptable, because all fee-paying accounts must be included', tag: 'formula', why: 'Composites include discretionary accounts. Restrictions that stop the strategy being followed can make an account non-discretionary.' },
        { text: 'Acceptable only if the clients agree in writing', tag: 'misread', why: 'The test is the firm’s documented definition of discretion, not client approval.' }],
        explain: 'Composites include all actual, fee-paying, discretionary portfolios. A portfolio whose restrictions prevent the strategy from being implemented may be treated as non-discretionary under a documented policy.' },
      { stem: 'Leaving out the account that closed after poor results is most likely:', options: [
        { text: 'Not acceptable, because its history must stay in the composite up to the date it left', correct: true },
        { text: 'Acceptable, because the account is no longer managed', tag: 'misread', why: 'Terminated portfolios must remain in the composite’s past performance to avoid survivorship bias.' },
        { text: 'Acceptable if the brochure notes that an account closed', tag: 'formula', why: 'Disclosure does not replace including the account’s history.' }],
        explain: 'A terminated portfolio’s results stay in the composite’s history through the last full period it was managed. Dropping it would inflate the record.' },
      { stem: 'Presenting the back-tested record alongside the new strategy’s actual record is most likely:', options: [
        { text: 'Allowed if clearly labelled and not linked to actual performance', correct: true },
        { text: 'Allowed, and the two can be combined into a six-year record', tag: 'formula', why: 'Simulated and actual results must never be linked into one track record.' },
        { text: 'Never allowed under the Standards', tag: 'misread', why: 'Simulated results may be shown if they are clearly identified as such.' }],
        explain: 'Hypothetical results may be shown as supplemental information if clearly labelled, but cannot be linked to actual performance.' }
    ] });
  QB.addSet({ id: 'hs-eth3-b', level: 3, subject: 'ethics', topic: 'l3-ethics-gips', difficulty: 3, title: 'Mira Kapoor, private wealth adviser',
    vignette: [
      'Mira Kapoor, CFA, advises families at Banyan Wealth. Her client Arvind Sen, 64, has an investment policy statement that calls for a moderate-risk balanced portfolio. Sen calls and asks Kapoor to put 40% of his portfolio into a single early-stage technology fund that a friend recommended.',
      'Kapoor also manages a portfolio for her brother, who pays Banyan’s standard fee. When Banyan receives a small allocation of a popular bond issue, Kapoor gives it pro rata to all eligible accounts, including her brother’s.',
      'A pension fund client asks Kapoor to vote its proxies. Banyan’s policy lets the client direct votes; the client tells Kapoor to vote with management on all resolutions, which Kapoor believes is not in the members’ best interests on one resolution.',
      'Kapoor learns that Banyan’s chief investment officer told a journalist that Banyan’s performance “has never had a losing year”, which Kapoor knows is untrue.'
    ],
    questions: [
      { stem: 'The most appropriate response to Sen’s request is for Kapoor to:', options: [
        { text: 'Discuss the request, and not proceed unless Sen updates his investment policy statement', correct: true },
        { text: 'Make the trade, because the client asked for it', tag: 'formula', why: 'An unsolicited trade that would materially change the portfolio’s risk requires reviewing the policy statement first.' },
        { text: 'Refuse and end the client relationship', tag: 'misread', why: 'She should first explain the issue. The client may update his policy statement or choose not to proceed.' }],
        explain: 'Under the suitability standard, an unsolicited trade that would materially alter the portfolio requires discussion and, if the client insists, an updated policy statement or a separate understanding.' },
      { stem: 'Including her brother’s account in the bond allocation is most likely:', options: [
        { text: 'Consistent with the Standards', correct: true },
        { text: 'A breach of priority of transactions, because he is family', tag: 'formula', why: 'A fee-paying family client is treated like any other client.' },
        { text: 'A breach of fair dealing unless his account is excluded', tag: 'misread', why: 'Excluding him would disadvantage a client. Pro rata treatment is fair.' }],
        explain: 'Family accounts that are fee-paying clients should be treated like other clients: neither favoured nor disadvantaged.' },
      { stem: 'On the proxy vote she disagrees with, Kapoor should most likely:', options: [
        { text: 'Follow the client’s written direction', correct: true },
        { text: 'Vote against management, in the members’ best interests', tag: 'formula', why: 'When a client retains or directs voting authority, the manager follows the client’s direction.' },
        { text: 'Abstain, to avoid any conflict', tag: 'misread', why: 'Abstaining ignores the client’s explicit instruction.' }],
        explain: 'Where the client has directed how proxies should be voted, the manager follows that direction. She may share her view with the client.' },
      { stem: 'Regarding the chief investment officer’s comment, Kapoor’s most appropriate action is to:', options: [
        { text: 'Raise it with Banyan’s compliance department and ask that it be corrected', correct: true },
        { text: 'Nothing, because she did not make the statement', tag: 'formula', why: 'Members should not knowingly participate in misrepresentation and should act to correct it within the firm.' },
        { text: 'Contact the journalist directly to correct the record', tag: 'misread', why: 'The first step is to go through the firm’s compliance process.' }],
        explain: 'Knowing of a misrepresentation, a member should report it internally, usually to compliance, and dissociate if it is not corrected.' }
    ] });
})();
