import { Info } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/page/PageHero";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { apply } from "@/content/apply";
import { practices } from "@/content/practices";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Start a new matter | AIH Rex Legal International",
  description:
    "Tell AIH Rex Legal International what has happened and find out what comes next.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

// TODO: this is a single-step placeholder. The brief describes a separate
// multi-step form per practice area, with auto-save and resume by email.
export default function ApplyPage(): ReactNode {
  const { hero, form, next } = apply;

  return (
    <>
      <PageHero
        {...hero}
        notice={
          apply.isPlaceholder &&
          "Placeholder content. This form is not connected yet, and the wording is waiting for client approval."
        }
      />

      <Section tone="paper">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <section aria-labelledby="form-heading" className="lg:col-span-7">
            <Heading id="form-heading">{form.title}</Heading>
            <Text className="mt-4 text-muted">{form.intro}</Text>
            <p className="mt-6 flex max-w-reading items-start gap-4 rounded-md bg-stone-50 p-6">
              <Info aria-hidden="true" className="mt-1 size-6 shrink-0" />
              <span>{form.confidentialityNote}</span>
            </p>
            <div className="mt-8 max-w-reading">
              <EnquiryForm
                areas={practices.map((practice) => practice.title)}
                consentText={form.consent}
              />
            </div>
          </section>

          <section
            aria-labelledby="next-heading"
            className="lg:col-span-4 lg:col-start-9"
          >
            <Heading id="next-heading" variant="h3" as="h2">
              {next.title}
            </Heading>
            <ol className="mt-6 border-b border-hairline">
              {next.items.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-4 border-t border-hairline py-6"
                >
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 font-serif text-h4 text-muted"
                  >
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Section>
    </>
  );
}
