import Link from "next/link";
import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { Container } from "./Container";
import { legalNav, mainNav, primaryAction, type NavLink } from "./navigation";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: NavLink[];
}): ReactNode {
  return (
    <nav aria-label={title}>
      <Text as="h2" variant="eyebrow">
        {title}
      </Text>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-12 min-w-12 items-center underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter(): ReactNode {
  return (
    <footer data-surface="ink" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Heading as="p" variant="h4">
              AIH Rex Legal
            </Heading>
            <Text variant="small" className="mt-4 text-muted">
              AIH Rex Legal International
            </Text>
          </div>

          <LinkColumn title="Explore" links={mainNav} />
          <LinkColumn
            title="Get started"
            links={[primaryAction, ...legalNav]}
          />

          <div>
            <Text as="h2" variant="eyebrow">
              Contact
            </Text>
            {/* TODO: client to confirm phone, email, address and hours */}
            <address className="mt-4 space-y-2 not-italic">
              <Text>Phone to be confirmed</Text>
              <Text>Email to be confirmed</Text>
              <Text>Office address to be confirmed</Text>
              <Text>Opening hours to be confirmed</Text>
            </address>
          </div>
        </div>

        {/* TODO: client to confirm legal entity name, ABN and required notices */}
        <Text
          variant="small"
          className="mt-16 border-t border-hairline pt-8 text-muted"
        >
          Legal notices to be confirmed.
        </Text>
      </Container>
    </footer>
  );
}
