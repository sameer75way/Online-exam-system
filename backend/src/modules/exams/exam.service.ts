import Exam from "../../database/models/exam.model";
import Question from "../../database/models/question.model";
import { ApiError } from "../../utils/apiError";

import { CreateExamInput } from "./exam.types";

export const createExamService = async (
  data: CreateExamInput,
  adminId: string
) => {
  if (new Date(data.startTime) >= new Date(data.endTime)) {
    throw new ApiError(400, "Invalid exam time range");
  }

  const exam = await Exam.create({
    ...data,
    createdBy: adminId,
  });

  return exam;
};

export const getExamsService = async () => {
  const exams = await Exam.find().sort({ createdAt: -1 });

  const enriched = await Promise.all(
    exams.map(async (exam) => {
      const questions = await Question.find({ examId: exam._id });
      const marksUsed = questions.reduce((sum, q) => sum + q.marks, 0);
      return {
        ...exam.toObject(),
        questionCount: questions.length,
        marksUsed,
        isReady: questions.length > 0 && marksUsed === exam.totalMarks,
      };
    })
  );

  return enriched;
};

export const getExamByIdService = async (examId: string) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  return exam;
};



export const deleteExamService = async (examId: string) => {
  const exam = await Exam.findByIdAndDelete(examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  return true;
};

export const updateExamService = async (
  examId: string,
  data: Partial<{
    title: string;
    description?: string;
    duration: number;
    totalMarks: number;
  }>
) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  Object.assign(exam, data);

  await exam.save();

  return exam;
};