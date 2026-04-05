import { Card } from "../ui/Card";

export const InsightBanner = ({ insight }: { insight: string }) => {
  return (
    <Card className="flex items-start gap-4 border-l-4 border-l-coral">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-lg text-coral">
        ✦
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Smart Insight</p>
        <p className="mt-1 text-sm font-medium text-ink-900 dark:text-white">{insight}</p>
      </div>
    </Card>
  );
};
