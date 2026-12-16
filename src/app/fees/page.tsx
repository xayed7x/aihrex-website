import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/page/PageHero";
import { DoorsBand } from "@/components/practices/DoorsCta";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import { fees } from "@/content/fees";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Fees | AIH Rex Legal International",
  description:
    "How AIH Rex Legal International approaches fees, estimates and costs disclosure.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function FeesPage(): ReactNode {
  const { hero, approaches, disclosure } = fees;

  return (
    <>
      <PageHero
        {...hero}
        notice={
          fees.isPlaceholder &&
          "Placeholder content. No fees have been set here, and the text is waiting for client approval."
        }
      />

      <Section tone="paper" aria-labelledby="approaches-heading">
        <Reveal>
          <Heading id="approaches-heading">{approaches.title}</Heading>
          <ul className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-8">
            {approaches.items.map((item) => (
              <li key={item.name}>
                <Card className="flex h-full flex-col">
                  <Heading as="h3" variant="h3">
                    {item.name}
                  </Heading>
                  <Text className="mt-4 mb-8 text-muted">{item.body}</Text>
                  <Text className="mt-auto border-t border-hairline pt-6 font-medium">
                    {item.amount}
                  </Text>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section aria-labelledby="disclosure-heading">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Heading id="disclosure-heading" className="lg:col-span-4">
            {disclosure.title}
          </Heading>
          <div className="max-w-reading space-y-6 lg:col-span-8">
            {disclosure.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="body-lg">
                {paragraph}
              </Text>
            ))}
          </div>
        </Reveal>
      </Section>

      <DoorsBand />
    </>
  );
}
