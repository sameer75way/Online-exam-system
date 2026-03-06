import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";

import { getLeaderboardService } from "./leaderboard.service";

export const getLeaderboardController = asyncHandler(
  async (req: Request, res: Response) => {
    const leaderboard = await getLeaderboardService(req.params.examId as string);

    res.json(new ApiResponse("Leaderboard fetched", { leaderboard }));
  }
);