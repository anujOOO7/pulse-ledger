import type {
  SummaryResponse,
  Transaction,
  TransactionFilters,
  TransactionInput
} from "../models/transaction.js";

export interface TransactionRepository {
  list(filters?: TransactionFilters & { userId?: string }): Promise<Transaction[]>;
  create(input: TransactionInput & { userId: string }): Promise<Transaction>;
  remove(id: string, userId: string): Promise<void>;
  summary(month?: string, userId?: string): Promise<SummaryResponse>;
}

