import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

const accessSecret: Secret = env.JWT_ACCESS_SECRET;
const refreshSecret: Secret = env.JWT_REFRESH_SECRET;

export const generateAccessToken = (userId: string, role?: string): string => {
  const options: SignOptions = {
    expiresIn: env.ACCESS_TOKEN_EXPIRY as SignOptions["expiresIn"],
  };

  return jwt.sign({ userId, role }, accessSecret, options);
};

export const generateRefreshToken = (userId: string): string => {
  const options: SignOptions = {
    expiresIn: env.REFRESH_TOKEN_EXPIRY as SignOptions["expiresIn"],
  };

  return jwt.sign({ userId }, refreshSecret, options);
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, refreshSecret) as { userId: string };
};