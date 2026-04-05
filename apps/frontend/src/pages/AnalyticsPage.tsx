import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CategoryPieChart } from "../components/dashboard/CategoryPieChart";
import { SpendingBarChart } from "../components/dashboard/SpendingBarChart";
import { InsightsPanel } from "../components/features/InsightsPanel";
import { Card } from "../components/ui/Card";
import { ErrorState } from "../components/ui/ErrorState";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Skeleton } from "../components/ui/Skeleton";
import { transactionService } from "../services/transactions";
import { useFilterStore } from "../store/filterStore";
import { formatCurrency } from "../utils/currency";

export const AnalyticsPage = () => {
  const month = useFilterStore((state) => state.month);

  const summaryQuery = useQuery({
    queryKey: ["summary", "analytics", month],
    queryFn: () => transactionService.getSummary(month)
  });

  const allTransactionsQuery = useQuery({
    queryKey: ["transactions", "all"],
    queryFn: () => transactionService.getTransactions({})
  });

  const topCategories = useMemo(() => summaryQuery.data?.categoryBreakdown.slice(0, 4) ?? [], [summaryQuery.data]);

  if (summaryQuery.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
        <Skeleton className="h-48" />
      </div>
    );
  }

  if (summaryQuery.isError || !summaryQuery.data) {
    return (
      <ErrorState
        description="Analytics could not be loaded from the backend."
        onRetry={() => summaryQuery.refetch()}
        title="Analytics unavailable"
      />
    );
  }

  const summary = summaryQuery.data;
  const allTransactions = allTransactionsQuery.data ?? [];

  return (
    <div className="space-y-4">
      <SectionHeader
        description="This view focuses on patterns, category mix, and signals that help you adjust faster."
        eyebrow="Analytics"
        title="See the story behind the numbers"
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <SpendingBarChart data={summary.monthlyTrend} />
        <CategoryPieChart data={summary.categoryBreakdown} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Top categories</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">Biggest expense buckets</h3>
          <div className="mt-5 space-y-5">
            {topCategories.map((item, index) => (
              <div key={item.category}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500 dark:bg-white/10 dark:text-white/60">
                      {index + 1}
                    </span>
                    <span className="font-semibold text-ink-900 dark:text-white">{item.category}</span>
                  </div>
                  <span className="text-gray-400 dark:text-white/50 tabular-nums">
                    {formatCurrency(item.value)} · {item.percentage}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-1.5 rounded-full bg-coral transition-all duration-500"
                    style={{ width: `${Math.min(item.percentage, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Key readout</p>
          <h3 className="mt-2 font-display text-lg font-semibold text-ink-900 dark:text-white leading-snug">{summary.insight}</h3>
          <p className="mt-3 text-sm text-gray-500 dark:text-white/50">
            A few smaller decisions inside the top category will shift your monthly outcome the fastest.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs text-gray-400 dark:text-white/40">This month</p>
              <p className="mt-1 font-display text-xl font-bold text-coral">
                {formatCurrency(summary.monthlySpending)}
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs text-gray-400 dark:text-white/40">Saved</p>
              <p className="mt-1 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {summary.savingsRate}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Month-over-month category insights */}
      {allTransactions.length > 0 && summary.categoryBreakdown.length > 0 && (
        <InsightsPanel
          allTransactions={allTransactions}
          currentMonth={month}
          categoryBreakdown={summary.categoryBreakdown}
        />
      )}
    </div>
  );
};
