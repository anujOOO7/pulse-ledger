import { z } from "zod";

export const transactionTypeSchema = z.enum(["income", "expense"]);

export const transactionSchema = z.object({
  id: z.string(),
  amount: z.number().positive(),
  type: transactionTypeSchema,
  category: z.string().min(2).max(40),
  date: z.string(),
  notes: z.string().max(160).optional().default(""),
  createdAt: z.string(),
  userId: z.string().optional()
});

export const transactionInputSchema = z.object({
  amount: z.coerce.number().positive("Amount must be greater than zero."),
  type: transactionTypeSchema,
  category: z.string().min(2, "Category is required.").max(40),
  date: z.string().min(1, "Date is required."),
  notes: z.string().max(160, "Notes must be 160 characters or less.").optional().default("")
});

export type Transaction = z.infer<typeof transactionSchema>;
export type TransactionInput = z.infer<typeof transactionInputSchema>;

export type TransactionFilters = {
  month?: string;
  category?: string;
  query?: string;
};

export type SummaryResponse = {
  totalBalance: number;
  monthlyIncome: number;
  monthlySpending: number;
  savingsRate: number;
  categoryBreakdown: Array<{
    category: string;
    value: number;
    percentage: number;
  }>;
  monthlyTrend: Array<{
    month: string;
    spending: number;
    income: number;
  }>;
  recentTransactions: Transaction[];
  insight: string;
};

