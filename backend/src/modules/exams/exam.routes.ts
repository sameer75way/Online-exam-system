import { Router } from "express";
import { validate } from "../../middleware/validate.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";
import { requireRole } from "../../middleware/rbac.middleware";
import { Role } from "../../types/role.types";

import {
  createExamController,
  getExamsController,
  getExamByIdController,
  updateExamController,
  deleteExamController,
} from "./exam.controller";

import { createExamSchema, updateExamSchema } from "./exam.validation";

const router = Router();

router.post(
  "/",
  authMiddleware,
  requireRole(Role.ADMIN),
  validate(createExamSchema),
  createExamController
);

router.get("/", authMiddleware, getExamsController);

router.get("/:id", authMiddleware, getExamByIdController);

router.patch(
  "/:id",
  authMiddleware,
  requireRole(Role.ADMIN),
  validate(updateExamSchema),
  updateExamController
);

router.delete("/:id", authMiddleware, requireRole(Role.ADMIN), deleteExamController);

export default router;