// Placeholder until the Home page is built.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Home(): ReactNode {
  return (
    <Section>
      <Heading variant="h1">Our new website is being built</Heading>
    </Section>
  );
}
