import { Router } from "express";

import { validate } from "../../middleware/validate.middleware";
import { authLimiter } from "../../middleware/rateLimit.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";

import {
  registerController,
  loginController,
  logoutController,
  meController,
  forgotPasswordController,
  resetPasswordController,
  refreshController,
} from "./auth.controller";

import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./auth.validation";

const router = Router();

router.post("/register", validate(registerSchema), registerController);

router.post("/login", authLimiter, validate(loginSchema), loginController);

router.post("/logout", logoutController);

router.get("/me", authMiddleware, meController);

router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPasswordController
);

router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  resetPasswordController
);

router.post("/refresh", refreshController);

export default router;