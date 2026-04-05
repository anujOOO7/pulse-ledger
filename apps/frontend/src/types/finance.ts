export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  notes: string;
  createdAt: string;
};

export type CategoryBreakdown = {
  category: string;
  value: number;
  percentage: number;
};

export type MonthlyTrendItem = {
  month: string;
  spending: number;
  income: number;
};

export type Summary = {
  totalBalance: number;
  monthlyIncome: number;
  monthlySpending: number;
  savingsRate: number;
  categoryBreakdown: CategoryBreakdown[];
  monthlyTrend: MonthlyTrendItem[];
  recentTransactions: Transaction[];
  insight: string;
};

export type TransactionFilters = {
  month: string;
  category: string;
  query: string;
};

export type TransactionPayload = {
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  notes: string;
};

