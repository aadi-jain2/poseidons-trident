import type { MaterialRole } from "./types";

export const materials: MaterialRole[] = [
  {
    id: "lignin",
    name: "Lignin",
    intendedFunction: "Provides an aromatic biopolymer phase that contributes hydrophobic oil affinity.",
    mechanism:
      "Aromatic, largely hydrophobic structure allows dispersive interaction with petroleum hydrocarbons, supporting oil adsorption and interfacial localization.",
    literatureBasis: [{ refId: "pete-2023-lignin-interface" }, { refId: "elrabey-2023-magnetic-composite" }],
    howProjectUsesIt:
      "Synthesized as nanoparticles (40-80 nm) via acid precipitation, then electrostatically co-assembled with chitosan nanoparticles.",
    unresolvedRisk: "Lignin alone does not degrade petroleum; it only transfers oil to a solid/gel phase that must still be recovered and managed.",
    evidenceStatus: "project",
    characterization: "40-80 nm (acid precipitation) -- project-stated, not yet independently confirmed by this build via SEM/DLS data.",
  },
  {
    id: "chitosan",
    name: "Chitosan",
    intendedFunction: "Forms or supports the immobilization matrix, providing structural cohesion and bacterial immobilization.",
    mechanism:
      "Functional groups on chitosan support composite formation and can localize microbial cells or spores near the captured hydrocarbon phase.",
    literatureBasis: [{ refId: "barreto-2010-spores" }, { refId: "dellagnezze-2016-mesocosm" }, { refId: "pete-2023-lignin-interface" }],
    howProjectUsesIt:
      "Synthesized as nanoparticles (50-200 nm) via a microemulsion method. B. subtilis spores are introduced into the chitosan solution before particle formation, so immobilization occurs in-matrix during synthesis.",
    unresolvedRisk:
      "Chitosan can have antimicrobial behavior depending on molecular weight, degree of deacetylation, pH, concentration, and formulation. Its compatibility with the project's B. subtilis strain has not yet been experimentally verified.",
    evidenceStatus: "project",
    characterization: "50-200 nm (microemulsion method) -- project-stated, not yet independently confirmed.",
  },
  {
    id: "bacillus-subtilis",
    name: "Bacillus subtilis",
    isSpeciesName: true,
    intendedFunction: "Provides a biological pathway for transformation of accessible petroleum hydrocarbons.",
    mechanism:
      "Under aerobic conditions, enzymes such as alkane monooxygenases can activate susceptible hydrocarbons, proceeding through alcohol, aldehyde, and fatty-acid intermediates into central metabolism.",
    literatureBasis: [{ refId: "rojo-2009-alkanes" }, { refId: "wang-2019-bacillus" }, { refId: "barreto-2010-spores" }],
    howProjectUsesIt:
      "Spores are introduced into the chitosan solution before nanoparticle formation to achieve in-matrix immobilization. Exact strain identity, source, and identity-confirmation method are not yet documented.",
    unresolvedRisk:
      "Hydrocarbon degradation is strain-specific -- not every B. subtilis strain degrades diesel or crude oil. This project's strain, its viability after synthesis and crosslinking, and its degradation performance all remain to be verified.",
    evidenceStatus: "proposed",
    characterization: "Strain identity: [PLACEHOLDER: confirm exact strain, source, and identity-confirmation method].",
  },
  {
    id: "iron-nanoparticles",
    name: "Iron nanoparticles",
    intendedFunction: "Provide magnetic responsiveness, allowing physical recovery of the oil-loaded carrier from water.",
    mechanism: "Iron-containing particles respond to an external magnetic field, enabling separation of the carrier, captured oil, and immobilized biomass from treated water.",
    literatureBasis: [{ refId: "elrabey-2023-magnetic-composite" }],
    howProjectUsesIt:
      "~20 nm particles attached after lignin-chitosan co-assembly, stabilized with glutaraldehyde crosslinking. The project draft describes the synthesis route inconsistently as \"biosynthesised\" in one place and \"physcosynthesized\" in another -- this terminology conflict is unresolved.",
    unresolvedRisk:
      "Magnetic recovery is not biodegradation. Iron oxide materials can also affect microbial viability, and magnetic nanoparticles may detach or leach during repeated use; neither has yet been tested for this project.",
    evidenceStatus: "project",
    characterization: "~20 nm; synthesis route terminology unresolved (see CONTENT_REQUIRED.md).",
  },
  {
    id: "crosslinker",
    name: "Glutaraldehyde crosslinking",
    intendedFunction: "Stabilizes the carrier or bead structure, reducing premature disintegration or uncontrolled cell loss.",
    mechanism: "Chemical crosslinking of the lignin-chitosan-iron assembly to hold the composite together after electrostatic co-assembly.",
    literatureBasis: [],
    howProjectUsesIt: "Used as the stabilization step following electrostatic assembly of lignin, chitosan, and iron nanoparticle populations.",
    unresolvedRisk:
      "Glutaraldehyde and other cross-linkers can reduce spore germination or cell viability. The final exposure method, washing procedure, and residual-crosslinker assessment have not yet been documented for this project.",
    evidenceStatus: "unverified",
  },
];

export function getMaterialById(id: string) {
  return materials.find((m) => m.id === id);
}
