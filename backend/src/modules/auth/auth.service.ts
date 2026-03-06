import User from "../../database/models/user.model";
import { ApiError } from "../../utils/apiError";

import { hashPassword, comparePassword } from "../../utils/hash";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt";

import { LoginInput, RegisterInput } from "./auth.types";
import * as crypto from "crypto";
import { IUserDocument } from "../../types/user.types";
import { generateOTP } from "../../utils/otp";
import { generateResetToken } from "../../utils/resetToken";
import { sendMail } from "../../services/mail.service";


export const registerService = async (
  data: RegisterInput
): Promise<IUserDocument> => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await hashPassword(data.password);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return user;
};


export const loginService = async (data: LoginInput): Promise<{
  user: IUserDocument;
  accessToken: string;
  refreshToken: string;
}> => {
  const user = await User.findOne({ email: data.email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Account disabled");
  }

  const passwordMatch = await comparePassword(data.password, user.password);

  if (!passwordMatch) {
    throw new ApiError(401, "Invalid email or password");
  }

  const accessToken = generateAccessToken(user._id.toString(), user.role);

  const refreshToken = generateRefreshToken(user._id.toString());

  return {
    user,
    accessToken,
    refreshToken,
  };
};


export const getCurrentUserService = async (
  userId: string
): Promise<IUserDocument> => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Account disabled");
  }

  return user;
};

export const forgotPasswordService = async (email: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User with this email does not exist");
  }

  const otp = generateOTP();

  const { rawToken, hashedToken } = generateResetToken();

  user.passwordResetToken = hashedToken;
  user.passwordResetOTP = otp;

  user.passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);

  await user.save();

  const resetLink = `http://localhost:5173/reset-password?token=${rawToken}`;

  const html = `
    <h3>Password Reset</h3>
    <p>Your OTP: <b>${otp}</b></p>
    <p>Click the link below to reset password</p>
    <a href="${resetLink}">${resetLink}</a>
  `;

  await sendMail(user.email, "Password Reset", html);

  return true;
};

export const resetPasswordService = async (
  token: string,
  otp: string,
  password: string
) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
  }).select("+password");

  if (!user) {
    throw new ApiError(400, "Invalid reset token");
  }

  if (!user.passwordResetExpires || user.passwordResetExpires < new Date()) {
    throw new ApiError(400, "Reset token expired");
  }

  if (user.passwordResetOTP !== otp) {
    throw new ApiError(400, "Invalid OTP");
  }

  const { hashPassword } = await import("../../utils/hash");

  user.password = await hashPassword(password);

  user.passwordResetToken = undefined;
  user.passwordResetOTP = undefined;
  user.passwordResetExpires = undefined;

  await user.save();

  return true;
};

export const refreshTokenService = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token missing");
  }

  const decoded = verifyRefreshToken(refreshToken);

  
  const user = await User.findById(decoded.userId);

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  const accessToken = generateAccessToken(decoded.userId, user.role);

  return accessToken;
};