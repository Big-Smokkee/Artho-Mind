export const CATEGORIES = {
  Food: "Needs",
  Transport: "Needs",
  Education: "Needs",
  Bills: "Needs",
  Health: "Needs",
  "Loan payment": "Needs",
  Entertainment: "Wants",
  Shopping: "Wants",
  "Snacks / Outing": "Wants",
  Other: "Wants",
  Savings: "Savings",
};

export const DEFAULT_WEIGHTS = { need: 0.4, benefit: 0.3, urgency: 0.2, pressure: 0.1 };

export const RISK_LEVEL = { Low: 1, Medium: 2, High: 3 };

export const INVEST_OPTIONS = [
  { name: "Bank DPS / savings account", risk: 1, note: "Safe. Small regular deposits, a good first step for a student." },
  { name: "Fixed deposit (FDR)", risk: 1, note: "Safe. Lock a lump sum for a fixed time at a fixed rate." },
  { name: "Govt savings certificates", risk: 1, note: "Low risk, government backed. Check current rules and rates." },
  { name: "Mutual fund", risk: 2, note: "Medium risk. Spreads your money over many companies." },
  { name: "Gold", risk: 2, note: "Medium risk. Price moves up and down, keep it long term." },
  { name: "Learn a skill / freelancing", risk: 2, note: "For a student this is often the best investment: it raises future income." },
  { name: "Stock market (DSE)", risk: 3, note: "High risk. Only use money you can afford to lose, start very small." },
];
