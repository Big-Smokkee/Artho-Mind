// GOAL-BASED AGENT: plans savings and loan repayment.
export function makePlan(income, loans) {
  const emi = loans.reduce((s, l) => s + l.emi, 0);
  const heavyLoan = emi > 0.3 * income;
  const save = (heavyLoan ? 0.1 : 0.2) * income;
  const wants = (heavyLoan ? 0.2 : 0.3) * income;
  const needs = income - save - wants; // needs include loan instalments
  return { income, emi, save, wants, needs, living: needs - emi, heavyLoan };
}

// Avalanche strategy: highest interest first, 30% of the savings budget as extra payment.
export function loanPlan(loans, plan) {
  const sorted = [...loans].sort((a, b) => b.rate - a.rate);
  const extra = sorted.length ? plan.save * 0.3 : 0;
  return sorted.map((l, i) => {
    const add = i === 0 ? extra : 0;
    const total = l.emi + add;
    return {
      name: l.name,
      rate: l.rate,
      remaining: l.remaining,
      emi: l.emi,
      extra: Math.round(add),
      monthsNormal: l.emi > 0 ? Math.ceil(l.remaining / l.emi) : null,
      monthsWithExtra: total > 0 ? Math.ceil(l.remaining / total) : null,
    };
  });
}
