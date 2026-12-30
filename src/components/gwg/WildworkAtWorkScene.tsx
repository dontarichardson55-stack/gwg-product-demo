import { useId } from "react";
import type { ProofCrewName } from "./proofCrew";

/**
 * At-work illustrations for the five featured Wildwork workers.
 *
 * Each scene is drawn as its own workplace, not an enlarged realm landscape:
 * a lesson studio for Tutor, a harbor dispatch counter for Dispatch, a call
 * room for Pitch, a contract review chamber for Clause and a month-end close
 * desk for Ledger. Hand-built SVG keeps every scene sharp, offline and in the
 * same ink, gold and teal field-guide style as the rest of the landing.
 */

export type SpotlightWorkerId = Extract<ProofCrewName, "dub" | "doer" | "coach" | "stan" | "tally">;

const INK = "#17233d";
const CREAM = "#fff8e8";
const PAPER = "#fdf8ef";
const GOLD = "#f3c246";
const GOLD_DEEP = "#c98f1e";
const TEAL = "#0f9e94";
const TEAL_DEEP = "#0b6f6a";
const CORAL = "#d76a4a";

const SCENE_META: Record<SpotlightWorkerId, { title: string; description: string }> = {
  dub: {
    title: "Tutor in the lesson studio",
    description:
      "Tutor, the owl, points to a three-step lesson path board from a warm classroom desk with a clipboard, books and a mug.",
  },
  doer: {
    title: "Dispatch at the harbor operations desk",
    description:
      "Dispatch scans a packed parcel at a harbor counter while a route board confirms the handoff.",
  },
  coach: {
    title: "Pitch in the call room",
    description:
      "Pitch, the badger, works a call at a green sunroom desk with a headset, laptop, pipeline board and follow-up notes.",
  },
  stan: {
    title: "Clause in the contract review chamber",
    description:
      "Clause, the heron, marks one clause in a contract under a brass lamp, with law books and snowy peaks behind.",
  },
  tally: {
    title: "Ledger at the month-end close desk",
    description:
      "Ledger, the bear, ties invoices to a ledger and abacus at a blue finance desk while a close checklist shows twelve of fourteen done.",
  },
};

/* --------------------------------------------------------------------------
   1. Tutor — the lesson studio
   -------------------------------------------------------------------------- */

function DubAtWork({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9edd3" />
          <stop offset="1" stopColor="#e8c78f" />
        </linearGradient>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123a43" />
          <stop offset="0.68" stopColor="#2b7a74" />
          <stop offset="1" stopColor="#efb968" />
        </linearGradient>
        <linearGradient id={`${u}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c88f52" />
          <stop offset="1" stopColor="#8d572f" />
        </linearGradient>
        <linearGradient id={`${u}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a96b3d" />
          <stop offset="1" stopColor="#764424" />
        </linearGradient>
        <radialGradient id={`${u}-glow`} cx="0.5" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-owl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset="1" stopColor="#eedcb8" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-wall)`} />
      <g opacity="0.32" stroke="#b6814c" strokeWidth="1.2">
        <path d="M0 30 H400 M0 168 H400" />
        <path d="M198 30 V168" />
      </g>

      {/* Arched window on the left with a dusk sky */}
      <g>
        <path
          d="M22 148 V70 C22 42 42 22 70 22 C98 22 118 42 118 70 V148 Z"
          fill={`url(#${u}-sky)`}
          stroke={INK}
          strokeWidth="3"
        />
        <circle cx="96" cy="50" r="14" fill="#ffe7a3" opacity="0.28" />
        <circle cx="96" cy="50" r="8" fill="#fff0c2" />
        <path d="M22 118 C44 100 66 108 82 102 C98 96 108 104 118 100 V148 H22 Z" fill="#0f3c3e" />
        <path d="M22 132 C52 122 88 126 118 118 V148 H22 Z" fill="#0a2c31" />
        <g stroke="#08252b" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M42 148 V96 M42 108 L30 98 M42 118 L54 106" />
          <path d="M68 148 V92 M68 110 L80 98 M68 120 L56 110" />
        </g>
        <g fill="#ffd56e">
          <circle cx="30" cy="98" r="2.4" />
          <circle cx="54" cy="106" r="2.4" />
          <circle cx="80" cy="98" r="2.4" />
          <circle cx="40" cy="72" r="1.7" />
          <circle cx="102" cy="84" r="1.7" />
        </g>
        <path d="M70 22 V148 M22 96 H118" stroke={INK} strokeWidth="2.2" opacity="0.8" />
        <rect x="12" y="146" width="116" height="8" rx="3" fill="#d9a15e" stroke={INK} strokeWidth="2.2" />
        {/* Sill plant and books */}
        <rect x="28" y="130" width="22" height="16" rx="2" fill={TEAL} stroke={INK} strokeWidth="2" />
        <rect x="32" y="124" width="14" height="6" rx="2" fill="#f6e5bd" stroke={INK} strokeWidth="1.6" />
        <path d="M96 146 V130" stroke={INK} strokeWidth="2" />
        <path d="M96 136 C88 132 84 124 86 118 C94 120 98 126 96 136 Z" fill="#2f8a63" stroke={INK} strokeWidth="1.6" />
        <path d="M96 140 C104 134 110 128 110 120 C102 122 96 130 96 140 Z" fill="#3da370" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Lesson-path board */}
      <g>
        <rect x="207" y="27" width="171" height="139" rx="12" fill="#6b4425" opacity="0.35" />
        <rect x="203" y="23" width="171" height="139" rx="12" fill={`url(#${u}-wood)`} stroke={INK} strokeWidth="2.6" />
        <rect x="212" y="32" width="153" height="121" rx="7" fill={PAPER} stroke={INK} strokeWidth="2" />
        <g opacity="0.3" stroke="#8fa3ad" strokeWidth="1">
          <path d="M212 66 H365 M212 100 H365 M212 134 H365" />
          <path d="M257 32 V153 M308 32 V153" />
        </g>
        <rect x="222" y="40" width="52" height="17" rx="8.5" fill={INK} />
        <circle cx="233" cy="48.5" r="3.6" fill={GOLD} />
        <path d="M242 48.5 H265" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M312 44 l3.2 6.2 l6.8 1 l-5 4.8 l1.2 6.8 l-6.2 -3.2 l-6.2 3.2 l1.2 -6.8 l-5 -4.8 l6.8 -1 Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />

        {/* Three staged path cards linked by a dotted line */}
        <path d="M238 68 V143" stroke={GOLD_DEEP} strokeWidth="2.6" strokeDasharray="3 5" strokeLinecap="round" />
        <g>
          <rect x="232" y="64" width="112" height="24" rx="7" fill="#e4f1ec" stroke={INK} strokeWidth="1.8" />
          <circle cx="244" cy="76" r="8.4" fill={TEAL} />
          <path d="M242 72 L248 76 L242 80 Z" fill={CREAM} />
          <path d="M258 72.5 H320 M258 79.5 H302" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          <circle cx="333" cy="76" r="5.6" fill={TEAL_DEEP} />
          <path d="M330.5 76 l1.8 2 l3.4 -4" fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g>
          <rect x="232" y="98" width="112" height="24" rx="7" fill="#fff5d9" stroke={INK} strokeWidth="1.8" />
          <circle cx="244" cy="110" r="8.4" fill={GOLD} />
          <path d="M240.5 110 l2.4 2.4 l4.6 -5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M258 106.5 H315 M258 113.5 H298" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          <circle cx="333" cy="110" r="5.6" fill={TEAL_DEEP} />
          <path d="M330.5 110 l1.8 2 l3.4 -4" fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g>
          <rect x="232" y="132" width="112" height="15" rx="7" fill="#fbe4da" stroke={INK} strokeWidth="1.8" />
          <circle cx="244" cy="139.5" r="5.6" fill={CORAL} />
          <circle cx="244" cy="139.5" r="2" fill={CREAM} />
          <path d="M256 139.5 H318" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          <circle cx="333" cy="139.5" r="5.6" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <path d="M333 136.5 V140 l2.4 1.4" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Pendant lamp */}
      <g>
        <path d="M284 0 V20" stroke={INK} strokeWidth="2.4" />
        <path d="M266 36 C268 24 276 18 284 18 C292 18 300 24 302 36 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="284" cy="37" rx="18" ry="4" fill="#ffe9a8" stroke={INK} strokeWidth="2" />
        <path d="M284 42 L248 160 L320 160 Z" fill="#ffe9a8" opacity="0.2" />
      </g>

      {/* Tutor owl behind the desk */}
      <g>
        <ellipse cx="132" cy="128" rx="76" ry="76" fill={`url(#${u}-glow)`} />
        {/* ear tufts */}
        <path d="M99 68 L92 40 L116 55 Z" fill={GOLD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M161 68 L168 40 L144 55 Z" fill={GOLD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        {/* body */}
        <ellipse cx="130" cy="152" rx="47" ry="56" fill={`url(#${u}-owl)`} stroke={INK} strokeWidth="3" />
        <ellipse cx="130" cy="163" rx="29" ry="34" fill="#fffdf7" opacity="0.72" />
        {/* teal knit vest/scarf */}
        <path d="M96 126 C108 140 152 140 164 126 C166 144 158 157 148 162 L112 162 C102 157 94 144 96 126 Z" fill={TEAL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M140 154 L154 160 L150 188 L136 180 Z" fill={TEAL_DEEP} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M140 177 L149 181" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
        <path d="M124 132 l4 6 l6 -4 l6 4 l4 -6" fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* wings */}
        <path d="M88 134 C68 142 60 162 66 184 C80 176 94 168 100 156 Z" fill={GOLD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M172 134 C186 138 198 132 205 122" fill="none" stroke={GOLD} strokeWidth="15" strokeLinecap="round" />
        <path d="M172 134 C186 138 198 132 205 122" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
        {/* pointer stick */}
        <path d="M199 124 L250 106" stroke="#8a5a1f" strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="251" cy="105.6" r="4.2" fill={CORAL} stroke={INK} strokeWidth="1.8" />
        {/* head */}
        <ellipse cx="132" cy="96" rx="47" ry="43" fill={`url(#${u}-owl)`} stroke={INK} strokeWidth="3" />
        <path d="M109 66 C120 52 144 52 155 66" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
        <circle cx="113" cy="92" r="18.5" fill="#fffef9" stroke={GOLD_DEEP} strokeWidth="2.6" />
        <circle cx="151" cy="92" r="18.5" fill="#fffef9" stroke={GOLD_DEEP} strokeWidth="2.6" />
        <path d="M102 84 L107 100 L112 88 L117 100 L123 84" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M140 84 L145 100 L150 88 L155 100 L161 84" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="105" cy="82" r="2.2" fill="#fff" />
        <circle cx="143" cy="82" r="2.2" fill="#fff" />
        <path d="M132 99 L124 111 L140 111 Z" fill={GOLD_DEEP} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M132 103 L128 110 L136 110 Z" fill="#a56512" />
        <ellipse cx="96" cy="107" rx="6" ry="3.6" fill="#e98a6f" opacity="0.55" />
        <ellipse cx="168" cy="107" rx="6" ry="3.6" fill="#e98a6f" opacity="0.55" />
        {/* clipboard in the left wing */}
        <g transform="rotate(-8 74 154)">
          <rect x="48" y="126" width="42" height="58" rx="6" fill={TEAL} stroke={INK} strokeWidth="2.4" />
          <rect x="54" y="137" width="30" height="41" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <rect x="61" y="121" width="16" height="10" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
          <path d="M59 148 l3 3 l6 -7" fill="none" stroke={TEAL_DEEP} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 147 H79 M60 158 H79 M60 165 H74" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.72" />
        </g>
        <path d="M76 150 C84 154 92 158 96 162" fill="none" stroke={GOLD} strokeWidth="11" strokeLinecap="round" />
        <path d="M76 150 C84 154 92 158 96 162" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.2" />
      </g>

      {/* Desk */}
      <g>
        <rect x="18" y="192" width="372" height="24" rx="8" fill={`url(#${u}-wood)`} stroke={INK} strokeWidth="3" />
        <rect x="26" y="214" width="356" height="36" fill={`url(#${u}-desk)`} stroke={INK} strokeWidth="3" />
        <path d="M215 214 V250" stroke={INK} strokeWidth="2" opacity="0.4" />
        <rect x="44" y="224" width="150" height="12" rx="6" fill="#5f361c" opacity="0.65" />
        <circle cx="119" cy="230" r="3.2" fill={GOLD} />
        <rect x="238" y="224" width="124" height="12" rx="6" fill="#5f361c" opacity="0.65" />
        <circle cx="300" cy="230" r="3.2" fill={GOLD} />
        {/* open book */}
        <g transform="rotate(3 126 207)">
          <path d="M94 196 C108 192 122 194 132 200 V222 C120 216 106 214 94 216 Z" fill={PAPER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M170 196 C156 192 142 194 132 200 V222 C144 216 158 214 170 216 Z" fill="#f8efdc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M132 200 V222" stroke={INK} strokeWidth="2" />
          <path d="M103 202 H122 M104 208 H121 M142 202 H161 M143 208 H160" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
        {/* book stack */}
        <g>
          <rect x="214" y="180" width="46" height="12" rx="2.5" fill={CORAL} stroke={INK} strokeWidth="2.2" />
          <rect x="219" y="172" width="36" height="9" rx="2.5" fill={TEAL} stroke={INK} strokeWidth="2.2" />
          <rect x="224" y="165" width="27" height="8" rx="2.5" fill={GOLD} stroke={INK} strokeWidth="2.2" />
          <path d="M222 186 H244 M226 176.5 H240 M229 169 H242" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </g>
        {/* mug */}
        <g>
          <path d="M304 170 C316 168 318 180 306 183" fill="none" stroke={INK} strokeWidth="2.8" />
          <rect x="282" y="168" width="26" height="25" rx="6" fill={CREAM} stroke={INK} strokeWidth="2.4" />
          <path d="M284 184 H306" stroke={CORAL} strokeWidth="4" />
          <path d="M289 160 C286 155 292 152 289 146 M298 160 C295 155 301 152 298 146" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
        </g>
        {/* pencil pot */}
        <g>
          <rect x="336" y="172" width="24" height="21" rx="4" fill={TEAL_DEEP} stroke={INK} strokeWidth="2.2" />
          <path d="M342 172 V156 M349 172 V152 M355 172 V160" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M340 156 l2 -4 l2 4 M347 152 l2 -4 l2 4" fill={GOLD} stroke={INK} strokeWidth="1.2" />
        </g>
        {/* cards */}
        <g transform="rotate(9 372 188)">
          <rect x="359" y="181" width="27" height="21" rx="2.5" fill="#ffe9a8" stroke={INK} strokeWidth="1.8" />
          <path d="M364 188 H381 M364 193 H376" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
      </g>

      {/* Dust motes in the lamplight */}
      <g fill={GOLD}>
        <circle cx="232" cy="142" r="2" opacity="0.8" />
        <circle cx="344" cy="62" r="1.6" opacity="0.6" />
        <circle cx="192" cy="70" r="1.8" opacity="0.6" />
      </g>
    </>
  );
}

/* --------------------------------------------------------------------------
   2. Dispatch — the harbor operations counter
   -------------------------------------------------------------------------- */

function DoerAtWork({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#103a4a" />
          <stop offset="1" stopColor="#1d6470" />
        </linearGradient>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#19365f" />
          <stop offset="0.45" stopColor="#e48875" />
          <stop offset="0.78" stopColor="#ffd09a" />
          <stop offset="1" stopColor="#ffedc8" />
        </linearGradient>
        <linearGradient id={`${u}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef9c7f" />
          <stop offset="0.35" stopColor="#2f8aa3" />
          <stop offset="1" stopColor="#0c4767" />
        </linearGradient>
        <linearGradient id={`${u}-counter`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c99355" />
          <stop offset="1" stopColor="#70421f" />
        </linearGradient>
        <linearGradient id={`${u}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e6a78" />
          <stop offset="1" stopColor="#0f3f4e" />
        </linearGradient>
        <linearGradient id={`${u}-box`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efbf7f" />
          <stop offset="1" stopColor="#c58a4c" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-wall)`} />
      <g opacity="0.22" stroke="#8ed6dd" strokeWidth="1.2">
        <path d="M0 16 H400 M0 150 H190 M184 16 V170" />
      </g>

      {/* Harbor window */}
      <g>
        <rect x="18" y="20" width="148" height="112" rx="9" fill={`url(#${u}-sky)`} stroke={INK} strokeWidth="3.2" />
        <circle cx="118" cy="70" r="26" fill="#ffe8b1" opacity="0.35" />
        <circle cx="118" cy="70" r="15" fill="#fff1cc" />
        <rect x="18" y="106" width="148" height="26" fill={`url(#${u}-sea)`} />
        <g fill="#17324c" opacity="0.86">
          <path d="M18 106 L24 90 L28 106 Z M150 106 L156 86 L162 106 Z" />
          <path d="M34 92 H70 L64 100 H40 Z" />
          <path d="M132 94 H160 L155 101 H136 Z" />
          <rect x="48" y="74" width="5" height="24" />
          <path d="M50 74 L82 68" stroke="#17324c" strokeWidth="2.4" />
          <rect x="142" y="76" width="4" height="24" />
          <path d="M144 76 L112 80" stroke="#17324c" strokeWidth="2.4" />
        </g>
        <g fill="#f7c463">
          <rect x="40" y="82" width="22" height="8" rx="1.5" />
          <rect x="46" y="72" width="12" height="8" rx="1.5" />
          <rect x="112" y="88" width="16" height="6" rx="1.5" />
        </g>
        <g stroke="#ffd3a2" strokeWidth="1.8" strokeLinecap="round" opacity="0.75">
          <path d="M28 116 H54 M68 120 H96 M118 116 H138 M34 126 H60 M106 128 H132" />
        </g>
        <g fill="#17324c">
          <path d="M84 124 C88 116 96 116 100 124 Z" />
          <path d="M92 120 V104 M92 106 L98 110" stroke="#17324c" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d="M92 20 V132 M18 76 H166" stroke={INK} strokeWidth="2.8" opacity="0.86" />
        <rect x="10" y="130" width="164" height="8" rx="3" fill="#d8a668" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Route confirmation board */}
      <g>
        <rect x="186" y="22" width="198" height="124" rx="12" fill="#0a1a30" opacity="0.4" />
        <rect x="182" y="18" width="198" height="124" rx="12" fill="#12224a" stroke={INK} strokeWidth="3" />
        <rect x="190" y="26" width="182" height="108" rx="7" fill="#17305a" />
        <g opacity="0.3" stroke="#8db8e8" strokeWidth="1">
          <path d="M190 56 H372 M190 88 H372 M190 118 H372 M236 26 V134 M282 26 V134 M328 26 V134" />
        </g>
        {/* header strip */}
        <rect x="198" y="33" width="58" height="12" rx="6" fill={GOLD} />
        <circle cx="205" cy="39" r="3" fill={INK} />
        <path d="M213 39 H246" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <g transform="translate(346 39)">
          <circle r="9" fill={CREAM} stroke={INK} strokeWidth="1.8" />
          <path d="M0 -5 V0 L4 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
        {/* route line and stops */}
        <path
          d="M204 112 C228 104 230 82 256 82 C282 82 288 106 312 100 C330 96 336 72 354 64"
          fill="none"
          stroke={GOLD}
          strokeWidth="3.6"
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
        <g>
          <circle cx="204" cy="112" r="10" fill={TEAL} stroke={CREAM} strokeWidth="2.4" />
          <circle cx="204" cy="112" r="3.6" fill={CREAM} />
          <circle cx="256" cy="82" r="10" fill={GOLD} stroke={CREAM} strokeWidth="2.4" />
          <path d="M251.5 82 l3 3 l6 -6.5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="312" cy="100" r="11" fill={TEAL} stroke={CREAM} strokeWidth="2.4" />
          <path d="M307 100 l3.4 3.4 l6.6 -7" fill="none" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="354" cy="64" r="14" fill="none" stroke={GOLD} strokeWidth="2.4" opacity="0.55" />
          <circle cx="354" cy="64" r="10" fill={CREAM} stroke={INK} strokeWidth="2" />
          <path d="M349.5 64 l3.2 3.2 l6 -6.4" fill="none" stroke={TEAL_DEEP} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* dispatch tickets clipped at the bottom of the board */}
        <g>
          <rect x="198" y="95" width="42" height="31" rx="5" fill={CREAM} stroke={INK} strokeWidth="1.8" />
          <path d="M204 102 H232 M204 108 H228 M204 114 H220" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.62" />
          <circle cx="233" cy="118" r="4" fill={CORAL} />
          <rect x="268" y="110" width="36" height="18" rx="5" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <path d="M276 119 H296" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Wall radio */}
      <g>
        <rect x="166" y="154" width="24" height="30" rx="5" fill={GOLD} stroke={INK} strokeWidth="2.2" />
        <path d="M171 154 V146" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="178" cy="164" r="5" fill={INK} />
        <path d="M174 175 H182" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Dispatch courier behind the counter */}
      <g>
        {/* cape */}
        <path d="M92 128 C56 138 42 168 52 202 L98 196 Z" fill={GOLD} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M172 128 C194 134 204 146 208 160 L184 168 Z" fill={GOLD_DEEP} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        {/* body */}
        <rect x="98" y="122" width="76" height="78" rx="24" fill={TEAL} stroke={INK} strokeWidth="3" />
        <path d="M112 134 C124 148 124 164 118 178" fill="none" stroke="#7fe3d8" strokeWidth="3.4" opacity="0.6" strokeLinecap="round" />
        <rect x="106" y="172" width="64" height="12" rx="4" fill={INK} />
        <rect x="133" y="169" width="17" height="18" rx="4" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        <rect x="114" y="175" width="13" height="15" rx="3.5" fill="#2f6f8f" stroke={INK} strokeWidth="1.6" />
        <circle cx="116" cy="139" r="5" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        <path d="M114.5 137 l1 2.2 l2.3 0.3 l-1.7 1.6 l0.4 2.3 l-2 -1.1 l-2 1.1 l0.4 -2.3 l-1.7 -1.6 l2.3 -0.3 Z" fill={INK} />
        {/* clipboard on the left side */}
        <g transform="rotate(-7 72 158)">
          <rect x="50" y="128" width="44" height="60" rx="6" fill={GOLD} stroke={INK} strokeWidth="2.4" />
          <rect x="56" y="139" width="32" height="42" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <rect x="63" y="124" width="18" height="10" rx="4" fill={CREAM} stroke={INK} strokeWidth="2" />
          <path d="M61 150 l3 3 l6 -7" fill="none" stroke={TEAL_DEEP} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 149 H83 M62 160 H83 M62 167 H78" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.72" />
        </g>
        <path d="M100 144 C88 146 78 152 72 158" fill="none" stroke={TEAL} strokeWidth="16" strokeLinecap="round" />
        <path d="M100 144 C88 146 78 152 72 158" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.18" />
        <circle cx="69" cy="160" r="7.5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        {/* scanner arm reaching toward the parcel */}
        <path d="M164 146 C178 154 194 158 212 158" fill="none" stroke={TEAL} strokeWidth="16" strokeLinecap="round" />
        <path d="M164 146 C178 154 194 158 212 158" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.18" />
        <circle cx="214" cy="158" r="8" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <g transform="rotate(-8 224 158)">
          <rect x="214" y="151" width="24" height="15" rx="4" fill={INK} />
          <rect x="219" y="154" width="9" height="6" rx="1.4" fill="#7fe3d8" />
          <path d="M226 157 H234" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        </g>
        {/* scanner beam */}
        <path d="M238 156 L284 166 L278 184 Z" fill="#7fe3d8" opacity="0.3" />
        <g stroke="#aefaf2" strokeWidth="1.8" strokeLinecap="round" opacity="0.8">
          <path d="M254 158 L259 169 M266 162 L270 174" />
        </g>
        {/* head */}
        <circle cx="136" cy="92" r="29" fill="#fff1d8" stroke={INK} strokeWidth="3" />
        <path d="M107 88 C105 66 120 55 136 55 C154 55 168 66 166 88 C158 78 150 74 136 74 C122 74 114 78 107 88 Z" fill={INK} />
        <circle cx="136" cy="55" r="10" fill={INK} />
        <path d="M130 52 C133 48 139 48 142 52" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
        <circle cx="125" cy="93" r="4" fill={INK} />
        <circle cx="147" cy="93" r="4" fill={INK} />
        <circle cx="126.4" cy="91.6" r="1.3" fill="#fff" />
        <circle cx="148.4" cy="91.6" r="1.3" fill="#fff" />
        <path d="M126 104 Q136 112 146 104" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="116" cy="102" r="4.5" fill="#ea9b83" opacity="0.55" />
        <circle cx="156" cy="102" r="4.5" fill="#ea9b83" opacity="0.55" />
        {/* gold collar */}
        <path d="M112 120 Q136 134 160 120 L162 130 Q136 145 110 130 Z" fill={GOLD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>

      {/* Operations counter */}
      <g>
        <rect x="0" y="190" width="400" height="22" rx="5" fill={`url(#${u}-counter)`} stroke={INK} strokeWidth="3" />
        <rect x="0" y="212" width="400" height="38" fill={`url(#${u}-front)`} stroke={INK} strokeWidth="3" />
        <g stroke="#7fe3d8" strokeWidth="1.8" opacity="0.28">
          <path d="M14 226 H128 M152 226 H266 M290 226 H386" />
        </g>
        {/* conveyor belt under the parcels */}
        <rect x="250" y="196" width="150" height="14" rx="7" fill={INK} />
        {[264, 286, 308, 330, 352, 374, 392].map((x) => (
          <circle key={x} cx={x} cy="203" r="4.2" fill="#8aa0b5" />
        ))}
        {/* parcel being scanned */}
        <g>
          <rect x="270" y="150" width="74" height="48" rx="4" fill={`url(#${u}-box)`} stroke={INK} strokeWidth="2.6" />
          <rect x="270" y="150" width="74" height="12" rx="3" fill="#f4cf97" stroke={INK} strokeWidth="2" />
          <rect x="300" y="150" width="12" height="48" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <rect x="312" y="166" width="26" height="21" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.8" />
          <g stroke={INK} strokeWidth="1.6">
            <path d="M315 171 V182 M318.5 171 V182 M321 171 V182 M325.5 171 V182 M328.5 171 V182 M332 171 V182 M334.5 171 V182" />
          </g>
          <circle cx="336" cy="183" r="4.2" fill={TEAL_DEEP} />
          <path d="M334.2 183 l1.4 1.5 l2.5 -3" fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M278 160 H294 M278 164 H290" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </g>
        {/* smaller parcel */}
        <g>
          <rect x="352" y="168" width="38" height="29" rx="3" fill={`url(#${u}-box)`} stroke={INK} strokeWidth="2.4" />
          <rect x="369" y="168" width="7" height="29" fill={CORAL} stroke={INK} strokeWidth="1.6" />
          <path d="M356 177 H365 M356 182 H363" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
        {/* radio on the counter */}
        <g transform="rotate(5 176 180)">
          <rect x="166" y="168" width="25" height="24" rx="4" fill={INK} />
          <rect x="170" y="172" width="12" height="6" rx="1.4" fill="#7fe3d8" />
          <circle cx="180" cy="185" r="3.4" fill={GOLD} />
          <path d="M188 168 V156" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
        {/* tape roll */}
        <g>
          <circle cx="40" cy="183" r="12" fill="#e9d9b8" stroke={INK} strokeWidth="2.4" />
          <circle cx="40" cy="183" r="5" fill={INK} />
          <path d="M40 176 C48 178 54 184 54 190" fill="none" stroke="#e9d9b8" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
    </>
  );
}

/* --------------------------------------------------------------------------
   3. Pitch — the call room
   -------------------------------------------------------------------------- */

function CoachAtWork({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f8de" />
          <stop offset="1" stopColor="#c4df99" />
        </linearGradient>
        <linearGradient id={`${u}-garden`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd8c0" />
          <stop offset="0.58" stopColor="#4fa36a" />
          <stop offset="1" stopColor="#1c5b3a" />
        </linearGradient>
        <linearGradient id={`${u}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5a262" />
          <stop offset="1" stopColor="#815029" />
        </linearGradient>
        <linearGradient id={`${u}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b5734" />
          <stop offset="1" stopColor="#0f3b22" />
        </linearGradient>
        <linearGradient id={`${u}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset="1" stopColor="#e8f3dc" />
        </linearGradient>
        <radialGradient id={`${u}-sun`} cx="0.5" cy="0.1" r="0.9">
          <stop offset="0" stopColor="#fff8c6" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#fff8c6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff8c6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-wall)`} />
      <rect width="400" height="250" fill={`url(#${u}-sun)`} />
      {/* Ceiling beams */}
      <g stroke="#57763d" strokeWidth="2" opacity="0.35">
        <path d="M0 14 H400 M0 32 H130 M214 32 H400" />
      </g>

      {/* Garden window */}
      <g>
        <path
          d="M238 156 V64 C238 34 262 16 294 16 C326 16 350 34 350 64 V156 Z"
          fill={`url(#${u}-garden)`}
          stroke={INK}
          strokeWidth="3.2"
        />
        <path d="M238 116 C260 100 280 108 298 98 C316 88 336 98 350 88 V156 H238 Z" fill="#2e7a49" />
        <path d="M238 136 C268 122 316 126 350 110 V156 H238 Z" fill="#175233" />
        <g fill="#123f29">
          <circle cx="260" cy="72" r="21" />
          <circle cx="300" cy="54" r="26" />
          <circle cx="334" cy="76" r="20" />
          <path d="M276 156 V96 M276 108 L264 100 M276 120 L288 108" stroke="#123f29" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g fill="#e7f5b3" opacity="0.8">
          <circle cx="253" cy="62" r="3" />
          <circle cx="310" cy="42" r="3.4" />
          <circle cx="336" cy="66" r="2.8" />
          <circle cx="284" cy="84" r="2.6" />
        </g>
        <path d="M294 16 V156 M238 80 H350 M238 118 H350" stroke={INK} strokeWidth="2.6" />
        <rect x="228" y="154" width="132" height="9" rx="3" fill="#c99a58" stroke={INK} strokeWidth="2.2" />
        {/* potted plant on sill */}
        <g>
          <path d="M330 154 L326 140 H346 L342 154 Z" fill={CORAL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M336 140 C326 134 322 126 326 120 C334 124 338 130 336 140 Z" fill="#2f8a4e" stroke={INK} strokeWidth="1.8" />
          <path d="M336 140 C342 130 350 126 354 130 C352 138 346 142 336 140 Z" fill="#4baa60" stroke={INK} strokeWidth="1.8" />
        </g>
      </g>

      {/* Pipeline board on the wall */}
      <g>
        <rect x="18" y="26" width="118" height="108" rx="9" fill="#3b5a2c" opacity="0.28" />
        <rect x="15" y="22" width="118" height="108" rx="9" fill="#fff7e4" stroke={INK} strokeWidth="2.8" />
        <rect x="24" y="31" width="48" height="12" rx="6" fill={INK} />
        <path d="M31 37 H63" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M26 56 V112 M66 56 V112 M104 56 V112" stroke="#9db18d" strokeWidth="1.6" strokeDasharray="2 4" />
        <g>
          <rect x="25" y="58" width="34" height="17" rx="4" fill="#dff0c3" stroke={INK} strokeWidth="1.6" />
          <rect x="25" y="80" width="34" height="17" rx="4" fill="#ffe8a9" stroke={INK} strokeWidth="1.6" />
          <rect x="25" y="102" width="34" height="15" rx="4" fill="#f7d9ca" stroke={INK} strokeWidth="1.6" />
          <path d="M30 64 H52 M30 69 H46 M30 86 H50 M30 91 H44 M30 108 H49" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
        <g>
          <rect x="68" y="76" width="34" height="17" rx="4" fill="#ffe8a9" stroke={INK} strokeWidth="1.6" />
          <rect x="68" y="98" width="34" height="17" rx="4" fill="#dff0c3" stroke={INK} strokeWidth="1.6" />
          <path d="M73 82 H90 M73 87 H86 M73 104 H91 M73 109 H84" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </g>
        <g>
          <rect x="106" y="60" width="20" height="30" rx="4" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <path d="M116 65 l3 6 l6.4 0.8 l-4.6 4.4 l1.2 6.4 l-6 -3.2 l-6 3.2 l1.2 -6.4 l-4.6 -4.4 l6.4 -0.8 Z" fill={CREAM} stroke={INK} strokeWidth="1.4" />
        </g>
        <path d="M103 50 C112 46 116 46 122 54" fill="none" stroke={CORAL} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M117 48 L123 54 L115 56" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="25" r="4.4" fill={CORAL} stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Coach badger behind the desk */}
      <g>
        {/* body: navy blazer, cream shirt, teal tie */}
        <rect x="98" y="122" width="86" height="82" rx="27" fill="#1e3566" stroke={INK} strokeWidth="3" />
        <path d="M112 130 C122 146 126 164 122 182" fill="none" stroke="#496ba5" strokeWidth="3.4" opacity="0.55" strokeLinecap="round" />
        <path d="M124 124 L141 152 L158 124 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M136 137 L146 137 L143 146 L149 174 L141 183 L133 174 L139 146 Z" fill={TEAL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M116 125 L141 154 L104 140 Z" fill="#2b4a86" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M166 125 L141 154 L178 140 Z" fill="#2b4a86" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="160" cy="168" r="6" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        {/* left arm holding a follow-up notepad */}
        <path d="M102 142 C86 150 78 164 74 176" fill="none" stroke="#1e3566" strokeWidth="18" strokeLinecap="round" />
        <path d="M102 142 C86 150 78 164 74 176" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.2" />
        <g transform="rotate(-6 68 186)">
          <rect x="46" y="164" width="46" height="42" rx="4" fill={GOLD} stroke={INK} strokeWidth="2.4" />
          <rect x="51" y="170" width="36" height="25" rx="2.5" fill={PAPER} stroke={INK} strokeWidth="1.6" />
          <path d="M56 176 H80 M56 181 H77 M56 186 H72" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <path d="M76 190 l4 4 l8 -9" fill="none" stroke={TEAL_DEEP} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <circle cx="69" cy="182" r="8" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        {/* right arm pointing at the laptop */}
        <path d="M178 146 C194 148 208 142 218 134" fill="none" stroke="#1e3566" strokeWidth="18" strokeLinecap="round" />
        <path d="M178 146 C194 148 208 142 218 134" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.2" />
        <circle cx="222" cy="132" r="8.5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <path d="M226 130 L250 118" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {/* ears */}
        <circle cx="104" cy="57" r="15" fill={CREAM} stroke={INK} strokeWidth="2.8" />
        <circle cx="176" cy="57" r="15" fill={CREAM} stroke={INK} strokeWidth="2.8" />
        <circle cx="104" cy="57" r="7" fill="#d8c7a4" />
        <circle cx="176" cy="57" r="7" fill="#d8c7a4" />
        {/* head */}
        <circle cx="140" cy="88" r="38" fill="#fff4df" stroke={INK} strokeWidth="3" />
        <path d="M106 78 C106 56 120 46 138 46 C128 58 122 74 120 98 C112 94 107 87 106 78 Z" fill={INK} />
        <path d="M174 78 C174 56 160 46 142 46 C152 58 158 74 160 98 C168 94 173 87 174 78 Z" fill={INK} />
        <ellipse cx="140" cy="98" rx="19" ry="17" fill="#fffbf2" />
        <circle cx="124" cy="88" r="7" fill="#fff" stroke={INK} strokeWidth="1.8" />
        <circle cx="156" cy="88" r="7" fill="#fff" stroke={INK} strokeWidth="1.8" />
        <circle cx="125.5" cy="88" r="3.2" fill={INK} />
        <circle cx="154.5" cy="88" r="3.2" fill={INK} />
        <ellipse cx="140" cy="102" rx="7.4" ry="5.2" fill={INK} />
        <path d="M131 111 Q140 118 149 111" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="111" cy="101" rx="5.4" ry="3.2" fill="#e98a6f" opacity="0.55" />
        <ellipse cx="169" cy="101" rx="5.4" ry="3.2" fill="#e98a6f" opacity="0.55" />
        {/* gold cap */}
        <path d="M102 74 C100 46 120 30 142 30 C164 30 184 46 180 74 Z" fill={GOLD} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M102 74 C120 66 160 66 180 74" fill="none" stroke={INK} strokeWidth="2.2" />
        <rect x="131" y="20" width="20" height="11" rx="5.5" fill="#ffe58a" stroke={INK} strokeWidth="2" />
        <path d="M179 68 C196 68 208 74 216 82 C200 84 186 82 176 78 Z" fill={GOLD_DEEP} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {/* headset */}
        <path d="M100 68 C96 44 114 28 140 28 C154 28 166 33 174 42" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
        <rect x="88" y="80" width="14" height="22" rx="6" fill={TEAL} stroke={INK} strokeWidth="2.2" />
        <path d="M94 102 C94 118 102 124 116 124" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="119" cy="124" r="4.2" fill={GOLD} stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Desk */}
      <g>
        <rect x="12" y="192" width="378" height="24" rx="8" fill={`url(#${u}-desk)`} stroke={INK} strokeWidth="3" />
        <rect x="20" y="214" width="362" height="36" fill={`url(#${u}-front)`} stroke={INK} strokeWidth="3" />
        <g stroke="#6fbf7c" strokeWidth="1.8" opacity="0.3">
          <path d="M38 226 H164 M190 226 H316 M340 226 H368" />
        </g>

        {/* laptop with live call tiles */}
        <g>
          <path d="M236 180 H350 L364 190 H222 Z" fill="#c8d3d8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="232" y="118" width="114" height="68" rx="7" fill={INK} stroke={INK} strokeWidth="3" />
          <rect x="238" y="124" width="102" height="56" rx="4" fill={`url(#${u}-screen)`} />
          <rect x="244" y="130" width="42" height="22" rx="4" fill={TEAL} stroke={GOLD} strokeWidth="2.4" />
          <circle cx="258" cy="139" r="4.4" fill={CREAM} />
          <path d="M250 150 C252 145 264 145 266 150" fill={CREAM} />
          <rect x="291" y="130" width="20" height="22" rx="4" fill="#e2efcf" stroke={INK} strokeWidth="1.6" />
          <circle cx="301" cy="139" r="4.2" fill={GOLD_DEEP} />
          <path d="M295 149 C297 145 305 145 307 149" fill={GOLD_DEEP} opacity="0.65" />
          <rect x="315" y="130" width="19" height="22" rx="4" fill="#f5e5c4" stroke={INK} strokeWidth="1.6" />
          <circle cx="324.5" cy="139" r="4.2" fill={CORAL} />
          <path d="M319 149 C321 145 328 145 330 149" fill={CORAL} opacity="0.65" />
          <g stroke={INK} strokeWidth="2.2" strokeLinecap="round">
            <path d="M247 160 H274 M247 166 H266 M247 172 H270" opacity="0.65" />
            <path d="M294 162 V172 M301 158 V172 M308 164 V172" stroke={TEAL_DEEP} />
          </g>
          <circle cx="244" cy="164" r="2.4" fill={CORAL} />
          <path d="M238 124 H340" stroke={INK} strokeWidth="1.4" opacity="0.18" />
        </g>

        {/* open follow-up notes */}
        <g transform="rotate(4 160 207)">
          <rect x="128" y="192" width="66" height="27" rx="4" fill={PAPER} stroke={INK} strokeWidth="2.2" />
          <path d="M135 199 H184 M135 205 H180 M135 211 H170" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.62" />
          <path d="M178 196 l4 4 l7 -8" fill="none" stroke={TEAL_DEEP} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* mug */}
        <g>
          <path d="M364 172 C376 170 378 182 366 185" fill="none" stroke={INK} strokeWidth="2.8" />
          <rect x="342" y="170" width="26" height="24" rx="6" fill={CREAM} stroke={INK} strokeWidth="2.4" />
          <path d="M344 186 H366" stroke={GOLD} strokeWidth="4" />
          <path d="M349 162 C346 157 352 154 349 148 M358 162 C355 157 361 154 358 148" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
        </g>
        {/* pen cup */}
        <g>
          <rect x="368" y="140" width="22" height="54" rx="5" fill="#1e3566" stroke={INK} strokeWidth="2.2" />
          <path d="M373 140 V118 M379 140 V112 M385 140 V122" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M371 118 l2 -5 l2 5 M377 112 l2 -5 l2 5 M383 122 l2 -4 l2 4" fill={CORAL} stroke={INK} strokeWidth="1.2" />
        </g>
        {/* phone on a stand */}
        <g>
          <rect x="44" y="170" width="34" height="22" rx="5" fill={INK} />
          <rect x="49" y="174" width="24" height="11" rx="2" fill="#dff0c3" />
          <path d="M52 179 H70" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M50 192 L46 200 H76 L72 192" fill={GOLD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      </g>

      {/* Call sound marks */}
      <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.6">
        <path d="M338 108 C344 100 344 92 338 84" />
        <path d="M348 112 C357 100 357 88 348 76" />
      </g>
      <g fill={GOLD} stroke={INK} strokeWidth="1.2">
        <path d="M196 88 l2.6 5.4 l5.8 0.8 l-4.2 4 l1 5.8 l-5.2 -2.8 l-5.2 2.8 l1 -5.8 l-4.2 -4 l5.8 -0.8 Z" />
      </g>
    </>
  );
}

/* --------------------------------------------------------------------------
   4. Clause — the contract review chamber
   -------------------------------------------------------------------------- */

function StanAtWork({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4f4f8" />
          <stop offset="1" stopColor="#a3d2e1" />
        </linearGradient>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#082b44" />
          <stop offset="0.55" stopColor="#2f83a8" />
          <stop offset="1" stopColor="#c8f0fa" />
        </linearGradient>
        <linearGradient id={`${u}-peak`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fc9e2" />
          <stop offset="0.5" stopColor="#2f7ea3" />
          <stop offset="1" stopColor="#0d3c5c" />
        </linearGradient>
        <linearGradient id={`${u}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f7e94" />
          <stop offset="1" stopColor="#17465c" />
        </linearGradient>
        <linearGradient id={`${u}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123a4f" />
          <stop offset="1" stopColor="#0b2839" />
        </linearGradient>
        <radialGradient id={`${u}-lamp`} cx="0.5" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#fff3bf" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe38a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-wall)`} />
      <g opacity="0.28" stroke="#5f9bb0" strokeWidth="1.2">
        <path d="M0 24 H400 M0 176 H400 M110 24 V176" />
      </g>

      {/* Tall arched window with crystal peaks */}
      <g>
        <path
          d="M226 150 V56 C226 30 246 12 272 12 C298 12 318 30 318 56 V150 Z"
          fill={`url(#${u}-sky)`}
          stroke={INK}
          strokeWidth="3.2"
        />
        <circle cx="298" cy="42" r="17" fill="#fff3c9" opacity="0.35" />
        <circle cx="298" cy="42" r="9" fill="#fff8dc" />
        <path d="M226 142 L250 86 L266 112 L280 74 L314 142 Z" fill={`url(#${u}-peak)`} />
        <path d="M250 86 L240 100 L250 97 L258 106 L266 97 Z" fill="#e6fbff" opacity="0.88" />
        <path d="M280 74 L270 91 L280 87 L289 98 L298 86 Z" fill="#e6fbff" opacity="0.75" />
        <path d="M318 142 L292 108 L272 142 Z" fill="#236f92" />
        <path d="M226 150 C252 138 290 144 318 136 V150 Z" fill="#bfeffa" />
        <path d="M272 12 V150 M226 70 H318 M226 110 H318" stroke={INK} strokeWidth="2.4" />
        <rect x="218" y="149" width="108" height="9" rx="3" fill="#c59f6d" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Bookshelf with law books and scales */}
      <g>
        <rect x="14" y="42" width="92" height="126" rx="4" fill="#2a6b84" stroke={INK} strokeWidth="2.8" />
        <rect x="19" y="47" width="82" height="116" fill="#17465c" />
        <path d="M19 84 H101 M19 122 H101" stroke={INK} strokeWidth="3" />
        {/* scales of justice on the shelf top */}
        <g>
          <path d="M60 14 V36 M42 36 H78 M42 36 V48 M78 36 V48" stroke={GOLD_DEEP} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M34 48 C36 56 48 56 50 48 Z M70 48 C72 56 84 56 86 48 Z" fill={GOLD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="60" cy="12" r="4.2" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        </g>
        {/* books row 1 */}
        <g stroke={INK} strokeWidth="1.6">
          <rect x="24" y="55" width="10" height="29" fill={GOLD} />
          <rect x="34" y="59" width="8" height="25" fill="#d76a4a" />
          <rect x="42" y="53" width="12" height="31" fill="#e9f6f8" />
          <rect x="54" y="61" width="9" height="23" fill={GOLD} />
          <rect x="63" y="55" width="11" height="29" fill="#4aa8c4" />
          <rect x="74" y="60" width="9" height="24" fill="#fff3d6" />
          <path d="M83 63 L94 60 L96 84 L85 87 Z" fill="#d76a4a" />
        </g>
        {/* books row 2 */}
        <g stroke={INK} strokeWidth="1.6">
          <rect x="24" y="93" width="12" height="29" fill="#e9f6f8" />
          <rect x="36" y="89" width="10" height="33" fill={GOLD} />
          <rect x="46" y="95" width="9" height="27" fill="#4aa8c4" />
          <rect x="55" y="91" width="12" height="31" fill="#d76a4a" />
          <rect x="67" y="96" width="9" height="26" fill="#fff3d6" />
          <rect x="76" y="90" width="9" height="32" fill="#2c6f87" />
        </g>
        {/* books row 3 */}
        <g stroke={INK} strokeWidth="1.6">
          <rect x="24" y="131" width="10" height="28" fill="#d76a4a" />
          <rect x="34" y="127" width="12" height="32" fill="#4aa8c4" />
          <rect x="46" y="133" width="9" height="26" fill={GOLD} />
          <rect x="55" y="129" width="11" height="30" fill="#e9f6f8" />
          <path d="M66 132 L78 129 L81 157 L69 160 Z" fill={GOLD} />
          <rect x="82" y="130" width="10" height="29" fill="#2c6f87" />
        </g>
      </g>

      {/* Pinned review checklist */}
      <g>
        <rect x="124" y="42" width="74" height="92" rx="5" fill="#f7efdc" stroke={INK} strokeWidth="2.4" />
        <circle cx="161" cy="42" r="5" fill={CORAL} stroke={INK} strokeWidth="1.8" />
        <rect x="132" y="52" width="38" height="10" rx="5" fill={INK} />
        <path d="M137 57 H160" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
        {[72, 86, 100, 114].map((y, i) => (
          <g key={y}>
            <rect x="133" y={y} width="10" height="10" rx="2.5" fill={i < 2 ? TEAL : i === 2 ? CORAL : PAPER} stroke={INK} strokeWidth="1.6" />
            {i < 2 && <path d={`M135.5 ${y + 5} l2 2.2 l4 -4.6`} fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
            {i === 2 && <path d={`M136 ${y + 2} L140 ${y + 8} M140 ${y + 2} L136 ${y + 8}`} stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" />}
            <path d={`M149 ${y + 5} H194`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          </g>
        ))}
        <rect x="160" y="122" width="36" height="13" rx="3" fill="#f3c246" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Clause heron behind the desk */}
      <g>
        {/* neck */}
        <path
          d="M150 168 C132 168 124 148 130 126 C134 112 144 104 148 92 C152 78 146 68 136 66 C126 64 116 72 116 84"
          fill="none"
          stroke={INK}
          strokeWidth="32"
          strokeLinecap="round"
        />
        <path
          d="M150 168 C132 168 124 148 130 126 C134 112 144 104 148 92 C152 78 146 68 136 66 C126 64 116 72 116 84"
          fill="none"
          stroke="#fbf6e9"
          strokeWidth="27"
          strokeLinecap="round"
        />
        {/* body */}
        <ellipse cx="146" cy="156" rx="45" ry="42" fill="#fbf6e9" stroke={INK} strokeWidth="3" />
        <path d="M116 140 C130 132 154 136 170 152 C162 176 128 182 114 166 Z" fill="#dfeef3" opacity="0.85" />
        {/* teal waistcoat and collar */}
        <path d="M120 138 C130 150 160 150 170 138 L174 178 C156 194 132 194 116 178 Z" fill="#155d75" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M136 142 L146 162 L156 142" fill="none" stroke={CREAM} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="146" cy="170" r="4" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        {/* left wing holding a rulebook */}
        <path d="M112 154 C96 158 86 168 82 178" fill="none" stroke="#fbf6e9" strokeWidth="20" strokeLinecap="round" />
        <path d="M112 154 C96 158 86 168 82 178" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
        <g transform="rotate(-7 68 178)">
          <rect x="48" y="158" width="40" height="34" rx="4" fill={TEAL} stroke={INK} strokeWidth="2.4" />
          <rect x="53" y="163" width="30" height="24" rx="2" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <path d="M60 170 H76 M60 176 H73 M60 182 H78" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <path d="M84 163 V187" stroke={INK} strokeWidth="2.4" />
        </g>
        {/* right wing with pen */}
        <path d="M180 154 C196 160 206 172 214 182" fill="none" stroke="#fbf6e9" strokeWidth="20" strokeLinecap="round" />
        <path d="M180 154 C196 160 206 172 214 182" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
        <path d="M208 170 L232 188" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M230 187 L238 193 L231 193 Z" fill={CORAL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="207" cy="181" r="8" fill="#fbf6e9" stroke={INK} strokeWidth="2.2" />
        {/* head */}
        <circle cx="114" cy="76" r="22" fill="#fbf6e9" stroke={INK} strokeWidth="3" />
        <path d="M108 58 C112 46 126 46 132 54 C126 54 122 58 120 64 Z" fill="#155d75" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M134 70 L172 78 L134 84 Z" fill={GOLD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M134 78 L166 79 L134 84 Z" fill={GOLD_DEEP} opacity="0.75" />
        <circle cx="122" cy="72" r="7.4" fill="#fffdf7" stroke={INK} strokeWidth="2" />
        <circle cx="123.4" cy="73" r="2.6" fill={INK} />
        <circle cx="124.4" cy="72" r="1" fill="#fff" />
        <path d="M114 64 C119 60 126 61 130 65" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="102" cy="80" r="3.6" fill="#e98a6f" opacity="0.45" />
      </g>

      {/* Desk */}
      <g>
        <rect x="8" y="192" width="384" height="24" rx="8" fill={`url(#${u}-desk)`} stroke={INK} strokeWidth="3" />
        <rect x="16" y="214" width="368" height="36" fill={`url(#${u}-front)`} stroke={INK} strokeWidth="3" />
        <path d="M28 230 H150 M172 230 H292 M316 230 H374" stroke={GOLD} strokeWidth="1.6" opacity="0.35" />
        {/* brass lamp on the right, arching over the contract */}
        <g>
          <ellipse cx="354" cy="190" rx="20" ry="5.5" fill={GOLD_DEEP} stroke={INK} strokeWidth="2.2" />
          <path d="M354 188 V100 C354 84 344 74 330 74 L310 74" fill="none" stroke={GOLD_DEEP} strokeWidth="5" strokeLinecap="round" />
          <path d="M354 188 V100 C354 84 344 74 330 74 L310 74" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M288 90 C288 74 300 62 314 62 C328 62 338 74 338 90 Z" fill="#1c6d85" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="313" cy="90" rx="25" ry="5.5" fill="#ffe9a8" stroke={INK} strokeWidth="2.2" />
          <path d="M313 96 L252 192 L342 192 Z" fill={`url(#${u}-lamp)`} />
        </g>
        {/* Contract stack on a reading slope */}
        <g transform="rotate(-3 282 168)">
          <rect x="222" y="142" width="138" height="62" rx="4" fill="#c9e5ee" stroke={INK} strokeWidth="2.4" />
          <rect x="218" y="138" width="138" height="62" rx="4" fill="#f7f0df" stroke={INK} strokeWidth="2.4" />
          <rect x="230" y="147" width="44" height="8" rx="4" fill={INK} />
          <path d="M280 151 H346" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
          {[163, 169, 175, 181, 187].map((y, i) => (
            <path key={y} d={`M230 ${y} H${i === 2 ? 306 : 340}`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity={i === 2 ? "0.2" : "0.6"} />
          ))}
          {/* highlighted clause */}
          <rect x="229" y="177" width="78" height="8" rx="2" fill="#f7c7b3" />
          <rect x="310" y="174" width="32" height="14" rx="3" fill={CORAL} stroke={INK} strokeWidth="1.8" />
          <text x="326" y="184" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="600" fill={CREAM}>
            §4.2
          </text>
          {/* red editorial marks */}
          <path d="M234 168 C242 165 244 172 252 169 C260 166 262 173 270 170" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M312 162 L348 140" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        </g>
        {/* magnifier over the clause */}
        <g transform="rotate(18 318 158)">
          <path d="M322 170 L340 192" stroke="#7b4a2a" strokeWidth="6" strokeLinecap="round" />
          <circle cx="316" cy="158" r="20" fill="#c6f3ff" fillOpacity="0.32" stroke={GOLD} strokeWidth="5" />
          <circle cx="316" cy="158" r="20" fill="none" stroke={INK} strokeWidth="1.6" />
          <path d="M306 150 C310 144 320 142 328 148" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        </g>
        {/* review stamp block */}
        <g transform="rotate(4 352 178)">
          <rect x="340" y="160" width="25" height="18" rx="4" fill={CORAL} stroke={INK} strokeWidth="2.2" />
          <rect x="345" y="155" width="15" height="7" rx="3" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <path d="M344 168 H361 M344 173 H356" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
        {/* law book stack on the left */}
        <g>
          <rect x="34" y="178" width="64" height="14" rx="3" fill="#1c6d85" stroke={INK} strokeWidth="2.4" />
          <rect x="40" y="167" width="54" height="11" rx="3" fill={GOLD} stroke={INK} strokeWidth="2.4" />
          <rect x="46" y="158" width="44" height="9" rx="3" fill="#d76a4a" stroke={INK} strokeWidth="2.4" />
          <path d="M42 185 H88 M47 172.5 H84 M52 162.5 H82" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        </g>
      </g>

      {/* Floating paper sheet */}
      <g transform="rotate(8 202 78)">
        <path d="M186 62 H216 L222 68 V94 H186 Z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M216 62 V68 H222" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M192 74 H214 M192 80 H212 M192 86 H206" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <rect x="197" y="88" width="14" height="5" rx="1.5" fill={CORAL} />
      </g>
    </>
  );
}

/* --------------------------------------------------------------------------
   5. Ledger — the month-end close desk
   -------------------------------------------------------------------------- */

function TallyAtWork({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17327a" />
          <stop offset="1" stopColor="#2a5fb6" />
        </linearGradient>
        <linearGradient id={`${u}-porthole`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#092051" />
          <stop offset="0.52" stopColor="#2e74c4" />
          <stop offset="0.75" stopColor="#8fd3f4" />
          <stop offset="1" stopColor="#1f78c9" />
        </linearGradient>
        <linearGradient id={`${u}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a7ed0" />
          <stop offset="1" stopColor="#0b3d7d" />
        </linearGradient>
        <linearGradient id={`${u}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d0a063" />
          <stop offset="1" stopColor="#85552c" />
        </linearGradient>
        <linearGradient id={`${u}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13275c" />
          <stop offset="1" stopColor="#0b1940" />
        </linearGradient>
        <linearGradient id={`${u}-monitor`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset="1" stopColor="#e3efff" />
        </linearGradient>
        <radialGradient id={`${u}-banker`} cx="0.5" cy="0.2" r="0.85">
          <stop offset="0" stopColor="#fff1ad" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#ffe58a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffe58a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-bear`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bd7d4a" />
          <stop offset="1" stopColor="#995e32" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-wall)`} />
      <g opacity="0.2" stroke="#9ec9ff" strokeWidth="1.2">
        <path d="M0 18 H400 M0 176 H400 M118 18 V176" />
      </g>

      {/* Porthole with moonlit atoll */}
      <g>
        <circle cx="318" cy="66" r="48" fill="#0c1b45" opacity="0.65" />
        <circle cx="318" cy="66" r="44" fill={`url(#${u}-porthole)`} stroke={INK} strokeWidth="3.2" />
        <clipPath id={`${u}-port-clip`}>
          <circle cx="318" cy="66" r="40" />
        </clipPath>
        <g clipPath={`url(#${u}-port-clip)`}>
          <circle cx="332" cy="42" r="17" fill="#fff2b0" opacity="0.28" />
          <circle cx="332" cy="42" r="10" fill="#fff3bd" />
          <g fill="#fff8dc">
            <circle cx="294" cy="34" r="1.8" />
            <circle cx="304" cy="52" r="1.3" />
            <circle cx="352" cy="30" r="1.5" />
            <circle cx="288" cy="56" r="1.2" />
          </g>
          <g fill="#ffffff" opacity="0.5">
            <ellipse cx="298" cy="56" rx="22" ry="5" />
            <ellipse cx="306" cy="52" rx="12" ry="4" />
          </g>
          <rect x="274" y="86" width="92" height="28" fill={`url(#${u}-sea)`} />
          <ellipse cx="322" cy="94" rx="31" ry="8" fill="#f4d791" />
          <ellipse cx="322" cy="92" rx="25" ry="5.5" fill="#2a8bd4" />
          <path d="M336 88 C334 76 342 68 350 64" fill="none" stroke="#5a381c" strokeWidth="3.6" strokeLinecap="round" />
          <g fill="#1f7a52">
            <path d="M350 64 C360 58 370 62 374 70 C364 68 356 68 350 64 Z" />
            <path d="M350 64 C342 54 330 54 324 62 C334 60 344 62 350 64 Z" />
            <path d="M350 64 C350 52 362 46 372 52 C362 54 356 58 350 64 Z" />
          </g>
          <g stroke="#c9f0ff" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.7">
            <path d="M282 100 H298 M312 104 H330 M342 100 H356 M288 110 H306" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.6">
            <path d="M280 47 C286 43 292 43 298 47" />
            <path d="M344 66 C350 62 356 62 362 66" />
          </g>
        </g>
        <circle cx="318" cy="66" r="44" fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx="318" cy="66" r="49" fill="none" stroke={GOLD} strokeWidth="3" opacity="0.85" />
        {[[292, 26], [344, 26], [292, 106], [344, 106], [274, 66], [362, 66]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        ))}
      </g>

      {/* Shelf with binders */}
      <g>
        <rect x="16" y="28" width="92" height="10" rx="3" fill="#d5a263" stroke={INK} strokeWidth="2.2" />
        <rect x="22" y="38" width="13" height="44" rx="2" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        <rect x="38" y="44" width="14" height="38" rx="2" fill={CORAL} stroke={INK} strokeWidth="1.8" />
        <rect x="55" y="40" width="12" height="42" rx="2" fill={TEAL} stroke={INK} strokeWidth="1.8" />
        <rect x="70" y="46" width="14" height="36" rx="2" fill={CREAM} stroke={INK} strokeWidth="1.8" />
        <circle cx="28.5" cy="56" r="3" fill={INK} />
        <path d="M44 54 H46 M61 50 H63 M76 56 H78" stroke={INK} strokeWidth="2" opacity="0.6" />
        <path d="M25 46 H32 M58 48 H64 M73 54 H81" stroke={INK} strokeWidth="1.8" opacity="0.45" />
        <rect x="90" y="52" width="12" height="30" rx="2" fill="#6f9df8" stroke={INK} strokeWidth="1.8" />
      </g>
      <g transform="rotate(-3 54 118)">
        <rect x="28" y="88" width="52" height="54" rx="5" fill="#fff7e4" stroke={INK} strokeWidth="2.4" />
        <rect x="34" y="95" width="28" height="7" rx="3.5" fill={INK} />
        <path d="M38 130 V116 M46 130 V108 M54 130 V120 M62 130 V102 M70 130 V112" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
        <path d="M36 136 H78" stroke={INK} strokeWidth="1.8" opacity="0.45" />
      </g>

      {/* Wall clock */}
      <g>
        <circle cx="176" cy="46" r="17" fill={CREAM} stroke={INK} strokeWidth="2.6" />
        <circle cx="176" cy="46" r="12.5" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="1.5 4" opacity="0.45" />
        <path d="M176 46 V36 M176 46 L184 50" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="176" cy="46" r="2.4" fill={CORAL} />
      </g>

      {/* Ledger bear behind the desk */}
      <g>
        <circle cx="130" cy="130" r="78" fill={`url(#${u}-banker)`} />
        {/* body */}
        <ellipse cx="126" cy="158" rx="50" ry="46" fill={`url(#${u}-bear)`} stroke={INK} strokeWidth="3" />
        <ellipse cx="126" cy="162" rx="33" ry="31" fill="#f0d3a4" />
        {/* shirt collar, tie and vest */}
        <path d="M96 128 C106 142 146 142 156 128 L162 150 C148 160 104 160 90 150 Z" fill="#1c6d85" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M112 132 L126 148 L140 132 Z" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M120 145 H132 L129 153 L136 176 L126 186 L116 176 L123 153 Z" fill={GOLD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* arms */}
        <path d="M86 148 C72 156 64 170 62 184" fill="none" stroke="#a86a3a" strokeWidth="19" strokeLinecap="round" />
        <path d="M86 148 C72 156 64 170 62 184" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
        <path d="M166 148 C180 154 188 164 192 174" fill="none" stroke="#a86a3a" strokeWidth="19" strokeLinecap="round" />
        <path d="M166 148 C180 154 188 164 192 174" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.18" />
        {/* ears */}
        <circle cx="92" cy="58" r="17" fill="#a86a3a" stroke={INK} strokeWidth="2.8" />
        <circle cx="164" cy="58" r="17" fill="#a86a3a" stroke={INK} strokeWidth="2.8" />
        <circle cx="92" cy="58" r="9" fill="#f0d3a4" />
        <circle cx="164" cy="58" r="9" fill="#f0d3a4" />
        {/* head */}
        <circle cx="128" cy="88" r="39" fill={`url(#${u}-bear)`} stroke={INK} strokeWidth="3" />
        <ellipse cx="128" cy="102" rx="22" ry="18" fill="#f7e2bd" stroke={INK} strokeWidth="2" />
        {/* spectacles */}
        <circle cx="111" cy="85" r="9.5" fill="#fffaf0" stroke={GOLD_DEEP} strokeWidth="2.6" />
        <circle cx="145" cy="85" r="9.5" fill="#fffaf0" stroke={GOLD_DEEP} strokeWidth="2.6" />
        <path d="M120.5 85 H135.5" stroke={GOLD_DEEP} strokeWidth="2.4" />
        <circle cx="112.5" cy="85" r="3.8" fill={INK} />
        <circle cx="143.5" cy="85" r="3.8" fill={INK} />
        <circle cx="113.7" cy="83.7" r="1.3" fill="#fff" />
        <circle cx="144.7" cy="83.7" r="1.3" fill="#fff" />
        <ellipse cx="128" cy="98" rx="8" ry="6" fill={INK} />
        <path d="M128 104 V108 M120 111 Q128 117 136 111" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="100" cy="99" rx="5.2" ry="3.2" fill="#e98a6f" opacity="0.55" />
        <ellipse cx="156" cy="99" rx="5.2" ry="3.2" fill="#e98a6f" opacity="0.55" />
        {/* green eyeshade */}
        <path d="M100 68 C104 52 116 44 128 44 C140 44 152 52 156 68 C144 62 112 62 100 68 Z" fill="#1f8a5b" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M100 68 C112 62 144 62 156 68 L160 74 C144 68 112 68 96 74 Z" fill="#146b44" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="128" cy="44" r="4" fill={GOLD} stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Desk and banker lamp */}
      <g>
        <rect x="8" y="192" width="384" height="24" rx="8" fill={`url(#${u}-desk)`} stroke={INK} strokeWidth="3" />
        <rect x="16" y="214" width="368" height="36" fill={`url(#${u}-front)`} stroke={INK} strokeWidth="3" />
        <path d="M28 230 H148 M170 230 H290 M314 230 H374" stroke={GOLD} strokeWidth="1.8" opacity="0.4" />

        {/* banker lamp behind the monitor */}
        <g>
          <path d="M302 144 V96" stroke={GOLD_DEEP} strokeWidth="5" strokeLinecap="round" />
          <path d="M238 96 C240 78 258 68 280 68 C302 68 320 78 322 96 Z" fill="#1f8a5b" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M244 92 C250 82 264 76 280 76" fill="none" stroke="#8be0ae" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M232 96 H328" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="280" cy="68" r="4.4" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        </g>

        {/* close checklist monitor */}
        <g>
          <rect x="244" y="110" width="118" height="72" rx="8" fill="#0b1940" opacity="0.45" transform="translate(4 5)" />
          <rect x="240" y="106" width="122" height="74" rx="8" fill={INK} stroke={INK} strokeWidth="3" />
          <rect x="246" y="112" width="110" height="62" rx="4" fill={`url(#${u}-monitor)`} />
          <rect x="254" y="118" width="38" height="9" rx="4.5" fill={INK} />
          <path d="M260 122.5 H284" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
          <text x="348" y="126" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill={INK}>
            12/14
          </text>
          {Array.from({ length: 14 }).map((_, index) => {
            const col = index % 7;
            const row = Math.floor(index / 7);
            const x = 255 + col * 14;
            const y = 134 + row * 15;
            const done = index < 12;
            return (
              <g key={index}>
                <rect x={x} y={y} width="10" height="10" rx="2.5" fill={done ? TEAL : "#fbe2d6"} stroke={INK} strokeWidth="1.4" />
                {done && (
                  <path d={`M${x + 2.2} ${y + 5} l2 2.2 l3.8 -4.6`} fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </g>
            );
          })}
          <rect x="254" y="164" width="94" height="5" rx="2.5" fill="#d7e2f0" />
          <rect x="254" y="164" width="80.5" height="5" rx="2.5" fill={TEAL} />
          <path d="M302 180 V192 M286 192 H318" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* open ledger */}
        <g transform="rotate(-2 92 207)">
          <rect x="42" y="194" width="104" height="34" rx="4" fill="#6b4423" stroke={INK} strokeWidth="2.4" />
          <path d="M48 197 C68 193 84 195 94 200 V224 C82 219 64 217 48 219 Z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M140 197 C120 193 104 195 94 200 V224 C106 219 124 217 140 219 Z" fill="#f7eedb" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M94 200 V224" stroke={INK} strokeWidth="2" />
          <path d="M54 204 H84 M54 210 H80 M54 216 H74 M104 204 H134 M104 210 H130 M104 216 H124" stroke={INK} strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
          <circle cx="128" cy="209" r="3.2" fill={TEAL} />
          <circle cx="122" cy="215" r="3.2" fill={GOLD} />
          <circle cx="84" cy="209" r="3.2" fill={CORAL} />
        </g>

        {/* abacus */}
        <g transform="translate(154 186)">
          <rect x="0" y="0" width="78" height="36" rx="5" fill="#7a4a2a" stroke={INK} strokeWidth="2.6" />
          <rect x="6" y="6" width="66" height="24" rx="2.5" fill="#f3e2bd" stroke={INK} strokeWidth="1.8" />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <line x1="8" y1={12 + row * 8} x2="70" y2={12 + row * 8} stroke={INK} strokeWidth="1.6" />
              {[0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={col}
                  cx={13 + col * 12 + (row === 1 ? 3 : 0)}
                  cy={12 + row * 8}
                  r="3.6"
                  fill={row === 0 ? CORAL : row === 1 ? GOLD : TEAL}
                  stroke={INK}
                  strokeWidth="1.2"
                />
              ))}
            </g>
          ))}
        </g>

        {/* invoice and reconciliation line */}
        <g transform="rotate(5 270 196)">
          <rect x="246" y="178" width="52" height="36" rx="4" fill={PAPER} stroke={INK} strokeWidth="2.2" />
          <path d="M253 185 H284 M253 191 H280 M253 197 H276 M253 203 H288" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
          <rect x="278" y="174" width="20" height="11" rx="3" fill={TEAL} stroke={INK} strokeWidth="1.6" />
          <path d="M283 180 l2 2 l5 -5" fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M259 175 V168" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="259" cy="166" r="4" fill="none" stroke={INK} strokeWidth="2.2" />
        </g>
        <path d="M146 206 C168 216 194 214 216 208 C238 202 242 202 252 198" fill="none" stroke={GOLD} strokeWidth="2.4" strokeDasharray="3 5" strokeLinecap="round" />
        <circle cx="146" cy="206" r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <circle cx="252" cy="198" r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />

        {/* coins */}
        <g>
          <ellipse cx="334" cy="186" rx="15" ry="5" fill={GOLD} stroke={INK} strokeWidth="2" />
          <ellipse cx="334" cy="181" rx="15" ry="5" fill={GOLD} stroke={INK} strokeWidth="2" />
          <ellipse cx="334" cy="176" rx="15" ry="5" fill="#ffe58a" stroke={INK} strokeWidth="2" />
          <path d="M334 174 V178" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="356" cy="187" rx="13" ry="4.4" fill="#c5d6e8" stroke={INK} strokeWidth="2" />
          <ellipse cx="356" cy="182" rx="13" ry="4.4" fill="#eef5fb" stroke={INK} strokeWidth="2" />
        </g>
        <g transform="rotate(-5 372 190)">
          <rect x="352" y="163" width="29" height="37" rx="5" fill={INK} />
          <rect x="356" y="167" width="21" height="8" rx="2" fill="#bce5c0" />
          <g fill={CREAM}>
            <circle cx="360" cy="181" r="2.3" />
            <circle cx="366.5" cy="181" r="2.3" />
            <circle cx="373" cy="181" r="2.3" />
            <circle cx="360" cy="188" r="2.3" />
            <circle cx="366.5" cy="188" r="2.3" />
            <circle cx="373" cy="188" r="2.3" />
            <circle cx="360" cy="195" r="2.3" />
            <circle cx="366.5" cy="195" r="2.3" />
          </g>
          <circle cx="373" cy="195" r="2.6" fill={GOLD} />
        </g>
      </g>
    </>
  );
}

export function WildworkAtWorkScene({ id }: { id: SpotlightWorkerId }) {
  const u = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const meta = SCENE_META[id];
  return (
    <svg
      className="gw-atwork"
      viewBox="0 0 400 250"
      role="img"
      aria-label={meta.description}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{meta.title}</title>
      {id === "dub" && <DubAtWork u={u} />}
      {id === "doer" && <DoerAtWork u={u} />}
      {id === "coach" && <CoachAtWork u={u} />}
      {id === "stan" && <StanAtWork u={u} />}
      {id === "tally" && <TallyAtWork u={u} />}
    </svg>
  );
}
