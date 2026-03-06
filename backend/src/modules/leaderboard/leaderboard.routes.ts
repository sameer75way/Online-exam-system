import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";

import { examIdParamSchema } from "./leaderboard.validation";
import { getLeaderboardController } from "./leaderboard.controller";

const router = Router();

router.get(
  "/:examId",
  authMiddleware,
  validate(examIdParamSchema, "params"),
  getLeaderboardController
);

export default router;