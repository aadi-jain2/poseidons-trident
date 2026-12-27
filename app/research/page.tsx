import { Intro, Next, Cite, Action } from "@/components/Common";
import { meta } from "@/lib/site";

export const metadata = meta("/research", "Research question",
  "Can a magnetic carrier capture oil, retain a biological component and still be collected from water?");

export default function Research() {
  return (
    <>
      <Intro tag="Research question" title="What does the living component add?"
        index={[["question","Working hypothesis"],["pathways","Where oil goes"],["contribution","Prior work"]]}>
        A magnet can retrieve a responsive solid. The harder question is whether the same solid can hold oil where microorganisms can reach it.
      </Intro>
      <section className="wrap story" id="question">
        <h2>Working hypothesis</h2>
        <div>
          <p>In the proposed diesel and simulated seawater study, would a magnetic lignin–chitosan carrier with immobilized <i>Bacillus subtilis</i> remove more oil than the carrier alone, free microorganisms or no treatment? Would the cells remain viable?</p>
          <p>The team expects surface binding to account for an initial change. A later change could reflect biological transformation of accessible hydrocarbons. The two effects can overlap, so elapsed time alone cannot separate them.</p>
          <p>Immobilization holds microorganisms on or within a support. It could limit dispersal relative to free cells, but it could also restrict access to hydrocarbons and oxygen.<Cite n={8} /><Cite n={10} /> The team has yet to establish retention, viability or a biological contribution.</p>
          <Action href="/methods#comparisons">The four proposed comparisons</Action>
        </div>
      </section>
      <section className="wrap story" id="pathways">
        <h2>Where the oil goes</h2>
        <div>
          <p><strong>Physical transfer.</strong> Adsorption holds molecules on a surface. Absorption carries them into the bulk of a material. Biological matter can also bind compounds through biosorption, even when cells are inactive.<Cite n={12} /> In each case, the oil can leave the sampled water with its chemistry intact.</p>
          <p><strong>Chemical change.</strong> In some bacteria, oxygenase enzymes initiate the oxidation of certain alkanes. Subsequent reactions can produce alcohols, aldehydes and fatty acids.<Cite n={2} /><Cite n={3} /> A result from a particular <i>B. subtilis</i> strain cannot establish what another strain will do with diesel.<Cite n={6} /></p>
          <p><strong>Background activity.</strong> Marine microbial communities can respond to spilled oil on their own.<Cite n={1} /><Cite n={4} /><Cite n={5} /> Bioaugmentation means adding microorganisms. Any claim of benefit must separate that added contribution from background changes.</p>
        </div>
      </section>
      <section className="wrap story" id="contribution">
        <h2>What earlier work leaves open</h2>
        <div>
          <p>Other researchers have studied immobilization in chitosan,<Cite n={7} /><Cite n={9} /><Cite n={11} /> interactions at oil–water interfaces<Cite n={13} /> and magnetic composites containing lignin, chitosan and iron.<Cite n={14} /></p>
          <p>Poseidon’s Trident asks whether these functions remain compatible in one recoverable carrier. Even a strong magnetic response would leave open how much oil travels with the carrier and whether any material escapes collection.</p>
          <Action href="/results#interpretation">What would count as evidence?</Action>
        </div>
      </section>
      <Next href="/design">Examine the material choices</Next>
    </>
  );
}
