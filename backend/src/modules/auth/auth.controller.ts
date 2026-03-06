import { Request, Response } from "express";

import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { ApiError } from "../../utils/apiError";

import {
  registerService,
  loginService,
  getCurrentUserService,
  forgotPasswordService,
  resetPasswordService,
  refreshTokenService,
} from "./auth.service";

import { serializeUser } from "../../utils/serializers/user.serializer";

export const registerController = asyncHandler(
  async (req: Request, res: Response) => {
    const user = await registerService(req.body);

    res.status(201).json(
      new ApiResponse("User registered successfully", {
        user: serializeUser(user),
      })
    );
  }
);

export const loginController = asyncHandler(
  async (req: Request, res: Response) => {
    const { user, accessToken, refreshToken } = await loginService(req.body);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    res.status(200).json(
      new ApiResponse("Login successful", {
        accessToken,
        user: serializeUser(user),
      })
    );
  }
);

export const logoutController = asyncHandler(
  async (_req: Request, res: Response) => {
    res.clearCookie("refreshToken");

    res.status(200).json(new ApiResponse("Logged out successfully"));
  }
);

export const meController = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    const user = await getCurrentUserService(req.authUser.userId);

    res.status(200).json(
      new ApiResponse("Current user fetched successfully", {
        user: serializeUser(user),
      })
    );
  }
);

export const forgotPasswordController = asyncHandler(
  async (req: Request, res: Response) => {
    await forgotPasswordService(req.body.email);

    res.json(new ApiResponse("Password reset email sent"));
  }
);

export const resetPasswordController = asyncHandler(
  async (req: Request, res: Response) => {
    const { token, otp, password } = req.body;

    await resetPasswordService(token, otp, password);

    res.json(new ApiResponse("Password reset successful"));
  }
);

export const refreshController = asyncHandler(
  async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken;

    const accessToken = await refreshTokenService(refreshToken);

    res.json(
      new ApiResponse("Token refreshed", {
        accessToken,
      })
    );
  }
);