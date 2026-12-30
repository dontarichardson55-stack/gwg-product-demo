import { cn } from "../../lib/utils";
import type { PersonalWorkerCharacter } from "../../convex/workerPersonalizationPolicy";

/**
 * GWG Wildwork — the ten department realm characters.
 *
 * Design rules (all characters):
 * - flat vector, no shadows, no gradients
 * - dark navy and gold with one teal accent (blue and teal flags on Relay)
 * - round shapes that still read at favicon size
 * - one signature prop each
 *
 * Rule of use: all ten Wildwork characters appear on the public landing page
 * as GWG's department workers, each with its fixed foundation. The guest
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

/** One source for the ten character ids: workerPersonalizationPolicy.ts. */
export type ProofCrewName = PersonalWorkerCharacter;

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

function Art({ id }: { id: ProofCrewName }) {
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
  }
}

export function ProofCrewCharacter({
  name,
  size = 48,
  className,
  decorative = false,
}: {
  name: ProofCrewName;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const meta = PROOF_CREW[name];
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
  name: ProofCrewName;
  children: React.ReactNode;
  className?: string;
}) {
  const meta = PROOF_CREW[name];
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
