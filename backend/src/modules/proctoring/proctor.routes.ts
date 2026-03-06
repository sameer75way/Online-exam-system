import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";

import { logViolationController, saveSnapshotController } from "./proctor.controller";
import { logViolationSchema, saveSnapshotSchema } from "./proctor.validation";

const router = Router();

router.post(
  "/violation",
  authMiddleware,
  validate(logViolationSchema),
  logViolationController
);

router.post(
  "/snapshot",
  authMiddleware,
  validate(saveSnapshotSchema),
  saveSnapshotController
);

export default router;