import Attempt from "../attempts/attempt.model";

export const getLeaderboardService = async (examId: string) => {
  const attempts = await Attempt.find({
    examId,
    submittedAt: { $ne: null },
  })
    .populate("userId")
    .sort({ score: -1, submittedAt: 1 })
    .limit(50);

  const leaderboard = attempts.map((a, index: number) => {
    const attemptData = a.toObject();
    const user = attemptData.userId as {
      _id: string;
      name: string;
      email: string;
    };

    return {
      rank: index + 1,
      userId: user._id,
      name: user.name,
      score: a.score,
      submittedAt: a.submittedAt,
    };
  });

  return leaderboard;
};