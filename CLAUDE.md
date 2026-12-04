# AIH Rex Legal International

Premium law firm website. A client portal (documents, payments, case tracking) comes later.
Project context: `docs/PROJECT_BRIEF.md`. Session history: `docs/PROGRESS_LOG.md`.

@AGENTS.md

## Stack
- Next.js (App Router), React, TypeScript
- Tailwind CSS v4 (config in `app/globals.css`)
- ESLint (`eslint.config.mjs`)
- npm

## Folder structure
```
app/          Routes, layouts, pages (App Router)
components/   Reusable UI components
lib/          Utilities, helpers, server logic
public/       Static assets
docs/         Project brief and progress log
```

## Coding rules
- TypeScript strict mode stays on. No `any`; type props and return values.
- Reusable components go in `/components`, not inside `app/`.
- Server Components by default; add `"use client"` only when needed.
- Style with Tailwind utility classes; keep design tokens in `app/globals.css`.
- No hardcoded secrets, API keys or credentials. Read them from env vars,
  and add every new variable (empty) to `.env.example`.
- Never read or commit `.env` files.

## Workflow
- Run `npm run build` after each feature and fix every error before moving on.
- Run `npm run lint` and keep it clean.
- Add an entry to `docs/PROGRESS_LOG.md` at the end of each session.

## Commands
- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build (also type-checks)
- `npm run lint`: ESLint
