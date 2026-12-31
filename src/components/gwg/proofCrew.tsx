import { cn } from "../../lib/utils";
import type { PersonalWorkerCharacter } from "../../convex/workerPersonalizationPolicy";

/**
 * Pyxis Pyxis — the ten department realm characters and fourteen Pyxis suite
 * specialists (24 Wild Workers in all).
 *
 * Design rules (all characters):
 * - flat vector, no shadows, no gradients
 * - dark navy and gold with one teal accent (blue for people, teal for agents)
 * - round shapes that still read at favicon size
 * - one signature prop each
 *
 * Rule of use: the ten realm workers (PROOF_CREW) are the personalizable
 * department workers with fixed foundations. The fourteen suite specialists
 * (SUITE_CREW) are Pyxis-owned guides for the rest of the platform. All 24
 * appear on the public landing in the hero and suite constellation. The guest
 * walkthrough and empty states keep Tutor as the guide.
 */

export const PROOF_CREW_COLORS = {
  navy: "#12224A",
  navySoft: "#1E3566",
  ink: "#0B1730",
  gold: "#FFD700",
  goldSoft: "#FFE680",
  cream: "#FFF6DC",
  teal: "#14B8A6",
  white: "#FFFFFF",
  humanBlue: "#2563EB",
  purple: "#7C5CFF",
} as const;

/** One source for the ten personalizable realm character ids: workerPersonalizationPolicy.ts. */
export type ProofCrewName = PersonalWorkerCharacter;

/**
 * The fourteen Pyxis suite specialists. They are Pyxis-owned platform guides and
 * are not personalizable through workerPersonalizationPolicy.ts, so the ten
 * realm looks stay fixed inside the product.
 */
export type SuiteCrewName =
  | "gauge"
  | "compass"
  | "forge"
  | "sage"
  | "recall"
  | "atlas"
  | "signal"
  | "weaver"
  | "sentinel"
  | "meter"
  | "verifier"
  | "steward"
  | "companion"
  | "bridge";

/** Every illustrated Wild Worker in the galaxy: ten realm workers and fourteen suite specialists. */
export type WildworkerName = ProofCrewName | SuiteCrewName;

export const SUITE_CREW: Record<
  SuiteCrewName,
  { name: string; role: string; prop: string; public: boolean }
> = {
  gauge: {
    name: "Gauge",
    role: "Baseline & learner profile specialist",
    prop: "Brass caliper and surveyor's level staff",
    public: true,
  },
  compass: {
    name: "Compass",
    role: "Learning paths & role plans specialist",
    prop: "Brass compass and folded route map",
    public: true,
  },
  forge: {
    name: "Forge",
    role: "Classroom Studio & curriculum specialist",
    prop: "Clapperboard and storyboard pencil",
    public: true,
  },
  sage: {
    name: "Sage",
    role: "Coaching & hints specialist",
    prop: "Hint cards and a question-mark seal",
    public: true,
  },
  recall: {
    name: "Recall",
    role: "Reinforcement & review specialist",
    prop: "Pocket watch and calendar",
    public: true,
  },
  atlas: {
    name: "Atlas",
    role: "Approved-source knowledge specialist",
    prop: "Indexed reference book and bookmark",
    public: true,
  },
  signal: {
    name: "Signal",
    role: "Work signals & priorities specialist",
    prop: "Signal flag and brass telescope",
    public: true,
  },
  weaver: {
    name: "Weaver",
    role: "Workforce Map & team room specialist",
    prop: "Map board with human and agent threads",
    public: true,
  },
  sentinel: {
    name: "Sentinel",
    role: "Security & on-task watch specialist",
    prop: "Alert lantern and watch whistle",
    public: true,
  },
  meter: {
    name: "Meter",
    role: "Operations signals & verdict specialist",
    prop: "Brass dial gauge and signal bars",
    public: true,
  },
  verifier: {
    name: "Verifier",
    role: "Scorecards, credentials & verification specialist",
    prop: "Embossed seal and ribboned credential",
    public: true,
  },
  companion: {
    name: "Companion",
    role: "Build Studio & ready flows specialist",
    prop: "Blueprint, approved blocks and play arrow",
    public: true,
  },
  bridge: {
    name: "Bridge",
    role: "Connections & records specialist",
    prop: "Linked human and agent rings with a key card",
    public: true,
  },
  steward: {
    name: "Steward",
    role: "Controls & governance specialist",
    prop: "Shield, seal and keyring",
    public: true,
  },
};

export const PROOF_CREW: Record<
  ProofCrewName,
  { name: string; role: string; prop: string; public: boolean }
> = {
  dub: {
    name: "Tutor",
    role: "Learning & Development realm worker",
    prop: "Clipboard and lesson cards",
    public: true,
  },
  doer: {
    name: "Dispatch",
    role: "Operations realm worker",
    prop: "Caped courier with tool belt and parcel",
    public: true,
  },
  coach: {
    name: "Pitch",
    role: "Sales realm worker",
    prop: "Whistle and playbook",
    public: true,
  },
  gapz: {
    name: "Harbor",
    role: "People & HR realm worker",
    prop: "Haven ruler and welcome badge",
    public: true,
  },
  stan: {
    name: "Clause",
    role: "Legal & Compliance realm worker",
    prop: "Rulebook",
    public: true,
  },
  proofer: {
    name: "Trace",
    role: "IT & Support realm worker",
    prop: "Magnifier and ticket stamp belt",
    public: true,
  },
  sig: {
    name: "Source",
    role: "Procurement realm worker",
    prop: "Gold seal stamp",
    public: true,
  },
  handy: {
    name: "Relay",
    role: "Customer Success realm worker",
    prop: "Satchel and two flags",
    public: true,
  },
  tally: {
    name: "Ledger",
    role: "Finance & Accounting realm worker",
    prop: "Abacus and ledger stopwatch",
    public: true,
  },
  scout: {
    name: "Spark",
    role: "Marketing realm worker",
    prop: "Binoculars and campaign checklist",
    public: true,
  },
};

const C = PROOF_CREW_COLORS;

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <>
      <circle cx="48" cy="48" r="46" fill={C.navy} />
      <circle cx="48" cy="48" r="43.5" fill="none" stroke={C.gold} strokeWidth="1.5" opacity="0.55" />
      {children}
    </>
  );
}

const CREW_META: Record<WildworkerName, { name: string; role: string }> = {
  ...PROOF_CREW,
  ...SUITE_CREW,
};

function Art({ id }: { id: WildworkerName }) {
  switch (id) {
    case "dub":
      return (
        <Badge>
          {/* ear tufts */}
          <path d="M28 30 L26 16 L38 24 Z" fill={C.gold} />
          <path d="M68 30 L70 16 L58 24 Z" fill={C.gold} />
          {/* body */}
          <ellipse cx="44" cy="55" rx="24" ry="27" fill={C.cream} />
          {/* wing */}
          <ellipse cx="25" cy="56" rx="7" ry="14" fill={C.gold} />
          {/* eyes: two big W eyes */}
          <circle cx="34" cy="42" r="11" fill={C.white} />
          <circle cx="54" cy="42" r="11" fill={C.white} />
          <path d="M26 38 L29.5 46 L33 40 L36.5 46 L40 38" fill="none" stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 38 L49.5 46 L53 40 L56.5 46 L60 38" fill="none" stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* beak */}
          <path d="M44 47 L40 52 L48 52 Z" fill={C.gold} />
          {/* gold chest badge */}
          <circle cx="44" cy="65" r="6" fill={C.gold} />
          <path d="M41 62.5 L42.3 65.8 L43.6 63.4 L44.9 65.8 L46.2 62.5" fill="none" stroke={C.navy} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* clipboard */}
          <rect x="62" y="52" width="22" height="30" rx="4" fill={C.teal} />
          <rect x="66" y="58" width="14" height="19" rx="2" fill={C.cream} />
          <rect x="69" y="49" width="8" height="6" rx="2" fill={C.gold} />
          <line x1="68.5" y1="64" x2="77.5" y2="64" stroke={C.navy} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="68.5" y1="69" x2="77.5" y2="69" stroke={C.navy} strokeWidth="1.4" strokeLinecap="round" />
          {/* foot */}
          <ellipse cx="34" cy="80" rx="7" ry="3" fill={C.gold} />
        </Badge>
      );
    case "doer":
      return (
        <Badge>
          {/* cape */}
          <path d="M31 44 C18 54 16 70 22 82 L38 74 Z" fill={C.gold} />
          <path d="M61 44 C72 54 74 68 70 80 L56 74 Z" fill={C.gold} />
          {/* body */}
          <rect x="31" y="42" width="30" height="34" rx="11" fill={C.teal} />
          {/* arms / parcel */}
          <rect x="24" y="52" width="11" height="11" rx="5" fill={C.cream} />
          <rect x="56" y="52" width="11" height="11" rx="5" fill={C.cream} />
          {/* head */}
          <circle cx="46" cy="28" r="13" fill={C.cream} />
          {/* hair */}
          <path d="M33 25 A13 13 0 0 1 59 25 L59 22 A13 13 0 0 0 33 22 Z" fill={C.navy} />
          <circle cx="41" cy="29" r="1.8" fill={C.navy} />
          <circle cx="51" cy="29" r="1.8" fill={C.navy} />
          <path d="M42 35 Q46 38 50 35" fill="none" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          {/* tool belt */}
          <rect x="31" y="65" width="30" height="6" fill={C.gold} />
          <rect x="43" y="64" width="7" height="8" rx="1.5" fill={C.navy} />
          <rect x="35" y="68" width="5" height="7" rx="1.5" fill={C.navySoft} />
          {/* parcel */}
          <rect x="36" y="70" width="22" height="14" rx="3" fill={C.cream} />
          <rect x="45" y="70" width="4" height="14" fill={C.gold} />
          {/* boots */}
          <rect x="30" y="80" width="13" height="7" rx="3" fill={C.gold} />
          <rect x="49" y="80" width="13" height="7" rx="3" fill={C.gold} />
        </Badge>
      );
    case "coach":
      return (
        <Badge>
          {/* body */}
          <rect x="30" y="46" width="32" height="30" rx="11" fill={C.navySoft} />
          {/* head: badger */}
          <circle cx="46" cy="34" r="17" fill={C.cream} />
          <path d="M34 24 C31 32 32 40 36 46 L41 46 C37 39 37 31 39 22 Z" fill={C.navy} />
          <path d="M58 24 C61 32 60 40 56 46 L51 46 C55 39 55 31 53 22 Z" fill={C.navy} />
          <circle cx="39" cy="34" r="2" fill={C.white} />
          <circle cx="53" cy="34" r="2" fill={C.white} />
          <circle cx="39" cy="34" r="0.9" fill={C.navy} />
          <circle cx="53" cy="34" r="0.9" fill={C.navy} />
          <ellipse cx="46" cy="40" rx="3" ry="2" fill={C.navy} />
          {/* cap */}
          <path d="M29 23 A17 17 0 0 1 63 23 Z" fill={C.gold} />
          <rect x="40" y="10" width="12" height="5" rx="2.5" fill={C.goldSoft} />
          <path d="M60 22 L72 25 L60 27 Z" fill={C.gold} />
          {/* lanyard + whistle */}
          <path d="M40 47 L46 55 L52 47" fill="none" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="58" r="4.5" fill={C.teal} />
          <circle cx="46" cy="58" r="1.6" fill={C.ink} />
          {/* playbook */}
          <rect x="60" y="54" width="24" height="26" rx="3" fill={C.gold} />
          <rect x="60" y="54" width="5" height="26" rx="2" fill={C.cream} />
          <line x1="69" y1="62" x2="80" y2="62" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="69" y1="67" x2="80" y2="67" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="69" y1="72" x2="77" y2="72" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
        </Badge>
      );
    case "gapz":
      return (
        <Badge>
          {/* fuzzy body */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={45 + Math.cos(rad) * 21}
                cy={48 + Math.sin(rad) * 21}
                r="7"
                fill={C.purple}
              />
            );
          })}
          <circle cx="45" cy="48" r="22" fill={C.purple} />
          {/* eyes */}
          <circle cx="37" cy="43" r="7" fill={C.white} />
          <circle cx="53" cy="43" r="7" fill={C.white} />
          <circle cx="38" cy="44" r="3" fill={C.navy} />
          <circle cx="52" cy="44" r="3" fill={C.navy} />
          {/* friendly smile */}
          <path d="M38 55 Q45 61 52 55" fill="none" stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="34" cy="56" r="2" fill={C.teal} opacity="0.7" />
          <circle cx="56" cy="56" r="2" fill={C.teal} opacity="0.7" />
          {/* signature prop: shrink ruler */}
          <rect x="62" y="60" width="9" height="26" rx="2" fill={C.gold} />
          <line x1="63" y1="65" x2="68" y2="65" stroke={C.navy} strokeWidth="1.4" />
          <line x1="63" y1="70" x2="70" y2="70" stroke={C.navy} strokeWidth="1.4" />
          <line x1="63" y1="75" x2="67" y2="75" stroke={C.navy} strokeWidth="1.4" />
          <line x1="63" y1="80" x2="70" y2="80" stroke={C.navy} strokeWidth="1.4" />
        </Badge>
      );
    case "stan":
      return (
        <Badge>
          {/* tall square body */}
          <rect x="32" y="34" width="30" height="48" rx="7" fill={C.cream} />
          {/* neck and head */}
          <rect x="42" y="18" width="10" height="20" rx="4" fill={C.cream} />
          <circle cx="47" cy="18" r="9" fill={C.cream} />
          {/* beak */}
          <path d="M55 16 L74 20 L55 24 Z" fill={C.gold} />
          <circle cx="48" cy="15" r="2" fill={C.navy} />
          <line x1="43" y1="12" x2="52" y2="13" stroke={C.navy} strokeWidth="1.8" strokeLinecap="round" />
          {/* tie */}
          <path d="M47 36 L53 36 L51 40 L47 48 L43 40 Z" fill={C.teal} />
          <rect x="45" y="34" width="6" height="4" rx="1.5" fill={C.teal} />
          {/* wing */}
          <rect x="32" y="52" width="7" height="20" rx="3.5" fill={C.gold} />
          {/* rulebook */}
          <rect x="58" y="50" width="24" height="29" rx="3" fill={C.navySoft} />
          <rect x="60" y="52" width="20" height="25" rx="2" fill={C.gold} />
          <line x1="65" y1="59" x2="75" y2="59" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="65" y1="64" x2="75" y2="64" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="65" y1="69" x2="72" y2="69" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
        </Badge>
      );
    case "proofer":
      return (
        <Badge>
          {/* body */}
          <rect x="30" y="48" width="32" height="30" rx="11" fill={C.cream} />
          {/* head */}
          <circle cx="45" cy="34" r="17" fill={C.cream} />
          <circle cx="32" cy="22" r="6" fill={C.navy} />
          <circle cx="58" cy="22" r="6" fill={C.navy} />
          {/* raccoon mask */}
          <path d="M28 32 Q45 26 62 32 Q62 42 45 41 Q28 42 28 32 Z" fill={C.navy} />
          <circle cx="38" cy="34" r="4" fill={C.white} />
          <circle cx="52" cy="34" r="4" fill={C.white} />
          <circle cx="38" cy="34" r="2" fill={C.navy} />
          <circle cx="52" cy="34" r="2" fill={C.navy} />
          <path d="M42 42 L45 45 L48 42 Z" fill={C.navy} />
          {/* stamp belt */}
          <rect x="30" y="63" width="32" height="6" fill={C.gold} />
          <rect x="35" y="62" width="6" height="9" rx="1.5" fill={C.teal} />
          <rect x="44" y="62" width="6" height="9" rx="1.5" fill={C.navy} />
          <rect x="53" y="62" width="6" height="9" rx="1.5" fill={C.teal} />
          {/* magnifier */}
          <circle cx="67" cy="57" r="10" fill={C.cream} stroke={C.gold} strokeWidth="4" />
          <line x1="74" y1="65" x2="82" y2="75" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
          <path d="M63 57 Q67 53 71 57" fill="none" stroke={C.teal} strokeWidth="1.6" strokeLinecap="round" />
        </Badge>
      );
    case "sig":
      return (
        <Badge>
          {/* inkwell */}
          <path d="M26 64 L70 64 L66 84 Q65 88 60 88 L36 88 Q31 88 30 84 Z" fill={C.navySoft} />
          <rect x="24" y="60" width="48" height="8" rx="4" fill={C.gold} />
          {/* frog */}
          <ellipse cx="46" cy="50" rx="17" ry="14" fill={C.teal} />
          <circle cx="37" cy="36" r="7" fill={C.teal} />
          <circle cx="55" cy="36" r="7" fill={C.teal} />
          <circle cx="37" cy="36" r="4" fill={C.cream} />
          <circle cx="55" cy="36" r="4" fill={C.cream} />
          <circle cx="37" cy="37" r="1.8" fill={C.navy} />
          <circle cx="55" cy="37" r="1.8" fill={C.navy} />
          <path d="M36 50 Q46 58 56 50" fill="none" stroke={C.navy} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="55" r="2.2" fill={C.gold} opacity="0.8" />
          <circle cx="52" cy="55" r="2.2" fill={C.gold} opacity="0.8" />
          {/* legs on the rim */}
          <ellipse cx="32" cy="59" rx="5" ry="3" fill={C.teal} />
          <ellipse cx="60" cy="59" rx="5" ry="3" fill={C.teal} />
          {/* gold SIGNED stamp */}
          <g transform="rotate(-8 68 76)">
            <rect x="54" y="68" width="30" height="13" rx="3" fill={C.gold} />
            <text x="69" y="77.5" textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="7" fontWeight="800" letterSpacing="0.4" fill={C.navy}>
              SIGNED
            </text>
          </g>
        </Badge>
      );
    case "handy":
      return (
        <Badge>
          {/* ringed tail */}
          <path d="M28 66 C14 68 12 84 24 86" fill="none" stroke={C.navySoft} strokeWidth="7" strokeLinecap="round" />
          <path d="M20 70 L27 68 M17 77 L24 77 M22 83 L28 82" stroke={C.cream} strokeWidth="2" strokeLinecap="round" />
          {/* body */}
          <rect x="34" y="48" width="26" height="28" rx="10" fill={C.gold} />
          {/* satchel strap + bag */}
          <path d="M38 48 L58 70" stroke={C.navy} strokeWidth="3" strokeLinecap="round" />
          <rect x="52" y="62" width="18" height="16" rx="4" fill={C.navySoft} />
          <rect x="58" y="67" width="11" height="8" rx="1.5" fill={C.cream} />
          <path d="M58 67 L63.5 71 L69 67" fill="none" stroke={C.navy} strokeWidth="1.3" />
          {/* head */}
          <circle cx="46" cy="32" r="16" fill={C.cream} />
          <circle cx="31" cy="25" r="6" fill={C.navySoft} />
          <circle cx="61" cy="25" r="6" fill={C.navySoft} />
          {/* lemur eye patches */}
          <ellipse cx="39" cy="31" rx="6" ry="7" fill={C.navy} />
          <ellipse cx="53" cy="31" rx="6" ry="7" fill={C.navy} />
          <circle cx="39" cy="31" r="3.4" fill={C.gold} />
          <circle cx="53" cy="31" r="3.4" fill={C.gold} />
          <circle cx="39" cy="31" r="1.5" fill={C.navy} />
          <circle cx="53" cy="31" r="1.5" fill={C.navy} />
          <ellipse cx="46" cy="39" rx="3.4" ry="2.4" fill={C.navy} />
          {/* two flags: blue for humans, teal for agents */}
          <line x1="24" y1="42" x2="24" y2="80" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 43 L24 55 L14 51 L24 47 Z" fill={C.humanBlue} />
          <line x1="74" y1="42" x2="74" y2="80" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M74 43 L74 55 L84 51 L74 47 Z" fill={C.teal} />
        </Badge>
      );
    case "tally":
      return (
        <Badge>
          {/* body */}
          <rect x="32" y="50" width="30" height="30" rx="12" fill={C.navySoft} />
          {/* head */}
          <circle cx="44" cy="36" r="15" fill={C.cream} />
          <circle cx="30" cy="28" r="5" fill={C.navySoft} />
          <circle cx="58" cy="28" r="5" fill={C.navySoft} />
          <circle cx="39" cy="35" r="2" fill={C.navy} />
          <circle cx="50" cy="35" r="2" fill={C.navy} />
          <ellipse cx="44" cy="41" rx="4" ry="2.6" fill={C.navy} />
          <path d="M44 43.6 L44 46 M44 44.5 L40 46 M44 44.5 L48 46" stroke={C.navy} strokeWidth="1.2" strokeLinecap="round" />
          {/* abacus */}
          <rect x="12" y="58" width="32" height="24" rx="3" fill={C.gold} />
          <rect x="15" y="61" width="26" height="18" rx="1.5" fill={C.cream} />
          {[64.5, 70, 75.5].map((y, row) => (
            <g key={y}>
              <line x1="15" y1={y} x2="41" y2={y} stroke={C.navy} strokeWidth="1.2" />
              <circle cx={20 + row * 4} cy={y} r="2.6" fill={C.teal} />
              <circle cx={27 + row * 3} cy={y} r="2.6" fill={C.navy} />
              <circle cx={34 - row} cy={y} r="2.6" fill={row === 1 ? C.gold : C.navySoft} />
            </g>
          ))}
          {/* stopwatch */}
          <circle cx="66" cy="62" r="12" fill={C.gold} />
          <circle cx="66" cy="62" r="8.5" fill={C.cream} />
          <rect x="63" y="47" width="6" height="5" rx="1.5" fill={C.gold} />
          <line x1="66" y1="62" x2="66" y2="56" stroke={C.navy} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="66" y1="62" x2="71" y2="64" stroke={C.teal} strokeWidth="1.8" strokeLinecap="round" />
        </Badge>
      );
    case "scout":
      return (
        <Badge>
          {/* tail */}
          <path d="M30 72 C14 70 12 84 24 86 C18 80 22 74 32 76 Z" fill={C.gold} />
          {/* body */}
          <rect x="32" y="50" width="26" height="28" rx="11" fill={C.gold} />
          <rect x="38" y="54" width="14" height="18" rx="6" fill={C.cream} />
          {/* head */}
          <circle cx="45" cy="32" r="16" fill={C.gold} />
          <path d="M31 22 L28 10 L40 18 Z" fill={C.gold} />
          <path d="M59 22 L62 10 L50 18 Z" fill={C.gold} />
          <path d="M31 22 L29 14 L37 19 Z" fill={C.navy} />
          <path d="M59 22 L61 14 L53 19 Z" fill={C.navy} />
          {/* muzzle */}
          <ellipse cx="45" cy="38" rx="10" ry="7" fill={C.cream} />
          <ellipse cx="45" cy="35" rx="2.6" ry="2" fill={C.navy} />
          {/* binoculars over eyes */}
          <circle cx="37" cy="30" r="7" fill={C.navySoft} />
          <circle cx="53" cy="30" r="7" fill={C.navySoft} />
          <circle cx="37" cy="30" r="4.5" fill={C.teal} />
          <circle cx="53" cy="30" r="4.5" fill={C.teal} />
          <rect x="41" y="27" width="8" height="5" rx="2" fill={C.navy} />
          {/* morning checklist */}
          <rect x="60" y="50" width="24" height="31" rx="3" fill={C.cream} />
          <rect x="67" y="47" width="10" height="6" rx="2" fill={C.teal} />
          {[59, 66, 73].map((y, i) => (
            <g key={y}>
              <path d={`M64 ${y} l1.6 1.8 l3 -3.4`} fill="none" stroke={i === 2 ? C.gold : C.teal} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="71" y1={y} x2="80" y2={y} stroke={C.navy} strokeWidth="1.4" strokeLinecap="round" />
            </g>
          ))}
        </Badge>
      );
    case "gauge":
      return (
        <Badge>
          {/* surveyor's level staff */}
          <rect x="10" y="22" width="6" height="56" rx="2" fill={C.gold} />
          {[28, 36, 44, 52, 60, 68].map((y) => (
            <path key={y} d={`M10 ${y} H16`} stroke={C.navy} strokeWidth="1.6" />
          ))}
          {/* body */}
          <ellipse cx="46" cy="66" rx="17" ry="16" fill="#DCD5C2" />
          <ellipse cx="46" cy="70" rx="9" ry="10" fill={C.cream} />
          <ellipse cx="36" cy="82" rx="6" ry="3" fill="#9E957F" />
          <ellipse cx="56" cy="82" rx="6" ry="3" fill="#9E957F" />
          {/* horns */}
          <path d="M34 29 C25 23 24 14 31 11 C31 18 35 22 40 24 Z" fill={C.gold} />
          <path d="M56 29 C65 23 66 14 59 11 C59 18 55 22 50 24 Z" fill={C.gold} />
          {/* ears */}
          <ellipse cx="27" cy="42" rx="7" ry="4" fill="#C7BEA8" transform="rotate(-24 27 42)" />
          <ellipse cx="63" cy="42" rx="7" ry="4" fill="#C7BEA8" transform="rotate(24 63 42)" />
          {/* head */}
          <ellipse cx="45" cy="42" rx="16" ry="15" fill="#F1EAD8" />
          <ellipse cx="45" cy="48" rx="9" ry="7" fill={C.cream} />
          <path d="M45 43 L40 48 L50 48 Z" fill={C.navy} />
          <path d="M45 50 V58 M42 56 L45 60 L48 56" fill="none" stroke={C.navy} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="38" cy="39" r="2.2" fill={C.navy} />
          <circle cx="52" cy="39" r="2.2" fill={C.navy} />
          <circle cx="38.8" cy="38.2" r="0.8" fill={C.white} />
          <circle cx="52.8" cy="38.2" r="0.8" fill={C.white} />
          <circle cx="34" cy="46" r="3.4" fill="#7A8C4A" opacity="0.35" />
          <circle cx="56" cy="46" r="3.4" fill="#7A8C4A" opacity="0.35" />
          {/* teal collar */}
          <path d="M36 58 Q45 65 54 58" fill="none" stroke={C.teal} strokeWidth="3.4" strokeLinecap="round" />
          {/* caliper */}
          <rect x="64" y="42" width="5" height="38" rx="2" fill={C.gold} />
          <rect x="64" y="42" width="22" height="5" rx="2" fill={C.gold} />
          <rect x="64" y="56" width="16" height="5" rx="2" fill={C.teal} />
          <circle cx="66.5" cy="44.5" r="4.2" fill={C.cream} stroke={C.navy} strokeWidth="1.8" />
          <circle cx="66.5" cy="44.5" r="1.5" fill={C.navy} />
        </Badge>
      );
    case "compass":
      return (
        <Badge>
          {/* body */}
          <ellipse cx="40" cy="67" rx="20" ry="14" fill="#F5F0E2" />
          <path d="M55 62 C68 60 74 66 78 76 C68 77 60 74 54 70 Z" fill="#DDE8DE" />
          <path d="M30 50 C30 40 30 32 33 26" fill="none" stroke="#F5F0E2" strokeWidth="11" strokeLinecap="round" />
          <circle cx="34" cy="27" r="12" fill="#F5F0E2" />
          <path d="M24 27 L9 30 L24 35 Z" fill="#F0A04B" />
          <path d="M24 30 L12 31" stroke={C.navy} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
          <circle cx="35" cy="24" r="2.2" fill={C.navy} />
          <circle cx="35.8" cy="23.2" r="0.8" fill={C.white} />
          {/* pilot cap */}
          <path d="M23 20 A12 12 0 0 1 45 17 Z" fill={C.teal} />
          <path d="M22 20 H43" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="44" y="15" width="7" height="4" rx="2" fill={C.gold} />
          {/* scarf */}
          <path d="M28 40 Q38 47 48 40" fill="none" stroke="#D76A4A" strokeWidth="5" strokeLinecap="round" />
          <path d="M47 43 L55 50 L50 54 Z" fill="#D76A4A" />
          <ellipse cx="38" cy="82" rx="6" ry="2.6" fill="#F0A04B" />
          <ellipse cx="52" cy="82" rx="6" ry="2.6" fill="#F0A04B" />
          {/* compass */}
          <circle cx="68" cy="56" r="16" fill={C.gold} stroke={C.navy} strokeWidth="2.6" />
          <circle cx="68" cy="56" r="11.5" fill={C.cream} stroke={C.navy} strokeWidth="1.4" />
          <path d="M68 46 L72 56 L68 66 L64 56 Z" fill="#D76A4A" />
          <path d="M68 46 L72 56 H64 Z" fill={C.teal} />
          <circle cx="68" cy="56" r="2" fill={C.navy} />
          <rect x="64" y="35" width="8" height="5" rx="2" fill={C.gold} stroke={C.navy} strokeWidth="1.6" />
        </Badge>
      );
    case "forge":
      return (
        <Badge>
          {/* tail */}
          <ellipse cx="16" cy="70" rx="9" ry="12" fill={C.navySoft} transform="rotate(24 16 70)" />
          <path d="M11 64 L19 72 M15 70 L22 79" stroke={C.cream} strokeWidth="1.3" opacity="0.45" />
          {/* body */}
          <ellipse cx="40" cy="66" rx="18" ry="16" fill="#B9794A" />
          <ellipse cx="40" cy="69" rx="10" ry="10" fill="#EAD3B4" />
          {/* head */}
          <circle cx="34" cy="38" r="17" fill="#C98A59" />
          <circle cx="21" cy="25" r="5.4" fill="#A9663B" />
          <circle cx="47" cy="25" r="5.4" fill="#A9663B" />
          <circle cx="21" cy="25" r="2.6" fill="#E7BFA0" />
          <circle cx="47" cy="25" r="2.6" fill="#E7BFA0" />
          <circle cx="28" cy="38" r="2.3" fill={C.navy} />
          <circle cx="40" cy="38" r="2.3" fill={C.navy} />
          <circle cx="28.8" cy="37.2" r="0.8" fill={C.white} />
          <circle cx="40.8" cy="37.2" r="0.8" fill={C.white} />
          <ellipse cx="34" cy="44" rx="9" ry="6.4" fill="#EAD3B4" />
          <ellipse cx="34" cy="41.5" rx="3" ry="2.2" fill={C.navy} />
          <rect x="31" y="45" width="2.6" height="5" rx="1" fill={C.white} stroke={C.navy} strokeWidth="0.7" />
          <rect x="34.4" y="45" width="2.6" height="5" rx="1" fill={C.white} stroke={C.navy} strokeWidth="0.7" />
          <circle cx="22" cy="44" r="3.2" fill="#E98A6F" opacity="0.5" />
          <circle cx="45" cy="44" r="3.2" fill="#E98A6F" opacity="0.5" />
          {/* gold cap */}
          <path d="M20 26 A15 13 0 0 1 48 24 Z" fill={C.gold} />
          <path d="M18 26 H49" stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" />
          {/* clapperboard */}
          <g transform="rotate(-5 70 62)">
            <rect x="56" y="46" width="30" height="26" rx="3" fill={C.cream} stroke={C.navy} strokeWidth="2.2" />
            <rect x="56" y="46" width="30" height="8" rx="2" fill={C.navy} />
            <path d="M61 46 L66 54 M70 46 L75 54 M79 46 L84 54" stroke={C.cream} strokeWidth="2.4" />
            <path d="M67 60 L77 66 L67 72 Z" fill={C.teal} />
            <path d="M59 78 H83" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
          </g>
          <ellipse cx="31" cy="82" rx="6" ry="2.8" fill="#8F5632" />
          <ellipse cx="49" cy="82" rx="6" ry="2.8" fill="#8F5632" />
        </Badge>
      );
    case "sage":
      return (
        <Badge>
          {/* ringed tail */}
          <path d="M22 72 C8 68 8 84 22 86 C20 80 24 77 28 78 Z" fill="#B9553B" />
          <path d="M15 72 C18 74 20 78 20 82" fill="none" stroke={C.cream} strokeWidth="3.2" strokeLinecap="round" />
          {/* body */}
          <ellipse cx="42" cy="67" rx="16" ry="15" fill="#C96445" />
          <ellipse cx="42" cy="70" rx="8" ry="9" fill="#F4E3C8" />
          {/* ears */}
          <path d="M26 27 L23 13 L37 20 Z" fill="#C96445" />
          <path d="M27 24 L26 17 L33 21 Z" fill={C.cream} />
          <path d="M58 27 L61 13 L47 20 Z" fill="#C96445" />
          <path d="M57 24 L58 17 L51 21 Z" fill={C.cream} />
          {/* head */}
          <circle cx="42" cy="38" r="17" fill="#D9774F" />
          <path d="M27 37 C31 31 37 34 42 38 C47 34 53 31 57 37 C55 48 49 54 42 54 C35 54 29 48 27 37 Z" fill={C.cream} />
          <path d="M42 36 L42 42 M30 37 C33 34 36 35 39 37 M54 37 C51 34 48 35 45 37" fill="none" stroke="#B9553B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="35" cy="39" r="2.3" fill={C.navy} />
          <circle cx="49" cy="39" r="2.3" fill={C.navy} />
          <circle cx="35.8" cy="38.2" r="0.8" fill={C.white} />
          <circle cx="49.8" cy="38.2" r="0.8" fill={C.white} />
          <path d="M40 44 L44 44 L42 46.6 Z" fill={C.navy} />
          <path d="M42 46.6 Q39 50 37 48 M42 46.6 Q45 50 47 48" fill="none" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="30" cy="45" r="2.8" fill="#E7A18F" opacity="0.55" />
          <circle cx="54" cy="45" r="2.8" fill="#E7A18F" opacity="0.55" />
          {/* hint cards */}
          <g transform="rotate(7 72 64)">
            <rect x="58" y="46" width="26" height="16" rx="3" fill="#E9C7A8" stroke={C.navy} strokeWidth="2" />
            <rect x="60" y="52" width="26" height="22" rx="3" fill={C.cream} stroke={C.navy} strokeWidth="2.2" />
            <circle cx="67" cy="61" r="4" fill={C.gold} />
            <path d="M72 58 H81 M72 63 H79 M65 68 H81" stroke={C.navy} strokeWidth="1.7" strokeLinecap="round" opacity="0.65" />
            <path d="M80 68 l2 2 l3.5 -4" fill="none" stroke={C.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <ellipse cx="34" cy="82" rx="6" ry="2.6" fill="#9D4A30" />
          <ellipse cx="50" cy="82" rx="6" ry="2.6" fill="#9D4A30" />
        </Badge>
      );
    case "recall":
      return (
        <Badge>
          {/* body */}
          <ellipse cx="38" cy="68" rx="18" ry="15" fill="#8C9CC6" />
          <ellipse cx="38" cy="71" rx="10" ry="9" fill="#B8C4E4" />
          {/* ears */}
          <ellipse cx="19" cy="44" rx="12" ry="15" fill="#A6B4DA" />
          <ellipse cx="19" cy="44" rx="7" ry="10" fill="#E2B5BE" />
          <ellipse cx="55" cy="42" rx="10" ry="13" fill="#A6B4DA" />
          <ellipse cx="55" cy="42" rx="5.6" ry="8.6" fill="#E2B5BE" />
          {/* head */}
          <circle cx="38" cy="40" r="15" fill="#9CAAD0" />
          <path d="M34 52 C32 60 36 68 42 68 C46 68 46 63 42 62" fill="none" stroke="#9CAAD0" strokeWidth="8" strokeLinecap="round" />
          <path d="M33 56 L28 60 M43 64 C46 64 47 66 46 68" fill="none" stroke={C.cream} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="38" r="2.4" fill={C.navy} />
          <circle cx="44" cy="38" r="2.4" fill={C.navy} />
          <circle cx="32.8" cy="37.2" r="0.9" fill={C.white} />
          <circle cx="44.8" cy="37.2" r="0.9" fill={C.white} />
          <circle cx="27" cy="43" r="3" fill="#E98A9E" opacity="0.45" />
          <circle cx="48" cy="43" r="3" fill="#E98A9E" opacity="0.45" />
          <path d="M27 54 Q38 62 49 52" fill="none" stroke={C.teal} strokeWidth="3.6" strokeLinecap="round" />
          {/* pocket watch */}
          <circle cx="69" cy="58" r="14" fill={C.gold} stroke={C.navy} strokeWidth="2.6" />
          <circle cx="69" cy="58" r="10" fill={C.cream} stroke={C.navy} strokeWidth="1.3" />
          <path d="M69 50 V58 L75 62" fill="none" stroke={C.navy} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="65" y="41" width="8" height="5" rx="2" fill={C.gold} stroke={C.navy} strokeWidth="1.6" />
          <path d="M69 42 V38" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="69" cy="37" r="2.4" fill={C.gold} stroke={C.navy} strokeWidth="1.2" />
          <ellipse cx="30" cy="82" rx="6" ry="2.6" fill="#6F7FA8" />
          <ellipse cx="48" cy="82" rx="6" ry="2.6" fill="#6F7FA8" />
        </Badge>
      );
    case "atlas":
      return (
        <Badge>
          {/* antlers */}
          <path d="M31 25 C25 22 22 15 26 12 M26 19 L20 15 M29 23 L23 24" fill="none" stroke={C.gold} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M49 25 C55 22 58 15 54 12 M54 19 L60 15 M51 23 L57 24" fill="none" stroke={C.gold} strokeWidth="3.6" strokeLinecap="round" />
          {/* body */}
          <ellipse cx="42" cy="68" rx="17" ry="15" fill="#8E623F" />
          <path d="M42 60 L50 64 L46 76 L42 70 L38 76 L34 64 Z" fill={C.cream} />
          <path d="M42 64 L45 66 L43.5 74 L42 70 L40.5 74 L39 66 Z" fill={C.teal} />
          {/* ears */}
          <ellipse cx="25" cy="34" rx="8" ry="5" fill="#A97951" transform="rotate(-28 25 34)" />
          <ellipse cx="59" cy="34" rx="8" ry="5" fill="#A97951" transform="rotate(28 59 34)" />
          {/* head */}
          <ellipse cx="42" cy="40" rx="15" ry="16" fill="#A97951" />
          <ellipse cx="42" cy="48" rx="9" ry="7.5" fill="#EAD8BD" />
          <circle cx="42" cy="45" r="3" fill={C.navy} />
          <path d="M42 48 V52 M39 52 Q42 55 45 52" fill="none" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          {/* reading glasses */}
          <circle cx="35" cy="38" r="6.4" fill="none" stroke={C.gold} strokeWidth="2.4" />
          <circle cx="49" cy="38" r="6.4" fill="none" stroke={C.gold} strokeWidth="2.4" />
          <path d="M28.6 37 L24 34 M55.4 37 L60 34 M41.4 38 H42.6" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="35" cy="38" r="2" fill={C.navy} />
          <circle cx="49" cy="38" r="2" fill={C.navy} />
          {/* indexed book */}
          <g transform="rotate(-4 72 66)">
            <path d="M58 54 C64 52 69 53 72 56 V78 C68 75 64 74 58 76 Z" fill={C.cream} stroke={C.navy} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M86 54 C80 52 75 53 72 56 V78 C76 75 80 74 86 76 Z" fill="#F1E6D0" stroke={C.navy} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M72 56 V78" stroke={C.navy} strokeWidth="2" />
            <path d="M62 61 H68 M62 66 H68 M76 61 H82 M76 66 H80" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
            <path d="M77 54 V46 L81 49 L85 46 V54 Z" fill={C.teal} stroke={C.navy} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          <ellipse cx="35" cy="82" rx="6" ry="2.8" fill="#6F4B2F" />
          <ellipse cx="49" cy="82" rx="6" ry="2.8" fill="#6F4B2F" />
        </Badge>
      );
    case "signal":
      return (
        <Badge>
          {/* body */}
          <ellipse cx="38" cy="68" rx="16" ry="15" fill="#E7DCC6" />
          <ellipse cx="38" cy="71" rx="9" ry="9" fill={C.cream} />
          {/* long ears */}
          <path d="M30 28 C22 20 19 8 24 6 C30 8 34 20 35 30 Z" fill="#E7DCC6" />
          <path d="M30 25 C25 19 23 11 25 9 C28 12 31 20 32 27 Z" fill="#E3A5A5" />
          <path d="M46 28 C54 20 57 8 52 6 C46 8 42 20 41 30 Z" fill="#E7DCC6" />
          <path d="M46 25 C51 19 53 11 51 9 C48 12 45 20 44 27 Z" fill="#E3A5A5" />
          {/* head */}
          <circle cx="38" cy="40" r="15" fill="#EFE6D4" />
          <ellipse cx="38" cy="47" rx="8" ry="6" fill={C.cream} />
          <circle cx="32" cy="38" r="2.3" fill={C.navy} />
          <circle cx="44" cy="38" r="2.3" fill={C.navy} />
          <circle cx="32.8" cy="37.2" r="0.8" fill={C.white} />
          <circle cx="44.8" cy="37.2" r="0.8" fill={C.white} />
          <path d="M36 44 L40 44 L38 47 Z" fill="#B9556B" />
          <path d="M38 47 Q35 51 33 49 M38 47 Q41 51 43 49" fill="none" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 45 L18 43 M24 48 L18 49 M52 45 L58 43 M52 48 L58 49" stroke={C.navy} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
          <circle cx="28" cy="45" r="2.6" fill="#E9A0A0" opacity="0.5" />
          {/* scarf */}
          <path d="M26 54 Q38 62 50 53" fill="none" stroke="#7E9A36" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M48 58 L55 66 L49 67 Z" fill="#7E9A36" />
          {/* signal flag */}
          <path d="M24 56 V76 L12 70 L24 65 Z" fill={C.teal} />
          <path d="M24 54 V82" stroke={C.cream} strokeWidth="2.4" strokeLinecap="round" />
          {/* telescope */}
          <g transform="rotate(-28 62 62)">
            <rect x="48" y="55" width="26" height="11" rx="3" fill={C.gold} stroke={C.navy} strokeWidth="2.2" />
            <rect x="72" y="52" width="12" height="17" rx="3" fill={C.teal} stroke={C.navy} strokeWidth="2.2" />
            <rect x="58" y="53" width="4" height="15" rx="1.5" fill={C.navy} opacity="0.55" />
            <rect x="83" y="54" width="4" height="13" rx="2" fill={C.cream} stroke={C.navy} strokeWidth="1.6" />
          </g>
          <ellipse cx="32" cy="82" rx="6" ry="2.6" fill="#C9BEAA" />
          <ellipse cx="46" cy="82" rx="6" ry="2.6" fill="#C9BEAA" />
        </Badge>
      );
    case "weaver":
      return (
        <Badge>
          {/* tail */}
          <path d="M22 72 C10 74 8 84 18 86 C22 82 24 78 28 78 Z" fill="#7A4E33" />
          {/* body */}
          <ellipse cx="38" cy="67" rx="16" ry="15" fill="#8C5B3C" />
          <ellipse cx="38" cy="70" rx="9" ry="9" fill="#EAD9BE" />
          {/* ears */}
          <circle cx="24" cy="28" r="5.4" fill="#7A4E33" />
          <circle cx="50" cy="28" r="5.4" fill="#7A4E33" />
          <circle cx="24" cy="28" r="2.6" fill="#D9A88E" />
          <circle cx="50" cy="28" r="2.6" fill="#D9A88E" />
          {/* head */}
          <circle cx="37" cy="40" r="16" fill="#966444" />
          <ellipse cx="37" cy="46" rx="10" ry="7.4" fill="#EAD9BE" />
          <circle cx="31" cy="38" r="2.4" fill={C.navy} />
          <circle cx="43" cy="38" r="2.4" fill={C.navy} />
          <circle cx="31.8" cy="37.2" r="0.8" fill={C.white} />
          <circle cx="43.8" cy="37.2" r="0.8" fill={C.white} />
          <path d="M33 44 L41 44 L37 48 Z" fill={C.navy} />
          <path d="M37 48 Q34 52 32 50 M37 48 Q40 52 42 50" fill="none" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M26 45 L19 43 M26 48 L19 50 M48 45 L55 43 M48 48 L55 50" stroke={C.navy} strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />
          {/* teal scarf */}
          <path d="M24 55 Q38 63 51 54" fill="none" stroke={C.teal} strokeWidth="4.4" strokeLinecap="round" />
          <path d="M49 59 L56 68 L50 69 Z" fill={C.teal} />
          {/* map board with human, handoff and agent threads */}
          <g transform="rotate(4 72 64)">
            <rect x="58" y="44" width="28" height="38" rx="4" fill={C.cream} stroke={C.navy} strokeWidth="2.4" />
            <rect x="62" y="48" width="20" height="30" rx="1.5" fill="#F4EAD4" />
            <path d="M66 73 C70 66 72 62 76 57 C79 54 78 52 76 51" fill="none" stroke={C.humanBlue} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M78 74 C75 68 72 65 68 56" fill="none" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2.5 3" />
            <path d="M64 54 C68 60 72 68 78 72" fill="none" stroke={C.teal} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="64" cy="54" r="3.4" fill={C.humanBlue} stroke={C.navy} strokeWidth="1.2" />
            <circle cx="78" cy="72" r="3.4" fill={C.teal} stroke={C.navy} strokeWidth="1.2" />
            <circle cx="77" cy="51" r="3" fill={C.gold} stroke={C.navy} strokeWidth="1.2" />
            <circle cx="66" cy="74" r="2.6" fill={C.gold} stroke={C.navy} strokeWidth="1.1" />
          </g>
          <ellipse cx="30" cy="82" rx="6" ry="2.6" fill="#6E452C" />
          <ellipse cx="46" cy="82" rx="6" ry="2.6" fill="#6E452C" />
        </Badge>
      );
    case "sentinel":
      return (
        <Badge>
          {/* tail */}
          <path d="M24 76 C12 78 10 86 22 87" fill="none" stroke="#9A7A52" strokeWidth="5" strokeLinecap="round" />
          {/* body */}
          <ellipse cx="38" cy="62" rx="15" ry="21" fill="#C9A578" />
          <ellipse cx="38" cy="66" rx="8" ry="13" fill="#F2E2C6" />
          {/* feet */}
          <ellipse cx="31" cy="83" rx="6" ry="2.8" fill="#8A6A45" />
          <ellipse cx="45" cy="83" rx="6" ry="2.8" fill="#8A6A45" />
          {/* ears */}
          <circle cx="25" cy="27" r="4.8" fill="#8A6A45" />
          <circle cx="51" cy="27" r="4.8" fill="#8A6A45" />
          <circle cx="25" cy="27" r="2.1" fill="#E8B7A8" />
          <circle cx="51" cy="27" r="2.1" fill="#E8B7A8" />
          {/* head */}
          <ellipse cx="38" cy="34" rx="15" ry="13.5" fill="#D4B185" />
          {/* meerkat eye patches */}
          <ellipse cx="32" cy="34" rx="5" ry="6" fill="#6E5334" />
          <ellipse cx="44" cy="34" rx="5" ry="6" fill="#6E5334" />
          <circle cx="32" cy="34" r="2.2" fill={C.navy} />
          <circle cx="44" cy="34" r="2.2" fill={C.navy} />
          <circle cx="32.8" cy="33.2" r="0.8" fill={C.white} />
          <circle cx="44.8" cy="33.2" r="0.8" fill={C.white} />
          {/* muzzle */}
          <ellipse cx="38" cy="42" rx="8" ry="5.4" fill="#F2E2C6" />
          <ellipse cx="38" cy="39.6" rx="2.6" ry="2" fill={C.navy} />
          <path d="M38 41.6 V44 M34 45 Q38 48 42 45" fill="none" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          {/* teal collar and whistle */}
          <path d="M25 52 Q38 59 51 52" fill="none" stroke={C.teal} strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="38" cy="58.5" r="4" fill={C.gold} stroke={C.navy} strokeWidth="1.5" />
          <circle cx="38" cy="58.5" r="1.4" fill={C.navy} />
          {/* alert lantern */}
          <path d="M68 43 C68 35 78 35 78 43" fill="none" stroke={C.navy} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="62" y="43" width="22" height="27" rx="4" fill={C.gold} stroke={C.navy} strokeWidth="2.2" />
          <rect x="65" y="48" width="16" height="17" rx="2" fill={C.cream} />
          <circle cx="73" cy="56.5" r="5" fill="#F0A04B" stroke={C.navy} strokeWidth="1.4" />
          <path d="M60 48 L57 45 M86 48 L89 45" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
          <path d="M66 71 H80" stroke={C.navy} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </Badge>
      );
    case "meter":
      return (
        <Badge>
          {/* earth mound */}
          <path d="M22 82 Q27 75 34 76 Q43 75 50 82 Z" fill="#B7A48A" />
          {/* body */}
          <ellipse cx="34" cy="68" rx="18" ry="15" fill="#5E6D8C" />
          <ellipse cx="34" cy="71" rx="9" ry="8.5" fill="#9AA6C2" />
          {/* ears */}
          <circle cx="20" cy="30" r="5" fill="#4E5C7A" />
          <circle cx="48" cy="30" r="5" fill="#4E5C7A" />
          <circle cx="20" cy="30" r="2.2" fill="#C9A9A0" />
          <circle cx="48" cy="30" r="2.2" fill="#C9A9A0" />
          {/* head */}
          <circle cx="34" cy="40" r="16" fill="#68789A" />
          {/* happy eyes */}
          <path d="M25 38 Q28 35 31 38 M37 38 Q40 35 43 38" fill="none" stroke={C.navy} strokeWidth="2" strokeLinecap="round" />
          {/* pink nose and smile */}
          <ellipse cx="34" cy="45" rx="4.4" ry="3.6" fill="#E8909A" stroke={C.navy} strokeWidth="1.2" />
          <path d="M34 48.6 V51 M30 51 Q34 54 38 51" fill="none" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" />
          {/* whiskers */}
          <path d="M22 46 L15 44 M22 49 L15 51 M46 46 L53 44 M46 49 L53 51" stroke={C.navy} strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />
          <circle cx="24" cy="47" r="2.2" fill="#E8B7A8" opacity="0.5" />
          {/* three signal bars */}
          <rect x="57" y="72" width="5" height="9" rx="1.5" fill={C.teal} />
          <rect x="64" y="68" width="5" height="13" rx="1.5" fill={C.gold} />
          <rect x="71" y="64" width="5" height="17" rx="1.5" fill="#D76A4A" />
          {/* brass dial gauge */}
          <circle cx="68" cy="52" r="16" fill={C.gold} stroke={C.navy} strokeWidth="2.6" />
          <circle cx="68" cy="52" r="11" fill={C.cream} stroke={C.navy} strokeWidth="1.3" />
          <path d="M68 43 V45 M76 52 H74 M68 60 V58 M60 52 H62" stroke={C.navy} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
          <path d="M68 52 L75 45" stroke="#D76A4A" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="68" cy="52" r="2.5" fill={C.navy} />
          {/* paws and feet */}
          <ellipse cx="50" cy="60" rx="6" ry="4" fill="#4E5C7A" transform="rotate(-20 50 60)" />
          <ellipse cx="27" cy="82" rx="6" ry="2.6" fill="#4E5C7A" />
          <ellipse cx="41" cy="82" rx="6" ry="2.6" fill="#4E5C7A" />
        </Badge>
      );
    case "verifier":
      return (
        <Badge>
          {/* shell */}
          <ellipse cx="38" cy="68" rx="25" ry="17" fill="#6E539E" />
          <ellipse cx="38" cy="66" rx="20" ry="13" fill="#8B6FB8" />
          <path d="M27 60 L38 54 L49 60 L45 72 H31 Z" fill="none" stroke={C.gold} strokeWidth="2" opacity="0.8" />
          <path d="M38 54 V72 M27 60 L31 72 M49 60 L45 72" stroke={C.gold} strokeWidth="1.6" opacity="0.65" />
          <path d="M16 74 H60" stroke={C.gold} strokeWidth="3" strokeLinecap="round" opacity="0.75" />
          {/* neck + head */}
          <path d="M33 54 C31 44 31 38 33 32" fill="none" stroke="#C7D3A7" strokeWidth="11" strokeLinecap="round" />
          <circle cx="35" cy="30" r="13" fill="#C7D3A7" />
          <circle cx="30" cy="28" r="2.3" fill={C.navy} />
          <circle cx="40" cy="28" r="2.3" fill={C.navy} />
          <circle cx="30.8" cy="27.2" r="0.8" fill={C.white} />
          <circle cx="40.8" cy="27.2" r="0.8" fill={C.white} />
          <path d="M32 35 Q35 38 38 35" fill="none" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="25" cy="33" r="2.6" fill="#E59A9A" opacity="0.5" />
          <circle cx="45" cy="33" r="2.6" fill="#E59A9A" opacity="0.5" />
          {/* spectacles */}
          <circle cx="30" cy="28" r="5" fill="none" stroke={C.gold} strokeWidth="1.8" />
          <circle cx="40" cy="28" r="5" fill="none" stroke={C.gold} strokeWidth="1.8" />
          {/* seal + ribbons */}
          <g>
            <path d="M66 60 L62 78 L70 74 L76 80 L75 60 Z" fill={C.teal} stroke={C.navy} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M72 60 L68 76 L74 73 L78 78 L79 60 Z" fill="#D76A4A" stroke={C.navy} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="71" cy="50" r="12" fill={C.gold} stroke={C.navy} strokeWidth="2.4" />
            <circle cx="71" cy="50" r="7.4" fill={C.cream} stroke={C.navy} strokeWidth="1.2" />
            <path d="M67.8 50 l2.4 2.4 l4.2 -4.6" fill="none" stroke={C.teal} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <ellipse cx="26" cy="83" rx="6" ry="2.6" fill="#A8B68C" />
          <ellipse cx="48" cy="83" rx="6" ry="2.6" fill="#A8B68C" />
        </Badge>
      );
    case "companion":
      return (
        <Badge>
          {/* body */}
          <ellipse cx="38" cy="68" rx="17" ry="15" fill="#9A6C42" />
          {/* head */}
          <ellipse cx="38" cy="39" rx="19" ry="16" fill="#AB7A4D" />
          <circle cx="23" cy="24" r="5" fill="#8A5D38" />
          <circle cx="51" cy="22" r="5" fill="#8A5D38" />
          <circle cx="23" cy="24" r="2.4" fill="#D9A88E" />
          <circle cx="51" cy="22" r="2.4" fill="#D9A88E" />
          {/* calm muzzle */}
          <ellipse cx="42" cy="45" rx="13" ry="10" fill="#D9BE9B" />
          <ellipse cx="36" cy="43" rx="2.4" ry="1.8" fill={C.navy} />
          <ellipse cx="48" cy="43" rx="2.4" ry="1.8" fill={C.navy} />
          <path d="M38 49 Q42 53 46 49" fill="none" stroke={C.navy} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="28" cy="35" r="2.6" fill={C.navy} />
          <circle cx="50" cy="34" r="2.6" fill={C.navy} />
          <circle cx="28.9" cy="34.1" r="0.9" fill={C.white} />
          <circle cx="50.9" cy="34.1" r="0.9" fill={C.white} />
          <circle cx="22" cy="42" r="3" fill="#E59A8A" opacity="0.45" />
          <circle cx="56" cy="41" r="3" fill="#E59A8A" opacity="0.45" />
          {/* teal scarf */}
          <path d="M24 55 Q38 63 52 54" fill="none" stroke={C.teal} strokeWidth="4.4" strokeLinecap="round" />
          {/* pencil behind ear */}
          <path d="M57 30 L66 21" stroke={C.gold} strokeWidth="4" strokeLinecap="round" />
          <path d="M66 21 L70 17 L67 23 Z" fill={C.cream} stroke={C.navy} strokeWidth="1.2" />
          {/* blueprint with approved blocks */}
          <g transform="rotate(5 73 65)">
            <rect x="58" y="46" width="29" height="32" rx="3" fill={C.cream} stroke={C.navy} strokeWidth="2.4" />
            <rect x="62" y="50" width="21" height="24" rx="1.5" fill="#EAF3F2" />
            <path d="M62 58 H83 M62 66 H83 M69 50 V74 M76 50 V74" stroke="#9FC5C2" strokeWidth="1" opacity="0.8" />
            <rect x="64" y="52" width="9" height="6" rx="1.5" fill={C.gold} stroke={C.navy} strokeWidth="1.3" />
            <rect x="74" y="60" width="8" height="6" rx="1.5" fill={C.teal} stroke={C.navy} strokeWidth="1.3" />
            <rect x="64" y="66" width="9" height="6" rx="1.5" fill={C.humanBlue} stroke={C.navy} strokeWidth="1.3" />
            <path d="M74 68 L80 71 L74 74 Z" fill={C.gold} stroke={C.navy} strokeWidth="1.2" />
          </g>
          <ellipse cx="31" cy="82" rx="6" ry="2.8" fill="#7A5434" />
          <ellipse cx="47" cy="82" rx="6" ry="2.8" fill="#7A5434" />
        </Badge>
      );
    case "bridge":
      return (
        <Badge>
          {/* body */}
          <ellipse cx="36" cy="68" rx="17" ry="15" fill="#6F96B5" />
          <ellipse cx="36" cy="71" rx="9" ry="9" fill="#D7E6EF" />
          {/* head */}
          <circle cx="34" cy="38" r="16" fill="#7EA6C4" />
          <ellipse cx="34" cy="45" rx="11" ry="8" fill="#D7E6EF" />
          <circle cx="27" cy="36" r="2.8" fill={C.navy} />
          <circle cx="41" cy="36" r="2.8" fill={C.navy} />
          <circle cx="28" cy="35" r="1" fill={C.white} />
          <circle cx="42" cy="35" r="1" fill={C.white} />
          <ellipse cx="34" cy="42" rx="3" ry="2.2" fill={C.navy} />
          <path d="M34 44 V47 M30 47 Q34 50 38 47" fill="none" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 45 L17 43 M24 48 L17 50 M44 45 L51 43 M44 48 L51 50" stroke={C.navy} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
          {/* sailor collar */}
          <path d="M23 53 Q34 61 45 52" fill="none" stroke={C.gold} strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="34" cy="59" r="3" fill={C.teal} stroke={C.navy} strokeWidth="1.4" />
          {/* two linked rings: blue for people, teal for agents */}
          <circle cx="63" cy="54" r="11" fill="none" stroke={C.humanBlue} strokeWidth="5" />
          <circle cx="77" cy="54" r="11" fill="none" stroke={C.teal} strokeWidth="5" />
          <circle cx="70" cy="54" r="3" fill={C.gold} stroke={C.navy} strokeWidth="1.4" />
          {/* key card */}
          <g transform="rotate(-8 65 74)">
            <rect x="52" y="66" width="26" height="16" rx="4" fill={C.cream} stroke={C.navy} strokeWidth="2" />
            <rect x="56" y="70" width="8" height="7" rx="1.5" fill={C.gold} stroke={C.navy} strokeWidth="1.2" />
            <path d="M67 71 H75 M67 75 H72 M67 79 H70" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          </g>
          <ellipse cx="30" cy="82" rx="6" ry="2.6" fill="#587F9E" />
          <ellipse cx="44" cy="82" rx="6" ry="2.6" fill="#587F9E" />
        </Badge>
      );
    case "steward":
      return (
        <Badge>
          {/* mane */}
          <circle cx="36" cy="36" r="23" fill="#C98A2E" />
          {Array.from({ length: 10 }).map((_, index) => {
            const angle = (index * Math.PI * 2) / 10;
            return (
              <circle
                key={index}
                cx={36 + Math.cos(angle) * 21}
                cy={36 + Math.sin(angle) * 21}
                r="6.6"
                fill="#D99A3E"
              />
            );
          })}
          {/* jacket and tie */}
          <path d="M20 66 Q22 56 36 56 Q50 56 52 66 L54 82 H18 Z" fill={C.navySoft} />
          <path d="M36 58 L42 62 L38 76 L36 68 L34 76 L30 62 Z" fill={C.cream} />
          <path d="M36 62 L40 64 L37 74 L36 68 L35 74 L32 64 Z" fill={C.teal} />
          {/* ears */}
          <circle cx="22" cy="22" r="6.4" fill="#C98A2E" />
          <circle cx="50" cy="22" r="6.4" fill="#C98A2E" />
          <circle cx="22" cy="22" r="3.2" fill="#E8B58E" />
          <circle cx="50" cy="22" r="3.2" fill="#E8B58E" />
          {/* face */}
          <circle cx="36" cy="37" r="15" fill="#F1D3A2" />
          <ellipse cx="36" cy="44" rx="8" ry="6.4" fill={C.cream} />
          <circle cx="30" cy="35" r="2.3" fill={C.navy} />
          <circle cx="42" cy="35" r="2.3" fill={C.navy} />
          <circle cx="30.8" cy="34.2" r="0.8" fill={C.white} />
          <circle cx="42.8" cy="34.2" r="0.8" fill={C.white} />
          <path d="M36 39 L32.5 43 H39.5 Z" fill={C.navy} />
          <path d="M36 43 V45 M33 46 Q36 49 39 46" fill="none" stroke={C.navy} strokeWidth="1.6" strokeLinecap="round" />
          {/* shield with seal */}
          <path d="M60 44 L82 44 L82 62 C82 72 72 79 71 80 C70 79 60 72 60 62 Z" fill={C.cream} stroke={C.navy} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M65 50 H77" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
          <path d="M68.5 59 l3.5 3.6 l6.5 -7" fill="none" stroke={C.teal} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* keyring */}
          <circle cx="59" cy="72" r="5.4" fill="none" stroke={C.gold} strokeWidth="2.4" />
          <path d="M55 76 L50 82 M51 80 L48 78 M53 78 L50 76" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
        </Badge>
      );
  }
}

export function ProofCrewCharacter({
  name,
  size = 48,
  className,
  decorative = false,
}: {
  name: WildworkerName;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const meta = CREW_META[name];
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${meta.name} — ${meta.role}`}
      aria-hidden={decorative ? true : undefined}
    >
      {decorative ? null : <title>{`${meta.name} — ${meta.role}`}</title>}
      <Art id={name} />
    </svg>
  );
}

/** Small caption row used beside a character inside the product. */
export function ProofCrewNote({
  name,
  children,
  className,
}: {
  name: WildworkerName;
  children: React.ReactNode;
  className?: string;
}) {
  const meta = CREW_META[name];
  return (
    <div className={cn("flex items-start gap-3 rounded-xl border border-border/70 bg-card p-3.5", className)}>
      <ProofCrewCharacter name={name} size={40} />
      <div className="min-w-0">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
          {meta.name} · {meta.role}
        </p>
        <div className="mt-1 text-xs leading-5 text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
