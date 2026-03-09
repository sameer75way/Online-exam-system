import { z } from "zod";

export const createQuestionSchema = z.object({
  examId: z.string().min(1, "Exam ID is required"),
  question: z.string().trim().min(5, "Question must be at least 5 characters").max(1000, "Question cannot exceed 1000 characters"),
  type: z.enum(["MCQ", "TRUE_FALSE"]),
  options: z.array(z.string().trim().min(1, "Option cannot be empty").max(200, "Option cannot exceed 200 characters")).min(2, "At least 2 options are required").max(10, "Maximum of 10 options allowed").optional(),
  correctAnswer: z.string().trim().min(1, "Correct answer is required"),
  marks: z.number().int("Marks must be a whole number").min(1, "Minimum marks is 1").max(100, "Maximum marks is 100"),
}).refine((data) => {
  if (data.type === "MCQ") {
    return data.options && data.options.includes(data.correctAnswer);
  }
  return true;
}, {
  message: "Correct answer must exactly match one of the options",
  path: ["correctAnswer"],
}).refine((data) => {
  if (data.type === "TRUE_FALSE") {
    return data.correctAnswer === "true" || data.correctAnswer === "false";
  }
  return true;
}, {
  message: "Correct answer must be 'true' or 'false' for True/False questions",
  path: ["correctAnswer"],
}).refine((data) => {
  if (data.type === "MCQ") {
    return data.options && data.options.length >= 2;
  }
  return true;
}, {
  message: "MCQ questions require at least 2 options",
  path: ["options"],
});

export const updateQuestionSchema = z.object({
  question: z.string().trim().min(5, "Question must be at least 5 characters").max(1000, "Question cannot exceed 1000 characters").optional(),
  options: z.array(z.string().trim().min(1, "Option cannot be empty").max(200, "Option cannot exceed 200 characters")).min(2, "At least 2 options are required").max(10, "Maximum of 10 options allowed").optional(),
  correctAnswer: z.string().trim().min(1, "Correct answer is required").optional(),
  marks: z.number().int("Marks must be a whole number").min(1, "Minimum marks is 1").max(100, "Maximum marks is 100").optional(),
});