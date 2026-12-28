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
| / | Explore the material, the two measurements and the spill context |
| /results | Distinguish oil removal, carrier recovery and unresolved oil fate |
| /science | Examine proposed materials, mechanisms and limits |
| /methods | Review comparison groups, possible calculations and characterization |
| /about | Read the rationale and questions for collaborators |
| /references | Search external papers and find project records |
| /brief | Print a single-page study overview |
| /downloads | Open the research PDF, CSV bibliography and original illustrations |
| /research | Read the working hypothesis and prior research |
| /design | Compare material roles, proposed dimensions and limitations |
| /process | Review design history and unresolved details |
| /economics | Compare repeated use against a user-supplied benchmark |

## Editing

- Start with [scientific integrity](SCIENTIFIC_INTEGRITY.md) and [source requests](CONTENT_REQUIRED.md). Keep raw and private records outside this public repository.
- `content/study.ts` holds the shared measurement definitions, observation states and material roles. `content/references.ts` contains stable citation IDs and DOI links.
- `editorial/` holds the homepage, study design, sources and shared navigation. The corresponding route handlers use `lib/editorial.ts` to prerender these as HTML. The assets, interactive diagrams and economics tools use `public/assets/`, `public/style.css`, `public/site.js` and `public/economics.js`.
- The remaining routes use Next pages in `app/`, components in `components/` and styles from `app/globals.css`. The cost-per-batch model lives in `lib/cost.ts`.
- Keep changes to the evidence record in sync across the homepage, study design, brief, results, bibliography and PDF. The release tests check the public DOI links, CSV entries and calculation examples.
- See the [asset inventory](ASSET_MANIFEST.md), [release notes](DELIVERY_REPORT.md) and [hosting guide](DEPLOYMENT.md).
- The original discovery report and website-handoff folder document development history. The current website supersedes their page layouts and implementation instructions.
