# Asset Manifest

Tracks every image, figure, diagram, and media asset used on the site: its source, permission status, caption, and alt text. Per `website-handoff/05_CURSOR_MASTER_PROMPT.md`, no stock photography or unrelated decorative imagery is used — only original diagrams, commissioned illustrative sketches, and (once available) real project photography.

## Status: no photographic or data-figure assets exist yet

As of this build, the repository contains no project photographs, notebook scans, characterization images (SEM/FTIR/VSM/etc.), or datasets. Visual assets on the site are **original, hand-built SVG diagrams/icons** and **AI-generated illustrative sketches commissioned specifically for this site** (both listed below) — never stock photography, and never presented as real project data or photography.

## AI-generated illustrative sketches (in-repo, `public/images/`)

Generated via an AI image model (Gemini/ChatGPT image generation) from prompts written for this project, describing the same mechanism steps and diagram grammar as `content/mechanisms.ts` and `website-handoff/03_VISUAL_DESIGN_SYSTEM.md` §9. These are conceptual illustrations only — they do not depict real project photography, microscopy, or measured structure, and every place they appear on the site carries an adjacent "Illustrative sketch" label plus `alt=""` (decorative, since the accessible description is the adjacent prose text).

| Asset | Location | Used on | Source | Permission | Caption / alt text |
|---|---|---|---|---|---|
| Stage 1 — Contact | `public/images/mechanism/01-contact.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned by the student researcher for this website, 2026-08-07 | Original commission; not a stock asset | Decorative (`alt=""`); accessible text is the adjacent stage description in `content/mechanisms.ts`. Labeled "Illustrative sketch -- not project photography." |
| Stage 2 — Adsorption | `public/images/mechanism/02-adsorption.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Stage 3 — Interfacial localization | `public/images/mechanism/03-interfacial-localization.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Stage 4 — Microbial metabolism | `public/images/mechanism/04-microbial-metabolism.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. Sketch was prompted to keep organisms drawn on/within a larger hierarchical carrier bead, never inside an individual nanoparticle, per the scientific-integrity guardrail. |
| Stage 5 — Magnetic separation | `public/images/mechanism/05-magnetic-separation.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Stage 6 — Analysis / reuse decision | `public/images/mechanism/06-analysis-reuse.png` | `/` hero (`MechanismDiagram`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Lignin nanoparticle swatch | `public/images/materials/lignin-nanoparticles.png` | `/design` (`MaterialRoleCard`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Decorative (`alt=""`); labeled "Illustrative sketch -- not a micrograph or characterization image." Not to be confused with a real SEM/characterization image once one exists. |
| Chitosan matrix swatch | `public/images/materials/chitosan-matrix.png` | `/design` (`MaterialRoleCard`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Iron nanoparticle / magnetic-phase swatch | `public/images/materials/iron-nanoparticles.png` | `/design` (`MaterialRoleCard`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Same as above. |
| Oil-water interface motif | `public/images/motifs/oil-water-interface.png` | `/` and `/design` (`OilWaterDivider`) | AI-generated illustrative sketch, commissioned 2026-08-07 | Original commission | Purely decorative (`aria-hidden`), the signature "oil-water interface line" section divider called for in `website-handoff/03_VISUAL_DESIGN_SYSTEM.md` §6. Carries no information not already in surrounding text. |

**Note:** a matching "generic apparatus / lab-setup notebook sketch" for `/process` was planned but not generated; `/process` currently has no image asset.

## Original diagram assets (in-repo, code-generated)

| Asset | Location | Type | Source | Permission | Caption / alt text |
|---|---|---|---|---|---|
| Site icon / favicon | `app/icon.svg` | Inline SVG, illustrative (trident mark) | Original, authored for this project | N/A (original work) | Decorative browser-chrome icon; not part of page content. |
| Open Graph share image | `app/opengraph-image.tsx` | Generated PNG (via `next/og` `ImageResponse`) | Original, generated from `content/project.ts` text | N/A (original work) | Social-share card; text mirrors the homepage hero copy. |

## Required fields for every future asset

When a real photograph, notebook scan, characterization image, or dataset is added, add a row here (or a dedicated entry if there are many) with:

- **File path** (under `public/` or an approved external host)
- **Type** (photograph / scan / micrograph / spectrum / chart / dataset)
- **Source** (who took/generated it, and when)
- **Permission** (confirmation that the student researchers and any identifiable people in it have approved public use)
- **Caption** (as shown via `FigureCaption` / `FigureMetadata`)
- **Alt text** (a real, specific description — not "image of experiment")
- **Figure number** (sequential, matching `FigureMetadata.figureNumber`)
- **Date**

## Explicitly excluded sources

- The alternate pitch document and any imagery/graphics from it — excluded per explicit user decision (different, non-authoritative project framing).
- The unrelated report — excluded per explicit user decision (unrelated project).
- `ST YAU BIO .pdf` itself — an internal, "Rough draft" competition-submission document; not published as a downloadable or embedded asset without explicit approval (see `content/downloads.ts` and `CONTENT_REQUIRED.md`).
