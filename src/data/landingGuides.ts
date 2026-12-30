/**
 * Landing guides — the named Wildworkers who walk a visitor through the
 * build band, the compliance band and the closing sections.
 *
 * Only ids and short first-person lines live here. Names, roles, palettes and
 * character art come from the shared Wildworker data so the landing cannot
 * drift from the product. Text stays inside the visible landing word gate.
 */
import {
  PROOF_CREW,
  SUITE_CREW,
  type WildworkerName,
} from "../components/gwg/proofCrew";
import { CREW_AT_WORK } from "./gwgWorkforceCharacters";
import { SUITE_CREW_AT_WORK } from "./wildworkSuite";
import type { RealmPalette } from "./workerWorlds";

export type BuildGuide = {
  n: string;
  worker: WildworkerName;
  /** Step title from buildStudio.steps. */
  step: string;
  line: string;
};

export type GuideLine = {
  worker: WildworkerName;
  line: string;
};

/** Four build steps, each led by a suite specialist who carries that work. */
export const BUILD_GUIDES: readonly BuildGuide[] = [
  {
    n: "01",
    worker: "companion",
    step: "Pick a foundation",
    line: "Pick a ready flow. Your team builds it.",
  },
  {
    n: "02",
    worker: "forge",
    step: "Add sources and tools",
    line: "Add your standard, curriculum and LMS. Your expert shapes it.",
  },
  {
    n: "03",
    worker: "steward",
    step: "Experts approve",
    line: "A named expert approves each change.",
  },
  {
    n: "04",
    worker: "bridge",
    step: "Release and record",
    line: "Release inside your rules. I keep the record.",
  },
];

/** Two compliance guides: controls and governance first, signed proof second. */
export const COMPLIANCE_GUIDES: readonly GuideLine[] = [
  {
    worker: "steward",
    line: "I keep roles, approvals and the dated record in order.",
  },
  {
    worker: "verifier",
    line: "I hold the record until a named reviewer signs.",
  },
];

/** Worker who welcomes a visitor to the demo form. */
export const DEMO_GUIDE: GuideLine = {
  worker: "dub",
  line: "Bring one role. I'll show the path to signed proof.",
};

/** Worker who invites a visitor into the guest preview. */
export const GUEST_GUIDE: GuideLine = {
  worker: "forge",
  line: "Step into a sample classroom. No account needed.",
};

/** Three faces in the hero brief on white, one per layer of the work. */
export const HERO_CREW: readonly WildworkerName[] = ["dub", "forge", "steward"];

/** Short role word under each hero face; names come from `wildworkerMeta`. */
export const HERO_CREW_LABELS: Readonly<Partial<Record<WildworkerName, string>>> = {
  dub: "Learning",
  forge: "Curriculum",
  steward: "Controls",
};

/** Small security section: Sentinel guards every task and company information. */
export const SECURITY_WATCH = {
  worker: "sentinel" as WildworkerName,
  eyebrow: "Security watch",
  title: "On task.",
  titleAccent: "Information protected.",
  line: "Sentinel keeps every worker on task and your information protected.",
  chips: ["Stays on task", "Protects information", "Named sign-off"],
  tag: "Security watcher",
} as const;

/** One worker face per pillar: learning, Wildwork, compliance. */
export const PILLAR_WORKERS: Readonly<Record<"wfd" | "wild" | "compliance", WildworkerName>> = {
  wfd: "gauge",
  wild: "weaver",
  compliance: "steward",
};

/** A small row of Wildworker faces for the footer brand lockup. */
export const FOOTER_CREW: readonly WildworkerName[] = [
  "dub",
  "gapz",
  "forge",
  "companion",
  "weaver",
  "verifier",
  "steward",
  "bridge",
];

/** Palette for any of the 24 Wildworkers, realm or suite. */
export function wildworkerPalette(id: WildworkerName): RealmPalette {
  const realm = CREW_AT_WORK.find((entry) => entry.id === id);
  if (realm) return realm.palette;
  const suite = SUITE_CREW_AT_WORK.find((entry) => entry.id === id);
  if (suite) return suite.palette;
  throw new Error(`No Wildworker palette exists for ${id}.`);
}

/** Name and role for any of the 24 Wildworkers, realm or suite. */
export function wildworkerMeta(id: WildworkerName): { name: string; role: string } {
  const realm = (PROOF_CREW as Record<string, { name: string; role: string }>)[id];
  if (realm) return realm;
  const suite = (SUITE_CREW as Record<string, { name: string; role: string }>)[id];
  if (suite) return suite;
  throw new Error(`No Wildworker metadata exists for ${id}.`);
}
