import { Intro, Action, Next, Cite } from "@/components/Common";
import { meta } from "@/lib/site";
export const metadata = meta("/design", "Material design",
  "Design specifications and unresolved trade-offs in the proposed lignin–chitosan–iron carrier.");

export default function Design() {
  return (
    <>
      <Intro tag="Material design" title="How tightly should oil bind?"
        index={[["components","Constituents"],["tradeoffs","Design trade-offs"],["release","Material loss"]]}>
        Oil needs to stay on the carrier long enough to collect it. The same attraction could make the oil harder to reach biologically or remove before another use.
      </Intro>
      <section className="wrap story" id="components">
        <h2>Constituent sizes</h2>
        <div>
          <p>The original proposal describes the following dimensions for individual components. The team has yet to publish size distributions, images or measurements of the assembled carrier.</p>
          <table>
            <thead><tr><th scope="col">Component</th><th scope="col">Proposed size</th></tr></thead>
            <tbody>
              <tr><th scope="row">Lignin</th><td>40–80 nm</td></tr>
              <tr><th scope="row">Chitosan</th><td>50–200 nm</td></tr>
              <tr><th scope="row">Iron particles</th><td>About 20 nm</td></tr>
            </tbody>
          </table>
          <p>The proposal discusses acid precipitation for lignin, a microemulsion for chitosan and electrostatic assembly of the two polymers. The biological concept concerns the larger matrix. An individual particle at the sizes above could not enclose a bacterial cell.</p>
          <Action href="/downloads#plates">View the original concept drawings</Action>
        </div>
      </section>
      <section className="wrap story" id="tradeoffs">
        <h2>Strength and access</h2>
        <div>
          <p>Lignin has aromatic regions that can attract petroleum compounds. Chitosan provides a structural matrix. Earlier work suggests that the interface between these materials, oil and water matters for both binding and microbial contact.<Cite n={13} /></p>
          <p>The draft names glutaraldehyde as a crosslinker. Crosslinking could help the carrier resist breakup, while residual crosslinker and the antimicrobial properties of some forms of chitosan raise questions about cell viability. A tighter structure may also restrict transport within the matrix.</p>
          <p>Even if the material remains intact, salt and swelling may change how particles cluster and how much surface is accessible.</p>
        </div>
      </section>
      <section className="wrap story" id="release">
        <h2>What escapes the magnet?</h2>
        <div>
          <p>Iron gives the design a way to collect the carrier.<Cite n={14} /> Detached particles, dissolved iron, lost polymer and any released cells would each call for separate accounting. A single measurement of recovered mass cannot rule out these losses.</p>
          <p>The design still needs evidence on stability, potential toxicity, containment, waste handling and performance after retrieval. These questions are especially important before considering open water.</p>
          <Action href="/methods">Examine the proposed measurements</Action>
        </div>
      </section>
      <Next href="/process">Read the design history</Next>
    </>
  );
}
