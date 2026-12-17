import { Router } from "express";
import Expense from "../models/Expense.js";
import { CATEGORIES } from "../agents/constants.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 }).limit(200);
  res.json({ expenses });
});

router.post("/", async (req, res) => {
  const { date, amount, category, note } = req.body;
  if (!(amount > 0) || !CATEGORIES[category]) {
    return res.status(400).json({ error: "A positive amount and a valid category are required" });
  }
  const expense = await Expense.create({
    user: req.userId,
    date: date ? new Date(date) : new Date(),
    amount,
    category,
    type: CATEGORIES[category],
    note: note || "",
  });
  res.status(201).json({ expense });
});

router.delete("/:id", async (req, res) => {
  await Expense.deleteOne({ _id: req.params.id, user: req.userId });
  res.json({ ok: true });
});

router.get("/categories", (req, res) => res.json({ categories: CATEGORIES }));

export default router;
