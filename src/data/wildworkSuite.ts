/**
 * The Pyxis suite specialists — the second wing of the galaxy.
 *
 * The ten realm workers in workerWorlds.ts serve departments. These fourteen
 * specialists carry the rest of the Pyxis suite: the learning engine, the work
 * engine, proof and trust, and the enterprise build layer. Each one is a
 * deck of real suite work, tied to Pyxis docs:
 *
 * - Learning engine: docs/customer/GWG_BOARD_ARCHITECTURE_NARRATIVE.md §4
 *   (assessment, learner profile, path, coaching, retrieval, classroom,
 *   remediation, scorecard, credentials) and Pyxis Compass / Forge / Coach.
 * - Work engine: Workforce Intelligence, Workforce Map, handoffs and work
 *   signals (docs/one-workforce-two-charts.md, Pyxis Signal / Atlas).
 * - Proof and trust: two-person review, verification IDs, governance and
 *   controls (Pyxis Verifier, Pyxis Steward, docs/manual/COMPANY_MANUAL.md).
 * - Build and connect: 16 ready agents, 16 workflows, 12 companion bots,
 *   17 approved tools, 7 blocks, 12 presets, connections and records
 *   (docs/GWG-AGENT-CATALOG.md, Pyxis Companion).
 *
 * All copy here is customer-facing and lands inside the public landing word
 * gate. Keep the language plain: no internal method names or banned terms.
 */
import {
  SUITE_CREW,
  type SuiteCrewName,
  type WildworkerName,
} from "../components/gwg/proofCrew";
import type { RealmPalette } from "./workerWorlds";

export type SuiteGroupId = "learn" | "work" | "trust" | "build";
export type SuiteStampTone = "gold" | "green" | "warn";
export type SuiteRowState = "done" | "active" | "warn";

export type SuiteRow = {
  label: string;
  meta: string;
  state: SuiteRowState;
};

export type SuiteCrewAtWork = {
  id: SuiteCrewName;
  name: string;
  role: string;
  prop: string;
  species: string;
  /** Which Pyxis suite product or ready flow the specialist carries. */
  gwg: string;
  groupId: SuiteGroupId;
  groupLabel: string;
  /** Short tab caption, for example "Baseline". */
  useCase: string;
  /** Caption under the work window: what the specialist does in one line. */
  atWork: string;
  /** First-person line spoken by the specialist. */
  line: string;
  windowTitle: string;
  windowMeta: string;
  rows: readonly [SuiteRow, SuiteRow, SuiteRow];
  footer: string;
  stamp: string;
  stampTone: SuiteStampTone;
  palette: RealmPalette;
  /** Three suite areas shown under the portrait. */
  chips: readonly [string, string, string];
};

export type SuiteGroup = {
  id: SuiteGroupId;
  label: string;
  summary: string;
  workerIds: readonly SuiteCrewName[];
};

export const SUITE_GROUPS: readonly SuiteGroup[] = [
  {
    id: "learn",
    label: "Learning engine",
    summary: "Baseline · Path · Studio · Coaching · Review · Knowledge",
    workerIds: ["gauge", "compass", "forge", "sage", "recall", "atlas"],
  },
  {
    id: "work",
    label: "Work engine",
    summary: "Signals · Priorities · Workforce Map · Ops watch",
    workerIds: ["signal", "weaver", "sentinel", "meter"],
  },
  {
    id: "trust",
    label: "Trust & proof",
    summary: "Scorecards · Credentials · Verification · Controls",
    workerIds: ["verifier", "steward"],
  },
  {
    id: "build",
    label: "Build & connect",
    summary: "Build Studio · Ready flows · Connections",
    workerIds: ["companion", "bridge"],
  },
];

type SuiteSeed = Omit<SuiteCrewAtWork, "name" | "role" | "prop" | "groupLabel">;

const SUITE_SEEDS: readonly SuiteSeed[] = [
  {
    id: "gauge",
    species: "Gauge goat",
    gwg: "Pyxis baseline & learner record",
    groupId: "learn",
    useCase: "Fixed start",
    atWork: "Maps what each person knows and how they learn best before practice begins.",
    line: "I fix the starting point from real tasks, so the next step fits the person.",
    windowTitle: "Baseline check",
    windowMeta: "Role: Quality reviewer",
    rows: [
      { label: "Fixed start", meta: "42 · locked before practice", state: "done" },
      { label: "Private profile", meta: "Notes shape the path only", state: "done" },
      { label: "Next step", meta: "Ready for a fitted path", state: "active" },
    ],
    footer: "The starting point stays fixed",
    stamp: "Fixed start",
    stampTone: "gold",
    palette: { sky1: "#F3F1DE", sky2: "#C9CFA3", accent: "#4E5F2A", ink: "#232E10" },
    chips: ["Baseline check", "Learner profile", "Role targets"],
  },
  {
    id: "compass",
    species: "Compass goose",
    gwg: "Pyxis Compass",
    groupId: "learn",
    useCase: "Role plan",
    atWork: "Builds an onboarding or role-change plan from role targets, gaps and approved blocks.",
    line: "I turn role targets and real gaps into a path a person can start today.",
    windowTitle: "Role plan",
    windowMeta: "New starter · Role change",
    rows: [
      { label: "Role targets", meta: "Pulled from the approved role", state: "done" },
      { label: "Gaps", meta: "Two priority skills", state: "done" },
      { label: "Plan draft", meta: "Waits for a named approver", state: "active" },
    ],
    footer: "Approved blocks and role evidence only",
    stamp: "Plan draft",
    stampTone: "gold",
    palette: { sky1: "#E4F4EA", sky2: "#98CFB0", accent: "#1F6B4A", ink: "#0C3322" },
    chips: ["Onboarding plan", "Role targets", "Approved blocks"],
  },
  {
    id: "forge",
    species: "Studio beaver",
    gwg: "Pyxis Forge · Pyxis Craft · Classroom Studio",
    groupId: "learn",
    useCase: "Classroom Studio",
    atWork: "Turns one written standard into video, text, audio, drills and a team project, each tied to its source.",
    line: "Give me your standard and I will draft the classroom; your expert shapes and publishes it.",
    windowTitle: "Classroom Studio",
    windowMeta: "Quality check · Standard v4.2",
    rows: [
      { label: "Briefing video", meta: "3 scenes · source attached", state: "done" },
      { label: "Applied drill", meta: "Scored practice · Pyxis Craft", state: "done" },
      { label: "Expert approval", meta: "Waits for a named reviewer", state: "active" },
    ],
    footer: "No draft publishes itself",
    stamp: "Draft ready",
    stampTone: "gold",
    palette: { sky1: "#FFE9D2", sky2: "#F4A968", accent: "#8F3A12", ink: "#401805" },
    chips: ["Video, text, audio", "Drills and projects", "Source linked"],
  },
  {
    id: "sage",
    species: "Sage red panda",
    gwg: "Pyxis Coach",
    groupId: "learn",
    useCase: "Coaching",
    atWork: "Gives one precise hint or clarifying question from approved sources. Never gives the answer and never signs.",
    line: "When the step gets hard, I ask the right question and point to the source.",
    windowTitle: "Hint card",
    windowMeta: "Quality check · Step 2",
    rows: [
      { label: "Attempt read", meta: "Learner stopped early", state: "done" },
      { label: "Hint", meta: "One question, not the answer", state: "active" },
      { label: "Record", meta: "Open for the named reviewer", state: "done" },
    ],
    footer: "Help, never the answer",
    stamp: "Hint only",
    stampTone: "gold",
    palette: { sky1: "#FCE6EA", sky2: "#E7A7B8", accent: "#8D3352", ink: "#3F1524" },
    chips: ["Hints", "Clarifying questions", "Cannot sign"],
  },
  {
    id: "recall",
    species: "Recall elephant",
    gwg: "Pyxis reinforcement reviews",
    groupId: "learn",
    useCase: "Short reviews",
    atWork: "Keeps skills current with short reviews over time and brings back the exact step each person needs.",
    line: "I bring one small review back at the right moment, so the skill stays ready for work.",
    windowTitle: "Review queue",
    windowMeta: "This week · 3 short reviews",
    rows: [
      { label: "Escalation rule", meta: "Retrieved correctly · last week", state: "done" },
      { label: "Two stop conditions", meta: "2 min · due Tuesday", state: "active" },
      { label: "New case", meta: "Scheduled after this review", state: "done" },
    ],
    footer: "Short reviews that fit the working day",
    stamp: "Skills stay current",
    stampTone: "green",
    palette: { sky1: "#E8E7FF", sky2: "#A9A4F2", accent: "#4A40B0", ink: "#1B1650" },
    chips: ["Short reviews", "Skill refresh", "Working-day sized"],
  },
  {
    id: "atlas",
    species: "Atlas elk",
    gwg: "Pyxis Atlas",
    groupId: "learn",
    useCase: "Cited answers",
    atWork: "Answers from one approved standard and aggregate work evidence, citing every source it uses.",
    line: "Ask a policy question and I answer only from approved sources, with the citation.",
    windowTitle: "Source-cited answer",
    windowMeta: "Returns policy · §3.1",
    rows: [
      { label: "Approved source", meta: "Policy v6 · cited", state: "done" },
      { label: "Work evidence", meta: "Aggregate only", state: "done" },
      { label: "Answer", meta: "Read-only · no writes", state: "done" },
    ],
    footer: "Every answer shows its source",
    stamp: "Cited",
    stampTone: "green",
    palette: { sky1: "#E8F3E3", sky2: "#A6CD96", accent: "#346B3A", ink: "#17331A" },
    chips: ["Approved sources", "Cited answers", "Read-only"],
  },
  {
    id: "signal",
    species: "Signal hare",
    gwg: "Pyxis Signal · Pathfinder",
    groupId: "work",
    useCase: "Priorities",
    atWork: "Finds repeated tasks, recurring errors and stalled steps, then points to the highest-value training priorities.",
    line: "I watch the work evidence and show where a small learning fix changes the most.",
    windowTitle: "Priority view",
    windowMeta: "This month · 4 signals",
    rows: [
      { label: "Repeated rework", meta: "Quality check · 18 cases", state: "warn" },
      { label: "Stalled handoff", meta: "Operations to Finance", state: "warn" },
      { label: "Priority", meta: "Proposed training focus", state: "active" },
    ],
    footer: "Read-only; people choose the response",
    stamp: "Read-only",
    stampTone: "gold",
    palette: { sky1: "#F3F8D8", sky2: "#C6DA76", accent: "#5A6B14", ink: "#2A3207" },
    chips: ["Work signals", "Skills gaps", "Training priorities"],
  },
  {
    id: "weaver",
    species: "Weaver otter",
    gwg: "Workforce Map · team room",
    groupId: "work",
    useCase: "Team map",
    atWork: "Shows people, agents, work items and handoffs on one read-only map, and names what data is missing.",
    line: "I draw both charts in one place: who carries the work, what agents run, and where a handoff waits.",
    windowTitle: "Workforce Map",
    windowMeta: "Quality team · This week",
    rows: [
      { label: "People and workload", meta: "3 owners · 2 items due", state: "done" },
      { label: "Agent runs", meta: "Draft ready · named approver", state: "done" },
      { label: "Handoff", meta: "Waiting on receipt", state: "active" },
    ],
    footer: "No record, no invented link",
    stamp: "Map view",
    stampTone: "gold",
    palette: { sky1: "#E3F3F6", sky2: "#8FCAD4", accent: "#1C6470", ink: "#0A3038" },
    chips: ["People and agents", "Work items", "Handoffs"],
  },
  {
    id: "sentinel",
    species: "Sentinel meerkat",
    gwg: "Pyxis Sentinel",
    groupId: "work",
    useCase: "Security watch",
    atWork: "Keeps every worker on task and information protected, checks an incident against its alert rule and four-part guide, then drafts a response plan for a person to approve.",
    line: "I keep workers on task and information protected. When an alert fires, I check the rule and draft the plan; people stay in control.",
    windowTitle: "Security watch",
    windowMeta: "On-task check · This week",
    rows: [
      { label: "On-task check", meta: "Inside the task · inside your rules", state: "done" },
      { label: "Information access", meta: "Role-based · approved sources only", state: "done" },
      { label: "Incident plan", meta: "Alert rule and four-part guide · waits for a named approver", state: "active" },
    ],
    footer: "No system changes; people approve the plan",
    stamp: "Security watch",
    stampTone: "gold",
    palette: { sky1: "#F9EEDB", sky2: "#E0BE8B", accent: "#8A5A1E", ink: "#3E2708" },
    chips: ["Stays on task", "Protects information", "No system change"],
  },
  {
    id: "meter",
    species: "Meter mole",
    gwg: "Pyxis Meter",
    groupId: "work",
    useCase: "Ops readout",
    atWork: "Reads structured operations signals and returns the same sound verdict every time, naming any missing source.",
    line: "I check the operations signals and give one clear verdict, and I never count a missing source as zero.",
    windowTitle: "Operations readout",
    windowMeta: "Billing feed · This hour",
    rows: [
      { label: "Source check", meta: "Billing feed · available", state: "done" },
      { label: "Missing source", meta: "Usage file · reported unavailable", state: "warn" },
      { label: "Alert candidate", meta: "Oldest age 31h · held for review", state: "warn" },
    ],
    footer: "Read-only; no alert is sent",
    stamp: "Verdict",
    stampTone: "green",
    palette: { sky1: "#EEF1F8", sky2: "#B5C1E0", accent: "#43578F", ink: "#1A274A" },
    chips: ["Structured signals", "Missing sources named", "Alert candidates"],
  },
  {
    id: "verifier",
    species: "Verifier tortoise",
    gwg: "Pyxis Verifier",
    groupId: "trust",
    useCase: "Signed proof",
    atWork: "Assembles the reviewer evidence packet and holds the record until two different people approve it.",
    line: "I gather the evidence for the reviewer and hold the record until two people approve it.",
    windowTitle: "Evidence packet",
    windowMeta: "Verification ID · WWG-7K2M",
    rows: [
      { label: "Evidence packet", meta: "Standard, work and criteria linked", state: "done" },
      { label: "First approver", meta: "M. Okafor · signed", state: "done" },
      { label: "Second approver", meta: "Different person required", state: "active" },
    ],
    footer: "No agent can sign",
    stamp: "Two-person gate",
    stampTone: "gold",
    palette: { sky1: "#F1E7FB", sky2: "#C29FE7", accent: "#5C2C92", ink: "#291243" },
    chips: ["Evidence packet", "Scorecards", "Verification ID"],
  },
  {
    id: "steward",
    species: "Steward lion",
    gwg: "Pyxis Steward · Warden · governance",
    groupId: "trust",
    useCase: "Dated record",
    atWork: "Keeps roles, approvals, data requests and the dated record in order, and names every person who decided.",
    line: "I keep the rules and the record straight: who may see what, who approved it, and when.",
    windowTitle: "Control record",
    windowMeta: "Company record · This quarter",
    rows: [
      { label: "Vendor review", meta: "Evidence checklist · named gaps", state: "done" },
      { label: "Approvals", meta: "Named requester · named approver", state: "done" },
      { label: "Data request", meta: "Export prepared · restricted fields withheld", state: "active" },
    ],
    footer: "A named person approves; corrections are new entries",
    stamp: "Recorded",
    stampTone: "green",
    palette: { sky1: "#F5F0E0", sky2: "#D3C5A3", accent: "#665120", ink: "#2A220C" },
    chips: ["Roles and access", "Vendor reviews", "Dated record"],
  },
  {
    id: "companion",
    species: "Companion capybara",
    gwg: "Pyxis Companion · Flow Library",
    groupId: "build",
    useCase: "Build Studio",
    atWork: "Drafts a builder plan from approved blocks, ready agents, workflows and presets that a person approves and releases.",
    line: "Pick a foundation and I lay out the pieces; your team builds it and approves the release.",
    windowTitle: "Build plan",
    windowMeta: "Service desk flow · Draft",
    rows: [
      { label: "Foundation", meta: "Pyxis Dispatch flow", state: "done" },
      { label: "Blocks", meta: "3 approved blocks added", state: "done" },
      { label: "Release", meta: "Expert review required", state: "active" },
    ],
    footer: "Your team builds; the record stays",
    stamp: "Draft build",
    stampTone: "gold",
    palette: { sky1: "#F7F1DD", sky2: "#D9C48E", accent: "#75601E", ink: "#372C08" },
    chips: ["Ready flows", "Agents and bots", "Approved blocks"],
  },
  {
    id: "bridge",
    species: "Bridge seal",
    gwg: "Pyxis connections and records",
    groupId: "build",
    useCase: "Stay in step",
    atWork: "Connects identity, work systems and records, so approved tasks move in and signed records move out.",
    line: "I link the systems you already run, so approved work comes in and signed records go back out.",
    windowTitle: "Connection",
    windowMeta: "Identity · Work · Records",
    rows: [
      { label: "Directory", meta: "Joiner and mover updates", state: "done" },
      { label: "Work tasks", meta: "Approved tasks move in", state: "done" },
      { label: "Signed record", meta: "Exported with verification ID", state: "active" },
    ],
    footer: "Your systems stay where they are",
    stamp: "Connected",
    stampTone: "green",
    palette: { sky1: "#E5EEF5", sky2: "#9BB9CF", accent: "#2E5575", ink: "#122738" },
    chips: ["Directory and sign-in", "Tasks in", "Records out"],
  },
];

/** The fourteen suite specialists in tab and keyboard order, grouped learn → work → trust → build. */
export const SUITE_CREW_AT_WORK: readonly SuiteCrewAtWork[] = SUITE_GROUPS.flatMap(
  (group) =>
    group.workerIds.map((id) => {
      const seed = SUITE_SEEDS.find((entry) => entry.id === id);
      if (!seed) throw new Error(`No Pyxis suite specialist data exists for ${id}.`);
      const meta = SUITE_CREW[id];
      return {
        ...seed,
        name: meta.name,
        role: meta.role,
        prop: meta.prop,
        groupLabel: group.label,
      };
    }),
);

export type SuiteCatalogEntry = {
  /** Exact Pyxis agent name from docs/GWG-AGENT-CATALOG.md. */
  agent: string;
  /** Exact companion bot name, or null for the four agents that have no bot. */
  bot: string | null;
  /** Short, unique description of the workflow the agent runs. */
  workflow: string;
  /** The named Wild Worker that humanizes this agent on the landing. */
  specialist: WildworkerName;
};

/**
 * Every one of the 16 catalog agents, 12 companion bots and 16 workflows,
 * mapped to a named Wild Worker. Forge carries both Pyxis Forge and Pyxis Craft
 * (the two learning creation agents); Steward carries Pyxis Steward and Pyxis
 * Warden (intake and vendor assurance); the realm workers Dispatch, Relay and
 * Ledger keep the three agent names they already share. No backend id, agent
 * or workflow name is changed here.
 */
export const SUITE_CATALOG_COVERAGE: readonly SuiteCatalogEntry[] = [
  { agent: "Pyxis Forge", bot: "Pyxis Forge Assistant", workflow: "Curriculum draft", specialist: "forge" },
  { agent: "Pyxis Craft", bot: "Pyxis Craft Assistant", workflow: "Practice activity draft", specialist: "forge" },
  { agent: "Pyxis Coach", bot: "Pyxis Coach Assistant", workflow: "Hint turn", specialist: "sage" },
  { agent: "Pyxis Compass", bot: null, workflow: "Role plan", specialist: "compass" },
  { agent: "Pyxis Atlas", bot: "Pyxis Atlas Assistant", workflow: "Approved-source answer", specialist: "atlas" },
  { agent: "Pyxis Dispatch", bot: "Pyxis Dispatch Assistant", workflow: "Service desk triage plan", specialist: "doer" },
  { agent: "Pyxis Sentinel", bot: "Pyxis Sentinel Assistant", workflow: "Incident response plan", specialist: "sentinel" },
  { agent: "Pyxis Relay", bot: "Pyxis Relay Assistant", workflow: "Access request plan", specialist: "handy" },
  { agent: "Pyxis Steward", bot: "Pyxis Steward Assistant", workflow: "Document intake plan", specialist: "steward" },
  { agent: "Pyxis Meter", bot: "Pyxis Meter Assistant", workflow: "Operations readout verdict", specialist: "meter" },
  { agent: "Pyxis Warden", bot: "Pyxis Warden Assistant", workflow: "Vendor review plan", specialist: "steward" },
  { agent: "Pyxis Verifier", bot: "Pyxis Verifier Assistant", workflow: "Reviewer packet with two approvers", specialist: "verifier" },
  { agent: "Pyxis Ledger", bot: null, workflow: "Evidence summary with one approver", specialist: "tally" },
  { agent: "Pyxis Pathfinder", bot: null, workflow: "Skills gap view", specialist: "signal" },
  { agent: "Pyxis Signal", bot: null, workflow: "Training priorities view", specialist: "signal" },
  { agent: "Pyxis Companion", bot: "Pyxis Companion Assistant", workflow: "Builder plan", specialist: "companion" },
];
