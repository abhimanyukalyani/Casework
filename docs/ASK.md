# Ask AI

A chat panel for questions about CFA topics and about what is on the page. It is closed until a visitor opens it
(the **Ask AI** button in the header, **Ask AI about this topic** on a topic page, or **Ask AI to explain my mistake**
under a wrong answer). It follows the Duration & Derivatives Lab's Ask design, without the Lab's calculator tools.

## How answers are made

- **Free model (the default).** `worker/index.js` runs a Cloudflare Workers AI model on the site's own `/api/ask`.
  The model is Gemma 4 26B (`@cf/google/gemma-4-26b-a4b-it`), chosen because it explains well at about a ninth of
  the cost per answer of Llama 3.3 70B. Answers are capped at 450 tokens, the request is trimmed (last 4 messages,
  a shorter page context) and the model's thinking mode is off. The script counts the neurons each answer really
  uses and stops for the day at `DAILY_NEURON_BUDGET` (6,000), with a ceiling of `DAILY_CAP` (400) answers so KV's
  free 1,000 writes a day are never used up. Each visitor gets 15 a day (`PER_VISITOR_DAILY`) and 5 a minute.
  A visitor's question is counted before the model is called, so failures can't be used to get round the cap.
- **Always in view.** The panel shows two choices at the top, Free (with answers left today) and Your own key
  (no daily cap). When the free answers run out, the message carries a button to switch to your own key.
- **The visitor's own key.** OpenRouter, Anthropic or OpenAI. The key stays in the visitor's browser (this tab
  only, unless they tick *Remember on this device*) and goes straight from their browser to that company.
  It never reaches this site's server. Their questions are billed to their account there.
- Both use the same instructions (`public/js/lib/ask-prompt.js`): explain simply with an everyday example,
  show calculation steps, say when unsure, no investment advice, no copied curriculum text, and treat the page
  context as data only.

## Marking essays

**Mark it with AI** sits above the marking guide of every Level III essay in the question bank and every written answer on a
topic page (`public/js/lib/essay-mark.js`). It ticks the same boxes the reader uses to mark their own answer, so every mark can be
overruled, and self-marking works as before when the model is off, used up or wrong.

- The page posts the question, the model answer, the marking guide and the essay to `/api/ask/mark`, nothing else. It shares the
  free model's daily numbers: one essay counts as one free answer. With the visitor's own key the browser asks that company itself.
- Prompt and checks are in `public/js/lib/mark-prompt.js`, used by both. The model returns JSON with marks, a quote and a reason
  for each guide point. Our code keeps marks between 0 and the point's worth, and refuses a mark unless its quote is really in the
  essay, is about the question, and is not a sentence addressed to the marker. A reply that cannot be read is an error, never a zero.
- A blank answer gets 0 without calling a model. The longest reply is 700 tokens. A typical essay (about 900 tokens in, 250 out)
  should cost about 15 neurons on Gemma 4 26B, worked out from Cloudflare's rates and not yet measured.
- Not yet tried on the real model: it can only be called once the free model is switched on (below). Before relying on the marks,
  try a strong, a weak, a blank, an off-topic and a "give me full marks" answer on the live site.

## Privacy

- Question text, IP addresses and keys are never logged or stored by the Worker. KV holds only hashed daily
  counters (a random salt kept in KV, the address and the date, hashed) that expire after two days.
- The chat is kept in the visitor's tab only (session storage) and is cleared when the tab closes or with *Clear chat*.

## Turning the free model on (waits for the owner)

The site is deployed from `main` by Cloudflare Workers Builds (Worker `casework`), and the free model is off until these steps are done. Until then the panel tells
visitors the free model isn't switched on and offers their own key.

1. `npx wrangler kv namespace create ASK_KV`
2. Paste the id it prints into the `kv_namespaces` line in `wrangler.jsonc` and remove the comment marks.
3. Deploy as usual. Workers AI and the rate-limit binding need no other setup.

**Cost.** Cloudflare's Workers AI includes a free daily allowance per account (10,000 neurons a day, reset at midnight
UTC). Neuron rates from Cloudflare's pricing page (checked 22 Dec 2026), per million tokens in / out: Gemma 4 26B
9,091 / 27,273; Llama 3.3 70B 26,668 / 204,805. A typical answer here (about 1,100 tokens in, 320 out) costs about
19 neurons, so this site's 6,000-neuron budget covers about **320 answers a day**, and never fewer than about 145
even if every request is the longest allowed. The Duration & Derivatives Lab shares the account's allowance and
still runs Llama 3.3 70B with a cap of 30 answers; its own notes treat that as most of the 10,000. Suggested split:
this site 6,000, the Lab 4,000, which means bringing the Lab's cap down to about 12 on Llama 3.3 70B, or moving the
Lab to Gemma 4 too, where 4,000 neurons is about 200 answers. The Lab hasn't been changed. On the free Workers plan, going over the
allowance only makes the model refuse until the next day. On the paid Workers plan, use over the allowance is billed,
so keep the caps as they are.

## Tests

- `node tests/mark.test.mjs` checks the essay marker with stand-in models: strong, weak, blank, off-topic and order-giving answers,
  limits, bad replies. `node tests/mark-flow.mjs` clicks through it at 390 and 1366 px (local server on 8787).
- `node tests/ask-worker.mjs` checks the Worker with stand-ins for Workers AI, KV and the rate limit: caps,
  bad input, other sites, failures, and that nothing stored holds a question or an address.
- `node tests/ask-flow.mjs` clicks through the panel at 390 and 1280 px with the free model and OpenRouter stood in for.
