import type { ResultDataset } from "./types";

/**
 * No verified project data exists as of this website's build. Every entry
 * below is a "pending" research question, not a chart. Never populate
 * `dataPoints` or `figure` with placeholder/mock numbers -- per
 * website-handoff/05_CURSOR_MASTER_PROMPT.md, mock data must never be
 * rendered.
 */
export const resultDatasets: ResultDataset[] = [
  {
    id: "did-carrier-adsorb-oil",
    question: "Did the carrier adsorb oil?",
    status: "pending",
    plannedMeasurement: "UV-Vis absorbance of residual diesel in simulated seawater, compared between the oil-only group and the nanocomposite-without-bacteria group.",
    successCriterion: "Statistically significant reduction in residual oil for the carrier group relative to the oil-only control, using an appropriate calibration curve.",
    evidenceThatWouldSupportHypothesis: "Lower residual-oil signal in carrier-treated samples than in the oil-only control, replicated across biological/technical replicates.",
    evidenceThatWouldRejectHypothesis: "No significant difference between the carrier group and the oil-only control.",
  },
  {
    id: "did-immobilization-preserve-viability",
    question: "Did immobilization preserve microbial viability?",
    status: "pending",
    plannedMeasurement: "Viable-cell or spore-germination counts before and after synthesis, crosslinking, and washing.",
    successCriterion: "Measurable viable population remaining after the full synthesis process.",
    evidenceThatWouldSupportHypothesis: "Viable spores/cells recovered from the finished composite at levels sufficient to support later biodegradation testing.",
    evidenceThatWouldRejectHypothesis: "Negligible or undetectable viability after crosslinking, indicating the carrier chemistry or process is incompatible with the organism.",
  },
  {
    id: "removal-greater-than-controls",
    question: "Was removal by the full system greater than the relevant controls?",
    status: "pending",
    plannedMeasurement: "Residual oil in the full-system group compared against oil-only, free-B.-subtilis-only, and nanocomposite-without-bacteria groups.",
    successCriterion: "Full-system removal statistically exceeds the best-performing single-mechanism control.",
    evidenceThatWouldSupportHypothesis: "Full-system group shows greater oil removal than any single-mechanism control, with appropriate statistical testing.",
    evidenceThatWouldRejectHypothesis: "Full-system performance is statistically indistinguishable from (or worse than) the adsorption-only control, suggesting no added benefit from immobilized bacteria.",
  },
  {
    id: "evidence-specifically-supporting-biodegradation",
    question: "Was there evidence specifically supporting biodegradation (not just adsorption)?",
    status: "pending",
    plannedMeasurement:
      "This project's current plan relies on UV-Vis absorbance, which per website-handoff/04_SCIENTIFIC_EVIDENCE.md cannot alone distinguish adsorption from biodegradation. Stronger evidence would require additional lines of evidence not yet in the protocol (e.g. sterile/killed-cell controls, time-resolved hydrocarbon-peak analysis, oxygen consumption/CO2 production, or metabolite formation).",
    successCriterion: "Multiple independent lines of evidence, not UV-Vis absorbance alone, showing hydrocarbon transformation distinct from physical removal.",
    evidenceThatWouldSupportHypothesis: "Convergent evidence (e.g. sterile-control comparison plus a biodegradation-specific assay) showing hydrocarbon loss beyond what adsorption alone explains.",
    evidenceThatWouldRejectHypothesis: "Removal fully explained by the adsorption-only (nanocomposite-without-bacteria) control, with no additional signal attributable to living cells.",
  },
  {
    id: "could-material-be-recovered-magnetically",
    question: "Could the material be recovered magnetically?",
    status: "pending",
    plannedMeasurement: "VSM characterization of magnetic behavior, plus a qualitative or quantitative magnetic-separation trial.",
    successCriterion: "Measurable magnetization sufficient to separate the loaded carrier from water using an external magnet within a defined time.",
    evidenceThatWouldSupportHypothesis: "VSM confirms magnetic behavior and the carrier is successfully separated from water using an external field.",
    evidenceThatWouldRejectHypothesis: "No measurable magnetization, or the carrier cannot be practically separated from water.",
  },
  {
    id: "did-performance-persist-across-reuse",
    question: "Did performance persist across reuse cycles?",
    status: "pending",
    plannedMeasurement: "Not yet defined in the project draft -- reuse testing has not been described as part of the current protocol.",
    successCriterion: "[PLACEHOLDER: define reuse-cycle success criterion once a reuse protocol exists]",
    evidenceThatWouldSupportHypothesis: "[PLACEHOLDER: pending protocol definition]",
    evidenceThatWouldRejectHypothesis: "[PLACEHOLDER: pending protocol definition]",
  },
];
