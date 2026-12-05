import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type HeadingVariant = "display" | "h1" | "h2" | "h3" | "h4";

type HeadingProps<T extends ElementType> = {
  as?: T;
  variant?: HeadingVariant;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "variant">;

const variants: Record<HeadingVariant, string> = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
};

/**
 * Serif heading. `variant` sets the size; `as` sets the element, so the
 * document outline can differ from the look. "display" renders an h1.
 */
export function Heading<T extends ElementType = "h2">({
  as,
  variant = "h2",
  className,
  ...props
}: HeadingProps<T>): ReactNode {
  const Component: ElementType =
    as ?? (variant === "display" ? "h1" : variant);
  return (
    <Component
      className={cn("font-serif text-balance", variants[variant], className)}
      {...props}
    />
  );
}
