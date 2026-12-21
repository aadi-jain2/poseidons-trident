# Review notes for Poseidon’s Trident

## What changed

The overview explains how lignin, chitosan and iron contribute to oil collection. Two definitions lead into the evidence. A credited Terra satellite image shows the environmental context. The Science page contains an original cross-section of the proposed carrier. Visitors can trace either outcome to its possible calculation and back. Science separates marine context, material roles, proposed biological effects and scale constraints. Project explains why retrieval matters. Sources indexes fourteen external papers alongside three spill-response resources. The printable brief draws on the same measurement records as the overview and Evidence.

The review branch preserves five older routes through redirects. The public origin defaults to the existing Vercel site. Preview builds suppress indexing. There is no tracking, CMS, submission form or production deployment step in this repository.

## Homepage design references

The [archived captures](https://github.com/Danil0v3s/ui-catalogue/blob/main/tags/Biotech.md) may differ from today's sites. No artwork or code from them is used.

- [Cradle](https://www.cradle.bio/) moves from a single protein engineering proposition to a view of its software. Here the first question leads straight into a demonstration of the proposed mechanism. [Seed announcement](https://www.cradle.bio/blog/cradle-raises-5m)
- [Profluent](https://www.profluent.bio/) makes protein structure central to the identity. Our carrier and oil drawings recur in the two measurements so visitors can follow each material. [Seed announcement](https://bio.bakarlabs.org/profluent-announces-launch-with-seed-round/)
- Reshape makes the instrument itself the focal point. Our drawing shows the idea of magnetic collection. It does not depict a specific prototype.

## Reviewing the interactive version

Check the three radio controls with the arrow keys, with motion reduced, and with scripting disabled. Unbound oil should stay visible as the magnet approaches. Inspect the narrow layout, particularly label and droplet spacing. Use the commands in README.md to run the expanded checks.

The [initial interactive QA run](https://github.com/aadi-jain2/poseidons-trident/actions/runs/50776530839) passed lint, type checking, a Next.js production build and 20 Chrome tests. Review of desktop, tablet and mobile screenshots prompted changes to headline spacing and copy. The review workflow checks pushes to this branch and keeps nine screenshots for five days per run. Refer to the latest run for the current commit.

## Checks completed on the previous revision (a1babb2)

These checks predate the interactive homepage.


- A clean install, lint, TypeScript validation and a production build completed on Node 24. The dependency audit reported no known vulnerabilities at the time of review.
- The Chromium suite covers layout from 320 through 1920 CSS pixels, metadata, image loading, automated accessibility scans, no-script links, redirects, keyboard controls, reference filtering, citation targeting, print action and both evidence paths.
- Additional headless Firefox and WebKit checks cover all seven routes, five viewport widths and mobile navigation. A narrow WebKit overflow on the bibliography was corrected.
- Chromium print output fit one page on A4 and US Letter at default scale.

## Before public release

Review the content and artwork, confirm the contact destination if one is wanted, and verify hosting settings. The quantitative claims and competition milestone remain outside the site pending original records and release permission. No imagery purports to show a laboratory observation. See CONTENT_REQUIRED.md.

Complete human comprehension testing, physical device and screen reader checks, and an assessment of the final hosted version. Automated checks alone cannot establish full accessibility conformance. Record the approved revision and the previous production deployment before authorizing a release.
