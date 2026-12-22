/* More hand-written ethics, all original, so ethics carries its 10 to 15% exam weight in quizzes and mocks.
   Level I: 50 standalone questions. Level II: 6 item sets. Level III: 4 item sets.
   Wrong options: 'misread' = misread the facts, 'formula' = applied the wrong standard or rule. */
(function () {
  'use strict';
  const QB = window.QB;
  const L1 = (n, stem, right, w1, w2, explain, diff) => QB.addQuestion({
    id: 'h-eth1-' + n, level: 1, subject: 'ethics', topic: 'l1-ethics', difficulty: diff || 2, stem,
    options: [{ text: right, correct: true }, { text: w1[0], tag: w1[1], why: w1[2] }, { text: w2[0], tag: w2[1], why: w2[2] }], explain });
  const SET = (id, level, title, vignette, qs) => QB.addSet({ id, level, subject: 'ethics', topic: level === 2 ? 'l2-ethics-vignettes' : 'l3-ethics-gips', difficulty: 3, title, vignette,
    questions: qs.map(q => ({ stem: q[0], options: [{ text: q[1], correct: true }, { text: q[2][0], tag: q[2][1], why: q[2][2] }, { text: q[3][0], tag: q[3][1], why: q[3][2] }], explain: q[4] })) });

  /* ---------- Level I ---------- */
  L1('29', 'Tanvir Alam, CFA, an independent research firm owner, is asked by a listed company to write research on it in return for a fee. The arrangement most consistent with the Standards is:',
    'A flat fee agreed in advance, not tied to the report’s conclusions, and disclosed in the report',
    ['A fee that rises if Tanvir rates the stock a buy', 'formula', 'Pay that depends on the conclusion impairs independence and objectivity.'],
    ['A flat fee with no disclosure, since the fee does not depend on the rating', 'misread', 'Even a flat fee from the subject company must be disclosed to readers.'],
    'Issuer-paid research is allowed if the fee is a flat amount agreed before the work, is not linked to the conclusions, and is disclosed.');
  L1('30', 'An investment banker at Corin Securities tells Maya Iyer, CFA, the firm’s analyst covering a banking client, that a downgrade “would cost us the next bond deal”. Maya’s analysis supports a downgrade. Maya should most appropriately:',
    'Downgrade the stock as her analysis supports and tell compliance about the pressure',
    ['Keep the buy rating and add a note that the firm has a banking relationship', 'formula', 'Disclosing the relationship does not fix a rating that does not reflect her view.'],
    ['Rate it a hold as a compromise between her view and the banker’s', 'misread', 'A rating must reflect her own independent analysis, not a compromise with pressure.'],
    'Members must keep independence and objectivity. Research should not be shaped by pressure from investment banking colleagues; compliance should know about the attempt.');
  L1('31', 'A broker gives Sven Holm, CFA, a buy-side portfolio manager, two tickets of modest value to a football match. Sven’s firm allows modest gifts if they are reported to compliance. Sven may most appropriately:',
    'Accept the tickets and report them as the firm’s policy requires',
    ['Refuse them, because the Standards bar all gifts from brokers', 'formula', 'Modest gifts and entertainment are allowed; the concern is gifts that could influence judgment.'],
    ['Accept them without reporting, because they are of modest value', 'misread', 'Firm policy requires reporting; disclosure to the employer is also good practice.'],
    'Modest gifts that are unlikely to affect independence may be accepted, with disclosure as the employer’s policy requires.');
  L1('32', 'A marketing brochure for a high-yield corporate bond fund states: “Earn a guaranteed 8% a year.” This statement most likely:',
    'Violates the standard on misrepresentation',
    ['Is acceptable if the fund earned 8% in each of the last five years', 'misread', 'Past returns do not make a risky fund’s return guaranteed.'],
    ['Is acceptable if the brochure is only sent to professional investors', 'formula', 'Misleading statements are misrepresentation whoever receives them.'],
    'Members must not guarantee returns on investments that are inherently risky. They may accurately describe instruments whose payments are truly guaranteed, such as an insured deposit.');
  L1('33', 'Jakub Nowak, CFA, lists “MBA, Vienna Business School” on his profile. He attended the program for a year but did not finish it. This most likely violates the standard on:',
    'Misrepresentation',
    ['Misconduct only', 'formula', 'Misstating qualifications is directly a misrepresentation about professional credentials.'],
    ['Nothing, because he did attend the school', 'misread', 'Claiming a degree he did not earn misstates his qualifications.'],
    'Members must not misrepresent their qualifications or credentials. Listing an unfinished degree as earned is misrepresentation.');
  L1('34', 'Which action by an analyst is most likely consistent with the standard on misrepresentation?',
    'Quoting a well-known economist’s published forecast, naming the economist',
    ['Using a former colleague’s valuation model in her own report without credit', 'formula', 'Using another person’s work without attribution is plagiarism.'],
    ['Describing a summary of the firm’s house view as her own original research', 'misread', 'Presenting others’ conclusions as her own is a misrepresentation of authorship.'],
    'Citing others’ work with attribution is fine. Presenting another person’s work or ideas as one’s own breaches the standard.');
  L1('35', 'A portfolio manager regularly drinks heavily at lunch and returns to make trading errors in client accounts. This most likely violates the standard on:',
    'Misconduct, because it reflects on his professional competence',
    ['Nothing, because what he does in his lunch break is personal', 'misread', 'Conduct that affects his competence at work falls under misconduct.'],
    ['Suitability only', 'formula', 'The trades may be unsuitable, but the behaviour itself is a misconduct issue.'],
    'Misconduct covers behaviour that reflects adversely on professional reputation, integrity or competence, such as impairment that affects client work.');
  L1('36', 'Lucía Romero, CFA, submits expense claims for client dinners that never took place. Lucía has most likely violated the standard on:',
    'Misconduct',
    ['Additional compensation arrangements', 'formula', 'False expense claims are dishonesty, which falls under misconduct.'],
    ['Nothing, if the amounts are small', 'misread', 'Dishonesty violates the standard whatever the amount.'],
    'Acts of dishonesty, fraud or deceit, such as falsifying expense claims, violate the standard on misconduct.');
  L1('37', 'A firm’s investment banking team often holds material non-public information about listed clients. The procedure most effective at keeping it from the firm’s traders and analysts is:',
    'An information barrier (firewall) between banking and research, with a watch list monitored by compliance',
    ['Asking bankers to promise not to discuss deals', 'formula', 'A promise is not a control. Firewalls and monitoring are the recommended procedures.'],
    ['Publishing the information to clients once a month', 'misread', 'Firms cannot disclose clients’ confidential deal information. The aim is to contain it.'],
    'Information barriers, watch lists and restricted lists are the recommended ways to stop material non-public information flowing within a firm.');
  L1('38', 'Through an expert network, Dmitri Volkov, CFA, pays a doctor who is running a drug trial for a listed company. The doctor reveals that early trial results are poor; the company has not published them. Dmitri should most appropriately:',
    'Not trade or advise on the information, because it is material and non-public',
    ['Trade, because he paid for the information legitimately', 'formula', 'Paying for it does not change its status. The doctor breached a duty by sharing it.'],
    ['Trade only for clients, not for himself', 'misread', 'Acting on it for any account violates the standard.'],
    'Expert networks are legitimate, but members must not act on material non-public information received through them.');
  L1('39', 'Kira Lang, a trader, is short shares of Mirabel Foods. She posts false claims online that the company’s food was recalled, hoping to push the price down. Kira has most likely violated the standard on:',
    'Market manipulation',
    ['Material non-public information', 'formula', 'She did not use inside information. Spreading false rumours to move a price is manipulation.'],
    ['Nothing, if the posts are anonymous', 'misread', 'Anonymity does not change the act.'],
    'Spreading false or misleading information to distort prices is information-based market manipulation.');
  L1('40', 'Which of the following is least likely to be market manipulation?',
    'Buying a stock on one exchange and selling it on another to profit from a price difference',
    ['Trading a thinly traded bond back and forth between two accounts to create the look of activity', 'formula', 'Trading to create a false impression of volume is transaction-based manipulation.'],
    ['Buying a large position just before the close to lift the stock’s month-end price', 'formula', 'Trading to mark the close distorts the price and is manipulation.'],
    'Legitimate trading strategies, including arbitrage that exploits genuine price differences, are not manipulation.');
  L1('41', 'Oskar Lind, CFA, manages the assets of a company’s defined benefit pension plan. The company’s chief financial officer asks him to buy the company’s own shares for the plan to support the share price. To whom does Oskar owe his duty of loyalty?',
    'The plan’s participants and beneficiaries',
    ['The company, because it appointed him', 'formula', 'For a pension plan, the client is the beneficiaries, not the sponsor’s management.'],
    ['The chief financial officer, as the plan’s contact', 'misread', 'The contact does not change who the plan serves.'],
    'A manager of a pension plan owes the duty of loyalty, prudence and care to the plan’s participants and beneficiaries.');
  L1('42', 'A client tells her manager to route all trades through a broker she likes, though its commissions are higher. The manager should most appropriately:',
    'Follow the client’s direction and tell her it may not give best execution',
    ['Refuse, because best execution always comes first', 'formula', 'Client-directed brokerage belongs to the client, who may choose a broker.'],
    ['Follow the direction without comment', 'misread', 'The manager should explain the possible cost to the client.'],
    'Brokerage is the client’s asset. A manager may follow client-directed brokerage but should disclose that it may limit the ability to get best execution.');
  L1('43', 'A manager places a block order to buy a stock for 12 client accounts, and only 60% of it is filled. The fair way to allocate the shares is:',
    'Pro rata to the original order sizes of the accounts in the block',
    ['First to the largest accounts, since they pay the most fees', 'formula', 'Allocating by fee size favours some clients over others.'],
    ['First to the accounts with the best performance this year', 'misread', 'Performance has nothing to do with fair allocation.'],
    'Partially filled orders should be allocated on a pre-set, fair basis, usually pro rata to the order sizes.');
  L1('44', 'Huda Saleh retired last month and inherited a large estate. Her adviser, Pedro Alves, CFA, had set her investment policy statement two years ago. Pedro should most appropriately:',
    'Update her investment policy statement before making changes to the portfolio',
    ['Keep the current allocation, because the statement was agreed with her', 'misread', 'Major life changes call for a review of the statement.'],
    ['Wait for the next scheduled three-yearly review', 'formula', 'Statements should be reviewed at least yearly and whenever circumstances change materially.'],
    'Suitability requires reviewing the investment policy statement at least annually and whenever the client’s circumstances change materially.');
  L1('45', 'The manager of a fund whose stated mandate is investment-grade bonds buys high-yield bonds to lift returns. This most likely violates the standard on:',
    'Suitability',
    ['Performance presentation', 'formula', 'The issue is investing outside the mandate, which is a suitability question.'],
    ['Nothing, if the high-yield bonds perform well', 'misread', 'Results do not make investments outside the mandate suitable.'],
    'When managing to a mandate, suitability means investing consistently with the fund’s stated objectives and constraints.');
  L1('46', 'Grace Mensah, CFA, joins a new firm and wants to show prospects the returns she earned at her previous employer. She may most appropriately:',
    'Show them, labelled clearly as earned at her previous firm, with the relevant details',
    ['Show them as the new firm’s track record', 'formula', 'Presenting another firm’s results as the new firm’s misrepresents the record.'],
    ['Not show them at all, because they belong to the old firm', 'misread', 'Past results may be shown if they are fairly presented and properly identified.'],
    'Performance must be fair, accurate and complete. Results from a prior firm can be shown if clearly identified as such.');
  L1('47', 'Which performance presentation is most consistent with the Standards?',
    'Returns shown before fees, clearly labelled as gross of fees',
    ['A three-year record that leaves out the worst year', 'formula', 'Leaving out periods makes the record incomplete.'],
    ['Simulated returns shown as the strategy’s actual history', 'misread', 'Simulated results must be identified as simulated.'],
    'Gross-of-fees returns are acceptable when clearly labelled. Omitting periods or passing off simulations as actual results is misleading.');
  L1('48', 'Anil Gupta, CFA, has strong evidence that a client is laundering money through her account. Local law requires reporting such activity. Disclosing the client’s information to the authorities is most likely:',
    'Allowed, because confidentiality does not cover illegal activity the law requires to be reported',
    ['A breach of the standard on confidentiality', 'formula', 'Confidentiality has exceptions for illegal activity and legal requirements.'],
    ['Allowed only with the client’s written consent', 'misread', 'Consent is not needed where the law requires disclosure.'],
    'Members must keep client information confidential unless it concerns illegal activity, disclosure is required by law, or the client permits it.');
  L1('49', 'A wealth manager tells a prospect: “I can show you what we did for one of my former clients, a surgeon in Leeds,” and describes that client’s holdings in detail. This most likely violates the standard on:',
    'Preservation of confidentiality',
    ['Nothing, because the client relationship has ended', 'misread', 'Confidentiality continues after a client leaves.'],
    ['Fair dealing', 'formula', 'Sharing a client’s details is a confidentiality issue.'],
    'The duty to keep client information confidential extends to former clients.');
  L1('50', 'Bilal Khan, CFA, plans to do weekend consulting for a small asset manager that competes with his employer. Under the Standards, Bilal must:',
    'Get his employer’s written consent before starting',
    ['Tell his employer only if he earns more than his salary from it', 'misread', 'Any independent practice that competes needs the employer’s consent.'],
    ['Do nothing, because the work is in his own time', 'formula', 'Competing work in personal time still affects the employer’s interests.'],
    'Members must not engage in independent practice that competes with their employer without the employer’s written consent.');
  L1('51', 'Rita Costa, CFA, finds that her firm hides fees from clients. After compliance ignores her, she reports the firm to the regulator. Under the duty of loyalty to her employer, Rita has most likely:',
    'Not violated the Standards',
    ['Violated her duty of loyalty by reporting her employer', 'formula', 'Loyalty does not require covering up harm to clients; whistleblowing to protect clients is allowed.'],
    ['Violated it unless she resigns first', 'misread', 'There is no requirement to resign before reporting.'],
    'The duty of loyalty to an employer does not extend to concealing illegal or harmful conduct. Whistleblowing to protect clients or market integrity is consistent with the Standards.');
  L1('52', 'When Jonas Weber, CFA, leaves his firm, he copies the spreadsheet models he built there onto a personal drive. This most likely violates the standard on:',
    'Loyalty to employer, because the models belong to the employer',
    ['Nothing, because he built the models himself', 'formula', 'Work created for the employer is the employer’s property.'],
    ['Record retention only', 'misread', 'The breach is taking the employer’s property.'],
    'Work product created for an employer belongs to the employer. Members may not take it without permission.');
  L1('53', 'Chiara Bianchi, CFA, head of equities, asks a deputy to review her team’s personal trades. Who is responsible for supervising the team’s compliance?',
    'Chiara, because delegating the task does not delegate the responsibility',
    ['The deputy alone, once the task is delegated', 'formula', 'Supervisors may delegate tasks but keep supervisory responsibility.'],
    ['The compliance department alone', 'misread', 'Compliance supports supervisors; it does not replace them.'],
    'Supervisors can delegate supervisory duties but remain responsible for the work of those they supervise.');
  L1('54', 'A supervisor learns that a trader may have been placing personal trades ahead of client orders. The most appropriate first response is to:',
    'Investigate promptly and limit the trader’s activities while the investigation runs',
    ['Accept the trader’s assurance that it will not happen again', 'formula', 'An assurance is not enough. The supervisor must investigate and protect clients.'],
    ['Wait until the annual compliance review', 'misread', 'Possible violations call for prompt action.'],
    'On learning of a possible violation, a supervisor should respond promptly, investigate, and increase supervision or limit the employee’s activities until it is resolved.');
  L1('55', 'Before using a broker’s research on a mining company in her recommendations, Nia Adeyemi, CFA, should most appropriately:',
    'Make reasonable efforts to check that the research is sound, such as reviewing its assumptions',
    ['Use it as it stands, because the broker is well known', 'formula', 'Reputation does not replace reasonable checks.'],
    ['Repeat all the broker’s analysis herself from scratch', 'misread', 'The Standards require reasonable diligence, not repeating every calculation.'],
    'Members may rely on third-party research if they make reasonable and diligent efforts to judge its soundness.');
  L1('56', 'A firm buys a quantitative stock-selection model from a vendor and puts it into use in client accounts without testing it or learning its assumptions. This most likely violates the standard on:',
    'Diligence and reasonable basis',
    ['Market manipulation', 'formula', 'The issue is lack of diligence, not distorting prices.'],
    ['Nothing, if the vendor guarantees the model', 'misread', 'A vendor’s assurance does not replace the firm’s own diligence.'],
    'Members using quantitative models should understand their assumptions and limits and test them before relying on them.');
  L1('57', 'A manager changes a fund’s strategy from value investing to short-term momentum trading without telling clients. This most likely violates the standard on:',
    'Communication with clients and prospective clients',
    ['Record retention', 'formula', 'The breach is failing to tell clients about a significant change in the process.'],
    ['Nothing, if returns improve', 'misread', 'Clients must be told of material changes whatever the results.'],
    'Members must promptly disclose significant changes in the investment process to clients.');
  L1('58', 'An adviser recommends that a client put 60% of savings into one emerging-market stock. The recommendation letter covers the stock’s upside in detail. The letter most needs to add:',
    'The main risks and limits of the recommendation, including concentration',
    ['The adviser’s personal opinion of emerging markets in general', 'misread', 'General views are optional; the key risks of this recommendation are required.'],
    ['A list of the adviser’s past recommendations', 'formula', 'The standard asks for the significant risks and limitations of this recommendation.'],
    'Communication with clients must include significant limitations and risks of the investment process and recommendations.');
  L1('59', 'Simone Dubois, CFA, leaves her firm. At her new firm she wants to keep using research on companies she followed before. She should most appropriately:',
    'Rebuild her research from public sources and the companies themselves, not from her old firm’s files',
    ['Take copies of her old firm’s files, since she wrote them', 'formula', 'Records created at a firm belong to that firm.'],
    ['Ask the old firm’s clients to send her copies', 'misread', 'Getting the files through clients is still taking the old firm’s records.'],
    'Records are the firm’s property. A member who changes jobs must recreate supporting records from sources available at the new firm.');
  L1('60', 'Arash Karimi, CFA, joins the board of a company that his firm’s analysts cover. The most appropriate action is to:',
    'Disclose the board seat to his employer and follow the firm’s policy on such conflicts',
    ['Keep it private, because board seats are personal', 'formula', 'Outside board seats can create conflicts that must be disclosed.'],
    ['Resign from his firm', 'misread', 'Disclosure and the firm’s controls address the conflict; resigning is not required.'],
    'Members must disclose matters that could impair independence or interfere with duties, including board positions with covered companies.');
  L1('61', 'Lila Novak, CFA, a financial adviser, earns a bonus for each client she moves into her firm’s own funds. Under the Standards, Lila must:',
    'Disclose the incentive to clients when recommending the funds',
    ['Stop recommending the firm’s funds', 'formula', 'Recommending in-house funds is allowed when suitable and the conflict is disclosed.'],
    ['Disclose it only if a client asks', 'misread', 'Conflicts must be disclosed without waiting to be asked.'],
    'Compensation arrangements that could affect recommendations are conflicts that must be disclosed to clients.');
  L1('62', 'Sienna Hart, CFA, a portfolio manager, buys shares in a popular IPO for her own account. Her clients, for whom the IPO is suitable, received less than they ordered. Sienna has most likely violated the standard on:',
    'Priority of transactions',
    ['Additional compensation arrangements', 'formula', 'The issue is putting her own allocation ahead of clients.'],
    ['Nothing, if she bought the shares through a different broker', 'misread', 'The source of the shares does not matter; clients come first.'],
    'Clients must get priority. Members should not take IPO shares for themselves while suitable clients are left short.');
  L1('63', 'Which firm procedure best supports the standard on priority of transactions?',
    'Requiring staff to get approval before personal trades, with blackout periods around client trades',
    ['Asking staff to report personal trades once a year', 'formula', 'Annual reporting alone comes too late to prevent front-running.'],
    ['Banning staff from owning any shares', 'misread', 'The Standards do not require a total ban; controls such as preclearance are recommended.'],
    'Recommended procedures include preclearance of personal trades, blackout periods and reporting of holdings and transactions.');
  L1('64', 'Ruth Abara, CFA, plans to accept a fee from an insurance broker for referring clients. Under the standard on referral fees, she should disclose the arrangement to clients:',
    'Before they enter into a relationship with the broker',
    ['After the first year of the relationship', 'formula', 'Disclosure must come before the client acts, so it can inform the decision.'],
    ['Only if the fee is above a set amount', 'misread', 'Any referral compensation must be disclosed.'],
    'Referral arrangements must be disclosed to clients and employers before entering into the formal relationship.');
  L1('65', 'At the end of a CFA exam session, the proctor tells candidates to stop. Wen Li keeps writing for another 30 seconds to finish a calculation. Wen has most likely:',
    'Violated the standard on conduct as a participant in CFA Institute programs',
    ['Not violated the Standards, because 30 seconds gives no real advantage', 'misread', 'Breaking exam rules violates the standard whatever the advantage.'],
    ['Violated the standard on misconduct only', 'formula', 'Breaking exam rules falls under conduct in CFA Institute programs.'],
    'Candidates must follow exam rules. Continuing after being told to stop compromises the exam’s integrity.');
  L1('66', 'In a published article, Victor Dale, CFA, sharply criticises CFA Institute’s exam fees and policies. Victor has most likely:',
    'Not violated the Standards',
    ['Violated the standard on conduct in CFA Institute programs', 'formula', 'Members may express their opinions of CFA Institute and its policies.'],
    ['Violated the Standards unless he also suggests improvements', 'misread', 'There is no such requirement.'],
    'The standard on conduct in CFA Institute programs does not stop members from expressing opinions about CFA Institute, its programs or policies.');
  L1('67', 'Hamid Rahimi earned the CFA charter in 2019 but has not paid his annual dues for two years. Under the Standards, Hamid:',
    'May not use the CFA designation until he is reinstated',
    ['May keep using it, because the charter cannot be taken away', 'formula', 'The right to use the designation depends on keeping membership in good standing.'],
    ['May use it in writing but not in speech', 'misread', 'The rule applies to every use.'],
    'Members whose membership has lapsed, for example through unpaid dues, may not use the CFA designation until reinstated.');
  L1('68', 'Which statement about the CFA designation is most likely consistent with the Standards?',
    '“Jo Park, CFA, passed all three levels of the CFA Program on her first attempt.”',
    ['“As a CFA, Jo delivers better returns than other managers.”', 'formula', 'This uses CFA as a noun and implies superior performance.'],
    ['“Jo holds the CFA degree.”', 'formula', 'The CFA is a designation or charter, not a degree.'],
    'Factual statements, such as passing every level on the first attempt, are allowed. The designation must not imply superior ability and should be used as an adjective, not a noun.');
  L1('69', 'Which of the following is a component of the CFA Institute Code of Ethics? Members and candidates must:',
    'Place the integrity of the investment profession and the interests of clients above their own interests',
    ['Achieve returns above their benchmark', 'misread', 'The Code sets ethical duties, not performance targets.'],
    ['Report every client complaint to CFA Institute', 'formula', 'No such duty is in the Code.'],
    'The Code of Ethics requires members to act with integrity, place clients’ and the profession’s interests above their own, use reasonable care and independent judgment, and more.');
  L1('70', 'Under the GIPS standards, when a firm first claims compliance it must present performance for at least:',
    'Five years, or since inception if shorter, building up to ten years',
    ['One year', 'input', 'One year is too short; the minimum is five years or since inception.'],
    ['Ten years from the first claim', 'misread', 'Ten years is the record the firm builds up to, not the starting minimum.'],
    'A firm must initially present at least five years of compliant performance (or since inception if shorter), adding years until it shows at least ten.');
  L1('71', 'Which statement about verification under the GIPS standards is most accurate?',
    'Verification by an independent third party is recommended but optional',
    ['Firms must be verified before they can claim compliance', 'formula', 'A firm may claim compliance without verification.'],
    ['Verification makes a firm’s returns guaranteed accurate', 'misread', 'Verification tests policies and procedures across the firm; it is not a guarantee.'],
    'Firms are encouraged to be verified, but verification is not required to claim compliance with the GIPS standards.');
  L1('72', 'Which of the following can claim compliance with the GIPS standards?',
    'An investment management firm',
    ['A portfolio manager, for her own track record', 'formula', 'Only firms can claim compliance, not individuals.'],
    ['A software vendor whose system calculates returns', 'misread', 'Software cannot be “GIPS compliant”; only firms can claim compliance.'],
    'Only investment management firms may claim compliance with the GIPS standards.');
  L1('73', 'After an investigation, CFA Institute’s Professional Conduct Program finds that a charterholder breached the Standards. A possible sanction is:',
    'Suspension or revocation of membership and the right to use the designation',
    ['A fine paid to the clients who were harmed', 'formula', 'CFA Institute sanctions are disciplinary, such as censure, suspension or revocation.'],
    ['A prison sentence', 'misread', 'Only courts can impose criminal penalties.'],
    'Sanctions include private censure, public censure, suspension or revocation of membership and the right to use the designation, and for candidates, suspension from the program.');
  L1('74', 'Maria Santos, CFA, is told by a colleague that a client account was overcharged last quarter. The most appropriate action is to:',
    'Raise it with her supervisor or compliance so the client is repaid',
    ['Ignore it, because she did not cause the overcharge', 'formula', 'Members should not knowingly allow harm to clients to stand; they should raise it.'],
    ['Repay the client personally and say nothing', 'misread', 'The firm, through its processes, should correct the error and records.'],
    'The duty of loyalty, prudence and care to clients means acting to correct errors that harm them, through the firm’s proper channels.');
  L1('75', 'A research analyst wants to publish a buy rating based on a single conversation with a company’s chief executive and no other analysis. This most likely violates the standard on:',
    'Diligence and reasonable basis',
    ['Material non-public information', 'formula', 'Nothing here says the information was non-public; the issue is the lack of analysis.'],
    ['Fair dealing', 'formula', 'Fair dealing concerns how clients are treated against each other.'],
    'Recommendations need a reasonable and adequate basis, supported by appropriate research and investigation.');
  L1('76', 'An employer pays Eitan Cohen, CFA, a bonus linked to the trading volume he generates. To comply with the Standards, the firm and Eitan should most appropriately:',
    'Disclose the incentive to clients and make sure trades are made only in clients’ interests',
    ['Keep it confidential, because pay is a private matter', 'formula', 'Pay that could bias recommendations is a conflict to disclose.'],
    ['Trade more often to earn the bonus, as the firm intends', 'sign', 'Trading to earn fees at clients’ expense (churning) breaches the duty of loyalty.'],
    'Conflicts from compensation must be disclosed, and trading must serve clients’ interests, not generate fees.');
  L1('77', 'Which of the following is most likely a violation of the standard on knowledge of the law?',
    'Knowingly helping a client hide income from tax authorities',
    ['Advising a client on legal ways to reduce taxes', 'misread', 'Lawful tax planning is part of an adviser’s job.'],
    ['Disagreeing in public with a new securities regulation', 'formula', 'Members may disagree with laws while still complying with them.'],
    'Members must not knowingly participate in or assist any violation of laws, rules or regulations.');
  L1('78', 'Under the GIPS standards, a composite’s definition is based on:',
    'The investment mandate, objective or strategy of the portfolios',
    ['The size of each client’s fee', 'formula', 'Composites group portfolios by strategy, not by fees.'],
    ['The returns the portfolios have earned', 'misread', 'Grouping by returns would allow cherry-picking.'],
    'Composites aggregate portfolios managed to a similar investment mandate, objective or strategy.');

  /* ---------- Level II item sets ---------- */
  SET('hs-eth2-d', 2, 'Ines Duarte, Cobalt Research', [
    'Ines Duarte, CFA, runs Cobalt Research, a small independent research firm. A listed lithium miner, Vantor Resources, asks Cobalt to write a research report on it. The company offers a fee of USD 40,000, plus USD 20,000 more “if the report helps our share price”. Duarte accepts the flat fee but turns down the extra payment, and the report states that Vantor paid for it.',
    'While researching the report, Duarte pays a geologist through an expert network for a briefing on lithium prices in general. On the call, the geologist mentions that he has just finished a confidential drilling review for Vantor that found much smaller deposits than the company has announced.',
    'Duarte’s partner, Leo Marsh, is short Vantor shares in his personal account. The day after Duarte tells him about the drilling review, Marsh posts on a forum that “Vantor’s CEO is under police investigation”, which he knows is untrue.',
    'Duarte later learns that her largest subscriber, a hedge fund, passed Cobalt’s draft report to a journalist before publication.'
  ], [
    ['Duarte’s fee arrangement with Vantor is most likely:', 'Consistent with the Standards',
      ['A violation, because research paid for by the subject company is never allowed', 'formula', 'Issuer-paid research is allowed with a flat fee, independence and disclosure.'],
      ['A violation, because she did not tell Vantor the rating in advance', 'misread', 'Telling the company the rating in advance would itself threaten independence.'],
      'She took a flat fee not tied to the outcome, refused the contingent payment and disclosed the arrangement.'],
    ['After the geologist’s comment, Duarte should most appropriately:', 'Not use the drilling information in her report or trading',
      ['Use it, because she paid for the expert network call', 'formula', 'Paying for a call does not make confidential information usable.'],
      ['Use it, but name the geologist as the source', 'misread', 'Attribution does not cure the use of material non-public information.'],
      'The drilling result is material and non-public, and was shared in breach of a duty to Vantor. She must not act on it.'],
    ['By telling Marsh about the drilling review, Duarte most likely:', 'Violated the standard on material non-public information',
      ['Violated nothing, because she did not trade herself', 'formula', 'Causing others to act on material non-public information also breaches the standard.'],
      ['Violated only the standard on confidentiality', 'misread', 'Passing on inside information is a breach of the standard on material non-public information.'],
      'Members must not act or cause others to act on material non-public information.'],
    ['Marsh’s forum post most likely violates the standard on:', 'Market manipulation',
      ['Misrepresentation only', 'formula', 'Spreading false rumours to move a price is market manipulation.'],
      ['Nothing, because he is not a CFA charterholder and Cobalt is a small firm', 'misread', 'The question is what standard the conduct breaches; spreading false information to distort a price is manipulation.'],
      'Disseminating false information to distort a security’s price is information-based market manipulation.']
  ]);
  SET('hs-eth2-e', 2, 'Arjun Patel, Seabrook Asset Management', [
    'Arjun Patel, CFA, manages balanced portfolios for 30 private clients at Seabrook Asset Management. On Monday he places a block order to buy 100,000 shares of Tellis Energy for 10 of those clients; only 55,000 shares are filled. He gives all the shares to the four accounts that pay Seabrook the highest fees.',
    'One client, Dr Leena Shah, asks Patel to send all her trades through her brother-in-law’s brokerage, which charges higher commissions. Patel agrees and explains to her in writing that she may pay more and may not always get the best price.',
    'Another client, Moritz Bauer, sold his business last month for a large sum and retired. Patel had last reviewed Bauer’s investment policy statement three years ago and decides to leave it as it is until the next scheduled review.',
    'In June, Seabrook replaces its in-house stock selection with a quantitative model. Patel does not mention the change in the quarterly letter, reasoning that clients care only about results.'
  ], [
    ['Patel’s allocation of the Tellis Energy shares most likely:', 'Violates the standard on fair dealing',
      ['Is acceptable, because higher-fee clients get more service', 'formula', 'Allocation of trades must be fair; partial fills go pro rata or by another fair, pre-set method.'],
      ['Violates the standard on suitability only', 'misread', 'The shares suit all 10 clients; the issue is the unfair allocation.'],
      'A partially filled block order should be allocated fairly, usually pro rata to the order sizes, not by fees.'],
    ['Patel’s handling of Dr Shah’s request is most likely:', 'Consistent with the Standards',
      ['A violation, because he must always seek best execution', 'formula', 'Client-directed brokerage is the client’s choice; he explained the cost.'],
      ['A violation, because he should have refused a related-party broker', 'misread', 'The broker is related to the client, not to Patel, and the client chose it.'],
      'Brokerage belongs to the client. Following a client’s direction is allowed when the manager discloses that best execution may be affected.'],
    ['Regarding Bauer’s investment policy statement, Patel has most likely:', 'Violated the standard on suitability',
      ['Met the standard, because a review is scheduled', 'formula', 'A material change in circumstances calls for a review now.'],
      ['Met the standard, because Bauer did not ask for a change', 'misread', 'The adviser should update the statement after material changes, whether asked or not.'],
      'Statements should be reviewed at least annually and whenever circumstances change materially, such as selling a business and retiring.'],
    ['Not telling clients about the switch to a quantitative model most likely violates the standard on:', 'Communication with clients and prospective clients',
      ['Diligence and reasonable basis', 'formula', 'The breach here is failing to disclose a significant change in the process.'],
      ['Record retention', 'formula', 'Record keeping is not the issue.'],
      'Significant changes in the investment process must be disclosed to clients promptly.']
  ]);
  SET('hs-eth2-f', 2, 'Sara Lindqvist, Nordvik Capital', [
    'Sara Lindqvist, CFA, became head of equity trading at Nordvik Capital in January. She asks her deputy to check the team’s personal trades each week and stops reviewing them herself.',
    'In March, compliance tells Lindqvist that a trader, Hugo Berg, bought shares for himself minutes before large client orders in the same stocks on three occasions. Berg says it was a coincidence. Lindqvist accepts his explanation and closes the matter.',
    'Nordvik buys a currency-forecasting model from a vendor. The model was built on ten years of data from calm markets. Lindqvist’s team starts using it for client hedging immediately, without testing how it performs in volatile periods.',
    'In May, Berg resigns. On his last day he emails himself a file of client order histories, saying he wants to “keep a record of my work”.'
  ], [
    ['After delegating the review of personal trades, Lindqvist:', 'Remains responsible for supervising the team’s compliance',
      ['Is no longer responsible, because the deputy now owns the task', 'formula', 'Supervisors can delegate tasks but not their responsibility.'],
      ['Is responsible only for trades over a set size', 'misread', 'There is no size limit on supervisory responsibility.'],
      'Delegating supervisory duties does not relieve the supervisor of responsibility.'],
    ['Lindqvist’s response to compliance’s report about Berg most likely:', 'Violates the standard on responsibilities of supervisors',
      ['Meets her duty, because Berg denied it', 'formula', 'A denial is not an investigation. The pattern needed prompt investigation and limits on Berg’s activities.'],
      ['Meets her duty, because compliance, not she, found the trades', 'misread', 'Supervisors must act on reports of possible violations, whoever finds them.'],
      'A supervisor who learns of possible violations must investigate promptly and take steps, such as limiting the employee’s activities, to prevent further breaches.'],
    ['Using the vendor model without testing it most likely violates the standard on:', 'Diligence and reasonable basis',
      ['Suitability', 'formula', 'The core issue is relying on a model without understanding or testing it.'],
      ['Nothing, because the vendor built the model', 'misread', 'Members must understand and test third-party models they use.'],
      'Members must understand the assumptions and limitations of quantitative models and test them, including in stressed conditions, before relying on them.'],
    ['Berg’s emailing of client order histories most likely violates:', 'His duty of loyalty to Nordvik and the confidentiality of client information',
      ['Nothing, because the records describe his own work', 'formula', 'Records belong to the employer, and client data is confidential.'],
      ['Only the standard on record retention', 'misread', 'Taking client data also breaches confidentiality and loyalty to the employer.'],
      'Records and client information belong to the firm. Taking them breaches duties to the employer and to clients.']
  ]);
  SET('hs-eth2-g', 2, 'Wei Zhang, Harbour Point Bank', [
    'Wei Zhang is a junior analyst at Harbour Point Bank. He passed Level I of the CFA Program in August and is registered for Level II. His LinkedIn headline reads “Wei Zhang, CFA Level II”.',
    'After sitting Level I, Zhang wrote a blog post: “The exam was long and tiring. I wish I had done more practice on time management.” A week later he added: “Expect a few questions on the indirect cash flow method, one built around a gain on sale.”',
    'Zhang’s manager, Olivia Grant, CFA, sends prospects a brochure saying: “Our team includes CFAs, so our returns beat the market.” Grant passed all three levels on her first attempt and mentions this on her own profile.',
    'Grant’s membership lapsed last year because she forgot to pay her dues; she still signs emails “Olivia Grant, CFA”.'
  ], [
    ['Zhang’s LinkedIn headline is most likely:', 'Not allowed, because it implies a partial designation',
      ['Allowed, because he is a Level II candidate', 'misread', 'He may say he is a Level II candidate, but “CFA Level II” suggests a credential that does not exist.'],
      ['Allowed if he removes it after the exam', 'formula', 'Timing does not fix the improper reference.'],
      'There is no partial CFA designation. Candidates may describe their status, such as “Level II candidate in the CFA Program”.'],
    ['Which of Zhang’s blog statements violates the Standards?', 'Only the second, about the cash flow questions',
      ['Both, because candidates may not discuss the exam at all', 'formula', 'General comments about the exam experience are allowed.'],
      ['Neither, because he quoted no question word for word', 'misread', 'Revealing specific topics or question details breaks exam confidentiality.'],
      'Candidates may share general impressions but must not disclose specific topics, questions or formulas tested.'],
    ['The brochure statement most likely:', 'Violates the standard on reference to the CFA designation',
      ['Is allowed, because the team does include charterholders', 'misread', 'Including charterholders is fine; claiming that it causes better returns is not.'],
      ['Is allowed if the past returns were above the market', 'formula', 'The designation must not be used to imply superior performance.'],
      'Members may not imply that holding the designation leads to superior performance, and “CFA” should be used as an adjective, not a noun.'],
    ['Regarding Grant’s use of the designation, which statement is most accurate?', 'She may not use “CFA” until her membership is reinstated, but may state that she passed all three levels on her first attempt',
      ['She may keep using “CFA”, because the charter was earned', 'formula', 'Using the designation requires active membership in good standing.'],
      ['She may not mention passing on her first attempt', 'misread', 'A factual statement about her exam record is allowed.'],
      'Lapsed members may not use the designation until reinstated. Factual statements about exam results are permitted.']
  ]);
  SET('hs-eth2-h', 2, 'Kavita Rao, Meridian Wealth Partners', [
    'Kavita Rao, CFA, is an adviser at Meridian Wealth Partners. A tax firm pays Meridian a fee for every client it refers. Meridian tells clients about the arrangement in a letter sent six months after each referral.',
    'Rao is invited to join the board of Ashwin Textiles, a listed company held in several of her clients’ portfolios. She accepts and tells no one at Meridian, reasoning that board work happens in her own time.',
    'Meridian pays advisers a quarterly bonus based on how much client money they place in Meridian’s own funds. Rao’s clients are told only that Meridian “may recommend products from its own range”.',
    'When a popular technology company lists, Meridian receives a small allocation. Rao’s clients, for whom it is suitable, are given a smaller allocation than they requested; Rao takes 500 shares for her own account.'
  ], [
    ['Meridian’s disclosure of the tax firm referral fee is most likely:', 'Inadequate, because it should come before the client is referred',
      ['Adequate, because clients are told in writing', 'misread', 'Written disclosure after the fact does not let clients judge the referral in time.'],
      ['Not needed, because the fee is paid to the firm, not to Rao', 'formula', 'Referral compensation to the firm must also be disclosed.'],
      'Referral arrangements must be disclosed before the client enters into the relationship, so the client can assess any bias.'],
    ['By joining the Ashwin Textiles board without telling Meridian, Rao most likely:', 'Violated the standard on disclosure of conflicts',
      ['Did not violate the Standards, because it is outside work hours', 'formula', 'Board seats in companies clients hold are conflicts that must be disclosed.'],
      ['Violated only the standard on loyalty to employer', 'misread', 'The core issue is the undisclosed conflict of interest.'],
      'Board service at a company clients own can impair objectivity and must be disclosed to the employer.'],
    ['Meridian’s disclosure of the in-house fund bonus is most likely:', 'Inadequate, because it does not reveal the adviser’s financial incentive',
      ['Adequate, because clients are told in-house funds may be recommended', 'misread', 'Saying products may be recommended does not reveal that advisers are paid more to recommend them.'],
      ['Not needed if the funds perform well', 'formula', 'Disclosure of conflicts does not depend on performance.'],
      'Conflicts arising from compensation must be disclosed fully and fairly, so clients understand the incentive.'],
    ['Rao’s purchase of the 500 shares most likely violates the standard on:', 'Priority of transactions',
      ['Fair dealing only', 'formula', 'Taking shares for herself while clients are short is first a priority of transactions breach.'],
      ['Nothing, if she paid the offering price', 'misread', 'Price paid does not matter; clients must be served first.'],
      'Clients’ transactions take priority over personal ones. Members should not take scarce IPO shares while suitable clients are under-allocated.']
  ]);
  SET('hs-eth2-i', 2, 'Marco Rossi, Aldwych Arbitrage', [
    'Marco Rossi, CFA, trades for Aldwych Arbitrage, a hedge fund. He buys shares of a company listed in both London and Frankfurt whenever they are cheaper in one market than the other, and sells them in the other market.',
    'Near month-end, Rossi’s colleague Tara Quinn buys large amounts of a thinly traded bond the fund holds in the last minutes of trading, lifting the price used for the fund’s month-end valuation and the performance fee.',
    'Rossi learns that Quinn has done this several times. He tells the fund’s compliance officer, who does nothing. Rossi then reports the trades to the regulator.',
    'In his personal life, Rossi was fined for speeding twice last year.'
  ], [
    ['Rossi’s cross-market trading is most likely:', 'Consistent with the Standards',
      ['Market manipulation, because it moves prices in both markets', 'formula', 'Arbitrage that exploits genuine price differences is a legitimate strategy.'],
      ['A breach of fair dealing', 'misread', 'There is no unfair treatment of clients here.'],
      'Legitimate trading strategies such as arbitrage are not manipulation.'],
    ['Quinn’s month-end bond purchases most likely violate the standard on:', 'Market manipulation',
      ['Performance presentation only', 'formula', 'Distorting the price itself is manipulation; the inflated return follows from it.'],
      ['Nothing, because the fund already owned the bond', 'misread', 'Trading to mark the close distorts prices whatever the existing holding.'],
      'Trading to inflate a closing price used for valuation and fees (“marking the close”) is transaction-based manipulation.'],
    ['By reporting Quinn’s trades to the regulator, Rossi most likely:', 'Acted consistently with the Standards',
      ['Violated his duty of loyalty to his employer', 'formula', 'Loyalty does not require covering up market manipulation.'],
      ['Violated the Standards by not resigning first', 'misread', 'There is no requirement to resign before whistleblowing.'],
      'After raising it internally without result, reporting illegal conduct to a regulator protects market integrity and is consistent with the Standards.'],
    ['Rossi’s speeding fines most likely:', 'Do not violate the standard on misconduct',
      ['Violate the standard on misconduct, because any legal breach counts', 'formula', 'Minor offences unrelated to honesty or professional competence are not misconduct under the Standards.'],
      ['Must be reported to CFA Institute as misconduct', 'misread', 'Minor traffic fines do not reflect on professional integrity.'],
      'The misconduct standard covers dishonesty and acts that reflect on professional reputation, integrity or competence, not minor personal offences.']
  ]);

  /* ---------- Level III item sets ---------- */
  SET('hs-eth3-c', 3, 'Ostara Investment Partners and the GIPS standards', [
    'Ostara Investment Partners is a division of a large bank. It manages institutional equity and bond portfolios under its own name and is held out to clients as a distinct business. Ostara claimed compliance with the GIPS standards three years ago, presenting five years of performance at the time.',
    'Ostara’s new chief operating officer, Felix Brandt, CFA, proposes four changes. First, define “the firm” as the bank’s whole asset management arm, including a retail fund business that has never applied the GIPS standards, “to look bigger”. Second, present only the last five years of the Emerging Markets composite’s record, although it now has eight years. Third, stop paying for verification to cut costs. Fourth, present composite returns gross of fees only, without net-of-fee returns, in a presentation to prospective clients.',
    'Ostara’s marketing team also wants to show the record of its best Emerging Markets portfolio next to the composite.'
  ], [
    ['Redefining the firm to include the retail fund business is most likely:', 'Not acceptable, because the whole redefined firm would then have to comply',
      ['Acceptable, because a larger firm looks more credible', 'formula', 'Compliance is firm-wide; the retail business has never complied.'],
      ['Acceptable if the retail funds are left out of all composites', 'misread', 'A firm cannot exclude parts of itself from compliance.'],
      'The firm definition sets the boundary of compliance. A redefined firm must comply in full, which the retail business does not.'],
    ['Presenting only the last five years of an eight-year composite record is most likely:', 'Not acceptable, because the firm must show all years up to at least ten',
      ['Acceptable, because five years is the minimum', 'formula', 'Five years is the starting minimum; the record builds to ten years.'],
      ['Acceptable if the earlier years were weaker', 'misread', 'Dropping weaker years is cherry-picking.'],
      'After the initial period, firms must add each year until at least ten years are presented.'],
    ['Stopping verification would most likely:', 'Be allowed, because verification is optional',
      ['End the firm’s right to claim compliance', 'formula', 'Compliance does not depend on verification.'],
      ['Require the firm to restate its past returns', 'misread', 'Verification status does not require restating returns.'],
      'Verification is recommended but not required to claim compliance.'],
    ['Showing the best Emerging Markets portfolio beside the composite is most likely:', 'Not acceptable if it is presented as representative of the strategy',
      ['Acceptable, because the composite is also shown', 'misread', 'Highlighting the best account alongside can still mislead.'],
      ['Required, to show what the strategy can achieve', 'formula', 'Nothing requires showing a single portfolio; doing so selectively is misleading.'],
      'Presenting a hand-picked portfolio as representative misleads prospects. Composites exist to stop cherry-picking.']
  ]);
  SET('hs-eth3-d', 3, 'Neha Bose, family wealth adviser', [
    'Neha Bose, CFA, advises the Chandra family at Lotus Private Wealth. The family’s three adult siblings each have a separate account with separate investment policy statements. Bose also manages her own mother’s account, which pays Lotus’s standard fees.',
    'When Lotus receives a limited allocation of a private credit fund suitable for all four accounts, Bose gives it to the eldest Chandra sibling, who “brings us the most business”, and none to her mother’s account, to avoid any appearance of favouritism.',
    'The youngest sibling, Ravi Chandra, 29, asks Bose to put 70% of his account into a single cryptocurrency fund. His policy statement sets a moderate risk tolerance; the trade would transform the portfolio’s risk.',
    'At a dinner, Ravi’s sister asks Bose how much Ravi has lost this year. Bose replies that she cannot discuss it.'
  ], [
    ['Bose’s allocation of the private credit fund most likely:', 'Violates fair dealing, both by favouring one sibling and by excluding her mother’s account',
      ['Is acceptable, because excluding her mother avoids a conflict', 'formula', 'Fee-paying family accounts should be treated like other clients, not disadvantaged.'],
      ['Is acceptable, because the eldest sibling brings the most business', 'formula', 'Allocating by business brought in favours some clients over others.'],
      'Scarce investments should be allocated fairly among all clients for whom they are suitable, including family accounts that pay normal fees.'],
    ['The most appropriate response to Ravi’s request is to:', 'Explain that it does not fit his policy statement, and proceed only if the statement is revised with him or he signs a separate acknowledgement',
      ['Make the trade, because it is his money', 'formula', 'An unsolicited trade that materially changes risk cannot simply be executed against the policy statement.'],
      ['Refuse and close his account', 'misread', 'The first step is to discuss it and update the statement if his circumstances or wishes have changed.'],
      'For unsolicited trades that materially change the portfolio, the adviser should discuss suitability and update the policy statement before acting.'],
    ['Bose’s reply to Ravi’s sister is most likely:', 'Consistent with the standard on preservation of confidentiality',
      ['A violation of loyalty to the family, because they are all clients', 'formula', 'Each sibling is a separate client with a separate account; information is not shared between them.'],
      ['A violation, because family members are entitled to know', 'misread', 'Being family does not give access to another client’s information.'],
      'Each client’s information must be kept confidential, including from other clients in the same family.'],
    ['Which practice would best help Bose comply with fair dealing in future allocations?', 'A written allocation policy, applied pro rata to all suitable accounts and disclosed to clients',
      ['Letting the eldest sibling choose first in exchange for higher fees, without disclosure', 'formula', 'Undisclosed preferential treatment breaches fair dealing.'],
      ['Excluding all family accounts from limited offerings', 'misread', 'Excluding fee-paying family clients disadvantages them.'],
      'Recommended procedures include written, pre-set allocation policies applied consistently and disclosed to clients.']
  ]);
  SET('hs-eth3-e', 3, 'Juniper Lane Capital: proxies, soft dollars and ESG claims', [
    'Juniper Lane Capital manages equity portfolios for endowments. Its chief investment officer, Amara Diallo, CFA, has a written proxy policy that says Juniper votes all proxies in clients’ best interests, using a cost-benefit test for minor holdings, and gives the policy to every client.',
    'Juniper uses client commissions to buy independent research used for all client accounts. This year it also uses them to pay for a conference trip for Diallo to a ski resort, where one half-day session covers investing.',
    'Juniper’s new marketing slide says: “Every company we own is fully sustainable.” Juniper screens out tobacco and weapons makers but does no other environmental or social analysis.',
    'One endowment client asks Juniper to vote all its proxies in favour of shareholder climate resolutions. Diallo agrees and applies the instruction to that client only.'
  ], [
    ['Juniper’s proxy voting policy is most likely:', 'Consistent with the Standards',
      ['A violation, because every proxy must be voted', 'formula', 'A cost-benefit approach for minor holdings is acceptable when disclosed.'],
      ['A violation, because clients must approve each vote', 'misread', 'A disclosed policy covers voting without approval of each vote.'],
      'Managers should vote proxies in clients’ best interests and disclose their policy; not voting can be reasonable where costs exceed benefits.'],
    ['Using client commissions for Diallo’s ski conference trip most likely:', 'Violates the duty of loyalty, prudence and care to clients',
      ['Is acceptable, because the conference includes investment content', 'misread', 'A half-day session does not make a resort trip a research expense that benefits clients.'],
      ['Is acceptable if disclosed in the annual report', 'formula', 'Disclosure does not permit using client brokerage for the manager’s own benefit.'],
      'Client brokerage must be used for the benefit of clients, such as research. Travel and leisure for the manager do not qualify.'],
    ['The marketing slide most likely violates the standard on:', 'Misrepresentation',
      ['Nothing, because screening out tobacco and weapons is a sustainability practice', 'misread', 'A narrow exclusion screen does not support a claim that every holding is fully sustainable.'],
      ['Performance presentation', 'formula', 'The slide makes a claim about the process, not about returns.'],
      'Members must not make misleading claims about investment processes, including overstated ESG or sustainability claims.'],
    ['Following the endowment’s climate voting instruction is most likely:', 'Consistent with the Standards',
      ['A violation, because votes must reflect Juniper’s own view', 'formula', 'A client may direct how its own proxies are voted.'],
      ['A violation of fair dealing, because other clients vote differently', 'misread', 'Following one client’s instruction does not disadvantage others.'],
      'Where a client directs proxy voting for its own account, the manager follows the direction.']
  ]);
  SET('hs-eth3-f', 3, 'Tomas Herrera leaves Calder Asset Management', [
    'Tomas Herrera, CFA, ran Calder Asset Management’s Latin American bond strategy for seven years. He resigns to join Puma Ridge Capital as head of fixed income.',
    'During his last month at Calder, Herrera calls five of the strategy’s largest clients to say that he is leaving and “would love to keep working with you at Puma Ridge”. He also emails himself the strategy’s monthly return history and the Excel models he built at Calder.',
    'At Puma Ridge, Herrera wants to show prospects the strategy’s seven-year record. Puma Ridge claims compliance with the GIPS standards.',
    'Six months later, a former Calder client contacts Herrera on its own initiative and moves its account to Puma Ridge.'
  ], [
    ['Herrera’s calls to Calder clients before leaving most likely:', 'Violate his duty of loyalty to Calder',
      ['Are acceptable, because he only told them he was leaving', 'misread', 'He went further and asked them to follow him, which is solicitation.'],
      ['Are acceptable, because the clients have long relationships with him', 'formula', 'Clients belong to the employer while he is employed there.'],
      'Employees may not solicit their employer’s clients for a new business while still employed.'],
    ['Emailing himself the return history and models most likely:', 'Violates his duty of loyalty, because they belong to Calder',
      ['Is acceptable, because he built the models and earned the returns', 'formula', 'Work product and records created at the firm belong to the firm.'],
      ['Is acceptable if he deletes them after a year', 'misread', 'Taking them without permission is the breach.'],
      'Records and work product created for an employer belong to the employer and may not be taken without permission.'],
    ['Under the GIPS standards, Puma Ridge may link the Calder record to its own performance only if:', 'Substantially all the decision makers moved, the decision process is the same, and Puma Ridge has the records to support the performance',
      ['Herrera personally ran the strategy at Calder', 'formula', 'One person moving is not enough; the portability conditions must all be met.'],
      ['Calder agrees in writing', 'misread', 'Consent from the old firm is not the test.'],
      'Past performance is portable under the GIPS standards only when the people and process are substantially the same and the records exist to support it.'],
    ['Taking on the former Calder client six months later is most likely:', 'Consistent with the Standards',
      ['A violation, because Herrera managed that client at Calder', 'formula', 'After leaving, absent a non-compete agreement, he may accept clients who come to him.'],
      ['A violation unless Calder is paid a referral fee', 'misread', 'No fee is required.'],
      'Once employment has ended, members may accept former clients who seek them out, subject to any non-compete agreement.']
  ]);
})();
