import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Paper surface with a hairline border and a quiet shadow on hover. */
export function Card({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">): ReactNode {
  return (
    <div
      data-surface="light"
      className={cn(
        "rounded-md border border-hairline bg-paper p-6 transition-shadow hover:shadow-raised md:p-8",
        className,
      )}
      {...props}
    />
  );
}
