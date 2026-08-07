import type { ProcessEntryData } from "./types";

/**
 * The source materials do not contain dated notebook entries, photographs,
 * or a documented failed trial. Per website-handoff/02_SITE_CONTENT_SPEC.md
 * §8, this page must feature at least one failed assumption or redesigned
 * method, and per the master prompt, missing events must remain explicit
 * placeholders rather than an invented frictionless success story.
 *
 * The single entry below is drawn directly from a documented change visible
 * across two passages of the project's own draft document: the description
 * of the iron-nanoparticle synthesis route changed between draft passages
 * ("biosynthesised" -> "physcosynthesized"), which is real evidence of an
 * in-progress revision, not an invented narrative.
 */
export const processEntries: ProcessEntryData[] = [
  {
    id: "iron-np-terminology-revision",
    date: "UNDATED",
    phase: "Draft revision (rough draft stage)",
    question: "How should the iron-nanoparticle synthesis route be described?",
    decisionOrExperiment: "The project abstract was revised between drafting passes; the description of how the iron nanoparticles are produced changed from 'biosynthesised' to 'physcosynthesized' within the same rough draft.",
    evidenceConsidered: "[PLACEHOLDER: the source draft does not document what evidence or literature prompted this wording change -- confirm with the student researchers.]",
    outcome: "The terminology is currently inconsistent within the project's own draft and has not been resolved.",
    whatChangedNext: "[PLACEHOLDER: confirm the final, correct description of the iron-nanoparticle synthesis route before publication.]",
    studentRole: "[PLACEHOLDER: confirm which teammate(s) made or reviewed this revision.]",
    isFailureOrRedesign: true,
  },
  {
    id: "placeholder-entry-1",
    date: "UNDATED",
    phase: "[PLACEHOLDER: research phase]",
    question: "[PLACEHOLDER: what question or decision point does this entry address?]",
    decisionOrExperiment: "[PLACEHOLDER: describe the decision or experiment.]",
    evidenceConsidered: "[PLACEHOLDER: describe the evidence considered.]",
    outcome: "[PLACEHOLDER: describe the outcome, including failures.]",
    whatChangedNext: "[PLACEHOLDER: describe what changed as a result.]",
    studentRole: "[PLACEHOLDER: describe the specific student's role.]",
    isFailureOrRedesign: false,
  },
];
