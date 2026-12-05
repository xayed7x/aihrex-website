"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Button, type ButtonSize } from "@/components/ui/Button";
import { primaryAction } from "./navigation";

// Pages that carry their own brass button, so the header's one stays quiet.
const pagesWithOwnAction = new Set(["/"]);

type HeaderActionProps = {
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
};

function PathAwareAction(props: HeaderActionProps): ReactNode {
  const pathname = usePathname();
  return (
    <Button
      href={primaryAction.href}
      variant={pagesWithOwnAction.has(pathname) ? "secondary" : "primary"}
      {...props}
    >
      {primaryAction.label}
    </Button>
  );
}

/** The header and menu button: brass, except where the page has its own. */
export function HeaderAction(props: HeaderActionProps): ReactNode {
  // usePathname can suspend on routes with params unknown at build time.
  return (
    <Suspense
      fallback={
        <Button href={primaryAction.href} {...props}>
          {primaryAction.label}
        </Button>
      }
    >
      <PathAwareAction {...props} />
    </Suspense>
  );
}
