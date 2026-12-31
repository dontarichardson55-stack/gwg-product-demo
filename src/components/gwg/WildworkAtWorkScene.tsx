import { useId } from "react";

/**
 * At-work illustrations for the featured Wild Workers.
 *
 * Each scene is drawn as its own workplace, not an enlarged realm landscape:
 * an onboarding welcome desk for Harbor, a lesson studio for Tutor, a dispatch
 * counter for Dispatch, a policy review chamber for Clause and an
 * evidence-pack desk for Ledger. The windows and portholes look out on the
 * forest treehouse city. Hand-built SVG keeps every scene sharp,
 * offline and in the same ink, gold and teal field-guide style as the rest of
 * the landing.
 */

export type SpotlightWorkerId = "dub" | "gapz" | "doer" | "stan" | "tally";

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
  gapz: {
    title: "Harbor at the onboarding welcome desk",
    description:
      "Harbor, the fuzzy purple Wild Worker, points a gold ruler at a Day 1 checklist from a welcoming lobby desk with a round porthole framing forest treehouses at sunrise, welcome folder, name badge and tablet.",
  },
  doer: {
    title: "Dispatch at the delivery operations desk",
    description:
      "Dispatch scans a packed parcel at a parcel counter while a route board confirms the handoff and a window frames the forest treehouse city.",
  },
  stan: {
    title: "Clause in the contract review chamber",
    description:
      "Clause, the heron, marks one clause in a contract under a brass lamp, with law books and forest treehouses behind.",
  },
  tally: {
    title: "Ledger at the compliance evidence desk",
    description:
      "Ledger, the bear, marks a signed evidence pack and control log at a blue compliance desk while an evidence checklist shows fourteen of fourteen controls done.",
  },
};

/* --------------------------------------------------------------------------
   1. Harbor — the onboarding welcome desk
   -------------------------------------------------------------------------- */

function GapzAtWork({ u }: { u: string }) {
  const flagColors = [GOLD, TEAL, CORAL, "#8d6fe8", CREAM];
  const flagX = [18, 50, 82, 114, 146, 178, 236, 268, 300, 332, 364];
  const flagY = [19, 23, 26, 27, 26, 23, 18, 19, 21, 20, 17];
  return (
    <>
      <defs>
        <linearGradient id={`${u}-gapz-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ebff" />
          <stop offset="1" stopColor="#ccb9f1" />
        </linearGradient>
        <linearGradient id={`${u}-gapz-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35226f" />
          <stop offset="0.55" stopColor="#a95f9c" />
          <stop offset="1" stopColor="#f6c46b" />
        </linearGradient>
        <linearGradient id={`${u}-gapz-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8a468" />
          <stop offset="1" stopColor="#9b6a3f" />
        </linearGradient>
        <linearGradient id={`${u}-gapz-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#432c7d" />
          <stop offset="1" stopColor="#26194b" />
        </linearGradient>
        <linearGradient id={`${u}-gapz-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset="1" stopColor="#efe7ff" />
        </linearGradient>
        <radialGradient id={`${u}-gapz-glow`} cx="0.5" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#fff7d6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff1b8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${u}-gapz-fur`} cx="0.36" cy="0.28" r="0.9">
          <stop offset="0" stopColor="#cdbbff" />
          <stop offset="0.6" stopColor="#9275e9" />
          <stop offset="1" stopColor="#6a4ac9" />
        </radialGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${u}-gapz-wall)`} />
      <g opacity="0.26" stroke="#8b76c9" strokeWidth="1.2">
        <path d="M0 30 H400 M0 176 H400 M118 30 V176" />
      </g>
      <circle cx="124" cy="116" r="104" fill={`url(#${u}-gapz-glow)`} />

      {/* Porthole with a forest treehouse sunrise */}
      <g>
        <circle cx="68" cy="100" r="53" fill="#3a2670" opacity="0.22" />
        <circle cx="68" cy="100" r="48" fill={`url(#${u}-gapz-sky)`} stroke={INK} strokeWidth="4" />
        <clipPath id={`${u}-gapz-port`}>
          <circle cx="68" cy="100" r="44" />
        </clipPath>
        <g clipPath={`url(#${u}-gapz-port)`}>
          <circle cx="78" cy="104" r="22" fill="#ffd978" opacity="0.22" />
          <circle cx="78" cy="104" r="14" fill="#ffd978" />
          <path d="M24 112 C34 102 44 104 52 98 C62 92 78 96 88 92 C98 88 108 94 112 90 V144 H24 Z" fill="#3f5f86" opacity="0.7" />
          <rect x="38" y="78" width="6" height="44" fill="#2f426c" opacity="0.85" />
          <rect x="82" y="74" width="7" height="48" fill="#2f426c" opacity="0.85" />
          <g fill="#3f7d72">
            <circle cx="42" cy="80" r="12" />
            <circle cx="54" cy="76" r="10" />
            <circle cx="86" cy="74" r="13" />
            <circle cx="98" cy="78" r="10" />
          </g>
          <g fill="#5aa38f" opacity="0.8">
            <circle cx="40" cy="76" r="6" />
            <circle cx="84" cy="70" r="6" />
            <circle cx="96" cy="74" r="5" />
          </g>
          <rect x="52" y="106" width="24" height="18" rx="1.5" fill="#f3dfba" />
          <path d="M49 106 L64 91 L79 106 Z" fill="#4f8f7c" />
          <path d="M64 91 L76 106" stroke="#3fa79c" strokeWidth="2" fill="none" />
          <circle cx="64" cy="113" r="4" fill="#ffe7a3" stroke={INK} strokeWidth="1.2" />
          <rect x="61" y="116" width="6" height="8" rx="2" fill="#7a5a43" />
          <rect x="82" y="112" width="18" height="13" rx="1.5" fill="#f2dab0" />
          <path d="M79 112 L91 101 L103 112 Z" fill="#8a7bc8" />
          <circle cx="91" cy="118" r="3.2" fill="#ffe7a3" stroke={INK} strokeWidth="1.1" />
          <path d="M76 111 Q 79 117 82 111" fill="none" stroke="#b9885a" strokeWidth="1.8" />
          <path d="M24 128 C40 120 56 126 72 122 C88 118 100 124 112 118 V144 H24 Z" fill="#2f6f7c" />
          <path d="M24 136 C44 130 74 134 112 128 V144 H24 Z" fill="#24535e" />
          <circle cx="70" cy="114" r="1.6" fill="#ffd56e" />
          <circle cx="99" cy="114" r="1.6" fill="#ffd56e" />
        </g>
        <path d="M68 52 V148 M20 100 H116" stroke={INK} strokeWidth="2" opacity="0.55" />
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index * Math.PI) / 4 + Math.PI / 8;
          return (
            <circle
              key={index}
              cx={68 + Math.cos(angle) * 51}
              cy={100 + Math.sin(angle) * 51}
              r="2.1"
              fill={GOLD}
              stroke={INK}
              strokeWidth="0.9"
            />
          );
        })}
      </g>
      <rect x="16" y="148" width="104" height="8" rx="3" fill="#d2a469" stroke={INK} strokeWidth="2.2" />

      {/* Welcome bunting across the top */}
      <g>
        <path d="M0 16 Q106 28 210 14 T400 16" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.7" />
        {flagX.map((x, index) => (
          <path
            key={x}
            d={`M${x} ${flagY[index]} L${x + 13} ${flagY[index]! + 1} L${x + 6.5} ${flagY[index]! + 12} Z`}
            fill={flagColors[index % flagColors.length]}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Day 1 onboarding checklist board */}
      <g>
        <rect x="214" y="32" width="166" height="122" rx="9" fill="#7a5232" stroke={INK} strokeWidth="3" />
        <rect x="222" y="40" width="150" height="106" rx="5" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <path d="M222 58 V45 C222 42.2 224.2 40 227 40 H367 C369.8 40 372 42.2 372 45 V58 Z" fill={GOLD} stroke={INK} strokeWidth="2" />
        <path d="M234 49 H300" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="356" cy="49" r="5" fill={CREAM} stroke={INK} strokeWidth="1.6" />
        <path d="M356 46.2 l1.2 2.4 l2.6 .4 l-1.9 1.8 l.4 2.6 l-2.3 -1.2 l-2.3 1.2 l.4 -2.6 l-1.9 -1.8 l2.6 -.4 Z" fill={GOLD_DEEP} />
        {[74, 97, 119].map((y, row) => {
          const done = row < 2;
          return (
            <g key={y}>
              <circle
                cx="240"
                cy={y}
                r="8"
                fill={done ? TEAL : CREAM}
                stroke={done ? INK : CORAL}
                strokeWidth="2"
              />
              {done ? (
                <path
                  d={`M236.2 ${y + 0.4} l2.7 2.8 l5 -5.6`}
                  fill="none"
                  stroke={CREAM}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d={`M240 ${y - 4} V${y} L243 ${y + 2}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <rect
                x="256"
                y={y - 3.5}
                width={row === 0 ? 68 : row === 1 ? 54 : 60}
                height="7"
                rx="3.5"
                fill={INK}
                opacity={done ? 0.55 : 0.35}
              />
              <rect
                x="334"
                y={y - 5}
                width="28"
                height="10"
                rx="5"
                fill={row === 0 ? "#dcefe8" : row === 1 ? "#fbe9b6" : "#fbe2d2"}
                stroke={INK}
                strokeWidth="1.2"
              />
            </g>
          );
        })}
        <rect x="234" y="134" width="112" height="6" rx="3" fill="#e5d8c8" stroke={INK} strokeWidth="1.2" />
        <rect x="234" y="134" width="82" height="6" rx="3" fill={TEAL} />
        <path d="M210 34 l22 -5 l2 8 l-22 5 Z" fill={GOLD} opacity="0.85" transform="rotate(-8 220 36)" />
      </g>

      {/* Harbor, the fuzzy purple Wild Worker, behind the desk */}
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((degree) => {
          const radians = (degree * Math.PI) / 180;
          return (
            <circle
              key={degree}
              cx={124 + Math.cos(radians) * 38}
              cy={118 + Math.sin(radians) * 38}
              r="15"
              fill={`url(#${u}-gapz-fur)`}
              stroke={INK}
              strokeWidth="2.8"
            />
          );
        })}
        <circle cx="124" cy="118" r="41" fill={`url(#${u}-gapz-fur)`} stroke={INK} strokeWidth="3" />
        <circle cx="108" cy="112" r="13.5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <circle cx="140" cy="112" r="13.5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <circle cx="110" cy="114" r="5.4" fill={INK} />
        <circle cx="138" cy="114" r="5.4" fill={INK} />
        <circle cx="111.7" cy="112.2" r="1.8" fill="#fff" />
        <circle cx="139.7" cy="112.2" r="1.8" fill="#fff" />
        <ellipse cx="96" cy="127" rx="5" ry="3.2" fill={TEAL} opacity="0.65" />
        <ellipse cx="152" cy="127" rx="5" ry="3.2" fill={TEAL} opacity="0.65" />
        <path d="M114 128 Q124 137 134 128" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        {/* lanyard and welcome badge */}
        <path d="M113 145 L124 154 L135 145" fill="none" stroke={TEAL_DEEP} strokeWidth="2.6" strokeLinecap="round" />
        <g transform="rotate(-3 124 160)">
          <rect x="114" y="150" width="20" height="22" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
          <path d="M124 154 l2.2 4.4 l4.9 .7 l-3.5 3.4 l.8 4.9 l-4.4 -2.3 l-4.4 2.3 l.8 -4.9 l-3.5 -3.4 l4.9 -.7 Z" fill={CREAM} stroke={INK} strokeWidth="1" />
        </g>
        {/* arms: one rests on the welcome folder, one points the Haven ruler at the board */}
        <path d="M88 142 C76 150 68 162 64 174" fill="none" stroke="#7d60dc" strokeWidth="17" strokeLinecap="round" />
        <circle cx="62" cy="176" r="9" fill="#b9a4f6" stroke={INK} strokeWidth="2.4" />
        <path d="M160 140 C176 142 190 140 202 136" fill="none" stroke="#7d60dc" strokeWidth="17" strokeLinecap="round" />
        <circle cx="204" cy="136" r="9.5" fill="#b9a4f6" stroke={INK} strokeWidth="2.4" />
        <g transform="rotate(-24 248 118)">
          <rect x="206" y="112" width="76" height="13" rx="3.5" fill={GOLD} stroke={INK} strokeWidth="2.4" />
          {Array.from({ length: 8 }).map((_, index) => (
            <path
              key={index}
              d={`M${216 + index * 8} 112 v${index % 2 === 0 ? 6 : 4}`}
              stroke={INK}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ))}
          <circle cx="274" cy="118.5" r="2.2" fill={CORAL} stroke={INK} strokeWidth="1" />
        </g>
      </g>

      {/* Desk and welcome props */}
      <g>
        <rect x="8" y="178" width="384" height="22" rx="8" fill={`url(#${u}-gapz-wood)`} stroke={INK} strokeWidth="3" />
        <rect x="16" y="200" width="368" height="50" fill={`url(#${u}-gapz-front)`} stroke={INK} strokeWidth="3" />
        <path d="M30 216 H150 M172 216 H290 M314 216 H372" stroke={GOLD} strokeWidth="1.8" opacity="0.38" />

        {/* welcome folder stack */}
        <g transform="rotate(-3 70 170)">
          <rect x="26" y="166" width="84" height="16" rx="4" fill="#e4d4ba" stroke={INK} strokeWidth="2.2" />
          <rect x="30" y="158" width="76" height="17" rx="4" fill={PAPER} stroke={INK} strokeWidth="2.4" />
          <path d="M30 164 H106" stroke={INK} strokeWidth="1.6" opacity="0.3" />
          <rect x="82" y="152" width="18" height="9" rx="2.5" fill={TEAL} stroke={INK} strokeWidth="1.8" />
          <path d="M46 162 l2.4 4.6 l5.1 .7 l-3.7 3.5 l.9 5 l-4.7 -2.4 l-4.7 2.4 l.9 -5 l-3.7 -3.5 l5.1 -.7 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <rect x="62" y="164" width="20" height="3.4" rx="1.7" fill={INK} opacity="0.45" />
          <rect x="62" y="170" width="14" height="3" rx="1.5" fill={INK} opacity="0.3" />
        </g>

        {/* hello name badge */}
        <g transform="rotate(7 130 170)">
          <rect x="106" y="152" width="44" height="32" rx="5" fill={PAPER} stroke={INK} strokeWidth="2.4" />
          <path d="M106 158 C106 154 108 152 112 152 H144 C148 152 150 154 150 158 V164 H106 Z" fill={CORAL} stroke={INK} strokeWidth="1.8" />
          <circle cx="128" cy="173" r="6" fill={GOLD} stroke={INK} strokeWidth="1.6" />
          <path d="M118 182 H138" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </g>

        {/* welcome bell */}
        <g>
          <path d="M160 174 C160 161 166 155 174 155 C182 155 188 161 188 174 Z" fill={GOLD} stroke={INK} strokeWidth="2.2" />
          <rect x="156" y="173" width="36" height="6" rx="3" fill={GOLD_DEEP} stroke={INK} strokeWidth="1.8" />
          <circle cx="174" cy="152" r="4" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <circle cx="174" cy="181" r="2.2" fill={INK} />
        </g>

        {/* check-in tablet */}
        <g transform="rotate(2 288 170)">
          <rect x="242" y="156" width="96" height="34" rx="6" fill={INK} stroke={INK} strokeWidth="2.4" />
          <rect x="247" y="161" width="86" height="24" rx="3.5" fill={`url(#${u}-gapz-screen)`} />
          <circle cx="260" cy="173" r="7" fill={TEAL} stroke={INK} strokeWidth="1.4" />
          <path d="M256.7 173 l2.2 2.3 l4 -4.4" fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="273" y="166" width="36" height="4.6" rx="2.3" fill={INK} opacity="0.65" />
          <rect x="273" y="174" width="50" height="3.6" rx="1.8" fill={INK} opacity="0.35" />
          <rect x="273" y="180" width="26" height="3" rx="1.5" fill={TEAL} />
        </g>

        {/* desk plant */}
        <g>
          <path d="M352 160 C344 148 346 136 354 130 C358 140 358 150 356 160 Z" fill="#3a9e7c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M358 160 C356 146 362 134 372 130 C373 142 368 152 362 160 Z" fill="#2f8a6c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M356 160 C364 150 374 148 380 150 C374 157 366 160 358 160 Z" fill="#4ab08c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M343 160 H373 L369 180 H347 Z" fill={CORAL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="340" y="158" width="36" height="8" rx="3.5" fill="#e88563" stroke={INK} strokeWidth="2.2" />
        </g>
      </g>
    </>
  );
}

/* --------------------------------------------------------------------------
   2. Tutor — the lesson studio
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
   2. Dispatch — the delivery operations counter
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

      {/* Forest treehouse window */}
      <g>
        <rect x="18" y="20" width="148" height="112" rx="9" fill={`url(#${u}-sky)`} stroke={INK} strokeWidth="3.2" />
        <circle cx="118" cy="70" r="26" fill="#ffe8b1" opacity="0.35" />
        <circle cx="118" cy="70" r="15" fill="#fff1cc" />
        <g fill="#ffe8b1" opacity="0.8">
          <circle cx="34" cy="36" r="1.6" />
          <circle cx="60" cy="46" r="1.3" />
          <circle cx="146" cy="34" r="1.6" />
          <circle cx="156" cy="50" r="1.2" />
          <circle cx="80" cy="34" r="1.2" />
        </g>
        <circle cx="42" cy="44" r="6" fill="#ffe08a" />
        <ellipse cx="42" cy="44" rx="11" ry="3" fill="none" stroke="#ffe8b1" strokeWidth="1.6" opacity="0.75" />
        <rect x="34" y="58" width="7" height="66" fill="#163f45" />
        <rect x="132" y="52" width="8" height="72" fill="#163f45" />
        <g fill="#1f6b63">
          <circle cx="36" cy="60" r="14" />
          <circle cx="52" cy="56" r="12" />
          <circle cx="134" cy="56" r="15" />
          <circle cx="152" cy="62" r="12" />
        </g>
        <g fill="#2f8a7c" opacity="0.85">
          <circle cx="34" cy="55" r="7" />
          <circle cx="130" cy="50" r="7" />
          <circle cx="148" cy="57" r="6" />
        </g>
        <rect x="50" y="84" width="28" height="20" rx="1.5" fill="#f3dfba" />
        <path d="M47 84 L64 67 L81 84 Z" fill="#4f8f7c" />
        <path d="M64 67 L78 84" stroke="#3fa79c" strokeWidth="2.2" fill="none" />
        <circle cx="64" cy="91" r="4.4" fill="#ffe7a3" stroke={INK} strokeWidth="1.4" />
        <rect x="61" y="96" width="6" height="8" rx="2" fill="#7a5a43" />
        <rect x="102" y="84" width="24" height="20" rx="1.5" fill="#f2dab0" />
        <path d="M98 84 L106 72 H122 L130 84 Z" fill="#a1563f" />
        <path d="M103 72 L109 62 H119 L125 72 Z" fill="#b7674c" />
        <rect x="108" y="89" width="11" height="10" rx="2" fill="#f8e3ac" stroke={INK} strokeWidth="1.2" />
        <path d="M54 104 V122 M74 104 V120 M106 104 V118 M122 104 V116" stroke="#7a5a43" strokeWidth="2" />
        <path d="M78 88 Q 90 98 102 86" fill="none" stroke="#b9885a" strokeWidth="2" />
        <path d="M78 84 Q 90 94 102 82" fill="none" stroke="#b9885a" strokeWidth="1.4" opacity="0.7" />
        <path d="M18 120 C40 112 62 118 84 114 C108 110 140 116 166 108 V132 H18 Z" fill="#0f3c3e" />
        <path d="M18 126 C44 120 70 124 98 120 C124 116 146 122 166 116 V132 H18 Z" fill="#0a2c31" />
        <g fill="#ffd56e">
          <circle cx="82" cy="94" r="2" />
          <circle cx="98" cy="92" r="2" />
          <circle cx="44" cy="78" r="1.6" />
          <circle cx="140" cy="80" r="1.6" />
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
   3. Clause — the contract review chamber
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

      {/* Tall arched window with forest treehouses */}
      <g>
        <path
          d="M226 150 V56 C226 30 246 12 272 12 C298 12 318 30 318 56 V150 Z"
          fill={`url(#${u}-sky)`}
          stroke={INK}
          strokeWidth="3.2"
        />
        <circle cx="298" cy="42" r="17" fill="#fff3c9" opacity="0.35" />
        <circle cx="298" cy="42" r="9" fill="#fff8dc" />
        <g fill="#fff3c9" opacity="0.8">
          <circle cx="238" cy="26" r="1.5" />
          <circle cx="252" cy="42" r="1.2" />
          <circle cx="308" cy="22" r="1.5" />
          <circle cx="246" cy="58" r="1.1" />
          <circle cx="310" cy="60" r="1.2" />
        </g>
        <path d="M226 142 C240 128 252 132 264 120 C278 108 292 120 304 114 C310 110 314 114 318 112 V150 H226 Z" fill="#1b5566" />
        <rect x="240" y="76" width="7" height="66" fill="#1d3b48" />
        <rect x="298" y="68" width="8" height="74" fill="#1d3b48" />
        <g fill="#2f7a76">
          <circle cx="244" cy="74" r="14" />
          <circle cx="256" cy="70" r="11" />
          <circle cx="302" cy="66" r="15" />
          <circle cx="290" cy="70" r="10" />
        </g>
        <g fill="#3f968a" opacity="0.85">
          <circle cx="242" cy="69" r="6" />
          <circle cx="300" cy="61" r="7" />
          <circle cx="288" cy="66" r="5" />
        </g>
        <rect x="254" y="102" width="28" height="21" rx="1.5" fill="#f3dfba" />
        <path d="M251 102 L268 86 L285 102 Z" fill="#4f8f7c" />
        <path d="M268 86 L282 102" stroke="#3fa79c" strokeWidth="2.2" fill="none" />
        <circle cx="268" cy="110" r="4.4" fill="#ffe7a3" stroke={INK} strokeWidth="1.4" />
        <rect x="265" y="114" width="6" height="9" rx="2" fill="#7a5a43" />
        <rect x="286" y="104" width="22" height="19" rx="1.5" fill="#f2dab0" />
        <path d="M282 104 L297 91 L312 104 Z" fill="#b7674c" />
        <rect x="292" y="110" width="10" height="9" rx="2" fill="#f8e3ac" stroke={INK} strokeWidth="1.2" />
        <path d="M282 106 Q 291 116 301 104" fill="none" stroke="#b9885a" strokeWidth="2" />
        <path d="M258 123 V138 M278 123 V138 M290 123 V138 M306 123 V136" stroke="#7a5a43" strokeWidth="2" />
        <path d="M226 144 C246 136 264 142 284 136 C300 132 310 138 318 134 V150 H226 Z" fill="#0f3544" />
        <path d="M226 148 C250 142 280 146 318 140 V150 H226 Z" fill="#0a2735" />
        <g fill="#ffd56e">
          <circle cx="287" cy="116" r="1.8" />
          <circle cx="300" cy="114" r="1.8" />
        </g>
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
   4. Ledger — the compliance evidence desk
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

      {/* Porthole with a moonlit treehouse canopy */}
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
          <path d="M278 84 C288 76 298 80 306 74 C316 68 328 76 338 72 C346 70 352 74 358 72 V106 H278 Z" fill="#164a86" />
          <rect x="292" y="58" width="5" height="46" fill="#123a6b" />
          <rect x="338" y="54" width="6" height="50" fill="#123a6b" />
          <g fill="#1f6f8a">
            <circle cx="296" cy="56" r="10" />
            <circle cx="306" cy="52" r="8" />
            <circle cx="341" cy="52" r="11" />
            <circle cx="332" cy="56" r="8" />
          </g>
          <g fill="#2f95b4" opacity="0.85">
            <circle cx="294" cy="52" r="4.5" />
            <circle cx="339" cy="48" r="5" />
            <circle cx="330" cy="52" r="3.5" />
          </g>
          <rect x="300" y="82" width="22" height="17" rx="1.5" fill="#f3dfba" />
          <path d="M298 82 L311 68 L324 82 Z" fill="#4f8f7c" />
          <circle cx="311" cy="89" r="3.6" fill="#ffe7a3" stroke={INK} strokeWidth="1.2" />
          <rect x="308" y="92" width="6" height="7" rx="2" fill="#7a5a43" />
          <rect x="328" y="84" width="18" height="14" rx="1.5" fill="#f2dab0" />
          <path d="M325 84 L337 74 L349 84 Z" fill="#8a7bc8" />
          <circle cx="337" cy="91" r="3" fill="#ffe7a3" stroke={INK} strokeWidth="1.1" />
          <path d="M322 86 Q 325 92 328 86" fill="none" stroke="#b9885a" strokeWidth="1.8" />
          <path d="M301 99 V112 M321 99 V112 M328 98 V110 M346 98 V110" stroke="#0c2a4b" strokeWidth="2" />
          <path d="M278 98 C292 90 306 96 320 92 C336 88 348 94 358 90 V106 H278 Z" fill="#0d3560" />
          <g fill="#ffd56e">
            <circle cx="323" cy="94" r="1.5" />
            <circle cx="344" cy="92" r="1.5" />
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
            14/14
          </text>
          {Array.from({ length: 14 }).map((_, index) => {
            const col = index % 7;
            const row = Math.floor(index / 7);
            const x = 255 + col * 14;
            const y = 134 + row * 15;
            const done = index < 14;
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
          <rect x="254" y="164" width="94" height="5" rx="2.5" fill={TEAL} />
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

        {/* evidence pack and approval seal */}
        <g transform="translate(154 185)">
          <rect x="0" y="15" width="80" height="22" rx="5" fill="#b98a55" stroke={INK} strokeWidth="2.4" />
          <rect x="7" y="4" width="72" height="26" rx="5" fill={PAPER} stroke={INK} strokeWidth="2.4" />
          <path d="M7 14 H79" stroke={INK} strokeWidth="1.8" opacity="0.35" />
          <circle cx="22" cy="23" r="6" fill={TEAL} stroke={INK} strokeWidth="1.8" />
          <path d="M19.2 23 l2 2.1 l3.8 -4.3" fill="none" stroke={CREAM} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="19" width="34" height="3.4" rx="1.7" fill={INK} opacity="0.45" />
          <rect x="34" y="25" width="24" height="3.2" rx="1.6" fill={INK} opacity="0.3" />
          <circle cx="72" cy="9" r="10" fill={GOLD} stroke={INK} strokeWidth="2.2" />
          <path d="M72 3.6 l2.1 4.3 l4.7 .7 l-3.4 3.3 l.8 4.7 l-4.2 -2.2 l-4.2 2.2 l.8 -4.7 l-3.4 -3.3 l4.7 -.7 Z" fill={CREAM} stroke={INK} strokeWidth="1.1" />
        </g>

        {/* signed attestation */}
        <g transform="rotate(5 270 196)">
          <rect x="246" y="178" width="52" height="36" rx="4" fill={PAPER} stroke={INK} strokeWidth="2.2" />
          <path d="M253 185 H284" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <path d="M253 193 C259 188 263 198 270 192 C275 188 280 194 289 191" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <rect x="278" y="174" width="20" height="11" rx="3" fill={TEAL} stroke={INK} strokeWidth="1.6" />
          <path d="M283 180 l2 2 l5 -5" fill="none" stroke={CREAM} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M259 175 V168" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="259" cy="166" r="4" fill="none" stroke={INK} strokeWidth="2.2" />
        </g>
        <path d="M146 206 C168 216 194 214 216 208 C238 202 242 202 252 198" fill="none" stroke={GOLD} strokeWidth="2.4" strokeDasharray="3 5" strokeLinecap="round" />
        <circle cx="146" cy="206" r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <circle cx="252" cy="198" r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />

        {/* signed evidence packs */}
        <g>
          <rect x="316" y="180" width="46" height="10" rx="3" fill="#b98a55" stroke={INK} strokeWidth="2" />
          <rect x="314" y="172" width="48" height="10" rx="3" fill={PAPER} stroke={INK} strokeWidth="2" />
          <rect x="316" y="164" width="44" height="10" rx="3" fill="#f7e6b6" stroke={INK} strokeWidth="2" />
          <circle cx="326" cy="169" r="3.2" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <path d="M334 169 H350 M334 177 H352 M334 185 H348" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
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
      {id === "gapz" && <GapzAtWork u={u} />}
      {id === "doer" && <DoerAtWork u={u} />}
      {id === "stan" && <StanAtWork u={u} />}
      {id === "tally" && <TallyAtWork u={u} />}
    </svg>
  );
}
