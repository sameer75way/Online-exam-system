import { Router } from "express";

import { authMiddleware } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";

import {
  getMyResultsController,
  getResultController,
} from "./result.controller";

import { attemptIdParamSchema } from "./result.validation";

const router = Router();


router.get(
  "/me",
  authMiddleware,
  getMyResultsController
);


router.get(
  "/:attemptId",
  authMiddleware,
  validate(attemptIdParamSchema, "params"),
  getResultController
);

export default router;