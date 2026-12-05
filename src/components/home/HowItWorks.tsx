import type { ReactNode } from "react";
import type { SectionTone } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { SplitSection } from "./SplitSection";

type Stage = { name: string; body: string };

// TODO: client to confirm what happens at each stage.
const stages: Stage[] = [
  {
    name: "Application",
    body: "You tell us what has happened, and we have a first conversation.",
  },
  {
    name: "Engagement",
    body: "We check that we can act for you, and you review the agreement.",
  },
  {
    name: "Matter management",
    body: "We work on your matter and keep you up to date.",
  },
  {
    name: "Final consultation",
    body: "We go through the outcome and your final documents with you.",
  },
  {
    name: "Completion",
    body: "You receive your documents and final account, and the matter closes.",
  },
];

export function HowItWorks({ tone }: { tone?: SectionTone }): ReactNode {
  return (
    <SplitSection
      id="how-it-works"
      tone={tone}
      title="How it works"
      intro="Five stages, so you always know where you are and what comes next."
    >
      <ol>
        {stages.map((stage, index) => (
          <li
            key={stage.name}
            className="flex gap-6 border-t border-hairline py-6 md:gap-8"
          >
            {/* The list already announces the position. */}
            <span
              aria-hidden="true"
              className="w-6 shrink-0 font-serif text-h3 text-muted"
            >
              {index + 1}
            </span>
            <div>
              <Heading as="h3" variant="h3">
                {stage.name}
              </Heading>
              <Text className="mt-2 max-w-reading text-muted">
                {stage.body}
              </Text>
            </div>
          </li>
        ))}
      </ol>
    </SplitSection>
  );
}
