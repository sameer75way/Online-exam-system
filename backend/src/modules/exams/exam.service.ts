import Exam from "./exam.model";
import Question from "../questions/question.model";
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
      const marksUsed = questions.reduce((sum, question) => sum + question.marks, 0);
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

import ProctorLogModel from "../proctoring/proctorLog.model";
import Attempt from "../attempts/attempt.model";

export const deleteExamService = async (examId: string) => {
  const exam = await Exam.findByIdAndDelete(examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  const attempts = await Attempt.find({ examId });
  const attemptIds = attempts.map(attempt => attempt._id);

  if (attemptIds.length > 0) {
    await ProctorLogModel.deleteMany({ attemptId: { $in: attemptIds } });
  }

  await Attempt.deleteMany({ examId });
  await Question.deleteMany({ examId });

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