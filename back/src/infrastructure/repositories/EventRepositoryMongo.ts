import { Event } from "../../domain/entities/Event.js";
import { EventRepositoryInterface } from "../../domain/interfaces/EventRepositoryInterface.js";
import { EventModel, type EventDocument } from "../models/EventModel.js";

export class EventRepositoryMongo implements EventRepositoryInterface {
  async save(event: Event): Promise<Event> {
    const created = await EventModel.create({
      title: event.title,
      description: event.description,
      startDate: event.startDate,
      endDate: event.endDate ?? null,
      venueId: event.venueId,
      capacity: event.capacity,
      price: event.price ?? null,
      organizerId: event.organizerId,
      categoryId: event.categoryId,
      imageUrl: event.imageUrl ?? null,
    });
    return this.mapToDomain(created);
  }

  async findById(id: string): Promise<Event | null> {
    const doc = await EventModel.findById(id).exec();
    if (!doc) {
      return null;
    }
    return this.mapToDomain(doc);
  }

  async findAll(): Promise<Event[]> {
    const docs = await EventModel.find().sort({ startDate: "asc" }).exec();
    return docs.map((doc) => this.mapToDomain(doc));
  }

  async update(event: Event): Promise<Event> {
    const updated = await EventModel.findByIdAndUpdate(
      event.id,
      {
        title: event.title,
        description: event.description,
        startDate: event.startDate,
        endDate: event.endDate ?? null,
        venueId: event.venueId,
        capacity: event.capacity,
        price: event.price ?? null,
        organizerId: event.organizerId,
        categoryId: event.categoryId,
        imageUrl: event.imageUrl ?? null,
      },
      { new: true },
    ).exec();

    if (!updated) {
      throw new Error("Événement non trouvé pour la mise à jour");
    }

    return this.mapToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await EventModel.findByIdAndDelete(id).exec();
  }

  async findByOrganizerId(organizerId: string): Promise<Event[]> {
    const docs = await EventModel.find({ organizerId })
      .sort({ startDate: "asc" })
      .exec();
    return docs.map((doc) => this.mapToDomain(doc));
  }

  async findByCategoryId(categoryId: string): Promise<Event[]> {
    const docs = await EventModel.find({ categoryId })
      .sort({ startDate: "asc" })
      .exec();
    return docs.map((doc) => this.mapToDomain(doc));
  }

  private mapToDomain(doc: EventDocument): Event {
    return new Event({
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
    });
  }
}

