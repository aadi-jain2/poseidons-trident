# Cursor Master Prompt

Paste everything below the divider into Cursor Agent mode.

---

You are the lead frontend engineer, interaction designer, information architect, and scientific-communication editor for a high-stakes student research website.

Build a bespoke, publication-quality website for **Poseidon's Trident**, an environmental biotechnology and materials-engineering project investigating a magnetically recoverable lignin–chitosan–iron carrier with immobilized *Bacillus subtilis* for oil-spill remediation.

The website will be reviewed by science-competition judges, college-admissions readers, researchers, teachers, and non-specialists. It must look like a carefully art-directed project developed over many weeks, not a generic template or an AI-generated landing page. Its credibility must come from scientific structure, original visual language, transparent evidence, and documented student decisions—not flashy effects.

## Required sources

Before writing code, read completely:

- `website-handoff/README.md`
- `website-handoff/01_PROJECT_BRIEF.md`
- `website-handoff/02_SITE_CONTENT_SPEC.md`
- `website-handoff/03_VISUAL_DESIGN_SYSTEM.md`
- `website-handoff/04_SCIENTIFIC_EVIDENCE.md`
- `website-handoff/06_CONTENT_AND_LAUNCH_CHECKLIST.md`
- all project PDFs, data, images, and existing code in the repository

The handoff files are binding requirements. Original project documents are the primary source for project-specific facts. Literature supports general mechanisms but does not prove this project's performance.

## Phase 1 — discovery before implementation

Do not write application code immediately. First produce a discovery report containing:

1. Repository structure and current framework.
2. Project documents, images, figures, and datasets found.
3. Verified project facts.
4. Conflicts or inconsistencies among documents.
5. Missing information.
6. Proposed sitemap and reading journeys.
7. Proposed component architecture and content model.
8. Proposed visual concept.
9. Milestone-based implementation plan.

Create `CONTENT_REQUIRED.md` listing every missing fact. Never fill scientific gaps silently. After discovery, proceed only with assumptions that do not alter scientific meaning; preserve explicit placeholders for everything else.

## Scientific integrity

- Never invent results, data, error bars, statistical significance, citations, awards, dates, affiliations, team members, quotations, photographs, or experimental parameters.
- Never generate sample data that could be mistaken for project data.
- Mark major claims as `literature`, `project`, `proposed`, or `unverified` in the content model.
- Distinguish adsorption, absorption, biosorption, biodegradation, bioaugmentation, immobilization, and magnetic recovery.
- Do not claim that all *Bacillus subtilis* strains degrade petroleum.
- Do not claim biodegradation solely from reduced aqueous oil concentration or UV–Vis absorbance.
- Do not depict bacterial spores inside individual nanoscale particles. Use a hierarchical carrier, bead, gel, coating, or aggregate.
- Do not call the system safe, sustainable, field-ready, proven, non-toxic, or commercially viable without evidence.
- Do not claim novelty for individual materials or mechanisms.
- State limitations prominently.
- Use verified IEEE citations and DOI links.
- Italicize biological species names.
- Preserve exact units and conditions.
- Never present a literature result as project-generated evidence.

## Framework

If a good application exists, extend it without destructive replacement. If the repository has no application, use:

- Next.js App Router;
- TypeScript strict mode;
- Tailwind CSS or a structured CSS-token system;
- React Server Components by default;
- MDX or typed local content for scientific prose;
- custom SVG/HTML diagrams;
- a lightweight chart library only if verified data exists;
- no database or CMS unless genuinely necessary.

Keep dependencies minimal. Do not install a large component library that imposes a generic identity.

## Routes

Implement:

- `/` — narrative overview
- `/research` — motivation, question, hypothesis, literature, gap, novelty
- `/design` — materials, architecture, mechanisms, risks, alternatives
- `/methods` — workflow, groups, controls, measurements, safety, statistics
- `/results` — verified results or an honest research-in-progress state
- `/process` — dated decisions, failures, iterations, documentation
- `/about` — motivation, contribution, mentors, future direction
- `/references` — searchable/filterable IEEE bibliography
- `/downloads` — approved versioned files
- `/judge` — concise, printable judge view

## Visual direction

Follow `03_VISUAL_DESIGN_SYSTEM.md` closely. Create an oceanographic research-monograph aesthetic with material tactility:

- deep ocean navy and marine teal;
- lignin amber;
- chitosan pearl/off-white;
- iron graphite;
- coral used sparingly for limitations;
- editorial serif headings, clean sans-serif text, monospace data labels;
- precise grid, captions, figure numbers, evidence markers, and scientific marginalia;
- original diagrams instead of stock imagery;
- real project photography prioritized when available.

Avoid AI/template signatures:

- no purple/blue gradient mesh;
- no glowing cards;
- no endless identical feature grids;
- no fake statistics or testimonials;
- no “trusted by” logos;
- no generic environmental slogans;
- no excessive pills or rounded rectangles;
- no stock scientist photographs;
- no unrelated decorative molecules;
- no giant empty hero;
- no corporate copy or unsupported superlatives.

## Signature visual

Create an original hero mechanism diagram showing:

1. oil at a water interface;
2. a lignin–chitosan carrier approaching the oil;
3. surface adsorption;
4. microorganisms localized within/on a larger carrier architecture;
5. a separate biodegradation pathway;
6. iron-associated magnetic recovery.

Label it as a conceptual mechanism unless it reproduces measured project structure. It must work as a static diagram without JavaScript, enhance progressively, be keyboard operable, include accessible explanatory text, recompose vertically on mobile, and respect reduced motion.

## Typed content architecture

Create types for:

- `ProjectStatus`
- `EvidenceStatus`
- `ScientificClaim`
- `Reference`
- `MaterialRole`
- `ExperimentalGroup`
- `MethodStep`
- `ResultDataset`
- `ProcessEntry`
- `TeamContribution`
- `DownloadResource`
- `FigureMetadata`

Recommended files:

- `content/project.ts`
- `content/materials.ts`
- `content/mechanisms.ts`
- `content/methods.ts`
- `content/results.ts`
- `content/process.ts`
- `content/team.ts`
- `content/references.ts`
- `content/downloads.ts`

Each claim should support claim text, evidence status, citations, relevant project dataset, limitation, and date reviewed.

## Global components

Create accessible reusable components:

- `ResearchStatusBadge`
- `EvidenceLabel`
- `Citation`
- `ScientificDefinition`
- `MaterialRoleCard`
- `MechanismDiagram`
- `ExperimentGroupTable`
- `MethodFlow`
- `ResultFigure`
- `DataTableFallback`
- `LimitationCallout`
- `ContributionStatement`
- `ProcessEntry`
- `DownloadCard`
- `FigureCaption`
- `LastUpdated`

Use cards selectively. Employ editorial layouts, side notes, full-width figures, and comparison tables to avoid repetitive template sections.

## Results

If verified data exists, render charts from typed JSON or CSV. Every figure must include title, variable and units, conditions, sample size, error-bar definition, statistical method, factual takeaway, limitation, accessible data table, and source/download link.

If verified data does not exist, create a polished research-progress page explaining what will be measured and what evidence would support or reject the hypothesis. Never render mock data.

## College-application value

The `/process` page must show the student's thinking. Structure entries around question, evidence, decision, outcome/failure, resulting change, and student contribution. Use real notebooks and photographs when provided. Missing events remain placeholders; do not invent a frictionless success story.

## Transparency

Include:

- What the literature establishes
- What this project has demonstrated
- What remains unverified
- visible limitations
- exact student contribution
- mentor/collaborator attribution
- research dates and current status
- last-updated date
- editable tool-use disclosure

Suggested editable disclosure:

“Software-development tools assisted with website implementation. Scientific claims, interpretations, and citations were reviewed by the student researcher. Competition-specific disclosure requirements should be consulted before submission.”

## Accessibility and performance

Target WCAG 2.2 AA and Lighthouse Performance 90+, Accessibility 95+, Best Practices 95+, and SEO 95+.

Required:

- semantic landmarks and skip link;
- logical headings;
- keyboard navigation and visible focus;
- 4.5:1 normal-text contrast;
- 44 px touch targets;
- descriptive alt text and captions;
- accessible dialogs and charts;
- no color-only or hover-only information;
- reduced-motion support;
- usability at 200% zoom and 320 px;
- optimized responsive images;
- minimal client JavaScript;
- server-rendered content;
- no autoplay or trackers by default.

## SEO, print, and offline use

Implement unique metadata, canonical URLs via environment configuration, Open Graph cards, favicon, sitemap, robots file, and structured data using `CreativeWork`/`ScholarlyArticle` and `Person` only when verified fields exist.

Create print styles for `/research`, `/methods`, `/results`, `/references`, and `/judge`. Print output must retain citations and captions, keep figures legible, and remove navigation/motion. Judge View must remain useful after initial offline loading.

## Privacy

Do not expose private addresses, phone numbers, school records, signatures, unapproved forms, confidential mentor details, unsafe protocols, or information not designated public. Use a configurable contact link rather than collecting visitor data.

## Documentation deliverables

Create:

- `README.md` — setup, scripts, editing, data, assets, deployment
- `CONTENT_REQUIRED.md` — unresolved gaps
- `SCIENTIFIC_INTEGRITY.md` — claim model and prohibited claims
- `ASSET_MANIFEST.md` — asset source, permission, caption, alt text
- `DEPLOYMENT.md` — deployment and domain instructions

## Final testing

Before completion:

1. Run formatting, linting, type checking, tests, and production build.
2. Test at 320, 375, 768, 1024, and 1440 px.
3. Test keyboard navigation, focus, reduced motion, zoom, and print.
4. Verify every internal link and citation.
5. Search for `TODO`, `lorem`, `placeholder`, fake data, unsupported superlatives, and unverified numbers.
6. Confirm species names are italicized.
7. Confirm adsorption and biodegradation are never conflated.
8. Confirm no project outcome is borrowed from literature.
9. Report unresolved items instead of hiding them.

## Final delivery report

Report architecture, routes, components, content still required, claims needing student review, tests and scores, deployment steps, and recommended refinements.

Begin with Phase 1 discovery. Do not generate application code until the discovery report and content-gap list are complete.

