import { useId, useState } from "react";
import { CheckCircle2, Link2, MessageSquareText } from "lucide-react";
import { TEAM } from "../../data/pyxis";
import { PROOF_CREW, type ProofCrewName } from "./proofCrew";
import { PyxisPortrait } from "./PyxisPortraits";

/**
 * Team room: a new interactive view where the Wild Workers stand in the room
 * with real teammates. Pick a moment (ask, hand off, write a rule) and the
 * scene, the workbench and the conversation change together. No bubble
 * portraits in frames: the characters share the floor with the people.
 */

const EDGE = "#33284f";
const EYE = "#231d33";
const INK = "#1f2e33";
const PAPER = "#FFFDF6";
const SANS = "'Inter', 'Helvetica Neue', Arial, sans-serif";

type PersonLook = "maya" | "sam" | "priya" | "patel";

type RoomPerson = { readonly name: string; readonly role: string; readonly look: PersonLook };

type RoomLine = {
  readonly from: "person" | "worker";
  readonly who: string;
  readonly text: string;
  readonly chip?: string;
  readonly workerId?: ProofCrewName;
};

type RoomMoment = {
  readonly id: string;
  readonly tab: string;
  readonly worker: ProofCrewName;
  readonly workerName: string;
  readonly title: string;
  readonly body: string;
  readonly people: readonly [RoomPerson, RoomPerson];
  readonly quotes: readonly [string, string, string];
  readonly lines: readonly RoomLine[];
  readonly outcome: string;
};

type Look = {
  skin: [string, string, string];
  hair: string;
  hairLight: string;
  shirt: [string, string, string];
  style: "bun" | "curls" | "long" | "short";
  kind: "blazer" | "sweater" | "shirt" | "vest";
  glasses?: boolean;
  lips?: string;
};

const LOOKS: Record<PersonLook, Look> = {
  maya: {
    skin: ["#FCE2C8", "#EBBB90", "#C98C62"],
    hair: "#2E2438",
    hairLight: "#4A3B5C",
    shirt: ["#4FB8AE", "#22958C", "#0F5F57"],
    style: "bun",
    kind: "blazer",
  },
  sam: {
    skin: ["#FDE8D4", "#F3C7A2", "#D49B72"],
    hair: "#5C3B27",
    hairLight: "#7E563B",
    shirt: ["#F8D877", "#EBB53B", "#BE8D22"],
    style: "curls",
    kind: "sweater",
    glasses: true,
  },
  priya: {
    skin: ["#F7D2AD", "#DBA475", "#B47C50"],
    hair: "#241C30",
    hairLight: "#43345A",
    shirt: ["#F4A07F", "#E8835E", "#BD5C38"],
    style: "long",
    kind: "shirt",
  },
  patel: {
    skin: ["#F9DEC5", "#E5B891", "#C08D64"],
    hair: "#6C7079",
    hairLight: "#9EA4AE",
    shirt: ["#A6CDB0", "#6FA983", "#477C5B"],
    style: "short",
    kind: "vest",
    glasses: true,
  },
};

const PERSON_SCALE = 1.3;
const FLOOR_Y = 392;

/** One teammate, drawn as a soft clay figure in local 120 x 178 units. */
function Person({ x, look, u }: { x: number; look: PersonLook; u: string }) {
  const L = LOOKS[look];
  const sg = `${u}-skin-${look}`;
  const bg = `${u}-shirt-${look}`;
  return (
    <g transform={`translate(${x - 60 * PERSON_SCALE} ${FLOOR_Y - 178 * PERSON_SCALE}) scale(${PERSON_SCALE})`}>
      <defs>
        <radialGradient id={sg} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor={L.skin[0]} />
          <stop offset="0.6" stopColor={L.skin[1]} />
          <stop offset="1" stopColor={L.skin[2]} />
        </radialGradient>
        <radialGradient id={bg} cx="36%" cy="24%" r="86%">
          <stop offset="0" stopColor={L.shirt[0]} />
          <stop offset="0.62" stopColor={L.shirt[1]} />
          <stop offset="1" stopColor={L.shirt[2]} />
        </radialGradient>
      </defs>
      {/* shadow, legs, shoes */}
      <ellipse cx="60" cy="176" rx="30" ry="5.4" fill={EDGE} opacity="0.12" />
      <rect x="45" y="130" width="13" height="39" rx="5.5" fill="#3E4C5C" stroke={EDGE} strokeWidth="2.2" />
      <rect x="62" y="130" width="13" height="39" rx="5.5" fill="#3E4C5C" stroke={EDGE} strokeWidth="2.2" />
      <ellipse cx="50" cy="170.5" rx="9.4" ry="5.4" fill="#2B2338" stroke={EDGE} strokeWidth="2.2" />
      <ellipse cx="70" cy="170.5" rx="9.4" ry="5.4" fill="#2B2338" stroke={EDGE} strokeWidth="2.2" />

      {/* long hair behind the shoulders */}
      {L.style === "long" ? (
        <path
          d="M35 46 C32 16 88 16 85 46 L89 96 C80 92 76 78 77 56 L43 56 C44 78 40 92 31 96 Z"
          fill={L.hair}
          stroke={EDGE}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      ) : null}

      {/* neck */}
      <rect x="52" y="62" width="16" height="18" rx="6" fill={L.skin[1]} />

      {/* arms behind torso edge */}
      <path d="M31 92 C19 102 17 118 21 131" fill="none" stroke={L.shirt[2]} strokeWidth="11.5" strokeLinecap="round" />
      <circle cx="22" cy="134" r="7.4" fill={L.skin[1]} stroke={EDGE} strokeWidth="2" />
      <path d="M89 92 C101 102 103 118 99 131" fill="none" stroke={L.shirt[2]} strokeWidth="11.5" strokeLinecap="round" />
      <circle cx="98" cy="134" r="7.4" fill={L.skin[1]} stroke={EDGE} strokeWidth="2" />

      {/* torso */}
      <path
        d="M60 74 C81 74 94 90 94 114 C94 134 85 144 60 144 C35 144 26 134 26 114 C26 90 39 74 60 74 Z"
        fill={`url(#${bg})`}
        stroke={EDGE}
        strokeWidth="2.4"
      />
      <path d="M40 84 C36 96 35 106 36 114" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.35" />

      {/* clothes */}
      {L.kind === "blazer" ? (
        <>
          <path d="M50 76 L60 100 L70 76 Z" fill="#FFF8EC" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M50 76 L55 104 M70 76 L65 104" fill="none" stroke={EDGE} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="60" cy="112" r="2.6" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.2" />
          <circle cx="60" cy="124" r="2.6" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.2" />
        </>
      ) : null}
      {L.kind === "sweater" ? (
        <>
          <path d="M44 78 Q60 90 76 78" fill="none" stroke={L.shirt[0]} strokeWidth="5.4" strokeLinecap="round" />
          <path d="M29 112 H91 M31 124 H89" stroke={L.shirt[0]} strokeWidth="4.4" strokeLinecap="round" opacity="0.75" />
        </>
      ) : null}
      {L.kind === "shirt" ? (
        <>
          <path d="M49 76 L60 90 L71 76 Z" fill={L.skin[0]} stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="44" cy="104" r="2" fill="#FFF3E0" opacity="0.8" />
          <circle cx="76" cy="108" r="2" fill="#FFF3E0" opacity="0.8" />
          <circle cx="52" cy="120" r="2" fill="#FFF3E0" opacity="0.8" />
          <circle cx="70" cy="128" r="2" fill="#FFF3E0" opacity="0.8" />
        </>
      ) : null}
      {L.kind === "vest" ? (
        <>
          <path d="M45 76 L60 88 L75 76 L71 100 L60 94 L49 100 Z" fill="#FFF8EC" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M60 94 V140" stroke={EDGE} strokeWidth="1.6" opacity="0.4" />
          <circle cx="60" cy="110" r="2.5" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.2" />
          <circle cx="60" cy="122" r="2.5" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.2" />
        </>
      ) : null}

      {/* ears and head */}
      <circle cx="35.5" cy="47" r="5.2" fill={L.skin[1]} stroke={EDGE} strokeWidth="2" />
      <circle cx="84.5" cy="47" r="5.2" fill={L.skin[1]} stroke={EDGE} strokeWidth="2" />
      <ellipse cx="60" cy="44" rx="24.5" ry="25.5" fill={`url(#${sg})`} stroke={EDGE} strokeWidth="2.4" />
      <ellipse cx="43" cy="34" rx="9" ry="5" fill="#ffffff" opacity="0.3" transform="rotate(-28 43 34)" />

      {/* hair on top */}
      {L.style === "bun" ? (
        <>
          <circle cx="60" cy="16" r="10.5" fill={L.hair} stroke={EDGE} strokeWidth="2.2" />
          <path d="M36 46 C34 22 86 22 84 46 C78 32 68 27 58 28 C48 29 41 35 36 46 Z" fill={L.hair} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M48 26 C54 23 64 22 72 25" fill="none" stroke={L.hairLight} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
      {L.style === "curls" ? (
        <>
          {[
            [42, 26, 10], [55, 18, 11], [69, 19, 11], [80, 27, 10], [61, 29, 9.5], [35, 38, 6], [85, 38, 6],
          ].map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={L.hair} stroke={EDGE} strokeWidth="2.1" />
          ))}
          <circle cx="52" cy="17" r="3.4" fill={L.hairLight} opacity="0.8" />
        </>
      ) : null}
      {L.style === "long" ? (
        <path d="M37 43 C39 23 81 23 83 43 C77 32 67 29 59 31 C50 33 42 36 37 43 Z" fill={L.hair} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      ) : null}
      {L.style === "short" ? (
        <>
          <path d="M37 43 C36 21 84 21 83 43 C80 32 72 27 60 28 C48 29 40 33 37 43 Z" fill={L.hair} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M47 27 C51 24 56 23 61 23" fill="none" stroke={L.hairLight} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : null}

      {/* face */}
      <circle cx="51" cy="47" r="3.1" fill={EYE} />
      <circle cx="69" cy="47" r="3.1" fill={EYE} />
      <circle cx="52.1" cy="45.9" r="1.1" fill="#ffffff" />
      <circle cx="70.1" cy="45.9" r="1.1" fill="#ffffff" />
      <path d="M45 39.5 Q51 36.5 56 39.5 M64 39.5 Q69 36.5 75 39.5" fill="none" stroke={L.hair} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="42" cy="55" rx="4.4" ry="2.6" fill="#F58E86" opacity="0.5" />
      <ellipse cx="78" cy="55" rx="4.4" ry="2.6" fill="#F58E86" opacity="0.5" />
      <path d="M53.5 56.5 Q60 62 66.5 56.5" fill="none" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      {L.glasses ? (
        <>
          <circle cx="51" cy="47" r="8" fill="#ffffff" fillOpacity="0.16" stroke={EDGE} strokeWidth="2" />
          <circle cx="69" cy="47" r="8" fill="#ffffff" fillOpacity="0.16" stroke={EDGE} strokeWidth="2" />
          <path d="M59 47 H61 M43 46 L36 44 M77 46 L84 44" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : null}
    </g>
  );
}

function Bubble({
  x,
  y,
  w,
  h,
  tail,
  lines,
  tone,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tail: [number, number];
  lines: readonly string[];
  tone: "paper" | "accent";
  accent: string;
}) {
  const fill = tone === "accent" ? accent : PAPER;
  const text = tone === "accent" ? PAPER : INK;
  const tx = x + w / 2;
  const tailStart = Math.max(x + 24, Math.min(tx - 12, tail[0] - 14));
  const baseY = y + h;
  const points = `${tailStart},${baseY - 1} ${tail[0]},${tail[1]} ${tailStart + 28},${baseY - 1}`;
  return (
    <g>
      <polygon points={points} fill={fill} stroke={EDGE} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx="18" fill={fill} stroke={EDGE} strokeWidth="2.3" />
      <line x1={tailStart + 3} y1={baseY} x2={tailStart + 25} y2={baseY} stroke={fill} strokeWidth="4.4" />
      {lines.map((line, i) => (
        <text
          key={line}
          x={tx}
          y={lines.length === 1 ? y + h / 2 + 4.2 : y + h / 2 - 3 + i * 15.5}
          textAnchor="middle"
          fontFamily={SANS}
          fontSize="12.2"
          fontWeight="600"
          fill={text}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function NameTag({ x, y, name, role, accent, w = 156 }: { x: number; y: number; name: string; role: string; accent?: string; w?: number }) {
  const active = Boolean(accent);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-15" width={w} height="31" rx="15.5" fill={active ? accent : PAPER} stroke={EDGE} strokeWidth="2" />
      <text x="0" y="-2" textAnchor="middle" fontFamily={SANS} fontSize="12.4" fontWeight="700" fill={active ? PAPER : INK}>
        {name}
      </text>
      <text x="0" y="10.4" textAnchor="middle" fontFamily={SANS} fontSize="8.6" fontWeight="500" fill={active ? PAPER : "#6C7B77"} opacity={active ? 0.86 : 1}>
        {role}
      </text>
    </g>
  );
}

/** Tiny sleeping cat for the corner of the room. */
function SleepingCat({ u }: { u: string }) {
  const g = `${u}-cat`;
  return (
    <g transform="translate(58 404)">
      <ellipse cx="34" cy="34" rx="46" ry="8" fill={EDGE} opacity="0.1" />
      <path d="M8 26 C-6 24 -12 14 -6 8 C-2 14 4 16 10 16" fill="none" stroke="#D98F2C" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="36" cy="22" rx="32" ry="16" fill={`url(#${g})`} stroke={EDGE} strokeWidth="2.3" />
      <path d="M24 10 C28 16 28 22 24 28 M40 8 C44 14 44 22 40 30" fill="none" stroke="#C97F22" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M60 16 L64 4 L70 13 Z" fill="#E8A23C" stroke={EDGE} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M74 18 L82 8 L84 20 Z" fill="#E8A23C" stroke={EDGE} strokeWidth="2.1" strokeLinejoin="round" />
      <circle cx="72" cy="24" r="13" fill="#EFB055" stroke={EDGE} strokeWidth="2.3" />
      <path d="M65 23 Q68 26 71 23 M75 23 Q78 26 81 23" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M71 28 Q73 30.4 75 28" fill="none" stroke={EDGE} strokeWidth="1.6" strokeLinecap="round" />
      <defs>
        <radialGradient id={g} cx="36%" cy="26%" r="82%">
          <stop offset="0" stopColor="#FBD48C" />
          <stop offset="0.62" stopColor="#EBA640" />
          <stop offset="1" stopColor="#C27C1F" />
        </radialGradient>
      </defs>
    </g>
  );
}

type Palette = { wall: string; soft: string; accent: string; accentSoft: string; rug: string };

const PALETTES: Record<string, Palette> = {
  ask: { wall: "#F5F0E3", soft: "#E8F1EC", accent: "#15786F", accentSoft: "#DCEFE9", rug: "#D9E8E1" },
  handoff: { wall: "#F7EFE0", soft: "#FCEADF", accent: "#D26E45", accentSoft: "#F9E0D1", rug: "#F1DCC9" },
  standard: { wall: "#F3F0E6", soft: "#EEEAF8", accent: "#6A5AC0", accentSoft: "#E6E0F6", rug: "#E1DBEF" },
};

/** The team room itself: workers and teammates share one floor and one table. */
function RoomScene({ moment }: { moment: RoomMoment }) {
  const raw = useId();
  const u = `pxr-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const p = PALETTES[moment.id] ?? PALETTES.ask;
  const [leftPerson, rightPerson] = moment.people;
  const [leftQuote, workerQuote, rightQuote] = moment.quotes;
  const workerRole = PROOF_CREW[moment.worker].role;
  const flags = [60, 150, 240, 330, 420, 510, 600, 690, 780, 870].map((x, i) => {
    const t = (x / 960) * 2 - 1;
    const y = 20 + 18 * (1 - t * t);
    return { x, y, c: [p.accent, "#EFBF3E", "#E8835E", "#6A5AC0"][i % 4] };
  });

  return (
    <svg
      viewBox="0 0 960 480"
      className="px-room__svg"
      role="img"
      aria-label={`${leftPerson.name}, ${moment.workerName} and ${rightPerson.name} in the team room: ${moment.title}`}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE6F2" />
          <stop offset="0.7" stopColor="#E7F6F0" />
          <stop offset="1" stopColor="#F8F3DC" />
        </linearGradient>
        <linearGradient id={`${u}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EDBF86" />
          <stop offset="1" stopColor="#CC9357" />
        </linearGradient>
        <linearGradient id={`${u}-wood2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D69C5E" />
          <stop offset="1" stopColor="#B57A42" />
        </linearGradient>
      </defs>

      {/* wall and floor */}
      <rect width="960" height="480" fill={p.wall} />
      <circle cx="500" cy="238" r="290" fill={p.soft} opacity="0.85" />
      <rect y="352" width="960" height="128" fill="#EBD9BB" />
      <path d="M0 352 H960" stroke="#D6C19D" strokeWidth="3" />
      {[
        [250, 52], [300, 92], [210, 110], [620, 48], [760, 44], [900, 190], [880, 250], [240, 250],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="#E3CFA8" />
      ))}
      {/* fairy-light cord */}
      <path d="M0 22 Q480 52 960 22" fill="none" stroke={EDGE} strokeWidth="1.8" opacity="0.5" />
      {flags.map((f) => (
        <g key={f.x}>
          <path d={`M${f.x - 9} ${f.y} L${f.x + 9} ${f.y} L${f.x} ${f.y + 17} Z`} fill={f.c} stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ))}

      {/* window */}
      <g>
        <rect x="28" y="34" width="150" height="166" rx="14" fill={PAPER} stroke={EDGE} strokeWidth="2.6" />
        <rect x="38" y="44" width="130" height="146" rx="8" fill={`url(#${u}-sky)`} />
        <circle cx="138" cy="74" r="15" fill="#FFE08A" />
        <circle cx="138" cy="74" r="21" fill="#FFE08A" opacity="0.25" />
        <path d="M64 86 C66 78 76 78 79 84 C84 80 92 84 90 90 H62 C60 88 62 86 64 86 Z" fill="#ffffff" opacity="0.9" />
        <path d="M38 166 C62 140 88 150 108 162 C126 148 152 146 168 160 V190 H38 Z" fill="#8FCFA6" />
        <path d="M38 176 C64 160 94 168 118 178 C138 168 156 170 168 176 V190 H38 Z" fill="#5FAE87" />
        <path d="M103 44 V190 M38 112 H168" stroke={PAPER} strokeWidth="7" />
        <path d="M103 44 V190 M38 112 H168" stroke={EDGE} strokeWidth="1.6" opacity="0.35" />
        <rect x="18" y="200" width="170" height="12" rx="6" fill={PAPER} stroke={EDGE} strokeWidth="2.4" />
      </g>

      {/* right wall: two small frames, or the team rule board in the rule moment */}
      {moment.id === "standard" ? (
        <g transform="rotate(1.5 882 130)">
          <rect x="828" y="44" width="108" height="172" rx="12" fill={PAPER} stroke={EDGE} strokeWidth="2.5" />
          <rect x="836" y="52" width="92" height="28" rx="8" fill={p.accent} stroke={EDGE} strokeWidth="2" />
          <text x="882" y="70.4" textAnchor="middle" fontFamily={SANS} fontSize="10.6" fontWeight="700" letterSpacing="1.2" fill={PAPER}>
            TEAM RULE
          </text>
          {["What changed", "Why it matters", "The next step"].map((row, i) => (
            <g key={row}>
              <circle cx="855" cy={102 + i * 34} r="9" fill={p.accentSoft} stroke={p.accent} strokeWidth="1.8" />
              <text x="855" y={105.6 + i * 34} textAnchor="middle" fontFamily={SANS} fontSize="10.4" fontWeight="700" fill={p.accent}>
                {i + 1}
              </text>
              <text x="869" y={105.6 + i * 34} fontFamily={SANS} fontSize="9.4" fontWeight="600" fill={INK}>
                {row}
              </text>
            </g>
          ))}
          <text x="882" y="206" textAnchor="middle" fontFamily={SANS} fontSize="8.4" fill="#7A6A52">
            Quality check · v4.2
          </text>
        </g>
      ) : (
        <>
          <g transform="rotate(2 880 92)">
            <rect x="834" y="46" width="92" height="92" rx="10" fill={PAPER} stroke={EDGE} strokeWidth="2.4" />
            <rect x="844" y="56" width="72" height="72" rx="6" fill={p.accentSoft} />
            <path d="M880 66 l5.4 11.6 l12.6 1.8 l-9.2 9 l2.2 12.6 l-11 -6 l-11 6 l2.2 -12.6 l-9.2 -9 l12.6 -1.8 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
          </g>
          <g transform="rotate(-3 884 196)">
            <rect x="844" y="158" width="80" height="62" rx="9" fill={PAPER} stroke={EDGE} strokeWidth="2.4" />
            <rect x="853" y="167" width="62" height="44" rx="5" fill="#FDEFD6" />
            <path d="M862 184 Q876 170 890 184 T908 178" fill="none" stroke={p.accent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="900" cy="174" r="4.6" fill="#E8835E" />
          </g>
        </>
      )}

      {/* floor details */}
      <ellipse cx="480" cy="446" rx="424" ry="22" fill={p.rug} />
      <SleepingCat u={u} />
      {/* corner green in a woven basket */}
      <g transform="translate(866 356)">
        <ellipse cx="34" cy="62" rx="40" ry="8" fill={EDGE} opacity="0.1" />
        <path d="M16 30 C8 12 2 2 -4 -8 C14 0 22 12 24 30 Z" fill="#4E9B7A" stroke={EDGE} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M26 30 C24 8 30 -6 44 -18 C46 2 40 18 34 30 Z" fill="#6DBB93" stroke={EDGE} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M34 30 C44 14 56 8 72 6 C64 20 52 28 40 30 Z" fill="#4E9B7A" stroke={EDGE} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M28 30 C28 16 26 6 22 -4" fill="none" stroke={EDGE} strokeWidth="1.8" />
        <path d="M8 28 H62 L55 60 H15 Z" fill="#E2B074" stroke={EDGE} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M10 38 H60 M12 48 H58" stroke="#B98449" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* people and workers behind the long table */}
      <Person x={232} look={leftPerson.look} u={u} />
      <Person x={728} look={rightPerson.look} u={u} />

      {/* the Wild Worker */}
      <g transform={`translate(${480 - 100} 140) scale(1.68)`}>
        <PyxisPortrait name={moment.worker} size={120} decorative />
      </g>

      {/* bubbles */}
      <Bubble x={150} y={112} w={198} h={46} tail={[228, 190]} lines={[leftQuote]} tone="paper" accent={p.accent} />
      <Bubble x={362} y={46} w={236} h={workerQuote.length > 24 ? 62 : 46} tail={[470, 152]} lines={workerLines(workerQuote)} tone="accent" accent={p.accent} />
      <Bubble x={618} y={106} w={198} h={46} tail={[730, 186]} lines={[rightQuote]} tone="paper" accent={p.accent} />

      {/* long table */}
      <g>
        <ellipse cx="480" cy="450" rx="336" ry="12" fill={EDGE} opacity="0.1" />
        <rect x="164" y="346" width="632" height="86" rx="16" fill={`url(#${u}-wood2)`} stroke={EDGE} strokeWidth="2.6" />
        <path d="M320 350 V428 M640 350 V428" stroke={EDGE} strokeWidth="2" opacity="0.35" />
        <rect x="140" y="322" width="680" height="30" rx="14" fill={`url(#${u}-wood)`} stroke={EDGE} strokeWidth="2.6" />
        <path d="M158 332 H802" stroke="#FFE2B4" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* things on the table, one set per moment */}
      {moment.id === "ask" ? (
        <g>
          {/* laptop with the team on a call */}
          <g transform="translate(596 262)">
            <rect x="0" y="0" width="104" height="68" rx="8" fill="#2B3A44" stroke={EDGE} strokeWidth="2.5" />
            <rect x="6" y="6" width="92" height="56" rx="5" fill="#EAF6F2" />
            {([
              [18, 15, "#F3C7A2", "#5C3B27"],
              [52, 15, "#EBBB90", "#2E2438"],
              [18, 37, "#E5B891", "#6C7079"],
              [52, 37, "#DBA475", "#241C30"],
            ] as [number, number, string, string][]).map(([cx, cy, skin, hair]) => (
              <g key={`${cx}-${cy}`}>
                <rect x={cx - 11} y={cy - 8} width="22" height="20" rx="4" fill="#ffffff" stroke="#C9D9D4" strokeWidth="1.2" />
                <circle cx={cx} cy={cy - 1} r="5" fill={skin} />
                <path d={`M${cx - 5} ${cy - 3} Q${cx} ${cy - 9} ${cx + 5} ${cy - 3}`} fill={hair} />
              </g>
            ))}
            <rect x="72" y="14" width="22" height="44" rx="4" fill="#D7E9E3" />
            <circle cx="83" cy="26" r="4.6" fill="#22958C" />
            <rect x="76" y="36" width="14" height="4" rx="2" fill="#9FBDB5" />
            <rect x="76" y="44" width="10" height="4" rx="2" fill="#9FBDB5" />
            <path d="M-8 68 H112 L120 82 H-16 Z" fill="#C9D3D6" stroke={EDGE} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M34 76 H70" stroke="#A9B6BA" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* notebook and pen */}
          <g transform="translate(352 306) rotate(-4)">
            <rect x="0" y="0" width="76" height="26" rx="5" fill={PAPER} stroke={EDGE} strokeWidth="2.2" />
            <path d="M10 8 H56 M10 15 H44" stroke="#B9C4C0" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="60" y="6" width="8" height="16" rx="3" fill={p.accent} stroke={EDGE} strokeWidth="1.6" />
          </g>
          {/* mug */}
          <g transform="translate(458 300)">
            <rect x="0" y="0" width="30" height="30" rx="7" fill="#F29B7A" stroke={EDGE} strokeWidth="2.3" />
            <path d="M30 7 C39 7 39 21 30 21" fill="none" stroke={EDGE} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M9 -4 C6 -8 12 -11 9 -15 M18 -4 C15 -8 21 -11 18 -15" fill="none" stroke="#9AA6A2" strokeWidth="1.9" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* small phone standing */}
          <g transform="translate(520 300) rotate(6)">
            <rect x="0" y="0" width="22" height="34" rx="5" fill="#2B3A44" stroke={EDGE} strokeWidth="2.1" />
            <rect x="3" y="4" width="16" height="24" rx="3" fill="#DCEFE9" />
            <circle cx="11" cy="27" r="1.8" fill="#8FA6B0" />
          </g>
        </g>
      ) : null}

      {moment.id === "handoff" ? (
        <g>
          {/* parcel */}
          <g transform="translate(584 278)">
            <rect x="0" y="14" width="94" height="54" rx="7" fill="#E2B074" stroke={EDGE} strokeWidth="2.5" />
            <rect x="-4" y="8" width="102" height="14" rx="5" fill="#EFC791" stroke={EDGE} strokeWidth="2.4" />
            <path d="M47 8 V68" stroke="#C98F52" strokeWidth="8" />
            <rect x="26" y="34" width="42" height="22" rx="4" fill={PAPER} stroke={EDGE} strokeWidth="1.8" />
            <path d="M34 45 H54 M34 50 H48 M38 41 L44 48 L52 39" fill="none" stroke={p.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* handoff folder */}
          <g transform="translate(708 300) rotate(4)">
            <rect x="0" y="0" width="86" height="30" rx="5" fill={p.accent} stroke={EDGE} strokeWidth="2.2" />
            <rect x="6" y="-6" width="34" height="10" rx="4" fill={p.accentSoft} stroke={EDGE} strokeWidth="1.8" />
            <rect x="10" y="9" width="58" height="12" rx="3" fill={PAPER} opacity="0.95" />
            <path d="M16 15 H50" stroke="#9AA6A2" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* service bell */}
          <g transform="translate(392 306)">
            <ellipse cx="18" cy="26" rx="22" ry="6" fill="#C98F52" stroke={EDGE} strokeWidth="2.2" />
            <path d="M2 24 C2 8 34 8 34 24 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="2.3" strokeLinejoin="round" />
            <circle cx="18" cy="7" r="4" fill="#F8D77A" stroke={EDGE} strokeWidth="2" />
            <path d="M8 17 C10 13 14 12 16 12" fill="none" stroke="#FFF3C4" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* mug */}
          <g transform="translate(342 300)">
            <rect x="0" y="0" width="30" height="30" rx="7" fill="#6FA983" stroke={EDGE} strokeWidth="2.3" />
            <path d="M30 7 C39 7 39 21 30 21" fill="none" stroke={EDGE} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M9 -4 C6 -8 12 -11 9 -15 M18 -4 C15 -8 21 -11 18 -15" fill="none" stroke="#9AA6A2" strokeWidth="1.9" strokeLinecap="round" opacity="0.8" />
          </g>
        </g>
      ) : null}

      {moment.id === "standard" ? (
        <g>
          {/* rule sheet, pen pot and sticky notes */}
          <g transform="translate(596 288) rotate(3)">
            <rect x="0" y="0" width="82" height="44" rx="6" fill={PAPER} stroke={EDGE} strokeWidth="2.3" />
            <rect x="8" y="8" width="32" height="8" rx="4" fill={p.accent} opacity="0.85" />
            <path d="M8 24 H70 M8 31 H60 M8 38 H46" stroke="#C4CDCB" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="68" cy="12" r="5" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
          </g>
          <g transform="translate(704 298)">
            {([
              [0, 0, "#EFBF3E", -8],
              [16, -2, p.accent, 6],
              [32, 2, "#E8835E", -4],
              [10, 12, "#6DBB93", 10],
              [26, 14, "#F29B7A", -6],
            ] as [number, number, string, number][]).map(([dx, dy, c, rot]) => (
              <rect key={`${dx}-${dy}`} x={dx} y={dy} width="13" height="34" rx="4" fill={c} stroke={EDGE} strokeWidth="1.9" transform={`rotate(${rot} ${dx + 6} ${dy + 17})`} />
            ))}
            <rect x="-8" y="26" width="52" height="14" rx="6" fill="#2B3A44" stroke={EDGE} strokeWidth="2.2" />
          </g>
          <g transform="translate(352 298) rotate(-3)">
            <rect x="0" y="0" width="58" height="42" rx="6" fill="#FFF3B8" stroke={EDGE} strokeWidth="2.2" />
            <path d="M9 13 H48 M9 21 H44 M9 29 H36" stroke="#C9A94A" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="18" y="-6" width="24" height="10" rx="4" fill="#F29B7A" opacity="0.85" />
          </g>
          <g transform="translate(448 300)">
            <rect x="0" y="0" width="30" height="30" rx="7" fill="#6A5AC0" stroke={EDGE} strokeWidth="2.3" />
            <path d="M30 7 C39 7 39 21 30 21" fill="none" stroke={EDGE} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M9 -4 C6 -8 12 -11 9 -15 M18 -4 C15 -8 21 -11 18 -15" fill="none" stroke="#9AA6A2" strokeWidth="1.9" strokeLinecap="round" opacity="0.8" />
          </g>
        </g>
      ) : null}

      {/* name cards on the front of the table */}
      <NameTag x={232} y={392} name={leftPerson.name} role={leftPerson.role} />
      <NameTag x={480} y={392} w={212} name={`${moment.workerName} · Wild Worker`} role={workerRole} accent={p.accent} />
      <NameTag x={728} y={392} name={rightPerson.name} role={rightPerson.role} />
    </svg>
  );
}

/** Split a short scene quote on the first sentence break when it is long. */
function workerLines(quote: string): readonly string[] {
  if (quote.length <= 24) return [quote];
  const words = quote.split(" ");
  let best = 0;
  let diff = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const d = Math.abs(words.slice(0, i).join(" ").length - quote.length / 2);
    if (d < diff) {
      diff = d;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

export function TeamRoom() {
  const [active, setActive] = useState(0);
  const moments = TEAM.moments as readonly RoomMoment[];
  const moment = moments[active] ?? moments[0];
  if (!moment) return null;
  const personRole = (who: string) => moment.people.find((person) => person.name === who)?.role ?? "Teammate";
  const personLook = (who: string) => moment.people.find((person) => person.name === who)?.look ?? "maya";

  return (
    <div className="px-room">
      <div className="px-room__tabs" role="tablist" aria-label="Pick a moment in the team room">
        {moments.map((item, index) => {
          const on = index === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`px-room-tab-${item.id}`}
              aria-selected={on}
              aria-controls="px-room-panel"
              tabIndex={on ? 0 : -1}
              className={`px-room__tab${on ? " is-on" : ""}`}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const next = (index + (event.key === "ArrowRight" ? 1 : moments.length - 1)) % moments.length;
                setActive(next);
                document.getElementById(`px-room-tab-${moments[next]?.id}`)?.focus();
              }}
            >
              <span className="px-room__worker">
                <PyxisPortrait name={item.worker} size={40} decorative />
              </span>
              <span className="px-room__tabcopy">
                <b>{item.tab}</b>
                <small>{item.workerName}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div id="px-room-panel" role="tabpanel" aria-labelledby={`px-room-tab-${moment.id}`} className="px-room__stage" key={moment.id}>
        <figure className="px-room__scene">
          <RoomScene moment={moment} />
          <figcaption className="px-room__cap">
            <span className="px-room__dot" aria-hidden="true" />
            The team room · {moment.people[0].name}, {moment.workerName} and {moment.people[1].name}
          </figcaption>
        </figure>

        <div className="px-room__panel">
          <p className="px-room__kicker">
            <MessageSquareText size={15} strokeWidth={2.1} aria-hidden="true" />
            {moment.tab}
          </p>
          <h3 className="px-room__title">{moment.title}</h3>
          <p className="px-room__body">{moment.body}</p>
          <ul className="px-room__lines">
            {moment.lines.map((line, index) => {
              const isWorker = line.from === "worker";
              const workerId = line.workerId ?? (isWorker ? moment.worker : undefined);
              return (
                <li key={`${line.who}-${index}`} className={isWorker ? "is-worker" : ""}>
                  {isWorker && workerId ? (
                    <span className="px-room__worker">
                      <PyxisPortrait name={workerId} size={42} decorative />
                    </span>
                  ) : (
                    <span className={`px-room__face px-room__face--${personLook(line.who)}`} aria-hidden="true">
                      {line.who.slice(0, 1)}
                    </span>
                  )}
                  <div className="px-room__bubble">
                    <span className="px-room__who">
                      <b>{line.who}</b>
                      <small>{isWorker ? "Wild Worker" : personRole(line.who)}</small>
                    </span>
                    <p>{line.text}</p>
                    {line.chip ? (
                      <span className="px-room__chip">
                        <Link2 size={12} strokeWidth={2.2} aria-hidden="true" />
                        {line.chip}
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="px-room__outcome">
            <CheckCircle2 size={16} strokeWidth={2.2} aria-hidden="true" />
            {moment.outcome}
          </p>
        </div>
      </div>
    </div>
  );
}
