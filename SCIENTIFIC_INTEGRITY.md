# Scientific Integrity — Claim Model and Prohibited Claims

This document governs every scientific statement on the Poseidon's Trident website. It implements the guardrails from `website-handoff/04_SCIENTIFIC_EVIDENCE.md` and `website-handoff/05_CURSOR_MASTER_PROMPT.md`. Read this before editing any content in `content/*.ts` or any page under `app/`.

## The claim model

Every scientific statement on the site is typed with an `EvidenceStatus` (`content/types.ts`) and rendered with the corresponding `EvidenceLabel` marker:

| Status | Marker | Meaning | When to use it |
|---|---|---|---|
| `literature` | **L** | Supported by a cited, verified external source | The claim is general scientific background, not something this project measured. Must carry a `Citation`/`refId` pointing to `content/references.ts`. |
| `project` | **P** | This project has actually done/measured this | Only for confirmed facts from the project's own materials (e.g. "lignin nanoparticles are synthesized via acid precipitation") — not for results, since none exist yet. |
| `proposed` | **H** | A hypothesis, plan, or intended mechanism | Anything phrased as "is intended to," "will be tested," or "is designed to." The majority of the site's mechanism/design claims are this status. |
| `unverified` | **U** | Not yet confirmed one way or another | Terminology conflicts, missing parameters, and anything listed in `CONTENT_REQUIRED.md`. |

**Rule:** if you cannot immediately say which of these four applies to a new sentence, do not publish the sentence until you can.

## Prohibited claims (never write these without new, confirmed evidence)

- Never invent results, data points, error bars, statistical significance, citations, awards, dates, affiliations, team members, quotations, photographs, or experimental parameters.
- Never generate placeholder/sample/mock data that could be mistaken for real project data. `content/results.ts` must never contain a populated `dataPoints` array or `figure` object until real, verified measurements exist.
- Never claim that all *Bacillus subtilis* strains degrade petroleum. Strain-specificity must be stated wherever the species is discussed as a degrader.
- Never claim biodegradation from reduced aqueous oil concentration or UV-Vis absorbance alone — these methods cannot distinguish adsorption, emulsification, settling, scattering, and biodegradation from one another. See `content/methods.ts` (`uv-vis-analysis` step) and the `LimitationCallout` on `/methods` and `/results`.
- Never depict bacterial spores inside an individual nanoscale particle. The immobilization architecture is a hierarchical carrier/bead/gel/aggregate with organisms localized on/within the larger matrix — see the `microbial-metabolism` stage in `content/mechanisms.ts` and the "Immobilization architecture" section of `/design`.
- Never call the system safe, sustainable, field-ready, proven, non-toxic, or commercially viable without direct supporting evidence.
- Never claim novelty for the individual materials (lignin, chitosan, iron nanoparticles) or individual mechanisms (adsorption, immobilization, magnetic recovery) — each is independently documented in the literature (`content/references.ts`). The project's novelty claim (`content/project.ts`, `noveltyClaim`) is about the *combination and integration*, not the parts.
- Never present a literature result (anything with `EvidenceStatus: "literature"`) as if it were project-generated evidence. If a sentence describes what *this project* found, it must be `project` status and traceable to a real project source.
- Never state that adsorption and biodegradation are the same process, or that magnetic recovery constitutes biodegradation.

## Terminology distinctions (must remain distinct everywhere)

- **Adsorption** — surface association. Used for the carrier's oil-capture mechanism.
- **Absorption** — bulk penetration. Not used as a synonym for adsorption.
- **Biosorption** — a broad, metabolically-independent physicochemical umbrella term. Used only when the umbrella meaning is intended.
- **Biodegradation** — enzymatic transformation by living organisms. Requires more evidence than physical disappearance of oil from water.
- **Bioaugmentation** — adding selected microorganisms to a system.
- **Immobilization** — physical localization/confinement of cells or spores on/within a carrier.
- **Magnetic recovery** — physical separation of the carrier using a magnetic field. Never described as, or conflated with, biodegradation.

Species names (*Bacillus subtilis*) must always be italicized via the `<Species>` component, never plain text or manual markdown asterisks.

## Required disclosures

- Every page that discusses methodology or results must make limitations visible (via `LimitationCallout`), not buried in a footnote.
- The tool-use disclosure in `content/project.ts` (`toolUseDisclosure`) must remain visible in the site footer and must be reviewed against the actual competition's disclosure rules before submission (see `CONTENT_REQUIRED.md`).
- `content/downloads.ts` must stay empty until a file has explicit approval for public release — publishing a "Rough draft" competition-submission PDF without approval is a privacy/competition-compliance violation, not just a content-quality issue.

## Process for adding a new claim

1. Identify the correct `EvidenceStatus`.
2. If `literature`, add/find the reference in `content/references.ts` first (real DOI required), then cite it via `<Citation refId="..." />`.
3. If `project`, verify against `ST YAU BIO .pdf` or a newer confirmed source — do not infer from literature.
4. If the fact is not confirmed, write it as `proposed` or `unverified` and add the specific open question to `CONTENT_REQUIRED.md` rather than guessing.
5. Attach a `limitation` string wherever the claim could be misread as stronger than the evidence supports.
