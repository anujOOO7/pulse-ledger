import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type {
  SummaryResponse,
  Transaction,
  TransactionFilters,
  TransactionInput
} from "../models/transaction.js";
import { seedTransactions } from "../data/seedTransactions.js";
import { getMonthKey } from "../utils/date.js";
import { buildSummary } from "../utils/summary.js";
import type { TransactionRepository } from "./transactionRepository.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "../../data/transactions.json");

const ensureDataFile = async () => {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, JSON.stringify(seedTransactions, null, 2), "utf8");
  }
};

const readTransactions = async (): Promise<Transaction[]> => {
  await ensureDataFile();
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as Transaction[];
};

const writeTransactions = async (transactions: Transaction[]) => {
  await fs.writeFile(dataPath, JSON.stringify(transactions, null, 2), "utf8");
};

const applyFilters = (
  transactions: Transaction[],
  filters?: TransactionFilters & { userId?: string }
) => {
  return transactions.filter((t) => {
    // Strict user isolation — only show transactions owned by this user
    if (filters?.userId !== undefined && t.userId !== filters.userId) return false;

    const matchesMonth = filters?.month ? getMonthKey(t.date) === filters.month : true;
    const matchesCategory =
      filters?.category && filters.category !== "All" ? t.category === filters.category : true;
    const q = filters?.query?.trim().toLowerCase();
    const matchesQuery = q
      ? [t.notes, t.category, t.type].some((v) => v.toLowerCase().includes(q))
      : true;

    return matchesMonth && matchesCategory && matchesQuery;
  });
};

export class FileTransactionRepository implements TransactionRepository {
  async list(filters?: TransactionFilters & { userId?: string }): Promise<Transaction[]> {
    const transactions = await readTransactions();
    return applyFilters(transactions, filters).sort((a, b) => b.date.localeCompare(a.date));
  }

  async create(input: TransactionInput & { userId: string }): Promise<Transaction> {
    const transactions = await readTransactions();
    const next: Transaction = {
      id: `txn_${crypto.randomUUID()}`,
      amount: input.amount,
      type: input.type,
      category: input.category,
      date: input.date,
      notes: input.notes ?? "",
      createdAt: new Date().toISOString(),
      userId: input.userId
    };
    transactions.unshift(next);
    await writeTransactions(transactions);
    return next;
  }

  async remove(id: string, userId: string): Promise<void> {
    const transactions = await readTransactions();
    // Only delete a transaction that belongs to this user
    const next = transactions.filter((t) => !(t.id === id && t.userId === userId));
    if (next.length === transactions.length) {
      throw new Error("Transaction not found");
    }
    await writeTransactions(next);
  }

  async summary(month?: string, userId?: string): Promise<SummaryResponse> {
    const transactions = await readTransactions();
    // Strictly scope to this user's own transactions only
    const scoped = userId ? transactions.filter((t) => t.userId === userId) : transactions;
    return buildSummary(scoped, month);
  }
}
