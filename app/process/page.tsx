import { Intro, Action, Next } from "@/components/Common";
import { meta } from "@/lib/site";
export const metadata = meta("/process", "Design history",
  "The original proposal, an unresolved detail about the iron particles and the status of laboratory records.");

export default function Process() {
  return (
    <>
      <Intro tag="Design history" title="From proposal to early tests">
        The original plan describes what the team intended to study. The team has since reported early tests, but the available records leave the exact test conditions open.
      </Intro>
      <section className="wrap story">
        <h2>Original proposal</h2>
        <div>
          <p>The working title was <cite>Poseidon’s Trident: A Bio-Inspired Magnetic Hybrid Nanocomposite for Marine Oil Spill Remediation</cite>.</p>
          <p>The design brings together three ideas from earlier research. A solid binds oil, a matrix keeps microorganisms near the interface and iron makes the material responsive to a magnet. The question is whether those functions work together.</p>
          <Action href="/research">Read the research question</Action>
        </div>
      </section>
      <section className="wrap story" id="iron-np-terminology-revision">
        <h2>Which iron particles?</h2>
        <div>
          <p>Two undated passages use different terms for the iron particles. One reads “biosynthesised” and another reads “physcosynthesized.” The wording alone cannot establish which synthesis route the team used or whether the material changed.</p>
          <p>That distinction matters because particle composition and surface chemistry can affect magnetic response and stability. Establishing the route requires the actual material record.</p>
        </div>
      </section>
      <section className="wrap story">
        <h2>What the record supports</h2>
        <div>
          <p>The team reports testing oil removal and recovery of the treatment material. Dated laboratory notes, photographs, raw readings and calculation sheets are still unavailable for review. The proposal alone cannot establish which comparisons ran, what failed or how the design changed between trials.</p>
          <Action href="/results">Interpret the two measurements</Action>
        </div>
      </section>
      <Next href="/downloads">Browse the research archive</Next>
    </>
  );
}
