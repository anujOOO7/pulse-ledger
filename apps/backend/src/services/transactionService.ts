import { Pool } from "pg";
import { env } from "../config/env.js";
import { transactionInputSchema, type TransactionFilters } from "../models/transaction.js";
import { FileTransactionRepository } from "../repositories/fileTransactionRepository.js";
import { PostgresTransactionRepository } from "../repositories/postgresTransactionRepository.js";
import type { TransactionRepository } from "../repositories/transactionRepository.js";

const repository: TransactionRepository = env.databaseUrl
  ? new PostgresTransactionRepository(
      new Pool({
        connectionString: env.databaseUrl,
        ssl: env.nodeEnv === "production" ? { rejectUnauthorized: false } : false
      })
    )
  : new FileTransactionRepository();

export const transactionService = {
  list: async (filters?: TransactionFilters & { userId?: string }) =>
    repository.list(filters),

  create: async (payload: unknown, userId: string) => {
    const input = transactionInputSchema.parse(payload);
    return repository.create({ ...input, userId });
  },

  remove: async (id: string, userId: string) => repository.remove(id, userId),

  summary: async (month?: string, userId?: string) => repository.summary(month, userId)
};
