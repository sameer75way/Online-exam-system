export type QuestionType = "MCQ" | "TRUE_FALSE";

export interface CreateQuestionInput {
  examId: string;

  question: string;

  type: QuestionType;

  options?: string[];

  correctAnswer: string;

  marks: number;
}