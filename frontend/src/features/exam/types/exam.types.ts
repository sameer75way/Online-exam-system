export interface Exam {
  _id: string;
  title: string;
  description?: string;

  duration: number;

  totalMarks: number;

  startTime: string;
  endTime: string;

  createdAt: string;

  questionCount?: number;
  marksUsed?: number;
  isReady?: boolean;
}