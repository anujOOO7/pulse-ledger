import { Button } from "./Button";
import { Card } from "./Card";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const EmptyState = ({ title, description, actionLabel, onAction }: EmptyStateProps) => {
  return (
    <Card className="text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-2xl dark:bg-white/10">
        📭
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-white/50">{description}</p>
      {actionLabel && onAction ? (
        <Button className="mt-5 w-full" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </Card>
  );
};

