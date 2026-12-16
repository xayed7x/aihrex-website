import { Info } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactDoors } from "@/components/contact/ContactDoors";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ImageSlot } from "@/components/media/ImageSlot";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { contact } from "@/content/contact";
import { practices } from "@/content/practices";

// TODO: client to confirm the title and description
export const metadata: Metadata = {
  title: "Contact | AIH Rex Legal International",
  description:
    "Contact AIH Rex Legal International about a new matter, a matter we are already working on with you, or something urgent.",
  // Remove once the placeholders on this page are replaced.
  robots: { index: false, follow: false },
};

export default function ContactPage(): ReactNode {
  const { hero, image, office, hours, form } = contact;

  return (
    <>
      <Container className="py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Heading variant="display" className="lg:col-span-7">
            {hero.title}
          </Heading>
          <Text
            variant="body-lg"
            className="max-w-reading text-muted lg:col-span-5"
          >
            {hero.intro}
          </Text>
        </div>
        {contact.isPlaceholder && (
          <Text
            variant="small"
            className="mt-12 border-t border-hairline pt-6 text-muted lg:mt-16"
          >
            Placeholder content. The contact details and legal wording on this
            page are waiting for client-approved text.
          </Text>
        )}
      </Container>

      <ContactDoors />

      <Section>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <section
            id="enquiry"
            aria-labelledby="enquiry-heading"
            className="lg:col-span-7"
          >
            <Heading id="enquiry-heading">{form.title}</Heading>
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

          <div
            id="office-details"
            className="space-y-12 lg:col-span-4 lg:col-start-9"
          >
            <section aria-labelledby="office-heading">
              <Heading id="office-heading" variant="h3" as="h2">
                Office details
              </Heading>
              <dl className="mt-6 border-b border-hairline">
                {office.map((item) => (
                  <div key={item.label} className="border-t border-hairline py-4">
                    <dt className="text-small text-muted">{item.label}</dt>
                    <dd className="mt-1">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="hours-heading">
              <Heading id="hours-heading" variant="h3" as="h2">
                Opening hours
              </Heading>
              <dl className="mt-6 border-b border-hairline">
                {hours.map((item) => (
                  <div key={item.days} className="border-t border-hairline py-4">
                    <dt className="text-small text-muted">{item.days}</dt>
                    <dd className="mt-1">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <ImageSlot
              {...image}
              sizes="(min-width: 64rem) 24rem, 100vw"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
