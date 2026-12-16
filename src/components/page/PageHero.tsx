import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

type PageHeroProps = {
  title: string;
  intro: string;
  /** Shown under the hero while the page still has unapproved text. */
  notice: string | false;
};

/** Editorial page opening: serif title, short intro, placeholder notice. */
export function PageHero({ title, intro, notice }: PageHeroProps): ReactNode {
  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <Heading variant="display" className="lg:col-span-7">
          {title}
        </Heading>
        <Text
          variant="body-lg"
          className="max-w-reading text-muted lg:col-span-5"
        >
          {intro}
        </Text>
      </div>
      {notice && (
        <Text
          variant="small"
          className="mt-12 border-t border-hairline pt-6 text-muted lg:mt-16"
        >
          {notice}
        </Text>
      )}
    </Container>
  );
}
