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
  gift: string;
  palette: RealmPalette;
};

/** Short landing copy per character, keyed to the character's fixed foundation. */
const CREW_WORK_COPY: Readonly<Record<ProofCrewName, { role: string; atWork: string }>> = {
  dub: {
    role: "Guide and mascot",
    atWork: "Welcomes visitors and points to the next step.",
  },
  doer: {
    role: "Human workforce",
    atWork: "Shows each person's role and current work on the map.",
  },
  coach: {
    role: "Practice and hints",
    atWork: "Gives one short hint at the hard step, never the answer.",
  },
  gapz: {
    role: "Skill gaps",
    atWork: "Names the gap, links the learning path and shrinks as it closes.",
  },
  stan: {
    role: "Standards",
    atWork: "Holds the written standard and notes each approved change.",
  },
  proofer: {
    role: "Evidence and records",
    atWork: "Collects the evidence, checks it twice and attaches a dated record.",
  },
  sig: {
    role: "Named signature",
    atWork: "Records a named person's sign-off. Agents never sign.",
  },
  handy: {
    role: "Work handoffs",
    atWork: "Carries work items between people and agents, and confirms each handoff.",
  },
  tally: {
    role: "Scorecard",
    atWork: "Counts wait time, rework and handoffs; missing data stays missing.",
  },
  scout: {
    role: "Daily brief",
    atWork: "Finds the next step, builds the daily brief and checks progress.",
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
    gift: realm.gift,
    palette: realm.palette,
  };
});

/** How the crew ties the learning platform, agents, bots and workers together. */
export const CREW_FLOW: readonly { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Keep your systems. Add the crew.",
    body: "Your LMS, HR and work tools stay. GWG adds 16 agents and 12 companion bots.",
  },
  {
    n: "02",
    title: "Put a worker where work happens.",
    body: "Coach hints at the hard step. Gapz links the gap to the path. Scout builds the daily brief.",
  },
  {
    n: "03",
    title: "Fit the person. Keep the standard.",
    body: "Practice fits each role. Private practice stays private. One signed record tracks progress.",
  },
];

/** "For you / your team / your organization", in GWG terms. */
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
    label: "GWG for you",
    title: "Make a worker your own",
    body: "Pick a foundation, name your worker and choose its look.",
    cta: "Open My Workers",
    href: "/my-workers",
    internal: true,
  },
  {
    id: "team",
    label: "GWG for your team",
    title: "One workforce map",
    body: "See people, agents and handoffs from records that already exist.",
    cta: "Open the Workforce Map",
    href: "/workforce-map",
    internal: true,
  },
  {
    id: "company",
    label: "GWG for your organization",
    title: "Build on the foundation",
    body: "Add your tools or host GWG on your own network.",
    cta: "See how to build",
    href: "#build",
    internal: false,
  },
];
