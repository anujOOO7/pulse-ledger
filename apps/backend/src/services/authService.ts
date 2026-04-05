import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Pool } from "pg";
import { env } from "../config/env.js";
import {
  loginInputSchema,
  registerInputSchema,
  type AuthResponse,
  type LoginInput,
  type RegisterInput
} from "../models/user.js";
import { FileUserRepository } from "../repositories/fileUserRepository.js";
import { PostgresUserRepository } from "../repositories/postgresUserRepository.js";
import type { UserRepository } from "../repositories/userRepository.js";

const userRepository: UserRepository = env.databaseUrl
  ? new PostgresUserRepository(
      new Pool({
        connectionString: env.databaseUrl,
        ssl: env.nodeEnv === "production" ? { rejectUnauthorized: false } : false
      })
    )
  : new FileUserRepository();

const SALT_ROUNDS = 12;

const signToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: "30d" });

export const authService = {
  register: async (payload: unknown): Promise<AuthResponse> => {
    const { email, password } = registerInputSchema.parse(payload);

    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw Object.assign(new Error("An account with this email already exists."), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await userRepository.create(email, passwordHash);
    const token = signToken(user.id);

    return { token, user: { id: user.id, email: user.email } };
  },

  login: async (payload: unknown): Promise<AuthResponse> => {
    const { email, password } = loginInputSchema.parse(payload);

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw Object.assign(new Error("Invalid email or password."), { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw Object.assign(new Error("Invalid email or password."), { status: 401 });
    }

    const token = signToken(user.id);
    return { token, user: { id: user.id, email: user.email } };
  },

  me: async (userId: string) => {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw Object.assign(new Error("User not found."), { status: 404 });
    }
    return { id: user.id, email: user.email };
  }
};
