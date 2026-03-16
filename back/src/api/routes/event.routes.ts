import { Router } from "express";
import { EventController } from "../controllers/EventController.js";
import { CreateEventUseCase } from "../../application/usecases/CreateEventUseCase.js";
import { ListEventsPaginatedUseCase } from "../../application/usecases/ListEventsPaginatedUseCase.js";
import { EventRepositoryMongo } from "../../infrastructure/repositories/EventRepositoryMongo.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const router = Router();

const eventRepository = new EventRepositoryMongo();
const createEventUseCase = new CreateEventUseCase(eventRepository);
const listEventsPaginatedUseCase = new ListEventsPaginatedUseCase(eventRepository);

const eventController = new EventController(createEventUseCase, listEventsPaginatedUseCase);

router.post("/", authenticationMiddleware, (req, res, next) =>
  eventController.create(req, res, next),
);

router.get("/", authenticationMiddleware, (req, res, next) => eventController.list(req, res, next));

export { router as eventRoutes };

