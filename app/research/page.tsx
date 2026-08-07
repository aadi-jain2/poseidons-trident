import type { Metadata } from "next";
import Link from "next/link";
import { project } from "@/content/project";
import { Species } from "@/components/Species";
import { Citation } from "@/components/Citation";
import { DefinitionList } from "@/components/ScientificDefinition";
import { LastUpdated } from "@/components/LastUpdated";
import { renderWithSpecies } from "@/lib/species";

export const metadata: Metadata = {
  title: "Research",
  description: "Motivation, research question, hypothesis, literature reasoning, gap, and novelty.",
  alternates: { canonical: "/research" },
};

const definitions = [
  {
    term: "Adsorption",
    definition: "Association of molecules with a surface. Used for oil binding to the surface of the lignin/chitosan material when that is the supported mechanism.",
  },
  {
    term: "Absorption",
    definition: "Penetration into the bulk of a material.",
    usageNote: "Not used as a synonym for adsorption on this site.",
  },
  {
    term: "Biosorption",
    definition: "A broad, metabolically independent physicochemical association of substances with biological or biogenic material.",
    usageNote: "Used as an umbrella term only; adsorption is specified when surface binding is intended.",
  },
  {
    term: "Biodegradation",
    definition: "Enzymatic transformation of chemical compounds by living organisms.",
    usageNote: "Evidence requires more than physical disappearance from water.",
  },
  {
    term: "Bioaugmentation",
    definition: "Addition of selected microorganisms to a contaminated system.",
  },
  {
    term: "Immobilization",
    definition: "Physical localization or confinement of cells/spores on or within a carrier while attempting to retain biological activity.",
  },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">Research</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">
        Motivation, question, and where this project sits in the literature
      </h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">The problem</h2>
        <p className="mt-3 leading-relaxed">
          Oil-spill treatment involves a fundamental tradeoff. Physical sorbents can remove oil from water
          quickly, but usually transfer the contaminant to a material that must still be recovered and
          managed. Microorganisms can transform susceptible petroleum hydrocarbons <Citation refId="rojo-2009-alkanes" />, but their
          activity depends on strain capability, oil accessibility, oxygen, nutrients, salinity,
          temperature, and survival in the contaminated environment <Citation refId="hazen-2016-marine" />. Free microbial inocula can
          disperse or lose activity. Immobilization can retain organisms and provide a local
          microenvironment, but may introduce diffusion limitations or expose cells to inhibitory carrier
          chemistry <Citation refId="partovinia-2023-mass-transfer" />.
        </p>
        <p className="mt-3 leading-relaxed">
          {project.titleDisplay} responds by integrating a sorptive phase, a microbial phase, and a
          recoverable magnetic phase.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Scientific motivation</h2>
        <p className="mt-3 leading-relaxed">
          Marine hydrocarbon-degrading communities show functional specialization after real spills
          <Citation refId="hazen-2010-deepsea" /> <Citation refId="dombrowski-2016-metabolic" />, and aerobic alkane degradation can proceed through
          oxygenase-mediated activation and beta-oxidation <Citation refId="rojo-2009-alkanes" />. Chitosan-based immobilization has
          already been shown to help retain hydrocarbon-degrading organisms and support their activity at
          an oil-water interface <Citation refId="pete-2023-lignin-interface" />, and lignin/chitosan/iron composites have separately
          demonstrated oil adsorption and magnetic recovery <Citation refId="elrabey-2023-magnetic-composite" />. What has not been
          reported is a single system that combines bio-sourced nanoparticle assembly, bacterial
          immobilization during synthesis, and magnetic post-use recovery.
        </p>
      </section>

      <section className="mt-10 border-l-2 border-marine-600 bg-paper-100/50 p-5">
        <h2 className="font-serif text-xl text-ocean-950">Research question</h2>
        <p className="mt-3 font-serif text-lg leading-snug text-ocean-950">
          &ldquo;{renderWithSpecies(project.researchQuestion.text)}&rdquo;
        </p>
        <p className="mt-2 font-mono text-xs uppercase tracking-wide text-signal-coral">
          Working form -- {project.researchQuestion.source}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Hypothesis</h2>
        <p className="mt-3 leading-relaxed">{renderWithSpecies(project.hypothesis.text)}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-wide text-signal-coral">
          Working form -- {project.hypothesis.source}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Literature-to-design reasoning</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Lignin&apos;s aromatic, hydrophobic structure motivates its use as the oil-adsorbing phase
            <Citation refId="elrabey-2023-magnetic-composite" />.
          </li>
          <li>
            Chitosan&apos;s established use for immobilizing hydrocarbon-degrading spores in beads motivates
            its use as the immobilization matrix <Citation refId="barreto-2010-spores" /> <Citation refId="dellagnezze-2016-mesocosm" />.
          </li>
          <li>
            A documented <Species>B. subtilis</Species> strain with weak hydrophobicity and confirmed
            hydrocarbon-degrading activity motivates the choice of species, though the exact strain used in
            this project remains to be confirmed <Citation refId="wang-2019-bacillus" />.
          </li>
          <li>
            Magnetic lignin-chitosan-iron composites have demonstrated adsorption and recovery separately
            from any microbial component <Citation refId="elrabey-2023-magnetic-composite" />, motivating the addition of an iron phase
            here.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Research gap</h2>
        <p className="mt-3 leading-relaxed">
          No published system yet integrates bio-sourced nanoparticle assembly, bacterial immobilization
          during synthesis, and magnetic post-use recovery in one framework. The most important open
          question is <em>functional compatibility</em>: a material can adsorb oil well while still
          inhibiting the microorganisms intended to degrade it.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Novelty claim</h2>
        <p className="mt-3 leading-relaxed">{project.noveltyClaim}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Expected contribution</h2>
        <p className="mt-3 leading-relaxed">
          If the compatibility question is answered either way -- functions remain compatible, or they
          conflict -- that is a useful, reportable result. This project does not claim to have already
          answered it; see <Link href="/results" className="text-marine-600 underline-offset-2 hover:underline">/results</Link> for
          current status.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl text-ocean-950">Definitions</h2>
        <div className="mt-4">
          <DefinitionList items={definitions} />
        </div>
      </section>
    </div>
  );
}
