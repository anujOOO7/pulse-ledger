import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { CategoryBreakdown } from "../../types/finance";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/currency";

const COLORS = ["#ff6b4a", "#34d399", "#f59e0b", "#6366f1", "#14b8a6", "#ec4899", "#0ea5e9", "#84cc16"];

export const CategoryPieChart = ({ data }: { data: CategoryBreakdown[] }) => {
  return (
    <Card className="h-[340px]">
      <div className="mb-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Category split</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">Where your money goes</h3>
      </div>

      <div className="flex h-[260px] items-center gap-4">
        <ResponsiveContainer width="55%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="category"
              innerRadius={62}
              outerRadius={96}
              paddingAngle={3}
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #f3f4f6",
                background: "#ffffff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                fontSize: 13
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex-1 space-y-2 overflow-hidden">
          {data.slice(0, 6).map((item, index) => (
            <div key={item.category} className="flex items-center gap-2 text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: COLORS[index % COLORS.length] }}
              />
              <span className="truncate font-semibold text-ink-700 dark:text-white/80">{item.category}</span>
              <span className="ml-auto shrink-0 text-ink-400 dark:text-white/40">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
