import { z } from "zod";

export const createExamSchema = z.object({
  title: z.string().min(3),

  description: z.string().optional(),

  duration: z.number().min(1),

  totalMarks: z.number().min(1),

  startTime: z.string().min(1),

  endTime: z.string().min(1),
});


export const updateExamSchema = z.object({
  title: z.string().min(2).optional(),
  description: z.string().optional(),
  duration: z.number().min(1).optional(),
  totalMarks: z.number().min(1).optional(),
});