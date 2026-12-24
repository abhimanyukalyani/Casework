/* Level I Corporate Finance: reading pages (readings not already taught by a hands-on topic). Written for this site. */
(function () {
  'use strict';
  const Rd = window.Reading;

  Rd({
    id: 'r1-corp-01',
    walk: { intro: "A two-person design studio wants to take outside investors.", steps: ["Today: a general partnership, so both partners have unlimited liability.", "Need: investors want limited liability and shares they can sell later.", "Choice: form a private company; investors buy shares.", "Trade-off: more rules and reporting, and profits paid out are taxed twice."] },
    struggle: 'Several legal forms that differ on five or six features at once: liability, taxes, ownership, control and access to money.',
    flow: 'A business picks a legal form. That choice decides who owns it, who is liable for its debts, how it is taxed and how easily it can raise money. Listing on an exchange is the last step, and it changes who the owners are and how they can sell.',
    ideas: [
      { h: 'Sole proprietorship and general partnership',
        p: 'A sole proprietor owns and runs the business alone; a general partnership has two or more owners who share it. Owners keep all profits, pay tax on them as personal income, and have unlimited liability: their own savings and homes can be taken to pay the business’s debts.',
        eg: 'A neighbourhood tailor running the shop in his own name is a sole proprietor. If the shop can’t pay the landlord, the landlord can come after the tailor’s savings.',
        trap: 'Unlimited liability is the big drawback, and it also limits how much these businesses can borrow.' },
      { h: 'Limited partnership',
        p: 'A general partner runs the business and has unlimited liability; limited partners put in money, don’t manage, and can lose only what they invested. This is the usual structure for private equity and hedge funds.',
        eg: 'A fund manager (general partner) runs a property fund; doctors and pension funds invest as limited partners.',
        trap: 'Limited partners who start managing the business can lose their limited liability.' },
      { h: 'The corporation: a separate legal person',
        p: 'A company is a legal entity separate from its owners. Shareholders have limited liability, ownership is easily transferred by selling shares, and the company can raise large sums. The cost: owners and managers are often different people (agency problems), and profits may be taxed twice, once as company profit and again as dividends.',
        eg: 'If a listed company goes bankrupt, its shareholders lose what they paid for their shares, but creditors can’t take their homes.',
        trap: 'Double taxation is a feature of most corporations, unlike partnerships whose profits pass through to owners.' },
      { h: 'Public vs private companies',
        p: 'Private companies have few owners, no exchange listing and less disclosure. Public companies list their shares, which gives them liquidity and access to capital but brings strict reporting, more scrutiny and short-term pressure. Companies go public through an IPO, a direct listing or a merger with a listed shell (SPAC).',
        eg: 'A family-owned spice maker stays private to keep control; when it lists, it must publish results every quarter.',
        trap: 'Going private (for example, in a buyout) is the reverse move, often to escape short-term pressure.' }
    ],
    case: {
      title: 'Choosing a form for a growing coffee chain',
      intro: '<p>Two friends run three cafés as a general partnership. They want to open 40 more, which needs ₹30 crore. A private equity fund offers money but wants limited liability and a clear exit. The friends want to keep running the business.</p>',
      qa: [
        { q: 'What is the friends’ biggest personal risk today?', a: '<p><strong>Unlimited liability</strong>: as general partners they are personally liable for all the cafés’ debts, including leases and loans.</p>' },
        { q: 'Which form fixes that and suits the fund?', a: '<p>A <strong>private limited company</strong>: everyone gets limited liability, shares can be issued to the fund, and the friends can stay as directors and managers.</p>' },
        { q: 'What does the company form cost them?', a: '<p>More paperwork and rules, possible <strong>double taxation</strong> of profits paid out as dividends, and sharing control with a new shareholder.</p>' },
        { q: 'How could the fund later exit?', a: '<p>By selling its shares to another buyer, or through an <strong>IPO</strong> if the chain grows large enough to list.</p>' }
      ]
    },
    questions: [
      { stem: 'Which business form gives all owners limited liability and makes ownership easiest to transfer?',
        options: [
          { text: 'A public company', correct: true },
          { text: 'A general partnership', tag: 'misread', why: 'General partners have unlimited liability, and their stakes are hard to transfer.' },
          { text: 'A sole proprietorship', tag: 'misread', why: 'The owner has unlimited liability and can’t easily sell part of the business.' }
        ],
        explain: 'Shares of a listed company can be sold on the exchange, and shareholders’ losses are limited to their investment.' },
      { stem: 'In a limited partnership, who has unlimited liability?',
        options: [
          { text: 'The general partner', correct: true },
          { text: 'The limited partners', tag: 'sign', why: 'Limited partners can lose only what they invested.' },
          { text: 'Nobody', tag: 'formula', why: 'At least one general partner carries unlimited liability.' }
        ],
        explain: 'The general partner runs the business and bears unlimited liability.' },
      { stem: 'A main disadvantage of the corporate form compared with a partnership is:',
        options: [
          { text: 'profits can be taxed twice', correct: true },
          { text: 'owners have unlimited liability', tag: 'sign', why: 'Corporations give owners limited liability; that is an advantage.' },
          { text: 'ownership is hard to transfer', tag: 'sign', why: 'Shares are easy to transfer, especially in a listed company.' }
        ],
        explain: 'Company profits are taxed, then dividends are taxed again in shareholders’ hands.' },
      { stem: 'Compared with a private company, a public company most likely has:',
        options: [
          { text: 'more disclosure requirements and more liquid shares', correct: true },
          { text: 'fewer shareholders and less disclosure', tag: 'sign', why: 'That describes a private company.' },
          { text: 'unlimited liability for its shareholders', tag: 'misread', why: 'Shareholders in both have limited liability.' }
        ],
        explain: 'Listing brings liquidity and capital, at the cost of regular public reporting.' }
    ],
    cards: [
      ['Unlimited liability: which forms', 'Sole proprietorships, general partnerships, and the general partner of a limited partnership.'],
      ['Limited partnership roles', 'General partner runs it, unlimited liability; limited partners invest, don’t manage, limited liability.'],
      ['Main advantages of a corporation', 'Limited liability, easy transfer of ownership, access to large amounts of capital.'],
      ['Main drawbacks of a corporation', 'Agency problems between owners and managers, and double taxation of distributed profits.'],
      ['Ways to go public', 'IPO, direct listing, or merging with a listed shell company (SPAC).']
    ]
  });

  Rd({
    id: 'r1-corp-02',
    walk: { intro: "A company considers a risky new product line financed with debt.", steps: ["Shareholders: gain the upside, lose at most their investment.", "Lenders: get the same interest either way, but face default risk if it fails.", "Employees and suppliers: gain jobs and orders if it works, lose them if it fails.", "So expect lenders to push for covenants, and shareholders to push for the plan."] },
    struggle: 'Each group around a company wants something different, and the same decision can help one group and hurt another.',
    flow: 'A company is a meeting place for people with different stakes. Shareholders and lenders supply money; staff, customers, suppliers and governments supply other things. Understanding what each wants, and how their aims clash, is the base for governance.',
    ideas: [
      { h: 'Shareholders and lenders want different things',
        p: 'Shareholders own what is left after everyone else is paid, so they benefit from growth and can gain from risk. Lenders get fixed payments, so they gain nothing from extra upside and care mainly about being repaid. Riskier strategies shift value from lenders to shareholders.',
        eg: 'A landlord renting you a flat cares only that you pay rent; your flatmate who splits the profit of your side business cares how much it earns.',
        trap: 'Shareholders’ upside is unlimited but their downside is limited to their investment, which is why they may favour risk.' },
      { h: 'Other stakeholders',
        p: 'Managers and directors want pay, security and status. Employees want fair wages, safety and job stability. Customers want quality and fair prices. Suppliers want to be paid on time. Governments and regulators want taxes, law-abiding behaviour and a stable economy. Communities care about jobs and the environment.',
        eg: 'Closing a factory may lift profits for shareholders but hurt workers, the town and local suppliers.',
        trap: 'Stakeholders can also be shareholders: an employee holding shares has two sets of interests.' },
      { h: 'Shareholder theory vs stakeholder theory',
        p: 'Shareholder theory says the company should aim to maximise value for its owners. Stakeholder theory says it should balance the interests of everyone affected. ESG investing pushes companies to consider environmental, social and governance issues, partly because they can affect long-run value.',
        eg: 'Paying staff more than required may cut profits now but reduce turnover and raise productivity later.',
        trap: 'The two theories often agree over the long run; they clash mainly over short-term trade-offs.' },
      { h: 'Investors use their rights in different ways',
        p: 'Equity investors vote at meetings, can engage with management, or sell (“exit”). Debt investors rely on contracts: covenants, collateral and the right to act if payments stop. Activist investors buy stakes to push for change.',
        eg: 'An activist fund buys 5% of a company and campaigns for it to sell an underperforming division.',
        trap: 'Lenders protect themselves mainly through contract terms, not votes.' }
    ],
    case: {
      title: 'A risky bet at a steel company',
      intro: '<p>A steel maker is close to its loan covenants. Management proposes borrowing more to build a new plant using an untested technology. If it works, profits triple; if it fails, the company may default. Its workers’ union wants pay rises, and the local government wants the old plant kept open.</p>',
      qa: [
        { q: 'Why might shareholders like the plan more than lenders?', a: '<p>Shareholders get the upside if it works and lose only their investment if it fails. Lenders get no extra return if it works but face default if it fails.</p>' },
        { q: 'How can lenders protect themselves?', a: '<p>Through the <strong>covenants</strong> in their loans (for example limits on extra debt), collateral, and the right to act if payments stop.</p>' },
        { q: 'Which stakeholders gain and lose from closing the old plant?', a: '<p>Shareholders may gain from lower costs. Workers, local suppliers and the town lose jobs and income; the government loses taxes.</p>' },
        { q: 'How would stakeholder theory approach the decision?', a: '<p>It would weigh the effect on all these groups, not only shareholder value, and look for a plan that balances them, such as phasing the closure and retraining staff.</p>' }
      ]
    },
    questions: [
      { stem: 'Compared with debt holders, equity holders are most likely to prefer:',
        options: [
          { text: 'riskier projects with higher potential payoffs', correct: true },
          { text: 'safer projects that protect fixed payments', tag: 'sign', why: 'That is what lenders prefer, since they gain nothing from extra upside.' },
          { text: 'holding more cash and paying no dividends', tag: 'sign', why: 'Holding cash protects lenders; shareholders often prefer it paid out or invested.' }
        ],
        explain: 'Shareholders keep the upside of risky projects while their losses are capped.' },
      { stem: 'Debt investors mainly protect their interests through:',
        options: [
          { text: 'covenants and collateral in their contracts', correct: true },
          { text: 'votes at the annual general meeting', tag: 'misread', why: 'Lenders usually don’t vote; shareholders do.' },
          { text: 'board seats in every company they lend to', tag: 'formula', why: 'Lenders rarely sit on boards; they rely on contract terms.' }
        ],
        explain: 'Contracts are the lender’s main protection.' },
      { stem: 'Stakeholder theory holds that a company should:',
        options: [
          { text: 'balance the interests of all groups affected by it', correct: true },
          { text: 'maximise value for shareholders only', tag: 'misread', why: 'That is shareholder theory.' },
          { text: 'maximise employee pay', tag: 'misread', why: 'Employees are one stakeholder group among many.' }
        ],
        explain: 'It looks beyond owners to employees, customers, suppliers, lenders, government and the community.' },
      { stem: 'An investor buys a stake in a company and publicly pushes for a change in strategy. This investor is best described as:',
        options: [
          { text: 'an activist investor', correct: true },
          { text: 'a passive index investor', tag: 'misread', why: 'Index investors hold the market and rarely campaign for change.' },
          { text: 'a secured creditor', tag: 'misread', why: 'A creditor lends money; this investor owns shares.' }
        ],
        explain: 'Activists buy stakes to press for change.' }
    ],
    cards: [
      ['Why shareholders may favour risk', 'They keep unlimited upside but can lose only what they invested.'],
      ['How lenders protect themselves', 'Covenants, collateral and their rights if payments stop.'],
      ['Shareholder vs stakeholder theory', 'Maximise owner value vs balance the interests of all affected groups.'],
      ['Main stakeholder groups', 'Shareholders, lenders, managers and directors, employees, customers, suppliers, governments, communities.'],
      ['Three ways equity investors use their rights', 'Vote, engage with management, or sell.']
    ]
  });

  Rd({
    id: 'r1-corp-03',
    walk: { intro: "Checking a company’s governance in four questions.", steps: ["Is the board mostly independent, with a separate chair and CEO?", "Is pay tied to long-run performance?", "Do insiders control votes beyond their stake (dual-class shares)?", "Are there related-party deals or frequent auditor changes?"] },
    struggle: 'Governance is a long list of mechanisms. The way in is the conflicts they are meant to solve.',
    flow: 'Owners and managers are often different people, and their interests don’t match. Governance is the set of rules and bodies that keeps managers working for owners and other stakeholders. Good governance lowers risk and can raise value; weak governance shows up in specific warning signs.',
    ideas: [
      { h: 'The conflicts: principal and agent',
        p: 'Managers (agents) may put their own interests first: empire building, high pay, avoiding risk to keep their jobs, or perks. Controlling shareholders may act against minority shareholders. Shareholders may act against lenders. Each conflict costs the company value.',
        eg: 'A CEO buys a rival to run a bigger company (and earn more), even though the price destroys value for shareholders.',
        trap: 'Conflicts also exist between majority and minority shareholders, not only between owners and managers.' },
      { h: 'The board is the main mechanism',
        p: 'The board appoints and oversees management, sets strategy and pay, and protects shareholders. Independent directors, separate chair and CEO roles, and audit, remuneration and nomination committees all help it challenge management.',
        eg: 'An audit committee of independent directors meets the auditors without managers present, so problems can be raised freely.',
        trap: 'A board full of the CEO’s friends, or a combined CEO and chair, weakens oversight.' },
      { h: 'Other mechanisms',
        p: 'Shareholder votes and meetings, pay linked to long-term performance, disclosure and audits, lender covenants, the market for corporate control (takeovers of badly run firms), and laws and regulators all help align interests.',
        eg: 'Paying a manager in shares that vest over five years ties their reward to long-run results.',
        trap: 'Badly designed pay, such as large options with short horizons, can encourage risk-taking or short-termism.' },
      { h: 'Why governance matters to investors',
        p: 'Weak governance raises the risk of fraud, poor decisions and value-destroying deals, and can mean a higher cost of capital. Warning signs include related-party deals, frequent changes of auditor, opaque accounts, dual-class shares that entrench insiders, and pay unrelated to performance.',
        eg: 'A company that buys supplies from a firm owned by the CEO’s brother at above-market prices is shifting value away from other shareholders.',
        trap: 'Strong governance doesn’t guarantee good results, but weak governance is a lasting source of risk.' }
    ],
    case: {
      title: 'A board in name only',
      intro: '<p>A listed retailer’s founder is both chair and CEO and controls 52% of the votes through special shares, though he owns only 20% of the capital. Six of the eight directors worked for him before. The company rents its stores from a property firm owned by his family. His bonus is based on yearly sales growth.</p>',
      qa: [
        { q: 'Name three governance weaknesses.', a: '<p>Combined <strong>chair and CEO</strong>; a board that is <strong>not independent</strong>; <strong>dual-class shares</strong> that give him control beyond his economic stake. The family property deals are <strong>related-party transactions</strong>.</p>' },
        { q: 'Who is most at risk, and from what?', a: '<p><strong>Minority shareholders</strong>: the founder can push through decisions, such as high rents to his family’s firm, that benefit him at their expense.</p>' },
        { q: 'What is wrong with his bonus?', a: '<p>Rewarding <strong>sales growth</strong> can encourage growth at any cost, such as opening unprofitable stores. Pay tied to long-run returns would align better.</p>' },
        { q: 'Suggest two fixes.', a: '<p>Appoint a majority of <strong>independent directors</strong> with an independent chair, and have independent directors review and approve all related-party deals.</p>' }
      ]
    },
    questions: [
      { stem: 'Which is most likely to weaken board oversight of management?',
        options: [
          { text: 'The CEO also serves as chair of the board', correct: true },
          { text: 'An audit committee made up of independent directors', tag: 'sign', why: 'An independent audit committee strengthens oversight.' },
          { text: 'Directors elected each year', tag: 'sign', why: 'Annual elections make directors more accountable to shareholders.' }
        ],
        explain: 'When one person runs the company and chairs the board that oversees it, oversight weakens.' },
      { stem: 'A controlling shareholder causes the company to buy goods from his own business at inflated prices. This is a conflict between:',
        options: [
          { text: 'controlling and minority shareholders', correct: true },
          { text: 'shareholders and lenders', tag: 'misread', why: 'The value is moving from other shareholders to the controller, not from lenders.' },
          { text: 'managers and employees', tag: 'misread', why: 'This is about ownership interests, not staff.' }
        ],
        explain: 'Related-party deals can shift value from minority owners to the controller.' },
      { stem: 'Which pay design best aligns managers with long-term shareholders?',
        options: [
          { text: 'Shares that vest over several years, tied to long-run returns', correct: true },
          { text: 'A bonus based on this year’s revenue growth', tag: 'formula', why: 'Short-term revenue targets can reward growth that destroys value.' },
          { text: 'A fixed salary with no performance link', tag: 'formula', why: 'A fixed salary gives no incentive to create value.' }
        ],
        explain: 'Long vesting periods tie managers’ wealth to lasting results.' },
      { stem: 'The market for corporate control acts as a governance mechanism because:',
        options: [
          { text: 'badly run companies become takeover targets', correct: true },
          { text: 'it requires every company to have independent directors', tag: 'misread', why: 'That is a listing or legal rule, not the takeover market.' },
          { text: 'it guarantees managers long job security', tag: 'sign', why: 'It does the opposite: the threat of takeover puts managers’ jobs at risk.' }
        ],
        explain: 'The threat of a takeover and replacement pushes managers to run the company well.' }
    ],
    cards: [
      ['Principal-agent problem', 'Managers (agents) may act in their own interest rather than the owners’ (principals’).'],
      ['Signs of an independent board', 'Mostly independent directors, separate chair and CEO, independent audit, pay and nomination committees.'],
      ['Governance red flags', 'Related-party deals, dual-class shares, auditor changes, opaque accounts, pay unlinked to performance.'],
      ['Market for corporate control', 'Takeovers of badly run firms; the threat disciplines managers.'],
      ['Why governance matters to investors', 'Weak governance raises the risk of fraud and value-destroying decisions, and can raise the cost of capital.']
    ]
  });

  Rd({
    id: 'r1-corp-06',
    walk: { intro: "A company is half debt and half equity. Debt costs 8% before tax, equity 14%, tax rate 30%.", steps: ["After-tax cost of debt: 8% × (1 − 0.30) = 5.6%.", "Weighted debt: 0.5 × 5.6% = 2.8%.", "Weighted equity: 0.5 × 14% = 7%.", "WACC: 2.8% + 7% = <b>9.8%</b>."], end: "Only the debt gets the tax adjustment, because only interest is tax-deductible." },
    struggle: 'Modigliani-Miller sounds abstract, and it is easy to forget which version (with or without taxes) says what.',
    flow: 'Start with the cost of each source of money and blend them into the weighted average cost of capital. Then ask whether the mix matters: in a perfect world it doesn’t; with taxes, debt helps; with the costs of financial distress, too much debt hurts. The best mix sits in between.',
    ideas: [
      { h: 'The weighted average cost of capital (WACC)',
        p: 'WACC = (weight of debt × cost of debt × (1 − tax rate)) + (weight of equity × cost of equity). Interest is tax-deductible, so debt’s after-tax cost is lower. Use market values for the weights where you can.',
        eg: 'A company funded 40% by loans at 7% and 60% by shareholders expecting 12%, with a 25% tax rate, has a WACC of 0.4 × 7% × 0.75 + 0.6 × 12% = 9.3%.',
        trap: 'Only debt gets the tax adjustment. Equity returns are not tax-deductible.' },
      { h: 'Modigliani-Miller without taxes: the mix doesn’t matter',
        p: 'In a perfect market (no taxes, no costs of distress, same borrowing rates for all), a company’s value is the same whatever its mix of debt and equity (Proposition I). Adding debt makes equity riskier, so the cost of equity rises in step (Proposition II): re = r₀ + (r₀ − rd) × D/E, and WACC stays the same.',
        eg: 'Cutting a pizza into more slices doesn’t make it bigger. Splitting cash flows between lenders and owners doesn’t change their total.',
        trap: 'Cheaper debt doesn’t lower WACC here, because the cost of equity rises to offset it.' },
      { h: 'With taxes: debt adds a tax shield',
        p: 'With corporate taxes, interest saves tax, so value rises with debt: value levered = value unlevered + tax rate × debt. The cost of equity still rises with debt, but more slowly: re = r₀ + (r₀ − rd)(1 − t) × D/E. WACC falls as debt rises.',
        eg: 'A company worth ₹500 crore with no debt that borrows ₹200 crore at a 25% tax rate is worth about ₹500 + 0.25 × 200 = ₹550 crore.',
        trap: 'Taken alone, this would suggest 100% debt is best; the next idea explains why it isn’t.' },
      { h: 'Costs of financial distress and the optimal structure',
        p: 'More debt raises the chance and cost of distress: lost customers and suppliers, legal fees, forced asset sales, and managers passing up good projects. The static trade-off theory says the best mix is where the extra tax saving from more debt just equals the extra expected cost of distress.',
        eg: 'A household can borrow a little to buy a home cheaply; borrow too much and one job loss leads to a forced sale at a bad price.',
        trap: 'Companies with stable cash flows and tangible assets can carry more debt than young tech firms with volatile earnings.' },
      { h: 'Pecking order and signalling',
        p: 'Managers know more than investors. Pecking order theory says companies prefer internal cash first, then debt, and issue new equity last, because issuing shares signals that managers think the shares are overvalued. Share prices often fall when a new share issue is announced.',
        eg: 'If a seller suddenly wants to sell you their used car, you wonder what they know that you don’t.',
        trap: 'Pecking order: retained earnings, then debt, then new equity.' }
    ],
    case: {
      title: 'Should Konkan Foods borrow more?',
      intro: '<p style="margin-top:0">Konkan Foods is funded <strong>40%</strong> by debt costing <strong>7%</strong> before tax and <strong>60%</strong> by equity costing <strong>12%</strong>. The tax rate is <strong>25%</strong>. With no debt it would be worth <strong>₹500 crore</strong>. Give answers to two decimals where needed.</p>',
      steps: [
        { ask: 'After-tax cost of debt?', unit: ' %', ans: 5.25, tol: 0.01, dp: 2, wrong: [{ v: 7, tol: 0.01, msg: 'Interest is tax-deductible. Multiply by (1 − 0.25).' }], hint: '7% × (1 − 0.25).', show: '7 × 0.75' },
        { ask: 'WACC?', unit: ' %', ans: 9.3, tol: 0.01, dp: 2, wrong: [{ v: 10, tol: 0.01, msg: 'That uses the pre-tax cost of debt. Use 5.25% for debt.' }], hint: '0.4 × 5.25% + 0.6 × 12%.', show: '2.10 + 7.20' },
        { ask: 'Konkan has ₹200 crore of debt. Under MM with taxes, its value (₹ crore)?', ans: 550, tol: 0.5, dp: 0, wrong: [{ v: 500, tol: 0.5, msg: 'That is the value with no debt. Add the tax shield: 0.25 × 200.' }, { v: 700, tol: 0.5, msg: 'Add the tax shield on the debt, not the debt itself: 0.25 × 200.' }], hint: 'Unlevered value + tax rate × debt.', show: '500 + 0.25 × 200' },
        { ask: 'Ignore taxes. Unlevered cost of capital is 10%, debt costs 6% and D/E is 0.5. Cost of equity under MM Proposition II?', unit: ' %', ans: 12, tol: 0.01, dp: 2, wrong: [{ v: 11.5, tol: 0.01, msg: 'That applies the tax version. Here there are no taxes, so leave out (1 − t).' }], hint: 'r₀ + (r₀ − rd) × D/E.', show: '10 + (10 − 6) × 0.5' }
      ],
      done: 'Debt’s tax shield lifts Konkan’s value by ₹50 crore, but each extra rupee of debt also raises the chance of distress. The best mix is where those two effects balance.'
    },
    questions: [
      { stem: 'A company is 30% debt at a pre-tax cost of 8% and 70% equity at a cost of 11%. The tax rate is 30%. Its WACC is closest to:',
        options: [
          { text: '9.38%', correct: true },
          { text: '10.10%', tag: 'formula', why: 'This uses the pre-tax cost of debt. Multiply 8% by (1 − 0.30) first.' },
          { text: '7.07%', tag: 'formula', why: 'This also applies the tax adjustment to equity. Only debt is tax-deductible.' }
        ],
        explain: '0.3 × 8% × 0.7 + 0.7 × 11% = 1.68% + 7.70% = 9.38%.' },
      { stem: 'Under Modigliani-Miller with no taxes, increasing a company’s debt:',
        options: [
          { text: 'raises the cost of equity and leaves WACC unchanged', correct: true },
          { text: 'lowers WACC because debt is cheaper than equity', tag: 'formula', why: 'The cost of equity rises enough to offset the cheaper debt, so WACC is unchanged.' },
          { text: 'lowers the cost of equity', tag: 'sign', why: 'More debt makes equity riskier, so its required return rises.' }
        ],
        explain: 'Proposition II: equity gets riskier as debt rises, keeping WACC and value constant.' },
      { stem: 'According to the pecking order theory, managers prefer to finance new projects first with:',
        options: [
          { text: 'retained earnings', correct: true },
          { text: 'new equity', tag: 'sign', why: 'New equity comes last, because issuing it signals the shares may be overvalued.' },
          { text: 'new debt', tag: 'formula', why: 'Debt comes second, after internal funds.' }
        ],
        explain: 'Internal funds first, then debt, then new equity.' },
      { stem: 'The static trade-off theory says the optimal capital structure is where:',
        options: [
          { text: 'the extra tax benefit of debt equals the extra expected cost of financial distress', correct: true },
          { text: 'the company has no debt', tag: 'formula', why: 'Some debt adds value through the tax shield.' },
          { text: 'the company is funded entirely by debt', tag: 'formula', why: 'That ignores the rising costs of financial distress.' }
        ],
        explain: 'Debt is added until its marginal tax saving is offset by its marginal distress cost.' }
    ],
    cards: [
      ['WACC formula', 'wd × rd × (1 − t) + we × re. Only debt gets the tax adjustment.'],
      ['MM Proposition I, no taxes', 'Company value doesn’t depend on its mix of debt and equity.'],
      ['MM Proposition II, no taxes', 're = r₀ + (r₀ − rd) × D/E; WACC stays constant.'],
      ['MM with taxes: value', 'Value levered = value unlevered + tax rate × debt.'],
      ['Static trade-off theory', 'Optimal debt balances the tax shield against expected costs of financial distress.'],
      ['Pecking order', 'Retained earnings first, then debt, then new equity.']
    ]
  });

  Rd({
    id: 'r1-corp-07',
    walk: { intro: "A gym charges ₹2,000 a month, spends ₹4,000 in ads to win each member, earns a 50% margin, and members stay 10 months.", steps: ["Monthly margin per member: 50% × 2,000 = ₹1,000.", "Lifetime margin: 1,000 × 10 = ₹10,000.", "After the cost of winning them: 10,000 − 4,000 = ₹6,000 per member.", "If members stayed only 4 months, each would be worth zero."] },
    struggle: 'Describing a business model clearly, and seeing which features make profits last.',
    flow: 'Ask who the customer is and what problem the company solves for them, how it delivers and prices that, and how it makes money. Then ask what protects those profits, and what changes could break the model.',
    ideas: [
      { h: 'The parts of a business model',
        p: 'A business model explains who the customers are, what value the company offers them (the value proposition), how it reaches them (channels), how it prices, what it needs to do it (key assets, partners and activities) and how its costs behave.',
        eg: 'A gym sells fitness to local residents through a building, trainers and equipment, priced as a monthly membership.',
        trap: 'A good product isn’t a business model; you also need a way to reach customers and make money from them.' },
      { h: 'Ways to price and earn',
        p: 'Common patterns include one-off sales, subscriptions, pay-per-use, freemium (free basic service with paid extras), razor-and-blade (cheap device, profitable refills), marketplaces that take a commission, and licensing.',
        eg: 'A printer sold near cost with expensive ink cartridges is a razor-and-blade model; a music app with a free tier and a paid tier is freemium.',
        trap: 'Recurring revenue (subscriptions) is usually more predictable, and valued more highly, than one-off sales.' },
      { h: 'Network effects and scale',
        p: 'A product has network effects when it becomes more valuable as more people use it, such as a payments app or a marketplace. These, along with economies of scale, can make the leader hard to catch.',
        eg: 'A food-delivery app with more restaurants attracts more customers, which attracts more restaurants.',
        trap: 'Network effects work in reverse too: as users leave, the product gets less useful and more leave.' },
      { h: 'Unit economics and what protects profits',
        p: 'Look at the profit on each customer or unit: what it costs to win a customer, how much they pay over time, and the margin on each sale. Profits last when something protects them: brand, switching costs, patents, scale or network effects.',
        eg: 'If it costs ₹2,000 in ads to win a subscriber who pays ₹200 a month for five months with a 50% margin, each subscriber loses ₹1,500.',
        trap: 'Fast revenue growth with negative unit economics means the company loses more money as it grows.' }
    ],
    case: {
      title: 'A meal-kit start-up',
      intro: '<p>A meal-kit company delivers recipe boxes on a weekly subscription for ₹1,500 a box. Each box costs ₹1,050 to make and deliver. It spends ₹3,000 in marketing to win each subscriber, and the average subscriber stays for 8 weeks.</p>',
      qa: [
        { q: 'Describe the pricing model.', a: '<p>A <strong>subscription</strong>: recurring weekly boxes, which gives predictable revenue while customers stay.</p>' },
        { q: 'What is the profit from one subscriber over their life, before marketing?', a: '<p>(₹1,500 − ₹1,050) × 8 boxes = <strong>₹3,600</strong>.</p>' },
        { q: 'Is each new subscriber profitable after marketing?', a: '<p>Barely: ₹3,600 − ₹3,000 = <strong>₹600</strong>. If subscribers left after 6 weeks, each would lose money (₹2,700 − ₹3,000).</p>' },
        { q: 'What would make this model more durable?', a: '<p>Keeping subscribers longer (lower churn), lowering the cost of winning them through referrals, or building a brand or switching costs that let it raise prices.</p>' }
      ]
    },
    questions: [
      { stem: 'A company sells game consoles near cost and earns most of its profit from game sales. This is best described as a:',
        options: [
          { text: 'razor-and-blade model', correct: true },
          { text: 'freemium model', tag: 'misread', why: 'Freemium gives a basic service away free and charges for extras.' },
          { text: 'marketplace model', tag: 'misread', why: 'A marketplace earns commission by matching buyers and sellers.' }
        ],
        explain: 'A cheap base product with profitable follow-on purchases is razor-and-blade.' },
      { stem: 'A product shows network effects when:',
        options: [
          { text: 'it becomes more valuable as more people use it', correct: true },
          { text: 'its cost per unit falls as output rises', tag: 'formula', why: 'That is economies of scale, a different source of advantage.' },
          { text: 'it is sold through many distribution channels', tag: 'misread', why: 'Channels are about reaching customers, not about value rising with users.' }
        ],
        explain: 'Each new user makes the product more useful to the others.' },
      { stem: 'A subscription business spends ₹4,000 to win each customer, who pays ₹500 a month at a 40% margin and stays 15 months on average. The profit per customer after marketing is closest to:',
        options: [
          { text: '−₹1,000', correct: true },
          { text: '₹3,500', tag: 'formula', why: 'This uses revenue, not margin: 500 × 15 − 4,000. Profit per month is 40% of 500.' },
          { text: '₹3,000', tag: 'formula', why: 'This leaves out the cost of winning the customer.' }
        ],
        explain: '0.4 × 500 × 15 = 3,000 of margin, minus 4,000 to win the customer = −1,000.' },
      { stem: 'Which revenue model is usually the most predictable?',
        options: [
          { text: 'Subscriptions', correct: true },
          { text: 'One-off product sales', tag: 'formula', why: 'One-off sales depend on winning new orders each period.' },
          { text: 'Project-based contracts', tag: 'formula', why: 'Projects end and have to be replaced.' }
        ],
        explain: 'Recurring payments from existing customers make revenue easier to forecast.' }
    ],
    cards: [
      ['Parts of a business model', 'Customers, value proposition, channels, pricing, key assets and partners, cost structure.'],
      ['Razor-and-blade model', 'Sell the base product cheaply; profit from the follow-on purchases.'],
      ['Network effects', 'The product becomes more valuable as more people use it.'],
      ['Unit economics', 'Profit per customer or unit: lifetime margin minus the cost of winning the customer.'],
      ['What protects profits', 'Brand, switching costs, patents, scale and network effects.']
    ]
  });
})();
