import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getSummary } from "../services/summary.js";
import { investAdvice } from "../agents/investment.js";
import { INVEST_OPTIONS } from "../agents/constants.js";

const router = Router();

router.get("/options", (req, res) => res.json({ options: INVEST_OPTIONS.map((o) => o.name) }));

router.get("/", requireAuth, async (req, res) => {
  const { user, loans, plan } = await getSummary(req.userId);
  const interests = req.query.interests ? String(req.query.interests).split(",") : [];
  res.json(investAdvice({ risk: user.risk, currentSavings: user.currentSavings, plan, loans, interests }));
});

export default router;
