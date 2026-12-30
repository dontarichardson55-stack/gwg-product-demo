import { useId, type CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import logo from "../../assets/logo.svg";
import { ProofCrewCharacter, type WildworkerName } from "./proofCrew";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";
import { SUITE_CREW_AT_WORK } from "../../data/wildworkSuite";

/**
 * Header world scene for Wild Work Galaxy.
 *
 * The landing header opens on the make-believe world the Wildworkers live in:
 * a sunlit sky, soft clouds, rolling hills, landmarks, and the new ringed-world
 * logo in the centre. All 24 Wildworkers — ten realm workers and fourteen suite
 * specialists — sit in two rings around the logo lockup. The scene is drawn in
 * code with our own characters and palettes; no third-party art is used.
 *
 * The parent card keeps the colored scene; the rest of the landing page stays
 * white.
 */

const REALM_CREW = new Map(CREW_AT_WORK.map((crew) => [crew.id, crew]));
const SUITE_CREW = new Map(SUITE_CREW_AT_WORK.map((crew) => [crew.id, crew]));

/** Alternating realm and suite workers keep both wings balanced around the centre. */
const HERO_ORDER: readonly WildworkerName[] = [
  "dub",
  "gauge",
  "doer",
  "compass",
  "coach",
  "forge",
  "gapz",
  "sage",
  "stan",
  "recall",
  "proofer",
  "atlas",
  "sig",
  "signal",
  "handy",
  "weaver",
  "tally",
  "sentinel",
  "scout",
  "meter",
  "verifier",
  "steward",
  "companion",
  "bridge",
];

/** Two rings on every width: 14 outer worlds and 10 inner worlds. */
const OUTER_RING_COUNT = 14;
const INNER_RING_COUNT = 10;

type HeroWorker = {
  id: WildworkerName;
  kind: "realm" | "suite";
  name: string;
  role: string;
  code: string;
  palette: { sky1: string; sky2: string; accent: string; ink: string };
};

const HERO_WORKERS: readonly HeroWorker[] = HERO_ORDER.map((id) => {
  const realm = REALM_CREW.get(id as never);
  const suite = SUITE_CREW.get(id as never);
  const crew = realm ?? suite;
  if (!crew) throw new Error(`No Wildwork header data exists for ${id}`);
  const index = realm
    ? CREW_AT_WORK.findIndex((entry) => entry.id === id)
    : SUITE_CREW_AT_WORK.findIndex((entry) => entry.id === id);
  return {
    id,
    kind: realm ? "realm" : "suite",
    name: crew.name,
    role: crew.role,
    code: `${realm ? "D" : "S"}${String(index + 1).padStart(2, "0")}`,
    palette: crew.palette,
  };
});

/** Star positions in the 1200 × 520 scene viewBox, kept clear of the logo card. */
const STARS: ReadonlyArray<{ x: number; y: number; s: number; o: number }> = [
  { x: 54, y: 42, s: 0.7, o: 0.9 },
  { x: 214, y: 58, s: 0.55, o: 0.75 },
  { x: 318, y: 30, s: 0.85, o: 0.85 },
  { x: 402, y: 86, s: 0.6, o: 0.8 },
  { x: 470, y: 46, s: 0.5, o: 0.7 },
  { x: 742, y: 50, s: 0.6, o: 0.8 },
  { x: 836, y: 92, s: 0.8, o: 0.9 },
  { x: 906, y: 40, s: 0.55, o: 0.7 },
  { x: 982, y: 130, s: 0.6, o: 0.75 },
  { x: 1142, y: 154, s: 0.7, o: 0.85 },
  { x: 1132, y: 36, s: 0.5, o: 0.65 },
  { x: 42, y: 186, s: 0.55, o: 0.7 },
  { x: 268, y: 134, s: 0.6, o: 0.75 },
  { x: 356, y: 198, s: 0.45, o: 0.6 },
  { x: 858, y: 196, s: 0.5, o: 0.65 },
  { x: 924, y: 262, s: 0.55, o: 0.65 },
  { x: 284, y: 268, s: 0.5, o: 0.6 },
  { x: 1160, y: 260, s: 0.5, o: 0.6 },
];

const FULL_CREW_LABEL =
  "Illustrated Wild Work Galaxy header: the ringed-world logo sits in a sunlit world of hills and clouds while ten realm workers and fourteen suite specialists orbit it.";

export function WildworkHeroScene() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const starId = `hw-star-${uid}`;
  const glowId = `hw-glow-${uid}`;
  const skyId = `hw-sky-${uid}`;
  const moonId = `hw-moon-${uid}`;

  return (
    <div className="gx2-hw" role="img" aria-label={FULL_CREW_LABEL}>
      <svg
        className="gx2-hw__art"
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7D49B" />
            <stop offset="46%" stopColor="#FBE7C1" />
            <stop offset="100%" stopColor="#D6EEE4" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="44%" r="62%">
            <stop offset="0%" stopColor="#FFFDF6" stopOpacity="0.96" />
            <stop offset="42%" stopColor="#FFF6DD" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FFEDC2" stopOpacity="0" />
          </radialGradient>
          <path
            id={starId}
            d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
          />
          <mask id={moonId}>
            <rect width="1200" height="520" fill="#000" />
            <circle cx="1068" cy="88" r="25" fill="#fff" />
            <circle cx="1081" cy="79" r="21" fill="#000" />
          </mask>
        </defs>

        {/* Sky and sun glow */}
        <rect width="1200" height="520" fill={`url(#${skyId})`} />
        <rect width="1200" height="520" fill={`url(#${glowId})`} />

        {/* Stars */}
        {STARS.map((star, index) => (
          <use
            key={index}
            href={`#${starId}`}
            transform={`translate(${star.x} ${star.y}) scale(${star.s})`}
            fill={index % 4 === 0 ? "#15786F" : "#FFFDF8"}
            opacity={star.o}
          />
        ))}

        {/* Neighbouring planet on the left, ringed like the logo */}
        <g transform="rotate(-16 128 98)">
          <ellipse
            cx="128"
            cy="98"
            rx="50"
            ry="15"
            fill="none"
            stroke="#17233D"
            strokeWidth="3"
            opacity="0.5"
            strokeDasharray="5 7"
          />
        </g>
        <circle cx="128" cy="98" r="25" fill="#EFBF3E" />
        <path
          d="M128 73c-4 6-9 10-16 13"
          stroke="#FBE7B2"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="117" cy="96" r="3" fill="#17233D" />
        <circle cx="135" cy="96" r="3" fill="#17233D" />
        <path
          d="M119 107c4 4 14 4 18 0"
          stroke="#17233D"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="66" cy="140" r="7" fill="#15786F" />

        {/* Crescent moon on the right */}
        <rect width="1200" height="520" fill="#FFFDF8" mask={`url(#${moonId})`} opacity="0.94" />

        {/* Soft clouds */}
        <g fill="#FFFDF8" opacity="0.72">
          <circle cx="206" cy="174" r="18" />
          <circle cx="232" cy="162" r="24" />
          <circle cx="262" cy="176" r="16" />
          <rect x="206" y="172" width="72" height="20" rx="10" />
        </g>
        <g fill="#FFFDF8" opacity="0.62">
          <circle cx="916" cy="148" r="16" />
          <circle cx="940" cy="138" r="21" />
          <circle cx="966" cy="150" r="14" />
          <rect x="916" y="146" width="64" height="18" rx="9" />
        </g>
        <g fill="#FFFDF8" opacity="0.55">
          <circle cx="330" cy="236" r="12" />
          <circle cx="350" cy="227" r="16" />
          <circle cx="372" cy="237" r="11" />
          <rect x="330" y="234" width="53" height="14" rx="7" />
        </g>

        {/* Two visible orbits that match the worker rings */}
        <g fill="none" stroke="#17233D" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="3 11" strokeLinecap="round">
          <ellipse cx="600" cy="260" rx="516" ry="203" />
          <ellipse cx="600" cy="260" rx="324" ry="127" />
        </g>

        {/* Rolling hills */}
        <path
          d="M0 356 C 120 318 220 330 330 356 C 470 388 560 336 700 344 C 840 352 930 380 1030 366 C 1110 354 1160 338 1200 330 V 520 H 0 Z"
          fill="#B9E3D9"
        />
        <path
          d="M0 408 C 140 372 260 388 390 414 C 520 440 640 392 800 400 C 960 408 1060 436 1200 410 V 520 H 0 Z"
          fill="#7FCDBD"
        />
        <path
          d="M0 458 C 160 430 320 448 470 468 C 640 490 760 448 920 452 C 1060 456 1140 472 1200 464 V 520 H 0 Z"
          fill="#3D9A8D"
        />

        {/* A pale winding path towards the logo */}
        <path
          d="M600 322 C 590 372 566 410 524 452 C 500 476 476 496 452 516 L 512 516 C 534 496 556 474 576 446 C 602 410 616 370 618 324 Z"
          fill="#FFFDF8"
          opacity="0.5"
        />

        {/* Left landmark: a small grove and village */}
        <g>
          <rect x="84" y="368" width="7" height="20" rx="3" fill="#17233D" />
          <circle cx="87" cy="356" r="17" fill="#15786F" />
          <circle cx="77" cy="366" r="11" fill="#2A9D8F" />
          <rect x="126" y="374" width="6" height="16" rx="3" fill="#17233D" />
          <circle cx="129" cy="364" r="14" fill="#EFBF3E" />
          <rect x="160" y="358" width="28" height="22" rx="3" fill="#FFFDF8" />
          <path d="M156 360 L174 344 L192 360 Z" fill="#15786F" />
          <rect x="170" y="368" width="8" height="12" rx="1.5" fill="#17233D" />
          <rect x="200" y="366" width="22" height="18" rx="3" fill="#FFFDF8" />
          <path d="M197 368 L211 355 L225 368 Z" fill="#EFBF3E" />
          <rect x="209" y="374" width="6" height="10" rx="1.5" fill="#17233D" />
        </g>

        {/* Right landmark: quiet peaks */}
        <g>
          <path d="M1004 388 L1052 306 L1100 388 Z" fill="#2F8F84" />
          <path d="M1038 330 L1052 306 L1066 330 L1057 338 L1052 328 L1046 336 Z" fill="#FFFDF8" />
          <path d="M1068 394 L1120 326 L1170 394 Z" fill="#24766E" />
          <path d="M1108 344 L1120 326 L1132 344 L1125 350 L1120 342 L1114 348 Z" fill="#FFFDF8" />
        </g>

        {/* Small sailboat on the low water */}
        <g transform="translate(742 478)">
          <path d="M0 0 H44 L36 10 H8 Z" fill="#17233D" />
          <path d="M22 -26 V -4" stroke="#17233D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M22 -26 L38 -8 H22 Z" fill="#FFFDF8" />
          <path d="M20 -20 L10 -8 H20 Z" fill="#EFBF3E" />
        </g>
      </svg>

      <div className="gx2-hw__center">
        <span className="gx2-hw__ribbon">
          <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
          World of Workers
        </span>
        <div className="gx2-hw__brand">
          <span className="gx2-hw__emblem">
            <img src={logo} alt="" width={56} height={56} />
          </span>
          <span className="gx2-hw__brandtype">
            <strong>Wild Work Galaxy</strong>
            <small>Workforce development</small>
          </span>
        </div>
      </div>

      <div className="gx2-hw__workers" aria-hidden="true">
        {HERO_WORKERS.map((worker, index) => {
          const onOuterRing = index < OUTER_RING_COUNT;
          const count = onOuterRing ? OUTER_RING_COUNT : INNER_RING_COUNT;
          const ringIndex = onOuterRing ? index : index - OUTER_RING_COUNT;
          const angle = ((-90 + ((ringIndex + (onOuterRing ? 0 : 0.5)) * 360) / count) * Math.PI) / 180;
          const x = 50 + (onOuterRing ? 43 : 32) * Math.cos(angle);
          const y = 50 + (onOuterRing ? 39 : 24.5) * Math.sin(angle);
          return (
            <div
              key={worker.id}
              className={`gx2-hw__world gx2-hw__world--${worker.kind}`}
              style={
                {
                  "--x": `${x.toFixed(2)}%`,
                  "--y": `${y.toFixed(2)}%`,
                  "--sky1": worker.palette.sky1,
                  "--sky2": worker.palette.sky2,
                  "--accent": worker.palette.accent,
                  "--delay": `${(-index * 0.45).toFixed(2)}s`,
                } as CSSProperties
              }
              title={`${worker.name} · ${worker.role}`}
            >
              <span className="gx2-hw__orb">
                <ProofCrewCharacter name={worker.id} size={48} decorative />
              </span>
              <span className="gx2-hw__code">{worker.code}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
