import type { Request, Response, NextFunction } from "express";
import {
  CreateEventUseCase,
  type CreateEventDTO,
} from "../../application/usecases/CreateEventUseCase.js";
import { ListEventsPaginatedUseCase } from "../../application/usecases/ListEventsPaginatedUseCase.js";

export class EventController {
  constructor(
    private readonly createEventUseCase: CreateEventUseCase,
    private readonly listEventsPaginatedUseCase: ListEventsPaginatedUseCase,
  ) {}

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          data: null,
          error: { message: "Non authentifié", code: 401 },
        });
        return;
      }

      const dto: CreateEventDTO = {
        title: req.body.title,
        description: req.body.description,
        startDate: req.body.startDate,
        endDate: req.body.endDate,
        venueId: req.body.venueId,
        capacity: req.body.capacity,
        price: req.body.price,
        organizerId: req.user.id,
        categoryId: req.body.categoryId,
        imageUrl: req.body.imageUrl,
      };

      const event = await this.createEventUseCase.execute(dto);

      res.status(201).json({
        success: true,
        data: event.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = req.query.page ? Number(req.query.page) : 1;
      const limit = req.query.limit ? Number(req.query.limit) : 10;

      const result = await this.listEventsPaginatedUseCase.execute(page, limit);

      res.status(200).json({
        success: true,
        data: {
          items: result.items.map((event) => event.toJSON()),
          page: result.page,
          limit: result.limit,
          totalItems: result.totalItems,
          totalPages: result.totalPages,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

