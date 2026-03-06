import { z } from "zod";

export const logViolationSchema = z.object({
  attemptId: z.string(),
  type: z.enum(["TAB_SWITCH", "WEBCAM_MISSING", "SCREEN_EXIT"]),
});