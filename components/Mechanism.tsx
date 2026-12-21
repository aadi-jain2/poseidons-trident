import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./Mechanism.module.css";

// Locations in an illustrative 1000 × 610 drawing. No axes, counts or
// distances represent a measured quantity. The artwork is deterministic.
type Particle = readonly [
  x: number, y: number, diameter: number,
  boundX: number, boundY: number, startX?: number, startY?: number
];

const carriers: Particle[] = [
  [493, 269, 190, 356, 125],
  [470, 198, 152, 550, 158],
  [540, 341, 142, 672, 339],
  [414, 237, 99, 294, 278],
  [487, 344, 146, 509, 464],
  [370, 337, 130, 407, 334],
  [328, 243, 53, 220, 216],
  [274, 384, 79, 241, 413],
  [209, 342, 38, 132, 304],
  [167, 472, 92, 148, 473],
  [89, 406, 38, 89, 398],
  [401, 456, 38, 347, 464],
  [443, 278, 65, 604, 290],
  [268, 500, 24, 251, 506],
  [223, 206, 29, 143, 148],
  [572, 465, 43, 672, 473],
];

const oil: Particle[] = [
  [385, 258, 51, 268, 297, 223, 338],
  [429, 318, 29, 466, 445, 419, 457],
  [374, 374, 28, 411, 375, 494, 256],
  [306, 305, 36, 306, 305, 306, 305],
  [281, 358, 18, 248, 389, 186, 354],
  [310, 407, 25, 310, 407, 310, 407],
  [129, 442, 26, 125, 455, 105, 348],
  [175, 503, 22, 155, 502, 145, 537],
  [497, 348, 21, 552, 481, 595, 496],
  [504, 201, 30, 598, 162, 474, 88],
  [457, 170, 24, 530, 114, 492, 227],
  [214, 335, 13, 139, 294, 91, 241],
  [73, 502, 15, 73, 502, 73, 502],
  [241, 257, 36, 241, 257, 241, 257],
  [151, 288, 19, 151, 288, 151, 288],
  [117, 288, 7, 117, 288, 117, 288],
  [85, 334, 6, 85, 334, 85, 334],
  [254, 446, 10, 254, 446, 254, 446],
  [547, 391, 10, 547, 391, 547, 391],
  [607, 346, 15, 717, 342, 735, 251],
  [224, 550, 9, 224, 550, 224, 550],
  [627, 476, 18, 627, 476, 627, 476],
  [77, 384, 11, 77, 384, 77, 384],
  [350, 433, 9, 350, 433, 350, 433],
  [534, 489, 10, 534, 489, 534, 489],
  [302, 167, 19, 302, 167, 302, 167],
];

const steps = [
  ["contact", "Contact", "Oil droplets and the magnetic carrier are suspended in water."],
  ["capture", "Binding", "Oil can stick to lignin on the carrier’s surface. Other droplets remain free."],
  ["collect", "Collection", "The magnet attracts the iron in the carrier. Bound oil travels with it."],
] as const;

function place([x, y, size, bx, by, sx = bx, sy = by]: Particle) {
  // Each translation is relative to the particle's own width and height.
  return {
    left: (x - size / 2) / 10 + "%",
    top: (y - size / 2) / 6.1 + "%",
    width: size / 10 + "%",
    "--start-x": (sx - x) / size * 100 + "%",
    "--start-y": (sy - y) / size * 100 + "%",
    "--bound-x": (bx - x) / size * 100 + "%",
    "--bound-y": (by - y) / size * 100 + "%",
  } as CSSProperties;
}

export default function Mechanism() {
  return (
    <figure className={styles.experiment}>
      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.drawing}>
          <Image unoptimized loading="eager" fetchPriority="high"
            className={styles.magnet} alt="" width={1340} height={817}
            src="/mechanism/collector.png" />
          <Image unoptimized loading="eager" className={styles.drift}
            width={1250} height={763} alt="" src="/mechanism/drift.png" />
          {carriers.map((at, i) => (
            <span
              className={styles.particle}
              key={"carrier-" + i}
              style={place(at)}
            />
          ))}
          {oil.map((at, i) => (
            <span
              className={styles.drop}
              key={"oil-" + i}
              style={place(at)}
            />
          ))}
        </div>
        <div className={styles.key}>
          <span>Oil</span>
          <span>Carrier</span>
        </div>
      </div>
      <figcaption className={styles.controls}>
        <div className={styles.inner}>
          <fieldset className={styles.phases}>
            <legend>Proposed mechanism</legend>
            {steps.map(([id, label], index) => (
              <label key={id}>
                <input
                  type="radio"
                  name="process-stage"
                  value={id}
                  aria-describedby={"description-" + id}
                  defaultChecked={index === 2}
                />
                {label}
              </label>
            ))}
          </fieldset>
          <div className={styles.description}>
            {steps.map(([id, , explanation]) => (
              <p key={id} id={"description-" + id}>{explanation}</p>
            ))}
          </div>
          <span className={styles.caption}>Proposed mechanism</span>
        </div>
      </figcaption>
    </figure>
  );
}
