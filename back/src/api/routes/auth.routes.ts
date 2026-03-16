import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
import { AuthenticateUserUseCase } from "../../application/usecases/AuthenticateUserUseCase.js";
import { RegisterUserUseCase } from "../../application/usecases/RegisterUserUseCase.js";
import { UserRepositoryMongo } from "../../infrastructure/repositories/UserRepositoryMongo.js";
import { JwtService } from "../../shared/services/JwtService.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const router = Router();

const userRepository = new UserRepositoryMongo();
const authenticateUserUseCase = new AuthenticateUserUseCase(userRepository);
const registerUserUseCase = new RegisterUserUseCase(userRepository);
const jwtService = new JwtService();

const authController = new AuthController(
  authenticateUserUseCase,
  registerUserUseCase,
  jwtService,
);

router.post("/register", (req, res, next) => authController.register(req, res, next));
router.post("/login", (req, res, next) => authController.login(req, res, next));
router.get("/me", authenticationMiddleware, (req, res, next) => authController.me(req, res, next));
router.post("/logout", (req, res, next) => authController.logout(req, res, next));

export { router as authRoutes };

