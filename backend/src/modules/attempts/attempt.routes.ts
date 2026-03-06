import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import {
  startAttemptController,
  saveAnswerController,
  submitAttemptController,
  leaderboardController,
  getAttemptController,
  getAttemptByExamController,
  getMyAttemptsController,
} from "./attempt.controller";

const router = Router();

router.post(
  "/start",
  authMiddleware,
  startAttemptController
);

router.post(
  "/answer",
  authMiddleware,
  saveAnswerController
);

router.post(
  "/submit",
  authMiddleware,
  submitAttemptController
);

router.get(
  "/leaderboard/:examId",
  authMiddleware,
  leaderboardController
);

router.get(
  "/my",
  authMiddleware,
  getMyAttemptsController
);

router.get(
  "/:id",
  authMiddleware,
  getAttemptController
);

router.get(
  "/exam/:examId",
  authMiddleware,
  getAttemptByExamController
);
export default router;