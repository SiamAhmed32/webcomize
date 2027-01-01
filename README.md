# Webcomize website

Next.js 16 (App Router), React 19, TypeScript, plain CSS. PostgreSQL with Drizzle ORM for enquiries and the private inbox.

## Run it

```bash
pnpm install
cp .env.example .env.local     # local database values are already filled in
pnpm db:up                     # PostgreSQL in Docker, 127.0.0.1:5440
pnpm db:migrate
pnpm dev                       # http://localhost:3000
```

Checks: `pnpm typecheck && pnpm lint && pnpm test && pnpm build`

## Pages

Home, services (6), work (14 projects), about, insights (8 articles), contact, privacy, terms, 404, `/admin` (private inbox), `/api/health`, sitemap, robots, `llms.txt`.

## Where things are

| What | Where |
|---|---|
| Text, projects, articles | `src/data/` |
| Pages | `src/app/` |
| Shared parts | `src/components/` |
| Menu, carousels, films | `src/motion/enhance.ts` |
| Database, mail, sign-in, rate limit | `src/server/` |
| Migrations | `drizzle/` |
| Pictures and films | `public/`. Run `pnpm images` after adding one |

Content never waits for an animation. Scroll effects are CSS only and sit inside `@supports (animation-timeline: view())`.

## Before going live

1. Point `DATABASE_URL` at the hosted database. On Vercel the tables are created during each production deploy (`scripts/vercel-build.mjs`); elsewhere run `pnpm db:migrate`. If the database pools connections, set `DATABASE_URL_UNPOOLED` to its direct address for that step.
2. Set `NEXT_PUBLIC_SITE_URL`, the `SMTP_*` and `MAIL_*` values, `ADMIN_PASSWORD_HASH` and `SESSION_SECRET`.
3. Replace the sample photos in `public/img` with your own.
