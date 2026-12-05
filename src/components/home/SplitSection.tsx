import type { ReactNode } from "react";
import { Section, type SectionTone } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";

type SplitSectionProps = {
  id: string;
  title: string;
  intro?: string;
  tone?: SectionTone;
  children: ReactNode;
};

/** Editorial layout: heading on the left, content on the right from `lg`. */
export function SplitSection({
  id,
  title,
  intro,
  tone,
  children,
}: SplitSectionProps): ReactNode {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} tone={tone} aria-labelledby={headingId}>
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          {/* Focusable so that in-page jumps move keyboard focus here. */}
          <Heading id={headingId} tabIndex={-1}>
            {title}
          </Heading>
          {intro && (
            <Text className="mt-4 max-w-reading text-muted">{intro}</Text>
          )}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </Reveal>
    </Section>
  );
}
