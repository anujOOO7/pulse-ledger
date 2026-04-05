import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Transaction } from "../../types/finance";
import { transactionService } from "../../services/transactions";
import { detectSubscriptionIds } from "../../utils/subscriptions";
import { formatCurrency } from "../../utils/currency";
import { formatDateLabel } from "../../utils/date";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍕",
  Travel: "✈️",
  Rent: "🏠",
  Shopping: "🛍️",
  Bills: "⚡",
  Entertainment: "🎬",
  Health: "💊",
  Salary: "💼",
  Freelance: "💻",
  Other: "💡"
};

export const TransactionList = ({
  transactions,
  allTransactions
}: {
  transactions: Transaction[];
  allTransactions?: Transaction[];
}) => {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: transactionService.deleteTransaction,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["summary"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] })
      ]);
    }
  });

  // Detect subscriptions from all transactions (for accurate cross-month detection)
  const subscriptionIds = useMemo(
    () => detectSubscriptionIds(allTransactions ?? transactions),
    [allTransactions, transactions]
  );

  return (
    <Card className="p-0">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Ledger</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">All transactions</h3>
        </div>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500 dark:bg-white/10 dark:text-white/50">
          {transactions.length} items
        </span>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-white/10">
        {transactions.map((transaction) => {
          const icon = CATEGORY_ICONS[transaction.category] ?? "💰";
          const isRecurring = subscriptionIds.has(transaction.id);

          return (
            <div
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-gray-50 dark:hover:bg-white/3"
              key={transaction.id}
            >
              {/* Icon */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                  transaction.type === "income"
                    ? "bg-emerald-50 dark:bg-emerald-500/15"
                    : "bg-coral/8 dark:bg-coral/10"
                }`}
              >
                {icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-ink-900 dark:text-white">{transaction.category}</p>

                      {/* Subscription badge */}
                      {isRecurring && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                          ↺ Recurring
                        </span>
                      )}

                      {/* Type badge */}
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          transaction.type === "income"
                            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                            : "bg-red-50 text-red-500 dark:bg-red-500/15 dark:text-red-400"
                        }`}
                      >
                        {transaction.type === "income" ? "Income" : "Expense"}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-gray-400 dark:text-white/40">
                      {transaction.notes || "No notes"}
                    </p>
                  </div>

                  <p
                    className={`shrink-0 font-display text-base font-bold tabular-nums ${
                      transaction.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-coral"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "−"}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-400 dark:text-white/30">
                    {formatDateLabel(transaction.date)}
                  </span>
                  <Button
                    className="px-3 py-1.5 text-xs opacity-0 transition-opacity group-hover:opacity-100"
                    onClick={() => deleteMutation.mutate(transaction.id)}
                    type="button"
                    variant="danger"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
