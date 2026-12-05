// Internal styleguide: design tokens and base components.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { ComponentShowcase } from "./ComponentShowcase";

export const metadata: Metadata = {
  title: "Styleguide | AIH Rex Legal International",
  robots: { index: false, follow: false },
};

// Hex values are read from globals.css so this page cannot drift from the tokens.
function readPalette(): Record<string, string> {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
  const matches = css.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{6});/gi);
  return Object.fromEntries(Array.from(matches, (m) => [m[1], m[2]]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const swatches = [
  { token: "ink", className: "bg-ink", use: "Text and dark surfaces" },
  { token: "ivory", className: "bg-ivory", use: "Page background" },
  { token: "paper", className: "bg-paper", use: "Cards and fields" },
  { token: "brass", className: "bg-brass", use: "Main action only" },
  { token: "brass-hover", className: "bg-brass-hover", use: "Action, hover" },
  {
    token: "brass-active",
    className: "bg-brass-active",
    use: "Action, pressed",
  },
  { token: "stone-50", className: "bg-stone-50", use: "Quiet fill" },
  { token: "stone-100", className: "bg-stone-100", use: "Quiet fill, hover" },
  { token: "stone-200", className: "bg-stone-200", use: "Decorative hairline" },
  { token: "stone-300", className: "bg-stone-300", use: "Muted text on ink" },
  { token: "stone-400", className: "bg-stone-400", use: "Disabled" },
  { token: "stone-500", className: "bg-stone-500", use: "Field borders" },
  { token: "stone-600", className: "bg-stone-600", use: "Secondary text" },
  { token: "stone-700", className: "bg-stone-700", use: "Strong secondary" },
];

const pairs = [
  { fg: "ink", bg: "ivory", className: "bg-ivory text-ink" },
  { fg: "ink", bg: "paper", className: "bg-paper text-ink" },
  { fg: "stone-600", bg: "ivory", className: "bg-ivory text-stone-600" },
  { fg: "stone-600", bg: "paper", className: "bg-paper text-stone-600" },
  { fg: "stone-600", bg: "stone-50", className: "bg-stone-50 text-stone-600" },
  { fg: "stone-700", bg: "ivory", className: "bg-ivory text-stone-700" },
  { fg: "ivory", bg: "ink", className: "bg-ink text-ivory" },
  { fg: "stone-300", bg: "ink", className: "bg-ink text-stone-300" },
  { fg: "ink", bg: "brass", className: "bg-brass text-ink" },
  { fg: "ink", bg: "brass-hover", className: "bg-brass-hover text-ink" },
  { fg: "ink", bg: "brass-active", className: "bg-brass-active text-ink" },
];

const typeScale = [
  { name: "display", className: "font-serif text-display" },
  { name: "h1", className: "font-serif text-h1" },
  { name: "h2", className: "font-serif text-h2" },
  { name: "h3", className: "font-serif text-h3" },
  { name: "h4", className: "font-serif text-h4" },
  { name: "body-lg", className: "text-body-lg" },
  { name: "body", className: "text-body" },
  { name: "small", className: "text-small" },
];

const spacing = [
  { step: "1", px: "4", className: "w-1" },
  { step: "2", px: "8", className: "w-2" },
  { step: "4", px: "16", className: "w-4" },
  { step: "6", px: "24", className: "w-6" },
  { step: "8", px: "32", className: "w-8" },
  { step: "12", px: "48", className: "w-12" },
  { step: "16", px: "64", className: "w-16" },
  { step: "24", px: "96", className: "w-24" },
  { step: "32", px: "128", className: "w-32" },
  { step: "gutter", px: "24 to 48", className: "w-gutter" },
  { step: "section", px: "64 to 128", className: "w-section" },
];

const surfaces = [
  { name: "radius sm, 2px", className: "rounded-sm border border-hairline" },
  { name: "radius md, 4px", className: "rounded-md border border-hairline" },
  { name: "radius lg, 8px", className: "rounded-lg border border-hairline" },
  { name: "shadow raised", className: "rounded-md shadow-raised" },
  { name: "shadow overlay", className: "rounded-lg shadow-overlay" },
];

const motion = [
  { name: "fast, 150ms", className: "duration-fast" },
  { name: "base, 300ms", className: "duration-base" },
  { name: "slow, 700ms", className: "duration-slow" },
];

function Block({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}): ReactNode {
  return (
    <section className="border-t border-hairline py-section">
      <h2>{title}</h2>
      <p className="mt-4 max-w-reading text-muted">{note}</p>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export default function Styleguide(): ReactNode {
  const palette = readPalette();

  return (
    <>
      <Container>
        <div className="py-section">
          <h1 className="max-w-reading text-display">
            What do you need help with?
          </h1>
          <p className="mt-6 max-w-reading text-body-lg text-muted">
            A preview of the colours, type and spacing for AIH Rex Legal
            International. The wording here is sample text.
          </p>
        </div>

        <Block
          title="Colour"
          note="Ink and ivory carry the page. Brass appears once per screen, on the main action."
        >
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {swatches.map((s) => (
              <li key={s.token}>
                <div
                  className={`h-24 rounded-md border border-hairline ${s.className}`}
                />
                <p className="mt-2 text-small font-medium">{s.token}</p>
                <p className="text-small text-muted uppercase tabular-nums">
                  {palette[s.token]}
                </p>
                <p className="text-small text-muted">{s.use}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-16">Approved text pairs</h3>
          <p className="mt-2 max-w-reading text-muted">
            Contrast is calculated from the tokens. WCAG AA needs 4.5 to 1 for
            normal text.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pairs.map((p) => {
              const ratio = contrast(palette[p.fg], palette[p.bg]);
              return (
                <li
                  key={`${p.fg}-${p.bg}`}
                  className={`rounded-md border border-hairline p-4 ${p.className}`}
                >
                  <p>
                    {p.fg} on {p.bg}
                  </p>
                  <p className="text-small tabular-nums">
                    {ratio.toFixed(2)} to 1, {ratio >= 4.5 ? "passes" : "fails"}
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 max-w-reading text-muted">
            Do not put white or ivory text on brass, or brass text on ivory or
            paper. Both are below 4.5 to 1.
          </p>
        </Block>

        <Block
          title="Type"
          note="Newsreader for headings, Inter for everything else. Sizes grow smoothly with the screen."
        >
          <ul className="divide-y divide-hairline">
            {typeScale.map((t) => (
              <li
                key={t.name}
                className="grid gap-2 py-6 md:grid-cols-4 md:items-baseline"
              >
                <span className="text-small text-muted">{t.name}</span>
                <span className={`md:col-span-3 ${t.className}`}>
                  Clear advice, at every step
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-reading">
            Longer reading looks like this. You will always know where your
            matter stands, what happens next, how long it is likely to take and
            what it will cost before you decide anything.
          </p>
        </Block>

        <Block
          title="Spacing"
          note="An 8px grid, with 4px as the only half-step. Content is at most 1200px wide."
        >
          <ul className="space-y-4">
            {spacing.map((s) => (
              <li key={s.step} className="flex items-center gap-4">
                <span className="w-12 shrink-0 text-small text-muted">
                  {s.step}
                </span>
                <span className="w-20 shrink-0 text-small tabular-nums">
                  {s.px}px
                </span>
                <span className={`h-4 shrink-0 bg-ink ${s.className}`} />
              </li>
            ))}
          </ul>
        </Block>

        <Block
          title="Corners and shadows"
          note="Small radii and two quiet shadow levels."
        >
          <ul className="grid gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {surfaces.map((s) => (
              <li
                key={s.name}
                className={`flex h-32 items-end bg-paper p-4 text-small ${s.className}`}
              >
                {s.name}
              </li>
            ))}
          </ul>
        </Block>

        <Block
          title="Motion"
          note="One calm ease-out. Hover or focus a bar to compare speeds. Motion is switched off for people who ask their device to reduce it."
        >
          <ul className="space-y-4">
            {motion.map((m) => (
              <li
                key={m.name}
                tabIndex={0}
                className="group rounded-md border border-hairline bg-paper p-4"
              >
                <span className="text-small">{m.name}</span>
                <span
                  className={`mt-2 block h-1 w-1/4 bg-ink transition-all ease-calm group-hover:w-full group-focus:w-full ${m.className}`}
                />
              </li>
            ))}
          </ul>
        </Block>

        <div data-surface="ink" className="mb-section rounded-lg p-8 md:p-16">
          <h2>On dark surfaces</h2>
          <p className="mt-4 max-w-reading text-muted">
            Ivory text, softened secondary text and an ivory focus ring.
          </p>
        </div>
      </Container>
      <ComponentShowcase />
    </>
  );
}
