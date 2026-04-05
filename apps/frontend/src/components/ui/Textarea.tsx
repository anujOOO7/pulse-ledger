import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/classNames";

export const Textarea = ({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-ink-700 outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/15 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/25",
        className
      )}
      {...props}
    />
  );
};

