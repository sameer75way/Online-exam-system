import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { requireRole } from "../../middleware/rbac.middleware";
import { Role } from "../../types/role.types";
import { getAdminAnalyticsController, getExamAttemptsAdminController } from "./admin.controller";

const router = Router();


router.get(
  "/analytics",
  authMiddleware,
  requireRole(Role.ADMIN),
  getAdminAnalyticsController
);

router.get(
  "/exams/:examId/attempts",
  authMiddleware,
  requireRole(Role.ADMIN),
  getExamAttemptsAdminController
);

export default router;