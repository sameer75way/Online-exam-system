import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";
import {
  startAttemptSchema,
  saveAnswerSchema,
  submitAttemptSchema
} from "./attempt.validation";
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
  validate(startAttemptSchema),
  startAttemptController
);

router.post(
  "/answer",
  authMiddleware,
  validate(saveAnswerSchema),
  saveAnswerController
);

router.post(
  "/submit",
  authMiddleware,
  validate(submitAttemptSchema),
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