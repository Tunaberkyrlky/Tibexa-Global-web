import type { HTMLAttributes } from "react";
import { clsx } from "clsx";

type Props = HTMLAttributes<HTMLDivElement>;

export function Card({ className, children, ...props }: Props) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-neutral-200/60 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
