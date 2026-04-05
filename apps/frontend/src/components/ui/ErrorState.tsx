import { Button } from "./Button";
import { Card } from "./Card";

export const ErrorState = ({
  title,
  description,
  onRetry
}: {
  title: string;
  description: string;
  onRetry?: () => void;
}) => {
  return (
    <Card>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Something broke</p>
      <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-ink-500 dark:text-white/70">{description}</p>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </Card>
  );
};

