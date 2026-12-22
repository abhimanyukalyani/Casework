/* Level I Corporate Issuers, Learning Module 1: Organizational Forms, Corporate Issuer Features, and Ownership.
   Original teaching text written for this site. */
LESSON('r1-corp-01', {
  minutes: 80,
  why: 'Before you can analyse a company’s shares or bonds, you need to know what a company is, who owns it, who runs it and who pays when things go wrong. This chapter follows one small business from a single owner to a stock exchange listing and back into private hands. On the way you learn the forms a business can take, what makes the corporation special, and how public companies differ from private ones. The rest of Corporate Issuers, and much of equity and fixed income, builds on these ideas.',
  before: [],
  outcomes: [
    'Compare the forms a business can take (sole proprietorship, general and limited partnership, corporation) by legal identity, link between owners and managers, liability, tax and access to capital',
    'Describe the key features of corporate issuers, including separate legal identity, separation of owners and managers, limited liability, access to outside capital and the taxation of profits',
    'Compare publicly owned and privately owned companies, covering share transfer, share issuance, disclosure, valuation, the ways a company goes public or private, and who its owners are'
  ],
  sections: [
    { id: 'five-questions', h: 'What the legal form of a business decides', los: [0], blocks: [
      { p: 'Tara Quill repairs bicycles in a rented garage. Customers pay, parts have to be bought, and at the end of the month something is left over. Tara is already running a business. What Tara may not have noticed is that the law has quietly put that business in a box with rules attached. The box is the **organisational form**: the legal structure through which a business is owned and run.' },
      { p: 'The form does not change how well Tara fixes a wheel. It changes what happens around the work: who signs the contracts, who pays when a customer sues, how the profit is taxed, and whether a stranger can buy a slice of the business. For an investor these are not small print. They decide what you own, what you can lose and how you get out.' },
      { p: 'Every form in this chapter can be described by the answers to the same five questions. Learn the questions first and the comparison table later almost writes itself.' },
      { table: { caption: 'Five questions to ask of any business form', head: ['Feature', 'Question', 'Why it matters'], rows: [
        ['Legal identity', 'Is the business a separate “person” in law, or is it simply its owner?', 'Decides who owns the assets, signs contracts and gets sued'],
        ['Owner-manager link', 'Do the owners run it themselves?', 'Decides who is in control and whether managers may act against owners'],
        ['Owner liability', 'Can owners lose more than they put in?', 'Decides the worst case for an investor'],
        ['Taxation', 'Is profit taxed once or twice, and in whose hands?', 'Decides how much profit owners keep'],
        ['Access to capital', 'Where can money to grow come from?', 'Decides how large the business can become']
      ] } },
      { def: ['Liability', 'A legal duty to pay. In this chapter “the owners’ liability” means how much of the business’s debts and damages the owners must meet from their own pockets.'] },
      { p: 'Two more words appear everywhere. **Capital** is money put to work in a business. It comes as **equity** (money from owners, who share in whatever is left after everyone else is paid) or **debt** (money from lenders, who are promised interest and their money back). An **issuer** is any organisation that sells securities such as shares and bonds to investors to raise capital. A **corporate issuer** is a company that does so.' },
      { p: 'We will follow Tara’s business, Fennmark Cycles, through the whole chapter. It starts with one owner, takes a partner, becomes a company, lists on a stock exchange and is finally bought out. Laws differ from country to country, and so do the names of the forms. What follows is the general pattern, which is what the exam tests.' },
      { key: 'A business form is a set of answers to five questions: legal identity, owner-manager link, liability, tax and access to capital.' }
    ] },

    { id: 'sole-proprietorship', h: 'The sole proprietorship: the owner is the business', los: [0], blocks: [
      { p: 'The simplest form is the one Tara has by default. A **sole proprietorship** (also called a sole trader) is a business owned and run by one person, with no legal separation between the two. There is little or nothing to file to create it. When the person starts trading, the business exists.' },
      { list: [
        '**Legal identity**: none of its own. The business is an extension of its owner. Tara owns the tools, signs the lease and is the one who gets sued.',
        '**Owner-manager link**: the same person. Tara has full control and nobody to answer to.',
        '**Liability**: unlimited. If the business cannot pay its debts, Tara’s savings, car and home are exposed.',
        '**Taxation**: once. The profit counts as Tara’s personal income and is taxed at Tara’s personal rate, whether or not Tara takes the cash out.',
        '**Access to capital**: narrow. Money comes from Tara’s own savings, reinvested profits and personal or small business loans. No outsider can own a share, because then there would be more than one owner.'
      ] },
      { def: ['Unlimited liability', 'The owner is responsible for all the debts of the business, even beyond the amount invested, and creditors can claim against the owner’s personal assets.'] },
      { p: 'A **creditor** is anyone the business owes money to: a bank, a supplier, a landlord, a customer who has won damages. Unlimited liability means creditors do not have to stop at the workshop door.' },
      { worked: { title: 'Worked example: what unlimited liability costs Tara', setup: 'Tara put $40,000 of savings into the business and borrowed $60,000 from a bank. A frame Tara built then fails and a court awards the injured rider $150,000. If everything in the business is sold it fetches $90,000. Outside the business Tara has a home and savings worth $200,000 in total. There is no insurance.',
        steps: [
          'Add up what the business owes: `$60,000 + $150,000 = $210,000`',
          'Sell the business assets for $90,000 and pay the creditors with it',
          'Work out what is still unpaid: `$210,000 − $90,000 = $120,000`',
          'Creditors claim that amount from Tara’s personal wealth: `$200,000 − $120,000 = $80,000` is left',
          'Tara’s total loss is the $40,000 put in plus the $120,000 paid from outside: `$40,000 + $120,000 = **$160,000**`'
        ],
        answer: 'Tara invested $40,000 and lost $160,000, four times as much. That is what “unlimited” means. Keep these numbers: we will run the same disaster through a company later.' } },
      { p: 'There is one more weakness. Because the business is the person, it normally ends when the person dies, retires or walks away. The assets can be sold or left to someone, but the new owner starts a new business.' },
      { trap: 'Do not read “taxed once” as “lightly taxed”. A sole proprietor with a high income may face a high personal rate on every dollar of profit, including profit left in the business.' },
      { key: 'A sole proprietorship is easy to start and taxed once, but the owner has unlimited liability and growth is limited to what one person can fund.' }
    ] },

    { id: 'general-partnership', h: 'The general partnership: shared money, shared risk', los: [0], blocks: [
      { p: 'Fennmark is busy and Tara cannot cope alone. Idris Vance, a frame designer, joins with money and skill. Two people who go into business together to make a profit have a **general partnership**: a business with two or more owners, called **partners**, who share the running of the business, its profits and its debts.' },
      { p: 'The partners normally write down their deal in a **partnership agreement**: how much each puts in, how profits and losses are shared, who decides what, and what happens when someone leaves. The agreement binds the partners to each other. It does not limit what outsiders can claim.' },
      { p: 'On the five questions a general partnership looks like a sole proprietorship with more people in it. Owners are the managers. Profit passes straight through to the partners and is taxed once, as their personal income. Liability is unlimited. Capital is wider than one person’s savings, but still limited to what the partners own and can borrow. Whether the partnership is a separate legal person varies between countries, but it does not protect the partners.' },
      { eg: 'Think of friends sharing a restaurant bill with one card machine. If one friend’s card is declined, the restaurant does not accept “I already paid my third”. It wants the whole bill from whoever can pay, and leaves the friends to sort it out between themselves.' },
      { p: 'That is the sting in a general partnership. Partners are usually liable **jointly**: each one can be made to pay for the whole of what the business owes, including debts created by another partner acting for the firm. Your worst case depends on your partner’s honesty, judgement and bank balance as well as your own.' },
      { worked: { title: 'Worked example: sharing the profit, then sharing the loss', setup: 'Tara puts in $60,000 and Idris $40,000, and they agree to share profits and losses 60:40. In a good year profit is $150,000. In a later bad year the firm closes owing $300,000 with assets that fetch $180,000, and by then Tara’s personal wealth is only $30,000.',
        steps: [
          'Good year, Tara: `60% × $150,000 = $90,000`. Idris: `40% × $150,000 = $60,000`. Each pays personal tax on that share',
          'Bad year, unpaid debts: `$300,000 − $180,000 = $120,000`',
          'By the agreement Tara should cover `60% × $120,000 = $72,000` and Idris `40% × $120,000 = $48,000`',
          'Tara can pay only $30,000, so the creditors turn to Idris for the rest: `$120,000 − $30,000 = **$90,000**`',
          'Idris has paid `$90,000 − $48,000 = $42,000` more than the agreed share'
        ],
        answer: 'Idris may claim the extra $42,000 back from Tara under the agreement, but if Tara has nothing the claim is worth nothing. The creditors do not care about the 60:40 split.' } },
      { trap: 'A partnership agreement that says “60:40” sets the split between partners. It does not cap either partner’s liability to outsiders at 60% or 40%.' },
      { key: 'In a general partnership every partner may manage, every partner is taxed on a share of the profit, and every partner can be made to pay all the firm’s debts.' }
    ] },

    { id: 'limited-partnership', h: 'The limited partnership: one side runs it, the other side funds it', los: [0], blocks: [
      { p: 'Now suppose Tara wants $450,000 from five local investors to open a second workshop. They like the idea but do not want to run anything, and they certainly do not want their homes at risk. A **limited partnership (LP)** solves this by having two kinds of partner.' },
      { list: [
        '**General partner (GP)**: at least one is required. The GP runs the business and has unlimited liability.',
        '**Limited partners (LPs)**: they put in money, have no hand in day-to-day management, and can lose only what they invested.'
      ] },
      { p: 'Both kinds share the profit as the partnership agreement says, and the profit still passes through to be taxed once, in the partners’ own hands. The GP usually gets a larger share than its money alone would earn, as payment for doing the work and carrying the risk.' },
      { worked: { title: 'Worked example: profits and losses in a limited partnership', setup: 'Tara is the GP and puts in $50,000. Five limited partners put in $90,000 each. The agreement gives the GP the first 20% of any profit for running the business. The other 80% is shared in line with capital. Take a year with a profit of $200,000, and then a failure with debts of $340,000 and assets worth $100,000.',
        steps: [
          'Total capital: `$50,000 + 5 × $90,000 = $500,000`. The GP put in `$50,000 ÷ $500,000 = 10%` and each limited partner `$90,000 ÷ $500,000 = 18%`',
          'GP’s reward for managing: `20% × $200,000 = $40,000`, which leaves `$200,000 − $40,000 = $160,000`',
          'GP’s share of the rest: `10% × $160,000 = $16,000`, so the GP receives `$40,000 + $16,000 = **$56,000**`',
          'Each limited partner receives `18% × $160,000 = **$28,800**`. Check: `$56,000 + 5 × $28,800 = $200,000`',
          'Failure, unpaid debts: `$340,000 − $100,000 = $240,000`. The GP must pay all of it',
          'Each limited partner loses the $90,000 invested and nothing more'
        ],
        answer: 'The GP earned $56,000 on $50,000 of capital in the good year, but faces the whole $240,000 in the bad one. The limited partners swapped control for a floor under their losses.' } },
      { trap: 'Limited liability for a limited partner comes with a condition: stay out of management. In many places a limited partner who starts running the business can lose the protection.' },
      { p: 'You will meet this form again in alternative investments. Private equity funds, venture capital funds and many real estate funds are set up as limited partnerships: the fund manager is the GP and the investors (pension funds, for example) are the LPs. In practice the GP of a fund is itself a company with limited liability, so that no individual carries the unlimited risk.' },
      { p: 'A related form with a confusing name is the **limited liability partnership (LLP)**, common among lawyers and accountants. The partners do run the firm, yet each is shielded, to a degree set by local law, from debts caused by the other partners’ mistakes. The word order is the clue: in a limited partnership only some partners are protected; in a limited liability partnership all of them get some protection.' },
      { p: 'Partnerships of every kind share a practical drawback. A partner’s stake is hard to sell, since a new partner normally needs the consent of the others, and the firm may have to be reorganised when a partner leaves. That makes the form a poor fit for raising money from thousands of strangers.' },
      { key: 'A limited partnership needs at least one general partner, who manages and has unlimited liability; limited partners only fund it and can lose no more than they invested.' }
    ] },

    { id: 'corporation', h: 'The corporation and the limited company', los: [0, 1], blocks: [
      { p: 'All the forms so far have someone, somewhere, with unlimited liability, and all depend on particular people. The form that removes both problems is the **corporation**, called a limited company in many countries. It is a legal person, created by law, that is separate from the people who own it. Ownership is divided into units called **shares**, and the owners are **shareholders** (or stockholders).' },
      { p: 'A corporation does not come into being by accident, as a sole proprietorship does. The founders file documents with a government authority, which registers the company. The founding documents (called the articles of incorporation, charter or constitution, depending on the country) state its name, its purpose, how many shares it may issue and the basic rules for running it.' },
      { h3: 'Private limited companies and public companies' },
      { p: 'Most legal systems offer a lighter version for small businesses and a heavier one for businesses that want to sell shares widely.' },
      { list: [
        '**Private limited company**: limited liability for all owners, but a cap on the number of owners or limits on selling shares to outsiders. Local names include Ltd, Pvt Ltd, GmbH and SARL.',
        '**Limited liability company (LLC)**: the similar form in the United States. Its owners, called members, have limited liability. By default the profit passes through to them and is taxed once, as in a partnership.',
        '**Public limited company or corporation**: shares can be offered to the general public and traded freely. Local names include plc, AG and SA. The rules on disclosure and governance are the heaviest.'
      ] },
      { p: 'In this chapter “corporation” means a company with a separate legal identity whose own profits are taxed. Some small limited companies are taxed like partnerships instead, and the American LLC is the best-known case.' },
      { table: { caption: 'The corporation on the five questions', head: ['Feature', 'Corporation'], rows: [
        ['Legal identity', 'Separate legal person'],
        ['Owner-manager link', 'Usually separate: owners elect a board, which hires managers'],
        ['Owner liability', 'Limited to the amount invested'],
        ['Taxation', 'Company pays tax on profit; shareholders often pay again on dividends'],
        ['Access to capital', 'Widest: can sell shares and bonds to many investors']
      ] } },
      { p: 'A **dividend** is cash a company pays out to its shareholders from its profits. We come back to its tax later. The next three sections take the five features one at a time, because they are what makes a corporate issuer different, and the exam asks about each.' },
      { p: 'Tara and Idris turn Fennmark into a corporation. They hand over the business and receive 1,000,000 shares: 600,000 for Tara and 400,000 for Idris. From that day the bicycles, the lease and the bank account belong to Fennmark, not to them. They own shares in Fennmark.' },
      { key: 'A corporation is a legal person separate from its owners, created by registration, with ownership split into shares.' }
    ] },

    { id: 'comparison', h: 'The forms side by side', los: [0], blocks: [
      { p: 'Here is the table to know. Read down a column to describe one form. Read across a row to compare forms, which is how exam questions are usually built.' },
      { table: { caption: 'The main business forms compared', head: ['Feature', 'Sole proprietorship', 'General partnership', 'Limited partnership', 'Corporation'], rows: [
        ['Separate legal identity', 'No', 'Usually no', 'Usually no', 'Yes'],
        ['Who runs it', 'The owner', 'The partners', 'The GP only', 'Managers, overseen by a board'],
        ['Owner liability', 'Unlimited', 'Unlimited, shared', 'GP unlimited; LPs limited', 'Limited for all'],
        ['Tax on profit', 'Once, personal', 'Once, personal', 'Once, personal', 'Company level, then often on dividends'],
        ['Sources of capital', 'Owner and small loans', 'Partners and loans', 'GP, LPs and loans', 'Many shareholders and lenders'],
        ['Transfer of ownership', 'Sell the assets', 'Partners must agree', 'Partners must agree', 'Sell the shares'],
        ['Life of the business', 'Ends with the owner', 'Changes with the partners', 'Set by the agreement', 'Unlimited']
      ] } },
      { p: 'Notice the trade. Moving from left to right, owners gain protection and reach more capital. In exchange they give up direct control, accept more rules and may pay a second layer of tax.' },
      { worked: { title: 'Worked example: the same disaster under each form', setup: 'Return to the failed frame. The business owes $210,000 (a $60,000 bank loan and $150,000 of damages), its assets fetch $90,000, and $40,000 of Tara’s money was invested. Who pays the missing $120,000? For the corporation, assume Tara signed no personal guarantee.',
        steps: [
          'Sole proprietorship: Tara pays all $120,000. Total loss `$40,000 + $120,000 = $160,000`',
          'General partnership: Tara and Idris are both liable for the $120,000, and either one can be made to pay it all',
          'Limited partnership with Tara as a limited partner: Tara loses $40,000 and the GP pays the $120,000',
          'Corporation: Tara loses $40,000, the value of the shares. The company has only $90,000 to give, so the creditors lose `$210,000 − $90,000 = **$120,000**`'
        ],
        answer: 'The $120,000 does not vanish under limited liability. It moves from the owners to the creditors. That is why lenders to companies check the books, ask for security and charge for risk.' } },
      { fig: { type: 'bars', title: 'Tara’s loss from the same accident ($ thousand)', unit: '$', items: [['Sole proprietor', 160, 'investment plus 120 from personal wealth'], ['Limited partner', 40, 'investment only'], ['Shareholder', 40, 'investment only']], note: 'Amounts in thousands of dollars. For the last two, the other 120 falls on the general partner or on the creditors.' } },
      { tip: 'Memory aid for liability: ask “who runs it?” In every form except the corporation, whoever is entitled to run the business carries unlimited liability. Limited partners do not run it, so theirs is limited. (Forms such as the LLP and LLC were invented to break this link.)' },
      { key: 'From sole proprietorship to corporation, protection and access to capital grow, while direct control shrinks and rules and tax layers build up.' }
    ] },

    { id: 'legal-identity', h: 'Features one and two: legal identity, and owners who are not managers', los: [1], blocks: [
      { h3: 'A person in the eyes of the law' },
      { p: 'Because a corporation is a legal person, it can do most of the business things a human can. It can own property, sign contracts, borrow, lend, employ people, invest in other companies, sue and be sued, and pay tax. All of this happens in its own name.' },
      { eg: 'When you buy a phone from a large manufacturer and it breaks, your contract is with the company, not with the thousands of people who own its shares. A shareholder is not asked to replace your screen. In the same way, a shareholder cannot walk into the factory and take a phone home as “my property”: the company owns the phones.' },
      { p: 'Three consequences follow. First, **continuity**: the company carries on when shareholders sell, die or fall out. Its life has no set end. Second, **transferability**: ownership changes by handing over shares, without touching the company’s contracts. Third, **location**: a company is registered in one place (its country or state of incorporation), but may operate in many. It must follow the company law of its home and the business laws of every place where it trades.' },
      { h3: 'Owners at a distance' },
      { p: 'Fennmark today has two owners who also run it. A large company may have a hundred thousand shareholders, and they cannot all sit round a table to choose a tyre supplier. So the roles split. This is the **separation of ownership and control**.' },
      { fig: { type: 'flow', title: 'How control passes from owners to managers', steps: [['Shareholders', 'Own the shares and vote for directors'], ['Board of directors', 'Sets direction, hires and oversees managers'], ['Managers', 'Run the business from day to day']] } },
      { list: [
        '**Shareholders** provide the equity. They normally have a vote for each share on the big matters, above all the election of directors.',
        '**The board of directors** is elected by the shareholders to look after the company on their behalf. It appoints the chief executive and watches over the managers.',
        '**Managers** (the executives) run the business and carry out the strategy.'
      ] },
      { p: 'The split has two great benefits. Investors need no skill or time to own part of a company, so money can come from anyone. And a company can hire the best managers it can find, whether or not they have money to invest.' },
      { p: 'It also has a cost. Managers may put their own pay, comfort or empire ahead of the owners’ interests. This is the **principal-agent problem**. How boards, votes and pay plans deal with it is the subject of the module on corporate governance.' },
      { trap: 'Shareholders do not appoint the chief executive and do not approve everyday decisions. They elect the board; the board chooses the chief executive. Exam options often blur these two steps.' },
      { key: 'A corporation acts in its own name and outlives its owners; shareholders elect a board, and the board hires managers to run the business.' }
    ] },

    { id: 'liability-capital', h: 'Features three and four: limited liability and access to capital', los: [1], blocks: [
      { p: '**Limited liability** means that the most a shareholder can lose is the amount paid for the shares. If Fennmark collapses, its creditors can take everything Fennmark has, but they cannot come after the shareholders’ other possessions.' },
      { formula: 'Loss ≤ Amount paid for the shares', name: 'A shareholder’s largest loss', vars: [['Loss', 'what the shareholder loses if the company fails']], where: 'The possible gain has no such limit: if the company grows, the shares can rise many times over.' },
      { p: 'Why does this matter so much? Because of what it does to a stranger’s decision. Under unlimited liability, buying a tiny stake in a business puts your whole wealth behind it, so you would only invest beside people you know and watch closely. Under limited liability, you can put 1% of your savings into a company you have never visited, and your worst day costs you that 1%. That is what makes it possible to sell shares to thousands of people, and to own shares in dozens of companies at once.' },
      { h3: 'Two kinds of outside money' },
      { p: 'A corporation can raise capital in ways the other forms cannot match. It can sell new shares (equity) or it can borrow (debt), from banks or by issuing bonds to investors. A company with a separate legal identity can also keep profits and reinvest them, so growth feeds on itself.' },
      { table: { caption: 'Equity and debt in one look (the next module goes further)', head: ['', 'Equity (shares)', 'Debt (loans and bonds)'], rows: [
        ['Investor is', 'An owner', 'A lender'],
        ['Is promised', 'Nothing fixed', 'Interest and repayment on set dates'],
        ['Paid', 'Last, from whatever is left', 'Before shareholders'],
        ['Votes', 'Usually yes', 'No, but may set conditions'],
        ['Most it can lose', 'Amount invested', 'Amount lent']
      ] } },
      { worked: { title: 'Worked example: Fennmark sells shares to outsiders', setup: 'Fennmark has 1,000,000 shares: Tara owns 600,000 and Idris 400,000. An investor offers $1,000,000 for 250,000 new shares. What price is that, and who owns what afterwards?',
        steps: [
          'Price per share: `$1,000,000 ÷ 250,000 = $4.00`',
          'Value of the company before the money comes in (the **pre-money value**): `1,000,000 × $4.00 = $4,000,000`',
          'Shares after the sale: `1,000,000 + 250,000 = 1,250,000`',
          'Value after the money comes in (the **post-money value**): `1,250,000 × $4.00 = $5,000,000`, which is the $4,000,000 plus the $1,000,000 of new cash',
          'Investor’s stake: `250,000 ÷ 1,250,000 = **20%**`. Tara: `600,000 ÷ 1,250,000 = 48%`. Idris: `400,000 ÷ 1,250,000 = 32%`'
        ],
        answer: 'Tara falls from 60% to 48% but still holds 600,000 shares at $4.00. A smaller slice of a larger business is not a loss as long as the price is fair. Tara has, however, lost the majority needed to win every vote alone.' } },
      { p: 'The fall in percentage ownership when new shares are sold to others is called **dilution**. Remember the word: it returns when Fennmark lists.' },
      { h3: 'Limits to limited liability' },
      { p: 'Two real-world points. Lenders to small companies often ask the founders to sign a **personal guarantee**, which hands back by contract the risk that the law took away. And courts can set aside the protection in rare cases, such as when owners used the company to commit fraud. Neither changes the rule for an ordinary investor in shares.' },
      { trap: '“Limited liability” does not mean the company’s liability is limited. The company must pay its debts with everything it has. It is the shareholders’ liability that is limited.' },
      { key: 'Shareholders can lose only what they invested, and that single rule is what lets a corporation raise money from large numbers of strangers.' }
    ] },

    { id: 'taxation', h: 'Feature five: how company profits are taxed', los: [0, 1], blocks: [
      { p: 'Being a separate person has a price. A corporation earns its own profit, so it pays its own tax. When it then pays dividends out of what is left, many countries tax the shareholders on that income too. The same dollar of profit has been taxed twice, in two different hands. This is **double taxation**.' },
      { p: 'Sole proprietorships and partnerships avoid it. Their profit goes straight on to the owners’ personal tax returns. This is called **pass-through taxation**, and it means one layer of tax.' },
      { worked: { title: 'Worked example: $100,000 of profit, fully paid out', setup: 'The company tax rate is 25% and shareholders pay 20% on dividends. An owner of a partnership would pay personal tax of 35% on business income. Compare what the owners keep out of $100,000 of profit before tax. The rates are invented.',
        steps: [
          'Company tax: `25% × $100,000 = $25,000`, which leaves `$100,000 − $25,000 = $75,000`',
          'The company pays out all $75,000 as a dividend. Tax on it: `20% × $75,000 = $15,000`',
          'Shareholders keep `$75,000 − $15,000 = **$60,000**`',
          'Total tax: `$25,000 + $15,000 = $40,000`, or `$40,000 ÷ $100,000 = **40%**` of the profit',
          'Partnership: tax is `35% × $100,000 = $35,000`, so the partners keep $65,000'
        ],
        answer: 'The company route costs 40% and the pass-through route 35%. Note that the total is 40%, not `25% + 20% = 45%`, because the dividend tax applies only to what is left after company tax.' } },
      { trap: 'Do not add the two tax rates together. The second layer is charged on the profit after company tax, so 25% and 20% combine to 40%, not 45%.' },
      { h3: 'Profits that stay in the company' },
      { p: 'Dividends are a choice. Profit that is kept in the business, called **retained earnings**, is taxed once at the company level, and the dividend tax waits until the money is paid out. The share of after-tax profit paid as dividends is the **payout ratio**.' },
      { formula: 'Total tax rate = t_c + (1 − t_c) × d × t_d', name: 'Total tax on company profit', vars: [['t_c', 'company tax rate'], ['t_d', 'shareholders’ tax rate on dividends'], ['d', 'payout ratio: share of after-tax profit paid as dividends']], where: 'With everything paid out, d is 1. With nothing paid out, d is 0 and only company tax is due for now.' },
      { worked: { title: 'Worked example: paying out only 40%', setup: 'Same tax rates, but the company pays 40% of its after-tax profit as dividends and keeps the rest to grow.',
        steps: [
          'Profit after company tax is $75,000 as before',
          'Dividend: `40% × $75,000 = $30,000`. Retained: `$75,000 − $30,000 = $45,000`',
          'Dividend tax: `20% × $30,000 = $6,000`',
          'Total tax this year: `$25,000 + $6,000 = $31,000`, or 31% of profit',
          'Check with the formula: `0.25 + (1 − 0.25) × 0.40 × 0.20 = **0.31**`'
        ],
        answer: 'At 31% the company now pays less in total than the 35% a partner would pay, even though part of its profit is taxed twice. A partner owes personal tax on the whole profit whether or not it is taken out.' } },
      { p: 'So “the corporation is always taxed more” is wrong. With these rates, the two routes cost the same when `0.25 + 0.15 × d = 0.35`. Take 0.25 from both sides to get `0.15 × d = 0.10`, then divide: `d = 0.10 ÷ 0.15 = 66.7%`. Below that payout the company route is cheaper for the year; above it, dearer.' },
      { fig: { type: 'line', title: 'Total tax depends on how much profit is paid out', x: 'Payout ratio (%)', y: 'Total tax (% of profit before tax)', yMin: 20, series: [{ name: 'Company', pts: [[0, 25], [20, 28], [40, 31], [60, 34], [80, 37], [100, 40]] }, { name: 'Pass-through', pts: [[0, 35], [100, 35]], dash: true }], xTicks: [0, 20, 40, 60, 80, 100], marks: [{ x: 66.7, y: 35, label: 'Equal at 66.7%', below: true }], note: 'Company tax 25%, dividend tax 20%, personal tax on business income 35%.' } },
      { p: 'Two cautions. Retaining profit delays the second layer; it may not cancel it, because retained profit should lift the share price and a shareholder who sells may owe tax on that gain. And countries differ. Some charge shareholders no tax on dividends, and some give shareholders a credit for the tax the company has already paid. There, double taxation is reduced or removed.' },
      { p: 'Losses work the other way round. A partner can often set a business loss against other personal income, within limits. A corporation’s loss stays inside the corporation, to be used against its own later profits. This is one reason why some businesses that expect early losses begin as pass-through forms.' },
      { key: 'Company profit is taxed once in the company and often again as dividends; the second layer falls only on what is paid out, so retaining profit softens it.' }
    ] },

    { id: 'nonprofit', h: 'Corporations that are not for profit', los: [0, 1], blocks: [
      { p: 'Not every corporation exists to make its owners richer. A **nonprofit** (or not-for-profit) corporation is formed for a purpose such as education, health care, religion, the arts or charity. Many hospitals, universities and foundations have this form.' },
      { list: [
        '**It is still a corporation**: a separate legal person, with a board, managers and limited liability.',
        '**It has no shareholders**: nobody owns a claim on its profits, so there are no dividends and no share price.',
        '**It may earn a surplus**: income can exceed costs, but the surplus must be put back into the purpose.',
        '**It usually pays no income tax** on that activity, as long as it follows the rules for its status.'
      ] },
      { eg: 'Harbour Lane Hospital, a nonprofit, takes in $82 million in a year and spends $77 million. The $5 million surplus is not a mistake to be hidden, and it is not paid to anyone. It goes into a new scanner.' },
      { p: 'Why should an analyst care? Because nonprofits can be issuers. They cannot sell shares, but they can borrow, and large hospitals and universities issue bonds. They are also major investors: a university’s endowment, a pool of money invested to support it for ever, may own shares and fund stakes.' },
      { p: 'A **for-profit** corporation, in contrast, exists to earn a return for the shareholders who own it. For-profit corporations are then either **public** or **private**, which is the split the rest of the chapter is about.' },
      { trap: '“Nonprofit” does not mean “makes no profit”. It means that any profit cannot be handed out to owners.' },
      { key: 'A nonprofit corporation has a legal identity and a board but no shareholders: any surplus goes back into its purpose.' }
    ] },

    { id: 'public-private', h: 'Public and private companies: what really differs', los: [2], blocks: [
      { p: 'Take two companies with the same sales, the same staff and the same profit. You can buy a share of the first on your phone in ten seconds. To own part of the second, you must find an owner willing to sell, agree a price and perhaps get the other owners’ permission. The first is public, the second private.' },
      { def: ['Public company', 'A company whose shares are listed on a stock exchange or otherwise open to trading by the general public. A private company’s shares are not.'] },
      { trap: '“Public” does not mean owned by the government. A company listed on an exchange is a public company in the private sector. Nor does “private” mean small: some private companies employ tens of thousands of people.' },
      { h3: 'Share transfer' },
      { p: '**Listing** means being admitted to trading on an exchange, which is an organised market where buyers and sellers meet. Once listed, shares move between investors all day at visible prices. The company is not part of these trades and gets no money from them. Being able to sell quickly at close to the going price is called **liquidity**.' },
      { p: 'Private shares change hands by private negotiation. The company’s rules or an agreement among shareholders often restrict sales, for example by giving existing owners the first chance to buy. Investors in private companies therefore expect to wait years, until the company is sold or listed, to get their money out. They usually ask for a lower price to make up for that.' },
      { h3: 'Share issuance' },
      { p: 'When a company sells newly created shares, it raises capital. A public company can offer them to anyone, often within days or weeks, because a market price and up-to-date information already exist. A sale of new shares by a company that is already listed is called a **seasoned** or **follow-on offering**.' },
      { p: 'A private company sells new shares through a **private placement**: an offer to a small group of selected investors, such as wealthy individuals and funds. In many countries only investors who pass a test of wealth, income or expertise (often called **accredited** or qualified investors) may take part, because they are given less legal protection. Each sale is negotiated from scratch, and the terms are set out in a private offering document.' },
      { h3: 'Registration and disclosure' },
      { p: 'A public company must register with the market regulator and publish information on a schedule: audited annual accounts, interim reports every half-year or quarter, and prompt news of anything important. Trades by insiders and the names of large shareholders must usually be reported as well. Everyone gets the information at the same time.' },
      { p: 'A private company normally reports only to its own shareholders and lenders, plus basic filings with the company registry and the tax authority. In some countries even private companies must file accounts, but with less detail. A private company that has sold bonds to the public may also face public reporting rules.' },
      { table: { caption: 'Public and private companies compared', head: ['Feature', 'Public (listed)', 'Private'], rows: [
        ['Share trading', 'On an exchange, all day', 'Negotiated, often restricted'],
        ['Price', 'Visible at any time', 'Estimated, or set at the last funding round'],
        ['Raising equity', 'From anyone, quickly', 'Private placement to selected investors'],
        ['Disclosure', 'Full, regular and to everyone', 'Limited, mainly to owners and lenders'],
        ['Typical shareholders', 'Many, small stakes', 'Few, larger stakes'],
        ['Owner-manager link', 'Usually far apart', 'Often close: owners sit on the board'],
        ['Main advantages', 'Liquidity, wide capital, status', 'Privacy, control, lower rule costs, room for a long view'],
        ['Main drawbacks', 'Cost of rules, pressure from short-term results', 'Illiquid shares, narrower capital, less certain value']
      ] } },
      { p: 'The two are less different than the list suggests in one respect. Both are corporations. Legal identity, limited liability and company tax are the same for each. What changes is how widely the shares can be held and traded, and how much must be told to outsiders.' },
      { key: 'Public companies have freely traded shares, quick access to any investor and heavy disclosure; private companies have restricted shares, negotiated funding and privacy.' }
    ] },

    { id: 'going-public', h: 'Going public: IPO, direct listing and SPAC', los: [2], blocks: [
      { p: 'Fennmark grows for several years. A venture capital fund (a fund that buys stakes in young companies) has invested, and to prepare for listing the company has split its shares into smaller units. Now there are 25 million: Tara holds 6.0 million, Idris 4.0 million, the first outside investor 2.5 million and the fund 12.5 million. The fund wants its money back and Fennmark needs cash for a factory. It is time to go public. There are three main routes.' },
      { h3: 'Route 1: the initial public offering' },
      { p: 'An **initial public offering (IPO)** is the first sale of a company’s shares to the public, followed by listing on an exchange. The company must meet the exchange’s requirements on size and record. Investment banks, called **underwriters**, prepare the offer document (the **prospectus**), visit investors to test demand, set the price and usually promise to buy any shares that do not sell. They keep a fee.' },
      { p: 'The shares on offer can be of two kinds, and the difference matters. **Primary shares** are new: the money goes to the company, and the share count rises. **Secondary shares** are existing ones sold by current owners: the money goes to those owners and the share count does not change.' },
      { worked: { title: 'Worked example: who gets the money in Fennmark’s IPO', setup: 'The offer price is $12.00. Fennmark sells 5 million new shares and the venture fund sells 3 million of its 12.5 million. The underwriters’ fee is 5% of the amount raised.',
        steps: [
          'Total sold to the public: `5 + 3 = 8` million shares, worth `8 × $12.00 = $96` million',
          'Fennmark’s part before the fee: `5 × $12.00 = $60` million. Fee: `5% × $60 = $3` million. Fennmark receives `$60 − $3 = **$57 million**`',
          'The fund’s part before the fee: `3 × $12.00 = $36` million. Fee: `5% × $36 = $1.8` million. The fund receives `$36 − $1.8 = $34.2` million',
          'Shares after the IPO: `25 + 5 = 30` million. The fund’s 3 million were already counted',
          'Value of the whole company’s shares at the offer price: `30 × $12.00 = $360` million'
        ],
        answer: 'Of the $96 million investors paid, $57 million reaches the business. When a headline says “raised $96 million”, ask how much was new money for the company.' } },
      { table: { caption: 'Who owns Fennmark before and after the IPO', head: ['Owner', 'Before (millions)', 'Before (%)', 'After (millions)', 'After (%)'], rows: [
        ['Tara', '6.0', '24.0%', '6.0', '20.0%'],
        ['Idris', '4.0', '16.0%', '4.0', '13.3%'],
        ['First outside investor', '2.5', '10.0%', '2.5', '8.3%'],
        ['Venture fund', '12.5', '50.0%', '9.5', '31.7%'],
        ['New public investors', '0', '0%', '8.0', '26.7%'],
        ['Total', '25.0', '100%', '30.0', '100%']
      ] } },
      { p: 'Tara sold nothing, yet drops from 24% to 20%, because `6 ÷ 30 = 20%`. That is dilution from the 5 million new shares. The existing owners usually promise not to sell more for a set time after the IPO, often around six months. This is the **lock-up period**, and it stops a flood of shares from hitting the market in the first weeks.' },
      { p: 'Suppose the share price closes its first day at $14.00. New investors are pleased. The sellers have, in effect, given up `$14.00 − $12.00 = $2.00` on each of 8 million shares, or $16 million, by pricing below what the market would pay. This is **underpricing**, and it is a real cost of an IPO on top of the fee.' },
      { h3: 'Route 2: the direct listing' },
      { p: 'In a **direct listing** the company puts its existing shares on the exchange without an underwritten offering. Current owners simply start selling to anyone who wants to buy, and the opening price comes from buy and sell orders. In its traditional form the company raises no new money. It suits a company that is well known and already has cash, but whose shareholders want liquidity. It is usually quicker and cheaper than an IPO, with less help if demand is weak.' },
      { h3: 'Route 3: being bought by a listed company, including a SPAC' },
      { p: 'A private company can also become public by joining one that already is. An ordinary listed company may buy it, and it then becomes part of a public group. The more unusual version uses a **special purpose acquisition company (SPAC)**. A SPAC is a shell: a company with no business, which lists first, raises cash by its own IPO and holds it in a trust account while its founders (the **sponsor**) look for a private company to buy. When the two combine, the private company takes over the listing.' },
      { fig: { type: 'flow', title: 'How a SPAC takes a private company public', steps: [['Shell lists', 'The SPAC raises cash in its own IPO; the cash sits in trust'], ['Search', 'The sponsor looks for a private company, often within about two years'], ['Shareholders decide', 'They can keep their shares or take their cash back'], ['Combination', 'The private company merges with the SPAC and is now listed']] } },
      { p: 'If no deal is found in time, the cash goes back to investors. The attraction for the target is a price agreed with one party instead of a market test. The drawbacks are for the SPAC’s investors: when they buy, they do not know what they will own, and the sponsor normally receives a block of shares for very little, which dilutes everyone else.' },
      { worked: { title: 'Worked example: how much cash stands behind a SPAC share', setup: 'A SPAC sells 20 million shares at $10.00. The sponsor gets 5 million shares for almost nothing. When a deal is announced, holders of 8 million shares ask for their $10.00 back. Ignore other costs and interest.',
        steps: [
          'Cash raised: `20 × $10.00 = $200` million',
          'Cash returned: `8 × $10.00 = $80` million, which leaves `$200 − $80 = $120` million',
          'Shares left: `20 − 8 + 5 = 17` million, including the sponsor’s',
          'Cash per share: `$120 ÷ 17 = **$7.06**`'
        ],
        answer: 'Those who stay paid $10.00 for a share with $7.06 of cash behind it. The target company has to be a good buy just to make up the gap.' } },
      { table: { caption: 'Three ways to go public', head: ['', 'IPO', 'Direct listing', 'SPAC'], rows: [
        ['New money for the company?', 'Usually yes', 'Usually no', 'Yes, what is left in the trust'],
        ['Who sets the price?', 'Underwriters, after testing demand', 'Orders on the first day', 'Negotiation with the sponsor'],
        ['Underwriters?', 'Yes', 'No', 'Yes, for the SPAC’s own IPO'],
        ['Main cost', 'Fees and underpricing', 'Uncertain first price', 'Sponsor’s shares and refunds']
      ] } },
      { trap: 'Watch who receives the cash. New (primary) shares fund the company. Existing (secondary) shares sold in an IPO, all sales in a traditional direct listing, and all later trades on the exchange fund the sellers.' },
      { key: 'An IPO sells shares through underwriters and usually raises new money; a direct listing just opens existing shares to trading; a SPAC is a listed cash shell that merges with a private company.' }
    ] },

    { id: 'market-value', h: 'What a listed company is worth: market capitalisation, free float and enterprise value', los: [2], blocks: [
      { p: 'Once shares trade, anyone can put a price on the company. Three measures come up again and again, and exam questions like to swap them.' },
      { formula: 'Market capitalisation = Share price × Shares outstanding', name: 'Market capitalisation', vars: [['Share price', 'the latest market price of one share'], ['Shares outstanding', 'all shares held by all shareholders, insiders included']], where: 'It is the market value of the equity: the owners’ claim only.' },
      { p: 'Not all of those shares can really be bought. Founders, managers, governments and other companies may hold large blocks that they do not intend to sell. The **free float** is the part of the shares that is actually available for the public to trade.' },
      { formula: 'Free float = Shares outstanding − Closely held shares; Free float % = Free float ÷ Shares outstanding', name: 'Free float', vars: [['Closely held shares', 'stakes of founders, insiders, governments, parent or partner companies, and any locked-up shares']] },
      { p: 'A small free float means fewer shares change hands, so prices can jump on modest orders and large investors find it hard to buy or sell. Many share indexes weight companies by float, not by total market capitalisation, for this reason.' },
      { p: 'Neither figure tells you what the whole business is worth, because lenders have a claim too. **Enterprise value (EV)** adds the lenders’ claim and takes away the cash.' },
      { formula: 'EV = Market capitalisation + Market value of debt + Preferred equity − Cash', name: 'Enterprise value', vars: [['Market value of debt', 'what the loans and bonds are worth; book value is often used as a stand-in'], ['Preferred equity', 'shares with a fixed dividend that rank ahead of ordinary shares, if there are any'], ['Cash', 'cash and short-term investments']], where: 'Debt minus cash is called net debt, so with no preferred equity `EV = Market capitalisation + Net debt`.' },
      { eg: 'You buy a flat for $300,000 and take over the seller’s $200,000 mortgage as well. In a drawer you find $10,000 in cash that comes with it. The flat really cost you `$300,000 + $200,000 − $10,000 = $490,000`. Your payment to the seller is like market capitalisation; the full cost is like enterprise value.' },
      { worked: { title: 'Worked example: Fennmark two years after listing', setup: 'The share price is $15.00 and there are 30 million shares. Tara still holds 6 million and Idris 4 million. Baltane Motors, a carmaker that supplies parts, holds 3 million as a long-term partner. The venture fund and the first outside investor have sold out. Fennmark has debt worth $120 million, no preferred equity and $50 million of cash.',
        steps: [
          'Market capitalisation: `30 × $15.00 = **$450 million**`',
          'Closely held: `6 + 4 + 3 = 13` million shares. Free float: `30 − 13 = 17` million, or `17 ÷ 30 = **56.7%**`',
          'Free-float market capitalisation: `17 × $15.00 = $255` million',
          'Enterprise value: `$450 + $120 − $50 = **$520 million**`'
        ],
        answer: 'The shares are worth $450 million, of which $255 million can be freely traded, and the business as a whole is worth $520 million to all who fund it. On the first day of listing the free float was only the 8 million shares just sold, or 26.7%, so it has more than doubled as early investors sold.' } },
      { worked: { title: 'Worked example: a bigger market value, a smaller business', setup: 'Compare Fennmark with Corrie Bikes, which has a market capitalisation of $480 million, debt of $10 million and cash of $70 million.',
        steps: [
          'Corrie’s enterprise value: `$480 + $10 − $70 = **$420 million**`',
          'By market capitalisation Corrie is larger: 480 against 450',
          'By enterprise value Fennmark is larger: 520 against 420'
        ],
        answer: 'Corrie’s shares are worth more partly because the company is sitting on cash and owes little. When you compare businesses with different amounts of debt, enterprise value is the fairer yardstick.' } },
      { fig: { type: 'bars', title: 'Two measures can rank two companies differently ($ million)', items: [['Fennmark: market capitalisation', 450], ['Corrie: market capitalisation', 480], ['Fennmark: enterprise value', 520], ['Corrie: enterprise value', 420]] } },
      { p: 'For a private company none of this can be read off a screen. There is no daily price, so analysts estimate a value from recent funding rounds, from similar listed companies or from forecast cash flows. Ownership is less of a puzzle, though: a private company has a short list of shareholders.' },
      { trap: 'In enterprise value, debt is added and cash is subtracted. And use all shares outstanding for market capitalisation, not only the free float, unless the question says “free-float market capitalisation”.' },
      { key: 'Market capitalisation values the equity, free float counts only the shares the public can trade, and enterprise value adds net debt to value the whole business.' }
    ] },

    { id: 'going-private', h: 'Going private: when a listed company leaves the market', los: [2], blocks: [
      { p: 'The journey can run in reverse. In a **going-private transaction** (or take-private) an investor or a small group buys all the shares of a listed company, and the shares are then **delisted**, meaning removed from the exchange. The company carries on, owned by a few.' },
      { list: [
        '**Leveraged buyout (LBO)**: the buyer, often a private equity firm, pays mostly with borrowed money. “Leveraged” means funded with debt. The company’s own cash flow is used to repay it.',
        '**Management buyout (MBO)**: the company’s own managers lead the purchase, usually with borrowed money and a private equity partner.'
      ] },
      { p: 'Why would anyone pay to take a company off the market? The buyer believes the shares are worth more than their price, or that the business could be fixed faster away from quarterly reports and public scrutiny, or that the cost of being listed is no longer worth it. The goal is often to improve the company for some years and then sell it or list it again.' },
      { p: 'Existing shareholders need a reason to sell, so the offer has to be above the market price. The extra is the **premium**.' },
      { worked: { title: 'Worked example: taking Fennmark private', setup: 'Fennmark trades at $15.00 with 30 million shares, debt of $120 million and cash of $50 million. A private equity firm offers a 30% premium for all the shares. It will also repay the old debt, using Fennmark’s cash to help. New borrowing will fund 60% of the total. Ignore fees.',
        steps: [
          'Offer price: `$15.00 × 1.30 = **$19.50**` a share',
          'Cost of the shares: `30 × $19.50 = $585` million',
          'Net debt to repay: `$120 − $50 = $70` million',
          'Total needed: `$585 + $70 = **$655 million**`, which is the enterprise value at the offer price',
          'New debt: `60% × $655 = $393` million. The buyer’s own equity: `$655 − $393 = $262` million',
          'Gain for the old shareholders over the market price: `30 × ($19.50 − $15.00) = $135` million'
        ],
        answer: 'Shareholders receive $135 million more than the market value the day before. Fennmark’s debt rises from $120 million to $393 million, so the company is private again but far more fragile. The lenders will watch its cash flow closely.' } },
      { p: 'Across the world the number of listed companies moves with these flows. In several developed markets it has fallen over the past few decades: many listed companies were bought by others or taken private, and private capital became plentiful enough for young companies to stay private for longer. In many emerging markets the number has grown, as economies expanded and exchanges developed.' },
      { trap: 'An LBO describes how the purchase is paid for (mostly debt). An MBO describes who is buying (the managers). One deal can be both.' },
      { key: 'A listed company goes private when a buyer purchases all the shares, normally at a premium and often with borrowed money, and delists it.' }
    ] },

    { id: 'owners', h: 'Who the owners are, and how they change over a company’s life', los: [2], blocks: [
      { p: 'Knowing that Fennmark is “owned by shareholders” is only half an answer. Shareholders have different goals, time horizons and powers. A pension fund that will hold for twenty years, a founder with a life’s work at stake and a fund that wants to sell next spring will push managers in different directions.' },
      { table: { caption: 'Types of owner', head: ['Owner', 'Who they are', 'What they tend to want'], rows: [
        ['Founders, family and insiders', 'People who started or run the company, and staff with shares', 'Control, long-term success, a legacy'],
        ['Individual (retail) investors', 'People who invest their own savings', 'Return; small stakes, little say'],
        ['Institutional investors', 'Pension funds, mutual funds, insurers, index funds, hedge funds', 'Return for their clients; some vote and engage actively'],
        ['Venture capital and private equity', 'Funds that buy large stakes in private companies', 'Fast growth or improvement, then a sale'],
        ['Other companies', 'Suppliers, customers, partners or a parent company', 'A strategic link as well as return'],
        ['Governments', 'The state, public pension funds, sovereign wealth funds', 'Return, jobs, security or national goals']
      ] } },
      { p: 'An **institutional investor** is an organisation that invests large sums on behalf of others. Measured by value, institutions are the largest group of owners of listed shares worldwide, though the mix differs a great deal. Families, other companies and the state hold much bigger stakes in many countries than they do in the United States or the United Kingdom.' },
      { p: 'When two or more companies own shares in each other, it is called a **cross-holding**. It cements a partnership, but it also shields managers from outside pressure. A **controlling shareholder** is one with enough votes to decide the outcome, usually more than 50%, and sometimes much less if the other shares are widely spread.' },
      { h3: 'Votes and money can come apart' },
      { p: 'Normally one share carries one vote. Some companies issue two classes of ordinary share, a **dual-class structure**, so that founders keep control while owning a minority of the shares.' },
      { worked: { title: 'Worked example: control without a majority', setup: 'Suppose that when Fennmark listed, the 10 million shares of Tara and Idris had been made Class B with 10 votes each, and the other 20 million shares were Class A with 1 vote each.',
        steps: [
          'Founders’ share of the money: `10 ÷ 30 = 33.3%`',
          'Founders’ votes: `10 × 10 = 100` million. Other votes: `20 × 1 = 20` million',
          'Founders’ share of the votes: `100 ÷ (100 + 20) = **83.3%**`'
        ],
        answer: 'The founders would own a third of the value and five sixths of the votes. An investor who buys Class A shares gets the profits but almost no say.' } },
      { h3: 'Owners through the life of a company' },
      { p: 'A company tends to pass through stages: start-up, growth, maturity and decline. What it needs, and who is willing to provide it, changes along the way.' },
      { fig: { type: 'flow', title: 'The usual path of ownership', steps: [['Start-up', 'Founders, friends and family, early private investors'], ['Growth', 'Venture capital and other private funds; perhaps an IPO'], ['Maturity', 'Public shareholders, above all institutions'], ['Decline', 'A buyer: another company or a private equity firm']] } },
      { list: [
        '**Start-up**: sales are small or absent and cash flows out. There is little for a bank to lend against, so money comes from the founders, friends, family and wealthy individuals who back young companies (**angel investors**). Ownership is concentrated.',
        '**Growth**: sales rise quickly, but expansion uses more cash than the business makes. Venture capital funds buy stakes in stages, and founders are diluted at each one. At the end of this stage many companies go public, so that early investors can sell.',
        '**Maturity**: cash flow is steady and larger than the company can reinvest well. Borrowing becomes easy. The company pays dividends and may buy back its own shares. Shareholders are many and mostly institutional.',
        '**Decline**: sales shrink or stall. The company may be bought by a competitor, taken private by a fund that hopes to fix it, or closed.'
      ] },
      { p: 'Look back at Fennmark: one owner, two partners, a first outside investor, a venture fund, the public, and at last a private equity firm. The path is typical, not compulsory. Many family companies never list, and some skip straight from start-up to being bought by a larger company.' },
      { p: 'You can put numbers on the pattern. Tara’s stake was 100% as sole owner, 60% beside Idris, 48% after the first outside investor, 24% before the IPO and 20% after it. At $15.00, that last 20% was worth `6 × $15.00 = $90` million.' },
      { fig: { type: 'bars', title: 'Tara’s stake shrinks at every stage', unit: '%', items: [['Sole owner', 100], ['With Idris', 60], ['After the first outside investor', 48], ['Before the IPO', 24], ['After the IPO', 20]], note: 'A smaller percentage of a much larger company.' } },
      { trap: 'Do not match venture capital with mature companies. Venture funds back young, growing firms. Private equity buyout funds mostly buy mature ones that produce the cash to repay debt.' },
      { key: 'Ownership usually moves from founders to venture investors to public institutions, and each type of owner brings its own goals and time horizon.' }
    ] }
  ],
  recap: [
    'Compare business forms on five questions: legal identity, owner-manager link, liability, tax and access to capital.',
    'A sole proprietorship is its owner: full control, one layer of tax, unlimited liability and little access to capital.',
    'General partners share control and profit, and each can be made to pay all the firm’s debts.',
    'In a limited partnership the general partner manages with unlimited liability, and limited partners can lose only their investment.',
    'A corporation is a separate legal person whose shareholders have limited liability and elect a board that hires the managers.',
    'Limited liability does not remove losses; it moves those beyond the owners’ investment to the creditors.',
    'Company profit can be taxed twice, but the dividend layer applies only to profit after company tax that is paid out.',
    'A nonprofit corporation has no shareholders and puts any surplus back into its purpose.',
    'Public companies have traded shares, wide access to capital and full disclosure; private ones have restricted shares, private placements and privacy.',
    'In an IPO, new shares fund the company and dilute existing owners, while existing shares sold fund the sellers.',
    'A direct listing usually raises no new money; a SPAC is a listed shell that merges with a private company.',
    'Market capitalisation is price times all shares, and enterprise value adds debt and preferred equity and subtracts cash.',
    'Going private means buying all the shares, usually at a premium and often with debt, as in an LBO or MBO.',
    'Ownership tends to pass from founders to venture funds to institutions as a company moves from start-up to maturity.'
  ],
  formulas: [
    ['Total tax on company profit', 'Total tax rate = t_c + (1 − t_c) × d × t_d'],
    ['Post-money value', 'Post-money value = Pre-money value + New cash invested'],
    ['Ownership after new shares are issued', 'Stake = Shares held ÷ (Old shares + New shares)'],
    ['Market capitalisation', 'Market capitalisation = Share price × Shares outstanding'],
    ['Free float', 'Free float = Shares outstanding − Closely held shares'],
    ['Enterprise value', 'EV = Market capitalisation + Market value of debt + Preferred equity − Cash']
  ],
  glossary: [
    ['Sole proprietorship', 'A business owned and run by one person, with no legal separation between them.'],
    ['General partnership', 'A business owned and run by two or more partners who all have unlimited liability.'],
    ['Limited partnership', 'A partnership with at least one general partner who manages and has unlimited liability, and limited partners who only invest.'],
    ['Corporation', 'A legal person separate from its owners, with ownership divided into shares.'],
    ['Limited liability', 'The rule that an owner can lose no more than the amount invested.'],
    ['Pass-through taxation', 'Taxing business profit once, as the personal income of the owners.'],
    ['Double taxation', 'Taxing company profit first in the company and again when shareholders receive dividends.'],
    ['Payout ratio', 'The share of after-tax profit that a company pays out as dividends.'],
    ['Nonprofit corporation', 'A corporation with no shareholders that uses any surplus for its stated purpose.'],
    ['Corporate issuer', 'A company that sells securities such as shares or bonds to investors.'],
    ['Public company', 'A company whose shares are open to trading by the general public, usually on an exchange.'],
    ['Private placement', 'A sale of securities to a small group of selected investors, not to the general public.'],
    ['Initial public offering', 'The first sale of a company’s shares to the public, followed by listing.'],
    ['Direct listing', 'Listing existing shares on an exchange without an underwritten offering.'],
    ['SPAC', 'A listed shell company that raises cash in order to buy a private company and so make it public.'],
    ['Underwriter', 'An investment bank that prepares, prices and sells a share offering.'],
    ['Lock-up period', 'The time after an IPO during which existing owners agree not to sell.'],
    ['Dilution', 'The fall in an owner’s percentage stake when new shares are issued to others.'],
    ['Market capitalisation', 'The share price times all shares outstanding.'],
    ['Free float', 'The shares that are available for the public to trade.'],
    ['Enterprise value', 'The value of the whole business: equity plus debt and preferred equity, minus cash.'],
    ['Leveraged buyout', 'The purchase of a company funded mostly with borrowed money.'],
    ['Management buyout', 'The purchase of a company led by its own managers.'],
    ['Institutional investor', 'An organisation, such as a pension fund, that invests large sums for others.'],
    ['Dual-class shares', 'Two classes of ordinary share with different voting rights.']
  ],
  checks: [
    ['60000+150000', '210,000'], ['210000-90000', '120,000'], ['200000-120000', '80,000'], ['40000+120000', '160,000'],
    ['0.6*150000', '90,000'], ['0.4*150000', '60,000'], ['300000-180000', '120,000'], ['0.6*120000', '72,000'], ['0.4*120000', '48,000'], ['120000-30000', '90,000'], ['(300000-180000)*0.6-30000', '42,000'],
    ['50000+5*90000', '500,000'], ['50000/500000*100', '10%'], ['90000/500000*100', '18%'], ['0.2*200000', '40,000'], ['0.8*200000', '160,000'], ['0.8*200000*0.1', '16,000'], ['200000-5*0.18*160000', '56,000'], ['0.8*200000*90000/500000', '28,800'], ['340000-100000', '240,000'],
    ['1e6/250000', '4.00'], ['1e6*4', '4,000,000'], ['1.25e6*4', '5,000,000'], ['1/5*100', '20%'], ['600/1250*100', '48%'], ['400/1250*100', '32%'],
    ['0.25*100000', '25,000'], ['0.75*100000', '75,000'], ['0.75*0.2*100000', '15,000'], ['100000*0.75*0.8', '60,000'], ['(1-0.75*0.8)*100', '40%'], ['100000*0.65', '65,000'], ['0.35*100000', '35,000'],
    ['0.4*75000', '30,000'], ['0.6*75000', '45,000'], ['0.2*30000', '6,000'], ['100000-45000-30000*0.8', '31,000'], ['1-0.75*(1-0.4*0.2)', '0.31'], ['(0.35-0.25)/(0.75*0.2)*100', '66.7%'],
    ['82-77', '5'],
    ['6+4+2.5+12.5', '25'], ['(5+3)*12', '96'], ['5*12', '60'], ['5*12*0.95', '57'], ['3*12', '36'], ['36*0.05', '1.8'], ['3*12*0.95', '34.2'], ['25+5', '30'], ['30*12', '360'],
    ['6/25*100', '24.0%'], ['4/25*100', '16.0%'], ['2.5/25*100', '10.0%'], ['12.5/25*100', '50.0%'], ['6/30*100', '20.0%'], ['4/30*100', '13.3%'], ['2.5/30*100', '8.3%'], ['9.5/30*100', '31.7%'], ['8/30*100', '26.7%'], ['12.5-3', '9.5'], ['8*(14-12)', '16'],
    ['20*10', '200'], ['8*10', '80'], ['12*10', '120'], ['12+5', '17'], ['(20-8)*10/(20-8+5)', '7.06'],
    ['300000+200000-10000', '490,000'], ['30*15', '450'], ['30-6-4-3', '17'], ['17/30*100', '56.7%'], ['17*15', '255'], ['450+120-50', '520'], ['480+10-70', '420'],
    ['15*1.3', '19.50'], ['30*15*1.3', '585'], ['120-50', '70'], ['585+70', '655'], ['0.6*655', '393'], ['0.4*655', '262'], ['30*4.5', '135'],
    ['10/30*100', '33.3%'], ['10*10', '100'], ['100/120*100', '83.3%'], ['6*15', '90']
  ]
});
