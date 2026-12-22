import test from "node:test";
import assert from "node:assert/strict";
import { makePlan, loanPlan } from "../src/agents/planner.js";
import { reflexRules } from "../src/agents/reflex.js";
import { rankOptions } from "../src/agents/utility.js";
import { learn } from "../src/agents/learning.js";
import { investAdvice } from "../src/agents/investment.js";
import { DEFAULT_WEIGHTS } from "../src/agents/constants.js";
import { scoreQuiz, QUESTIONS } from "../src/agents/riskQuiz.js";

test("plan follows 50-30-20 without loans", () => {
  const p = makePlan(10000, []);
  assert.equal(p.save, 2000);
  assert.equal(p.wants, 3000);
  assert.equal(p.needs, 5000);
});

test("heavy loan lowers wants and savings", () => {
  const p = makePlan(10000, [{ emi: 4000 }]);
  assert.equal(p.heavyLoan, true);
  assert.equal(p.save, 1000);
  assert.equal(p.wants, 2000);
});

test("loan plan pays highest interest first and saves months", () => {
  const loans = [
    { name: "A", remaining: 6000, emi: 1000, rate: 5 },
    { name: "B", remaining: 6000, emi: 1000, rate: 15 },
  ];
  const rows = loanPlan(loans, makePlan(10000, loans));
  assert.equal(rows[0].name, "B");
  assert.ok(rows[0].monthsWithExtra < rows[0].monthsNormal);
});

test("reflex warns at 80% and errors at 100%", () => {
  const plan = makePlan(10000, []);
  const warn = reflexRules({ income: 10000, plan, spent: { Needs: 0, Wants: 2500, Savings: 0 }, todaySpent: 0 });
  assert.equal(warn[0].level, "warning");
  const err = reflexRules({ income: 10000, plan, spent: { Needs: 0, Wants: 3200, Savings: 0 }, todaySpent: 0 });
  assert.equal(err[0].level, "error");
});

test("utility ranks the more useful and cheaper option first", () => {
  const ranked = rankOptions(
    [
      { option: "Fast food", cost: 800, need: 2, benefit: 2, urgency: 1 },
      { option: "Book", cost: 500, need: 8, benefit: 9, urgency: 7 },
    ],
    DEFAULT_WEIGHTS,
    5000
  );
  assert.equal(ranked[0].option, "Book");
});

test("learning moves weights toward the user's choice and keeps sum at 1", () => {
  const ranked = rankOptions(
    [
      { option: "A", cost: 100, need: 9, benefit: 2, urgency: 2 },
      { option: "B", cost: 100, need: 2, benefit: 10, urgency: 9 },
    ],
    DEFAULT_WEIGHTS,
    5000
  );
  const top = ranked[0]; // B wins (high benefit and urgency)
  assert.equal(top.option, "B");
  const chosen = ranked.find((o) => o.option === "A"); // but the user prefers the high-need option A
  const w = learn(DEFAULT_WEIGHTS, top, chosen);
  assert.ok(w.need > DEFAULT_WEIGHTS.need);
  assert.ok(w.benefit < DEFAULT_WEIGHTS.benefit);
  const sum = Object.values(w).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 0.01);
});

test("investment advice flags options above the user's risk level", () => {
  const plan = makePlan(10000, []);
  const r = investAdvice({ risk: "Low", currentSavings: 0, plan, loans: [], interests: [] });
  assert.equal(r.options.find((o) => o.name.includes("DSE")).fits, false);
  assert.equal(r.steps[0].level, "warning");
});

test("risk quiz: cautious answers give Low, bold answers give High", () => {
  assert.equal(scoreQuiz([0, 0, 0, 0, 0]).level, "Low");
  assert.equal(scoreQuiz([1, 1, 1, 1, 1]).level, "Medium");
  assert.equal(scoreQuiz([2, 2, 2, 2, 2]).level, "High");
});

test("risk quiz: a risky loan caps High at Medium", () => {
  const r = scoreQuiz([2, 2, 2, 2, 2], { riskyLoan: true });
  assert.equal(r.level, "Medium");
  assert.ok(r.note.length > 0);
});

test("risk quiz: invalid answers are rejected", () => {
  assert.equal(scoreQuiz([0, 0, 0]), null);
  assert.equal(scoreQuiz([0, 0, 0, 0, 9]), null);
  assert.equal(scoreQuiz(["1", 0, 0, 0, 0]), null);
  assert.equal(QUESTIONS.length, 5);
});
