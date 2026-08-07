import type { ProjectStatus, ScientificClaim } from "./types";

export const PLACEHOLDER = "[PLACEHOLDER: confirm with student researcher]" as const;

export const project = {
  /**
   * Working display title. The source documents use three different forms
   * ("POSEIDON'S TRIDENT", "Poseidon Trident", "Poseidon's Trident"). This is
   * the handoff package's default working form, not a confirmed final title.
   * See CONTENT_REQUIRED.md.
   */
  titleDisplay: "Poseidon's Trident",
  titleIsConfirmed: false,
  fullTitle:
    "Poseidon's Trident: A Bio-Inspired Magnetic Hybrid Nanocomposite for Marine Oil Spill Remediation",
  oneLineDescription:
    "A recoverable lignin-chitosan-iron biocomposite designed to combine oil adsorption with immobilized microbial biodegradation, magnetically recovered after use.",

  /**
   * Selected based on the available evidence: the project draft describes
   * synthesis and testing entirely in future tense ("will be tested",
   * "will be used") and is explicitly labelled "Rough draft." No results
   * exist. This is the most defensible status until the student confirms
   * otherwise.
   */
  status: "experimental-planning" as ProjectStatus,
  statusNote:
    "The protocol, materials, and experimental groups are defined in the project draft, but synthesis and testing had not been reported as complete at the time this website was built.",

  researchQuestion: {
    text: "Can a magnetically recoverable lignin-chitosan carrier containing immobilized B. subtilis improve oil removal from water relative to adsorption-only, microorganism-only, and untreated controls while retaining measurable microbial viability?",
    isWorkingForm: true,
    source:
      "Working form from website-handoff/01_PROJECT_BRIEF.md §6. The project draft states a purpose ('determine whether bacterial immobilization... can enhance hydrocarbon remediation while decreasing the possibility of secondary bacterial dispersal') but does not phrase a single-sentence research question. This wording must be replaced with the exact approved question once confirmed.",
  },

  hypothesis: {
    text: "A combined lignin-chitosan-iron carrier with immobilized hydrocarbon-degrading B. subtilis will initially reduce aqueous oil through adsorption and subsequently support additional biologically mediated hydrocarbon transformation, while the iron phase will enable recovery of the loaded material.",
    isWorkingForm: true,
    source: "Working form from website-handoff/01_PROJECT_BRIEF.md §7.",
  },

  noveltyClaim:
    "The project integrates adsorption, microbial immobilization, biodegradation, and magnetic recovery within one student-designed experimental platform and tests whether these functions remain compatible when combined -- not novelty of the individual materials or mechanisms, which are each already described in prior literature.",

  toolUseDisclosure:
    "Software-development tools assisted with website implementation. Scientific claims, interpretations, and citations were reviewed by the research team before publication.",

  lastUpdated: "2026-08-06",
} as const;

export const homepageOverviewClaims: ScientificClaim[] = [
  {
    id: "capture",
    text: "Lignin and chitosan associate with oil, transferring it from the water column to a recoverable solid or gel phase.",
    status: "proposed",
    limitation: "This is a transfer process; association with the carrier does not by itself demonstrate chemical destruction of the oil.",
    dateReviewed: "UNVERIFIED",
  },
  {
    id: "transform",
    text: "Immobilized microorganisms may act on bioavailable hydrocarbons accessible within the carrier.",
    status: "proposed",
    limitation: "Biodegradation requires more evidence than disappearance of oil from water; it has not yet been measured for this project.",
    dateReviewed: "UNVERIFIED",
  },
  {
    id: "recover",
    text: "The iron-containing phase is intended to allow the loaded carrier to be separated from treated water using an external magnetic field.",
    status: "proposed",
    limitation: "Magnetic response has not yet been quantified (no VSM data collected as of this website's build); magnetic recovery is not biodegradation.",
    dateReviewed: "UNVERIFIED",
  },
];
