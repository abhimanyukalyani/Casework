/* Level I Economics, Learning Module 1: The Firm and Market Structures.
   Original teaching text written for this site. */
LESSON('r1-econ-01', {
  minutes: 105,
  why: 'A company’s profit depends on two things: what its costs look like and how much competition it faces. This chapter teaches both. You learn how a firm picks its output, when it should keep going through a loss and when it should close, and why bigger is cheaper only up to a point. Then you learn the four market structures, from thousands of identical sellers to a single one, and how to tell which one a company lives in. Analysts use these ideas every time they ask whether a high profit margin can last.',
  before: [],
  outcomes: [
    'Work out and interpret the breakeven and shutdown points of production, and explain how economies and diseconomies of scale affect costs, under perfect and imperfect competition',
    'Describe the characteristics of perfect competition, monopolistic competition, oligopoly and pure monopoly',
    'Explain demand and supply under monopolistic competition, including the price and output that maximise a firm’s profit and its pricing strategy',
    'Explain demand and supply under oligopoly, including the price and output that maximise a firm’s profit and its pricing strategy',
    'Identify the market structure a firm operates in, and describe how concentration measures are used and where they fall short'
  ],
  sections: [
    { id: 'demand-revenue', h: 'From demand to revenue: price takers and price searchers', los: [0], blocks: [
      { p: 'If a café raises the price of a coffee, some customers stay and some walk away. The list of how much people would buy at each price is called **demand**. Drawn as a line, it slopes down: a lower price brings more sales. **Supply** is the matching list for sellers, and it normally slopes up. The market settles where the two meet, at the **equilibrium** price, because there the amount buyers want equals the amount sellers offer.' },
      { p: 'How strongly buyers react to price is measured by the **own-price elasticity of demand**. It compares percentage changes, so it does not depend on whether you count in cups or crates.' },
      { formula: 'E = %ΔQ ÷ %ΔP = (ΔQ ÷ ΔP) × (P ÷ Q)', name: 'Own-price elasticity of demand', vars: [['%ΔQ', 'percentage change in quantity demanded'], ['%ΔP', 'percentage change in price'], ['ΔQ ÷ ΔP', 'change in quantity for a change of 1 in price']], where: 'The answer is negative because price and quantity move in opposite directions. People often quote the size only.' },
      { list: [
        '**Elastic demand** (size above 1): quantity reacts by more than price in percentage terms. A price cut raises total sales revenue.',
        '**Inelastic demand** (size below 1): quantity reacts by less than price. A price rise raises total revenue.',
        '**Unit elastic** (size exactly 1): the two effects cancel, and total revenue is at its highest.',
        '**Perfectly elastic** (infinite): the demand line is flat. Raise the price by a cent and you sell nothing.'
      ] },
      { h3: 'Three kinds of revenue' },
      { p: '**Total revenue (TR)** is all the money taken: price times quantity. **Average revenue (AR)** is revenue per unit, which is simply the price. **Marginal revenue (MR)** is the extra revenue from selling one more unit. "Marginal" always means "from one more".' },
      { formula: 'TR = P × Q; AR = TR ÷ Q = P; MR = ΔTR ÷ ΔQ', name: 'Total, average and marginal revenue', vars: [['P', 'price per unit'], ['Q', 'quantity sold'], ['Δ', 'change in']] },
      { p: 'The size of `MR` depends on what kind of seller you are. A **price taker** is so small in its market that it can sell all it wants at the going price and nothing above it. Its own demand line is flat, so each extra unit brings in exactly the price: `MR = AR = P`.' },
      { p: 'A **price searcher** (or price setter) has its own downward-sloping demand line. To sell one more unit it must lower the price, and it usually lowers it for every customer, not only the last one. So the extra unit brings in less than its price: `MR < P`.' },
      { eg: 'You sell 10 cakes at $5 each and take $50. To sell an 11th you must cut the price to $4.80 for everyone, and you take $52.80. The 11th cake sold for $4.80 but added only $2.80, because the other ten customers each paid 20 cents less.' },
      { h3: 'Marginal revenue on a straight demand line' },
      { p: 'We will meet a slate quarry called Ardle Slate many times in this chapter. Its demand is `P = 140 − 2Q`, where `P` is dollars a tonne and `Q` is thousands of tonnes a year. Writing demand with price on the left like this is called **inverse demand**. It is handy because it tells you the highest price at which a given quantity sells.' },
      { worked: { title: 'Worked example: finding the marginal revenue line', setup: 'Use Ardle’s demand, `P = 140 − 2Q`, and see how revenue changes when quantity rises by a small amount h.',
        steps: [
          'Total revenue: `TR = P × Q = (140 − 2Q) × Q = 140Q − 2Q²`',
          'Revenue after adding h units: `140(Q + h) − 2(Q + h)² = 140Q + 140h − 2Q² − 4Qh − 2h²`',
          'Subtract the old revenue: the change is `140h − 4Qh − 2h²`',
          'Divide by h to get the change per unit: `140 − 4Q − 2h`',
          'Make h tiny, so the last term disappears: `MR = 140 − 4Q`'
        ],
        answer: 'The `MR` line starts at the same point as demand (140) and falls twice as fast (4 instead of 2). This works for every straight demand line, so on the exam just double the slope.' } },
      { formula: 'P = a − bQ gives MR = a − 2bQ', tex: 'P = a - bQ \\quad\\Rightarrow\\quad \\mathrm{MR} = a - 2bQ', name: 'Marginal revenue for straight-line demand', vars: [['a', 'price at which demand falls to zero'], ['b', 'drop in price for each extra unit sold']] },
      { table: { caption: 'Ardle Slate: revenue and elasticity along one demand line', head: ['Q (000 tonnes)', 'Price', 'TR ($000)', 'MR', 'Elasticity'], rows: [
        ['10', '120', '1,200', '100', '−6.00'],
        ['20', '100', '2,000', '60', '−2.50'],
        ['30', '80', '2,400', '20', '−1.33'],
        ['35', '70', '2,450', '0', '−1.00'],
        ['40', '60', '2,400', '−20', '−0.75']
      ] } },
      { p: 'To get the elasticity column, note that a $2 fall in price sells 1 more unit, so `ΔQ ÷ ΔP = −0.5`. At `Q = 30`, `E = −0.5 × (80 ÷ 30) = −1.33`. The line has one slope but a different elasticity at every point: elastic at high prices, inelastic at low ones.' },
      { fig: { type: 'line', title: 'Ardle Slate: marginal revenue falls twice as fast as price', x: 'Quantity (thousand tonnes a year)', y: 'Dollars a tonne', xTicks: [0, 10, 20, 30, 35, 40], series: [{ name: 'Demand (price)', pts: [[0, 140], [10, 120], [20, 100], [30, 80], [35, 70], [40, 60]] }, { name: 'Marginal revenue', pts: [[0, 140], [10, 100], [20, 60], [30, 20], [35, 0], [40, -20]] }], marks: [{ x: 35, y: 0, label: 'MR = 0: revenue peaks', below: true }] } },
      { formula: 'MR = P × (1 + 1 ÷ E)', name: 'Marginal revenue and elasticity', vars: [['E', 'own-price elasticity, a negative number'], ['P', 'price']], where: 'At `Q = 30`: `80 × (1 + 1 ÷ (−1.3333)) = 80 × 0.25 = 20`, which matches the table.' },
      { p: 'The formula says something useful. When demand is elastic, `MR` is positive, so selling more adds revenue. When demand is inelastic, `MR` is negative, so selling more loses revenue. No profit-seeking firm with pricing power would choose to sit on the inelastic part of its demand line. It could raise the price, take in more money and make fewer units.' },
      { trap: 'Slope is not elasticity. A straight demand line has one slope but its elasticity changes at every point. Do not call a steep line "inelastic" without checking where on the line you are.' },
      { key: 'A price taker has `MR = P`; a price searcher has `MR < P`, and with a straight demand line `MR` falls twice as fast as price.' }
    ] },

    { id: 'profit-costs', h: 'Economic profit and the cost curves', los: [0], blocks: [
      { p: 'Mara leaves a $60,000 job to run her own shop. After paying all her bills she has $55,000 left. Her accountant says she made a profit of $55,000. An economist says she lost $5,000, because she gave up $60,000 to get it. Both are right. They are counting different costs.' },
      { list: [
        '**Explicit costs** are bills actually paid: wages, rent, materials, interest.',
        '**Implicit costs** are what the owner gives up: the salary they could earn elsewhere, and the return their own money could earn in a similar business. The value of the best alternative given up is called **opportunity cost**.',
        '**Accounting profit** is revenue minus explicit (accounting) costs.',
        '**Economic profit** is revenue minus explicit and implicit costs. It is also called abnormal or supernormal profit.',
        '**Normal profit** is the accounting profit that just covers the implicit costs. At that point economic profit is zero.'
      ] },
      { formula: 'Economic profit = Total revenue − Explicit costs − Implicit costs', name: 'Economic profit', where: 'Economic profit = accounting profit − implicit costs.' },
      { trap: 'Zero economic profit is not a failing business. It means that the owners earn exactly what they could earn elsewhere at similar risk. In this chapter "cost" always includes implicit costs, and "profit" means economic profit unless it says otherwise.' },
      { h3: 'Fixed, variable and marginal cost' },
      { p: 'Our second running example is Brackley Candles, a one-room workshop that sells boxes of plain candles. In the **short run** at least one input cannot be changed. Brackley is tied to its room and its equipment. In the **long run** everything can be changed: the firm can move, expand or leave the industry.' },
      { list: [
        '**Total fixed cost (TFC)** does not change with output and must be paid even at zero output. For Brackley it is $60 a day: $25 rent, $10 equipment lease, and $25 for the owner’s own time and savings, which is an implicit cost.',
        '**Total variable cost (TVC)** rises with output: wax, wick, packaging, hourly helpers.',
        '**Total cost (TC)** is the two added together: `TC = TFC + TVC`.',
        '**Marginal cost (MC)** is the extra total cost of one more unit. Fixed cost does not change, so only variable cost matters for it.'
      ] },
      { formula: 'ATC = TC ÷ Q = AFC + AVC; AVC = TVC ÷ Q; MC = ΔTC ÷ ΔQ', name: 'Average and marginal cost', vars: [['ATC', 'average total cost, the full cost per unit'], ['AFC', 'average fixed cost, fixed cost per unit'], ['AVC', 'average variable cost, variable cost per unit'], ['MC', 'marginal cost, the cost of one more unit']] },
      { table: { caption: 'Brackley Candles: daily costs in dollars', head: ['Boxes Q', 'TFC', 'TVC', 'TC', 'MC', 'AFC', 'AVC', 'ATC'], rows: [
        ['0', '60', '0', '60', '', '', '', ''],
        ['1', '60', '32', '92', '32', '60.00', '32.00', '92.00'],
        ['2', '60', '56', '116', '24', '30.00', '28.00', '58.00'],
        ['3', '60', '75', '135', '19', '20.00', '25.00', '45.00'],
        ['4', '60', '100', '160', '25', '15.00', '25.00', '40.00'],
        ['5', '60', '130', '190', '30', '12.00', '26.00', '38.00'],
        ['6', '60', '162', '222', '32', '10.00', '27.00', '37.00'],
        ['7', '60', '199', '259', '37', '8.57', '28.43', '37.00'],
        ['8', '60', '244', '304', '45', '7.50', '30.50', '38.00'],
        ['9', '60', '300', '360', '56', '6.67', '33.33', '40.00'],
        ['10', '60', '370', '430', '70', '6.00', '37.00', '43.00']
      ] } },
      { worked: { title: 'Worked example: reading one row', setup: 'Rebuild the row for the 5th box from `TFC = 60`, `TVC = 130` and the previous total cost of 160.',
        steps: [
          'Total cost: `TC = 60 + 130 = 190`',
          'Marginal cost of the 5th box: `MC = 190 − 160 = 30`',
          'Average fixed cost: `AFC = 60 ÷ 5 = 12`',
          'Average variable cost: `AVC = 130 ÷ 5 = 26`',
          'Average total cost: `ATC = 190 ÷ 5 = 38`, which is also `12 + 26`'
        ],
        answer: 'Five boxes cost $38 each on average, but the fifth one alone added only $30.' } },
      { h3: 'Why the curves have their shapes' },
      { p: '`AFC` always falls, because the same $60 is spread over more boxes. `MC` first falls, as helpers specialise and nobody stands idle. Then it rises, because more and more people share one small room. That is the law of **diminishing marginal returns**: keep adding a variable input to a fixed one, and past some point each addition brings less extra output.' },
      { p: '`AVC` and `ATC` are U-shaped, and `MC` cuts each of them at its lowest point. When the next box costs less than the average, it pulls the average down. When it costs more, it pulls the average up. So the average can only turn where the two are equal. In the table, the 4th box costs 25, equal to the lowest `AVC` of 25. The 7th costs 37, equal to the lowest `ATC` of 37.' },
      { eg: 'Your average exam mark is 70. If the next mark is 60, the average falls. If it is 80, the average rises. Only a mark of exactly 70 leaves it still.' },
      { fig: { type: 'line', title: 'Brackley Candles: marginal cost cuts both averages at their lowest points', x: 'Boxes a day', y: 'Dollars a box', xTicks: [2, 3, 4, 5, 6, 7, 8, 9, 10], series: [{ name: 'MC', pts: [[2, 24], [3, 19], [4, 25], [5, 30], [6, 32], [7, 37], [8, 45], [9, 56], [10, 70]] }, { name: 'ATC', pts: [[2, 58], [3, 45], [4, 40], [5, 38], [6, 37], [7, 37], [8, 38], [9, 40], [10, 43]] }, { name: 'AVC', pts: [[2, 28], [3, 25], [4, 25], [5, 26], [6, 27], [7, 28.43], [8, 30.5], [9, 33.33], [10, 37]] }], marks: [{ x: 7, y: 37, label: 'Lowest ATC, 37' }, { x: 4, y: 25, label: 'Lowest AVC, 25', below: true }], note: 'The gap between ATC and AVC is average fixed cost, which shrinks as output grows.' } },
      { trap: '`MC` can be rising while `ATC` is still falling. Look at boxes 4 to 6: `MC` climbs from 25 to 32 while `ATC` drops from 40 to 37. What matters is whether `MC` is below or above the average, not whether it is rising.' },
      { key: 'Economic cost includes what the owners give up, and `MC` crosses `AVC` and `ATC` at the lowest point of each.' }
    ] },

    { id: 'profit-max', h: 'Choosing output: marginal revenue equals marginal cost', los: [0], blocks: [
      { p: 'Should Brackley make one more box? Compare what it adds to revenue with what it adds to cost. If it brings in more than it costs, make it. If it costs more than it brings in, do not. Keep going until the two are equal.' },
      { formula: 'MR = MC, with MC rising', tex: '\\mathrm{MR} = \\mathrm{MC}\\quad\\text{(with MC rising)}', name: 'The profit-maximising rule', where: 'For a price taker `MR = P`, so the rule becomes `P = MC`.' },
      { p: 'The rule holds for **every** market structure. What differs between structures is the shape of `MR`, not the rule. A firm can reach the same answer in three ways: find the output where `TR − TC` is largest, find where `MR = MC`, or (when buying inputs) hire until the revenue from one more unit of input equals its cost.' },
      { worked: { title: 'Worked example: Brackley’s best output at a price of $45', setup: 'Plain candles sell for $45 a box wherever you go, and Brackley is one of a hundred small makers, so it is a price taker with `MR = 45`.',
        steps: [
          'Box 7 adds 45 of revenue and 37 of cost: worth making, profit rises by 8',
          'Box 8 adds 45 of revenue and 45 of cost: `MR = MC`, stop here',
          'Box 9 would add 45 of revenue and 56 of cost: profit would fall by 11',
          'Profit at 8 boxes: `TR − TC = 8 × 45 − 304 = 360 − 304 = **56**`',
          'Check per box: `(P − ATC) × Q = (45 − 38) × 8 = 56`'
        ],
        answer: 'Brackley makes 8 boxes and earns an economic profit of $56 a day. Its accounting profit is higher, `56 + 25 = 81`, because the $25 implicit cost is not in the books.' } },
      { table: { caption: 'Brackley at a price of $45: the totals agree with the margins', head: ['Q', 'TR', 'TC', 'Profit', 'MR', 'MC'], rows: [
        ['3', '135', '135', '0', '45', '19'],
        ['4', '180', '160', '20', '45', '25'],
        ['5', '225', '190', '35', '45', '30'],
        ['6', '270', '222', '48', '45', '32'],
        ['7', '315', '259', '56', '45', '37'],
        ['8', '360', '304', '56', '45', '45'],
        ['9', '405', '360', '45', '45', '56'],
        ['10', '450', '430', '20', '45', '70']
      ] } },
      { p: 'Profit is the same at 7 and 8 boxes, because the 8th box adds exactly as much as it costs. When a question gives whole units like this, the convention is to produce up to the unit where `MR = MC`, or the last one where `MR` is still at least `MC`.' },
      { trap: 'Maximum profit is not at the lowest average cost. `ATC` is lowest at 6 and 7 boxes, but at $45 the 8th box still pays its way. And maximum revenue is not maximum profit either: revenue is highest where `MR = 0`, which ignores costs altogether.' },
      { key: 'Produce until `MR = MC` on the rising part of `MC`; profit is then `(P − ATC) × Q`.' }
    ] },

    { id: 'breakeven-shutdown', h: 'Breakeven and shutdown, in the short run and the long run', los: [0], blocks: [
      { p: 'A seaside hotel in winter earns less than it costs to run. Should it close until spring? The rent is due either way, so the owner ignores it. The only question is whether the few guests cover the extra costs of being open: staff, heating, laundry. If they do, staying open loses less than closing.' },
      { def: ['Breakeven point', 'The output and price at which total revenue equals total cost, so `P = ATC` (more generally, `AR = ATC`). Economic profit is zero and the owners earn a normal profit.'] },
      { def: ['Shutdown point', 'The output and price at which revenue only just covers variable cost, so `P = AVC` (more generally, `AR = AVC`). Below it, the firm loses less by producing nothing.'] },
      { p: 'A cost that must be paid whatever you decide is a **sunk cost** for that decision. In the short run fixed cost is sunk, so it stays out of the shutdown choice. In the long run no cost is fixed: leases end and equipment can be sold. So in the long run the firm must cover everything or leave.' },
      { table: { caption: 'What to do when price falls', head: ['Revenue against cost', 'Price against averages', 'Short run', 'Long run'], rows: [
        ['`TR ≥ TC`', '`P ≥ ATC`', 'Produce', 'Stay in the market'],
        ['`TVC ≤ TR < TC`', '`AVC ≤ P < ATC`', 'Produce at a loss', 'Exit'],
        ['`TR < TVC`', '`P < AVC`', 'Shut down', 'Exit']
      ] } },
      { h3: 'Under perfect competition: price moves, the firm reacts' },
      { worked: { title: 'Worked example: Brackley at four falling prices', setup: 'Use the cost table. Fixed cost is $60 a day. At each price, produce where `P = MC` and then test against `ATC` and `AVC`.',
        steps: [
          'Price 37: `MC` reaches 37 at 7 boxes. `TR = 7 × 37 = 259` and `TC = 259`, so profit is 0. This is **breakeven**, at the lowest `ATC`',
          'Price 30: `MC` reaches 30 at 5 boxes. `TR = 150`, `TC = 190`, so the loss is 40. Closing would lose 60, so keep producing',
          'Price 25: `MC` reaches 25 at 4 boxes. `TR = 100`, `TVC = 100`, so the loss is 60, the same as closing. This is the **shutdown point**, at the lowest `AVC`',
          'Price 20: the best output is 3 boxes (`MC = 19`). `TR = 60`, `TC = 135`, so the loss is 75. Closing loses only 60, so shut down'
        ],
        answer: 'Between $25 and $37 Brackley makes a loss but stays open, because every dollar above variable cost helps to pay the rent. That can last only until the lease ends.' } },
      { p: 'Follow the pattern: at each price from $25 upwards, Brackley’s output is read off its `MC` curve. So for a price-taking firm, **the short-run supply curve is the part of `MC` above the lowest `AVC`**. Below that point it supplies nothing. Adding up all the firms’ curves sideways gives the market’s short-run supply.' },
      { tip: 'Two quick anchors for exam questions: breakeven price for a price taker is the lowest `ATC`, and shutdown price is the lowest `AVC`. If you are given totals, compare `TR` with `TC` first, then `TR` with `TVC`.' },
      { h3: 'Under imperfect competition: compare average revenue with average cost' },
      { p: 'A firm that sets its own price does not have one breakeven price at the bottom of `ATC`. It first finds its best output from `MR = MC`, reads the price off its own demand line, and then compares that price with `ATC` and `AVC` **at that output**. The rules in the table above stay exactly the same.' },
      { worked: { title: 'Worked example: a soap maker in a bad season', setup: 'Fennel Soaps sells its own scented brand. Demand this season is `P = 42 − 1.5Q` (cases a day). Its total cost is `TC = 200 + 10Q + 0.5Q²`, which has marginal cost `MC = 10 + Q`. The 200 is fixed.',
        steps: [
          'Double the slope of demand: `MR = 42 − 3Q`',
          'Set `MR = MC`: `42 − 3Q = 10 + Q`, so `4Q = 32` and `Q = 8`',
          'Price from the demand line: `P = 42 − 1.5 × 8 = 30`',
          '`TR = 30 × 8 = 240` and `TVC = 10 × 8 + 0.5 × 8² = 112`, so revenue covers variable cost',
          '`TC = 200 + 112 = 312`, so the loss is `312 − 240 = **72**`',
          'Per case: `AVC = 14`, price is 30, `ATC = 39`'
        ],
        answer: 'Price sits between `AVC` and `ATC`. Fennel stays open in the short run, losing $72 instead of the $200 it would lose by closing. If the season became permanent, it should leave.' } },
      { p: 'Where did `MC = 10 + Q` come from? It is the same trick as for revenue. A cost of `cQ + dQ²` has marginal cost `c + 2dQ`: the plain term gives its own coefficient, and the squared term gives twice its coefficient times `Q`. Here `c = 10` and `d = 0.5`. Exam questions normally give you `MC` directly.' },
      { trap: 'A firm making a loss does not always shut down. The wrong option on the exam says "shut down because price is below average total cost". In the short run the test is price against average **variable** cost.' },
      { key: 'Breakeven is `P = ATC` and shutdown is `P = AVC`; in the long run a firm that cannot cover `ATC` leaves.' }
    ] },

    { id: 'scale', h: 'Economies and diseconomies of scale', los: [0], blocks: [
      { p: 'Cooking dinner for eight does not take eight times the effort of cooking for one. Cooking for eight hundred in a home kitchen would be chaos. Firms meet the same two facts when they choose how big to be.' },
      { p: 'In the long run a firm can pick any size of plant. For each level of output there is one best size, with the lowest cost per unit. The **long-run average total cost curve (LRAC)** joins up those lowest costs. Each point on it belongs to a different plant, with its own short-run cost curves.' },
      { list: [
        '**Economies of scale**: long-run average cost falls as output grows. The firm has **increasing returns to scale**: double all the inputs and output more than doubles.',
        '**Constant returns to scale**: average cost stays the same as output grows.',
        '**Diseconomies of scale**: long-run average cost rises as output grows. The firm has **decreasing returns to scale**.'
      ] },
      { table: { caption: 'Oldmere Kettles: the cheapest plant for each output', head: ['Output (000 a year)', 'Long-run average cost', 'Total cost ($ million)', 'Range'], rows: [
        ['50', '$30', '1.5', 'Economies of scale'],
        ['100', '$24', '2.4', 'Economies of scale'],
        ['200', '$20', '4.0', 'Lowest cost reached'],
        ['300', '$20', '6.0', 'Constant returns'],
        ['400', '$23', '9.2', 'Diseconomies of scale'],
        ['500', '$27', '13.5', 'Diseconomies of scale']
      ] } },
      { fig: { type: 'line', title: 'Oldmere Kettles: cost per kettle falls, levels off, then rises', x: 'Output (thousand kettles a year)', y: 'Long-run average cost ($)', yMin: 15, series: [{ name: 'Long-run average cost', pts: [[50, 30], [100, 24], [200, 20], [300, 20], [400, 23], [500, 27]] }], marks: [{ x: 200, y: 20, label: 'Minimum efficient scale', below: true }] } },
      { worked: { title: 'Worked example: testing for scale effects', setup: 'Compare the growth in total cost with the growth in output, twice.',
        steps: [
          'From 50 to 100 thousand kettles, output grows by 100%. Total cost grows from 1.5 to 2.4: `2.4 ÷ 1.5 − 1 = 60%`',
          'Cost grows more slowly than output, so cost per kettle falls: economies of scale',
          'From 200 to 400 thousand, output again grows by 100%. Total cost grows from 4.0 to 9.2: `9.2 ÷ 4.0 − 1 = 130%`',
          'Cost grows faster than output, so cost per kettle rises: diseconomies of scale'
        ],
        answer: 'If total cost grows by a smaller percentage than output, you are looking at economies of scale.' } },
      { h3: 'Where they come from' },
      { table: { caption: 'Why size lowers cost, and then raises it', head: ['Economies of scale', 'Diseconomies of scale'], rows: [
        ['Workers specialise in one task', 'Layers of management slow decisions'],
        ['Large, efficient machines run at full use', 'Departments repeat the same work'],
        ['Big buyers get lower input prices', 'Heavy demand pushes input prices up'],
        ['Fixed items such as design and software spread over more units', 'Workers feel distant from the result, and effort slips'],
        ['By-products and waste are worth recovering', 'Quality is harder to watch']
      ] } },
      { def: ['Minimum efficient scale', 'The smallest output at which long-run average cost reaches its lowest level. For Oldmere it is 200 thousand kettles a year.'] },
      { h3: 'What scale means in each kind of market' },
      { p: 'Under **perfect competition**, price is pushed down to the lowest point of `LRAC` in the long run. A firm that is too small, or too big, has a higher cost than its rivals and makes losses. So every survivor must operate at the minimum efficient scale: grow if you are in the falling part, shrink if you are in the rising part.' },
      { p: 'Under **imperfect competition**, a firm’s own demand limits how much it can sell, so it may never reach the lowest point. Many small brands run below minimum efficient scale and survive because customers pay extra for something different. When minimum efficient scale is large compared with the whole market, only a few firms fit, or just one. That is how scale helps to create oligopolies and monopolies.' },
      { p: 'For an analyst, this explains mergers. Two small firms in the falling part of the curve can cut costs by joining. Two giants already in the rising part may only add cost and confusion.' },
      { trap: 'Diminishing marginal returns and diseconomies of scale are different ideas. Diminishing returns are a **short-run** effect: more of one input on a fixed plant. Diseconomies of scale are a **long-run** effect: all inputs grow, plant included.' },
      { key: 'Long-run average cost falls, flattens and then rises with size; its lowest point is what a firm in perfect competition must reach to survive.' }
    ] },

    { id: 'four-structures', h: 'The four market structures at a glance', los: [1], blocks: [
      { p: 'Think of buying wheat, a haircut, a mobile phone plan and tap water. For wheat there are countless sellers with the same product. Hairdressers are many, but each is a little different. Phone networks are few and watch each other closely. For tap water there is usually one supplier and no choice. Those are the four **market structures**.' },
      { p: 'Economists sort markets by five features. Each one affects how much **pricing power** a firm has, which means its ability to raise the price without losing all its customers.' },
      { list: [
        '**Number and relative size of sellers.** Many small sellers means little power for each. A few large ones means a lot.',
        '**Product differentiation.** If buyers see the products as the same, only price matters. If they see differences in quality, brand, place or service, a seller can charge more.',
        '**Barriers to entry and exit.** How hard is it for a new firm to come in when profits are high, or for an old one to leave when they are low?',
        '**Pricing power.** The result of the first three: is the firm a price taker or a price searcher?',
        '**Non-price competition.** Do firms compete with advertising, features, service and loyalty schemes instead of price?'
      ] },
      { table: { caption: 'The four structures side by side', head: ['Feature', 'Perfect competition', 'Monopolistic competition', 'Oligopoly', 'Monopoly'], rows: [
        ['Sellers', 'Very many, small', 'Many', 'Few', 'One'],
        ['Product', 'Identical', 'Differentiated, close substitutes', 'Identical or differentiated', 'No good substitute'],
        ['Barriers to entry', 'Very low', 'Low', 'High', 'Very high'],
        ['Pricing power', 'None', 'Some', 'Some to considerable', 'Considerable'],
        ['Firm’s demand line', 'Flat', 'Slopes down, fairly elastic', 'Slopes down, depends on rivals', 'The whole market’s demand'],
        ['Non-price competition', 'None', 'Advertising, brand, design', 'Advertising, features, service', 'Little; image or regulation'],
        ['Long-run economic profit', 'Zero', 'Zero', 'Can be positive', 'Can be positive'],
        ['Typical examples', 'Grain, basic farm goods', 'Restaurants, clothing', 'Airlines, mobile networks', 'Local water or power grid']
      ] } },
      { p: '**Barriers to entry** can come from many places: large plants with a high minimum efficient scale, patents, licences, control of a key input, strong brands, or **network effects**, where a product is worth more because so many others already use it. **Barriers to exit** matter too. If equipment has no other use, firms stay and fight for sales even when profits are poor.' },
      { p: 'The word "monopolistic" confuses many people. **Monopolistic competition is not monopoly.** It is a market with many firms, each of which has a tiny "monopoly" over its own version of the product: only one restaurant is that restaurant.' },
      { trap: 'Two pairs are easy to mix up. Perfect and monopolistic competition both end with zero long-run economic profit and low barriers; the difference is identical against differentiated products. Oligopoly and monopolistic competition may both have differentiated products; the difference is barriers and whether firms watch each other’s moves.' },
      { tip: 'If a question gives one decisive clue, use it. "Interdependent" or "reacts to rivals" means oligopoly. "Homogeneous product and price taker" means perfect competition. "Many sellers with branded products" means monopolistic competition.' },
      { key: 'Sort a market by its sellers, product, barriers, pricing power and non-price competition; barriers decide whether economic profit can last.' }
    ] },

    { id: 'perfect-competition', h: 'Perfect competition', los: [0, 1], blocks: [
      { p: 'A farmer with one field takes the grain price from the radio. Nobody would pay a cent more, because the grain in the next truck is exactly the same. In **perfect competition** there are many small sellers and buyers, an identical product, free entry and exit, and everybody knows the prices. No single firm affects the price.' },
      { p: 'Keep two demand lines apart. The **market** demand line slopes down as usual. The **firm’s** demand line is flat at the market price, with infinite elasticity. For the firm, `P = AR = MR`.' },
      { h3: 'Short run: profit or loss is possible' },
      { worked: { title: 'Worked example: the plain candle market today', setup: 'There are 100 workshops just like Brackley. Market demand is `Q = 1,025 − 5P` boxes a day. Check that $45 is the equilibrium price.',
        steps: [
          'Quantity demanded at 45: `1,025 − 5 × 45 = 800`',
          'Each firm produces where `P = MC`, which is 8 boxes at a price of 45',
          'Quantity supplied: `100 × 8 = 800`, equal to demand, so $45 clears the market',
          'Each firm earns `(45 − 38) × 8 = 56` a day of economic profit'
        ],
        answer: 'In the short run every workshop earns more than its owners could earn elsewhere. That is a signal to outsiders.' } },
      { h3: 'Long run: entry and exit remove it' },
      { fig: { type: 'flow', title: 'How entry pushes economic profit to zero', steps: [['Profit above normal', 'Price 45 is above ATC of 38'], ['New firms enter', 'Barriers are very low'], ['Market supply grows', 'Price falls from 45 towards 37'], ['Profit reaches zero', 'Price equals the lowest ATC, entry stops']] } },
      { p: 'Entry goes on as long as economic profit is positive. It stops when the price equals the lowest average total cost, which is $37 for these workshops. If the price fell below 37, some firms would leave, supply would shrink and the price would climb back.' },
      { worked: { title: 'Worked example: the long-run result', setup: 'Suppose that all workshops have Brackley’s costs, and that costs do not change as the industry grows. Find the long-run price, output and number of firms.',
        steps: [
          'Long-run price is the lowest `ATC`: 37',
          'Quantity demanded at 37: `1,025 − 5 × 37 = 840`',
          'Each firm makes 7 boxes, because `P = MC = 37` there',
          'Number of firms: `840 ÷ 7 = 120`, so 20 new workshops have opened',
          'Profit of each firm: `(37 − 37) × 7 = 0`'
        ],
        answer: 'Buyers get more candles at a lower price. Each owner earns a normal profit. Each firm makes less than before (7 against 8), but there are more firms.' } },
      { fig: { type: 'line', title: 'Brackley as a price taker: profit at $45, normal profit at $37', x: 'Boxes a day', y: 'Dollars a box', xTicks: [3, 4, 5, 6, 7, 8, 9], series: [{ name: 'Price today, 45', pts: [[3, 45], [9, 45]] }, { name: 'MC', pts: [[3, 19], [4, 25], [5, 30], [6, 32], [7, 37], [8, 45], [9, 56]] }, { name: 'ATC', pts: [[3, 45], [4, 40], [5, 38], [6, 37], [7, 37], [8, 38], [9, 40]] }, { name: 'Long-run price, 37', dash: true, pts: [[3, 37], [9, 37]] }], marks: [{ x: 8, y: 45, label: 'Best output today: 8' }, { x: 7, y: 37, label: 'Long run: 7', below: true }], note: 'At 8 boxes the gap between the price line and ATC is 7 a box.' } },
      { p: 'So the long-run equilibrium of a perfectly competitive firm has everything meeting at one point: `P = MR = MC = ATC`, with `ATC` at its lowest. This is efficient in two ways. Goods are made at the lowest possible cost. And the last box is worth to its buyer exactly what it costs to make.' },
      { h3: 'What if the whole industry grows?' },
      { p: 'The **long-run supply curve of the industry** shows the price after entry has finished. Its slope depends on what growth does to input prices:' },
      { list: [
        '**Constant-cost industry**: input prices do not change as it grows, so long-run supply is flat. Our candle makers are like this.',
        '**Increasing-cost industry**: growth bids up input prices, so long-run supply slopes up. This is the usual case, for example when a scarce raw material is needed.',
        '**Decreasing-cost industry**: growth makes inputs cheaper, so long-run supply slopes down. An example is electronics, where suppliers become more efficient as the whole industry expands.'
      ] },
      { trap: 'In perfect competition a single firm that raises its price sells nothing, but the **market** demand line still slopes down. If the question asks about elasticity "faced by the firm", the answer is infinite. If it asks about the market, it is not.' },
      { key: 'A price taker produces where `P = MC`; free entry then drives the price to the lowest `ATC`, so long-run economic profit is zero.' }
    ] },

    { id: 'monopoly', h: 'Monopoly', los: [1], blocks: [
      { p: 'If there is one bridge across a river and the next is fifty miles away, its owner sets the toll. But even the bridge owner cannot charge whatever they like. At a high enough toll, people drive round or stay at home. A **pure monopoly** is a single seller of a product with no good substitute, protected by very high barriers. It has the whole market’s demand line to itself, but it is still limited by that line.' },
      { p: 'What keeps rivals out? The common sources are:' },
      { list: [
        '**Control of a key resource**, such as the only deposit of a mineral.',
        '**Patents and copyrights**, which give a legal right to be the only seller for a limited time, as a reward for inventing.',
        '**A licence or franchise from the government**, such as the right to run the local water network.',
        '**Scale so large that one firm can serve everybody more cheaply than two** (a natural monopoly, in the next section).',
        '**Network effects**, when everybody wants the system that everybody else uses.'
      ] },
      { worked: { title: 'Worked example: Ardle Slate, the only quarry', setup: 'Ardle is the only slate quarry in its region. Demand is `P = 140 − 2Q` (thousand tonnes a year). For simplicity it has no fixed cost and each tonne costs $20, so `MC = ATC = 20`. Find its best price, output and profit.',
        steps: [
          'Marginal revenue: `MR = 140 − 4Q`',
          'Set `MR = MC`: `140 − 4Q = 20`, so `4Q = 120` and `Q = **30**`',
          'Read the price from **demand**, not from `MR`: `P = 140 − 2 × 30 = **80**`',
          'Profit: `(80 − 20) × 30 = 1,800`, in thousands of dollars'
        ],
        answer: 'Ardle sells 30 thousand tonnes at $80 and earns $1.8 million a year. Selling more would add less revenue than cost.' } },
      { trap: 'The most common error with any price searcher is to stop at `MR = MC` and call that number the price. Here `MR = MC = 20`, but the price is 80. Find `Q` from `MR = MC`, then go up to the demand line for `P`.' },
      { fig: { type: 'line', title: 'Ardle Slate as a monopoly: quantity from MR = MC, price from demand', x: 'Quantity (thousand tonnes a year)', y: 'Dollars a tonne', xTicks: [0, 10, 20, 30, 40, 50, 60], series: [{ name: 'Demand', pts: [[0, 140], [30, 80], [60, 20]] }, { name: 'Marginal revenue', pts: [[0, 140], [30, 20], [40, -20]] }, { name: 'MC = ATC = 20', pts: [[0, 20], [60, 20]] }], marks: [{ x: 30, y: 80, label: 'Price 80' }, { x: 30, y: 20, label: 'MR = MC', below: true }, { x: 60, y: 20, label: 'Competition: 60 at price 20' }] } },
      { h3: 'Price, cost and elasticity' },
      { p: 'Put `MR = P × (1 + 1 ÷ E)` equal to `MC` and solve for price. The result shows that a monopoly’s mark-up depends on how sensitive its customers are.' },
      { formula: 'P = MC ÷ (1 + 1 ÷ E)', name: 'Monopoly price from marginal cost and elasticity', vars: [['E', 'own-price elasticity at the chosen price (negative)'], ['MC', 'marginal cost']], where: 'Ardle: `E = −0.5 × (80 ÷ 30) = −1.3333`, so `P = 20 ÷ (1 − 0.75) = 80`.' },
      { p: 'If demand were more elastic, say `E = −5`, the price would be `20 ÷ (1 − 0.2) = 25`, close to cost. The better the substitutes, the smaller the mark-up. And a monopoly always ends up on the elastic part of demand, because `MR` must be positive to equal a positive `MC`.' },
      { h3: 'What society loses' },
      { p: '**Consumer surplus** is the gap between what buyers would have paid and what they do pay, added over all units. On a straight demand line it is a triangle: half of base times height. **Producer surplus** is the gap between price and marginal cost, added over all units.' },
      { worked: { title: 'Worked example: monopoly against perfect competition', setup: 'Suppose the same slate came from many small quarries, each with a cost of $20. Competition would push the price to 20.',
        steps: [
          'Competitive output: `140 − 2Q = 20`, so `Q = 60`. Consumer surplus: `½ × 60 × (140 − 20) = 3,600`, and profit is 0',
          'Monopoly consumer surplus: `½ × 30 × (140 − 80) = 900`',
          'Monopoly producer surplus: `(80 − 20) × 30 = 1,800`',
          'Total under monopoly: `900 + 1,800 = 2,700`, against 3,600',
          'Lost to everybody: `3,600 − 2,700 = **900**`'
        ],
        answer: 'Buyers lose 2,700 (from 3,600 down to 900). Of that, 1,800 goes to the quarry as profit and 900 goes to nobody. This **deadweight loss** is trade that both sides wanted but that never happened, because the price was held above cost.' } },
      { p: 'In the **long run** a monopoly’s profit can last, because nobody can enter. It is not guaranteed. A monopoly can lose money if few people want its product, patents run out, new technology goes round the barrier, and governments may step in. Some economists add a point in favour of temporary monopoly: the hope of high profit is what pays for invention.' },
      { p: 'A monopoly has **no supply curve**. A supply curve says "at this price, I would sell this much". A monopoly does not react to a price; it chooses a price and quantity pair from the demand line. The same is true of every firm that sets its own price.' },
      { key: 'A monopoly sets `Q` where `MR = MC`, takes `P` from demand, sells less at a higher price than a competitive market would, and can keep its profit only while the barriers hold.' }
    ] },

    { id: 'discrimination-natural', h: 'Price discrimination and natural monopoly', los: [1], blocks: [
      { p: 'Two people sit side by side on a train. One paid $30 months ago and the other paid $95 this morning, for the same journey. Charging different buyers different prices for the same thing, when the cost is the same, is **price discrimination**. It lets a firm with pricing power collect more of what each buyer is willing to pay.' },
      { p: 'It needs three things: the firm has some pricing power, it can tell apart buyers with different elasticities, and buyers cannot resell to one another. Without the last one, cheap buyers would supply everybody.' },
      { list: [
        '**First-degree (perfect)**: every buyer pays the most they are willing to pay. The seller takes all the consumer surplus, and output rises to the competitive level. It is rare in pure form; a skilled haggler comes close.',
        '**Second-degree**: the seller cannot see who is who, so it offers a menu and buyers sort themselves. Examples are bulk discounts, and business against economy seats.',
        '**Third-degree**: the seller splits buyers into groups by something it can see, such as age, place or time of booking, and charges each group its own price. Examples are student tickets and off-peak fares.'
      ] },
      { worked: { title: 'Worked example: two groups, two prices', setup: 'A cable car has a marginal cost of $20 a ride. Tourists’ demand is `P = 100 − Q`. Residents’ demand is `P = 60 − Q`. Compare separate prices with a single price.',
        steps: [
          'Tourists: `100 − 2Q = 20`, so `Q = 40`, `P = 60`, profit `(60 − 20) × 40 = 1,600`',
          'Residents: `60 − 2Q = 20`, so `Q = 20`, `P = 40`, profit `(40 − 20) × 20 = 400`',
          'Total with two prices: `1,600 + 400 = 2,000`',
          'One price for all: add the quantities, `Q = (100 − P) + (60 − P) = 160 − 2P`, so `P = 80 − 0.5Q`',
          '`MR = 80 − Q = 20` gives `Q = 60` and `P = 50`, with profit `(50 − 20) × 60 = 1,800`'
        ],
        answer: 'Splitting the market earns 2,000 instead of 1,800. Tourists pay more than the single price (60 against 50) and residents pay less (40).' } },
      { p: 'Check the elasticities at those prices. A $1 change moves each group’s quantity by 1, so tourists have `E = −1 × (60 ÷ 40) = −1.5` and residents have `E = −1 × (40 ÷ 20) = −2.0`. The group with the **less elastic** demand pays the **higher** price.' },
      { trap: 'First-degree price discrimination leaves buyers with no surplus, but it also leaves no deadweight loss: everybody who values the product above its marginal cost gets it. A question may ask which group loses, or whether output falls. They are different questions.' },
      { h3: 'Natural monopoly' },
      { p: 'A water company must lay pipes under every street before it sells the first litre. After that, one more litre costs almost nothing. Average cost keeps falling as output grows, right through the amount the whole market wants. A second company would need a second set of pipes. When one firm can serve the market at a lower cost than two or more, it is a **natural monopoly**. Regulators usually allow one firm and control its price.' },
      { worked: { title: 'Worked example: three prices for Tarn Water', setup: 'Tarn has a fixed cost of 1,000 and a marginal cost of 10, so `ATC = 10 + 1,000 ÷ Q`. Demand is `P = 130 − 2Q`.',
        steps: [
          '**No regulation**: `MR = 130 − 4Q = 10`, so `Q = 30`, `P = 70`. Profit is `(70 − 10) × 30 − 1,000 = 800`',
          '**Price equal to marginal cost**: `130 − 2Q = 10`, so `Q = 60`, `P = 10`. Margin over variable cost is 0, so the loss is the whole fixed cost, `1,000`',
          '**Price equal to average cost**: we need `130 − 2Q = 10 + 1,000 ÷ Q`. Multiply by `Q` and tidy up: `Q² − 60Q + 500 = 0`, which gives `(Q − 50) × (Q − 10) = 0`',
          'Take the larger output, `Q = 50`: `P = 130 − 100 = 30` and `ATC = 10 + 20 = 30`, so economic profit is 0'
        ],
        answer: 'Marginal cost pricing is best for users but ruins the firm unless the state pays the gap of 1,000. Average cost pricing lets it break even and serves 50 instead of 30.' } },
      { fig: { type: 'line', title: 'Tarn Water: average cost falls all the way across the market', x: 'Quantity', y: 'Price or cost', series: [{ name: 'Demand', pts: [[10, 110], [20, 90], [30, 70], [40, 50], [50, 30], [60, 10]] }, { name: 'ATC', pts: [[10, 110], [20, 60], [30, 43.33], [40, 35], [50, 30], [60, 26.67]] }, { name: 'MC', pts: [[10, 10], [60, 10]] }], marks: [{ x: 30, y: 70, label: 'Unregulated: 70' }, { x: 50, y: 30, label: 'P = ATC: 30', below: true }, { x: 60, y: 10, label: 'P = MC: 10' }] } },
      { p: 'If two firms each supplied half of the 50, each would have an average cost of `10 + 1,000 ÷ 25 = 50`. One firm does it for 30. That is the case for allowing a single supplier.' },
      { p: 'Average cost pricing is the usual tool, and it is close to "rate of return" regulation: the price is set so that investors earn a normal return. Its weak spot is incentives. If every cost is passed on to customers, the firm has little reason to save.' },
      { key: 'Price discrimination charges more to the less elastic group; a natural monopoly has falling average cost across the whole market, so regulators often set `P = ATC`.' }
    ] },

    { id: 'monopolistic-competition', h: 'Monopolistic competition: price and output in the short and long run', los: [2, 0], blocks: [
      { p: 'Your street has eleven places to eat. One of them is your favourite. If it raises prices by 5%, you still go. If it raises them by 40%, you try the one next door. That is **monopolistic competition**: many sellers, products that are different but close substitutes, easy entry and exit, and a little pricing power for each. Firms compete with brand, quality, place and service as well as price.' },
      { p: 'Each firm faces its own demand line. It slopes down, because loyal customers stay when the price rises. It is fairly elastic, because good substitutes are near. How elastic depends on how special the product feels.' },
      { h3: 'Short run: act like a small monopoly' },
      { p: 'In the short run the firm does exactly what a monopoly does: find `Q` where `MR = MC`, then read the price from its own demand line.' },
      { worked: { title: 'Worked example: Fennel Soaps in a good year', setup: 'Fennel’s scented soap is the fashion this year, with demand `P = 74 − 1.5Q` (cases a day). Costs are as before: `TC = 200 + 10Q + 0.5Q²` and `MC = 10 + Q`.',
        steps: [
          'Double the slope: `MR = 74 − 3Q`',
          'Set `MR = MC`: `74 − 3Q = 10 + Q`, so `4Q = 64` and `Q = **16**`',
          'Price from demand: `P = 74 − 1.5 × 16 = **50**`',
          'Total cost: `TC = 200 + 160 + 128 = 488`, so `ATC = 488 ÷ 16 = 30.50`',
          'Profit: `(50 − 30.50) × 16 = **312**`'
        ],
        answer: 'Fennel earns an economic profit of $312 a day. It could just as easily have been a loss, as in the bad season we saw earlier.' } },
      { fig: { type: 'line', title: 'Fennel Soaps in the short run: price well above average cost', x: 'Cases a day', y: 'Dollars a case', xTicks: [8, 12, 16, 20, 24], series: [{ name: 'Demand', pts: [[8, 62], [12, 56], [16, 50], [20, 44], [24, 38]] }, { name: 'MR', pts: [[8, 50], [12, 38], [16, 26], [20, 14], [24, 2]] }, { name: 'ATC', pts: [[8, 39], [12, 32.67], [16, 30.5], [20, 30], [24, 30.33]] }, { name: 'MC', dash: true, pts: [[8, 18], [12, 22], [16, 26], [20, 30], [24, 34]] }], marks: [{ x: 16, y: 50, label: 'Price 50' }, { x: 16, y: 30.5, label: 'ATC 30.50' }] } },
      { h3: 'Long run: entry shifts the firm’s demand' },
      { p: 'Others notice the $312. New scented soaps appear, and nothing stops them. Each new brand takes some of Fennel’s customers, so Fennel’s demand line **shifts left**, and usually gets flatter as closer substitutes arrive. Entry goes on until economic profit is zero. If firms were making losses, exit would do the reverse.' },
      { worked: { title: 'Worked example: Fennel after the copycats arrive', setup: 'Entry has pushed Fennel’s demand down to `P = 50 − 1.5Q`. Costs are the same. Find the new price, output and profit.',
        steps: [
          '`MR = 50 − 3Q` and `MC = 10 + Q`, so `4Q = 40` and `Q = **10**`',
          'Price: `P = 50 − 15 = **35**`',
          'Average total cost: `ATC = 200 ÷ 10 + 10 + 0.5 × 10 = 20 + 10 + 5 = 35`',
          'Profit: `(35 − 35) × 10 = 0`'
        ],
        answer: 'Price equals average total cost, so Fennel breaks even and entry stops. But marginal cost is only `10 + 10 = 20`, well below the price of 35.' } },
      { fig: { type: 'line', title: 'Fennel Soaps in the long run: demand just touches average cost', x: 'Cases a day', y: 'Dollars a case', xTicks: [6, 8, 10, 12, 16, 20], series: [{ name: 'Demand after entry', pts: [[6, 41], [8, 38], [10, 35], [12, 32], [16, 26], [20, 20]] }, { name: 'ATC', pts: [[6, 46.33], [8, 39], [10, 35], [12, 32.67], [16, 30.5], [20, 30]] }], marks: [{ x: 10, y: 35, label: 'P = ATC = 35' }, { x: 20, y: 30, label: 'Lowest ATC, 30' }], note: 'At every other output the demand line lies below ATC, so the best that Fennel can do is break even.' } },
      { h3: 'Two gaps compared with perfect competition' },
      { list: [
        '**Price is above marginal cost** (35 against 20). Some buyers who value a case at more than it costs to make do not get one.',
        '**Output is below the lowest-cost level.** `ATC` is lowest at 20 cases, where it is 30. Fennel makes only 10. The missing 10 cases are called **excess capacity**.'
      ] },
      { p: 'Is that waste? Partly. But buyers also get variety. Many people would rather have eleven different restaurants with some empty tables than one enormous canteen that is always full. The higher price is what they pay for choice.' },
      { p: 'There is no well-defined supply curve here, for the same reason as in monopoly. The firm does not take a price and answer with a quantity. It picks a point on its own demand line, and that depends on demand as well as on `MC`.' },
      { trap: 'In the long run both perfect and monopolistic competition have `P = ATC`. Only perfect competition has `P = MC` and `ATC` at its lowest point. An answer that says "monopolistic competitors produce at minimum average total cost in the long run" is wrong.' },
      { key: 'Monopolistic competitors set `MR = MC` and price from demand; entry then shifts demand left until `P = ATC`, above `MC` and to the left of the lowest `ATC`.' }
    ] },

    { id: 'differentiation-strategy', h: 'Pricing strategy when products differ', los: [2], blocks: [
      { p: 'Fennel cannot stop rivals from entering. What it can do is become harder to copy. The whole strategy of a monopolistic competitor is to win back a little pricing power each time competition takes it away.' },
      { list: [
        '**Product differentiation**: better scent, prettier box, a story about the makers. If buyers see fewer substitutes, demand becomes less elastic and moves right. The firm can charge more.',
        '**Innovation**: a new version earns a short-run profit until it is copied. Then the firm needs another one. A strong company in this kind of market is running all the time.',
        '**Advertising**: it tells buyers what is on offer, and it builds a brand that makes the product feel special.',
        '**Price discrimination**: vouchers, happy hours and loyalty cards charge different customers different prices, as we saw under monopoly.'
      ] },
      { p: 'Advertising is a cost. An advertising campaign with a set budget is a fixed cost, so it lifts `ATC` but not `MC`. It pays only if it adds more to revenue than to cost. If it brings many more sales, the fixed cost is spread wider and `ATC` may even fall.' },
      { worked: { title: 'Worked example: is the campaign worth it?', setup: 'Fennel is in its long-run position, with `Q = 10`, `P = 35` and no profit. A campaign costs $70 a day and would move demand back up to `P = 58 − 1.5Q`.',
        steps: [
          '`MR = 58 − 3Q` and `MC = 10 + Q`, so `4Q = 48` and `Q = 12`',
          'Price: `P = 58 − 18 = 40`, and `TR = 40 × 12 = 480`',
          'Cost without the campaign: `200 + 120 + 72 = 392`',
          'Cost with the campaign: `392 + 70 = 462`',
          'Profit: `480 − 462 = **18**`'
        ],
        answer: 'The campaign lifts daily profit from 0 to $18, so it is worth running, for now. Any campaign costing more than $88 a day would lose money. When rivals answer with their own, the gain will shrink.' } },
      { p: 'From society’s side, advertising cuts both ways. Critics say that it raises cost and creates differences that are only in the mind. Supporters say that it gives buyers information, and that a brand name is a promise: a firm with a reputation to lose has a reason to keep its quality up.' },
      { eg: 'In a strange town, a traveller often chooses a chain restaurant they know. It may not be the best food in town, but the brand tells them what they will get. That information has value, and they pay a little extra for it.' },
      { p: 'For an analyst, the lesson is about how long a high margin can last. In a market with low barriers, a fat margin invites copies. Ask what is hard to copy: a patent, a trusted brand, a location. If the answer is "nothing", expect the margin to drift down to a normal return.' },
      { trap: 'Successful differentiation makes demand **less** elastic, not more. Elastic demand is what you have when customers see plenty of equally good substitutes.' },
      { key: 'With low barriers, pricing power has to be renewed again and again through differentiation, innovation and advertising, and advertising pays only when it adds more revenue than cost.' }
    ] },

    { id: 'oligopoly-kinked', h: 'Oligopoly: living with a few rivals', los: [3, 1], blocks: [
      { p: 'Two petrol stations face each other across a road. When one changes the price on its sign, the other sees it within minutes. Neither can decide anything without asking "what will they do?". That is the heart of **oligopoly**: a market with a few large sellers, high barriers to entry, and **interdependence**. Each firm’s best move depends on the moves of the others. A market with exactly two sellers is a **duopoly**.' },
      { p: 'The product can be nearly identical (cement, steel) or differentiated (cars, mobile plans). The barriers are often economies of scale: when the minimum efficient scale is a large part of the market, there is room for only a few firms.' },
      { p: 'The profit rule does not change: each firm wants `MR = MC`. What is hard is knowing the demand line, because it depends on how rivals react. Since there are many ways to react, there is no single model of oligopoly. There are several, and each fits a different kind of rivalry:' },
      { table: { caption: 'Four ways to think about oligopoly', head: ['Model', 'What it assumes about rivals', 'Main result'], rows: [
        ['Kinked demand', 'They match price cuts but ignore price rises', 'Price tends to stay put'],
        ['Cournot', 'All choose output at the same time and take the others’ output as fixed', 'Price between monopoly and competition'],
        ['Nash (game theory)', 'Each picks its best reply to the others’ best choices', 'A stable result that may be poor for all'],
        ['Leadership (Stackelberg, dominant firm)', 'One firm moves first or sets the price, the others follow', 'The leader earns more']
      ] } },
      { h3: 'The kinked demand curve' },
      { p: 'Suppose that a ferry line charges $50 and carries 100 passengers a trip. If it **raises** its fare, its rival keeps quiet and collects the passengers who switch. So above 50, demand is very elastic. If it **cuts** its fare, the rival cuts too, so few new passengers arrive. Below 50, demand is less elastic. The demand line has a bend, or kink, at the current price.' },
      { p: 'Because demand has two slopes, `MR` comes in two pieces with a gap between them, right under the kink. If marginal cost passes anywhere through the gap, the best quantity is still 100 and the best price is still 50.' },
      { worked: { title: 'Worked example: how far can cost move before the fare does?', setup: 'Above the kink demand is `P = 70 − 0.2Q`. Below it, demand is `P = 90 − 0.4Q`. Both give a price of 50 at `Q = 100`.',
        steps: [
          'Upper `MR` (double the slope): `70 − 0.4Q`. At `Q = 100` it is 30',
          'Lower `MR`: `90 − 0.8Q`. At `Q = 100` it is 10',
          'So `MR` drops from 30 to 10 at 100 passengers. With any `MC` between 10 and 30, the best choice is `Q = 100` and `P = 50`',
          'If `MC` rises to 34, the upper piece decides: `70 − 0.4Q = 34`, so `Q = 90` and `P = 70 − 18 = 52`'
        ],
        answer: 'Fuel cost can move up or down a long way before the fare changes. This is one explanation of why prices in an oligopoly can be **sticky**.' } },
      { fig: { type: 'line', title: 'The kink at 50 leaves a gap in marginal revenue', x: 'Passengers a trip', y: 'Dollars', xTicks: [50, 100, 150], yMin: -40, series: [{ name: 'Demand', pts: [[50, 60], [100, 50], [150, 30]] }, { name: 'Marginal revenue', pts: [[50, 50], [100, 30], [100, 10], [150, -30]] }, { name: 'MC of 20', dash: true, pts: [[50, 20], [150, 20]] }], marks: [{ x: 100, y: 50, label: 'Kink: price 50' }], note: 'MC can lie anywhere in the gap from 10 to 30 and the best price stays at 50.' } },
      { p: 'Check the two elasticities at the kink. Above: `(1 ÷ (−0.2)) × (50 ÷ 100) = −2.5`. Below: `(1 ÷ (−0.4)) × (50 ÷ 100) = −1.25`. Demand is more elastic for a price rise than for a price cut, as the story requires.' },
      { trap: 'The kinked model explains why a price **stays** where it is. It does not explain **how the price got there** in the first place. That is its main weakness and a favourite exam point.' },
      { key: 'In oligopoly each firm’s demand depends on its rivals’ reactions; if they match cuts but not rises, demand is kinked, `MR` has a gap and the price is sticky.' }
    ] },

    { id: 'cournot', h: 'Cournot: choosing output at the same time', los: [3], blocks: [
      { p: 'Back to the slate quarry. A second one, Breck, opens across the valley with the same cost of $20 a tonne. Every spring both must decide how much to dig before they know what the other has decided. The slate is identical, so the price depends on the total. In the **Cournot model** each firm picks its best output while taking the other’s output as given, and the market rests when neither wants to change.' },
      { worked: { title: 'Worked example: Ardle’s best reply to Breck', setup: 'Market demand is `P = 140 − 2Q`, where `Q = q_A + q_B`. Marginal cost is 20 for both. Find Ardle’s best `q_A` for any `q_B`.',
        steps: [
          'Put the total into demand: `P = 140 − 2q_B − 2q_A`. For Ardle, the part `140 − 2q_B` is a fixed starting point',
          'Double the slope on its own output: `MR_A = 140 − 2q_B − 4q_A`',
          'Set it equal to `MC`: `140 − 2q_B − 4q_A = 20`',
          'Solve: `4q_A = 120 − 2q_B`, so `q_A = 30 − 0.5q_B`'
        ],
        answer: 'This is Ardle’s **reaction function**. For every extra tonne Breck digs, Ardle digs half a tonne less. If Breck digs nothing, Ardle is back to the monopoly output of 30.' } },
      { worked: { title: 'Worked example: the Cournot equilibrium', setup: 'Breck has the same costs, so its reply is `q_B = 30 − 0.5q_A`. Find the outputs that are best replies to each other.',
        steps: [
          'The firms are identical, so in equilibrium `q_A = q_B = q`',
          '`q = 30 − 0.5q`, so `1.5q = 30` and `q = **20**`',
          'Total output is 40, and the price is `P = 140 − 2 × 40 = **60**`',
          'Profit of each: `(60 − 20) × 20 = 800`, or 1,600 together'
        ],
        answer: 'If Breck digs 20, Ardle’s best is 20, and the other way round. Neither wants to move.' } },
      { fig: { type: 'line', title: 'Each quarry’s best reply; they cross at 20 and 20', x: 'Breck’s output', y: 'Ardle’s output', xTicks: [0, 10, 15, 20, 30], series: [{ name: 'Ardle’s best reply', pts: [[0, 30], [10, 25], [20, 20], [30, 15]] }, { name: 'Breck’s best reply', pts: [[15, 30], [20, 20], [25, 10], [30, 0]] }], marks: [{ x: 20, y: 20, label: 'Cournot equilibrium' }] } },
      { p: 'How would they get there? Suppose Ardle starts with 30. Breck replies with `30 − 15 = 15`. Ardle replies to that with `30 − 7.5 = 22.5`. Breck answers with 18.75, Ardle with 20.625, and so on. Each step brings them closer to 20.' },
      { p: 'Compare the results with what we know. A monopoly sells 30 at a price of 80. Competition sells 60 at 20. Two Cournot rivals sell 40 at 60: in between. With more equal firms, the total moves towards the competitive level. For this market, five equal firms would sell 50 in total at a price of 40.' },
      { p: 'The result depends on competing in **quantities**. If two firms with an identical product compete in **price** instead, each can take the whole market by going a cent lower. They would undercut each other until the price reached marginal cost, so two firms would be enough to give the competitive price of 20. This price-setting version is called the Bertrand model.' },
      { trap: 'In Cournot, both firms move **at the same time** and each assumes that the other’s output will **not** change. If the question says that one firm moves first, it is Stackelberg, not Cournot.' },
      { key: 'In Cournot each firm’s output is the best reply to the other’s, which gives a price between monopoly and competition.' }
    ] },

    { id: 'nash-collusion', h: 'Nash equilibrium, collusion and cartels', los: [3], blocks: [
      { p: 'If you and your rival both advertise, you both spend money and nobody gains customers. If only one does, that one wins. **Game theory** studies choices like this, where your result depends on what others do.' },
      { def: ['Nash equilibrium', 'A set of choices, one for each firm, in which no firm can do better by changing its own choice alone, given what the others have chosen.'] },
      { p: 'The Cournot result is one example. It leaves the two quarries with 1,600 between them, but a monopoly would earn 1,800. So Ardle and Breck could do better together: dig 15 each, keep the price at 80, and earn 900 each. Will such an agreement hold? Let each choose between 15 (cooperate) and 20 (compete).' },
      { table: { caption: 'Payoff table: yearly profit in $000 (Ardle’s first, then Breck’s)', head: ['', 'Breck digs 15', 'Breck digs 20'], rows: [
        ['Ardle digs 15', '900, 900', '750, 1,000'],
        ['Ardle digs 20', '1,000, 750', '800, 800']
      ] } },
      { worked: { title: 'Worked example: filling in and solving the table', setup: 'Work out the off-diagonal cells, then look for the Nash equilibrium.',
        steps: [
          'If Ardle digs 20 and Breck 15, the total is 35 and the price is `140 − 2 × 35 = 70`',
          'Ardle earns `(70 − 20) × 20 = 1,000` and Breck earns `(70 − 20) × 15 = 750`',
          'Ardle asks: if Breck digs 15, is 20 better than 15? Yes, `1,000 > 900`',
          'If Breck digs 20, is 20 better than 15? Yes, `800 > 750`',
          'So 20 is best for Ardle whatever Breck does. Breck’s table is the same, so it digs 20 too'
        ],
        answer: 'The Nash equilibrium is (20, 20) with 800 each, although both would prefer (15, 15) with 900 each. Each firm’s private interest leads both to a worse place.' } },
      { p: 'A choice that is best whatever the other side does is a **dominant strategy**. A game in which dominant strategies lead both sides to a worse result than cooperation is called a **prisoner’s dilemma**.' },
      { h3: 'Solving a table that is not symmetric' },
      { p: 'Exam tables often have two different firms. The method is the same: fix the rival’s choice, find your best reply, then switch sides. A cell is a Nash equilibrium when both firms are playing a best reply.' },
      { table: { caption: 'Two airlines choose a fare (profit in $ million: Corvi first, then Dunmore)', head: ['', 'Dunmore: high fare', 'Dunmore: low fare'], rows: [
        ['Corvi: high fare', '50, 70', '20, 60'],
        ['Corvi: low fare', '60, 30', '35, 40']
      ] } },
      { worked: { title: 'Worked example: finding the equilibrium and the price of peace', setup: 'Use the airline table. First find the Nash equilibrium, then see if cooperation could be paid for.',
        steps: [
          'Corvi, if Dunmore is high: 60 (low) beats 50. If Dunmore is low: 35 (low) beats 20. So Corvi always chooses low',
          'Dunmore, if Corvi is low: 40 (low) beats 30. So Dunmore chooses low as well',
          'Nash equilibrium: both low, with 35 and 40, a total of `35 + 40 = 75`',
          'Both high would give `50 + 70 = 120`, but Corvi would cheat to get 60 instead of 50',
          'Dunmore could pay Corvi more than `60 − 50 = 10` to stay high, and up to `70 − 40 = 30` before it is no better off than now'
        ],
        answer: 'Any payment between 10 and 30 would make both prefer high fares. It would also be an illegal agreement in most countries.' } },
      { p: 'Dunmore has no dominant strategy here: it prefers high if Corvi is high (70 against 60) and low if Corvi is low. A Nash equilibrium does not need every firm to have one.' },
      { h3: 'Collusion and cartels' },
      { p: '**Collusion** is an agreement, open or silent, to limit competition by fixing prices, sharing out markets or holding back output. A formal, open agreement among producers is a **cartel**. It tries to act like one monopoly: set total output where the group’s `MR = MC`, then give each member a quota. For our quarries that means 30 in total, 15 each.' },
      { p: 'Each member is tempted to cheat, as the table showed: a cheating Ardle gains 100. Competition law forbids cartels between firms in most countries, so members cannot go to court when someone breaks the deal. Whether it holds depends on conditions like these:' },
      { list: [
        '**Number and size of sellers**: a few firms, or one clear leader, makes agreement and policing easier.',
        '**Similarity of products**: with identical goods there is only one price to agree on. With many versions, cheating can hide in the details.',
        '**Similarity of costs**: firms with the same costs want the same price. A low-cost member wants a lower one.',
        '**Size and frequency of orders**: small, regular orders make cheating less tempting and easier to see. One huge order is worth breaking the deal for.',
        '**Threat of retaliation**: if the others can punish a cheat quickly, by flooding the market for example, the deal is safer.',
        '**Outside competition**: high profits attract new firms and substitutes from outside the group. Without high barriers, the cartel falls apart.'
      ] },
      { p: 'Time helps as well. In a one-off game Ardle cheats. If the two meet every year, cheating brings a gain of 100 once, then a loss of 100 every year (800 instead of 900) after Breck stops cooperating. Firms that expect to meet again and again find it easier to keep prices high without ever speaking.' },
      { trap: 'The Nash equilibrium is **not** the cell with the largest total. It is the cell from which nobody wants to move alone. Exam options usually include the cooperative cell to catch people who add up the profits.' },
      { key: 'In a Nash equilibrium nobody gains by moving alone; it often pays each firm less than cooperation, and that same temptation is what breaks cartels.' }
    ] },

    { id: 'leadership', h: 'Leaders and followers: Stackelberg and the dominant firm', los: [3], blocks: [
      { p: 'In many industries one firm moves first. It announces its new capacity or its price list, and the others adjust. The leader’s advantage is that it can see through the followers’ eyes before it acts.' },
      { h3: 'Stackelberg: the first mover in output' },
      { p: 'In the **Stackelberg model** the leader chooses its output first and the follower replies. The leader knows how the follower will reply, because it knows the follower’s reaction function. So it builds that reply into its own demand.' },
      { worked: { title: 'Worked example: Ardle moves first', setup: 'Ardle opens its new pit before Breck decides. Breck will reply with `q_B = 30 − 0.5q_A`.',
        steps: [
          'Put Breck’s reply into demand: `P = 140 − 2q_A − 2 × (30 − 0.5q_A)`',
          'Tidy up: `P = 140 − 2q_A − 60 + q_A = 80 − q_A`. This is the demand that Ardle really faces',
          'Double the slope: `MR_A = 80 − 2q_A`. Set it equal to 20: `q_A = **30**`',
          'Breck replies: `q_B = 30 − 15 = **15**`',
          'Total 45, so `P = 140 − 90 = **50**`',
          'Profits: Ardle `(50 − 20) × 30 = 900`, Breck `(50 − 20) × 15 = 450`'
        ],
        answer: 'Moving first lifts Ardle from 800 to 900 and pushes Breck from 800 down to 450. By committing to a large output, the leader forces the follower to be small. This is **first-mover advantage**.' } },
      { table: { caption: 'The slate market under each structure', head: ['Structure', 'Total output', 'Price', 'Total profit ($000)'], rows: [
        ['Monopoly or perfect cartel', '30', '80', '1,800'],
        ['Cournot', '40', '60', '1,600'],
        ['Stackelberg', '45', '50', '1,350'],
        ['Perfect competition', '60', '20', '0']
      ] } },
      { h3: 'The dominant firm: the leader in price' },
      { p: 'Sometimes one firm is much larger, usually because its costs are lower, and is surrounded by a **competitive fringe** of small ones. The big firm sets the price. The small ones behave as price takers: they accept that price and sell as much as they like at it. The leader serves what is left.' },
      { worked: { title: 'Worked example: Halden Salt sets the price', setup: 'Market demand for road salt is `Q = 240 − 2P`. The small producers together supply `Q = P`. Halden’s marginal cost is 20.',
        steps: [
          'Halden’s own demand is what the fringe leaves: `(240 − 2P) − P = 240 − 3P`',
          'Turn it round: `P = 80 − Q ÷ 3`',
          'Double the slope: `MR = 80 − 2Q ÷ 3`. Set it equal to 20: `2Q ÷ 3 = 60`, so `Q = **90**`',
          'Price: `P = 80 − 90 ÷ 3 = **50**`',
          'The fringe supplies 50, and the market buys `240 − 100 = 140`, which is `90 + 50`'
        ],
        answer: 'Halden sells 90 of 140, a share of 64.3%, and earns `(50 − 20) × 90 = 2,700` over variable cost.' } },
      { p: 'Why do the small firms not cut the price to win customers? If they did, Halden, with its lower costs, could go lower still and drive them out. But the leader’s position is not safe for ever. Its high price invites the fringe to grow and new firms to come in. Over time a dominant firm’s share usually shrinks, unless its cost advantage is protected.' },
      { h3: 'Oligopoly in the long run' },
      { p: 'High barriers mean that economic profit **can** last in an oligopoly. Still, it tends to be worn away over the years. Rivals copy, new technology appears, and firms outside the group find a way in. Firms protect their profit through innovation, cost cutting and advertising. A price war is seldom a good idea, because rivals can respond the same day.' },
      { p: 'And as with monopoly, there is no well-defined supply curve. The best price and quantity depend on demand and on what rivals are expected to do, so a firm’s output cannot be read off its cost curve alone.' },
      { trap: 'In the dominant firm model, the leader’s demand is market demand **minus** the fringe’s supply. The leader does not take the whole market demand line; only a monopoly does.' },
      { key: 'A Stackelberg leader gains by committing to a large output first; a dominant firm sets the price from the demand left over by the small firms, which then act as price takers.' }
    ] },

    { id: 'identify', h: 'Identifying the market structure of a company', los: [4, 1], blocks: [
      { p: 'A company report never says "we are a monopolistic competitor". The analyst has to work it out. It matters: structure tells you how much of today’s margin is likely to survive.' },
      { list: [
        '**Start with barriers.** If firms can come in easily, think of perfect or monopolistic competition. If they cannot, think of oligopoly or monopoly.',
        '**Then look at the product.** With low barriers, an identical product points to perfect competition and a differentiated one to monopolistic competition.',
        '**Then count sellers and watch how they behave.** With high barriers, a few firms that follow each other’s moves point to oligopoly. One firm with no good substitute points to monopoly.',
        '**Check against the numbers.** Look at profit margins over many years, price changes, market shares, and the concentration measures in the next section.'
      ] },
      { table: { caption: 'Reading the clues (invented companies)', head: ['What you read', 'Structure', 'Why'], rows: [
        ['Sells raw oats at the exchange price; 4,000 growers', 'Perfect competition', 'Identical product, price taker'],
        ['Runs hair salons with its own style; many rivals nearby', 'Monopolistic competition', 'Many sellers, differentiated, easy entry'],
        ['One of three makers of large lifts; each matches the others’ price lists', 'Oligopoly', 'Few firms, high barriers, interdependence'],
        ['Holds the only licence to supply gas to a city; its price is set by a regulator', 'Monopoly', 'Single seller behind a legal barrier']
      ] } },
      { h3: 'Optimal output and profit: the summary' },
      { table: { caption: 'What each structure means for price, output and profit', head: ['', 'Perfect competition', 'Monopolistic competition', 'Oligopoly', 'Monopoly'], rows: [
        ['Best output', '`MR = MC`', '`MR = MC`', '`MR = MC`, given rivals’ reactions', '`MR = MC`'],
        ['Price against `MR`', '`P = MR`', '`P > MR`', '`P > MR`', '`P > MR`'],
        ['Price against `MC`', '`P = MC`', '`P > MC`', '`P > MC` in most models', '`P > MC`'],
        ['Short-run economic profit', 'Positive, zero or negative', 'Positive, zero or negative', 'Positive, zero or negative', 'Positive, zero or negative'],
        ['Long-run economic profit', 'Zero', 'Zero', 'Can be positive, tends to fade', 'Can be positive if barriers hold'],
        ['Long-run `ATC`', 'At its lowest', 'Above its lowest', 'Usually above its lowest', 'Usually above its lowest'],
        ['Supply curve of the firm', '`MC` above lowest `AVC`', 'Not well defined', 'Not well defined', 'Not well defined']
      ] } },
      { p: 'The regulator’s side is similar. Before it allows a big merger, a competition authority asks which other products customers could switch to, how easily new firms could enter, and how concentrated the market would become. The chapter on industry and competitive analysis, in Equity Investments, builds these ideas into a full study of an industry.' },
      { trap: 'Large size alone does not make a monopoly, and many brands do not prove strong competition. Ten soap brands on the shelf may belong to two companies. Count the **owners**, not the labels.' },
      { key: 'Ask about barriers first, then the product, then the number of sellers and whether they react to one another.' }
    ] },

    { id: 'concentration', h: 'Measuring market power: elasticity, concentration ratio and the Herfindahl-Hirschman index', los: [4], blocks: [
      { p: 'Words like "few" and "large" are vague. Regulators and analysts want a number. There are two routes: estimate how customers react to price, or look at how the market is shared out.' },
      { h3: 'Route 1: estimate the elasticity of demand' },
      { p: 'Pricing power is the ability to raise price without losing many customers. So the direct test is the elasticity of the demand that a firm faces. Very high elasticity means that it is close to perfect competition. Low elasticity means considerable power. Elasticity can be estimated with statistics (regression), using prices and quantities over many periods, or across many places or customers at one time.' },
      { p: 'In practice this is hard. The prices and quantities we observe are results of demand **and** supply moving together, so it is difficult to separate one from the other. It needs a lot of data, and past behaviour may not repeat. That is why people often turn to the second route.' },
      { h3: 'Route 2: the concentration ratio' },
      { formula: 'CR_N = s_1 + s_2 + ... + s_N', name: 'N-firm concentration ratio', vars: [['s_1', 'market share of the largest firm, in percent'], ['N', 'how many of the largest firms are included, often 4 or 5']], where: 'It is close to 0% in perfect competition and is 100% in a monopoly.' },
      { p: 'It is quick and easy: list the largest firms and add their market shares. But it is a rough tool. It does not see how the total is divided among the top firms, and it can miss a merger between two of them.' },
      { h3: 'The Herfindahl-Hirschman index' },
      { formula: 'HHI = Σ_(i=1)^n s_i^2', name: 'Herfindahl-Hirschman index (HHI)', vars: [['s_i', 'market share of firm i, in percent'], ['n', 'number of firms counted']], where: 'With shares in percent, it runs from near 0 to `100² = 10,000` for a monopoly. With shares as decimals, it runs from near 0 to 1.' },
      { p: 'Squaring gives big firms far more weight than small ones. A firm with 40% adds 1,600. Four firms with 10% each add only 400 together. That is why the index notices a dominant firm, and why leaving out tiny firms hardly changes it.' },
      { worked: { title: 'Worked example: the paint market before and after a merger', setup: 'Eight paint makers have market shares of 35, 25, 15, 10, 5, 5, 3 and 2 percent. Find the four-firm ratio and the `HHI`. Then let the two largest merge.',
        steps: [
          'Four-firm ratio: `CR_4 = 35 + 25 + 15 + 10 = **85%**`',
          'Squares: 1,225, 625, 225, 100, 25, 25, 9 and 4',
          '`HHI = 1,225 + 625 + 225 + 100 + 25 + 25 + 9 + 4 = **2,238**` (or 0.2238 with decimal shares)',
          'After the merger the shares are 60, 15, 10, 5, 5, 3 and 2, so `CR_4 = 60 + 15 + 10 + 5 = 90%`',
          'New index: replace `35² + 25² = 1,850` by `60² = 3,600`, so `HHI = 2,238 − 1,850 + 3,600 = **3,988**`',
          'Shortcut for the change: `2 × 35 × 25 = 1,750`, and `3,988 − 2,238 = 1,750`'
        ],
        answer: 'The four-firm ratio crept up from 85% to 90%, while the `HHI` rose by 78%. The index shows clearly that something big has happened.' } },
      { worked: { title: 'Worked example: same ratio, different markets', setup: 'In market X the four largest firms have 20% each. In market Y they have 65, 5, 5 and 5 percent. In both, ten more firms have 2% each.',
        steps: [
          '`CR_4` in X: `20 × 4 = 80%`. `CR_4` in Y: `65 + 5 + 5 + 5 = 80%`. No difference',
          'The ten small firms add `10 × 2² = 40` in each market',
          '`HHI` in X: `4 × 20² + 40 = 1,640`',
          '`HHI` in Y: `65² + 3 × 5² + 40 = 4,225 + 75 + 40 = 4,340`'
        ],
        answer: 'Only the `HHI` reveals that market Y has a dominant firm.' } },
      { tip: 'Divide 10,000 by the `HHI` to picture it as a number of equal-sized firms. `10,000 ÷ 2,238 = 4.5`, so the paint market is about as concentrated as one with four or five equal firms.' },
      { p: 'Competition authorities use cut-off levels of the `HHI`, and of the change in it, to choose which mergers to look at closely. The levels differ from country to country and have been revised over the years, so do not treat any one of them as a law of nature.' },
      { h3: 'What both measures miss' },
      { list: [
        '**Possible entry.** A market with two firms and no barriers may be very competitive: the firms keep prices low because high ones would bring in newcomers. Neither measure sees who could enter.',
        '**Elasticity of demand.** They use only shares, not how customers react. A firm with a 90% share of a product with good substitutes has little pricing power.',
        '**Where the market ends.** Is it "paint", "white paint" or "wall coverings"? Is it one city or the world? Imports and near substitutes are easy to leave out. Different borders give different numbers.',
        '**Mergers among the leaders** (concentration ratio only). The ratio may barely move when two top firms join.'
      ] },
      { table: { caption: 'The three approaches compared', head: ['Approach', 'Strength', 'Weakness'], rows: [
        ['Elasticity estimate', 'Measures pricing power directly', 'Hard to estimate well, needs much data'],
        ['Concentration ratio', 'Simple, needs few shares', 'Ignores sizes within the top group, mergers, entry and elasticity'],
        ['HHI', 'Gives weight to large firms, shows mergers', 'Still ignores entry and elasticity']
      ] } },
      { trap: 'Do not claim that the `HHI` fixes every problem of the concentration ratio. It handles the size of firms and mergers better, but it **also** ignores barriers to entry and elasticity. Watch the units as well: 2,238 and 0.2238 are the same reading.' },
      { key: 'The concentration ratio adds the largest shares and the `HHI` adds the squares of all of them; both describe today’s shares, not the threat of entry or the elasticity of demand.' }
    ] }
  ],
  recap: [
    'Every firm, in every market structure, maximises profit by producing where `MR = MC` with `MC` rising.',
    'Economic profit takes away implicit costs as well as explicit ones; zero economic profit means that the owners earn a normal profit.',
    'Breakeven is where price (average revenue) equals average total cost; shutdown is where it equals average variable cost.',
    'In the short run a firm produces at a loss as long as price covers average variable cost; in the long run it must cover average total cost or leave.',
    'Economies of scale lower long-run average cost as output grows; diseconomies raise it. The smallest output with the lowest cost is the minimum efficient scale.',
    'A price taker has `P = MR`. A price searcher has `P > MR`, and with straight-line demand `MR` has twice the slope.',
    'Perfect competition: identical product, free entry, `P = MC`, and in the long run price equals the lowest average total cost.',
    'Monopolistic competition: short-run profit is possible, but entry shifts demand left until `P = ATC`, with price above `MC` and some excess capacity.',
    'Oligopoly: a few interdependent firms. Kinked demand explains sticky prices, Cournot has firms choosing output at the same time, and Stackelberg has a leader who moves first.',
    'In a Nash equilibrium no firm gains by changing its choice alone, and the result is often worse for all than cooperation. That is why cartels tend to break.',
    'Monopoly: quantity from `MR = MC`, price from demand, and profit that lasts as long as the barriers do. Regulators often set `P = ATC` for a natural monopoly.',
    'With price discrimination, the group with the less elastic demand pays more.',
    'The concentration ratio is simple but blind to sizes within the top group; the `HHI` squares shares and reacts to mergers; neither one sees possible entry or elasticity.'
  ],
  formulas: [
    ['Own-price elasticity of demand', 'E = (ΔQ ÷ ΔP) × (P ÷ Q)'],
    ['Total and marginal revenue', 'TR = P × Q; MR = ΔTR ÷ ΔQ'],
    ['Marginal revenue and elasticity', 'MR = P × (1 + 1 ÷ E)'],
    ['Marginal revenue when P = a − bQ', 'MR = a − 2bQ'],
    ['Average and marginal cost', 'ATC = AFC + AVC; MC = ΔTC ÷ ΔQ'],
    ['Profit', 'Profit = (P − ATC) × Q'],
    ['Profit-maximising output', 'MR = MC'],
    ['Breakeven', 'P = ATC'],
    ['Shutdown', 'P = AVC'],
    ['Monopoly price', 'P = MC ÷ (1 + 1 ÷ E)'],
    ['N-firm concentration ratio', 'CR_N = s_1 + s_2 + ... + s_N'],
    ['Herfindahl-Hirschman index', 'HHI = Σ_(i=1)^n s_i^2'],
    ['Change in HHI when firms i and j merge', '2 × s_i × s_j']
  ],
  glossary: [
    ['Marginal revenue', 'The extra revenue from selling one more unit.'],
    ['Marginal cost', 'The extra cost of making one more unit.'],
    ['Opportunity cost', 'The value of the best alternative that is given up.'],
    ['Economic profit', 'Revenue minus explicit and implicit costs.'],
    ['Normal profit', 'The accounting profit that just covers implicit costs, so that economic profit is zero.'],
    ['Breakeven point', 'Where total revenue equals total cost, so price equals average total cost.'],
    ['Shutdown point', 'Where revenue just covers variable cost, so price equals average variable cost.'],
    ['Economies of scale', 'Falling long-run average cost as output grows.'],
    ['Diseconomies of scale', 'Rising long-run average cost as output grows.'],
    ['Minimum efficient scale', 'The smallest output at which long-run average cost reaches its lowest level.'],
    ['Price taker', 'A firm that can sell all it wants at the market price but nothing above it.'],
    ['Price searcher', 'A firm that faces a downward-sloping demand line and chooses its own price.'],
    ['Barriers to entry', 'Anything that makes it hard for new firms to come into a market, such as scale, patents or licences.'],
    ['Monopolistic competition', 'A market with many sellers of differentiated products and low barriers to entry.'],
    ['Oligopoly', 'A market with a few interdependent sellers and high barriers to entry.'],
    ['Natural monopoly', 'A market that one firm can serve at a lower average cost than two or more.'],
    ['Price discrimination', 'Charging different buyers different prices for the same product when the cost is the same.'],
    ['Deadweight loss', 'Value lost to everybody because worthwhile trades do not take place.'],
    ['Reaction function', 'A rule that gives a firm’s best output for each output of its rival.'],
    ['Nash equilibrium', 'A set of choices in which no firm can do better by changing its own choice alone.'],
    ['Dominant strategy', 'A choice that is best whatever the rival does.'],
    ['Cartel', 'A formal agreement among producers to limit output or fix prices.'],
    ['Stackelberg model', 'A model of oligopoly in which a leader chooses output first and followers respond.'],
    ['Concentration ratio', 'The sum of the market shares of the N largest firms.'],
    ['Herfindahl-Hirschman index', 'The sum of the squared market shares of the firms in a market.']
  ],
  checks: [
    ['11*4.8', '52.80'], ['11*4.8-50', '2.80'],
    ['10*(140-20)', '1,200'], ['20*(140-40)', '2,000'], ['30*(140-60)', '2,400'], ['35*(140-70)', '2,450'], ['140-4*30', '20'], ['140-4*35', '0'], ['140-4*40', '−20'],
    ['-0.5*120/10', '−6.00'], ['-0.5*100/20', '−2.50'], ['-0.5*80/30', '−1.33'], ['-0.5*70/35', '−1.00'], ['-0.5*60/40', '−0.75'], ['80*(1+1/(-0.5*80/30))', '20'],
    ['60000-55000', '5,000'],
    ['32+24+19', '75'], ['32+24+19+25+30', '130'], ['32+24+19+25+30+32+37', '199'], ['32+24+19+25+30+32+37+45', '244'], ['60+32+24+19+25+30+32+37+45+56+70', '430'],
    ['60/7', '8.57'], ['60/9', '6.67'], ['199/7', '28.43'], ['244/8', '30.50'], ['300/9', '33.33'], ['259/7', '37.00'], ['222/6', '37.00'], ['304/8', '38.00'], ['430/10', '43.00'],
    ['8*45-304', '56'], ['7*45-259', '56'], ['9*45-360', '45'], ['6*45-222', '48'], ['56+25', '81'],
    ['190-5*30', '40'], ['160-4*25', '60'], ['135-3*20', '75'],
    ['(42-10)/(2*1.5+2*0.5)', '8'], ['42-1.5*8', '30'], ['200+80+0.5*64', '312'], ['312-240', '72'], ['112/8', '14'], ['312/8', '39'],
    ['400*23/1000', '9.2'], ['500*27/1000', '13.5'], ['(2.4/1.5-1)*100', '60%'], ['(9.2/4-1)*100', '130%'],
    ['1025-5*45', '800'], ['1025-5*37', '840'], ['(1025-5*37)/7', '120'],
    ['(140-20)/4', '30'], ['140-2*30', '80'], ['60*30', '1,800'], ['20/(1-0.75)', '80'], ['20/(1-1/5)', '25'], ['0.5*60*120', '3,600'], ['0.5*30*60', '900'], ['0.5*(80-20)*(60-30)', '900'], ['3600-900', '2,700'],
    ['(60-20)*40+(40-20)*20', '2,000'], ['(50-20)*60', '1,800'], ['-60/40', '−1.5'], ['-40/20', '−2.0'],
    ['60*30-1000', '800'], ['30+Math.sqrt(900-500)', '50'], ['10+1000/50', '30'], ['10+1000/25', '50'], ['10+1000/30', '43.33'],
    ['(74-10)/4', '16'], ['74-1.5*16', '50'], ['200+160+0.5*256', '488'], ['488/16', '30.50'], ['50*16-488', '312'], ['(50-10)/4', '10'], ['50-1.5*10', '35'], ['200/10+10+5', '35'], ['Math.sqrt(200/0.5)', '20'], ['200/20+10+10', '30'], ['200/12+10+6', '32.67'],
    ['(58-10)/4', '12'], ['58-1.5*12', '40'], ['200+120+0.5*144', '392'], ['480-462', '18'], ['480-392', '88'],
    ['70-0.4*100', '30'], ['90-0.8*100', '10'], ['(70-34)/0.4', '90'], ['70-0.2*90', '52'], ['-(1/0.2)*50/100', '−2.5'], ['-(1/0.4)*50/100', '−1.25'],
    ['(140-20)/(3*2)', '20'], ['140-2*40', '60'], ['(60-20)*20', '800'], ['30-0.5*22.5', '18.75'], ['30-0.5*18.75', '20.625'], ['5/6*60', '50'], ['140-2*50', '40'],
    ['(140-2*35-20)*20', '1,000'], ['(140-2*35-20)*15', '750'], ['(140-2*30-20)*15', '900'],
    ['140-2*45', '50'], ['(50-20)*15', '450'], ['30*45', '1,350'],
    ['(80-20)*3/2', '90'], ['80-90/3', '50'], ['90/140*100', '64.3%'], ['30*90', '2,700'],
    ['35+25+15+10', '85%'], ['35**2+25**2+15**2+10**2+25+25+9+4', '2,238'], ['60**2+15**2+10**2+25+25+9+4', '3,988'], ['2*35*25', '1,750'], ['(3988/2238-1)*100', '78%'], ['4*400+10*4', '1,640'], ['65**2+3*25+40', '4,340'], ['10000/2238', '4.5']
  ]
});
