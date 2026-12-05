import type { ReactNode } from "react";
import { SplitSection } from "./SplitSection";

// TODO: client to confirm every item. Add nothing the firm has not supplied.
const items: string[] = [
  "Admission and registration",
  "Office locations",
  "Languages spoken",
  "Professional memberships",
];

export function TrustSignals(): ReactNode {
  return (
    <SplitSection id="about-the-firm" tone="paper" title="About the firm">
      <dl className="border-b border-hairline">
        {items.map((item) => (
          <div
            key={item}
            className="grid gap-2 border-t border-hairline py-6 sm:grid-cols-2 sm:gap-8"
          >
            <dt className="font-serif text-h4">{item}</dt>
            {/* TODO: client to confirm */}
            <dd className="text-muted">To be confirmed</dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
