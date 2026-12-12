import mongoose from "mongoose";
const planSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subject: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  studyDate: { type: String, required: true },
  duration: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ["Pending", "Completed"], default: "Pending" },
  notes: { type: String, default: "" }
}, { timestamps: true });
export default mongoose.model("StudyPlan", planSchema);
