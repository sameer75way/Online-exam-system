import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";
import { Role } from "../types/role.types";

export const requireRole =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.authUser) {
      throw new ApiError(401, "Unauthorized");
    }

    if (!req.authUser.role || !roles.includes(req.authUser.role as Role)) {
      throw new ApiError(403, "Forbidden: insufficient permissions");
    }

    next();
  };

export const rbac = (allowedRoles: Role[]) => requireRole(...allowedRoles);