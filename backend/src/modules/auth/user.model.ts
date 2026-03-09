import mongoose, { Schema } from "mongoose";
import { IUser } from "../../types/user.types";
import { Role } from "../../types/role.types";

interface IUserModel extends IUser {
  passwordResetToken?: string;
  passwordResetOTP?: string;
  passwordResetExpires?: Date;
}

const userSchema = new Schema<IUserModel>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    passwordResetToken: String,
    passwordResetOTP: String,
    passwordResetExpires: Date,
  },
  { timestamps: true }
);

userSchema.index({ role: 1 });

const User = mongoose.model<IUserModel>("User", userSchema);

export default User;