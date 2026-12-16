import type { ReactNode } from "react";
import { doors } from "@/components/home/ThreeDoors";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

// Doors that lead to /contact elsewhere would link to this same page here, so
// they jump to the relevant part of it instead.
const onThisPage: Record<string, string> = {
  "I’m an existing client": "#enquiry",
  "Urgent help": "#office-details",
};

/** The three doors, for the top of the contact page. */
export function ContactDoors(): ReactNode {
  return (
    <Section tone="paper" aria-labelledby="doors-heading">
      <Heading id="doors-heading">How can we help today?</Heading>
      <ul className="mt-12 grid gap-4 lg:auto-rows-fr lg:grid-cols-3 lg:gap-8">
        {doors.map((door) => (
          <li key={door.title}>
            <Card className="flex h-full flex-col items-start">
              <Heading as="h3" variant="h4">
                {door.title}
              </Heading>
              <Text className="mt-4 mb-8 text-muted">{door.body}</Text>
              <Button
                href={onThisPage[door.title] ?? door.href}
                className="mt-auto w-full"
              >
                {door.action}
              </Button>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
