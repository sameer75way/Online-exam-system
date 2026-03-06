import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";

import { logViolationController } from "./proctor.controller";
import { logViolationSchema } from "./proctor.validation";

const router = Router();

router.post(
  "/violation",
  authMiddleware,
  validate(logViolationSchema),
  logViolationController
);

export default router;