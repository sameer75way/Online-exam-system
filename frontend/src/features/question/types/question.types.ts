export type QuestionType = "MCQ" | "TRUE_FALSE";

export interface Question {
  _id: string;

  examId: string;

  question: string;

  type: QuestionType;

  options?: string[];

  correctAnswer: string;

  marks: number;
}