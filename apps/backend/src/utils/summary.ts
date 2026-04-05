import type { SummaryResponse, Transaction } from "../models/transaction.js";
import { formatMonthLabel, getMonthKey } from "./date.js";

const round = (value: number) => Number(value.toFixed(2));

export const buildSummary = (transactions: Transaction[], month?: string): SummaryResponse => {
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
  const filteredMonth = month
    ? sorted.filter((transaction) => getMonthKey(transaction.date) === month)
    : sorted.filter((transaction) => getMonthKey(transaction.date) === getMonthKey(sorted[0]?.date ?? new Date().toISOString()));

  const totalBalance = round(
    sorted.reduce((total, transaction) => {
      return total + (transaction.type === "income" ? transaction.amount : -transaction.amount);
    }, 0)
  );

  const monthlyIncome = round(
    filteredMonth
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0)
  );

  const monthlySpending = round(
    filteredMonth
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0)
  );

  const savingsRate = monthlyIncome === 0 ? 0 : round(((monthlyIncome - monthlySpending) / monthlyIncome) * 100);

  const categoryMap = filteredMonth
    .filter((transaction) => transaction.type === "expense")
    .reduce<Map<string, number>>((map, transaction) => {
      map.set(transaction.category, (map.get(transaction.category) ?? 0) + transaction.amount);
      return map;
    }, new Map());

  const categoryBreakdown = [...categoryMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([category, value]) => ({
      category,
      value: round(value),
      percentage: monthlySpending === 0 ? 0 : round((value / monthlySpending) * 100)
    }));

  const monthMap = sorted.reduce<Map<string, { spending: number; income: number }>>((map, transaction) => {
    const key = getMonthKey(transaction.date);
    const current = map.get(key) ?? { spending: 0, income: 0 };
    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.spending += transaction.amount;
    }
    map.set(key, current);
    return map;
  }, new Map());

  const monthlyTrend = [...monthMap.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-6)
    .map(([monthKey, values]) => ({
      month: formatMonthLabel(monthKey),
      spending: round(values.spending),
      income: round(values.income)
    }));

  const latestMonthSpending = monthlyTrend[monthlyTrend.length - 1]?.spending ?? monthlySpending;
  const previousMonthSpending = monthlyTrend[monthlyTrend.length - 2]?.spending ?? latestMonthSpending;
  const diff = previousMonthSpending === 0 ? 0 : round(((latestMonthSpending - previousMonthSpending) / previousMonthSpending) * 100);

  const topCategory = categoryBreakdown[0]?.category ?? "spending";
  const insight =
    diff > 0
      ? `You spent ${Math.abs(diff)}% more on ${topCategory.toLowerCase()} compared with last month.`
      : diff < 0
        ? `Nice work. Your spending dropped ${Math.abs(diff)}% compared with last month.`
        : `Your ${topCategory.toLowerCase()} spend is steady month over month.`;

  return {
    totalBalance,
    monthlyIncome,
    monthlySpending,
    savingsRate,
    categoryBreakdown,
    monthlyTrend,
    recentTransactions: sorted.slice(0, 5),
    insight
  };
};

