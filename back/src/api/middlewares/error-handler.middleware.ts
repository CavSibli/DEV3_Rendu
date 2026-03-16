import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../shared/errors/AppError.js";

export function errorHandlerMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.error(err);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      data: null,
      error: {
        message: err.message,
        code: err.statusCode,
      },
    });
    return;
  }

  if (err instanceof Error) {
    res.status(500).json({
      success: false,
      data: null,
      error: {
        message: err.message || "Internal server error",
        code: 500,
      },
    });
    return;
  }

  res.status(500).json({
    success: false,
    data: null,
    error: {
      message: "Internal server error",
      code: 500,
    },
  });
}


