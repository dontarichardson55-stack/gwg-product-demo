/**
 * Landing content for the World of Workers section.
 *
 * Worker names come from proofCrew.tsx, departments and realm themes from
 * workerWorlds.ts, and the fixed job of each worker from the worker
 * personalization policy, so the landing cannot drift from the product.
 * Only the short landing copy for each worker and the three levels live here.
 */
import { PROOF_CREW, type ProofCrewName } from "../components/gwg/proofCrew";
import { WORKER_FOUNDATIONS } from "../convex/workerPersonalizationPolicy";
import { realmFor, type RealmPalette } from "./workerWorlds";

export type CrewAtWork = {
  id: ProofCrewName;
  name: string;
  role: string;
  department: string;
  foundation: string;
  atWork: string;
  dimension: string;
  realm: string;
  realmSlug: string;
  setting: string;
  species: string;
  palette: RealmPalette;
};

/** Short landing copy per realm worker, keyed to its fixed department job. */
const CREW_WORK_COPY: Readonly<Record<ProofCrewName, { atWork: string }>> = {
  dub: { atWork: "Builds lessons, practice paths and curriculum from your standards." },
  doer: { atWork: "Routes work orders, schedules and handoffs to the next owner." },
  coach: { atWork: "Preps the call, drafts the follow-up and keeps the CRM current." },
  gapz: { atWork: "Guides onboarding and routes people requests with the policy source." },
  stan: { atWork: "Summarizes contracts, checks policy and prepares approvals." },
  proofer: { atWork: "Triages access and support tickets, then confirms the fix." },
  sig: { atWork: "Compares vendor quotes and prepares purchases for approval." },
  handy: { atWork: "Tracks customer requests and keeps teams and customers updated." },
  tally: { atWork: "Tracks invoices, expenses and the month-end close." },
  scout: { atWork: "Drafts campaigns, plans content and checks brand standards." },
};

/** The ten realm workers, each tied to a department and its fixed Pyxis job. */
export const CREW_AT_WORK: readonly CrewAtWork[] = WORKER_FOUNDATIONS.map((foundation) => {
  const id = foundation.defaultCharacter;
  const realm = realmFor(id);
  return {
    id,
    name: PROOF_CREW[id].name,
    role: realm.department,
    department: realm.department,
    foundation: foundation.focus,
    atWork: CREW_WORK_COPY[id].atWork,
    dimension: realm.dimension,
    realm: realm.realm,
    realmSlug: realm.realmSlug,
    setting: realm.setting,
    species: realm.species,
    palette: realm.palette,
  };
});

/**
 * The three levels of Pyxis, in the order a company adopts them:
 * people and learning, tools and communication, then compliance.
 */
export const CREW_LEVELS: readonly { n: string; level: string; title: string; body: string }[] = [
  {
    n: "01",
    level: "Level 1",
    title: "Know your people. Build their path.",
    body: "We start with what each person knows and build their path from your standards. Add agents, bots, curriculum and your own LMS on the same foundation.",
  },
  {
    n: "02",
    level: "Level 2",
    title: "Work inside your tools. One thread for handoffs.",
    body: "Wild Workers sit in the email, calendar, CRM and workflows your teams already use. Every department shares one thread for handoffs.",
  },
  {
    n: "03",
    level: "Level 3",
    title: "Keep it compliant. Prove the record.",
    body: "Access follows roles and rules. Agents draft and never sign. Every action leaves a dated record.",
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
    label: "Pyxis for every employee",
    title: "Name your Wild Worker",
    body: "Choose a realm worker, then make its name, look and voice yours.",
    cta: "Open My Workers",
    href: "/my-workers",
    internal: true,
  },
  {
    id: "team",
    label: "Pyxis for teams",
    title: "One team room",
    body: "See people and agents share requests and handoffs.",
    cta: "Open the Workforce Map",
    href: "/workforce-map",
    internal: true,
  },
  {
    id: "company",
    label: "Pyxis for the enterprise",
    title: "Build on the foundation",
    body: "Build agents, bots and LMS inside your rules, or plug in another app.",
    cta: "Explore build options",
    href: "#build",
    internal: false,
  },
];

/** Closing panel of the World of Workers section: the company can add its own workers. */
export const CREW_ADD = {
  eyebrow: "Build your own",
  title: "Your company can add its own workers.",
  body: "The ten realm workers are the foundation. Employees change only name, look and voice; the job stays fixed. New role? Anyone proposes it, your admin approves it, then your team builds on it or plugs in a bot elsewhere.",
  steps: [
    "Employee proposes a role",
    "Admin approves it",
    "Team builds it or plugs in a bot",
  ],
  primaryCta: "Open My Workers",
  secondaryCta: "Propose a new worker",
} as const;
