  import { Request, Response, NextFunction } from "express";
  import jwt from "jsonwebtoken";

  import { env } from "../config/env";
  import { ApiError } from "../utils/apiError";

  interface JwtPayload {
    userId: string;
    role?: string;
  }

  export const authMiddleware = (
    req: Request,
    _res: Response,
    next: NextFunction
  ): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new ApiError(401, "Authorization header missing");
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      throw new ApiError(401, "Invalid authorization format");
    }

    const token = parts[1];

    try {
      const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;

      req.authUser = {
        userId: decoded.userId,
        role: decoded.role as import("../types/role.types").Role | undefined,
      };

      next();
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }
  };