"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Sticky header shell that shows its hairline once the page is scrolled. */
export function HeaderBar({ children }: { children: ReactNode }): ReactNode {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = (): void => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-10 border-b bg-ivory transition-colors",
        scrolled ? "border-hairline" : "border-transparent",
      )}
    >
      {children}
    </header>
  );
}
