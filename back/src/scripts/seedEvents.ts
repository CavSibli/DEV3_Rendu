import dotenv from "dotenv";
dotenv.config();

import { connectToMongo } from "../infrastructure/database/mongo-connection.js";
import { EventModel } from "../infrastructure/models/EventModel.js";

async function seedEvents() {
  try {
    await connectToMongo();

    const existingCount = await EventModel.countDocuments().exec();
    if (existingCount > 0) {
      console.log(`Seed: ${existingCount} events already present, skipping seeding.`);
      process.exit(0);
    }

    const now = new Date();

    const events = [
      {
        title: "Conférence JavaScript moderne",
        description: "Une journée pour découvrir les nouveautés de l'écosystème JS.",
        startDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
        venueId: "paris-center",
        capacity: 150,
        price: 49,
        organizerId: "seed-organizer",
        categoryId: "tech",
        imageUrl: null,
      },
      {
        title: "Atelier UX / UI",
        description: "Atelier pratique pour améliorer l'expérience utilisateur de vos apps.",
        startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
        venueId: "lyon-design-hub",
        capacity: 40,
        price: 0,
        organizerId: "seed-organizer",
        categoryId: "design",
        imageUrl: null,
      },
      {
        title: "Meetup Dev Fullstack",
        description: "Rencontre informelle entre développeurs fullstack pour échanger sur les bonnes pratiques.",
        startDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
        venueId: "remote",
        capacity: 200,
        price: 0,
        organizerId: "seed-organizer",
        categoryId: "community",
        imageUrl: null,
      },
    ];

    await EventModel.insertMany(events);

    console.log(`Seed: inserted ${events.length} demo events.`);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

void seedEvents();

