import { useMemo } from "react";
import type { CategoryBreakdown, Transaction } from "../../types/finance";
import { getCategoryInsights } from "../../utils/analytics";
import { formatCurrency } from "../../utils/currency";
import { Card } from "../ui/Card";

type Props = {
  allTransactions: Transaction[];
  currentMonth: string;
  categoryBreakdown: CategoryBreakdown[];
};

export const InsightsPanel = ({ allTransactions, currentMonth, categoryBreakdown }: Props) => {
  const insights = useMemo(
    () => getCategoryInsights(allTransactions, currentMonth, categoryBreakdown),
    [allTransactions, currentMonth, categoryBreakdown]
  );

  if (insights.length === 0) return null;

  return (
    <Card className="overflow-hidden">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral/10 text-lg">
          💡
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Smart Insights</p>
          <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Month-over-month changes</h3>
        </div>
      </div>

      <div className="space-y-2">
        {insights.map((insight) => (
          <div
            key={insight.category}
            className={`flex items-center gap-4 rounded-xl px-4 py-3 ${
              insight.direction === "up"
                ? "bg-red-50 dark:bg-red-500/10"
                : insight.direction === "down"
                  ? "bg-emerald-50 dark:bg-emerald-500/10"
                  : "bg-amber-50 dark:bg-amber-500/10"
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                insight.direction === "up"
                  ? "bg-red-100 text-red-500 dark:bg-red-500/20 dark:text-red-400"
                  : insight.direction === "down"
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                    : "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
              }`}
            >
              {insight.direction === "up" ? "↑" : insight.direction === "down" ? "↓" : "✦"}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink-900 dark:text-white">{insight.message}</p>
              <p className="mt-0.5 text-xs text-gray-400 dark:text-white/50">
                {insight.previousAmount > 0
                  ? `${formatCurrency(insight.previousAmount)} → ${formatCurrency(insight.currentAmount)}`
                  : formatCurrency(insight.currentAmount)}
              </p>
            </div>

            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                insight.direction === "up"
                  ? "bg-red-100 text-red-500 dark:bg-red-500/20 dark:text-red-400"
                  : insight.direction === "down"
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                    : "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
              }`}
            >
              {insight.direction === "new" ? "NEW" : `${insight.percentChange}%`}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};
