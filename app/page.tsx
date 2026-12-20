import Link from "next/link";
import Image from "next/image";
import { Action, Arrow, Reading, Next } from "@/components/Common";
import { measures, reviewNote } from "@/content/study";
import { meta } from "@/lib/site";
export const metadata = meta("/", "Magnetic materials for oil removal");
export default function Home() {
  return (
    <>
      <section className="cover">
        <div className="wrap lead">
          <div className="proposition">
            <h1>
              Magnetic materials
              <br />
              for oil removal
            </h1>
            <p>
              Our design uses lignin to bind oil in water, chitosan to hold the
              material together and iron so a magnet can retrieve it.
            </p>
            <div className="actions">
              <Action href="/science">How it works</Action>
              <Action style="plain" href="/results">
                View evidence
              </Action>
            </div>
          </div>
          <picture className="field">
            <source media="(max-width: 740px)" srcSet="/field-small.webp" />
            <Image
              unoptimized
              loading="eager"
              fetchPriority="high"
              src="/field.webp"
              width={1440}
              height={1200}
              alt=""
            />
          </picture>
        </div>
      </section>
      <section className="wrap measures">
        <h2 className="eyebrow">What we measure</h2>
        {measures.map((m) => (
          <div key={m.id}>
            <h3>
              <Link prefetch={false} href={"/results#" + m.id}>
                {m.title} <Arrow direction="diagonal" />
              </Link>
            </h3>
            <p>{m.short}</p>
            <Reading measure={m} />
          </div>
        ))}
      </section>
      <section className="context">
        <div className="wrap spread">
          <figure>
            <picture>
              <source media="(max-width: 740px)" srcSet="/delta-small.webp" />
              <Image
                unoptimized
                width={1320}
                height={990}
                src="/delta.webp"
                alt="Silver streaks of oil surrounding the branching red land of the Mississippi River Delta in a false-color satellite view."
              />
            </picture>
            <figcaption>
              Oil from Deepwater Horizon at the Mississippi Delta, 24 May 2010.
              Vegetation appears red and oil appears silver.{" "}
              <a href="https://images.nasa.gov/details/PIA13165">
                NASA Terra / ASTER <Arrow direction="diagonal" />
              </a>
            </figcaption>
          </figure>
          <div>
            <h2>After the oil binds</h2>
            <p>
              Currents can carry an oil slick into the channels of a river
              delta. They can also carry away the material used to collect it.
            </p>
            <p>
              That is why we track the carrier itself. Even if a sample shows a
              drop in oil concentration, oil can remain in the water on
              fragments of the carrier.
            </p>
            <Action href="/science#materials" style="textLink">
              Inside the material
            </Action>
          </div>
        </div>
      </section>
      <section className="wrap story">
        <div className="eyebrow">Experimental design</div>
        <div>
          <h2>What can a water sample tell us?</h2>
          <p>
            Less oil in a sample could mean it stuck to the carrier, settled
            elsewhere or changed chemically. The original study plan sets out
            four comparisons to help distinguish these possibilities.
          </p>
          <Action style="textLink" href="/methods#comparisons">
            Compare the four groups
          </Action>
          <p className="studyNote">{reviewNote}</p>
        </div>
      </section>
      <Next href="/brief">Research brief</Next>
    </>
  );
}
