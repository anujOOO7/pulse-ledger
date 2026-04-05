import type { CategoryBreakdown } from "../../types/finance";
import { useBudgetStore } from "../../store/budgetStore";
import { formatCurrency } from "../../utils/currency";
import { Card } from "../ui/Card";

type Props = {
  categoryBreakdown: CategoryBreakdown[];
};

export const BudgetAlerts = ({ categoryBreakdown }: Props) => {
  const budgets = useBudgetStore((s) => s.budgets);

  const alerts = categoryBreakdown
    .filter((item) => budgets[item.category] !== undefined)
    .map((item) => {
      const limit = budgets[item.category];
      const pct = Math.round((item.value / limit) * 100);
      const exceeded = pct >= 100;
      const warning = pct >= 80 && pct < 100;
      return { ...item, limit, pct, exceeded, warning };
    })
    .filter((item) => item.warning || item.exceeded)
    .sort((a, b) => b.pct - a.pct);

  if (alerts.length === 0) return null;

  return (
    <Card className="border-l-4 border-l-amber-400">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-lg dark:bg-amber-500/15">
          ⚠️
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            Budget Alerts
          </p>
          <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">
            {alerts.filter((a) => a.exceeded).length} limit{alerts.filter((a) => a.exceeded).length !== 1 ? "s" : ""}{" "}
            exceeded
          </h3>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.category}>
            <div className="flex items-center justify-between text-sm mb-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink-900 dark:text-white">{alert.category}</span>
                {alert.exceeded ? (
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-500 dark:bg-red-500/15 dark:text-red-400">OVER LIMIT</span>
                ) : (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">WARNING</span>
                )}
              </div>
              <span className="text-gray-400 dark:text-white/50 font-medium tabular-nums">
                {formatCurrency(alert.value)} / {formatCurrency(alert.limit)}
              </span>
            </div>
            <div className="h-2 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  alert.exceeded ? "bg-coral" : "bg-amber-400"
                }`}
                style={{ width: `${Math.min(alert.pct, 100)}%` }}
              />
            </div>
            <p className="mt-1 text-right text-xs text-gray-400 dark:text-white/40">
              {alert.pct}% of budget used
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};
