import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TextVariant = "eyebrow" | "body-lg" | "body" | "small";

type TextProps<T extends ElementType> = {
  as?: T;
  variant?: TextVariant;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "variant">;

// The eyebrow stays in sentence case: no uppercase labels.
const variants: Record<TextVariant, string> = {
  eyebrow: "text-small font-medium text-muted",
  "body-lg": "text-body-lg",
  body: "text-body",
  small: "text-small",
};

/** Sans body text mapped to the type scale. */
export function Text<T extends ElementType = "p">({
  as,
  variant = "body",
  className,
  ...props
}: TextProps<T>): ReactNode {
  const Component: ElementType = as ?? "p";
  // font-sans keeps it sans even when rendered as a heading element.
  return (
    <Component
      className={cn("font-sans", variants[variant], className)}
      {...props}
    />
  );
}
