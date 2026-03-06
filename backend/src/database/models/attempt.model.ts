import mongoose, { Schema } from "mongoose";

interface IAnswer {
  questionId: mongoose.Types.ObjectId;

  selectedAnswer?: string;

  markedForReview: boolean;
}

interface IAttempt {
  examId: mongoose.Types.ObjectId;

  userId: mongoose.Types.ObjectId;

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

const Attempt = mongoose.model<IAttempt>("Attempt", attemptSchema);

export default Attempt;