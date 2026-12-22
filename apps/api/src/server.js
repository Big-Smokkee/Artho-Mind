import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import expenseRoutes from "./routes/expenses.js";
import loanRoutes from "./routes/loans.js";
import dashboardRoutes from "./routes/dashboard.js";
import advisorRoutes from "./routes/advisor.js";
import investRoutes from "./routes/invest.js";
import coachRoutes from "./routes/coach.js";
import riskRoutes from "./routes/risk.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/advisor", advisorRoutes);
app.use("/api/invest", investRoutes);
app.use("/api/risk", riskRoutes);
app.use("/api/coach", coachRoutes);

// Express 4 does not catch async errors by itself, so unexpected ones end up here
process.on("unhandledRejection", (err) => console.error("Unhandled:", err));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;
await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB connected");
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
