/* Level I Economics, Learning Module 2: Understanding Business Cycles.
   Original teaching text written for this site. */
LESSON('r1-econ-02', {
  minutes: 85,
  why: 'Economies do not grow in a straight line. They speed up, overheat, stall and shrink, and almost every company’s sales, every worker’s job and every asset price feels it. This chapter gives you the map: what the phases are, what firms, households, builders, lenders and importers do in each one, and which published numbers tell you where you are. The chapters on fiscal and monetary policy, and much of equity and fixed income analysis, build on it.',
  before: [],
  outcomes: [
    'Describe what a business cycle is, how its turning points are defined, and what happens in each of its phases',
    'Describe the credit cycle, how it relates to the business cycle, and why it matters to investors and policymakers',
    'Describe how firms’ use of labour and capital, inventories, consumer spending, housing and external trade change over the business cycle, and how economic indicators are used to measure those changes'
  ],
  sections: [
    { id: 'what-is-a-cycle', h: 'What a business cycle is', los: [0], blocks: [
      { p: 'Think of a town you know well. In some years every shop is busy, cafes cannot find staff and new flats go up on every corner. A few years later there are empty shops and "position filled" signs. Then, slowly, life returns. The whole economy of a country moves in the same uneven way, and that movement is the **business cycle**.' },
      { def: ['Business cycle', 'Repeated ups and downs in the overall economic activity of an economy that is organised mainly around private businesses. Many industries expand at about the same time, then many contract, then activity revives, again and again, but not on a fixed timetable.'] },
      { p: 'The size of the economy is usually measured by **gross domestic product (GDP)**: the value of all final goods and services produced in a country in a period. **Real GDP** strips out price rises, so a change in it means a change in the quantity produced. When this chapter says "output" or "activity", think of real GDP.' },
      { p: 'Four words in that definition do the work, and the exam likes to twist each of them.' },
      { list: [
        '**Market economies.** Cycles are a feature of economies where private firms decide what to produce. An economy run by central plan has good and bad years, but not this pattern of firms and households reacting to one another.',
        '**Broad.** Many industries move together. A bad year for steel alone is an industry problem, not a business cycle.',
        '**Recurrent.** Expansions are always followed, sooner or later, by contractions, and the other way round.',
        '**Not periodic.** They do not repeat at equal intervals. One expansion may last two years and the next one ten. That is why cycles are hard to forecast.'
      ] },
      { eg: 'Weather has seasons that arrive on a calendar. The business cycle is more like traffic. There will certainly be another jam, and it will look a bit like the last one, but nobody can tell you the date or the length.' },
      { trap: 'Do not mix up the business cycle with **seasonal** patterns. Toy sales jump every December and ice cream sales every summer. Those swings are regular, last less than a year, and are removed from published data ("seasonally adjusted") before anyone looks for the cycle.' },
      { h3: 'Turning points: peak and trough' },
      { p: 'The highest point of activity before it starts to fall is the **peak**. The lowest point before it starts to rise is the **trough**. One full cycle runs from a peak to the next peak, or from a trough to the next trough.' },
      { p: 'A **recession** is a fall in activity that is spread across the economy and lasts more than a few months. A popular shortcut is "two quarters in a row of falling real GDP". It is only a shortcut. In several countries a committee of economists dates recessions, and it looks at jobs, incomes, sales and production as well as GDP. A recession that is unusually deep and long is called a **depression**.' },
      { eg: 'Lengths really do vary. The United States expansion that started in 2009 lasted more than ten years. The recession that ended it, in early 2020, lasted only two months on the official dating, although it was extremely deep.' },
      { h3: 'Why a small shock can become a big swing' },
      { p: 'Something usually sets a downturn off: a jump in energy prices, a fall in house prices, a sharp rise in interest rates, a loss of confidence. What turns the shock into a cycle is the chain reaction. One household’s spending is another household’s income, so a cut in one place causes cuts elsewhere. Later sections show three amplifiers in detail: credit, capital spending and inventories.' },
      { fig: { type: 'flow', title: 'How a downturn feeds on itself', steps: [['Shock', 'Sales disappoint in one part of the economy'], ['Firms cut', 'Fewer orders, less overtime, projects delayed'], ['Incomes fall', 'Workers and suppliers earn less'], ['Spending falls', 'Households postpone cars, homes and holidays'], ['Sales disappoint again', 'Now in many industries at once']], note: 'An upswing runs the same loop in reverse.' } },
      { key: 'A business cycle is a broad, recurrent but not periodic swing in the activity of a market economy, running from peak to trough and back.' }
    ] },

    { id: 'potential-and-gap', h: 'Trend growth, potential output and the output gap', los: [0], blocks: [
      { p: 'Most economies grow over the long run, because the workforce, the stock of machines and technology all improve. That long-run path is the **trend**. The level of output the economy can sustain when its workers and machines are used at a normal rate, without inflation building up, is **potential output** (or potential GDP). The cycle is the wobble around this path.' },
      { def: ['Output gap', 'The difference between actual real GDP and potential real GDP, usually given as a percentage of potential. **Positive** means the economy is running hot, above its normal capacity. **Negative** means there is slack: idle workers and machines.'] },
      { formula: 'Output gap = (Actual GDP − Potential GDP) ÷ Potential GDP', name: 'Output gap', vars: [['Actual GDP', 'real GDP produced in the period'], ['Potential GDP', 'real GDP the economy could sustain at normal use of its resources']] },
      { eg: 'A restaurant with 50 seats can squeeze in 60 people on a festival night by adding stools and asking staff to work late. It cannot do that every night. Fifty is its potential. Sixty is a positive gap of 20%, and 35 guests is a negative gap of 30%.' },
      { p: 'We will follow one invented country, **Norvania**, through the chapter. Its potential output grows 0.5% every quarter. Both potential and actual real GDP start at an index level of 100. The table shows what actual output does over 15 quarters.' },
      { table: { caption: 'Norvania: 15 quarters of real GDP (index, quarter 0 = 100)', head: ['Quarter', 'Growth in the quarter', 'Actual GDP', 'Potential GDP', 'Output gap'], rows: [
        ['1', '0.6%', '100.60', '100.50', '0.10%'],
        ['2', '0.8%', '101.40', '101.00', '0.40%'],
        ['3', '1.0%', '102.42', '101.51', '0.90%'],
        ['4', '0.8%', '103.24', '102.02', '1.20%'],
        ['5', '0.6%', '103.86', '102.53', '1.30%'],
        ['6', '0.2%', '104.07', '103.04', '1.00%'],
        ['7', '0.1%', '104.17', '103.55', '0.60%'],
        ['8', '−0.7%', '103.44', '104.07', '−0.61%'],
        ['9', '−0.9%', '102.51', '104.59', '−1.99%'],
        ['10', '−0.4%', '102.10', '105.11', '−2.87%'],
        ['11', '0.2%', '102.30', '105.64', '−3.16%'],
        ['12', '0.4%', '102.71', '106.17', '−3.25%'],
        ['13', '0.8%', '103.53', '106.70', '−2.97%'],
        ['14', '1.1%', '104.67', '107.23', '−2.39%'],
        ['15', '1.2%', '105.93', '107.77', '−1.71%']
      ] } },
      { worked: { title: 'Worked example: the output gap in quarter 5', setup: 'Actual GDP is 103.86 and potential GDP is 102.53 (both rounded).',
        steps: [
          'Difference: `103.86 − 102.53 = 1.33`',
          'Divide by potential: `1.33 ÷ 102.53 = 0.0130`, which is **1.30%**'
        ],
        answer: 'Norvania is producing 1.30% more than it can sustain. Staff are on overtime and machines are running long shifts, so costs and prices come under pressure.' } },
      { p: 'Compare growth with the gap. In quarter 6 output still grows, by 0.2%, yet the gap shrinks from 1.30% to 1.00%. That is because potential grew faster, by 0.5%. The rule is simple: **the gap rises when output grows faster than trend and falls when output grows slower than trend**, whatever the sign of growth.' },
      { trap: 'A negative output gap does not mean output is falling. In quarter 13 Norvania grows a healthy 0.8% and the gap is still −2.97%. The gap compares the **level** of output with potential. The growth rate says which way output is moving.' },
      { key: 'The output gap is actual output minus potential, as a share of potential; it widens or narrows depending on whether growth is above or below trend.' }
    ] },

    { id: 'three-cycles', h: 'Three ways to define the cycle: classical, growth and growth rate', los: [0], blocks: [
      { p: 'Ask three economists when a downturn began and you may get three dates. They are not arguing about the data. They are looking at three different things: the **level** of output, output **compared with trend**, or the **growth rate** of output.' },
      { def: ['Classical cycle', 'Looks at the level of activity, such as real GDP. A contraction is the time from a peak to a trough, when output actually falls. An expansion is the time from a trough to the next peak.'] },
      { def: ['Growth cycle', 'Looks at the gap between activity and its trend. An upswing is any time output grows faster than trend, and a downswing is any time it grows more slowly, even if it is still growing.'] },
      { def: ['Growth rate cycle', 'Looks at the growth rate itself. A downswing starts as soon as growth stops rising and begins to fade, whether or not it is above trend.'] },
      { eg: 'Picture a car on a motorway where the normal speed is 100 km/h. The growth rate cycle turns when you lift your foot off the accelerator at 130. The growth cycle turns when you drop below 100. The classical cycle turns only when you go into reverse.' },
      { fig: { type: 'line', title: 'Norvania’s output against its trend: the classical and growth cycles', x: 'Quarter', y: 'Real GDP index (quarter 0 = 100)', xTicks: [0, 3, 6, 9, 12, 15], series: [{ name: 'Actual GDP', pts: [[0, 100], [1, 100.60], [2, 101.40], [3, 102.42], [4, 103.24], [5, 103.86], [6, 104.07], [7, 104.17], [8, 103.44], [9, 102.51], [10, 102.10], [11, 102.30], [12, 102.71], [13, 103.53], [14, 104.67], [15, 105.93]] }, { name: 'Potential GDP', dash: true, pts: [[0, 100], [15, 107.77]] }], marks: [{ x: 7, y: 104.17, label: 'Peak' }, { x: 10, y: 102.10, label: 'Trough', below: true }], note: 'The marked peak and trough are those of the classical cycle: the highest and lowest levels of output.' } },
      { worked: { title: 'Worked example: dating Norvania’s cycle three ways', setup: 'Use the 15-quarter table from the previous section.',
        steps: [
          '**Growth rate cycle.** Growth is highest in quarter 3 (1.0%) and lowest in quarter 9 (−0.9%). So the peak is quarter 3 and the trough is quarter 9',
          '**Growth cycle.** The gap is highest in quarter 5 (1.30%) and lowest in quarter 12 (−3.25%). So the peak is quarter 5 and the trough is quarter 12',
          '**Classical cycle.** The level is highest in quarter 7 (104.17) and lowest in quarter 10 (102.10). So the peak is quarter 7 and the trough is quarter 10'
        ],
        answer: 'Same data, three sets of dates. The downswing lasts 3 quarters on the classical view, 7 on the growth view and 6 on the growth rate view.' } },
      { fig: { type: 'line', title: 'Norvania’s quarterly growth rate: the growth rate cycle turns first', x: 'Quarter', y: 'Real GDP growth in the quarter (%)', xTicks: [1, 3, 5, 7, 9, 11, 13, 15], series: [{ name: 'Actual growth', pts: [[1, 0.6], [2, 0.8], [3, 1.0], [4, 0.8], [5, 0.6], [6, 0.2], [7, 0.1], [8, -0.7], [9, -0.9], [10, -0.4], [11, 0.2], [12, 0.4], [13, 0.8], [14, 1.1], [15, 1.2]] }, { name: 'Trend growth', dash: true, pts: [[1, 0.5], [15, 0.5]] }], marks: [{ x: 3, y: 1.0, label: 'Peak, quarter 3' }, { x: 9, y: -0.9, label: 'Trough, quarter 9' }] } },
      { h3: 'Why the turning points come in this order' },
      { p: 'On the way up, growth must first stop rising (growth rate peak), then fall below trend (growth cycle peak), and only then fall below zero (classical peak). So the growth rate cycle turns first and the classical cycle turns last.' },
      { p: 'On the way down, growth must first stop falling (growth rate trough), then climb above zero (classical trough), and only then climb above trend (growth cycle trough). So the growth rate cycle turns first again, but this time the growth cycle is last. Compared with the classical cycle, the growth cycle has an **earlier peak and a later trough**.' },
      { table: { caption: 'The three definitions side by side', head: ['', 'Classical', 'Growth', 'Growth rate'], rows: [
        ['Watches', 'Level of output', 'Output against trend', 'Rate of growth'],
        ['Downswing means', 'Output falls', 'Growth below trend', 'Growth is slowing'],
        ['Needs a trend estimate?', 'No', 'Yes', 'No'],
        ['Main strength', 'Simple, matches the everyday idea of recession', 'Upswings and downswings are about equally long', 'Signals turns earliest, straight from the data'],
        ['Main weakness', 'Contractions are rare and short, because trend growth hides slowdowns', 'Trend is known only by estimate, and is revised later', 'Noisy, with many small turns']
      ] } },
      { p: 'Practitioners mostly work with the growth and growth rate views, because a serious slowdown can hurt profits long before output falls outright. The phases in the next section use the growth view, with the output gap as the guide.' },
      { tip: 'Remember the order by the height of the hurdle. Growth rate: is growth **changing direction**? Growth: is it past **trend**? Classical: is it past **zero**?' },
      { key: 'Classical looks at the level, growth at the gap to trend, growth rate at the pace; the growth cycle peaks earlier and bottoms later than the classical cycle, and the growth rate cycle turns first of all.' }
    ] },

    { id: 'four-phases', h: 'The four phases and what happens in each', los: [0, 2], blocks: [
      { p: 'The cycle is usually split into four phases: **recovery, expansion, slowdown and contraction**. Two questions place an economy. Is output above or below potential? And is the gap getting better or worse?' },
      { list: [
        '**Recovery.** The economy passes through its trough. Output is well below potential, but it stops falling and begins to rise. The negative gap reaches its widest point and starts to narrow.',
        '**Expansion.** Growth is above trend, and output moves above potential. The positive gap opens up. This is the upswing people call a boom when it is strong.',
        '**Slowdown.** The positive gap has reached its maximum and starts to shrink. Output is still above potential, but growth has dropped below trend.',
        '**Contraction.** Output drops below potential and growth is weak or negative. If the fall in output is broad and lasts, it is a recession.'
      ] },
      { p: 'For Norvania, quarters 1 to 5 are expansion, 6 and 7 are slowdown, and 8 to 10 are contraction. From quarter 11 output is rising again, so the economy is moving into recovery, although the gap keeps widening until quarter 12. Real data are always a little untidy at the turns.' },
      { fig: { type: 'line', title: 'Norvania’s output gap through the four phases', x: 'Quarter', y: 'Output gap (% of potential)', xTicks: [1, 3, 5, 7, 9, 11, 13, 15], series: [{ name: 'Output gap', pts: [[1, 0.10], [2, 0.40], [3, 0.90], [4, 1.20], [5, 1.30], [6, 1.00], [7, 0.60], [8, -0.61], [9, -1.99], [10, -2.87], [11, -3.16], [12, -3.25], [13, -2.97], [14, -2.39], [15, -1.71]] }], marks: [{ x: 5, y: 1.30, label: 'Gap peaks' }, { x: 12, y: -3.25, label: 'Widest gap', below: true }], note: 'Above zero and rising: expansion. Above zero and falling: slowdown. Below zero and falling: contraction. Turning up from the bottom: recovery.' } },
      { table: { caption: 'The four phases at a glance', head: ['', 'Recovery', 'Expansion', 'Slowdown', 'Contraction'], rows: [
        ['Output', 'Stabilises, then rises from a low level', 'Grows faster than trend', 'Still high, growing more slowly', 'Below potential; growth weak or negative'],
        ['Jobs', 'Layoffs slow; firms use overtime and temporary staff, not full-time hiring; unemployment stays high', 'Full-time hiring resumes; unemployment falls to low levels', 'Hiring goes on at a slower pace; unemployment still falling, but more slowly', 'Hours and overtime cut first, then a hiring freeze, then layoffs; unemployment rises'],
        ['Spending', 'Turns up first in housing, durable goods and light equipment', 'Upturn broadens; firms order heavy equipment and build', 'Capital spending still strong but its growth starts to fade', 'Falls most in housing, durable goods and business equipment'],
        ['Inflation', 'Moderate and may still be falling', 'Picks up modestly', 'Speeds up further', 'Slows, but with a delay']
      ] } },
      { p: 'Read each row from left to right and the story makes sense. **Output** moves first. **Jobs** follow, because hiring and firing are costly and firms wait to be sure. **Inflation** follows last, because it takes time for shortages of workers and capacity to push up wages and prices, and time for slack to pull them down.' },
      { eg: 'Think of a kettle. You turn up the heat (output), the water takes a while to boil (inflation), and when you switch it off the water stays hot for some time. That is why inflation can still be rising in a slowdown and still be high as a contraction begins.' },
      { h3: 'The parts that swing the most' },
      { p: 'Some spending is easy to put off: a new car, a new kitchen, a new factory. Some is not: food, medicine, rent. The postponable parts fall hardest in a contraction and bounce first in a recovery. When you see "durable goods", "housing" or "equipment", expect big swings. When you see "services" or "food", expect small ones.' },
      { trap: 'Two pairs are easily confused. In a **slowdown** output is above potential and growing slowly; in a **contraction** it is below potential. And in a **recovery** the unemployment rate is still high even though output is rising; low unemployment belongs to the expansion and slowdown.' },
      { trap: 'Inflation is typically **highest late**, in the slowdown, not at the moment of fastest growth. A question that pairs "accelerating inflation" with "decelerating growth" is describing a slowdown.' },
      { key: 'Recovery, expansion, slowdown, contraction: output leads, jobs follow and inflation comes last, so late-cycle inflation can rise while growth is already fading.' }
    ] },

    { id: 'credit-cycles', h: 'Credit cycles', los: [1], blocks: [
      { p: 'Your neighbour asks to borrow money for a food stall. In good times, with stalls thriving all over town, you lend happily and ask few questions. In bad times you ask for security, charge more, or say no. Banks and bond investors behave in much the same way, and the result is a cycle in credit that runs alongside the cycle in output.' },
      { def: ['Credit cycle', 'Repeated swings in how easily, how much and at what price the private sector (households and businesses) can borrow. Credit is loose when lenders are willing and cheap, and tight when they are cautious and expensive.'] },
      { list: [
        '**When the economy is strong**, borrowers look safe, defaults are low and the assets offered as security are rising in value. Lenders compete: they lend more, at lower interest margins and on easier terms.',
        '**When the economy is weak**, defaults rise and the value of the security falls. Lenders tighten: they lend less, charge more and ask for bigger deposits. Good borrowers can be refused along with bad ones.'
      ] },
      { h3: 'How credit amplifies the business cycle' },
      { p: 'Loans are often secured on property. When property prices rise, the same building supports a bigger loan. Bigger loans let people bid prices higher still. The loop pushes both up, until something breaks it, and then it runs backwards.' },
      { worked: { title: 'Worked example: how much can be borrowed against the same house?', setup: 'A house is worth 200,000. In normal times lenders advance 80% of a home’s value. In the boom the price rises to 240,000 and lenders relax to 90%. In the bust the price falls to 180,000 and lenders tighten to 70%.',
        steps: [
          'Normal: `200,000 × 0.80 = 160,000`',
          'Boom: `240,000 × 0.90 = 216,000`, which is `216,000 ÷ 160,000 − 1 = 35.0%` more than normal',
          'Bust: `180,000 × 0.70 = 126,000`, which is `126,000 ÷ 216,000 − 1 = −41.7%` against the boom'
        ],
        answer: 'The house price rose 20% and then fell 25%, but the loan it supports rose 35.0% and then fell 41.7%. Credit swings by more than the asset behind it. Someone who borrowed 216,000 at the top now owes more than the 180,000 the house is worth.' } },
      { fig: { type: 'flow', title: 'The upward half of a credit cycle', steps: [['Good times', 'Few defaults, confident lenders'], ['Loose credit', 'Bigger loans, easier terms'], ['More spending on assets', 'Property and construction above all'], ['Higher asset prices', 'The security behind loans looks stronger'], ['Even looser credit', 'Until defaults rise and lenders pull back']] } },
      { h3: 'What the evidence says' },
      { p: 'Researchers who compare the two cycles over many countries and decades find some regular patterns. Learn these, because they are the most examined part of the topic.' },
      { list: [
        '**Credit cycles tend to be longer, deeper and sharper** than business cycles.',
        '**The two are linked but not in step.** They do not always turn at the same time.',
        '**When they turn down together, it hurts more.** Recessions that come with a financial disruption, such as a house price collapse or a banking crisis, tend to be longer and deeper than others.',
        '**Good credit conditions help the way out.** Recoveries that come with fast growth in credit and house prices tend to be stronger.',
        '**Big credit booms are a warning.** Strong peaks in the credit cycle have often been followed by banking crises.'
      ] },
      { eg: 'The global financial crisis of 2007 to 2009 followed years of easy lending against rising house prices, in the United States and several other countries. When prices fell, lenders pulled back everywhere at once, and the recession that followed was unusually severe.' },
      { h3: 'Who uses the credit cycle, and for what' },
      { list: [
        '**Investors** watch it to judge where the housing and construction markets are heading, how deep a recession might be, how fast a recovery might be, and what a government or central bank may do next.',
        '**Lenders and bond analysts** use it to judge default risk. Loans made at the loosest point of the cycle tend to be the ones that go bad.',
        '**Policymakers** try to damp it with rules on banks and borrowers, such as making banks hold more capital in good times or capping loan sizes against property values. Rules aimed at the safety of the whole financial system are called **macroprudential policy**.'
      ] },
      { trap: 'Credit cycles are about **private sector** borrowing: households and firms. A rise in government borrowing is fiscal policy, not a credit cycle. And watch the length claim: credit cycles are on average **longer** than business cycles, not shorter.' },
      { key: 'Credit cycles are swings in the availability and price of private borrowing; they tend to be longer, deeper and sharper than business cycles, and recessions with financial trouble are worse.' }
    ] },

    { id: 'workforce', h: 'How firms use labour through the cycle', los: [2], blocks: [
      { p: 'Imagine you run a bakery and sales drop 10%. You do not sack a baker the same day. Training a new one costs money, and sales might come back. So first you stop the overtime, then you shorten shifts, then you leave a vacancy unfilled. Only if things stay bad do you let someone go. Coming out of the slump, you do it all in reverse.' },
      { p: 'Economists call this **labour hoarding**: keeping more workers than current output needs, because letting them go and hiring again is costly. It explains why jobs trail output.' },
      { fig: { type: 'sides', title: 'The order in which firms adjust their workforce', left: ['When sales weaken', ['1. Cut overtime and temporary staff', '2. Shorten working hours', '3. Freeze hiring', '4. Lay people off']], right: ['When sales recover', ['1. Lengthen hours and use overtime', '2. Take on temporary staff', '3. Wait until demand looks lasting', '4. Hire full-time staff']] } },
      { p: 'This ordering has a useful consequence. **Average weekly hours** and overtime change early, so they give an early signal. The **unemployment rate** changes late, so it confirms what has already happened.' },
      { h3: 'What this does to productivity and labour cost' },
      { p: '**Labour productivity** is output per hour worked. **Unit labour cost** is what labour costs per unit produced. When output falls faster than hours, productivity drops and each unit carries more wage cost.' },
      { formula: 'Labour productivity = Output ÷ Hours worked', name: 'Labour productivity' },
      { formula: 'Unit labour cost = Total labour cost ÷ Output', name: 'Unit labour cost' },
      { worked: { title: 'Worked example: a bakery that holds on to its staff', setup: 'In a good week the bakery makes 1,000 loaves using 100 hours at 20 an hour. Orders fall 10% to 900 loaves. The owner trims hours only to 96.',
        steps: [
          'Productivity before: `1,000 ÷ 100 = 10.0` loaves an hour',
          'Productivity after: `900 ÷ 96 = 9.375` loaves an hour, a change of `9.375 ÷ 10 − 1 = −6.25%`',
          'Unit labour cost before: `(100 × 20) ÷ 1,000 = 2.00` a loaf',
          'Unit labour cost after: `(96 × 20) ÷ 900 = 2.13` a loaf, a rise of `2.1333 ÷ 2.00 − 1 = 6.7%`'
        ],
        answer: 'Nobody got a pay rise, yet labour cost per loaf went up 6.7% because output fell faster than hours. This squeezes profit margins early in a downturn.' } },
      { p: 'In an early recovery the same effect works the other way. Firms make more with the staff they already have, productivity jumps, unit labour cost falls and profits can grow much faster than sales. Late in an expansion, spare workers have run out, wages rise faster and unit labour cost climbs again.' },
      { eg: 'Profits are often the surprise of a recovery. The bakery that sells 10% more loaves with only 4% more hours keeps most of the extra money.' },
      { trap: 'Early in a recovery, firms most likely **raise hours and overtime**, not full-time staff numbers. The option "begin hiring full-time workers" describes the expansion.' },
      { key: 'Firms adjust hours first and headcount last, so hours lead the cycle, unemployment lags it, and unit labour cost keeps rising into a downturn.' }
    ] },

    { id: 'jobs-data', h: 'Reading the unemployment numbers', los: [2], blocks: [
      { p: 'The unemployment rate is the most quoted number about the cycle, and the easiest to misread. It is not the share of people without a job. A retired teacher and a full-time student have no job and are not unemployed. To be counted, a person must be out of work **and** available for work **and** actively looking for it.' },
      { list: [
        '**Labour force:** everyone who has a job plus everyone who is unemployed in the sense above. People who are neither are "out of the labour force".',
        '**Unemployment rate:** the unemployed as a share of the labour force.',
        '**Participation rate:** the labour force as a share of the working-age population.',
        '**Discouraged workers:** people who would like a job but have stopped looking. They are out of the labour force, so they are **not** counted as unemployed.',
        '**Underemployed workers:** people with a job who would like more hours or whose job is well below their skills. They count as employed, so the headline rate misses them too.'
      ] },
      { formula: 'Unemployment rate = Unemployed ÷ Labour force', name: 'Unemployment rate', where: 'The labour force is the employed plus the unemployed, not the whole population.' },
      { formula: 'Participation rate = Labour force ÷ Working-age population', name: 'Participation rate' },
      { worked: { title: 'Worked example: unemployment rises while jobs are being created', setup: 'Norvania has 50.0 million people of working age. At the trough, 29.1 million are employed and 1.9 million are unemployed. During the recovery firms create 0.2 million jobs, and at the same time 0.4 million discouraged people start looking for work again.',
        steps: [
          'Labour force at the trough: `29.1 + 1.9 = 31.0` million',
          'Unemployment rate at the trough: `1.9 ÷ 31.0 = 6.1%`. Participation rate: `31.0 ÷ 50.0 = 62.0%`',
          'New labour force: `31.0 + 0.4 = 31.4` million. Employed: `29.1 + 0.2 = 29.3` million',
          'Unemployed: `31.4 − 29.3 = 2.1` million',
          'New unemployment rate: `2.1 ÷ 31.4 = 6.7%`. New participation rate: `31.4 ÷ 50.0 = 62.8%`'
        ],
        answer: 'Jobs were created and the unemployment rate still rose, from 6.1% to 6.7%, because hopeful people came back to look for work. It is a sign of recovery that looks like bad news.' } },
      { p: 'This is the second reason, on top of slow hiring, that the unemployment rate lags. It works in a downturn too: people who give up looking leave the labour force, which holds the rate down and hides some of the damage.' },
      { tip: 'If you want an earlier and cleaner reading, look at **payroll employment** (how many people firms are paying), which moves with the economy, or at **new claims for unemployment benefit**, which move ahead of it.' },
      { trap: 'If discouraged workers start looking again, the unemployment rate goes **up**. If unemployed people give up looking, it goes **down**. Neither change involves a single job.' },
      { key: 'The unemployment rate counts only people actively looking for work as a share of the labour force, so it lags the cycle and can rise during a genuine recovery.' }
    ] },

    { id: 'capital-spending', h: 'How firms use capital: equipment, buildings and capacity', los: [2], blocks: [
      { p: 'A delivery firm has twenty vans and work for fifteen. Would it buy more? Clearly not, however cheap they are. Now it has work for nineteen, the phone keeps ringing and the vans are ageing. That is when it orders. Spending on machines, buildings and technology, called **capital spending** or business investment, depends on how fully today’s capacity is used and on what firms expect next.' },
      { def: ['Capacity utilisation', 'How much of their productive capacity firms are actually using, as a percentage. Low utilisation means idle machines and little need to buy more; high utilisation means firms must invest if they want to grow.'] },
      { p: 'Capital spending swings far more than GDP. It is easy to postpone, it lasts for years once done, and it depends on confidence and on credit. It also follows a pattern through the phases.' },
      { list: [
        '**Contraction.** New orders are cut and some existing orders are cancelled. Spending on equipment that can be stopped quickly (computers, vehicles, office technology) falls fastest. Heavy equipment and large building projects take longer to stop, so they fall later and drag the downturn out.',
        '**Early recovery.** Utilisation is still low, so nobody needs extra capacity. Yet orders pick up, for two reasons: firms replace what they put off, and they buy equipment that saves cost rather than adds capacity. Orders are for **light equipment**, software and systems.',
        '**Expansion.** As utilisation rises, firms run short of room. They order **heavy and complex equipment**, and build factories, warehouses and offices.',
        '**Late expansion and slowdown.** Spending is still high because big projects take years, but new orders start to fade as sales growth slows.'
      ] },
      { fig: { type: 'flow', title: 'What firms buy as an upswing matures', steps: [['Early recovery', 'Software, vehicles and light equipment to replace and save cost'], ['Expansion', 'Heavy machinery to add capacity'], ['Late expansion', 'New factories, warehouses and offices'], ['Slowdown', 'Existing projects finished, few new orders']] } },
      { h3: 'Orders come before spending' },
      { p: 'A machine ordered today is built, delivered and paid for months later. So **new orders for capital goods** tell you about future investment, while investment recorded in GDP tells you about decisions made some time ago. Analysts often use orders **excluding defence and aircraft**, because a single order for passenger jets or military equipment can be huge and says little about the wider economy.' },
      { eg: 'A restaurant’s bookings for next month tell you more about next month than last week’s takings do. New orders are the bookings; measured output is the takings.' },
      { trap: 'Rising orders for equipment do **not** need high capacity utilisation. Early in a recovery utilisation is low and orders for light, cost-saving equipment still turn up. It is orders for heavy equipment and new buildings that wait for high utilisation.' },
      { key: 'Capital spending is volatile: light, cost-saving equipment recovers first, heavy equipment and buildings come later in the expansion, and new orders signal it all in advance.' }
    ] },

    { id: 'inventories', h: 'Inventories and the inventory-sales ratio', los: [2], blocks: [
      { p: 'Goods waiting to be sold are **inventories**: jars on a shop shelf, cars parked behind a factory, flour in the bakery’s storeroom. They are a small part of the economy but they cause a surprisingly large part of its short swings, because production has to react to stock as well as to sales.' },
      { p: 'Production, sales and stock are tied together by simple counting. Whatever you make and do not sell is added to the pile.' },
      { formula: 'Closing inventory = Opening inventory + Production − Sales', name: 'How inventory changes' },
      { formula: 'Ratio = Inventory ÷ Sales', name: 'Inventory-sales ratio', vars: [['Inventory', 'stock at the end of the period'], ['Sales', 'sales during the period']], where: 'A ratio of 1.5 on quarterly sales means enough stock for one and a half quarters of sales.' },
      { p: 'Firms have a ratio they are comfortable with: enough stock to avoid empty shelves, not so much that cash is tied up. When sales surprise them the ratio moves away from normal, and production must overshoot to bring it back. The next example shows it happening.' },
      { worked: { title: 'Worked example: one cooker maker through a whole cycle', setup: 'Brightwell makes cookers and likes to hold stock equal to 1.50 quarters of sales. In a normal quarter it makes 100 and sells 100 (all figures in thousands), and it holds 150 in stock. Then demand weakens.',
        steps: [
          '**Slowdown:** sales slip to 90 but the factory still makes 100. Stock is `150 + 100 − 90 = 160`, so the ratio is `160 ÷ 90 = 1.78`',
          '**Contraction, first quarter:** sales fall to 80 and production is cut to 70. Stock is `160 + 70 − 80 = 150`, so the ratio is `150 ÷ 80 = 1.88`, the highest yet even though stock fell',
          '**Contraction, second quarter:** sales stay at 80 and production is slashed to 50. Stock is `150 + 50 − 80 = 120`, so the ratio is back to `120 ÷ 80 = 1.50`',
          '**Recovery:** sales rise to 90 but the cautious factory makes only 80. Stock is `120 + 80 − 90 = 110`, so the ratio drops to `110 ÷ 90 = 1.22`',
          '**Expansion:** sales reach 100 and stock is too thin, so production jumps to 130. Stock is `110 + 130 − 100 = 140`, so the ratio is `140 ÷ 100 = 1.40` and heading back to normal'
        ],
        answer: 'Sales fell 20% at worst (100 to 80), but production fell 50% (100 to 50). On the way up, sales went from 90 to 100 while production went from 80 to 130. Inventory adjustment makes production swing much more than sales.' } },
      { fig: { type: 'line', title: 'Brightwell: production swings far more than sales', x: 'Quarter', y: 'Thousand cookers a quarter', series: [{ name: 'Sales', pts: [[1, 100], [2, 90], [3, 80], [4, 80], [5, 90], [6, 100], [7, 100]] }, { name: 'Production', pts: [[1, 100], [2, 100], [3, 70], [4, 50], [5, 80], [6, 130], [7, 110]] }], note: 'Quarter 1 is normal, 2 slowdown, 3 and 4 contraction, 5 recovery, 6 expansion. In quarter 7 production of 110 brings stock back to 150 and the ratio to 1.50.' } },
      { table: { caption: 'The inventory-sales ratio through the cycle', head: ['Phase', 'What sales and production do', 'Ratio', 'What it signals'], rows: [
        ['Slowdown', 'Sales weaken, production has not caught up, unsold stock piles up', 'Rises above normal', 'Production cuts ahead'],
        ['Contraction', 'Production is cut below sales to clear stock', 'Peaks, then falls back to normal', 'The drag is ending'],
        ['Recovery', 'Sales pick up, production lags', 'Falls below normal', 'Production must rise, even if sales growth is modest'],
        ['Expansion', 'Production and sales grow together', 'Back near normal', 'Balanced growth']
      ] } },
      { p: 'Notice what happens in the second quarter of the contraction. Production was 50 while sales were 80. As soon as the excess stock is gone, the factory can go from 50 back to 80 **without any rise in sales at all**. The end of stock cutting is often what starts a recovery.' },
      { trap: 'A higher ratio can come from two sides: stock going up, or sales going down. In the first quarter of the contraction stock fell from 160 to 150 and the ratio still rose, because sales fell faster. Always check both numbers.' },
      { trap: 'Rising inventory is not always bad news. If firms **choose** to build stock because they expect strong sales, it is a sign of confidence. It is **unplanned** stock building, with weak sales and a rising ratio, that points to production cuts.' },
      { key: 'The inventory-sales ratio rises as sales weaken and falls as they recover; correcting it forces production to swing by more than sales, which deepens downturns and speeds up recoveries.' }
    ] },

    { id: 'consumers', h: 'How consumers behave through the cycle', los: [2], blocks: [
      { p: 'Household spending is the largest part of GDP in most economies, so its direction matters more than anything else. In a bad year you still buy bread and pay for the bus. You do not replace a car that still runs. That one habit explains most of what consumer spending does over the cycle.' },
      { table: { caption: 'Three kinds of consumer spending', head: ['Type', 'Examples', 'How it moves over the cycle'], rows: [
        ['Durable goods', 'Cars, furniture, appliances', 'Swings a lot: easy to postpone, often bought on credit'],
        ['Non-durable goods', 'Food, medicine, clothing', 'Fairly steady: used up quickly and needed often'],
        ['Services', 'Rent, health care, haircuts, travel', 'Mostly steady, though holidays and restaurants do swing']
      ] } },
      { worked: { title: 'Worked example: a small slice causes nearly all the fall', setup: 'Norvania’s households spend 100 in all: 60 on services, 28 on non-durables and 12 on durables. In the contraction services rise 0.5%, non-durables fall 1% and durables fall 15%.',
        steps: [
          'Services: `60 × 0.005 = +0.30`',
          'Non-durables: `28 × (−0.01) = −0.28`',
          'Durables: `12 × (−0.15) = −1.80`',
          'Total: `0.30 − 0.28 − 1.80 = −1.78`, so spending falls 1.78%'
        ],
        answer: 'Durables are only 12% of spending but account for a fall of 1.80, slightly more than the whole decline. That is why analysts watch car sales so closely.' } },
      { p: 'Because durables are postponed first and bought again first, they are useful signals. **Weakness in durable goods spending can be an early sign of a slowdown, and strength an early sign of recovery.**' },
      { h3: 'Income, and how lasting people think it is' },
      { p: 'Spending follows **disposable income**: income after tax. But not every change counts equally. Households spend according to the income they expect to have over the long run, known as **permanent income**. A one-off bonus or a short spell of overtime is temporary, and much of it is saved. A promotion is permanent, and most of it is spent.' },
      { p: 'This is why spending on non-durables and services is smoother than income. A family that thinks a bad year is temporary keeps up its normal spending by saving less, and cuts back on durables. If it becomes convinced that the loss is lasting, all its spending adjusts.' },
      { eg: 'You win a small prize and earn an extra month’s pay. You probably treat yourself once and bank the rest. Your salary rises by a twelfth for good, the same money over a year, and you move to a better flat.' },
      { h3: 'Confidence and the saving rate' },
      { p: 'Two families with the same income can spend very differently. If people fear for their jobs, they save more, just in case. The **saving rate** is saving as a share of disposable income, and it reveals how secure households feel.' },
      { formula: 'Saving rate = (Disposable income − Consumption) ÷ Disposable income', name: 'Saving rate' },
      { worked: { title: 'Worked example: spending falls although income rises', setup: 'A household has disposable income of 2,000 a month and spends 1,880. News of layoffs spreads. Next quarter its income is 2,020 but it spends only 1,838.',
        steps: [
          'Saving rate before: `(2,000 − 1,880) ÷ 2,000 = 120 ÷ 2,000 = 6.0%`',
          'Saving rate after: `(2,020 − 1,838) ÷ 2,020 = 182 ÷ 2,020 = 9.0%`',
          'Income changed by `2,020 ÷ 2,000 − 1 = 1.0%`, and spending changed by `1,838 ÷ 1,880 − 1 = −2.2%`'
        ],
        answer: 'Income went up and spending went down. The jump in the saving rate from 6.0% to 9.0% explains it. If you watched income alone you would have missed the downturn.' } },
      { p: 'The saving rate has a second message. Money saved in a contraction is spending power stored up. When confidence returns, households with a cushion of savings can raise their spending faster than their income grows, which helps the recovery along. So a **rising** saving rate signals caution now and, later, room for spending to bounce.' },
      { p: 'Where do the numbers come from? **Retail sales** are published quickly but cover mainly goods sold in shops and online. The household spending figures inside GDP are complete, services included, but arrive later. **Consumer confidence surveys** ask people how they feel about their jobs, incomes and plans, and give an early hint.' },
      { key: 'Durable goods swing most and signal turns early; spending follows income that people believe will last, and the saving rate shows how confident they feel.' }
    ] },

    { id: 'housing', h: 'Housing through the cycle', los: [2], blocks: [
      { p: 'Building and buying homes is usually a small share of GDP. It matters far more than its size suggests, because it swings so sharply and because a new home drags other spending with it: timber, tiles, a cooker, a sofa, legal fees.' },
      { list: [
        '**Mortgage rates.** Most homes are bought with borrowed money, so housing is very sensitive to interest rates. Lower rates raise buying and building; higher rates cut both, often before the rest of the economy slows.',
        '**Prices compared with income.** When prices rise faster than incomes, homes become unaffordable and demand cools, usually late in an expansion.',
        '**Household formation.** Over the longer run, the number of people reaching the age when they set up home sets the need for housing.',
        '**Expectations.** If people think prices will keep rising, they rush to buy, sometimes just to resell. That pushes prices up further and leads builders to build too much. The excess then has to be worked off, which can take years.'
      ] },
      { worked: { title: 'Worked example: how much a rate rise hurts a home buyer', setup: 'A couple borrow 300,000 over 30 years with equal monthly payments. Their income is 5,500 a month. Compare a mortgage rate of 4% a year with 6%.',
        steps: [
          'There are `30 × 12 = 360` payments. On the calculator at 4%: `N = 360`, I/Y is `4 ÷ 12 = 0.3333`, `PV = 300,000`, `FV = 0`, then compute `PMT = −1,432.25`',
          'At 6%: I/Y is `6 ÷ 12 = 0.5`, the rest unchanged, then compute `PMT = −1,798.65`',
          'Rise in the payment: `1,798.65 ÷ 1,432.25 − 1 = 25.6%`',
          'Share of income at 4%: `1,432.25 ÷ 5,500 = 26.0%`. At 6%: `1,798.65 ÷ 5,500 = 32.7%`'
        ],
        answer: 'The rate rose by two percentage points and the monthly payment rose by a quarter, with no change in the price of the home. Many buyers are priced out at once, which is why housing reacts so early to interest rates.' } },
      { tip: 'You are not expected to calculate mortgage payments for this topic. The payment method comes from the time value of money chapter. The point here is the direction and the size of the effect.' },
      { p: 'Put this on the map of the cycle. In a contraction, interest rates usually fall, so homes become more affordable. That is why housing is among the **first sectors to turn up** in a recovery. Late in an expansion, rates and prices are both high and housing is among the first to turn down.' },
      { p: 'Within housing, the stages of a project come in order: **permit, start, completion, sale**. A builder needs a permit before digging, so permits tell you about work that will happen in the coming months. That makes **building permits** a classic leading indicator.' },
      { trap: 'Do not dismiss housing because its share of GDP is small. The exam point is the opposite: a small share, but large and early swings, so a large effect on the **change** in GDP.' },
      { key: 'Housing is small but swings hard and early, driven mainly by mortgage rates and affordability; building permits signal its direction in advance.' }
    ] },

    { id: 'external-trade', h: 'External trade through the cycle', los: [2], blocks: [
      { p: '**Imports** are what a country buys from abroad and **exports** are what it sells. Ask a simple question about each: whose income pays for it? Imports are paid for by people at home, so they follow the home cycle. Exports are paid for by foreigners, so they follow the cycles of other countries.' },
      { list: [
        '**Imports rise when home GDP grows** and fall when it shrinks. Busy factories need foreign parts, and confident families buy foreign cars and holidays.',
        '**Exports rise when trading partners’ GDP grows**, whatever is happening at home.',
        '**Net exports** are exports minus imports. In a home boom they tend to fall, and in a home recession they tend to rise.'
      ] },
      { worked: { title: 'Worked example: a boom at home with a quiet world', setup: 'Norvania exports 200 and imports 210, so net exports are −10. In the expansion its imports grow 8%. Its trading partners are sluggish, so exports grow only 2%.',
        steps: [
          'Exports: `200 × 1.02 = 204.0`',
          'Imports: `210 × 1.08 = 226.8`',
          'Net exports: `204.0 − 226.8 = −22.8`'
        ],
        answer: 'The trade deficit widens from 10 to 22.8 without Norvania losing any competitiveness. It is simply growing faster than its customers.' } },
      { eg: 'Trade works like a shock absorber. When Norvania’s own demand slumps, part of the pain lands on foreign suppliers, and if the rest of the world is healthy, its exporters keep going. When the whole world slumps together, that cushion disappears.' },
      { h3: 'The exchange rate' },
      { p: 'The second influence is the exchange rate. If the home currency gets **stronger** (it buys more foreign money), foreign goods become cheaper at home and home goods become dearer abroad. Imports rise and exports fall. If it gets weaker, the opposite happens.' },
      { worked: { title: 'Worked example: a stronger currency makes an import cheaper', setup: 'A foreign machine costs 50,000 in foreign money. One unit of foreign money costs 2.00 in Norvania’s currency. Later Norvania’s currency strengthens and one unit costs only 1.80.',
        steps: [
          'Before: `50,000 × 2.00 = 100,000`',
          'After: `50,000 × 1.80 = 90,000`',
          'Change: `90,000 ÷ 100,000 − 1 = −10.0%`'
        ],
        answer: 'The foreign price did not move, but the machine is 10% cheaper to a Norvanian buyer. Over time buyers shift towards imports.' } },
      { p: 'The two influences differ in speed. **Growth in incomes affects trade quickly.** Exchange rate moves work **slowly**: contracts are already signed, and buyers need time to find new suppliers. Currency effects show up clearly only if a move is large and lasts for several years.' },
      { trap: 'Imports depend on **domestic** growth and exports on **foreign** growth. A question that says "the domestic economy is expanding strongly" is telling you about imports. It says nothing about exports unless it mentions the partners.' },
      { trap: 'Rising net exports are not always good news. If they rise because imports are collapsing, that is a sign of a weak home economy.' },
      { key: 'Imports follow home growth, exports follow growth abroad, and exchange rates shift both more slowly; so net exports tend to fall in a home boom and rise in a home slump.' }
    ] },

    { id: 'indicators', h: 'Leading, coincident and lagging indicators', los: [2], blocks: [
      { p: 'GDP is the best single measure of activity, but it is published only once a quarter, some weeks after the quarter ends, and is then revised. Nobody can wait that long. So analysts follow **economic indicators**: published numbers that say something about the state of the economy. They are sorted by **when they turn** compared with the economy itself.' },
      { list: [
        '**Leading indicators** turn **before** the economy does. They are used to forecast what comes next.',
        '**Coincident indicators** turn **at about the same time**. They tell you where the economy is now.',
        '**Lagging indicators** turn **after** the economy. They confirm where it has been.'
      ] },
      { eg: 'Think of a restaurant street. Table bookings lead. The number of people eating right now is coincident. The restaurants’ rent reviews and staff numbers lag.' },
      { p: 'Rather than memorise a bare list, ask of each number: **is it a plan or an expectation, an activity, or a consequence?** Orders, permits, share prices and surveys are plans or expectations, so they lead. Production, sales, pay and payrolls are the activity itself, so they coincide. Length of unemployment, unit labour cost and loans outstanding are consequences, so they lag.' },
      { table: { caption: 'Leading indicators and why each one leads', head: ['Indicator', 'Why it turns early'], rows: [
        ['Average weekly hours in manufacturing', 'Firms change hours before they change staff numbers'],
        ['New claims for unemployment benefit', 'Rise as soon as layoffs start; a **rise** is a bad sign'],
        ['New orders for consumer goods and materials', 'Orders come before production'],
        ['New orders for capital goods, excluding defence and aircraft', 'Investment is ordered long before it is delivered'],
        ['Surveys of purchasing managers on new orders', 'Managers see demand changing first'],
        ['Building permits for new homes', 'A permit is needed before building starts'],
        ['A broad share price index', 'Investors price in the profits they expect'],
        ['Yield spread: long-term government yield minus overnight rate', 'A narrow or negative spread shows tight money today and expected rate cuts'],
        ['Measures of credit conditions', 'Tighter lending slows spending later'],
        ['Consumer expectations about business conditions', 'Confidence comes before spending']
      ] } },
      { table: { caption: 'Coincident indicators and why each one moves with the economy', head: ['Indicator', 'Why it moves with the cycle'], rows: [
        ['Employees on non-farm payrolls', 'Head count follows activity closely, and covers most industries'],
        ['Real personal income, excluding government transfers', 'Pay is earned as work is done; benefits are left out because they rise in bad times'],
        ['Industrial production', 'It is the output itself, in the most cyclical part of the economy'],
        ['Real manufacturing and trade sales', 'Records goods being sold now']
      ] } },
      { table: { caption: 'Lagging indicators and why each one comes late', head: ['Indicator', 'Why it turns late'], rows: [
        ['Average length of unemployment', 'The long-term unemployed are hired last'],
        ['Inventory-sales ratio', 'Stock builds up only after sales have weakened'],
        ['Change in unit labour cost', 'Firms keep staff as output falls, so cost per unit goes on rising'],
        ['Average bank prime lending rate', 'Banks change their base rate for business loans after the central bank moves'],
        ['Commercial and industrial loans outstanding', 'Firms keep borrowing to carry unsold stock after the peak'],
        ['Consumer instalment debt compared with income', 'Households borrow again only once they feel safe'],
        ['Inflation in consumer services', 'Service prices follow wages, which follow the job market']
      ] } },
      { h3: 'Three that deserve a closer look' },
      { p: '**The yield spread.** Long-term interest rates reflect what investors expect short-term rates to average in the years ahead. If the 10-year government yield is 4.1% and the overnight rate is 4.6%, the spread is `4.1 − 4.6 = −0.5` percentage points. The yield curve is **inverted**. Investors expect rates to be cut, and rates are cut when the economy weakens. An inversion is therefore read as a warning of recession.' },
      { p: '**Share prices.** The market tends to fall before a recession begins and to rise before it ends, because prices reflect expected future profits. That is why shares can rally while the news is still dreadful. But the market also falls for reasons that have nothing to do with the cycle, so it gives many false alarms.' },
      { p: '**Jobs.** One labour market gives you all three kinds. New claims and weekly hours **lead**, payrolls **coincide**, and the average length of unemployment **lags**, as does the unemployment rate.' },
      { trap: 'Know which way is good. For most indicators up is good. For **new unemployment claims**, up is bad. When a question says claims "fell", that is a positive leading signal.' },
      { trap: 'The **unemployment rate** and the **inventory-sales ratio** lag, and share prices **lead**. Industrial production is **coincident**, while new orders to industry **lead**. These near neighbours are the favourite wrong options.' },
      { key: 'Plans and expectations lead, activity coincides, consequences lag; use the three together to see where the economy is going, where it is and where it has been.' }
    ] },

    { id: 'composite-indices', h: 'Composite indices, diffusion indices, surveys and nowcasts', los: [2], blocks: [
      { p: 'One friend telling you the restaurant is bad might just have had an off night. Ten friends saying so is information. Single indicators are the same: each one gives false signals. Combining several smooths out the quirks of each. The result is a **composite indicator**.' },
      { def: ['Composite index of leading indicators', 'A single number built from several leading indicators, published for many countries by national agencies, research bodies and international organisations. A run of falls suggests a downturn ahead; a run of rises suggests an upturn.'] },
      { p: 'The parts are measured in different units and some jump about much more than others. Permits can move 5% in a month while weekly hours move 0.2%. So the parts are given weights that shrink the jumpy ones, to stop one noisy series from driving the whole index. Then the weighted changes are added.' },
      { worked: { title: 'Worked example: one month’s change in a simple leading index', setup: 'An invented index has four parts. This month weekly hours are unchanged (weight 0.40), new orders rise 1.0% (weight 0.30), share prices fall 2.0% (weight 0.20) and building permits fall 4.0% (weight 0.10). The index stood at 110.00.',
        steps: [
          'Weekly hours: `0.40 × 0.0 = 0.00`',
          'New orders: `0.30 × 1.0 = +0.30`',
          'Share prices: `0.20 × (−2.0) = −0.40`',
          'Building permits: `0.10 × (−4.0) = −0.40`',
          'Total change: `0.00 + 0.30 − 0.40 − 0.40 = −0.50` per cent',
          'New index level: `110.00 × (1 − 0.005) = 109.45`'
        ],
        answer: 'The index slips 0.50% even though orders rose. One monthly fall like this proves nothing; what matters is whether falls are large, last for months and spread across the parts.' } },
      { p: 'That last sentence is the working rule for any leading index. Look at the **three Ds**: **depth** (how big is the fall?), **duration** (how many months has it lasted?) and **diffusion** (how many of the parts are falling?). A large, long and widespread fall is a serious signal. A small fall caused by one part is noise.' },
      { h3: 'The diffusion index' },
      { def: ['Diffusion index', 'The share of an index’s parts that are rising. It measures how widespread a change is, not how big it is. Parts that have not changed count as half.'] },
      { formula: 'Diffusion index = (Number rising + 0.5 × Number unchanged) ÷ Total number × 100', name: 'Diffusion index', where: 'Above 50 means more parts are rising than falling; below 50 means the opposite.' },
      { worked: { title: 'Worked example: is the fall widespread?', setup: 'Another index has 10 parts. In March it fell, with 3 parts up, 2 unchanged and 5 down. In June it fell by the same amount, with 1 part up, 1 unchanged and 8 down.',
        steps: [
          'March: `(3 + 0.5 × 2) ÷ 10 × 100 = 40`',
          'June: `(1 + 0.5 × 1) ÷ 10 × 100 = 15`'
        ],
        answer: 'The index fell by the same amount in both months, but in June the weakness had spread to almost everything. June deserves more attention.' } },
      { h3: 'Surveys' },
      { p: 'Official statistics count what has happened. **Surveys** ask people what is happening or what they expect, so they arrive sooner. The best known are surveys of **purchasing managers**, the people who buy materials for firms. Each is asked whether things such as new orders and output are better, the same or worse than last month. The answers become a diffusion index centred on 50.' },
      { worked: { title: 'Worked example: turning survey answers into an index', setup: 'Of the managers asked about new orders, 30% say higher, 45% say the same and 25% say lower.',
        steps: [
          'Give full weight to "higher" and half weight to "the same": `30 + 0.5 × 45`',
          '`30 + 22.5 = 52.5`'
        ],
        answer: 'At 52.5, above 50, orders are growing compared with last month. A reading of 52.5 after 58 still means growth, but slower growth.' } },
      { trap: 'A purchasing managers’ index that falls from 58 to 52.5 does **not** mean activity is falling. Anything above 50 means expansion. The fall says the expansion is losing speed.' },
      { p: 'Similar surveys cover consumers, small firms, home builders and bank loan officers, who are asked whether they are making loans harder to get. That last one is a direct window on the credit cycle.' },
      { h3: 'Nowcasting' },
      { p: 'A forecast estimates the future. A **nowcast** estimates the **present**. This quarter’s GDP will not be published for weeks, but monthly and weekly data on sales, jobs, trade and production are already coming out. A nowcast feeds each new number into a statistical model as it arrives and updates the estimate of growth for the quarter in progress.' },
      { p: 'Nowcasts also draw on **big data**: card payments, electronic invoices, road freight, online job adverts and electricity use. These come almost at once, though they may not represent the whole economy.' },
      { h3: 'The limits of every indicator' },
      { list: [
        '**Lead times vary.** The same indicator may turn three months ahead of one recession and eighteen months ahead of the next.',
        '**False signals happen.** Leading indices have fallen without a recession following.',
        '**Data are revised.** The first figure for a month can change, sometimes in sign.',
        '**Economies differ and change.** An indicator that leads in one country may only coincide in another, and a manufacturing index says less as services grow. The parts of published indices are changed from time to time for this reason.'
      ] },
      { key: 'Composite indices combine several indicators to cut noise; judge them by depth, duration and diffusion, and remember that survey indices above 50 mean growth.' }
    ] },

    { id: 'putting-together', h: 'Placing an economy in its cycle, and what analysts do with it', los: [0, 1, 2], blocks: [
      { p: 'You now have all the pieces. Working analysts use them like a doctor uses symptoms: no single one settles the matter, but the pattern does. A good routine asks four questions, in this order.' },
      { fig: { type: 'flow', title: 'Four questions that place an economy', steps: [['Where is it now?', 'Coincident data: production, payrolls, sales'], ['Where is it going?', 'Leading data: orders, permits, yield spread, surveys'], ['What confirms it?', 'Lagging data: unemployment, unit labour cost, loans'], ['What could make it worse or better?', 'Credit conditions, inventories, saving, trading partners']] } },
      { table: { caption: 'Reading leading and coincident indicators together', head: ['Leading', 'Coincident', 'Most likely position'], rows: [
        ['Rising', 'Falling or flat', 'Near a trough: recovery ahead'],
        ['Rising', 'Rising', 'Expansion continues'],
        ['Falling', 'Rising', 'Near a peak: slowdown ahead'],
        ['Falling', 'Falling', 'Contraction continues']
      ] } },
      { worked: { title: 'Worked example: which phase is Norvania in?', setup: 'The latest news: industrial production and payrolls are still rising, but by less each month. New orders have fallen for four months, building permits for six. The 10-year yield is now below the overnight rate. The unemployment rate is the lowest in a decade, unit labour cost is rising and inflation has gone up from 2.5% to 3.8%. The inventory-sales ratio has started to rise and banks report tighter lending.',
        steps: [
          '**Now:** coincident data are up but losing speed. Output is high and still growing',
          '**Next:** orders, permits and an inverted yield curve all point down. The signal is widespread, not one odd number',
          '**Confirmation:** low unemployment and rising unit labour cost are lagging, so they describe the expansion that is ending. They do not contradict the leading data',
          '**Inflation:** rising inflation with fading growth is typical of late cycle',
          '**Amplifiers:** the inventory-sales ratio says production cuts are coming, and tighter credit could deepen the downturn'
        ],
        answer: 'Norvania is in a slowdown, with a contraction the main risk. Someone who looked only at the unemployment rate would have called it a boom.' } },
      { worked: { title: 'Worked example: and two years later?', setup: 'The unemployment rate has just reached a new high and headlines are gloomy. Yet weekly hours are up for three months, new claims are falling, permits are rising, the yield spread is clearly positive, inflation is still drifting down and the inventory-sales ratio is below normal.',
        steps: [
          '**Next:** hours, claims, permits and the spread all point up',
          '**Lagging:** unemployment at its high fits, because firms lengthen hours before hiring and discouraged workers are returning',
          '**Inventories:** a low ratio means firms must raise production to restock',
          '**Inflation:** low and falling, because there is plenty of slack'
        ],
        answer: 'This is a recovery. The gloomy numbers are the late ones.' } },
      { h3: 'What it is used for' },
      { list: [
        '**Company analysis.** Sales of car makers, builders and machinery makers follow the cycle closely, so they are called **cyclical**. Sales of food, medicine and utilities hardly move, so they are called **defensive**. A profit forecast for a cyclical firm is only as good as its view of the cycle.',
        '**Bonds and credit.** Inflation and policy rates move with the cycle, and so do defaults. Lenders look for firms that can survive a contraction, not only thrive in an expansion.',
        '**Asset mix.** Riskier assets tend to do well when a recovery begins and safer ones when a contraction threatens. Because markets look ahead, prices often move before the data do.',
        '**Policy.** Governments and central banks lean against the cycle: they try to support spending in a contraction and restrain it when the economy runs hot. The next two chapters explain how.'
      ] },
      { eg: 'Judge a car maker’s record profit with the phase in mind. In the last year of a long expansion, a record is what you would expect. The useful question is what it earns in an average year across the whole cycle.' },
      { trap: 'Lagging does not mean useless. Lagging indicators guard you against false alarms: if leading data turned down months ago and the lagging data have now followed, the turn was real.' },
      { key: 'Read coincident data for the present, leading data for the direction and lagging data for confirmation, then ask whether credit and inventories will amplify the move.' }
    ] }
  ],
  recap: [
    'A business cycle is a broad, recurrent but not periodic swing in activity in a market economy, from peak to trough and back.',
    'The output gap compares actual with potential output: positive when the economy runs hot, negative when there is slack.',
    'The classical cycle uses the level of output, the growth cycle uses output against trend, and the growth rate cycle uses the pace of growth.',
    'Compared with the classical cycle, the growth cycle peaks earlier and reaches its trough later; the growth rate cycle turns first of all.',
    'The four phases are recovery, expansion, slowdown and contraction; inflation is usually highest late, in the slowdown.',
    'Credit cycles tend to be longer, deeper and sharper than business cycles, and recessions that come with financial disruption are longer and more severe.',
    'Firms change hours and overtime first and staff numbers last, so unemployment lags the cycle.',
    'The unemployment rate can rise in a recovery because discouraged workers return to the labour force.',
    'Capital spending is volatile: light, cost-saving equipment first, then heavy equipment and buildings once capacity is well used.',
    'The inventory-sales ratio rises when sales weaken and falls in a recovery, and the correction makes production swing more than sales.',
    'Durable goods are the most cyclical part of consumer spending, and the saving rate reveals how confident households feel.',
    'Housing is a small share of GDP but swings early and sharply with mortgage rates and affordability.',
    'Imports follow home growth and exports follow growth abroad; exchange rates act on both slowly.',
    'Leading indicators are plans and expectations, coincident ones are activity, lagging ones are consequences; composite indices combine them, judged by depth, duration and diffusion.'
  ],
  formulas: [
    ['Output gap', 'Output gap = (Actual GDP − Potential GDP) ÷ Potential GDP'],
    ['Labour productivity', 'Labour productivity = Output ÷ Hours worked'],
    ['Unit labour cost', 'Unit labour cost = Total labour cost ÷ Output'],
    ['Unemployment rate', 'Unemployment rate = Unemployed ÷ Labour force'],
    ['Participation rate', 'Participation rate = Labour force ÷ Working-age population'],
    ['Inventory change', 'Closing inventory = Opening inventory + Production − Sales'],
    ['Inventory-sales ratio', 'Ratio = Inventory ÷ Sales'],
    ['Saving rate', 'Saving rate = (Disposable income − Consumption) ÷ Disposable income'],
    ['Diffusion index', 'Diffusion index = (Number rising + 0.5 × Number unchanged) ÷ Total number × 100']
  ],
  glossary: [
    ['Business cycle', 'Recurrent but not periodic swings in the overall activity of a market economy'],
    ['Peak', 'The highest point of activity before a fall begins'],
    ['Trough', 'The lowest point of activity before a rise begins'],
    ['Recession', 'A broad fall in economic activity that lasts more than a few months'],
    ['Potential output', 'The output an economy can sustain at normal use of its workers and machines'],
    ['Output gap', 'Actual output minus potential output, as a percentage of potential'],
    ['Classical cycle', 'The cycle defined by rises and falls in the level of output'],
    ['Growth cycle', 'The cycle defined by output moving further above or below its trend'],
    ['Growth rate cycle', 'The cycle defined by rises and falls in the growth rate itself'],
    ['Credit cycle', 'Swings in the availability and price of borrowing for the private sector'],
    ['Labour hoarding', 'Keeping more workers than current output needs, to avoid the cost of firing and rehiring'],
    ['Labour force', 'People who have a job plus people actively looking for one'],
    ['Discouraged worker', 'Someone who would like a job but has stopped looking, so is not counted as unemployed'],
    ['Unit labour cost', 'Total labour cost divided by the number of units produced'],
    ['Capacity utilisation', 'The share of productive capacity in use'],
    ['Inventory-sales ratio', 'Stock held compared with sales in the period; high when sales have weakened'],
    ['Durable goods', 'Goods that last for years, such as cars and appliances, whose purchase is easy to postpone'],
    ['Permanent income', 'The income a household expects to have over the long run'],
    ['Saving rate', 'Saving as a share of disposable income'],
    ['Leading indicator', 'A measure that turns before the economy does, such as building permits'],
    ['Coincident indicator', 'A measure that turns with the economy, such as industrial production'],
    ['Lagging indicator', 'A measure that turns after the economy, such as the average length of unemployment'],
    ['Diffusion index', 'The share of parts that are rising, with unchanged parts counted as half'],
    ['Nowcast', 'An estimate of the present state of the economy, updated as new data arrive'],
    ['Macroprudential policy', 'Rules meant to protect the safety of the financial system as a whole']
  ],
  checks: [
    ['100*1.006', '100.60'],
    ['100*1.005**1', '100.50'],
    ['((100*1.006)/(100*1.005**1)-1)*100', '0.10%'],
    ['100*1.006*1.008', '101.40'],
    ['100*1.005**2', '101.00'],
    ['((100*1.006*1.008)/(100*1.005**2)-1)*100', '0.40%'],
    ['100*1.006*1.008*1.010', '102.42'],
    ['100*1.005**3', '101.51'],
    ['((100*1.006*1.008*1.010)/(100*1.005**3)-1)*100', '0.90%'],
    ['100*1.006*1.008*1.010*1.008', '103.24'],
    ['100*1.005**4', '102.02'],
    ['((100*1.006*1.008*1.010*1.008)/(100*1.005**4)-1)*100', '1.20%'],
    ['100*1.006*1.008*1.010*1.008*1.006', '103.86'],
    ['100*1.005**5', '102.53'],
    ['((100*1.006*1.008*1.010*1.008*1.006)/(100*1.005**5)-1)*100', '1.30%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002', '104.07'],
    ['100*1.005**6', '103.04'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002)/(100*1.005**6)-1)*100', '1.00%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001', '104.17'],
    ['100*1.005**7', '103.55'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001)/(100*1.005**7)-1)*100', '0.60%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993', '103.44'],
    ['100*1.005**8', '104.07'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993)/(100*1.005**8)-1)*100', '−0.61%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991', '102.51'],
    ['100*1.005**9', '104.59'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991)/(100*1.005**9)-1)*100', '−1.99%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996', '102.10'],
    ['100*1.005**10', '105.11'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996)/(100*1.005**10)-1)*100', '−2.87%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002', '102.30'],
    ['100*1.005**11', '105.64'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002)/(100*1.005**11)-1)*100', '−3.16%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004', '102.71'],
    ['100*1.005**12', '106.17'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004)/(100*1.005**12)-1)*100', '−3.25%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008', '103.53'],
    ['100*1.005**13', '106.70'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008)/(100*1.005**13)-1)*100', '−2.97%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008*1.011', '104.67'],
    ['100*1.005**14', '107.23'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008*1.011)/(100*1.005**14)-1)*100', '−2.39%'],
    ['100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008*1.011*1.012', '105.93'],
    ['100*1.005**15', '107.77'],
    ['((100*1.006*1.008*1.010*1.008*1.006*1.002*1.001*0.993*0.991*0.996*1.002*1.004*1.008*1.011*1.012)/(100*1.005**15)-1)*100', '−1.71%'],
    ['(103.86-102.53)/102.53', '0.0130'],
    ['103.86-102.53', '1.33'],
    ['(60/50-1)*100', '20%'],
    ['(1-35/50)*100', '30%'],
    ['200000*.8', '160,000'],
    ['200000*1.2*.9', '216,000'],
    ['(240000*.9/160000-1)*100', '35.0%'],
    ['240000*.75*.7', '126,000'],
    ['(180000*.7/(240000*.9)-1)*100', '−41.7%'],
    ['1000/100', '10.0'],
    ['900/96', '9.375'],
    ['(900/96/(1000/100)-1)*100', '−6.25%'],
    ['2000/1000', '2.00'],
    ['96*20/900', '2.13'],
    ['96*20/900', '2.1333'],
    ['(.96/.9-1)*100', '6.7%'],
    ['29.1+1.9', '31.0'],
    ['1.9/(29.1+1.9)*100', '6.1%'],
    ['(29.1+1.9)/50*100', '62.0%'],
    ['29.1+1.9+.4', '31.4'],
    ['29.1+.2', '29.3'],
    ['1.9+.4-.2', '2.1'],
    ['2.1/31.4*100', '6.7%'],
    ['31.4/50*100', '62.8%'],
    ['150+100-90', '160'],
    ['160/90', '1.78'],
    ['160+70-80', '150'],
    ['150/80', '1.88'],
    ['150+50-80', '120'],
    ['120/80', '1.50'],
    ['120+80-90', '110'],
    ['110/90', '1.22'],
    ['110+130-100', '140'],
    ['140/100', '1.40'],
    ['(140+110-100)/100', '1.50'],
    ['60*.005', '0.30'],
    ['-28*.01', '−0.28'],
    ['-12*.15', '−1.80'],
    ['60*.005-28*.01-12*.15', '−1.78'],
    ['(2000-1880)/2000*100', '6.0%'],
    ['(2020-1838)/2020*100', '9.0%'],
    ['(2020/2000-1)*100', '1.0%'],
    ['(1838/1880-1)*100', '−2.2%'],
    ['300000*(0.04/12)/(1-(1+0.04/12)**-360)', '1,432.25'],
    ['300000*(0.06/12)/(1-(1+0.06/12)**-360)', '1,798.65'],
    ['4/12', '0.3333'],
    ['(300000*(0.06/12)/(1-(1+0.06/12)**-360))/(300000*(0.04/12)/(1-(1+0.04/12)**-360))*100-100', '25.6%'],
    ['(300000*(0.04/12)/(1-(1+0.04/12)**-360))/5500*100', '26.0%'],
    ['(300000*(0.06/12)/(1-(1+0.06/12)**-360))/5500*100', '32.7%'],
    ['200*1.02', '204.0'],
    ['210*1.08', '226.8'],
    ['200*1.02-210*1.08', '−22.8'],
    ['50000*1.8', '90,000'],
    ['(1.8/2-1)*100', '−10.0%'],
    ['4.1-4.6', '−0.5'],
    ['.4*0+.3*1-.2*2-.1*4', '−0.50'],
    ['110*(1-.005)', '109.45'],
    ['(3+.5*2)/10*100', '40'],
    ['(1+.5)/10*100', '15'],
    ['30+.5*45', '52.5']
  ]
});
