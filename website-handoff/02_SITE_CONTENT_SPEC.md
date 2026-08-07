# Website Content Specification

## 1. Experience model

The site must support three reading depths:

- **30 seconds:** problem, solution, status, and student identity.
- **3 minutes:** mechanism, novelty, experiment, and principal evidence.
- **15 minutes:** methods, results, references, limitations, and research process.

The homepage should tell a complete story, while deeper pages function as a research archive.

## 2. Navigation

Primary navigation:

- Overview
- Research
- Design
- Methods
- Results
- Process
- About

Utility navigation:

- References
- Downloads
- Judge View

On mobile, use a compact full-screen menu with visible focus states. Do not hide critical content behind hover interactions.

## 3. Homepage `/`

### 3.1 Hero

Required content:

- Project name.
- Accurate one-line description.
- Research-status badge.
- Student/team name.
- Primary CTA: `Explore the system`.
- Secondary CTA: `Read the research` or `View the paper` only if a public file exists.
- Bespoke system illustration showing water, oil, carrier, microorganisms, and magnetic recovery.

Suggested copy skeleton:

**Eyebrow:** Student research in environmental biotechnology  
**Headline:** Capturing oil is only the first step.  
**Subhead:** Poseidon's Trident investigates a recoverable biopolymer platform that couples oil adsorption with immobilized microbial degradation.  
**Status:** `[verified status]`

Do not use a full-screen stock photograph of an oil spill.

### 3.2 Thirty-second overview

Use three short cards:

1. **Capture** — lignin and chitosan associate with oil.
2. **Transform** — immobilized microorganisms act on accessible hydrocarbons.
3. **Recover** — the iron-containing carrier is separated magnetically.

Each card must include a limitation or status cue, not only a benefit.

### 3.3 Why combine pathways?

Use a two-column comparison:

- Adsorption is relatively rapid but transfers the contaminant.
- Biodegradation transforms susceptible compounds but is slower and environmentally constrained.

End with a single sentence explaining the integration hypothesis.

### 3.4 Interactive system architecture

Create a large, labelled diagram. Selecting a component opens a concise evidence panel:

- intended function;
- literature basis;
- how this project uses it;
- unresolved risk;
- relevant citation numbers.

This must work by click, keyboard, and touch. Hover can be an enhancement only.

### 3.5 Mechanism sequence

Use a horizontally scrolling sequence on desktop and vertical sequence on mobile:

1. Contact
2. Adsorption
3. Interfacial localization
4. Microbial metabolism
5. Magnetic separation
6. Analysis/reuse decision

Include a persistent visual distinction between physical and biological pathways.

### 3.6 Research question

Display the exact approved question in a restrained callout. Add hypothesis, variables, and status as small supporting items.

### 3.7 Experiment preview

Show confirmed experimental groups and the measurement workflow. Link to `/methods`.

### 3.8 Results preview

If verified results exist:

- show one principal graph;
- include units, n, error bars, and an interpretive caption;
- link to raw or processed data.

If they do not exist:

- show an honest research-progress panel;
- list the measurements that will determine whether the hypothesis is supported.

### 3.9 Novelty

Use an “existing evidence / project contribution” comparison. State that the innovation is the compatible integration and testing of functions.

### 3.10 Limitations

Show four to six high-priority limitations on the homepage and link to the complete limitations discussion.

### 3.11 Student contribution

Include:

- what motivated the work;
- two or three pivotal decisions;
- exact personal role;
- one lesson or design change;
- link to the research process.

### 3.12 Footer

Include:

- student/team attribution;
- research status;
- last updated date;
- email or approved contact link;
- references and downloads;
- accessibility statement;
- tool-use disclosure;
- no social-media icons unless real profiles are intentionally public.

## 4. Research page `/research`

Sections:

1. Focused problem statement.
2. Scientific motivation.
3. Research question.
4. Hypothesis.
5. Literature-to-design reasoning.
6. Research gap.
7. Novelty claim.
8. Expected contribution.
9. Definitions: adsorption, absorption, biosorption, biodegradation, bioaugmentation, immobilization.

Add inline IEEE citations and linked references. Avoid a generic history of oil spills.

## 5. Design page `/design`

Sections:

1. Design requirements.
2. Material-selection matrix.
3. System architecture.
4. Adsorption pathway.
5. Biodegradation pathway.
6. Magnetic-recovery pathway.
7. Immobilization architecture.
8. Compatibility risks.
9. Alternative designs considered.
10. Current prototype/formulation status.

Material-selection matrix columns:

- component;
- required function;
- mechanism;
- supporting literature;
- risk;
- validation method.

## 6. Methods page `/methods`

Sections:

1. Experimental overview.
2. Materials and biological agent.
3. Composite preparation.
4. Microbial immobilization.
5. Experimental groups.
6. Variables and controls.
7. Treatment procedure.
8. Analytical measurements.
9. Statistical analysis.
10. Biosafety and waste handling.
11. Reproducibility information.

Include a toggle between `Plain-language overview` and `Technical protocol` without duplicating content in the codebase.

Do not expose restricted or unsafe information. Do not imply competition approval unless documented.

## 7. Results page `/results`

### If results exist

Organize by scientific question, not chronology:

- Did the carrier adsorb oil?
- Did immobilization preserve viability?
- Was removal greater than the relevant controls?
- Was there evidence specifically supporting biodegradation?
- Could the material be recovered magnetically?
- Did performance persist across reuse cycles?

Every result block must include:

- question;
- graph/table;
- test conditions;
- n;
- uncertainty definition;
- statistical test;
- factual result;
- interpretation;
- limitation;
- data-download link.

### If results do not exist

Show:

- current status;
- planned measurements;
- success criteria;
- evidence needed to distinguish adsorption from biodegradation;
- no simulated data.

## 8. Process page `/process`

This page is important for college applications.

Use a research log rather than a generic timeline. Each entry should contain:

- date or research phase;
- question being addressed;
- decision or experiment;
- evidence considered;
- outcome or failure;
- what changed next;
- student's role;
- photograph or notebook excerpt if approved.

Feature at least one failed assumption or redesigned method. Authentic iteration is more credible than a frictionless success story.

## 9. About page `/about`

Sections:

1. Student introduction.
2. Why this problem matters personally/intellectually.
3. Skills developed.
4. Exact contribution statement.
5. Mentors and collaborators.
6. Research environment and facilities.
7. Future research questions.
8. Selected competitions or recognition, only if verified.
9. Contact.

Avoid a full resume dump. Link to a resume only if it is intentionally public and current.

## 10. References page `/references`

Features:

- IEEE numbering.
- Search by author, title, keyword, or DOI.
- Filters: oil biodegradation, B. subtilis, immobilization, chitosan, lignin, magnetic recovery, biosorption.
- DOI links.
- “How this source informed the project” notes for key sources.
- No citations generated from unverified metadata.

## 11. Downloads page `/downloads`

Potential items:

- research paper;
- proposal;
- poster;
- methods summary;
- evidence matrix;
- public dataset;
- project one-pager;
- approved presentation.

Each item should show file type, version, date, size, and status. Do not publish drafts accidentally.

## 12. Judge View `/judge`

Create a focused, printable view containing:

1. Problem and research question.
2. Hypothesis.
3. Design criteria.
4. Experimental groups and controls.
5. Primary result or current status.
6. Novelty.
7. Limitations.
8. Student contribution.
9. Next experiment.
10. QR-friendly links to paper and data.

The view must work without animation and remain useful if printed to PDF.

## 13. Global content components

Build reusable components for:

- `ResearchStatusBadge`
- `EvidenceLabel` with Literature / Project / Proposed / Unverified states
- `Citation`
- `ScientificDefinition`
- `MaterialRoleCard`
- `MechanismDiagram`
- `ExperimentGroupTable`
- `ResultFigure`
- `DataTableFallback`
- `LimitationCallout`
- `ContributionStatement`
- `DownloadCard`
- `ProcessEntry`
- `LastUpdated`

## 14. Content details that must be collected

- final title and spelling;
- final one-line description;
- student/team names;
- school and location, if public;
- exact research dates;
- current research status;
- exact B. subtilis strain and source;
- confirmed formulation and scale;
- confirmed experimental groups;
- replicate numbers;
- measurement methods;
- statistics;
- real results and raw data;
- photographs and permissions;
- mentor contribution;
- awards and competition names;
- approved downloads;
- contact method;
- domain name.

