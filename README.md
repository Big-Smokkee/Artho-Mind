# ArthoMind

An adaptive multi-agent personal finance assistant for students.

| Agent type | Where | What it does |
|---|---|---|
| Model-based | `apps/api/src/services/summary.js` | Remembers income, loans, expenses |
| Simple reflex | `apps/api/src/agents/reflex.js` | Budget and daily-limit warnings |
| Goal-based | `apps/api/src/agents/planner.js` | Savings plan and loan repayment plan |
| Utility-based (main) | `apps/api/src/agents/utility.js` | Scores and ranks spending options |
| Learning | `apps/api/src/agents/learning.js` | Adapts utility weights from user choices |

## Structure

```
apps/api   Express + MongoDB (REST API and all agents)
apps/web   React (Vite)
```

## Run the API

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. `cp apps/api/.env.example apps/api/.env` and fill in `MONGO_URI` and `JWT_SECRET`.
3. From the repo root: `npm install`, then `npm run dev:api`.
4. Check http://localhost:5000/api/health

## Test the agents

`npm test`

## API

| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Sign up / log in (returns JWT) |
| GET | /api/auth/me | Current user |
| PUT | /api/profile | Income, savings, risk level |
| GET/POST/DELETE | /api/expenses | Expense tracking |
| GET/POST/DELETE | /api/loans | Loans |
| GET | /api/dashboard | Summary, alerts, loan plan, pattern |
| POST | /api/advisor/rank | Utility agent ranks options |
| POST | /api/advisor/feedback | Learning agent updates weights |
| GET | /api/invest | Rule-based investment guidance |

Investment output is educational, not financial advice.
