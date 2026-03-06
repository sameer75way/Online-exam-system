import { z } from "zod";

export const createQuestionSchema = z.object({
  examId: z.string(),

  question: z.string().min(5),

  type: z.enum(["MCQ", "TRUE_FALSE"]),

  options: z.array(z.string()).optional(),

  correctAnswer: z.string(),

  marks: z.number().min(1),
});

export const updateQuestionSchema = z.object({
  question: z.string().min(2).optional(),

  options: z.array(z.string()).min(2).optional(),

  correctAnswer: z.string().optional(),

  marks: z.number().min(1).optional(),
});