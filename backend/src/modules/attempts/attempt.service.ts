import Attempt from "../../database/models/attempt.model";
import Question from "../../database/models/question.model";
import mongoose from "mongoose";
import { ApiError } from "../../utils/apiError";
import Exam from "../../database/models/exam.model";

export const startAttemptService = async (
  examId: string,
  userId: string
) => {
  const exam = await Exam.findById(examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  const now = new Date();

  if (exam.startTime && now < exam.startTime) {
    throw new ApiError(400, "Exam has not started yet");
  }

  if (exam.endTime && now > exam.endTime) {
    throw new ApiError(400, "Exam has already ended");
  }

  const questions = await Question.find({ examId });

  if (questions.length === 0) {
    throw new ApiError(400, "This exam has no questions yet. Please contact the administrator.");
  }

  const totalQuestionMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  if (totalQuestionMarks !== exam.totalMarks) {
    throw new ApiError(
      400,
      `Exam is not ready: question marks total (${totalQuestionMarks}) does not match exam total marks (${exam.totalMarks}).`
    );
  }

  const existingAttempt = await Attempt.findOne({
    examId,
    userId,
  });

  if (existingAttempt) {
    if (existingAttempt.submittedAt) {
      throw new ApiError(
        400,
        "You have already submitted this exam"
      );
    }

    return existingAttempt;
  }

  const attempt = await Attempt.create({
    examId: new mongoose.Types.ObjectId(examId),
    userId: new mongoose.Types.ObjectId(userId),
  });

  return attempt;
};

export const saveAnswerService = async (
  attemptId: string,
  questionId: string,
  selectedAnswer: string,
  markedForReview: boolean
) => {
  const attempt = await Attempt.findById(attemptId).populate("examId");

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  if (attempt.submittedAt) {
    throw new ApiError(
      400,
      "Cannot answer questions after submitting exam"
    );
  }

  const exam = attempt.examId as { duration: number };

  const now = new Date();
  const startedAt = new Date(attempt.startedAt);

  const elapsedMinutes =
    (now.getTime() - startedAt.getTime()) / 60000;

  if (elapsedMinutes > exam.duration) {
    throw new ApiError(
      400,
      "Exam time has expired"
    );
  }

  const existingAnswer = attempt.answers.find(
    (a) => a.questionId.toString() === questionId
  );

  if (existingAnswer) {
    existingAnswer.selectedAnswer = selectedAnswer;
    existingAnswer.markedForReview = markedForReview;
  } else {
    attempt.answers.push({
      questionId: new mongoose.Types.ObjectId(questionId),
      selectedAnswer,
      markedForReview,
    });
  }

  await attempt.save();

  return attempt;
};

export const submitAttemptService = async (
  attemptId: string
) => {
  const attempt = await Attempt.findById(attemptId);

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  if (attempt.submittedAt) {
    throw new ApiError(400, "Exam already submitted");
  }

  const exam = await Exam.findById(attempt.examId);

  if (!exam) {
    throw new ApiError(404, "Exam not found");
  }

  
  const now = new Date();
  const startedAt = new Date(attempt.startedAt);

  const elapsedMinutes =
    (now.getTime() - startedAt.getTime()) / 60000;

  if (elapsedMinutes > exam.duration) {
    throw new ApiError(400, "Exam duration exceeded");
  }

  
  const questions = await Question.find({
    examId: attempt.examId,
  });

  let score = 0;

  questions.forEach((q) => {
    const answer = attempt.answers.find(
      (a) => a.questionId.toString() === q._id.toString()
    );

    if (answer && answer.selectedAnswer === q.correctAnswer) {
      score += q.marks;
    }
  });

  attempt.score = score;
  attempt.submittedAt = new Date();

  await attempt.save();

  return attempt;
};

export const getAttemptService = async (attemptId: string) => {
  const attempt = await Attempt.findById(attemptId)
    .populate({
      path: "answers.questionId",
      select: "question type options marks",
    })
    .populate({
      path: "examId",
      select: "title duration",
    });

  if (!attempt) {
    throw new ApiError(404, "Attempt not found");
  }

  return attempt;
};

export const getAttemptByExamService = async (
  examId: string,
  userId: string
) => {
  const attempt = await Attempt.findOne({
    examId,
    userId,
    submittedAt: null,
  })
    .populate({
      path: "answers.questionId",
      select: "question type options marks",
    })
    .populate({
      path: "examId",
      select: "title duration",
    });

  return attempt;
};

export const getMyAttemptsService = async (userId: string) => {
  const attempts = await Attempt.find({ userId }).select("examId submittedAt score");
  return attempts;
};