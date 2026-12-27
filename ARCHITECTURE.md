# Architecture

```mermaid
flowchart LR
  U[Browser: React + Tailwind] -->|/api via Vercel rewrite| S[Express on Render]
  S --> E[Cost engine]
  S --> D[(MongoDB Atlas)]
  S --> G[Gemini: intake only]
  S --> M[Resend: report email]
```

## Data flow

1. The user writes a description (max 1,000 characters).
2. The server checks the daily cap and asks Gemini for JSON.
3. `parseIntake` validates models, task, quality and number ranges.
4. The form is filled, guessed values are marked "AI guess", and the user reviews them.
5. `/api/recommend` applies: downgrade, routing, caching, batch, then Meterline's 20%. Each lever works on what is left, so nothing is counted twice.
6. A shared report is recalculated on the server and saved without any email. `/r/:id` returns the page with preview tags, and `/api/og/:id` draws the image.

## Stack

React with Vite (familiar, fast), Express (small API), MongoDB Atlas (flexible documents), Vercel and Render (free deploys from GitHub).

## Bounding LLM cost and latency

- One AI call per intake, a small Flash-Lite model, 20 second timeout.
- 1,000 character input limit and 20kb request limit.
- 100 AI calls per UTC day, counted in the database.
- 30 requests per 15 minutes per IP on intake, reports and leads.
- Billing is off (free tier), so visitors cannot create a charge.
- At the cap or on any failure, the user is told to use the manual form.

## At 10,000 reports a day

Use a paid always-on server with several instances, a shared rate-limit store, an email queue, cached preview images, database indexes and retention rules, a paid AI tier with a spend cap, and monitoring.
