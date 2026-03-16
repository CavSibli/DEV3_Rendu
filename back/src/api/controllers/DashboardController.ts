import type { Request, Response, NextFunction } from "express";
import { GetDashboardStatsUseCase } from "../../application/usecases/GetDashboardStatsUseCase.js";

export class DashboardController {
  constructor(private readonly getDashboardStatsUseCase: GetDashboardStatsUseCase) {}

  async stats(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await this.getDashboardStatsUseCase.execute();

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

