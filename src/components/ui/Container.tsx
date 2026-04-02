import type { HTMLAttributes } from "react";
import { clsx } from "clsx";

type Props = HTMLAttributes<HTMLDivElement>;

export function Container({ className, children, ...props }: Props) {
  return (
    <div
      className={clsx("mx-auto w-full max-w-[1200px] px-4 sm:px-5 lg:px-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}
