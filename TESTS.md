# Tests

Run: `cd server && npm test`

## cost/cost.test.mjs

- calculates monthly cost
- caching lowers the cost of a repeated prefix
- a prefix under 1,024 tokens is not cached
- no repeated prefix means no caching change
- caching and batch savings are not double-counted

## cost/recommend.test.mjs

- recommends a cheaper model that meets the quality need
- picks the cheapest flagship when frontier quality is required
- routing savings add up without double-counting
- Meterline discount applies after the other levers

## utils/parseIntake.test.js (LLM output validation)

- accepts valid AI output
- rejects an unknown model
