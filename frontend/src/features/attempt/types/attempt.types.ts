export type QuestionType = "MCQ" | "TRUE_FALSE";

export interface Question {
  _id: string;
  question: string;
  type: QuestionType;
  options?: string[];
  marks: number;
}

export interface Answer {
  questionId: string | Question;
  selectedAnswer?: string;
  markedForReview: boolean;
}

export interface Attempt {
  _id: string;
  examId: string;
  userId: string;

  answers: Answer[];

  startedAt: string;
  submittedAt?: string;

  score?: number;
}