import { cn } from "../../utils/classNames";

export const Skeleton = ({ className }: { className?: string }) => {
  return <div className={cn("animate-pulse rounded-2xl bg-gray-100 dark:bg-white/8", className)} />;
};

