import { EventModel } from "../../infrastructure/models/EventModel.js";
import { UserModel } from "../../infrastructure/models/UserModel.js";

export interface DashboardStatsResult {
  totalEvents: number;
  totalUsers: number;
}

export class GetDashboardStatsUseCase {
  async execute(): Promise<DashboardStatsResult> {
    const [totalEvents, totalUsers] = await Promise.all([
      EventModel.countDocuments().exec(),
      UserModel.countDocuments().exec(),
    ]);

    return {
      totalEvents,
      totalUsers,
    };
  }
}

