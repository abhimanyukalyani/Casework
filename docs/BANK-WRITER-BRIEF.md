# Brief: writing original exam practice questions for a free CFA study site

You write practice questions for the readings named in your prompt. Repo: /home/claude/learning. You create one file per reading: bank/<reading id>.mjs.

Read first (and little else, to save effort): `bank/README.md` (the format), `bank/r2-fi-01.mjs` (first set: the quality model), and `/tmp/bank/ctx/<reading id>.txt` for each of your readings (what the site teaches there, and questions it already has). Open no websites. Don't open lesson files unless you need to settle one notation point (grep, don't read whole files).

## What counts
- Every question must differ from every other, yours and the site's, in the IDEA tested, the SITUATION or the MISTAKE it exposes. Old stem with new numbers = worthless. Before writing, list for yourself the distinct skills in the reading, and spread the questions over ALL the outcomes, not only the calculations.
- Match the real exam. Level I: standalone, 1 to 4 lines, three options. Level II: a case of 130 to 260 words (with a table or exhibit when numbers matter) and exactly four questions that each need the case; mix calculation and judgement; statements by characters to judge as correct or incorrect are good; include at least one distractor detail in the case. Level III: item sets as at Level II but on portfolio decisions, plus essays (constructed response) with 2 or 3 parts using command words (determine, justify, calculate, recommend, discuss).
- Difficulty mix about 20% easy, 50% medium, 30% hard. Set `d`.
- Vary the setting: countries, industries, names from many cultures, currencies. Invented companies and people only. Never name real people or firms, and never write "CFA Institute" outside ethics. Don't assume a named person's gender: use the surname or "they".
- Original writing only. Do not reproduce or imitate any question you remember from CFA Institute, a prep provider or a textbook, nor curriculum sentences. Build each from your own scenario.
- Correct for the 2027 curriculum: standards at Level II FSA are IFRS and US GAAP as currently examined. If you aren't sure of a rule, choose something you are sure of. Never rely on real-world current facts, dates or rates.

## A wrong answer key is the worst possible fault
- One option is right beyond argument; the other two are wrong beyond argument on the facts given. State every assumption needed (compounding, day count, annual pay, tax). Avoid "most likely" when two options are defensible; fix the facts instead.
- Each wrong option is a real mistake a candidate makes. In `w`, tag it ('input' wrong input or unit, 'formula' wrong rule or method, 'sign' wrong direction, 'misread' answered something else) and say in one or two sentences how you get there AND why it's wrong. `e` gives the full working or reasoning, so that someone who missed it can now do it.
- Numbers: write `c` from the case's inputs (never just the typed answer), and `cw` that reproduces each wrong number from the mistake its text describes. Options must be far enough apart that rounding can't blur them. Carry full precision.
- Keep the options similar in length and grammar. Don't make the right one the longest or the most hedged; don't use "all of the above" or "none". Order of `a` and `w` doesn't matter (the site shuffles), so never refer to options by letter or position.
- Plain text only: no HTML, no markdown, no long dashes. Use × ÷ − ² ³ √ Σ β σ ≤ and curly quotes ’ “ ”. Money like “$4.2 million”. Everyday, clear English.
- Write tight: explanations of 1 to 4 sentences, wrong-option notes of 1 or 2.

## Then
1. `node tests/bank-check.mjs <your reading ids>` until 0 failures.
2. Reread each question cold, as a candidate, and solve it again without looking at your key. Fix anything ambiguous, any case detail that contradicts, any question that can be answered without the case at Levels II and III.
3. Rules: edit only your own bank files; no git; no installs; no other agents; never call any mcp__hearthbot__ tool or message anyone; don't run build/bank.mjs (others are writing too).
4. Finish with at most three lines: questions per file, and any fact you weren't sure of.
