import express from "express";
import StudyPlan from "../models/StudyPlan.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.use(auth);

router.get("/", async (req, res) => {
  try {
    const plans = await StudyPlan.find({ user: req.userId }).sort({ studyDate: 1, createdAt: -1 });
    res.json(plans);
  } catch (error) { res.status(500).json({ message: "Could not load plans.", error: error.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { subject, topic, studyDate, duration, notes } = req.body;
    if (!subject || !topic || !studyDate || !duration) return res.status(400).json({ message: "Fill in all required fields." });
    const plan = await StudyPlan.create({ user: req.userId, subject, topic, studyDate, duration, notes });
    res.status(201).json(plan);
  } catch (error) { res.status(500).json({ message: "Could not save plan.", error: error.message }); }
});

router.patch("/:id", async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({ _id: req.params.id, user: req.userId });
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    if (req.body.status) plan.status = req.body.status;
    await plan.save();
    res.json(plan);
  } catch (error) { res.status(500).json({ message: "Could not update plan.", error: error.message }); }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await StudyPlan.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!deleted) return res.status(404).json({ message: "Plan not found." });
    res.json({ message: "Study plan deleted." });
  } catch (error) { res.status(500).json({ message: "Could not delete plan.", error: error.message }); }
});
export default router;
