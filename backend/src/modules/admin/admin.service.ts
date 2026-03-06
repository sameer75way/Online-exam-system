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
    const user = topAttempt.userId as unknown as PopulatedUser;
    const exam = topAttempt.examId as unknown as PopulatedExam;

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