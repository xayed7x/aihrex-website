import type { ReactNode } from "react";
import { doors } from "@/components/home/ThreeDoors";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

type DoorListProps = {
  /** "row" puts the doors side by side from `lg`; "stack" keeps one column. */
  layout: "row" | "stack";
};

// Brass belongs to the header on these pages, so no door uses "primary".
function DoorList({ layout }: DoorListProps): ReactNode {
  return (
    <ul
      className={cn(
        "grid",
        layout === "row" && "mt-12 lg:grid-cols-3 lg:gap-8",
        layout === "stack" && "mt-6",
      )}
    >
      {doors.map((door, index) => (
        <li
          key={door.title}
          className="flex flex-col items-start border-t border-hairline py-6"
        >
          <Heading as="h3" variant="h4">
            {door.title}
          </Heading>
          <Text className="mt-2 mb-6 text-muted">{door.body}</Text>
          <Button
            href={door.href}
            variant={layout === "row" && index === 0 ? "inverse" : "secondary"}
            className="mt-auto w-full"
          >
            {door.action}
          </Button>
        </li>
      ))}
    </ul>
  );
}

const title = "How can we help today?";

/** Full-width ink band with the three doors. */
export function DoorsBand(): ReactNode {
  return (
    <Section
      tone="ink"
      aria-labelledby="doors-heading"
      // The rule separates this band from the footer, which is also ink.
      className="border-b border-hairline"
    >
      <Reveal>
        <Heading id="doors-heading">{title}</Heading>
        <DoorList layout="row" />
      </Reveal>
    </Section>
  );
}

/** The three doors as a sidebar. It follows the content on small screens. */
export function DoorsSidebar(): ReactNode {
  return (
    <aside
      aria-labelledby="doors-heading"
      className="rounded-md border border-hairline bg-paper p-6 md:p-8"
    >
      <Heading id="doors-heading" variant="h3" as="h2">
        {title}
      </Heading>
      <DoorList layout="stack" />
    </aside>
  );
}
