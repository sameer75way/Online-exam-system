import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";

import { getAdminAnalyticsService, getExamAttemptsAdminService } from "./admin.service";

export const getAdminAnalyticsController = asyncHandler(

  async (_req: Request, res: Response) => {
    const analytics = await getAdminAnalyticsService();

    res.json(
      new ApiResponse("Admin analytics fetched", {
        analytics,
      })
    );
  }
);

export const getExamAttemptsAdminController = asyncHandler(
  async (req: Request, res: Response) => {
    const { examId } = req.params;
    const attempts = await getExamAttemptsAdminService(examId as string);

    res.json(
      new ApiResponse("Exam attempts fetched", {
        attempts,
      })
    );
  }
);