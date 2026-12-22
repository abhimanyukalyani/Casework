/* Level II Corporate Finance, Learning Module 2: Environmental, Social, and Governance (ESG) Considerations in Investment Analysis.
   Original teaching text written for this site. */
LESSON('r2-corp-02', {
  minutes: 95,
  why: 'Two companies can report the same profit and deserve very different prices, because one is run for all its owners and the other is run for a few, or because one faces a cost that has not reached the accounts yet. This chapter teaches you to see those differences. You learn how ownership shapes governance, how to judge a board, how to find the environmental and social factors that matter for one particular company, and how to turn them into changed forecasts, discount rates, credit spreads and scenarios.',
  before: ['r1-corp-02', 'r1-corp-03', 'r1-fi-16'],
  outcomes: [
    'Describe how ownership structures differ around the world and how those differences may shape corporate governance policies and practices',
    'Evaluate how effective a company’s corporate governance policies and practices are',
    'Describe how ESG-related risks and opportunities may be identified and evaluated',
    'Evaluate the ESG risks and opportunities of a particular company, including their effect on equity and credit analysis'
  ],
  sections: [
    { id: 'what-esg-analysis-is', h: 'What ESG analysis is for', los: [2], blocks: [
      { p: 'An analyst values a company by forecasting cash and judging risk. **ESG analysis** adds three groups of questions to that work. Environmental: how does the company depend on nature, and what does it do to it? Social: how does it treat staff, customers, suppliers and communities? Governance: who controls it, and do they act for all the owners?' },
      { p: 'The aim in this chapter is financial. We are not grading companies as good or bad. We are asking whether something that standard financial statements miss, or show late, could change future cash flows or the risk of getting them. That is **ESG integration**: building material ESG information into ordinary investment analysis.' },
      { eg: 'You are buying a used car. The price and mileage are the financial statements. The service history, the rust under the floor and whether the seller is honest are the ESG questions. None of them is on the price tag, and any one of them can cost you more than the discount you negotiated.' },
      { table: { caption: 'Integration is one of several ways to use ESG information', head: ['Approach', 'What the investor does'], rows: [
        ['ESG integration', 'Adjusts forecasts, ratios, multiples or required returns for material ESG factors'],
        ['Exclusion', 'Leaves out certain companies or sectors, whatever their price'],
        ['Best in class', 'Picks the strongest ESG performers within each industry'],
        ['Thematic', 'Invests in a theme such as clean water or efficient buildings'],
        ['Impact', 'Seeks a measurable social or environmental result alongside a return'],
        ['Engagement', 'Uses votes and dialogue as an owner to change what the company does']
      ] } },
      { p: 'Governance has the longest history in analysis, because its link to shareholder value is direct: a controlling owner who takes cash out of a company takes it from you. Environmental and social factors have become easier to handle as disclosure has improved, but they still need more judgement about size and timing.' },
      { p: 'The chapter runs in that order. First, ownership and what it does to governance. Second, how to evaluate governance at one company. Third, how to identify the environmental and social factors that matter. Last, how to put everything into equity and credit analysis with numbers. We follow two invented companies throughout: **Lumera Packaging**, for governance, and **Caldermoor Cement**, for valuation.' },
      { trap: 'ESG integration does not mean avoiding companies with weak ESG scores. A company with serious ESG risks can be a fair investment if the price already allows for them, and a company with excellent scores can be overpriced.' },
      { key: 'ESG integration asks one question: could this factor change the company’s cash flows or risk by enough to change what I would pay?' }
    ] },

    { id: 'ownership-and-votes', h: 'Dispersed and concentrated ownership', los: [0], blocks: [
      { p: 'A share usually bundles two rights. **Cash flow rights** are the claim on dividends and on what is left at the end. **Voting rights** are the say over who sits on the board and over major decisions. Governance problems start with two facts: how widely each right is spread, and whether the two are held in the same hands.' },
      { def: ['Dispersed ownership', 'Many shareholders, none of whom can control the company alone. It is most typical of large listed companies in the United States and the United Kingdom.'] },
      { def: ['Concentrated ownership', 'One shareholder, or a group acting together, can control the company. This is the controlling shareholder. It is the more common pattern across the world, including much of continental Europe, Asia and Latin America.'] },
      { h3: 'A different conflict for each pattern' },
      { p: 'With dispersed ownership, no single shareholder gains enough from watching managers to pay for the effort. A fund with 0.5% of the shares pays all the cost of a campaign and receives 0.5% of the benefit. So managers face weak supervision. The main conflict is between **managers and shareholders**, known as the principal-agent problem.' },
      { p: 'With concentrated ownership, the controller has every reason to watch managers, and the votes to replace them. That problem shrinks. A new one takes its place: the controller can use the company for private ends at the expense of everyone else. The main conflict is between **controlling and minority shareholders**, known as the principal-principal problem.' },
      { eg: 'In a block of 200 flats, nobody checks the caretaker, because each owner would do all the work for a small share of the gain. If one landlord owns 120 of the flats, the caretaker is watched closely, but the landlord may also decide that the shared repair fund should repaint only the landlord’s floors.' },
      { h3: 'Ownership and votes can be separated' },
      { p: 'Voting power does not have to match share ownership. Special share classes and layered holdings can give a small owner control. Limits on votes can leave a large owner with little say. Crossing the two rights gives four cases, and each one tells you where to look for trouble.' },
      { table: { caption: 'Who is strong and who is weak in each case', head: ['Ownership', 'Voting power', 'Result', 'Main conflict'], rows: [
        ['Dispersed', 'Dispersed', 'Weak shareholders, strong managers', 'Managers against shareholders'],
        ['Concentrated', 'Concentrated', 'Strong controller, weak minority', 'Controller against minority'],
        ['Dispersed', 'Concentrated', 'Strong controller, weak minority, through dual-class shares or pyramids', 'Controller against minority, often sharper'],
        ['Concentrated', 'Dispersed', 'Weak shareholders, strong managers, through legal or company limits on votes', 'Managers against shareholders']
      ] } },
      { p: 'The third row deserves the most attention. When votes are concentrated but ownership is not, the controller decides everything and bears only a small part of any loss. The fourth row is rarer. It comes from **voting caps**, rules that stop any holder from casting more than, say, 5% of the votes however many shares they own. Governments sometimes use such caps to keep foreign or private investors from controlling a strategic company.' },
      { tip: 'Read the table by the voting column alone. Concentrated votes: the minority is at risk from the controller. Dispersed votes: all shareholders are at risk from the managers. Ownership only tells you how badly aligned the person in charge is.' },
      { trap: 'Concentrated ownership does not remove conflicts of interest. It usually eases the conflict with managers and creates one between the controller and the minority. An answer that says it "solves the agency problem" is only half right.' },
      { key: 'Dispersed votes mean strong managers; concentrated votes mean a strong controller; the danger grows when control is large and the controller’s own stake in the cash flows is small.' }
    ] },

    { id: 'control-devices', h: 'Pyramids, cross-holdings and dual-class shares', los: [0], blocks: [
      { p: 'Three devices let someone control more than they own. An analyst should be able to spot each one in the notes to the accounts and work out how wide the gap is.' },
      { h3: 'Vertical ownership: the pyramid' },
      { p: 'In **vertical ownership**, also called a pyramid, a family or company holds a controlling stake in a holding company, which controls another company, which controls another. Control passes down intact as long as each link is a majority. Cash flow rights shrink at every link, because outsiders own part of every layer.' },
      { formula: 'Cash flow rights = w₁ × w₂ × ... × w_n', name: 'Cash flow rights at the bottom of a pyramid', vars: [['w₁', 'the controller’s stake in the top company'], ['w₂', 'the top company’s stake in the second company'], ['w_n', 'the stake held in the company at the bottom']], where: 'Voting control passes down the chain when each link holds enough votes to win, usually a majority.' },
      { worked: { title: 'Worked example: who really owns Lumera Packaging?', setup: 'The Valtieri family owns 60% of Valtieri Holding. The holding company owns 55% of Tarcento Industrial. Tarcento owns 52% of the listed company, Lumera Packaging. Every share carries one vote.',
        steps: [
          'Control: the family has a majority at every level, so it decides how all 52% of Lumera’s controlling votes are cast',
          'Cash flow rights, first two links: `0.60 × 0.55 = 0.33`',
          'Down to Lumera: `0.33 × 0.52 = 0.1716`, or **17.16%**',
          'Gap between control and cash flow rights: `52% − 17.16% = **34.84%**`'
        ],
        answer: 'The family decides everything at Lumera, but feels only about 17 cents of each dollar gained or lost there.' } },
      { fig: { type: 'flow', title: 'Control travels down the chain; the claim on cash leaks away', steps: [['Valtieri family', 'Controls everything below'], ['Valtieri Holding', 'Family stake 60%, cash flow rights 60%'], ['Tarcento Industrial', 'Stake 55%, family cash flow rights 33%'], ['Lumera Packaging', 'Stake 52%, family cash flow rights 17.16%']] } },
      { p: 'The gap creates a motive for **tunnelling**: moving value out of a company where the controller’s cash flow rights are low into one where they are high. It is rarely open theft. It looks like a purchase, a loan, a rental agreement or a management fee between two companies in the same group.' },
      { worked: { title: 'Worked example: why a 17% owner overpays on purpose', setup: 'Lumera buys a warehouse from a private company that the family owns 100%. The price is $100 million above fair value.',
        steps: [
          'The family’s private company gains $100 million, all of it the family’s',
          'The family’s share of Lumera’s loss, in $ million: `100 × 17.16% = 17.16`',
          'The family’s net gain, in $ million: `100 − 17.16 = **82.84**`',
          'Everyone else in the chain (outside shareholders of Lumera, Tarcento and Valtieri Holding) loses the same 82.84'
        ],
        answer: 'The deal destroys nothing in total. It moves $82.84 million from outsiders to the family. If the family owned 100% of Lumera directly, the net gain would be zero and there would be no reason to do it.' } },
      { h3: 'Horizontal ownership: cross-holdings' },
      { p: 'In **horizontal ownership**, companies with business links hold shares in one another. Suppliers, customers and lenders swap minority stakes to cement long relationships. The benefit is stability and trust. The cost is that each partner tends to vote with the others’ managers, so the friendly block protects weak management from outside pressure and from takeovers.' },
      { eg: 'A founder owns 15% of a company, and three business partners own 9% each. That is a friendly block of `15% + 3 × 9% = 42%`. If only 80% of shares are voted at the annual meeting, the block casts `42 ÷ 80 = 52.5%` of the votes. No one owns a majority, yet the founder cannot be beaten.' },
      { h3: 'Dual-class shares' },
      { p: 'With **dual-class shares**, one class carries more votes than the other. Usually founders or a family keep the high-vote class and the public buys the low-vote class. Supporters say this lets founders invest for the long term without fear of a takeover. Critics say it entrenches people who may stop being good at the job.' },
      { worked: { title: 'Worked example: control with 10% of the shares', setup: 'A technology company has 90 million Class A shares with one vote each, all held by the public, and 10 million Class B shares with ten votes each, all held by the founder. Both classes receive the same dividend.',
        steps: [
          'Founder’s cash flow rights: `10 ÷ (90 + 10) = 10%`',
          'Founder’s votes, in millions: `10 × 10 = 100`. Public votes, in millions: 90',
          'Founder’s voting rights: `100 ÷ (100 + 90) = **52.63%**`',
          'Votes per unit of ownership: `52.63 ÷ 10 = 5.26`'
        ],
        answer: 'The founder holds 10% of the economics and a majority of the votes. Public shareholders can vote on everything and change nothing.' } },
      { p: 'Look for a **sunset clause**, which turns high-vote shares into ordinary shares after a set number of years, or when the founder leaves or sells below a threshold. A dual-class structure that ends in seven years is a much smaller worry than one that lasts for ever. Some countries use other tools with similar effects, such as extra votes for shares held for a long time, or a **golden share** that gives a government a veto over certain decisions.' },
      { trap: 'Multiply stakes to get cash flow rights, but do not multiply to get control. A family with a majority at each layer controls the bottom company completely, even though `0.60 × 0.55 × 0.52` is far below 50%.' },
      { key: 'Pyramids, cross-holdings and dual-class shares all separate control from cash flow rights, and the wider the gap, the stronger the motive to take value from minority shareholders.' }
    ] },

    { id: 'influential-shareholders', h: 'Who the influential shareholders are', los: [0], blocks: [
      { p: 'Knowing that a holder is large is not enough. You need to know what they want, because each type of owner brings its own strengths and its own conflicts. Two companies with a 40% shareholder can have opposite governance risks if one holder is a pension fund and the other is a state ministry.' },
      { table: { caption: 'Influential shareholders: what they bring and what to watch', head: ['Type', 'What they can add', 'Typical conflict'], rows: [
        ['Families and founders', 'Long horizon, deep knowledge, close watch on managers', 'Jobs for relatives, poor succession, deals with family businesses'],
        ['Banks', 'Close monitoring, patient funding', 'As lender they want safety and loan business, not the best return on shares; the loan may be on soft or harsh terms'],
        ['Governments (state-owned enterprises)', 'Stability, easier access to capital', 'Policy goals such as employment, low prices or national projects come before profit'],
        ['Institutional investors', 'Professional analysis, votes, engagement', 'May hold too many companies to watch each, or have short horizons; index funds cannot sell'],
        ['Group companies', 'Shared know-how, reliable supply and demand', 'Deals inside the group at unfair prices, protection from takeover'],
        ['Private equity firms', 'Strong oversight, new controls and board skills before a listing', 'Fixed exit date; may load the company with debt or sell at the best time for themselves'],
        ['Foreign investors', 'Can bring higher disclosure and governance standards from their home market', 'May have less local knowledge; may be limited by voting caps'],
        ['Managers and directors', 'Own shares, so they share gains and losses', 'With a large enough stake they are hard to remove']
      ] } },
      { h3: 'State-owned enterprises' },
      { p: 'A state-owned enterprise may be fully owned by the government, or be listed with the state as the largest holder. In the listed case, the company answers to two masters. Investors want returns. The ministry may want cheap electricity or jobs in a certain region. Taxpayers stand behind the company, so lenders often accept a lower yield, and that implicit support can weaken discipline over spending.' },
      { eg: 'An airline that is 51% owned by its government is told to keep flying to six small towns that lose money. For the country this may be sensible. For the 49% of outside shareholders it is a cost they never agreed to and cannot vote away.' },
      { h3: 'Institutions and activists' },
      { p: 'Where ownership is dispersed, institutions are the main counterweight to managers. They vote, question the board in private, and sometimes back an **activist**, a fund that buys a modest stake and campaigns for change. Many institutions follow the voting advice of proxy advisory firms, which gives those firms influence without any ownership.' },
      { p: 'Institutional investors in some countries sign up to a **stewardship code**, a set of principles asking them to monitor companies, vote thoughtfully, engage, and report on what they did. These codes are usually voluntary or work on a "comply or explain" basis. They matter to an analyst because active, organised owners make other governance rules bite.' },
      { trap: 'Do not assume that a large stake held by managers is always good for alignment. A small stake aligns them with owners. A controlling stake protects them from owners.' },
      { key: 'Ask what each large holder wants beyond the share price: a family wants control, a bank wants its loan repaid, a government wants policy results, a private equity fund wants an exit.' }
    ] },

    { id: 'effects-on-governance', h: 'How ownership shapes boards, votes and rules', los: [0], blocks: [
      { p: 'Governance practices look alike on paper across countries. They work differently because ownership differs. This section goes through the practices that change most.' },
      { h3: 'Director independence' },
      { p: 'An **independent director** has no material relationship with the company, its managers or its controlling shareholder: not employment, not business, not family. With dispersed ownership, independent directors protect shareholders from managers. With concentrated ownership, they protect the minority from the controller. The second job is harder, because the controller usually elects them and can decline to re-elect them.' },
      { p: 'For that reason, some markets give minority shareholders a separate say in choosing some directors, or require independent directors to approve certain deals. Where neither exists, treat the word "independent" at a controlled company with care.' },
      { h3: 'One-tier and two-tier boards' },
      { p: 'Every board has two jobs: to help set direction and to supervise the people who run the company. Countries differ on whether one group should do both.' },
      { fig: { type: 'sides', title: 'Two ways to separate running the company from supervising it', left: ['One-tier board', ['One board with executive and non-executive directors', 'Oversight comes from independent non-executives and committees', 'Common in the United States, the United Kingdom and India']], right: ['Two-tier board', ['A management board runs the company', 'A separate supervisory board appoints, oversees and can dismiss it', 'Nobody sits on both; used in Germany and available in several other countries']] } },
      { p: 'Two-tier boards separate the roles clearly. The supervisory board may include people who represent large shareholders, lenders or staff. In large German companies, employees elect up to half of it. That brings in information and commitment from the workforce, and also members whose interests differ from those of shareholders. The risk of the structure is that the supervisory board receives its information late and from the people it supervises.' },
      { p: 'Neither structure is better in itself. A one-tier board led by a chair who is also the chief executive can be weaker than a good two-tier board, and a supervisory board packed with the controller’s allies supervises nobody.' },
      { h3: 'Related-party transactions' },
      { p: 'A **related-party transaction** is a deal between the company and someone with influence over it, such as a director, a controlling shareholder or another company they own. Tunnelling happens here. Good practice is disclosure, review by independent directors, and for large deals a vote in which the interested party may not take part, known as a **majority of the minority** vote.' },
      { worked: { title: 'Worked example: one deal, two voting rules', setup: 'Lumera’s warehouse purchase goes to a vote. Lumera has 100 million shares. Tarcento holds 52 million and votes in favour. Of the 48 million minority shares, 40 million vote: 14 million for, 26 million against.',
        steps: [
          'Rule 1, all shares count. Votes for, in millions: `52 + 14 = 66`. Votes cast, in millions: `52 + 40 = 92`',
          'Support under rule 1: `66 ÷ 92 = **71.74%**`, so the deal passes',
          'Rule 2, only the minority counts: `14 ÷ 40 = **35.00%**`, so the deal fails'
        ],
        answer: 'The same opinions produce opposite results. When you read "approved by 72% of votes", check who was allowed to vote.' } },
      { h3: 'Proxy contests and takeovers' },
      { p: 'Shareholders who do not attend a meeting vote by **proxy**: they tell someone else how to cast their votes. In a **proxy contest**, a dissident shareholder asks others for their proxies in order to elect its own directors against the board’s nominees. The threat of a contest, or of a hostile takeover, disciplines managers when ownership is dispersed.' },
      { p: 'At a company with a controlling shareholder, both threats are empty. The controller cannot be outvoted and will not sell control unless it wants to. So if a company has a controller, give no credit for "market discipline", and ask what other protection the minority has.' },
      { h3: 'Codes, laws and listing rules' },
      { p: 'Rules come from three places: company law, stock exchange listing requirements, and governance codes. Many codes work on **comply or explain**: a company may depart from a recommendation if it says why. That is flexible, but relies on shareholders who read the explanation and react. Where one holder controls the vote, a poor explanation has no consequence, so hard law and enforcement matter more.' },
      { trap: 'Do not judge a company only against its local minimum. A company can comply fully with weak local rules and still leave the minority exposed. Compare it with good practice for its own ownership structure.' },
      { key: 'A governance tool works only if somebody has both the votes and the motive to use it, so read every policy through the ownership table.' }
    ] },

    { id: 'evaluating-the-board', h: 'Evaluating the board', los: [1], blocks: [
      { p: 'Shareholders cannot run the company, so they rely on the board to hire, guide, pay and, when needed, remove managers. Evaluating governance therefore starts with the board. No single feature proves that a board works. You are looking for a pattern, and for the gap between what a company says and what it does.' },
      { h3: 'Structure and leadership' },
      { p: 'Check who chairs the board. When the chief executive is also the chair (**CEO duality**), the person being supervised sets the agenda of the supervisors. An independent chair is stronger. If the roles are combined, look for a lead independent director with real powers, such as calling meetings without management.' },
      { h3: 'Independence' },
      { p: 'Most codes ask for a majority of independent directors, or a smaller share at controlled companies. Do your own count. Companies apply their own definitions, and a label does not remove a relationship. Warning signs are recent employment, a business the director runs that sells to the company, family ties, seats at the parent, and very long service.' },
      { eg: 'A referee who is the home captain’s brother-in-law may be perfectly fair. You would still want to know, and you would not count him as neutral when you size up the match.' },
      { h3: 'Committees' },
      { table: { caption: 'The main board committees and what good looks like', head: ['Committee', 'Job', 'Good sign', 'Warning sign'], rows: [
        ['Audit', 'Oversees financial reporting, controls and the external auditor', 'All independent, with accounting expertise', 'Members without financial knowledge; frequent auditor changes or restatements'],
        ['Nomination', 'Finds directors and plans succession', 'Majority independent, uses a skills review', 'Chief executive or controller picks the candidates'],
        ['Remuneration', 'Sets executive pay', 'All independent, explains its targets', 'Executives present when their own pay is set'],
        ['Risk', 'Oversees major risks; expected at banks and insurers', 'Meets often, hears directly from the risk head', 'Exists on paper only'],
        ['ESG or sustainability', 'Oversees environmental and social matters', 'Linked to strategy and pay', 'Publishes reports but owns no decisions']
      ] } },
      { h3: 'Skills, experience and composition' },
      { p: 'The board needs people who understand the business and its next set of problems. A cement maker facing carbon rules needs someone who knows energy technology. A bank moving its services to phones needs someone who knows cyber risk. Compare the board’s skills with the material risks you have identified, not with a general list.' },
      { p: '**Tenure** cuts both ways. Long service brings knowledge and can wear away independence. A board where everyone arrived last year lacks memory, and one where everyone has served 15 years lacks fresh eyes. Many codes start to question independence after about 9 to 12 years.' },
      { p: '**Diversity** of background, gender, age and expertise reduces the risk that everyone makes the same mistake together. The research evidence linking it to performance is mixed, so treat it as one sign among several.' },
      { p: 'Also check whether directors have time. An **overboarded** director sits on too many boards to do any of them well. Poor attendance is a related sign. Finally, look for a regular board evaluation, ideally run by an outsider every few years, and for evidence that something changed as a result.' },
      { trap: 'A high percentage of independent directors is not proof of an effective board. Several famous corporate failures had boards that met every formal test. Use the numbers to raise questions, then look at decisions.' },
      { key: 'Judge a board by its leadership, true independence, committees, skills, time and record, and re-do the independence count yourself.' }
    ] },

    { id: 'pay-and-voting-rights', h: 'Executive pay and shareholder voting rights', los: [1], blocks: [
      { p: 'Two more areas complete the review: whether pay rewards what owners want, and whether owners can do anything if the board gets it wrong.' },
      { h3: 'Executive remuneration' },
      { p: 'Pay normally has a fixed salary, an annual bonus tied to short-term targets, and a long-term incentive paid in shares that vest over several years. Good plans are easy to understand, pay mostly for long-term results, use measures that match the strategy, and can go down as well as up.' },
      { list: [
        '**Measures**: do the targets reflect value creation, such as return on invested capital above its cost, or only size, such as revenue?',
        '**Difficulty**: have targets been met every single year? That suggests they are set too low.',
        '**Horizon**: do shares vest over at least three years, and must executives hold them afterwards?',
        '**Clawback**: can the company take back pay if results are later restated or misconduct appears?',
        '**Discretion**: does the committee change targets after the event, always in the executives’ favour?',
        '**Disclosure**: could you work out from the report why the final number was what it was?',
        '**ESG links**: where a material factor exists, such as safety in mining, does pay depend on it, with a measurable target?'
      ] },
      { worked: { title: 'Worked example: a bonus for doing nothing', setup: 'Lumera’s chief executive earns a full bonus if earnings per share grow by at least 8%. Net income is $200 million this year and last year. During the year Lumera uses idle cash, which earned nothing, to buy back 8 million of its 100 million shares. Assume that the buyback happened at the start of the year.',
        steps: [
          'EPS last year: `200 ÷ 100 = 2.00`',
          'EPS this year: `200 ÷ (100 − 8) = 200 ÷ 92 = 2.17`',
          'Growth: `200 ÷ 92 ÷ 2.00 − 1 = **8.70%**`'
        ],
        answer: 'Profit did not change, but the bonus is paid in full. The measure rewards a financing decision. A target based on return on capital, or on EPS adjusted for buybacks, would not.' } },
      { p: 'Shareholders in many countries hold a **say on pay** vote. It may be advisory, where the board can legally ignore it, or binding. Even an advisory vote with 30% or 40% against is a public warning. At a controlled company, look at how the minority voted, because the headline result says little.' },
      { h3: 'Shareholder voting rights' },
      { p: 'The cleanest arrangement is one share, one vote. Any departure (dual classes, voting caps, extra votes for long holders) needs a reason and preferably an end date. Then look at the practical rights: can shareholders call a meeting, put a resolution on the agenda, nominate directors and remove them?' },
      { list: [
        '**Majority voting**: a director needs more votes for than against. Under **plurality voting**, the candidates with the most votes win, so an unopposed candidate can be elected with a single vote.',
        '**Annual or staggered elections**: when only a third of the board stands each year, replacing a majority takes at least two meetings.',
        '**Straight voting**: each share has one vote for each seat, so whoever holds 50% plus one share can fill every seat.',
        '**Cumulative voting**: a holder may pile all their votes on one candidate, which gives a sizeable minority a seat.'
      ] },
      { formula: 'Shares needed = N × d ÷ (D + 1) + 1', name: 'Shares that guarantee seats under cumulative voting', vars: [['N', 'number of shares voting'], ['d', 'number of seats you want to be sure of'], ['D', 'number of seats being filled']], where: 'This is a guide to the size of minority stake that matters. The curriculum’s emphasis is on interpreting the rights, not on this calculation.' },
      { worked: { title: 'Worked example: can a 12% holder get a seat?', setup: 'Lumera elects all 9 directors each year. All 100 million shares vote. A pension fund owns 12 million.',
        steps: [
          'Straight voting: the family’s 52 million shares outvote the fund’s 12 million for every seat, so the fund wins none',
          'Cumulative voting, shares needed for one seat, in millions: `100 × 1 ÷ (9 + 1) = 10`, plus one share',
          'The fund has 12 million, which is more than 10 million, so it can be sure of **one seat**'
        ],
        answer: 'One seat out of nine cannot win a vote. It can ask questions, see board papers and put objections on the record, which is worth a lot to the minority.' } },
      { trap: 'Do not call a pay plan good just because most of it is "variable". Variable pay with easy targets is fixed pay under another name.' },
      { key: 'Good pay rewards long-term value on measures executives cannot engineer, and good voting rights let ordinary owners act when the board fails.' }
    ] },

    { id: 'governance-case', h: 'A full governance evaluation: Lumera Packaging', los: [0, 1], blocks: [
      { p: 'Here is how the pieces fit together on one company, in the way that a Level II vignette presents them: facts scattered through a story, some of them reassuring on the surface.' },
      { table: { caption: 'What Lumera’s annual report says, and what an analyst finds', head: ['Area', 'The report says', 'What checking shows'], rows: [
        ['Ownership', 'Widely held, listed, one share one vote', 'Family controls 52% of votes with 17.16% of cash flow rights'],
        ['Leadership', 'Chair and chief executive are separate', 'The chair is the head of the family; the chief executive is the chair’s child'],
        ['Independence', '5 of 9 directors are independent', 'Director 1 was finance director until 18 months ago; Director 2 runs a family-owned supplier; Director 3 has served 14 years and sits on the parent’s board'],
        ['Audit committee', 'Three members, all independent', 'Directors 1, 4 and 5, so the former finance director reviews accounts that they recently prepared'],
        ['Time', 'Attendance above 90%', 'Director 5 sits on six other boards'],
        ['Pay', 'Performance-based', 'EPS target met through a buyback; no clawback'],
        ['Related parties', 'Disclosed in the notes', 'Pays the family’s haulage firm $30 million a year; market quotes are near $22 million'],
        ['Votes', 'Warehouse deal passed with 71.74%', 'Only 35.00% of voting minority shares were in favour']
      ] } },
      { worked: { title: 'Worked example: re-counting independence', setup: 'Use the table. The report counts Directors 1 to 5 as independent out of 9.',
        steps: [
          'Reported: `5 ÷ 9 = 55.6%`, a majority',
          'Remove Director 1 (recent executive), Director 2 (business tie) and Director 3 (parent board seat and long service): 2 remain',
          'Adjusted: `2 ÷ 9 = **22.2%**`',
          'Audit committee: Directors 4 and 5 are independent, so `2 ÷ 3 = 66.7%`, not 100%'
        ],
        answer: 'A board with an apparent independent majority has two independent members out of nine, and one of those has little time.' } },
      { h3: 'Reaching a conclusion' },
      { p: 'Start from ownership. This is a pyramid with a wide gap between control and cash flow rights, so the main risk is that the family takes value from the minority. Next ask whether anything stops it. The board does not, because true independence is low. The vote does not, because the family may vote on its own deals. A takeover or proxy contest cannot. So the formal safeguards exist and none of them works against the person who creates the risk.' },
      { p: 'Then look for evidence that the risk is real. There are two related-party deals on poor terms. The haulage contract alone costs about `30 − 22 = 8` million dollars a year more than it should. The conclusion is that governance is **ineffective in protecting minority shareholders**, whatever the box-ticking score.' },
      { h3: 'What it is worth' },
      { p: 'Part of the damage is already in the numbers. The $8 million overpayment is an expense, so reported earnings are already lower for it. Deducting it again would count it twice. What is not in the numbers is the risk of the next deal. An analyst often handles that through a lower multiple or a higher required return.' },
      { worked: { title: 'Worked example: a governance discount on the multiple', setup: 'Lumera earns $2.00 a share. Well-governed packaging companies trade at 14 times earnings. After looking at how other controlled companies trade against their peers, the analyst applies a 15% discount.',
        steps: [
          'Value at the peer multiple: `14 × 2.00 = 28.00`',
          'Adjusted multiple: `14 × (1 − 0.15) = 11.9`',
          'Adjusted value: `11.9 × 2.00 = **23.80**`'
        ],
        answer: 'At $26 a share, Lumera looks cheap against peers and expensive once governance is priced. The 15% is a judgement, so the analyst should state its basis and show the range around it.' } },
      { tip: 'For a vignette, use three steps: name the ownership type, name the conflict it creates, then test whether each safeguard works against that conflict. Most wrong options praise a safeguard that does nothing here.' },
      { key: 'Effective governance means that a working safeguard stands against the specific conflict created by the ownership structure, not that every policy exists.' }
    ] },

    { id: 'materiality-and-sources', h: 'Identifying the ESG factors that matter', los: [2], blocks: [
      { p: 'A company might disclose hundreds of ESG facts. Perhaps five of them matter to an investor. The skill is choosing those five. The test is **financial materiality**.' },
      { def: ['Financially material ESG factor', 'A factor that is reasonably likely to affect the company’s cash flows, access to finance or cost of capital, by enough to change an investor’s decision.'] },
      { p: 'Materiality depends on what the company does. Water is material for a drinks maker and trivial for a software company. Data privacy is the reverse. It also depends on place: the same factory carries more water risk in a dry region. And it depends on **time**. A factor that will bite in 12 years matters to the holder of a 20-year bond or a share, and hardly at all to the holder of a one-year note.' },
      { table: { caption: 'Factors that are often material, by industry', head: ['Industry', 'Environmental', 'Social', 'Governance'], rows: [
        ['Cement and steel', 'Carbon emissions, energy use', 'Worker safety', 'Capital allocation'],
        ['Drinks', 'Water supply, packaging waste', 'Product health and labelling', 'Supply chain oversight'],
        ['Banks', 'Exposure to climate risk through loans', 'Fair selling, data security', 'Risk culture, controls'],
        ['Drug makers', 'Chemical waste', 'Product safety, access and pricing', 'Bribery and marketing conduct'],
        ['Clothing retail', 'Textile waste', 'Labour conditions at suppliers', 'Supplier audits'],
        ['Software', 'Data centre energy', 'Privacy, keeping skilled staff', 'Dual-class control']
      ] } },
      { h3: 'Three sources of ESG information' },
      { p: '**Proprietary methods.** The analyst builds the view from annual reports, sustainability reports, regulatory filings, site visits, news, industry data and talks with management. This gives the most insight and is tailored to value, but it is slow and depends on judgement. Two analysts may disagree, and it is hard to cover 2,000 companies this way.' },
      { p: '**Ratings and analytics from vendors.** Data firms collect ESG information and turn it into scores and reports, often relative to an industry. They are quick, wide in coverage and useful for screening. Their weights may not match what drives value for your company, and the method may be hard to see through.' },
      { p: '**Not-for-profit initiatives and reporting frameworks.** Standard setters and other bodies publish guidance on what each industry should disclose. This gives an analyst a ready-made list of likely material factors, and gives companies a common format.' },
      { table: { caption: 'Frameworks a candidate should recognise', head: ['Name', 'What it is'], rows: [
        ['ISSB standards (IFRS S1 and S2)', 'Sustainability and climate disclosure for investors, from the body that sits beside the IASB. Each country decides whether to adopt them'],
        ['SASB Standards', 'Industry-by-industry topics likely to be financially material; now looked after by the ISSB'],
        ['TCFD recommendations', 'Climate disclosure in four parts: governance, strategy, risk management, and metrics and targets; now built into the ISSB standards'],
        ['GRI Standards', 'Reporting on a company’s impacts on the economy, environment and people, for a wide audience'],
        ['CDP', 'A yearly questionnaire on climate, water and forests; responses are scored'],
        ['Greenhouse Gas Protocol', 'The rules for measuring Scope 1, 2 and 3 emissions'],
        ['Principles for Responsible Investment', 'Commitments that investors, not companies, sign up to']
      ] } },
      { p: 'Notice a difference in viewpoint. ISSB and SASB ask what affects **the company’s value**. GRI asks what the company does **to the world**. Some European rules ask both, which is called **double materiality**. An impact on the world today can become a cost for the company tomorrow, through regulation, lawsuits or lost customers, so the two lists overlap more over a long horizon.' },
      { h3: 'A working order' },
      { fig: { type: 'flow', title: 'From a long list to a changed valuation', steps: [['List', 'Industry topics from standards and peers'], ['Filter', 'Keep what is material for this company, place and horizon'], ['Measure', 'Find data and compare with peers'], ['Translate', 'Link to revenue, cost, capex, assets or risk'], ['Value', 'Adjust the model, then test scenarios']] } },
      { p: '**Qualitative** evaluation comes first: does the company understand the issue, have a policy, assign someone, and make progress? **Quantitative** evaluation follows where numbers exist: tonnes, litres, injuries, staff turnover, fines, and their dollar effect. Good analysis uses both. A number without context misleads, and an opinion without a number cannot be put in a model.' },
      { trap: 'A factor can be important to society and not be financially material to the company you are valuing. If the question asks what an investor should adjust for, pick the factor tied to that company’s cash flows.' },
      { key: 'Start from the industry list, then filter by business, place and horizon until only the few factors that can move value remain.' }
    ] },

    { id: 'data-limits', h: 'The limits of ESG data', los: [2], blocks: [
      { p: 'Financial statements follow detailed standards and are audited. Much ESG data does not and is not. Before you put a number in a model, ask where it came from.' },
      { list: [
        '**Patchy disclosure**: reporting is still voluntary in many places, so companies choose what to show. Missing data may mean "small" or may mean "bad".',
        '**No common definitions**: one company counts contractors in its injury rate and another leaves them out.',
        '**Boundaries**: a company can cut its own emissions by outsourcing its dirtiest process. The planet and the supply chain risk are unchanged.',
        '**Estimates**: vendors fill gaps with industry averages, which hides exactly the differences you are looking for.',
        '**Limited assurance**: outside checks are often lighter than a financial audit, or absent.',
        '**Time lag**: data may be a year old or more, and scores can be revised backwards.',
        '**Size and location bias**: large companies in markets with strict disclosure rules have staff to write reports, and tend to score better for it.',
        '**Greenwashing**: claims that sound better than the facts. Look for targets with a base year, a date, interim steps and money set aside.'
      ] },
      { h3: 'Why two ratings can disagree' },
      { p: 'Credit ratings from different agencies tend to agree closely, because they all measure the chance and cost of default. ESG ratings agree much less. Providers choose different topics (scope), measure the same topic in different ways (measurement), and give topics different importance (weights). They may even aim at different things: one scores the risk to the company, another its impact on the world.' },
      { worked: { title: 'Worked example: same facts, two scores', setup: 'Two providers agree that Caldermoor Cement scores 80 on environment for its management plans, 60 on social and 30 on governance, all out of 100. Provider A weights them 50%, 30% and 20%. Provider B weights them 20%, 30% and 50%.',
        steps: [
          'Provider A: `0.50 × 80 + 0.30 × 60 + 0.20 × 30 = 40 + 18 + 6 = **64**`',
          'Provider B: `0.20 × 80 + 0.30 × 60 + 0.50 × 30 = 16 + 18 + 15 = **49**`'
        ],
        answer: 'One provider puts the company well above the midpoint of 50 and the other just below it, without disagreeing about a single fact. The useful information is in the parts, not in the total.' } },
      { h3: 'Choosing the right denominator' },
      { p: 'Raw totals favour small companies, so analysts divide by something to get an **intensity**. The choice of divisor can reverse a ranking.' },
      { worked: { title: 'Worked example: who is the cleaner cement maker?', setup: 'Caldermoor emits 6.0 million tonnes of carbon dioxide, makes 10 million tonnes of cement and has revenue of $1,000 million. A rival emits 4.5 million tonnes, makes 7.2 million tonnes of cement and has revenue of $900 million because it sells in a dearer market.',
        steps: [
          'Per $ million of revenue, Caldermoor: `6,000,000 ÷ 1,000 = 6,000` tonnes. Rival: `4,500,000 ÷ 900 = 5,000` tonnes. The rival looks cleaner',
          'Per tonne of cement, Caldermoor: `6.0 ÷ 10 = **0.600**`. Rival: `4.5 ÷ 7.2 = **0.625**`. Caldermoor is cleaner'
        ],
        answer: 'Revenue intensity mixes in selling prices. For a company whose product is a physical good, emissions per unit of output say more about its technology and its future carbon bill.' } },
      { trap: 'Do not average ESG ratings from several providers and treat the result as more accurate. If they measure different things, the average measures nothing in particular. Open the scores and use the underlying data.' },
      { key: 'Treat ESG data as evidence of uneven quality: check scope, definition, date and assurance, and use the components rather than the headline score.' }
    ] },

    { id: 'environmental-exposures', h: 'Environmental exposures: carbon, water, waste and stranded assets', los: [2, 3], blocks: [
      { p: 'Climate risk reaches a company by two routes. **Physical risk** is damage from the climate itself: floods and storms (acute), or rising heat and sea level (chronic). **Transition risk** comes from the move to a lower-carbon economy: carbon prices, new rules, new technology and changing customer taste. A coastal hotel has mostly physical risk. A cement maker has mostly transition risk.' },
      { h3: 'Carbon' },
      { list: [
        '**Scope 1**: direct emissions from what the company owns or controls, such as its kilns and vehicles.',
        '**Scope 2**: indirect emissions from the electricity, steam, heating or cooling that it buys.',
        '**Scope 3**: all other indirect emissions along the value chain, from suppliers’ factories to customers using the product.'
      ] },
      { eg: 'You bake bread for sale. Gas burnt in your oven is Scope 1. The power station that makes electricity for your lights is Scope 2. The farmer’s tractor and the customer’s toaster are Scope 3.' },
      { p: 'Scope 1 tells you the direct bill if carbon is taxed. Scope 2 tells you about power costs. For car makers and oil producers most of the total is Scope 3, because the product is burnt after it is sold, and so the risk is to **demand** rather than to costs. Scope 3 figures rest heavily on estimates, and one company’s Scope 3 is another’s Scope 1, so adding them across a portfolio counts some tonnes more than once.' },
      { formula: 'Net carbon cost = (Emissions − Free allowances) × Carbon price × (1 − Pass-through rate)', name: 'Carbon cost that stays with the company', vars: [['Emissions', 'tonnes that fall under the carbon tax or trading scheme'], ['Free allowances', 'tonnes the company may emit without paying'], ['Pass-through rate', 'share of the cost recovered through higher selling prices']] },
      { p: 'The formula says where to look. Two companies with the same emissions can have very different bills, because one receives free allowances or can raise prices. Pass-through is high when customers have no alternative and all competitors face the same charge. It is low when imports from countries without a carbon price are cheap.' },
      { h3: 'Water' },
      { p: 'Water is usually cheap, so the bill is small, and that fools people. The exposure is not the price. It is whether the water is there.' },
      { worked: { title: 'Worked example: the water bill and the water risk', setup: 'Solenne Drinks makes 1,200 million litres a year and uses 2.5 litres of water for each litre of product. Operating profit is $150 million. Water costs $1.50 a cubic metre (1,000 litres), and the price may rise to $4.00. One plant, in a dry region, makes 30% of output. A drought could suspend its licence for two months. Each litre sold contributes $0.40 to profit.',
        steps: [
          'Water used, in million cubic metres: `1,200 × 2.5 ÷ 1,000 = 3.0`',
          'Extra cost at the higher price, in $ million: `3.0 × (4.00 − 1.50) = 7.5`, which is `7.5 ÷ 150 = **5%**` of operating profit',
          'Output lost in a two-month stop, in million litres: `1,200 × 30% × 2 ÷ 12 = 60`',
          'Profit lost, in $ million: `60 × 0.40 = 24`, which is `24 ÷ 150 = **16%**` of operating profit'
        ],
        answer: 'More than doubling the price costs less than a third of what a short stoppage does. The right question for management is about the dry-region plant, not about the average water bill.' } },
      { h3: 'Waste and pollution' },
      { p: 'Waste brings clean-up costs, fines, lawsuits and rules that make producers pay for packaging after use. The amounts are uncertain and arrive in lumps, sometimes decades later. Look in the notes for provisions and contingent liabilities, compare them with peers per unit of output, and ask what a stricter rule would do. Waste can also be an opportunity: a packaging company that can reuse material cuts its input costs.' },
      { h3: 'Stranded assets' },
      { def: ['Stranded asset', 'An asset that loses much of its value well before the end of its expected life, because rules, technology or demand change. Fossil fuel reserves that will never be worth extracting are the standard example.'] },
      { worked: { title: 'Worked example: reserves that stay in the ground', setup: 'Strandvik Petroleum has 500 million barrels of reserves, worth $8 each today after all costs and discounting. Net debt is $1,500 million. In a fast-transition case only 70% of the barrels are ever produced, at a present value of $6 each.',
        steps: [
          'Value today, in $ million: `500 × 8 = 4,000`. Equity: `4,000 − 1,500 = 2,500`',
          'Fast transition: `500 × 70% × 6 = 2,100`. Equity: `2,100 − 1,500 = 600`',
          'Change in asset value: `2,100 ÷ 4,000 − 1 = −47.5%`',
          'Change in equity value: `600 ÷ 2,500 − 1 = **−76.0%**`'
        ],
        answer: 'Two things go wrong together: fewer barrels, and less for each. Debt then magnifies the loss, because lenders are paid first. The timing matters too: the longer the reserves would take to produce, the larger the share at risk.' } },
      { trap: 'A company with low Scope 1 emissions can still have high transition risk through Scope 3 (its product) or through suppliers who will pass on their own carbon costs.' },
      { key: 'For each environmental factor, find the channel: a price paid, a volume lost, an asset written down or a product nobody wants, and size the largest one.' }
    ] },

    { id: 'social-governance-exposures', h: 'Social and governance exposures', los: [2, 3], blocks: [
      { p: 'Social factors concern people: staff, customers, suppliers and communities. They often reach the accounts through ordinary lines such as wages, recruitment, sales and legal costs, which makes them easy to overlook.' },
      { table: { caption: 'Social factors and where they hit the accounts', head: ['Factor', 'What to measure', 'Where it shows up'], rows: [
        ['Human capital', 'Staff turnover, training, engagement, strikes', 'Labour cost, productivity, service quality'],
        ['Health and safety', 'Injury rate, fatalities, including contractors', 'Stoppages, compensation, lost contracts'],
        ['Product safety and quality', 'Recalls, complaints, warranty claims', 'Revenue, provisions, brand'],
        ['Data privacy and security', 'Breaches, spending on protection', 'Fines, lost customers'],
        ['Supply chain labour', 'Audit coverage and findings', 'Lost supply, import bans, reputation'],
        ['Community relations', 'Protests, permit delays', 'Project delays, licence to operate']
      ] } },
      { worked: { title: 'Worked example: the cost of people leaving', setup: 'Pellham Stores employs 40,000 people. 45% leave each year, against 30% at the best-run competitor. Replacing one person costs $4,000 in hiring and training. Revenue is $2,400 million and operating profit is $96 million.',
        steps: [
          'Extra leavers: `40,000 × (0.45 − 0.30) = 6,000`',
          'Extra cost, in $ million: `6,000 × 4,000 ÷ 1,000,000 = 24`',
          'Effect on margin: `24 ÷ 2,400 = **1.0%**` of revenue',
          'Current margin is `96 ÷ 2,400 = 4.0%`, so matching the competitor would lift profit by `24 ÷ 96 = 25%`'
        ],
        answer: 'In a thin-margin business, a "soft" factor is worth a quarter of profit. It is a risk if it worsens and an opportunity if management has a credible plan. The saving is before the cost of the plan itself, such as higher pay.' } },
      { p: 'Some social risks are not a steady cost but a rare, large event. For those, estimate the probability and the size, and work with the expected loss as well as the worst case.' },
      { formula: 'Expected cost = Probability × Cost if it happens', name: 'Expected cost of a one-off ESG event', vars: [['Probability', 'chance of the event over your horizon'], ['Cost if it happens', 'fines, compensation, lost sales and repair, after insurance']] },
      { p: 'Suppose Pellham has a 20% chance of a serious data breach next year that would cost $90 million. The expected cost is `0.20 × 90 = 18` million dollars. The full $90 million is almost a whole year’s operating profit of $96 million. The equity analyst puts 18 in the forecast. The credit analyst also asks whether the company could pay 90.' },
      { h3: 'Governance exposures' },
      { p: 'The first half of this chapter covered governance in depth. As an exposure in a model, it takes a few typical forms.' },
      { list: [
        '**Value transfer**: related-party deals, loans to the controller, or cash hoarded in the company. Adjust forecast costs, or place a lower value on cash that minorities may never receive.',
        '**Poor capital allocation**: empire building shows up as return on invested capital below the cost of capital. Lower the return you assume on new investment.',
        '**Weak controls**: restatements, qualified audit opinions and frequent changes of finance director. Trust reported earnings less, and test the cash flow statement.',
        '**Bribery and corruption**: watch companies that win permits or government contracts in high-risk places. The costs are fines, bans from bidding and lost management time.',
        '**Weak succession**: heavy reliance on one founder with no plan to replace them.'
      ] },
      { p: 'Governance differs from the other two in one way: it matters in **every** industry. It also acts as a check on them. A board that ignores minority shareholders is unlikely to be candid about its emissions or its accidents.' },
      { trap: 'ESG is not only about risk. Lower staff turnover, less waste or a low-carbon product can raise margins and growth. If a vignette describes an opportunity, the adjustment to value should be upwards.' },
      { key: 'Trace every social or governance factor to a line in the accounts: a steady cost changes the forecast, a rare event needs a probability and a worst case.' }
    ] },

    { id: 'equity-integration', h: 'Building ESG into an equity valuation', los: [3], blocks: [
      { p: 'Once you know which factors are material, there are four places to put them. Choose the one closest to how the factor really works.' },
      { table: { caption: 'Four places to put an ESG factor', head: ['Where', 'Suits', 'Example'], rows: [
        ['Forecast cash flows', 'Effects you can size and date', 'Carbon cost lowers margins; a new kiln raises capex; a green product adds sales'],
        ['Balance sheet', 'Assets worth less, or liabilities not recorded', 'Writing down reserves; adding a clean-up liability to debt'],
        ['Discount rate or multiple', 'Risks that are real but hard to size', 'Weak governance; opaque disclosure'],
        ['Scenarios', 'Effects that depend on one big uncertain event', 'Several possible carbon price paths']
      ] } },
      { h3: 'The base case, before any ESG adjustment' },
      { p: 'Caldermoor Cement has revenue of $1,000 million. An analyst forecasts growth of 4% a year for three years and 3% after that. The operating (EBIT) margin is 15%, tax is 25%, and net reinvestment (capital spending plus working capital, less depreciation) takes 3% of revenue.' },
      { p: 'So free cash flow to the firm (FCFF) is `15% × (1 − 25%) − 3% = 8.25%` of revenue. The weighted average cost of capital (WACC) is 8%, net debt is $600 million and there are 50 million shares. The share price is $18.00.' },
      { formula: 'Firm value = Σ_(t=1)^3 FCFF_t ÷ (1 + WACC)^t + TV_3 ÷ (1 + WACC)^3; TV_3 = FCFF_4 ÷ (WACC − g)', name: 'Three-year forecast with a terminal value', vars: [['FCFF_t', 'free cash flow to the firm in year t'], ['TV_3', 'value at year 3 of all later cash flows'], ['g', 'growth rate after year 3']] },
      { worked: { title: 'Worked example: Caldermoor before ESG ($ million)', setup: 'Value the company on the base forecasts.',
        steps: [
          'Revenue: `1,000 × 1.04 = 1,040.0`, then `1,081.6`, then `1,124.9`',
          'FCFF at 8.25% of revenue: `85.80`, `89.23` and `92.80`',
          'Terminal value: `92.80 × 1.03 ÷ (0.08 − 0.03) = 1,911.7`',
          'Present values of the three flows: `85.80 ÷ 1.08 = 79.44`, `89.23 ÷ 1.08² = 76.50`, `92.80 ÷ 1.08³ = 73.67`',
          'Present value of the terminal value: `1,911.7 ÷ 1.08³ = 1,517.6`',
          'Firm value: `79.44 + 76.50 + 73.67 + 1,517.6 = 1,747.2`',
          'Equity: `1,747.2 − 600 = 1,147.2`. Per share: `1,147.2 ÷ 50 = **$22.94**`'
        ],
        answer: 'Against a price of $18.00, the share seems to offer about 27% of upside. Before celebrating, ask what the market might know that this forecast leaves out.' } },
      { h3: 'Three adjustments' },
      { p: '**Carbon cost.** Caldermoor’s free allowances are being withdrawn. Compared with today, it must buy allowances for an extra 0.5, 1.0 and 1.5 million tonnes in years 1 to 3, at carbon prices of $50, $55 and $60. It can pass on 60% of the cost to customers. After year 3 the net cost grows at 3% a year with everything else. The allowances it buys today are already inside the 15% margin.' },
      { p: '**Capital spending.** To stop the bill growing further, it will spend an extra $40 million in each of the three years on cleaner kilns. **Opportunity.** Its new low-carbon cement should bring extra operating profit of 0, $4 million and $8 million in the three years.' },
      { worked: { title: 'Worked example: turning the carbon rule into cash ($ million)', setup: 'Find the after-tax net carbon cost for each year.',
        steps: [
          'Gross cost: `0.5 × 50 = 25`, `1.0 × 55 = 55`, `1.5 × 60 = 90`',
          'Net of 60% pass-through: `25 × 0.40 = 10`, `55 × 0.40 = 22`, `90 × 0.40 = 36`',
          'After 25% tax: `10 × 0.75 = 7.5`, `22 × 0.75 = 16.5`, `36 × 0.75 = 27.0`'
        ],
        answer: 'By year 3 the rule takes $27 million a year out of free cash flow, close to 30% of the base figure of 92.80.' } },
      { table: { caption: 'Adjusted free cash flow ($ million)', head: ['Line', 'Year 1', 'Year 2', 'Year 3'], rows: [
        ['Base FCFF', '85.80', '89.23', '92.80'],
        ['Net carbon cost after tax', '−7.50', '−16.50', '−27.00'],
        ['Extra capital spending', '−40.00', '−40.00', '−40.00'],
        ['Low-carbon product after tax', '0.00', '3.00', '6.00'],
        ['Adjusted FCFF', '38.30', '35.73', '31.80']
      ] } },
      { worked: { title: 'Worked example: Caldermoor after ESG ($ million)', setup: 'The kiln programme ends in year 3, so the terminal value must leave it out. We also leave out the small tax saving from depreciating the new kilns, which makes the result slightly cautious.',
        steps: [
          'Year 3 flow that continues: `92.80 − 27.00 + 6.00 = 71.80`',
          'Terminal value: `71.80 × 1.03 ÷ 0.05 = 1,479.1`',
          'Present values of the flows: `38.30 ÷ 1.08 = 35.46`, `35.73 ÷ 1.08² = 30.63`, `31.80 ÷ 1.08³ = 25.24`',
          'Present value of the terminal value: `1,479.1 ÷ 1.08³ = 1,174.2`',
          'Firm value: `35.46 + 30.63 + 25.24 + 1,174.2 = 1,265.5`',
          'Equity: `1,265.5 − 600 = 665.5`. Per share: `665.5 ÷ 50 = **$13.31**`'
        ],
        answer: 'Value falls by 42%, from $22.94 to $13.31. A share that seemed to have 27% of upside at $18.00 now looks expensive.' } },
      { p: 'Look at which adjustment did the damage. Taken alone, the carbon cost lowers value by $9.68 a share, the capital spending by $2.06, and the new product adds $2.11. The permanent item dominates, because it runs through the terminal value. A three-year burst of spending matters far less than a cost that never ends.' },
      { fig: { type: 'bars', title: 'What each adjustment does to value per share, one at a time', unit: '$', dp: 2, items: [['Net carbon cost', -9.68, 'Permanent'], ['Extra capital spending', -2.06, 'Three years only'], ['Low-carbon product', 2.11, 'Permanent']], note: 'The three add up to the fall from $22.94 to $13.31.' } },
      { h3: 'Reading it as a margin' },
      { p: 'Analysts often quote ESG effects as a change in margin. In year 3 base EBIT is `15% × 1,124.9 = 168.7`. It falls by 36 of net carbon cost and gains 8 from the new product, leaving 140.7.' },
      { p: 'Revenue also changes: customers pay 54 of the carbon cost (60% of 90), and the new product adds sales, which we put at 40. The margin is `140.7 ÷ (1,124.9 + 54 + 40) = 11.5%`, down from 15%. Even the cost that is passed on lowers the margin, because it adds revenue with no profit on it.' },
      { h3: 'Using the discount rate instead' },
      { p: 'Suppose you could not size the carbon effect and raised the WACC from 8% to 9% on the base cash flows. The terminal value becomes `92.80 × 1.03 ÷ 0.06 = 1,593.1`, and the value per share works out at $17.11. The direction is the same, but nobody can check whether one percentage point is the right charge for this rule, or see what would change if the pass-through rate were 80%. That is why cash flow adjustments are preferred whenever the effect can be sized.' },
      { p: 'The opposite adjustment exists too. A company with strong governance and well-managed ESG risks may deserve a lower discount rate or a premium multiple. Hold it to the same standard: say why, and by how much.' },
      { trap: 'Do not adjust both the cash flows and the discount rate for the same risk. Doing both here would give $8.83 a share, which charges Caldermoor twice for one carbon rule.' },
      { key: 'Put what you can size into cash flows, keep one-off spending out of the terminal value, reserve the discount rate for what you cannot size, and never count a risk twice.' }
    ] },

    { id: 'scenario-analysis', h: 'Scenario analysis: when the future could go several ways', los: [3], blocks: [
      { p: 'The $13.31 rests on one path for carbon prices and allowances. Governments change their minds. **Scenario analysis** values the company under a few complete, consistent stories about the future, so you can see the range as well as the middle.' },
      { p: 'A scenario is not the same as a sensitivity. A **sensitivity** changes one input and holds the rest still. A **scenario** changes everything that would move together. In a fast transition, carbon prices are higher, and demand for low-carbon cement is higher too.' },
      { table: { caption: 'Three carbon scenarios for Caldermoor', head: ['Scenario', 'Net carbon cost', 'Low-carbon product', 'Value per share', 'Probability'], rows: [
        ['Slow', '0.5 × central', '0.5 × central', '$17.10', '30%'],
        ['Central', 'As forecast', 'As forecast', '$13.31', '50%'],
        ['Fast', '1.8 × central', '1.5 × central', '$6.62', '20%']
      ] } },
      { worked: { title: 'Worked example: the fast scenario ($ million)', setup: 'After-tax carbon costs are 1.8 times 7.5, 16.5 and 27.0. Product profits after tax are 1.5 times 0, 3.0 and 6.0. The kiln spending is unchanged at 40 a year.',
        steps: [
          'Year 1: `85.80 − 13.50 − 40 + 0 = 32.30`',
          'Year 2: `89.23 − 29.70 − 40 + 4.50 = 24.03`',
          'Year 3: `92.80 − 48.60 − 40 + 9.00 = 13.20`',
          'Terminal value: `(92.80 − 48.60 + 9.00) × 1.03 ÷ 0.05 = 1,095.9`',
          'Firm value: `32.30 ÷ 1.08 + 24.03 ÷ 1.08² + (13.20 + 1,095.9) ÷ 1.08³ = 931.0`',
          'Per share: `(931.0 − 600) ÷ 50 = **$6.62**`'
        ],
        answer: 'The slow scenario is worked the same way and gives $17.10. Firm value falls 47% from the base case of 1,747.2 in the fast scenario, but equity falls 71%, because the debt does not shrink.' } },
      { worked: { title: 'Worked example: probability-weighted value', setup: 'Combine the three values.',
        steps: [
          '`0.30 × 17.10 + 0.50 × 13.31 + 0.20 × 6.62`',
          '`5.13 + 6.66 + 1.32 = **$13.11**`'
        ],
        answer: 'The weighted value of $13.11 is slightly below the central case, because the bad outcome is further from the centre than the good one.' } },
      { fig: { type: 'bars', title: 'Caldermoor’s value per share in each case, against a price of $18.00', unit: '$', dp: 2, items: [['Base, no ESG', 22.94], ['Slow', 17.10], ['Central', 13.31], ['Fast', 6.62], ['Weighted', 13.11], ['Market price', 18]] } },
      { h3: 'Asking what the price assumes' },
      { p: 'The market price of $18.00 is above even the slow scenario. You can turn that into a question that is easy to argue about: how much of the central carbon cost does the price allow for? The central case without any carbon cost is worth `13.31 + 9.68 = 22.99`, and each full dose of the central cost takes away 9.68.' },
      { worked: { title: 'Worked example: the carbon cost implied by the price', setup: 'Find the fraction x of the central net carbon cost that makes the value equal $18.00, holding the kilns and the product as forecast.',
        steps: [
          '`22.99 − 9.68 × x = 18.00`',
          '`x = (22.99 − 18.00) ÷ 9.68 = **0.52**`'
        ],
        answer: 'The price makes sense only if the lasting carbon burden is about half of the central forecast, for instance because pass-through turns out to be 80% rather than 60%. Now the debate is about pass-through, which can be researched.' } },
      { p: 'Probabilities are the weakest part of the exercise, so do not hide behind the weighted number. Report the range, state what would have to be true for each case, and name the signs that would tell you which one is arriving.' },
      { trap: 'A scenario that changes only the carbon price and leaves demand, allowances and product sales alone is a sensitivity. If the exam asks for the best method when several linked factors depend on one policy, choose scenario analysis.' },
      { key: 'Scenarios show the range of value under consistent stories; the price itself can be turned into the ESG assumption the market is making.' }
    ] },

    { id: 'credit-integration', h: 'ESG in credit analysis', los: [3], blocks: [
      { p: 'A shareholder gains without limit if things go well and can lose everything if they go badly. A lender’s best case is to be repaid. So credit analysts use ESG mainly to find **downside** risk: what could make this borrower unable to pay before my bond matures?' },
      { table: { caption: 'The same ESG factor through two pairs of eyes', head: ['Question', 'Equity analyst', 'Credit analyst'], rows: [
        ['Main interest', 'Upside and downside', 'Downside, ability to repay'],
        ['Horizon', 'Indefinite', 'Until the bond matures'],
        ['Where it enters', 'Cash flows, growth, discount rate, multiple', 'Leverage, coverage, recovery, spread'],
        ['ESG opportunity', 'Can raise value a lot', 'Helps only by making default less likely'],
        ['Influence', 'Votes and engagement', 'No votes; covenants and the terms of new lending']
      ] } },
      { h3: 'Step 1: adjust the credit ratios' },
      { worked: { title: 'Worked example: Caldermoor’s ratios in year 3 ($ million)', setup: 'Depreciation is 6% of revenue. In the base case net debt stays at 600 because all free cash flow is paid out. In the ESG case the extra kiln spending of 120 is borrowed. Interest is 5% of net debt.',
        steps: [
          'Base EBITDA: `(15% + 6%) × 1,124.9 = 236.2`',
          'Base leverage: `600 ÷ 236.2 = **2.54**` times. Interest: `600 × 5% = 30`. Coverage: `236.2 ÷ 30 = 7.9` times',
          'ESG EBITDA: subtract the net carbon cost of 36 and add 8 from the product, `236.2 − 36 + 8 = 208.2`',
          'ESG leverage: `(600 + 120) ÷ 208.2 = **3.46**` times. Interest: `720 × 5% = 36`. Coverage: `208.2 ÷ 36 = 5.8` times'
        ],
        answer: 'Leverage rises by almost one turn, from two directions: less profit and more debt. Coverage is still comfortable, so default is not near, but the company now looks like a weaker rating group.' } },
      { h3: 'Step 2: move the spread' },
      { p: 'Suppose bonds of similar cement and steel companies trade at a spread of 1.50% when leverage is about 2.5 times, and 2.30% when it is about 3.5 times. The adjusted ratios put Caldermoor in the second group. The analyst’s fair spread is therefore 2.30%, against 1.50% in the market.' },
      { worked: { title: 'Worked example: what the wider spread does to the bond', setup: 'Caldermoor has a 5-year bond with a 5% annual coupon. The 5-year government yield is 3.50%.',
        steps: [
          'Market yield: `3.50% + 1.50% = 5.00%`. With a 5% coupon, the price is 100',
          'ESG-adjusted yield: `3.50% + 2.30% = 5.80%`',
          'Price: `N = 5`, `PMT = 5`, `FV = 100`, yield 5.80%, which gives **96.61**',
          'Difference: `96.61 − 100 = −3.39`'
        ],
        answer: 'At 100 the bond is overpriced by about 3.39 per 100 on the analyst’s view. A lender should ask for a spread nearer 2.30%, or buy something else.' } },
      { h3: 'Step 3: check the maturity' },
      { p: 'ESG risks often arrive slowly, so one issuer’s bonds are not all equally exposed. Caldermoor’s 2-year bond is repaid before most allowances are gone. The analyst may leave its spread almost alone and widen the 10-year spread by more. Even with the same 0.80% change, longer bonds lose more.' },
      { table: { caption: 'Price of a 5% annual coupon bond when the yield rises from 5.00% to 5.80%', head: ['Maturity', 'Price at 5.00%', 'Price at 5.80%', 'Change'], rows: [
        ['2 years', '100.00', '98.53', '−1.47'],
        ['5 years', '100.00', '96.61', '−3.39'],
        ['10 years', '100.00', '94.06', '−5.94']
      ] } },
      { p: 'ESG also touches **recovery**. If a borrower fails because its assets are stranded, those assets are worth little to creditors as well. Default and loss given default then rise together. How spreads reflect both is taught in the credit models chapter of Fixed Income.' },
      { trap: 'The same ESG news can move a company’s shares a lot and its short-dated bonds hardly at all. If a risk falls beyond the bond’s maturity, it is mainly a refinancing question for lenders.' },
      { key: 'In credit work, turn ESG factors into leverage, coverage and recovery, compare with peers to find a fair spread, and match the timing of the risk to the bond’s maturity.' }
    ] },

    { id: 'green-bonds', h: 'Green bonds and linked bonds', los: [2, 3], blocks: [
      { p: 'Some bonds carry an ESG label. The label tells you something about how the money is used or what the company has promised. It does not, by itself, tell you that the bond is safer.' },
      { def: ['Green bond', 'A bond whose proceeds are set aside for projects with environmental benefits, such as renewable power or efficient buildings. In most cases the issuer repays it from its general cash flow, so it ranks equally with the issuer’s ordinary bonds of the same seniority.'] },
      { table: { caption: 'Labelled bonds compared', head: ['Type', 'What is promised', 'Is spending restricted?'], rows: [
        ['Green bond', 'Proceeds fund environmental projects', 'Yes'],
        ['Social bond', 'Proceeds fund social projects, such as affordable housing', 'Yes'],
        ['Sustainability bond', 'Proceeds fund a mix of the two', 'Yes'],
        ['Sustainability-linked bond', 'The issuer aims to meet company-wide targets; the coupon usually steps up if it misses', 'No'],
        ['Transition bond', 'Proceeds help a high-emission company cut emissions', 'Usually']
      ] } },
      { p: 'Widely used voluntary principles ask a green bond issuer for four things: a clear use of proceeds, a process for choosing projects, tracking of the money, and regular reporting. An outside reviewer often gives an opinion. Most breaches of these promises are not a default, so the investor’s protection is reputation rather than law. That leaves room for **greenwashing**, for example relabelling projects that would have gone ahead anyway.' },
      { h3: 'The greenium' },
      { p: 'If many investors want labelled bonds and few exist, the green bond may trade at a slightly lower yield than a matching ordinary bond from the same issuer. The gap is called the **greenium**. It is a cheaper cost of debt for the issuer and a lower return for the buyer. It is usually small, varies over time, and can be zero.' },
      { worked: { title: 'Worked example: pricing Caldermoor’s green bond', setup: 'Caldermoor borrows $300 million for its cleaner kilns. Its ordinary 5-year bond yields 5.00%. A green bond with the same rank, maturity and 5% annual coupon yields 4.92%.',
        steps: [
          'Greenium: `5.00% − 4.92% = 0.08%`, or 8 basis points',
          'Saving a year for the issuer if it borrows at the lower rate, in $ million: `300 × 0.08% = 0.24`',
          'Price of the 5% green bond: `N = 5`, `PMT = 5`, `FV = 100`, yield 4.92%, which gives **100.35**'
        ],
        answer: 'The investor pays 0.35 more per 100 for the label. Both bonds have the same issuer and rank, so they carry the same default risk. The issuer’s $0.24 million saving must also cover the cost of review and reporting.' } },
      { worked: { title: 'Worked example: a linked bond that misses its target', setup: 'Instead, Caldermoor issues $300 million of sustainability-linked bonds. The coupon rises by 0.25% if emissions per tonne of cement are not cut by a set date.',
        steps: [
          'Extra interest a year after a miss, in $ million: `300 × 0.25% = 0.75`',
          'Compared with year 3 EBITDA of 208.2: `0.75 ÷ 208.2 = 0.36%`'
        ],
        answer: 'The penalty is tiny next to the cost of new kilns, so it gives the company little reason to act. Judge such bonds by how ambitious the target is and whether the step-up hurts. Note the odd effect for the holder, too: the bond pays more when the company does worse on its target.' } },
      { p: 'How should an analyst treat a green bond? Analyse the issuer first, exactly as for an ordinary bond. Then ask three extra questions. Are the projects real and additional? Is the greenium fair for this mandate? Do the projects improve the issuer’s own credit? For Caldermoor the last answer may be yes, because cleaner kilns cut the future carbon bill. That benefit goes to all of its lenders, not only to the holders of the green bond.' },
      { trap: 'A green label does not lower default risk or give a claim on the green project’s assets, unless the documents say so. A question that calls a green bond "safer because it funds clean projects" is wrong for a normal general-obligation issue.' },
      { key: 'A green bond restricts how money is spent, a sustainability-linked bond changes what is paid; in both, the credit risk is the issuer’s.' }
    ] }
  ],
  recap: [
    'ESG integration adds material environmental, social and governance factors to ordinary valuation and credit work; it is not the same as excluding companies.',
    'Dispersed votes leave managers strong and shareholders weak; concentrated votes leave the controller strong and the minority weak.',
    'Cash flow rights in a pyramid are the product of the stakes down the chain, while control passes down whole.',
    'Dual-class shares, pyramids and cross-holdings widen the gap between control and ownership, which strengthens the motive for tunnelling.',
    'Families, banks, governments, institutions, group companies, private equity, foreign investors and managers each bring different aims, so ask what the holder wants.',
    'Proxy contests and takeovers discipline managers only where no one controls the vote.',
    'Judge a board on leadership, true independence, committees, skills, time and results, and re-count independence yourself.',
    'Good pay plans use long-term measures that executives cannot engineer, and good voting rights let minority owners act.',
    'A factor is financially material if it can change cash flows or the cost of capital, which depends on industry, place and time horizon.',
    'ESG scores differ because providers choose different topics, measures and weights, so use the underlying data.',
    'Put effects you can size into cash flows, use the discount rate or multiple for those you cannot, and never count one risk twice.',
    'Permanent ESG costs dominate value because they run through the terminal value; one-off spending should be kept out of it.',
    'Scenario analysis suits linked, policy-driven uncertainty and shows the range, not only the average.',
    'Credit analysts focus on downside, maturity and recovery; a green bond normally carries the same default risk as the issuer’s ordinary bonds.'
  ],
  formulas: [
    ['Cash flow rights in a pyramid', 'Cash flow rights = w₁ × w₂ × ... × w_n'],
    ['Shares that guarantee d seats (cumulative voting)', 'Shares needed = N × d ÷ (D + 1) + 1'],
    ['Net carbon cost', 'Net carbon cost = (Emissions − Free allowances) × Carbon price × (1 − Pass-through rate)'],
    ['Expected cost of a one-off event', 'Expected cost = Probability × Cost if it happens'],
    ['Firm value', 'Firm value = Σ_(t=1)^3 FCFF_t ÷ (1 + WACC)^t + TV_3 ÷ (1 + WACC)^3'],
    ['Terminal value', 'TV_3 = FCFF_4 ÷ (WACC − g)']
  ],
  glossary: [
    ['Dispersed ownership', 'Many shareholders, none able to control the company alone.'],
    ['Concentrated ownership', 'One shareholder or group can control the company.'],
    ['Cash flow rights', 'The claim on dividends and on what is left if the company is wound up.'],
    ['Vertical ownership (pyramid)', 'A chain of holding companies through which a controller at the top controls companies further down.'],
    ['Horizontal ownership', 'Companies with business links hold shares in one another.'],
    ['Dual-class shares', 'Share classes that carry different numbers of votes.'],
    ['Tunnelling', 'Moving value from a company to its controller through deals on unfair terms.'],
    ['Related-party transaction', 'A deal between the company and someone with influence over it.'],
    ['Majority of the minority', 'A vote in which the interested controller does not take part.'],
    ['Two-tier board', 'A management board that runs the company and a separate supervisory board that oversees it.'],
    ['Proxy contest', 'A campaign by a shareholder to win other holders’ votes and elect its own directors.'],
    ['Comply or explain', 'A code approach under which a company may depart from a rule if it gives reasons.'],
    ['Clawback', 'The right to take back pay after a restatement or misconduct.'],
    ['Say on pay', 'A shareholder vote on executive pay, advisory or binding.'],
    ['Financial materiality', 'The test of whether a factor could change cash flows or the cost of capital by enough to matter.'],
    ['Double materiality', 'Looking both at what affects the company and at what the company does to the world.'],
    ['Physical risk', 'Loss caused by the climate itself, such as floods or heat.'],
    ['Transition risk', 'Loss caused by the move to a lower-carbon economy, such as carbon prices.'],
    ['Scope 1, 2 and 3 emissions', 'Direct emissions, emissions from purchased energy, and all other emissions in the value chain.'],
    ['Stranded asset', 'An asset that loses much of its value early because rules, technology or demand change.'],
    ['Pass-through rate', 'The share of a cost increase that a company recovers through higher prices.'],
    ['Green bond', 'A bond whose proceeds are set aside for environmental projects.'],
    ['Sustainability-linked bond', 'A bond whose payments change if the issuer misses stated targets.'],
    ['Greenium', 'The lower yield on a green bond compared with a matching ordinary bond.'],
    ['Greenwashing', 'Environmental claims that sound better than the facts support.']
  ],
  checks: [
    ['60*0.55*0.52', '17.16'], ['52-60*0.55*0.52', '34.84'], ['100*(1-0.6*0.55*0.52)', '82.84'],
    ['(15+27)/80*100', '52.5'], ['10*10/(10*10+90)*100', '52.63'], ['(100/190)/(10/100)', '5.26'],
    ['(52+14)/(52+40)*100', '71.74'], ['14/(14+26)*100', '35.00'],
    ['200/92', '2.17'], ['(100/92-1)*100', '8.70'], ['100/(9+1)', '10'],
    ['5/9*100', '55.6'], ['2/9*100', '22.2'], ['2/3*100', '66.7'], ['28*0.85', '23.80'], ['14*0.85', '11.9'],
    ['80*.5+60*.3+30*.2', '64'], ['80*.2+60*.3+30*.5', '49'], ['6e6/1000', '6,000'], ['4.5e6/900', '5,000'], ['6/10', '0.600'], ['4.5/7.2', '0.625'],
    ['1200e6*2.5/1000*(4-1.5)/1e6', '7.5'], ['7.5/150*100', '5'], ['1200*0.3/6*0.4', '24'], ['24/150*100', '16'],
    ['350*6', '2,100'], ['(2100/4000-1)*100', '−47.5'], ['(600/2500-1)*100', '−76.0'],
    ['40000*0.15', '6,000'], ['24/2400*100', '1.0'], ['24/96*100', '25'], ['0.2*90', '18'],
    ['(0.15*0.75-0.03)*100', '8.25'], ['1000*1.04**2', '1,081.6'], ['1000*1.04**3', '1,124.9'],
    ['1040*0.0825', '85.80'], ['1081.6*0.0825', '89.23'], ['1124.864*0.0825', '92.80'], ['1124.864*0.0825*1.03/0.05', '1,911.7'],
    ['1040*0.0825/1.08', '79.44'], ['1081.6*0.0825/1.08**2', '76.50'], ['1124.864*0.0825/1.08**3', '73.67'], ['1124.864*0.0825*1.03/0.05/1.08**3', '1,517.6'],
    ['82.5*[1,2,3].reduce((s,t)=>s+(1.04/1.08)**t,0)+82.5*1.04**3*1.03/0.05/1.08**3', '1,747.2'],
    ['(82.5*[1,2,3].reduce((s,t)=>s+(1.04/1.08)**t,0)+82.5*1.04**3*1.03/0.05/1.08**3-600)/50', '22.94'],
    ['(22.9438/18-1)*100', '27'], ['1.5*60*0.4*0.75', '27.0'], ['1.0*55*0.4*0.75', '16.5'], ['0.5*50*0.4*0.75', '7.5'],
    ['85.8-7.5-40', '38.30'], ['89.232-16.5-40+3', '35.73'], ['92.80128-27-40+6', '31.80'], ['92.80128-27+6', '71.80'], ['71.80128*1.03/0.05', '1,479.1'],
    ['38.3/1.08', '35.46'], ['35.732/1.08**2', '30.63'], ['31.80128/1.08**3', '25.24'], ['71.80128*20.6/1.08**3', '1,174.2'],
    ['38.3/1.08+35.732/1.08**2+(31.80128+71.80128*20.6)/1.08**3', '1,265.5'],
    ['(38.3/1.08+35.732/1.08**2+(31.80128+71.80128*20.6)/1.08**3-600)/50', '13.31'], ['(1-13.3101/22.9438)*100', '42'],
    ['(7.5/1.08+16.5/1.08**2+27*21.6/1.08**3)/50', '9.68'], ['40*(1/1.08+1/1.08**2+1/1.08**3)/50', '2.06'], ['(3/1.08**2+6*21.6/1.08**3)/50', '2.11'],
    ['0.15*1124.864', '168.7'], ['(168.7296-28)/(1124.864+94)*100', '11.5'],
    ['1124.864*0.0825*1.03/0.06', '1,593.1'], ['(85.8/1.09+89.232/1.09**2+(92.80128+92.80128*1.03/0.06)/1.09**3-600)/50', '17.11'],
    ['(38.3/1.09+35.732/1.09**2+(31.80128+71.80128*1.03/0.06)/1.09**3-600)/50', '8.83'],
    ['85.8-1.8*7.5-40', '32.30'], ['89.232-1.8*16.5-40+4.5', '24.03'], ['92.80128-1.8*27-40+9', '13.20'], ['(92.80128-1.8*27+9)*20.6', '1,095.9'],
    ['32.3/1.08+24.032/1.08**2+(13.20128+53.20128*20.6)/1.08**3', '931.0'], ['(32.3/1.08+24.032/1.08**2+(13.20128+53.20128*20.6)/1.08**3-600)/50', '6.62'],
    ['((85.8-3.75-40)/1.08+(89.232-8.25-40+1.5)/1.08**2+(92.80128-13.5-40+3+(92.80128-13.5+3)*20.6)/1.08**3-600)/50', '17.10'],
    ['0.3*17.0961+0.5*13.3101+0.2*6.6198', '13.11'], ['(1-930.988/1747.189)*100', '47'], ['(1-6.6198/22.9438)*100', '71'], ['13.3101+9.6811', '22.99'], ['(22.9912-18)/9.6811', '0.52'],
    ['0.21*1124.864', '236.2'], ['600/(0.21*1124.864)', '2.54'], ['0.21*1124.864/30', '7.9'], ['0.21*1124.864-28', '208.2'], ['720/(0.21*1124.864-28)', '3.46'], ['(0.21*1124.864-28)/36', '5.8'],
    ['5*(1-1.058**-5)/0.058+100*1.058**-5', '96.61'], ['5*(1-1.058**-2)/0.058+100*1.058**-2', '98.53'], ['5*(1-1.058**-10)/0.058+100*1.058**-10', '94.06'],
    ['5*(1-1.058**-5)/0.058+100*1.058**-5-100', '−3.39'], ['5*(1-1.058**-2)/0.058+100*1.058**-2-100', '−1.47'], ['5*(1-1.058**-10)/0.058+100*1.058**-10-100', '−5.94'],
    ['300*0.0008', '0.24'], ['5*(1-1.0492**-5)/0.0492+100*1.0492**-5', '100.35'], ['300*0.0025', '0.75'], ['0.75/208.221*100', '0.36']
  ]
});
