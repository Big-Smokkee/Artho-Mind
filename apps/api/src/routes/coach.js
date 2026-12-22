import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getSummary } from "../services/summary.js";

const router = Router();
const URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

router.post("/", requireAuth, async (req, res) => {
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "Add GEMINI_API_KEY to apps/api/.env and restart the server" });
  try {
    const s = await getSummary(req.userId);
    const byCategory = {};
    for (const e of s.expenses) byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    // Only numbers and categories are sent: no name, email or notes
    const data = {
      currency: "BDT", income: s.user.income, currentSavings: s.user.currentSavings, risk: s.user.risk,
      spentThisMonth: byCategory, moneyLeft: s.moneyLeft, monthlyPlan: s.plan,
      loans: s.loans.map((l) => ({ remaining: l.remaining, instalment: l.emi, interest: l.rate })),
    };
    const history = (Array.isArray(req.body.history) ? req.body.history : [])
      .filter((m) => ["user", "assistant"].includes(m.role))
      .slice(-12)
      .map((m) => ({ role: m.role, content: String(m.content).slice(0, 1000) }));
    const system = `You are ArthoMind, a finance coach for a student in Bangladesh. Reply in ${req.body.lang === "bn" ? "simple Bangla" : "simple English"}.
Use the user's data below. Ask ONE short question at a time, and choose it based on the data and their earlier answers.
After 3 to 4 answers, give a short personal plan: spending, saving, loans, and where to invest and why. Explain any finance term.
Do not promise returns or invent current interest rates. Say this is educational, not professional advice.
DATA: ${JSON.stringify(data)}`;
    const models = [process.env.GEMINI_MODEL || "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash"];
    let r;
    for (const model of models) {
      r = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GEMINI_API_KEY}` },
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: system }, { role: "user", content: "Start." }, ...history],
        }),
      });
      if (![429, 503].includes(r.status)) break;
      console.warn(model, "busy:", r.status);
      await new Promise((done) => setTimeout(done, 2000));
    }
    if (!r.ok) {
      console.error("Gemini error", r.status, await r.text());
      return res.status(502).json({ error: `AI service error (${r.status}). Check the key and model name.` });
    }
    const reply = (await r.json()).choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "The AI sent an empty reply. Try again." });
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not reach the AI service" });
  }
});

export default router;
