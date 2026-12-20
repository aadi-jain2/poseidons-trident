export default function Carrier() {
  return (
    <figure className="diagram">
      <svg
        viewBox="0 0 480 408"
        role="img"
        aria-label="Schematic of a chitosan matrix holding iron and lignin, with oil touching the outer surface."
      >
        <defs>
          <pattern
            id="grain"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(15)"
          >
            <circle cx="1.2" cy="1.2" r="1.05" fill="#2344bc" />
          </pattern>
          <pattern
            id="hatch"
            width="4"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(40)"
          >
            <path d="M1 0v6" stroke="#1948bf" strokeWidth="1.3" />
          </pattern>
        </defs>
        <g stroke="#123fe6" strokeWidth="1.6">
          <circle cx="217" cy="208" r="134" fill="white" />
          <circle
            cx="217"
            cy="208"
            r="134"
            className="matrix"
            fill="url(#grain)"
          />
          <g fill="#fff" stroke="#142456">
            <path
              d="M115 124q18-28 57-39c15-6 33-4 42-10c-39-7-73 1-90 19q-6 6-9 30Z"
              fill="#131920"
            />
            <path d="M97 81q-19-6-11-23q4-7 19-11q17 31-8 34Z" fill="#131920" />
          </g>
          <g className="lignin" fill="url(#hatch)">
            {[
              [169, 119, 32],
              [270, 163, 44],
              [160, 220, 52],
              [255, 282, 43],
              [306, 228, 20],
              [196, 302, 15],
            ].map(([cx, cy, r]) => (
              <circle key={cx} cx={cx} cy={cy} r={r} />
            ))}
          </g>
          <g className="iron" fill="#123fe6" stroke="white">
            {[
              [230, 94],
              [120, 164],
              [218, 205],
              [314, 188],
              [199, 152],
              [163, 281],
              [288, 245],
              [142, 144],
              [113, 256],
              [144, 200],
              [263, 153],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="9" />
            ))}
          </g>
        </g>
        <g stroke="currentColor" fill="none" strokeWidth="1.3">
          <path d="M143 88l-36-53H39M271 151l79-73h94M314 188l47 25h83M212 287l-82 86H38" />
        </g>
        <g fill="currentColor" fontSize="17" fontWeight="500">
          <text x="39" y="27">
            Oil
          </text>
          <text x="444" y="69" textAnchor="end">
            Lignin
          </text>
          <text x="444" y="204" textAnchor="end">
            Iron
          </text>
          <text x="38" y="365">
            Chitosan
          </text>
        </g>
      </svg>
      <figcaption>
        Proposed material. The drawing shows component roles. Particle sizes and
        positions are illustrative.
      </figcaption>
    </figure>
  );
}
