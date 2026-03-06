import Question from "../../database/models/question.model";
import Exam from "../../database/models/exam.model";

import { ApiError } from "../../utils/apiError";

import { CreateQuestionInput } from "./question.types";

export const createQuestionService = async (
  data: CreateQuestionInput
) => {
  const exam = await Exam.findById(data.examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  if (data.type === "MCQ") {
    if (!data.options || data.options.length < 2) {
      throw new ApiError(400, "MCQ must have at least 2 options");
    }
    if (!data.options.includes(data.correctAnswer)) {
      throw new ApiError(400, "Correct answer must be one of the provided options");
    }
  }

  if (data.type === "TRUE_FALSE") {
    if (data.correctAnswer !== "True" && data.correctAnswer !== "False") {
      throw new ApiError(400, "Correct answer for True/False must be 'True' or 'False'");
    }
  }

  const existingQuestions = await Question.find({ examId: data.examId });
  const usedMarks = existingQuestions.reduce((sum, q) => sum + q.marks, 0);

  if (usedMarks + data.marks > exam.totalMarks) {
    throw new ApiError(
      400,
      `Adding this question (${data.marks} marks) would exceed the exam's total marks (${exam.totalMarks}). Remaining: ${exam.totalMarks - usedMarks} marks`
    );
  }

  const question = await Question.create(data);

  return question;
};

export const getQuestionsByExamService = async (
  examId: string
) => {
  return Question.find({ examId });
};

export const deleteQuestionService = async (
  questionId: string
) => {
  const question = await Question.findByIdAndDelete(questionId);

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  return true;
};

export const updateQuestionService = async (
  questionId: string,
  data: Partial<{
    question: string;
    options: string[];
    correctAnswer: string;
    marks: number;
  }>
) => {
  const question = await Question.findById(questionId);

  if (!question) {
    throw new ApiError(404, "Question not found");
  }

  Object.assign(question, data);

  await question.save();

  return question;
};