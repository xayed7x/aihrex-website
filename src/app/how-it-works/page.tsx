import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/page/PageHero";
import { DoorsBand } from "@/components/practices/DoorsCta";
import { PracticeFaq } from "@/components/practices/PracticeFaq";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import { howItWorks } from "@/content/how-it-works";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "How it works | AIH Rex Legal International",
  description:
    "What to expect when you work with AIH Rex Legal International, from your first enquiry to the end of your matter.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function HowItWorksPage(): ReactNode {
  const { hero, steps, faq } = howItWorks;

  return (
    <>
      <PageHero
        {...hero}
        notice={
          howItWorks.isPlaceholder &&
          "Placeholder content. The text on this page is waiting for client approval."
        }
      />

      <Section tone="paper" aria-labelledby="steps-heading">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Heading id="steps-heading" className="lg:col-span-4">
            {steps.title}
          </Heading>
          <ol className="lg:col-span-8">
            {steps.items.map((step, index) => (
              <li
                key={step.name}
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
                    {step.name}
                  </Heading>
                  <Text className="mt-2 max-w-reading text-muted">
                    {step.body}
                  </Text>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section aria-labelledby="faq-heading">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Heading id="faq-heading" className="lg:col-span-4">
            {faq.title}
          </Heading>
          <div className="lg:col-span-8">
            <PracticeFaq items={faq.items} />
          </div>
        </Reveal>
      </Section>

      <DoorsBand />
    </>
  );
}
