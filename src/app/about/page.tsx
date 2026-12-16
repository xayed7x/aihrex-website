import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ImageSlot } from "@/components/media/ImageSlot";
import { DoorsBand } from "@/components/practices/DoorsCta";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import { about } from "@/content/about";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "About | AIH Rex Legal International",
  description:
    "About AIH Rex Legal International, an Australian law firm for individuals and companies.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function AboutPage(): ReactNode {
  const { hero, story, values, people, trust } = about;

  return (
    <>
      <Container className="py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Heading variant="display" className="lg:col-span-7">
            {hero.title}
          </Heading>
          <Text
            variant="body-lg"
            className="max-w-reading text-muted lg:col-span-5"
          >
            {hero.intro}
          </Text>
        </div>
        {about.isPlaceholder && (
          <Text
            variant="small"
            className="mt-12 border-t border-hairline pt-6 text-muted lg:mt-16"
          >
            Placeholder content. The text on this page is waiting for client
            approval.
          </Text>
        )}
        <ImageSlot
          {...hero.image}
          priority
          sizes="(min-width: 75rem) 69rem, 100vw"
          className="mt-12"
        />
      </Container>

      <Section tone="paper" aria-labelledby="story-heading">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Heading id="story-heading" className="lg:col-span-4">
            {story.title}
          </Heading>
          <div className="max-w-reading space-y-6 lg:col-span-8">
            {story.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="body-lg">
                {paragraph}
              </Text>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section aria-labelledby="values-heading">
        <Reveal>
          <Heading id="values-heading">{values.title}</Heading>
          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
            {values.items.map((value) => (
              <li key={value.name} className="border-t border-hairline py-8">
                <Heading as="h3" variant="h3">
                  {value.name}
                </Heading>
                <Text className="mt-2 max-w-reading text-muted">
                  {value.body}
                </Text>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="paper" aria-labelledby="people-heading">
        <Reveal>
          <Heading id="people-heading">{people.title}</Heading>
          <Text className="mt-4 max-w-reading text-muted">{people.intro}</Text>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {people.profiles.map((person) => (
              <li key={person.id}>
                <Card className="h-full">
                  <ImageSlot
                    {...person.image}
                    emptyLabel="Photo to come"
                    sizes="(min-width: 64rem) 17rem, (min-width: 40rem) 50vw, 100vw"
                  />
                  <Heading as="h3" variant="h4" className="mt-6">
                    {person.name}
                  </Heading>
                  <Text className="mt-2 text-muted">{person.role}</Text>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section aria-labelledby="trust-heading">
        <Reveal>
          <Heading id="trust-heading">{trust.title}</Heading>
          <dl className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {trust.stats.map((stat) => (
              <div
                key={stat.label}
                // The label is first in the markup, and shown under the figure.
                className="flex flex-col-reverse justify-end gap-2 border-t border-hairline py-6"
              >
                <dt className="text-small text-muted">{stat.label}</dt>
                <dd className="font-serif text-h3">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <DoorsBand />
    </>
  );
}
