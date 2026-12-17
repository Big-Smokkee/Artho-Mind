import { Router } from "express";
import User from "../models/User.js";
import Decision from "../models/Decision.js";
import { requireAuth } from "../middleware/auth.js";
import { getSummary } from "../services/summary.js";
import { rankOptions } from "../agents/utility.js";
import { learn } from "../agents/learning.js";

const router = Router();
router.use(requireAuth);

const clean = (o) => ({
  option: String(o.option || "").trim(),
  cost: Number(o.cost),
  need: Number(o.need),
  benefit: Number(o.benefit),
  urgency: Number(o.urgency),
});
const valid = (o) =>
  o.option && o.cost >= 0 && [o.need, o.benefit, o.urgency].every((n) => n >= 1 && n <= 10);

// Rank spending options with the utility agent
router.post("/rank", async (req, res) => {
  const options = (req.body.options || []).map(clean);
  if (!options.length || !options.every(valid)) {
    return res.status(400).json({ error: "Each option needs a name, cost, and need/benefit/urgency from 1 to 10" });
  }
  const { user, moneyLeft } = await getSummary(req.userId);
  res.json({ ranked: rankOptions(options, user.weights, moneyLeft), weights: user.weights, moneyLeft });
});

// The user tells the agent what they really chose -> the learning agent updates the weights
router.post("/feedback", async (req, res) => {
  const { ranked, chosen } = req.body;
  if (!Array.isArray(ranked) || !ranked.length) return res.status(400).json({ error: "ranked list required" });
  const chosenOpt = ranked.find((o) => o.option === chosen);
  if (!chosenOpt) return res.status(400).json({ error: "chosen option not found" });

  const user = await User.findById(req.userId);
  const before = user.weights.toObject();
  const after = learn(before, ranked[0], chosenOpt);
  user.weights = after;
  await user.save();
  await Decision.create({
    user: req.userId, ranked, chosen, agentTop: ranked[0].option,
    weightsBefore: before, weightsAfter: after,
  });
  res.json({ weights: after });
});

export default router;
