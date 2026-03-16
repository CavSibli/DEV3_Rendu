import type { Request, Response, NextFunction } from "express";
import { AuthenticateUserUseCase } from "../../application/usecases/AuthenticateUserUseCase.js";
import { RegisterUserUseCase } from "../../application/usecases/RegisterUserUseCase.js";
import { JwtService } from "../../shared/services/JwtService.js";
import type { User } from "../../domain/entities/User.js";

export class AuthController {
  constructor(
    private readonly authenticateUserUseCase: AuthenticateUserUseCase,
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly jwtService: JwtService,
  ) {}

  private buildUserResponse(user: User) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      const { user } = await this.authenticateUserUseCase.execute({ email, password });

      const token = this.jwtService.generateToken({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });

      res.cookie("authToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });

      res.status(200).json({
        success: true,
        data: {
          user: this.buildUserResponse(user),
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, name, password, role } = req.body;

      const { user } = await this.registerUserUseCase.execute({
        email,
        name,
        password,
        role,
      });

      const token = this.jwtService.generateToken({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });

      res.cookie("authToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
      });

      res.status(201).json({
        success: true,
        data: {
          user: this.buildUserResponse(user),
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          data: null,
          error: { message: "Non authentifié", code: 401 },
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: req.user,
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.clearCookie("authToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      res.status(200).json({
        success: true,
        data: { message: "Déconnexion réussie" },
      });
    } catch (error) {
      next(error);
    }
  }
}

