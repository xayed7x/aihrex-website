import type { ReactNode } from "react";
import { primaryAction } from "@/components/layout/navigation";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";

/** Closing invitation. Brass stays in the hero, so this button is ivory. */
export function FinalCta(): ReactNode {
  return (
    <Section
      tone="ink"
      aria-labelledby="final-heading"
      // The rule separates this band from the footer, which is also ink.
      className="border-b border-hairline"
    >
      <Reveal className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Heading id="final-heading" variant="h1" as="h2">
            Tell us what has happened
          </Heading>
          <Text variant="body-lg" className="mt-4 max-w-reading text-muted">
            You do not need legal language. Start in your own words.
          </Text>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Button
            href={primaryAction.href}
            variant="inverse"
            size="lg"
            className="w-full sm:w-auto"
          >
            {primaryAction.label}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
