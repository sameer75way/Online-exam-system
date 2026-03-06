import ProctorLog from "../../database/models/proctorLog.model";
import Attempt from "../../database/models/attempt.model";
import { ApiError } from "../../utils/apiError";

export const logViolationService = async (
  userId: string,
  attemptId: string,
  type: string,
  snapshotUrl?: string
) => {
  const attempt = await Attempt.findById(attemptId);

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  const log = await ProctorLog.create({
    attemptId,
    userId,
    type,
    ...(snapshotUrl ? { snapshotUrl } : {}),
  });

  
  const violations = await ProctorLog.countDocuments({
    attemptId,
    type: { $in: ["TAB_SWITCH", "WEBCAM_MISSING", "SCREEN_EXIT"] },
  });

  const terminateExam = violations >= 5;

  return {
    log,
    violations,
    terminateExam,
  };
};

export const saveSnapshotService = async (
  userId: string,
  attemptId: string,
  snapshotUrl: string
) => {
  const attempt = await Attempt.findById(attemptId);

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  await ProctorLog.create({
    attemptId,
    userId,
    type: "SNAPSHOT",
    snapshotUrl,
  });

  return { saved: true };
};