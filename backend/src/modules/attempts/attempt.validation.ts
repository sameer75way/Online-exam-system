import { z } from "zod";

export const startAttemptSchema = z.object({
  examId: z.string().min(1, "Exam ID is required"),
});

export const saveAnswerSchema = z.object({
  attemptId: z.string().min(1, "Attempt ID is required"),
  questionId: z.string().min(1, "Question ID is required"),
  selectedAnswer: z.string().min(1, "Selected answer is required"),
  markedForReview: z.boolean().optional(),
});

export const submitAttemptSchema = z.object({
  attemptId: z.string().min(1, "Attempt ID is required"),
});
