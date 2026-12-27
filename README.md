# LLM Cost Optimizer

A free web tool for engineers and founders who pay for LLM APIs. Describe a workload and see current monthly spend, cheaper model options and savings from routing, prompt caching and batch processing. Built for the fictional company Meterline.

**Live:** https://llm-cost-optimizer-eight-delta.vercel.app/

## Screenshots

![Workload form](screenshots/form.png)
![Results](screenshots/results.png)
![Shared report](screenshots/report.png)

## Quick start

Needs Node 24 and a MongoDB database.

```
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```

`server/.env`:

| Variable                     | Purpose                         |
| ---------------------------- | ------------------------------- |
| MONGO_URI                    | Database connection             |
| PORT                         | Optional, default 5000          |
| CLIENT_URL                   | Frontend URL, no trailing slash |
| RESEND_API_KEY               | Report email                    |
| GEMINI_API_KEY, GEMINI_MODEL | Plain-English intake            |

**Deploy:** server on Render (root `server`, build `npm install`, start `node index.js`); client on Vercel (root `client`). Update the Render URL in `client/vercel.json`.

## Decisions

1. **JavaScript, not TypeScript.** I did not know TypeScript and chose a working product over learning it in 6 days. The cost is weaker type safety.
2. **Calculations on the server only.** One copy of prices and logic. The cost is that results need the server to be awake.
3. **AI only for intake.** Math is deterministic and testable; the AI output is validated and reviewed by the user.
4. **MongoDB Atlas.** Simple to set up for document-shaped reports.
5. **Cautious unknowns.** Where a discount or caching minimum was not confirmed, the app claims less saving or says so in PRICING_SOURCES.md.

## Known limitations

- A share link and preview image cover one workload line, not the multi-line total.
- No call-booking button or "tell me when prices drop" signup yet.
- Higher long-context prices are not included.
- The test email sender only delivers to the account owner's address.
- The free Render server sleeps, so the first request can be slow.
- Type-check covers the server only, in non-strict mode.

## Lighthouse (mobile, 27 Dec 2026)

Performance 90, Accessibility 100, Best Practices 100.
![Lighthouse scores](screenshots/lighthouse.png)
