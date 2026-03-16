import { AppError } from "./AppError.js";

export class AuthenticationError extends AppError {
  constructor(message = "Identifiants invalides", code?: string) {
    super(message, 401, true, code);
  }
}

