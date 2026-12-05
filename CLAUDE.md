# AIH Rex Legal International

**Read `docs/PROJECT_BRIEF.md` first.** It is the source of truth.
`docs/WEBSITE_PLAN.md` holds the research and reasoning; read it only when needed.
Session history is in `docs/PROGRESS_LOG.md`.

Premium website for an Australian law firm. Premium through restraint (private
bank or top law firm, never startup or template). A client portal comes later.
Items marked (idea) in the docs are not approved: do not build them unasked.

@AGENTS.md

## Stack
- Next.js (App Router), React, TypeScript (strict)
- Tailwind CSS v4 via the Turbopack loader; tokens in `src/app/globals.css`
- ESLint (`eslint.config.mjs`)
- npm

## Folder structure
```
src/app/          Routes, layouts, pages, globals.css
src/components/   Reusable UI components
src/lib/          Utilities, helpers, server logic
public/           Static assets
docs/             Brief, plan and progress log
```
Import alias: `@/*` maps to `src/*`.

## Coding rules
- TypeScript strict stays on. No `any`; type props and return values.
- Reusable components go in `src/components`, not inside `src/app`.
- Server Components by default; add `"use client"` only when needed.
- Mobile-first: unprefixed classes are for phones; add `sm:`/`md:`/`lg:` upwards.
- WCAG AA: 4.5:1 text, 3:1 large text and controls, visible focus, keyboard
  access, touch targets of at least 48px, respect reduced motion.
- Plain English, sentence case, no jargon, no uppercase slogans.
- Legal content (fees, compliance text, legal claims) is a placeholder until the
  client supplies it. Mark it `{/* TODO: client to confirm */}`.
- No secrets, keys or real client data in code. Use env vars and add every new
  variable (empty) to `.env.example`.
- Never read or commit `.env` files.

## Design tokens
- No hardcoded colours, font sizes, spacing, radii, shadows or timings outside
  `src/app/globals.css`. No arbitrary values such as `p-[13px]` or `text-[#000]`.
  Add a token if one is missing.
- Colour: `ink`, `ivory`, `paper`, `stone-50` to `stone-700`; roles `muted`,
  `hairline`, `control`, `focus`, `cta`. Tailwind's default palette is removed.
- Brass (`cta`) is only for the one main action per page, with `text-cta-label`
  (ink). Never white text on brass, never brass text on light backgrounds.
- Secondary text is `text-muted` or darker. `control` is for field borders;
  `hairline` is decorative only.
- Dark surfaces: set `data-surface="ink"` so text, muted and focus adapt.
- Type: `font-serif` (Newsreader) for headings, `font-sans` (Inter) for the rest.
  Sizes: `text-display`, `text-h1` to `text-h4`, `text-body-lg`, `text-body`,
  `text-small`. No other families.
- Spacing: 8px grid (even steps; step 1 is the only half-step). Layout:
  `max-w-content`, `max-w-reading`, `px-gutter`, `py-section`.
- Radius `rounded-sm|md|lg`. Shadows `shadow-raised|overlay`. No gradients.
- Motion: `duration-fast|base|slow` with `ease-calm`. Slow and subtle.

## Workflow
- Run `npm run build` after each feature and fix every error before moving on.
- Run `npm run lint` and keep it clean.
- Add an entry to `docs/PROGRESS_LOG.md` at the end of each session.

## Commands
- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build (also type-checks)
- `npm run lint`: ESLint
