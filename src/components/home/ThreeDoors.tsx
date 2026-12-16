import type { ReactNode } from "react";
import { primaryAction } from "@/components/layout/navigation";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text } from "@/components/ui/Text";

type Door = {
  title: string;
  body: string;
  action: string;
  href: string;
};

// TODO: client to confirm the wording and where each door leads.
export const doors: Door[] = [
  {
    title: "Start a new matter",
    body: "Tell us what has happened. We will explain what comes next.",
    action: primaryAction.label,
    href: primaryAction.href,
  },
  {
    title: "I’m an existing client",
    body: "Get in touch about a matter we are already working on with you.",
    action: "Contact us about your matter",
    href: "/contact",
  },
  {
    title: "Urgent help",
    // TODO: client to confirm the urgent phone number, hours and emergency wording
    body: "Urgent phone number to be confirmed. If anyone is in immediate danger in Australia, call 000.",
    action: "Contact us urgently",
    href: "/contact",
  },
];

export function ThreeDoors(): ReactNode {
  return (
    <Section aria-labelledby="doors-heading">
      <Reveal>
        <Heading id="doors-heading">How can we help today?</Heading>
        <ul className="mt-12 grid gap-4 lg:auto-rows-fr lg:grid-cols-3 lg:gap-8">
          {doors.map((door) => (
            <li key={door.title}>
              <Card className="flex h-full flex-col items-start">
                <Heading as="h3" variant="h4">
                  {door.title}
                </Heading>
                <Text className="mt-4 mb-8 text-muted">{door.body}</Text>
                <Button href={door.href} className="mt-auto w-full">
                  {door.action}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
