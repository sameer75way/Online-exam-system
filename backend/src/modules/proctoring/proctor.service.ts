import ProctorLog from "../../database/models/proctorLog.model";
import Attempt from "../../database/models/attempt.model";
import { ApiError } from "../../utils/apiError";

export const logViolationService = async (
  userId: string,
  attemptId: string,
  type: string
) => {
  const attempt = await Attempt.findById(attemptId);

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  const log = await ProctorLog.create({
    attemptId,
    userId,
    type,
  });

  const violations = await ProctorLog.countDocuments({
    attemptId,
  });

  const terminateExam = violations >= 5;

  return {
    log,
    violations,
    terminateExam,
  };
};