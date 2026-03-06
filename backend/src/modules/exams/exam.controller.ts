import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";

import {
  createExamService,
  getExamsService,
  getExamByIdService,
  updateExamService,
  deleteExamService,
} from "./exam.service";

export const createExamController = asyncHandler(
  async (req: Request, res: Response) => {
    const adminId = req.authUser!.userId;

    const exam = await createExamService(req.body, adminId);

    res
      .status(201)
      .json(new ApiResponse("Exam created successfully", { exam }));
  }
);

export const getExamsController = asyncHandler(
  async (_req: Request, res: Response) => {
    const exams = await getExamsService();

    res.json(new ApiResponse("Exams fetched", { exams }));
  }
);

export const getExamByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const examId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const exam = await getExamByIdService(examId);

    res.json(new ApiResponse("Exam fetched", { exam }));
  }
);

export const updateExamController = asyncHandler(
  async (req: Request, res: Response) => {
    const examId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const exam = await updateExamService(examId, req.body);
    res.json(new ApiResponse("Exam updated", { exam }));
  }
);

export const deleteExamController = asyncHandler(
  async (req: Request, res: Response) => {
    const examId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    await deleteExamService(examId);

    res.json(new ApiResponse("Exam deleted"));
  }
);