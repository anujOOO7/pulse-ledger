import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "../../utils/classNames";

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> & {
  variant?: "primary" | "ghost" | "danger";
};

export const Button = ({ children, className, variant = "primary", ...props }: ButtonProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-coral/30 disabled:cursor-not-allowed disabled:opacity-50",
      variant === "primary" &&
        "bg-coral text-white shadow-sm hover:bg-coral/90 active:scale-[0.98] dark:bg-coral dark:text-white dark:hover:bg-coral/90",
      variant === "ghost" &&
        "border border-gray-200 bg-white text-ink-700 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10",
      variant === "danger" &&
        "bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20",
      className
    )}
    {...props}
  >
    {children}
  </button>
);
