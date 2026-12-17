// SIMPLE REFLEX AGENT: IF condition THEN alert. No memory, just rules.
export function reflexRules({ income, plan, spent, todaySpent }) {
  if (income <= 0) {
    return [{ level: "info", message: "Set your income in the Profile page to activate the agent." }];
  }
  const alerts = [];
  for (const [kind, key] of [["Needs", "needs"], ["Wants", "wants"]]) {
    const ratio = plan[key] > 0 ? spent[kind] / plan[key] : 0;
    if (ratio >= 1) {
      alerts.push({ level: "error", message: `${kind} budget is finished (${Math.round(spent[kind])} of ${Math.round(plan[key])}).` });
    } else if (ratio >= 0.8) {
      alerts.push({ level: "warning", message: `${kind} budget is ${Math.round(ratio * 100)}% used. Slow down.` });
    }
  }
  const dailyLimit = (income / 30) * 1.5;
  if (todaySpent > dailyLimit) {
    alerts.push({ level: "warning", message: `Today you spent ${Math.round(todaySpent)}, above the daily limit of ${Math.round(dailyLimit)}.` });
  }
  if (plan.emi > 0.4 * income) {
    alerts.push({ level: "error", message: "Loan instalments are more than 40% of your income. This is risky." });
  }
  if (!alerts.length) alerts.push({ level: "success", message: "All good. Your spending is under control." });
  return alerts;
}
