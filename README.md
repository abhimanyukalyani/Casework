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
- `public/js/lib/fi.js` is the fixed income maths. `tests/fi.test.mjs` checks every number used on the site.
- Progress (missed cards and questions) is saved in the browser with localStorage. No sign-in yet.

## Commands
- `node tests/fi.test.mjs` checks the maths.
- `python3 -m http.server 8787 --directory public` serves the site locally.
- `node tests/qa.mjs http://127.0.0.1:8787/ /tmp/qa` screenshots key pages at 320, 390, 768 and 1280 px and flags sideways overflow.
- `node tests/flow.mjs` clicks through flashcards, practice, review and the tools.
- `node build/preview.mjs` writes a single-file preview to `dist/preview.html`.

## Deploy
Connect the repo to a Cloudflare Worker with the deploy command `npx wrangler deploy`. Nothing in this repo is deployed automatically until that's set up.
