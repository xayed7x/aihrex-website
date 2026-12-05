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
