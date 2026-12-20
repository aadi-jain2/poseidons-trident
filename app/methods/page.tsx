import { Intro, Action, Next } from "@/components/Common";
import { groups, measures } from "@/content/study";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/methods",
  "Methods",
  "Review the proposed comparisons, possible calculation bases and limitations of measuring oil in water and retrieving a magnetic carrier.",
);
export default function Methods() {
  return (
    <>
      <Intro
        index={[
          ["comparisons", "Study groups"],
          ["removal", "Calculations"],
          ["properties", "Characterization"],
        ]}
        tag="Methods"
        title={
          <>
            Tracing oil
            <br />
            <em>and carrier.</em>
          </>
        }
      >
        The original design pairs diesel with simulated seawater. The
        comparisons below describe that plan. The team’s completed tests may
        differ.
      </Intro>
      <section id="comparisons" className="wrap story">
        <div className="eyebrow">Proposed comparisons</div>
        <div>
          <h2>What changes with treatment?</h2>
          <p>
            Some oil can leave a sample even without a carrier. The design sets
            out four groups to distinguish that background change from the
            effect of each component.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Group</th>
                <th scope="col">What it can help identify</th>
              </tr>
            </thead>
            <tbody>
              {groups.map(([g, t]) => (
                <tr key={g}>
                  <th scope="row">{g}</th>
                  <td>{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">
            The plan also suggests a blank to check for signal from the material
            itself and a nonviable comparison to explore passive binding. The
            available record does not establish which groups were run.
          </p>
        </div>
      </section>
      <section className="deep">
        <div className="wrap story">
          <div className="eyebrow">Measurement</div>
          <div>
            <h2>Reading the water sample</h2>
            <p>
              The plan considers ultraviolet–visible spectroscopy, which
              measures how much light passes through a sample at different
              wavelengths. Converting that signal to oil concentration requires
              a calibration for the oil and water under study.
            </p>
            <p>
              Suspended particles can scatter light. Settling can change which
              fraction reaches the instrument. To evaluate a reading, we need
              the calibration, background correction, sampling point and elapsed
              time.
            </p>
          </div>
        </div>
      </section>
      <div className="wrap bases">
        <div className="eyebrow">Possible calculation bases</div>
        {measures.map((m, i) => (
          <section className="basis" id={m.id} key={m.id}>
            <div>
              <h2>{m.title}</h2>
              <div className="equation">
                <span>100 × </span>
                <span>
                  <span>
                    {i === 0
                      ? "Baseline concentration − final concentration"
                      : "Dry carrier mass retrieved"}
                  </span>
                  <span>
                    {i === 0
                      ? "Baseline concentration"
                      : "Dry carrier mass introduced"}
                  </span>
                </span>
              </div>
            </div>
            <div>
              <p>{m.method}</p>
              <Action href={"/results#" + m.id} style="textLink">
                Interpret {m.title.toLowerCase()}
              </Action>
            </div>
          </section>
        ))}
      </div>
      <section className="materialFeature" id="properties">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Characterization</div>
            <h2>
              What would establish <em>material properties?</em>
            </h2>
            <p>
              These techniques appear in the design. The public record contains
              no corresponding measurements. Even a strong magnetic response in
              a material test cannot tell us how much carrier an operator will
              collect.
            </p>
          </div>
          <dl className="inventory">
            <div>
              <dt>Electron microscopy</dt>
              <dd>Surface and particle shape</dd>
            </div>
            <div>
              <dt>Infrared spectroscopy</dt>
              <dd>Chemical functional groups</dd>
            </div>
            <div>
              <dt>Magnetometry</dt>
              <dd>Response to a magnetic field</dd>
            </div>
            <div>
              <dt>Zeta potential</dt>
              <dd>Electrokinetic behavior in suspension</dd>
            </div>
            <div>
              <dt>Swelling</dt>
              <dd>Fluid uptake by the matrix</dd>
            </div>
          </dl>
        </div>
      </section>
      <Next href="/references">Explore the sources</Next>
    </>
  );
}
