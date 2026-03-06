export interface CreateExamInput {
  title: string;
  description?: string;
  duration: number;
  totalMarks: number;
  startTime: Date;
  endTime: Date;
}

export interface UpdateExamInput {
  title?: string;
  description?: string;
  duration?: number;
  totalMarks?: number;
  startTime?: Date;
  endTime?: Date;
}