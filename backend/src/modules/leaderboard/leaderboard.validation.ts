import { z } from "zod";

export const examIdParamSchema = z.object({
  examId: z.string().min(1),
});