"use client";
import { useState } from "react";
import Image from "next/image";
import { plates } from "@/content/study";
import { Arrow } from "./Common";

export default function Plates() {
  const [index, select] = useState(0);
  const selected = plates[index];
  function step(by: number) {
    select((i) => (i + by + plates.length) % plates.length);
  }
  return (
    <figure className="plates" aria-label="Conceptual illustrations">
      <div className="scene">
        <picture key={selected.key}>
          <source
            media="(max-width: 780px)"
            srcSet={"/plates/" + selected.key + "-small.webp"}
          />
          <Image
            src={"/plates/" + selected.key + ".webp"}
            alt={selected.alt}
            unoptimized
            fill
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </div>
      <figcaption className="wrap controller">
        <div className="legend" aria-live="polite" aria-atomic="true">
          <span className="overline">Concept illustration</span>
          <span className="caption">
            <span className="num">
              0{index + 1} / 0{plates.length}
            </span>{" "}
            {selected.title}
          </span>
        </div>
        <div className="controls">
          <button
            type="button"
            aria-label="Previous illustration"
            onClick={() => step(-1)}
          >
            <Arrow direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next illustration"
            onClick={() => step(1)}
          >
            <Arrow />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
