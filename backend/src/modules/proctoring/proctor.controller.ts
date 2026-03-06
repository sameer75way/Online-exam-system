import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { ApiError } from "../../utils/apiError";

import { logViolationService } from "./proctor.service";

export const logViolationController = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    const { attemptId, type } = req.body;

    const result = await logViolationService(
      req.authUser.userId,
      attemptId,
      type
    );

    res.json(
      new ApiResponse("Violation logged", {
        violations: result.violations,
        terminateExam: result.terminateExam,
      })
    );
  }
);