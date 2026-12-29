/**
 * The World of Workers — "Wildwork".
 *
 * A nature world with ten realms, one per GWG foundation character. Each realm
 * is its own dimension: a landscape with a creature and a real job to do. The
 * character art lives in proofCrew.tsx / WildworkRealmScene.tsx and the fixed
 * foundation each character carries lives in workerPersonalizationPolicy.ts,
 * so names, abilities and realms stay in step.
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
  /** Ties the realm to its foundation character id. */
  id: ProofCrewName;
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
  lead: "The advantage now lies in how well your people and agents perform together. The opportunity is not to clone your staff or replace them. It is to give every employee a second workforce — a Wildwork worker that learns how your organization learns, communicates, works and decides, and who it works with.",
  note: "Each employee names their own Wildwork worker and chooses how it looks and sounds. Its abilities stay fixed to one of the ten GWG foundations.",
} as const;

export const WORKER_REALMS: readonly WorkerRealm[] = [
  {
    id: "dub",
    dimension: "Dimension 01",
    realm: "Lantern Hollow",
    realmSlug: "lantern-hollow",
    setting: "A moonlit forest of lantern trees.",
    species: "Lantern owl",
    gift: "Lights the first step for every newcomer.",
    palette: { sky1: "#FFF2C7", sky2: "#F5B94E", accent: "#8A5300", ink: "#3A2100" },
  },
  {
    id: "doer",
    dimension: "Dimension 02",
    realm: "Kindred Cove",
    realmSlug: "kindred-cove",
    setting: "A dawn harbor and working docks.",
    species: "Caped cove courier",
    gift: "Carries real work to the person who owns it.",
    palette: { sky1: "#D9F0FF", sky2: "#62B8EE", accent: "#0E5F96", ink: "#062C47" },
  },
  {
    id: "coach",
    dimension: "Dimension 03",
    realm: "Trial Grove",
    realmSlug: "trial-grove",
    setting: "A bright grove for deliberate practice.",
    species: "Badger coach",
    gift: "Blows one hint, never the answer.",
    palette: { sky1: "#DFF8C4", sky2: "#7ED873", accent: "#1C6E38", ink: "#0B3316" },
  },
  {
    id: "gapz",
    dimension: "Dimension 04",
    realm: "Bridgelight Belt",
    realmSlug: "bridgelight-belt",
    setting: "Floating stones that light as gaps close.",
    species: "Purple puff",
    gift: "Shrinks a gap as the learner grows.",
    palette: { sky1: "#ECE2FF", sky2: "#B49BFF", accent: "#5630B8", ink: "#24124D" },
  },
  {
    id: "stan",
    dimension: "Dimension 05",
    realm: "Keystone Peaks",
    realmSlug: "keystone-peaks",
    setting: "Crystal peaks holding the written rule.",
    species: "Heron of standards",
    gift: "Keeps the rulebook steady and tied to the work.",
    palette: { sky1: "#DDF3F8", sky2: "#86CFE3", accent: "#0F5F7A", ink: "#08303F" },
  },
  {
    id: "proofer",
    dimension: "Dimension 06",
    realm: "Cipher Reef",
    realmSlug: "cipher-reef",
    setting: "A coral reef where evidence leaves shells.",
    species: "Raccoon proofer",
    gift: "Finds the pearl in every pile of proof.",
    palette: { sky1: "#D2F9F0", sky2: "#4FD8BC", accent: "#0B6B5F", ink: "#053B34" },
  },
  {
    id: "sig",
    dimension: "Dimension 07",
    realm: "Signet Summit",
    realmSlug: "signet-summit",
    setting: "An aurora peak sealed in gold.",
    species: "Inkwell frog",
    gift: "Marks the promise with a named signature.",
    palette: { sky1: "#FFE4EE", sky2: "#FF9DC2", accent: "#A32356", ink: "#4D0F28" },
  },
  {
    id: "handy",
    dimension: "Dimension 08",
    realm: "Relay Ridge",
    realmSlug: "relay-ridge",
    setting: "Vine bridges across a wind-swept canyon.",
    species: "Ring-tailed lemur",
    gift: "Carries two flags: one for people, one for agents.",
    palette: { sky1: "#FFEACB", sky2: "#FFAC6B", accent: "#9C430F", ink: "#452006" },
  },
  {
    id: "tally",
    dimension: "Dimension 09",
    realm: "Abacus Atoll",
    realmSlug: "abacus-atoll",
    setting: "Tide pools that count every wave.",
    species: "Abacus bear",
    gift: "Counts what happened, and calls out what is missing.",
    palette: { sky1: "#D6EBFF", sky2: "#6F9DF8", accent: "#1D3FA8", ink: "#0B1C5C" },
  },
  {
    id: "scout",
    dimension: "Dimension 10",
    realm: "Dawnsong Reach",
    realmSlug: "dawnsong-reach",
    setting: "A sunrise ridge that hums the morning brief.",
    species: "Dawnsong fox",
    gift: "Knows what needs the learner first, before the day starts.",
    palette: { sky1: "#FFF5B8", sky2: "#FFB67F", accent: "#9C4512", ink: "#4A1F05" },
  },
];

/** The realm that belongs to one foundation character. */
export function realmFor(id: ProofCrewName): WorkerRealm {
  const found = WORKER_REALMS.find((realm) => realm.id === id);
  if (!found) throw new Error(`No realm exists for character ${id}.`);
  return found;
}
