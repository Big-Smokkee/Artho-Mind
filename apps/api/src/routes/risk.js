import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
import { getSummary } from "../services/summary.js";
import { publicQuestions, scoreQuiz } from "../agents/riskQuiz.js";

const router = Router();
router.use(requireAuth);

router.get("/questions", (req, res) => res.json({ questions: publicQuestions() }));

router.post("/submit", async (req, res) => {
  const { loans, plan } = await getSummary(req.userId);
  const riskyLoan = plan.heavyLoan || loans.some((l) => l.rate >= 12);
  const result = scoreQuiz(req.body.answers, { riskyLoan });
  if (!result) return res.status(400).json({ error: "Please answer every question" });

  const u = await User.findByIdAndUpdate(req.userId, { risk: result.level }, { new: true });
  res.json({
    ...result,
    user: { id: u._id, name: u.name, email: u.email, income: u.income, currentSavings: u.currentSavings, risk: u.risk, weights: u.weights },
  });
});

export default router;
