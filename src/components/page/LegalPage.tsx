import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { PageHero } from "./PageHero";

export type LegalContent = {
  /** Stays true until the client has supplied the real document. */
  isPlaceholder: boolean;
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
};

/** Shared template for Privacy and Terms. */
export function LegalPage({ content }: { content: LegalContent }): ReactNode {
  return (
    <>
      <PageHero
        title={content.title}
        intro={content.intro}
        notice={
          content.isPlaceholder &&
          "Placeholder content. This is not a legal document and has no effect. The firm will supply the approved text."
        }
      />
      <Section tone="paper">
        <div className="max-w-reading space-y-12">
          {content.sections.map((section) => (
            <section key={section.title}>
              <Heading variant="h3" as="h2">
                {section.title}
              </Heading>
              <Text className="mt-4">{section.body}</Text>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
