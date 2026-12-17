import { Router } from "express";
import Loan from "../models/Loan.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  res.json({ loans: await Loan.find({ user: req.userId }) });
});

router.post("/", async (req, res) => {
  const { name, remaining, emi, rate } = req.body;
  if (!name || !(remaining > 0) || !(emi >= 0)) {
    return res.status(400).json({ error: "Name, remaining amount and instalment are required" });
  }
  const loan = await Loan.create({ user: req.userId, name, remaining, emi, rate: rate || 0 });
  res.status(201).json({ loan });
});

router.delete("/:id", async (req, res) => {
  await Loan.deleteOne({ _id: req.params.id, user: req.userId });
  res.json({ ok: true });
});

export default router;
