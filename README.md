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

## Commands
- `node tests/fi.test.mjs` checks the maths.
- `python3 -m http.server 8787 --directory public` serves the site locally.
- `node tests/qa.mjs http://127.0.0.1:8787/ /tmp/qa` screenshots key pages at 320, 390, 768 and 1280 px and flags sideways overflow.
- `node tests/flow.mjs` clicks through flashcards, practice, review and the tools.
- `node tests/review.mjs` misses one question on every topic at 320 px and checks each lands on the review list, that every wrong answer has a mistake tag, and that question IDs are unique.
- `python3 tests/qcheck.py` works out every numeric exam answer again in Python and fails if any numeric answer has no check.
- `node tests/qsite.mjs` recomputes 52 exam answers through the site's own calculator functions, as a second check beside the Python one.
- `python3 tests/audit.py` re-derives the worked figures a second way, in Python, independent of the site's own code.
- `node build/preview.mjs` writes a single-file preview to `dist/preview.html`.

## Deploy
Connect the repo to a Cloudflare Worker with the deploy command `npx wrangler deploy`. Nothing in this repo is deployed automatically until that's set up.
