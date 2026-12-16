# Progress Log

Add a new entry at the top for each work session. Copy the template below.

<!--
## YYYY-MM-DD

**What was done**
-

**Files changed**
-

**Next steps**
-
-->

## 2026-12-16 (step names)

- `/how-it-works` now uses the brief’s five stage names, matching Home.

## 2026-12-16 (remaining pages)

**What was done**
- Built `/how-it-works`, `/fees`, `/apply`, `/privacy` and `/terms` with placeholder
  content (all `noindex`). Every header and footer link now has a page.
- `/apply` reuses `EnquiryForm` and is not connected. The multi-step intake from
  the brief is still to do.
- Unknown `/practices/<slug>` now returns a real 404, via `src/proxy.ts`.
- Added the placeholder AI images, including the four portraits.
- Checked in Chrome at 360 and 1280px: all header, menu and footer links, no
  console errors. Not checked: screen reader, real phones, other browsers.

**Files changed**
- `src/app/{how-it-works,fees,apply,privacy,terms}/`, `src/components/page/`,
  `src/content/`, `src/proxy.ts`, `navigation.ts` (stale comment), `public/images/`

**Next steps**
- Client to supply copy, fees, privacy policy and terms.
- Replace the AI portraits with real team photos before launch.

## 2026-12-16 (about and contact)

**What was done**
- Built `/about` and `/contact` with placeholder content (both `noindex`).
- Enquiry form validates in the browser only and shows "Form not connected yet".
  Nothing is sent or saved; the server action is a TODO.
- On `/contact`, the existing-client and urgent doors jump to the form and the
  office details.
- Checked in Chrome at 360 and 1280px, including the form by keyboard. Not
  checked: screen reader, real phones, other browsers.

**Files changed**
- `src/app/{about,contact}/`, `src/components/{contact,media}/`,
  `src/content/{about,contact}.ts`, `docs/IMAGE_PROMPTS.md`

**Next steps**
- Client to supply copy, team photos, office details, hours and consent wording,
  and confirm where enquiries should go.

## 2026-12-16 (GitHub backup)

- Repo backed up to public GitHub: `xayed7x/aihrex-website`, all branches, over SSH (`github.com-personal`).

## 2026-12-16 (practices)

**What was done**
- Built `/practices` and the `/practices/[slug]` template for the six areas, with
  placeholder content in `src/content/practices.ts` (all `noindex`).
- Nav and Home tiles point to `/practices`; `/practice-areas/:slug` redirects
  permanently. Brass stays in the header on these pages.
- Images show a neutral block until the file exists (checked at build time).
- Checked in Chrome at 360 and 1280px. Unknown slugs show the not-found page but
  return status 200 (streaming with Cache Components). Not checked: screen
  reader, real phones, other browsers.

**Files changed**
- `src/app/practices/`, `src/components/practices/`, `src/content/practices.ts`,
  `next.config.ts`, `docs/IMAGE_PROMPTS.md`; one-line edits in
  `ProblemFinder.tsx`, `ThreeDoors.tsx`, `navigation.ts`

**Next steps**
- Client to supply or approve practice text, grouping and images
  (`docs/IMAGE_PROMPTS.md`).

## 2026-12-05 (final home fixes)

**What was done**
- Added an `inverse` Button variant (ivory fill, ink label) for ink surfaces,
  shown on `/styleguide`. The closing band uses it, so Home has one brass button
  again (this replaces the exception noted in the polish entry).
- Door cards are equal height from `lg` only. New closing band copy.
- Lighthouse accessibility 100 on mobile and desktop. Merged into `main`.

**Files changed**
- `src/components/ui/Button.tsx`, `src/components/home/`,
  `src/app/styleguide/ComponentShowcase.tsx`

**Next steps**
- Client review of the Home page, then the practice area template.

## 2026-12-05 (home page polish)

**What was done**
- Hero is two columns from `lg` (headline left, search and button right), with
  tighter spacing and a hairline line about practice areas and reach.
- "About the firm" is hidden by `showFirmDetails` in `src/app/page.tsx`; "How it
  works" switches tone so backgrounds still alternate.
- Closing band button is now brass (exception allowed in the task brief to one brass button:
  same action, and only one is on screen at a time).
- Door cards are equal height at all widths. Copy: "Start in your own words."
- No token or base component changes.

**Files changed**
- `src/app/page.tsx`, `src/components/home/`

**Next steps**
- Client to confirm "Six practice areas · Australia and international" and the
  firm facts before showing "About the firm".

## 2026-12-05 (home page)

**What was done**
- Merged `feat/base-components` into `main`; built the Home page on `feat/home-page`.
- Hero with a problem filter (front end only), six problem tiles, three doors,
  trust placeholders, five stages and a closing band.
- Header and menu button are outline on `/` (one brass button per page), brass
  elsewhere. Add a path to `HeaderAction.tsx` when a page has its own.
- "Start a matter" is now "Start a new matter" everywhere.
- Hid the native search clear icon (off-palette) and added a "Clear" button.
- Formatted Prompt 2 and 3 files with `npx prettier` (not a dependency).
- Checked in Chrome at 360, 640, 768, 1024 and 1280px; Lighthouse accessibility
  100 (mobile and desktop). Not checked: screen reader, real phones, other browsers.

**Files changed**
- `src/app/page.tsx`, `src/components/home/`, `src/lib/practiceAreas.ts`,
  `src/components/layout/`, `src/app/globals.css`; formatting elsewhere in `src/`

**Next steps**
- Client to confirm: headline, problem phrases and search words, door wording,
  urgent phone number, trust details and stage descriptions.
- Existing-client and urgent doors point to `/contact` for now.
- Home stays `noindex` until placeholders are replaced.
- Practice area pages and the other linked pages still show 404.

## 2026-12-05 (base components)

**What was done**
- Built Button, Heading, Text, Card and Reveal (`src/components/ui`), and
  Container, Section, SiteHeader with mobile menu and SiteFooter
  (`src/components/layout`). Header and footer are in the root layout.
- Moved the token preview to `/styleguide` and added every component to it.
  `/` is a placeholder until the Home page is built.
- Added tokens only (no values changed): `hover-fill` role, spinner animation,
  `data-surface="light"`. Added `lucide-react`.
- Below 640px "Start a matter" sits inside the mobile menu.
- Checked in Edge at 360, 640, 1024 and 1280px, including menu by keyboard.
  Not checked: a screen reader, real phones, other browsers.

**Files changed**
- `src/components/`, `src/lib/cn.ts`, `src/app/{layout.tsx,page.tsx,globals.css}`,
  `src/app/styleguide/`, `package.json`, `README.md`

**Next steps**
- Prompt 3: Home page.
- Nav and footer links (`/practice-areas`, `/how-it-works`, `/fees`, `/about`,
  `/contact`, `/apply`, `/privacy`, `/terms`) show 404 until those pages exist.
- Client to supply logo, contact details and legal notices.

## 2026-12-05

**What was done**
- Moved source into `src/`.
- Added design tokens (colour, type, spacing, layout, radius, shadow, motion,
  reduced motion) and removed Tailwind's default palette and the dark mode.
- Switched fonts to Newsreader and Inter.
- Replaced the home page with a temporary token preview (`noindex`).
- Contrast: brass `#A8864A` is unchanged, but its label is ink (5.14:1) because
  white on brass fails (3.40:1). Brass is not used as text on light backgrounds.
  Pressed shade `#9F7E45` chosen to stay above 4.5:1 with ink.

**Files changed**
- `src/app/{globals.css,layout.tsx,page.tsx}`, `tsconfig.json`, `CLAUDE.md`,
  `README.md`

**Next steps**
- Client to review the look (`npm run dev`).
- Prompt 2: base components built on these tokens.
- Replace the default favicon once the logo is supplied.
- Client to confirm the meta description in `src/app/layout.tsx`.

## 2026-12-04

**What was done**
- Scaffolded Next.js (App Router) + TypeScript + Tailwind CSS + ESLint.
- Set up git, .gitignore, .env.example, docs/, .claude/settings.json and CLAUDE.md.

**Files changed**
- Initial project files (see first commit).

**Next steps**
- Fill in docs/PROJECT_BRIEF.md with the client.
- Define design direction, then build the layout and first pages.
