export interface StartAttemptInput {
  examId: string;
}

export interface AnswerInput {
  attemptId: string;

  questionId: string;

  selectedAnswer: string;

  markedForReview?: boolean;
}