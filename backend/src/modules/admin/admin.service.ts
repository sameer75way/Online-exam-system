import Exam from "../../database/models/exam.model";
import Attempt from "../../database/models/attempt.model";
import User from "../../database/models/user.model";

interface PopulatedUser {
  _id: string;
  name: string;
}

interface PopulatedExam {
  _id: string;
  title: string;
}

export const getAdminAnalyticsService = async () => {
  const totalExams = await Exam.countDocuments();

  const totalUsers = await User.countDocuments({
    role: "USER",
  });

  const totalAttempts = await Attempt.countDocuments({
    submittedAt: { $ne: null },
  });

  const attempts = await Attempt.find({
    submittedAt: { $ne: null },
  });

  const averageScore =
    attempts.length > 0
      ? attempts.reduce((sum, a) => sum + (a.score ?? 0), 0) /
        attempts.length
      : 0;

  const topAttempt = await Attempt.findOne({
    submittedAt: { $ne: null },
  })
    .sort({ score: -1 })
    .populate("userId")
    .populate("examId");

  let topPerformer: {
    name: string;
    score: number | null | undefined;
    exam: string;
  } | null = null;

  if (topAttempt) {
    const user = topAttempt.userId as PopulatedUser;
    const exam = topAttempt.examId as PopulatedExam;

    topPerformer = {
      name: user.name,
      score: topAttempt.score,
      exam: exam.title,
    };
  }

  return {
    totalExams,
    totalUsers,
    totalAttempts,
    averageScore: Math.round(averageScore),
    topPerformer,
  };
};

import ProctorLogModel from "../../database/models/proctorLog.model";

export const getExamAttemptsAdminService = async (examId: string) => {
  const attempts = await Attempt.find({ examId })
    .populate("userId", "name email")
    .sort({ submittedAt: -1, startedAt: -1 });

  const attemptIds = attempts.map((a) => a._id);
  const proctorLogs = await ProctorLogModel.find({ attemptId: { $in: attemptIds } });

  const logsByAttemptId = proctorLogs.reduce((acc, log) => {
    const aid = log.attemptId.toString();
    if (!acc[aid]) acc[aid] = [];
    acc[aid].push(log);
    return acc;
  }, {} as Record<string, typeof proctorLogs>);

  return attempts.map((a) => {
    const user = a.userId as PopulatedUser & { email: string };
    const logs = logsByAttemptId[a._id.toString()] || [];
    return {
      attemptId: a._id,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      score: a.score,
      startedAt: a.startedAt,
      submittedAt: a.submittedAt,
      violations: logs.length,
      proctorLogs: logs,
    };
  });
};