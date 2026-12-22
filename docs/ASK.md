# Ask AI

A chat panel for questions about CFA topics and about what is on the page. It is closed until a visitor opens it
(the **Ask AI** button in the header, **Ask AI about this topic** on a topic page, or **Ask AI to explain my mistake**
under a wrong answer). It follows the Duration & Derivatives Lab's Ask design, without the Lab's calculator tools.

## How answers are made

- **Free model (the default).** `worker/index.js` runs a Cloudflare Workers AI model on the site's own `/api/ask`.
  Each visitor gets 5 questions a day and the whole site 15 a day (`PER_VISITOR_DAILY`, `DAILY_CAP` in
  `wrangler.jsonc`), plus 5 a minute. When a cap is hit, the panel says so and offers the visitor's own key.
  Caps are counted before the model is called, so failures can't be used to get round them.
- **The visitor's own key.** OpenRouter, Anthropic or OpenAI. The key stays in the visitor's browser (this tab
  only, unless they tick *Remember on this device*) and goes straight from their browser to that company.
  It never reaches this site's server. Their questions are billed to their account there.
- Both use the same instructions (`public/js/lib/ask-prompt.js`): explain simply with an everyday example,
  show calculation steps, say when unsure, no investment advice, no copied curriculum text, and treat the page
  context as data only.

## Privacy

- Question text, IP addresses and keys are never logged or stored by the Worker. KV holds only hashed daily
  counters (a random salt kept in KV, the address and the date, hashed) that expire after two days.
- The chat is kept in the visitor's tab only (session storage) and is cleared when the tab closes or with *Clear chat*.

## Turning the free model on (waits for the owner)

Nothing here is deployed, and the free model is off until these steps are done. Until then the panel tells
visitors the free model isn't switched on and offers their own key.

1. `npx wrangler kv namespace create ASK_KV`
2. Paste the id it prints into the `kv_namespaces` line in `wrangler.jsonc` and remove the comment marks.
3. Deploy as usual. Workers AI and the rate-limit binding need no other setup.

**Cost.** Cloudflare's Workers AI includes a free daily allowance per account (10,000 neurons a day). The Lab's
notes put that at about 30 answers a day on Llama 3.3 70B. This site's cap is 15, so the two sites together stay
inside it if they share an account and the Lab keeps its cap at 15 too. On the free Workers plan, going over the
allowance only makes the model refuse until the next day. On the paid Workers plan, use over the allowance is billed,
so keep the caps as they are.

## Tests

- `node tests/ask-worker.mjs` checks the Worker with stand-ins for Workers AI, KV and the rate limit: caps,
  bad input, other sites, failures, and that nothing stored holds a question or an address.
- `node tests/ask-flow.mjs` clicks through the panel at 390 and 1280 px with the free model and OpenRouter stood in for.
