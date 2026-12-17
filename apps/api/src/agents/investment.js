import { INVEST_OPTIONS, RISK_LEVEL } from "./constants.js";

// Rule-based investment guidance (educational, not financial advice).
export function investAdvice({ risk, currentSavings, plan, loans, interests }) {
  const steps = [];
  if (loans.some((l) => l.rate >= 12)) {
    steps.push({ level: "warning", message: "You have a loan with 12%+ interest. Paying it off is usually a better 'investment' than anything below." });
  }
  const target = plan.needs * 3;
  if (plan.income > 0 && currentSavings < target) {
    steps.push({ level: "warning", message: `Build an emergency fund of about ${Math.round(target)} (3 months of needs). You have ${Math.round(currentSavings)}.` });
  } else {
    steps.push({ level: "success", message: "Your emergency fund looks fine." });
  }
  const maxRisk = RISK_LEVEL[risk] || 1;
  const pool = interests?.length ? INVEST_OPTIONS.filter((o) => interests.includes(o.name)) : INVEST_OPTIONS;
  const options = [...pool].sort((a, b) => a.risk - b.risk).map((o) => ({ ...o, fits: o.risk <= maxRisk }));
  return {
    steps,
    options,
    disclaimer: "Educational suggestions only, not professional financial advice. Always check current rates and rules.",
  };
}
