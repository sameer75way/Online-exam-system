export interface ResultAnswer {
  questionId: string;
  question: string;
  selectedAnswer?: string;
  correctAnswer: string;
  isCorrect: boolean;
  marks: number;
}

export interface ResultAnalytics {
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracy: number;
}

export interface ResultSummary {
  attemptId: string;
  examId: string;
  examTitle: string;
  score: number;
  totalMarks: number;
  submittedAt: string;
}

export interface ResultDetail {
  attemptId: string;
  examId: string;
  examTitle: string;
  score: number;
  totalMarks: number;
  submittedAt: string;

  analytics: ResultAnalytics;

  answers: ResultAnswer[];
}