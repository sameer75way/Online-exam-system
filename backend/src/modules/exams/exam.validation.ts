import { z } from "zod";

export const createExamSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(100, "Title cannot exceed 100 characters"),
  description: z.string().trim().max(500, "Description cannot exceed 500 characters").optional(),
  duration: z.number().int("Duration must be a whole number").min(5, "Minimum duration is 5 minutes").max(300, "Maximum duration is 5 hours"),
  totalMarks: z.number().int("Total marks must be a whole number").min(1, "Total marks must be at least 1").max(1000, "Total marks cannot exceed 1000"),
  startTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid start time"),
  endTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid end time"),
}).refine((data) => {
  const start = new Date(data.startTime);
  const end = new Date(data.endTime);
  return end > start;
}, {
  message: "End time must be after the start time",
  path: ["endTime"],
}).refine((data) => {
  const start = new Date(data.startTime);
  const end = new Date(data.endTime);
  const diffInMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
  return diffInMinutes >= data.duration;
}, {
  message: "The time window (Start to End) must be at least as long as the exam duration",
  path: ["endTime"],
});

export const updateExamSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(100, "Title cannot exceed 100 characters").optional(),
  description: z.string().trim().max(500, "Description cannot exceed 500 characters").optional(),
  duration: z.number().int("Duration must be a whole number").min(5, "Minimum duration is 5 minutes").max(300, "Maximum duration is 5 hours").optional(),
  totalMarks: z.number().int("Total marks must be a whole number").min(1, "Total marks must be at least 1").max(1000, "Total marks cannot exceed 1000").optional(),
  startTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid start time").optional(),
  endTime: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid end time").optional(),
});