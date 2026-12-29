/**
 * Landing content for the World of Workers section.
 *
 * Character names come from proofCrew.tsx and foundation labels from the fixed
 * worker personalization policy, so the landing cannot drift from the product.
 * Only the short landing copy for each character lives here.
 */
import { PROOF_CREW, type ProofCrewName } from "../components/gwg/proofCrew";
import { WORKER_FOUNDATIONS } from "../convex/workerPersonalizationPolicy";
import { realmFor, type RealmPalette } from "./workerWorlds";

export type CrewAtWork = {
  id: ProofCrewName;
  name: string;
  role: string;
  foundation: string;
  atWork: string;
  dimension: string;
  realm: string;
  realmSlug: string;
  setting: string;
  species: string;
  palette: RealmPalette;
};

/** Short landing copy per character, keyed to the character's fixed foundation. */
const CREW_WORK_COPY: Readonly<Record<ProofCrewName, { role: string; atWork: string }>> = {
  dub: {
    role: "Guide",
    atWork: "Orients every visitor and points to the next step.",
  },
  doer: {
    role: "Human workforce",
    atWork: "Places each person's role and current work on one map.",
  },
  coach: {
    role: "Practice coach",
    atWork: "Gives one precise hint at the hard step — never the answer.",
  },
  gapz: {
    role: "Skill gaps",
    atWork: "Names the gap, opens the learning path and tracks it to mastery.",
  },
  stan: {
    role: "Standards",
    atWork: "Keeps the written standard and records every approved change.",
  },
  proofer: {
    role: "Evidence",
    atWork: "Verifies the evidence and attaches a dated record.",
  },
  sig: {
    role: "Named sign-off",
    atWork: "Records a named reviewer's signature. Agents never sign.",
  },
  handy: {
    role: "Handoffs",
    atWork: "Moves work between people and agents, confirming each handoff.",
  },
  tally: {
    role: "Coordination",
    atWork: "Counts wait time, rework and handoffs; missing data stays missing.",
  },
  scout: {
    role: "Daily brief",
    atWork: "Finds the next step and prepares the daily brief.",
  },
};

/** The ten Proof Crew characters, each tied to its fixed GWG foundation. */
export const CREW_AT_WORK: readonly CrewAtWork[] = WORKER_FOUNDATIONS.map((foundation) => {
  const id = foundation.defaultCharacter;
  const realm = realmFor(id);
  return {
    id,
    name: PROOF_CREW[id].name,
    role: CREW_WORK_COPY[id].role,
    foundation: foundation.label,
    atWork: CREW_WORK_COPY[id].atWork,
    dimension: realm.dimension,
    realm: realm.realm,
    realmSlug: realm.realmSlug,
    setting: realm.setting,
    species: realm.species,
    palette: realm.palette,
  };
});

/** How GWG personalizes the journey and puts a worker where work happens. */
export const CREW_FLOW: readonly { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Keep your systems. Personalize the journey.",
    body: "We start with what each employee already knows and how they learn. From there, we build the path to your standard inside the systems you already use.",
  },
  {
    n: "02",
    title: "Put a worker where the work happens.",
    body: "Every employee names a Wildwork worker from one of the ten GWG foundations. Workers coach at the hard step, close gaps and brief the day beside the work.",
  },
  {
    n: "03",
    title: "Keep the standard. Prove the record.",
    body: "The standard stays fixed and private practice stays private. Evidence is collected as work happens, and a named expert signs the record.",
  },
];

/** The three audience cards: employee, team and enterprise. */
export const CREW_FOR: readonly {
  id: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  internal: boolean;
}[] = [
  {
    id: "you",
    label: "GWG for every employee",
    title: "Name your Wildwork worker",
    body: "Pick a foundation and make the worker unmistakably yours.",
    cta: "Open My Workers",
    href: "/my-workers",
    internal: true,
  },
  {
    id: "team",
    label: "GWG for teams",
    title: "One workforce map",
    body: "See people, agents and handoffs together in one read-only view.",
    cta: "Open the Workforce Map",
    href: "/workforce-map",
    internal: true,
  },
  {
    id: "company",
    label: "GWG for the enterprise",
    title: "Build on the foundation",
    body: "Compose approved tools, connect your stack or host GWG on your own network.",
    cta: "Explore build options",
    href: "#build",
    internal: false,
  },
];

/** Closing panel of the World of Workers section: the company can add a worker. */
export const CREW_ADD = {
  eyebrow: "Company ability",
  title: "Your company can add a new worker.",
  body: "The ten characters are the GWG foundation workers. On My Workers, each employee can change their worker's name, look and voice; its abilities stay the same. Need a worker with a brand-new job? Anyone can propose one. Your company admin reviews and approves it, and GWG decides what to build.",
  steps: ["Employee names the Wildwork worker", "Company admin reviews and approves", "GWG builds the new foundation"],
  primaryCta: "Open My Workers",
  secondaryCta: "Propose a new worker",
} as const;
