import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { MonthlyTrendItem } from "../../types/finance";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/currency";

export const SpendingBarChart = ({ data }: { data: MonthlyTrendItem[] }) => {
  return (
    <Card className="h-[340px]">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Monthly trend</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">Income vs spend</h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-gray-400 dark:text-white/50">Income</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-coral" />
            <span className="text-gray-400 dark:text-white/50">Spend</span>
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} barCategoryGap="28%">
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
          />
          <Tooltip
            formatter={(value: number, name: string) => [
              formatCurrency(value),
              name === "income" ? "Income" : "Spending"
            ]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #f3f4f6",
              background: "#ffffff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              fontSize: 13
            }}
            cursor={{ fill: "rgba(0,0,0,0.03)" }}
          />
          <Bar dataKey="income" fill="#34d399" radius={[6, 6, 0, 0]} />
          <Bar dataKey="spending" fill="#ff6b4a" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};
