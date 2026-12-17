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
  const user = await User.findByIdAndUpdate(req.userId, update, { new: true });
  res.json({ user });
});

export default router;
