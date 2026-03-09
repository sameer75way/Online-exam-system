import mongoose, { Schema } from "mongoose";

interface IAnswer {
  questionId: mongoose.Types.ObjectId | {
    _id: string | mongoose.Types.ObjectId;
    question: string;
    correctAnswer: string;
    marks: number;
    options?: string[];
    type?: string;
  };

  selectedAnswer?: string;

  markedForReview: boolean;
}

interface IAttemptUser {
  _id: mongoose.Types.ObjectId | string;
  name: string;
  email: string;
}

interface IAttemptExam {
  _id: mongoose.Types.ObjectId | string;
  title: string;
  totalMarks: number;
  duration: number;
}

export interface IAttempt {
  _id: mongoose.Types.ObjectId;
  examId: mongoose.Types.ObjectId | IAttemptExam;

  userId: mongoose.Types.ObjectId | IAttemptUser;

  answers: IAnswer[];

  startedAt: Date;

  submittedAt?: Date;

  score?: number;
}

const attemptSchema = new Schema<IAttempt>(
  {
    examId: {
      type: Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    answers: [
      {
        questionId: {
          type: Schema.Types.ObjectId,
          ref: "Question",
        },

        selectedAnswer: String,

        markedForReview: {
          type: Boolean,
          default: false,
        },
      },
    ],

    startedAt: {
      type: Date,
      default: Date.now,
    },

    submittedAt: Date,

    score: Number,
  },
  { timestamps: true }
);

attemptSchema.index({ examId: 1, userId: 1 });
attemptSchema.index({ examId: 1, score: -1 });
attemptSchema.index({ userId: 1, createdAt: -1 });

const Attempt = mongoose.model<IAttempt>("Attempt", attemptSchema);

export default Attempt;