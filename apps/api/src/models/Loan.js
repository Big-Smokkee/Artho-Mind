import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    remaining: { type: Number, required: true, min: 0 },
    emi: { type: Number, required: true, min: 0 },
    rate: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Loan", loanSchema);
