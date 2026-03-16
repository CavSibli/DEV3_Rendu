import { Event } from "../../domain/entities/Event.js";
import { EventRepositoryInterface } from "../../domain/interfaces/EventRepositoryInterface.js";
import { EventModel } from "../../infrastructure/models/EventModel.js";

export interface PaginatedEventsResult {
  items: Event[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export class ListEventsPaginatedUseCase {
  constructor(private readonly eventRepository: EventRepositoryInterface) {}

  async execute(page: number = 1, limit: number = 10): Promise<PaginatedEventsResult> {
    const safePage = Math.max(1, page);
    const safeLimit = Math.max(1, Math.min(100, limit));

    const skip = (safePage - 1) * safeLimit;

    const [docs, totalItems] = await Promise.all([
      EventModel.find().sort({ startDate: "asc" }).skip(skip).limit(safeLimit).exec(),
      EventModel.countDocuments().exec(),
    ]);

    const items = docs.map(
      (doc) =>
        new Event({
          id: doc.id,
          title: doc.title,
          description: doc.description,
          startDate: doc.startDate,
          endDate: doc.endDate ?? undefined,
          venueId: doc.venueId,
          capacity: doc.capacity,
          price: doc.price ?? undefined,
          organizerId: doc.organizerId,
          categoryId: doc.categoryId,
          imageUrl: doc.imageUrl ?? undefined,
          createdAt: doc.createdAt,
          updatedAt: doc.updatedAt,
        }),
    );

    const totalPages = Math.ceil(totalItems / safeLimit);

    return {
      items,
      page: safePage,
      limit: safeLimit,
      totalItems,
      totalPages,
    };
  }
}

