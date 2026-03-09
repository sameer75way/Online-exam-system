import mongoose, { Schema } from "mongoose";

export type QuestionType = "MCQ" | "TRUE_FALSE";

interface IQuestion {
  examId: mongoose.Types.ObjectId;

  question: string;

  type: QuestionType;

  options?: string[];

  correctAnswer: string;

  marks: number;
}

const questionSchema = new Schema<IQuestion>(
  {
    examId: {
      type: Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },

    question: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["MCQ", "TRUE_FALSE"],
      required: true,
    },

    options: {
      type: [String],
    },

    correctAnswer: {
      type: String,
      required: true,
    },

    marks: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

questionSchema.index({ examId: 1 });

const Question = mongoose.model<IQuestion>("Question", questionSchema);

export default Question;