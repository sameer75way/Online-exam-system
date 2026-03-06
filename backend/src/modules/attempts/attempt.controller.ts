import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";

import { ApiResponse } from "../../utils/apiResponse";
import { getLeaderboardService } from "../leaderboard/leaderboard.service";
import {
  startAttemptService,
  saveAnswerService,
  submitAttemptService,
  getAttemptService,
  getAttemptByExamService,
  getMyAttemptsService,
} from "./attempt.service";

export const startAttemptController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.authUser!.userId;

    const attempt = await startAttemptService(
      req.body.examId,
      userId
    );

    res.json(
      new ApiResponse("Attempt started", { attempt })
    );
  }
);

export const saveAnswerController = asyncHandler(
  async (req: Request, res: Response) => {
    const { attemptId, questionId, selectedAnswer, markedForReview } =
      req.body;

    const attempt = await saveAnswerService(
      attemptId,
      questionId,
      selectedAnswer,
      markedForReview
    );

    res.json(new ApiResponse("Answer saved", { attempt }));
  }
);

export const submitAttemptController = asyncHandler(
  async (req: Request, res: Response) => {
    const attempt = await submitAttemptService(
      req.body.attemptId
    );

    res.json(
      new ApiResponse("Exam submitted", {
        score: attempt.score,
      })
    );
  }
);
export const leaderboardController = asyncHandler(
  async (req: Request, res: Response) => {
    const leaderboard = await getLeaderboardService(req.params.examId as string);

    res.json(
      new ApiResponse("Leaderboard fetched", {
        leaderboard,
      })
    );
  }
);

export const getAttemptController = asyncHandler(
  async (req: Request, res: Response) => {
    const attempt = await getAttemptService(req.params.id as string);

    res.json(
      new ApiResponse("Attempt fetched", {
        attempt,
      })
    );
  }
);

export const getAttemptByExamController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.authUser!.userId;

    const attempt = await getAttemptByExamService(
      req.params.examId as string,
      userId
    );

    res.json(
      new ApiResponse("Attempt fetched", {
        attempt,
      })
    );
  }
);

export const getMyAttemptsController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.authUser!.userId;
    const attempts = await getMyAttemptsService(userId);
    res.json(new ApiResponse("My attempts fetched", { attempts }));
  }
);