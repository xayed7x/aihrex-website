import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type SectionTone = "ivory" | "paper" | "ink";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
};

// Ink gets its colours from data-surface, so it needs no classes.
const tones: Record<SectionTone, string> = {
  ivory: "bg-ivory",
  paper: "bg-paper",
  ink: "",
};

/** A full-width band with the section spacing and a contained body. */
export function Section({
  tone = "ivory",
  className,
  children,
  ...props
}: SectionProps): ReactNode {
  return (
    <section
      data-surface={tone === "ink" ? "ink" : undefined}
      className={cn("py-section", tones[tone], className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
