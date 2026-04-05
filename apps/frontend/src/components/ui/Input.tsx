import type { InputHTMLAttributes } from "react";
import { cn } from "../../utils/classNames";

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none placeholder:text-gray-400 transition focus:border-coral focus:ring-2 focus:ring-coral/15 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/25 dark:focus:border-coral/70",
      className
    )}
    {...props}
  />
);
