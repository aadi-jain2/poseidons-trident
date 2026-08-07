import type { MechanismStep } from "./types";

/**
 * Steps for the signature mechanism diagram and the /design pathway
 * sections. Ordered narrative sequence: contact -> adsorption ->
 * interfacial localization -> microbial metabolism -> magnetic separation
 * -> analysis/reuse decision, per website-handoff/02_SITE_CONTENT_SPEC.md §3.5.
 */
export const mechanismSteps: MechanismStep[] = [
  {
    id: "contact",
    pathway: "shared",
    order: 1,
    title: "Contact",
    description:
      "The lignin-chitosan-iron carrier is introduced into oil-contaminated water and moves toward the oil-water interface.",
    evidenceStatus: "proposed",
  },
  {
    id: "adsorption",
    pathway: "adsorption",
    order: 2,
    title: "Adsorption",
    description:
      "Petroleum compounds associate with the surface of the lignin-chitosan material. This is a physical transfer process, not chemical destruction of the oil.",
    evidenceStatus: "project",
    citations: [{ refId: "elrabey-2023-magnetic-composite" }],
  },
  {
    id: "interfacial-localization",
    pathway: "adsorption",
    order: 3,
    title: "Interfacial localization",
    description:
      "The oil-loaded carrier becomes associated with a recoverable solid or gel phase, concentrating oil that was dispersed in the water column.",
    evidenceStatus: "proposed",
  },
  {
    id: "microbial-metabolism",
    pathway: "biodegradation",
    order: 4,
    title: "Microbial metabolism",
    description:
      "Bacillus subtilis, immobilized within the chitosan matrix during synthesis, is intended to access bioavailable hydrocarbon molecules localized on the carrier. Under aerobic conditions, enzymes such as alkane monooxygenases can activate susceptible hydrocarbons.",
    evidenceStatus: "proposed",
    citations: [{ refId: "rojo-2009-alkanes" }, { refId: "wang-2019-bacillus" }],
  },
  {
    id: "magnetic-separation",
    pathway: "magnetic-recovery",
    order: 5,
    title: "Magnetic separation",
    description:
      "The iron-containing phase is intended to respond to an external magnetic field, allowing the carrier, captured oil, and immobilized biomass to be separated from the treated water.",
    evidenceStatus: "proposed",
    citations: [{ refId: "elrabey-2023-magnetic-composite" }],
  },
  {
    id: "analysis-reuse",
    pathway: "shared",
    order: 6,
    title: "Analysis / reuse decision",
    description:
      "The recovered material can be evaluated for desorption, reuse, disposal, or further treatment. Reuse performance has not yet been tested for this project.",
    evidenceStatus: "unverified",
  },
];

export const pathwaySummaries = {
  adsorption: {
    title: "Pathway A -- Adsorption",
    summary:
      "The carrier contacts oil-contaminated water; petroleum compounds associate with the lignin-chitosan material; oil concentration in the surrounding aqueous phase may decrease; the oil is now associated with a recoverable solid or gel phase. This is a transfer process and does not by itself demonstrate chemical destruction of petroleum.",
  },
  biodegradation: {
    title: "Pathway B -- Biodegradation",
    summary:
      "Viable microorganisms gain access to bioavailable hydrocarbon molecules. Under aerobic conditions, enzymes such as alkane monooxygenases activate susceptible hydrocarbons; alkane oxidation can proceed through alcohol, aldehyde, and fatty-acid intermediates, and fatty acids may enter beta-oxidation and central metabolism. Rate depends on strain capability, mass transfer, oxygen, nutrients, temperature, pH, salinity, and toxicity. Disappearance of oil from water is not sufficient evidence of biodegradation when an adsorbent is present.",
  },
  "magnetic-recovery": {
    title: "Pathway C -- Magnetic recovery",
    summary:
      "The iron-containing phase responds to an external magnetic field. The carrier, captured oil, and immobilized biomass are separated from the treated water. The recovered material can be evaluated for desorption, reuse, disposal, or further treatment. Magnetic response is described qualitatively here because this project has not yet measured magnetization or recovery efficiency.",
  },
} as const;
