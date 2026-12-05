import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { HeaderBar } from "./HeaderBar";
import { MobileMenu } from "./MobileMenu";
import { mainNav, primaryAction } from "./navigation";

export function SiteHeader(): ReactNode {
  return (
    <HeaderBar>
      <Container className="flex h-20 items-center justify-between gap-4">
        {/* Text wordmark until the client supplies a logo. */}
        <Link
          href="/"
          className="inline-flex min-h-12 items-center font-serif text-h4 whitespace-nowrap"
        >
          AIH Rex Legal
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-12 items-center rounded-md px-2 text-small underline-offset-4 hover:underline xl:px-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Below `sm` this action lives inside the menu. */}
          <div className="hidden sm:block">
            <Button href={primaryAction.href} variant="primary">
              {primaryAction.label}
            </Button>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </HeaderBar>
  );
}
