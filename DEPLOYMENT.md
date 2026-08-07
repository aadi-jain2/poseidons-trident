# Deployment

## Prerequisites

- Node.js 20+ (built and tested with Node 24.x).
- `npm install` at the repository root.

## Environment variables

Set these before building for production (e.g. in a `.env.local` file, or in your hosting provider's environment-variable settings):

| Variable | Purpose | Required for launch |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical domain used for `metadataBase`, canonical `<link>` tags, the sitemap, `robots.txt`, the Open Graph image, and structured data. Must be the final public URL with no trailing slash (e.g. `https://poseidonstrident.org`). | Yes |
| `NEXT_PUBLIC_CONTACT_HREF` | The contact link shown in the footer and `/about`. Use a `mailto:` address or a form URL. Do not wire up a form that collects visitor data without updating the privacy statement. | Yes |

Without these, the site builds and runs with placeholder defaults (`https://example-poseidons-trident.org`, `mailto:contact@example.org`) — do not launch with the defaults in place.

## Build and run

```bash
npm install
npm run build   # runs next build (includes type-checking)
npm run start   # serves the production build on port 3000 by default
```

To run on a specific port: `npm run start -- --port 4000` (or set the `PORT` environment variable, depending on your host).

## Recommended hosting

This is a standard Next.js App Router project (static + a small number of server-generated routes: `sitemap.xml`, `robots.txt`, `opengraph-image`). It deploys cleanly to:

- **Vercel** (zero-config; connect the repository and set the two environment variables above).
- Any Node.js host that can run `next start` (e.g. a VPS, Render, Railway, Fly.io) behind a reverse proxy with HTTPS.
- A fully static export is **not** currently configured (the OG image route and `sitemap.ts`/`robots.ts` use the Node runtime by default), so use `next start` rather than `next export`-only hosting unless those routes are adapted.

## Domain and DNS

1. Point the production domain's DNS at the chosen host per that host's instructions.
2. Set `NEXT_PUBLIC_SITE_URL` to match the final domain exactly (including `https://`).
3. Re-deploy after changing environment variables — they are read at build time for static metadata.

## Pre-launch checklist

Before pointing a real domain at this site, confirm:

- [ ] `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_HREF` are set to real, final values.
- [ ] Every item in `CONTENT_REQUIRED.md` has been reviewed — launching with open placeholders is acceptable only if they remain visibly marked as placeholders, per `SCIENTIFIC_INTEGRITY.md`.
- [ ] `npm run build`, `npm run lint`, and `npx tsc --noEmit` all pass with no errors.
- [ ] The tool-use disclosure text in `content/project.ts` has been checked against the actual competition's AI-tool-disclosure rules.
- [ ] No file in `content/downloads.ts` is published without explicit approval.

## Rollback

Because there is no database, rollback is purely a matter of redeploying a previous git commit/build artifact — there is no data migration to reverse.
