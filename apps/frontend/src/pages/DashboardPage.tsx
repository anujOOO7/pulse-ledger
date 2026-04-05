import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { transactionService } from "../services/transactions";
import { useFilterStore } from "../store/filterStore";
import { useBudgetStore } from "../store/budgetStore";
import { getHeroChange } from "../utils/analytics";
import { formatCurrency } from "../utils/currency";
import { formatMonthInput } from "../utils/date";
import { CategoryPieChart } from "../components/dashboard/CategoryPieChart";
import { InsightBanner } from "../components/dashboard/InsightBanner";
import { SpendingBarChart } from "../components/dashboard/SpendingBarChart";
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { BudgetAlerts } from "../components/features/BudgetAlerts";
import { BudgetSettings } from "../components/features/BudgetSettings";
import { InsightsPanel } from "../components/features/InsightsPanel";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Skeleton } from "../components/ui/Skeleton";
import { Card } from "../components/ui/Card";

export const DashboardPage = () => {
  const navigate = useNavigate();
  const month = useFilterStore((state) => state.month);
  const loadBudgets = useBudgetStore((s) => s.loadBudgets);

  // Hydrate budgets from localStorage
  useEffect(() => {
    loadBudgets();
  }, [loadBudgets]);

  const summaryQuery = useQuery({
    queryKey: ["summary", month],
    queryFn: () => transactionService.getSummary(month)
  });

  // All transactions for subscription detection & insights
  const allTransactionsQuery = useQuery({
    queryKey: ["transactions", "all"],
    queryFn: () => transactionService.getTransactions({})
  });

  const heroText = useMemo(() => getHeroChange(summaryQuery.data), [summaryQuery.data]);

  if (summaryQuery.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton className="h-32" key={index} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (summaryQuery.isError || !summaryQuery.data) {
    return (
      <ErrorState
        description="The dashboard could not load. Check the API and try again."
        onRetry={() => summaryQuery.refetch()}
        title="Dashboard unavailable"
      />
    );
  }

  const summary = summaryQuery.data;
  const allTransactions = allTransactionsQuery.data ?? [];

  return (
    <div className="space-y-4">
      {/* Hero Card */}
      <Card>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">{formatMonthInput(month)}</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-ink-900 dark:text-white">
              {formatCurrency(summary.totalBalance)}
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-white/50">{heroText}</p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400 dark:text-white/40">Spend</p>
              <p className="mt-1 font-display text-xl font-bold text-coral">{formatCurrency(summary.monthlySpending)}</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400 dark:text-white/40">Saved</p>
              <p className="mt-1 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">{summary.savingsRate}%</p>
            </div>
          </div>
        </div>
      </Card>

      <SummaryCards summary={summary} />
      <InsightBanner insight={summary.insight} />

      {/* Budget Alerts — only rendered when limits are set and exceeded */}
      {summary.categoryBreakdown.length > 0 && (
        <BudgetAlerts categoryBreakdown={summary.categoryBreakdown} />
      )}

      {summary.categoryBreakdown.length === 0 ? (
        <EmptyState
          actionLabel="Go add a transaction"
          description="You need at least one expense in the selected month to unlock analytics."
          onAction={() => navigate("/transactions")}
          title="No spending data yet"
        />
      ) : (
        <div className="space-y-4">
          <SectionHeader
            description="A clean look at the categories driving your monthly spending."
            eyebrow="Analytics"
            title="Understand what changed"
          />

          {/* Month-over-month Insights (Option B) */}
          {allTransactions.length > 0 && (
            <InsightsPanel
              allTransactions={allTransactions}
              currentMonth={month}
              categoryBreakdown={summary.categoryBreakdown}
            />
          )}

          <div className="grid gap-4 lg:grid-cols-2">
            <SpendingBarChart data={summary.monthlyTrend} />
            <CategoryPieChart data={summary.categoryBreakdown} />
          </div>

          {/* Budget Settings (Option C) */}
          <SectionHeader
            description="Set monthly spending limits per category and get alerted when you're close to exceeding them."
            eyebrow="Budget Controls"
            title="Manage your limits"
          />
          <BudgetSettings />
        </div>
      )}
    </div>
  );
};
