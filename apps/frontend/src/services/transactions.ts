import type { Summary, Transaction, TransactionFilters, TransactionPayload } from "../types/finance";
import { api } from "./api";

type ApiResponse<T> = {
  data: T;
};

const buildQuery = (filters: Partial<TransactionFilters>) => {
  const searchParams = new URLSearchParams();

  if (filters.month) {
    searchParams.set("month", filters.month);
  }

  if (filters.category && filters.category !== "All") {
    searchParams.set("category", filters.category);
  }

  if (filters.query) {
    searchParams.set("query", filters.query);
  }

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
};

export const transactionService = {
  getTransactions: async (filters: Partial<TransactionFilters>) => {
    const response = await api<ApiResponse<Transaction[]>>(`/transactions${buildQuery(filters)}`);
    return response.data;
  },
  getSummary: async (month: string) => {
    const response = await api<ApiResponse<Summary>>(`/transactions/summary${month ? `?month=${month}` : ""}`);
    return response.data;
  },
  createTransaction: async (payload: TransactionPayload) => {
    const response = await api<ApiResponse<Transaction>>("/transactions", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return response.data;
  },
  deleteTransaction: async (id: string) => {
    await api<void>(`/transactions/${id}`, { method: "DELETE" });
  }
};

