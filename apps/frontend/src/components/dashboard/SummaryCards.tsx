import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/currency";
import type { Summary } from "../../types/finance";

const ITEMS = (s: Summary) => [
  {
    label: "Total Balance",
    value: formatCurrency(s.totalBalance),
    icon: "💰",
    valueClass: "text-ink-900 dark:text-white",
    badge: s.totalBalance >= 0 ? { text: "Positive", color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400" } : { text: "Negative", color: "bg-red-50 text-red-500 dark:bg-red-500/15 dark:text-red-400" }
  },
  {
    label: "Monthly Spend",
    value: formatCurrency(s.monthlySpending),
    icon: "📤",
    valueClass: "text-coral",
    badge: s.monthlySpending > s.monthlyIncome ? { text: "Over income", color: "bg-red-50 text-red-500 dark:bg-red-500/15 dark:text-red-400" } : { text: "Within budget", color: "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-white/50" }
  },
  {
    label: "Monthly Income",
    value: formatCurrency(s.monthlyIncome),
    icon: "📥",
    valueClass: "text-emerald-600 dark:text-emerald-400",
    badge: { text: "Earned", color: "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-white/50" }
  },
  {
    label: "Savings Rate",
    value: `${s.savingsRate}%`,
    icon: "🏦",
    valueClass: s.savingsRate >= 20 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500",
    badge: s.savingsRate >= 35
      ? { text: "Excellent", color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400" }
      : s.savingsRate >= 20
        ? { text: "On track", color: "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-white/50" }
        : { text: "Below target", color: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400" }
  }
];

export const SummaryCards = ({ summary }: { summary: Summary }) => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {ITEMS(summary).map((item) => (
      <Card key={item.label}>
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium text-gray-500 dark:text-white/50">{item.label}</p>
          <span className="text-xl">{item.icon}</span>
        </div>
        <p className={`mt-3 font-display text-2xl font-bold ${item.valueClass}`}>{item.value}</p>
        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${item.badge.color}`}>
          {item.badge.text}
        </span>
      </Card>
    ))}
  </div>
);
