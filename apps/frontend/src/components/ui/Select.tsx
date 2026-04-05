import type { SelectHTMLAttributes } from "react";
import { cn } from "../../utils/classNames";

export const Select = ({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => {
  return (
    <select
      className={cn(
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-ink-700 outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/15 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-white",
        className
      )}
      {...props}
    />
  );
};

