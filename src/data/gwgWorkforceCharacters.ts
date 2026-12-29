/**
 * Landing content for the Proof Crew and "One workforce, two charts" sections.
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
    role: "Company mascot and guide",
    atWork: "Welcomes the visitor, points to the next step and keeps the learning-first tone.",
  },
  doer: {
    role: "Human workforce character",
    atWork: "Shows each person's role, workload and current work items on the Workforce Map.",
  },
  coach: {
    role: "Practice and hints",
    atWork: "Steps in at the hard step with one short hint. It never gives the answer.",
  },
  gapz: {
    role: "Skill gaps and learning paths",
    atWork: "Names the gap, links the learning path and shrinks as the learner masters it.",
  },
  stan: {
    role: "Standards and approved procedures",
    atWork: "Holds the written standard, matches the role target and notes each approved change.",
  },
  proofer: {
    role: "Credentials, evidence and scorecards",
    atWork: "Collects the evidence, checks it twice and attaches the dated record.",
  },
  sig: {
    role: "Named reviewer signature",
    atWork: "Requests approval, waits for a named person and records the sign-off. Agents never sign.",
  },
  handy: {
    role: "Work items and handoffs",
    atWork: "Carries work items between people and agents and confirms each handoff.",
  },
  tally: {
    role: "Coordination scorecard",
    atWork: "Counts wait time, rework and handoffs, and reports missing data as missing.",
  },
  scout: {
    role: "Onboarding buddy and daily brief",
    atWork: "Finds the next step, builds the daily brief and checks in on progress.",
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
    body: "Your LMS, HR system and work tools stay in place. GWG sits beside them with 16 agents, 16 workflows and 12 companion bots, ready on day one. They look up approved sources, draft and carry bounded steps. They never sign or approve.",
  },
  {
    n: "02",
    title: "Put a worker where the work happens.",
    body: "Each Proof Crew worker has one fixed foundation with its own workflow and learning parts. Coach gives a hint at the hard step. Gapz links the gap to the path. Scout builds the daily brief. Handy carries the handoff.",
  },
  {
    n: "03",
    title: "Fit the person. Keep the standard.",
    body: "Every person starts from the same fixed start. What they practice next follows their role, the standard and the evidence they produce. Private practice stays private, and one signed record tracks progress.",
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
    body: "Pick one of the ten realms and its foundation character, then give your worker a name and a look. Want a worker with a brand-new job? Anyone can propose one, and your admin reviews it.",
    cta: "Open My Workers",
    href: "/my-workers",
    internal: true,
  },
  {
    id: "team",
    label: "GWG for your team",
    title: "One workforce, two charts",
    body: "See every person, every agent run and the handoffs between them on a read-only map, built only from records that already exist.",
    cta: "Open the Workforce Map",
    href: "/workforce-map",
    internal: true,
  },
  {
    id: "company",
    label: "GWG for your organization",
    title: "A foundation to build on",
    body: "Add your own agents, bots and tools on the same platform, or host GWG in your own network. The fixed start and the named signature stay.",
    cta: "See how to build on GWG",
    href: "#build",
    internal: false,
  },
];

/** Illustrative people chart rows. Invented records, matching landing data names. */
export const PEOPLE_ROWS: readonly {
  name: string;
  role: string;
  state: string;
  note: string;
  tone: "done" | "active" | "review";
}[] = [
  {
    name: "A. Mensah",
    role: "Quality reviewer · Team A",
    state: "Signed · 96",
    note: "Fixed start 42",
    tone: "done",
  },
  {
    name: "R. Keller",
    role: "Operations analyst · Team B",
    state: "In practice",
    note: "Approval drill · 8 min",
    tone: "active",
  },
  {
    name: "L. Santos",
    role: "Team lead · Team C",
    state: "In review",
    note: "Review and sign",
    tone: "review",
  },
];

/** Illustrative agents chart rows, drawn with Proof Crew worker characters. */
export const AGENT_ROWS: readonly {
  id: ProofCrewName;
  label: string;
  state: string;
  meta: string;
}[] = [
  {
    id: "scout",
    label: "Onboarding worker",
    state: "Daily brief ready",
    meta: "Bounded run · step 1 of 2",
  },
  {
    id: "coach",
    label: "Practice worker",
    state: "Hint given at the hard step",
    meta: "No answer shown",
  },
  {
    id: "handy",
    label: "Handoff worker",
    state: "Work item moved to a named reviewer",
    meta: "Approval waits for a person",
  },
];

/** Illustrative coordination scorecard. Missing data stays missing. */
export const SCORECARD_ROWS: readonly {
  label: string;
  value: string;
  note: string;
  missing: boolean;
}[] = [
  {
    label: "Wait time",
    value: "Missing",
    note: "No record pairs a request with a pickup.",
    missing: true,
  },
  {
    label: "Rework",
    value: "33%",
    note: "1 of 3 recorded work items.",
    missing: false,
  },
  {
    label: "Handoffs",
    value: "Missing",
    note: "No handoff record exists.",
    missing: true,
  },
  {
    label: "Cost per outcome",
    value: "Missing",
    note: "No budget rows exist. Tally does not estimate.",
    missing: true,
  },
];

/** The rules under the map, each spoken by the worker that keeps it. */
export const CHART_RULES: readonly { id: ProofCrewName; text: string }[] = [
  { id: "sig", text: "People approve. Agents never sign." },
  { id: "proofer", text: "Every number comes from a stored record." },
  { id: "scout", text: "Finds the next step and builds the daily brief." },
];

/** The second-workforce story and the new tagline, in plain language. */
export const SECOND_WORKFORCE: {
  eyebrow: string;
  title: string;
  lead: string;
  chaseKicker: string;
  chase: string;
  handBack: string;
  cards: readonly { id: string; crew: ProofCrewName; title: string; body: string }[];
  costKicker: string;
  cost: string;
  both: string;
  nowKicker: string;
  now: string;
} = {
  eyebrow: "Build a second workforce",
  title: "The competitive advantage now is how well your people and agents work together.",
  lead: "The real opportunity is not cloning your staff or replacing them. It is building a second workforce. It learns how you learn, how you communicate, how you work, who you work with and how you make decisions.",
  chaseKicker: "The next layer we are building",
  chase: "Today, a person chases the status, the file and the meeting. The next layer we are building takes on that chase. Your worker asks a co-worker's worker for the answer. The two exchange what they know, and the work moves forward.",
  handBack: "The critical decision comes back to a person.",
  cards: [
    {
      id: "learn",
      crew: "coach",
      title: "It learns how you work",
      body: "The second workforce starts by learning how you learn, how you talk, how you decide and who you work with. The way your team already works becomes the start, not a new process to learn.",
    },
    {
      id: "move",
      crew: "handy",
      title: "Work moves without a chase",
      body: "Workers will find the right person's worker, gather the file and the answer, and move the task forward. No one will have to hunt for the status or book the room by hand.",
    },
    {
      id: "decide",
      crew: "sig",
      title: "Decisions come back to people",
      body: "Workers look up, draft and carry. People decide, approve and sign. The critical call always returns to a named person.",
    },
  ],
  costKicker: "The cost we take on",
  cost: "The cost of human coordination and workforce development.",
  both: "GWG makes each person more productive and makes the whole company more productive — human workforce and AI workforce together.",
  nowKicker: "What is here now",
  now: "The Workforce Map shows the people, agent runs and handoffs already on record. Worker-to-worker handoffs are the next layer on the same foundation: one standard, one record and a named person for every sign-off.",
};
