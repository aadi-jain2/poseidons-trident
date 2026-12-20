# Poseidon’s Trident

An independent student research site about removing oil from water and retrieving the treatment material. The site distinguishes the proposed design, the team's report of testing and work published by other researchers.

## Running locally

Use Node 24 and npm. The lockfile pins the dependency tree. The app uses Next.js App Router, React, strict TypeScript, CSS and local fonts.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright starts a local production server on port 3435. Leave that port free or set CI=1 to fail if it is occupied. To use an existing Chromium, set CHROMIUM_PATH to the executable instead of installing a browser. Tests include automated accessibility checks on mobile and desktop. Also check keyboard focus, contrast over imagery, browser zoom and print layout manually.

## Reading paths

| Page | Purpose |
| --- | --- |
| / | Follow a sample from the oil–water interface to collection |
| /results | Distinguish oil removal, carrier recovery and unresolved oil fate |
| /science | Examine proposed materials, mechanisms and limits |
| /methods | Review comparison groups, possible calculations and characterization |
| /about | Read the rationale and questions for collaborators |
| /references | Search external papers and find project records |
| /brief | Print a single-page study overview |

## Editing

- Start with [scientific integrity](SCIENTIFIC_INTEGRITY.md) and [source requests](CONTENT_REQUIRED.md). Keep raw and private records outside this public repository.
- `content/study.ts` holds the shared measurement definitions, observation states, material roles and illustration labels. `content/references.ts` contains stable citation IDs and DOI links.
- `app/` holds server-rendered routes and metadata. Client interactions live in `components/`. Shared styles are in `app/globals.css`.
- See the [asset inventory](ASSET_MANIFEST.md), [release notes](DELIVERY_REPORT.md) and [hosting guide](DEPLOYMENT.md).
- The original discovery report and website-handoff folder document development history. The current website supersedes their page layouts and implementation instructions.
