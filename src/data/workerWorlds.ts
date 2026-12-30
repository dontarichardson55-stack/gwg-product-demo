/**
 * The World of Workers — "Wildwork".
 *
 * Ten company departments, ten realm workers. Each realm is a department with
 * a landscape, a worker and a real job that connects to the other departments.
 * The character art lives in proofCrew.tsx / WildworkRealmScene.tsx and the
 * fixed job each worker carries lives in workerPersonalizationPolicy.ts, so
 * names, jobs and realms stay in step.
 *
 * The galaxy's second wing — fourteen GWG suite specialists — lives in
 * wildworkSuite.ts. They carry the rest of the platform (learning engine,
 * work engine, proof, trust and build layer) and are not personalizable, so
 * the ten realm foundations and approved looks stay fixed.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";

export type RealmPalette = {
  /** Art stage gradient, top. */
  sky1: string;
  /** Art stage gradient, bottom. */
  sky2: string;
  /** Chip and button color; white text on it stays readable. */
  accent: string;
  /** Dark ink for text placed on light art. */
  ink: string;
};

export type WorkerRealm = {
  /** Ties the realm to its worker character id. */
  id: ProofCrewName;
  /** The company department this realm worker serves. */
  department: string;
  /** The default Wild Work Galaxy name of the realm worker. */
  workerName: string;
  dimension: string;
  realm: string;
  realmSlug: string;
  setting: string;
  species: string;
  gift: string;
  palette: RealmPalette;
};

export const WORKER_WORLD = {
  name: "Wildwork",
  eyebrow: "The World of Workers",
  lead: "Give every department a Wildwork worker that learns how your company works, communicates and decides—and who it works with.",
  note: "Ten departments, ten realm workers, plus fourteen suite specialists for the whole platform. Each employee names a realm worker and picks its look and voice.",
} as const;

export const WORKER_REALMS: readonly WorkerRealm[] = [
  {
    id: "dub",
    department: "Learning & Development",
    workerName: "Tutor",
    dimension: "Realm 01",
    realm: "Brightquill Grove",
    realmSlug: "brightquill-grove",
    setting: "A lantern-lit grove of lesson trees and study rings.",
    species: "Tutor owl",
    gift: "Turns a written standard into a path each person can follow.",
    palette: { sky1: "#FFF2C7", sky2: "#F5B94E", accent: "#8A5300", ink: "#3A2100" },
  },
  {
    id: "doer",
    department: "Operations",
    workerName: "Dispatch",
    dimension: "Realm 02",
    realm: "Dispatch Harbor",
    realmSlug: "dispatch-harbor",
    setting: "A working harbor where routes and handoffs leave on time.",
    species: "Harbor courier",
    gift: "Moves a work order to the next owner and confirms it arrived.",
    palette: { sky1: "#D9F0FF", sky2: "#62B8EE", accent: "#0E5F96", ink: "#062C47" },
  },
  {
    id: "coach",
    department: "Sales",
    workerName: "Pitch",
    dimension: "Realm 03",
    realm: "Pitch Grove",
    realmSlug: "pitch-grove",
    setting: "A bright clearing where account briefs and playbooks take shape.",
    species: "Playbook badger",
    gift: "Preps the call, drafts the follow-up and keeps the pipeline current.",
    palette: { sky1: "#DFF8C4", sky2: "#7ED873", accent: "#1C6E38", ink: "#0B3316" },
  },
  {
    id: "gapz",
    department: "People & HR",
    workerName: "Harbor",
    dimension: "Realm 04",
    realm: "Haven Cove",
    realmSlug: "haven-cove",
    setting: "A warm harbor for new starters, policy questions and people requests.",
    species: "Haven puff",
    gift: "Welcomes new people and routes every request to the right owner.",
    palette: { sky1: "#ECE2FF", sky2: "#B49BFF", accent: "#5630B8", ink: "#24124D" },
  },
  {
    id: "stan",
    department: "Legal & Compliance",
    workerName: "Clause",
    dimension: "Realm 05",
    realm: "Clause Peaks",
    realmSlug: "clause-peaks",
    setting: "Crystal peaks holding the contract, the policy and the named approval.",
    species: "Clause heron",
    gift: "Summarizes the clause and prepares it for a named reviewer.",
    palette: { sky1: "#DDF3F8", sky2: "#86CFE3", accent: "#0F5F7A", ink: "#08303F" },
  },
  {
    id: "proofer",
    department: "IT & Support",
    workerName: "Trace",
    dimension: "Realm 06",
    realm: "Trace Reef",
    realmSlug: "trace-reef",
    setting: "A bright reef of tickets, access paths and known fixes.",
    species: "Trace raccoon",
    gift: "Finds the known fix and confirms the request is resolved.",
    palette: { sky1: "#D2F9F0", sky2: "#4FD8BC", accent: "#0B6B5F", ink: "#053B34" },
  },
  {
    id: "sig",
    department: "Procurement",
    workerName: "Source",
    dimension: "Realm 07",
    realm: "Source Summit",
    realmSlug: "source-summit",
    setting: "An aurora summit where quotes, vendors and approvals meet.",
    species: "Source frog",
    gift: "Compares the quote and prepares the purchase for approval.",
    palette: { sky1: "#FFE4EE", sky2: "#FF9DC2", accent: "#A32356", ink: "#4D0F28" },
  },
  {
    id: "handy",
    department: "Customer Success",
    workerName: "Relay",
    dimension: "Realm 08",
    realm: "Relay Ridge",
    realmSlug: "relay-ridge",
    setting: "Vine bridges between customers, account teams and support.",
    species: "Relay lemur",
    gift: "Routes customer requests and keeps every owner updated.",
    palette: { sky1: "#FFEACB", sky2: "#FFAC6B", accent: "#9C430F", ink: "#452006" },
  },
  {
    id: "tally",
    department: "Finance & Accounting",
    workerName: "Ledger",
    dimension: "Realm 09",
    realm: "Ledger Atoll",
    realmSlug: "ledger-atoll",
    setting: "Tide pools that count every invoice, expense and close task.",
    species: "Ledger bear",
    gift: "Follows the invoice, checks the cost owner and answers from the ledger.",
    palette: { sky1: "#D6EBFF", sky2: "#6F9DF8", accent: "#1D3FA8", ink: "#0B1C5C" },
  },
  {
    id: "scout",
    department: "Marketing",
    workerName: "Spark",
    dimension: "Realm 10",
    realm: "Spark Reach",
    realmSlug: "spark-reach",
    setting: "A sunrise ridge where campaign briefs and content plans begin.",
    species: "Spark fox",
    gift: "Drafts the campaign and asks Sales for the customer proof.",
    palette: { sky1: "#FFF5B8", sky2: "#FFB67F", accent: "#9C4512", ink: "#4A1F05" },
  },
];

/** The realm that belongs to one realm worker. */
export function realmFor(id: ProofCrewName): WorkerRealm {
  const found = WORKER_REALMS.find((realm) => realm.id === id);
  if (!found) throw new Error(`No realm exists for worker ${id}.`);
  return found;
}
