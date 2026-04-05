import { Pool } from "pg";
import type { User } from "../models/user.js";
import type { UserRepository } from "./userRepository.js";

/*
  Required migration (run once against your database):

  CREATE TABLE IF NOT EXISTS users (
    id          TEXT        PRIMARY KEY DEFAULT 'usr_' || gen_random_uuid(),
    email       TEXT        NOT NULL UNIQUE,
    password_hash TEXT      NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  ALTER TABLE transactions
    ADD COLUMN IF NOT EXISTS user_id TEXT REFERENCES users(id);
*/

type DbUserRow = {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
};

const mapRow = (row: DbUserRow): User => ({
  id: row.id,
  email: row.email,
  passwordHash: row.password_hash,
  createdAt: row.created_at
});

export class PostgresUserRepository implements UserRepository {
  constructor(private readonly pool: Pool) {}

  async findByEmail(email: string): Promise<User | null> {
    const { rows } = await this.pool.query<DbUserRow>(
      "SELECT id, email, password_hash, created_at FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }

  async findById(id: string): Promise<User | null> {
    const { rows } = await this.pool.query<DbUserRow>(
      "SELECT id, email, password_hash, created_at FROM users WHERE id = $1",
      [id]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }

  async create(email: string, passwordHash: string): Promise<User> {
    const { rows } = await this.pool.query<DbUserRow>(
      `INSERT INTO users (id, email, password_hash)
       VALUES ('usr_' || gen_random_uuid(), $1, $2)
       RETURNING id, email, password_hash, created_at`,
      [email.toLowerCase(), passwordHash]
    );
    return mapRow(rows[0]);
  }
}
