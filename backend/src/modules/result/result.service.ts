import Attempt from "../../database/models/attempt.model";
import { ApiError } from "../../utils/apiError";

interface PopulatedExam {
  _id: string;
  title: string;
  totalMarks: number;
}

interface PopulatedQuestion {
  _id: string;
  question: string;
  correctAnswer: string;
  marks: number;
}

export const getUserResultsService = async (userId: string) => {
  const attempts = await Attempt.find({
    userId,
    submittedAt: { $ne: null },
  })
    .populate<{ examId: PopulatedExam }>("examId")
    .sort({ submittedAt: -1 });

  return attempts.map((a) => {
    const exam = a.examId as unknown as PopulatedExam | null;
    return {
      attemptId: a._id,
      examId: exam?._id ?? "deleted",
      examTitle: exam?.title ?? "Deleted Exam",
      score: a.score ?? 0,
      totalMarks: exam?.totalMarks ?? 0,
      submittedAt: a.submittedAt,
    };
  });
};

export const getResultByAttemptService = async (attemptId: string) => {
  const attempt = await Attempt.findById(attemptId)
    .populate<{ examId: PopulatedExam }>("examId")
    .populate<{ "answers.questionId": PopulatedQuestion }>("answers.questionId");

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  const answers = attempt.answers.map((a) => {
    const q = a.questionId as unknown as PopulatedQuestion | null;
    const isCorrect = Boolean(q && a.selectedAnswer && a.selectedAnswer === q.correctAnswer);
    return {
      questionId: q?._id ?? a.questionId,
      question: q?.question ?? "Deleted Question",
      selectedAnswer: a.selectedAnswer ?? null,
      correctAnswer: q?.correctAnswer ?? "Unknown",
      isCorrect,
      marks: q?.marks ?? 0,
    };
  });

  const correct = answers.filter((a) => a.isCorrect).length;
  const incorrect = answers.filter((a) => !a.isCorrect && a.selectedAnswer !== null).length;
  const unanswered = answers.filter((a) => a.selectedAnswer === null).length;
  const accuracy = answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0;

  const exam = attempt.examId as unknown as PopulatedExam | null;

  return {
    attemptId: attempt._id,
    examId: exam?._id ?? "deleted",
    examTitle: exam?.title ?? "Deleted Exam",
    score: attempt.score ?? 0,
    totalMarks: exam?.totalMarks ?? 0,
    submittedAt: attempt.submittedAt,
    analytics: { correct, incorrect, unanswered, accuracy },
    answers,
  };
};