import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController.js";
import { GetDashboardStatsUseCase } from "../../application/usecases/GetDashboardStatsUseCase.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const router = Router();

const getDashboardStatsUseCase = new GetDashboardStatsUseCase();
const dashboardController = new DashboardController(getDashboardStatsUseCase);

router.get("/stats", authenticationMiddleware, (req, res, next) =>
  dashboardController.stats(req, res, next),
);

export { router as dashboardRoutes };

