import { Intro, Next, Action } from "@/components/Common";
import CostSheet from "@/components/CostSheet";
import { meta } from "@/lib/site";

export const metadata = meta("/economics", "Economics",
  "Explore how retrieval, reuse and handling change the cost of removing a kilogram of oil.");

export default function Economics() {
  return (
    <>
      <Intro tag="Economics" title="What is a recovered carrier worth?"
        index={[["cost","Cost of collection"],["worksheet","Break-even worksheet"],["assumptions","Calculation notes"]]}>
        A magnet might bring back a carrier that is still full of oil. Its value in the next batch depends on how much binding capacity remains and what it costs to restore.
      </Intro>
      <section className="wrap story" id="cost">
        <h2>Follow the spent material</h2>
        <div>
          <p>A response crew pays to purchase a sorbent, collect it, transport it and manage the oily waste. A reusable material could reduce replacement purchases. It could also add separation equipment, cleaning time and another waste stream.</p>
          <p>A fair comparison starts with the same water, treatment target and time window. Count the mass of oil removed from water, account for where it ends up and include the cost of managing the residue in both cases.</p>
          <p>Contained treatment is a useful first scenario because an operator could track a defined volume and collect spent material at one point. Open water adds travel, weather delays and uncertain recovery distances.</p>
          <Action href="/references#context">Spill response guidance</Action>
        </div>
      </section>
      <section className="wrap story" id="worksheet">
        <h2>Break-even worksheet</h2>
        <div>
          <p>Use your own assumptions to compare a series of equal batches against an alternative. Include labor, energy, equipment allocation, regeneration and disposal in other costs. Entries stay in this browser tab.</p>
          <p>These scenarios do not establish project performance, pricing or savings. The team has yet to publish cycle data or verified production costs.</p>
          <CostSheet />
        </div>
      </section>
      <section className="wrap story" id="assumptions">
        <h2>How the estimate works</h2>
        <div>
          <p>The first batch uses all new carrier. For each later batch, the share carried forward equals the fraction collected multiplied by the fraction of that material fit for another use at full capacity. New purchases fill the gap.</p>
          <p>Divide total purchases and operating costs by the mass of oil removed across all batches. The break-even allowance per batch equals the alternative cost for that same mass of oil per batch minus average material purchases per batch.</p>
          <p>The model holds oil removal and costs per batch constant. It assigns no resale value to the carrier or oil at the end. A real comparison would need measured capacity loss, downtime, waste volumes, supplier quotes and local disposal requirements.</p>
        </div>
      </section>
      <Next href="/results#recovery">What recovery measures</Next>
    </>
  );
}
