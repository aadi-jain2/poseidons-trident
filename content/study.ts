export const name = "Poseidon’s Trident";
export const description =
  "An independent study of how a magnetic lignin–chitosan material could capture oil from water and be collected after treatment.";
export const reviewNote =
  "The team reports laboratory tests of oil removal and material recovery. Verifying the results requires the original readings and calculations.";
export const caveat =
  "A decrease in oil measured in water alone cannot establish biodegradation.";
type Observation =
  | { status: "reported" }
  | {
      status: "reviewed";
      value: string;
      variable: string;
      basis: string;
      conditions: string;
      independentSamples: string;
      uncertainty: string;
      analysis: string;
      limitation: string;
      source: string;
      reviewedOn: string;
    };
export interface Measure {
  id: "removal" | "recovery";
  title: string;
  question: string;
  short: string;
  definition: string;
  method: string;
  limit: string;
  observation: Observation;
}
export const measures: Measure[] = [
  {
    id: "removal",
    title: "Oil removal",
    question: "How much oil left the water?",
    short: "The change in oil measured in water after treatment.",
    definition:
      "Compare the oil remaining in the water with the starting amount or a matched untreated sample. The choice of baseline changes what the percentage means.",
    method:
      "For a concentration comparison, subtract the final oil concentration from the baseline, divide by the baseline and multiply by 100. A mass comparison also needs the water volumes and any transfers. The team’s calculation basis remains to be confirmed.",
    limit:
      "Oil can adhere to the carrier or vessel, settle or disperse. A change in the water sample cannot tell us which pathway accounts for the difference.",
    observation: { status: "reported" },
  },
  {
    id: "recovery",
    title: "Material recovery",
    question: "How much of the carrier came back?",
    short: "The share of the treatment material retrieved from the water.",
    definition:
      "Compare the amount of carrier collected after treatment with the amount introduced. This measurement follows the solid material, even if some oil is still attached to it.",
    method:
      "For a dry-mass comparison, divide the dry carrier mass retrieved by the dry mass introduced and multiply by 100. The record needs to show whether the team measured mass or another quantity and how it accounted for retained oil, water and salts.",
    limit:
      "A wet, oil-loaded sample can weigh more than the carrier alone. Recovery does not establish the amount of oil recovered or whether the material is reusable.",
    observation: { status: "reported" },
  },
];
export const materials = [
  {
    name: "Lignin",
    role: "Oil affinity",
    text: "Lignin is an aromatic polymer found in plants. Its hydrophobic regions offer surfaces where components of oil may attach. This surface association is called adsorption.",
    source: 14,
  },
  {
    name: "Chitosan",
    role: "Structural support",
    text: "Chitosan is a polymer derived from chitin. Its functional groups help it form a matrix with other materials. The design uses that matrix to hold the carrier together and bring its components into contact.",
    source: 13,
  },
  {
    name: "Iron particles",
    role: "Magnetic collection",
    text: "An iron-containing phase is intended to let a magnet draw the carrier out of suspension. The fraction collected must be measured separately from the magnetic response of the material.",
    source: 14,
  },
];
export const plates = [
  {
    key: "surface",
    title: "Oil–water interface",
    alt: "Amber oil at a water surface with droplets and suspended carrier below.",
  },
  {
    key: "carrier",
    title: "Oil on the carrier",
    alt: "Conceptual close-up of oil droplets adhering to a textured carrier.",
  },
  {
    key: "magnet",
    title: "Magnetic collection",
    alt: "Illustration of dark carrier particles gathering at a magnet.",
  },
];
export const groups = [
  ["Oil only", "Background changes in the water without the treatment."],
  [
    "Carrier alone",
    "Physical capture and other changes in the absence of an added biological component.",
  ],
  [
    "Biological component alone",
    "Changes with the proposed microbial component outside the carrier.",
  ],
  [
    "Combined system",
    "Whether combining the components changes the result relative to the separate comparisons.",
  ],
];
