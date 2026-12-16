import Link from "next/link";
import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import type { Practice } from "@/content/practices";
import { PracticeImage } from "./PracticeImage";

/** The whole card is one link, named by its title. */
export function PracticeCard({ practice }: { practice: Practice }): ReactNode {
  return (
    <article className="group relative flex h-full flex-col rounded-md has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus">
      <PracticeImage
        practice={practice}
        sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
      />
      <Heading as="h3" variant="h3" className="mt-6">
        <Link
          href={`/practices/${practice.slug}`}
          // The pseudo-element stretches the link over the whole card.
          className="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0"
        >
          {practice.title}
        </Link>
      </Heading>
      <Text className="mt-2 text-muted">{practice.summary}</Text>
    </article>
  );
}
