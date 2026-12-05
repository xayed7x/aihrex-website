import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FinalCta } from "@/components/home/FinalCta";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProblemFinder } from "@/components/home/ProblemFinder";
import { ThreeDoors } from "@/components/home/ThreeDoors";
import { TrustSignals } from "@/components/home/TrustSignals";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "AIH Rex Legal International | Australian law firm",
  description:
    "Criminal and traffic, civil, family, immigration, property and international commercial law for people and companies in Australia and abroad.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

// TODO: client to confirm the firm's facts, then set to true.
const showFirmDetails: boolean = false;

export default function Home(): ReactNode {
  return (
    <>
      <ProblemFinder>
        {/* TODO: client to confirm the headline and supporting line */}
        <Heading id="hero-heading" variant="display">
          Legal help, with the next step always clear
        </Heading>
        <Text variant="body-lg" className="mt-6 max-w-reading text-muted">
          For people and companies, in Australia and abroad.
        </Text>
      </ProblemFinder>
      <ThreeDoors />
      {showFirmDetails && <TrustSignals />}
      {/* Tones alternate, so this depends on the section above. */}
      <HowItWorks tone={showFirmDetails ? "ivory" : "paper"} />
      <FinalCta />
    </>
  );
}
