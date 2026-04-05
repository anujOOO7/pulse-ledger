import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { User } from "../models/user.js";
import type { UserRepository } from "./userRepository.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "../../data/users.json");

const ensureFile = async () => {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, "[]", "utf8");
  }
};

const readUsers = async (): Promise<User[]> => {
  await ensureFile();
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as User[];
};

const writeUsers = async (users: User[]) => {
  await fs.writeFile(dataPath, JSON.stringify(users, null, 2), "utf8");
};

export class FileUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const users = await readUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
  }

  async findById(id: string): Promise<User | null> {
    const users = await readUsers();
    return users.find((u) => u.id === id) ?? null;
  }

  async create(email: string, passwordHash: string): Promise<User> {
    const users = await readUsers();
    const user: User = {
      id: `usr_${crypto.randomUUID()}`,
      email: email.toLowerCase(),
      passwordHash,
      createdAt: new Date().toISOString()
    };
    users.push(user);
    await writeUsers(users);
    return user;
  }
}
