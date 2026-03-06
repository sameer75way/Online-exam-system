import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { ApiError } from "../../utils/apiError";

import {
  getUserResultsService,
  getResultByAttemptService,
} from "./result.service";

export const getMyResultsController = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    const results = await getUserResultsService(req.authUser.userId);

    res.json(new ApiResponse("Results fetched", { results }));
  }
);

export const getResultController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await getResultByAttemptService(req.params.attemptId as string);

    res.json(new ApiResponse("Result fetched", { result }));
  }
);