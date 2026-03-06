import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";
import { Role } from "../types/role.types";

export const requireRole =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const user = req.authUser;

    if (!user) {
      throw new ApiError(401, "Unauthorized");
    }

    if (!user.role || !roles.includes(user.role)) {
      throw new ApiError(403, "Forbidden: insufficient permissions");
    }

    next();
  };