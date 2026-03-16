import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { json } from "express";
import { connectToMongo } from "../infrastructure/database/mongo-connection.js";
import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware.js";
import { authRoutes } from "./routes/auth.routes.js";
import { eventRoutes } from "./routes/event.routes.js";
import { dashboardRoutes } from "./routes/dashboard.routes.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(errorHandlerMiddleware);

connectToMongo().catch((err) => {
  console.error("Failed to connect to MongoDB", err);
});

