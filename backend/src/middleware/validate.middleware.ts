import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: ZodSchema, source: "body" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction): void => {

    const data = source === "body" ? req.body : req.params;

    const result = schema.safeParse(data);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues,
      });
      return;
    }

    if (source === "body") {
      req.body = result.data;
    } else {
      req.params = result.data as typeof req.params;
    }

    next();
  };