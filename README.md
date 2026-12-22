# ArthoMind

An adaptive multi-agent personal finance assistant for students.

## Problem
Students forget where their money went, overspend on things they do not need, and do not know what to spend, save or invest on.

## Features
Expense tracking, budget alerts, savings and loan plan, spending advisor, risk quiz, investment guidance, AI coach, Bangla/English navigation.

## How it works
`React (apps/web)` → `Express API (apps/api)` → `MongoDB Atlas`. The AI Coach also calls Google Gemini.

1. The user sets income, savings and loans, and logs expenses.
2. The API builds this month's picture of the user's money.
3. Each agent reads that picture and answers one kind of question.

## The agents

| Type | File (apps/api/src) | Input | How it decides | Output |
|---|---|---|---|---|
| Model-based | services/summary.js | income, loans, expenses | keeps the current state: spent by type, money left | state used by other agents |
| Simple reflex | agents/reflex.js | current state | if-then rules: budget 80% / 100% used, high daily spend, instalments over 40% of income | alerts |
| Goal-based | agents/planner.js | income, loans | 50/30/20 split (70/20/10 with a heavy loan); highest-interest loan first | monthly plan, repayment plan |
| Utility-based | agents/utility.js | options with cost, need, benefit, urgency | score = need×w1 + benefit×w2 + urgency×w3 − budget pressure×w4 | ranked options |
| Learning | agents/learning.js | the option the user really chose | shifts the weights toward that choice (rate 0.1) | personal weights |

Supporting modules: `riskQuiz.js` (5 answers → Low/Medium/High), `investment.js` (rule-based guidance), `routes/coach.js` (LLM interview using the user's numbers).

### Example
A student rates "Book" (need 8, benefit 9, urgency 7) and "Fast food" (2, 2, 1). The utility agent ranks the book first. If the student often picks differently and presses **Teach**, the weights change and later rankings follow.

## Run locally
1. `cp apps/api/.env.example apps/api/.env` and fill `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`.
2. `npm install`
3. `npm run dev:api` and, in a second terminal, `npm run dev:web`
4. Open http://localhost:5173
5. Agent tests: `npm test`

## Deployment
API on Render (root directory `apps/api`), web on Vercel (root directory `apps/web`), database on MongoDB Atlas. Put the Render URL in `apps/web/vercel.json`.

## Limitations
Educational tool, not financial advice. Investment options are a fixed list. Only navigation and AI replies are available in Bangla. AI Coach sends financial figures to Google Gemini.
