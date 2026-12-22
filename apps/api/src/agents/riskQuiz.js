// RISK QUIZ: turns 5 answers into a risk level (Low / Medium / High).
export const QUESTIONS = [
  {
    id: "drop",
    text: "You invest 10,000 and a month later it is worth 8,000. What do you do?",
    options: [
      { label: "Sell everything to stop the loss", points: 1 },
      { label: "Wait and do nothing", points: 2 },
      { label: "Invest more while the price is low", points: 3 },
    ],
  },
  {
    id: "horizon",
    text: "When will you need this money?",
    options: [
      { label: "Within 1 year", points: 1 },
      { label: "In 1 to 3 years", points: 2 },
      { label: "After more than 3 years", points: 3 },
    ],
  },
  {
    id: "loans",
    text: "Do you have loans to pay?",
    options: [
      { label: "Yes, a large one", points: 1 },
      { label: "Yes, a small one", points: 2 },
      { label: "No loans", points: 3 },
    ],
  },
  {
    id: "experience",
    text: "How much investing experience do you have?",
    options: [
      { label: "None", points: 1 },
      { label: "A little", points: 2 },
      { label: "Good experience", points: 3 },
    ],
  },
  {
    id: "goal",
    text: "What matters most to you?",
    options: [
      { label: "Keeping my money safe", points: 1 },
      { label: "Balance: some safety and some growth", points: 2 },
      { label: "Maximum growth, even with risk", points: 3 },
    ],
  },
];

// Send questions to the browser without the points
export const publicQuestions = () =>
  QUESTIONS.map((q) => ({ id: q.id, text: q.text, options: q.options.map((o) => o.label) }));

// answers = array of chosen option indexes, one per question. Returns null if invalid.
export function scoreQuiz(answers, { riskyLoan = false } = {}) {
  if (!Array.isArray(answers) || answers.length !== QUESTIONS.length) return null;
  let score = 0;
  for (let i = 0; i < QUESTIONS.length; i++) {
    const a = answers[i];
    if (!Number.isInteger(a) || !QUESTIONS[i].options[a]) return null;
    score += QUESTIONS[i].options[a].points;
  }
  let level = score <= 8 ? "Low" : score <= 11 ? "Medium" : "High";
  let note = "";
  // Safety rule: a heavy or high-interest loan caps the level at Medium
  if (riskyLoan && level === "High") {
    level = "Medium";
    note = "Your answers suggest High, but because you have a heavy or high-interest loan the agent set it to Medium for safety.";
  }
  return { score, max: QUESTIONS.length * 3, level, note };
}
