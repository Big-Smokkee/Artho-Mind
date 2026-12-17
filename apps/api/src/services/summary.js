import User from "../models/User.js";
import Loan from "../models/Loan.js";
import Expense from "../models/Expense.js";
import { makePlan } from "../agents/planner.js";

// MODEL-BASED AGENT: builds the agent's picture (state) of the user's money this month.
export async function getSummary(userId) {
  const user = await User.findById(userId).lean();
  const loans = await Loan.find({ user: userId }).lean();

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const expenses = await Expense.find({ user: userId, date: { $gte: monthStart, $lt: monthEnd } })
    .sort({ date: -1 })
    .lean();

  const spent = { Needs: 0, Wants: 0, Savings: 0 };
  let total = 0;
  let todaySpent = 0;
  for (const e of expenses) {
    spent[e.type] += e.amount;
    total += e.amount;
    if (e.date >= dayStart) todaySpent += e.amount;
  }

  const plan = makePlan(user.income, loans);
  return { user, loans, expenses, spent, total, todaySpent, plan, moneyLeft: user.income - total };
}
