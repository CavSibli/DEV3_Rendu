import { User } from "../../domain/entities/User.js";
import { UserRepositoryInterface } from "../../domain/interfaces/UserRepositoryInterface.js";
import { UserModel, type UserDocument } from "../models/UserModel.js";

export class UserRepositoryMongo implements UserRepositoryInterface {
  async findByEmail(email: string): Promise<User | null> {
    const doc = await UserModel.findOne({ email }).exec();
    if (!doc) {
      return null;
    }
    return this.mapToDomain(doc);
  }

  async findById(id: string): Promise<User | null> {
    const doc = await UserModel.findById(id).exec();
    if (!doc) {
      return null;
    }
    return this.mapToDomain(doc);
  }

  async save(user: User): Promise<User> {
    const created = await UserModel.create({
      email: user.email,
      name: user.name,
      role: user.role,
      password: user.password,
      salt: user.salt,
      otpSecret: user.otpSecret,
      otpEnabled: user.otpEnabled,
    });
    return this.mapToDomain(created);
  }

  async update(user: User): Promise<User> {
    if (!user.id) {
      throw new Error("L'ID est requis pour la mise à jour");
    }

    const updated = await UserModel.findByIdAndUpdate(
      user.id,
      {
        email: user.email,
        name: user.name,
        role: user.role,
        password: user.password,
        salt: user.salt,
        otpSecret: user.otpSecret,
        otpEnabled: user.otpEnabled,
      },
      { new: true },
    ).exec();

    if (!updated) {
      throw new Error("Utilisateur non trouvé pour la mise à jour");
    }

    return this.mapToDomain(updated);
  }

  private mapToDomain(doc: UserDocument): User {
    return new User({
      id: doc.id,
      email: doc.email,
      name: doc.name,
      role: doc.role,
      password: doc.password,
      salt: doc.salt,
      otpSecret: doc.otpSecret || undefined,
      otpEnabled: doc.otpEnabled ?? false,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }
}

