import mongoose from "mongoose";

const decisionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    ranked: { type: [mongoose.Schema.Types.Mixed], default: [] },
    chosen: { type: String, required: true },
    agentTop: { type: String },
    weightsBefore: { type: mongoose.Schema.Types.Mixed },
    weightsAfter: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model("Decision", decisionSchema);
