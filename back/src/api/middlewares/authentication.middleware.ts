import type { NextFunction, Request, Response } from "express";
import type { UserPayload } from "../../shared/services/JwtService.js";
import { JwtService } from "../../shared/services/JwtService.js";

declare module "express-serve-static-core" {
  interface Request {
    user?: UserPayload;
  }
}

const jwtService = new JwtService();

export function authenticationMiddleware(req: Request, res: Response, next: NextFunction): void {
  try {
    const token = req.cookies?.authToken;

    if (!token) {
      res.status(401).json({
        success: false,
        data: null,
        error: { message: "Missing authentication token", code: 401 },
      });
      return;
    }

    const payload = jwtService.verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    next(error);
  }
}

