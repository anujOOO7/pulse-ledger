import type { CategoryBreakdown, Summary, Transaction } from "../types/finance";

export const getCategories = (transactions: Transaction[]) => {
  const categories = new Set(transactions.map((transaction) => transaction.category));
  return ["All", ...Array.from(categories).sort()];
};

export const getHeroChange = (summary?: Summary) => {
  if (!summary) {
    return "A focused snapshot of your money this month.";
  }

  if (summary.savingsRate >= 35) {
    return "You are building strong savings momentum this month.";
  }

  if (summary.monthlySpending > summary.monthlyIncome) {
    return "Spending is outpacing income this month, so keep an eye on the top category.";
  }

  return "Your cash flow looks healthy and under control this month.";
};

export type CategoryInsight = {
  category: string;
  direction: "up" | "down" | "new";
  percentChange: number;
  currentAmount: number;
  previousAmount: number;
  message: string;
};

/**
 * Generates month-over-month category insights by comparing the current month's
 * spending breakdown to the previous month's spending (computed from all transactions).
 */
export const getCategoryInsights = (
  allTransactions: Transaction[],
  currentMonth: string,
  currentBreakdown: CategoryBreakdown[]
): CategoryInsight[] => {
  // Determine the previous month string (e.g. "2025-03" → "2025-02")
  const [year, month] = currentMonth.split("-").map(Number);
  const prevDate = new Date(year, month - 2, 1); // month-2 because JS months are 0-indexed
  const prevMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}`;

  // Compute previous month's category totals from all transactions
  const prevTotals: Record<string, number> = {};
  for (const t of allTransactions) {
    if (t.type === "expense" && t.date.startsWith(prevMonth)) {
      prevTotals[t.category] = (prevTotals[t.category] ?? 0) + t.amount;
    }
  }

  const insights: CategoryInsight[] = [];

  for (const item of currentBreakdown) {
    const prev = prevTotals[item.category] ?? 0;
    const curr = item.value;

    if (prev === 0) {
      // New category this month
      insights.push({
        category: item.category,
        direction: "new",
        percentChange: 100,
        currentAmount: curr,
        previousAmount: 0,
        message: `New spending on ${item.category} this month.`
      });
      continue;
    }

    const pct = Math.round(((curr - prev) / prev) * 100);
    if (Math.abs(pct) < 5) continue; // ignore tiny fluctuations

    const direction = pct > 0 ? "up" : "down";
    const absPct = Math.abs(pct);
    const verb = direction === "up" ? "more" : "less";

    insights.push({
      category: item.category,
      direction,
      percentChange: absPct,
      currentAmount: curr,
      previousAmount: prev,
      message: `You spent ${absPct}% ${verb} on ${item.category} vs last month.`
    });
  }

  // Sort: biggest changes first
  return insights.sort((a, b) => b.percentChange - a.percentChange).slice(0, 5);
};

