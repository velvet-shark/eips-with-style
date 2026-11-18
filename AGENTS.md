# EIPs With Style

Next.js 15 application backed by Convex. GitHub proposal content flows through repository ingestion/enrichment scripts into Convex and then the frontend/admin experience.

## Commands

- `npm run dev`: start local Next.js development.
- `npm run build`: build production output.
- `npx convex dev`: run the Convex development deployment used by auth and administration.
- `npx tsx scripts/ingest_proposals.ts`: ingest current proposals; add `--download` only when a full refresh is intended.
- Run enrichment with its documented `--dry-run` option before applying data changes.

## Invariants

- Routes live under `app/`; shared UI/state/helpers live under `components/`, `contexts/`, `hooks/`, `lib/`, and `utils/`.
- Convex functions and auth configuration live under `convex/`; ingestion and enrichment behavior lives under `scripts/`.
- Follow existing TypeScript, React, Tailwind, naming, and formatting patterns near the changed code.
- No automated test suite is configured. Run a production build and focused development smoke test; dry-run ingestion/enrichment changes against a development deployment.
- Keep OAuth, JWT, Convex, and GitHub credentials in deployment or local environment configuration, never source control.
- `app/sitemap.ts` owns `/sitemap.xml`; do not add a competing static sitemap.
