import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { DoorsSidebar } from "@/components/practices/DoorsCta";
import { PracticeCard } from "@/components/practices/PracticeCard";
import { PracticeFaq } from "@/components/practices/PracticeFaq";
import { PracticeImage } from "@/components/practices/PracticeImage";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import {
  getPractice,
  practiceGroups,
  practices,
  relatedPractices,
} from "@/content/practices";

export function generateStaticParams(): { slug: string }[] {
  return practices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/practices/[slug]">): Promise<Metadata> {
  const practice = getPractice((await params).slug);
  if (!practice) return {};

  return {
    title: `${practice.title} | AIH Rex Legal International`,
    description: practice.summary,
    // Indexed only once the client has approved this practice's text.
    robots: practice.isPlaceholder ? { index: false, follow: false } : null,
  };
}

export default async function PracticePage({
  params,
}: PageProps<"/practices/[slug]">): Promise<ReactNode> {
  const practice = getPractice((await params).slug);
  if (!practice) notFound();

  const group = practiceGroups.find((item) => item.id === practice.group);
  const related = relatedPractices(practice);

  return (
    <>
      <Container className="pt-6 pb-16 md:pb-24">
        <Link
          href="/practices"
          className="inline-flex min-h-12 items-center gap-2 text-small underline-offset-4 hover:underline"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          All practices
        </Link>
        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6">
            {group && <Text variant="eyebrow">{group.title}</Text>}
            <Heading variant="h1" className="mt-2">
              {practice.title}
            </Heading>
            {practice.isPlaceholder && (
              <Text
                variant="small"
                className="mt-8 border-t border-hairline pt-6 text-muted"
              >
                Placeholder content. The text on this page is waiting for client
                approval and is not legal advice.
              </Text>
            )}
          </div>
          <PracticeImage
            practice={practice}
            describe
            priority
            sizes="(min-width: 64rem) 36rem, 100vw"
            className="lg:col-span-6"
          />
        </div>
      </Container>

      <Section tone="paper">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-16 md:space-y-24 lg:col-span-7">
            <section aria-labelledby="summary-heading">
              <Heading id="summary-heading">Overview</Heading>
              <Text variant="body-lg" className="mt-6 max-w-reading">
                {practice.summary}
              </Text>
            </section>

            <section aria-labelledby="help-heading">
              <Heading id="help-heading">How we help</Heading>
              <ul className="mt-6 border-b border-hairline">
                {practice.howWeHelp.map((point) => (
                  <li key={point} className="border-t border-hairline py-6">
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="faq-heading">
              <Heading id="faq-heading">Common questions</Heading>
              <div className="mt-6">
                <PracticeFaq items={practice.faqs} />
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <DoorsSidebar />
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section aria-labelledby="related-heading">
          <Reveal>
            <Heading id="related-heading">Related practices</Heading>
            <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {related.map((other) => (
                <li key={other.slug}>
                  <PracticeCard practice={other} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}
    </>
  );
}
