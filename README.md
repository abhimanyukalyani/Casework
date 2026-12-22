# Casework (working name)

A free site where CFA Program candidates learn hard topics at Levels I, II and III by applying them.
Cream white primary, light blue secondary. Not endorsed by CFA Institute; all content is original.

## How it's built
Plain HTML, CSS and JavaScript in `public/`, with no build step and no dependencies. It is served as static
assets by a Cloudflare Worker (`wrangler.jsonc`), the same way as the Duration & Derivatives Lab.
Routing uses the URL hash (`#/level/2/fixed-income`), so every page works from the static files.

- `public/js/data/` holds the content: subjects, the 64 topics from the plan, flashcards and practice questions.
  Add a topic or a card by adding an entry there.
- `public/js/tools/` holds one file per interactive topic. Each topic lists its own teaching path
  (`path` in topics.js); topics don't share a fixed sequence.
- `public/js/lib/` holds shared code: `fi.js` and `dv.js` (fixed income and derivatives maths), `steps.js`
  (the step-by-step worked case with hints and mistake messages) and `written.js` (the Level III client
  case file and the written answer with a model answer and marking guide).
- `tests/fi.test.mjs` checks every number used on the site against hand-worked figures.

## Teaching formats
Each topic picks the formats that suit it, in the order that suits it:
calculator or simulator, step-by-step builder, worked case, everyday story, spot the problem,
branching scenario, client case file, written answer, and practice (single questions or item sets with
a vignette). Every wrong option in practice names the mistake it most likely comes from, and missed
questions and cards go to the review list.
- Progress (missed cards and questions) is saved in the browser with localStorage. No sign-in yet.

## Every reading (`#/readings`)
All 203 readings of the 2027 curriculum (Level I 102, Level II 51, Level III 28 core plus the three pathways) are
listed in curriculum order in `public/js/data/readings.js`. Each reading has one home: 100 are taught by the
hands-on topics, and the other 103 have their own reading page.
- `public/js/readings/core.js` builds a reading page from one `window.Reading({...})` entry: Learn it first
  (ideas in plain words, an everyday example and an exam trap each, then a worked walk-through and where the
  reading sits), the Watch and read slot (filled from `window.RESOURCES` when it exists), a checked step-by-step
  case for calculation readings or a think-then-open case for descriptive ones, practice questions and flashcards.
  Reading pages join `window.TOPICS` with `kind: 'reading'`, so practice, review, flashcards, search and progress
  work for them unchanged.
- Content is in `public/js/readings/l1-*.js`, `l2-*.js` and `l3-*.js`; `view.js` draws the Readings pages.
- `node tests/readings.test.mjs` checks the map (203 readings, every reference real), the shape of every reading
  page, and compares every numeric answer and every case step with independent figures in
  `tests/readings_numbers.py`. It fails if any numeric answer or case step has no independent check.

## Study platform (`public/js/platform/`)
- **Today** (`#/today`): cards due, streak, accuracy, this week's plan, topics to fix next, where you left off.
- **Progress** (`#/progress`): every level and subject (tried, accuracy, weak items, with each topic's status inside),
  weakest topics, mistake types, a 12-week activity map, flashcard boxes, and download/load of progress to move devices.
- **Spaced repetition** (`srs.js`): Leitner boxes worked out from each card's Knew it / Missed it history in the Store.
  Intervals 1, 3, 7, 14, 30, 60 days; a miss comes back in the same session; intervals shrink so every card returns before the exam date.
  Flashcards get a "Due today" mode with a daily new-card allowance.
- **Study plan** (`#/plan`, `planner.js`): level, pathway, exam date and weekly hours give a week-by-week schedule. Areas are weighted by the
  midpoints of CFA Institute's 2027 topic weight ranges and raised for topics you miss; the last weeks are kept for revision; exports an .ics calendar file.
- **Search** (`#/search`, `search.js`): ranked search across topics, flashcards and practice questions, with exam shorthand (FCFF, WACC, OAS...),
  "level 2" style filters, and live suggestions under the header search box ("/" focuses it).
- Its own data lives under the `casework-platform-v1` localStorage key; the Store's key is unchanged.
- `node tests/platform.test.mjs` checks the logic, including the daily schedule, skipped days, credit for long topics and the repeating calendar block; `node tests/platform-flow.mjs` clicks through it in a browser.

## Question bank and mocks (`public/js/qbank/`)
- **QBank** (`#/qbank`): build a quiz by level, subjects, topic, difficulty and status (new, missed and not fixed, flagged),
  in tutor mode (answer after each) or exam mode (answers at the end), optionally timed at exam pace. Levels II and III
  work in cases (item sets, and essays at Level III) or single questions.
- **Mocks**: Level I sessions of 90 questions in 2 h 15 min weighted by the 2027 outline; Level II sessions of 11 item sets in
  2 h 12 min; Level III sessions of item sets plus essay sets, self-marked against a model answer and marking guide.
- **Results** (`#/qbank/results/<id>`): score, by subject, topics to go back over, every question with your answer, the mistake
  it most likely was, the working and a link to its topic page. Every answer is recorded in the Store, so misses join the review list.
- `pool.js` builds the pool from topic-page questions, hand-written questions (`hand-*.js`) and templates (`gen-*.js`):
  fixed wording with inputs from a seeded generator, the answer and each wrong option computed by code. Sessions and flags
  live under the `casework-qbank-v1` localStorage key.
- `node tests/qbank-run-checks.mjs` checks every question's shape and compares every template answer with a separately
  written calculation in `tests/checks/`. `node tests/qbank-flow.mjs` clicks through quizzes, mocks, results and review
  on a phone-sized screen and checks the pages at 320, 390, 768 and 1280 px.

## Commands
- `node tests/fi.test.mjs` checks the maths.
- `python3 -m http.server 8787 --directory public` serves the site locally.
- `node tests/qa.mjs http://127.0.0.1:8787/ /tmp/qa` screenshots key pages at 320, 390, 768 and 1280 px and flags sideways overflow.
- `node tests/flow.mjs` clicks through flashcards, practice, review and the tools.
- `node tests/look.mjs` checks subject cards, the stacked cards (at least five places, still under reduced motion) and that the question bank starts with nothing picked.
- `node tests/qbank-history.mjs` checks the Your sessions page: filters, score trend, resume and discard.
- `node tests/learn-check.mjs`: every topic has Learn it first, and every walk-through number is worked again.
- `node tests/qbank-depth.mjs` fails if any topic has fewer than 8 genuinely different questions or 3 concept questions (table in docs/QBANK-DEPTH.md); `node tests/hand-depth-check.mjs` works every numeric hand-written depth answer a second way.
- `node tests/ask-worker.mjs` checks the Ask panel's free-model service; `node tests/ask-flow.mjs` clicks through the panel (see docs/ASK.md).
- `node tests/readings.test.mjs` checks every reading page and works every reading number a second way (see Every reading above).
- `node tests/review.mjs` misses one question on every topic at 320 px and checks each lands on the review list, that every wrong answer has a mistake tag, and that question IDs are unique.
- `python3 tests/qcheck.py` works out every numeric exam answer again in Python and fails if any numeric answer has no check.
- `node tests/qsite.mjs` recomputes 76 exam answers through the site's own calculator functions, as a second check beside the Python one.
- `python3 tests/audit.py` re-derives the worked figures a second way, in Python, independent of the site's own code.
- `node build/preview.mjs` writes a single-file preview to `dist/preview.html`.

## Deploy
Connect the repo to a Cloudflare Worker with the deploy command `npx wrangler deploy`. Nothing in this repo is deployed automatically until that's set up.
