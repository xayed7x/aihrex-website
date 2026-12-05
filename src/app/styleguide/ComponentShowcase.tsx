import type { ReactNode } from "react";
import { Section, type SectionTone } from "@/components/layout/Section";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading, type HeadingVariant } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Text, type TextVariant } from "@/components/ui/Text";

// This page shows several primary buttons to document their states.
// Real pages use only one.

const buttonVariants: ButtonVariant[] = ["primary", "secondary", "ghost"];
const headingVariants: HeadingVariant[] = ["display", "h1", "h2", "h3", "h4"];
const textVariants: TextVariant[] = ["eyebrow", "body-lg", "body", "small"];
const tones: SectionTone[] = ["ivory", "paper", "ink"];

// "inverse" is for ink surfaces only, so it is not shown on light.
const inkButtonVariants: ButtonVariant[] = [...buttonVariants, "inverse"];

function ButtonStates({ variants }: { variants: ButtonVariant[] }): ReactNode {
  return (
    <div className="space-y-8">
      {variants.map((variant) => (
        <div key={variant}>
          <Text variant="eyebrow">{variant}</Text>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Button variant={variant}>Medium</Button>
            <Button variant={variant} size="lg">
              Large
            </Button>
            <Button variant={variant} href="/styleguide">
              As a link
            </Button>
            <Button variant={variant} disabled>
              Disabled
            </Button>
            <Button variant={variant} loading>
              Loading
            </Button>
            <Button variant={variant} href="/styleguide" disabled>
              Disabled link
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ComponentShowcase(): ReactNode {
  return (
    <>
      <Section tone="paper" aria-labelledby="buttons">
        <Heading id="buttons">Buttons</Heading>
        <Text className="mt-4 mb-12 max-w-reading text-muted">
          Hover, press or tab to each button to see those states. Brass is for
          the one main action on a page. Inverse is for dark surfaces.
        </Text>
        <ButtonStates variants={buttonVariants} />
        <div data-surface="ink" className="mt-12 rounded-lg p-6 md:p-12">
          <ButtonStates variants={inkButtonVariants} />
        </div>
      </Section>

      <Section aria-labelledby="typography">
        <Heading id="typography">Heading and text</Heading>
        <div className="mt-12 space-y-6">
          {/* Shown as paragraphs so the samples do not disturb the outline. */}
          {headingVariants.map((variant) => (
            <Heading key={variant} as="p" variant={variant}>
              Heading {variant}
            </Heading>
          ))}
          {textVariants.map((variant) => (
            <Text key={variant} variant={variant} className="max-w-reading">
              Text {variant}: clear advice, at every step.
            </Text>
          ))}
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="cards">
        <Heading id="cards">Cards</Heading>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {["Family", "Property", "Immigration"].map((title) => (
            <Card key={title}>
              <Heading as="h3" variant="h4">
                {title}
              </Heading>
              <Text className="mt-4 text-muted">
                Sample text. Hover to see the quiet shadow.
              </Text>
            </Card>
          ))}
        </div>
      </Section>

      {tones.map((tone) => (
        <Section key={tone} tone={tone}>
          <Heading as="h2" variant="h3">
            Section tone: {tone}
          </Heading>
          <Text className="mt-4 text-muted">
            Container width, page gutter and section spacing come from tokens.
          </Text>
          {tone === "ink" && (
            <Card className="mt-8 max-w-reading">
              <Text>A card on ink keeps ink text.</Text>
              <Text className="mt-2 text-muted">And its muted text.</Text>
            </Card>
          )}
        </Section>
      ))}

      <Section aria-labelledby="reveal">
        <Heading id="reveal">Reveal</Heading>
        <Text className="mt-4 max-w-reading text-muted">
          Each card fades up once as you scroll to it. Nothing moves if your
          device asks for reduced motion.
        </Text>
        <div className="mt-12 space-y-6">
          {["First", "Second", "Third"].map((label) => (
            <Reveal key={label}>
              <Card>
                <Text>{label} revealed item</Text>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
