# HUSTL

**Your campus. On demand.** A campus-only, peer-to-peer marketplace for verified college students: post a task, book a student, buy and sell stuff. `.edu` only, scoped to one campus, payments held until the job is done.

Launch campus: University of Nevada, Reno. Campuses are database rows, so adding a school is data, not code.

## Setup

Needs Node 22+.

```bash
corepack enable pnpm            # or: npm i -g pnpm
pnpm install
cp .env.example .env.local
pnpm dev                        # http://localhost:3000
```

Database (local Supabase):

```bash
pnpm db:start                   # starts Postgres, Auth, Realtime, Storage, Mailpit
pnpm exec supabase status -o env   # copy the URL + keys into .env.local
pnpm db:reset                   # applies migrations and seeds UNR
```

## Scripts

| Command                     | What it does                                                                                                               |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                  | Dev server                                                                                                                 |
| `pnpm build` / `pnpm start` | Production build / serve it                                                                                                |
| `pnpm check`                | Lint + typecheck + tests (what CI runs first)                                                                              |
| `pnpm test`                 | Unit tests and database tests. The database tests run every migration in an in-process Postgres (PGlite), no Docker needed |
| `pnpm test:e2e`             | Playwright on a 390px phone and a desktop viewport, including axe accessibility scans                                      |
| `pnpm db:reset`             | Reset the local database and reseed                                                                                        |
| `pnpm db:types`             | Regenerate TypeScript types from the local database                                                                        |
| `pnpm icons`                | Regenerate app icons and the OG image from the Anton/Inter glyph outlines                                                  |

## Where things live

```
src/app/(marketing)   landing page at /
src/app/styleguide    every design token and component
src/components/ui     shadcn/ui, re-themed to the HUSTL tokens
src/components/brand  logo, price pill, status pill, cards, states, motion
src/components/shell  bottom tabs (mobile), sidebar (desktop), post chooser
src/lib/money.ts      all money math, integer cents, fully tested
src/lib/catalog.ts    categories, statuses, urgencies
supabase/migrations   SQL migrations (source of truth for schema + RLS)
supabase/seed.sql     UNR campus and landmarks
tests/db              migration + RLS tests on PGlite
tests/e2e             Playwright
```

## Ground rules

- Money is integer cents and only `src/lib/money.ts` does money math.
- Every input is validated with Zod on the server, with the same schema on the client.
- Every user-facing table has `campus_id` and Row Level Security. The UI is never the only gate.
- Service keys never reach the browser. Anything `NEXT_PUBLIC_*` is public.
- Every screen has a loading skeleton, an empty state and an error state. No spinners.

## Build status

| Phase                       | Status                                               |
| --------------------------- | ---------------------------------------------------- |
| 0 Foundation                | Done, except running the real Supabase stack locally |
| Landing page (from Phase 7) | Built early                                          |
| 1 Auth & campuses           | Next                                                 |
