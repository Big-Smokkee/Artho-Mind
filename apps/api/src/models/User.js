import mongoose from "mongoose";
import { DEFAULT_WEIGHTS } from "../agents/constants.js";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    income: { type: Number, default: 0 },
    currentSavings: { type: Number, default: 0 },
    risk: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    weights: {
      need: { type: Number, default: DEFAULT_WEIGHTS.need },
      benefit: { type: Number, default: DEFAULT_WEIGHTS.benefit },
      urgency: { type: Number, default: DEFAULT_WEIGHTS.urgency },
      pressure: { type: Number, default: DEFAULT_WEIGHTS.pressure },
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
