import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { DoorsBand } from "@/components/practices/DoorsCta";
import { PracticeCard } from "@/components/practices/PracticeCard";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import { practiceGroups, practices } from "@/content/practices";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Practices | AIH Rex Legal International",
  description:
    "Legal help for individuals and businesses, in Australia and abroad, across six practice areas.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function PracticesPage(): ReactNode {
  return (
    <>
      <Container className="py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          {/* TODO: client to confirm the headline and supporting line */}
          <Heading variant="display" className="lg:col-span-7">
            Find the right kind of help
          </Heading>
          <Text
            variant="body-lg"
            className="max-w-reading text-muted lg:col-span-5"
          >
            Six practice areas, for people and companies in Australia and
            abroad. Choose the one closest to your situation.
          </Text>
        </div>
        {practices.some((practice) => practice.isPlaceholder) && (
          <Text
            variant="small"
            className="mt-12 border-t border-hairline pt-6 text-muted lg:mt-16"
          >
            Placeholder content. The descriptions below are waiting for
            client-approved text.
          </Text>
        )}
      </Container>

      {practiceGroups.map((group, index) => {
        const headingId = `${group.id}-heading`;
        return (
          <Section
            key={group.id}
            id={group.id}
            tone={index % 2 === 0 ? "paper" : "ivory"}
            aria-labelledby={headingId}
          >
            <Reveal>
              <Heading id={headingId}>{group.title}</Heading>
              <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {practices
                  .filter((practice) => practice.group === group.id)
                  .map((practice) => (
                    <li key={practice.slug}>
                      <PracticeCard practice={practice} />
                    </li>
                  ))}
              </ul>
            </Reveal>
          </Section>
        );
      })}

      <DoorsBand />
    </>
  );
}
