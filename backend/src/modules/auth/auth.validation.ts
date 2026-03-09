import { z } from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const passwordMessage = "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&).";

export const registerSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters").max(50, "Name cannot exceed 50 characters").regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),
  email: z.string().trim().email("Invalid email address").max(100),
  password: z.string().regex(passwordRegex, passwordMessage),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(100),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(100),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Token is required"),
  otp: z.string().length(6, "OTP must be exactly 6 digits").regex(/^\d+$/, "OTP must contain only numbers"),
  password: z.string().regex(passwordRegex, passwordMessage),
});
