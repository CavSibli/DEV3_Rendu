import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export interface UserPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

export class JwtService {
  private readonly secret: string;
  private readonly defaultExpiration: string;

  constructor() {
    this.secret = process.env.JWT_SECRET ?? "";
    if (!this.secret) {
      this.secret = "dev_local_fallback_secret_change_me";
    }
    this.defaultExpiration = "1h";
  }

  generateToken(user: UserPayload, expiresIn?: string): string {
    const payload: UserPayload = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return jwt.sign(payload, this.secret, {
      expiresIn: expiresIn || this.defaultExpiration,
    });
  }

  verifyToken(token: string): UserPayload {
    return jwt.verify(token, this.secret) as UserPayload;
  }
}

