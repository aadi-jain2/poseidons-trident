import Link from "next/link";
import Image from "next/image";
import Plates from "@/components/Plates";
import { Action, Arrow, Reading, Next } from "@/components/Common";
import { materials, measures, reviewNote } from "@/content/study";
import { meta } from "@/lib/site";
export const metadata = meta("/", "Oil removal and material recovery");
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap heroCopy">
          <div className="eyebrow">Environmental biotechnology</div>
          <h1>
            Oil capture.
            <br />
            <em>Material recovery.</em>
          </h1>
          <p>
            Poseidon’s Trident studies how a magnetic lignin–chitosan material
            can capture oil in water and be collected afterward.
          </p>
          <div className="actions">
            <Action href="/science">Explore the science</Action>
            <Action style="plain" href="/results" direction="diagonal">
              View evidence
            </Action>
          </div>
        </div>
        <Plates />
      </section>
      <section className="wrap outcomes">
        <div className="eyebrow">The measurements</div>
        <div className="duo">
          {measures.map((m, i) => (
            <div key={m.id}>
              <span className="num">0{i + 1}</span>
              <div>
                <h2>
                  <Link prefetch={false} href={"/results#" + m.id}>
                    {m.title} <Arrow direction="diagonal" />
                  </Link>
                </h2>
                <p>{m.short}</p>
                <Reading measure={m} />
              </div>
            </div>
          ))}
        </div>
        <div className="status">
          <b>Study status</b>
          <p>{reviewNote}</p>
        </div>
      </section>
      <section className="materialFeature">
        <div className="wrap split">
          <figure className="macro">
            <picture>
              <source
                media="(max-width: 780px)"
                srcSet="/plates/carrier-small.webp"
              />
              <Image
                fill
                unoptimized
                src="/plates/carrier.webp"
                alt="Illustration of droplets on a textured composite surface."
              />
            </picture>
            <figcaption>Conceptual carrier · Not to scale</figcaption>
          </figure>
          <div>
            <div className="eyebrow">The material</div>
            <h2>
              Designed for capture <em>and collection.</em>
            </h2>
            <p>
              Binding oil to a solid leaves a second problem. How do you get the
              solid back? The proposed carrier brings three materials together
              to address both tasks.
            </p>
            <dl>
              {materials.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}</dt>
                  <dd>{m.role}</dd>
                </div>
              ))}
            </dl>
            <Action href="/science#materials" style="textLink">
              Inside the carrier
            </Action>
          </div>
        </div>
      </section>
      <section className="wrap story">
        <div className="eyebrow">Experimental design</div>
        <div>
          <h2>Where does the oil go?</h2>
          <p>
            Oil can leave the water and still be present on the carrier. The
            research design compares physical capture with a possible biological
            pathway. Telling the two apart takes more than a change in water
            clarity.
          </p>
          <Action href="/methods" style="dark">
            Study the methods
          </Action>
        </div>
      </section>
      <Next href="/about">About the project</Next>
    </>
  );
}
