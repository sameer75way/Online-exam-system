import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { requireRole } from "../../middleware/rbac.middleware";
import { Role } from "../../types/role.types";
import { validate } from "../../middleware/validate.middleware";

import {
  createQuestionController,
  getQuestionsController,
  deleteQuestionController,
  updateQuestionController,
} from "./question.controller";

import { createQuestionSchema, updateQuestionSchema } from "./question.validation";

const router = Router();

router.post(
  "/",
  authMiddleware,
  requireRole(Role.ADMIN),
  validate(createQuestionSchema),
  createQuestionController
);

router.get("/exam/:examId", authMiddleware, getQuestionsController);

router.patch(
  "/:questionId",
  authMiddleware,
  requireRole(Role.ADMIN),
  validate(updateQuestionSchema),
  updateQuestionController
);

router.delete("/:id", authMiddleware, requireRole(Role.ADMIN), deleteQuestionController);

export default router;