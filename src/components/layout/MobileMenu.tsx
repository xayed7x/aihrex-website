"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { mainNav, primaryAction } from "./navigation";

const iconButton =
  "inline-flex size-12 cursor-pointer items-center justify-center rounded-md transition-colors duration-fast hover:bg-hover-fill";

/**
 * Menu for small screens. A modal <dialog> makes the page behind inert,
 * keeps focus inside, closes on Esc and returns focus to the trigger.
 */
export function MobileMenu(): ReactNode {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();

  const openMenu = (): void => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = (): void => dialogRef.current?.close();

  // A modal dialog still lets Tab reach the browser chrome, so wrap it.
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>): void => {
    if (event.key !== "Tab") return;
    const items =
      event.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const first = items[0];
    const last = items[items.length - 1];
    const edge = event.shiftKey ? first : last;
    if (document.activeElement !== edge) return;
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  };

  // Close if the screen grows to the desktop layout.
  useEffect(() => {
    // Matches Tailwind's `lg` breakpoint, where the desktop nav appears.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = (): void => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Cache Components keeps hidden pages alive, so close when hidden.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className={iconButton}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onKeyDown={trapFocus}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ivory text-ink"
      >
        <Container>
          <div className="flex h-20 items-center justify-end">
            <button type="button" className={iconButton} onClick={closeMenu}>
              <X aria-hidden="true" className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Main">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {mainNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-14 items-center font-serif text-h4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            href={primaryAction.href}
            onClick={closeMenu}
            variant="primary"
            size="lg"
            className="my-8 w-full"
          >
            {primaryAction.label}
          </Button>
        </Container>
      </dialog>
    </div>
  );
}
