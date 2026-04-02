import type { HTMLAttributes } from "react";
import { clsx } from "clsx";

const variants = {
  default: "bg-primary-50 text-primary-700 ring-primary-200",
  neutral: "bg-neutral-100 text-neutral-700 ring-neutral-200",
  success: "bg-accent-50 text-accent-700 ring-accent-200",
} as const;

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
};

export function Badge({ variant = "default", className, children, ...props }: Props) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
