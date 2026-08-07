# Poseidon's Trident — Website

A bespoke, scientifically-rigorous Next.js website for Poseidon's Trident, an independent student research project in environmental biotechnology and materials engineering.

See `DISCOVERY_REPORT.md` for the full discovery findings and `CONTENT_REQUIRED.md` for every fact still needing confirmation before launch. Read `SCIENTIFIC_INTEGRITY.md` before editing any scientific claim.

## Stack

- Next.js 16 (App Router), TypeScript strict mode, React Server Components by default.
- Tailwind CSS v4, driven by CSS custom-property design tokens in `app/globals.css` (`@theme inline`).
- No CMS, no database, no chart library (no verified project data exists yet — see `content/results.ts`).
- Client JavaScript is limited to two small, well-scoped components: the mobile navigation disclosure (`components/MobileNav.tsx`) and the references search/filter UI (`components/ReferencesExplorer.tsx`). Everything else, including the signature mechanism diagram, is server-rendered and works without JavaScript (the diagram's interactivity uses native `<details>/<summary>`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000 (or the next free port)
npm run build    # production build + type-check
npm run start    # serve the production build
npm run lint     # ESLint
```

Type-checking without a build: `npx tsc --noEmit`.

## Project structure

```
app/                 Routes (App Router). One folder per route; see below.
components/          Shared, accessible UI components (see the full list below).
content/             Typed content model — the single source of truth for every page.
lib/                 Small utilities: navigation config, env-driven URLs, class-name helper.
public/              Static assets.
website-handoff/     The original binding specification documents (do not delete).
```

### Routes

`/`, `/research`, `/design`, `/methods`, `/results`, `/process`, `/about`, `/references`, `/downloads`, `/judge`, plus `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `app/opengraph-image.tsx`, and `app/icon.svg`.

### Content model (`content/`)

Every page reads from typed content files instead of hardcoded prose, so a scientific fact only needs to be corrected in one place:

- `types.ts` — shared types (`EvidenceStatus`, `ScientificClaim`, `Reference`, `MaterialRole`, `ExperimentalGroup`, `MethodStep`, `ResultDataset`, `ProcessEntryData`, `TeamContribution`, `DownloadResource`, `FigureMetadata`, etc.)
- `project.ts` — identity, status, research question, hypothesis, novelty claim.
- `materials.ts` — the five material roles (lignin, chitosan, *B. subtilis*, iron nanoparticles, crosslinker).
- `mechanisms.ts` — the six mechanism-diagram stages and the three pathway summaries.
- `methods.ts` — the six/four experimental groups and the nine protocol steps.
- `results.ts` — the six pending research questions (no chart data — none exists yet).
- `process.ts` — research-log entries.
- `references.ts` — the 14 verified IEEE references.
- `downloads.ts` — currently empty; typed and ready for approved files.

Every claim/material/step carries an `EvidenceStatus` (`literature` / `project` / `proposed` / `unverified`), rendered everywhere via the `EvidenceLabel` component (the L/P/H/U marker from the visual design system).

### Components (`components/`)

`ResearchStatusBadge`, `EvidenceLabel`, `Citation`/`CitationList`, `Species`, `ScientificDefinition`/`DefinitionList`, `MaterialRoleCard`, `MechanismDiagram` (the signature hero diagram), `ExperimentGroupTable`, `MethodFlow`, `ResultFigure`, `DataTableFallback`, `LimitationCallout`, `ContributionStatement`, `ProcessEntry`, `DownloadCard`, `FigureCaption`, `LastUpdated`, `StructuredData`, plus layout primitives `SiteHeader`, `SiteFooter`, `SkipLink`, `MobileNav`, and `ReferencesExplorer`.

## Editing content

1. **Never edit prose facts inside `app/**/page.tsx` when a content file already models that fact.** Edit the corresponding file in `content/` instead — pages import from there.
2. **Never fill a placeholder with an invented fact.** Placeholders are typed and visually flagged (e.g. `[PLACEHOLDER: ...]`, `"UNVERIFIED"`) — see `CONTENT_REQUIRED.md` for the authoritative list of everything still open. Replace a placeholder only once the fact has been confirmed by the student researchers, and remove the corresponding line from `CONTENT_REQUIRED.md` when you do.
3. **Every new scientific claim needs an `EvidenceStatus`.** Use `literature` only when a citation in `content/references.ts` directly supports it; use `project` only for something this project has actually measured; use `proposed` for a stated hypothesis/plan; use `unverified` for anything else.
4. **Citations:** add the reference to `content/references.ts` first (with a real DOI), then reference it by `id` via `<Citation refId="..." />`. Never cite a source that isn't in that file.
5. **Species names:** wrap taxonomic names in `<Species>...</Species>` (italicizes) instead of hardcoding `<em>` or markdown asterisks.
6. **Adsorption vs. biodegradation:** see `SCIENTIFIC_INTEGRITY.md` before writing about oil removal — the two must never be conflated.

## Data and assets

No verified project data (figures, spectra, photographs, datasets) exists yet. See `ASSET_MANIFEST.md`. When real assets arrive:

- Add the file under `public/` (or an approved external host) with a real caption/alt text/permission entry in `ASSET_MANIFEST.md`.
- Populate `content/downloads.ts` for approved downloadable files, or `content/results.ts` (`dataPoints`) for verified figures — never with placeholder/mock numbers.

## Environment configuration

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for metadata, OG images, sitemap, robots, structured data | `https://example-poseidons-trident.org` |
| `NEXT_PUBLIC_CONTACT_HREF` | Contact link in the footer/about page (`mailto:` or a form URL) | `mailto:contact@example.org` |

Set both in a `.env.local` file (not committed) before deployment. See `DEPLOYMENT.md`.

## Deployment

See `DEPLOYMENT.md`.
