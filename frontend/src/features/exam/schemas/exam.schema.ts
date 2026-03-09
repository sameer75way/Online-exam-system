import { z } from "zod";

export const createExamSchema = z.object({
  title: z.string().min(3),

  description: z.string().optional(),

  duration: z.number().min(1),

  totalMarks: z.number().min(1),

  startTime: z.string().min(1, "Start time is required"),

  endTime: z.string().min(1, "End time is required"),
});