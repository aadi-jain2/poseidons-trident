> Historical snapshot of the original design. See README.md for the current site and SCIENTIFIC_INTEGRITY.md for evidence requirements.

# Discovery Report — Poseidon's Trident Website

Date of this discovery pass: 2026-08-06. This report is the Phase 1 deliverable required by `website-handoff/05_CURSOR_MASTER_PROMPT.md` before any application code was written.

## 1. Repository structure and current framework

At the start of this work, the repository (`Poseiden Trident/`, a git repo with no commits yet) contained only:

- `website-handoff/` — the 7 binding specification documents (README + `01`–`06`).
- Three original project PDFs (source drafts, one excluded unrelated report, one excluded alternate pitch) — gitignored, not part of the published repository.
- `Poseidons-Trident-Website-Handoff.zip` — the source archive for `website-handoff/`.
- `tmp/pdfs/{geep,styau,untitled}/` — page-by-page PNG renders and contact sheets of the three PDFs (produced by a prior session, used here to read the PDFs).
- `.agents/`, `.codex/` — empty.

No application code, no `package.json`, no framework existed. This is a greenfield build: Next.js (App Router) + TypeScript strict + Tailwind CSS + React Server Components by default, per the handoff's framework guidance.

## 2. Project documents, images, figures, and datasets found

| File | Content | Disposition |
|---|---|---|
| `website-handoff/README.md` | Handoff package guide, non-negotiable rule | Binding requirement |
| `website-handoff/01_PROJECT_BRIEF.md` | Scientific/strategic/audience context | Binding requirement |
| `website-handoff/02_SITE_CONTENT_SPEC.md` | Page-by-page IA | Binding requirement |
| `website-handoff/03_VISUAL_DESIGN_SYSTEM.md` | Visual identity | Binding requirement |
| `website-handoff/04_SCIENTIFIC_EVIDENCE.md` | Claim guardrails, 14 IEEE references | Binding requirement |
| `website-handoff/05_CURSOR_MASTER_PROMPT.md` | This build's instructions | Binding requirement |
| `website-handoff/06_CONTENT_AND_LAUNCH_CHECKLIST.md` | Launch checklist | Binding requirement |
| Primary source draft (9 pages) | Rough-draft science-competition abstract/proposal for "Poseidon('s) Trident" | **Primary, authoritative project source** |
| Secondary pitch document (12 pages) | Separate pitch script pairing "Poseidon Trident" (adsorption + magnetic recovery only) with an unrelated education initiative | **Excluded per explicit user decision** — different framing, no *B. subtilis*, literature numbers presented as if supporting "our design" |
| Unrelated report (7 pages) | Unrelated report on peat-swamp restoration / PGPR seed treatment | **Excluded per explicit user decision** — not about oil-spill remediation |

No photographs, notebooks, raw datasets, figures, or characterization data (SEM/FTIR/VSM images, spectra, chromatograms) were found anywhere in the repository. No approved downloadable files (paper, poster, proposal, dataset) exist yet.

## 3. Verified project facts (from the primary source draft, cross-checked against the handoff)

- **Project title (as written in the source, inconsistently):** "POSEIDON'S TRIDENT" (bold header) vs. "Poseidon Trident" (body prose, no apostrophe). Not resolved — see `CONTENT_REQUIRED.md`.
- **Full title:** "A Bio-Inspired Magnetic Hybrid Nanocomposite for Marine Oil Spill Remediation."
- **Team and affiliation:** named in the source draft; omitted from the public site by explicit site-owner decision (see `CONTENT_REQUIRED.md`).
- **Document status:** explicitly labelled "Rough draft" — this is a draft abstract/proposal, not a final paper.
- **Materials and synthesis (as described):**
  - Lignin nanoparticles, 40–80 nm, synthesized via acid precipitation. Role: hydrophobic oil affinity.
  - Chitosan nanoparticles, 50–200 nm, prepared via microemulsion method. Role: structural integrity and bacterial immobilization.
  - *Bacillus subtilis* spores introduced into the chitosan solution before particle formation, achieving in-matrix immobilization during synthesis (strain identity not specified).
  - Lignin and chitosan nanoparticle populations electrostatically co-assembled.
  - Iron nanoparticles, ~20 nm — described once as "biosynthesised" and once as "physcosynthesized" (unresolved terminology conflict). Role: magnetic separation after use.
  - Structure stabilized via glutaraldehyde crosslinking.
- **Planned characterization methods:** SEM (morphology), FTIR (functional-group analysis), VSM (magnetic behavior), zeta potential (electrostatic assembly confirmation), swellability analysis (network response).
- **Planned experimental groups (exactly four, all future-tense/"will be tested"):** oil only; free *B. subtilis* only; nanocomposite without bacteria; full Poseidon Trident system. Medium: simulated seawater. Model hydrocarbon: diesel. Quantification: UV-Vis spectroscophy.
- **Stated purpose:** determine whether bacterial immobilization within a bio-sourced magnetic nanocomposite can improve hydrocarbon remediation while reducing the risk of secondary bacterial dispersal, and whether the approach could offer a lower-cost, environmentally safer option for resource-constrained coastal regions (framed as a possibility, not a claim).
- **Results:** none exist. All method language is future tense. There is no data, no figures, no statistics.
- **Six raw reference links in the draft** (mdpi.com/1420-3049/30/15/3313; sciencedirect.com/…/S0001868613001176; sciencedirect.com/…/S0048969721068303; researchgate.net/publication/350060814_…; pubs.acs.org/doi/10.1021/acsestengg.3c00109; link.springer.com/article/10.1007/s10853-021-06568-9). Only the ACS ES&T Engineering link matches a reference already verified in `04_SCIENTIFIC_EVIDENCE.md` (ref. [13], Pete et al. 2023). The other five are **not** in the handoff's verified 14-reference list and have not been independently verified for this build — they are listed in `CONTENT_REQUIRED.md`, not cited on the site.

## 4. Conflicts or inconsistencies among documents

1. **Title spelling/punctuation** — "Poseidon's Trident" (handoff docs) vs. "POSEIDON'S TRIDENT" vs. "Poseidon Trident" (source PDF, both forms appear). Left as an explicit placeholder; site currently uses "Poseidon's Trident" as a working display title per the handoff default, flagged for student confirmation.
2. **Iron-nanoparticle synthesis terminology** — "biosynthesised" (p.3 of the draft) vs. "physcosynthesized" (p.4 of the same draft, likely a typo for "phytosynthesized" or "physiosynthesised"). Not resolved; site describes the iron phase without asserting either term as final.
3. **Two incompatible public framings of "Poseidon Trident"** exist across the source documents (the bioremediation study vs. an adsorption-only pitch with a different, unnamed team and aspirational partner list). Per explicit user decision, only the bioremediation-study framing is used; the other material is not represented as fact anywhere on the site.
4. **Reference-list mismatch** — the draft's own reference links only partially overlap the handoff's verified 14-reference bibliography (see §3). The site's `/references` page uses only the handoff's 14 verified IEEE-formatted references; the five unreconciled draft links are logged as an open item, not fabricated into citations.
5. **No explicit single-sentence research question or hypothesis** exists in the source document — only a purpose/aim paragraph. The site uses the working research question and hypothesis already drafted in `01_PROJECT_BRIEF.md` (§6–7), explicitly labelled as a working form pending student confirmation, rather than inventing a tighter sentence.

## 5. Missing information

See `CONTENT_REQUIRED.md` for the full, itemized list. In summary: final title spelling; exact research question/hypothesis wording; *B. subtilis* strain identity and source; iron-NP synthesis-route terminology; oil concentration, carrier dose, inoculum concentration; temperature/pH/salinity/agitation/aeration; replicate counts; incubation/sampling timepoints; statistical analysis plan; any actual results; research dates and precise current-status label; individual per-teammate contribution breakdown (if published); mentor contribution and adult sponsor (if named); biosafety/competition approvals; approved downloads; contact method; domain name; photographs/notebooks for `/process`; reconciliation of the draft's five unverified reference links.

## 6. Proposed sitemap and reading journeys

- **30-second reader:** `/` hero (title, one-line description, status badge) → 30-second overview cards → limitations teaser.
- **3-minute reader:** `/` mechanism diagram + research-question callout + novelty section → `/design` material-selection matrix → `/results` (progress state).
- **15-minute reader:** `/research` → `/design` → `/methods` → `/results` → `/process` → `/references` → `/downloads`.
- **Judge:** `/judge` — single printable page covering problem, hypothesis, design criteria, groups/controls, current status, novelty, limitations, contribution, next experiment.
- Utility: `/about`, `/references`, `/downloads` reachable from every page footer/utility nav.

Routes: `/`, `/research`, `/design`, `/methods`, `/results`, `/process`, `/about`, `/references`, `/downloads`, `/judge`, plus `sitemap.xml`, `robots.txt`, and a custom 404.

## 7. Proposed component architecture and content model

**Typed content (`content/*.ts`)**, each entity typed per `types.ts` (`ProjectStatus`, `EvidenceStatus`, `ScientificClaim`, `Reference`, `MaterialRole`, `ExperimentalGroup`, `MethodStep`, `ResultDataset`, `ProcessEntry`, `TeamContribution`, `DownloadResource`, `FigureMetadata`):

- `project.ts` — identity, status, research question/hypothesis, novelty statement.
- `materials.ts` — lignin, chitosan, *B. subtilis*, iron nanoparticles, crosslinker, each with role/mechanism/evidence status/limitation.
- `mechanisms.ts` — the three pathways (adsorption, biodegradation, magnetic recovery) and the mechanism-diagram step data.
- `methods.ts` — synthesis steps, characterization methods, the four experimental groups.
- `results.ts` — empty/progress-state dataset with planned measurements and success criteria (no mock data).
- `process.ts` — research-log entries (currently limited to what's documented; placeholders for missing dated entries).
- `references.ts` — the 14 verified IEEE references from `04_SCIENTIFIC_EVIDENCE.md`.
- `downloads.ts` — currently empty (no approved files); typed and ready for real entries.

**Components (`components/`):** `ResearchStatusBadge`, `EvidenceLabel`, `Citation`, `ScientificDefinition`, `MaterialRoleCard`, `MechanismDiagram`, `ExperimentGroupTable`, `MethodFlow`, `ResultFigure`, `DataTableFallback`, `LimitationCallout`, `ContributionStatement`, `ProcessEntry`, `DownloadCard`, `FigureCaption`, `LastUpdated`, plus layout primitives (`SiteHeader`, `SiteFooter`, `SkipLink`).

## 8. Proposed visual concept

Oceanographic research-monograph aesthetic per `03_VISUAL_DESIGN_SYSTEM.md`: dark oceanic hero → cleaner diagrammatic mechanism section → light lab-paper `/methods` → data-forward restrained `/results` → warmer tactile `/process`. Exact color tokens, type stack (serif/sans/mono), evidence markers (L/P/H/U), and anti-AI-template rules from the design doc are applied verbatim. No stock imagery; all diagrams are original SVG.

## 9. Milestone-based implementation plan

1. Discovery deliverables (this report + `CONTENT_REQUIRED.md`) — **done**.
2. Scaffold Next.js/TS/Tailwind app, design tokens, base layout.
3. Typed content model population.
4. Core shared components, including the signature `MechanismDiagram`.
5. All 10 routes + print stylesheets.
6. SEO/accessibility/performance pass.
7. Documentation deliverables (`README.md`, `SCIENTIFIC_INTEGRITY.md`, `ASSET_MANIFEST.md`, `DEPLOYMENT.md`).
8. Testing pass (lint, type-check, build, responsive, keyboard, print, integrity sweep).
9. Final delivery report.
