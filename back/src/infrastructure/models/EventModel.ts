import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface EventDocument extends Document {
  title: string;
  description: string;
  startDate: Date;
  endDate?: Date | null;
  venueId: string;
  capacity: number;
  price?: number | null;
  organizerId: string;
  categoryId: string;
  imageUrl?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: false },
    venueId: { type: String, required: true },
    capacity: { type: Number, required: true },
    price: { type: Number, required: false },
    organizerId: { type: String, required: true, index: true },
    categoryId: { type: String, required: true, index: true },
    imageUrl: { type: String, required: false },
  },
  {
    timestamps: true,
  },
);

export const EventModel: Model<EventDocument> =
  mongoose.models.Event || mongoose.model<EventDocument>("Event", EventSchema);

