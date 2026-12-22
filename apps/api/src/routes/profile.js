import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.put("/", requireAuth, async (req, res) => {
  const { income, currentSavings, risk } = req.body;
  const update = {};
  if (Number.isFinite(income) && income >= 0) update.income = income;
  if (Number.isFinite(currentSavings) && currentSavings >= 0) update.currentSavings = currentSavings;
  if (["Low", "Medium", "High"].includes(risk)) update.risk = risk;
  const u = await User.findByIdAndUpdate(req.userId, update, { new: true });
  // Never send passwordHash back to the browser
  res.json({
    user: { id: u._id, name: u.name, email: u.email, income: u.income, currentSavings: u.currentSavings, risk: u.risk, weights: u.weights },
  });
});

export default router;
