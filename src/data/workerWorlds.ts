/**
 * The World of Workers — "Wildwork".
 *
 * A nature world with ten realms, one per GWG foundation character. Each realm
 * is its own dimension: a small galaxy of green hills, glowing circuitry and a
 * friendly critter with a job to do. The character art lives in proofCrew.tsx
 * and the fixed foundation each character carries lives in
 * workerPersonalizationPolicy.ts, so names, abilities and realms stay in step.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";

export type RealmPalette = {
  /** Art stage gradient, top. Keep light enough for the navy character badge. */
  sky1: string;
  /** Art stage gradient, bottom. */
  sky2: string;
  /** Chip and button color; white text on it stays readable. */
  accent: string;
  /** Dark ink for text placed on the art stage. */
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
  lead: "Wildwork is a nature world with ten realms — one for each GWG foundation. Every realm is its own dimension: green hills, glowing circuitry and a friendly critter with a job to do.",
  note: "The ten characters are the GWG foundation characters. You can change a worker's name and look on My Workers. Its abilities stay the same. Want a worker with a brand-new job? Anyone can propose one. Your admin reviews it, and GWG decides what to build.",
} as const;

export const WORKER_REALMS: readonly WorkerRealm[] = [
  {
    id: "dub",
    dimension: "Dimension 01",
    realm: "Lantern Hollow",
    realmSlug: "lantern-hollow",
    setting: "A warm moon of lantern trees and mossy signposts.",
    species: "Lantern owl",
    gift: "Glows a path for every newcomer.",
    palette: { sky1: "#FFF1C2", sky2: "#FFC15E", accent: "#8F5300", ink: "#3A2200" },
  },
  {
    id: "doer",
    dimension: "Dimension 02",
    realm: "Kindred Cove",
    realmSlug: "kindred-cove",
    setting: "A harbor workshop where the tide runs the tools.",
    species: "Caped cove courier",
    gift: "Gives every person a place on the map.",
    palette: { sky1: "#D4F0FF", sky2: "#66B8F0", accent: "#0B5A9E", ink: "#062B4D" },
  },
  {
    id: "coach",
    dimension: "Dimension 03",
    realm: "Trial Grove",
    realmSlug: "trial-grove",
    setting: "A bouncy forest where a wrong step grows into confidence.",
    species: "Badger coach",
    gift: "Blows one hint, never the answer.",
    palette: { sky1: "#DFF8C4", sky2: "#7ED873", accent: "#1C6E38", ink: "#0B3316" },
  },
  {
    id: "gapz",
    dimension: "Dimension 04",
    realm: "Bridgelight Belt",
    realmSlug: "bridgelight-belt",
    setting: "A ribbon of floating stones that light up as gaps close.",
    species: "Purple puff",
    gift: "Shrinks a gap as the learner grows.",
    palette: { sky1: "#ECE2FF", sky2: "#B49BFF", accent: "#5630B8", ink: "#24124D" },
  },
  {
    id: "stan",
    dimension: "Dimension 05",
    realm: "Keystone Peaks",
    realmSlug: "keystone-peaks",
    setting: "Crystal mountains where every rule grows like a root.",
    species: "Heron of standards",
    gift: "Keeps the rulebook steady and tied.",
    palette: { sky1: "#DDF3F8", sky2: "#86CFE3", accent: "#0F5F7A", ink: "#08303F" },
  },
  {
    id: "proofer",
    dimension: "Dimension 06",
    realm: "Cipher Reef",
    realmSlug: "cipher-reef",
    setting: "A glowing coral reef where each fact leaves a shell.",
    species: "Raccoon proofer",
    gift: "Finds the pearl in every pile of proof.",
    palette: { sky1: "#D2F9F0", sky2: "#4FD8BC", accent: "#0B6B5F", ink: "#053B34" },
  },
  {
    id: "sig",
    dimension: "Dimension 07",
    realm: "Signet Summit",
    realmSlug: "signet-summit",
    setting: "An aurora peak above the clouds, lit by one gold stamp.",
    species: "Inkwell frog",
    gift: "Marks the promise with a name.",
    palette: { sky1: "#FFE4EE", sky2: "#FF9DC2", accent: "#A32356", ink: "#4D0F28" },
  },
  {
    id: "handy",
    dimension: "Dimension 08",
    realm: "Relay Ridge",
    realmSlug: "relay-ridge",
    setting: "A canyon of vine bridges and wind-powered parcel chutes.",
    species: "Ring-tailed lemur",
    gift: "Carries two flags: one for people, one for agents.",
    palette: { sky1: "#FFEACB", sky2: "#FFAC6B", accent: "#9C430F", ink: "#452006" },
  },
  {
    id: "tally",
    dimension: "Dimension 09",
    realm: "Abacus Atoll",
    realmSlug: "abacus-atoll",
    setting: "A ring of tide pools where every wave gets counted.",
    species: "Abacus bear",
    gift: "Counts what happened, and calls out what is missing.",
    palette: { sky1: "#D6EBFF", sky2: "#6F9DF8", accent: "#1D3FA8", ink: "#0B1C5C" },
  },
  {
    id: "scout",
    dimension: "Dimension 10",
    realm: "Dawnsong Reach",
    realmSlug: "dawnsong-reach",
    setting: "A sunrise galaxy that hums the morning brief.",
    species: "Dawnsong fox",
    gift: "Knows what needs you first, before the day starts.",
    palette: { sky1: "#FFF5B8", sky2: "#FFB67F", accent: "#9C4512", ink: "#4A1F05" },
  },
];

/** The realm that belongs to one foundation character. */
export function realmFor(id: ProofCrewName): WorkerRealm {
  const found = WORKER_REALMS.find((realm) => realm.id === id);
  if (!found) throw new Error(`No realm exists for character ${id}.`);
  return found;
}
