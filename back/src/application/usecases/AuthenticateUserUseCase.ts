import { UserRepositoryInterface } from "../../domain/interfaces/UserRepositoryInterface.js";
import { isValidPassword, generateSalt, hashPassword } from "../../utility/password.utility.js";
import { User } from "../../domain/entities/User.js";
import { AuthenticationError } from "../../shared/errors/AuthenticationError.js";

export interface AuthenticateUserDTO {
  email: string;
  password: string;
}

export interface AuthenticatedUserResult {
  user: User;
}

export class AuthenticateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(dto: AuthenticateUserDTO): Promise<AuthenticatedUserResult> {
    const user = await this.userRepository.findByEmail(dto.email);

    const dummySalt = await generateSalt();

    let isPasswordValid = false;

    if (user) {
      isPasswordValid = await isValidPassword(dto.password, user.password, user.salt);
    } else {
      await hashPassword(dto.password, dummySalt);
    }

    if (!user || !isPasswordValid) {
      throw new AuthenticationError("Identifiants invalides");
    }

    return { user };
  }
}

