# AIH Rex Legal International — Project Brief

> Short brief for Claude Code. The full research and reasoning is in `docs/WEBSITE_PLAN.md`.
> Read that file only when a task needs competitor details or the reasons behind a decision.
> Items marked (idea) are NOT approved yet. Do not build them unless a task says so.

## Client
- AIH REX LEGAL INTERNATIONAL, an Australian law firm (likely NSW, not yet confirmed).
- Practice areas: Criminal & Traffic, Civil, Family, Immigration, Property, International Corporate & Commercial.
- Clients: individuals in Australia and abroad, plus Australian and international companies.
- Positioning: premium international firm with the clearest, smoothest online client experience of any law firm.

## Goals (priority order)
1. UX first: the visitor always knows where to go and what happens next.
2. Design second: premium, calm, pixel-perfect.
3. Features third: intake, booking, portal.
4. Transparency: always show status, next step, time and cost.
5. Reliability: never lose user input (auto-save, safe uploads).

## Pages
- **Home**: "What do you need help with?" input plus problem tiles. Three doors: Start a new matter · I'm an existing client · Urgent help. Trust signals, how it works, practice areas, final CTA.
- **Practice area pages** (one shared template): who it's for → what we do → price/range → timeframe → documents needed → Start.
- **How it works**: 5 stages: Application → Engagement → Matter management → Final consultation → Completion.
- **Pricing / Fees**, **About / Team**, **Contact**, **Privacy**, **Terms**.
- **Apply**: a separate smart form per practice area (see Intake rules).
- **Book a consultation**: calendar in the client's time zone.
- **Client portal**: phase 2.
- Navigation: max 5 menu items, organised by client problem. One primary button per page.

## Intake rules (Apply)
- Questions branch on earlier answers. Progress bar with named steps. Time estimate shown up front.
- Auto-save every answer. Resume on any device via an emailed link.
- Steps: Your details → Other party → Legal matter → Matter details → Review & submit.
- Engagement steps (later, likely via integrations): conflict check, ID verification, PEP/AML declaration, costs disclosure, e-signed costs agreement, payment.

## Design direction (draft until the client approves)
- Mood: calm, expensive, confident. Premium through restraint. Must NOT look like a startup or template.
- References: private banks, top global law firms, Apple, Stripe, Linear.
- Colours: deep ink navy or near-black primary · warm ivory background · one muted brass/gold accent, used only on the main action. No gradients, no bright purple/teal/orange.
- Type: serif headings (Newsreader or Instrument Serif) + sans body (Inter or Geist). Two families only.
- Images: real lawyer/office photos or none. No stock photos.
- 8px spacing grid, generous whitespace. Slow, subtle motion only.
- Mobile-first.
- **Build the design system (tokens + base components) before any page.**
- Tone: plain English, reassuring, no jargon, no uppercase slogans.

## Tech stack
- Next.js (App Router) + TypeScript (strict) + Tailwind CSS + ESLint.
- Undecided: database/auth, payment provider (likely Stripe), hosting (prefer Australian data residency), e-sign (DocuSign?), and whether the portal is built or integrated (Clio / LEAP / LawConnect / Actionstep).

## Phases (draft)
1. Design system → marketing pages → per-area intake forms → consultation booking.
2. Client portal: login + 2FA, "Your next step" card, case timeline, document checklist + upload, secure messages, payments/invoices, final documents.
3. Differentiators (all ideas): parcel-style tracker, live fee meter, auto document checklist, upload quality check, AI plain-language summaries, multilingual, shared access, WhatsApp/SMS updates, calendar sync, membership.

## Rules for every task
- Never put real client data, secrets or keys in code. Use env vars and keep `.env.example` updated.
- Legal content (fees, compliance text, legal claims) is a placeholder until the client supplies it. Mark it `{/* TODO: client to confirm */}`.
- Payments, trust money, identity checks and AI explanations have legal/compliance rules. Never build these without an explicit task and a confirmed approach.

## Open questions (waiting on client)
1. V1 scope: marketing site + forms, or the full portal?
2. Does the firm already use Clio, LEAP or another practice-management system?
3. Office location(s): is NSW confirmed?
4. Final services list and fees per area.
5. Languages at launch.
6. Logo, brand colours and real photos?
7. Payment and hosting providers, and budget.
8. Compliance sign-off: NSW obligations, Privacy Act, AML/CTF, trust accounting, data residency, limits on AI features.