import { Pool } from "pg";
import type {
  SummaryResponse,
  Transaction,
  TransactionFilters,
  TransactionInput
} from "../models/transaction.js";
import { buildSummary } from "../utils/summary.js";
import type { TransactionRepository } from "./transactionRepository.js";

/*
  Required one-time migration:

  ALTER TABLE transactions
    ADD COLUMN IF NOT EXISTS user_id TEXT;
*/

type DbTransactionRow = {
  id: string;
  amount: string | number;
  type: "income" | "expense";
  category: string;
  date: string;
  notes: string | null;
  created_at: string;
  user_id: string | null;
};

const mapRow = (row: DbTransactionRow): Transaction => ({
  id: row.id,
  amount: Number(row.amount),
  type: row.type,
  category: row.category,
  date: row.date,
  notes: row.notes ?? "",
  createdAt: row.created_at,
  userId: row.user_id ?? undefined
});

export class PostgresTransactionRepository implements TransactionRepository {
  constructor(private readonly pool: Pool) {}

  async list(filters?: TransactionFilters & { userId?: string }): Promise<Transaction[]> {
    const values: (string | undefined)[] = [];
    const clauses: string[] = [];

    if (filters?.userId) {
      values.push(filters.userId);
      clauses.push(`user_id = $${values.length}`);
    }

    if (filters?.month) {
      values.push(`${filters.month}-%`);
      clauses.push(`date LIKE $${values.length}`);
    }

    if (filters?.category && filters.category !== "All") {
      values.push(filters.category);
      clauses.push(`category = $${values.length}`);
    }

    if (filters?.query?.trim()) {
      values.push(`%${filters.query.trim()}%`);
      clauses.push(
        `(notes ILIKE $${values.length} OR category ILIKE $${values.length} OR type ILIKE $${values.length})`
      );
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
    const { rows } = await this.pool.query<DbTransactionRow>(
      `SELECT id, amount, type, category, date, notes, created_at, user_id
       FROM transactions ${where} ORDER BY date DESC, created_at DESC`,
      values
    );
    return rows.map(mapRow);
  }

  async create(input: TransactionInput & { userId: string }): Promise<Transaction> {
    const { rows } = await this.pool.query<DbTransactionRow>(
      `INSERT INTO transactions (amount, type, category, date, notes, user_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, amount, type, category, date, notes, created_at, user_id`,
      [input.amount, input.type, input.category, input.date, input.notes ?? "", input.userId]
    );
    return mapRow(rows[0]);
  }

  async remove(id: string, userId: string): Promise<void> {
    const result = await this.pool.query(
      "DELETE FROM transactions WHERE id = $1 AND user_id = $2",
      [id, userId]
    );
    if (result.rowCount === 0) {
      throw new Error("Transaction not found");
    }
  }

  async summary(month?: string, userId?: string): Promise<SummaryResponse> {
    const where = userId ? "WHERE user_id = $1" : "";
    const values = userId ? [userId] : [];
    const { rows } = await this.pool.query<DbTransactionRow>(
      `SELECT id, amount, type, category, date, notes, created_at, user_id
       FROM transactions ${where} ORDER BY date DESC, created_at DESC`,
      values
    );
    return buildSummary(rows.map(mapRow), month);
  }
}
