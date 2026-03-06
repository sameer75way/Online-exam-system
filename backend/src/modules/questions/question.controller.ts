import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { ApiError } from "../../utils/apiError";

import {
  createQuestionService,
  getQuestionsByExamService,
  deleteQuestionService,
  updateQuestionService,
} from "./question.service";

export const createQuestionController = asyncHandler(
  async (req: Request, res: Response) => {
    const question = await createQuestionService(req.body);

    res
      .status(201)
      .json(new ApiResponse("Question created", { question }));
  }
);

export const getQuestionsController = asyncHandler(
  async (req: Request, res: Response) => {
    const examId = req.params.examId;

    if (!examId || Array.isArray(examId)) {
      throw new ApiError(400, "Invalid exam id");
    }

    const questions = await getQuestionsByExamService(examId);

    res.json(new ApiResponse("Questions fetched", { questions }));
  }
);

export const deleteQuestionController = asyncHandler(
  async (req: Request, res: Response) => {
    const id = req.params.id;

    if (!id || Array.isArray(id)) {
      throw new ApiError(400, "Invalid question id");
    }

    await deleteQuestionService(id);

    res.json(new ApiResponse("Question deleted"));
  }
);

export const updateQuestionController = asyncHandler(
  async (req: Request, res: Response) => {
    const questionId = Array.isArray(req.params.questionId)
      ? req.params.questionId[0]
      : req.params.questionId;

    const question = await updateQuestionService(
      questionId,
      req.body
    );

    res.json(
      new ApiResponse("Question updated successfully", {
        question,
      })
    );
  }
);