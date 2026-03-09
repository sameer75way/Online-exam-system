import Attempt from "../attempts/attempt.model";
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

  return attempts.map((attempt) => {
    const exam = attempt.examId as PopulatedExam | null;
    return {
      attemptId: attempt._id,
      examId: exam?._id ?? "deleted",
      examTitle: exam?.title ?? "Deleted Exam",
      score: attempt.score ?? 0,
      totalMarks: exam?.totalMarks ?? 0,
      submittedAt: attempt.submittedAt,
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

  const answers = attempt.answers.map((answer) => {
    const question = answer.questionId as PopulatedQuestion | null;
    const isCorrect = Boolean(question && answer.selectedAnswer && answer.selectedAnswer === question.correctAnswer);
    return {
      questionId: question?._id ?? answer.questionId,
      question: question?.question ?? "Deleted Question",
      selectedAnswer: answer.selectedAnswer ?? null,
      correctAnswer: question?.correctAnswer ?? "Unknown",
      isCorrect,
      marks: question?.marks ?? 0,
    };
  });

  const correct = answers.filter((answer) => answer.isCorrect).length;
  const incorrect = answers.filter((answer) => !answer.isCorrect && answer.selectedAnswer !== null).length;
  const unanswered = answers.filter((answer) => answer.selectedAnswer === null).length;
  const accuracy = answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0;

  const exam = attempt.examId as PopulatedExam | null;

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