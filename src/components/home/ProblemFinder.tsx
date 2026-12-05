"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { primaryAction } from "@/components/layout/navigation";
import { filterAreas, practiceAreas } from "@/lib/practiceAreas";
import { SplitSection } from "./SplitSection";

const areasId = "practice-areas";
const areasHeadingId = `${areasId}-heading`;

/**
 * The hero and the problem tiles. They share one client component because
 * typing in the hero filters the tiles below. `children` is the hero heading.
 */
export function ProblemFinder({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const [query, setQuery] = useState("");
  const inputId = useId();

  const matches = filterAreas(query);
  const filtering = matches !== practiceAreas;
  const noMatch = matches.length === 0;
  // Never leave the visitor with an empty list.
  const shown = noMatch ? practiceAreas : matches;

  // Enter takes the visitor to the results.
  const showResults = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    document.getElementById(areasId)?.scrollIntoView();
    document.getElementById(areasHeadingId)?.focus({ preventScroll: true });
  };

  // The button disappears with the text, so put focus back in the field.
  const clearQuery = (): void => {
    setQuery("");
    document.getElementById(inputId)?.focus();
  };

  let status = "";
  if (noMatch) status = "No exact match, so all areas are shown below.";
  else if (filtering) {
    status = `${matches.length} of ${practiceAreas.length} areas match.`;
  }

  return (
    <>
      {/* Its own padding: the hero sits tighter than the sections below. */}
      <section aria-labelledby="hero-heading">
        <Container className="pt-12 md:pt-16 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">{children}</div>

            <div className="lg:col-span-5">
              <form role="search" onSubmit={showResults}>
                <label htmlFor={inputId} className="font-medium">
                  What do you need help with?
                </label>
                <div className="mt-2 flex items-center gap-2 border-b-2 border-control">
                  <input
                    id={inputId}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="For example, visa refused"
                    autoComplete="off"
                    enterKeyHint="search"
                    className="min-h-16 w-full min-w-0 bg-transparent font-serif text-h3 placeholder:text-muted"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={clearQuery}
                      className="inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center text-small underline underline-offset-4"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </form>

              <Button
                href={primaryAction.href}
                variant="primary"
                size="lg"
                className="mt-4 w-full"
              >
                {primaryAction.label}
              </Button>

              {/* Fixed height, so the page does not jump while typing. */}
              <div className="flex min-h-12 flex-wrap items-center gap-x-4 text-small">
                <p role="status" className="text-muted">
                  {status}
                </p>
                {filtering && (
                  <a
                    href={`#${areasHeadingId}`}
                    className="inline-flex min-h-12 items-center underline underline-offset-4"
                  >
                    See the areas
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* TODO: client to confirm the areas count and international reach */}
          <p className="mt-8 border-t border-hairline py-6 text-small text-muted lg:mt-12">
            Six practice areas · Australia and international
          </p>
        </Container>
      </section>

      <SplitSection
        id={areasId}
        tone="paper"
        title="Where can we help?"
        intro="Choose the line that sounds most like you."
      >
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {shown.map((area) => (
            <li key={area.slug} className="border-t border-hairline">
              <Link
                href={`/practice-areas/${area.slug}`}
                className="group flex h-full items-start justify-between gap-4 py-8"
              >
                <span>
                  <span className="block font-serif text-h3 text-balance underline-offset-4 group-hover:underline">
                    {area.problem}
                  </span>
                  <span className="mt-2 block text-small text-muted">
                    {area.name}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="mt-2 size-4 shrink-0 text-muted"
                />
              </Link>
            </li>
          ))}
        </ul>
        {noMatch && (
          <p className="border-t border-hairline pt-6">
            Not sure which fits?{" "}
            <Link href="/contact" className="underline underline-offset-4">
              Contact us
            </Link>{" "}
            and we will point you in the right direction.
          </p>
        )}
      </SplitSection>
    </>
  );
}
