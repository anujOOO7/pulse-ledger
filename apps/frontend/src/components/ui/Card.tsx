import type { PropsWithChildren } from "react";
import { cn } from "../../utils/classNames";

type CardProps = PropsWithChildren<{ className?: string }>;

export const Card = ({ children, className }: CardProps) => (
  <section
    className={cn(
      "rounded-2xl border border-gray-100 bg-white p-5 shadow-card dark:border-white/[0.07] dark:bg-panel",
      className
    )}
  >
    {children}
  </section>
);
