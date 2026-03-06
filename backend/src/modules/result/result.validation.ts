import { z } from "zod";

export const attemptIdParamSchema = z.object({
  attemptId: z.string().min(1),
});