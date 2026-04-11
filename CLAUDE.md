# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (Next.js)
npm run build        # Production build
npm run lint         # ESLint via next lint

npm run db:generate  # Generate Drizzle migration from schema changes
npm run db:migrate   # Apply migrations to the database
npm run db:studio    # Open Drizzle Studio (GUI for the DB)
```

Database credentials are read from `.env.local`. The `drizzle.config.ts` explicitly loads `.env.local` via `dotenv`, so migrations work correctly outside the Next.js runtime.

## Architecture

This is a single-page **Korean education lead-collection landing site** built with Next.js App Router, TailwindCSS v4, and Drizzle ORM connected to Supabase (PostgreSQL).

### Data flow

1. `LeadFormSection` (`"use client"`) uses React 19's `useActionState` hook bound to the `submitLead` Server Action.
2. `submitLead` (`src/app/actions/leads.ts`, `"use server"`) validates required fields (name, phone, email) and inserts a row into the `leads` table via Drizzle.
3. `src/lib/db/index.ts` creates a single `postgres-js` client from `DATABASE_URL` and exports the Drizzle `db` instance used everywhere.
4. Schema is defined in `src/lib/db/schema.ts` — the single `leads` table with `id`, `name`, `phone`, `email`, `courseInterest`, `message`, `createdAt`.

### Page layout

`src/app/page.tsx` composes six section components in order:
`Header` → `HeroSection` → `FeaturesSection` → `CoursesSection` → `LeadFormSection` → `Footer`

All section components live in `src/components/`. Only `LeadFormSection` is a Client Component; the rest are Server Components.

### Styling

TailwindCSS v4 (configured via `@tailwindcss/postcss`). No `tailwind.config.js` — configuration lives in `postcss.config.mjs` and CSS is imported globally through `src/app/globals.css`.
