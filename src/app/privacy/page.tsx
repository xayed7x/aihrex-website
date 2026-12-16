import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/page/LegalPage";
import { privacy } from "@/content/privacy";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Privacy | AIH Rex Legal International",
  description: "Privacy information for AIH Rex Legal International.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function PrivacyPage(): ReactNode {
  return <LegalPage content={privacy} />;
}
