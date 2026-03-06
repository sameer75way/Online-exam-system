import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { requireRole } from "../../middleware/rbac.middleware";
import { Role } from "../../types/role.types";
import { getAdminAnalyticsController } from "./admin.controller";

const router = Router();

router.get(
  "/analytics",
  authMiddleware,
  requireRole(Role.ADMIN),
  getAdminAnalyticsController
);

export default router;