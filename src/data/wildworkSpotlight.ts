/**
 * Featured Wildwork workers for the landing spotlight.
 *
 * The landing leads with workforce development. Five clickable workers are
 * grouped into three dimensions: workforce development (Tutor and Harbor),
 * department workflow (Dispatch) and compliance (Clause and Ledger). Every
 * worker also works across onboarding, training, workflow and compliance.
 * Names, realms, roles and fixed jobs come from the shared worker data so the
 * landing stays in step with the product.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";
import type { SpotlightWorkerId } from "../components/gwg/WildworkAtWorkScene";
import { CREW_AT_WORK } from "./gwgWorkforceCharacters";
import type { RealmPalette } from "./workerWorlds";

export type SpotlightRow = {
  label: string;
  meta: string;
  state: "done" | "active" | "warn";
};

export type SpotlightDimensionId = "workforce" | "workflow" | "compliance";

export type WildworkSpotlightItem = {
  id: SpotlightWorkerId;
  dimensionId: SpotlightDimensionId;
  dimensionLabel: string;
  /** Short use case shown on the scene tag, for example "Onboarding". */
  useCase: string;
  name: string;
  department: string;
  realm: string;
  species: string;
  atWork: string;
  palette: RealmPalette;
  /** First-person line spoken by the worker. */
  line: string;
  windowTitle: string;
  windowMeta: string;
  rows: SpotlightRow[];
  footer: string;
  stamp: string;
  stampTone: "gold" | "green" | "warn";
};

type FeaturedSeed = Pick<
  WildworkSpotlightItem,
  | "id"
  | "dimensionId"
  | "useCase"
  | "atWork"
  | "line"
  | "windowTitle"
  | "windowMeta"
  | "rows"
  | "footer"
  | "stamp"
  | "stampTone"
>;

/**
 * Order matters: the spotlight tabs, keyboard order and arrow keys follow this
 * list, so the two workforce development workers come first, then workflow,
 * then the two compliance workers.
 */
const FEATURED: ReadonlyArray<FeaturedSeed> = [
  {
    id: "dub",
    dimensionId: "workforce",
    useCase: "Training",
    atWork: "Builds lessons, practice paths and curriculum from your standards.",
    line: "I turn your written standard into a lesson path each person can follow.",
    windowTitle: "Learning path",
    windowMeta: "Quality check standard",
    rows: [
      { label: "Briefing video", meta: "3 min · source linked", state: "done" },
      { label: "Applied drill", meta: "6 min · decision practice", state: "done" },
      { label: "Named review", meta: "M. Okafor · ready to sign", state: "active" },
    ],
    footer: "Every step keeps its source",
    stamp: "Standard v4.2",
    stampTone: "gold",
  },
  {
    id: "gapz",
    dimensionId: "workforce",
    useCase: "Onboarding",
    atWork: "Guides onboarding and routes people requests with the policy source.",
    line: "I turn day one into a clear path: welcome, policy basics and the first training step.",
    windowTitle: "Onboarding path",
    windowMeta: "New starter · Day 1",
    rows: [
      { label: "Welcome and role tour", meta: "10 min · team guide", state: "done" },
      { label: "Policy basics", meta: "Source linked · versioned", state: "done" },
      { label: "First training step", meta: "Assigned by role", state: "active" },
    ],
    footer: "Every answer cites its policy",
    stamp: "Day 1 ready",
    stampTone: "gold",
  },
  {
    id: "doer",
    dimensionId: "workflow",
    useCase: "Communication and tasks",
    atWork: "Routes work orders, schedules and handoffs to the next owner.",
    line: "I move a task to the next department, confirm the handoff and keep the record.",
    windowTitle: "Department handoff",
    windowMeta: "WO-2041",
    rows: [
      { label: "Harbor team", meta: "Work order packed · 08:15", state: "done" },
      { label: "Customer care", meta: "Briefed on the handoff", state: "done" },
      { label: "Next owner", meta: "Confirming receipt", state: "active" },
    ],
    footer: "Next owner confirmed and named",
    stamp: "On time",
    stampTone: "green",
  },
  {
    id: "stan",
    dimensionId: "compliance",
    useCase: "Policy and evidence",
    atWork: "Summarizes contracts, checks policy and prepares approvals.",
    line: "I check the policy, flag the risk and prepare the clause for a named reviewer.",
    windowTitle: "Policy review",
    windowMeta: "MSA · §4.2",
    rows: [
      { label: "Policy check", meta: "Matched the playbook", state: "done" },
      { label: "Risk note", meta: "Liability cap changed", state: "warn" },
      { label: "Named reviewer", meta: "Ready for sign-off", state: "active" },
    ],
    footer: "Automation cannot sign",
    stamp: "For review",
    stampTone: "warn",
  },
  {
    id: "tally",
    dimensionId: "compliance",
    useCase: "Evidence pack",
    atWork: "Keeps the evidence pack complete: linked controls, named sign-offs and a record ready for review.",
    line: "I keep the evidence pack complete: every control checked, linked and ready for a reviewer.",
    windowTitle: "Evidence pack",
    windowMeta: "Q3 · 14 of 14",
    rows: [
      { label: "Policy and version", meta: "Linked to the record", state: "done" },
      { label: "Training sign-offs", meta: "Named reviewer signed", state: "done" },
      { label: "Reviewer export", meta: "Ready for review", state: "active" },
    ],
    footer: "Every control ties to a record",
    stamp: "Verified",
    stampTone: "green",
  },
];

export type WildworkDimension = {
  id: SpotlightDimensionId;
  label: string;
  summary: string;
  workerIds: SpotlightWorkerId[];
};

export const WILDWORK_DIMENSIONS: readonly WildworkDimension[] = [
  {
    id: "workforce",
    label: "Workforce development",
    summary: "Onboarding · Training · Continuous learning",
    workerIds: ["dub", "gapz"],
  },
  {
    id: "workflow",
    label: "Department workflow",
    summary: "Communication · Handoffs · Task completion",
    workerIds: ["doer"],
  },
  {
    id: "compliance",
    label: "Compliance",
    summary: "Policy · Evidence · Signed records",
    workerIds: ["stan", "tally"],
  },
];

function dimensionFor(id: SpotlightDimensionId): WildworkDimension {
  const dimension = WILDWORK_DIMENSIONS.find((entry) => entry.id === id);
  if (!dimension) throw new Error(`No Wildwork dimension exists for ${id}.`);
  return dimension;
}

export const WILDWORK_SPOTLIGHT: readonly WildworkSpotlightItem[] = FEATURED.map(
  (item) => {
    const crew = CREW_AT_WORK.find((entry) => entry.id === item.id);
    if (!crew) throw new Error(`No Wildwork realm exists for worker ${item.id}.`);
    return {
      ...item,
      dimensionLabel: dimensionFor(item.dimensionId).label,
      name: crew.name,
      department: crew.department,
      realm: crew.realm,
      species: crew.species,
      palette: crew.palette,
    };
  },
);

/** A few more Wildworkers, listed by name only to keep the landing short. */
export const OTHER_WILDWORKERS: ReadonlyArray<{
  id: ProofCrewName;
  name: string;
  department: string;
}> = (["coach", "proofer", "sig", "handy", "scout"] as const).map((id) => {
  const crew = CREW_AT_WORK.find((entry) => entry.id === id);
  if (!crew) throw new Error(`No Wildwork realm exists for worker ${id}.`);
  return { id, name: crew.name, department: crew.department };
});
