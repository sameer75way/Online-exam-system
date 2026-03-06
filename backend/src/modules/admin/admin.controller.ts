import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";

import { getAdminAnalyticsService } from "./admin.service";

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