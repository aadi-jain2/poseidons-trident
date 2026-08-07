/**
 * Shared content types for the Poseidon's Trident website.
 *
 * These types encode the scientific-integrity guardrails from
 * `website-handoff/04_SCIENTIFIC_EVIDENCE.md`: every claim must carry an
 * evidence status, and placeholders must be explicit and typed rather than
 * silently omitted.
 */

/** Where the project currently stands. Never use an unsupported status. */
export type ProjectStatus =
  | "concept-development"
  | "experimental-planning"
  | "testing-in-progress"
  | "preliminary-results"
  | "completed-study"
  | "continuing-research";

/**
 * How well-supported a statement is. Displayed via `EvidenceLabel` using the
 * L / P / H / U markers from the visual design system.
 */
export type EvidenceStatus = "literature" | "project" | "proposed" | "unverified";

export interface Citation {
  /** Reference id, matches `Reference.id` in content/references.ts */
  refId: string;
  /** Optional note on how this specific source supports the adjacent claim. */
  note?: string;
}

export interface ScientificClaim {
  id: string;
  /** The claim text as it will be rendered. Species names must be pre-italicized via <Species/> in prose, not baked in as markdown. */
  text: string;
  status: EvidenceStatus;
  citations?: Citation[];
  /** Id of a ResultDataset in content/results.ts, if this claim is supported by project data. */
  relatedDatasetId?: string;
  limitation?: string;
  dateReviewed: string | "UNVERIFIED";
}

export interface Reference {
  id: string;
  /** IEEE-style numeric label, e.g. "[1]" */
  ieeeNumber: number;
  authors: string;
  title: string;
  venue: string;
  volume?: string;
  issue?: string;
  pages?: string;
  year: number;
  doi: string;
  url: string;
  /** Free-text keywords used by the /references filter UI. */
  keywords: string[];
  /** Editorial note on how this source informed the project (required for key sources). */
  howItInformedProject?: string;
}

export type MaterialRoleId = "lignin" | "chitosan" | "bacillus-subtilis" | "iron-nanoparticles" | "crosslinker";

export interface MaterialRole {
  id: MaterialRoleId;
  name: string;
  /** True if the name is a taxonomic species name requiring italics in prose. */
  isSpeciesName?: boolean;
  intendedFunction: string;
  mechanism: string;
  literatureBasis: Citation[];
  howProjectUsesIt: string;
  unresolvedRisk: string;
  evidenceStatus: EvidenceStatus;
  /** e.g. "40-80 nm" — left as UNVERIFIED-flagged string when not confirmed. */
  characterization?: string;
}

export type PathwayId = "adsorption" | "biodegradation" | "magnetic-recovery";

export interface MechanismStep {
  id: string;
  pathway: PathwayId | "shared";
  order: number;
  title: string;
  description: string;
  evidenceStatus: EvidenceStatus;
  citations?: Citation[];
}

export interface ExperimentalGroup {
  id: string;
  label: string;
  purpose: string;
  /** "confirmed" groups come from the project's own draft; "proposed" groups are suggested but not yet adopted. */
  status: "confirmed" | "proposed";
  composition: string;
}

export interface MethodStep {
  id: string;
  order: number;
  phase: "synthesis" | "immobilization" | "characterization" | "treatment" | "analysis";
  title: string;
  description: string;
  evidenceStatus: EvidenceStatus;
  parameters?: Array<{ label: string; value: string }>;
}

export interface ResultFigureMeta {
  title: string;
  variable: string;
  units: string;
  conditions: string;
  sampleSize: string;
  errorBarDefinition: string;
  statisticalMethod: string;
  factualTakeaway: string;
  limitation: string;
  sourceUrl?: string;
}

export interface ResultDataset {
  id: string;
  question: string;
  status: "pending" | "in-progress" | "available";
  figure?: ResultFigureMeta;
  /** Only populated once verified data exists. Never mock data. */
  dataPoints?: Array<Record<string, number | string>>;
  plannedMeasurement: string;
  successCriterion: string;
  evidenceThatWouldSupportHypothesis: string;
  evidenceThatWouldRejectHypothesis: string;
}

export interface ProcessEntryData {
  id: string;
  date: string | "UNDATED";
  phase: string;
  question: string;
  decisionOrExperiment: string;
  evidenceConsidered: string;
  outcome: string;
  whatChangedNext: string;
  studentRole: string;
  isFailureOrRedesign: boolean;
  photoCaption?: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  fileType: "pdf" | "csv" | "json" | "pptx" | "docx";
  version: string;
  date: string | "UNVERIFIED";
  sizeLabel: string;
  status: "approved" | "pending-approval";
  href?: string;
}

export interface FigureMetadata {
  id: string;
  caption: string;
  altText: string;
  source: "project-generated" | "illustrative-diagram" | "literature-adapted";
  date: string | "UNVERIFIED";
  figureNumber: number;
}
