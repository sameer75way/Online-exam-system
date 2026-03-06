import { z } from "zod";

export const logViolationSchema = z.object({
  attemptId: z.string(),
  type: z.enum(["TAB_SWITCH", "WEBCAM_MISSING", "SCREEN_EXIT", "SNAPSHOT"]),
  snapshotUrl: z.string().optional(),
});

export const saveSnapshotSchema = z.object({
  attemptId: z.string(),
  snapshotUrl: z.string().min(1, "snapshotUrl is required"),
});