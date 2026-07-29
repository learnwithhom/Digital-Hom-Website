# Hom Nath Sharma — AI Marketing Portfolio

A premium, accessible Next.js App Router portfolio for an AI Marketing Expert & Consultant.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL`.
3. Start development: `npm run dev`
4. Build for production: `npm run build`

## Architecture

- `app/` — routes, metadata, API handlers, sitemap and robots rules
- `components/` — shared UI and interactive primitives
- `features/` — page-focused component composition
- `lib/` — content and validation schemas
- `services/` — provider boundaries for persistence

The API endpoints validate requests with Zod and pass data to `services/submissions.ts`. Replace that adapter with a Prisma, Supabase, PostgreSQL, or MongoDB implementation and add the relevant environment variables; no route logic needs to change.

## Deploy

Import the repository in Vercel, set `NEXT_PUBLIC_SITE_URL` to the canonical production domain, and deploy. Next.js automatically handles server routes, image optimization and sitemap/robots generation.
