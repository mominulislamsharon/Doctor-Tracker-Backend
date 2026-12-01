import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import AppError from "../utils/appError";

const validateRequest = (schema: z.ZodType<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedData = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (validatedData.body) {
        req.body = validatedData.body;
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return next(
          new AppError(error.issues[0]?.message || "Validation failed", 400),
        );
      }

      next(error);
    }
  };
};

export default validateRequest;
