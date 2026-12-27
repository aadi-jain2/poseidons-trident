import Carrier from "@/components/Carrier";
import Link from "next/link";
import { Cite, Intro, Next, Action } from "@/components/Common";
import { materials } from "@/content/study";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/science",
  "Science",
  "The science behind lignin, chitosan and magnetic collection in a proposed treatment for oil in water.",
);
export default function Science() {
  return (
    <>
      <Intro
        index={[
          ["materials", "Inside the carrier"],
          ["breakdown", "Biological pathway"],
          ["scale", "Applications and scale"],
        ]}
        tag="Science"
        title="How magnetic collection works"
      >
        The magnet pulls on iron in the carrier. If the oil stays bound to that
        carrier, the two can leave the water together.
      </Intro>
      <section className="wrap story">
        <div className="eyebrow">Marine oil pollution</div>
        <div>
          <h2>Collecting dispersed oil</h2>
          <p>
            Oil can strip seabird feathers of their waterproofing and expose
            fish to toxic compounds. A floating boom can contain a surface
            slick, but wind, currents and waves can carry oil past it.
          </p>
          <p>
            Materials that pick up oil can help reach patches left behind.
            Collecting the spent material adds another task to a response.
            Poseidon’s Trident asks whether the material itself could make
            collection easier.
          </p>
          <Action href="/references#context" style="textLink">
            Spill response sources
          </Action>
        </div>
      </section>
      <section id="materials" className="materialFeature">
        <div className="wrap split">
          <Carrier />
          <div>
            <div className="eyebrow">Inside the carrier</div>
            <h2>What each component does</h2>
            <p>
              The design draws on published work combining lignin, chitosan and
              iron nanoparticles for oil capture.
              <Cite n={14} />
            </p>
            <div className="constituents">
              {materials.map((m, i) => (
                <details key={m.name} open={i === 0}>
                  <summary>
                    {m.name}
                    <span>{m.role}</span>
                  </summary>
                  <p>
                    {m.text}
                    <Cite n={m.source} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="breakdown" className="wrap story">
        <div className="eyebrow">Biological pathway</div>
        <div>
          <h2>Capture and breakdown</h2>
          <p>
            Adsorption holds oil on a surface. Biodegradation changes the
            molecules themselves.
            <Cite n={12} />
            <Cite n={1} />
          </p>
          <p>
            The proposed design also considers <i>Bacillus subtilis</i> within
            the carrier. Published work describes hydrocarbon degradation by a
            particular strain and the use of chitosan to hold bacterial spores.
            <Cite n={6} />
            <Cite n={7} />
          </p>
          <p>
            Inside a matrix, access to oxygen and hydrocarbons can be limited.
            <Cite n={10} /> A biological contribution here remains a hypothesis.
            Establishing it would require evidence of chemical change alongside
            controls for physical capture and other losses.
          </p>
          <Action style="dark" href="/methods#comparisons">
            Compare study groups
          </Action>
        </div>
      </section>
      <section id="scale" className="deep">
        <div className="wrap story">
          <div className="eyebrow">Beyond the laboratory</div>
          <div>
            <h2>From a vessel to open water</h2>
            <p>
              A contained oily water stream at a marina or industrial facility
              could allow an operator to track what goes in and what comes back.
              Open water makes that accounting harder. Movement can spread both
              the oil and the carrier.
            </p>
            <p>
              Any use would require testing under flow, tracking iron loss and
              assessing effects on aquatic life. A biological version would also
              require containment and regulatory review. Cost depends in part on{" "}
              <Link prefetch={false} href="/results#recovery">
                how much carrier returns
              </Link>{" "}
              and whether it still works after collection. Field performance and
              reuse remain open questions.
            </p>
          </div>
        </div>
      </section>
      <Next href="/design">Examine the material trade-offs</Next>
      <Next href="/results">Follow the evidence</Next>
    </>
  );
}
