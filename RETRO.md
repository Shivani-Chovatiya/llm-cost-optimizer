# Retro

## 1. The hardest bug

My server connected to nothing: it failed with `querySrv ECONNREFUSED` for my MongoDB Atlas address. At first I thought my code or password was wrong, because the API had started earlier and the terminal showed "API on http://localhost:5000". Looking closer, that earlier run had loaded zero variables from `.env`, so it was not using Atlas at all. Once the file loaded, the real problem appeared. The words `querySrv` showed that the failure was in the DNS lookup of the cluster address, before any login was tried. So changing the password would not have helped. I set Node's DNS servers to 8.8.8.8 and 1.1.1.1 at the top of the server, then moved that code into `db.js` with the connection. After restarting, the database connected. What I learned is to read the exact error name and ask which step failed: finding the server, reaching it, or logging in. I also learned to check how many variables `.env` actually loaded before trusting a successful start.

## 2. A decision I reversed

I first planned a `shared/` folder so that the client and server could both use the cost engine. It meant the browser could update results without a request, while the server could recalculate saved reports. When I thought about deploying the two parts separately on Vercel and Render, it confused me: I did not understand how both would read one folder, and it needed special root-directory settings. I decided I wanted only two folders, `client` and `server`. I moved the cost engine into the server and made the client call an API for results. This changed my mind about what matters in a short project: a structure I can explain is better than one that is slightly more efficient. It also means prices exist in one place and saved reports are always calculated by trusted code. The trade-off is that the results depend on the server, and the free Render instance can be slow to wake up. With more time I would look at caching the price list or keeping the server warm.

## 3. How my intake prompt evolved

My first prompt asked for JSON workload lines with fixed model, task and quality values and a list of guessed fields. I tested it with: "Support bot on GPT-4, 40k chats a month, long system prompt". The JSON was valid, but the guesses were poor. It chose "must stay frontier" although I never said that, and it guessed that only 20% of 2,000 input tokens were repeated. That is 400 tokens, below the caching minimum, and frontier quality blocked a downgrade and routing, so the app showed $0 savings. Validation could not catch this, because every value was allowed. I added rules: if quality is not stated, use "good" and mark it as inferred; if a long system prompt is mentioned without sizes, use 3,000 input tokens and a repeated share of 0.6; and if a vague model name is mapped, mark the model as inferred. The lesson is that a schema checks shape, not judgment, so the user must still review the guessed values before calculating.

## 4. How I used AI tools

I used Claude heavily: for most of the code, the deployment steps, fixing errors and drafting these documents. I ran the code, checked results in the app and compared many prices with official pages. I did not treat AI prices as reliable, because they change often, and customer conversations cannot come from AI. Claude was wrong more than once. It first put a 1,024 token caching minimum for the Anthropic models as a placeholder; the documentation figure it then looked up was 512, and I updated the prices file. It also gave a React function named `use`, which lint rejected because React treats that name as its own hook, so it was renamed to `applyLine`. The type-check found a duplicate `optimised` key in the recommendation result. These showed me that tests, lint, type-check and official sources are needed even when code looks correct. Before the interview I want to be able to explain every file in my own words.

## 5. Self-rating

- Discipline: 4/10. My work was concentrated on a few days instead of spread across the week.
- Code quality: 5/10. The server is separated clearly and tested, but it is plain JavaScript and the client has no tests.
- Design sense: 6/10. The layout is clean and works on phones, but it is simple.
- Problem-solving: 6/10. I worked through database, deployment and lint errors, with a lot of AI help.
- Product thinking: 4/10. The tool states its assumptions, but I have not validated it with real users.
