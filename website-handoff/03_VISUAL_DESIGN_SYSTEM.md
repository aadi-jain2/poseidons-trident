# Visual Design System

## 1. Creative direction

The website should feel like a carefully art-directed scientific monograph combined with an oceanographic field notebook. It should not resemble a startup template, AI landing page, school science-fair template, or environmental charity homepage.

Three qualities should be visible:

1. **Scientific restraint** — evidence, captions, grids, and careful typography.
2. **Material tactility** — subtle references to lignin fibres, chitosan films, iron particles, water, and oil interfaces.
3. **Student authorship** — real process images, notebook details, and decisions rather than generic polish.

## 2. Visual narrative

Use a visual transition across the site:

- The opening is dark, fluid, and oceanic.
- The scientific mechanism becomes cleaner and more diagrammatic.
- Methods use a light laboratory-paper background.
- Results become data-forward and highly restrained.
- Process pages introduce warmer, tactile documentation.

This progression should feel intentional rather than like unrelated page templates.

## 3. Color system

Suggested tokens:

```css
--ocean-950: #06161B;
--ocean-900: #0A242B;
--ocean-800: #10353D;
--marine-600: #177E83;
--marine-400: #45B5B0;
--foam-100: #EAF4EF;
--paper-50: #F6F3EB;
--paper-100: #ECE7DA;
--lignin-700: #76512D;
--lignin-500: #A9783F;
--lignin-300: #D0A46E;
--iron-800: #272C2F;
--iron-600: #4D565A;
--signal-coral: #E66A50;
--ink: #172124;
--muted-ink: #5C696B;
```

Rules:

- Use marine teal for navigation, evidence, and active scientific paths.
- Use lignin amber for adsorption and material structure.
- Use graphite for iron and magnetic recovery.
- Use coral only for cautions, incompatibilities, or limitations.
- Do not use color as the only carrier of meaning.
- Verify all text/background pairs for WCAG AA contrast.

## 4. Typography

Use no more than three families.

Recommended model:

- Display/editorial serif: `Newsreader`, `Source Serif 4`, or a similarly restrained open-source face.
- Interface/body sans: `Inter`, `Manrope`, or `Instrument Sans`.
- Data/labels mono: `IBM Plex Mono` or `Geist Mono`.

Rules:

- Headings should use sentence case, not title case everywhere.
- Body width: approximately 62–72 characters.
- Use italic formatting for genus and species names.
- Use true superscripts/subscripts for scientific notation.
- Use tabular numerals in graphs and data summaries.
- Avoid giant headline typography that forces the scientific content below the fold.

## 5. Grid and spacing

- Desktop: 12-column grid, max content width 1280–1440 px.
- Reading pages: 720–820 px primary text column with a citation/figure rail.
- Tablet: 8 columns.
- Mobile: 4 columns with at least 20 px side padding.
- Use a consistent 4/8 px spacing system.
- Prefer generous sectional spacing over excessive cards.
- Not every section should be boxed.

## 6. Signature visual elements

### Oil–water interface line

A thin, irregular but controlled line can divide physical and biological content. It should be generated as a lightweight SVG, not an animated canvas background.

### Material swatches

Use macro photographs or custom textures derived from real project materials when available. Until real imagery exists, use restrained vector textures labelled as illustrations.

### Evidence markers

Each scientific statement can carry a small marker:

- `L` Literature evidence
- `P` Project evidence
- `H` Hypothesis/proposed
- `U` Unverified

Use shape and text as well as color.

### Scientific marginalia

Use subtle figure numbers, specimen-like labels, dates, and citation numbers in page margins. Avoid decorative equations unrelated to the project.

## 7. Homepage composition

### Hero

- Asymmetric split, approximately 5/7 columns.
- Left: project title, exact description, status, CTAs.
- Right: custom layered system diagram.
- Include a small figure caption under the hero visual.
- Use slow, minimal motion only to clarify flow.

### Mechanism

Use a continuous diagram rather than four generic icon cards. The visitor should visually follow oil from water to carrier to biological contact to recovery.

### Results

Use a light background and editorial chart treatment. Do not use dashboard-style KPI tiles unless the values are real, essential, and contextualized.

### Process

Use real photographs, notebook crops, apparatus sketches, and date labels. Small imperfections are desirable if the documentation is authentic.

## 8. Imagery

Priority order:

1. Real project photographs.
2. Real notebook or protocol excerpts.
3. Original diagrams.
4. Microscopy or characterization images with permission and full captions.
5. Carefully selected public-domain context imagery.

Avoid:

- AI-generated laboratory photographs;
- anonymous scientists wearing goggles;
- dramatic oil-covered wildlife imagery used for emotional effect;
- uncredited microscopy;
- stock images pretending to show this project's experiment;
- decorative molecular models that do not match the chemistry.

Every image needs:

- source;
- date;
- whether it is project-generated or illustrative;
- descriptive alt text;
- caption when scientifically meaningful.

## 9. Diagrams

Diagrams should share a consistent grammar:

- water: horizontal teal field;
- oil: warm amber droplets or film;
- lignin: amber irregular polymer/particle forms;
- chitosan: pale translucent matrix;
- microorganisms: labelled micrometre-scale cells/spores;
- iron: graphite particles with magnetic-field indication;
- adsorption arrow: solid amber;
- mass transfer: dotted neutral line;
- biodegradation: teal reaction path;
- recovery: graphite directional path.

Never draw bacterial spores as being inside an individual nanoscale particle. Show a hierarchical bead, gel, coating, or aggregate if immobilization architecture is not yet characterized.

## 10. Motion

Motion is allowed only when it explains mechanism or hierarchy.

Good uses:

- a single oil droplet approaching the carrier;
- a path highlight as the user steps through the mechanism;
- gentle magnetic-recovery movement after explicit interaction;
- progressive chart reveal after the chart is in view.

Avoid:

- parallax on every section;
- cursor-following blobs;
- perpetual floating particles;
- scroll-jacking;
- text that fades in so slowly it delays reading;
- autoplaying video;
- motion needed to access information.

Support `prefers-reduced-motion` and provide an equivalent static state.

## 11. Components

Buttons:

- Primary: filled marine teal on light background or foam on dark background.
- Secondary: text with precise underline/arrow treatment.
- Avoid pill buttons for every action.

Cards:

- Use cards only for discrete objects: material roles, downloads, timeline entries.
- Vary composition; do not create endless identical three-column grids.

Tables:

- Sticky first column where useful.
- Responsive horizontal scrolling with a visible cue.
- Proper table semantics and captions.

Charts:

- Direct labels when possible.
- Minimal gridlines.
- Uncertainty visible.
- Accessible data table below or via a clear toggle.
- No 3D effects, gauges, or decorative gradients.

## 12. Anti-AI-generation checklist

The finished site should avoid common AI-generated design signatures:

- no headline of the form “Reimagining X, one Y at a time”;
- no invented statistics in the hero;
- no six identical feature cards with generic icons;
- no random gradient mesh;
- no glowing blue/purple technology aesthetic;
- no excessive rounded rectangles;
- no placeholder testimonials;
- no fake institutional logos;
- no meaningless “trusted by” row;
- no verbose generic prose;
- no repeated section pattern of eyebrow/headline/three cards;
- no inconsistent illustration styles;
- no citations hidden only on a separate page;
- no claim stronger than the underlying evidence.

Human authorship should be visible through specific research decisions, dated process evidence, real limitations, and consistent editorial judgment.

## 13. Responsive behavior

- Preserve the scientific reading order on mobile.
- Convert horizontal mechanisms to vertical step sequences.
- Do not shrink labels until illegible; recompose diagrams.
- Keep key numerical labels at least 14 px where possible.
- Use bottom sheets or inline expansion for component detail on mobile.
- Test at 320, 375, 768, 1024, 1440, and 1920 px.

## 14. Accessibility

- WCAG 2.2 AA target.
- Skip link and landmark structure.
- Logical heading hierarchy.
- Visible keyboard focus.
- Minimum 4.5:1 normal-text contrast.
- Minimum 44 x 44 px touch targets.
- Alt text and figure captions.
- Keyboard-operable diagrams.
- Accessible modal/dialog behavior if dialogs are used.
- No color-only evidence encoding.
- No information hidden exclusively in tooltips.
- Text resizing to 200% without loss.

