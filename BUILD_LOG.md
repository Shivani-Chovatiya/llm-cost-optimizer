## Day 1 — 2026-12-22

**Hours worked:** 3 hours
**Shipped today:** React and Express setup, cost engine with tests (downgrade, routing, caching, batch, Meterline discount), OpenAI prices, workload form and results page, share links, deployment on Render and Vercel. (Entry written on 23 Dec.)
**Learned:** OpenAI does not cache prompt prefixes under 1,024 tokens. Render builds from GitHub, so unpushed commits are not deployed.
**Stuck on:** MongoDB connection failed with a DNS error, fixed by setting DNS servers. The live API returned 404 until I pushed my commits.
**Tomorrow:** Email capture, rate limiting and cleaner server structure.

## Day 2 — 2026-12-23

**Hours worked:** 3.5 hours
**Shipped today:** Email capture, rate limiting, and split the server into models, controllers and routes.
**Learned:** Separating routes, controllers and models makes the code easier to read and change.
**Stuck on:** express-rate-limit showed a deprecation warning about its default export.
**Tomorrow:** Transactional email with the report link and AI intake.
