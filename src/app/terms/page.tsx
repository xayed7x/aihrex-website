import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/page/LegalPage";
import { terms } from "@/content/terms";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Terms | AIH Rex Legal International",
  description: "Terms for using the AIH Rex Legal International website.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function TermsPage(): ReactNode {
  return <LegalPage content={terms} />;
}
