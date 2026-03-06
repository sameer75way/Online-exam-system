import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes";
import examRoutes from "../modules/exams/exam.routes";
import questionRoutes from "../modules/questions/question.routes";
import attemptRoutes from "../modules/attempts/attempt.routes";
import proctorRoutes from "../modules/proctoring/proctor.routes";
import resultRoutes from "../modules/result/result.routes";
import leaderboardRoutes from "../modules/leaderboard/leaderboard.routes";
import adminRoutes from "../modules/admin/admin.routes";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "API running" });
});

router.use("/auth", authRoutes);
router.use("/exams", examRoutes);
router.use("/questions", questionRoutes);
router.use("/attempt", attemptRoutes);
router.use("/proctor", proctorRoutes);
router.use("/results", resultRoutes);
router.use("/leaderboard", leaderboardRoutes);
router.use("/admin", adminRoutes);

export default router;