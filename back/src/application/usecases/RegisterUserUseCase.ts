import { UserRepositoryInterface } from "../../domain/interfaces/UserRepositoryInterface.js";
import { User } from "../../domain/entities/User.js";
import { generateSalt, hashPassword } from "../../utility/password.utility.js";
import { ValidationError } from "../../shared/errors/ValidationError.js";

export interface RegisterUserDTO {
  email: string;
  name: string;
  password: string;
  role?: string;
}

export interface RegisterUserResult {
  user: User;
}

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(dto: RegisterUserDTO): Promise<RegisterUserResult> {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(dto.password)) {
      throw new ValidationError(
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial (@$!%*?&)",
      );
    }

    const salt = await generateSalt();
    const hashedPassword = await hashPassword(dto.password, salt);

    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ValidationError("Erreur lors de l'inscription");
    }

    const user = new User({
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
      salt,
      role: dto.role || "participant",
    });

    const savedUser = await this.userRepository.save(user);

    return { user: savedUser };
  }
}

