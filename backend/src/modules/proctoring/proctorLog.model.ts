import mongoose, { Schema } from "mongoose";

interface ProctorLog {
  attemptId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;

  type: "TAB_SWITCH" | "WEBCAM_MISSING" | "SCREEN_EXIT" | "SNAPSHOT";

  snapshotUrl?: string;
  createdAt: Date;
}

const proctorLogSchema = new Schema<ProctorLog>(
  {
    attemptId: {
      type: Schema.Types.ObjectId,
      ref: "Attempt",
      required: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: ["TAB_SWITCH", "WEBCAM_MISSING", "SCREEN_EXIT", "SNAPSHOT"],
      required: true,
    },

    snapshotUrl: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

proctorLogSchema.index({ attemptId: 1 });
proctorLogSchema.index({ userId: 1 });

const ProctorLogModel = mongoose.model("ProctorLog", proctorLogSchema);

export default ProctorLogModel;