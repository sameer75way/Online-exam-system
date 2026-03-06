import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { ApiError } from "../../utils/apiError";

import { logViolationService, saveSnapshotService } from "./proctor.service";

export const logViolationController = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    const { attemptId, type, snapshotUrl } = req.body;

    const result = await logViolationService(
      req.authUser.userId,
      attemptId,
      type,
      snapshotUrl
    );

    res.json(
      new ApiResponse("Violation logged", {
        violations: result.violations,
        terminateExam: result.terminateExam,
      })
    );
  }
);

export const saveSnapshotController = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    const { attemptId, snapshotUrl } = req.body;

    if (!snapshotUrl) {
      throw new ApiError(400, "snapshotUrl is required");
    }

    const result = await saveSnapshotService(
      req.authUser.userId,
      attemptId,
      snapshotUrl
    );

    res.json(new ApiResponse("Snapshot saved", result));
  }
);