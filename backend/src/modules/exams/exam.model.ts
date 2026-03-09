import mongoose, { Schema } from "mongoose";

interface IExam {
  title: string;
  description?: string;

  duration: number;

  totalMarks: number;

  startTime: Date;
  endTime: Date;

  createdBy: mongoose.Types.ObjectId;
}

const examSchema = new Schema<IExam>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
    },

    duration: {
      type: Number,
      required: true,
    },

    totalMarks: {
      type: Number,
      required: true,
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

examSchema.index({ createdBy: 1 });
examSchema.index({ startTime: -1, endTime: -1 });

const Exam = mongoose.model<IExam>("Exam", examSchema);

export default Exam;