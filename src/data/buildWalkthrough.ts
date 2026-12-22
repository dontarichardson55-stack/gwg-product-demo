/**
 * Bundled fallback for the read-only build walkthrough.
 *
 * The deployed demo serves this content from GET /api/build-walkthrough (see
 * demo/worker.js). When that route is not reachable, such as in a plain Vite
 * dev server, the walkthrough uses this copy. Keep both in step: the worker
 * test compares this payload with the worker response for every track.
 */

export type WalkthroughTrack = { id: string; label: string; summary: string };
export type WalkthroughStep = { n: string; title: string; detail: string; gate: string };
export type WalkthroughStat = { label: string; value: string; note: string };
export type WalkthroughBuild = {
  id: string;
  title: string;
  summary: string;
  meta: string;
  gate: string;
  view: string;
};
export type WalkthroughRelease = { n: string; label: string; detail: string };

export type WalkthroughPayload = {
  demo: boolean;
  service: string;
  version: string;
  title: string;
  subtitle: string;
  notice: string;
  track: string;
  trackLabel: string;
  trackSummary: string;
  tracks: WalkthroughTrack[];
  steps: WalkthroughStep[];
  stats: WalkthroughStat[];
  builds: WalkthroughBuild[];
  release: WalkthroughRelease[];
  limits: string[];
};

type TrackSource = WalkthroughTrack & { steps: Omit<WalkthroughStep, "n">[] };

const TRACKS: TrackSource[] = [
  {
    id: "overview",
    label: "Overview",
    summary:
      "How one written standard becomes an approved agent, flow, classroom or practice path, and what never changes.",
    steps: [
      {
        title: "Start from real work",
        detail: "One role, one task and one written standard. No blank page and no raw prompts.",
        gate: "Draft only",
      },
      {
        title: "Pick a preset",
        detail: "Agents, flows and classrooms start from reviewed presets and approved tools.",
        gate: "Approved tools",
      },
      {
        title: "Test and review",
        detail: "Cases and a score gate come first, then a second administrator reviews the release.",
        gate: "Second administrator",
      },
      {
        title: "Release and record",
        detail: "A dated version goes live. Every run keeps its version, evidence and named signature.",
        gate: "Named reviewer",
      },
    ],
  },
  {
    id: "agents",
    label: "Agents & assistants",
    summary:
      "Focused helpers that look up approved standards and draft lessons, practice, hints or answers.",
    steps: [
      {
        title: "Choose the job",
        detail: "A curriculum drafter, practice coach, path finder, knowledge assistant or team companion role.",
        gate: "One job per agent",
      },
      {
        title: "Keep tools tight",
        detail: "Each preset carries only the read and draft tools the job needs, never a write or sign tool.",
        gate: "Read or draft only",
      },
      {
        title: "Test against cases",
        detail: "Name the outcome, run the cases and meet the score gate before anyone reviews the release.",
        gate: "Score gate",
      },
      {
        title: "Approve and watch",
        detail: "A second administrator activates the version. Every run stays visible and every draft waits for a person.",
        gate: "Second administrator",
      },
    ],
  },
  {
    id: "flows",
    label: "Ready flows",
    summary:
      "Six ready flows pair an agent, a step order and a companion so common requests arrive already structured.",
    steps: [
      {
        title: "Pick the flow",
        detail: "Dispatch, Sentinel, Relay, Steward, Meter or Warden, each matched to a common request type.",
        gate: "Reviewed preset",
      },
      {
        title: "Bind one source",
        detail: "Attach the standard, playbook or checklist the flow works from. Nothing else is in scope.",
        gate: "One source",
      },
      {
        title: "Review the draft",
        detail: "The flow returns a structured draft with a status: ready, needs info or escalated to a person.",
        gate: "Person decides",
      },
      {
        title: "Record the outcome",
        detail: "The version, the draft and the person who acted stay linked for a later review or export.",
        gate: "Dated version",
      },
    ],
  },
  {
    id: "classrooms",
    label: "Curriculum",
    summary:
      "Bring one written standard. GWG drafts video, audio, text, drills and team projects for experts to approve.",
    steps: [
      {
        title: "Bring the standard",
        detail: "One written standard, one role and the tasks people must be able to do.",
        gate: "Your source",
      },
      {
        title: "Draft the formats",
        detail: "Captioned video, short text lessons, narrated audio, applied drills and team projects.",
        gate: "Draft only",
      },
      {
        title: "Experts approve",
        detail: "Named experts check accuracy and tone, then a second person approves the release.",
        gate: "Named reviewer",
      },
      {
        title: "Publish to a cohort",
        detail: "Release the approved lessons to a team and keep the standard's version on every record.",
        gate: "Dated version",
      },
    ],
  },
  {
    id: "practice",
    label: "Practice & records",
    summary:
      "Fit practice to each person, then use the signed record in the systems your teams already run.",
    steps: [
      {
        title: "Set the fixed start",
        detail: "A baseline check shows what someone knows and how they learn best before practice begins.",
        gate: "Fixed start",
      },
      {
        title: "Fit the next task",
        detail: "Tasks adapt to the role, the time available and what the person has already shown.",
        gate: "Private notes",
      },
      {
        title: "Add help at the hard step",
        detail: "Hints, examples and review arrive while someone works, not after the task is over.",
        gate: "Learner stays private",
      },
      {
        title: "Sign and share",
        detail: "A named reviewer signs the record. Approved exports carry a verification ID into your systems.",
        gate: "Named reviewer",
      },
    ],
  },
];

const STATS: WalkthroughStat[] = [
  { label: "Presets", value: "12", note: "6 shown in this demo" },
  { label: "Ready flows", value: "6", note: "Intake, triage and review" },
  { label: "Approved tools", value: "17", note: "Read or draft only" },
  { label: "Write tools", value: "0", note: "People approve writes" },
];

const BUILDS: WalkthroughBuild[] = [
  {
    id: "agents",
    title: "AI agents and assistants",
    summary:
      "Focused helpers that look up approved standards, draft lessons and answer from approved sources.",
    meta: "12 presets · 17 approved tools",
    gate: "Second administrator approves; a named reviewer signs.",
    view: "Build on GWG - Tools and helpers",
  },
  {
    id: "flows",
    title: "Ready flows",
    summary:
      "Six ready flows for intake, triage, document review, incident checks, access onboarding and operations.",
    meta: "6 flows · 6 companions",
    gate: "Every result arrives as a draft for a person.",
    view: "Platform additions",
  },
  {
    id: "classrooms",
    title: "Curriculum and classrooms",
    summary: "One standard becomes captioned video, text, audio, drills and team projects.",
    meta: "5 formats · 1 review path",
    gate: "Named experts review, approve and sign off.",
    view: "Classroom Studio",
  },
  {
    id: "practice",
    title: "Practice paths",
    summary: "A fixed start, fitted tasks, a hint at the hard step and a signed record.",
    meta: "Fixed start · fitted tasks · signed record",
    gate: "Private notes never become the record.",
    view: "Work tools",
  },
  {
    id: "records",
    title: "Review tools and records",
    summary:
      "Signed records and approved lookups in your systems, with a dated version and a verification ID.",
    meta: "4 lookup tools · 0 write tools",
    gate: "Read or draft only. People approve writes.",
    view: "Build on GWG - Records in your systems",
  },
];

const RELEASE: WalkthroughRelease[] = [
  { n: "01", label: "Draft", detail: "Built from an approved preset and approved tools." },
  { n: "02", label: "Test", detail: "Named cases and a score gate before review." },
  { n: "03", label: "Second admin", detail: "A second administrator reviews the release." },
  { n: "04", label: "Active", detail: "Released at a dated version to the chosen team." },
  { n: "05", label: "Recorded", detail: "Every run keeps its version, evidence and signature." },
];

const LIMITS: string[] = [
  "Curated, read-only examples: five fixed tracks and no free-text input.",
  "No account sign-in, no live agent runs and no tool calls.",
  "No writes, publishes, approvals or signatures.",
  "No company, learner or customer records.",
  "Sample figures are illustrative and describe the platform, not a live workspace.",
];

export const WALKTHROUGH_TRACK_IDS = TRACKS.map((track) => track.id);

/** Return the bundled walkthrough payload for a track. Unknown tracks fall back to overview. */
export function fallbackWalkthrough(trackId: string): WalkthroughPayload {
  const track = TRACKS.find((item) => item.id === trackId) ?? TRACKS[0]!;
  return {
    demo: true,
    service: "demo-worker",
    version: "2026.12",
    title: "Build on GWG",
    subtitle: "Guided walkthrough",
    notice:
      "Limited read-only demo. Curated examples only; no live runs, no account data and no customer records.",
    track: track.id,
    trackLabel: track.label,
    trackSummary: track.summary,
    tracks: TRACKS.map(({ id, label, summary }) => ({ id, label, summary })),
    steps: track.steps.map((step, index) => ({
      n: String(index + 1).padStart(2, "0"),
      title: step.title,
      detail: step.detail,
      gate: step.gate,
    })),
    stats: STATS,
    builds: BUILDS,
    release: RELEASE,
    limits: LIMITS,
  };
}
