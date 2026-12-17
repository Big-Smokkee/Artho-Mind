import { Router } from "express";
import Expense from "../models/Expense.js";
import { requireAuth } from "../middleware/auth.js";
import { getSummary } from "../services/summary.js";
import { loanPlan } from "../agents/planner.js";
import { reflexRules } from "../agents/reflex.js";

const router = Router();
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

router.get("/", requireAuth, async (req, res) => {
  const s = await getSummary(req.userId);
  const alerts = reflexRules({ income: s.user.income, plan: s.plan, spent: s.spent, todaySpent: s.todaySpent });

  // Pattern insight (simple learning from history): which weekday has the highest spending
  let pattern = null;
  const all = await Expense.find({ user: req.userId }).select("date amount").lean();
  if (all.length >= 7) {
    const byDay = Array(7).fill(0);
    for (const e of all) byDay[new Date(e.date).getDay()] += e.amount;
    pattern = `You spend the most on ${DAYS[byDay.indexOf(Math.max(...byDay))]}s.`;
  }

  res.json({
    income: s.user.income,
    total: s.total,
    moneyLeft: s.moneyLeft,
    spent: s.spent,
    plan: s.plan,
    alerts,
    loanPlan: loanPlan(s.loans, s.plan),
    pattern,
    expenses: s.expenses,
  });
});

export default router;
