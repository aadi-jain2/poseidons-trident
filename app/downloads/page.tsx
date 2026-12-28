import { Intro, Arrow, Next } from "@/components/Common";
import { references } from "@/content/references";
import { meta } from "@/lib/site";

export const metadata = meta(
  "/downloads", "Downloads",
  "Read the project brief, download the bibliography or examine the original concept illustrations.",
);

const plates = [
  ["motifs/oil-water-interface", "The oil–water interface"],
  ["materials/lignin-nanoparticles", "Lignin particles"],
  ["materials/chitosan-matrix", "Chitosan matrix"],
  ["materials/iron-nanoparticles", "Iron particles"],
  ["mechanism/01-contact", "Contact with oil"],
  ["mechanism/02-adsorption", "Adsorption"],
  ["mechanism/03-interfacial-localization", "Localization at the interface"],
  ["mechanism/04-microbial-metabolism", "Proposed microbial metabolism"],
  ["mechanism/05-magnetic-separation", "Magnetic separation"],
  ["mechanism/06-analysis-reuse", "Analysis and potential reuse"],
];

export default function Downloads() {
  return (
    <>
      <Intro tag="Research archive" title="Downloads"
        index={[["documents", "Documents"], ["plates", "Illustrations"], ["status", "Experimental records"]]}>
        Read the study in one page, take the sources with you or explore the drawings behind the design.
      </Intro>
      <section className="wrap story" id="documents">
        <h2>Documents</h2>
        <div className="indexLinks">
          <p>The brief covers the research question, the two measurements and the limits of the evidence.
            The bibliography lists work by other researchers.</p>
          <a href="/research-brief.pdf" download>Research brief · PDF <Arrow direction="down" /></a>
          <a href="/research-brief.pdf">Open the PDF in your browser <Arrow /></a>
          <a href="/brief">Read the accessible HTML brief <Arrow /></a>
          <a href="/literature.csv" download>Bibliography · {references.length} papers · CSV <Arrow direction="down" /></a>
          <a href="/references#papers">Search the papers <Arrow /></a>
        </div>
      </section>
      <section className="wrap story" id="plates">
        <h2>Original illustrations</h2>
        <div className="indexLinks">
          <p>These AI-generated concept drawings illustrate the proposal. They show neither measured dimensions nor experimental observations. Each link opens a full-resolution PNG.</p>
          {plates.map(([file, label]) => (
            <a key={file} href={"/images/" + file + ".png"}>{label}<Arrow direction="diagonal" /></a>
          ))}
        </div>
      </section>
      <section className="wrap story" id="status">
        <h2>Experimental records</h2>
        <div className="indexLinks">
          <p>The team reports early tests of oil removal and carrier recovery. The paper, poster, protocol, run sheets and calculations have yet to be released. The original project draft remains internal.</p>
          <a href="/results">How to read the evidence <Arrow /></a>
          <a href="/process">Design history <Arrow /></a>
        </div>
      </section>
      <Next href="/research">Read the working hypothesis</Next>
    </>
  );
}
